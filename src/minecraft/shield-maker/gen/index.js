// The one file other code needs. Settings and a seed in, Minecraft shield files out. Reads and writes no files, so it runs in Node, a page or a worker.
import { hashStr, Rng } from './rng.js'; import { png } from './png.js'; import { FACES, UNIT } from './layout.js'; import { front, clear } from './front.js'; import { back, edges, grip } from './back.js'; import { SPEC, STYLES, defaults, clean, random } from './spec.js';
export { SPEC, STYLES, defaults, clean, random, Rng, clear }; export { COLORS, ramp } from './colors.js'; export { shieldQuads, HOLD, FACES } from './layout.js';
const sheet = (A, B, rest, d) => { const S = 64 * UNIT * d, px = new Uint8Array(S * S * 4), G = { front: { w: A.w, h: A.h, at: (u, v) => A.color(u, v) }, back: { w: B.w, h: B.h, at: (u, v) => B.color(u, v) }, ...edges(A, B, d), ...Object.fromEntries(Object.entries(rest).map(([k, f]) => [k, { w: f.w, h: f.h, at: (u, v) => f.color(u, v) }])) }; for (const [k, [x, y, w, h]] of Object.entries(FACES)) { const g = G[k], z = UNIT * d; if (g.w !== w * z || g.h !== h * z) throw new Error('size of ' + k); for (let v = 0; v < g.h; v++) for (let u = 0; u < g.w; u++) px.set([...g.at(u, v), 255], ((y * z + v) * S + x * z + u) * 4); } return { S, px }; };
// before 26.1 the two pictures lie in entity/, from 26.1 on in entity/shield/. Each version reads its own place and ignores the other
export const PLACES = ['assets/minecraft/textures/entity/', 'assets/minecraft/textures/entity/shield/'];
/* item: { id, style, seed, params, density: 8 | 16 }
   back: { id, params, plain: { S, px }, bannered: { S, px }, stats, files: { path: bytes } }. Unset params take those of the style, then the defaults */
export function make(item) {
  const params = clean({ ...defaults(), ...STYLES[item.style]?.params, ...item.params }), d = item.density === 16 ? 2 : 1, n = hashStr(item.seed + '|shield') % 1e6, A = front(params, n, d), B = back(params, n, d), G = grip(params, n, d), plain = sheet(A, B, G, d), bannered = sheet(front(params, n, d, { emblem: false }), B, G, d), files = {}, a = png(plain.px, plain.S, plain.S, 4, 9), b = png(bannered.px, bannered.S, bannered.S, 4, 9);
  for (const p of PLACES) { files[p + 'shield_base_nopattern.png'] = a; files[p + 'shield_base.png'] = b; } return { id: item.id, params, plain, bannered, stats: { ...A.stats, mask: undefined, clear: clear(params) }, files };
}
export { trace, BLANK, iconOf } from './emblem.js';
/* only the front, for small pictures: { w, h, px } */
export function picture(item) { const f = front(clean({ ...defaults(), ...STYLES[item.style]?.params, ...item.params }), hashStr(item.seed + '|shield') % 1e6, item.density === 16 ? 2 : 1), px = new Uint8Array(f.w * f.h * 4); for (let v = 0; v < f.h; v++) for (let u = 0; u < f.w; u++) px.set([...f.color(u, v), 255], (v * f.w + u) * 4); return { w: f.w, h: f.h, px }; }
/* a random shield: the seed is the whole recipe */
export const roll = (seed, density = 8, hold) => ({ id: 'random', seed, density, params: random(new Rng('shield|' + seed), hold) });
// Resource pack numbers, the same as the tool maker's: 15 is 1.20 and 1.20.1, 104 is 26.4
export const FORMAT = { min: 15, max: 104 };
/* the files of a whole pack. The game has one shield, so a pack holds one */
export function packFiles(r, { title = 'My Shield', readme = '' } = {}) { const { min, max } = FORMAT, T = s => new TextEncoder().encode(s); return { 'pack.mcmeta': T(JSON.stringify({ pack: { description: title + '. Not an official Minecraft product.', pack_format: min, supported_formats: [min, max], min_format: min, max_format: max } }, null, 2) + '\n'), ...(readme ? { 'README.txt': T(readme) } : {}), ...r.files }; }
