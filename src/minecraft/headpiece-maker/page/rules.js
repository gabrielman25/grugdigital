// Which tab each setting is on. Which of them do something right now, the generator knows itself (useful in gen/spec.js).
import { FORMS, SPEC, useful } from '../gen/spec.js'; import { PLACES } from '../gen/marks.js';
const COLORS = SPEC.filter(c => c.kind === 'color').map(c => c.id), OF = Object.fromEntries(SPEC.map(c => [c.id, c]));
export const TABS = ['Shape', 'Extras', 'Colors', 'Emblem'], EXTRAS = ['sides', 'hornSize', 'hornColor', 'wingColor', 'crest', 'crestSize', 'crestStripes', 'badge', 'badgeSize'], EMBLEM = ['emblem', 'emblemColor', 'emblemPlace', 'emblemSize', 'emblemUp', 'emblemWorn'];
export const onTab = (t, p) => t === 'Shape' ? ['form', ...FORMS[p.form].uses] : t === 'Extras' ? EXTRAS.filter(id => !FORMS[p.form].uses.includes(id)) : t === 'Colors' ? [...new Set([...FORMS[p.form].colors, ...COLORS])] : EMBLEM;
export const shows = (t, p) => onTab(t, p).filter(id => useful(id, p)), tabs = p => TABS.filter(t => shows(t, p).length);
/* what can be picked for this shape. kind: only shapes of that kind, or 'all' */
export function has(id, p, kind = 'all') {
  const c = OF[id], F = FORMS[p.form], L = { sides: F.sides, crest: F.crests, badge: F.badges }[id]; if (L) return c.list.filter(k => k === 'none' || L.includes(k)); if (id === 'emblemPlace') return c.list.filter(k => PLACES[p.form]?.[k]);
  if (id === 'form' && kind !== 'all') { const o = c.list.filter(f => FORMS[f].family === kind); return o.includes(p.form) ? o : [p.form, ...o]; } return c.list;
}
