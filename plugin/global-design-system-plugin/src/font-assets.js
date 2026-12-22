// The caller supplies fonts explicitly. No access to the installed font files.
const FontAssets = (() => {
  function prepare(files, attested) {
    if (!files || !files.length) return [];
    if (!Array.isArray(files) || attested !== true) throw Error('Confirm redistribution rights before including fonts.');
    const result = [];
    let size = 0;
    for (const file of files) {
      const family=String(file.family || '').trim(), weight=String(file.weight || '').trim();
      if (!family || family.length>120 || /[\x00-\x1f"\\<>;{}]/.test(family)) throw Error('Enter the exact Figma font family.');
      const bounds=weight.split(/\s+/).map(Number);
      if (bounds.length>2 || bounds.some(v=>!Number.isInteger(v)||v<1||v>1000) || bounds[1]<=bounds[0]) throw Error('Use a weight such as 400 or a variable range such as 100 900.');
      const [low,high=low]=bounds;
      if (result.some(r=>r.family===family && r.min<=high && r.max>=low)) throw Error('Overlapping weights for '+family);
      const data = file.content;
      if (typeof data!=='string' || !/^d09GM[g-v]/.test(data) || data.length<64) throw Error('Expected a validated WOFF2 file.');
      size+=data.length;
      if (size>16*1024*1024) throw Error('Choose up to 12 MiB of WOFF2 files.');
      result.push({family,min:low,max:high,path:'assets/fonts/face-'+(result.length+1)+'.woff2',content:data});
    }
    return result;
  }
  const records = model => model.fontFiles || [];
  function covers(model,family,weights) {
    const rows=records(model).filter(f=>f.family===family);
    return rows.length>0 && (Array.isArray(weights) && weights.length ? weights : [400]).every(w=>rows.some(f=>w>=f.min && w<=f.max));
  }
  function css(model,prefix) {
    return records(model).map(f=>'@font-face{font-family:"'+f.family+'";src:url("'+prefix+f.path+'") format("woff2");font-weight:'+f.min+(f.min===f.max?'':' '+f.max)+';font-style:normal;font-display:swap;}\n').join('');
  }
  function external(model, families) {
    const missing={};
    for (const [family,raw] of Object.entries(families || {})) {
      const weights=Array.isArray(raw) && raw.length ? raw : [400];
      if (!covers(model,family,weights)) missing[family]=weights.filter(w=>!covers(model,family,[w]));
    }
    return missing;
  }
  function index(model) {
    return records(model).map(({family,min,max,path})=>({family,min,max,path,format:'woff2',source:'user-provided',redistribution:'user-attested'}));
  }
  function catalog(model, binaries, isGoogleFont, styleWeight) {
    const families = new Map();
    function include(family,weights,owner) {
      if (!family) return;
      if (!families.has(family)) families.set(family,new Map());
      const usage=families.get(family);
      for (const w of Array.isArray(weights) && weights.length ? weights : [400]) {
        if (!usage.has(w)) usage.set(w,new Set());
        usage.get(w).add(owner);
      }
    }
    for (const style of model.styles.text || []) include(style.family,[styleWeight(style.fstyle)],'style:'+style.name);
    for (const ref of (model.refs || []).concat((model.componentHtml && model.componentHtml.ok) || [])) {
      for (const [family,weights] of Object.entries(ref.fonts || {})) include(family,weights,ref.id || ref.name);
    }
    function ownersOf(entries) {
      const result=new Set();
      for (const [,users] of entries) for (const user of users) result.add(user);
      return [...result].sort();
    }
    const fonts=[], assets=[], unknown={status:'unknown',spdx:null,evidence:null};
    for (const face of index(model)) {
      const matches=[...(families.get(face.family) || [])].filter(([w])=>w>=face.min && w<=face.max);
      fonts.push({id:'font:'+face.path,name:face.family,status:'bundled',source:face.source,path:face.path,
        min:face.min,max:face.max,weights:matches.map(([w])=>w).sort((a,b)=>a-b),
        usedBy:ownersOf(matches),
        license:{status:'user-attested',spdx:null,evidence:'Explicit redistribution confirmation in export UI'},
        fingerprint:binaries.get(face.path)});
    }
    for(const [family,usage] of families) {
      const missing=[...usage].filter(([w])=>!covers(model,family,[w]));
      if (!missing.length) continue;
      fonts.push({id:'font:external:'+family,name:family,status:isGoogleFont(family)?'google':'custom-missing',
        source:'design',path:null,weights:missing.map(([w])=>w).sort((a,b)=>a-b),
        usedBy:ownersOf(missing),license:unknown,fingerprint:null});
    }
    const owners=new Map();
    for (const ref of model.refs || []) {
      for (const file of ref.files || []) {
        const key='reference/'+file.path;
        if (!owners.has(key)) owners.set(key,new Set());
        owners.get(key).add(ref.id);
      }
      if (ref.baseline) owners.set(ref.baseline.path,new Set([ref.id]));
    }
    for (const [path,fingerprint] of binaries) {
      if (path.startsWith('assets/fonts/')) continue;
      assets.push({id:'asset:'+path,kind:path.startsWith('visual/')?'visual-baseline':'figma-image',path,
        usedBy:[...(owners.get(path) || [])].sort(),license:unknown,fingerprint});
    }
    const order=(a,b)=>a.id.localeCompare(b.id);
    return {schemaVersion:'1.0.0',fonts:fonts.sort(order),assets:assets.sort(order)};
  }
  return {prepare,covers,css,external,index,catalog};
})();
if (typeof module !== 'undefined') module.exports=FontAssets;
