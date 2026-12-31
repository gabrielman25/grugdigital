/* A garment as a Roblox layered clothing item, made in the browser: one closed mesh skinned to the fifteen R15 joints, Roblox's own inner cage exactly as Roblox
   made it, and the outer cage: the same points and UVs, moved out until the garment fits between the two. The cage comes from Roblox's own mannequin file, which the visitor drops in once (cage.js); nothing of Roblox's is on this site.
   Clothes are cut on the square avatar, Roblox's cage belongs to its Classic mannequin, so a garment is carried over first: cage.js lays the same cage over
   both bodies, and every point follows the cage points round it. What Roblox asks for: create.roblox.com/docs/avatar/layered-accessories/specifications.
   No DOM in here, so it runs in a worker and in Node (src/roblox/wear-maker/ugc.mjs). Every length is in studs, front is +Z, the wearer's left is +X. */
export const LIMITS = { triangles: 4000, studs: 8, joints: 4, texture: 2048 };
const LIMB = b => /Arm|Hand/.test(b) ? (b[0] === 'L' ? 1 : 2) : /Leg|Foot/.test(b) ? (b[0] === 'L' ? 3 : 4) : 0, KEEP = .66, GAP = .014;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, smooth = t => (t = clamp(t, 0, 1), t * t * (3 - 2 * t));

/* ---- the cage ---- */
export function readCage(j) {
  const P = Float64Array.from(j.P), Q = Float64Array.from(j.Q), n = P.length / 3, T = [], of = [];
  j.F.forEach((f, k) => { for (let i = 1; i < f.length - 1; i++) { T.push(f[0], f[i], f[i + 1]); of.push(k); } });
  const limb = j.S.map(bits => { const s = new Set(); j.limbs.forEach((l, i) => { if (bits >> i & 1) s.add(LIMB(l)); }); return s; });
  const weld = [], seen = new Map(); for (let i = 0; i < n; i++) { const k = [0, 1, 2].map(a => P[i * 3 + a].toFixed(4)).join(); if (!seen.has(k)) seen.set(k, i); weld.push(seen.get(k)); }
  const near = Array.from({ length: n }, () => new Set()); j.F.forEach(f => f.forEach((v, i) => { const a = weld[v], b = weld[f[(i + 1) % f.length]]; if (a !== b) { near[a].add(b); near[b].add(a); } }));
  const faces = Array.from({ length: n }, () => []); for (let t = 0; t < T.length; t += 3) for (let k = 0; k < 3; k++) faces[weld[T[t + k]]].push(t);
  return { j, P, Q, n, T: Uint32Array.from(T), of, limb, weld, near: near.map(s => [...s]), faces, NP: normals(P, T, weld), NQ: normals(Q, T, weld) };
}
export function normals(P, T, weld) {
  const N = new Float64Array(P.length); for (let t = 0; t < T.length; t += 3) { const [a, b, c] = [T[t] * 3, T[t + 1] * 3, T[t + 2] * 3], u = [0, 1, 2].map(k => P[b + k] - P[a + k]), v = [0, 1, 2].map(k => P[c + k] - P[a + k]), x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (const i of [a, b, c]) { const w = weld ? weld[i / 3] * 3 : i; for (let k = 0; k < 3; k++) N[w + k] += x[k]; } }
  for (let i = 0; i < N.length; i += 3) { const l = Math.hypot(N[i], N[i + 1], N[i + 2]) || 1; N[i] /= l; N[i + 1] /= l; N[i + 2] /= l; } if (weld) for (let i = 0; i < P.length / 3; i++) for (let k = 0; k < 3; k++) N[i * 3 + k] = N[weld[i] * 3 + k]; return N;
}
const shares = (g, bones) => { const of = bones.map(LIMB), n = g.p.length / 3, W = new Float32Array(n * 5); for (let i = 0; i < n * 4; i++) W[(i >> 2) * 5 + of[g.joints[i]]] += g.weights[i]; return W; };

/* ---- from the square avatar to the mannequin ---- */
// Each point is moved by the best straight map (turn, stretch, slide) of the cage points round it, nearest first; cage points of a limb it doesn't hang on hardly count.
export function carry(C, X, W, A = C.Q, B = C.P, NA = C.NQ, NB = C.NP, keep = KEEP, out = new Float32Array(X.length), turn = null) {
  const R = .12, near = 40, best = new Float64Array(near), who = new Int32Array(near);
  for (let v = 0; v < X.length / 3; v++) {
    const x = X[v * 3], y = X[v * 3 + 1], z = X[v * 3 + 2]; best.fill(1e9); let far = 1e9, m5 = 0; for (let l = 0; l < 5; l++) m5 = Math.max(m5, W[v * 5 + l]);
    for (let i = 0; i < C.n; i++) { if (C.weld[i] !== i) continue; const a = i * 3; let d = (A[a] - x) ** 2 + (A[a + 1] - y) ** 2 + (A[a + 2] - z) ** 2; if (d >= far) continue; let s = 0; for (const l of C.limb[i]) s = Math.max(s, W[v * 5 + l] / m5); s = clamp((s - .15) / .7, 0, 1); d += s ? .3 * (1 - s) ** 2 : 9; if (d >= far) continue; let k = near - 1; while (k && best[k - 1] > d) { best[k] = best[k - 1]; who[k] = who[k - 1]; k--; } best[k] = d; who[k] = i; far = best[near - 1]; }
    let sw = 0; const a0 = [0, 0, 0], b0 = [0, 0, 0], rows = []; for (let k = 0; k < near * 2; k++) { const i = who[k % near] * 3, up = k >= near ? 1 : 0, a = [0, 1, 2].map(c => A[i + c] + up * NA[i + c] * R), b = [0, 1, 2].map(c => B[i + c] + up * NB[i + c] * R * keep), pen = best[k % near] - ((A[i] - x) ** 2 + (A[i + 1] - y) ** 2 + (A[i + 2] - z) ** 2), d = (a[0] - x) ** 2 + (a[1] - y) ** 2 + (a[2] - z) ** 2 + pen, w = 1 / (d ** 1.5 + 1e-4); sw += w; rows.push([w, a, b]); for (let c = 0; c < 3; c++) { a0[c] += w * a[c]; b0[c] += w * b[c]; } }
    for (let c = 0; c < 3; c++) { a0[c] /= sw; b0[c] /= sw; } const M = [0, 0, 0, 0, 0, 0, 0, 0, 0], D = [0, 0, 0, 0, 0, 0, 0, 0, 0]; let sa = 0, sb = 0;
    for (const [w0, a, b] of rows) { const w = w0 / sw; for (let r = 0; r < 3; r++) { const u = (a[r] - a0[r]) * w; sa += u * (a[r] - a0[r]); sb += u * (b[r] - b0[r]); for (let c = 0; c < 3; c++) { M[r * 3 + c] += u * (a[c] - a0[c]); D[r * 3 + c] += u * (b[c] - b0[c]); } } }
    const t = (M[0] + M[4] + M[8]) * .006, s = sb / sa; for (const k of [0, 4, 8]) { M[k] += t; D[k] += t * s; } const I = inv3(M), L = mul3(I, D), d = [x - a0[0], y - a0[1], z - a0[2]];
    for (let c = 0; c < 3; c++) out[v * 3 + c] = b0[c] + d[0] * L[c] + d[1] * L[3 + c] + d[2] * L[6 + c]; turn?.set(L, v * 9);
  }
  return out;
}
const inv3 = m => { const [a, b, c, d, e, f, g, h, i] = m, A = e * i - f * h, B = f * g - d * i, C = d * h - e * g, D = a * A + b * B + c * C || 1e-12; return [A, c * h - b * i, b * f - c * e, B, a * i - c * g, c * d - a * f, C, b * g - a * h, a * e - b * d].map(v => v / D); };
const mul3 = (a, b) => { const o = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) o.push(a[r * 3] * b[c] + a[r * 3 + 1] * b[3 + c] + a[r * 3 + 2] * b[6 + c]); return o; };

/* ---- where a point is, seen from the cage: nearest triangle of its own limbs, height above it ---- */
function onTri(p, P, a, b, c) {   // closest point on a triangle, as shares of its corners
  const S = i => [P[i * 3], P[i * 3 + 1], P[i * 3 + 2]], A = S(a), B = S(b), Q = S(c), sub = (u, v) => [u[0] - v[0], u[1] - v[1], u[2] - v[2]], dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2], ab = sub(B, A), ac = sub(Q, A), ap = sub(p, A), d1 = dot(ab, ap), d2 = dot(ac, ap);
  if (d1 <= 0 && d2 <= 0) return [1, 0, 0]; const bp = sub(p, B), d3 = dot(ab, bp), d4 = dot(ac, bp); if (d3 >= 0 && d4 <= d3) return [0, 1, 0]; const vc = d1 * d4 - d3 * d2; if (vc <= 0 && d1 >= 0 && d3 <= 0) { const v = d1 / (d1 - d3); return [1 - v, v, 0]; }
  const cp = sub(p, Q), d5 = dot(ab, cp), d6 = dot(ac, cp); if (d6 >= 0 && d5 <= d6) return [0, 0, 1]; const vb = d5 * d2 - d1 * d6; if (vb <= 0 && d2 >= 0 && d6 <= 0) { const w = d2 / (d2 - d6); return [1 - w, 0, w]; } const va = d3 * d6 - d5 * d4; if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) { const w = (d4 - d3) / (d4 - d3 + d5 - d6); return [0, 1 - w, w]; }
  const q = 1 / (va + vb + vc); return [1 - vb * q - vc * q, vb * q, vc * q];
}
export function spot(C, P, N, p, w, tries = 10) {
  const best = [], who = []; let m = 0; for (let l = 0; l < 5; l++) m = Math.max(m, w[l]);
  for (let i = 0; i < C.n; i++) { if (C.weld[i] !== i) continue; let ok = false; for (const l of C.limb[i]) if (w[l] > .3 * m) ok = true; if (!ok) continue; const d = (P[i * 3] - p[0]) ** 2 + (P[i * 3 + 1] - p[1]) ** 2 + (P[i * 3 + 2] - p[2]) ** 2; if (best.length === tries && d >= best[tries - 1]) continue; let k = best.length < tries ? best.length : tries - 1; while (k && best[k - 1] > d) { best[k] = best[k - 1]; who[k] = who[k - 1]; k--; } best[k] = d; who[k] = i; }
  let o = { d: 1e9 }; const done = new Set(); for (const i of who) for (const t of C.faces[i]) { if (done.has(t)) continue; done.add(t); const v = [C.T[t], C.T[t + 1], C.T[t + 2]], s = onTri(p, P, ...v), q = [0, 1, 2].map(c => s[0] * P[v[0] * 3 + c] + s[1] * P[v[1] * 3 + c] + s[2] * P[v[2] * 3 + c]), d = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); if (d < o.d - 1e-9) o = { d, v, s, q, t }; }
  o.n = [0, 1, 2].map(c => o.s[0] * N[o.v[0] * 3 + c] + o.s[1] * N[o.v[1] * 3 + c] + o.s[2] * N[o.v[2] * 3 + c]); const l = Math.hypot(...o.n) || 1; o.n = o.n.map(v => v / l); o.h = (p[0] - o.q[0]) * o.n[0] + (p[1] - o.q[1]) * o.n[1] + (p[2] - o.q[2]) * o.n[2]; if (o.h < 0) o.d = -o.d; return o;
}
// how fully a closed surface goes round a point: 1 inside, 0 outside
export function around(P, T, p) { let s = 0; for (let t = 0; t < T.length; t += 3) { const a = T[t] * 3, b = T[t + 1] * 3, c = T[t + 2] * 3, ax = P[a] - p[0], ay = P[a + 1] - p[1], az = P[a + 2] - p[2], bx = P[b] - p[0], by = P[b + 1] - p[1], bz = P[b + 2] - p[2], cx = P[c] - p[0], cy = P[c + 1] - p[1], cz = P[c + 2] - p[2], la = Math.hypot(ax, ay, az), lb = Math.hypot(bx, by, bz), lc = Math.hypot(cx, cy, cz); s += Math.atan2(ax * (by * cz - bz * cy) + ay * (bz * cx - bx * cz) + az * (bx * cy - by * cx), la * lb * lc + (ax * bx + ay * by + az * bz) * lc + (bx * cx + by * cy + bz * cz) * la + (cx * ax + cy * ay + cz * az) * lb); } return s / (2 * Math.PI); }

/* ---- the whole item ---- */
// g: { p, n, uv, idx, joints, weights, lining? }, bones: the joints' names. lining[i] = 1 where a point is on the inside of the cloth.
export function fit(C, g, bones) {
  g = sewn(g); const n = g.p.length / 3, W = shares(g, bones), turn = new Float32Array(n * 9), cutTo = g.skirt ? g.p : g.p.map((v, i) => i % 3 === 1 && v < -2.2 ? -2.2 + (v + 2.2) * .6 : v),   // Roblox's feet are rounder and higher than our square ones: trousers stop above the toes
    p = carry(C, cutTo, W, C.Q, C.P, C.NQ, C.NP, KEEP, new Float32Array(n * 3), turn), N = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const I = inv3(turn.subarray(i * 9, i * 9 + 9)), v = [0, 1, 2].map(r => I[r * 3] * g.n[i * 3] + I[r * 3 + 1] * g.n[i * 3 + 1] + I[r * 3 + 2] * g.n[i * 3 + 2]), s = [0, 1, 2].map(c => I[c * 3] * g.n[i * 3] + I[c * 3 + 1] * g.n[i * 3 + 1] + I[c * 3 + 2] * g.n[i * 3 + 2]), l = Math.hypot(...s) || 1; void v; N.set(s.map(q => q / l), i * 3); }
  if (g.skirt) for (let i = 0; i < n; i++) { const Y = g.p[i * 3 + 1], k = smooth((-.8 - Y) / .4); if (k) p[i * 3 + 1] += (-.585 + (Y + 1) * .896 - p[i * 3 + 1]) * k; }   // a skirt hangs free of the legs: its length goes by the floor
  const lining = g.lining || linings(g), id = welds(g.p); for (let i = 0; i < n; i++) if (id[i] !== i) for (let c = 0; c < 3; c++) p[i * 3 + c] = p[id[i] * 3 + c];
  // nothing goes inside the body: the lining lies just over the skin, the cloth just over the lining
  for (let r = 0; r < 2; r++) { const mv = new Map(); for (let i = 0; i < n; i++) { const x = [p[i * 3], p[i * 3 + 1], p[i * 3 + 2]], o = spot(C, C.P, C.NP, x, W.subarray(i * 5, i * 5 + 5)), need = lining[i] ? GAP : GAP * 2.4; if (o.h < need && o.d < .35) { const k = need - o.h, w = id[i], q = mv.get(w) || [0, 0, 0, 0]; if (k > q[3]) mv.set(w, [o.n[0] * k, o.n[1] * k, o.n[2] * k, k]); } } if (!mv.size) break; for (let i = 0; i < n; i++) { const q = mv.get(id[i]); if (q) for (let c = 0; c < 3; c++) p[i * 3 + c] += q[c]; } }
  const reach = W.slice(); for (let i = 0; i < n; i++) if (W[i * 5] > .5 && p[i * 3 + 1] < -.2) { const k = smooth((-.2 - p[i * 3 + 1]) / .25), l = p[i * 3] > 0 ? 3 : 4; reach[i * 5 + l] = Math.max(reach[i * 5 + l], k); }   // a hem hangs over the thighs
  const outer = envelope(C, p, reach, g.idx, g.skirt);
  // the last few points still outside the cage go just inside it
  for (let r = 0, NO = normals(outer.P, C.T, C.weld); r < 2; r++) { const mv = new Map(); for (let i = 0; i < n; i++) { if (id[i] !== i) continue; const x = [p[i * 3], p[i * 3 + 1], p[i * 3 + 2]]; if (around(outer.P, C.T, x) > .5) continue; const o = spot(C, outer.P, NO, x, reach.subarray(i * 5, i * 5 + 5)); if (o.h > -.01 && o.h < .08) mv.set(i, o.n.map(v => -v * (Math.max(o.h, 0) + .006))); } if (!mv.size) break; for (let i = 0; i < n; i++) { const q = mv.get(id[i]); if (q) for (let c = 0; c < 3; c++) p[i * 3 + c] += q[c]; } }
  // two points that landed on the same spot by chance are moved apart by a hair, or their edges would count as one
  for (let r = 0; r < 3; r++) { const at = new Map(), mv = new Set(); for (let i = 0; i < n; i++) { if (id[i] !== i) continue; const k = [0, 1, 2].map(c => Math.round(p[i * 3 + c] * 1e4)).join(); at.has(k) ? mv.add(i) : at.set(k, i); } if (!mv.size) break; for (let i = 0; i < n; i++) if (mv.has(id[i])) for (let c = 0; c < 3; c++) p[i * 3 + c] += N[id[i] * 3 + c] * 4e-4 * (lining[id[i]] ? -1 : 1); }
  const item = { ...g, p, n: N, bones, W, lining }; return { item, outer };
}
// points sewn together bend together, or a seam opens
function sewn(g) {
  const id = welds(g.p), n = id.length, sum = new Map(); for (let i = 0; i < n; i++) { const m = sum.get(id[i]) || sum.set(id[i], new Map()).get(id[i]); for (let h = i * 4; h < i * 4 + 4; h++) if (g.weights[h]) m.set(g.joints[h], (m.get(g.joints[h]) || 0) + g.weights[h]); }
  const joints = new Uint8Array(n * 4), weights = new Float32Array(n * 4); for (let i = 0; i < n; i++) { const e = [...sum.get(id[i])].sort((a, b) => b[1] - a[1]).slice(0, 4), t = e.reduce((a, q) => a + q[1], 0); e.forEach(([j, w], h) => { joints[i * 4 + h] = j; weights[i * 4 + h] = w / t; }); } return { ...g, joints, weights };
}
export const welds = p => { const at = new Map(), o = new Int32Array(p.length / 3); for (let i = 0; i < o.length; i++) { const k = Math.round(p[i * 3] * 2e4) + ',' + Math.round(p[i * 3 + 1] * 2e4) + ',' + Math.round(p[i * 3 + 2] * 2e4); if (!at.has(k)) at.set(k, i); o[i] = at.get(k); } return o; };
// a point whose shading looks at the body is lining
function linings(g) { const n = g.p.length / 3, o = new Uint8Array(n); for (let i = 0; i < n; i++) { let k = 0, w = 0, c = [0, 0, 0]; for (let h = 0; h < 4; h++) if (g.weights[i * 4 + h] > w) { w = g.weights[i * 4 + h]; k = g.joints[i * 4 + h]; } const l = g.limbOf?.[k] ?? 0; c = l === 1 ? [1.5, 0, 0] : l === 2 ? [-1.5, 0, 0] : l === 3 ? [.5, 0, 0] : l === 4 ? [-.5, 0, 0] : c; const x = g.p[i * 3] - c[0], z = g.p[i * 3 + 2]; o[i] = x * g.n[i * 3] / (l ? 1 : 2) + z * g.n[i * 3 + 2] < -.05 ? 1 : 0; } return o; }
// The outer cage. Every cage point slides straight out, along an evened-out direction, to just past the cloth of its own limb; its neighbours follow softly and
// the rest stays on the body. skirt: the cloth goes round both legs at once, so there the points go out from the middle.
function envelope(C, p, W, idx, skirt) {
  const n = C.n, dir = new Float64Array(C.NP), O = new Float64Array(n), cap = new Float64Array(n).fill(3), tall = new Float64Array(n), m = p.length / 3, one = i => C.weld[i] === i && C.near[i].length;
  for (let r = 0; r < 8; r++) { const d2 = Float64Array.from(dir); for (let i = 0; i < n; i++) if (one(i)) { const s = [0, 1, 2].map(c => dir[i * 3 + c] * 1.2 + C.near[i].reduce((a, k) => a + dir[k * 3 + c], 0) / C.near[i].length), l = Math.hypot(...s) || 1; for (let c = 0; c < 3; c++) d2[i * 3 + c] = s[c] / l; } dir.set(d2); }
  let sleeves = false; for (let i = 0; i < m; i++) if (W[i * 5 + 1] > .5) sleeves = true; const legs = i => [...C.limb[i]].some(l => l > 2), group = l => l > 2 ? 0 : l, low = i => skirt && legs(i) && C.P[i * 3 + 1] < -.3;
  for (let i = 0; i < n; i++) if (one(i) && low(i)) { const x = (C.P[i * 3] / .7) ** 3, z = ((C.P[i * 3 + 2] - .02) / .36) ** 3, l = Math.hypot(x, z) || 1, k = smooth((-.3 - C.P[i * 3 + 1]) / .35), d = [x / l, 0, z / l], s = [0, 1, 2].map(c => dir[i * 3 + c] * (1 - k) + d[c] * k), q = Math.hypot(...s) || 1; for (let c = 0; c < 3; c++) dir[i * 3 + c] = s[c] / q; }
  // two limbs facing each other share the room between them
  for (let i = 0; i < n; i++) { if (!one(i) || low(i)) continue; const o = [0, 1, 2].map(c => C.P[i * 3 + c] + dir[i * 3 + c] * 1e-3), d = [dir[i * 3], dir[i * 3 + 1], dir[i * 3 + 2]]; let h = .5; for (let t = 0; t < C.T.length; t += 3) { const v = [C.T[t], C.T[t + 1], C.T[t + 2]]; if (v.some(k => [...C.limb[k]].some(l => C.limb[i].has(l)))) continue; const x = hitTri(o, d, C.P, v); if (x > 0 && x < h) h = x; } if (h < .5) cap[i] = Math.max(h * (C.limb[i].has(0) && !sleeves ? .9 : .47), .012); }
  // how high the cloth stands over the skin, round each cage point
  for (let i = 0; i < m; i++) { const o = spot(C, C.P, C.NP, [p[i * 3], p[i * 3 + 1], p[i * 3 + 2]], W.subarray(i * 5, i * 5 + 5)); for (const v of o.v) tall[C.weld[v]] = Math.max(tall[C.weld[v]], Math.abs(o.d)); } for (let r = 0; r < 2; r++) { const s = Float64Array.from(tall); for (let i = 0; i < n; i++) if (one(i)) for (const k of C.near[i]) s[i] = Math.max(s[i], tall[k]); tall.set(s); }
  const hit = new Uint8Array(n), byGroup = [[], [], []]; for (let t = 0; t < idx.length; t += 3) for (let l = 0; l < 3; l++) { let ok = true; for (let k = 0; k < 3; k++) { const v = idx[t + k] * 5, w = l ? W[v + l] : W[v] + W[v + 3] + W[v + 4]; if (w < .12) ok = false; } if (ok) byGroup[l].push(idx[t], idx[t + 1], idx[t + 2]); }
  for (let i = 0; i < n; i++) if (one(i) && tall[i] > 0) { const d = [dir[i * 3], dir[i * 3 + 1], dir[i * 3 + 2]], o = [0, 1, 2].map(c => C.P[i * 3 + c] - d[c] * .01), reach = low(i) ? 3 : tall[i] * 1.5 + .05; let far = 0; for (const g of new Set([...C.limb[i]].map(group))) { const T = byGroup[g]; for (let t = 0; t < T.length; t += 3) { const x = hitTri(o, d, p, [T[t], T[t + 1], T[t + 2]]); if (x > far && x < reach) far = x; } } if (far) { O[i] = Math.min(cap[i], far - .01 + GAP); hit[i] = 1; } }
  const G = new Float64Array(n * 3), base = Float64Array.from(C.P);
  // under a skirt the two legs of the cage meet in the middle and overlap a little, so there is no gap between them
  if (skirt) for (let i = 0; i < n; i++) { const x = C.P[i * 3], y = C.P[i * 3 + 1], s = C.limb[i].has(3) ? 1 : C.limb[i].has(4) ? -1 : 0, k = s && !C.limb[i].has(0) ? smooth((-.5 - y) / .25) : 0; if (k && x * s < .36) base[i * 3] = x + (s * ((x * s) * 1.22 - .08) - x) * k; }
  const place = () => { for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) G[i * 3 + k] = base[i * 3 + k] + dir[C.weld[i] * 3 + k] * O[C.weld[i]]; };
  const soften = r => { for (let q = 0; q < r; q++) { const s = Float64Array.from(O); for (let i = 0; i < n; i++) if (one(i)) { const a = C.near[i].reduce((t, k) => t + O[k], 0) / C.near[i].length, by = C.near[i].filter(k => hit[k]).length; if (hit[i]) s[i] = Math.min(cap[i], Math.max(O[i], O[i] * .5 + a * .5)); else if (by) s[i] = Math.min(cap[i], a * (by > 1 ? .9 : .5)); } O.set(s); } }; soften(3); place(); let left = 0;
  for (let r = 0; r < 14; r++) {
    const add = new Float64Array(n), N = normals(G, C.T, C.weld); left = 0;
    for (let i = 0; i < m; i++) { const o = spot(C, G, N, [p[i * 3], p[i * 3 + 1], p[i * 3 + 2]], W.subarray(i * 5, i * 5 + 5)), need = o.h + GAP * .5; if (need <= 0 || around(G, C.T, [p[i * 3], p[i * 3 + 1], p[i * 3 + 2]]) > .5) continue; left++; for (let k = 0; k < 3; k++) { const v = C.weld[o.v[k]], a = o.s[k]; if (a < .05) continue; add[v] = Math.max(add[v], Math.min(need, .06 + need * .3) * Math.min(1, .3 + a)); hit[v] = 1; } }
    if (!left) break; for (let i = 0; i < n; i++) O[i] = Math.min(cap[i], low(i) ? 3 : tall[i] * 1.35 + .06, O[i] + add[i]); soften(1); place();
  }
  // wide hems with deep waves: a little more room all round until the cloth fits
  for (let r = 0; skirt && left > 4 && r < 6; r++) { for (let i = 0; i < n; i++) if (low(i)) O[i] *= 1.05; place(); const N = normals(G, C.T, C.weld); left = 0; for (let i = 0; i < m; i++) if (p[i * 3 + 1] < -.3 && around(G, C.T, [p[i * 3], p[i * 3 + 1], p[i * 3 + 2]]) < .5) left++; void N; }
  return { P: Float32Array.from(G), left, moved: O.reduce((a, v) => a + (v > 1e-6), 0), most: Math.max(...O) };
}
function hitTri(o, d, P, v) { const A = v.map(i => [P[i * 3], P[i * 3 + 1], P[i * 3 + 2]]), e1 = A[1].map((x, i) => x - A[0][i]), e2 = A[2].map((x, i) => x - A[0][i]), h = [d[1] * e2[2] - d[2] * e2[1], d[2] * e2[0] - d[0] * e2[2], d[0] * e2[1] - d[1] * e2[0]], a = e1[0] * h[0] + e1[1] * h[1] + e1[2] * h[2]; if (Math.abs(a) < 1e-12) return -1; const s = o.map((x, i) => x - A[0][i]), u = (s[0] * h[0] + s[1] * h[1] + s[2] * h[2]) / a; if (u < 0 || u > 1) return -1; const q = [s[1] * e1[2] - s[2] * e1[1], s[2] * e1[0] - s[0] * e1[2], s[0] * e1[1] - s[1] * e1[0]], w = (d[0] * q[0] + d[1] * q[1] + d[2] * q[2]) / a; if (w < 0 || u + w > 1) return -1; return (e2[0] * q[0] + e2[1] * q[1] + e2[2] * q[2]) / a; }

/* ---- every one of Roblox's published limits that a script can check ---- */
export function check(C, { item: g, outer }) {
  const n = g.p.length / 3, id = welds(g.p), edges = new Map(), rows = [], ok = (rule, value, good) => rows.push({ rule, value, ok: !!good }); let none = 0, flat = 0, volume = 0;
  for (let t = 0; t < g.idx.length; t += 3) { const f = [g.idx[t], g.idx[t + 1], g.idx[t + 2]], w = f.map(i => id[i]), P = f.map(i => [g.p[i * 3], g.p[i * 3 + 1], g.p[i * 3 + 2]]), u = P[1].map((v, k) => v - P[0][k]), v = P[2].map((q, k) => q - P[0][k]), x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], U = f.map(i => [g.uv[i * 2], g.uv[i * 2 + 1]]);
    if (Math.hypot(...x) < 1e-7) none++; if (Math.abs((U[1][0] - U[0][0]) * (U[2][1] - U[0][1]) - (U[2][0] - U[0][0]) * (U[1][1] - U[0][1])) < 1e-11) flat++; volume += (P[0][0] * x[0] + P[0][1] * x[1] + P[0][2] * x[2]) / 6; for (let k = 0; k < 3; k++) { const a = w[k], b = w[(k + 1) % 3], q = a < b ? a * n + b : b * n + a, e = edges.get(q) || [0, 0]; e[a < b ? 0 : 1]++; edges.set(q, e); } }
  let open = 0, crowded = 0; for (const [a, b] of edges.values()) { if (a !== b) open++; if (a + b > 2) crowded++; }
  const lo = [9, 9, 9], hi = [-9, -9, -9]; g.p.forEach((v, i) => { lo[i % 3] = Math.min(lo[i % 3], v); hi[i % 3] = Math.max(hi[i % 3], v); }); const size = hi.map((v, i) => +(v - lo[i]).toFixed(2)); let many = 0, off = 0; for (let i = 0; i < n; i++) { let k = 0, s = 0; for (let h = 0; h < 4; h++) { const w = g.weights[i * 4 + h]; if (w > 0) k++; s += w; } many = Math.max(many, k); if (Math.abs(s - 1) > .01) off++; }
  let out = 0, inside = 0; for (let i = 0; i < n; i++) { if (id[i] !== i) continue; const p = [g.p[i * 3], g.p[i * 3 + 1], g.p[i * 3 + 2]]; if (around(outer.P, C.T, p) < .5) out++; if (around(C.P, C.T, p) > .5) inside++; }
  const tris = g.idx.length / 3; ok('triangles', tris, tris <= LIMITS.triangles); ok('closed, no open edges', open, !open); ok('edges with more than two faces', crowded, !crowded); ok('faces look outward', +volume.toFixed(3), volume > 0); ok('faces with no area', none, !none); ok('faces with no texture', flat, !flat); ok('size in studs', size.join(' x '), size.every(v => v <= LIMITS.studs)); ok('joints on a point', many, many <= LIMITS.joints); ok('weights that do not add up', off, !off);
  ok('points outside the outer cage', out, out <= n * .004); ok('points inside the inner cage', inside, inside <= n * .035); ok('texture points on the picture', 1, g.uv.every(v => v >= 0 && v <= 1)); return rows;
}
// shading directions for the normal map, which has up as green, as glTF wants it
export function frames({ p, n, uv, idx }) {
  const T = new Float32Array(p.length), B = new Float32Array(p.length), o = new Float32Array(p.length / 3 * 4);
  for (let t = 0; t < idx.length; t += 3) { const [i, j, k] = [idx[t], idx[t + 1], idx[t + 2]], a = uv[j * 2] - uv[i * 2], b = uv[i * 2 + 1] - uv[j * 2 + 1], c = uv[k * 2] - uv[i * 2], d = uv[i * 2 + 1] - uv[k * 2 + 1], s = Math.sign(a * d - b * c); for (let q = 0; q < 3; q++) { const e = p[j * 3 + q] - p[i * 3 + q], f = p[k * 3 + q] - p[i * 3 + q], x = (e * d - f * b) * s, y = (f * a - e * c) * s; for (const v of [i, j, k]) { T[v * 3 + q] += x; B[v * 3 + q] += y; } } }
  for (let i = 0; i < p.length; i += 3) { const N = [n[i], n[i + 1], n[i + 2]], d = N[0] * T[i] + N[1] * T[i + 1] + N[2] * T[i + 2]; let x = [T[i] - N[0] * d, T[i + 1] - N[1] * d, T[i + 2] - N[2] * d], l = Math.hypot(...x); if (l < 1e-8) { x = Math.abs(N[0]) < .9 ? [0, N[2], -N[1]] : [-N[2], 0, N[0]]; l = Math.hypot(...x) || 1; } x = x.map(v => v / l); const y = [N[1] * x[2] - N[2] * x[1], N[2] * x[0] - N[0] * x[2], N[0] * x[1] - N[1] * x[0]]; o.set([...x, y[0] * B[i] + y[1] * B[i + 1] + y[2] * B[i + 2] < 0 ? -1 : 1], i / 3 * 4); }
  return o;
}

/* ---- the file ---- */
const UP = { UpperTorso: 'LowerTorso', Head: 'UpperTorso' }; for (const s of ['Left', 'Right']) Object.assign(UP, { [s + 'UpperArm']: 'UpperTorso', [s + 'LowerArm']: s + 'UpperArm', [s + 'Hand']: s + 'LowerArm', [s + 'UpperLeg']: 'LowerTorso', [s + 'LowerLeg']: s + 'UpperLeg', [s + 'Foot']: s + 'LowerLeg' });
export const JOINTS = ['LowerTorso', 'UpperTorso', 'Head', ...['Left', 'Right'].flatMap(s => ['UpperArm', 'LowerArm', 'Hand', 'UpperLeg', 'LowerLeg', 'Foot'].map(k => s + k))];
export function glb(C, name, { item: g, outer }, tex, tangent) {
  const J = C.j.J, root = J.LowerTorso, views = [], acc = [], parts = []; let size = 0;
  const view = (a, target) => { const b = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); size = size + 3 & ~3; views.push({ buffer: 0, byteOffset: size, byteLength: b.length, ...(target ? { target } : {}) }); parts.push([size, b]); size += b.length; return views.length - 1; };
  const K = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 }, attr = (a, type, target = 34962, box) => { const o = { bufferView: view(a, target), componentType: a instanceof Uint8Array ? 5121 : a instanceof Uint16Array ? 5123 : a instanceof Uint32Array ? 5125 : 5126, count: a.length / K[type], type }; if (box) { o.min = [1e9, 1e9, 1e9]; o.max = [-1e9, -1e9, -1e9]; a.forEach((v, i) => { o.min[i % 3] = Math.min(o.min[i % 3], v); o.max[i % 3] = Math.max(o.max[i % 3], v); }); } acc.push(o); return acc.length - 1; };
  const shift = p => { const o = new Float32Array(p.length); for (let i = 0; i < p.length; i++) o[i] = p[i] - root[i % 3]; return o; }, ids = a => attr(a, 'SCALAR', 34963), nodes = [], meshes = [], node = o => nodes.push(o) - 1, small = (a, n) => n < 65536 ? Uint16Array.from(a) : Uint32Array.from(a);
  const at = {}; JOINTS.forEach(b => { at[b] = node({ name: b, translation: J[b].map((v, i) => v - (UP[b] ? J[UP[b]] : root)[i]) }); }); JOINTS.forEach(b => { if (UP[b]) (nodes[at[UP[b]]].children ??= []).push(at[b]); });
  const hrn = node({ name: 'HumanoidRootNode', children: [at.LowerTorso] }), rootN = node({ name: 'Root', children: [hrn] });
  const inv = new Float32Array(JOINTS.length * 16); JOINTS.forEach((b, i) => inv.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, ...J[b].map((v, k) => root[k] - v), 1], i * 16));
  const jn = new Uint8Array(g.joints.length), wt = new Float32Array(g.weights.length); for (let i = 0; i < jn.length; i += 4) { let s = 0; for (let h = 0; h < 4; h++) { const w = g.weights[i + h] > .004 ? g.weights[i + h] : 0; wt[i + h] = w; jn[i + h] = w ? JOINTS.indexOf(g.bones[g.joints[i + h]]) : 0; s += w; } for (let h = 0; h < 4; h++) wt[i + h] /= s; }
  const images = [], textures = [], pic = (k, b) => { images.push({ name: name + '_' + k, mimeType: 'image/png', bufferView: view(b) }); return { index: textures.push({ source: images.length - 1, sampler: 0 }) - 1 }; };
  const material = tex ? { name: name + '_Material', pbrMetallicRoughness: { baseColorTexture: pic('ALB', tex.color), metallicFactor: tex.orm ? 1 : 0, roughnessFactor: tex.orm ? 1 : .9, ...(tex.orm ? { metallicRoughnessTexture: pic('ORM', tex.orm) } : {}) }, ...(tex.normal ? { normalTexture: pic('NOR', tex.normal) } : {}) } : { name: name + '_Material' };
  const at0 = { POSITION: attr(shift(g.p), 'VEC3', 34962, true), NORMAL: attr(Float32Array.from(g.n), 'VEC3'), TEXCOORD_0: attr(Float32Array.from(g.uv), 'VEC2'), JOINTS_0: attr(jn, 'VEC4'), WEIGHTS_0: attr(wt, 'VEC4') }; if (tangent) at0.TANGENT = attr(tangent, 'VEC4');
  meshes.push({ name, primitives: [{ attributes: at0, indices: ids(small(g.idx, g.p.length / 3)), material: 0 }] }); const main = node({ name, mesh: 0, skin: 0 });
  // the cages: one point for each corner that has its own UV, in Roblox's order
  const corner = new Map(), src = [], uv = [], tri = []; C.j.F.forEach((f, k) => { const c = f.map((v, i) => { const u = C.j.uv[k][i * 2], w = C.j.uv[k][i * 2 + 1], q = v + '|' + u + '|' + w; if (!corner.has(q)) { corner.set(q, src.length); src.push(v); uv.push(u, 1 - w); } return corner.get(q); }); for (let i = 1; i < c.length - 1; i++) tri.push(c[0], c[i], c[i + 1]); });
  const cuv = attr(Float32Array.from(uv), 'VEC2'), cidx = ids(small(tri, src.length)), cages = [['_InnerCage', C.P], ['_OuterCage', outer.P]].map(([k, P]) => { const p = new Float32Array(src.length * 3), N = normals(P, C.T, C.weld), q = new Float32Array(p.length); src.forEach((v, i) => { for (let c = 0; c < 3; c++) { p[i * 3 + c] = P[v * 3 + c] - root[c]; q[i * 3 + c] = N[v * 3 + c]; } }); meshes.push({ name: name + k, primitives: [{ attributes: { POSITION: attr(p, 'VEC3', 34962, true), NORMAL: attr(q, 'VEC3'), TEXCOORD_0: cuv }, indices: cidx }] }); return node({ name: name + k, mesh: meshes.length - 1 }); });
  const arms = node({ name: 'Armature', children: [rootN, main, ...cages] });
  const json = { asset: { version: '2.0', generator: 'Grug Digital', extras: { units: '1 unit = 1 stud. Y up, front +Z.' } }, scene: 0, scenes: [{ name, nodes: [arms] }], nodes, meshes, materials: [material], skins: [{ name: 'R15', skeleton: rootN, joints: JOINTS.map(b => at[b]), inverseBindMatrices: attr(inv, 'MAT4', null) }], ...(images.length ? { images, textures, samplers: [{ magFilter: 9729, minFilter: 9987, wrapS: 10497, wrapT: 10497 }] } : {}), accessors: acc, bufferViews: views, buffers: [{ byteLength: size + 3 & ~3 }] };
  let head = new TextEncoder().encode(JSON.stringify(json)); const pad = (4 - head.length % 4) % 4, total = 12 + 8 + head.length + pad + 8 + json.buffers[0].byteLength, out = new Uint8Array(total), dv = new DataView(out.buffer);
  dv.setUint32(0, 0x46546C67, true); dv.setUint32(4, 2, true); dv.setUint32(8, total, true); dv.setUint32(12, head.length + pad, true); dv.setUint32(16, 0x4E4F534A, true); out.set(head, 20); out.fill(32, 20 + head.length, 20 + head.length + pad); const b = 20 + head.length + pad; dv.setUint32(b, json.buffers[0].byteLength, true); dv.setUint32(b + 4, 0x004E4942, true); for (const [o, a] of parts) out.set(a, b + 8 + o); return out;
}
