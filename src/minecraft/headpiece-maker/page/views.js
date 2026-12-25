// The numbers the big view needs, and the same views as flat pictures for places without a graphics card. After the headpiece chat's own page/gen.js.
import { X, draw, place, quads } from '../gen/view.js'; import { mesh } from '../../wand-maker/gen/mesh.js'; import { camera, people, pose } from './player.js'; import { BARE, QUICK, first, model, picture } from './packs.js'; import { clean } from './items.js';
/* the headpiece for the graphics card: one group for each of its pictures. rough: without shadows, for a quick first look */
export function solid(it, rough) { const r = model(it, { finish: rough ? BARE : true }), Q = quads(r.model, Object.fromEntries(r.sheets.map(s => [s.key, s.key]))); return { groups: r.sheets.map(s => ({ data: mesh(Q.filter(q => q.tex === s.key)), S: s.S, px: s.px.slice(0, s.S * s.S * 4) })), display: r.model.display }; }
/* m: { photo: the headpiece, view, skin: { S, px, slim }, yaw, w, h } */
export function photo(m) {
  const { w, h } = m; if (m.view === 'slot') { const n = Math.round(Math.min(w, h) * .6), p = picture(m.photo, n), px = new Uint8Array(w * h * 4), x = (w - n) >> 1, y = (h - n) >> 1; for (let r = 0; r < n; r++) px.set(p.subarray(r * n * 4, (r + 1) * n * 4), ((y + r) * w + x) * 4); return { w, h, px }; }
  const { S, px, slim } = m.skin, r = model(m.photo, { finish: QUICK, only: 'head' }), over = { S, px }, full = { S, px: px.slice() }; for (let i = 3; i < full.px.length; i += 4) full.px[i] = 255;   // the game never lets the skin itself be see-through
  const J = pose({ turned: m.yaw, slim, display: r.model.display.head }), L = []; for (const [k, [a, b]] of Object.entries(people(slim))) L.push({ quads: a.map(q => ({ ...q, tex: full })), m: J[k] }, { quads: b.map(q => ({ ...q, tex: over })), m: J[k] });
  L.push({ quads: quads(r.model, first(r)), m: J.item }); return { w, h, px: draw(w, h, L, camera({ w, h }), { ss: 2 }) };
}
/* what each choice of a setting would look like on this very headpiece: all from the same side and equally large, and as close as shows what differs between them. m: { options: the headpiece, id, list, size } */
const SIDE = { backPlate: 148, comb: -50, drop: -60, cans: -50, emblemPlace: { front: -20, brow: -20, sides: -78, back: 160, collar: -20 } };
export function options({ options: it, id, list, size: n = 96 }) {
  const M = list.map(v => { const c = clean({ ...it, params: { ...it.params, density: 8, look: { ...it.params.look, [id]: v } } }), r = model(c, { finish: BARE }), t = X.rot(18, SIDE[id]?.[v] ?? (typeof SIDE[id] === 'number' ? SIDE[id] : -32), 0); return { v, Q: quads(r.model, first(r)).map(q => ({ ...q, p: q.p.map(c => X.pt(t, [c[0] - 8, c[1] - 8, c[2] - 8])) })) }; });
  const lo = [1e9, 1e9], hi = [-1e9, -1e9]; for (const { Q } of M) for (const q of Q) for (const c of q.p) for (const k of [0, 1]) { lo[k] = Math.min(lo[k], c[k]); hi[k] = Math.max(hi[k], c[k]); }
  let at = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2], wide = Math.max(hi[0] - lo[0], hi[1] - lo[1]) * 1.04; const shot = (Q, n, ss) => draw(n, n, [{ quads: Q, m: X.move(-at[0], -at[1], 0) }], { ortho: wide, view: X.id() }, { ss, light: 'front' });
  if (typeof SIDE[id] !== 'object') { const s = 64, L = M.map(({ Q }) => shot(Q, s, 1)), b = [s, s, -1, -1]; for (let i = 0; i < s * s; i++) { const o = i * 4; if (L.some(a => Math.abs(a[o] - L[0][o]) + Math.abs(a[o + 1] - L[0][o + 1]) + Math.abs(a[o + 2] - L[0][o + 2]) + Math.abs(a[o + 3] - L[0][o + 3]) > 40)) { const x = i % s, y = i / s | 0; b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x + 1); b[3] = Math.max(b[3], y + 1); } }
    if (b[2] > 0) { const u = wide / s, to = Math.min(wide, Math.max(wide * .5, Math.max(b[2] - b[0], b[3] - b[1]) * u * 1.2)), c = [at[0] + ((b[0] + b[2]) / 2 - s / 2) * u, at[1] - ((b[1] + b[3]) / 2 - s / 2) * u], room = (wide - to) / 2; at = c.map((v, k) => Math.min(at[k] + room, Math.max(at[k] - room, v))); wide = to; } }
  return M.map(({ v, Q }) => ({ v, w: n, h: n, px: shot(Q, n, 2) }));
}
