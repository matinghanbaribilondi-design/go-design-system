// Run: node tests/engine-source.test.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..'), engine = path.join(ROOT, 'engines', 'fig-engine');
const source = process.env.FIG_ENGINE_HTML_GENERATOR || process.env.HTML_GENERATOR_DIR || path.resolve(ROOT, '../../../figma-ai/html-generator');
const meta = JSON.parse(fs.readFileSync(path.join(engine, 'ENGINE.json'), 'utf8'));

assert.equal(meta.primarySource, 'html-generator');
assert.equal(meta.renderer, 'pixel-perfect-html-generator');
assert.equal(meta.source.htmlGenerator.role, 'renderer-and-export-engine');
assert.ok(path.resolve(meta.source.htmlGenerator.path).replace(/\\/g, '/').toLowerCase().endsWith('/html-generator'));

const crypto = require('node:crypto');
const hasSource = fs.existsSync(source);
const combined = crypto.createHash('sha1');
if (hasSource) {
  const declaredVersion = JSON.parse(fs.readFileSync(path.join(source, 'package.json'), 'utf8')).version;
  assert.equal(meta.source.htmlGenerator.version, declaredVersion, 'ENGINE.json version drifted from html-generator');
}
const rows = fs.readFileSync(path.join(engine, 'VENDOR-FILES.txt'), 'utf8').trim().split(/\r?\n/).filter(Boolean);
assert.ok(rows.length > 0);
assert.equal(rows.length, meta.files);
rows.forEach(row => {
  const match = /^html-generator\/(.+?)\s+([a-f0-9]+)$/.exec(row);
  assert.ok(match, 'unexpected vendor row: ' + row);
  const rel = match[1], sourceFile = path.join(source, rel), vendorFile = path.join(engine, 'vendor', 'html-generator', rel);
  const contents = fs.readFileSync(vendorFile,'utf8');
  const digest = value => crypto.createHash('sha1').update(value).digest('hex').slice(0,10);
  const lf = contents.replace(/\r\n/g,'\n');
  assert.ok([digest(contents),digest(lf),digest(lf.replace(/\n/g,'\r\n'))].includes(match[2]),'vendor fingerprint drift: '+rel);
  combined.update('html-generator/'+rel+'\0'+match[2]+'\0');
  if (!hasSource) return;
  assert.ok(fs.existsSync(sourceFile), 'html-generator source file is missing: ' + rel);
  assert.equal(lf, fs.readFileSync(sourceFile, 'utf8').replace(/\r\n/g,'\n'), 'vendor drift: ' + rel + ' (run npm run sync-engine:build)');
});
assert.equal(combined.digest('hex').slice(0,12),meta.filesHash);
console.log('Engine fingerprints passed for '+rows.length+' files. '+(hasSource?'Source checkout matched.':'No external checkout available.'));
