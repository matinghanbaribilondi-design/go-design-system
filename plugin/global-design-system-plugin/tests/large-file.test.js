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
  get('next').onclick();await step('analyze');await step('generate');
  assert.equal(posts.at(-1).type,'files-done');
  assert.ok(deepReads>=5000,'explicit build traverses the selected page');
  assert.ok(get('download').textContent.includes('ZIP'));
  console.log('Large fixture passed: 300 pages, 5000 frames, 50000 nested layers, zero startup page reads, 18 cards, cancel/retry and download.');
})().catch(err=>{console.error(err);process.exitCode=1;});
