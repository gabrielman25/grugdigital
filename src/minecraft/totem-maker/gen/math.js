// Seeds, turns and colors: the small sums that everything else uses
export const R = (v, n = 4) => +v.toFixed(n) + 0;
const rad = Math.PI / 180, mul = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, v, k) => s + v * B[k][j], 0)));
export const euler = ([x, y, z]) => { const c = Math.cos, s = Math.sin; x *= rad; y *= rad; z *= rad; return mul(mul([[1, 0, 0], [0, c(x), -s(x)], [0, s(x), c(x)]], [[c(y), 0, s(y)], [0, 1, 0], [-s(y), 0, c(y)]]), [[c(z), -s(z), 0], [s(z), c(z), 0], [0, 0, 1]]); };
export const ap = (M, v) => M.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
const AX = { x: 0, y: 1, z: 2 };
// turns v round one axis through c. free: only the direction
export const spin = (v, rot, free) => { if (!rot) return v; const [ax, deg, at] = rot, k = AX[ax], a = (k + 1) % 3, b = (k + 2) % 3, q = ((deg % 360) + 360) % 360, [c, s] = q % 90 ? [Math.cos(deg * rad), Math.sin(deg * rad)] : [[1, 0], [0, 1], [-1, 0], [0, -1]][q / 90], ca = free ? 0 : at[a], cb = free ? 0 : at[b], o = v.slice(), x = v[a] - ca, y = v[b] - cb; o[a] = ca + x * c - y * s; o[b] = cb + x * s + y * c; return o; };

export class Rng { constructor(seed) { let h = 1779033703; for (const c of String(seed)) { h = Math.imul(h ^ c.charCodeAt(0), 3432918353); h = h << 13 | h >>> 19; } this.s = h >>> 0; for (let i = 0; i < 4; i++) this.next(); }
  next() { let t = this.s += 0x6D2B79F5; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  int(a, b) { return a + Math.floor(this.next() * (b - a + 1)); } pick(l) { return l[Math.floor(this.next() * l.length)]; } chance(p) { return this.next() < p; } }
// the same number for the same place, whatever is asked first
export const noise = (seed, x, y = 0, z = 0) => { let h = Math.imul(seed | 0, 374761393) ^ Math.imul(x | 0, 668265263) ^ Math.imul(y | 0, 2147483647) ^ Math.imul(z | 0, 1274126177); h = Math.imul(h ^ h >>> 13, 1274126177); h = Math.imul(h ^ h >>> 16, 2246822519); return ((h ^ h >>> 13) >>> 0) / 4294967296; };
// soft noise, s: how many pixels a blotch is wide
export const blotch = (seed, x, y, s) => { const a = x / s, b = y / s, i = Math.floor(a), j = Math.floor(b), f = a - i, g = b - j, e = t => t * t * (3 - 2 * t), n = (p, q) => noise(seed, p, q), l = (p, q, t) => p + (q - p) * t; return l(l(n(i, j), n(i + 1, j), e(f)), l(n(i, j + 1), n(i + 1, j + 1), e(f)), e(g)); };

export const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const mix = (a, b, t) => [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * t);
export const lum = c => (c[0] * .299 + c[1] * .587 + c[2] * .114) / 255;
export const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
export const hsv = ([r, g, b]) => { r /= 255; g /= 255; b /= 255; const M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m, h = !d ? 0 : M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h / 6, M ? d / M : 0, M]; };
export const rgb = ([h, s, v]) => { h = ((h % 1) + 1) % 1 * 6; const f = k => { const q = (k + h) % 6; return 255 * v * (1 - s * Math.max(0, Math.min(q, 4 - q, 1))); }; return [f(5), f(3), f(1)]; };
export const far = (a, b) => Math.hypot((a[0] - b[0]) * .55, (a[1] - b[1]) * .8, (a[2] - b[2]) * .45);
