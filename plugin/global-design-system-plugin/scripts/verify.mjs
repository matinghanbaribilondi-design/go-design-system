#!/usr/bin/env node
// Standalone verification for a downloaded package. It rebuilds no model: every
// cross-file claim it checks is stated by the package itself.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SCHEMA_DIR = path.join(ROOT, 'schemas');
const TEXT = /\.(?:md|html|css|json|mjs)$/i;

function finding(code, severity, file, location, message) {
  return { code, severity, file, location: location || 'root', message };
}

function kindOf(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  if (Number.isInteger(value)) return 'integer';
  return typeof value;
}

function equalJson(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

function nameHash(value) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) { hash ^= value.charCodeAt(i); hash = Math.imul(hash, 16777619); }
  return (hash >>> 0).toString(36);
}

function contentFingerprint(value) {
  const text = String(value || '');
  return 'fnv1a32-dual:' + nameHash(text) + '-' + nameHash('\u0000' + text) + '-' + text.length.toString(36);
}

export function validateSchema(schema, value, at = '$', out = []) {
  if (!schema || typeof schema !== 'object') return out;
  const actual = kindOf(value), types = schema.type === undefined ? [] : [].concat(schema.type);
  if (types.length && !types.some(t => t === actual || (t === 'number' && actual === 'integer'))) {
    out.push({ path: at, message: 'expected ' + types.join('|') + ', got ' + actual });
    return out;
  }
  if (schema.const !== undefined && !equalJson(schema.const, value)) out.push({ path: at, message: 'must equal ' + JSON.stringify(schema.const) });
  if (Array.isArray(schema.enum) && !schema.enum.some(x => equalJson(x, value))) out.push({ path: at, message: 'is not one of ' + JSON.stringify(schema.enum) });
  if (actual === 'string') {
    if (schema.minLength !== undefined && value.length < schema.minLength) out.push({ path: at, message: 'is shorter than ' + schema.minLength });
    if (schema.pattern && !(new RegExp(schema.pattern).test(value))) out.push({ path: at, message: 'does not match ' + schema.pattern });
  }
  if (actual === 'integer' || actual === 'number') {
    if (schema.minimum !== undefined && value < schema.minimum) out.push({ path: at, message: 'is less than ' + schema.minimum });
  }
  if (actual === 'array') {
    if (schema.minItems !== undefined && value.length < schema.minItems) out.push({ path: at, message: 'has fewer than ' + schema.minItems + ' item(s)' });
    if (schema.items) value.forEach((item, i) => validateSchema(schema.items, item, at + '[' + i + ']', out));
  }
  if (actual === 'object') {
    (schema.required || []).forEach(key => { if (!Object.prototype.hasOwnProperty.call(value, key)) out.push({ path: at, message: 'is missing required ' + key }); });
    Object.entries(schema.properties || {}).forEach(([key, sub]) => { if (Object.prototype.hasOwnProperty.call(value, key)) validateSchema(sub, value[key], at + '.' + key, out); });
  }
  return out;
}

function readPackage(root) {
  const files = new Map();
  const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).forEach(entry => {
    const full = path.join(dir, entry.name), rel = path.relative(root, full).split(path.sep).join('/');
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile()) files.set(rel, TEXT.test(rel) ? fs.readFileSync(full, 'utf8') : null);
  });
  walk(root);
  return files;
}

function resolveLocal(from, raw) {
  let value = String(raw || '').trim();
  if (!value || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(value)) return null;
  const hash = value.indexOf('#'), anchor = hash >= 0 ? value.slice(hash + 1) : '';
  value = value.slice(0, hash >= 0 ? hash : undefined).split('?')[0];
  if (!value && anchor) return { path: from, anchor };
  try { value = decodeURIComponent(value); } catch { return { invalid: true, anchor }; }
  const parts = (value.startsWith('/') ? [] : from.split('/').slice(0, -1)).concat(value.split('/')), normalized = [];
  for (const part of parts) {
    if (!part || part === '.') continue;
    if (part === '..') { if (!normalized.length) return { invalid: true, anchor }; normalized.pop(); }
    else normalized.push(part);
  }
  return { path: normalized.join('/'), anchor };
}

function anchorOf(value) {
  return String(value).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
}

function checkReference(files, from, raw, location, out) {
  const target = resolveLocal(from, raw);
  if (!target) return;
  if (target.invalid) { out.push(finding('VERIFY_INVALID_REFERENCE', 'error', from, location, 'Invalid package-relative reference "' + raw + '".')); return; }
  const targetPath = target.path || from, content = files.get(targetPath);
  if (!files.has(targetPath)) { out.push(finding('VERIFY_BROKEN_REFERENCE', 'error', from, location, 'Target "' + raw + '" does not exist.')); return; }
  if (!target.anchor || typeof content !== 'string') return;
  const anchor = decodeURIComponent(target.anchor), found = /\.md$/i.test(targetPath)
    ? (content.match(/^#{1,6}\s+.+$/gm) || []).some(h => anchorOf(h.replace(/^#{1,6}\s+/, '')) === anchor)
    : new RegExp('\\bid=["\\\']' + anchor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '["\\\']').test(content);
  if (!found) out.push(finding('VERIFY_BROKEN_ANCHOR', 'error', from, location, 'Anchor "' + anchor + '" does not exist in ' + targetPath + '.'));
}

export function verifyPackage(packageDir) {
  const root = path.resolve(packageDir);
  if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) throw new Error('Package directory does not exist: ' + root);
  const files = readPackage(root), findings = [], parsed = {};
  ['SKILL.md', 'design.md', 'tokens.css'].forEach(name => { if (!files.has(name)) findings.push(finding('VERIFY_REQUIRED_FILE', 'error', name, 'root', 'Required package file is missing.')); });

  const schemaFor = {
    'assets/index.json': 'assets-index.schema.json',
    'rules/index.json': 'rules-index.schema.json',
    'rules/design-rules.json': 'design-rules.schema.json',
    'metadata/decisions.json': 'decisions.schema.json',
    'agent/context.json': 'agent-context.schema.json',
    'manifest.json': 'manifest.schema.json',
    'metadata/token-map.json': 'token-map.schema.json',
    'components/index.json': 'components-index.schema.json',
    'reference/index.json': 'reference-index.schema.json',
    'metadata.json': 'metadata.schema.json',
    'validation-report.json': 'validation-report.schema.json',
    'icons.json': 'icons.schema.json'
  };
  Object.entries(schemaFor).forEach(([file, schemaName]) => {
    if (!files.has(file)) return;
    try { parsed[file] = JSON.parse(files.get(file)); }
    catch (e) { findings.push(finding('VERIFY_JSON_INVALID', 'error', file, 'root', e.message)); return; }
    try {
      const schema = JSON.parse(fs.readFileSync(path.join(SCHEMA_DIR, schemaName), 'utf8'));
      validateSchema(schema, parsed[file]).forEach(e => findings.push(finding('VERIFY_SCHEMA_INVALID', 'error', file, e.path, e.message)));
    } catch (e) {
      findings.push(finding('VERIFY_SCHEMA_UNREADABLE', 'error', file, 'root', 'Could not load ' + schemaName + ': ' + e.message));
    }
  });

  files.forEach((content, file) => {
    if (content === null) return;
    if (/\.md$/i.test(file)) {
      const re = /!?\[[^\]]*\]\(\s*(?:<([^>]+)>|([^\s)]+))(?:\s+[^)]*)?\)/g, at = () => 'line ' + content.slice(0, re.lastIndex).split('\n').length;
      let m; while ((m = re.exec(content))) checkReference(files, file, m[1] || m[2], at(), findings);
    }
    if (/\.html$/i.test(file)) {
      const re = /\b(href|src|data-go)\s*=\s*["']([^"']+)["']/g, at = () => 'line ' + content.slice(0, re.lastIndex).split('\n').length;
      const ref = (parsed['reference/index.json']?.entries || []).find(r => r.file === file);
      const unresolved = new Set((ref?.links || []).filter(l => l.status === 'unresolved-in-package').map(l => l.destinationId));
      let m; while ((m = re.exec(content))) { if (m[1] === 'data-go' && unresolved.has(m[2])) continue; checkReference(files, file, m[2], at(), findings); }
      if (file.startsWith('reference/') && /<script\b/i.test(content)) findings.push(finding('VERIFY_REFERENCE_SCRIPT', 'error', file, 'root', 'A standalone reference must not contain a script.'));
    }
    if (/\.(?:css|html)$/i.test(file)) {
      const re = /url\(\s*(['"]?)([^)'"\s]+)\1\s*\)/g, at = () => 'line ' + content.slice(0, re.lastIndex).split('\n').length;
      let m; while ((m = re.exec(content))) checkReference(files, file, m[2], at(), findings);
      const im = /@import\s+(?:url\()?\s*["']([^"']+)["']/g; while ((m = im.exec(content))) checkReference(files, file, m[1], 'line ' + content.slice(0, im.lastIndex).split('\n').length, findings);
    }
    if (/\.css$/i.test(file)) {
      const opens = (content.match(/\{/g) || []).length, closes = (content.match(/\}/g) || []).length;
      if (opens !== closes) findings.push(finding('VERIFY_CSS_BLOCK', 'error', file, 'root', 'CSS has ' + opens + ' opening and ' + closes + ' closing braces.'));
    }
  });

  // A definition in an unrelated HTML file cannot style the current document.
  const stripComments = css => css.replace(/\/\*[\s\S]*?\*\//g, '');
  const definitions = css => new Set(stripComments(css).match(/--[\w-]+(?=\s*:)/g) || []);
  const canonical = definitions(files.get('tokens.css') || '');
  files.forEach((content, file) => {
    if (typeof content !== 'string' || !/^(?:components\.css|tokens\.css|(?:components|reference)\/.*\.html)$/.test(file)) return;
    const css = stripComments(content), local = definitions(css);
    const shared = file === 'components.css' || /<link\b[^>]*href=["']\.\.\/tokens\.css["']/i.test(css);
    const missing = new Set();
    for (const [, name] of css.matchAll(/var\(\s*(--[\w-]+)/g)) {
      if (!local.has(name) && !(shared && canonical.has(name))) missing.add(name);
    }
    for (const name of missing) findings.push(finding('VERIFY_CSS_TOKEN_UNDEFINED', 'error', file, 'styles', name + ' is unavailable to this document.'));
    if (file.startsWith('components/') && (!shared || !css.includes('href="../components.css"'))) findings.push(finding('VERIFY_COMPONENT_STYLESHEET', 'error', file, 'head', 'Component preview requires both stylesheets.'));
  });
  const manifest = parsed['manifest.json'], tokenMap = parsed['metadata/token-map.json'], index = parsed['components/index.json'], referenceIndex = parsed['reference/index.json'], report = parsed['validation-report.json'], metadata = parsed['metadata.json'];
  const catalog=parsed['assets/index.json'], pointer=manifest?.dependencies?.assetIndex;
  const assetError=msg=>findings.push(finding('VERIFY_ASSET_CATALOG','error','assets/index.json','inventory',msg));
  if (pointer && (!catalog || pointer.path!=='assets/index.json' || pointer.fonts!==catalog.fonts?.length || pointer.assets!==catalog.assets?.length))
    assetError('Manifest inventory differs from asset catalog.');
  if (catalog && !findings.some(f=>f.file==='assets/index.json' && f.code==='VERIFY_SCHEMA_INVALID')) {
    const declared=new Set(), ids=new Set();
    const rows=new Map((manifest?.outputs?.files || []).filter(f=>f.binary).map(f=>[f.path,f]));
    for (const row of [...catalog.fonts,...catalog.assets]) {
      if (ids.has(row.id)) assetError('Duplicate asset ID '+row.id);
      ids.add(row.id);
      if (row.status && row.status!=='bundled') {
        if (row.path!==null || row.fingerprint!==null) assetError('External font claims a bundled file.');
        continue;
      }
      if (!row.path || !files.has(row.path) || declared.has(row.path) || files.get(row.path)!==null) {
        assetError('Missing or duplicate binary '+row.path);continue;
      }
      declared.add(row.path);
      const expected=manifest ? rows.get(row.path)?.fingerprint : contentFingerprint(fs.readFileSync(path.join(root,row.path)).toString('base64'));
      if (!expected || expected!==row.fingerprint) assetError('Invalid asset fingerprint for '+row.path);
      if (row.status==='bundled' && (row.license.status!=='user-attested' || !row.license.evidence ||
          (manifest && !manifest.dependencies?.bundledFonts?.some(f=>f.path===row.path && f.family===row.name && f.min===row.min && f.max===row.max))))
        assetError('Unconfirmed or inconsistent bundled font '+row.name);
    }
    for(const file of rows.keys()) if (!declared.has(file)) assetError('Unindexed binary '+file);
  }
  const registry = parsed['rules/index.json'], ruleFile = parsed['rules/design-rules.json'], ledger = parsed['metadata/decisions.json'];
  if (registry || ruleFile || ledger || /^2\.(?:[1-9]\d*)\./.test(manifest?.generatorVersion)) {
    const bad = message => findings.push(finding('VERIFY_RULE_TRACE', 'error', 'metadata/decisions.json', 'rules', message));
    if (!registry || !ruleFile || !ledger) bad('Incomplete design rule files.');
    else if (!findings.some(f => f.code === 'VERIFY_SCHEMA_INVALID')) {
      const byId = new Map(ruleFile.rules.map(r=>[r.id,r]));
      const frames = new Map((referenceIndex?.entries || []).map(r=>[r.id,r]));
      const observed = new Map((referenceIndex?.entries || []).map(r=>[r.id,new Map((r.designEvidence?.regions || []).map(n=>[n.nodeId,n]))]));
      const sources = new Map(ledger.evidence.map(e=>[e.id,e]));
      if (byId.size !== ruleFile.rules.length || !equalJson([...byId.keys()],registry.ruleIds)) bad('Incorrect rule inventory.');
      const proposals = new Map(ledger.proposals.map(p=>[p.subjectIds[0],p]));
      if (proposals.size !== byId.size || ledger.proposals.length !== byId.size) bad('Incorrect proposal count.');
      for (const rule of byId.values()) {
        const proposal = proposals.get(rule.id);
        if (!proposal || proposal.proposedValue !== rule.token || !equalJson(proposal.evidenceIds,rule.evidenceIds) || !rule.evidenceIds.length || !canonical.has(rule.token)) bad('Unverified proposal for '+rule.id);
        for (const id of rule.evidenceIds) {
          const e = sources.get(id), node = e && observed.get(e.sourceId)?.get(e.location.nodeId);
          const frame = e && frames.get(e.sourceId), scope = rule.applicability;
          if (!node || frame.designEvidence.status !== 'observed' || e.location.screenId !== frame.id ||
              scope.page !== frame.page || scope.width !== frame.width || scope.rtl !== frame.rtl ||
              (node.variantId || null) !== scope.variantId || node.role !== scope.role || String(node.style[rule.applicability.property]).replace(/\s/g,'') !== 'var('+rule.token+')') bad('Invalid evidence '+id);
        }
      }
      for (const c of ledger.conflicts) {
        if (c.subjectIds.length < 2 || !equalJson(c.subjectIds.map(id=>byId.get(id)?.token),c.sourceValues)) bad('Invalid conflict '+c.id);
      }
    }
  }
  if (manifest && manifest.validation && manifest.validation.errorCount > 0) findings.push(finding('VERIFY_PACKAGE_BLOCKED', 'error', 'manifest.json', 'validation', 'The exported manifest reports ' + manifest.validation.errorCount + ' source/package errors. Resolve the affected design evidence before claiming compliance.'));
  const context = parsed['agent/context.json'];
  if (context) {
    if (context.readiness && context.readiness.status === 'blocked' && !(manifest && manifest.validation && manifest.validation.errorCount > 0)) findings.push(finding('VERIFY_PACKAGE_BLOCKED', 'error', 'agent/context.json', 'readiness', 'The agent preflight reports unavailable design evidence.'));
    const resources = Array.isArray(context.resources) ? context.resources : [];
    ['AGENTS.md', 'SKILL.md', ...resources].forEach(file => { if (!files.has(file)) findings.push(finding('VERIFY_REQUIRED_FILE', 'error', file, 'agent/context.json', 'The agent package resource is missing.')); });
    if (Array.isArray(context.references)) context.references.forEach(ref => { if (ref && ref.file && !files.has(ref.file)) findings.push(finding('VERIFY_REFERENCE_FILE', 'error', 'agent/context.json', 'references', 'Reference catalog file is missing: ' + ref.file)); });
    if (Array.isArray(context.components)) context.components.forEach(family => { if (family && Array.isArray(family.variants)) family.variants.forEach(v => { if (v && v.file && !files.has(v.file)) findings.push(finding('VERIFY_COMPONENT_FILE', 'error', 'agent/context.json', 'components', 'Component catalog file is missing: ' + v.file)); }); });
  }
  if (manifest && tokenMap) {
    if (manifest.inventory.tokens !== tokenMap.stats.sourceTokens) findings.push(finding('VERIFY_TOKEN_COUNT', 'error', 'manifest.json', 'inventory.tokens', 'Manifest token count differs from token-map sourceTokens.'));
    if (!equalJson(manifest.stats.tokens, tokenMap.stats)) findings.push(finding('VERIFY_TOKEN_STATS', 'error', 'manifest.json', 'stats.tokens', 'Manifest token statistics differ from token-map statistics.'));
  }
  if (manifest && index) {
    if (manifest.inventory.componentVariants !== index.components.length || manifest.inventory.components !== index.graph.families.length) findings.push(finding('VERIFY_COMPONENT_COUNT', 'error', 'manifest.json', 'inventory', 'Manifest component counts differ from the component index.'));
    const referenceCount = referenceIndex ? referenceIndex.entries.length : index.references && index.references.stats ? index.references.stats.references : 0;
    if (manifest.inventory.references !== referenceCount || manifest.inventory.patterns !== index.patterns.stats.patterns) findings.push(finding('VERIFY_REFERENCE_COUNT', 'error', 'manifest.json', 'inventory', 'Manifest reference or pattern count differs from the reference index.'));
    if (!equalJson(manifest.stats.patterns, index.patterns.stats) || !equalJson(manifest.stats.references, index.references.stats)) findings.push(finding('VERIFY_SHARED_STATS', 'error', 'manifest.json', 'stats', 'Manifest and index statistics were not generated from the same calculation.'));
    if (index.coverage.exportedVariants !== index.components.length || index.coverage.failedVariants !== index.failed.length) findings.push(finding('VERIFY_COMPONENT_COVERAGE', 'error', 'components/index.json', 'coverage', 'Component coverage does not match exported and failed rows.'));
    if (index.graph.stats.exportedVariants !== index.components.length || index.graph.stats.failedVariants !== index.failed.length) findings.push(finding('VERIFY_GRAPH_STATS', 'error', 'components/index.json', 'graph.stats', 'Graph statistics disagree with component rows.'));
    if (index.patterns.stats.references !== index.patterns.patterns.reduce((n, p) => n + p.occurrences.length, 0)) findings.push(finding('VERIFY_PATTERN_COUNT', 'error', 'components/index.json', 'patterns.stats', 'Pattern statistics do not match their occurrence evidence.'));
    index.components.forEach(row => { if (row.file && !files.has(row.file)) findings.push(finding('VERIFY_COMPONENT_FILE', 'error', 'components/index.json', 'components.' + row.id, 'Component HTML is missing: ' + row.file)); });
    index.patterns.patterns.forEach(p => p.occurrences.forEach(o => { if (!files.has(o.file)) findings.push(finding('VERIFY_PATTERN_EVIDENCE', 'error', 'components/index.json', 'patterns.' + p.id, 'Pattern evidence file is missing: ' + o.file)); }));
    const pointer = index.references;
    if (pointer) {
      if ((referenceIndex || (manifest && manifest.inventory.references > 0) || pointer.index) && pointer.index !== 'reference/index.json') findings.push(finding('VERIFY_REFERENCE_INDEX_PATH', 'error', 'components/index.json', 'references.index', 'Reference index must point to reference/index.json.'));
      if (referenceIndex && !equalJson(pointer.stats, referenceIndex.stats)) findings.push(finding('VERIFY_REFERENCE_INDEX_STATS', 'error', 'components/index.json', 'references.stats', 'Reference pointer statistics differ from reference/index.json.'));
    }
  }
  if (referenceIndex) {
    if (!findings.some(f => f.file === 'reference/index.json' && f.code === 'VERIFY_SCHEMA_INVALID')) {
    const evidence = new Map(), invalid = detail => findings.push(finding('VERIFY_DESIGN_EVIDENCE', 'error', 'reference/index.json', 'designEvidence', detail));
    for (const screen of referenceIndex.entries) {
      if (!screen.designEvidence) continue; // compatible with v2.0
      const nodes = new Map();
      for (const row of screen.designEvidence.regions) {
        if (!row.nodeId || nodes.has(row.nodeId) || (row.parentId && !nodes.has(row.parentId))) invalid('Invalid node or parent in ' + screen.id);
        if (row.destinationId && !screen.links.some(link => link.destinationId === row.destinationId)) invalid('Unknown prototype edge on ' + row.nodeId);
        nodes.set(row.nodeId, row);
      }
      evidence.set(screen.id, { screen, nodes });
    }
    for (const {screen} of evidence.values()) {
      if (screen.intent && (screen.intent.source!=='designer' || typeof screen.intent.text!=='string' || !screen.intent.text.trim() || screen.intent.text.length>800)) invalid('Invalid intent on '+screen.id);
      if (screen.baseline && (!files.has(screen.baseline) || !manifest?.dependencies?.bundledAssets?.some(a=>a.kind==='visual-baseline' && a.path===screen.baseline))) invalid('Missing visual baseline on '+screen.id);
      const pair=screen.viewportComparison;
      if (pair) {
        const peer=evidence.get(pair.to?.screenId)?.screen;
        const matches=(p,r)=>p && r && p.screenId===r.id && p.width===r.width && p.height===r.height && p.rtl===r.rtl;
        if (pair.source!=='designer-pair' || !matches(pair.from,screen) || !matches(pair.to,peer) || screen.width===peer.width || !Array.isArray(pair.changes)) invalid('Invalid viewport pair on '+screen.id);
        else for (const diff of pair.changes) {
          const a=evidence.get(screen.id).nodes.get(diff?.fromNode), b=evidence.get(peer.id).nodes.get(diff?.toNode);
          if (!a || !b || a.role!==diff.role || b.role!==diff.role || !Object.keys(diff.fields || {}).length) { invalid('Invalid viewport region on '+screen.id); continue; }
          for (const [key,values] of Object.entries(diff.fields)) {
            const value=n=>n.style?.[key] ?? n.layout?.[key];
            if (!Array.isArray(values) || values.length!==2 || values[0]===values[1] || values[0]!==value(a) || values[1]!==value(b)) invalid('Unverified layout change on '+screen.id);
          }
        }
      }
      if (screen.behavior) {
        const {interactions,omitted,unreadable}=screen.behavior;
        if (!Array.isArray(interactions) || interactions.length>256 || ![omitted,unreadable].every(n=>Number.isInteger(n) && n>=0)) invalid('Invalid prototype summary on '+screen.id);
        else for (const a of interactions) {
          if (!a?.nodeId || !a.action || (a.targetFile ?? null)!==(evidence.get(a.destinationId)?.screen.file ?? null) ||
              ![a.delaySeconds,a.durationSeconds].every(n=>n==null || (Number.isFinite(n) && n>=0))) invalid('Invalid prototype action on '+screen.id);
        }
      }
    }
    for (const d of referenceIndex.designDecisions || []) {
      const ids = new Set(), tokens = new Set();
      for (const choice of d.choices) {
        tokens.add(choice.token);
        if (!canonical.has(choice.token) || !choice.evidence.length) invalid('Missing token or evidence for ' + choice.token);
        for (const ref of choice.evidence) {
          const item = evidence.get(ref.screenId), row = item?.nodes.get(ref.nodeId);
          ids.add(ref.screenId);
          if (!row || item.screen.designEvidence.status !== "observed" || row.role !== d.scope.role || (row.variantId || null) !== d.scope.variantId ||
              item.screen.page !== d.scope.page || item.screen.width !== d.scope.width || item.screen.rtl !== d.scope.rtl ||
              String(row.style[d.scope.property]).replace(/\s/g,'') !== 'var(' + choice.token + ')') invalid('Unsubstantiated design choice on ' + ref.screenId + '/' + ref.nodeId);
        }
      }
      if (ids.size < 2 || tokens.size !== d.choices.length || d.status !== (tokens.size === 1 ? 'proposed' : 'conflict')) invalid('Incorrect scope or status for a design decision.');
    }
    }
    if (manifest && manifest.inventory.references !== referenceIndex.entries.length) findings.push(finding('VERIFY_REFERENCE_COUNT', 'error', 'reference/index.json', 'entries', 'Manifest reference count differs from the Reference Index.'));
    referenceIndex.entries.forEach(e => {
      if (!files.has(e.file)) findings.push(finding('VERIFY_REFERENCE_FILE', 'error', 'reference/index.json', 'entries.' + e.id, 'Reference HTML is missing: ' + e.file));
      if (!(referenceIndex.classification.sourceEvidence || []).includes(e.file)) findings.push(finding('VERIFY_REFERENCE_CLASSIFICATION', 'error', 'reference/index.json', 'classification.sourceEvidence', 'Reference HTML is missing from source-evidence classification: ' + e.file));
      (e.links || []).forEach(link => {
        if (link.status === 'resolved' && !files.has(link.file)) findings.push(finding('VERIFY_REFERENCE_LINK', 'error', 'reference/index.json', 'entries.' + e.id + '.links', 'Resolved link target is missing: ' + link.file));
        if (link.status !== 'resolved' && link.file) findings.push(finding('VERIFY_REFERENCE_LINK', 'error', 'reference/index.json', 'entries.' + e.id + '.links', 'An unresolved link claims a target file.'));
      });
    });
    if (referenceIndex.cssMode.active) {
      if (!files.has('tokens.css')) findings.push(finding('VERIFY_SHARED_CSS', 'error', 'reference/index.json', 'cssMode', 'Shared Reference mode requires tokens.css.'));
      referenceIndex.entries.forEach(entry => { const html = files.get(entry.file); if (typeof html === 'string' && !html.includes('href="../tokens.css"')) findings.push(finding('VERIFY_SHARED_CSS', 'error', entry.file, 'head', 'Shared Reference does not link ../tokens.css.')); });
    } else {
      referenceIndex.entries.forEach(entry => { const html = files.get(entry.file); if (typeof html === 'string' && html.includes('href="../tokens.css"')) findings.push(finding('VERIFY_STANDALONE_CSS', 'error', entry.file, 'head', 'Standalone Reference unexpectedly links shared tokens.css.')); });
    }
  }
  if (manifest) {
    if (!files.has(manifest.validation.reportPath)) findings.push(finding('VERIFY_VALIDATION_REPORT', 'error', 'manifest.json', 'validation.reportPath', 'Validation report is missing.'));
    if (report && (manifest.validation.errorCount !== report.errors + report.packageErrorCount || manifest.validation.warningCount !== report.warnings + report.packageWarningCount)) findings.push(finding('VERIFY_VALIDATION_COUNTS', 'error', 'manifest.json', 'validation', 'Manifest validation counts differ from the complete validation report.'));
    if (manifest.source.fileKeyStatus === 'available' ? !manifest.source.fileKey : !!manifest.source.fileKey) findings.push(finding('VERIFY_SOURCE_ID', 'error', 'manifest.json', 'source', 'source.fileKey and source.fileKeyStatus disagree.'));
    if (metadata && metadata.generatorVersion !== manifest.generatorVersion) findings.push(finding('VERIFY_GENERATOR_VERSION', 'error', 'manifest.json', 'generatorVersion', 'Manifest and metadata generator versions differ.'));
    (manifest.dependencies && manifest.dependencies.bundledAssets || []).forEach(asset => { if (!files.has(asset.path)) findings.push(finding('VERIFY_MANIFEST_ASSET', 'error', 'manifest.json', 'dependencies.bundledAssets', 'Bundled asset is missing: ' + asset.path)); });
    for (const font of manifest.dependencies?.bundledFonts || []) {
      if (!files.has(font.path) || !font.family || font.format!=='woff2' || font.redistribution!=='user-attested' ||
          !Number.isInteger(font.min) || !Number.isInteger(font.max) || font.max<font.min || font.min<1 || font.max>1000 ||
          !files.get('tokens.css')?.includes('url("'+font.path+'")'))
        findings.push(finding('VERIFY_MANIFEST_ASSET','error','manifest.json','dependencies.bundledFonts','Missing or invalid bundled font declaration.'));
    }
    if (manifest.outputs && Array.isArray(manifest.outputs.files)) {
      const listed = new Map(manifest.outputs.files.map(file => [file.path, file])), excluded = new Set((manifest.outputs.excluded || []).map(file => file.path));
      manifest.outputs.files.forEach(file => {
        if (!files.has(file.path)) { findings.push(finding('VERIFY_OUTPUT_MISSING', 'error', 'manifest.json', 'outputs.files.' + file.path, 'Fingerprinted output is missing: ' + file.path)); return; }
        const content = files.get(file.path);
        if (file.binary) {
          const data=fs.readFileSync(path.join(root,file.path)).toString('base64');
          if (data.length!==file.length || contentFingerprint(data)!==file.fingerprint)
            findings.push(finding('VERIFY_BINARY_CHANGED','error',file.path,'bytes','Binary payload differs from the export.'));
          return;
        }
        if (typeof content !== 'string' || content.length !== file.length || contentFingerprint(content) !== file.fingerprint) findings.push(finding('VERIFY_OUTPUT_FINGERPRINT', 'error', 'manifest.json', 'outputs.files.' + file.path, 'Output content does not match its recorded fingerprint.'));
      });
      files.forEach((_, file) => { if (!listed.has(file) && !excluded.has(file)) findings.push(finding('VERIFY_UNEXPECTED_FILE', 'warning', file, 'root', 'File is not declared in manifest.outputs.')); });
    }
  }
  return { mode: 'package', root, files: files.size, errors: findings.filter(f => f.severity === 'error').length, warnings: findings.filter(f => f.severity === 'warning').length, findings };
}

const COLOR_LITERAL = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(|\b(?:black|white|red|blue|green|gray|grey|yellow|orange|purple|pink|brown|cyan|magenta)\b/i;
const LENGTH_LITERAL = /(?<![\w-])-?\d*\.?\d+(?:px|rem|em|%|pt|pc|vw|vh|vmin|vmax|ch|ex)\b/gi;
const ASSET_EXT = /\.(?:png|jpe?g|gif|webp|svg|avif|ico|woff2?|ttf|otf|eot|mp4|webm|pdf)$/i;
const CSS_WIDE = /^(?:inherit|initial|unset|revert|revert-layer)$/i;

function lineAt(content, index) {
  const before = String(content).slice(0, Math.max(0, index));
  return 'line ' + before.split('\n').length + ', column ' + (index - before.lastIndexOf('\n'));
}

function addUiFinding(out, seen, code, file, location, message) {
  const key = [code, file, location, message].join('|');
  if (seen.has(key)) return;
  seen.add(key); out.push(finding(code, 'error', file, location, message));
}

function scanCssDeclarations(content, file, base, state, add) {
  const masked = String(content).replace(/\/\*[\s\S]*?\*\//g, m => ' '.repeat(m.length));
  const blocks = /([^{}]+)\{([^{}]*)\}/g;
  let block;
  while ((block = blocks.exec(masked))) {
    const body = block[2], start = base + block.index + block[0].indexOf(body);
    const declarations = /([-\w]+)\s*:\s*([^;]+)/g;
    let declaration;
    while ((declaration = declarations.exec(body))) {
      const property = declaration[1].toLowerCase(), value = declaration[2].trim(), location = lineAt(state.full[file], start + declaration.index + declaration[0].indexOf(declaration[2]));
      state.declarations++;
      scanDeclaration(property, value, file, location, state, add);
    }
  }
}

function scanDeclaration(property, value, file, location, state, add) {
  if (property.startsWith('--')) {
    state.localTokens.add(property);
    if (state.strict) add(state.tokens.has(property) ? 'UI_TOKEN_REDEFINED' : 'UI_TOKEN_UNAPPROVED', file, location, 'Custom property ' + property + ' is declared outside the unchanged design-system stylesheets.');
  }
  const stripped = value.replace(/var\([^)]*\)/g, ' ');
  const pure = stripped.trim(), hasLength = value => (value.match(LENGTH_LITERAL) || []).length > 0;
  const custom = property.startsWith('--') ? property.slice(2) : '';
  const isColor = !custom && /^(?:color|background(?:-color)?|(?:border(?:-(?:top|right|bottom|left|inline|block))?(?:-(?:color|start|end))?)|outline|text-decoration|caret-color|fill|stroke)$/.test(property);
  const isSpacing = !custom && /^(?:margin|padding)(?:-(?:top|right|bottom|left|inline|block)(?:-(?:start|end))?)?$|^(?:gap|row-gap|column-gap|border-radius|border-(?:top-left|top-right|bottom-left|bottom-right)-radius|inset|top|right|bottom|left|border(?:-(?:top|right|bottom|left))?(?:-width)?)$/.test(property);
  const isFont = !custom && /^(?:font-size|font-weight|line-height|letter-spacing|word-spacing|font-family)$/.test(property);
  const isShadow = !custom && /^(?:box-shadow|text-shadow)$/.test(property);
  if (custom) {
    if (/font|text|letter|line/i.test(custom) && (hasLength(pure) || /(?:^|\s)\d+(?:\.\d+)?(?:\s|$)/.test(pure))) add('UI_LITERAL_FONT', file, location, 'Custom property --' + custom + ' contains a literal typography value. Use a package typography token.');
    else if (/shadow/i.test(custom) && /(?:\d|#)/.test(pure)) add('UI_LITERAL_SHADOW', file, location, 'Custom property --' + custom + ' contains a literal shadow. Use a shadow token.');
    else if (COLOR_LITERAL.test(pure)) add('UI_LITERAL_COLOR', file, location, 'Custom property --' + custom + ' contains a literal color. Use a package color token.');
    else if (hasLength(pure)) add('UI_LITERAL_SPACING', file, location, 'Custom property --' + custom + ' contains a literal size or spacing value. Use a package token.');
    return;
  }
  const colorValue = pure.replace(/url\([^)]*\)/gi, ' ');
  if (isColor && !CSS_WIDE.test(value) && !/^(?:transparent|currentcolor|none)$/i.test(value) && COLOR_LITERAL.test(colorValue)) add('UI_LITERAL_COLOR', file, location, 'Literal color in ' + property + '. Use var(--token) from the package.');
  if (isSpacing && !CSS_WIDE.test(value)) {
    const lengths = pure.match(LENGTH_LITERAL) || [];
    if (lengths.some(x => Number.parseFloat(x) !== 0)) add('UI_LITERAL_SPACING', file, location, 'Literal spacing or size in ' + property + '. Use a spacing, radius or border token.');
  }
  if (isFont && !CSS_WIDE.test(value)) {
    const literal = hasLength(pure) || (property === 'font-weight' && /\b\d{2,3}\b/.test(pure)) || (property === 'line-height' && /\b\d+(?:\.\d+)?\b/.test(pure)) || (property === 'font-family' && pure && !/^var\(/.test(value));
    if (literal) add('UI_LITERAL_FONT', file, location, 'Literal typography in ' + property + '. Use a .text-* class or typography token.');
  }
  if (isShadow && !/^(?:none|inherit|initial|unset)$/i.test(value) && /(?:\d|#)/.test(pure)) add('UI_LITERAL_SHADOW', file, location, 'Literal shadow in ' + property + '. Use a package shadow token.');
}

function verifyUiAssets(raw, file, state, add, htmlAttr) {
  const target = resolveLocal(file, raw);
  if (!target) return;
  if (target.invalid || (!target.path && !target.anchor)) { add('UI_ASSET_MISSING', file, lineAt(state.full[file], Math.max(0, state.full[file].indexOf(raw))), 'Invalid local path "' + raw + '".'); return; }
  const targetPath = target.path || file;
  if (!state.available.has(targetPath)) add(htmlAttr === 'href' && !ASSET_EXT.test(targetPath) ? 'UI_LOCAL_REFERENCE' : 'UI_ASSET_MISSING', file, lineAt(state.full[file], Math.max(0, state.full[file].indexOf(raw))), 'Local target "' + raw + '" does not exist in the UI or package.');
}

export function verifyUI(uiDir, packageDir, options = {}) {
  const root = path.resolve(uiDir), packageRoot = path.resolve(packageDir || '');
  if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) throw new Error('UI directory does not exist: ' + root);
  if (!fs.existsSync(packageRoot) || !fs.statSync(packageRoot).isDirectory()) throw new Error('Package directory does not exist: ' + packageRoot);
  const uiFiles = readPackage(root), packageFiles = readPackage(packageRoot), findings = [], seen = new Set();
  const add = (code, file, location, message) => addUiFinding(findings, seen, code, file, location, message);
  const available = new Set([...uiFiles.keys(), ...packageFiles.keys()]);
  const tokensCss = packageFiles.get('tokens.css'), packageTokens = new Set((tokensCss || '').replace(/\/\*[\s\S]*?\*\//g, '').match(/--[\w-]+(?=\s*:)/g) || []);
  const allowedThemes = new Set(((tokensCss || '').match(/\[data-theme=["']([^"']+)["']\]/g) || []).map(x => x.replace(/^\[data-theme=["']|["']\]$/g, '')));
  if (!tokensCss) add('UI_PACKAGE_CONTEXT_MISSING', 'tokens.css', 'root', 'UI verification requires the package tokens.css.');
  let index = null;
  if (packageFiles.has('components/index.json')) {
    try { index = JSON.parse(packageFiles.get('components/index.json')); }
    catch (e) { add('UI_PACKAGE_INVALID', 'components/index.json', 'root', 'Component index is invalid JSON: ' + e.message); }
  }
  const families = new Map(), variants = new Map(), familyNames = new Map();
  if (index && Array.isArray(index.graph && index.graph.families)) index.graph.families.forEach(family => {
    families.set(family.id, family); familyNames.set(family.name, family);
    (family.variants || []).forEach(variant => { if (variant.id && variant.status === 'exported') variants.set(variant.id, { variant, family }); });
  });
  const state = { full: {}, uiFiles, packageFiles, available, tokens: new Set([...packageTokens]), localTokens: new Set(), allowedThemes, families, variants, familyNames, index, declarations: 0, componentMarkers: 0, html: 0, css: 0, strict: options.strict === true };
  const canonicalCss = new Set(['tokens.css', 'components.css'].map(p => packageFiles.get(p)).filter(Boolean).map(s => s.replace(/\r\n/g, '\n')));
  const usedTokens = new Set();
  const htmlFiles = [...uiFiles.keys()].filter(f => /\.html?$/i.test(f));
  if (!htmlFiles.length) add('UI_SOURCE_MISSING', '.', 'root', 'No HTML files were found in the UI directory.');
  [...uiFiles.entries()].forEach(([file, content]) => { if (content !== null) state.full[file] = content; });

  [...uiFiles.entries()].forEach(([file, content]) => {
    if (content === null) return;
    if (/\.css$/i.test(file)) {
      state.css++;
      const opens = (content.match(/\{/g) || []).length, closes = (content.match(/\}/g) || []).length;
      if (opens !== closes) add('UI_CSS_MALFORMED', file, 'root', 'CSS has ' + opens + ' opening and ' + closes + ' closing braces.');
      if (!state.strict || !canonicalCss.has(content.replace(/\r\n/g, '\n'))) scanCssDeclarations(content, file, 0, state, add);
      const re = /url\(\s*(['"]?)([^)'"\s]+)\1\s*\)/g;
      let m; while ((m = re.exec(content))) verifyUiAssets(m[2], file, state, add, 'url');
    }
    if (/\.html?$/i.test(file)) {
      state.html++;
      // The package is a registry, not a web server. A stylesheet in another
      // directory cannot satisfy a relative URL in the delivered UI.
      const linked = new Set();
      const visitStyle = (from, href) => {
        const target = resolveLocal(from,href);
        if (!target?.path || linked.has(target.path)) return;
        const css = uiFiles.get(target.path);
        if (typeof css !== 'string') {
          add('UI_STYLESHEET_MISSING',file,from,'Missing local stylesheet ' + target.path + ' in the rendered UI.');
          return;
        }
        linked.add(target.path);
        visitImports(target.path,css);
      };
      const visitImports = (from,css) => {
        for (const match of css.replace(/\/\*[\s\S]*?\*\//g,'').matchAll(/@import\s+(?:url\(\s*)?["']?([^"')\s;]+)/gi)) visitStyle(from,match[1]);
      };
      const beforeMarkers = state.componentMarkers;
      [...content.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].forEach(m => {
        const body = m[1], base = m.index + m[0].indexOf(body);
        if ((body.match(/\{/g) || []).length !== (body.match(/\}/g) || []).length) add('UI_CSS_MALFORMED', file, lineAt(content, m.index), 'Inline style block has unbalanced braces.');
        if (state.strict) visitImports(file,body);
        scanCssDeclarations(body, file, base, state, add);
      });
      const tags = /<([a-zA-Z][\w:-]*)([^>]*)>/g;
      let tag;
      const markup = content.replace(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script>/gi, x=>' '.repeat(x.length));
      while ((tag = tags.exec(markup))) {
        const attrs = {};
        const ar = /([:\w-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
        let a; while ((a = ar.exec(tag[2]))) attrs[a[1].toLowerCase()] = a[2] === undefined ? (a[3] === undefined ? a[4] : a[3]) : a[2];
        if (state.strict && tag[1].toLowerCase()==='link' && /(^|\s)stylesheet(\s|$)/i.test(attrs.rel || '') && attrs.href && !('disabled' in attrs)) visitStyle(file,attrs.href);
        if (attrs.style) scanCssDeclarations('{' + attrs.style + '}', file, tag.index, state, add);
        ['src', 'href', 'poster'].forEach(name => { if (attrs[name] && !attrs[name].startsWith('#')) verifyUiAssets(attrs[name], file, state, add, name); });
        ['fill', 'stroke', 'color', 'stop-color', 'flood-color', 'lighting-color'].forEach(name => { const value = attrs[name]; if (value && !/^(?:none|currentcolor|transparent|inherit|initial|unset)$/i.test(value) && COLOR_LITERAL.test(value.replace(/url\([^)]*\)/gi, ' '))) add('UI_LITERAL_COLOR', file, lineAt(content, tag.index), 'Literal color in the ' + name + ' attribute. Use var(--token) or currentColor.'); });
        if (attrs['data-theme'] && !allowedThemes.has(attrs['data-theme'])) add('UI_MODE_UNSUPPORTED', file, lineAt(content, tag.index), 'Unsupported mode "' + attrs['data-theme'] + '". Package modes: ' + ([...allowedThemes].join(', ') || 'none') + '.');
        const familyId = attrs['data-component-family-id'], familyName = attrs['data-component-family'], componentId = attrs['data-component-id'];
        if (familyId || familyName || componentId) {
          state.componentMarkers++;
          if (!index) { add('UI_PACKAGE_CONTEXT_MISSING', file, lineAt(content, tag.index), 'A component marker cannot be checked without components/index.json.'); continue; }
          const found = componentId && variants.get(componentId), family = familyId ? families.get(familyId) : familyName ? familyNames.get(familyName) : found && found.family;
          if (!family) { add('UI_COMPONENT_UNKNOWN', file, lineAt(content, tag.index), 'Unknown component family "' + (familyId || familyName || componentId) + '".'); continue; }
          if (componentId && !variants.has(componentId)) { add('UI_VARIANT_INVALID', file, lineAt(content, tag.index), 'Component variant "' + componentId + '" is not an exported variant.'); continue; }
          if (found && found.family.id !== family.id) { add('UI_VARIANT_INVALID', file, lineAt(content, tag.index), 'Variant "' + componentId + '" does not belong to family "' + family.name + '".'); continue; }
          const props = Object.entries(attrs).filter(([key]) => key.startsWith('data-variant-')).map(([key, value]) => [key.slice(13), value]);
          const exported = family.variants.filter(v => v.status === 'exported'), axes = new Set();
          exported.forEach(v => Object.keys(v.properties || {}).forEach(key => axes.add(key.toLowerCase())));
          const unknown = props.filter(([axis]) => !axes.has(axis.toLowerCase()));
          if (unknown.length) { add('UI_VARIANT_INVALID', file, lineAt(content, tag.index), 'Unknown variant axis "' + unknown.map(x => x[0]).join(', ') + '" for family "' + family.name + '".'); }
          else if (props.length) {
            const matches = exported.filter(v => props.every(([axis, value]) => Object.entries(v.properties || {}).some(([key, current]) => key.toLowerCase() === axis.toLowerCase() && String(current) === String(value))));
            if (!matches.length) add('UI_VARIANT_INVALID', file, lineAt(content, tag.index), 'No exported "' + family.name + '" variant matches ' + props.map(x => x[0] + '=' + x[1]).join(', ') + '.');
          }
        }
      }
      if (state.strict) {
        const loaded = new Set([...linked].map(p=>uiFiles.get(p).replace(/\r\n/g,'\n').trim()));
        const hasComponents = state.componentMarkers > beforeMarkers;
        const depends = hasComponents || /var\(\s*--/.test(markup) || [...loaded].some(css=>/var\(\s*--/.test(css));
        for (const p of ['tokens.css','components.css']) {
          const original = packageFiles.get(p);
          if ((p==='tokens.css' ? depends : hasComponents) && original && !loaded.has(original.replace(/\r\n/g,'\n').trim()))
            add('UI_STYLESHEET_UNLINKED',file,'head','Link the unchanged '+p+' in this HTML document or import it from a linked stylesheet.');
        }
      }
    }
  });

  [...uiFiles.entries()].forEach(([file, content]) => {
    if (content === null || !/\.(?:css|html?)$/i.test(file)) return;
    if (state.strict && canonicalCss.has(content.replace(/\r\n/g, '\n'))) return;
    const vars = /var\(\s*(--[\w-]+)/g;
    let m; while ((m = vars.exec(content))) {
      usedTokens.add(m[1]);
      if (!state.tokens.has(m[1]) && (state.strict || !state.localTokens.has(m[1]))) add('UI_TOKEN_UNDEFINED', file, lineAt(content, m.index), 'Token ' + m[1] + ' is not defined in the allowed token registry.');
    }
  });
  if (state.strict && variants.size && !state.componentMarkers) add('UI_COMPONENT_EVIDENCE_MISSING', '.', 'root', 'Exported components are available but the UI contains no component identity markers. Provide rendered HTML with reuse evidence or document why no component applies.');
  const errors = findings.filter(f => f.severity === 'error').length, warnings = findings.filter(f => f.severity === 'warning').length;
  return { mode: 'ui', root, packageRoot, files: uiFiles.size, strict: state.strict, metrics: { html: state.html, css: state.css, declarations: state.declarations, componentMarkers: state.componentMarkers, packageTokens: state.tokens.size, usedPackageTokens: [...usedTokens].filter(t => state.tokens.has(t)).sort(), usedOtherTokens: [...usedTokens].filter(t => !state.tokens.has(t)).sort() }, errors, warnings, findings, limitations: ['Static checks cannot prove visual similarity, usability or UX quality. Provide rendered HTML to inspect dynamically generated markup.'] };
}

// Read exported data only. Keep the answer focused on one task, even in a large library.
export function lookup(root, query, screenId = null) {
  const read = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
  const catalog = read('agent/context.json');
  const normalize = value => String(value || '').normalize('NFKC').toLowerCase()
    .replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[\s\u200c]+/g, ' ').trim();
  const q = normalize(query);
  if (!q) throw new Error('Provide a screen, component, token or ID.');
  function rank(...fields) {
    const values = fields.map(normalize);
    return values.includes(q) ? 2 : values.some(v => v.includes(q)) ? 1 : 0;
  }
  const candidates = [];
  function add(kind, item, score) {
    if (score) candidates.push({ kind, item, score });
  }
  const role = new Map([['سایدبار','sidebar'],['ساید بار','sidebar'],['منوی کناری','sidebar'],['هدر','header'],['سربرگ','header'],['ناوبری','navigation'],['جدول','table'],['کارت','card'],['دکمه','button'],['مودال','dialog'],['عنوان','title']]).get(q) || q;
  const pinned = screenId !== null;
  if (pinned && !catalog.references.some(r=>r.id === screenId)) throw Error('Unknown screen ID: ' + screenId);
  const isRole = catalog.references.some(r=>(r.regionRoles || []).includes(role));
  for (const r of catalog.references) {
    if (pinned && r.id !== screenId) continue;
    const score = Math.max(rank(r.id,r.name) * 2, rank(r.file,r.page), r.vars.some(v => normalize(v).includes(q)) ? 1 : 0, (r.regionRoles || []).includes(role) ? 2 : 0);
    add('screen', r, pinned ? 5 : normalize(r.id) === q ? 4 : score);
  }
  if (!pinned) for (const f of catalog.components) {
    const familyScore = rank(f.id, f.name);
    for (const v of f.variants) add('variant', { familyId: f.id, family: f.name, ...v }, Math.max(familyScore, rank(v.id, v.name, v.file)));
  }
  if (!pinned && catalog.detailIndexes.tokenMap) {
    for (const t of read('metadata/token-map.json').tokens) {
      add('token', { id: t.id, name: t.name, cssVar: t.cssVar, emitted: t.cssEmitted }, rank(t.id, t.name, t.cssVar));
    }
  }
  candidates.sort((a, b) => b.score - a.score || Number(b.kind === 'token') - Number(a.kind === 'token'));
  const matches = candidates.slice(0, 8).map(({ kind, item }) => ({ kind, ...item }));
  const screens = new Set(matches.filter(m => m.kind === 'screen').map(m => m.id));
  const bindings = [], designEvidence = [], designDecisions = [];
  if (screens.size && catalog.detailIndexes.references) {
    const variants = new Map();
    for (const f of catalog.components) for (const v of f.variants) variants.set(v.id, v);
    const index = read('reference/index.json');
    for (const d of index.designDecisions || []) {
      if (isRole && d.scope.role !== role) continue;
      if (d.choices.some(c => c.evidence.some(e => screens.has(e.screenId)))) designDecisions.push(d);
    }
    const anchors = ['screen','sidebar','header','navigation','main','dialog','footer'];
    for (const r of index.entries) {
      if (!screens.has(r.id)) continue;
      const focused = new Set();
      if (r.designEvidence) {
        const rows = r.designEvidence.regions;
        const priority = rows.filter(row => row.role === role || normalize(row.nodeId) === q || normalize(row.className) === q || Object.values(row.style).some(v => v.includes(q)));
        const shell = anchors.map(key=>rows.find(row=>row.role===key)).filter(Boolean);
        const regions = (pinned ? priority : [...new Set([...priority,...shell,...rows])]).slice(0,12);
        for (const n of regions) focused.add(n.nodeId);
        const actions = (r.behavior?.interactions || []).filter(a=>!pinned || focused.has(a.nodeId));
        designEvidence.push({ screenId:r.id, file:r.file, status:r.designEvidence.status, regions,
          intent:r.intent, viewportComparison:r.viewportComparison, baseline:r.baseline,
          behavior:r.behavior ? {interactions:actions.slice(0,24), unreadable:r.behavior.unreadable,
            omitted:r.behavior.omitted+Math.max(0,actions.length-24)} : null,
          omitted:r.designEvidence.omitted + rows.length - regions.length, links:r.links.slice(0,12), omittedLinks:Math.max(0,r.links.length-12) });
      }
      const seen = new Set();
      for (const c of r.components) {
        if (pinned && !focused.has(c.instanceId)) continue;
        const key = JSON.stringify([c.familyId, c.id, c.variantProperties]);
        if (seen.has(key)) continue;
        seen.add(key);
        const variant = variants.get(c.id);
        bindings.push({ screen: r.id, familyId: c.familyId, variantId: c.id, properties: c.variantProperties, file: variant?.file || null, missingVars: variant?.missingVars || [] });
      }
    }
  }
  const ruleMatches = [];
  if (catalog.resources.includes('rules/design-rules.json')) {
    for (const rule of read('rules/design-rules.json').rules) {
      const scope = rule.applicability;
      const visible = designEvidence.some(d => d.regions.some(n=>n.role===scope.role && (n.variantId || null)===scope.variantId)
        && matches.some(m=>m.kind==='screen' && m.id===d.screenId && m.page===scope.page && m.width===scope.width && m.rtl===scope.rtl));
      if ((!pinned && (rule.id===q || rule.token===q)) || (visible && (!isRole || scope.role===role))) ruleMatches.push(rule);
    }
  }
  const focusCount = designEvidence.reduce((sum,d)=>sum+d.regions.length,0);
  if (pinned && !focusCount) designDecisions.length=0;
  const focus = pinned ? {screenId, query, found:focusCount>0, regionsReturned:focusCount} : undefined;
  return { focus, rules:ruleMatches.slice(0,12), omittedRules:Math.max(0,ruleMatches.length-12), designEvidence, designDecisions:designDecisions.slice(0,12), omittedDecisions:Math.max(0,designDecisions.length-12), readiness: catalog.readiness, total: candidates.length, matches, bindings: bindings.slice(0, 32), omittedBindings: Math.max(0, bindings.length - 32) };
}

function main() {
  const args = process.argv.slice(2), usage = 'Usage:\n  node scripts/verify.mjs <package-dir> [--json]\n  node scripts/verify.mjs package <package-dir> [--json]\n  node scripts/verify.mjs ui <ui-dir> --package <package-dir> [--json]';
  const flag = name => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null; };
  const first = args[0];
  let result;
  try {
    if (first === 'lookup') {
      if (!args[1] || !args[2]) throw new Error('Usage: node scripts/verify.mjs lookup <package-dir> "<query>"');
      if (args.includes('--screen') && !flag('--screen')) throw Error('Provide an exact screen ID after --screen.');
      console.log(JSON.stringify(lookup(args[1], args[2], flag('--screen')), null, 2));
      return;
    }
    if (first === 'ui') {
      const ui = args[1], pkg = flag('--package');
      if (!ui || ui.startsWith('--') || !pkg) { console.error(usage); process.exit(2); }
      result = verifyUI(ui, pkg, { strict: args.includes('--strict') });
    } else {
      const target = first === 'package' ? args[1] : first;
      if (!target || target.startsWith('--')) { console.error(usage); process.exit(2); }
      result = verifyPackage(target);
    }
    if (args.includes('--json')) console.log(JSON.stringify(result, null, 2));
    else {
      console.log('Verified ' + result.mode + ' in ' + result.root + ' (' + result.files + ' files)');
      console.log(result.errors + ' error(s), ' + result.warnings + ' warning(s)');
      result.findings.forEach(f => console.log('[' + f.severity + '] ' + f.code + ' ' + f.file + ' (' + f.location + '): ' + f.message));
    }
    process.exit(result.errors ? 1 : 0);
  } catch (e) {
    console.error('verify failed: ' + e.message);
    process.exit(2);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
