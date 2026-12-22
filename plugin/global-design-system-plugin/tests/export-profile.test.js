const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const core = require('../src/core.js');
const fonts = require('../src/font-assets.js');
const fixture = require('./fixture-golden.js');

(async function run() {
  const {verifyPackage, lookup} = await import('../scripts/verify.mjs');
  // Synthetic payload exercises transport only. The UI uses the browser font decoder.
  const content = Buffer.concat([Buffer.from('wOF2'),Buffer.alloc(50)]).toString('base64');
  const font = {family:'Inter',weight:'100 900',content};
  assert.throws(()=>fonts.prepare([font],false), /rights/);
  assert.throws(()=>fonts.prepare([font,font],true), /Overlapping/);
  assert.throws(()=>fonts.prepare([{...font,weight:'900 200'}],true), /weight/);
  assert.throws(()=>fonts.prepare([{...font,content:'123'}],true), /WOFF2/);
  assert.deepEqual(fonts.external({fontFiles:fonts.prepare([{...font,weight:'400'}],true)}, {Inter:[400,700]}),{Inter:[700]});
  const m=fixture();
  delete m.enriched;
  m.fontFiles=fonts.prepare([font],true);
  const [a,b]=m.refs;
  a.intent='Preserve the navigation.';
  a.compareTo=b.id;
  a.baseline={path:'visual/frame-1.png',content:Buffer.from('transport test').toString('base64')};
  a.structure.layout={layoutMode:'VERTICAL'};
  b.structure.layout={layoutMode:'HORIZONTAL'};
  a.behavior={omitted:0,unreadable:0,interactions:[{nodeId:'i:1',action:'NODE',navigation:'OVERLAY',trigger:'ON_HOVER',destinationId:b.id,durationSeconds:0.2}]};
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'gds-test-profile-'));
  try {
    for (const mode of ['standalone','shared']) {
      m.refCss=mode;
      delete m.enriched;
      m.validation=core.validate(m,[]);
      const files=core.gen(m,'full',[],[]);
      for (const f of files) {
        const filename=path.join(dir,f.path);
        fs.mkdirSync(path.dirname(filename),{recursive:true});
        fs.writeFileSync(filename,f.binary?Buffer.from(f.content,'base64'):f.content);
        if (!f.binary) assert.ok(!f.content.includes(content), 'binary duplicated in '+f.path);
      }
      const read=p=>fs.readFileSync(path.join(dir,p),'utf8');
      const report=verifyPackage(dir);
      assert.equal(report.errors,0,JSON.stringify(report.findings));
      assert.ok(read('tokens.css').includes('url("assets/fonts/face-1.woff2")'));
      const home=read('reference/Home.html');
      assert.ok(!home.includes('fonts.googleapis.com'));
      assert.ok(home.includes(mode==='standalone'?'../assets/fonts/face-1.woff2':'../tokens.css'));
      const view=read('preview.html');
      assert.match(view,/data-png="visual\/frame-1.png"/);
      assert.ok(view.includes('installVisualReview();'));
      const context=JSON.parse(read('agent/context.json'));
      assert.equal(context.bundledFonts[0].min,100);
      const inventory=JSON.parse(read('assets/index.json'));
      assert.deepEqual(inventory.fonts[0].weights,[400,700]);
      assert.equal(inventory.assets[0].path,a.baseline.path);
      assert.equal(inventory.fonts[0].license.status,'user-attested');
      inventory.fonts[0].license.status='unknown';
      fs.writeFileSync(path.join(dir,'assets/index.json'),JSON.stringify(inventory));
      assert.ok(verifyPackage(dir).findings.some(f=>f.code==='VERIFY_ASSET_CATALOG'));
      const index=JSON.parse(read('reference/index.json')), entry=index.entries.find(r=>r.id===a.id);
      assert.equal(entry.fonts[0].source,'bundled');
      assert.equal(entry.intent.text,a.intent);
      assert.deepEqual(entry.viewportComparison.changes[0].fields.layoutMode,['VERTICAL','HORIZONTAL']);
      assert.ok(!index.entries.find(r=>r.id===b.id).viewportComparison);
      const info=lookup(dir,'button',a.id).designEvidence[0];
      assert.deepEqual(info.intent,entry.intent);
      assert.equal(info.behavior.interactions[0].targetFile,'reference/Settings.html');
      assert.equal(info.viewportComparison.to.width,1440);
      assert.equal(info.baseline,a.baseline.path);
      entry.behavior.interactions[0].targetFile='reference/Home.html';
      entry.viewportComparison.changes[0].fields.layoutMode[0]='NOT_OBSERVED';
      fs.writeFileSync(path.join(dir,'reference/index.json'),JSON.stringify(index));
      fs.writeFileSync(path.join(dir,m.fontFiles[0].path),Buffer.alloc(54));
      const findings=verifyPackage(dir).findings;
      assert.equal(findings.filter(f=>f.code==='VERIFY_DESIGN_EVIDENCE').length,2);
      assert.ok(findings.some(f=>f.code==='VERIFY_BINARY_CHANGED'));
    }
    console.log('Export profile passed: fonts, viewport pair, intent, actions, baseline, lookup and tamper detection.');
  } finally {
    fs.rmSync(dir,{recursive:true,force:true});
  }
})().catch(e=>{console.error(e);process.exitCode=1;});
