// The numbers the big view needs, and the same views as flat pictures for places without a graphics card. After the wand chat's own page/gen.js.
import { build, HEADS_OF, SCHEMES, STYLES, clean, defaults } from '../gen/index.js'; import { X, quads, place, draw, block } from '../gen/view.js'; import { holding, firstPerson } from '../gen/person.js'; import { mesh } from '../gen/mesh.js'; import { toMake } from './items.js'; import { first, still } from './packs.js';
/* the size of a wand: lo and hi, how far it reaches to a side, and for the small pictures its middle and half its width */
const span = r => { const E = r.model.elements; return { lo: Math.min(...E.map(e => e.from[1])), hi: Math.max(...E.map(e => e.to[1])), wide: Math.max(...E.flatMap(e => [0, 2].flatMap(k => [Math.abs(e.from[k] - 8), Math.abs(e.to[k] - 8)]))) }; }, sides = r => { const E = r.model.elements, a = Math.min(...E.map(e => e.from[0])), b = Math.max(...E.map(e => e.to[0])), m = (a + b) / 2; return { mid: Math.abs(m - 8) > 3 ? m : 8, half: (b - a) / 2 }; };
/* a wand by itself, seen a little from the side. tall: how many units fit in the height, y: what is in the middle */
const alone = (r, W, H, { yaw = -24, tilt = -8, tall = 57, y = null, x = 8 } = {}) => { const s = span(r); return draw(W, H, [{ quads: quads(r.model, first(r)).map(q => ({ ...q, glow: 0 })), m: X.chain(X.rot(-tilt, 0, 0), X.rot(0, yaw, 0), X.scale(1 / r.unit), X.move(-x, -(y ?? (s.lo + s.hi) / 2), -8)) }], { view: X.id(), ortho: tall }, { ss: 2, light: 'front' }); };
/* what lies before somebody in first person: grass, a stone, a tree trunk */
export const LAND = [[[-30, -2.62, -40], [30, -1.62, -.4], [96, 142, 74]], [[-2.2, -1.62, -5.2], [-1.2, -.62, -4.2], [134, 130, 128]], [[1.8, -1.62, -9], [3.8, .4, -7], [120, 92, 62]]];
/* the wand for the graphics card: one group for each of its pictures, and the films */
export function solid(it) { const m = toMake(it), r = build(m.params, { seed: m.seed, density: m.density }), Q = quads(r.model, Object.fromEntries(r.sheets.map(s => [s.key, s.key]))); return { groups: r.sheets.map(s => ({ data: mesh(Q.filter(q => q.tex === s.key)), S: s.S, steps: s.steps, px: s.px, film: s.animation || null })), display: r.model.display, unit: r.unit, ...span(r) }; }
/* the head alone, for the list of heads */
export function face(head) { const H = HEADS_OF[head], id = Object.keys(STYLES).find(k => STYLES[k].params.head === head), p = clean({ ...defaults(), ...SCHEMES.hearth, ...(id ? STYLES[id].params : {}), head, length: 17, pommel: 'none', shaft: H.shafts[0] }), r = build(p, { seed: 'face', density: 8, finish: { breathe: { on: false }, shadow: { rays: 24 } }, still: true }), s = span(r), k = r.unit, top = 8 + 10.5 * k, side = 27; return { w: 88, h: 88, px: alone(r, 88, 88, { tall: side, y: Math.min(Math.max(s.hi - side * k * .5, top), s.hi - 11 * k) }) }; }
/* m: { photo: the wand, view, skin: { S, px, slim }, yaw, w, h } */
export function photo(m) {
  const { w: W, h: H, view, yaw } = m, r = still(m.photo), q = quads(r.model, first(r)).map(q => ({ ...q, glow: 0 })), D = r.model.display; let px;
  if (view === 'slot') px = draw(W, H, [{ quads: q, m: place(D.gui) }], { view: X.id(), ortho: 2.24 * Math.max(1, H / W) }, { ss: 2, light: 'front' });
  else if (view === 'first') px = draw(W, H, [...LAND.map(b => ({ quads: block(...b), m: X.id() })), { quads: q, m: X.chain(firstPerson(0), place(D.firstperson_righthand)) }], { view: X.id(), fov: 70 }, { ss: 2 });
  else if (view === 'player') { const fov = 26, d = 2.5 * Math.max(1, .72 * H / W) / 2 / Math.tan(fov / 2 * Math.PI / 180); px = draw(W, H, holding(m.skin, { quads: q, third: place(D.thirdperson_righthand) }, { turned: yaw + 94, slim: m.skin.slim }), { fov, view: X.chain(X.move(0, 0, -d), X.rot(6, 0, 0), X.move(0, -1.05, 0)) }, { ss: 2 }); }
  else px = alone(r, W, H, { yaw, tall: 58 * Math.max(1, .6 * H / W) });
  return { w: W, h: H, px };
}
/* one choice of a setting as it would look: the part of a wand that the setting is about. BITS: the middle and the size of the square, in units from the lower end of the grip, and how far to the side. m: { bit: the setting, look } */
const BITS = { pommel: () => [.5, 13], grip: p => [3 + p.wrap / 2, 12], shaft: () => [17.5, 14], neck: p => [p.length - 2.5, 11], fabric: p => [p.wrap - 1, 12.5, -4.4], thick: p => [p.length - 6, 13], guard: p => [p.length + 2, 21], bend: p => [p.length + 12, 30] };
export function bit(m) {
  const p = clean({ ...defaults(), ...m.look }), r = build(p, { seed: 'bit', density: 8, finish: { breathe: { on: false }, shadow: { rays: 24 } }, still: true }), k = r.unit, S = 84, pic = o => ({ w: S, h: S, px: alone(r, S, S, o) }), B = BITS[m.bit === 'hornColor' && p.head === 'blade' ? 'guard' : m.bit];
  if (B) { const [y, tall, x = 0] = B(p); return pic({ tall, y: r.origin[1] + (y - r.mid) * k, x: 8 + x * k }); } const { mid, half } = sides(r), tall = Math.max(24, Math.min(34, half * 2 / k + 2)); return pic({ tall, y: span(r).hi - tall * k * .47, x: mid });
}
