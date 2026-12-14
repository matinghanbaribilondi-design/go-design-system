// Run: node tests/engine-source.test.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..'), engine = path.join(ROOT, 'engines', 'fig-engine');
const source = process.env.HTML_GENERATOR_DIR || 'C:/Users/matin.ghanbari/Desktop/git hub/figma-ai/html-generator';
const meta = JSON.parse(fs.readFileSync(path.join(engine, 'ENGINE.json'), 'utf8'));

assert.equal(meta.primarySource, 'html-generator');
assert.equal(meta.renderer, 'pixel-perfect-html-generator');
assert.equal(meta.source.htmlGenerator.role, 'renderer-and-export-engine');
assert.ok(path.resolve(meta.source.htmlGenerator.path).replace(/\\/g, '/').toLowerCase().endsWith('/html-generator'));

if (!fs.existsSync(source)) {
  console.log('engine source drift skipped: html-generator checkout is unavailable at ' + source);
  process.exit(0);
}
const declaredVersion = JSON.parse(fs.readFileSync(path.join(source, 'package.json'), 'utf8')).version;
assert.equal(meta.source.htmlGenerator.version, declaredVersion, 'ENGINE.json version drifted from html-generator');
const rows = fs.readFileSync(path.join(engine, 'VENDOR-FILES.txt'), 'utf8').trim().split(/\r?\n/).filter(Boolean);
assert.ok(rows.length > 0);
rows.forEach(row => {
  const match = /^html-generator\/(.+?)\s+[a-f0-9]+$/.exec(row);
  assert.ok(match, 'unexpected vendor row: ' + row);
  const rel = match[1], sourceFile = path.join(source, rel), vendorFile = path.join(engine, 'vendor', 'html-generator', rel);
  assert.ok(fs.existsSync(sourceFile), 'html-generator source file is missing: ' + rel);
  assert.equal(fs.readFileSync(vendorFile, 'utf8'), fs.readFileSync(sourceFile, 'utf8'), 'vendor drift: ' + rel + ' (run npm run sync-engine:build)');
});
console.log('engine source drift tests passed: ' + rows.length + ' files at html-generator v' + declaredVersion);
