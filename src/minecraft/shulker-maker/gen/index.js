// The one file other code needs. Settings and a seed in, the game's shulker box pictures out. Reads and writes no files, so it runs in Node, a page or a worker.
import { hashStr, Rng } from './rng.js'; import { png } from './png.js'; import { paint, sheet, crumbs } from './box.js'; import { STYLES, clean, random } from './spec.js'; import { DYE_NAMES } from './colors.js';
export { SPEC, STYLES, FORMS, KINDS, WORDS, defaults, clean, random, kindOf, formsOf } from './spec.js'; export { COLORS, DYES, DYE_NAMES, ramp } from './colors.js'; export { title, options } from './names.js'; export { EMBLEMS, BLANK, trace } from './emblem.js'; export { boxQuads, LID, BASE, HEAD } from './layout.js'; export { view } from './view.js'; export { Rng };
const E = 'assets/minecraft/textures/entity/shulker/', B = 'assets/minecraft/textures/block/';
/* dye: null for the undyed box, or one of DYE_NAMES => the two places the game reads, the same from 1.20.1 to 26.4.1 */
export const PLACES = dye => [E + (dye ? 'shulker_' + dye : 'shulker') + '.png', B + (dye ? dye + '_' : '') + 'shulker_box.png'];
/* item: { style, seed, params, density: 8 | 16 }. Unset params take those of the style, then the defaults.
   back: { params, box: { S, px }, crumbs: { S, px }, files: { path: bytes } } */
export function make(item, dye = null) { const st = STYLES[item.style], params = clean({ ...st?.params, ...item.params }), d = item.density === 16 ? 2 : 1, seed = item.seed ?? st?.seed ?? '1', n = hashStr(seed + '|shulker') % 1e6, F = paint(params, n, d, dye), box = sheet(F, d), bits = crumbs(F, d), [a, b] = PLACES(dye); return { params, seed, density: d * 8, dye, box, crumbs: bits, get files() { return { [a]: png(box.px, box.S, box.S, 4, 9), [b]: png(bits.px, bits.S, bits.S, 4, 9) }; } }; }
/* a random box: the seed is the whole recipe */
export const roll = (seed, density = 8, hold) => ({ seed: String(seed), density, params: random(new Rng('shulker|' + seed), hold) });
/* All 17 boxes. item: the design every color wears. own: { red: item, none: item, ... } gives a color a design of its own ('none' is the undyed box).
   A design of its own still takes its color's dye unless plain is set on it: { ...item, plain: true } keeps the design's own colors */
export function makeAll(item, own = {}) { return Object.fromEntries(['none', ...DYE_NAMES].map(k => { const it = own[k] || item; return [k, make(it, k === 'none' || it.plain ? null : k)].map((v, i) => i && it.plain && k !== 'none' ? { ...v, dye: k, files: Object.fromEntries(Object.values(v.files).map((f, j) => [PLACES(k)[j], f])) } : v); })); }
export const allFiles = all => Object.assign({}, ...Object.values(all).map(r => r.files));
// 15 is 1.20 and 1.20.1. The highest number is the shield maker's, for 26.4
export const FORMAT = { min: 15, max: 104 };
/* everything a pack needs, as { path: bytes }. files: allFiles(makeAll(...)) */
export function packFiles(files, { title = 'My Shulker Boxes', readme = '', icon = null } = {}) { const { min, max } = FORMAT, T = s => new TextEncoder().encode(s); return { 'pack.mcmeta': T(JSON.stringify({ pack: { description: title + '. Not an official Minecraft product.', pack_format: min, supported_formats: [min, max], min_format: min, max_format: max } }, null, 2) + '\n'), ...(icon ? { 'pack.png': png(icon.px, icon.w, icon.h, 4, 9) } : {}), ...(readme ? { 'README.txt': T(readme) } : {}), ...files }; }
