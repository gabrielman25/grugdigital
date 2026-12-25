// The numbers the big view needs, step by step, and the same views as flat pictures for places without a graphics card. After the compass and clock chat's own page/gen.js.
import { builder } from '../gen/index.js'; import { X, block, draw, place } from '../gen/view.js'; import { person } from '../gen/player.js'; import { firstPerson, holding } from '../gen/person.js'; import { mesh } from '../gen/mesh.js'; import { SHOW, one } from './packs.js'; import { toMake } from './items.js';
/* the last few that were started, so the next step of the same one comes fast */
const kept = new Map(); function started(it) { const m = toMake(it), key = JSON.stringify(m), b = kept.get(key) || builder(m.what, m); kept.delete(key); kept.set(key, b); if (kept.size > 3) kept.delete(kept.keys().next().value); return b; }
/* how far it reaches, in the game's units */
const span = Q => { const lo = [99, 99, 99], hi = [-99, -99, -99]; for (const q of Q) for (const p of q.p) for (const k of [0, 1, 2]) { lo[k] = Math.min(lo[k], p[k]); hi[k] = Math.max(hi[k], p[k]); } return { lo, hi, mid: lo.map((v, k) => (v + hi[k]) / 2) }; }, dim = Q => Q.map(q => ({ ...q, glow: 0 }));
/* what lies before somebody in first person: grass, a stone, a tree trunk */
export const LAND = [[[-30, -2.62, -40], [30, -1.62, -.4], [96, 142, 74]], [[-2.2, -1.62, -5.2], [-1.2, -.62, -4.2], [134, 130, 128]], [[1.8, -1.62, -9], [3.8, .4, -7], [120, 92, 62]]];
export const open = it => { const b = started(it); return { display: b.display(), N: b.N, ...span(one(b).Q) }; };
export const frame = (it, step) => { const { S, px, Q } = one(started(it), step); return { step, data: mesh(Q), S, px }; };
/* the thing alone, as in a slot */
export const thumb = (it, w) => { const b = started(it); return { w, h: w, px: draw(w, w, [{ quads: dim(one(b).Q), m: place(b.display().gui) }], { view: X.id(), ortho: 1.06 }, { ss: 2, light: 'front' }) }; };
/* which colors change something on this one: each is set to another one and looked at, in two steps */
export function uses(it) {
  const a = started(it), other = { metal: ['gold', 'dark'], wood: ['oak', 'ebony'], stone: ['granite', 'sandstone'], paint: ['red', 'blue'], paint2: ['red', 'blue'], leather: ['brown', 'blue'], gem: ['ruby', 'emerald'], skin: ['emerald', 'crimson'] };
  const look = b => [SHOW[b.K.item], b.K.item === 'clock' ? 32 : 11].map(i => b.step(i).map(({ faces }) => Object.values(faces).map(f => f.px))), first = look(a), { what } = toMake(it);
  return [...a.uses].filter(id => look(builder({ ...what, [id]: other[id].find(v => v !== a.P[id]) })).some((s, i) => s.length !== first[i].length || s.some((e, k) => e.length !== first[i][k].length || e.some((px, f) => { const q = first[i][k][f]; return px.length !== q.length || px.some((v, n) => v !== q[n]); }))));
}
/* m: { photo: the thing, view, step, skin: { S, px, slim } or nothing for our light gray player, yaw, w, h } */
export function photo({ photo: it, view, step, skin, yaw, w, h }) {
  const b = started(it), q = dim(one(b, step).Q), D = b.display(), out = (list, cam, light) => ({ w, h, px: draw(w, h, list, cam, { ss: 2, ...(light ? { light } : {}) }) });
  if (view === 'slot') return out([{ quads: q, m: place(D.gui) }], { view: X.id(), ortho: 1.6 }, 'front');
  if (view === 'first') return out([...LAND.map(l => ({ quads: block(...l), m: X.id() })), { quads: q, m: X.chain(firstPerson(0), place(D.firstperson_righthand)) }], { view: X.id(), fov: 70 });
  if (view === 'player') { const held = { quads: q, third: place(D.thirdperson_righthand) }, fov = 26, d = 2.5 / 2 / Math.tan(fov / 2 * Math.PI / 180), turned = yaw + 58; return out(skin ? holding(skin, held, { turned, slim: skin.slim }) : person(held, { turned }), { fov, view: X.chain(X.move(0, 0, -d), X.rot(8, 0, 0), X.move(0, -1.05, 0)) }); }
  const { mid, lo, hi } = span(q); return out([{ quads: q, m: X.chain(X.rot(14, 0, 0), X.rot(0, yaw, 0), X.move(...mid.map(v => -v))) }], { view: X.id(), ortho: Math.max(hi[1] - lo[1], hi[0] - lo[0]) * 1.35 }, 'front');
}
