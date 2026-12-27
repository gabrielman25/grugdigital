/* The mould every helmet is made on: it is shaped round whatever head comes along, and everything else is laid on it.

   Studs, x to her left, y up from the chin, z out of her face. A direction round her is `f` (radians, 0 = front, + = her left).
   Mould(head, marks): measures how far the head (with her hair pressed) reaches at every height.
   .shell(spec): a bowl with thickness, a rim at any height all round, a brim, bumps and dents, and openings cut in it.
   .at(f, y) / .s(f, s): a spot on it with its frame; .strip, .decal, .patch lay straps, plates and visors on it;
   .clear pushes any shape out of it. Painted parts are sheets: grids of points, so the painter knows where each dot is. */
import { TAU, PI, cl, mix, ss, add, sub, mul, dot, cross, len, norm, loft } from './gear-kit.js';
import { HeadShape } from './hats-shapes.js';
const HU = 15, YN = 46;
export const dirOf = f => [Math.sin(f), 0, Math.cos(f)];
export const wrap = f => Math.atan2(Math.sin(f), Math.cos(f));
// a height (or any number) all round her from a few: [[degrees from the front, value]…], the same on both sides
export function round(pts) { const A = pts.map(p => p[0] * PI / 180), V = pts.map(p => p[1]), n = A.length, D = V.map((v, i) => i === 0 || i === n - 1 ? 0 : ((V[i + 1] - v) * (v - V[i - 1]) <= 0 ? 0 : (V[i + 1] - V[i - 1]) / (A[i + 1] - A[i - 1])));
  return f => { f = Math.abs(wrap(f)); let i = 0; while (i < n - 2 && f > A[i + 1]) i++; if (f <= A[0]) return V[0]; if (f >= A[n - 1]) return V[n - 1]; const h = A[i + 1] - A[i], t = (f - A[i]) / h, t2 = t * t, t3 = t2 * t; return V[i] * (2 * t3 - 3 * t2 + 1) + D[i] * h * (t3 - 2 * t2 + t) + V[i + 1] * (3 * t2 - 2 * t3) + D[i + 1] * h * (t3 - t2); }; }

export class Mould {
  constructor(head, m) {
    this.head = head; this.m = m; const k = 1 / HU; this.brow = m.brow * k; this.top = m.top * k; this.ear = m.ear * k; this.eye = [m.eye[0] * k, m.eye[1] * k, m.eye[2] * k]; this.eyeX = m.eyeX ? m.eyeX * k : this.eye[0]; this.chin = m.chin * k; this.c = m.c.map(v => v * k);
    // the lowest bit of her chin (some heads have a long one, in front of the axis)
    let low = this.chin; for (let y = this.chin + 0.1; y > this.chin - 0.4; y -= 0.02) { let hit = 0; for (let z = 0; z <= 0.9 && !hit; z += 0.06) for (const x of [0, 0.16, 0.3]) if (this.deep([x, y, z]) > 0) { hit = 1; break; } if (!hit) break; low = y; } this.low = Math.min(low, this.chin);
    const y0 = this.y0 = this.low - 0.1, y1 = this.y1 = this.top + 0.12, T = this.T = [];
    for (let a = 0; a < 72; a++) { const d = dirOf(a / 72 * TAU), col = new Float32Array(YN); for (let j = 0; j < YN; j++) { const y = mix(y0, y1, j / (YN - 1)); let lo = 0, hi = 1.7, ok = this.deep([0, y, 0]) > 0; if (!ok && y < this.chin + 0.4) for (let c = 1.08; c > 0.05; c -= 0.045) if (this.deep([d[0] * c, y, d[2] * c]) > 0) { lo = c; hi = c + 0.045; ok = true; break; } if (ok) { for (let q = 0; q < 11; q++) { const c = (lo + hi) / 2; this.deep([d[0] * c, y, d[2] * c]) > 0 ? lo = c : hi = c; } col[j] = lo; } } T.push(col); }
  }
  deep(p) { return this.head.depth([p[0] * HU, p[1] * HU, p[2] * HU]) / HU; }
  // how far out her head reaches from its axis, that way round, at that height
  reach(f, y) { const a = ((f / TAU * 72) % 72 + 72) % 72, i = Math.floor(a), g = a - i, q = cl((y - this.y0) / (this.y1 - this.y0) * (YN - 1), 0, YN - 1.001), j = Math.floor(q), h = q - j, A = this.T[i % 72], B = this.T[(i + 1) % 72]; return mix(mix(A[j], A[j + 1], h), mix(B[j], B[j + 1], h), g); }
  // a spot on her own head: f round her, e up or down from the middle (radians)
  skin(f, e, out = 0) { const d = [Math.sin(f) * Math.cos(e), Math.sin(e), Math.cos(f) * Math.cos(e)], r = this.head.rho(d[0], d[1], d[2]) / HU + out; return add(this.c, d, r); }
  face(f, y, out = 0) { const r = this.reach(f, y) + out, d = dirOf(f), e = 0.03, a = this.reach(f, y + e), b = this.reach(f, y - e), n = norm([d[0], (b - a) / (2 * e), d[2]]); return { o: [d[0] * r, y, d[2] * r], n, x: [d[2], 0, -d[0]], y: cross(n, [d[2], 0, -d[0]]) }; }

  // a smooth, even outline round her between two heights, nothing poking out of it
  outline(lo, hi, gap, waves = 6) {
    const M = 48, raw = []; for (let i = 0; i <= M; i++) { const f = i / M * PI; let r = 0; const a = typeof lo === 'function' ? lo(f) : lo; for (let q = 0; q <= 10; q++) { const y = mix(Math.min(a, hi), hi, q / 10); r = Math.max(r, this.reach(f, y), this.reach(-f, y)); } raw.push(r); }
    const A = []; for (let n = 0; n < waves; n++) { let q = 0; for (let i = 0; i <= M; i++) q += raw[i] * Math.cos(n * i / M * PI) * (i === 0 || i === M ? 0.5 : 1); A.push(q * (n ? 2 : 1) / M); }
    const sm = f => A.reduce((s, v, n) => s + v * Math.cos(n * f), 0); let g = 0; for (let i = 0; i <= M; i++) g = Math.max(g, raw[i] - sm(i / M * PI)); g = Math.min(g, 0.06) + gap; return f => sm(f) + g;
  }

  /* spec: { E: where the dome begins, a, b: its curve (r = (1 - v^a)^b; 2, .5 round, 1, 1 a cone, 10, .3 a drum), H: its height at least, gap,
       wide: outline × (1 + wide(f)), rim(f): height of the rim, hug: 0 straight walls … 1 close to her below E, lean(f): how far a wall
       swings out down to the rim, brim: { L(f), A(f) angle down, curl(f), p, n }, th, lip, apex: [x, z], bump(f, y, v) out, hole(f, y) > 0 keeps, cols, rows } */
  shell(sp) {
    const S = { sp, cols: sp.cols || 34, rows: sp.rows || 10, nb: sp.brim ? sp.brim.n || 3 : 0, th: sp.th ?? 0.035 }, gap = sp.gap ?? 0.06, E = S.E = sp.E ?? this.brow + 0.08, a = sp.a || 2, b = sp.b || 0.5, N = S.cols, J = S.rows + S.nb, rim = sp.rim;
    const base = this.outline(f => Math.max(Math.min(rim(f), E - 0.05), this.chin + 0.02), E, gap), wide = sp.wide || (() => 0), A = f => base(f) * (1 + wide(f));
    let H = sp.H || 0.35; for (let i = 0; i < 36; i++) { const f = i / 36 * TAU, R = A(f); for (let q = 1; q <= 12; q++) { const y = mix(E, this.top, q / 12), r = this.reach(f, y) + gap * 0.7; if (r < 0.06) continue; const k = Math.min(0.97, r / R), v = Math.pow(Math.max(1e-4, 1 - Math.pow(k, 1 / b)), 1 / a); H = Math.max(H, Math.min((y + gap * 0.6 - E) / Math.max(0.3, v), (sp.H || 0.35) * 1.6)); } } H = Math.max(H, this.top + gap * 0.8 - E); H *= sp.tall || 1; S.H = H; S.A = A;
    const ax = (sp.apex || [0, 0])[0], az = (sp.apex || [0, 0])[1], hug = sp.hug || 0, lean = sp.lean, bump = sp.bump, prof = (f, y, v) => {   // one spot of the bowl
      const d = dirOf(f); let r; if (v > 0) r = A(f) * Math.pow(Math.max(0, 1 - Math.pow(v, a)), b); else { r = A(f); if (hug) r = mix(r, Math.min(r, Math.max(this.reach(f, y), this.reach(-f, y)) + gap), hug * ss(0, 0.3, E - y)); if (lean) r += lean(f) * ss(0, 1, (E - y) / Math.max(0.05, E - rim(f))); }
      const sv = v > 0 ? Math.pow(v, 1.6) : 0; let p = [d[0] * r + ax * sv, y, d[2] * r + az * sv]; const o = sub(p, [0, Math.min(y, E) - 0.0, 0]), n = norm([o[0], v > 0 ? (y - E) * 1.2 : 0, o[2]]); if (bump) p = add(p, v > 0.999 ? [0, 1, 0] : n, bump(f, y, Math.max(0, v)) * (v > 0.9 ? Math.max(0, 1 - (v - 0.9) / 0.1) : 1)); if (sp.map) p = sp.map(p, f, Math.max(0, v), y); const q = this.deep(p) + gap * 0.45; if (q > 0) { const e = norm(sub(p, this.c)); p = add(p, e, q); } return p; };
    S.prof = prof; const F = []; for (let i = 0; i <= N; i++) F.push(-PI + i / N * TAU); if (sp.warp) for (let i = 0; i <= N; i++) F[i] = sp.warp(F[i]);
    S.F = F; const P = S.P = [], arc = S.arc = [];
    for (let i = 0; i <= N; i++) { if (i === N) { P.push(P[0].map(p => p.slice())); arc.push(arc[0].slice()); break; }
      const f = F[i], lowY = rim(f), L = []; for (let q = 0; q <= 26; q++) { const v = Math.cos(q / 26 * PI / 2), y = E + H * v; if (y < lowY) { const w = (lowY - E) / H; L.push(prof(f, lowY, w)); break; } L.push(prof(f, y, q === 26 ? 0 : v)); }
      if (lowY < E) for (let q = 1; q <= 9; q++) { const y = mix(E, lowY, q / 9); L.push(prof(f, y, 0)); }
      const cum = [0]; for (let q = 1; q < L.length; q++) cum.push(cum[q - 1] + len(sub(L[q], L[q - 1]))); const tot = cum[cum.length - 1], col = [], ar = []; let k = 0;
      for (let j = 0; j <= S.rows; j++) { const t = tot * (sp.even ? sp.even(j / S.rows) : j / S.rows); while (k < L.length - 2 && cum[k + 1] < t) k++; col.push(L[k].map((v, e) => mix(v, L[k + 1][e], cl((t - cum[k]) / Math.max(1e-6, cum[k + 1] - cum[k]))))); ar.push(t); }
      if (S.nb) { const B = sp.brim, e = 0.05, p1 = A(f + e), p0 = A(f - e), t = norm(sub(mul(dirOf(f + e), p1), mul(dirOf(f - e), p0))), n = [-t[2], 0, t[0]], out = dot(n, dirOf(f)) < 0 ? mul(n, -1) : n, W = Math.max(0.004, B.L(f)), a0 = B.A(f), cu = B.curl ? B.curl(f) : 0; let p = col[S.rows]; for (let j = 1; j <= S.nb; j++) { const an = a0 + cu * Math.pow((j - 0.5) / S.nb, B.p || 2); p = add(p, [out[0] * Math.cos(an), -Math.sin(an), out[2] * Math.cos(an)], W / S.nb); if (B.y) p = add(p, [0, B.y(f, j / S.nb) - B.y(f, (j - 1) / S.nb), 0]); col.push(p); ar.push(ar[ar.length - 1] + W / S.nb); } }
      P.push(col); arc.push(ar); }
    // normals, then the inside
    const Nn = S.N = P.map((c, i) => c.map((p, j) => { const l = P[(i + N - 1) % N][j], r = P[(i + 1) % N][j], u = c[Math.max(0, j - 1)], d = c[Math.min(J, j + 1)]; if (j === 0) return [0, 1, 0]; const n = norm(cross(sub(d, u), sub(r, l))); return n; }));
    S.In = P.map((c, i) => c.map((p, j) => add(p, Nn[i][j], -S.th)));
    this.S = S; this.table = null; return S;
  }
  // the bowl as one solid; holes cut out of it. Sheet: its grid for the painter; uv: v 0..1 down the rows, 1.. for lip and inside (cells)
  solid(S, sheet) {
    const { P, In, F, cols: N, rows, nb, sp } = S, J = rows + nb, hole = sp.hole, p = [], uv = [], f = [], put = (q, u) => { p.push(q); uv.push(u); return p.length - 1; }, LIP = sheet.lip, INS = sheet.ins, UN = sheet.un || INS;
    if (!hole) {
      const id = P.map((c, i) => c.map((q, j) => put(q, sheet.uv(i / N, j / J)))); for (let i = 0; i < N; i++) for (let j = 0; j < J; j++) { if (j) f.push(id[i][j], id[i][j + 1], id[i + 1][j]); f.push(id[i + 1][j], id[i][j + 1], id[i + 1][j + 1]); }
      const rs = [...new Set([Math.round(rows * 0.66), rows, ...Array.from({ length: nb }, (_, q) => rows + q + 1)])], lip = (i, j, k) => add(P[i % N][j], add(mul(S.N[i % N][j], -S.th * k), norm(sub(P[i % N][J], P[i % N][J - 1])), sp.lip ?? 0.012));
      for (let i = 0; i < N; i++) { const a = P[i][J], b = P[i + 1][J], a1 = lip(i, J, 0.5), b1 = lip(i + 1, J, 0.5), a3 = In[i][J], b3 = In[i + 1][J]; for (const [q, r, s, t] of [[a, b, a1, b1], [a1, b1, a3, b3]]) { const k = [q, r, s, t].map(v => put(v, LIP)); f.push(k[0], k[2], k[1], k[1], k[2], k[3]); }
        for (let q = 0; q < rs.length - 1; q++) { const c = rs[q], d = rs[q + 1], U = c >= rows ? UN : INS, k = [In[i][c], In[i + 1][c], In[i][d], In[i + 1][d]].map(v => put(v, U)); if (c) f.push(k[0], k[1], k[2]); f.push(k[1], k[3], k[2]); } }
      return { p, uv, f };
    }
    // with openings: every square of the grid cut along the line where hole(f, y) is 0
    const g = P.map((c, i) => c.map((q, j) => j > rows ? 1 : hole(F[i], q[1], q))), at = (G, i, j, u, v) => { const a = G[i][j], b = G[i + 1][j], c = G[i][j + 1], d = G[i + 1][j + 1]; return a.map((q, e) => mix(mix(q, b[e], u), mix(c[e], d[e], u), v)); }, seen = new Map(), out = (i, j, u, v) => { const k = ((i + u) * 4096).toFixed(0) + '|' + ((j + v) * 4096).toFixed(0); let q = seen.get(k); if (q === undefined) { q = put(at(P, i, j, u, v), sheet.uv((i + u) / N, (j + v) / J)); seen.set(k, q); } return q; }, sin = new Map(), inn = (i, j, u, v, c) => { const k = c + ((i + u) * 4096).toFixed(0) + '|' + ((j + v) * 4096).toFixed(0); let q = sin.get(k); if (q === undefined) { q = put(at(In, i, j, u, v), c ? UN : INS); sin.set(k, q); } return q; }; S.edge = [];
    for (let i = 0; i < N; i++) for (let j = 0; j < J; j++) {
      const v = [g[i][j], g[i][j + 1], g[i + 1][j + 1], g[i + 1][j]], uvs = [[0, 0], [0, 1], [1, 1], [1, 0]], poly = []; for (let q = 0; q < 4; q++) { const r = (q + 1) % 4; if (v[q] > 0) poly.push([uvs[q], 0]); if (v[q] > 0 !== v[r] > 0) { const t = v[q] / (v[q] - v[r]); poly.push([[mix(uvs[q][0], uvs[r][0], t), mix(uvs[q][1], uvs[r][1], t)], v[q] > 0 ? 1 : 2]); } }
      if (poly.length < 3) continue; let near = j >= rows * 0.66; for (let a = -1; a < 3 && !near; a++) for (let b = -1; b < 3; b++) { const c = g[(i + a + N) % N], w = c && c[Math.max(0, Math.min(J, j + b))]; if (w <= 0) { near = true; break; } } const o = poly.map(q => out(i, j, ...q[0])), n = poly.map(q => near ? inn(i, j, ...q[0], j >= rows ? 1 : 0) : 0); for (let q = 1; q < o.length - 1; q++) { f.push(o[0], o[q], o[q + 1]); if (near) f.push(n[0], n[q + 1], n[q]); }
      for (let q = 0; q < poly.length; q++) { const r = (q + 1) % poly.length; if (poly[q][1] === 1 && poly[r][1] === 2) { const A = p[o[q]], B = p[o[r]], C = p[n[q]], D = p[n[r]], k = [A, B, C, D].map(z => put(z, LIP)); f.push(k[0], k[2], k[1], k[1], k[2], k[3]); S.edge.push([A, B]); } }
    }
    for (let i = 0; i < N; i++) { if (g[i][J] <= 0 || g[i + 1][J] <= 0) continue; const k = [P[i][J], P[i + 1][J], In[i][J], In[i + 1][J]].map(z => put(z, LIP)); f.push(k[0], k[2], k[1], k[1], k[2], k[3]); }
    return { p, uv, f };
  }
  // triangles of the bowl for whoever asks how far out it is: [points in 15ths, index]
  tris(G, from, to) { const S = this.S, N = S.cols, p = [], I = []; G.forEach(c => { for (let j = from; j <= to; j++) p.push(c[j][0] * HU, c[j][1] * HU, c[j][2] * HU); }); const h = to - from + 1; for (let i = 0; i < N; i++) for (let j = 0; j < h - 1; j++) { const a = i * h + j; I.push(a, a + 1, a + h, a + h, a + 1, a + h + 1); } return [p, I]; }
  star() { if (!this.table) { const S = this.S, [p, I] = this.tris(S.P, 0, S.rows + S.nb); this.table = new HeadShape(p, I, this.m); } return this.table; }
  // pushes a shape out of the bowl (and her head) wherever it is less than `g` clear of it
  clear(s, g = 0.012, how = null) { const T = this.star(), c = this.c; return { ...s, p: s.p.map(q => { const d = sub(q, c), l = len(d) || 1, r = Math.max(T.rho(d[0], d[1], d[2]) / HU, this.head.rho(d[0], d[1], d[2]) / HU) + g; if (l >= r) return q; return how ? how(q, r - l) : add(c, d, r / l); }) }; }

  // ---------- spots on it ----------
  col(f) { const S = this.S, F = S.F; f = wrap(f); let i = 0, hi = S.cols; while (hi - i > 1) { const m = (i + hi) >> 1; F[m] <= f ? i = m : hi = m; } return [i, cl((f - F[i]) / (F[i + 1] - F[i]))]; }
  spot(f, j, out = 0) { const S = this.S, [i, u] = this.col(f), J = S.rows + S.nb, a = Math.min(J - 1, Math.max(0, Math.floor(j))), v = j - a, q = G => [0, 1, 2].map(e => mix(mix(G[i][a][e], G[i + 1][a][e], u), mix(G[i][a + 1][e], G[i + 1][a + 1][e], u), v)), o = q(S.P), n = norm(q(S.N)); let x = cross([0, 1, 0], n); x = len(x) < 0.08 ? [Math.cos(f), 0, -Math.sin(f)] : norm(x); return { o: add(o, n, out), n, x, y: cross(n, x) }; }
  s(f, s, out = 0) { return this.spot(f, s * this.S.rows, out); }                                // s: 0 at the top, 1 at the rim
  at(f, y, out = 0) { const S = this.S, [i, u] = this.col(f), h = j => mix(S.P[i][j][1], S.P[i + 1][j][1], u); let j = 0; while (j < S.rows - 1 && h(j + 1) > y) j++; const a = h(j), b = h(j + 1); return this.spot(f, j + cl((a - y) / Math.max(1e-5, a - b), 0, 1), out); }
  rimY(f) { return this.spot(f, this.S.rows).o[1]; }
  edge(f, back = 0, out = 0) { const S = this.S; return this.spot(f, S.rows + S.nb - back, out); }

  // ---------- things laid on it ----------
  // a band along spots [{ o, n }…], w wide and t thick, lying flat on it (no back: that is never seen); thick ones have soft edges
  strip(L, w, t, { loop = false, sink = 0.006, round = 0.3, ends = 1 } = {}) {
    const n = L.length, W = i => typeof w === 'function' ? w(i / (n - 1)) : w, soft = t > 0.045, R = L.map((q, i) => { const a = L[loop ? (i + n - 1) % n : Math.max(0, i - 1)].o, b = L[loop ? (i + 1) % n : Math.min(n - 1, i + 1)].o, T = norm(sub(b, a)), B = norm(cross(T, q.n)), h = W(i) / 2, r = Math.min(t * round, h * 0.5); return (soft ? [[-h, -sink], [-h, t - r], [-h + r, t], [h - r, t], [h, t - r], [h, -sink]] : [[-h, -sink], [-h * 0.94, t], [h * 0.94, t], [h, -sink]]).map(([x, z]) => add(add(q.o, B, x), q.n, z)); });
    const s = loft(R, { closed: false, loop }), m = R[0].length, f = s.f, up = L[0].n, a = s.p[0 * m + 1], b = s.p[0 * m + 2], c = s.p[m + 1]; if (dot(cross(sub(c, a), sub(b, a)), up) < 0) for (let i = 0; i < f.length; i += 3) { const q = f[i + 1]; f[i + 1] = f[i + 2]; f[i + 2] = q; }
    if (ends && !loop) for (const [i, k] of [[0, 1], [n - 1, -1]]) { const o = s.p.length, dir = mul(norm(sub(L[Math.min(n - 1, i + 1)].o, L[Math.max(0, i - 1)].o)), -k); R[i].forEach(q => { s.p.push(q.slice()); s.uv.push([i ? 1 : 0, 0.5]); }); const g = dot(cross(sub(R[i][1], R[i][0]), sub(R[i][2], R[i][0])), dir) > 0; for (let q = 1; q < m - 1; q++) g ? f.push(o, o + q, o + q + 1) : f.push(o, o + q + 1, o + q); }
    return s;
  }
  // all round at a height (or a height fn), from f0 to f1
  ring(y, w, t, { f0 = -PI, f1 = PI, n = 26, out = 0, round } = {}) { const loop = f1 - f0 > TAU - 0.01, L = []; for (let i = 0; i < n + (loop ? 0 : 1); i++) { const f = mix(f0, f1, i / n); L.push(this.at(f, typeof y === 'function' ? y(f) : y, out)); } return this.strip(L, w, t, { loop, round }); }
  // over the top from one side to the other: from (f, s) through the top to (f + 180, s)
  over(f, w, t, { s0 = 1, s1 = 1, n = 13, out = 0, side = 0, ends } = {}) { const L = []; for (let i = 0; i <= n; i++) { const q = mix(-s0, s1, i / n), g = q < 0 ? f : f + PI, a = Math.max(0.001, Math.abs(q)); let v = this.s(g, a, out); if (side) { const x = cross(norm(sub(this.s(f + PI, 0.4).o, this.s(f, 0.4).o)), [0, 1, 0]), p = add(v.o, x, side), d = sub(p, this.c), l = len(d), r = this.star().rho(...d) / HU + out; v = { ...v, o: add(this.c, d, r / l) }; } L.push(v); } return this.strip(L, w, t, { ends }); }
  // a flat outline [[across, up]…] (studs) laid on it round a spot, t thick, following its curve
  decal(o, f, y, t, { rings = 2, bev = 0.25, turn = 0, puff = 0, base = -0.012, on = null } = {}) {
    const c = Math.cos(turn), s = Math.sin(turn), S0 = on || this.at(f, y), R = Math.max(0.15, Math.hypot(S0.o[0], S0.o[2])), T = this.star(), rows = [[1, base], [1, t * (1 - bev)], [0.94, t]]; for (let i = 1; i <= rings; i++) { const k = 0.94 * (1 - i / (rings + 0.6)); rows.push([k, t + puff * (1 - k * k)]); }
    void R; const spot = (a, b) => { const p = add(add(S0.o, S0.x, a), S0.y, b), d = sub(p, this.c), l = len(d), n = norm(add(S0.n, mul(d, 1 / l), 0.35)); return { p: add(this.c, d, T.rho(...d) / HU / l), n }; };
    const s2 = loft(rows.map(([k, z]) => o.map(([a, b]) => { const x = (a * c - b * s) * k, q = (a * s + b * c) * k, e = spot(x, q); return add(e.p, e.n, z); })), { capA: false, capB: true }); return s2;
  }
  // a plate of its own: f from f0 to f1, y from lo(f) to hi(f), at(f, y, t) → its spot; both sides and all its edges
  patch({ f0, f1, nf = 14, ny = 6, lo, hi, at, th = 0.03, hole = null, sheet, map = p => p, one = 0, rim = 1, dense = null }) {
    const G = [], Y = [], FF = []; for (let i = 0; i <= nf; i++) { const f = mix(f0, f1, dense ? dense(i / nf) : i / nf), c = [], y = []; for (let j = 0; j <= ny; j++) { const q = mix(hi(f), lo(f), j / ny); y.push(q); c.push(at(f, q, j / ny)); } G.push(c); Y.push(y); FF.push(f); }
    const N = G.map((c, i) => c.map((p, j) => norm(cross(sub(c[Math.min(ny, j + 1)], c[Math.max(0, j - 1)]), sub(G[Math.min(nf, i + 1)][j], G[Math.max(0, i - 1)][j]))))), In = G.map((c, i) => c.map((p, j) => add(p, N[i][j], -th)));
    const p = [], uv = [], f = [], put = (q, u) => { p.push(map(q)); uv.push(u); return p.length - 1; }, g = G.map((c, i) => c.map((q, j) => hole ? hole(FF[i], Y[i][j], q) : 1)), LIP = sheet.lip, INS = sheet.ins, bil = (A, i, j, u, v) => A[i][j].map((q, e) => mix(mix(q, A[i + 1][j][e], u), mix(A[i][j + 1][e], A[i + 1][j + 1][e], u), v)), wall = (A, B, C, D) => { const k = [A, B, C, D].map(z => put(z, LIP)); f.push(k[0], k[2], k[1], k[1], k[2], k[3]); }, seen = new Map(), P = (A, w, i, j, u, v) => { const k = w + ((i + u) * 4096).toFixed(0) + '|' + ((j + v) * 4096).toFixed(0); let q = seen.get(k); if (q === undefined) { q = put(bil(A, i, j, u, v), w ? INS : sheet.uv((i + u) / nf, (j + v) / ny)); seen.set(k, q); } return q; };
    const raw = (A, i, j, u, v) => bil(A, i, j, u, v);
    for (let i = 0; i < nf; i++) for (let j = 0; j < ny; j++) { const v = [g[i][j], g[i][j + 1], g[i + 1][j + 1], g[i + 1][j]], U = [[0, 0], [0, 1], [1, 1], [1, 0]], poly = []; for (let q = 0; q < 4; q++) { const r = (q + 1) % 4; if (v[q] > 0) poly.push([U[q], 0]); if (v[q] > 0 !== v[r] > 0) { const t = v[q] / (v[q] - v[r]); poly.push([[mix(U[q][0], U[r][0], t), mix(U[q][1], U[r][1], t)], v[q] > 0 ? 1 : 2]); } }
      if (poly.length < 3) continue; const o = poly.map(q => P(G, 0, i, j, ...q[0])), n = poly.map(q => P(In, 1, i, j, ...q[0])); for (let q = 1; q < o.length - 1; q++) { f.push(o[0], o[q], o[q + 1]); if (!one) f.push(n[0], n[q + 1], n[q]); }
      for (let q = 0; q < poly.length; q++) { const r = (q + 1) % poly.length, a = poly[q][0], b = poly[r][0]; const border = rim && ((a[0] === 0 && b[0] === 0 && i === 0) || (a[0] === 1 && b[0] === 1 && i === nf - 1) || (a[1] === 0 && b[1] === 0 && j === 0) || (a[1] === 1 && b[1] === 1 && j === ny - 1)); if ((poly[q][1] === 1 && poly[r][1] === 2) || border) wall(raw(G, i, j, ...a), raw(G, i, j, ...b), raw(In, i, j, ...a), raw(In, i, j, ...b)); } }
    sheet.P = G.map(c => c.map(q => q)); sheet.F = FF; sheet.Y = Y; sheet.hole = g; return { p, uv, f, G, N };
  }
}
// moves a shape round an axis along x through `o` (a visor on its pins): + is up
export const swing = (o, a) => p => { const c = Math.cos(a), s = Math.sin(a), y = p[1] - o[1], z = p[2] - o[2]; return [p[0], o[1] + y * c + z * s, o[2] + z * c - y * s]; };
export { HU };
