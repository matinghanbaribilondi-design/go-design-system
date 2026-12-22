// Run: node tests/ui-static.test.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ui = fs.readFileSync(path.join(__dirname, '..', 'ui.html'), 'utf8'), harness = fs.readFileSync(path.join(__dirname, 'preview-harness.html'), 'utf8');

const labels = Array.from(ui.matchAll(/data-task="\d+"><span[^>]*>\d+<\/span><span>([^<]+)/g),m=>m[1]);
const stages = Array.from(ui.matchAll(/\[(\d+), (\d+), '([^']+)'\]/g),m=>[+m[1],+m[2],m[3]]);
assert.deepEqual(labels, stages.map(t=>t[2]));
assert.match(stages.find(([a,b])=>30>=a && 30<b)[2], /Scanning pages/);
assert.match(ui, /aria-valuemin="0" aria-valuemax="5" aria-valuenow="0"/, 'slider advertises six positions');
assert.match(ui, /Hard design-system constraints enforced/);
assert.match(ui, /creative freedom/);
assert.ok(!/Rule Adherence/.test(ui), 'creativity is never presented as a rule-probability');
assert.match(ui, /id="refCssMode"[\s\S]*Reference CSS: Standalone[\s\S]*Reference CSS: Shared tokens\.css/, 'Reference CSS mode is explicit');
assert.match(ui, /refCss: S\.refCss/); assert.match(ui, /S\.progressLabel = d\.label/); assert.ok(!/send\(['"]build['"]/.test(ui), 'UI exposes no unsupported import workflow');
assert.match(ui, /agent\/context\.json[\s\S]*Download draft ZIP/, 'download reflects agent preflight readiness');
['Strict', 'Conservative', 'Balanced', 'Creative', 'Advanced Creative', 'Open'].forEach(label => assert.match(harness, new RegExp("label: '" + label + "'")));
assert.equal((harness.match(/position: [0-9]/g) || []).length, 6, 'preview harness carries six steps');
const vm = require('node:vm');
new vm.Script(ui.split('<script>')[1].split('</script>')[0]);
const nodes = {}, get = id => nodes[id] || (nodes[id] = { dataset: {}, value: '' });
const catalog = { readiness: { status: 'blocked', gaps: ['<missing>'], validation: { errorCount: 1, warningCount: 0 } },
  references: [{ id: 'fr:1', name: 'Test', file: 'reference/Test.html', page: 'API', width: 1440, height: 900, rtl: true }] };
const S = { fileName: 'Demo', files: Array.from({ length: 100 }, (_, i) => ({ path: i + '.css', content: 'متن' })) };
S.files.push({ path: 'agent/context.json', content: JSON.stringify(catalog) });
const context = { $, S, TextEncoder, drawFoot() {} };
function $(id) { return get(id); }
vm.runInNewContext(ui.slice(ui.indexOf('const esc ='), ui.indexOf('\n', ui.indexOf('const esc ='))) +
  '\n' + ui.slice(ui.indexOf('function formatBytes'), ui.indexOf('// ---------- ZIP')) + '\ndrawFiles()', context);
assert.match(get('download').textContent, /draft/);
assert.match(get('gaps').innerHTML, /&lt;missing&gt;/);
assert.equal(get('fileCount').textContent, '60 of 101');
get('moreFiles').onclick();
assert.equal(get('fileCount').textContent, '101 of 101');
get('fileSearch').value = 'context'; get('fileSearch').oninput();
assert.equal(get('fileCount').textContent, '1 of 1');
get('screenChoice').value = '0'; get('screenChoice').onchange();
assert.match(get('brief').value, /reference\/Test.html.*1440 x 900 RTL.*fr:1/);
console.log('UI static and simulated handoff tests passed');
