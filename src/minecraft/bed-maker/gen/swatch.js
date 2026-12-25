// Flat little pictures of a material, a cloth or an icon, for menus, and the color a material has from afar.
import { Model } from './model.js';
import { CLOTHS, FRAMES, colorAt, trimPaint } from './materials.js';
import { cloth } from './cloth.js';
import { painter } from './pillows.js';
import { stamp } from './emblem.js';
import { ICONS } from './emblems.js';
import './icons.js';
/* { w, h, px } with px as r, g, b. d: pixels for a unit */
export const board = (paint, w = 16, h = 16, d = 2) => { const M = new Model(d).box('swatch', [0, 0, 0], [w, h, 1], paint, { along: 0 }).finish({ shade: false }), f = M.parts[0].faces.south; return { w: f.w, h: f.h, px: f.px }; };
export const frameSwatch = (id, ...o) => board(FRAMES[id].make(5), ...o);
export const trimSwatch = (id, ...o) => board(trimPaint(id, 5), ...o);
/* a piece of blanket, 16 x 16 units from its middle. P: settings of a bed */
export function clothSwatch(P, { w = 16, h = 16, d = 2, top = 10, end = 32 } = {}) { const C = n => CLOTHS[n] || n, use = cloth({ design: P.design, weave: P.weave, colors: [P.blanket, P.blanket2, P.blanket3, P.blanket4 === 'same' ? P.blanket2 : P.blanket4].map(C), icon: P.icon, seed: 7, d, top, end }), px = new Uint8Array(w * h * d * d * 3), z0 = (top + end - h) / 2; for (let y = 0; y < h * d; y++) for (let x = 0; x < w * d; x++) { const [R, t] = use((x + .5) / d - w / 2, z0 + (y + .5) / d); px.set(colorAt(R, t), (y * w * d + x) * 3); } return { w: w * d, h: h * d, px }; }
/* a pillow from above. which: 0 the main ones, 1 the small ones, 2 the front one */
export function pillowSwatch(P, which = 0, { w = 8, d = 2 } = {}) { const C = n => CLOTHS[n] || n, a = [P.pillow1, P.pillow2, P.pillow3].map(C), L = { design: [P.pillowDesign, P.smallDesign, P.frontDesign][which], colors: [[a[0], a[1], C(P.blanket)], [a[1], a[0], C(P.blanket)], [a[2], a[0], a[1]]][which], icon: P.pillowIcon === 'same' ? P.icon : P.pillowIcon, weave: P.pillowWeave }, f = painter(L, [0, 0, 0], w, w, d, 3)(true), px = new Uint8Array(w * w * d * d * 3); for (let y = 0; y < w * d; y++) for (let x = 0; x < w * d; x++) { const [R, t] = f({ f: 'up', x: (x + .5) / d - w / 2, y: 1, z: (y + .5) / d - w / 2, d }); px.set(colorAt(R, t), (y * w * d + x) * 3); } return { w: w * d, h: w * d, px }; }
/* an icon on its own 16 x 16 squares: 1 where it is filled */
export function iconMask(id) { const m = new Uint8Array(256), p = ICONS[id]?.p; if (!p) return m; let long = 0; const X = p.flatMap(L => L.filter((_, i) => !(i % 2))), Y = p.flatMap(L => L.filter((_, i) => i % 2)); long = Math.max(Math.max(...X) - Math.min(...X), Math.max(...Y) - Math.min(...Y)); stamp({ w: 16, h: 16, d: 1 }, m, id, 8, 8, long); return m; }
const seen = {};
/* what color a frame material has from afar, as [r, g, b] */
export const tint = id => seen[id] ||= (() => { const { px } = board(FRAMES[id].make(5), 16, 16, 1), s = [0, 0, 0]; for (let i = 0; i < px.length; i++) s[i % 3] += px[i]; return s.map(v => v / px.length * 3); })();
