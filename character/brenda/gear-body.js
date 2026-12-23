/* What the accessories know about her body: measured from whatever she has on, sliders and Roxy's 3D clothes included.
   Everything in U (a third of a metre, so a piece here is modelled at the size of the pieces on her head), in her rest pose:
   x to her left, y up, z forward.

   measure() → S, kept until her shape or her clothes change:
     .front .back .top .left .right   depth maps of her body with what she wears next to it (a top, trousers; not a jacket)
     .sdf(p) → [distance, nx, ny, nz] how far a point is from her, minus inside, and which way is out
     .jacket(p, out, r)               is this spot under her jacket?
     .outer(x, y)                     the front with the jacket too
     .over() .skin()                  the same of her with her jacket buttoned in, or of her bare neck
     .weights(p, ok)                  the bones that carry the skin nearest to p
   drape() and collar() lay a chain and a band on what measure() gives. */
import { DepthMap } from './gear-fit.js';
import { TAU, PI, cl, mix, add, sub, mul, dot, cross, len, norm } from './gear-kit.js';
export const U = 0.333;
const BOX = [-0.72, 3.06, -0.6, 0.72, 4.74, 1.02], VS = 0.03;

export function makeBody(ctx) {
  const { THREE, body, root, morphed } = ctx, G = body.geometry, NV = G.attributes.position.count, UV1 = G.attributes.uv1 || G.attributes.uv2, SI = G.attributes.skinIndex, SW = G.attributes.skinWeight, bones = body.skeleton.bones, names = bones.map(b => b.name), clear = ((ctx.CLEAR_X || 530) - 2) / (ctx.AW || 540), ARM = /arm|hand/i, v = new THREE.Vector3();
  const domOf = (si, sw, i) => { let b = 0, j = 0; for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (w > b) { b = w; j = si.getComponent(i, k); } } return j; };
  const keep = new Uint8Array(NV); for (let i = 0; i < NV; i++) keep[i] = (!UV1 || UV1.getX(i) < clear) && !ARM.test(names[domOf(SI, SW, i)]) ? 1 : 0;
  let panel = null; root.traverse(o => { if (!panel && o.isSkinnedMesh && o !== body && o.material === body.material) panel = o; });
  const rest = n => { const b = bones.indexOf(ctx.B(n)); if (b < 0) return null; const m = body.skeleton.boneInverses[b].clone().invert(); return new THREE.Vector3().setFromMatrixPosition(m).toArray().map(q => q / U); };
  const garments = () => { const M = ctx.roxy && ctx.roxy() && ctx.roxy().mesh, out = {}; if (M) for (const k of ['top', 'jacket', 'bottom']) if (M[k] && M[k].visible) out[k] = M[k]; return out; };
  // cheap: asked every frame
  const key = () => { const g = garments(); let k = panel && panel.visible ? 'p' : ''; for (const s in g) k += s + (g[s].userData.g && (g[s].userData.g.name || g[s].userData.g)) + g[s].geometry.id + '.' + g[s].geometry.attributes.position.version; for (const q of body.morphTargetInfluences) k += '|' + (q ? q.toFixed(3) : ''); return k; };

  function gather() {
    const P = new Float32Array(NV * 3); for (let i = 0; i < NV; i++) { morphed(body, i, v); P[i * 3] = v.x / U; P[i * 3 + 1] = v.y / U; P[i * 3 + 2] = v.z / U; }
    const I = G.index.array, idx = []; for (let t = 0; t < I.length; t += 3) if (keep[I[t]] && keep[I[t + 1]] && keep[I[t + 2]]) idx.push(I[t], I[t + 1], I[t + 2]);
    const sets = [{ p: P, idx }], jk = [], jkAll = [];
    if (panel && panel.visible) { const g = panel.geometry, n = g.attributes.position.count, p = new Float32Array(n * 3), M = new THREE.Matrix4().copy(body.matrixWorld).invert().multiply(panel.matrixWorld); for (let i = 0; i < n; i++) { morphed(panel, i, v).applyMatrix4(M); p[i * 3] = v.x / U; p[i * 3 + 1] = v.y / U; p[i * 3 + 2] = v.z / U; } sets.push({ p, idx: g.index ? Array.from(g.index.array) : Array.from({ length: n }, (_, i) => i) }); }
    const g = garments(); for (const k in g) { const q = g[k].geometry, A = q.attributes.position, n = A.count, p = new Float32Array(n * 3), si = q.attributes.skinIndex, sw = q.attributes.skinWeight, ok = new Uint8Array(n); for (let i = 0; i < n; i++) { p[i * 3] = A.getX(i) / U; p[i * 3 + 1] = A.getY(i) / U; p[i * 3 + 2] = A.getZ(i) / U; ok[i] = ARM.test(names[domOf(si, sw, i)]) ? 0 : 1; }
      const J = q.index ? q.index.array : Array.from({ length: n }, (_, i) => i), id = []; for (let t = 0; t < J.length; t += 3) if (ok[J[t]] && ok[J[t + 1]] && ok[J[t + 2]]) id.push(J[t], J[t + 1], J[t + 2]); (k === 'jacket' ? jk : sets).push({ p, idx: id }); if (k === 'jacket') jkAll.push({ p, idx: J }); }
    return { P, sets, jk, jkAll };
  }

  let S = null, was = null;
  function measure() {
    const k = key(); if (S && was === k) return S; was = k; const { P, sets, jk, jkAll } = gather(), cy = C[1], weights = nearest(P), J = jk.length ? { front: new DepthMap(jkAll, F.front, R, st), top: new DepthMap(jkAll, F.top, 1, st), back: new DepthMap(jkAll, F.back, R, st) } : null;
    const base = { key: k, P, rest, weights }, once = f => { let v; return () => v || (v = f()); };
    S = Object.assign(seen(sets), base, { jacket: J ? (p, n, r = 0) => (n[2] > 0.35 && J.front.at(p[0], p[1] - cy) > p[2] - r) || (n[1] > 0.35 && J.top.at(p[0], -p[2]) > p[1] - r) || (n[2] < -0.35 && J.back.at(-p[0], p[1] - cy) > -p[2] - r) : () => false });
    S.outer = J ? (x, y, d) => Math.max(S.front(x, y, d), J.front.at(x, y - cy, d)) : S.front;
    S.over = J ? once(() => { const o = Object.assign(seen(sets.concat(jk)), base, { jacket: () => false }); o.outer = o.front; o.over = () => o; o.skin = S.skin; return o; }) : () => S;
    S.skin = once(() => { const o = Object.assign(seen(sets.slice(0, 1)), base, { jacket: () => false }); o.outer = o.front; return o; }); return S;
  }
  const C = [0, (BOX[1] + BOX[4]) / 2, 0], R = 1.45, st = 0.0145, F = { front: { o: C, x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] }, back: { o: C, x: [-1, 0, 0], y: [0, 1, 0], z: [0, 0, -1] }, left: { o: C, x: [0, 0, -1], y: [0, 1, 0], z: [1, 0, 0] }, right: { o: C, x: [0, 0, 1], y: [0, 1, 0], z: [-1, 0, 0] }, top: { o: [0, 0, 0], x: [1, 0, 0], y: [0, 0, -1], z: [0, 1, 0] } };
  // some of her layers, seen from five sides
  function seen(sets) {
    const m = {}, cy = C[1]; for (const n in F) m[n] = new DepthMap(sets, F[n], n === 'top' ? 1 : R, st);
    // how deep a point is inside what is seen of her
    const deep = p => { const [x, y, z] = p, a = m.front.at(x, y - cy) - z; if (a < 0) return a; const b = m.back.at(-x, y - cy) + z; if (b < 0) return b; return Math.min(a, b, m.left.at(-z, y - cy) - x, m.right.at(z, y - cy) + x, m.top.at(x, -z) - y); };
    let field = null; return { front: (x, y, d) => m.front.at(x, y - cy, d), back: (x, y, d) => -m.back.at(-x, y - cy, d === undefined ? d : -d), top: (x, z, d) => m.top.at(x, -z, d), deep, sdf: p => (field || (field = distance(sets, deep)))(p) };
  }
  // a grid of distances: her surface sampled, only what is on the outside kept, one sample a cell, each telling the cells around it
  function distance(sets, deep) {
    const n = [0, 1, 2].map(k => Math.round((BOX[k + 3] - BOX[k]) / VS) + 1), [NX, NY, NZ] = n, N = NX * NY * NZ, ox = BOX[0], oy = BOX[1], oz = BOX[2], near = new Float32Array(N * 3), D = new Float32Array(N).fill(1e9), id = (i, j, k) => (k * NY + j) * NX + i;
    const smp = VS * 0.7; for (const { p, idx } of sets) for (let t = 0; t < idx.length; t += 3) { const a = idx[t] * 3, b = idx[t + 1] * 3, c = idx[t + 2] * 3; if (Math.max(p[a + 1], p[b + 1], p[c + 1]) < oy || Math.min(p[a + 1], p[b + 1], p[c + 1]) > BOX[4]) continue;
      const L = Math.max(Math.hypot(p[a] - p[b], p[a + 1] - p[b + 1], p[a + 2] - p[b + 2]), Math.hypot(p[c] - p[b], p[c + 1] - p[b + 1], p[c + 2] - p[b + 2]), Math.hypot(p[a] - p[c], p[a + 1] - p[c + 1], p[a + 2] - p[c + 2])), m = Math.min(40, Math.max(1, Math.ceil(L / smp)));
      for (let i = 0; i <= m; i++) for (let j = 0; j <= m - i; j++) { const e = i / m, f = j / m, g = 1 - e - f, q = [p[a] * e + p[b] * f + p[c] * g, p[a + 1] * e + p[b + 1] * f + p[c + 1] * g, p[a + 2] * e + p[b + 2] * f + p[c + 2] * g]; if (deep(q) > 0.03) continue;
        const I = Math.round((q[0] - ox) / VS), J = Math.round((q[1] - oy) / VS), K = Math.round((q[2] - oz) / VS); if (I < 0 || J < 0 || K < 0 || I >= NX || J >= NY || K >= NZ) continue; const h = id(I, J, K), d = Math.hypot(ox + I * VS - q[0], oy + J * VS - q[1], oz + K * VS - q[2]); if (d < D[h]) { D[h] = d; near[h * 3] = q[0]; near[h * 3 + 1] = q[1]; near[h * 3 + 2] = q[2]; } } }
    // only near her: further than FAR it doesn't matter how far
    const FAR = 4; const list = []; for (let h = 0; h < N; h++) if (D[h] < 1e8) list.push(h); const src = near.slice(), E = new Float32Array(N).fill(1e9);
    for (const h of list) { const X = src[h * 3], Y = src[h * 3 + 1], Z = src[h * 3 + 2], i0 = h % NX, j0 = ((h - i0) / NX) % NY, k0 = Math.floor(h / (NX * NY)); for (let k = Math.max(0, k0 - FAR), k1 = Math.min(NZ - 1, k0 + FAR); k <= k1; k++) { const z = oz + k * VS - Z; for (let j = Math.max(0, j0 - FAR), j1 = Math.min(NY - 1, j0 + FAR); j <= j1; j++) { const y = oy + j * VS - Y, q = z * z + y * y; let e = (k * NY + j) * NX + Math.max(0, i0 - FAR); for (let i = Math.max(0, i0 - FAR), i1 = Math.min(NX - 1, i0 + FAR); i <= i1; i++, e++) { const x = ox + i * VS - X, d = q + x * x; if (d < E[e]) E[e] = d; } } } }
    for (let k = 0, h = 0; k < NZ; k++) for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++, h++) { const d = E[h] < 1e8 ? Math.min(Math.sqrt(E[h]), FAR * VS) : FAR * VS; D[h] = deep([ox + i * VS, oy + j * VS, oz + k * VS]) > 0 ? -d : d; }
    const at = (x, y, z) => { const X = cl((x - ox) / VS, 0, NX - 1.001), Y = cl((y - oy) / VS, 0, NY - 1.001), Z = cl((z - oz) / VS, 0, NZ - 1.001), i = X | 0, j = Y | 0, k = Z | 0, a = X - i, b = Y - j, c = Z - k, h = (k * NY + j) * NX + i, u = NX, w = NX * NY; return ((D[h] * (1 - a) + D[h + 1] * a) * (1 - b) + (D[h + u] * (1 - a) + D[h + u + 1] * a) * b) * (1 - c) + ((D[h + w] * (1 - a) + D[h + w + 1] * a) * (1 - b) + (D[h + w + u] * (1 - a) + D[h + w + u + 1] * a) * b) * c; };
    const e = VS * 0.7; return p => { const [x, y, z] = p, d = at(x, y, z), g = norm([at(x + e, y, z) - at(x - e, y, z), at(x, y + e, z) - at(x, y - e, z), at(x, y, z + e) - at(x, y, z - e)]); return [d, g[0], g[1], g[2]]; };
  }
  function nearest(P) {
    const C = 0.12, cells = new Map(), kk = (a, b, c) => (a + 512) + (b + 512) * 1024 + (c + 512) * 1048576; for (let i = 0; i < NV; i++) { if (!keep[i]) continue; const k = kk(Math.floor(P[i * 3] / C), Math.floor(P[i * 3 + 1] / C), Math.floor(P[i * 3 + 2] / C)); let a = cells.get(k); if (!a) cells.set(k, a = []); a.push(i); }
    return (p, ok = n => !ARM.test(n) && !/leg|foot|toes|head|hips|booty/i.test(n), K = 6) => { const c = p.map(q => Math.floor(q / C)), F = []; for (let r = 1; r <= 6 && F.length < K; r++) { F.length = 0; for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) for (let e = -r; e <= r; e++) { const L = cells.get(kk(c[0] + a, c[1] + b, c[2] + e)); if (L) for (const i of L) F.push([Math.hypot(P[i * 3] - p[0], P[i * 3 + 1] - p[1], P[i * 3 + 2] - p[2]), i]); } } F.sort((a, b) => a[0] - b[0]);
      const acc = new Map(); let n = 0; for (const [d, i] of F) { if (n >= K) break; let used = false; for (let k = 0; k < 4; k++) { const w = SW.getComponent(i, k); if (!w) continue; const j = SI.getComponent(i, k); if (!ok(names[j])) continue; acc.set(j, (acc.get(j) || 0) + w / (d + 0.03) ** 2); used = true; } if (used) n++; }
      const L = [...acc.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4), s = L.reduce((t, e) => t + e[1], 0) || 1; return L.length ? L.map(([j, w]) => [j, w / s]) : [[bones.indexOf(ctx.B('chest')), 1]]; };
  }
  return { measure, key, rest, names, bones, drop: () => { was = null; } };
}

// ---------- a chain let go round her neck: it falls until it lies on her ----------
// length: all the way round. r: how far its middle stays off her. Even points, the first at the front, round over her left
export function drape(S, length, r, { n = 72, steps = 420, wide = 0.4 } = {}) {
  const neck = S.rest('neck'), L = length / n, P = [], V = []; const R = length / TAU, cz = 0.02;
  for (let i = 0; i < n; i++) { const a = i / n * TAU; P.push([Math.sin(a) * R, neck[1] + 0.02 + 0.10 * (1 - Math.cos(a)) * 0.5, cz + Math.cos(a) * R + R * 0.45]); V.push([0, 0, 0]); }
  const nape = S.back(0, neck[1] + 0.12, -0.2) - r - 0.03, push = p => { const [d, x, y, z] = S.sdf(p); if (d < r) { const k = Math.min(r - d, 0.06); p[0] += x * k; p[1] += y * k; p[2] += z * k; return true; } return false; };
  for (let s = 0; s < steps; s++) { const g = -0.0016;
    for (let i = 0; i < n; i++) { const p = P[i], v = V[i], o = p.slice(); v[1] += g; for (let k = 0; k < 3; k++) p[k] += v[k] = v[k] * 0.93; v.o = o; }
    for (let it = 0; it < 10; it++) { for (let q = 0; q < 2; q++) for (let i = q; i < n; i += 2) { const a = P[i], b = P[(i + 1) % n], d = sub(b, a), l = len(d) || 1e-6, e = (l - L) / l * 0.5; for (let k = 0; k < 3; k++) { a[k] += d[k] * e; b[k] -= d[k] * e; } } if (it % 3 === 2) for (const p of P) push(p); }
    for (const p of P) if (p[2] < nape) p[2] = nape;   // nor down her back
    for (const p of P) if (p[1] > neck[1] - 0.12 && Math.abs(p[0]) > wide) p[0] = Math.sign(p[0]) * wide;   // it stays by her neck, it doesn't slip off a shoulder
    for (let i = 0; i <= n / 2; i++) { const a = P[i], b = P[(n - i) % n]; const x = i === 0 || i === n / 2 ? 0 : (a[0] - b[0]) / 2, y = (a[1] + b[1]) / 2, z = (a[2] + b[2]) / 2; a[0] = x; b[0] = -x; a[1] = b[1] = y; a[2] = b[2] = z; }
    for (let i = 0; i < n; i++) { const p = P[i], v = V[i]; for (let k = 0; k < 3; k++) v[k] = cl(p[k] - v.o[k], -0.03, 0.03); }
  }
  for (let k = 0; k < 3; k++) for (const p of P) push(p); return P;
}
// a band round her neck: in a plane leaning forward a little, as tight as its thickness lets it, no hollows
export function collar(S, up, r, { n = 64, lean = 0.2 } = {}) {
  const N = S.rest('neck'), c = [0, N[1] + up, 0.02], e = [0, -Math.sin(lean), Math.cos(lean)], zF = S.front(0, c[1], 0.2), zB = S.back(0, c[1], -0.2); c[2] = (zF + zB) / 2; const R = [];
  for (let i = 0; i < n; i++) { const a = i / n * TAU, d = add(mul([1, 0, 0], Math.sin(a)), e, Math.cos(a)); let t = 0.1; for (let k = 0; k < 60; k++) { const q = S.sdf(add(c, d, t))[0]; if (q >= r && q > 0) break; t += Math.max(0.004, (r - q) * 0.6); if (t > 0.7) break; } R.push(t); }
  let M = R.map((_, i) => Math.max(R[i], R[(n - i) % n])); for (let p = 0; p < 6; p++) M = M.map((q, i) => Math.max(q, (M[(i + 1) % n] + M[(i + n - 1) % n]) / 2)); for (let p = 0; p < 3; p++) M = M.map((q, i) => (q * 2 + M[(i + 1) % n] + M[(i + n - 1) % n]) / 4);
  return { P: M.map((t, i) => { const a = i / n * TAU; return add(add(c, [1, 0, 0], Math.sin(a) * t), e, Math.cos(a) * t); }), c, n: [0, Math.cos(lean), Math.sin(lean)] };
}
