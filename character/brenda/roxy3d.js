/* Roxy's 3D clothes on her: tees, shirts, jackets, pants, shorts and a skirt, each a real garment (not a picture on her
   skin). Read NOTES.md, "Roxy's 3D clothes".

   The files (roxy/3d/<Name>.bin, roxy/3d/garments.json) hold each garment already fitted to her in one shape (the
   starting character's sliders) and in one pose, the fitting pose: arms hanging 60 degrees below the T. This module
   - follows her sliders: every garment vertex knows the spot of skin under it, takes over how far the sliders moved that
     spot, evened out over the cloth, and is then pushed out of her (and out of the piece worn under it) where it touches;
   - follows her bones: the fitted vertices are taken back to the rest pose with the weights they wear, so every animation
     carries them, and in the arms-down poses she stands in they sit exactly as fitted;
   - hides the skin under the cloth (covering): it sinks in and is not drawn, so it can't come through; near a hem or a
     cuff it is left alone, so you see skin when you look in.
   Three slots: top, jacket (over a top, 3D or painted), bottom. */

// cover (the aCover attribute): how much a spot is under cloth, 0 to 1. There the surface sinks in, and where a triangle is
// all under it isn't drawn
// the loose trouser legs only follow the evened shape
export function easeShader(sh) { if (!sh.vertexShader.includes('aEase')) sh.vertexShader = 'attribute vec3 aEase;\n' + sh.vertexShader.replace('#include <skinning_vertex>', 'transformed += aEase;\n#include <skinning_vertex>'); }
const SINK = { value: 0.012 };     // more on him the bigger he is
export function coverShader(sh) {
  if (sh.vertexShader.includes('aCover')) return; sh.uniforms.cvSink = SINK;
  sh.vertexShader = 'attribute float aCover;\nattribute vec3 aEase;\nuniform float cvSink;\nvarying float vCover;\nvec3 cvN;\n' + sh.vertexShader.replace('#include <morphnormal_vertex>', '#include <morphnormal_vertex>\n  cvN = objectNormal;')
    .replace('#include <skinning_vertex>', 'vCover = aCover;\n  transformed += aEase;\n  transformed -= normalize(cvN) * aCover * cvSink;\n#include <skinning_vertex>');
  sh.fragmentShader = 'varying float vCover;\n' + sh.fragmentShader.replace('void main() {', 'void main() {\n  if (vCover > 0.985) discard;');
}
// a skirt gives way to her legs: after skinning, every vertex inside a thigh or a calf (tapered capsules between the
// joints, legP in the mesh's own space, legR their radii) is moved out of it
const LEGS = { legP: { value: [] }, legR: { value: [] }, legOn: { value: 1 }, legZ: { value: 0 } };
function legShader(sh) {
  Object.assign(sh.uniforms, LEGS);
  sh.vertexShader = `uniform vec3 legP[6];
uniform float legR[6];
uniform float legOn;
uniform float legZ;
float legGap(vec3 p, vec3 a, vec3 b, float ra, float rb) { vec3 d = b - a; float t = clamp(dot(p - a, d) / dot(d, d), 0.0, 1.0); return mix(ra, rb, t) - length(p - a - d * t); }
float legPush(vec3 p, vec3 o) { vec3 q = p; for (int k = 0; k < 6; k++) { float g = 0.0; for (int i = 0; i < 6; i += 3) g = max(g, max(legGap(q, legP[i], legP[i + 1], legR[i], legR[i + 1]), legGap(q, legP[i + 1], legP[i + 2], legR[i + 1], legR[i + 2]))); q += o * g * 1.15; } return min(length(q - p), 0.22); }
` + sh.vertexShader.replace('#include <project_vertex>', `if (legOn > 0.5) { vec3 lp = transformed, out2 = normalize(vec3(position.x * 0.45, 0.0, position.z - legZ));
  lp += out2 * max(legPush(lp, out2), 0.7 * max(legPush(lp + vec3(0.06, 0.0, 0.0), out2), legPush(lp - vec3(0.06, 0.0, 0.0), out2)));
  transformed = mix(lp, transformed, smoothstep(0.66, 0.86, position.y)); }
#include <project_vertex>`);
}
export function makeRoxy3D(ctx) {
  const { THREE, body, B, ramp, outlineMat, OUTLINE, state, base = './roxy/3d/' } = ctx;
  const SLOTS = ['bottom', 'top', 'jacket'];                 // from the skin outwards
  const worn = { top: null, jacket: null, bottom: null };    // { g: garment name, look: id or a { url }… }
  const mesh = { top: null, jacket: null, bottom: null };
  let META = null, ready = null, hiddenFor = null;
  const files = new Map(), texCache = new Map();

  // ---------- her body in the fitting pose ----------
  const G0 = body.geometry, P0 = G0.attributes.position, NV = P0.count, SI = G0.attributes.skinIndex, SW = G0.attributes.skinWeight;
  const UV1 = G0.attributes.uv1 || G0.attributes.uv2, clear = (ctx.CLEAR_X - 2) / ctx.AW, isSkin = i => !UV1 || UV1.getX(i) < clear;
  const BN = body.skeleton.bones.map(b => b.name), nameIx = n => body.skeleton.bones.indexOf(B(n));
  const man = ctx.man || null, herV = man ? man.NH : NV; let whoKey = '', sets = null;     // him (man.js): his skin is the vertices from herV on
  let FM = [];                                             // per bone: rotation (cos, sin about z) and offset, the fitting pose
  let bodyTri = null, bodyArm = null, vArm = null, weldTo = null;
  function poseOf(D, inv) {
    const FM = [];
    for (const b of body.skeleton.bones) {
      const m = /^(upper_arm|lower_arm|hand)([LR])$/.exec(b.name);
      if (!m) { FM.push([1, 0, 0, 0]); continue; }
      const sg = m[2] === 'L' ? 1 : -1, a = -sg * D, c = Math.cos(a), s = Math.sin(a), o = new THREE.Vector3().setFromMatrixPosition(inv[nameIx('upper_arm.' + m[2])].clone().invert()), ox = o.x, oy = o.y;
      FM.push([c, s, ox - (c * ox - s * oy), oy - (s * ox + c * oy)]);
    }
    return FM;
  }
  // whose turn it is: her triangles and shoulders, or his (his joints follow his sliders)
  function who() {
    const on = !!(man && man.on), k = on ? man.stamp() + out() + '|' + open() : 'her'; if (k === whoKey) return; whoKey = k;
    const s = sets[on ? 1 : 0]; bodyTri = s.T; bodyArm = s.A; FM = on ? poseOf(man.hang() - out() - open(), body.skeleton.boneInverses) : sets.FM; legKey = '';
  }
  function setupBody() {
    FM = poseOf(META.pose, man ? man.herInverses : body.skeleton.boneInverses);
    vArm = new Float32Array(NV); const hand = new Float32Array(NV);
    for (let i = 0; i < NV; i++) for (let k = 0; k < 4; k++) { const n = BN[SI.getComponent(i, k)], w = SW.getComponent(i, k); if (/arm|hand/.test(n)) vArm[i] += w; if (/hand/.test(n)) hand[i] += w; }
    sets = (man ? [man.herIndex, man.hisIndex] : [G0.index]).map(ix => { const idx = ix.array, T = [], A = [];
    for (let t = 0; t < idx.length; t += 3) { const a = idx[t], b = idx[t + 1], c = idx[t + 2]; if (!isSkin(a) || !isSkin(b) || !isSkin(c)) continue; if (hand[a] + hand[b] + hand[c] > 1.2) continue; T.push(a, b, c); A.push((vArm[a] + vArm[b] + vArm[c]) / 3); }
    return { T: new Uint32Array(T), A: new Float32Array(A) }; }); sets.FM = FM; bodyTri = sets[0].T; bodyArm = sets[0].A;
    const m = new Map(), manK = man && G0.morphAttributes.position[body.morphTargetDictionary.Man]; weldTo = new Uint32Array(NV);
    for (let i = 0; i < NV; i++) { const k = `${i < herV ? '' : 'm' + Math.round(manK.getX(i) * 1e4) + ',' + Math.round(manK.getZ(i) * 1e4) + ','}${Math.round(P0.getX(i) * 1e4)},${Math.round(P0.getY(i) * 1e4)},${Math.round(P0.getZ(i) * 1e4)}`; if (!m.has(k)) m.set(k, i); weldTo[i] = m.get(k); }
  }
  // a rest-pose point taken to the fitting pose (or back) by up to four bone weights
  function blend(J, W, i, o) { let c = 0, s = 0, x = 0, y = 0; for (let k = 0; k < 4; k++) { const w = W[i * 4 + k]; if (!w) continue; const f = FM[J[i * 4 + k]]; c += w * f[0]; s += w * f[1]; x += w * f[2]; y += w * f[3]; } o[0] = c; o[1] = s; o[2] = x; o[3] = y; return o; }
  let bJ = null, bW = null;
  function shaped(inf) {        // her skin with these shape-key strengths, in the fitting pose
    if (!bJ) { bJ = new Uint16Array(NV * 4); bW = new Float32Array(NV * 4); for (let i = 0; i < NV; i++) for (let k = 0; k < 4; k++) { bJ[i * 4 + k] = SI.getComponent(i, k); bW[i * 4 + k] = SW.getComponent(i, k); } }
    const out = new Float32Array(NV * 3), M = G0.morphAttributes.position; for (let i = 0; i < NV; i++) { out[i * 3] = P0.getX(i); out[i * 3 + 1] = P0.getY(i); out[i * 3 + 2] = P0.getZ(i); }
    for (let k = 0; k < inf.length; k++) { const f = inf[k]; if (!f) continue; const A = M[k]; for (let i = 0; i < NV; i++) { out[i * 3] += f * A.getX(i); out[i * 3 + 1] += f * A.getY(i); out[i * 3 + 2] += f * A.getZ(i); } }
    const o = [0, 0, 0, 0];
    for (let i = 0; i < NV; i++) { blend(bJ, bW, i, o); const x = out[i * 3], y = out[i * 3 + 1]; out[i * 3] = o[0] * x - o[1] * y + o[2]; out[i * 3 + 1] = o[1] * x + o[0] * y + o[3]; }
    return out;
  }
  function normalsOf(P, T, weld) {
    const N = new Float32Array(P.length);
    for (let t = 0; t < T.length; t += 3) { const a = T[t] * 3, b = T[t + 1] * 3, c = T[t + 2] * 3;
      const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      for (const q of [T[t], T[t + 1], T[t + 2]]) { const j = (weld ? weld[q] : q) * 3; N[j] += nx; N[j + 1] += ny; N[j + 2] += nz; } }
    if (weld) for (let i = 0; i < weld.length; i++) if (weld[i] !== i) { N[i * 3] = N[weld[i] * 3]; N[i * 3 + 1] = N[weld[i] * 3 + 1]; N[i * 3 + 2] = N[weld[i] * 3 + 2]; }
    for (let i = 0; i < N.length; i += 3) { const l = Math.hypot(N[i], N[i + 1], N[i + 2]) || 1; N[i] /= l; N[i + 1] /= l; N[i + 2] /= l; }
    return N;
  }

  // ---------- a surface to stay off, or to look through: triangles in a grid ----------
  const CELL = 0.05;
  class Surface {
    constructor(P, T, N, arm, edge) { this.P = P; this.T = T; this.N = N; this.arm = arm; this.edge = edge; this.grid = new Map(); this.seen = new Int32Array(T.length / 3).fill(-1); this.q = 0;
      const R = 0.045;
      for (let t = 0; t < T.length / 3; t++) { const a = T[t * 3] * 3, b = T[t * 3 + 1] * 3, c = T[t * 3 + 2] * 3, lo = [], hi = [];
        for (let k = 0; k < 3; k++) { lo.push(Math.floor((Math.min(P[a + k], P[b + k], P[c + k]) - R) / CELL)); hi.push(Math.floor((Math.max(P[a + k], P[b + k], P[c + k]) + R) / CELL)); }
        for (let x = lo[0]; x <= hi[0]; x++) for (let y = lo[1]; y <= hi[1]; y++) for (let z = lo[2]; z <= hi[2]; z++) { const k = this.key(x, y, z); let l = this.grid.get(k); if (!l) this.grid.set(k, l = []); l.push(t); } } }
    key(x, y, z) { return (x + 64) * 16384 + (y + 64) * 128 + (z + 64); }
    // the nearest spot whose outside faces the same way as (nx, ny, nz); arm: true looks only at arms, false only at the rest, null at all
    near(x, y, z, nx, ny, nz, arm, o) {
      const l = this.grid.get(this.key(Math.floor(x / CELL), Math.floor(y / CELL), Math.floor(z / CELL))); if (!l) return false;
      const P = this.P, T = this.T, N = this.N; let best = 1e9;
      for (const t of l) {
        if (arm !== null && this.arm && !this.edge) { const v = this.arm[t]; if (arm ? v < 0.35 : v > 0.65) continue; }
        const ia = T[t * 3] * 3, ib = T[t * 3 + 1] * 3, ic = T[t * 3 + 2] * 3;
        // closest point on a triangle (Ericson)
        const ax = P[ia], ay = P[ia + 1], az = P[ia + 2], abx = P[ib] - ax, aby = P[ib + 1] - ay, abz = P[ib + 2] - az, acx = P[ic] - ax, acy = P[ic + 1] - ay, acz = P[ic + 2] - az, apx = x - ax, apy = y - ay, apz = z - az;
        const d1 = abx * apx + aby * apy + abz * apz, d2 = acx * apx + acy * apy + acz * apz; let u, v;
        if (d1 <= 0 && d2 <= 0) { u = 0; v = 0; } else {
          const bpx = x - P[ib], bpy = y - P[ib + 1], bpz = z - P[ib + 2], d3 = abx * bpx + aby * bpy + abz * bpz, d4 = acx * bpx + acy * bpy + acz * bpz;
          if (d3 >= 0 && d4 <= d3) { u = 1; v = 0; } else { const vc = d1 * d4 - d3 * d2;
            if (vc <= 0 && d1 >= 0 && d3 <= 0) { u = d1 / (d1 - d3); v = 0; } else {
              const cpx = x - P[ic], cpy = y - P[ic + 1], cpz = z - P[ic + 2], d5 = abx * cpx + aby * cpy + abz * cpz, d6 = acx * cpx + acy * cpy + acz * cpz;
              if (d6 >= 0 && d5 <= d6) { u = 0; v = 1; } else { const vb = d5 * d2 - d1 * d6;
                if (vb <= 0 && d2 >= 0 && d6 <= 0) { u = 0; v = d2 / (d2 - d6); } else { const va = d3 * d6 - d5 * d4;
                  if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) { v = (d4 - d3) / ((d4 - d3) + (d5 - d6)); u = 1 - v; } else { const den = 1 / (va + vb + vc); u = vb * den; v = vc * den; } } } } } }
        const qx = ax + abx * u + acx * v, qy = ay + aby * u + acy * v, qz = az + abz * u + acz * v, d = (x - qx) ** 2 + (y - qy) ** 2 + (z - qz) ** 2;
        if (d >= best) continue;
        const w = 1 - u - v; let mx = w * N[ia] + u * N[ib] + v * N[ic], my = w * N[ia + 1] + u * N[ib + 1] + v * N[ic + 1], mz = w * N[ia + 2] + u * N[ib + 2] + v * N[ic + 2]; const ml = Math.hypot(mx, my, mz) || 1; mx /= ml; my /= ml; mz /= ml;
        if (mx * nx + my * ny + mz * nz < 0.1) continue;
        best = d; o[0] = mx; o[1] = my; o[2] = mz; o[3] = (x - qx) * mx + (y - qy) * my + (z - qz) * mz; o[4] = Math.sqrt(d);
      }
      return best < 1e9;
    }
    // how far from an open edge the cloth is where a line from (x, y, z) along n goes through it, between t0 and t1 (the best of the hits; -1: none)
    through(x, y, z, nx, ny, nz, t0, t1, part = null) {
      const q = ++this.q, P = this.P, T = this.T; let best = -1;
      for (let s = t0; s <= t1; s += CELL * 0.6) {
        const l = this.grid.get(this.key(Math.floor((x + nx * s) / CELL), Math.floor((y + ny * s) / CELL), Math.floor((z + nz * s) / CELL))); if (!l) continue;
        for (const t of l) { if (this.seen[t] === q) continue; this.seen[t] = q;
          if (part !== null && this.arm) { const v = this.arm[T[t * 3]]; if (v !== 2 && v !== part) continue; }
          const ia = T[t * 3] * 3, ib = T[t * 3 + 1] * 3, ic = T[t * 3 + 2] * 3, ax = P[ia], ay = P[ia + 1], az = P[ia + 2], e1x = P[ib] - ax, e1y = P[ib + 1] - ay, e1z = P[ib + 2] - az, e2x = P[ic] - ax, e2y = P[ic + 1] - ay, e2z = P[ic + 2] - az;
          const hx = ny * e2z - nz * e2y, hy = nz * e2x - nx * e2z, hz = nx * e2y - ny * e2x, a = e1x * hx + e1y * hy + e1z * hz; if (a > -1e-12 && a < 1e-12) continue;
          const f = 1 / a, sx = x - ax, sy = y - ay, sz = z - az, u = f * (sx * hx + sy * hy + sz * hz); if (u < -0.02 || u > 1.02) continue;
          const kx = sy * e1z - sz * e1y, ky = sz * e1x - sx * e1z, kz = sx * e1y - sy * e1x, v = f * (nx * kx + ny * ky + nz * kz); if (v < -0.02 || u + v > 1.02) continue;
          const d = f * (e2x * kx + e2y * ky + e2z * kz); if (d < t0 || d > t1) continue;
          const e = this.edge ? (1 - u - v) * this.edge[T[t * 3]] + u * this.edge[T[t * 3 + 1]] + v * this.edge[T[t * 3 + 2]] : 1; if (e > best) best = e; }
      }
      return best;
    }
  }

  // ---------- the garment files ----------
  function load() {
    if (ready) return ready;
    ready = fetch(base + 'garments.json').then(r => { if (!r.ok) throw new Error('garments ' + r.status); return r.json(); }).then(j => { META = j; setupBody();
      const f = ctx.influencesOf(j.sliders); refSkin = shaped(f); refN = normalsOf(refSkin, bodyTri, weldTo); if (man) { const H = normalsOf(refSkin, sets[1].T, weldTo); refN.set(H.subarray(herV * 3), herV * 3); } });
    ready.catch(() => { ready = null; });
    return ready;
  }
  let refSkin = null, refN = null;
  async function garment(name) {
    await load(); if (files.has(name)) return files.get(name);
    const p = (async () => {
      const m = META.garments[name], buf = await (await fetch(`${base}${name}.bin`)).arrayBuffer(), n = m.n, v = m.v, t = m.t; let o = 0;
      const u16 = c => { const a = new Uint16Array(buf.slice(o, o + c * 2)); o += c * 2; return a; }, u8 = c => { const a = new Uint8Array(buf.slice(o, o + c)); o += c; return a; };
      const q = u16(n * 3), bt = u16(n * 3), inv = u16(v), uvq = u16(v * 2), T = u16(t * 3), J = u8(n * 4), wq = u8(n * 4), bq = u8(n * 3), tg = u8(n), ed = u8(n), arm = u8(n);
      const P = new Float32Array(n * 3), W = new Float32Array(n * 4), bb = new Float32Array(n * 3), uv = new Float32Array(v * 2);
      for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) P[i * 3 + k] = m.lo[k] + q[i * 3 + k] / 65535 * m.sc[k];
        let s = 0; for (let k = 0; k < 4; k++) s += wq[i * 4 + k]; for (let k = 0; k < 4; k++) W[i * 4 + k] = wq[i * 4 + k] / s; s = bq[i * 3] + bq[i * 3 + 1] + bq[i * 3 + 2]; for (let k = 0; k < 3; k++) bb[i * 3 + k] = bq[i * 3 + k] / s; }
      for (let i = 0; i < v * 2; i++) uv[i] = uvq[i] / 65535;
      const Tw = new Uint16Array(t * 3); for (let i = 0; i < t * 3; i++) Tw[i] = inv[T[i]];
      // each vertex's neighbours on the cloth
      const nb = Array.from({ length: n }, () => new Set()); for (let i = 0; i < t * 3; i += 3) { const [a, b, c] = [Tw[i], Tw[i + 1], Tw[i + 2]]; nb[a].add(b).add(c); nb[b].add(a).add(c); nb[c].add(a).add(b); }
      const st = new Uint32Array(n + 1), list = []; for (let i = 0; i < n; i++) { st[i] = list.length; for (const j of nb[i]) list.push(j); } st[n] = list.length;
      const tgt = new Float32Array(n), edge = new Float32Array(n); for (let i = 0; i < n; i++) { tgt[i] = tg[i] / 4000; edge[i] = ed[i] / 2000; }
      // a lining or the back of a pocket that ended up on top of the cloth would show its dark side: leave those triangles out
      let T2 = T, Tw2 = Tw; { const keep = []; for (let i = 0; i < t; i++) { const a = Tw[i * 3] * 3, b = Tw[i * 3 + 1] * 3, c = Tw[i * 3 + 2] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
        const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = Math.hypot(x, y, z) || 1; let d = 0; for (let q = 0; q < 3; q++) { const j = Tw[i * 3 + q]; for (let k = 0; k < 3; k++) { const s3 = bt[j * 3 + k] * 3, w = bb[j * 3 + k] / 3; d += w * (x * refN[s3] + y * refN[s3 + 1] + z * refN[s3 + 2]) / l; } }
        if (d > -0.35) keep.push(i); }
        if (keep.length < t) { T2 = new Uint16Array(keep.length * 3); Tw2 = new Uint16Array(keep.length * 3); keep.forEach((i, q) => { for (let k = 0; k < 3; k++) { T2[q * 3 + k] = T[i * 3 + k]; Tw2[q * 3 + k] = Tw[i * 3 + k]; } }); } }
      const g = { name, m, n, v, dropped: t - T2.length / 3, P, bt, bb, inv, uv, T: T2, Tw: Tw2, J, W, tgt, edge, arm, st, nb: new Uint16Array(list) };
      g.pit = new Float32Array(n); for (let i = 0; i < n; i++) g.pit[i] = arm[i] === 2 ? 1.6 : 0; for (let r = 0; r < 6; r++) spread(g, g.pit, 0.27);     // round the armholes
      mend(g); return g;
    })();
    files.set(name, p); p.then(g => files.set(name, g)).catch(() => files.delete(name));
    return p;
  }
  const spread = (g, f, by) => { const v = f.slice(); for (let i = 0; i < g.n; i++) for (let q = g.st[i]; q < g.st[i + 1]; q++) v[i] = Math.max(v[i], f[g.nb[q]] - by); f.set(v); };
  // a few loose triangles under the arms take their colour from some far corner of the picture: they get their neighbour's
  function mend(g) {
    const nt = g.T.length / 3, par = Array.from({ length: g.v }, (_, i) => i), f = i => { while (par[i] !== i) i = par[i] = par[par[i]]; return i; }, seen = new Map();
    for (let i = 0; i < g.v; i++) { const k = g.inv[i] + '|' + Math.round(g.uv[i * 2] * 2048) + '|' + Math.round(g.uv[i * 2 + 1] * 2048); if (seen.has(k)) par[f(i)] = f(seen.get(k)); else seen.set(k, i); }
    for (let t = 0; t < nt; t++) { par[f(g.T[t * 3 + 1])] = f(g.T[t * 3]); par[f(g.T[t * 3 + 2])] = f(g.T[t * 3]); }
    const size = new Map(), isle = t => f(g.T[t * 3]); for (let t = 0; t < nt; t++) size.set(isle(t), (size.get(isle(t)) || 0) + 1);
    const arms = []; for (let i = 0; i < g.n; i++) if (g.pit[i] > 0.7) arms.push(i * 3); const under = j => arms.some(i => Math.abs(g.P[i] - g.P[j]) + Math.abs(g.P[i + 1] - g.P[j + 1]) + Math.abs(g.P[i + 2] - g.P[j + 2]) < 0.05);
    const loose = new Set(); for (let t = 0; t < nt; t++) if (size.get(isle(t)) <= 5 && under(g.Tw[t * 3] * 3)) loose.add(t); if (!loose.size) return;
    const T = Array.from(g.T), inv = Array.from(g.inv), uv = Array.from(g.uv), edge = new Map(), ek = (a, b) => a < b ? a * 65536 + b : b * 65536 + a;
    const add = t => { for (let k = 0; k < 3; k++) { const a = g.Tw[t * 3 + k], b = g.Tw[t * 3 + (k + 1) % 3]; edge.set(ek(a, b), t); } }; for (let t = 0; t < nt; t++) if (!loose.has(t)) add(t);
    for (let again = true; again && loose.size;) { again = false; for (const t of [...loose]) for (let k = 0; k < 3; k++) {
      const a = g.Tw[t * 3 + k], b = g.Tw[t * 3 + (k + 1) % 3], o = edge.get(ek(a, b)); if (o === undefined) continue;
      const at = w => { for (let q = 0; q < 3; q++) if (g.Tw[o * 3 + q] === w) return [uv[T[o * 3 + q] * 2], uv[T[o * 3 + q] * 2 + 1]]; }, A = at(a), Z = at(b), mid = [(A[0] + Z[0]) / 2, (A[1] + Z[1]) / 2];
      [A, Z, mid].forEach((u, q) => { T[t * 3 + (k + q) % 3] = inv.length; inv.push(g.Tw[t * 3 + (k + q) % 3]); uv.push(u[0], u[1]); }); loose.delete(t); add(t); again = true; break; } }
    for (const t of loose) { let best = 9, u = null; const c = [0, 1, 2].map(k => (g.P[g.Tw[t * 3] * 3 + k] + g.P[g.Tw[t * 3 + 1] * 3 + k] + g.P[g.Tw[t * 3 + 2] * 3 + k]) / 3);       // joined to nothing: the colour of the nearest cloth
      for (let o = 0; o < nt; o++) if (!loose.has(o)) for (let q = 0; q < 3; q++) { const j = g.Tw[o * 3 + q] * 3, d = Math.hypot(g.P[j] - c[0], g.P[j + 1] - c[1], g.P[j + 2] - c[2]); if (d < best) { best = d; u = [uv[T[o * 3 + q] * 2], uv[T[o * 3 + q] * 2 + 1]]; } }
      if (u) for (let k = 0; k < 3; k++) { T[t * 3 + k] = inv.length; inv.push(g.Tw[t * 3 + k]); uv.push(u[0], u[1]); } }
    if (inv.length > 65535) return; g.T = new Uint16Array(T); g.inv = new Uint16Array(inv); g.uv = new Float32Array(uv); g.v = inv.length;
  }
  function even(g, A, rounds, k = 0.5) {     // spread a field of vectors over the cloth
    let a = A, b = new Float32Array(A.length);
    for (let r = 0; r < rounds; r++) { for (let i = 0; i < g.n; i++) { const s = g.st[i], e = g.st[i + 1], m = e - s; if (!m) { b[i * 3] = a[i * 3]; b[i * 3 + 1] = a[i * 3 + 1]; b[i * 3 + 2] = a[i * 3 + 2]; continue; } let x = 0, y = 0, z = 0; for (let q = s; q < e; q++) { const j = g.nb[q] * 3; x += a[j]; y += a[j + 1]; z += a[j + 2]; }
      b[i * 3] = a[i * 3] * (1 - k) + x / m * k; b[i * 3 + 1] = a[i * 3 + 1] * (1 - k) + y / m * k; b[i * 3 + 2] = a[i * 3 + 2] * (1 - k) + z / m * k; } const c = a; a = b; b = c === A ? new Float32Array(A.length) : c; }
    return a;
  }

  // ---------- fitting ----------
  // g on her as she is (skin: her now, in the fitting pose), staying off `surfaces` ([Surface, least distance, use arm flags])
  function fit(g, skin, surfaces) {
    const n = g.n, D = new Float32Array(n * 3), P = new Float32Array(n * 3); let moved = false;
    for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { const v = g.bt[i * 3 + k] * 3, w = g.bb[i * 3 + k]; if (!w) continue; for (let a = 0; a < 3; a++) { const d = skin[v + a] - refSkin[v + a]; if (d) moved = true; D[i * 3 + a] += w * d; } }
    const E = moved ? even(g, D, 5) : D; for (let i = 0; i < n * 3; i++) P[i] = g.P[i] + E[i];
    const o = [0, 0, 0, 0, 0], ROUNDS = moved ? 14 : 9;
    for (let r = 0; r < ROUNDS; r++) {
      if (moved && (r === 3 || r === 6 || r === 9)) { const Q = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) Q[i] = P[i] - g.P[i]; const F = even(g, Q, 6); for (let i = 0; i < n * 3; i++) P[i] = g.P[i] + F[i]; }     // round off what the pushes left pointed
      const [V, any] = offs(g, P, surfaces, o, null);
      if (r === 9 && man && man.on && g.m.slot !== 'bottom') hang(g, P);
      if (!any && (!moved || r > 9)) break;
      const U = r < ROUNDS - 2 ? even(g, V, 2, 0.4) : V; for (let i = 0; i < n * 3; i++) P[i] += U[i];
      if (man && man.on && g.m.slot === 'bottom' && g.name !== 'Skirt' && r < ROUNDS - 3) takeIn(g, P, surfaces[0][0]);
    }
    if (moved) unfold(g, P, surfaces, o);
    if (man && man.on) { calm(g, P); if (g.m.slot !== 'bottom') sleeve(g, P, skin, surfaces, o); }
    return P;
  }
  // how far each spot of the cloth has to go to be clear of her and of what is under it
  function offs(g, P, surfaces, o, only) {
    const n = g.n, N = normalsOf(P, g.Tw), V = new Float32Array(n * 3); let any = false;
    for (let i = 0; i < n; i++) { if (only && !only[i]) continue; for (const [S, gap, useArm, rim] of surfaces) { if (rim && g.edge[i] > rim) continue;
      const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], need = gap === null ? Math.min(g.tgt[i], g.m.base) * 0.85 : gap;
      if (!S.near(x, y, z, N[i * 3], N[i * 3 + 1], N[i * 3 + 2], useArm ? (g.arm[i] === 1 ? true : man && man.on && g.arm[i] === 0 ? false : null) : null, o)) continue;
      const e = need - o[3]; if (e <= 0.0003 || o[4] > 0.09) continue; any = true;
      const c = Math.min(e, 0.04); if (Math.hypot(V[i * 3], V[i * 3 + 1], V[i * 3 + 2]) < c) { V[i * 3] = o[0] * c; V[i * 3 + 1] = o[1] * c; V[i * 3 + 2] = o[2] * c; }
    } }
    return [V, any];
  }
  // where her sides swell into her arms the pushes from both can turn a few triangles over (a torn-looking edge under the arm):
  // there, and only there, the cloth moves evenly with what is round it
  function unfold(g, P, surfaces, o) {
    const n = g.n, T = g.Tw, A = g.P, w = new Float32Array(n), pit = man && man.on ? g.pitHis ||= g.pit.map((v, i) => g.arm[i] ? 1 : v) : g.pit;     // on him anywhere on the sleeves: his muscles turn them over too
    for (let pass = 0; pass < (man && man.on ? 24 : 10); pass++) {
      let bad = 0; w.fill(0);
      for (let t = 0; t < T.length; t += 3) {
        const a = T[t] * 3, b = T[t + 1] * 3, c = T[t + 2] * 3; let d = 0, l = 0, m = 0;
        for (let k = 0; k < 3; k++) { const p = (k + 1) % 3, q = (k + 2) % 3, x = (A[b + p] - A[a + p]) * (A[c + q] - A[a + q]) - (A[b + q] - A[a + q]) * (A[c + p] - A[a + p]), y = (P[b + p] - P[a + p]) * (P[c + q] - P[a + q]) - (P[b + q] - P[a + q]) * (P[c + p] - P[a + p]); d += x * y; l += x * x; m += y * y; }
        if (d < 0.35 * Math.sqrt(l * m) && pit[T[t]] > 0.5) { bad++; w[T[t]] = w[T[t + 1]] = w[T[t + 2]] = 1; }
      }
      g.bad = [pass, bad]; if (!bad) break;
      for (let r = 0; r < 3; r++) spread(g, w, 0.3); for (let i = 0; i < n; i++) w[i] *= Math.min(1, pit[i]);     // three rings round, fading
      const Q = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) Q[i] = P[i] - A[i];
      const F = even(g, Q, 6, 0.7); for (let i = 0; i < n; i++) if (w[i]) for (let k = 0; k < 3; k++) P[i * 3 + k] += w[i] * (F[i * 3 + k] - Q[i * 3 + k]);
      const U = even(g, offs(g, P, surfaces, o, w)[0], 3, 0.5); for (let i = 0; i < n * 3; i++) P[i] += U[i];
    }
  }
  // his sleeves: every spot keeps its place along and round the arm that it has on hers, and stands as far off his skin as off
  // hers. (Moving the cloth out bit by bit folds it over where his arms swell.)
  function tube(X, inv, D, his) {       // how far the skin is from the line shoulder to wrist: along (0 shoulder, 1 elbow, 2 wrist) and round
    const at = n => new THREE.Vector3().setFromMatrixPosition(inv[nameIx(n + '.L')].clone().invert()), s = at('upper_arm'), e = at('lower_arm'), h = at('hand'), NT = 40, NA = 24;
    const ax = Math.cos(D), ay = -Math.sin(D), L1 = Math.hypot(e.x - s.x, e.y - s.y), L2 = Math.hypot(h.x - e.x, h.y - e.y), F = { s, L1, L2, NT, NA, R: [], ax, ay };
    const z0 = s.z, z1 = h.z; F.to = (x, y, z, sd) => { const u = x * sd - s.x, v = y - s.y, a = u * ax + v * ay, t = a < L1 ? a / L1 : 1 + (a - L1) / L2, p = -u * ay + v * ax, q = z - (z0 + (z1 - z0) * Math.max(0, Math.min(1, t / 2))); return [t, Math.atan2(q, p), Math.hypot(p, q)]; };
    F.from = (t, th, r, sd) => { const a = t < 1 ? t * L1 : L1 + (t - 1) * L2, p = r * Math.cos(th), q = r * Math.sin(th); return [sd * (s.x + a * ax - p * ay), s.y + a * ay + p * ax, q + z0 + (z1 - z0) * Math.max(0, Math.min(1, t / 2))]; };
    for (const sd of [1, -1]) { const R = new Float32Array((NT + 1) * NA); F.R.push(R);
      const T = sets[his ? 1 : 0].T, A = sets[his ? 1 : 0].A; for (let f = 0; f < A.length; f++) { if (A[f] < 0.5) continue; const a = T[f * 3] * 3, b = T[f * 3 + 1] * 3, c = T[f * 3 + 2] * 3; if (X[a] * sd < 0) continue;
        for (let i = 0; i <= 6; i++) for (let j = 0; j <= 6 - i; j++) { const u = i / 6, v = j / 6, w = 1 - u - v, [t, th, r] = F.to(w * X[a] + u * X[b] + v * X[c], w * X[a + 1] + u * X[b + 1] + v * X[c + 1], w * X[a + 2] + u * X[b + 2] + v * X[c + 2], sd), k = Math.round(t * NT / 2); if (k < 0 || k > NT) continue; const q = (Math.round((th / (2 * Math.PI) + 1) * NA) % NA) + k * NA; if (r > R[q]) R[q] = r; } }
      for (let r = 0; r < 12; r++) { const Q = R.slice(); for (let k = 0; k <= NT; k++) for (let q = 0; q < NA; q++) if (!Q[k * NA + q]) { let m = 0, n = 0; for (const [a, b] of [[0, 1], [0, NA - 1], [1, 0], [-1, 0]]) { const kk = k + a; if (kk < 0 || kk > NT) continue; const v = Q[kk * NA + (q + b) % NA]; if (v) { m += v; n++; } } if (n) R[k * NA + q] = m / n; } } }
    F.r = (t, th, sd) => { const R = F.R[sd > 0 ? 0 : 1], x = Math.max(0, Math.min(NT - 1e-3, t * NT / 2)), y = (th / (2 * Math.PI) + 1) * NA, k = Math.floor(x), q = Math.floor(y), a = x - k, b = y - q, g = (kk, qq) => R[kk * NA + qq % NA]; return (g(k, q) * (1 - b) + g(k, q + 1) * b) * (1 - a) + (g(k + 1, q) * (1 - b) + g(k + 1, q + 1) * b) * a; };
    return F;
  }
  let herTube = null, hisTube = [null, null];
  function sleeve(g, P, skin, surfaces, o) {
    herTube ||= tube(refSkin, man.herInverses, META.pose, false); if (hisTube[0] !== skin) hisTube = [skin, tube(skin, body.skeleton.boneInverses, man.hang() - out() - open(), true)]; const A = herTube, B = hisTube[1], Z = man.size(), n = g.n, only = new Float32Array(n);
    for (let i = 0; i < n; i++) { if (!g.arm[i]) continue; const x = g.P[i * 3], sd = x > 0 ? 1 : -1, [t, th, r] = A.to(x, g.P[i * 3 + 1], g.P[i * 3 + 2], sd), f = Math.max(0, Math.min(1, (t - 0.12) / 0.3)), w = f * f * (3 - 2 * f); if (!w) continue; only[i] = w;
      const off = Math.max(0.006, r - A.r(t, th, sd)) * (1 + 0.5 * (Z - 1)), q = B.from(t, th, B.r(t, th, sd) + off + 0.004 * Z, sd); for (let a = 0; a < 3; a++) P[i * 3 + a] += w * (q[a] - P[i * 3 + a]); }
    for (let r = 0; r < 4; r++) { const [V, any] = offs(g, P, surfaces, o, only); if (!any) break; const U = even(g, V, 2, 0.4); for (let i = 0; i < n * 3; i++) P[i] += U[i]; }
  }
  // trousers cut for her hips: what stands further off him than it stood off her comes in
  function takeIn(g, P, S) {
    const N = normalsOf(P, g.Tw), V = new Float32Array(g.n * 3), o = [0, 0, 0, 0, 0];
    for (let i = 0; i < g.n; i++) { if (!S.near(P[i * 3], P[i * 3 + 1], P[i * 3 + 2], N[i * 3], N[i * 3 + 1], N[i * 3 + 2], null, o)) continue; const e = o[3] - g.tgt[i] - 0.004; if (e <= 0) continue; const c = Math.min(e * 0.5, 0.02); for (let a = 0; a < 3; a++) V[i * 3 + a] = -o[a] * c; }
    const U = even(g, V, 3); for (let i = 0; i < g.n * 3; i++) P[i] += U[i];
  }
  // a point the pushes threw out of line goes back between its neighbours
  function calm(g, P) {
    for (let r = 0; r < 4; r++) { let any = false; const Q = P.slice(); for (let i = 0; i < g.n; i++) { const s = g.st[i], m = g.st[i + 1] - s; if (m < 3) continue; const d = [0, 0, 0]; for (let q = s; q < s + m; q++) for (let a = 0; a < 3; a++) d[a] += Q[g.nb[q] * 3 + a] - g.P[g.nb[q] * 3 + a];
        let e = 0; for (let a = 0; a < 3; a++) { d[a] /= m; e += (Q[i * 3 + a] - g.P[i * 3 + a] - d[a]) ** 2; } if (e < 0.0009) continue; any = true; for (let a = 0; a < 3; a++) P[i * 3 + a] = g.P[i * 3 + a] + d[a]; } if (!any) break; }
  }
  // under his arms, where cloth is pressed between chest and arm: whatever lies between a top's hem and his shoulder at his
  // sides, and above the end of its sleeve, is under it, whichever way it faces
  function within(d) {
    if (d.g.m.slot === 'bottom') return () => false; if (d.g.inside && d.g.insideP === d.P) return d.g.inside;
    const Z = man.size(), sh = new THREE.Vector3().setFromMatrixPosition(body.skeleton.boneInverses[nameIx('upper_arm.L')].clone().invert()), a = -(man.hang() - out() - open()), ax = Math.cos(a), ay = Math.sin(a), g = d.g, P = d.P, T = [], along = (x, y) => (Math.abs(x) - sh.x) * ax + (y - sh.y) * ay;
    let lo = 9; for (let i = 0; i < g.n; i++) { if (g.arm[i] === 0) { if (P[i * 3 + 1] < lo) lo = P[i * 3 + 1]; } else if (g.arm[i] === 1 && g.edge[i] < 0.006) T.push(along(P[i * 3], P[i * 3 + 1])); }
    T.sort((p, q) => q - p); const cuff = T.length ? T[Math.floor(T.length * 0.45)] : 0;
    g.insideP = P; return g.inside = (x, y, arm) => arm > 0.55 ? along(x, y) < cuff - 0.03 * Z : Math.abs(x) > sh.x * 0.72 && y > lo + 0.04 && y < sh.y + 0.02 && along(x, y) < cuff - 0.03 * Z;
  }
  // a man's top falls straight from his chest: where hers follows the waist in, his keeps most of the way between chest and hem
  // (the bigger he is, the more it stays with his own V)
  function hang(g, P) {
    const Z = man.size(), chest = new THREE.Vector3().setFromMatrixPosition(body.skeleton.boneInverses[nameIx('upper_arm.L')].clone().invert()).y - 0.16 * Z; let lo = 9; for (let i = 0; i < g.n; i++) if (g.arm[i] === 0 && P[i * 3 + 1] < lo) lo = P[i * 3 + 1];
    const NB = 24, st = (chest - lo) / NB, w = new Float32Array(NB + 1), f = new Float32Array(NB + 1).fill(1); if (st <= 0.004) return;
    for (let i = 0; i < g.n; i++) { if (g.arm[i] !== 0) continue; const k = Math.round((P[i * 3 + 1] - lo) / st); if (k >= 0 && k <= NB) w[k] = Math.max(w[k], Math.abs(P[i * 3])); }
    const top = w[NB], bot = Math.max(w[0], w[1]), k0 = Math.max(0.15, 0.85 - 1.4 * (Z - 1)); for (let k = 0; k <= NB; k++) { const t = k / NB, want = bot + (top - bot) * t; if (w[k] > 0.02 && want > w[k]) f[k] = 1 + (want / w[k] - 1) * k0; }
    for (let i = 0; i < g.n; i++) { if (g.arm[i] !== 0) continue; const y = (P[i * 3 + 1] - lo) / st; if (y < 0 || y >= NB) continue; const k = Math.floor(y), t = y - k; P[i * 3] *= f[k] * (1 - t) + f[k + 1] * t; }
  }
  // his shoulders and sleeves move with the skin right under them: his joints sit elsewhere than hers, so the weights the
  // garment was made with would let his arm through when he raises it. Off him, the garment's own weights come back
  function follow(g, m, P, skin) {
    const on = !!(man && man.on) && g.m.slot !== 'bottom'; if (!on && !g.J0) return; if (!g.J0) { g.J0 = g.J.slice(); g.W0 = g.W.slice(); }
    g.J.set(g.J0); g.W.set(g.W0);
    if (on) {
      const n = g.n, B = BN.length, Z = man.size(), shY = new THREE.Vector3().setFromMatrixPosition(body.skeleton.boneInverses[nameIx('upper_arm.L')].clone().invert()).y, C = 0.05 * Z, grid = new Map(), key = (x, y, z) => (Math.round(x / C) + 200) * 1e6 + (Math.round(y / C) + 200) * 1e3 + Math.round(z / C) + 200;
      for (let i = herV; i < NV; i++) { if (!isSkin(i) || weldTo[i] !== i) continue; const k = key(skin[i * 3], skin[i * 3 + 1], skin[i * 3 + 2]); (grid.get(k) || grid.set(k, []).get(k)).push(i); }
      let A = new Float32Array(n * B), f = new Float32Array(n);
      for (let i = 0; i < n; i++) { const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], ar = g.arm[i], t = Math.max(0, Math.min(1, (y - shY + 0.36 * Z) / (0.2 * Z))); f[i] = ar === 0 ? t * t * (3 - 2 * t) : 1;
        let near = []; for (let r = 1; r <= 4 && near.length < 6; r++) { near = []; for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) for (let c = -r; c <= r; c++) for (const j of grid.get(key(x + a * C, y + b * C, z + c * C)) || []) { if (ar === 1 ? vArm[j] < 0.5 : ar === 0 && vArm[j] > 0.6) continue; if (skin[j * 3] * x < -1e-4 && Math.abs(x) > 0.05) continue; near.push([(skin[j * 3] - x) ** 2 + (skin[j * 3 + 1] - y) ** 2 + (skin[j * 3 + 2] - z) ** 2, j]); } }
        if (!near.length) { f[i] = 0; } near.sort((p, q) => p[0] - q[0]); let sum = 0; const h = (near.length ? near[0][0] : 0) + (0.02 * Z) ** 2;
        for (const [d, j] of near.slice(0, 8)) { const w = Math.exp(-(d - near[0][0]) / h); sum += w; for (let k = 0; k < 4; k++) A[i * B + bJ[j * 4 + k]] += w * bW[j * 4 + k]; } if (sum) for (let k = 0; k < B; k++) A[i * B + k] /= sum;
        for (let k = 0; k < B; k++) A[i * B + k] *= f[i]; for (let k = 0; k < 4; k++) A[i * B + g.J0[i * 4 + k]] += (1 - f[i]) * g.W0[i * 4 + k]; }
      for (let r = 0; r < 3; r++) { const Q = A.slice(); for (let i = 0; i < n; i++) { if (!f[i]) continue; const s = g.st[i], e = g.st[i + 1]; if (e === s) continue; for (let k = 0; k < B; k++) { let v = 0; for (let q = s; q < e; q++) v += Q[g.nb[q] * B + k]; A[i * B + k] = 0.5 * Q[i * B + k] + 0.5 * v / (e - s); } } }
      for (let i = 0; i < n; i++) { const o = []; for (let k = 0; k < B; k++) if (A[i * B + k] > 1e-4) o.push([A[i * B + k], k]); o.sort((p, q) => q[0] - p[0]); let sum = 0; for (let k = 0; k < 4; k++) sum += o[k] ? o[k][0] : 0; for (let k = 0; k < 4; k++) { g.J[i * 4 + k] = o[k] ? o[k][1] : 0; g.W[i * 4 + k] = o[k] ? o[k][0] / sum : 0; } }
    }
    const si = m.geometry.attributes.skinIndex, sw = m.geometry.attributes.skinWeight; for (let i = 0; i < g.v; i++) for (let k = 0; k < 4; k++) { si.array[i * 4 + k] = g.J[g.inv[i] * 4 + k]; sw.array[i * 4 + k] = g.W[g.inv[i] * 4 + k]; } si.needsUpdate = sw.needsUpdate = true;
  }
  function toRest(g, P, N) {        // back to the rest pose, with the weights it wears
    const n = g.n, R = new Float32Array(n * 3), M = new Float32Array(n * 3), o = [0, 0, 0, 0];
    for (let i = 0; i < n; i++) { blend(g.J, g.W, i, o); const c = o[0], s = o[1], d = c * c + s * s || 1, x = P[i * 3] - o[2], y = P[i * 3 + 1] - o[3]; R[i * 3] = (c * x + s * y) / d; R[i * 3 + 1] = (-s * x + c * y) / d; R[i * 3 + 2] = P[i * 3 + 2];
      const l = Math.sqrt(d); M[i * 3] = (c * N[i * 3] + s * N[i * 3 + 1]) / l; M[i * 3 + 1] = (-s * N[i * 3] + c * N[i * 3 + 1]) / l; M[i * 3 + 2] = N[i * 3 + 2]; }
    return [R, M];
  }

  // ---------- drawing ----------
  const coverable = [];     // her own meshes (skin, the painted shirt's bust panel) and their outlines
  function setCoverOn(m) { const g = m.geometry; if (!g.attributes.aCover) { g.setAttribute('aCover', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count), 1)); g.setAttribute('aEase', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3)); } if (!coverable.includes(m)) coverable.push(m); }
  for (const m of [body, ctx.panel].filter(Boolean)) setCoverOn(m);
  if (ctx.flare) { const g = ctx.flare.geometry, n = g.attributes.position.count; g.setAttribute('aEase', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('aCover', new THREE.BufferAttribute(new Float32Array(n), 1)); }

  function clothMat(tex, skirt) {
    const m = new THREE.MeshToonMaterial({ map: tex, gradientMap: ramp, side: THREE.DoubleSide });
    if (skirt) m.customProgramCacheKey = () => 'roxy-skirt';
    m.onBeforeCompile = sh => { coverShader(sh); if (skirt) legShader(sh); sh.uniforms.clothLit = LIT;
      sh.fragmentShader = 'uniform float clothLit;\n' + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n  if (!gl_FrontFacing) diffuseColor.rgb *= 0.55;')
        // the colours stay as vivid as her painted clothes: only part of the toon light's steps shows
        .replace('#include <opaque_fragment>', 'outgoingLight = mix(diffuseColor.rgb, outgoingLight, clothLit);\n#include <opaque_fragment>'); };
    return m;
  }
  const LIT = { value: 0.35 };
  function buildMesh(slot, g) {
    const old = mesh[slot]; if (old && old.userData.g === g) return old; if (old) drop(slot);
    const geo = new THREE.BufferGeometry(), v = g.v, si = new Uint8Array(v * 4), sw = new Float32Array(v * 4);
    for (let i = 0; i < v; i++) for (let k = 0; k < 4; k++) { si[i * 4 + k] = g.J[g.inv[i] * 4 + k]; sw[i * 4 + k] = g.W[g.inv[i] * 4 + k]; }
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(v * 3), 3)); geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(v * 3), 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(g.uv, 2)); geo.setAttribute('skinIndex', new THREE.Uint8BufferAttribute(si, 4)); geo.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
    geo.setAttribute('aCover', new THREE.BufferAttribute(new Float32Array(v), 1)); geo.setAttribute('aEase', new THREE.BufferAttribute(new Float32Array(v * 3), 3)); geo.setIndex(new THREE.BufferAttribute(g.T, 1));
    const m = new THREE.SkinnedMesh(geo, clothMat(null, g.name === 'Skirt')); m.bind(body.skeleton, body.bindMatrix); m.frustumCulled = false; m.castShadow = true; m.name = 'Roxy_' + g.name;
    body.parent.add(m); m.position.copy(body.position); m.quaternion.copy(body.quaternion);
    const om = outlineMat(OUTLINE, null), prev = om.onBeforeCompile; const sk = g.name === 'Skirt'; om.onBeforeCompile = s => { prev(s); coverShader(s); if (sk) legShader(s); }; if (sk) om.customProgramCacheKey = () => 'roxy-skirt-line';
    const ol = new THREE.SkinnedMesh(geo, om); ol.bind(body.skeleton, body.bindMatrix); ol.frustumCulled = false; body.parent.add(ol); ol.position.copy(body.position); ol.quaternion.copy(body.quaternion);
    m.userData = { g, outline: ol }; mesh[slot] = m; return m;
  }
  function drop(slot) { const m = mesh[slot]; if (!m) return; for (const o of [m, m.userData.outline]) { o.parent && o.parent.remove(o); o.material.dispose(); } m.geometry.dispose(); mesh[slot] = null; }

  // ---------- pictures ----------
  // the texture looks (PSX, N64, Clean), as on her painted clothes: made from the garment's own picture
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  function styled(img, kind) {
    const S = kind === 'psx' ? 512 : kind === 'n64' ? 288 : 512, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, S, S);
    if (kind !== 'clean') { const d = x.getImageData(0, 0, S, S), a = d.data, ST = 255 / (kind === 'psx' ? 15 : 31); for (let y = 0; y < S; y++) for (let i = 0; i < S; i++) { const p = 4 * (y * S + i), t = kind === 'psx' ? (BAYER[(y & 3) * 4 + (i & 3)] + 0.5) / 16 - 0.5 : 0; for (let k = 0; k < 3; k++) a[p + k] = Math.max(0, Math.min(255, Math.round(a[p + k] / ST + t) * ST)); } x.putImageData(d, 0, 0); }
    const t = new THREE.CanvasTexture(c); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    t.magFilter = kind === 'psx' ? THREE.NearestFilter : THREE.LinearFilter; t.minFilter = kind === 'psx' ? THREE.NearestMipmapNearestFilter : THREE.LinearMipmapLinearFilter; return t;
  }
  const imgCache = new Map();
  function image(w) {      // the picture a worn piece uses: its look's own, or the garment's
    const url = w.pic || (w.look && w.look !== 'base' ? w.look : null) || `${base}${w.g}.webp`;
    if (!imgCache.has(url)) { const p = new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('picture ' + url)); i.src = url; }); imgCache.set(url, p); p.catch(() => imgCache.delete(url)); if (imgCache.size > 80) imgCache.delete(imgCache.keys().next().value); }
    return imgCache.get(url);
  }
  function texFor(img, kind) {
    let m = texCache.get(img); if (!m) { texCache.set(img, m = {}); if (texCache.size > 24) { const [k, v] = texCache.entries().next().value; if (!SLOTS.some(s => mesh[s] && Object.values(v).includes(mesh[s].material.map))) { for (const t of Object.values(v)) t.dispose(); } texCache.delete(k); } }
    return m[kind] || (m[kind] = styled(img, kind));
  }

  // ---------- putting it together ----------
  const live = { top: null, jacket: null, bottom: null };   // what is loaded and drawn now: { w, g, img }
  let fitKey = '', dirtyAt = 0, last = null;
  const shapeKey = () => body.morphTargetInfluences.join();
  const shown = s => live[s] && !(hiddenFor && hiddenFor.has(s)) ? live[s] : null;
  function refit() {
    if (!META) return; who(); SINK.value = man && man.on ? 0.012 + 0.05 * (man.size() - 1) : 0.012;
    const key = SLOTS.map(s => shown(s) ? shown(s).g.name : '-').join() + '|' + shapeKey() + '|' + (state.shirt && !state.braOnly) + '|' + paintKey(); if (key === fitKey) { show(); return; } fitKey = key;
    const on = SLOTS.filter(shown);
    if (!on.length) { clearCover(); if (ctx.painted && ctx.painted()) { const t0 = performance.now(), skin = shaped(body.morphTargetInfluences), soft = softened(skin, softness()); easeAll(skin, soft); last = { ms: Math.round(performance.now() - t0), on }; } show(); return; }
    const t0 = performance.now(), skin = shaped(body.morphTargetInfluences), sN = normalsOf(skin, bodyTri, weldTo), soft = softened(skin, softness()), softS = new Surface(soft, bodyTri, normalsOf(soft, bodyTri, weldTo), bodyArm, null), skinS = new Surface(skin, bodyTri, sN, bodyArm, null), done = [], panelOn = ctx.panel && state.shirt && !state.braOnly && !(man && man.on);
    let panelS = null; if (panelOn) { const P = shapedOther(ctx.panel), T = ctx.panel.geometry.index.array; panelS = new Surface(P, T, normalsOf(P, T), null, null); }
    for (const s of on) {
      const g = live[s].g, m = buildMesh(s, g), P = fit(g, soft, [[softS, null, true], [skinS, 0.004, true, 0.05], ...(panelS && s !== 'bottom' ? [[panelS, 0.008, false]] : []), ...done.map(d => [d.S, s === 'jacket' ? 0.007 : 0.005, false])]), N = normalsOf(P, g.Tw); follow(g, m, P, skin); const [R, RN] = toRest(g, P, N);
      const pa = m.geometry.attributes.position, na = m.geometry.attributes.normal; for (let i = 0; i < g.v; i++) { const j = g.inv[i] * 3; pa.array[i * 3] = R[j]; pa.array[i * 3 + 1] = R[j + 1]; pa.array[i * 3 + 2] = R[j + 2]; na.array[i * 3] = RN[j]; na.array[i * 3 + 1] = RN[j + 1]; na.array[i * 3 + 2] = RN[j + 2]; } pa.needsUpdate = na.needsUpdate = true;
      done.push({ s, g, P, N, S: new Surface(P, g.Tw, N, g.arm, g.edge), m });
    }
    // what is under what
    const ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const under = (S, x, y, z, nx, ny, nz, far, part, back = 0.045) => { const e = S.through(x, y, z, nx, ny, nz, -back, far, part); return e < 0 ? 0 : ss(0.012, 0.034, e); };
    // the skin: the cloth goes where the skin goes, so what a garment covers is the same on every shape; worked out once, on the shape it was made on
    for (const me of coverable) {
      const isBody = me === body, C = me.geometry.attributes.aCover, n = C.count; C.array.fill(0);
      for (const d of done) { const key = isBody ? 'body' : 'panel'; let c = (d.g.cover ||= {})[key];
        if (!c) { c = d.g.cover[key] = new Float32Array(n); const f = ctx.influencesOf(META.sliders), P = isBody ? refSkin : shapedOther(me, f), N = isBody ? refN : normalsOf(P, me.geometry.index.array), S = new Surface(d.g.P, d.g.Tw, normalsOf(d.g.P, d.g.Tw), d.g.arm, d.g.edge);
          const far = d.g.name === 'Skirt' ? 0.16 : 0.11;
          for (let i = 0; i < n; i++) if (!isBody || isSkin(i)) { const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], nx = N[i * 3], nz = N[i * 3 + 2], part = isBody ? (vArm[i] > 0.6 ? 1 : vArm[i] < 0.3 ? 0 : null) : 0; c[i] = under(S, x, y, z, nx, N[i * 3 + 1], nz, far, part);
            // under a bust the cloth hangs away from her: look straight out from her middle as well
            if (c[i] < 0.99 && part === 0) { const l = Math.hypot(nx, nz); c[i] = Math.max(c[i], l > 0.25 ? under(S, x, y, z, nx / l, 0, nz / l, far + 0.05, 0) : under(S, x, y, z, 0, 0, z > 0 ? 1 : -1, far + 0.05, 0)); } }
          if (isBody) { fillHoles(c, P, d.g.P, d.s === 'bottom'); for (let i = 0; i < n; i++) if (weldTo[i] !== i) c[i] = Math.max(c[i], c[weldTo[i]]); } }
        for (let i = 0; i < n; i++) if (c[i] > C.array[i]) C.array[i] = c[i]; }
      // his muscles move him further than her sliders ever do: look again on the shape he has now
      if (isBody && man && man.on) { const z = man.size(); for (const d of done) { const inside = within(d); for (let i = herV; i < n; i++) if (isSkin(i) && inside(skin[i * 3], skin[i * 3 + 1], vArm[i])) C.array[i] = 1; }
        for (const d of done) { const c = new Float32Array(n); for (let i = herV; i < n; i++) if (C.array[i] < 0.99 && isSkin(i)) { const nx = sN[i * 3], nz = sN[i * 3 + 2], l = Math.hypot(nx, nz), part = vArm[i] > 0.6 ? 1 : vArm[i] < 0.3 ? 0 : null; c[i] = under(d.S, skin[i * 3], skin[i * 3 + 1], skin[i * 3 + 2], nx, sN[i * 3 + 1], nz, 0.11 * z, part, 0.06 * z); if (c[i] < 0.99 && part === 0 && l > 0.25) c[i] = Math.max(c[i], under(d.S, skin[i * 3], skin[i * 3 + 1], skin[i * 3 + 2], nx / l, 0, nz / l, 0.16 * z, 0, 0.06 * z)); }
        for (let i = herV; i < n; i++) if (weldTo[i] !== i) c[weldTo[i]] = Math.max(c[i], c[weldTo[i]]); for (let i = herV; i < n; i++) C.array[i] = Math.max(C.array[i], c[weldTo[i]]); } }
      C.needsUpdate = true;
    }
    easeAll(skin, soft);
    const zz = man && man.on ? man.size() : 1;
    done.forEach((d, k) => { const c = new Float32Array(d.g.n); if (man && man.on) for (let j = k + 1; j < done.length; j++) { const inside = within(done[j]); for (let i = 0; i < d.g.n; i++) if (inside(d.P[i * 3], d.P[i * 3 + 1], d.g.arm[i] === 1 ? 1 : d.g.arm[i] === 2 ? 0.5 : 0)) c[i] = 1; } for (let j = k + 1; j < done.length; j++) for (let i = 0; i < d.g.n; i++) if (c[i] < 0.99) c[i] = Math.max(c[i], under(done[j].S, d.P[i * 3], d.P[i * 3 + 1], d.P[i * 3 + 2], d.N[i * 3], d.N[i * 3 + 1], d.N[i * 3 + 2], 0.07 * zz, d.g.arm[i] === 2 ? null : d.g.arm[i], 0.045 * zz));
      const C = d.m.geometry.attributes.aCover; for (let i = 0; i < d.g.v; i++) C.array[i] = c[d.g.inv[i]]; C.needsUpdate = true; });
    last = { ms: Math.round(performance.now() - t0), on }; show();
  }
  // skin left bare in the middle of a garment (between the thighs, in a deep fold) with cloth all round it counts as covered
  let bodyNb = null;
  function neighbours() { if (!bodyNb) { const N = Array.from({ length: NV }, () => new Set()); for (const { T } of sets) for (let t = 0; t < T.length; t += 3) { const v = [0, 1, 2].map(k => weldTo[T[t + k]]); for (const [a, b] of [[0, 1], [1, 2], [2, 0]]) { N[v[a]].add(v[b]); N[v[b]].add(v[a]); } } bodyNb = N.map(x => [...x]); } return bodyNb; }
  // her shape as cloth feels it: how far the sliders moved her skin, evened out, so a sharp elbow or hip doesn't come to a point in the cloth
  function softened(skin, rounds) {
    const nb = neighbours(), n = NV; let D = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) D[i] = skin[i] - refSkin[i];
    for (let r = 0; r < rounds; r++) { const E = D.slice(); for (let i = 0; i < n; i++) { const l = nb[i]; if (weldTo[i] !== i || !l.length) continue; for (let a = 0; a < 3; a++) { let m = 0; for (const j of l) m += D[j * 3 + a]; E[i * 3 + a] = D[i * 3 + a] * 0.4 + m / l.length * 0.6; } } D = E; }
    const P = new Float32Array(n * 3); for (let i = 0; i < n; i++) for (let a = 0; a < 3; a++) P[i * 3 + a] = refSkin[i * 3 + a] + D[weldTo[i] * 3 + a]; return P;
  }
  function fillHoles(c, P, G, legs) {
    const n = c.length; neighbours();
    const lo = [9, 9, 9], hi = [-9, -9, -9], seen = new Uint8Array(n); for (let i = 0; i < G.length; i++) { const a = i % 3; if (G[i] < lo[a]) lo[a] = G[i]; if (G[i] > hi[a]) hi[a] = G[i]; }
    if (legs) for (let i = 0; i < n; i++) if (!isSkin(i) && Math.abs(P[i * 3]) < 0.12 && P[i * 3 + 1] > lo[1] + 0.03 && P[i * 3 + 1] < hi[1] - 0.04) c[i] = 1;     // the strip that joins her thighs, which no painted clothes reach
    if (!legs) for (let i = 0; i < n; i++) { const x = Math.abs(P[i * 3]), y = P[i * 3 + 1]; if (x > 0.14 && x < 0.26 && y > 1.2 && y < 1.46 && Math.abs(P[i * 3 + 2]) < 0.1) c[i] = 1; }     // where an arm goes into her body, inside the shoulder: always under a sleeve
    for (let s = 0; s < n; s++) { if (weldTo[s] !== s || seen[s] || c[s] > 0.99 || !isSkin(s) || (legs && vArm[s] > 0.1)) continue; const L = [s]; seen[s] = 1; let inside = true;
      for (let q = 0; q < L.length; q++) { const i = L[q]; for (let a = 0; a < 2; a++) if (P[i * 3 + a] < lo[a] + 0.015 || P[i * 3 + a] > hi[a] - 0.015) inside = false; for (const j of bodyNb[i]) if (!seen[j] && c[j] <= 0.99 && isSkin(j)) { seen[j] = 1; L.push(j); if (legs && vArm[j] > 0.1) inside = false; } }
      if (inside) for (const i of L) c[i] = 1; }
  }
  function shapedOther(me, inf = body.morphTargetInfluences) {      // the bust panel: its own vertices with the same shapes (no arm bones there)
    const g = me.geometry, A = g.attributes.position , M = g.morphAttributes.position, P = new Float32Array(A.count * 3);
    for (let i = 0; i < A.count; i++) for (let a = 0; a < 3; a++) { let v = A.getComponent(i, a); for (let k = 0; k < inf.length; k++) if (inf[k]) v += inf[k] * M[k].getComponent(i, a); P[i * 3 + a] = v; } return P;
  }
  // Under cloth her skin takes the evened shape too, so a sharp elbow or hip can't come through next to a hem. Roxy's painted
  // clothes are drawn on the skin itself: there the evened shape is the cloth's own (ctx.painted: where they are). Bare skin
  // never moves. The bust panel and the loose trouser legs go with the nearest spot of her body.
  const nearOf = new Map(), paintKey = () => { const p = ctx.painted && ctx.painted(); return p ? p.key : ''; };
  function nearest(me) {
    if (nearOf.has(me)) return nearOf.get(me); const Q = shapedOther(me, ctx.influencesOf(META.sliders)), nb = neighbours(), n = Q.length / 3, L = new Uint32Array(n);
    for (let i = 0; i < n; i++) { let best = 9; for (let j = 0; j < herV; j++) { if (weldTo[j] !== j || vArm[j] > 0.3 || !nb[j].length) continue; const d = (refSkin[j * 3] - Q[i * 3]) ** 2 + (refSkin[j * 3 + 1] - Q[i * 3 + 1]) ** 2 + (refSkin[j * 3 + 2] - Q[i * 3 + 2]) ** 2; if (d < best) { best = d; L[i] = j; } } }
    nearOf.set(me, L); return L;
  }
  const step = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  function easeAll(skin, soft) {
    const C = body.geometry.attributes.aCover.array, W = new Float32Array(NV), nb = neighbours(), P = ctx.painted && ctx.painted(), o = [0, 0, 0, 0];
    if (P) {        // how much of each spot is painted cloth, evened a little so a hem has no step
      const at = P.sample(); let w = new Float32Array(NV); for (let i = 0; i < NV; i++) if (isSkin(i)) { const j = weldTo[i]; w[j] = Math.max(w[j], at(i)); }
      for (let r = 0; r < 2; r++) { const v = w.slice(); for (let i = 0; i < NV; i++) if (weldTo[i] === i && nb[i].length) { let m = 0; for (const j of nb[i]) m += w[j]; v[i] = Math.min(w[i], (w[i] + m / nb[i].length) / 2); } w = v; }
      for (let i = 0; i < NV; i++) { const j = weldTo[i], y = refSkin[j * 3 + 1]; W[i] = w[j] * step(0.10, 0.24, y) * (vArm[j] > 0.3 ? 1 : 1 - step(1.42, 1.52, y)); }     // the ankles and the neck stay where the feet and the head are
    }
    for (let i = 0; i < NV; i++) { W[i] = Math.max(W[i], Math.min(1, C[i] * 1.6)); if (!nb[weldTo[i]].length) W[i] = 0; }
    for (let i = 0; i < NV; i++) if (weldTo[i] !== i) W[weldTo[i]] = Math.max(W[weldTo[i]], W[i]);
    const E = body.geometry.attributes.aEase;
    for (let i = 0; i < NV; i++) { const w = W[weldTo[i]]; if (!w) { E.array[i * 3] = E.array[i * 3 + 1] = E.array[i * 3 + 2] = 0; continue; } const x = soft[i * 3] - skin[i * 3], y = soft[i * 3 + 1] - skin[i * 3 + 1]; blend(bJ, bW, i, o); const c = o[0], q = o[1], d = c * c + q * q || 1; E.array[i * 3] = w * (c * x + q * y) / d; E.array[i * 3 + 1] = w * (-q * x + c * y) / d; E.array[i * 3 + 2] = w * (soft[i * 3 + 2] - skin[i * 3 + 2]); }
    E.needsUpdate = true;
    for (const me of [ctx.panel, ctx.flare]) { if (!me) continue; const L = nearest(me), A = me.geometry.attributes.aEase, K = me.geometry.attributes.aCover; for (let i = 0; i < L.length; i++) { const j = L[i], w = Math.max(W[j], Math.min(1, K.array[i] * 1.6)); for (let a = 0; a < 3; a++) A.array[i * 3 + a] = w * (soft[j * 3 + a] - skin[j * 3 + a]); } A.needsUpdate = true; }
  }
  function clearCover() { for (const m of [...coverable, ctx.flare].filter(Boolean)) { const C = m.geometry.attributes.aCover, E = m.geometry.attributes.aEase; E.array.fill(0); E.needsUpdate = true; C.array.fill(0); C.needsUpdate = true; } }
  function show() { const ol = ctx.outlineOn(); for (const s of SLOTS) { const m = mesh[s], on = !!shown(s); if (!m) continue; m.visible = on; m.userData.outline.visible = on && ol; if (on) { const t = texFor(live[s].img, state.texLook); if (m.material.map !== t) { const first = !m.material.map; m.material.map = t; if (first) m.material.needsUpdate = true; } } } }

  const SOFT = 4, softness = () => man && man.on ? 0 : SOFT;     // his shape is even already, and it is a long way from hers: evening it more would leave her hips in his trousers
  let token = {};
  // w: { g: name, look: address of a picture (or nothing for the garment's own), id, name } or null to take it off
  async function wear(slot, w, quiet) {
    const tk = token[slot] = {}; worn[slot] = w || null;
    if (!w) { live[slot] = null; drop(slot); fitKey = ''; refit(); if (!quiet) ctx.onChange && ctx.onChange(slot, null); return true; }
    const [g, img] = await Promise.all([garment(w.g), image(w)]); if (token[slot] !== tk) return false;
    live[slot] = { w, g, img }; if (mesh[slot] && mesh[slot].userData.g !== g) { drop(slot); fitKey = ''; }
    refit(); if (!quiet) ctx.onChange && ctx.onChange(slot, w); return true;
  }
  // how thick her legs are at the hip, the knee and the ankle (her sliders), and where the joints are now
  const _p = new THREE.Vector3(); let legKey = ''; const JN = ['upper_leg.L', 'lower_leg.L', 'foot.L', 'upper_leg.R', 'lower_leg.R', 'foot.R'];
  LEGS.legP.value = JN.map(() => new THREE.Vector3()); LEGS.legR.value = [0.1, 0.07, 0.05, 0.1, 0.07, 0.05];
  function legs() {
    const m = mesh.bottom; if (!m || !m.visible || m.userData.g.name !== 'Skirt') return;
    const k = shapeKey(); if (k !== legKey) { legKey = k; const P = shaped(body.morphTargetInfluences), J = JN.map(n => new THREE.Vector3().setFromMatrixPosition(body.skeleton.boneInverses[nameIx(n)].clone().invert()));
      for (const s of [0, 3]) { const R = [0, 0, 0]; for (let i = 0; i < NV; i++) { const n = BN[SI.getX(i)], y = P[i * 3 + 1]; if (!isSkin(i) || !/leg/.test(n) || (P[i * 3] > 0) !== (s === 0)) continue; const d = Math.hypot(P[i * 3] - J[s].x, P[i * 3 + 2] - J[s].z);
          const z = y < 0.72 && y > 0.56 ? 0 : y <= 0.52 && y > 0.4 ? 1 : y < 0.2 ? 2 : -1; if (z >= 0 && d > R[z]) R[z] = d; }
        R.forEach((r, j) => { LEGS.legR.value[s + j] = (r || 0.06) * 0.95 + 0.010; }); } }
    JN.forEach((n, i) => { B(n).getWorldPosition(_p); m.worldToLocal(_p); LEGS.legP.value[i].copy(_p); });
  }
  // each frame: follow the sliders while they move (cheap enough to do at once: a few hundredths of a second)
  let seen = '';
  function tick() { if (!META || !(SLOTS.some(s => live[s]) || paintKey() || fitKey)) return; const k = shapeKey() + paintKey(); if (k !== seen) { seen = k; if (performance.now() - dirtyAt > (last ? Math.min(250, last.ms * 3) : 50)) { dirtyAt = performance.now(); refit(); } else pendingFit = true; } else if (pendingFit) { pendingFit = false; dirtyAt = performance.now(); refit(); } }
  let pendingFit = false;
  // how much further out her arms hang with this on; his, the bigger he is
  // a bigger chest and arm press on each other: his tops are made with the arms a little further out, so there is room for cloth between
  let OPEN = 0.5; const open = () => man && man.on ? OPEN * (man.size() - 1) : 0;
  function out() { return (shown('jacket') ? 0.07 : shown('top') ? 0.02 : 0) * (man && man.on ? 1 + 6 * (man.size() - 1) : 1); }
  // draw something with some slots put away or swapped (the catalogue's pictures), then as before
  function without(slots, fn) { const was = hiddenFor; hiddenFor = new Set([...(was || []), ...slots]); refit(); try { return fn(); } finally { hiddenFor = was; refit(); } }
  function trying(slot, w, g, img, fn) {      // g and img already loaded (prepare)
    const was = live[slot], m = mesh[slot], h = hiddenFor; mesh[slot] = null; live[slot] = { w, g, img }; if (m) { m.visible = false; m.userData.outline.visible = false; } hiddenFor = h ? new Set([...h].filter(x => x !== slot)) : null; fitKey = ''; refit();
    try { return fn(); } finally { drop(slot); mesh[slot] = m; live[slot] = was; hiddenFor = h; fitKey = ''; refit(); }
  }
  const prepare = w => Promise.all([garment(w.g), image(w)]);
  return { legs, load, wear, worn: () => ({ ...worn }), meta: () => META, tick, refit, show, without, trying, prepare, live: s => live[s], info: () => last, LIT, SLOTS, mesh,
    covers: s => s === 'top' ? !!shown('top') : s === 'bottom' ? !!shown('bottom') : !!shown('jacket'),
    armsOut: out };
}
