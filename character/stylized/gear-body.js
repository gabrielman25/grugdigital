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
export let U = 0.333;     // on him (man.js) it grows with him: his neck is always as many U from the floor as hers
const BOX = [-0.72, 3.06, -0.6, 0.72, 4.74, 1.02], VS = 0.03;

export function makeBody(ctx) {
  const { THREE, body, root, morphed } = ctx, G = body.geometry, NV = G.attributes.position.count, UV1 = G.attributes.uv1 || G.attributes.uv2, SI = G.attributes.skinIndex, SW = G.attributes.skinWeight, bones = body.skeleton.bones, names = bones.map(b => b.name), clear = ((ctx.CLEAR_X || 530) - 2) / (ctx.AW || 540), ARM = /arm|hand/i, v = new THREE.Vector3();
  const domOf = (si, sw, i) => { let b = 0, j = 0; for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (w > b) { b = w; j = si.getComponent(i, k); } } return j; };
  const man = body.userData.man, mine = i => !man || man.mine(i);
  const dom = i => mine(i) ? names[domOf(SI, SW, i)] : '', keep = new Uint8Array(NV), skin = new Uint8Array(NV); for (let i = 0; i < NV; i++) { skin[i] = !UV1 || UV1.getX(i) < clear ? 1 : 0; keep[i] = skin[i] && !ARM.test(names[domOf(SI, SW, i)]) ? 1 : 0; }
  let panel = null; root.traverse(o => { if (!panel && o.isSkinnedMesh && o !== body && o.material === body.material) panel = o; });
  const rest = n => { const b = bones.indexOf(ctx.B(n)); if (b < 0) return null; const m = body.skeleton.boneInverses[b].clone().invert(); return new THREE.Vector3().setFromMatrixPosition(m).toArray().map(q => q / U); };
  const garments = () => { const M = ctx.roxy && ctx.roxy() && ctx.roxy().mesh, out = {}; if (M) for (const k of ['top', 'jacket', 'bottom']) if (M[k] && M[k].visible) out[k] = M[k]; return out; };
  // the bell sleeves of her painted tops (clothes.js): cones of their own on her forearms
  const bells = () => { const out = {}; for (const o of body.parent.children) if (o.isSkinnedMesh && o.visible && o.userData.outline && o.geometry.attributes.skinIndex) { const n = names[o.geometry.attributes.skinIndex.getX(0)]; if (/^lower_arm/.test(n)) out['bell' + n.slice(-1)] = o; } return out; };
  // wide trouser legs: a tube of their own that wip.js widens as it draws it (flareShader). The same sums here: change them together
  const wide = () => { const w = ctx.legs && ctx.legs(); return w && w.mesh && w.mesh.visible ? w : null; }, step = (a, b, x) => { const t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  function wideLegs(w) { const u = k => w.u[k].value, C = u('flareC'), top = u('flareTop'), hem = Math.max(u('flareHem'), u('flareLow')), g = w.mesh.geometry, A = g.attributes.position, n = A.count, p = new Float32Array(n * 3), I = g.index ? g.index.array : Array.from({ length: n }, (_, i) => i), out = { flareL: { p, idx: [] }, flareR: { p, idx: [] } };
    for (let i = 0; i < n; i++) { const x = A.getX(i), y = A.getY(i), z = A.getZ(i); let dx = x - (x > 0 ? C.x : C.z), dz = z - (x > 0 ? C.y : C.w); const L = Math.hypot(dx, dz) || 1, t = cl((top - y) / Math.max(0.05, top - hem), 0, 1), e = step(0, 0.05, top - y); dx /= L; dz /= L; const q = u('flareK') * (0.15 * t + 0.85 * t * t) + u('flareLoose') * e + 0.016 * step(0.25, 0.42, y) * (1 - step(0.55, 0.68, y)) * e * Math.max(0, -dz); morphed(w.mesh, i, v); p[i * 3] = (v.x + dx * q) / U; p[i * 3 + 1] = v.y / U; p[i * 3 + 2] = (v.z + dz * q) / U; }
    for (let t = 0; t < I.length; t += 3) { const y = [0, 1, 2].map(k => A.getY(I[t + k])); if (Math.max(...y) > top || Math.min(...y) < u('flareHem')) continue; out[A.getX(I[t]) > 0 ? 'flareL' : 'flareR'].idx.push(I[t], I[t + 1], I[t + 2]); } return out; }
  // cheap: asked every frame
  const neckY = m => new THREE.Vector3().setFromMatrixPosition(m[bones.indexOf(ctx.B('neck'))].clone().invert()).y;
  const key = () => { U = 0.333 * (man && man.on ? neckY(body.skeleton.boneInverses) / neckY(man.herInverses) : 1); const g = garments(); let k = panel && panel.visible ? 'p' : ''; for (const s in g) k += s + (g[s].userData.g && (g[s].userData.g.name || g[s].userData.g)) + g[s].geometry.id + '.' + g[s].geometry.attributes.position.version; for (const [n, m] of Object.entries(bells())) k += n + m.geometry.id; const w = wide(); if (w) for (const n of ['flareTop', 'flareHem', 'flareLoose', 'flareK']) k += '~' + w.u[n].value.toFixed(3); for (const q of body.morphTargetInfluences) k += '|' + (q ? q.toFixed(3) : ''); return k; };

  function gather() {
    const P = new Float32Array(NV * 3); for (let i = 0; i < NV; i++) { morphed(body, i, v); P[i * 3] = v.x / U; P[i * 3 + 1] = v.y / U; P[i * 3 + 2] = v.z / U; }
    // an arm counts as far as its joint: that is her shoulder
    const jx = Math.abs((rest('upper_arm.L') || [0.6])[0]) + 0.04, isIn = i => keep[i] || (skin[i] && Math.abs(P[i * 3]) < jx), I = G.index.array, idx = []; for (let t = 0; t < I.length; t += 3) if (isIn(I[t]) && isIn(I[t + 1]) && isIn(I[t + 2])) idx.push(I[t], I[t + 1], I[t + 2]);
    const sets = [{ p: P, idx }], jk = [], jkAll = [], cloth = {}, all = []; for (let t = 0; t < I.length; t += 3) if (skin[I[t]] && skin[I[t + 1]] && skin[I[t + 2]]) all.push(I[t], I[t + 1], I[t + 2]);
    if (panel && panel.visible) { const g = panel.geometry, n = g.attributes.position.count, p = new Float32Array(n * 3), M = new THREE.Matrix4().copy(body.matrixWorld).invert().multiply(panel.matrixWorld); for (let i = 0; i < n; i++) { morphed(panel, i, v).applyMatrix4(M); p[i * 3] = v.x / U; p[i * 3 + 1] = v.y / U; p[i * 3 + 2] = v.z / U; } sets.push({ p, idx: g.index ? Array.from(g.index.array) : Array.from({ length: n }, (_, i) => i) }); }
    const g = garments(); for (const k in g) { const q = g[k].geometry, A = q.attributes.position, n = A.count, p = new Float32Array(n * 3), si = q.attributes.skinIndex, sw = q.attributes.skinWeight, ok = new Uint8Array(n); for (let i = 0; i < n; i++) { p[i * 3] = A.getX(i) / U; p[i * 3 + 1] = A.getY(i) / U; p[i * 3 + 2] = A.getZ(i) / U; ok[i] = ARM.test(names[domOf(si, sw, i)]) && Math.abs(p[i * 3]) > jx ? 0 : 1; }
      const J = q.index ? q.index.array : Array.from({ length: n }, (_, i) => i), id = []; for (let t = 0; t < J.length; t += 3) if (ok[J[t]] && ok[J[t + 1]] && ok[J[t + 2]]) id.push(J[t], J[t + 1], J[t + 2]); (k === 'jacket' ? jk : sets).push({ p, idx: id }); if (k === 'jacket') jkAll.push({ p, idx: J }); cloth[k] = { p, idx: J }; }
    for (const [n, m] of Object.entries(bells())) cloth[n] = { p: Float32Array.from(m.geometry.attributes.position.array, v => v / U), idx: m.geometry.index.array };
    const w = wide(); if (w) Object.assign(cloth, wideLegs(w));
    return { P, sets, jk, jkAll, raw: { skin: { p: P, idx: all }, cloth } };
  }

  // how wide his neck is where a chain lies (hers: 0, the chains are made for it)
  const neckW = P => { if (!man || !man.on) return 0; const y0 = rest('neck')[1], re = /neck|head/i; let w = 0; for (let i = man.NH; i < NV; i++) if (keep[i] && Math.abs(P[i * 3 + 1] - y0 - 0.14) < 0.12 && re.test(dom(i))) w = Math.max(w, Math.abs(P[i * 3])); return w; };
  let S = null, was = null;
  function measure() {
    const k = key(); if (S && was === k) return S; was = k; const { P, sets, jk, jkAll, raw } = gather(), cy = C[1], weights = nearest(P, keep), J = jk.length ? { front: new DepthMap(jkAll, F.front, R, st), top: new DepthMap(jkAll, F.top, 1, st), back: new DepthMap(jkAll, F.back, R, st) } : null;
    let limbW = null; const base = { key: k, P, rest, weights, dom, neckW: neckW(P), raw, limbWeights: p => (limbW || (limbW = nearest(P, skin)))(p, () => true, 5) }, once = f => { let v; return () => v || (v = f()); };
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
    let field = null; return { sets, front: (x, y, d) => m.front.at(x, y - cy, d), back: (x, y, d) => -m.back.at(-x, y - cy, d === undefined ? d : -d), top: (x, z, d) => m.top.at(x, -z, d), deep, sdf: p => (field || (field = distance(sets, deep)))(p), points(y0, y1, fn) { points(sets, y0, y1, fn); }, belly() { return belly(this); }, shoulder(sg) { return shoulder(this, sg); } };
  }
  // points all over her between two heights
  function points(sets, y0, y1, fn) { for (const { p, idx } of sets) for (let t = 0; t < idx.length; t += 3) { const a = idx[t] * 3, b = idx[t + 1] * 3, c = idx[t + 2] * 3; if (Math.max(p[a + 1], p[b + 1], p[c + 1]) < y0 || Math.min(p[a + 1], p[b + 1], p[c + 1]) > y1) continue; const L = Math.max(Math.hypot(p[a] - p[b], p[a + 1] - p[b + 1], p[a + 2] - p[b + 2]), Math.hypot(p[c] - p[b], p[c + 1] - p[b + 1], p[c + 2] - p[b + 2]), Math.hypot(p[a] - p[c], p[a + 1] - p[c + 1], p[a + 2] - p[c + 2])), m = Math.min(30, Math.max(1, Math.ceil(L / 0.04)));
    for (let i = 0; i <= m; i++) for (let j = 0; j <= m - i; j++) { const e = i / m, f = j / m, g = 1 - e - f, y = p[a + 1] * e + p[b + 1] * f + p[c + 1] * g; if (y >= y0 && y <= y1) fn([p[a] * e + p[b] * f + p[c] * g, y, p[a + 2] * e + p[b + 2] * f + p[c + 2] * g]); } } }
  // her hips (widest) and her waist (narrowest above them)
  function belly(o) { if (o.bel) return o.bel; const h = rest('hips')[1], y0 = h - 0.35, n = 48, st = 0.03, W = new Float32Array(n), z0 = new Float32Array(n).fill(9), z1 = new Float32Array(n).fill(-9); points(o.sets, y0, y0 + n * st, p => { const k = Math.min(n - 1, Math.floor((p[1] - y0) / st)); W[k] = Math.max(W[k], Math.abs(p[0])); z0[k] = Math.min(z0[k], p[2]); z1[k] = Math.max(z1[k], p[2]); });
    let k = 0; for (let i = 0; i < n * 0.55; i++) if (W[i] > W[k]) k = i; let q = Math.min(n - 1, k + 6); for (let i = k + 6; i < Math.min(n, k + 34); i++) if (W[i] && W[i] < W[q]) q = i; const y = i => y0 + (i + 0.5) * st; return o.bel = { y: y(k), w: W[k], z: (z0[k] + z1[k]) / 2, waist: { y: y(q), w: W[q], z: (z0[q] + z1[q]) / 2 }, at: v => { const i = Math.min(n - 1, Math.max(0, Math.round((v - y0) / st - 0.5))); return { w: W[i], z0: z0[i], z1: z1[i] }; } }; }
  // the top of a shoulder, between her neck and the joint
  function shoulder(o, sg) { const u = rest('upper_arm.L'), N = rest('neck'); const Wn = new Float32Array(6); points(o.sets.slice(0, 1), N[1] + 0.08, N[1] + 0.32, p => { const k = Math.min(5, Math.floor((p[1] - N[1] - 0.08) / 0.04)); Wn[k] = Math.max(Wn[k], Math.abs(p[0])); }); const nw = Math.min(...[...Wn].filter(v => v > 0.05), 0.4);   // her neck where it is narrowest
    const x = mix(nw || 0.25, u ? u[0] : 0.6, 0.45) * sg, y = o.top(x, 0, N[1]); return [x, y, (o.front(x, y - 0.06, 0) + o.back(x, y - 0.06, 0)) / 2]; }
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
  function nearest(P, keep) {
    const C = 0.12, cells = new Map(), kk = (a, b, c) => (a + 512) + (b + 512) * 1024 + (c + 512) * 1048576; for (let i = 0; i < NV; i++) { if (!keep[i] || !mine(i)) continue; const k = kk(Math.floor(P[i * 3] / C), Math.floor(P[i * 3 + 1] / C), Math.floor(P[i * 3 + 2] / C)); let a = cells.get(k); if (!a) cells.set(k, a = []); a.push(i); }
    return (p, ok = n => !ARM.test(n) && !/leg|foot|toes|head|hips|booty/i.test(n), K = 6) => { const c = p.map(q => Math.floor(q / C)), F = []; for (let r = 1; r <= 6 && F.length < K; r++) { F.length = 0; for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) for (let e = -r; e <= r; e++) { const L = cells.get(kk(c[0] + a, c[1] + b, c[2] + e)); if (L) for (const i of L) F.push([Math.hypot(P[i * 3] - p[0], P[i * 3 + 1] - p[1], P[i * 3 + 2] - p[2]), i]); } } F.sort((a, b) => a[0] - b[0]);
      const acc = new Map(); let n = 0; for (const [d, i] of F) { if (n >= K) break; let used = false; for (let k = 0; k < 4; k++) { const w = SW.getComponent(i, k); if (!w) continue; const j = SI.getComponent(i, k); if (!ok(names[j])) continue; acc.set(j, (acc.get(j) || 0) + w / (d + 0.03) ** 2); used = true; } if (used) n++; }
      const L = [...acc.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4), s = L.reduce((t, e) => t + e[1], 0) || 1; return L.length ? L.map(([j, w]) => [j, w / s]) : [[bones.indexOf(ctx.B('chest')), 1]]; };
  }
  return { measure, key, rest, names, bones, drop: () => { was = null; } };
}

// ---------- a chain let go round her neck: it falls until it lies on her ----------
// length: all the way round. r: how far its middle stays off her. Even points, the first at the front, round over her left
export function drape(S, length, r, { n = 72, steps = 420, wide = 0.4 } = {}) {
  if (S.neckW) wide = Math.max(wide, S.neckW + 0.1);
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

const hull2 = P => { const s = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), half = L => { const h = []; for (const p of L) { while (h.length > 1 && cr(h[h.length - 2], h[h.length - 1], p) <= 0) h.pop(); h.push(p); } h.pop(); return h; }; return [...half(s), ...half(s.reverse())]; };
// where her layers cross a plane (and a little either side of it), as points in it
function cutAt(S, M, n, e1, e2, offs, ok) { const out = []; const lim = Math.max(...offs.map(Math.abs)), D = [0, 0, 0]; for (const { p, idx } of S.sets) for (let t = 0; t < idx.length; t += 3) { let lo = 1e9, hi = -1e9; for (let k = 0; k < 3; k++) { const i = idx[t + k] * 3, d = (p[i] - M[0]) * n[0] + (p[i + 1] - M[1]) * n[1] + (p[i + 2] - M[2]) * n[2]; D[k] = d; if (d < lo) lo = d; if (d > hi) hi = d; } if (lo > lim || hi < -lim) continue;
    for (const o of offs) for (let k = 0; k < 3; k++) { const q = (k + 1) % 3, a = D[k] - o, b = D[q] - o; if ((a > 0) === (b > 0)) continue; const f = a / (a - b), i = idx[t + k] * 3, j = idx[t + q] * 3, v = [p[i] + (p[j] - p[i]) * f - M[0], p[i + 1] + (p[j + 1] - p[i + 1]) * f - M[1], p[i + 2] + (p[j + 2] - p[i + 2]) * f - M[2]], w = [dot(v, e1), dot(v, e2)]; if (!ok || ok(w)) out.push(w); } } return out; }
// a polyline evened out, smoothed and kept r off a hull
function ease(path, hull, r, closed, step = 0.025) {
  const m = path.length, L = []; let tot = 0; for (let i = 0; i < (closed ? m : m - 1); i++) { const a = path[i], b = path[(i + 1) % m]; L.push(tot); tot += Math.hypot(b[0] - a[0], b[1] - a[1]); } const N = Math.max(12, Math.round(tot / step)), at = s => { let i = L.length - 1; while (i > 0 && L[i] > s) i--; const a = path[i], b = path[(i + 1) % m], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, t = Math.min(1, (s - L[i]) / l); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
  let P = Array.from({ length: closed ? N : N + 1 }, (_, i) => at(tot * i / N)); const h = hull.length, E = hull.map((a, i) => { const b = hull[(i + 1) % h], x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1; return [y / l, -x / l, a]; });   // the hull runs anticlockwise: right of an edge is out
  const off = p => { let d = -1e9, n = null; for (const e of E) { const q = (p[0] - e[2][0]) * e[0] + (p[1] - e[2][1]) * e[1]; if (q > d) { d = q; n = e; } } return d < r ? [p[0] + n[0] * (r - d), p[1] + n[1] * (r - d)] : p; };
  for (let k = 0; k < 24; k++) P = P.map((p, i) => { if (!closed && (i === 0 || i === P.length - 1)) return p; const a = P[(i + P.length - 1) % P.length], b = P[(i + 1) % P.length], q = [(a[0] + b[0] + p[0] * 2) / 4, (a[1] + b[1] + p[1] * 2) / 4]; return !closed && Math.min(i, P.length - 1 - i) < 3 ? q : off(q); }); return P;
}
const framed = (P, M, n, e1, e2, closed) => { const W = P.map(([x, y]) => add(add(M, e1, x), e2, y)), N = W.length, mid = mul(W.reduce((s, p) => add(s, p), [0, 0, 0]), 1 / N); return W.map((o, i) => { const t = norm(sub(W[closed ? (i + 1) % N : Math.min(N - 1, i + 1)], W[closed ? (i + N - 1) % N : Math.max(0, i - 1)])); let a = norm(cross(t, n)); if (dot(a, sub(o, mid)) < 0) a = mul(a, -1); return { o, t, a, b: cross(t, a), i }; }); };
// a strap pulled tight from A to B the long way round, in the plane through a spot on her shoulder
export function girdle(S, A, B, top, hw, r) {
  const M = mul(add(A, B), 0.5), n = norm(cross(sub(A, B), sub(top, B))), e1 = norm(sub(sub(top, M), mul(n, dot(sub(top, M), n)))), e2 = cross(n, e1), to = p => { const v = sub(p, M); return [dot(v, e1), dot(v, e2)]; }, a = to(A), b = to(B), s = to(top), side = p => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]), sg = Math.sign(side(s)) || 1;
  const H = hull2([a, b, ...cutAt(S, M, n, e1, e2, [-hw, 0, hw], p => side(p) * sg > 1e-3)]), near = q => H.reduce((k, p, i) => (Math.hypot(p[0] - q[0], p[1] - q[1]) < Math.hypot(H[k][0] - q[0], H[k][1] - q[1]) ? i : k), 0), arc = (i, j, d) => { const o = []; for (let k = i; ; k = (k + d + H.length) % H.length) { o.push(H[k]); if (k === j) break; } return o; }, L = q => q.reduce((t, p, i) => (i ? t + Math.hypot(p[0] - q[i - 1][0], p[1] - q[i - 1][1]) : 0), 0), P = [arc(near(a), near(b), 1), arc(near(a), near(b), -1)].sort((x, y) => L(y) - L(x))[0]; P[0] = a; P[P.length - 1] = b;
  return framed(ease(P, H, r, false), M, n, e1, e2, false);
}
// a belt: round her in a plane through c
export function belt(S, c, n, hw, r, ok) { n = norm(n); const e1 = norm(sub([0, 0, 1], mul(n, n[2]))), e2 = cross(n, e1), H = hull2(cutAt(S, c, n, e1, e2, [-hw, 0, hw], ok)); return framed(ease(H, H, r, true), c, n, e1, e2, true); }
// the loop starts where it looks most along `dir`
export function startAt(F, dir) { const m = mul(F.reduce((s, q) => add(s, q.o), [0, 0, 0]), 1 / F.length); let k = 0; F.forEach((q, i) => { if (dot(norm(sub(q.o, m)), dir) > dot(norm(sub(F[k].o, m)), dir)) k = i; }); const G = F.map((_, i) => F[(i + k) % F.length]); G.mid = m; return G; }
// round a limb between two joints, where it is thinnest between k0 and k1; over a sleeve that hugs it, under one that doesn't
export function limb(S, a, b, k0, k1, hw, r, dir, slots) {
  const A = S.rest(a), B = S.rest(b), n = norm(sub(B, A)), ref = S.raw.skin, loop = (k, sets, R = 0.75) => { const c = lerp3(A, B, k); return belt({ sets }, c, n, hw, r, w => Math.hypot(w[0], w[1]) < R); }, size = F => { const m = mul(F.reduce((s, q) => add(s, q.o), [0, 0, 0]), 1 / F.length); return F.reduce((s, q) => s + len(sub(q.o, m)), 0) / F.length; };
  let best = null; for (let i = 0; i <= 5; i++) { const k = k0 + (k1 - k0) * i / 5, F = loop(k, [ref], 0.55); if (F.length < 8) continue; const s = size(F); if (!best || s < best.s - 0.004) best = { s, k, F }; } if (!best) return null;
  for (const slot of slots) { const c = S.raw.cloth[slot]; if (!c) continue; const F = /^flare/.test(slot) ? loop(best.k, [c], 1.2) : loop(best.k, [ref, c]); if (F.length > 8 && (/^flare/.test(slot) || size(F) < best.s * 1.45)) best.F = F; } const F = startAt(best.F, dir); F.n = n; F.size = best.s; F.k = best.k; return F;
}
const lerp3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
// round her waist where trousers end, its band leaning the way her hips do
export function waistline(S, hw, r, k = 0.79) { const y = mix(S.rest('hips')[1], S.rest('spine')[1], k), B = S.belly(), z = B.at(y), c = v => [0, v, (z.z0 + z.z1) / 2], up = [0, 1, 0], ok = w => Math.hypot(w[0], w[1]) < 1.6, F = startAt(belt(S, c(y), up, 0.02, r, ok), [0, 0, 1]), U = belt(S, c(y + hw), up, 0.01, r, ok), D = belt(S, c(y - hw), up, 0.01, r, ok), far = (L, q) => { const a = Math.atan2(q.o[0], q.o[2] - c(0)[2]); let b = L[0], e = 9; for (const v of L) { let d = Math.abs(Math.atan2(v.o[0], v.o[2] - c(0)[2]) - a); if (d > PI) d = TAU - d; if (d < e) { e = d; b = v; } } return b.o; };
  let R = F.map(q => { const u = far(U, q), d = far(D, q), h = v => Math.hypot(v[0], v[2] - c(0)[2]), o = norm([q.o[0], 0, q.o[2] - c(0)[2]]); return { q, o, m: (h(u) + h(d)) / 2, s: cl((h(u) - h(d)) / (2 * hw), -0.6, 0.6), h: h(q.o) }; }); const N = R.length; for (let p = 0; p < 4; p++) R = R.map((v, i) => { const a = R[(i + 1) % N], b = R[(i + N - 1) % N]; return { ...v, s: (v.s * 2 + a.s + b.s) / 4, m: (v.m * 2 + a.m + b.m) / 4 }; });
  const O = R.map(v => { const b = norm(add(up, v.o, v.s)), rad = Math.max(v.m, v.h); return { o: [v.o[0] * rad, y, c(0)[2] + v.o[2] * rad], b, i: v.q.i }; }); O.forEach((q, i) => { const t = norm(sub(O[(i + 1) % N].o, O[(i + N - 1) % N].o)); q.t = t; let a = norm(cross(q.b, t)); if (dot(a, [q.o[0], 0, q.o[2] - c(0)[2]]) < 0) a = mul(a, -1); q.a = a; q.b = cross(t, a); }); O.y = y; O.mid = c(y); O.hide = 0.14; return O;   // a belt stands off her more than a closed jacket does
}
// body accessories ce743a75
