// Pure projection of the existing renderer output. Never visit Figma a second time.
const DesignEvidence = (() => {
  const hints = [
    ['sidebar', /side\s*(bar|menu|nav)|ساید\s*(بار|منو)|منوی کناری/],
    ['header', /\bheader\b|top\s*bar|هدر|سربرگ/],
    ['navigation', /\bnavbar\b|\bnavigation\b|ناوبری/],
    ['dialog', /\bmodal\b|\bdialog\b|مودال/],
    ['card', /\bcard\b|کارت/],
    ['table', /\btable\b|جدول/],
    ['button', /\bbutton\b|دکمه/],
    ['title', /\btitle\b|\bheading\b|عنوان/]
  ];
  const tags = { aside:'sidebar', header:'header', nav:'navigation', main:'main', footer:'footer',
    table:'table', button:'button', input:'input', dialog:'dialog', form:'form', h1:'title', h2:'title', h3:'title' };
  const supported = /^(display|position|direction|flex-direction|flex-wrap|align-items|justify-content|grid-template-columns|(?:row-|column-)?gap|padding(?:-[a-z]+)?|width|height|background(?:-color)?|color|border(?:-radius|-color)?|box-shadow|font-(?:family|size|weight)|line-height|letter-spacing)$/;
  // Only simple selectors produced by our exporter. No arbitrary stylesheet evaluation.
  function styles(css) {
    const result = new Map(), rule = /(?:^|})\s*\.([\w-]+)\s*\{([^{}]*)\s*(?=})/g;
    const source = (css || '').replace(/\/\*[\s\S]*?\*\//g,'');
    let m;
    while ((m = rule.exec(source))) {
      const row = result.get(m[1]) || {};
      for (const pair of m[2].split(';')) {
        const colon = pair.indexOf(':'), prop = pair.slice(0,colon).trim(), value = pair.slice(colon+1).trim();
        if (colon > 0 && supported.test(prop) && value && value.length <= 160 && !/url\s*\(/i.test(value)) row[prop] = value;
      }
      result.set(m[1], row);
    }
    return result;
  }

  function screen(frame) {
    if (!frame.structure) return { status:'unavailable', regions:[], omitted:0 };
    const css = styles(frame.css), candidates = [];
    const shell = new Set(['sidebar','header','main','navigation','dialog','footer']);
    const first = new Set(), limit = 64, buckets = Array.from({length:7},()=>[]);
    let count = 0;
    function visit(node, parent, index, depth) {
      const style = css.get(node.className) || {};
      const label = String(node.componentFamilyName || node.layerName || '').replace(/([a-z])([A-Z])/g,'$1 $2').toLowerCase().replace(/[-_‌]/g,' ');
      const hint = hints.find(([,re]) => re.test(label));
      const role = depth === 0 ? 'screen' : tags[node.tag] || (hint && hint[0]) ||
        (node.componentId ? 'component' : node.destinationId ? 'action' :
          depth === 1 ? 'section' : style.color && style['font-size'] ? 'text' : null);
      if (role && node.id) {
        // Keep at most 64 per priority. Later candidates at the same rank
        // can never win. Attach each child to the nearest retained ancestor.
        const distinct = !first.has(role);
        first.add(role);
        const rank = !depth ? 0 : shell.has(role) ? (distinct ? 1 : 3)
          : distinct || depth === 1 ? 2 : node.componentId || node.destinationId ? 4 : role === 'text' ? 6 : 5;
        count++;
        if (buckets[rank].length < limit) {
          const row = {nodeId:node.id, parentId:parent, siblingIndex:index, role,
            roleSource:depth === 0 ? 'root' : tags[node.tag] ? 'html-tag' : hint ? 'name-inference' : 'structure',
            className:node.className || null, style};
          if (node.componentId) {
            row.familyId = node.componentFamilyId || node.componentId;
            row.variantId = node.componentId;
          }
          if (node.layout) row.layout = node.layout;
          if (node.destinationId) row.destinationId = node.destinationId;
          buckets[rank].push(row);
          candidates.push(row);
          parent = node.id;
        }
      }
      (node.children || []).forEach((child,i) => visit(child,parent,i,depth+1));
    }
    visit(frame.structure,null,0,0);
    const selected = new Set();
    for (const bucket of buckets) {
      for (const row of bucket) {
        if (selected.size === limit) break;
        selected.add(row);
      }
    }
    const regions = [], nearest = new Map();
    for (const row of candidates) {
      row.parentId = nearest.get(row.parentId) || null;
      if (selected.has(row)) regions.push(row);
      nearest.set(row.nodeId, selected.has(row) ? row.nodeId : row.parentId);
    }
    const omitted = count - regions.length;
    return { status:omitted || frame.truncated ? 'partial' : 'observed', regions, omitted };
  }

  // Distinct screens vote once. Divergence stays visible even when one token dominates.
  function decisions(entries) {
    const groups = new Map();
    for (const r of entries) {
      if (!r.designEvidence || r.designEvidence.status !== 'observed') continue;
      for (const row of r.designEvidence.regions) {
        if (['section','text','action'].includes(row.role)) continue;
        for (const [property,value] of Object.entries(row.style)) {
          const token = /^var\(\s*(--[\w-]+)\s*\)$/.exec(value);
          if (!token) continue;
          const scope = { page:r.page, width:r.width, rtl:r.rtl, role:row.role, variantId:row.variantId || null, property };
          const key = JSON.stringify(scope);
          if (!groups.has(key)) groups.set(key, { scope, choices:new Map(), screens:new Set() });
          const group = groups.get(key);
          group.screens.add(r.id);
          if (!group.choices.has(token[1])) group.choices.set(token[1], new Map());
          const sources = group.choices.get(token[1]);
          if (!sources.has(r.id)) sources.set(r.id,row.nodeId);
        }
      }
    }
    const result = [];
    for (const g of groups.values()) {
      if (g.screens.size < 2) continue;
      const choices = [...g.choices].map(([token, sources]) => ({
        token, evidence:[...sources].map(([screenId,nodeId]) => ({screenId,nodeId}))
      }));
      result.push({ scope:g.scope, status:choices.length === 1 ? 'proposed' : 'conflict', choices });
    }
    return result;
  }
  function ledger(index, hash) {
    const schemaVersion = '1.0.0', rules = [], evidence = [], conflicts = [], proposals = [];
    const key = value => {
      const s = JSON.stringify(value);
      return hash(s) + '-' + hash('gds:' + s);
    };
    const seen = new Set();
    for (const d of index.designDecisions) {
      const scope = d.scope, group = key(scope), subjectIds = [];
      for (const choice of d.choices) {
        const suffix = key([scope,choice.token]), id = 'rule.' + suffix;
        subjectIds.push(id);
        const evidenceIds = choice.evidence.map(ref => {
          const eid = 'evidence.' + key([ref.screenId, ref.nodeId]);
          if (!seen.has(eid)) {
            seen.add(eid);
            evidence.push({ id:eid, type:'structured_source', sourceId:ref.screenId, entityIds:[ref.nodeId],
              description:'Observed reference region', location:{file:'reference/index.json',screenId:ref.screenId,nodeId:ref.nodeId},
              capturedAt:null, confidence:null, limitations:['Region roles may be inferred.'] });
          }
          return eid;
        });
        const rationale = d.status === 'conflict' ? 'Other tokens occur in the same scope. Review before reuse.' : 'Repeated across distinct reference frames.';
        rules.push({ id, name:scope.role + ' ' + scope.property, category:/gap|padding/.test(scope.property) ? 'spacing' : /font|line-height|letter-spacing/.test(scope.property) ? 'typography' : /background|color/.test(scope.property) ? 'color' : 'layout',
          description:'Consider ' + choice.token + ' for ' + scope.property + ' in the recorded scope.',
          requirementLevel:'may', status:'proposed', provenance:'inferred', applicability:scope, token:choice.token, evidenceIds });
        proposals.push({ id:'proposal.'+suffix, type:'rule_resolution', subjectIds:[id], proposedValue:choice.token, rationale,
          evidenceIds, confidence:null, status:'pending', createdAt:null });
      }
      if (d.status === 'conflict') conflicts.push({ id:'conflict.'+group, type:'token_mapping', status:'open', subjectIds,
        description:'Multiple tokens for ' + scope.role + ' ' + scope.property, sourceValues:d.choices.map(c=>c.token),
        resolution:null, decisionId:null, createdAt:null, resolvedAt:null });
    }
    const sorted = rows => rows.sort((a,b)=>a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
    sorted(rules);
    return {
      'rules/index.json':{ schemaVersion, file:'rules/design-rules.json', ruleIds:rules.map(r=>r.id) },
      'rules/design-rules.json':{ schemaVersion, rules },
      'metadata/decisions.json':{ schemaVersion, decisions:[], evidence:sorted(evidence), approvals:[], conflicts:sorted(conflicts), overrides:[], proposals:sorted(proposals) }
    };
  }
  // A comparison is explicitly selected by the designer. Do not manufacture
  // breakpoint thresholds, hidden states or one-to-one links for repeated roles.
  function attachProfiles(entries, frames) {
    const byId = new Map(entries.map(r=>[r.id,r]));
    const source = new Map(frames.map(f=>[f.id,f]));
    const viewport = r => ({screenId:r.id,width:r.width,height:r.height,rtl:r.rtl});
    const singleton = (r,role) => {
      const matches = r.designEvidence.regions.filter(n=>n.role===role);
      return matches.length === 1 ? matches[0] : null;
    };
    for (const entry of entries) {
      const frame = source.get(entry.id);
      const intent = String(frame.intent || '').trim().slice(0,800);
      if (intent) entry.intent = {source:'designer',text:intent};
      if (frame.baseline) entry.baseline = frame.baseline.path;
      if (frame.behavior) {
        const b = frame.behavior;
        entry.behavior = {
          omitted:b.omitted, unreadable:b.unreadable,
          interactions:b.interactions.map(action=>({
            ...action, targetFile:action.destinationId && byId.has(action.destinationId) ? byId.get(action.destinationId).file : null
          }))
        };
      }
      const peer = byId.get(frame.compareTo);
      if (!peer || peer.id === entry.id || peer.width === entry.width) continue;
      const changes=[];
      for (const role of ['screen','header','sidebar','main','navigation','footer','dialog','form']) {
        const a=singleton(entry,role), b=singleton(peer,role);
        if (!a || !b) continue;
        const fields={};
        for (const key of ['display','direction','flex-direction','flex-wrap','gap','padding','width','grid-template-columns','align-items','justify-content']) {
          if (a.style[key] && b.style[key] && a.style[key]!==b.style[key]) fields[key]=[a.style[key],b.style[key]];
        }
        for (const key of ['layoutMode','layoutWrap','layoutSizingHorizontal','layoutSizingVertical','horizontal','vertical']) {
          if (a.layout && b.layout && a.layout[key] && b.layout[key] && a.layout[key]!==b.layout[key]) fields[key]=[a.layout[key],b.layout[key]];
        }
        if (Object.keys(fields).length) changes.push({role,fromNode:a.nodeId,toNode:b.nodeId,fields});
      }
      entry.viewportComparison={source:'designer-pair',from:viewport(entry),to:viewport(peer),changes};
    }
  }
  return { screen, decisions, ledger, attachProfiles };
})();
if (typeof module !== 'undefined') module.exports = DesignEvidence;
