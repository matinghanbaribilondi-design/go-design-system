// Run: node tests/verify-ui.test.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { pathToFileURL } = require('node:url');

(async () => {
  const verifyScript = path.join(__dirname, '..', 'scripts', 'verify.mjs');
  const { verifyUI, verifyPackage } = await import(pathToFileURL(verifyScript).href);
  const fixture = name => path.join(__dirname, 'fixtures', name), pkg = fixture('golden-package');

  const pass = verifyUI(fixture('ui-pass'), pkg);
  assert.equal(pass.errors, 0, JSON.stringify(pass.findings));
  assert.equal(pass.metrics.componentMarkers, 1); assert.ok(pass.metrics.declarations >= 10);
  assert.match(pass.limitations[0], /cannot prove visual similarity/);

  const fail = verifyUI(fixture('ui-fail'), pkg), codes = new Set(fail.findings.map(f => f.code));
  ['UI_LITERAL_COLOR', 'UI_LITERAL_SPACING', 'UI_LITERAL_FONT', 'UI_LITERAL_SHADOW', 'UI_TOKEN_UNDEFINED', 'UI_COMPONENT_UNKNOWN', 'UI_VARIANT_INVALID', 'UI_MODE_UNSUPPORTED', 'UI_ASSET_MISSING', 'UI_LOCAL_REFERENCE'].forEach(code => assert.ok(codes.has(code), 'missing ' + code));
  assert.ok(fail.findings.filter(f => f.code === 'UI_VARIANT_INVALID').length >= 2, 'unknown IDs and invalid axis values are separate failures');
  assert.ok(fail.findings.every(f => f.severity === 'error' && f.file && f.location !== 'root' && f.message));
  assert.ok(fail.errors >= 10);

  const malformed = verifyUI(fixture('ui-malformed'), pkg);
  assert.ok(malformed.findings.some(f => f.code === 'UI_CSS_MALFORMED'), 'unbalanced CSS is diagnosed without crashing');
  assert.equal(verifyUI(fixture('ui-empty'), pkg).findings.some(f => f.code === 'UI_SOURCE_MISSING'), true);

  const temp = path.join(os.tmpdir(), 'gds-ui-verify-' + process.pid);
  fs.rmSync(temp, { recursive: true, force: true }); fs.mkdirSync(temp, { recursive: true });
  const noContext = verifyUI(fixture('ui-pass'), temp);
  assert.ok(noContext.findings.some(f => f.code === 'UI_PACKAGE_CONTEXT_MISSING'));
  fs.writeFileSync(path.join(temp, 'tokens.css'), fs.readFileSync(path.join(pkg, 'tokens.css'))); fs.mkdirSync(path.join(temp, 'components'));
  fs.writeFileSync(path.join(temp, 'components', 'index.json'), '{invalid');
  assert.ok(verifyUI(fixture('ui-pass'), temp).findings.some(f => f.code === 'UI_PACKAGE_INVALID'));
  fs.rmSync(temp, { recursive: true, force: true });

  const strictUi = fs.mkdtempSync(path.join(os.tmpdir(), 'gds-strict-ui-'));
  try {
    fs.copyFileSync(path.join(pkg, 'tokens.css'), path.join(strictUi, 'tokens.css'));
    fs.copyFileSync(path.join(pkg, 'components.css'), path.join(strictUi, 'components.css'));
    const markup = '<html><head><link rel="stylesheet" href="tokens.css"><link rel="stylesheet" href="components.css"></head><body><button data-component-family-id="set:1" data-component-id="v:medium" class="button-golden">Continue</button></body></html>';
    fs.writeFileSync(path.join(strictUi, 'index.html'), markup);
    fs.writeFileSync(path.join(strictUi, 'app.css'), '.custom { padding: var(--spacing-16); }');
    const strictPass = verifyUI(strictUi, pkg, { strict: true });
    assert.equal(strictPass.errors, 0, JSON.stringify(strictPass.findings));
    assert.ok(strictPass.metrics.usedPackageTokens.includes('--spacing-16'));
    const entry=path.join(strictUi,'index.html');
    fs.writeFileSync(entry,markup.replace('<link rel="stylesheet" href="tokens.css">','<!-- <link rel="stylesheet" href="tokens.css"> -->'));
    assert.ok(verifyUI(strictUi,pkg,{strict:true}).findings.some(f=>f.code==='UI_STYLESHEET_UNLINKED'));
    fs.writeFileSync(entry,markup.replace('href="tokens.css"','href="bundle.css"'));
    fs.writeFileSync(path.join(strictUi,'bundle.css'),'@import "./tokens.css";');
    assert.equal(verifyUI(strictUi,pkg,{strict:true}).errors,0);
    fs.writeFileSync(entry,markup);
    fs.unlinkSync(path.join(strictUi,'tokens.css'));
    assert.ok(verifyUI(strictUi,pkg,{strict:true}).findings.some(f=>f.code==='UI_STYLESHEET_MISSING'));
    fs.copyFileSync(path.join(pkg,'tokens.css'),path.join(strictUi,'tokens.css'));
    fs.writeFileSync(path.join(strictUi, 'app.css'), ':root { --new-token: var(--spacing-16); --color-primary: var(--color-blue-600); } .custom { padding: var(--new-token); }');
    fs.writeFileSync(path.join(strictUi, 'index.html'), '<html><body><button>Continue</button></body></html>');
    const strictFail = verifyUI(strictUi, pkg, { strict: true });
    ['UI_TOKEN_REDEFINED', 'UI_TOKEN_UNAPPROVED', 'UI_TOKEN_UNDEFINED', 'UI_COMPONENT_EVIDENCE_MISSING'].forEach(code => assert.ok(strictFail.findings.some(f => f.code === code), code));
  } finally { fs.rmSync(strictUi, { recursive: true, force: true }); }

  const cli = spawnSync(process.execPath, [verifyScript, 'ui', fixture('ui-fail'), '--package', pkg, '--json'], { encoding: 'utf8' });
  assert.equal(cli.status, 1, cli.stderr); const output = JSON.parse(cli.stdout);
  assert.equal(output.mode, 'ui'); assert.ok(output.findings.some(f => f.code === 'UI_LITERAL_COLOR'));
  assert.equal(verifyPackage(pkg).errors, 0, 'package mode still works independently');
  console.log('verify UI tests passed: ' + codes.size + ' rule families');
})().catch(e => { console.error(e); process.exit(1); });
