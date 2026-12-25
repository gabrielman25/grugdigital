// Noise the terrain needs beyond the core's: tileable 2D noise, broken-rock facets and block joints.
import { hash3, gnoise, vnoise, fbm, ridged, smooth, clamp } from '../core/noise.js';
export { hash3, gnoise, vnoise, fbm, ridged, smooth, clamp };
const fl = Math.floor;
export const mix = (a, b, t) => a + (b - a) * t;
export const u01 = h => (h >>> 0) / 4294967296;
const wrap = (i, p) => p ? ((i % p) + p) % p : i;
export const h2 = (i, j, p, s) => hash3(wrap(i, p), wrap(j, p), 7, s);
// value noise on a plane, 0..1. p: period in cells, 0 for none
export function v2(x, y, p, s) { const X = fl(x), Y = fl(y); x -= X; y -= Y; const u = x * x * (3 - 2 * x), v = y * y * (3 - 2 * y), a = h2(X, Y, p, s), b = h2(X + 1, Y, p, s), c = h2(X, Y + 1, p, s), d = h2(X + 1, Y + 1, p, s), e = a + (b - a) * u; return (e + (c + (d - c) * u - e) * v) / 4294967296; }
// fractal value noise, 0..1. f: cells per metre, per: tile size in metres (f * per must be whole)
export function f2(x, y, f, oct, per, s) { let a = 1, t = 0, n = 0; for (let i = 0; i < oct; i++) { t += a * v2(x * f, y * f, per ? Math.round(f * per) : 0, s + i * 57); n += a; a *= .5; f *= 2; } return t / n; }
// Broken rock: space is split into cells and each cell is a tilted flat face. Neighbouring faces meet in a narrow bevel. Returns metres.
const C = new Float64Array(12);
export const F = { edge: 0, id: 0 };
export function facet(x, y, z, s, amp, step, w, seed) {
  x /= s; y /= s; z /= s; const X = fl(x), Y = fl(y), Z = fl(z); let d1 = 9, d2 = 9, i1 = 0, i2 = 0;
  for (let k = -1; k < 2; k++) for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const h = hash3(X + i, Y + j, Z + k, seed), dx = X + i + (h & 1023) / 1023 - x, dy = Y + j + (h >>> 10 & 1023) / 1023 - y, dz = Z + k + (h >>> 20 & 1023) / 1023 - z, d = dx * dx + dy * dy + dz * dz; if (d < d1) { d2 = d1; i2 = i1; C[3] = C[0]; C[4] = C[1]; C[5] = C[2]; d1 = d; i1 = h; C[0] = dx; C[1] = dy; C[2] = dz; } else if (d < d2) { d2 = d; i2 = h; C[3] = dx; C[4] = dy; C[5] = dz; } }
  const val = (h, o) => { const q = Math.imul(h ^ 0x5bd1e995, 1540483477) >>> 0; return -(C[o] * ((q & 1023) / 511.5 - 1) + C[o + 1] * ((q >>> 10 & 1023) / 511.5 - 1) + C[o + 2] * ((q >>> 20 & 1023) / 511.5 - 1)) * amp + ((q >>> 5 & 2047) / 1023.5 - 1) * step; };
  const e = Math.sqrt(d2) - Math.sqrt(d1), a = val(i1, 0); F.edge = e * s * .5; F.id = i1; const t = e * s * .5 / w; if (t >= 1) return a; const b = val(i2, 3); return mix((a + b) / 2, a, t * t * (3 - 2 * t));
}
// Upright joints that split a bed into blocks. Leaves the block's id and the distance to its nearest joint
export const J = { id: 0, d: 0 };
export function joints(x, z, s, seed) {
  x /= s; z /= s; const X = fl(x), Z = fl(z); let b = 9, px = 0, pz = 0, bi = 0, bj = 0, id = 0;
  for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const h = hash3(X + i, 3, Z + j, seed), dx = X + i + .12 + .76 * (h & 65535) / 65535 - x, dz = Z + j + .12 + .76 * (h >>> 16) / 65535 - z, d = dx * dx + dz * dz; if (d < b) { b = d; px = dx; pz = dz; bi = X + i; bj = Z + j; id = h; } }
  let e = 9; for (let j = -2; j < 3; j++) for (let i = -2; i < 3; i++) { if (!i && !j) continue; const h = hash3(bi + i, 3, bj + j, seed), dx = bi + i + .12 + .76 * (h & 65535) / 65535 - x, dz = bj + j + .12 + .76 * (h >>> 16) / 65535 - z, ex = dx - px, ez = dz - pz, l = Math.hypot(ex, ez), d = ((px + dx) * ex + (pz + dz) * ez) / (2 * l); if (d < e) e = d; }
  J.id = id; J.d = e * s; return id;
}
// round lumps: height 0..1 of the nearest bump on a jittered grid, for gravel and pebbles. Leaves the id
export const B = { id: 0, d: 0 };
export function bumps(x, y, f, fill, per, s) { const p = per ? Math.round(f * per) : 0; x *= f; y *= f; const X = fl(x), Y = fl(y); let best = 0; B.id = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const h = h2(X + i, Y + j, p, s); if ((h & 255) / 255 > fill) continue; const r = .22 + .26 * (h >>> 8 & 255) / 255, a = (h >>> 16 & 255) / 255 * 3.1416, dx = x - (X + i + .5 + ((h >>> 20 & 63) / 63 - .5) * .5), dy = y - (Y + j + .5 + ((h >>> 26 & 63) / 63 - .5) * .5), c = Math.cos(a), q = Math.sin(a), u = (dx * c + dy * q) / r, v = (dy * c - dx * q) / (r * .72), k = Math.pow(Math.abs(u), 2.4) + Math.pow(Math.abs(v), 2.4); if (k < 1) { const t = Math.sqrt(1 - k) * r * 2; if (t > best) { best = t; B.id = h; } } } return best; }
