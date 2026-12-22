const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const core = require('../src/core.js');
const engine = require('../src/design-evidence.js');
const fixture = require('./fixture-golden.js');

function model(conflict) {
  const m = fixture();
  for (const [i,r] of m.refs.entries()) {
    r.w = 1440;
    r.rtl = true;
    const token = conflict && i ? '--color-blue-600' : '--color-primary';
    r.vars = [token,'--spacing-16'];
    r.structure.className = 'generated';
    r.structure.children = [{
      id:'sidebar-'+i, tag:'div', layerName:'منوی کناری', className:'shell',
      children:r.structure.children
    }];
    r.body = r.body.replace('<button','<div class="shell"><button').replace('</button>','</button></div>');
    r.css = '.generated {display:flex;direction:rtl;} .shell {background:var('+token+');gap:var(--spacing-16);border-radius:8px}';
  }
  delete m.enriched;
  m.validation = core.validate(m, []);
  return m;
}
function index(m) {return core.referenceIndexData(m,core.patternData(m));}
(async()=>{
  const same = index(model(false)), mixed = index(model(true));
  assert.equal(same.designDecisions.length,2);
  assert.ok(same.designDecisions.every(d=>d.status==='proposed'));
  assert.equal(mixed.designDecisions.find(d=>d.scope.property==='background').status,'conflict');
  const first = mixed.entries[0].designEvidence.regions;
  assert.equal(first[1].role,'sidebar');
  assert.equal(first[1].roleSource,'name-inference');
  assert.equal(first[2].parentId,first[1].nodeId);
  assert.equal(first[2].familyId,'set:1');
  assert.ok(!JSON.stringify(first).includes('منوی کناری'),'raw layer names stay private');
  const incomplete = model(false);
  incomplete.refs[1].truncated=true;
  assert.deepEqual(index(incomplete).designDecisions,[]);
  const names = engine.screen({structure:{id:'s',children:[{id:'a',layerName:'Discard'},{id:'b',layerName:'UsageCard'}]}});
  assert.deepEqual(names.regions.map(r=>r.role),['screen','section','card']);
  const split = model(false);
  split.refs[1].w=390;
  assert.deepEqual(index(split).designDecisions,[]);
  split.refs[1].w=1440; split.refs[1].rtl=false;
  assert.deepEqual(index(split).designDecisions,[]);
  assert.equal(engine.screen({}).status,'unavailable');
  const big=engine.screen({structure:{id:'root',tag:'div',children:Array.from({length:80},(_,i)=>({id:String(i),tag:'button'}))}});
  const late=engine.screen({structure:{id:'screen',children:[
    ...Array.from({length:90},(_,i)=>({id:'b'+i,tag:'button'})),
    {id:'outer',tag:'button',children:[{id:'end',layerName:'Sidebar v2'}]}
  ]}});
  assert.equal(late.regions.length,64);
  assert.equal(late.regions.at(-1).nodeId,'end');
  assert.equal(late.regions.at(-1).parentId,'screen');
  assert.equal(big.omitted,17);assert.equal(big.status,'partial');
  const {lookup,verifyPackage} = await import('../scripts/verify.mjs');
  const tmp = fs.mkdtempSync(path.join(__dirname,'.design-evidence-'));
  try {
    for(const f of core.gen(model(true),'full',[],[])) {
      const file = path.join(tmp,f.path);
      fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,f.content);
    }
    const skill=fs.readFileSync(path.join(tmp,'SKILL.md'),'utf8');
    assert.match(skill,/sidebar sidebar-0/);
    assert.match(skill,/sidebar --screen/);
    assert.match(skill,/LTR flex row/);
    const result = lookup(tmp,'سايدبار');
    assert.equal(result.designEvidence.length,2);
    assert.equal(result.designEvidence[0].regions[0].role,'sidebar');
    assert.ok(result.designDecisions.some(d=>d.status==='conflict'));
    assert.ok(result.rules.every(r=>r.status==='proposed' && r.requirementLevel==='may'));
    assert.equal(result.rules.length,3);
    const id = mixed.entries[0].id;
    const scoped = lookup(tmp,'سایدبار',id);
    assert.equal(scoped.matches.length,1);
    assert.equal(scoped.focus.found,true);
    assert.equal(scoped.designEvidence[0].regions.length,1);
    assert.equal(scoped.designEvidence[0].regions[0].nodeId,'sidebar-0');
    assert.equal(lookup(tmp,'header',id).focus.found,false);
    assert.deepEqual(lookup(tmp,'header',id).rules,[]);
    assert.throws(()=>lookup(tmp,'sidebar','missing'),/Unknown screen/);
    const ledgerFile=path.join(tmp,'metadata/decisions.json'), original=fs.readFileSync(ledgerFile), ledger=JSON.parse(original);
    assert.deepEqual(ledger.approvals,[]);
    assert.equal(ledger.conflicts[0].status,'open');
    ledger.proposals[0].evidenceIds=['unknown'];
    fs.writeFileSync(ledgerFile,JSON.stringify(ledger));
    assert.ok(verifyPackage(tmp).findings.some(f=>f.code==='VERIFY_RULE_TRACE'));
    fs.writeFileSync(ledgerFile,original);
    const rulesFile=path.join(tmp,'rules/design-rules.json'), initial=fs.readFileSync(rulesFile), rules=JSON.parse(initial);
    rules.rules[0].applicability.width=390;
    fs.writeFileSync(rulesFile,JSON.stringify(rules));
    assert.ok(verifyPackage(tmp).findings.some(f=>f.code==='VERIFY_RULE_TRACE'));
    fs.writeFileSync(rulesFile,initial);
    const checked=verifyPackage(tmp);
    assert.equal(checked.errors,0,JSON.stringify(checked.findings).slice(0,600));
    const file=path.join(tmp,'reference/index.json'), data=JSON.parse(fs.readFileSync(file));
    data.designDecisions[0].choices[0].evidence[0].nodeId='bad-node';
    fs.writeFileSync(file,JSON.stringify(data));
    assert.ok(verifyPackage(tmp).findings.some(f=>f.code==='VERIFY_DESIGN_EVIDENCE'));
  } finally { fs.rmSync(tmp,{recursive:true,force:true}); }
  console.log('Design evidence tests passed: RTL, Persian search, scoped choices, conflicts and trace validation.');
})().catch(err=>{console.error(err);process.exitCode=1;});
