// The flint and steel part of the converter's way through: a stick with a fire on it, in your character's hand. A short version of Pack Shack's maker (../wand-maker), on the same generator, worker and the
// same one thing in My pack ('wands/flint_and_steel'). thing.js does the rest.
import { SPEC, STYLES, HEADS_OF, FAMILIES, FIRES, clean as settings, useful, label } from '../wand-maker/gen/index.js'; import { fireRamp } from '../wand-maker/gen/fires.js'; import { mat } from '../wand-maker/gen/palette.js'; import { TABS } from '../wand-maker/page/rules.js';
import { KEY, clean, ready, rolled, sig, nameOf } from '../wand-maker/page/items.js'; import { el, icon, on, btn, pill } from './ui.js'; import { paint } from './work.js'; import { thing } from './thing.js';
const OF = Object.fromEntries(SPEC.map(c => [c.id, c])), HEADS = Object.keys(HEADS_OF), MADE = { skin2: 'skin' }, css = c => 'rgb(' + c.map(Math.round) + ')', faces = new Map();

/* host: see thing.js. hold(view): 'body' or 'hand', swing() */
export function wands(host) {
  let view = 'body';
  // the heads in the list: few, and they stay
  const face = (T, h) => { const c = el('canvas', { width: 1, height: 1 }), d = faces.get(h); if (d) paint(c, d); else T.small.ask({ face: h }).then(d => { faces.set(h, d); paint(c, d); }, () => { }); return el('i', {}, c); };
  const tabs = (p, T) => {
    const own = TABS.Head.filter(id => id !== 'head' && useful(id, p)), rest = TABS.Handle.filter(id => useful(id, p)), colors = TABS.Colors.filter(id => useful(id, p));
    return {
      Head: () => [el('div', { class: 'tm-designs' }, ...HEADS.filter(h => T.kind() === 'all' || HEADS_OF[h].family === T.kind()).reverse().map(h => btn('tm-design', T.act(() => T.set('head', h)), { ...on(p.head === h), 'data-f': 'head' + h }, face(T, h), el('span', {}, HEADS_OF[h].name))).reverse())],   // asked for from the end: the worker takes the last one first
      Fire: () => TABS.Fire.filter(id => useful(id, p)).map(T.control), Handle: () => [...own, ...rest].map(T.control), Colors: () => colors.map(T.control)
    };
  };
  const low = T => [btn('g-btn g-btn--primary tm-swing', () => host.swing(), { 'data-f': 'swing' }, icon('hand'), 'Use it'), pill('View', 'tm-views', [['body', 'Player', 'person_body'], ['hand', 'First person', 'eye']].map(([m, name, i]) => btn('', () => { view = m; T.draw(); host.hold(m); }, { ...on(view === m), 'data-f': 'view' + m }, icon(i), name)))];
  return thing(host, { cls: 'is-wand', key: 'grug.flow.wand.v1', slot: 'wands/' + KEY, src: '/static/pack-shack/wands/', field: 'wand', yaw: -30, turn: -125, clean, ready, rolled, sig, nameOf, settings, styles: Object.keys(STYLES), kinds: FAMILIES, kin: p => HEADS_OF[p.head].family, kindOf: id => HEADS_OF[STYLES[id].params.head].family, first: Object.keys(STYLES)[0],
    of: { ...OF, fire: { ...OF.fire, name: 'Color' } }, said: (id, k) => id === 'fire' ? k === 'fire' ? 'Orange' : FIRES[k]?.name || 'Your own' : k === 'none' ? 'None' : label(id, k), tint: (id, v) => id === 'fire' ? css(fireRamp(v).five[1]) : css(mat(MADE[id] || id, v).C[5]), values: id => OF[id].list, same: (a, b) => a.head === b.head, tabs, low, open: () => { view = 'body'; host.hold('body'); } });
}
