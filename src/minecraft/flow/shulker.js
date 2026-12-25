// The shulker box part of the converter's way through: a crate, a chest or a present on the grass beside your character, and one press opens it. A short version of Pack Shack's maker (../shulker-maker), on the same
// generator, worker and the one thing in My pack ('shulkers/shulker_box'): one design for all seventeen, each in its own dye. Their own designs and one's own drawing are on Pack Shack's page. thing.js does the rest.
import { COLORS, FORMS, KINDS, SPEC, STYLES, clean as settings, ramp } from '../shulker-maker/gen/index.js'; import { ICONS } from '../shulker-maker/gen/emblems.js'; import { boxQuads } from '../shulker-maker/gen/layout.js'; import { FACE, TABS, tidy, useful } from '../shulker-maker/page/rules.js';
import { KEY, clean, item, nameOf, ready, rolled, sig } from '../shulker-maker/page/items.js'; import { X } from '../tool-maker/gen/view.js'; import { el, icon, on, btn } from './ui.js'; import { paint } from './work.js'; import { thing } from './thing.js'; import { corners, sign } from './shapes.js';
const words = k => { const s = String(k).replace(/_/g, ' '); return s[0].toUpperCase() + s.slice(1); }, HUE = { rosegold: 'Rose gold', mossrock: 'Mossy rock', hivis: 'High vis', signred: 'Signal red', signgreen: 'Bottle green', redstone: 'Red rock', card: 'Cardboard', void: 'Night', blued: 'Blued steel', rose: 'Rose quartz' };
const LEFT = ['text', 'own'], kind = c => c.type === 'bool' ? 'flag' : c.type === 'color' ? 'color' : c.options || c.type === 'icon' ? 'pick' : 'number';   // words and a drawing of one's own are typed and drawn over there
const OF = Object.fromEntries(SPEC.map(c => [c.id, { ...c, kind: kind(c), step: c.step || 1, list: c.options ? Object.keys(c.options) : c.type === 'color' ? [...Object.keys(c.extra), ...Object.keys(COLORS)] : [] }])), css = v => COLORS[v] ? `rgb(${ramp(v).mid.map(Math.round)})` : 'var(--g-surface-3)';
/* the box: its lid rises and turns as in the game */
const Q = boxQuads(0), half = part => Q.filter(q => q.part === part).map(q => ({ p: q.p, n: q.n, uv: q.uv.map(t => t.map(v => v / 64)) })), BASE = corners(half('base')), LID = corners(half('lid')), S16 = X.scale(1 / 16), up = o => X.chain(X.move(.5, o * .5, .5), X.rot(0, -270 * o, 0), X.move(-.5, 0, -.5), S16);
const MOVES = k => [X.chain(X.move(-.5, 0, -.5), S16), X.chain(X.move(-.5, 0, -.5), up(k))], AT = [-1.18, -.05, -20];

/* host: see thing.js. show(what stands there), open(yes or no) */
export function shulkers(host) {
  let open = false, own = false; const set = y => { open = y; host.open(y); };
  let line = []; const soon = f => { if (line.push(f) === 1) queueMicrotask(() => { const L = line; line = []; L.reverse().forEach(f => f()); }); };   // the worker takes the last one first: so a list fills from the top
  const face = (T, id, v) => { const p = tidy(id, { ...T.look(), [id]: v }), d = { seed: T.item().params.seed, name: '', look: p }, c = el('canvas', { width: 1, height: 1, class: FACE[id] ? 'fw-face' : '' }); soon(() => T.small.ask({ tag: 'face', ...(FACE[id] ? { job: 'face', d, side: FACE[id] } : { job: 'icon', d, size: 72 }) }).then(d => paint(c, d), () => { })); return c; };
  const rows = (T, L) => { const p = T.look(); return L.filter(id => !['form', 'topTurn', 'halves', 'braceTop', 'text', 'markLow', 'shade', 'mark'].includes(id) && useful(id, p)).map(T.control); };
  const tabs = (p, T) => ({
    Walls: () => rows(T, TABS.Box), Frame: () => rows(T, TABS.Frame), Parts: () => rows(T, TABS.Parts),
    Marks: () => [el('div', { class: 'tm-designs is-icons' }, ...['none', ...Object.keys(ICONS)].map(k => btn('tm-design', T.act(() => T.put({ ...T.look(), mark: k })), { ...on(p.mark === k), title: k === 'none' ? 'None' : words(k), 'aria-label': k === 'none' ? 'None' : words(k), 'data-f': 'm' + k }, k === 'none' ? icon('cross') : sign(ICONS[k])))), ...rows(T, TABS.Marks)],
    Inside: () => rows(T, TABS.Inside)
  });
  const low = T => { if (T.tab() === 'Inside' && !own) { own = true; set(true); } else if (T.tab() !== 'Inside' && own) { own = false; set(false); } return [btn('g-btn g-btn--primary tm-swing', () => { own = false; set(!open); T.draw(); }, { 'data-f': 'open', 'aria-pressed': String(open) }, icon(open ? 'box' : 'delivery_box'), open ? 'Close it' : 'Open it')]; };
  return thing(host, { cls: 'is-shulker', key: 'grug.flow.shulker.v1', slot: 'shulkers/' + KEY, src: '/static/pack-shack/shulkers/', cards: '/static/pack-shack/catalog/shulkers/', yaw: 45, clean, ready: id => item(ready(id), 8), rolled: (s, { family }) => item(rolled(s, { kind: family }), 8), sig, nameOf: i => nameOf({ seed: i.params.seed, name: i.name, look: i.params.look }), settings,
    styles: Object.keys(STYLES), kinds: KINDS, kin: p => FORMS[p.form].kind, kindOf: id => FORMS[STYLES[id].params.form].kind, first: 'treasure', of: OF, said: (id, v) => OF[id].options?.[v] ?? OF[id].extra?.[v] ?? HUE[v] ?? words(v), tint: (id, v) => css(v), values: id => OF[id].list, same: (a, b) => a.form === b.form, tabs, low,
    pic: (id, v, T) => face(T, id, v), ask: {
      big: i => ({ job: 'box', d: { seed: i.params.seed, name: i.name, look: i.params.look }, size: i.params.density, dye: null }), answer: d => d.how ||= { parts: [BASE, LID].map(data => [{ data, S: d.S, px: d.px }]), at: AT, size: [1, 1, 1], moves: MOVES },
      man: i => ({ job: 'photo', d: { seed: i.params.seed, name: i.name, look: i.params.look }, size: i.params.density, dye: null, turn: 45, tilt: 27, open: false, w: 420, h: 420 }) },
    open: () => { own = false; set(false); } });
}
