/* The sword and tool maker and the shield maker of Pack Shack, whole, for paper. This is the only file that knows where they are.
   Both are the site's own, beside this folder: after a change to one of them, build the papercraft page again too (../README.md).
   no-zip.js and node.mjs: the makers write Minecraft files with the fflate package. Paper needs only the pixels, so nothing is packed and the package isn't needed. */
import { SPEC, STYLES, random as anyTool, Rng } from '../../tool-maker/gen/index.js'; import { clean as tool } from '../../tool-maker/page/items.js'; import { still } from '../../tool-maker/page/order.js'; import { fitted } from '../../tool-maker/page/gen.js'; import { quads, draw, X } from '../../tool-maker/gen/view.js'; import { euler } from '../../tool-maker/gen/display.js';
import { STYLES as SHIELDS, roll } from '../../shield-maker/gen/index.js'; import { build as body } from '../../shield-maker/gen/model.js'; import { clean as shield, ready as readyShield, toMake } from '../../shield-maker/page/items.js';

const U = 15 / 16;   // one skin pixel in the game's own units: a player is 32 of them high
// { sword: { rune: 'Rune Sword', ... }, ..., shield: { ... } }
export const DESIGNS = { ...Object.fromEntries(Object.keys(SPEC).map(t => [t, Object.fromEntries(Object.entries(STYLES[t] || {}).map(([id, s]) => [id, s.name]))])), shield: Object.fromEntries(Object.entries(SHIELDS).map(([id, s]) => [id, s.name])) };
// an item as Pack Shack keeps it in the visitor's pack. Only what the makers know comes through, null for anything else
export const clean = it => tool(it) || shield(it);
export const ready = (type, id) => type === 'shield' ? readyShield(id) : clean({ t: type, name: STYLES[type][id].name, seed: 'A1', made: 'A1', style: id, params: STYLES[type][id].params });
export const chance = (type, seed) => { if (type === 'shield') return clean({ t: 'shield', name: '', params: { seed, density: 8, look: roll(seed).params } }); const names = Object.keys(STYLES[type]), r = anyTool(type, new Rng(type + '|' + seed)); return clean({ t: type, name: '', seed, made: seed, style: names[0], params: r.params || r }); };

/* The item seen flat from its side: { kind: 'tool' | 'shield', w, h, px: RGBA with every pixel there or not, unit: how many skin pixels one of these is, grip: [x, y] } */
export function flat(item) {
  const it = clean(item); if (!it) throw new Error('neither a tool nor a shield'); return it.t === 'shield' ? flatShield(it) : flatTool(it);
}
function flatTool(it) {
  const q = still({ ...it, effect: { ...it.effect, type: 'none' }, look: { ...it.look, glow: 0, breathe: 0 } }, 'diamond_sword'), r = fitted(q), tex = Object.fromEntries(r.sheets.map(s => [s.key, { S: s.S, px: s.px.subarray(0, s.S * s.S * 4) }]));
  const Q = quads(r.model, tex), d = r.model.display.thirdperson_rightHand || r.model.display.thirdperson_righthand, s = d.scale[0], n = 2 / (r.unit || 1) * (it.look.density === 16 ? 2 : 1);   // two samples for each pixel of the tool, so slanted parts stay clean
  let lo = [1e9, 1e9], hi = [-1e9, -1e9]; for (const f of Q) for (const p of f.p) for (const i of [0, 1]) { lo[i] = Math.min(lo[i], p[i]); hi[i] = Math.max(hi[i], p[i]); }
  const w = Math.ceil((hi[0] - lo[0]) * n) + 2, h = Math.ceil((hi[1] - lo[1]) * n) + 2, c = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2], px = draw(w, h, [{ quads: Q, m: X.move(-c[0], -c[1], -8) }], { view: X.id(), ortho: h / n }, { ss: 1, light: 'front' });
  // where the hand is: display() hides it in the place it gives the tool in third person, so it is worked out of that again
  const ap = (M, v) => M.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]), hand = ap(euler([0, -90, 55]), [-4.6, -4.6, 0].map(v => v * .85)), off = [0, 4, .5].map((v, i) => v + hand[i] - d.translation[i]), T = euler(d.rotation), g = [0, 1].map(i => (T[0][i] * off[0] + T[1][i] * off[1] + T[2][i] * off[2]) / s + 8);
  return crop({ kind: 'tool', w, h, px, unit: s / U / n, grip: [(g[0] - c[0]) * n + w / 2, h / 2 - (g[1] - c[1]) * n] });
}
function flatShield(it) {
  const b = body(toMake(it)), n = it.params.density === 16 ? 2 : 1, w = 24 * n, h = 44 * n, tex = { S: b.texture.w, px: b.texture.px }, k = 16 / b.texture.w, Q = b.faces.map(f => ({ p: f.p, uv: f.uv.map(([u, v]) => [u * k, v * k]), tex }));
  let lo = [1e9, 1e9], hi = [-1e9, -1e9]; for (const f of b.faces) for (const p of f.p) for (const i of [0, 1]) { lo[i] = Math.min(lo[i], p[i]); hi[i] = Math.max(hi[i], p[i]); } const c = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2];
  return crop({ kind: 'shield', w, h, px: draw(w, h, [{ quads: Q, m: X.move(-c[0], -c[1], 0) }], { view: X.id(), ortho: 44 }, { ss: 1, light: 'front' }), unit: 1 / 2 / U / n, grip: [w / 2, h / 2] });
}
// without the empty rim, and with nothing half see-through
function crop({ w, h, px, grip, ...o }) {
  let a = w, b = h, c = 0, d = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (px[(y * w + x) * 4 + 3] > 100) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x + 1); d = Math.max(d, y + 1); } if (c <= a) throw new Error('empty');
  const W = c - a, H = d - b, out = new Uint8Array(W * H * 4); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = ((y + b) * w + x + a) * 4, j = (y * W + x) * 4; if (px[i + 3] > 100) { out.set(px.subarray(i, i + 3), j); out[j + 3] = 255; } } return { ...o, w: W, h: H, px: out, grip: [grip[0] - a, grip[1] - b] };
}
