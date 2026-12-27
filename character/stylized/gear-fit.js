/* What the accessories know about a head: measured, never typed in, so any head that comes along gets glasses that sit
   on its eyes and headphones that sit on its ears.

   HeadFit({ skin, hair, ears, eyes, points }): everything in studs at head size 1, x to her left, y up, z out of her face.
     skin, hair   { p: Float32Array, idx }   the head's own surface (with its ears) and the hair (or null)
     ears         { L, R }                   the ears' own points, when the head has separate ears (or null)
     eyes         { x, y, w, h }             the middle of her left eye and its size; read from the face when it is known
     points       named fitting points, used before anything is measured: FitCrown, FitTempleLeft/Right, FitEarLeft/Right,
                  FitLobeLeft/Right, FitEyes, FitBridge ([x, y, z] each; any of them may be missing)
   It hands out:
     .eye .ear .lobe .crown .temple .bridge   where things sit
     .map(frame, hair)                    a depth map of the head seen along a frame's z: at(x, y) is how far out it is
     .loop(centre, e2, half, hair)        how far out the head reaches all round, in a plane (a strap, a headband) */
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), TAU = Math.PI * 2;
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const FRONT = { o: [0, 0, 0], x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] };
const NONE = -1e6;

export class DepthMap {
  constructor(sets, f, R = 1.6, step = 0.025) {
    const n = this.n = Math.ceil(2 * R / step) + 1; this.R = R; this.step = step; const Z = this.Z = new Float32Array(n * n).fill(NONE);
    for (const s of sets) { if (!s) continue; const { p, idx } = s, q = new Float32Array(p.length);
      for (let i = 0; i < p.length; i += 3) { const d = [p[i] - f.o[0], p[i + 1] - f.o[1], p[i + 2] - f.o[2]]; q[i] = (dot(d, f.x) + R) / step; q[i + 1] = (dot(d, f.y) + R) / step; q[i + 2] = dot(d, f.z); }
      for (let t = 0; t < idx.length; t += 3) { const a = idx[t] * 3, b = idx[t + 1] * 3, c = idx[t + 2] * 3;
        const x0 = Math.max(0, Math.ceil(Math.min(q[a], q[b], q[c]))), x1 = Math.min(n - 1, Math.floor(Math.max(q[a], q[b], q[c]))), y0 = Math.max(0, Math.ceil(Math.min(q[a + 1], q[b + 1], q[c + 1]))), y1 = Math.min(n - 1, Math.floor(Math.max(q[a + 1], q[b + 1], q[c + 1])));
        const D = (q[b + 1] - q[c + 1]) * (q[a] - q[c]) + (q[c] - q[b]) * (q[a + 1] - q[c + 1]); if (Math.abs(D) < 1e-9) continue;
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const u = ((q[b + 1] - q[c + 1]) * (x - q[c]) + (q[c] - q[b]) * (y - q[c + 1])) / D, v = ((q[c + 1] - q[a + 1]) * (x - q[c]) + (q[a] - q[c]) * (y - q[c + 1])) / D, w = 1 - u - v;
          if (u < -1e-3 || v < -1e-3 || w < -1e-3) continue; const z = u * q[a + 2] + v * q[b + 2] + w * q[c + 2], k = y * n + x; if (z > Z[k]) Z[k] = z; } } }
  }
  // the depth at a spot; `def` where there is nothing
  at(x, y, def = NONE) {
    const n = this.n, Z = this.Z, m = n - 1.001; let X = (x + this.R) / this.step, Y = (y + this.R) / this.step; X = X < 0 ? 0 : X > m ? m : X; Y = Y < 0 ? 0 : Y > m ? m : Y; const i = X | 0, j = Y | 0, f = X - i, g = Y - j, k = j * n + i; let s = 0, w = 0, z, q;
    z = Z[k]; if (z > NONE) { q = (1 - f) * (1 - g); s += z * q; w += q; } z = Z[k + 1]; if (z > NONE) { q = f * (1 - g); s += z * q; w += q; } z = Z[k + n]; if (z > NONE) { q = (1 - f) * g; s += z * q; w += q; } z = Z[k + n + 1]; if (z > NONE) { q = f * g; s += z * q; w += q; }
    return w > 1e-6 ? s / w : def;
  }
  has(x, y) { return this.at(x, y) > NONE; }
  // the depths within r of a spot, small to large
  around(x, y, r) { const out = []; for (let a = -r; a <= r + 1e-6; a += this.step) for (let b = -r; b <= r + 1e-6; b += this.step) if (a * a + b * b <= r * r) { const z = this.at(x + a, y + b); if (z > NONE) out.push(z); } return out.sort((a, b) => a - b); }
}

export class HeadFit {
  constructor({ skin, hair = null, ears = null, eyes = null, points = {} }) {
    this.skin = skin; this.hair = hair; this.points = points; this.maps = new Map();
    const box = s => { const b = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (let i = 0; i < s.p.length; i += 3) for (let k = 0; k < 3; k++) { b[k] = Math.min(b[k], s.p[i + k]); b[k + 3] = Math.max(b[k + 3], s.p[i + k]); } return b; };
    const b = this.box = box(skin), H = b[4] - b[1], P = points, front = this.map(FRONT, false);
    // the eyes: named, read from the face, or a little over the middle of the head
    const e = eyes || { x: (b[3] - b[0]) * 0.21, y: b[1] + H * 0.5, w: 0.34, h: 0.24 };
    this.eye = { x: e.x, y: P.FitEyes ? P.FitEyes[1] : e.y, w: e.w, h: e.h }; this.eye.z = front.at(0, this.eye.y, b[5]);
    this.bridge = P.FitBridge || [0, this.eye.y - 0.02, this.eye.z];
    // how wide the head is at the eyes, and where its sides are
    const L = this.side(1, false), y = this.eye.y; let w = 0; for (let z = -0.5; z <= 0.3; z += 0.05) w = Math.max(w, L.at(-z, y, 0)); this.half = P.FitTempleLeft ? P.FitTempleLeft[0] : w || b[3];
    this.temple = P.FitTempleLeft || [this.half, y, 0.2];
    let z0 = 1e9, z1 = -1e9; for (let z = -1.2; z <= 1.2; z += 0.025) if (L.has(-z, y - 0.05)) { z0 = Math.min(z0, z); z1 = Math.max(z1, z); } if (z1 < z0) { z0 = b[2]; z1 = b[5]; } this.back = z0; this.mid = (z0 + z1) / 2;
    // the ears: named, their own shape, or the middle of the side of the head, level with the eyes
    const earOf = (n, sgn) => { if (P[n]) return P[n]; const E = ears && ears[sgn > 0 ? 'L' : 'R']; if (E) { const q = box(E); return [sgn > 0 ? q[3] : q[0], (q[1] + q[4]) / 2, (q[2] + q[5]) / 2]; } return [sgn * this.side(sgn, false).at(-sgn * this.mid, y - 0.06, this.half), y - 0.06, this.mid - 0.02]; };
    this.ear = { L: earOf('FitEarLeft', 1), R: earOf('FitEarRight', -1) }; this.hasEars = !!(ears || P.FitEarLeft);
    const lobe = (n, E, src) => { if (P[n]) return P[n]; if (src) { const q = box(src); return [E[0] > 0 ? (q[0] + q[3]) / 2 + 0.02 : (q[0] + q[3]) / 2 - 0.02, q[1] + 0.02, (q[2] + q[5]) / 2]; } return null; };
    this.lobe = { L: lobe('FitLobeLeft', this.ear.L, ears && ears.L), R: lobe('FitLobeRight', this.ear.R, ears && ears.R) };
    const top = this.map({ o: [0, 0, 0], x: [1, 0, 0], y: [0, 0, -1], z: [0, 1, 0] }, false); this.crown = P.FitCrown || [0, top.at(0, -this.ear.L[2], b[4]), this.ear.L[2]];
  }
  // a map seen along any frame; with the hair or without
  map(f, hair) { const k = JSON.stringify(f) + !!hair; let m = this.maps.get(k); if (!m) { m = new DepthMap([this.skin, hair ? this.hair : null], f); this.maps.set(k, m); if (this.maps.size > 24) this.maps.delete(this.maps.keys().next().value); } return m; }
  // her side seen straight on (sgn 1: her left): at(-sgn * z, y) is how far out it is
  side(sgn, hair) { return this.map({ o: [0, 0, 0], x: [0, 0, -sgn], y: [0, 1, 0], z: [sgn, 0, 0] }, hair); }
  // how far out she reaches in the plane through c spanned by x and e2, in a band `half` either way: 72 directions from e2 round over her left
  loop(c, e2, half, hair, y0 = -1e9) {
    const N = 72, R = new Float32Array(N), n = [0, e2[2], -e2[1]];   // the plane's normal
    for (const s of [this.skin, hair ? this.hair : null]) { if (!s) continue; const { p, idx } = s;
      for (let t = 0; t < idx.length; t += 3) { const v = [0, 1, 2].map(k => { const i = idx[t + k] * 3, d = [p[i] - c[0], p[i + 1] - c[1], p[i + 2] - c[2]]; return [d[0], dot(d, e2), dot(d, n), p[i + 1]]; });
        if (Math.max(v[0][2], v[1][2], v[2][2]) < -half || Math.min(v[0][2], v[1][2], v[2][2]) > half || Math.max(v[0][3], v[1][3], v[2][3]) < y0) continue;
        const long = Math.max(Math.hypot(v[0][0] - v[1][0], v[0][1] - v[1][1], v[0][2] - v[1][2]), Math.hypot(v[1][0] - v[2][0], v[1][1] - v[2][1], v[1][2] - v[2][2]), Math.hypot(v[2][0] - v[0][0], v[2][1] - v[0][1], v[2][2] - v[0][2])), m = Math.min(40, Math.ceil(long / 0.03));
        for (let i = 0; i <= m; i++) for (let j = 0; j <= m - i; j++) { const a = i / Math.max(1, m), b = j / Math.max(1, m), g = 1 - a - b, q = k => v[0][k] * a + v[1][k] * b + v[2][k] * g; if (Math.abs(q(2)) > half) continue; const x = q(0), y = q(1), k = ((Math.round(Math.atan2(x, y) / TAU * N) % N) + N) % N, r = Math.hypot(x, y); if (r > R[k]) R[k] = r; } } }
    for (let pass = 0; pass < N; pass++) { let left = false; const o = R.slice(); for (let k = 0; k < N; k++) if (!o[k]) { const a = o[(k + 1) % N], b = o[(k + N - 1) % N]; if (a || b) R[k] = a && b ? (a + b) / 2 : a || b; else left = true; } if (!left) break; }
    return R;
  }
}
// the same loop pulled tight: a strap bridges every hollow
export function taut(R) {
  const N = R.length, pts = []; for (let k = 0; k < N; k++) pts.push([R[k] * Math.sin(k / N * TAU), R[k] * Math.cos(k / N * TAU)]);
  const s = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), half = L => { const h = []; for (const p of L) { while (h.length > 1 && cr(h[h.length - 2], h[h.length - 1], p) <= 0) h.pop(); h.push(p); } h.pop(); return h; };
  const hull = [...half(s), ...half(s.reverse())], out = new Float32Array(N);
  for (let k = 0; k < N; k++) { const d = [Math.sin(k / N * TAU), Math.cos(k / N * TAU)]; let best = 0; for (let i = 0; i < hull.length; i++) { const a = hull[i], b = hull[(i + 1) % hull.length], ex = b[0] - a[0], ey = b[1] - a[1], D = d[0] * ey - d[1] * ex; if (Math.abs(D) < 1e-9) continue; const t = (a[0] * ey - a[1] * ex) / D, u = (a[0] * d[1] - a[1] * d[0]) / D; if (t > 0 && u >= -1e-6 && u <= 1 + 1e-6) best = Math.max(best, t); } out[k] = best || R[k]; }
  return out;
}
export const around = (R, a) => { const N = R.length, f = ((a / TAU * N) % N + N) % N, i = Math.floor(f), t = f - i; return R[i] * (1 - t) + R[(i + 1) % N] * t; };
// where her eyes are, read off a face picture that is baked on the head: the two white shapes (for heads that don't say)
export function eyesFromPicture(skin, uv, img, W, H) {
  const m = new DepthMap([skin], FRONT), hit = [];
  const p = skin.p; for (let t = 0; t < skin.idx.length; t += 3) { const [a, b, c] = [skin.idx[t], skin.idx[t + 1], skin.idx[t + 2]], A = [p[a * 3], p[a * 3 + 1]], B = [p[b * 3], p[b * 3 + 1]], C = [p[c * 3], p[c * 3 + 1]], n = 10;
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n - i; j++) { const u = i / n, v = j / n, w = 1 - u - v, x = A[0] * u + B[0] * v + C[0] * w, y = A[1] * u + B[1] * v + C[1] * w, z = p[a * 3 + 2] * u + p[b * 3 + 2] * v + p[c * 3 + 2] * w; if (z < m.at(x, y) - 0.03 || z < 0) continue;
      const s = uv[a * 2] * u + uv[b * 2] * v + uv[c * 2] * w, q = uv[a * 2 + 1] * u + uv[b * 2 + 1] * v + uv[c * 2 + 1] * w, k = (Math.min(H - 1, Math.floor(q * H)) * W + Math.min(W - 1, Math.floor(s * W))) * 4, r = img[k], g = img[k + 1], l = img[k + 2]; if (Math.min(r, g, l) > 215 && Math.max(r, g, l) - Math.min(r, g, l) < 26) hit.push([x, y]); } }
  const L = hit.filter(q => q[0] > 0.02); if (L.length < 6) return null; const x = L.map(q => q[0]).sort((a, b) => a - b), y = L.map(q => q[1]).sort((a, b) => a - b), e = (a, f) => a[Math.floor((a.length - 1) * f)];
  return { x: (e(x, 0.03) + e(x, 0.97)) / 2, y: (e(y, 0.03) + e(y, 0.97)) / 2, w: e(x, 0.97) - e(x, 0.03) + 0.05, h: e(y, 0.97) - e(y, 0.03) + 0.05 };
}
