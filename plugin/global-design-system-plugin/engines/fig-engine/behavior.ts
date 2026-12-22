// Collect only layout facts and typed actions. Never serialize a SceneNode,
// arbitrary plugin data, text, URLs or expression payloads.
export type LayoutFacts = Record<string,string|number>;
type Action = {
  nodeId:string; trigger:string|null; action:string; navigation:string|null;
  destinationId:string|null; transition:string|null; durationSeconds:number|null;
  delaySeconds:number|null; easing:string|null;
};
export function behaviorCollector(byId:Map<string,string>) {
  const layout = new Map<string,LayoutFacts>(), gos = new Map<string,string>();
  const interactions:Action[] = [];
  let omitted=0, unreadable=0;
  const text = (value:unknown) => typeof value === 'string' ? value : null;
  const seconds = (n:unknown) => typeof n==='number' && Number.isFinite(n) && n>=0 ? n : null;
  function visit(node:SceneNode) {
    const cls=byId.get(node.id);
    if (!cls) return;
    if (node.type !== 'TEXT' && 'children' in node) {
      try {
        const fields:LayoutFacts = {};
        const source=node as unknown as Record<string,unknown>;
        for (const key of ['layoutMode','layoutWrap','layoutSizingHorizontal','layoutSizingVertical','minWidth','maxWidth','minHeight','maxHeight']) {
          const value=source[key];
          if (typeof value==='string' || (typeof value==='number' && Number.isFinite(value))) fields[key]=value;
        }
        if ('constraints' in node && node.constraints) {
          fields.horizontal=node.constraints.horizontal;
          fields.vertical=node.constraints.vertical;
        }
        if (Object.keys(fields).length) layout.set(node.id,fields);
      } catch { unreadable++; }
    }
    try {
      if (!('reactions' in node)) return;
      const reactions=node.reactions || [];
      for (const reaction of reactions) {
        const actions=reaction.actions || (reaction.action ? [reaction.action] : []);
        for (const a of actions) {
          if (!a) continue;
          if (interactions.length>=256) {omitted++; continue;}
          const trigger=text(reaction.trigger?.type);
          const transition='transition' in a ? a.transition : null;
          const destinationId='destinationId' in a ? text(a.destinationId) : null;
          const navigation='navigation' in a ? text(a.navigation) : null;
          interactions.push({
            nodeId:node.id, trigger, action:a.type, navigation, destinationId,
            transition:text(transition?.type), durationSeconds:seconds(transition?.duration),
            delaySeconds:reaction.trigger?.type==='AFTER_TIMEOUT' ? seconds(reaction.trigger.timeout) : null,
            easing:text(transition?.easing?.type)
          });
          // Don't turn hover, delayed navigation or an overlay into a click.
          if (a.type==='NODE' && destinationId && navigation==='NAVIGATE' &&
              (trigger==='ON_CLICK' || trigger===null) && !gos.has(cls)) gos.set(cls,destinationId);
        }
      }
    } catch { unreadable++; }
  }
  return {visit,layout,gos,summary:()=>({interactions,omitted,unreadable})};
}
