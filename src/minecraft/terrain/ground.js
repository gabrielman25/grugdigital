import { clamp, mix, smooth, noise, fbm, ridged } from './noise.js';
export const FAR = 900, D = Math.PI / 180;
export const spot = (deg, r) => [Math.sin(deg * D) * r, -Math.cos(deg * D) * r];
export class Line {
  constructor(pts, step = 1) { const L = [], p = i => pts[clamp(i, 0, pts.length - 1)]; for (let i = 0; i < pts.length - 1; i++) { const [a, b, c, e] = [p(i - 1), p(i), p(i + 1), p(i + 2)], n = Math.max(2, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / step)); for (let k = 0; k < n; k++) { const t = k / n; L.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - e[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + e[j]) * t ** 3))); } } L.push(p(pts.length - 1)); this.L = L; this.K = [0]; for (let i = 1; i < L.length; i++) this.K.push(this.K[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])); this.C = []; for (let i = 0; i < L.length - 1; i += 10) { const q = L.slice(i, i + 11); this.C.push([i + 1, Math.min(i + 11, L.length), ...[0, 1].flatMap(j => [Math.min(...q.map(p => p[j])), Math.max(...q.map(p => p[j]))])]); } this.box = [0, 1].map(j => [Math.min(...L.map(p => p[j])), Math.max(...L.map(p => p[j]))]); }
  at(x, z, reach = Infinity) { if (x < this.box[0][0] - reach || x > this.box[0][1] + reach || z < this.box[1][0] - reach || z > this.box[1][1] + reach) return { d: Infinity, k: 0 }; let d = reach, k = 0, hit = false; const L = this.L; for (const [from, to, x0, x1, z0, z1] of this.C) { if (x < x0 - d || x > x1 + d || z < z0 - d || z > z1 + d) continue; for (let i = from; i < to; i++) { const [ax, az] = L[i - 1], dx = L[i][0] - ax, dz = L[i][1] - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)), e = Math.hypot(x - ax - dx * t, z - az - dz * t); if (e < d) { d = e; k = this.K[i - 1] + (this.K[i] - this.K[i - 1]) * t; hit = true; } } } return { d: hit ? d : Infinity, k }; }
}
export class Ground {
  constructor(W, seed) {
    this.W = W; this.s = seed | 0; const p = W.path && W.path.pts.map(([a, r]) => spot(a, r)); this.path = p && new Line(p, 1.5); const q = W.stream && W.stream.pts.map(([a, r]) => spot(a, r)); this.stream = q && new Line(q, 3);
    this.zero = 0; this.zero = this.raw(0, 0);
  }
  raw(x, z) {
    const W = this.W, s = this.s, r = Math.hypot(x, z), back = r ? -z / r : 0, side = r ? x / r : 0, wide = smooth(-.35, .55, back); let y = 0;
    const roll = W.roll ?? { amp: .8, size: 15 }; y += fbm(x / roll.size, z / roll.size, s) * roll.amp * smooth(3.4, 22, r) * mix(1, .35, wide * smooth(75, 40, r)) * mix(1, 1.8, smooth(30, 120, r));
    if (W.fall) { const a = W.fall.from ?? 7, b = W.fall.to ?? 130, t = clamp((r - a) / (b - a)), k = 5 / (b - a); y -= W.fall.deep * (t < k ? t * t / (2 * k) : t < .8 ? t - k / 2 : t - k / 2 - (t - .8) ** 2 * 1.6) * mix(W.fall.round ?? 0, 1, wide); }
    for (const H of W.hills || []) { const n = fbm(x / H.size + 3.1, z / H.size - 7.7, s + 50 + H.size | 0, H.fine ?? 4); y += (H.only === 'up' ? Math.max(0, n + (H.lift ?? 0)) : n + (H.lift ?? .15)) * H.amp * smooth(H.from, H.to, r) * (H.sides ? mix(H.sides, 1, smooth(.98, .8, back)) : 1); }
    for (const M of W.mounts || []) { const e = smooth(M.from, M.to, r) * (M.end ? 1 - smooth(M.end[0], M.end[1], r) * .8 : 1); if (e > 0) { const n = ridged(x / M.size + 11.3, z / M.size + 4.9, s + 200 + M.size | 0, 6); let h = Math.pow(n, M.sharp ?? 1.25); if (M.steps) { const q = h * M.steps, f = Math.floor(q); h = (f + smooth(.55, .95, q - f)) / M.steps; } y += h * M.amp * e * mix(M.gap ?? 1, 1, smooth(M.wide?.[0] ?? .05, M.wide?.[1] ?? .3, Math.abs(Math.atan2(x, -z) - (M.turn ?? 0) * D))); } }
    for (const M of W.mesas || []) { const [a, b] = spot(M.at[0], M.at[1]), d = Math.hypot(x - a, (z - b) * (M.long ?? 1)) + fbm(x / (M.r * .5), z / (M.r * .5), s + 9) * M.r * .32; const c = smooth(M.r, M.r * .8, d); y += M.h * (smooth(M.r * 1.9, M.r * .95, d) * .34 + c * .5 + smooth(M.r * .72, M.r * .62, d) * .16); }
    if (W.sea) { const k = this.shore(x, z); y = mix(y, W.sea.level - 5, smooth(-2, 40, k)); y = k > -14 ? Math.min(y, mix(y, W.sea.level + .55 - k * .075, smooth(-14, -4, k))) : y; for (const I of W.sea.islands || []) { const [a, b] = spot(I.at[0], I.at[1]), d = Math.hypot(x - a, (z - b)) / I.r; if (d < 1.3) y = Math.max(y, W.sea.level + I.h * (Math.pow(clamp(1.15 - d), .8) * (.75 + .5 * ridged(x / I.r * 1.6, z / I.r * 1.6, s + 77)) - .12)); } }
    if (this.stream) { const { d } = this.stream.at(x, z, 60), w = W.stream.wide * (.8 + .4 * noise(x / 14, z / 14, s + 5)); if (d < w * 5) y = mix(W.stream.level - W.stream.deep * smooth(w, w * .3, d), y, smooth(w * .9, w * (W.stream.bank ?? 3.4), d)); }
    if (this.path && r > 3) { const { d } = this.path.at(x, z, 12), w = W.path.wide; if (d < w * 2.5) y -= .1 * smooth(w * .7, w * .2, d) * smooth(3, 8, r); }
    return y;
  }
  shore(x, z) { const S = this.W.sea, a = (S.turn ?? 0) * D, u = x * Math.sin(a) - z * Math.cos(a), v = x * Math.cos(a) + z * Math.sin(a); return u - S.away - S.bay * (v / 60) ** 2 * -1 - fbm(v / 30, u / 90, this.s + 4) * 7; }
  y(x, z) { const r = Math.hypot(x, z), h = this.raw(x, z) - this.zero; return h * smooth(2.4, 7.5, r); }
  normal(x, z, e) { e ??= Math.max(.3, Math.hypot(x, z) * .012); const a = this.y(x - e, z) - this.y(x + e, z), b = this.y(x, z - e) - this.y(x, z + e), l = Math.hypot(a, 2 * e, b); return [a / l, 2 * e / l, b / l]; }
  steep(x, z, e) { const n = this.normal(x, z, e); return Math.hypot(n[0], n[2]) / n[1]; }
  wet(x, z) { const W = this.W, y = this.y(x, z); return (W.sea && this.shore(x, z) > -3 && y < W.sea.level + .25) || (W.stream && this.stream.at(x, z, 60).d < W.stream.wide * 4 && y < W.stream.level + .2); }
  cover(x, z, n = this.normal(x, z), y = this.y(x, z)) {
    const W = this.W, r = Math.hypot(x, z), C = W.cover || {}, st = Math.hypot(n[0], n[2]) / n[1]; let path = 0, second = 0, rock = 0, snow = 0;
    if (this.path) path = clamp(1.25 - this.path.at(x, z, 12).d / W.path.wide); if (W.bare) path = Math.max(path, clamp((fbm(x / W.bare.size, z / W.bare.size, this.s + 21) + W.bare.lift) * 1.6)); if (W.stage) path = Math.max(path, clamp(1.3 - r / W.stage));
    if (W.sea) path = Math.max(path, smooth(-26, -12, this.shore(x, z)) * 1.1); if (W.stream) { const q = this.stream.at(x, z, 40).d / W.stream.wide; path = Math.max(path, clamp(2.1 - q * 1.15)); }
    if (C.second) second = clamp((fbm(x / C.second.size, z / C.second.size, this.s + 33) + C.second.lift) * 1.8);
    rock = smooth(C.rock?.[0] ?? .55, C.rock?.[1] ?? .95, st + fbm(x / 23, z / 23, this.s + 8) * .18) * smooth(8, 26, r); if (C.high) rock = Math.max(rock, smooth(C.high[0], C.high[1], y + fbm(x / 60, z / 60, this.s + 3) * 22));
    if (C.snow) snow = smooth(C.snow[0], C.snow[1], y + fbm(x / 45, z / 45, this.s + 6) * 26) * smooth(1.5, .75, st); return [path, second, rock, snow];
  }
  mesh({ around = 168, first = .45, grow = 1.052 } = {}) {
    const R = [0]; for (let r = first; r < FAR; r += Math.max(first, r * (grow - 1) * (r > 60 ? .8 : 1))) R.push(r); R.push(FAR); const n = around, V = 1 + (R.length - 1) * n, pos = new Float32Array(V * 3), nrm = new Float32Array(V * 3), cov = new Float32Array(V * 4), idx = []; let o = 0;
    const put = (x, z) => { const y = this.y(x, z), m = this.normal(x, z), c = this.cover(x, z, m, y); pos.set([x, y, z], o * 3); nrm.set(m, o * 3); cov.set(c, o * 4); o++; }; put(0, 0);
    for (let i = 1; i < R.length; i++) for (let k = 0; k < n; k++) { const a = (k + (i % 2) * .5) / n * Math.PI * 2; put(Math.sin(a) * R[i], Math.cos(a) * R[i]); }
    const at = (i, k) => 1 + (i - 1) * n + (k + n) % n; for (let k = 0; k < n; k++) idx.push(0, at(1, k), at(1, k + 1)); for (let i = 1; i < R.length - 1; i++) for (let k = 0; k < n; k++) { const odd = i % 2; if (odd) idx.push(at(i, k), at(i + 1, k), at(i + 1, k + 1), at(i, k), at(i + 1, k + 1), at(i, k + 1)); else idx.push(at(i, k), at(i + 1, k), at(i, k + 1), at(i, k + 1), at(i + 1, k), at(i + 1, k + 1)); }
    return { pos, nrm, cov, idx: Uint32Array.from(idx), rings: R };
  }
}
