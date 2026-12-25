// Turns a distance field into a fine mesh (surface nets), and a height function into a grid. Open at the bottom, below the floor.
import { hash3 } from '../core/noise.js';
export function grid(R, cell) { const n = [0, 1, 2].map(k => Math.ceil((R.hi[k] - R.lo[k]) / cell) + 1); n[1] += 1; return { cell, lo: [R.lo[0], R.lo[1] - cell, R.lo[2]], n }; } // one more row below, so even a coarse grid ends well under the floor
// Field values for z slices z0..z1. Blocks that cannot hold the surface are skipped
export function slab(R, G, z0, z1) {
  const [nx, ny] = G.n, c = G.cell, [ox, oy, oz] = G.lo, A = new Float32Array(nx * ny * (z1 - z0)), K = 6, pad = R.reach + c * K * .9;
  for (let kz = z0; kz < z1; kz += K) for (let ky = 0; ky < ny; ky += K) for (let kx = 0; kx < nx; kx += K) {
    const ex = Math.min(nx, kx + K), ey = Math.min(ny, ky + K), ez = Math.min(z1, kz + K), b = R.bound(ox + (kx + ex - 1) / 2 * c, oy + (ky + ey - 1) / 2 * c, oz + (kz + ez - 1) / 2 * c), far0 = Math.abs(b) > pad, m = far0 ? b : R.f(ox + (kx + ex - 1) / 2 * c, oy + (ky + ey - 1) / 2 * c, oz + (kz + ez - 1) / 2 * c), far = far0 || Math.abs(m) > c * K * 1.15 + (R.jump ?? .2); // f may jump by up to `jump` between two rock faces
    for (let z = kz; z < ez; z++) for (let y = ky; y < ey; y++) { let o = ((z - z0) * ny + y) * nx + kx; for (let x = kx; x < ex; x++, o++) A[o] = far ? m : R.f(ox + x * c, oy + y * c, oz + z * c); }
  } return A;
}
export function nets(A, G) {
  const [nx, ny, nz] = G.n, c = G.cell, [ox, oy, oz] = G.lo, sy = nx, sz = nx * ny, id = new Int32Array(nx * ny * 2).fill(-1), P = [], I = [], at = (x, y, z) => (z & 1) * sz + y * nx + x;
  // a wall of "outside" on every side but the bottom keeps the shell closed
  for (let z = 0; z < nz; z++) for (let y = 0; y < ny; y++) { A[z * sz + y * sy] = Math.max(A[z * sz + y * sy], c * .3); A[z * sz + y * sy + nx - 1] = Math.max(A[z * sz + y * sy + nx - 1], c * .3); } for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { A[y * sy + x] = Math.max(A[y * sy + x], c * .3); const q = (nz - 1) * sz + y * sy + x; A[q] = Math.max(A[q], c * .3); } for (let z = 0; z < nz; z++) for (let x = 0; x < nx; x++) { const q = z * sz + (ny - 1) * sy + x; A[q] = Math.max(A[q], c * .3); }
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], v = new Float64Array(8);
  for (let z = 0; z < nz - 1; z++) { id.fill(-1, (z & 1) * sz, (z & 1) * sz + sz);
    for (let y = 0; y < ny - 1; y++) for (let x = 0; x < nx - 1; x++) {
      const o = z * sz + y * sy + x; let m = 0; v[0] = A[o]; v[1] = A[o + 1]; v[2] = A[o + sy]; v[3] = A[o + sy + 1]; v[4] = A[o + sz]; v[5] = A[o + sz + 1]; v[6] = A[o + sz + sy]; v[7] = A[o + sz + sy + 1]; for (let k = 0; k < 8; k++) if (v[k] < 0) m |= 1 << k; if (m === 0 || m === 255) continue;
      let px = 0, py = 0, pz = 0, n = 0; for (const [a, b] of E) { if ((v[a] < 0) === (v[b] < 0)) continue; const t = v[a] / (v[a] - v[b]); px += (a & 1) + t * ((b & 1) - (a & 1)); py += (a >> 1 & 1) + t * ((b >> 1 & 1) - (a >> 1 & 1)); pz += (a >> 2) + t * ((b >> 2) - (a >> 2)); n++; }
      id[at(x, y, z)] = P.length / 3; P.push(ox + (x + px / n) * c, oy + (y + py / n) * c, oz + (z + pz / n) * c);
      const quad = (p, q, r, s, flip) => { if (p < 0 || q < 0 || r < 0 || s < 0) return; if (flip) { const t = q; q = s; s = t; } const d = (i, j) => (P[i * 3] - P[j * 3]) ** 2 + (P[i * 3 + 1] - P[j * 3 + 1]) ** 2 + (P[i * 3 + 2] - P[j * 3 + 2]) ** 2; if (d(p, r) < d(q, s)) I.push(p, q, r, p, r, s); else I.push(q, r, s, q, s, p); };
      const i0 = v[0] < 0; if (i0 !== (v[1] < 0) && y && z) quad(id[at(x, y - 1, z - 1)], id[at(x, y, z - 1)], id[at(x, y, z)], id[at(x, y - 1, z)], !i0); if (i0 !== (v[2] < 0) && x && z) quad(id[at(x - 1, y, z - 1)], id[at(x - 1, y, z)], id[at(x, y, z)], id[at(x, y, z - 1)], !i0); if (i0 !== (v[4] < 0) && x && y) quad(id[at(x - 1, y - 1, z)], id[at(x, y - 1, z)], id[at(x, y, z)], id[at(x - 1, y, z)], !i0);
    } }
  return { p: Float32Array.from(P), i: Uint32Array.from(I) };
}
// Keeps the largest shell and any other that stands on the ground and is big enough to be a stone. Drops crumbs hanging in the air
export function clean(M, minTris = 60, all = false) {
  const n = M.p.length / 3, up = new Int32Array(n).map((_, i) => i), root = i => { while (up[i] !== i) { up[i] = up[up[i]]; i = up[i]; } return i; }; for (let t = 0; t < M.i.length; t += 3) { const a = root(M.i[t]), b = root(M.i[t + 1]); if (a !== b) up[a] = b; const c = root(M.i[t + 2]), d = root(M.i[t + 1]); if (c !== d) up[c] = d; }
  const cnt = new Map(), low = new Map(); for (let t = 0; t < M.i.length; t += 3) { const r = root(M.i[t]); cnt.set(r, (cnt.get(r) || 0) + 1); } for (let i = 0; i < n; i++) { const r = root(i), y = M.p[i * 3 + 1]; if (y < (low.get(r) ?? 9)) low.set(r, y); } const top = [...cnt].sort((a, b) => b[1] - a[1])[0]?.[0], ok = r => all || r === top || cnt.get(r) >= minTris && low.get(r) < -.02;
  const map = new Int32Array(n).fill(-1), P = [], I = []; for (let t = 0; t < M.i.length; t += 3) { if (!ok(root(M.i[t]))) continue; for (let k = 0; k < 3; k++) { const v = M.i[t + k]; if (map[v] < 0) { map[v] = P.length / 3; P.push(M.p[v * 3], M.p[v * 3 + 1], M.p[v * 3 + 2]); } I.push(map[v]); } } return { p: Float32Array.from(P), i: Uint32Array.from(I) };
}
// Height grid. h(x, z) below `cut` is left out
export function sheet(h, lo, hi, cell, cut, skip) {
  const nx = Math.round((hi[0] - lo[0]) / cell) + 1, nz = Math.round((hi[1] - lo[1]) / cell) + 1, H = new Float32Array(nx * nz), id = new Int32Array(nx * nz).fill(-1), P = [], I = []; for (let z = 0; z < nz; z++) for (let x = 0; x < nx; x++) H[z * nx + x] = skip?.(lo[0] + x * cell, lo[1] + z * cell) ? NaN : h(lo[0] + x * cell, lo[1] + z * cell);
  const v = i => { if (id[i] < 0) { id[i] = P.length / 3; const x = i % nx, z = i / nx | 0; P.push(lo[0] + x * cell, Math.max(H[i], cut), lo[1] + z * cell); } return id[i]; };
  for (let z = 0; z < nz - 1; z++) for (let x = 0; x < nx - 1; x++) { const a = z * nx + x, b = a + 1, c = a + nx, d = c + 1; if (!(Math.max(H[a], H[b], H[c], H[d]) > cut)) continue; if (Math.abs(H[a] - H[d]) < Math.abs(H[b] - H[c])) I.push(v(a), v(c), v(d), v(a), v(d), v(b)); else I.push(v(a), v(c), v(b), v(b), v(c), v(d)); }
  return { p: Float32Array.from(P), i: Uint32Array.from(I), H, nx, nz, lo, cell };
}
// smooth normals, weighted by corner angle
export function normals(p, idx) {
  const n = new Float32Array(p.length); for (let t = 0; t < idx.length; t += 3) { const v = [idx[t] * 3, idx[t + 1] * 3, idx[t + 2] * 3], e = [0, 1, 2].map(k => { const a = v[k], b = v[(k + 1) % 3]; return [p[b] - p[a], p[b + 1] - p[a + 1], p[b + 2] - p[a + 2]]; }), x = e[0][1] * -e[2][2] - e[0][2] * -e[2][1], y = e[0][2] * -e[2][0] - e[0][0] * -e[2][2], z = e[0][0] * -e[2][1] - e[0][1] * -e[2][0], l = Math.hypot(x, y, z); if (l < 1e-14) continue; for (let k = 0; k < 3; k++) { const a = e[k], b = e[(k + 2) % 3], c = -(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / (Math.hypot(...a) * Math.hypot(...b) || 1), w = Math.acos(Math.max(-1, Math.min(1, c))) / l; n[v[k]] += x * w; n[v[k] + 1] += y * w; n[v[k] + 2] += z * w; } }
  for (let i = 0; i < n.length; i += 3) { const l = Math.hypot(n[i], n[i + 1], n[i + 2]); if (l < 1e-12) { n[i + 1] = 1; continue; } n[i] /= l; n[i + 1] /= l; n[i + 2] /= l; } return n;
}
// how far the surface bulges (+) or folds in (-) at each corner, at two widths
export function curve(p, n, idx, passes = 5) {
  const N = p.length / 3, deg = new Uint16Array(N); for (const i of idx) deg[i] += 2; let q = Float32Array.from(p); const out = [];
  for (let s = 1; s <= passes; s++) { const a = new Float32Array(N * 3); for (let t = 0; t < idx.length; t += 3) for (let k = 0; k < 3; k++) { const i = idx[t + k] * 3, j = idx[t + (k + 1) % 3] * 3, h = idx[t + (k + 2) % 3] * 3; a[i] += q[j] + q[h]; a[i + 1] += q[j + 1] + q[h + 1]; a[i + 2] += q[j + 2] + q[h + 2]; } for (let i = 0; i < N; i++) { const d = deg[i] || 1; for (let k = 0; k < 3; k++) q[i * 3 + k] = deg[i] ? a[i * 3 + k] / d : p[i * 3 + k]; } if (s === 1 || s === passes) { const c = new Float32Array(N); for (let i = 0; i < N; i++) c[i] = (p[i * 3] - q[i * 3]) * n[i * 3] + (p[i * 3 + 1] - q[i * 3 + 1]) * n[i * 3 + 1] + (p[i * 3 + 2] - q[i * 3 + 2]) * n[i * 3 + 2]; out.push(c); } }
  return out;
}
