/* The workshop of gear-kit.js with few triangles, for what she wears on her body: a round thing gets as many sides as its size
   needs, small boxes are plain, what lies against her or a strap has no back. Small details (holes, stitches, eyelets, sparkles,
   braids, dials, faces) belong in the picture: gear-prints.js draws them, decal() lays a print on a shape. */
import * as K from './gear-kit.js';
export * from './gear-kit.js';
import { charmsOf } from './gear-charms.js';
const { TAU, PI, cl, add, mul, sub, cross, norm, dot, loft, place, mix } = K;
const sides = (r, lo = 6, hi = 22, st = 1) => Math.round(cl(Math.round(5 + r * 62), lo, hi) / st) * st;
export const circle = (r, n = 28, ry = r, a0 = 0) => K.circle(r, r > 0.9 || n < 9 ? n : Math.min(n, sides(Math.max(r, ry))), ry, a0);
export const circleN = K.circle;   // exactly n sides, for the rows of one skin
export const superE = (a, b, e, n = 32) => K.superE(a, b, e, Math.min(n, sides(Math.max(a, b), 8, 20, 4)));
export const rrect = (w, h, r, k = 3) => K.rrect(w, h, r, r < 0.045 ? 1 : Math.min(k, 2));
export const heart = (s, n = 36) => K.heart(s, Math.min(n, sides(s, 10, 18, 2)));
export const flower = (R, k = 5, d = 0.2, n = k * 8, a0) => K.flower(R, k, d, Math.min(n, k * (R > 0.16 ? 6 : 4)), a0);
export const cube = (w, h, d) => { const a = w / 2, b = h / 2, c = d / 2, p = [], uv = [], f = []; for (const [u, v, n] of [[[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[-1, 0, 0], [0, 1, 0], [0, 0, -1]], [[0, 0, -1], [0, 1, 0], [1, 0, 0]], [[0, 0, 1], [0, 1, 0], [-1, 0, 0]], [[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[1, 0, 0], [0, 0, 1], [0, -1, 0]]]) { const o = p.length; for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { p.push([a, b, c].map((s, q) => s * (u[q] * i + v[q] * j + n[q]))); uv.push([(i + 1) / 2, (1 - j) / 2]); } f.push(o, o + 1, o + 2, o, o + 2, o + 3); } return { p, uv, f }; };
// a box: plain when small, else one cut along its front and back edges
export const box = (w, h, d, r = 0.012) => { if (Math.max(w, h, d) < 0.1 || Math.min(w, h, d) < 0.03 || r < 0.012) return cube(w, h, d); const o = K.rrect(w, h, Math.min(r * 1.5, w / 2.01, h / 2.01), 1); return loft([[r, -d / 2], [0, -d / 2 + r], [0, d / 2 - r], [r, d / 2]].map(([i, z]) => K.scale2(o, (w - 2 * i) / w, (h - 2 * i) / h).map(q => [q[0], q[1], z]))); };
export const ball = (rx, ry = rx, rz = rx, n = 14, m = 9) => { const r = Math.max(rx, ry, rz), a = Math.min(n, r < 0.03 ? 5 : r < 0.05 ? 6 : r < 0.075 ? 8 : r < 0.12 ? 10 : 12); return K.ball(rx, ry, rz, a, Math.min(m, a < 7 ? 3 : a < 9 ? 5 : 6)); };
export const cyl = (r, d, n = 16) => { const o = K.circle(r, Math.min(n, sides(r, 6, 16))); return loft([-d / 2, d / 2].map(z => o.map(a => [a[0], a[1], z]))); };
export const cone = (r0, r1, h, n = 14) => { const m = Math.min(n, sides(r0, 5, 10)), p = K.circle(r0, m).map(a => [a[0], a[1], 0]), uv = p.map(() => [0, 0]), f = []; p.push([0, 0, h]); uv.push([0, 1]); for (let i = 0; i < m; i++) f.push(i, (i + 1) % m, m); return { p, uv, f }; };
export const tube = (path, r, n = 8, o = {}) => { const R = typeof r === 'function' ? Math.max(r(0), r(0.5), r(1)) : r; return K.tube(path, r, Math.min(n, R < 0.024 ? 4 : R < 0.04 ? 5 : 6), o); };
export const ringOf = (R, r, n = 28, m = 8, ry = R) => tube(K.circle(R, Math.min(n, sides(R, 6, 16)), ry).map(q => [q[0], q[1], 0]), r, m, { loop: true, up: [0, 0, 1] });
export const puff = (o, d, k = 0.55) => K.plate(o, [[k * 0.8, -d], [1, 0], [k * 0.96, d * 0.86], [k * 0.35, d]]);
export const slab = (o, d) => K.plate(o, [[1, -d / 2], [1, d / 2]]);
export const gem = (o, h = 0.5) => K.plate(o, [[1, -h * 0.05], [0.55, h * 0.36]]);
// four sides and a tip: a stud
export const stud = (w, h) => { const a = w / 2; return { p: [[-a, -a, 0], [a, -a, 0], [a, a, 0], [-a, a, 0], [0, 0, h]], uv: Array(5).fill([0, 0]), f: [0, 1, 4, 1, 2, 4, 2, 3, 4, 3, 0, 4] }; };
// an outline as a flat sheet, or with its middle raised
export const peak = (o, h = 0, z = 0) => { const c = o.reduce((s, q) => [s[0] + q[0] / o.length, s[1] + q[1] / o.length], [0, 0]), p = o.map(q => [q[0], q[1], z]).concat([[c[0], c[1], z + h]]), f = [], n = o.length, a = K.area2(o) > 0; for (let i = 0; i < n; i++) a ? f.push(i, (i + 1) % n, n) : f.push((i + 1) % n, i, n); return { p, uv: p.map(() => [0.5, 0.5]), f }; }, flat = (o, z = 0) => peak(o, 0, z), disc = (r, n = 6, z = 0) => flat(K.circle(r, n), z);
export const card = (w, h, z = 0) => ({ p: [[-w / 2, h / 2, z], [w / 2, h / 2, z], [w / 2, -h / 2, z], [-w / 2, -h / 2, z]], uv: [[0, 0], [1, 0], [1, 1], [0, 1]], f: [0, 2, 1, 0, 3, 2] });
// each point of a tube's skin → the group of its ring
export const by = (T, g, loop) => { const w = loop ? T.p.length / (g.length + 1) : (T.p.length - 2) / (g.length + 2); return v => g[loop ? Math.floor(v / w) % g.length : Math.min(g.length - 1, Math.floor(v / w))]; };
// the section of a strap: flat, its outer edges taken off
export const band = (h, t) => { const b = Math.min(0.016, t * 0.45, h * 0.3); return [[-h / 2, 0], [-h / 2, t - b], [-h / 2 + b, t], [h / 2 - b, t], [h / 2, t - b], [h / 2, 0]]; }, round = (h, t) => [[-h / 2, 0], [-h / 2, t * 0.4], [-h * 0.3, t * 0.86], [0, t], [h * 0.3, t * 0.86], [h / 2, t * 0.4], [h / 2, 0]];
// without the faces that lie at z or under it: against her, or in what carries them
export const cut = (s, z) => { const f = []; for (let i = 0; i < s.f.length; i += 3) if (s.p[s.f[i]][2] > z || s.p[s.f[i + 1]][2] > z || s.p[s.f[i + 2]][2] > z) f.push(s.f[i], s.f[i + 1], s.f[i + 2]); return { ...s, f }; };
// a print w × h laid on the front (+z) of parts that are in the kit already, round (x, y)
// where nothing is under it, nothing is painted
export const decal = (parts, x, y, w, h, { nx = 4, ny = 3, lift = 0.004 } = {}) => { const T = []; for (const { s } of parts) for (let i = 0; i < s.f.length; i += 3) T.push([s.p[s.f[i]], s.p[s.f[i + 1]], s.p[s.f[i + 2]]]); const top = (X, Y) => { let z = -9; for (const [a, b, c] of T) { const d = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]); if (Math.abs(d) < 1e-12) continue; const u = ((b[1] - c[1]) * (X - c[0]) + (c[0] - b[0]) * (Y - c[1])) / d, v = ((c[1] - a[1]) * (X - c[0]) + (a[0] - c[0]) * (Y - c[1])) / d; if (u < -0.001 || v < -0.001 || u + v > 1.001) continue; z = Math.max(z, u * a[2] + v * b[2] + (1 - u - v) * c[2]); } return z; };
  const p = [], uv = [], f = [], Z = []; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const X = x + (i / nx - 0.5) * w, Y = y + (0.5 - j / ny) * h, z = top(X, Y); p.push([X, Y, z]); Z.push(z); uv.push([i / nx, j / ny]); } const lo = Math.min(...Z.filter(z => z > -8), 9); for (const q of p) q[2] = (q[2] > -8 ? q[2] : lo) + lift; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1, on = [a, b, c, d].filter(q => Z[q] > -8); if (on.length === 4) f.push(a, c, b, b, c, d); else if (on.length === 3) f.push(...(!on.includes(a) ? [b, c, d] : !on.includes(b) ? [a, c, d] : !on.includes(c) ? [a, d, b] : [a, c, b])); } return { p, uv, f }; };
// ---------- chains and bands along a loop on her (gear-links.js, lighter) ----------
export function links(kit, G, along) {
  const even = (L, w) => Math.max(8, Math.round(L / w / 2) * 2);
  const sit = (s, q, up = 0, turn = 0) => { let x = q.b, z = q.a; if (turn) { const c = Math.cos(turn), n = Math.sin(turn); x = add(mul(q.b, c), q.a, n); z = add(mul(q.a, c), q.b, -n); } return place(s, add(q.o, q.a, up), x, q.t, z); };
  const ring = (R, r, n, m) => K.tube(K.circle(R, n).map(p => [p[0], p[1], 0]), r, m, { loop: true, up: [0, 0, 1] }), side = w => (w < 0.09 ? 6 : 8);
  const cable = (P, w, cell = 'metal', th = 0.24) => { const n = even(P.len, w * 0.8), s = K.xf(ring(w * 0.36, w * th * 0.5, side(w), 3), p => [p[0], p[1] * 1.5, p[2]]); for (const q of along(P, n)) if (!q.under) kit.add(sit(s, q, 0, q.i % 2 ? 1.1 : -0.35), cell, { g: 2, l: 0.75, group: G(q.o) }); };
  const curb = (P, w, c1 = 'metal', c2 = 'metal') => { const n = even(P.len, w * 0.68), s = K.xf(ring(w * 0.37, w * 0.155, 8, 4), p => { const c = 0.5, x = p[0] * 1.12, y = p[1] * 1.2, z = p[2] * 0.95 + p[0] * 0.42; return [x * Math.cos(c) - y * Math.sin(c), x * Math.sin(c) + y * Math.cos(c), z]; }); for (const q of along(P, n)) if (!q.under) kit.add(sit(s, q), q.i % 2 ? c2 : c1, { g: 2, l: 0.8, c: 50, group: G(q.o) }); };
  const oval = (P, w, c1, c2) => { const n = even(P.len, w * 1.16), s = K.tube(K.superE(w * 0.42, w * 0.8, 2.8, 8).map(p => [p[0], p[1], 0]), w * 0.15, 4, { loop: true, up: [0, 0, 1] }); for (const q of along(P, n)) if (!q.under) kit.add(sit(s, q, 0, q.i % 2 ? 0.95 : -0.3), q.i % 2 ? c2 : c1, { g: 2, l: 0.85, group: G(q.o) }); };
  // one skin along the spots that show; what of its section lies on her (out ≤ 0.004) is left out. rep: how often the picture goes round
  const skin = (Q, sec, cell, { full, ...o } = {}, rep = 1) => { const runs = [], whole = !Q.some(q => q.under), k = sec.length, lo = Math.min(...sec.map(q => q[0])), w = Math.max(...sec.map(q => q[0])) - lo, N = Q.length; if (whole) runs.push(Q.concat([Q[0]]).map((q, i) => ({ ...q, i }))); else { const s0 = Q.findIndex(q => q.under); let cur = null; for (let i = 1; i <= N; i++) { const q = Q[(s0 + i) % N]; if (q.under) { cur = null; continue; } if (!cur) runs.push(cur = []); cur.push({ ...q, i: (s0 + i) % N }); } }
    for (const R of runs) { if (R.length < 2) continue; const p = [], uv = [], f = [], g = [], per = N / rep; for (let i = 0; i < R.length - 1; i++) { const u0 = (R[i].i % per) / per, u1 = u0 + 1 / per; for (let j = 0; j < k; j++) { const a = sec[j], b = sec[(j + 1) % k]; if (!full && a[1] <= 0.004 && b[1] <= 0.004) continue; const o4 = p.length; for (const [q, u] of [[R[i], u0], [R[i + 1], u1]]) for (const [x, y] of [a, b]) { p.push(add(add(q.o, q.b, x), q.a, y)); uv.push([u, 1 - (x - lo) / w]); g.push(G(q.o)); } const n = cross(sub(p[o4 + 1], p[o4]), sub(p[o4 + 2], p[o4])), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], out = add(mul(R[i].b, Math.abs(m[1]) > 0.002 && Math.abs(a[1] - b[1]) < Math.abs(a[0] - b[0]) ? 0 : Math.sign(m[0])), R[i].a, Math.abs(a[0] - b[0]) < 1e-6 ? 0 : 1); dot(n, out) > 0 ? f.push(o4, o4 + 1, o4 + 2, o4 + 1, o4 + 3, o4 + 2) : f.push(o4, o4 + 2, o4 + 1, o4 + 1, o4 + 2, o4 + 3); } }
      if (!whole) for (const e of [0, R.length - 1]) { const q = R[e], b = p.length; for (const [x, y] of sec) { p.push(add(add(q.o, q.b, x), q.a, y)); uv.push([0.001, 1 - (x - lo) / w]); g.push(G(q.o)); } const z = mul(q.t, e ? 1 : -1); for (let j = 1; j < k - 1; j++) { const n = cross(sub(p[b + j], p[b]), sub(p[b + j + 1], p[b])); dot(n, z) > 0 ? f.push(b, b + j, b + j + 1) : f.push(b, b + j + 1, b + j); } }
      kit.add({ p, uv, f }, cell, { ...o, group: v => g[v] }); } };
  const strand = (P, r, cell = 'dark', n = 30, o = {}) => skin(along(P, n), K.circle(r, r < 0.022 ? 4 : 6), cell, { l: 0.8, c: 80, full: r > 0.024, ...o });
  return { even, sit, cable, curb, oval, skin, strand };
}
void TAU; void PI; void norm; void mix;

// ---------- the charms of gear-charms.js, light: they are modelled a unit high and worn a fifth of that, so few sides do ----------
const least = (n, k) => Math.min(n, k);
export const { charm } = charmsOf({ ...K, puff, slab, gem, soften: o => o, box: (w, h, d) => cube(w, h, d),
  circle: (r, n = 28, ry, a0) => K.circle(r, least(n, 10), ry, a0), superE: (a, b, e, n = 32) => K.superE(a, b, e, least(n, 10)), rrect: (w, h, r) => K.rrect(w, h, r, 1), heart: (r, n = 36) => K.heart(r, least(n, 14)), flower: (R, k = 5, d, n, a0) => K.flower(R, k, d, k * 4, a0),
  ball: (x, y, z, n = 14, m = 9) => K.ball(x, y, z, least(n, x > 0.25 ? 9 : 7), least(m, x > 0.25 ? 6 : 4)), cyl: (r, d) => cyl(r, d, 8), cone: (a, b, h) => K.cone(a, b, h, 7), tube: (p, r, n, o) => K.tube(p, r, 4, o), ringOf: (R, r, n, m, ry) => K.ringOf(R, r, least(n, R > 0.2 ? 14 : 8), R > 0.2 ? 6 : 4, ry), curve: (p, n = 24, loop) => K.curve(p, Math.max(4, Math.round(n * 0.4)), loop) });
