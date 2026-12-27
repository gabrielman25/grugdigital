/* Where things sit in her hair: the surface of her hair (without its tails and buns), those tails and buns, and the way
   down from any spot for a ribbon that hangs. Everything is measured on the head that is up, so any head, hairstyle or
   hat gives its own spots. Studs at head size 1: x to her left, y up, z out of her face (the way gear-fit.js has it). */
import { TAU, PI, cl, mix, ss, add, sub, mul, dot, cross, len, norm } from './gear-kit.js';
const NA = 120, NE = 61, DEG = PI / 180;
export class Crown {
  // H: the HeadFit; from, capN: where in the mesh the hair begins and how many of its points are the cap (the rest: tails and buns, 512 points each)
  constructor(H, from, capN) {
    const { p, idx } = H.hair || { p: H.skin.p, idx: [] }, end = from + capN, cap = [], tuft = []; for (let t = 0; t < idx.length; t += 3) (idx[t] < end ? cap : tuft).push(idx[t], idx[t + 1], idx[t + 2]);
    this.H = Object.assign(Object.create(H), { hair: cap.length ? { p, idx: cap } : null, maps: new Map() }); this.all = H; this.key = Math.random();
    const top = H.crown[1], c = this.c = [0, top - H.half * 0.85, H.mid], R = this.R = new Float32Array(NA * NE);
    for (const s of [H.skin, this.H.hair]) { if (!s) continue; const P = s.p, I = s.idx; for (let t = 0; t < I.length; t += 3) { const v = [0, 1, 2].map(k => { const i = I[t + k] * 3; return [P[i] - c[0], P[i + 1] - c[1], P[i + 2] - c[2]]; }), m = Math.min(24, Math.max(1, Math.ceil(Math.max(len(sub(v[0], v[1])), len(sub(v[1], v[2])), len(sub(v[2], v[0]))) / 0.028)));
      for (let i = 0; i <= m; i++) for (let j = 0; j <= m - i; j++) { const a = i / m, b = j / m, g = 1 - a - b, q = [0, 1, 2].map(k => v[0][k] * a + v[1][k] * b + v[2][k] * g), r = len(q), e = Math.round(Math.asin(cl(q[1] / (r || 1), -1, 1)) / PI * (NE - 1) + (NE - 1) / 2), k = e * NA + ((Math.round(Math.atan2(q[0], q[2]) / TAU * NA) % NA) + NA) % NA; if (r > R[k]) R[k] = r; } } }
    for (let e = 0; e < NE; e++) for (let pass = 0; pass < NA; pass++) { let left = 0; const o = R.slice(e * NA, e * NA + NA); if (!o.some(v => v)) break; for (let a = 0; a < NA; a++) if (!o[a]) { const l = o[(a + 1) % NA], r = o[(a + NA - 1) % NA]; if (l || r) R[e * NA + a] = l && r ? (l + r) / 2 : l || r; else left = 1; } if (!left) break; }
    for (let a = 0; a < NA; a++) { for (let e = NE - 2; e >= 0; e--) if (!R[e * NA + a]) R[e * NA + a] = R[(e + 1) * NA + a]; for (let e = 1; e < NE; e++) if (!R[e * NA + a]) R[e * NA + a] = R[(e - 1) * NA + a]; }
    // tails and buns: rings of 16 points from the root out
    this.tufts = []; if (H.hair) for (let b = end; b + 512 <= p.length / 3; b += 512) { const rings = []; for (let i = 0; i <= 30; i++) { let m = [0, 0, 0]; const pt = []; for (let j = 0; j < 16; j++) { const q = (b + i * 16 + j) * 3, v = [p[q], p[q + 1], p[q + 2]]; pt.push(v); m = add(m, v, 1 / 16); } rings.push({ o: m, pt, r: Math.max(...pt.map(v => len(sub(v, m)))) }); }
      // where it comes out of the cap: the first ring that is clear of it
      let k = 0; while (k < 24 && this.out(rings[k].o) < 0.02) k++; const g = rings[k], t = norm(sub(rings[Math.min(30, k + 2)].o, rings[Math.max(0, k - 1)].o)), tip = rings[30].o, lenAll = rings.slice(k).reduce((s, q, i, L) => s + (i ? len(sub(q.o, L[i - 1].o)) : 0), 0), wide = Math.max(...rings.slice(k).map(q => q.r));
      this.tufts.push({ o: g.o, t, r: g.r, pt: g.pt, rings, k, tip, len: lenAll, wide, side: Math.abs(g.o[0]) < 0.08 ? 0 : Math.sign(g.o[0]) }); }
    this.tufts.forEach(t => { const R = t.rings; t.kind = R[12].r < R[0].r * 0.75 ? 'spike' : t.wide > 0.05 && t.len < 0.75 && t.wide / t.len > 0.33 ? 'bun' : t.rings[30].o[1] > t.o[1] + 0.12 ? 'spike' : 'tail'; });
  }
  // how far out her hair reaches in a direction from the middle
  reach(d) { const l = len(d) || 1, e = cl(Math.asin(cl(d[1] / l, -1, 1)) / PI * (NE - 1) + (NE - 1) / 2, 0, NE - 1.001), a = ((Math.atan2(d[0], d[2]) / TAU * NA) % NA + NA) % NA, i = Math.floor(e), j = Math.floor(a) % NA, f = e - i, g = a - Math.floor(a), k = (j + 1) % NA, R = this.R; return mix(mix(R[i * NA + j], R[i * NA + k], g), mix(R[(i + 1) * NA + j], R[(i + 1) * NA + k], g), f); }
  out(p) { const d = sub(p, this.c); return len(d) - this.reach(d); }   // how far a spot is outside (under 0: inside)
  dir(az, el) { return [Math.sin(az * DEG) * Math.cos(el * DEG), Math.sin(el * DEG), Math.cos(az * DEG) * Math.cos(el * DEG)]; }
  at(az, el) { const d = this.dir(az, el); return add(this.c, d, this.reach(d)); }
  // the way the surface faces there, over a patch `w` degrees wide
  normal(az, el, w = 9) { let n = [0, 0, 0]; const o = this.dir(az, el), x = norm(cross(Math.abs(o[1]) > 0.94 ? [0, 0, 1] : [0, 1, 0], o)), y = cross(o, x), P = (a, b) => { const d = norm(add(add(o, x, a), y, b)); return add(this.c, d, this.reach(d)); }; for (const k of [w, w * 0.55]) { const t = Math.tan(k * DEG), u = sub(P(t, 0), P(-t, 0)), v = sub(P(0, t), P(0, -t)); n = add(n, norm(cross(u, v))); } n = norm(n); return dot(n, o) < 0 ? mul(n, -1) : n; }
  // a place to put something: o on the hair, n away from it, y up, x across. stand: how much it turns to face straight out instead of up
  spot(az, el, { stand = 0, r = 0.16, face } = {}) {
    const p = this.at(az, el), n0 = this.normal(az, el); let n = n0; const f = face || norm([n0[0], 0, n0[2]]); if (stand) n = norm(add(mul(n0, 1 - stand), f, stand));
    let y = sub([0, 1, 0], mul(n, n[1])); if (len(y) < 0.2) y = sub(mul(f, -1), mul(n, -dot(f, n))); y = norm(y); const F = { o: p, n, x: norm(cross(y, n)), y, n0, az, el }; if (!stand) this.fit(F, r); else F.bend = () => 0; return F;
  }
  // the bend of the hair round a place, evened out: bend(x, y) is how far out it is there
  fit(F, r) {
    const M = this.H.map({ o: F.o, x: F.x, y: F.y, z: F.n }, true), S = []; for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) { const x = a / 4 * r, y = b / 4 * r; if (x * x + y * y > r * r * 1.1) continue; const z = M.at(x, y, -9); if (z > -0.5 * r - 0.12) S.push([x, y, Math.min(z, 0.2)]); }
    let q = [0, 0, 0, 0, 0, 0]; if (S.length > 12) { const B = ([x, y]) => [1, x, y, x * x, x * y, y * y], n = 6, A = Array.from({ length: n }, () => new Array(n + 1).fill(0)); for (const s of S) { const b = B(s); for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) A[i][j] += b[i] * b[j]; A[i][n] += b[i] * s[2]; } } for (let i = 0; i < n; i++) A[i][i] += 1e-6;
      for (let i = 0; i < n; i++) { let m = i; for (let j = i + 1; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[m][i])) m = j; [A[i], A[m]] = [A[m], A[i]]; for (let j = 0; j < n; j++) if (j !== i) { const f = A[j][i] / A[i][i]; for (let k = i; k <= n; k++) A[j][k] -= f * A[i][k]; } } q = A.map((a, i) => a[n] / a[i]); const e = S.map(s => s[2] - B(s).reduce((t, v, i) => t + v * q[i], 0)).sort((a, b) => a - b); q[0] += e[Math.floor(e.length * 0.85)]; }
    for (const i of [3, 5]) q[i] = cl(q[i], -1.7, 0.35); F.bend = (x, y) => q[0] + q[1] * x + q[2] * y + q[3] * x * x + q[4] * x * y + q[5] * y * y; return F;
  }
  // a ribbon's way down from a spot: it lies on the hair and hangs free where the hair gives way. lean: how far it goes out sideways
  // → [{ o, t, n, s }] every `step`
  drape(p, dir, L, { clear = 0.03, lean = 0, step = 0.045, floor = -0.16 } = {}) {
    const N = Math.max(4, Math.round(L / step)), pts = [p]; let v = norm(dir), q = p; const side = norm(cross([0, 1, 0], sub(p, this.c)));
    for (let i = 0; i < N; i++) { const g = add([0, -1, 0], side, lean); v = norm(add(mul(v, 0.62), norm(g), 0.38)); let w = add(q, v, L / N); const d = sub(w, this.c), l = len(d), r = this.reach(d) + clear; if (l < r) { w = add(this.c, d, r / l); } if (w[1] < floor + 0.12 && Math.hypot(w[0], w[2]) < 0.9 && i > 2) { const h = Math.hypot(w[0], w[2] + 0.1) || 1, k = (floor + 0.12 - w[1]) * 0.7; w = [w[0] + w[0] / h * k, w[1], w[2] + (w[2] + 0.1) / h * k]; } v = norm(sub(w, q)); q = w; pts.push(q); }
    for (let k = 0; k < 3; k++) for (let i = 1; i < pts.length - 1; i++) pts[i] = add(add(mul(pts[i], 0.5), pts[i - 1], 0.25), pts[i + 1], 0.25);
    let n = norm(sub(p, this.c)); return pts.map((o, i) => { const t = norm(sub(pts[Math.min(pts.length - 1, i + 1)], pts[Math.max(0, i - 1)])), d = norm(sub(o, this.c)), m = norm(add(mul(n, 0.7), d, 0.3)); n = norm(sub(m, mul(t, dot(m, t)))); return { o, t, n, s: i / (pts.length - 1) }; });
  }
}
