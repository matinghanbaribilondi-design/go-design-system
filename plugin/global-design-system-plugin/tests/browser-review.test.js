// Optional local integration check. Requires a Chromium-based browser.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {pathToFileURL} = require('node:url');
const {spawnSync} = require('node:child_process');
const assert = require('node:assert/strict');
const chrome=process.env.CHROME_PATH || [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/chromium','/usr/bin/google-chrome'
].find(f=>fs.existsSync(f));
assert.ok(chrome,'Set CHROME_PATH to your local Chrome or Chromium executable.');
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'gds-browser-'));
function run(name, html) {
  const file=path.join(temp,name+'.html');
  fs.writeFileSync(file,html);
  const r=spawnSync(chrome,['--headless','--disable-gpu','--disable-background-networking',
    '--no-first-run','--disable-extensions','--user-data-dir='+path.join(temp,'profile'),
    '--virtual-time-budget=20000','--dump-dom',pathToFileURL(file).href],
    {timeout:45000,maxBuffer:4000000,encoding:'utf8',windowsHide:true});
  assert.equal(r.status,0,r.error?.message || r.stderr);
  const result=r.stdout.match(/<output id="test-result">([^<]*)/);
  assert.ok(result,'Browser did not finish '+name);
  return result[1];
}
async function pixels() {
  const el=document.createElement('output');el.id='test-result';document.body.append(el);
  const keep=setInterval(()=>document.body.getBoundingClientRect(),2);
  try {
    const opt=list.selectedOptions[0];opt.dataset.w=2;opt.dataset.h=1;
    function set(input,width,changed){
      const c=document.createElement('canvas');c.width=width;c.height=1;
      if(changed)c.getContext('2d').fillRect(0,0,1,1);
      const data=atob(c.toDataURL().split(',')[1]);
      const dt=new DataTransfer();
      dt.items.add(new File([Uint8Array.from(data,ch=>ch.charCodeAt(0))],'test.png',{type:'image/png'}));
      input.files=dt.files;
    }
    set(sourcePng,2,false);
    for(const [width,changed] of [[3,true],[2,true],[2,false]]){
      set(renderPng,width,changed);
      await renderPng.onchange();
      el.textContent+=diffStatus.textContent+' ';
    }
  } catch(e) {el.textContent=e.message;} finally {clearInterval(keep);}
}
function review() {
  const el=document.createElement('output');el.id='test-result';document.body.append(el);
  const get=id=>frame.contentDocument.getElementById(id);
  const check=step=>{
    const doc=frame.contentDocument;
    if (doc.body.scrollWidth>doc.body.clientWidth || !get('panel'+step).classList.contains('active')) throw Error('Layout at '+step);
    el.textContent+=step;
  };
  window.addEventListener('message',e=>{
    const msg=e.data?.pluginMessage;
    if(msg?.type!=='analyze') return;
    const n=msg.ctx.screens.f1;
    if(n.intent==='Preserve sidebar' && n.png && n.compareTo==='f4' && !msg.sel.screens) el.textContent+=' sent';
  });
  setTimeout(()=>{check(0);get('next').click()},700);
  setTimeout(()=>{check(1);get('next').click()},1900);
  setTimeout(()=>{
    get('typeAssets').open=get('designNotes').open=true;
    if(get('noteScreen').options.length!==3 || get('fontPick').accept!=='.woff2') throw Error('Incomplete controls');
    get('noteScreen').value='f1';get('noteScreen').onchange();
    if(Array.from(get('notePeer').options).some(o=>o.value==='f2')) throw Error('Same-width comparison');
    get('notePeer').value='f4';
    get('noteText').value='Preserve sidebar';get('notePng').checked=true;get('notePng').onchange();
    check(2);get('next').click();
  },2800);
}
try {
  const preview=require('../src/core.js').gen(require('./fixture-golden.js')(),'full',[],[]).find(f=>f.path==='preview.html');
  const pixelResult=run('preview',preview.content.replace('</html>',()=>'<script>('+pixels+')()</script></html>'));
  assert.match(pixelResult,/Expected 2 × 1.*50\.000%.*0\.000%/);
  const ui=JSON.stringify(fs.readFileSync(path.join(__dirname,'../ui.html'),'utf8')).replace(/</g,'\\u003c');
  const html=fs.readFileSync(path.join(__dirname,'preview-harness.html'),'utf8')
    .replace('src="../ui.html"','').replace(/<\/body>\s*<\/html>\s*$/,()=>'<script>frame.srcdoc='+ui+';('+review+')()</script></body></html>');
  assert.equal(run('review',html),'012 sent');
  console.log('Browser passed: 3 panels, note and viewport handoff, 1x PNG option, wrong dimensions, 50% and 0% difference.');
} finally {fs.rmSync(temp,{recursive:true,force:true,maxRetries:4,retryDelay:300});}
