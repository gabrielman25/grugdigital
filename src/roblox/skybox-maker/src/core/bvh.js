// Bounding volume tree for baking occlusion. Triangles carry a group so moving parts can ignore each other.
export class BVH {
  constructor(P, group) { // P: Float32Array of 9 per triangle
    const n = P.length / 9; this.n = n; const ix = new Uint32Array(n), C = new Float32Array(n * 3), B = new Float32Array(n * 6);
    for (let i = 0; i < n; i++) { ix[i] = i; for (let k = 0; k < 3; k++) { const a = P[i * 9 + k], b = P[i * 9 + 3 + k], c = P[i * 9 + 6 + k]; B[i * 6 + k] = Math.min(a, b, c); B[i * 6 + 3 + k] = Math.max(a, b, c); C[i * 3 + k] = (a + b + c) / 3; } }
    const box = new Float32Array(n * 12 + 12), kid = new Int32Array(n * 4 + 4); let nn = 1; const st = [[0, 0, n]], NB = 12;
    while (st.length) {
      const [id, s, e] = st.pop(), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], cl = [1e9, 1e9, 1e9], ch = [-1e9, -1e9, -1e9];
      for (let i = s; i < e; i++) { const t = ix[i]; for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], B[t * 6 + k]); hi[k] = Math.max(hi[k], B[t * 6 + 3 + k]); cl[k] = Math.min(cl[k], C[t * 3 + k]); ch[k] = Math.max(ch[k], C[t * 3 + k]); } }
      for (let k = 0; k < 3; k++) { box[id * 6 + k] = lo[k]; box[id * 6 + 3 + k] = hi[k]; }
      let best = 1e9, ax = -1, at = 0;
      if (e - s > 4) for (let k = 0; k < 3; k++) { const w = ch[k] - cl[k]; if (w < 1e-7) continue; const cnt = new Uint32Array(NB), bl = new Float32Array(NB * 3).fill(1e9), bh = new Float32Array(NB * 3).fill(-1e9); for (let i = s; i < e; i++) { const t = ix[i], b = Math.min(NB - 1, (C[t * 3 + k] - cl[k]) / w * NB | 0); cnt[b]++; for (let q = 0; q < 3; q++) { bl[b * 3 + q] = Math.min(bl[b * 3 + q], B[t * 6 + q]); bh[b * 3 + q] = Math.max(bh[b * 3 + q], B[t * 6 + 3 + q]); } }
        const sa = (l, h) => { const x = h[0] - l[0], y = h[1] - l[1], z = h[2] - l[2]; return x < 0 ? 0 : x * y + y * z + z * x; }, R = new Float32Array(NB); { const l = [1e9, 1e9, 1e9], h = [-1e9, -1e9, -1e9]; let c = 0; for (let b = NB - 1; b > 0; b--) { c += cnt[b]; for (let q = 0; q < 3; q++) { l[q] = Math.min(l[q], bl[b * 3 + q]); h[q] = Math.max(h[q], bh[b * 3 + q]); } R[b] = c * sa(l, h); } } const l = [1e9, 1e9, 1e9], h = [-1e9, -1e9, -1e9]; let c = 0; for (let b = 0; b < NB - 1; b++) { c += cnt[b]; for (let q = 0; q < 3; q++) { l[q] = Math.min(l[q], bl[b * 3 + q]); h[q] = Math.max(h[q], bh[b * 3 + q]); } if (!c || c === e - s) continue; const v = c * sa(l, h) + R[b + 1]; if (v < best) { best = v; ax = k; at = b; } } }
      if (ax < 0) { kid[id * 2] = -1 - s; kid[id * 2 + 1] = e - s; continue; }
      let i = s, j = e - 1; const w = ch[ax] - cl[ax]; while (i <= j) { const b = Math.min(NB - 1, (C[ix[i] * 3 + ax] - cl[ax]) / w * NB | 0); if (b <= at) i++; else { const t = ix[i]; ix[i] = ix[j]; ix[j] = t; j--; } }
      const a = nn++, b = nn++; kid[id * 2] = a; kid[id * 2 + 1] = b; st.push([a, s, i], [b, i, e]);
    }
    this.box = box.slice(0, nn * 6); this.kid = kid.slice(0, nn * 2); this.T = new Float32Array(n * 9); this.g = new Uint8Array(n); this.src = ix;
    for (let i = 0; i < n; i++) { const t = ix[i] * 9; for (let k = 0; k < 3; k++) { this.T[i * 9 + k] = P[t + k]; this.T[i * 9 + 3 + k] = P[t + 3 + k] - P[t + k]; this.T[i * 9 + 6 + k] = P[t + 6 + k] - P[t + k]; } this.g[i] = group ? group[ix[i]] : 0; }
    this.st = new Int32Array(64); this.hit = -1; this.back = false;
  }
  // nearest hit distance up to tmax (returns tmax when nothing is hit). mask: bit per group that the ray can see
  ray(ox, oy, oz, dx, dy, dz, tmax, mask = -1) {
    const { box, kid, T, g, st } = this, ix = 1 / dx, iy = 1 / dy, iz = 1 / dz; let sp = 0, best = tmax; st[sp++] = 0; this.hit = -1;
    while (sp) {
      const n = st[--sp], b = n * 6; let a = (box[b] - ox) * ix, c = (box[b + 3] - ox) * ix, t0 = a < c ? a : c, t1 = a < c ? c : a; a = (box[b + 1] - oy) * iy; c = (box[b + 4] - oy) * iy; if (a > c) { const q = a; a = c; c = q; } if (a > t0) t0 = a; if (c < t1) t1 = c; a = (box[b + 2] - oz) * iz; c = (box[b + 5] - oz) * iz; if (a > c) { const q = a; a = c; c = q; } if (a > t0) t0 = a; if (c < t1) t1 = c;
      if (t1 < 0 || t0 > t1 || t0 > best) continue; const k = kid[n * 2];
      if (k >= 0) { st[sp++] = k; st[sp++] = kid[n * 2 + 1]; continue; }
      for (let i = -1 - k, e = i + kid[n * 2 + 1]; i < e; i++) { if (!(mask >>> g[i] & 1)) continue; const q = i * 9, e1x = T[q + 3], e1y = T[q + 4], e1z = T[q + 5], e2x = T[q + 6], e2y = T[q + 7], e2z = T[q + 8], px = dy * e2z - dz * e2y, py = dz * e2x - dx * e2z, pz = dx * e2y - dy * e2x, d = e1x * px + e1y * py + e1z * pz; if (d > -1e-14 && d < 1e-14) continue; const id = 1 / d, tx = ox - T[q], ty = oy - T[q + 1], tz = oz - T[q + 2], u = (tx * px + ty * py + tz * pz) * id; if (u < 0 || u > 1) continue; const qx = ty * e1z - tz * e1y, qy = tz * e1x - tx * e1z, qz = tx * e1y - ty * e1x, v = (dx * qx + dy * qy + dz * qz) * id; if (v < 0 || u + v > 1) continue; const t = (e2x * qx + e2y * qy + e2z * qz) * id; if (t > 1e-7 && t < best) { best = t; this.hit = i; this.back = d < 0; } }
    } return best;
  }
  // every hit up to tmax on triangles of the allowed parts. of: part per source triangle, ok: which parts count
  all(ox, oy, oz, dx, dy, dz, tmax, of, ok, H) {
    const { box, kid, T, st, src } = this, ix = 1 / dx, iy = 1 / dy, iz = 1 / dz; let sp = 0; st[sp++] = 0;
    while (sp) {
      const n = st[--sp], b = n * 6; let a = (box[b] - ox) * ix, c = (box[b + 3] - ox) * ix, t0 = a < c ? a : c, t1 = a < c ? c : a; a = (box[b + 1] - oy) * iy; c = (box[b + 4] - oy) * iy; if (a > c) { const q = a; a = c; c = q; } if (a > t0) t0 = a; if (c < t1) t1 = c; a = (box[b + 2] - oz) * iz; c = (box[b + 5] - oz) * iz; if (a > c) { const q = a; a = c; c = q; } if (a > t0) t0 = a; if (c < t1) t1 = c;
      if (t1 < 0 || t0 > t1 || t0 > tmax) continue; const k = kid[n * 2]; if (k >= 0) { st[sp++] = k; st[sp++] = kid[n * 2 + 1]; continue; }
      for (let i = -1 - k, e = i + kid[n * 2 + 1]; i < e; i++) { const j = src[i]; if (!ok[of[j]]) continue; const q = i * 9, e1x = T[q + 3], e1y = T[q + 4], e1z = T[q + 5], e2x = T[q + 6], e2y = T[q + 7], e2z = T[q + 8], px = dy * e2z - dz * e2y, py = dz * e2x - dx * e2z, pz = dx * e2y - dy * e2x, d = e1x * px + e1y * py + e1z * pz; if (d > -1e-14 && d < 1e-14) continue; const id = 1 / d, tx = ox - T[q], ty = oy - T[q + 1], tz = oz - T[q + 2], u = (tx * px + ty * py + tz * pz) * id; if (u < 0 || u > 1) continue; const qx = ty * e1z - tz * e1y, qy = tz * e1x - tx * e1z, qz = tx * e1y - ty * e1x, v = (dx * qx + dy * qy + dz * qz) * id; if (v < 0 || u + v > 1) continue; const t = (e2x * qx + e2y * qy + e2z * qz) * id; if (t > 1e-7 && t < tmax) H.push({ t, i: j, u, v, back: d < 0 }); }
    }
  }
}
