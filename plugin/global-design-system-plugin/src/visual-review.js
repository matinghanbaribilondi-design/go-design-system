// Inline in the offline preview. No uploads or external dependencies.
function installVisualReview() {
  const get = id => document.getElementById(id);
  const pick = document.querySelector('select');
  const status = get('diffStatus'), canvas = get('difference');
  let revision = 0;
  function reset() {
    revision++;
    get('sourcePng').value = get('renderPng').value = '';
    canvas.width = canvas.height = 0;
    canvas.hidden = true;
    const opt = pick.selectedOptions[0];
    get('fontList').textContent = opt.dataset.fonts || 'No font data for this item.';
    status.textContent = opt.dataset.png ? 'Select ' + opt.dataset.png + ' as the Figma original.' : 'Select two PNGs at the displayed source dimensions.';
  }
  async function read(file, w, h) {
    if (file.size > 24*1024*1024) throw Error('Use a PNG smaller than 24 MiB.');
    const bytes = new DataView(await file.slice(0,24).arrayBuffer());
    if (bytes.byteLength<24 || bytes.getUint32(0)!==0x89504e47 || bytes.getUint32(4)!==0x0d0a1a0a) throw Error('Expected a PNG file.');
    if (bytes.getUint32(16)!==w || bytes.getUint32(20)!==h) throw Error('Expected '+w+' × '+h+' at 1×. No resizing was applied.');
    const image = await createImageBitmap(file);
    try {
      const surface = document.createElement('canvas');
      surface.width = w; surface.height = h;
      const ctx = surface.getContext('2d');
      ctx.drawImage(image,0,0);
      const pixels = ctx.getImageData(0,0,w,h);
      surface.width = surface.height = 0;
      return pixels;
    } finally { image.close(); }
  }
  async function compare() {
    const current = ++revision;
    canvas.hidden = true;
    const a = get('sourcePng').files[0], b = get('renderPng').files[0];
    if (!a || !b) { status.textContent='Choose both PNG files.'; return; }
    const opt=pick.selectedOptions[0], w=Number(opt.dataset.w), h=Number(opt.dataset.h);
    if (w*h>8000000) {status.textContent='This viewport exceeds the 8 MP comparison limit.';return;}
    status.textContent='Comparing pixels…';
    try {
      const source=await read(a,w,h);
      if (current!==revision) return;
      const render=await read(b,w,h);
      if (current!==revision) return;
      let count=0;
      for (let i=0;i<source.data.length;i+=4) {
        let delta=0;
        for (let k=0;k<4;k++) delta=Math.max(delta,Math.abs(source.data[i+k]-render.data[i+k]));
        if (delta>0) count++;
        source.data[i]=240;
        source.data[i+1]=delta ? 40 : 242;
        source.data[i+2]=delta ? 90 : 246;
        source.data[i+3]=255;
      }
      canvas.width=w; canvas.height=h;
      canvas.getContext('2d').putImageData(source,0,0);
      canvas.hidden=false;
      status.textContent=count.toLocaleString()+' of '+(w*h).toLocaleString()+' pixels differ ('+(100*count/(w*h)).toFixed(3)+'%). Red indicates any RGBA difference, including text smoothing.';
    } catch(e) { if (current===revision) status.textContent=e.message; }
  }
  pick.addEventListener('change',reset);
  get('sourcePng').onchange=get('renderPng').onchange=compare;
  reset();
}
if (typeof module !== 'undefined') module.exports=installVisualReview;
