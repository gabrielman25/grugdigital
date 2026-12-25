// The numbers the big view needs, and the same views as flat pictures for places without a graphics card. After the headpiece chat's own page/gen.js.
import { X, draw, place, quads } from '../gen/view.js'; import { mesh } from '../../wand-maker/gen/mesh.js'; import { camera, people, pose } from './player.js'; import { BARE, QUICK, first, model, picture } from './packs.js';
/* the headpiece for the graphics card: one group for each of its pictures. rough: without shadows, for a quick first look */
export function solid(it, rough) { const r = model(it, { finish: rough ? BARE : true }), Q = quads(r.model, Object.fromEntries(r.sheets.map(s => [s.key, s.key]))); return { groups: r.sheets.map(s => ({ data: mesh(Q.filter(q => q.tex === s.key)), S: s.S, px: s.px.slice(0, s.S * s.S * 4) })), display: r.model.display }; }
/* m: { photo: the headpiece, view, skin: { S, px, slim }, yaw, w, h } */
export function photo(m) {
  const { w, h } = m; if (m.view === 'slot') { const n = Math.round(Math.min(w, h) * .6), p = picture(m.photo, n), px = new Uint8Array(w * h * 4), x = (w - n) >> 1, y = (h - n) >> 1; for (let r = 0; r < n; r++) px.set(p.subarray(r * n * 4, (r + 1) * n * 4), ((y + r) * w + x) * 4); return { w, h, px }; }
  const { S, px, slim } = m.skin, r = model(m.photo, { finish: QUICK, only: 'head' }), over = { S, px }, full = { S, px: px.slice() }; for (let i = 3; i < full.px.length; i += 4) full.px[i] = 255;   // the game never lets the skin itself be see-through
  const J = pose({ turned: m.yaw, slim, display: r.model.display.head }), L = []; for (const [k, [a, b]] of Object.entries(people(slim))) L.push({ quads: a.map(q => ({ ...q, tex: full })), m: J[k] }, { quads: b.map(q => ({ ...q, tex: over })), m: J[k] });
  L.push({ quads: quads(r.model, first(r)), m: J.item }); return { w, h, px: draw(w, h, L, camera({ w, h }), { ss: 2 }) };
}
