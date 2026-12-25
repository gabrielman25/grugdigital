// What things are made of. A paint is (c) => [ramp, tone]: it sees one pixel at a time and gives back a ramp and a tone from 0 (dark) to 6 (light).
// c: { f: face, x, y, z: the middle of the pixel in units, box: the whole box { a: from, b: to }, l, r, t, k: pixels to the left, right, top and bottom rim of the face, d: pixels per unit }
import { lab, rgb } from './color.js';
export const hash = (x, y, s = 0) => { let h = Math.imul(Math.floor(x) + 101, 0x9e3779b1) ^ Math.imul(Math.floor(y) + 211, 0x85ebca77) ^ Math.imul(s + 7, 0xc2b2ae3d); h = Math.imul(h ^ h >>> 15, 0x2c1b3c6d); h ^= h >>> 13; h = Math.imul(h, 0x297a2d39); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));

/* Seventeen colors, tones -2 to 6 in halves: shadows lean to violet, lights to yellow. The same idea as the sword maker's ramps */
export function ramp(color, { span = 1, pop = 1.1 } = {}) {
  const [L, a, b] = lab(typeof color === 'string' ? hex(color) : color), l = Math.min(.86, Math.max(.27, L)), c0 = Math.hypot(a, b), h0 = Math.atan2(b, a), C = [];
  const turn = (to, k) => { let d = to - h0; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return h0 + Math.max(-k, Math.min(k, d)); };
  for (let i = 0; i < 17; i++) {
    const t = i / 2 - 2, low = t < 3.5 ? (3.5 - t) / 5.5 : 0, high = t > 3.5 ? (t - 3.5) / 2.5 : 0, room = Math.max(.35, Math.min(1, (1.02 - l) / .32));
    const h = low ? turn(-1.25, .45 * low) : turn(1.75, .25 * high), c = c0 * pop * (1 + low * .1 - high * .3) + low * .008;
    C.push(rgb([Math.min(.98, Math.max(.1, l - low * .36 * span + high * .19 * span * room)), Math.cos(h) * c, Math.sin(h) * c]));
  }
  return { C, mid: C[11] };
}
export const colorAt = (R, t) => R.C[Math.max(0, Math.min(16, Math.round((t + 2) * 2)))];

/* the light on a face: a bright upper and left rim, a dark lower and right one. One pixel thin at both sizes */
const rim = (c, up = 1, low = 1) => (c.t === 0 ? up : 0) + (c.l === 0 ? up * .5 : 0) - (c.k === 0 ? low : 0) - (c.r === 0 ? low * .55 : 0);
/* along and across a face, by the longer side of the box */
const AX = { north: [0, 1], south: [0, 1], east: [2, 1], west: [2, 1], up: [0, 2], down: [0, 2] }, N = { north: 2, south: 2, east: 0, west: 0, up: 1, down: 1 };
export const lay = c => { const [p, q] = AX[c.f], P = [c.x, c.y, c.z], len = i => c.box.b[i] - c.box.a[i], n = N[c.f], flip = c.box.along != null ? c.box.along === q : len(q) > len(p); return { a: P[flip ? q : p], b: P[flip ? p : q], w: len(flip ? p : q), end: len(n) > Math.max(len(p), len(q)) * 1.2 || c.box.along === n }; };

/* ---------- the paints ---------- */
const wood = (R, { seed = 1, board = 4, knots = .5, bold = 1 } = {}) => c => {
  const { a, b, w, end } = lay(c), s = seed + N[c.f] * 17 + (c.box.id || 0) * 5, px = 1 / c.d, bi = Math.floor(b * c.d);
  if (end) { const r = Math.max(Math.min(c.l, c.r), 0), q = Math.min(c.t, c.k), e = Math.min(r, q); return [R, 3.1 + (Math.floor(e / c.d * 1.01) % 2 ? -1 : .5) + (e === 0 ? .3 : 0)]; }
  const row = hash(bi, 3, s), seg = Math.floor(a / (3.5 + row * 5) + row * 9), g = hash(bi, seg, s + 1);
  let t = 3.4 + (g > .74 ? .8 : g < .24 ? -.9 : g < .4 ? -.4 : 0) * bold;
  if (w > board * 1.6) { const q = ((b % board) + board) % board; if (q < px) t -= 1.5; else if (q < 2 * px && c.d > 1) t += .5; }
  if (knots && w > 2) { const cell = Math.floor(a / 7), kx = cell * 7 + 2 + hash(cell, 1, s) * 3, ky = c.box.a[0] + 1 + hash(cell, 2, s) * 40, q = Math.hypot((a - kx) * .7, ((b - ky) % 5 + 5) % 5 - 1); if (hash(cell, 5, s) < knots && q < .8) t = q < .45 ? 1 : 2.1; }
  return [R, t + rim(c, .9, 1)];
};
/* painted wood: smooth, bright rims, and at x16 the odd worn spot along them */
const paint = (R, { seed = 2, worn = 0, under } = {}) => c => { const e = Math.min(c.l, c.r, c.t, c.k), n = hash(c.x * c.d / 2, c.y * c.d / 2 + c.z * c.d / 2, seed + N[c.f]); if (under && e === 0 && n < worn) return [under, 3.6]; return [R, 3.6 + rim(c, 1.1, 1.1) + (c.d > 1 && c.t === 1 ? .4 : 0) + (n > .93 ? -.4 : 0)]; };
const metal = (R, { seed = 3, rough = 0, spots } = {}) => c => { const { a, b } = lay(c), q = (((a + b * .5) % 9) + 9) % 9; let t = 3.1 + (q < 1.4 ? 1.7 : q < 2.6 ? .8 : q > 7 ? -.7 : 0) * (rough ? .4 : 1) + rim(c, 1.5, 1.5); const n = hash(a * c.d / 2, b * c.d / 2, seed + N[c.f]); if (rough) t += (n > .7 ? .7 : n < .3 ? -.7 : 0) * rough; if (spots && (n < .22 || (n < .5 && c.k < c.d))) return [spots, 3.4 + (n < .1 ? .8 : 0) + rim(c, .6, .8)]; return [R, t]; };
/* cut blocks with joints between them. h, l: how big one is */
const blocks = (R, { seed = 4, h = 3, l = 5, grain = .5, joint = 1.9 } = {}) => c => { const { a, b, end } = c.f === 'up' || c.f === 'down' ? lay(c) : { a: c.f === 'north' || c.f === 'south' ? c.x : c.z, b: c.y }, px = 1 / c.d, row = Math.floor(b / h), A = a + (row & 1 ? l / 2 : 0), q = ((A % l) + l) % l, r = ((b % h) + h) % h, one = hash(Math.floor(A / l), row, seed); let t = 3 + (one - .5) * 1.5 + (hash(a * c.d, b * c.d, seed + 1) > .8 ? grain : hash(a * c.d, b * c.d, seed + 2) > .85 ? -grain : 0); if (r < px || q < px) t = joint - 1; else if (r > h - 1.01 * px) t += .9; else if (q < 2 * px) t += .3; return [R, t + (c.f === 'up' ? .5 : 0)]; };
const marble = (R, { seed = 5 } = {}) => c => { const { a, b } = lay(c), w = Math.sin(a * .55 + Math.sin(b * .9 + seed) * 1.6 + hash(a * c.d, b * c.d, seed) * .5), v = Math.sin(a * .3 - b * .8 + seed); let t = 4 + (Math.abs(w) < .13 ? -1.5 : Math.abs(w) < .26 ? -.6 : 0) + (Math.abs(v) < .07 ? -.8 : 0); return [R, t + rim(c, .8, 1)]; };
/* clear stone or ice: big slanted facets and a glint */
const crystal = (R, { seed = 6 } = {}) => c => { const { a, b, w } = lay(c), k = Math.floor((a * .8 + b) / 2.6), g = hash(k, N[c.f], seed + (c.box.id || 0)); let t = 2.4 + g * 2.6 + rim(c, 1.4, .9); if (((a * .8 + b) / 2.6 - k) < .28 && g > .45) t += 1.1; return [R, t]; };
const bamboo = (R, { seed = 7, cord } = {}) => c => { const { a, b, end } = lay(c), px = 1 / c.d; if (end) return [R, Math.min(c.l, c.r, c.t, c.k) === 0 ? 4 : 1.4]; const p = 2, q = ((b % p) + p) % p, bi = Math.floor(b / p), n = (((a + hash(bi, 1, seed) * 5) % 5) + 5) % 5; let t = 4 - Math.abs(q - .7) * 1.5; if (q < px && c.d > 1) t -= .5; if (q > p - px) t = 1.3; if (n < px) t -= 1.7; else if (n < 2 * px) t += .9; return [R, t]; };
const bone = (R, { seed = 8 } = {}) => c => { const { a, b } = lay(c), n = hash(a * c.d / 2, b * c.d, seed + N[c.f]); return [R, 4 + (n > .9 ? -1.8 : n > .8 ? -.8 : 0) + rim(c, .8, 1.4)]; };
const plush = (R, { seed = 9 } = {}) => c => { const e = Math.min(c.l, c.r, c.t, c.k) / c.d; return [R, 3.5 + (hash(c.x * c.d, c.y * c.d + c.z * 3, seed) - .5) * .9 + (e < .5 ? -.7 : e < 1.2 ? .2 : .5) + (c.t === 0 ? .8 : 0)]; };

/* two colors in slanting stripes, like a candy cane */
const cane = (A, B, { w = 3 } = {}) => c => { const { a, b } = lay(c), q = (((a + b) % (w * 2)) + w * 2) % (w * 2); return [q < w ? A : B, 3.8 + rim(c, .8, 1.1)]; };
/* dark rock with bright cracks. R: the rock, G: what shines in it */
const cracks = (R, G, { seed = 10 } = {}) => c => { const { a, b } = lay(c), s = seed + N[c.f] * 7, j = (x, y) => hash(x, y, s) * 1.7, gx = Math.floor(a / 3.2), gy = Math.floor(b / 2.6); let one = 9, two = 9; for (let y = -1; y < 2; y++) for (let x = -1; x < 2; x++) { const q = Math.hypot(a - (gx + x + .2 + j(gx + x, gy + y) * .4) * 3.2, b - (gy + y + .2 + j(gy + y + 31, gx + x) * .4) * 2.6); if (q < one) { two = one; one = q; } else if (q < two) two = q; } const e = two - one; if (e < (c.d > 1 ? .42 : .6)) return [G, e < .22 ? 5.2 : 4]; return [R, 2.6 + hash(gx * 3 + one * 2, gy, s) * 1.4 + (e < .9 ? -.4 : 0) + rim(c, .7, .8)]; };
/* a hedge, moss, coral: clumps */
const clump = (R, { seed = 11, dot } = {}) => c => { const u = Math.floor((c.x + c.z) * c.d / 2), v = Math.floor((c.y + c.z * .7) * c.d / 2), n = hash(u, v, seed + N[c.f]), m = hash((c.x + c.z) * c.d, (c.y - c.z) * c.d, seed + 3); if (dot && n > .95) return [dot, 4.4]; return [R, 3 + (n - .5) * 3 + (m > .8 ? .8 : m < .2 ? -.8 : 0) + (c.t === 0 ? .7 : 0)]; };
/* woven twigs */
const wicker = (R, { seed = 12 } = {}) => c => { const { a, b } = lay(c), d = c.d, p = d > 1 ? 1.5 : 2, i = Math.floor(a / p), j = Math.floor(b / (p * .67)), over = (i + j) & 1, u = a / p - i, v = b / (p * .67) - j; return [R, (over ? 4.4 - Math.abs(u - .5) * 1.6 : 2.5 - Math.abs(v - .5)) + (v < .34 ? .5 : 0) + (hash(i, j, seed) > .8 ? -.6 : 0) + rim(c, .4, .8)]; };
/* flat plates with a glowing line along their upper third. For machines and rooms of the future */
const panel = (R, G) => c => { const { a, b, w } = lay(c), k = Math.min(c.l, c.r, c.t, c.k), q = ((a % 8) + 8) % 8, mid = w > 2.4 && Math.abs(b - (Math.floor(b / 4) * 4 + 1.5)) < .5 / c.d + .01; if (mid && k > 0 && q > 1 && q < 7) return [G, 4.8]; return [R, 3.4 + (q < 1 / c.d ? -1.4 : 0) + rim(c, 1, 1.2)]; };
const hide = (R, { seed = 13, stitch } = {}) => c => { const k = Math.min(c.l, c.r, c.t, c.k), n = hash(c.x * c.d / 2, c.y * c.d / 2 + c.z * c.d, seed + N[c.f]); if (stitch && c.d > 1 && c.t === 1 && k > 0 && c.l % 4 < 2 && c.f !== 'up') return [stitch, 4.2]; return [R, 3.3 + (n > .85 ? .6 : n < .15 ? -.6 : 0) + rim(c, 1, 1.2)]; };
const M = (name, kind, make, second) => ({ name, kind, make, second });
/* Frame materials. kind: what it goes with. To add one: a line here, and its id in the themes of spec.js that should roll it */
export const FRAMES = {
  oak: M('Oak', 'wood', s => wood(ramp('#a87c4a'), { seed: s })), birch: M('Birch', 'wood', s => wood(ramp('#d3bd8e'), { seed: s, bold: .7 })), walnut: M('Walnut', 'wood', s => wood(ramp('#6e4a30'), { seed: s })),
  cherry: M('Cherry', 'wood', s => wood(ramp('#94482f'), { seed: s })), ebony: M('Ebony', 'wood', s => wood(ramp('#443a40'), { seed: s, bold: .8 })), driftwood: M('Driftwood', 'wood', s => wood(ramp('#9b9384'), { seed: s, knots: .9, bold: 1.2 })), mangrove: M('Red wood', 'wood', s => wood(ramp('#7b3430'), { seed: s })), pale: M('Pale wood', 'wood', s => wood(ramp('#d9d0c4'), { seed: s, bold: .7 })),
  bamboo: M('Bamboo', 'wood', s => bamboo(ramp('#c3b04e'), { seed: s })),
  white: M('White paint', 'paint', s => paint(ramp('#e6e2d8'), { seed: s, worn: .16, under: ramp('#b08a5c') })), mint: M('Mint paint', 'paint', s => paint(ramp('#8fceb0'), { seed: s, worn: .14, under: ramp('#d8c39a') })), blush: M('Pink paint', 'paint', s => paint(ramp('#e6a0b0'), { seed: s, worn: .1, under: ramp('#f0e2d2') })), sky: M('Blue paint', 'paint', s => paint(ramp('#6f9fcf'), { seed: s, worn: .14, under: ramp('#cdb48a') })), butter: M('Yellow paint', 'paint', s => paint(ramp('#eac65e'), { seed: s, worn: .12, under: ramp('#b08a5c') })), black: M('Black paint', 'paint', s => paint(ramp('#393843'), { seed: s })), scarlet: M('Red paint', 'paint', s => paint(ramp('#b93a35'), { seed: s, worn: .1, under: ramp('#5b2f28') })),
  gold: M('Gold', 'metal', s => metal(ramp('#e0b341', { pop: 1.15 }), { seed: s })), iron: M('Iron', 'metal', s => metal(ramp('#a9b0ba'), { seed: s })), forged: M('Dark iron', 'metal', s => metal(ramp('#53545f'), { seed: s, rough: 1 })), copper: M('Copper', 'metal', s => metal(ramp('#c3754f'), { seed: s })), verdigris: M('Old copper', 'metal', s => metal(ramp('#b0714f'), { seed: s, spots: ramp('#63a68d') })),
  brick: M('Brick', 'stone', s => blocks(ramp('#a65a45'), { seed: s, h: 2, l: 4, grain: .4 })), stone: M('Stone blocks', 'stone', s => blocks(ramp('#8b8d92'), { seed: s })), sandstone: M('Sandstone', 'stone', s => blocks(ramp('#d8c18a'), { seed: s, h: 4, l: 8, grain: .4 })), marble: M('Marble', 'stone', s => marble(ramp('#dcdce2'), { seed: s })), obsidian: M('Night stone', 'stone', s => crystal(ramp('#3b2b57'), { seed: s })),
  ice: M('Ice', 'crystal', s => crystal(ramp('#9ccdec'), { seed: s })), amethyst: M('Amethyst', 'crystal', s => crystal(ramp('#9a6cd0'), { seed: s })), bone: M('Bone', 'bone', s => bone(ramp('#ddd4bb'), { seed: s })),
  acacia: M('Orange wood', 'wood', s => wood(ramp('#b9663a'), { seed: s })), blossom: M('Pink wood', 'wood', s => wood(ramp('#e3aaa8'), { seed: s, bold: .7 })), moonwood: M('Teal wood', 'wood', s => wood(ramp('#3c7d78'), { seed: s })), plumwood: M('Purple wood', 'wood', s => wood(ramp('#6b3a5e'), { seed: s })), wicker: M('Wicker', 'wood', s => wicker(ramp('#c79a5e'), { seed: s })),
  navy: M('Navy paint', 'paint', s => paint(ramp('#34497c'), { seed: s, worn: .1, under: ramp('#cdb48a') })), lilac: M('Lilac paint', 'paint', s => paint(ramp('#b79ad8'), { seed: s, worn: .1, under: ramp('#f0e2d2') })), forest: M('Green paint', 'paint', s => paint(ramp('#3f7048'), { seed: s, worn: .13, under: ramp('#b08a5c') })),
  slate: M('Slate', 'stone', s => blocks(ramp('#50525c'), { seed: s, h: 2, l: 6, grain: .3 })), mossy: M('Mossy stone', 'stone', s => { const A = blocks(ramp('#84887f'), { seed: s }), G = ramp('#5f8a3e'); return c => { const q = A(c), n = hash(c.x * c.d / 2 + 5, c.y * c.d / 2 + c.z * c.d / 2, s + 2); return n > .74 || (c.f === 'up' && n > .5) ? [G, 2.8 + n * 1.6] : q; }; }), jade: M('Jade', 'stone', s => marble(ramp('#5fae86'), { seed: s })), rosestone: M('Pink marble', 'stone', s => marble(ramp('#e2b7b4'), { seed: s })),
  magma: M('Lava rock', 'stone', s => cracks(ramp('#3d3238'), ramp('#f08a2c', { pop: 1.2 }), { seed: s })), rune: M('Glowing rock', 'stone', s => cracks(ramp('#2f3a48'), ramp('#58dfd0', { pop: 1.1 }), { seed: s })),
  ruby: M('Ruby', 'crystal', s => crystal(ramp('#c23a55'), { seed: s })), emerald: M('Emerald', 'crystal', s => crystal(ramp('#3fae6c'), { seed: s })), citrine: M('Amber', 'crystal', s => crystal(ramp('#e6a63a'), { seed: s })),
  cane: M('Candy cane', 'sweet', () => cane(ramp('#c93a3f'), ramp('#eee8de'))), mintcane: M('Mint candy', 'sweet', () => cane(ramp('#5fbf96'), ramp('#eef0e6'))), chocolate: M('Chocolate', 'sweet', s => blocks(ramp('#70452f'), { seed: s, h: 3, l: 3, grain: .2, joint: 2.2 })), gingerbread: M('Gingerbread', 'sweet', s => { const A = hide(ramp('#b5773f'), { seed: s }), I = ramp('#f2ece0'); return c => Math.min(c.l, c.r, c.t, c.k) === (c.d > 1 ? 1 : 0) && Math.min(c.l + c.r, c.t + c.k) > 2.4 * c.d ? [I, 4.2] : A(c); }), waffle: M('Waffle', 'sweet', () => { const R = ramp('#d49a4c'); return c => { const { a, b } = lay(c), u = ((a % 3) + 3) % 3, v = ((b % 3) + 3) % 3; return [R, u < 1 || v < 1 ? 4.4 - (u > .5 && v > .5 ? .5 : 0) : 2.2 + (u > 2 ? .4 : 0)]; }; }),
  hedge: M('Hedge', 'leaf', s => clump(ramp('#477f3f'), { seed: s })), flowerhedge: M('Flower hedge', 'leaf', s => clump(ramp('#4f8a46'), { seed: s, dot: ramp('#f0a0bd') })), coral: M('Coral', 'leaf', s => clump(ramp('#e47a72'), { seed: s })), cloudy: M('Cloud', 'leaf', s => plush(ramp('#eef1f5'), { seed: s })),
  leather: M('Leather', 'hide', s => hide(ramp('#8a5535'), { seed: s, stitch: ramp('#d9b98a') })), blackleather: M('Black leather', 'hide', s => hide(ramp('#3b3639'), { seed: s, stitch: ramp('#8d8790') })),
  machine: M('Spaceship', 'machine', () => panel(ramp('#c9cfd8'), ramp('#45c8e8', { pop: 1.1 }))), neon: M('Neon', 'machine', () => panel(ramp('#33303f'), ramp('#e858b8', { pop: 1.1 }))), reactor: M('Reactor', 'machine', () => panel(ramp('#4a5058'), ramp('#a6e04a', { pop: 1.1 }))),
  rust: M('Rust', 'metal', s => metal(ramp('#8f8a86'), { seed: s, spots: ramp('#a85a34') })), bronze: M('Bronze', 'metal', s => metal(ramp('#a9803f'), { seed: s })), rosegold: M('Rose gold', 'metal', s => metal(ramp('#dba08e'), { seed: s }))
};
/* the paint that goes with a frame for its knobs, bands and balls */
export const TRIMS = { bronze: '#a9803f', gold: '#e0b341', iron: '#a9b0ba', forged: '#53545f', copper: '#c3754f', bone: '#ddd4bb', white: '#e6e2d8', ruby: '#c0304a', emerald: '#2fa35f', sapphire: '#3866c4', amethyst: '#9a5cd6' };
export const trimPaint = (id, seed) => ['ruby', 'emerald', 'sapphire', 'amethyst'].includes(id) ? crystal(ramp(TRIMS[id], { pop: 1.25 }), { seed }) : id === 'white' ? paint(ramp(TRIMS.white), { seed }) : id === 'bone' ? bone(ramp(TRIMS.bone), { seed }) : metal(ramp(TRIMS[id]), { seed, rough: id === 'forged' ? 1 : 0 });
export const solid = (color, t = 3.5, r = 1) => { const R = ramp(color); return c => [R, t + rim(c, .9 * r, 1 * r)]; };
export { wood, paint, metal, crystal, plush, rim };
/* Cloth and pillow colors */
export const CLOTHS = {
  white: '#e9e6df', cream: '#eadfc4', sand: '#d3b98a', caramel: '#b9814b', brown: '#7a5138', red: '#b8323a', wine: '#7c2740', coral: '#e2745f', orange: '#df8434', mustard: '#d5a437', lemon: '#efd668', lime: '#9cc24a', green: '#4f8a4c', forest: '#31594a', mint: '#9ad8bc', teal: '#2f8b8c', sky: '#8cc2ea', blue: '#3f72c4', navy: '#2d3d6e', lilac: '#bfa3e0', purple: '#7647a8', plum: '#4c2f5e', pink: '#efa3bd', rose: '#d6547f', silver: '#b4bac4', gray: '#7d838f', charcoal: '#41434f', black: '#2c2b34'
};
