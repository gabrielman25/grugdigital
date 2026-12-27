/* Chains, cords and bands laid along a loop on her: links(K, G, along). along(P, n) gives n even spots of the loop, each
   { o, t along, a out of her, b across, under: hidden by her jacket }; G(p) opens a group of the kit carried by the bones at p. */
import { mix, add, mul, cross, circle, superE, loft, tube, ringOf, xf, place, lay } from './gear-kit.js';
export function links(K, G, along) {
  const even = (L, w) => Math.max(8, Math.round(L / w / 2) * 2);
  // a shape modelled facing +z with +y along the chain, set on a spot
  const sit = (s, q, up = 0, turn = 0) => { let x = q.b, z = q.a; if (turn) { const c = Math.cos(turn), n = Math.sin(turn); x = add(mul(q.b, c), q.a, n); z = add(mul(q.a, c), q.b, -n); } return place(s, add(q.o, q.a, up), x, q.t, z); };
  // ---- chains ----
  const cable = (P, w, cell = 'metal', th = 0.22) => { const n = even(P.len, w * 0.72); for (const q of along(P, n)) { if (q.under) continue; const g = G(q.o); K.add(sit(xf(ringOf(w * 0.34, w * th * 0.5, 10, 5), p => [p[0], p[1] * 1.45, p[2]]), q, 0, q.i % 2 ? 1.1 : -0.35), cell, { g: 2, l: 0.75, group: g }); } };
  const curb = (P, w, c1 = 'metal', c2 = 'metal') => { const n = even(P.len, w * 0.62); for (const q of along(P, n)) { if (q.under) continue; const g = G(q.o); K.add(sit(xf(ringOf(w * 0.36, w * 0.15, 14, 7), p => { const c = 0.5, x = p[0] * 1.12, y = p[1] * 1.18, z = p[2] * 0.95 + p[0] * 0.42; return [x * Math.cos(c) - y * Math.sin(c), x * Math.sin(c) + y * Math.cos(c), z]; }), q), q.i % 2 ? c2 : c1, { g: 2, l: 0.8, group: g }); } };
  const oval = (P, w, c1, c2) => { const n = even(P.len, w * 1.12); for (const q of along(P, n)) { if (q.under) continue; const g = G(q.o); K.add(sit(tube(superE(w * 0.42, w * 0.78, 2.8, 20).map(p => [p[0], p[1], 0]), w * 0.15, 8, { loop: true, up: [0, 0, 1] }), q, 0, q.i % 2 ? 0.95 : -0.3), q.i % 2 ? c2 : c1, { g: 2, l: 0.85, group: g }); } };
  // one skin along the spots that show: sec is its section [across, out]…; the picture runs along it and across it
  const skin = (Q, sec, cell, o) => { const runs = [], whole = !Q.some(q => q.under), k = sec.length + 1, lo = Math.min(...sec.map(q => q[0])), w = Math.max(...sec.map(q => q[0])) - lo; if (whole) runs.push(Q); else { const s0 = Q.findIndex(q => q.under); let cur = null; for (let i = 1; i <= Q.length; i++) { const q = Q[(s0 + i) % Q.length]; if (q.under) { cur = null; continue; } if (!cur) runs.push(cur = []); cur.push(q); } }
    for (const R of runs) { if (R.length < 2) continue; const g = R.map(q => G(q.o)); K.add(lay(loft(R.map(q => sec.map(([x, y]) => add(add(q.o, q.b, x), q.a, y))), { loop: whole }), (p, uv, i) => [uv[0], (sec[(i % k) % sec.length][0] - lo) / w]), cell, { ...o, group: v => g[Math.floor(v / k) % g.length] }); } };
  const strand = (P, r, cell = 'dark') => skin(along(P, 64), circle(r, 6), cell, { l: 0.8, c: 80 });
  return { even, sit, cable, curb, oval, skin, strand };
}
// spots along a loop that already has its frames, the first of them at F[0]
export const alongFrames = (S, off = 0) => (F, n) => { const N = F.length, L = [0]; for (let i = 0; i < N; i++) { const a = F[i].o, b = F[(i + 1) % N].o; L.push(L[i] + Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])); } let k = 0; return Array.from({ length: n }, (_, i) => { const s = L[N] * i / n; while (k < N - 1 && L[k + 1] < s) k++; const e = (s - L[k]) / (L[k + 1] - L[k] || 1), A = F[k], B = F[(k + 1) % N], v = q => A[q].map((x, j) => mix(x, B[q][j], e)), un = x => { const l = Math.hypot(...x) || 1; return x.map(c => c / l); }, a = un(v('a')), o = add(v('o'), a, off); return { o, t: un(v('t')), a, b: un(v('b')), i, under: F.hide ? S.jacket(o, a, F.hide === true ? 0.05 : F.hide) : false }; }); };
// body accessories abc6fdd6
