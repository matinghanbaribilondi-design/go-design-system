// Run: node tests/reference-timeout.test.js
const assert = require('node:assert/strict');
const core = require('../src/core.js');

(async () => {
  assert.equal(core.ENGINE_RENDER_TIMEOUT_MS, 30000);
  assert.equal(await core.withTimeout(Promise.resolve('ok'), 1000, 'Render'), 'ok');
  const started = Date.now(); let error = null;
  try { await core.withTimeout(new Promise(() => {}), 40, 'Reference "Slow"'); } catch (caught) { error = caught; }
  assert.ok(error); assert.match(error.message, /Reference "Slow" timed out after/); assert.ok(Date.now() - started < 1000, 'timeout does not wait for the hung promise');
  await assert.rejects(core.waitForRead(new Promise(()=>{}), 'Library aliases', 40), /Library aliases timed out/);
  console.log('reference timeout tests passed');
})().catch(error => { console.error(error); process.exit(1); });
