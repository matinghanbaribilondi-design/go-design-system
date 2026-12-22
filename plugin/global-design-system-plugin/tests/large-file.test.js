// Stress the assembled plugin and iframe message flow without loading a real Figma document.
const assert = require('node:assert/strict');
const fs = require('node:fs'), vm = require('node:vm');
const posts = [], messages = [];
let reads = 0, loads = 0, deepReads = 0;
const layers=Array.from({length:50000},()=>({type:'RECTANGLE'}));
const frames = Array.from({length: 5000}, (_,i) => ({
  id: 'fr:'+i, type: 'FRAME', name: 'Frame '+i, width: 1440, height: 900,
  get children(){ deepReads++; return i === 0 ? layers : []; },
  findAllWithCriteria(){ throw Error('Frame picker scanned descendants'); }
}));
const pages = Array.from({length: 300}, (_,i) => ({
  id: 'pg:'+i, type:'PAGE', name: 'Page '+i,
  get children(){ assert.equal(i,0); reads++; return frames; },
  async loadAsync(){ assert.equal(i,0); loads++; }
}));
const empty = async () => [];
global.__html__ = '';
global.figma = {
  root:{name:'Large fixture',children:pages}, currentPage:pages[0], showUI(){},
  ui:{postMessage:m=>posts.push(m)}, clientStorage:{async getAsync(){},async setAsync(){}},
  getNodeByIdAsync: async id=>pages.find(p=>p.id===id),
  variables:{getLocalVariablesAsync:empty,getLocalVariableCollectionsAsync:empty},
  getLocalTextStylesAsync:empty,getLocalPaintStylesAsync:empty,getLocalEffectStylesAsync:empty
};
require('../code.js');
const send = msg => figma.ui.onmessage(msg);
const html = fs.readFileSync(require.resolve('../ui.html'),'utf8');
const elements = new Map();
for(const [,id] of html.matchAll(/\bid="([^"$]+)"/g)){
  assert.ok(!elements.has(id), 'duplicate ID '+id);
  elements.set(id,{style:{}, dataset:{}, children:[],classList:{add(){},remove(){},toggle(){},contains(){return true;}},
    addEventListener(){},setAttribute(){},querySelectorAll(){return [];},focus(){},replaceChildren(){},appendChild(){}});
}
const get=id=>{assert.ok(elements.has(id),'missing UI control '+id);return elements.get(id);};
const window = {};
const doc={getElementById:get,querySelectorAll:()=>[],querySelector:()=>({}),addEventListener(){},createElement:()=>({})};
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0],{window,document:doc,parent:{postMessage:m=>messages.push(m.pluginMessage)},TextEncoder,clearInterval,setInterval:()=>1});
function reply(m){window.onmessage({data:{pluginMessage:m}});}
async function step(type){
  const msg=messages.shift(); assert.equal(msg.type,type);
  posts.length=0; await send(msg);
  for(const p of posts){assert.notEqual(p.type,'error',p.data.message);reply(p);}
}
(async()=>{
  await step('discover');
  assert.equal(loads+reads+deepReads,0);
  get('next').onclick();
  let ticks=0;
  const timer=setInterval(()=>ticks++,1);
  try{await step('frames');}finally{clearInterval(timer);}
  assert.ok(ticks>0,'picker yields to host');
  assert.equal(loads,1);assert.equal(deepReads,0);
  assert.equal((get('refGrid').innerHTML.match(/class="ref-card/g)||[]).length,18);
  get('newer').onclick();assert.match(get('range').textContent,/19–36 of 5000/);
  get('next').onclick();assert.equal(messages.length,0,'review waits for approval');
  get('next').onclick();const plan=messages.shift();
  assert.equal(plan.sel.componentScope,'selected');
  const pending=send(plan);get('back').onclick();await send(messages.shift());await pending;
  assert.equal(posts.at(-1).type,'export-cancelled');reply(posts.at(-1));
  get('next').onclick();await step('analyze');
  assert.ok(posts.some(m=>m.type==='progress' && m.data.label.startsWith('Scanning layers')));
  await step('generate');
  assert.equal(posts.at(-1).type,'files-done');
  assert.ok(deepReads>=5000,'explicit build traverses the selected page');
  assert.ok(get('download').textContent.includes('ZIP'));
  let active=0, peak=0, calls=0;
  layers.push(...Array.from({length:19},(_,i)=>({
    type:'INSTANCE',id:'inst:'+i,
    get children(){throw Error('expanded an instance');},
    async getMainComponentAsync(){
      calls++; peak=Math.max(peak,++active);
      await new Promise(resolve=>setTimeout(resolve,1));
      active--; return null;
    }
  })));
  const before=deepReads;
  await send({type:'detect',sel:{...plan.sel,refFrameIds:['fr:0']}});
  assert.equal(posts.at(-1).type,'deps',JSON.stringify(posts.at(-1)));
  assert.equal(deepReads-before,5000,'selected reference is scanned only once');
  assert.equal(calls,19,'including the last partial batch');
  assert.equal(peak,8,'bounded concurrent main-component reads');
  const countBefore = deepReads;
  const originalLookup = figma.getNodeByIdAsync;
  frames[0].parent = pages[0];
  figma.getNodeByIdAsync = async id=>id==='fr:0'?frames[0]:originalLookup(id);
  calls=0;
  await send({type:'detect',sel:{...plan.sel,componentScope:'references',pageIds:['pg:0','pg:1'],refFrameIds:['fr:0']}});
  assert.equal(posts.at(-1).type,'deps',JSON.stringify(posts.at(-1)));
  assert.equal(deepReads-countBefore,1,'only the chosen frame is traversed');
  assert.equal(calls,19,'linked instances are still resolved');
  assert.equal(plan.sel.styleIds,null,'the UI does not filter out all local styles');
  assert.equal(plan.sel.strictRefs,true);
  console.log('Reference-only discovery: 1 frame subtree vs 5000, same 19 instance reads.');
  let startLookup, valueReads=0;
  const waiting = new Promise(resolve=>{startLookup=resolve;});
  figma.variables.getLocalVariablesAsync=async()=>[{id:'v',name:'color',variableCollectionId:'c',resolvedType:'COLOR',
    get valuesByMode(){valueReads++;return {m:{type:'VARIABLE_ALIAS',id:'remote'}};}}];
  figma.variables.getLocalVariableCollectionsAsync=async()=>[{id:'c',name:'Colors',defaultModeId:'m',modes:[{name:'Day',modeId:'m'}]}];
  figma.variables.getVariableByIdAsync=()=>{startLookup();return new Promise(()=>{});};
  figma.variables.getVariableCollectionByIdAsync=async()=>null;
  const request={...plan,sel:{...plan.sel,collectionIds:['c'],pageIds:[],icons:false}};
  const blocked=send(request);
  await waiting;
  assert.match(posts.at(-1).data.label,/Library aliases/);
  await send({type:'cancel-export'});
  await blocked;
  assert.equal(posts.at(-1).type,'export-cancelled');
  figma.variables.getVariableByIdAsync=async()=>null;
  await send(request);
  assert.equal(posts.at(-1).type,'analysis',JSON.stringify(posts.at(-1)));
  assert.equal(valueReads,2,'one valuesByMode read per build, even on retry');
  console.log('Large fixture passed: 300 pages, 5000 frames, 50000 nested layers, zero startup page reads, 18 cards, cancel/retry and download.');
})().catch(err=>{console.error(err);process.exitCode=1;});
