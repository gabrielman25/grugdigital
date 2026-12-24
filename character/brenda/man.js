/* man.js: him. The man's body is not a second system: man.bin (written by build.py) adds to her body file
   - his own skin mesh (torso rings, arms and legs as tubes), as extra vertices on the same strips and bones. Each one also
     has a place on her body, which is what the shaders and the clothes read as the rest pose;
   - shape keys: Man (slim), ManMid, ManBig, ManMax, and one for each of his sliders. Her own vertices, the feet, the shoe shell and
     the loose trouser legs have them too, so whatever is fitted to her skin follows him the way it follows a slider;
   - where his joints are for each key.
   With him off nothing of this is drawn or used: her triangles, bones and keys are the ones of body.glb. */
export const MAN_SLIDERS = [['build', 'Build', 0, 100, 40], ['ManChest', 'Chest', -100, 100, 0], ['ManShoulders', 'Shoulders', -100, 100, 0], ['ManArms', 'Arms', -100, 100, 0], ['ManForearms', 'Forearms', -100, 100, 0],
  ['ManNeck', 'Neck', -60, 100, 0], ['ManWaist', 'Waist', -60, 100, 0], ['ManBelly', 'Belly', 0, 100, 0], ['ManLegLength', 'Leg length', -100, 100, 0], ['ManLegs', 'Leg size', -60, 100, 0]];
const HER_ONLY = ['Neck', 'Party', 'Sleeves', 'BIGARMS', 'Hips', 'Bust', 'Belly', 'HipsSlim', 'Waist', 'BustFlat', 'Ankle', 'Calf', 'Thigh', 'ShirtDrape'];
export async function makeMan({ THREE, parts, body, url = './man.bin' }) {
  const buf = await (await fetch(url)).arrayBuffer(), n0 = new DataView(buf).getUint32(4, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, n0))), at = 8 + n0;
  const TY = { f4: Float32Array, u2: Uint16Array, i2: Int16Array, i1: Int8Array }, get = k => { const v = H.views[k]; return v ? new TY[v[2]](buf, at + v[0], v[1]) : null; };
  const g = body.geometry, NH = g.attributes.position.count, N = H.n, herIndex = g.index;
  const grow = (A, add) => { const o = new A.array.constructor(A.array.length + add.length); o.set(A.array); o.set(add, A.array.length); return new THREE.BufferAttribute(o, A.itemSize, A.normalized); };
  const src = { position: 'pos', normal: 'nrm', uv: 'uv0', uv1: 'uv1', uv2: 'uv2', skinIndex: 'J', skinWeight: 'W' };
  for (const k of Object.keys(g.attributes)) g.setAttribute(k, src[k] ? grow(g.attributes[k], get(src[k])) : grow(g.attributes[k], new Float32Array(N * g.attributes[k].itemSize)));
  // her shape keys on his vertices, then his keys on every part
  const zero = new Float32Array(N * 3); H.her.forEach((k, i) => { const q = get('h_' + k), d = q ? Float32Array.from(q, v => v * H.hsc) : zero; g.morphAttributes.position[i] = grow(g.morphAttributes.position[i], d); if (g.morphAttributes.normal) g.morphAttributes.normal[i] = grow(g.morphAttributes.normal[i], zero); });
  for (const m of parts) { const G = m.geometry, D = m.morphTargetDictionary, name = m.material.name; m.userData.partName = name;
    for (const K of H.keys) { const p = get(`${K.name}/${name}/p`), n = get(`${K.name}/${name}/n`); D[K.name] = G.morphAttributes.position.length; m.morphTargetInfluences.push(0);
      G.morphAttributes.position.push(new THREE.BufferAttribute(Float32Array.from(p, v => v * K.sc), 3)); if (G.morphAttributes.normal) G.morphAttributes.normal.push(new THREE.BufferAttribute(Float32Array.from(n, v => v * 2 / 127), 3)); } }
  const hisIndex = new THREE.BufferAttribute(get('idx').slice(), 1);
  // ---------- joints ----------
  const sk = body.skeleton, bones = sk.bones, order = H.joints.map(n => bones.findIndex(b => b.name === n.replace(/[.\[\]:\/]/g, ''))), inv0 = sk.boneInverses.map(m => m.clone()), pos0 = bones.map(b => b.position.clone()), W0 = inv0.map(m => m.clone().invert());
  const skels = [...new Set(parts.map(m => m.skeleton))];
  let key = ''; const W0y = new THREE.Vector3().setFromMatrixPosition(W0[order[H.joints.indexOf('head')]]).y;
  const S = { on: false, v: Object.fromEntries(MAN_SLIDERS.map(s => [s[0], s[4]])), NH, N, herIndex, hisIndex, herInverses: inv0 };
  S.stamp = () => S.on ? JSON.stringify(S.v) : 'her';
  const at3 = A => { const u = Math.max(0, Math.min(100, S.v.build)) / 100 * 3, a = Math.min(2, Math.floor(u)); return A[a] + (A[a + 1] - A[a]) * (u - a); };
  S.size = () => at3(H.G); S.head = () => S.on ? at3(H.head) : 1;      // how big the whole of him is, and his head (it grows only a little)
  const inf = () => { const u = S.v.build / 100 * 3, c = x => Math.max(0, Math.min(1, x)), o = { Man: 1, ManMid: c(u), ManBig: c(u - 1), ManMax: c(u - 2) }, g = S.size() / H.Gs; for (const [k] of MAN_SLIDERS) if (k !== 'build') o[k] = S.v[k] / 100 * g; return o; };
  S.hang = () => { const f = inf(); return H.keys.reduce((s, K) => s + (f[K.name] || 0) * K.hang, 0); };
  S.legX = () => { const f = inf(), i = H.joints.indexOf('upper_leg.L'); return H.keys.reduce((s, K) => s + (f[K.name] || 0) * K.joints[i][0], 0.1483); };
  S.height = () => { const f = inf(), i = H.joints.indexOf('head'); return S.on ? H.keys.reduce((s, K) => s + (f[K.name] || 0) * K.joints[i][1], W0y) + 0.40 * S.head() : 1.95; };      // from the floor to the top of his head, about
  // where a height on her torso (a hem) is on him now
  S.waist = y0 => { const P = g.attributes.position, M = g.morphAttributes.position, I = body.morphTargetInfluences; let s = 0, n = 0; for (let i = NH; i < NH + N; i++) if (Math.abs(P.getY(i) - y0) < 0.002 && Math.abs(P.getX(i)) < 0.25) { let y = P.getY(i); for (let k = 0; k < I.length; k++) if (I[k]) y += I[k] * M[k].getY(i); s += y; n++; } return n ? s / n : y0; };
  // how strongly the lines of his chest show: over clothes, on bare skin
  S.forms = () => { const b = S.v.build / 100, c = S.v.ManChest / 100, k = Math.max(0, Math.min(1, (b - 0.08) / 0.5 + 0.35 * c)); return [k, 0.22 + 0.78 * k]; };
  function apply() {
    const f = inf(); for (const m of parts) for (const K of H.keys) m.morphTargetInfluences[m.morphTargetDictionary[K.name]] = S.on ? f[K.name] || 0 : 0;
    if (!S.on) { bones.forEach((b, i) => b.position.copy(pos0[i])); for (const s of skels) s.boneInverses.forEach((m, i) => m.copy(inv0[i])); return; }
    const W = W0.map(m => m.clone()); order.forEach((bi, j) => { const p = new THREE.Vector3().setFromMatrixPosition(W0[bi]); for (const K of H.keys) { const w = f[K.name] || 0; if (w) { p.x += w * K.joints[j][0]; p.y += w * K.joints[j][1]; p.z += w * K.joints[j][2]; } } W[bi].setPosition(p); });
    bones.forEach((b, i) => { const p = new THREE.Vector3().setFromMatrixPosition(W[i]), pi = bones.indexOf(b.parent); b.position.copy(pi >= 0 ? p.applyMatrix4(W[pi].clone().invert()) : p); });
    for (const s of skels) s.boneInverses.forEach((m, i) => m.copy(W[i]).invert());
  }
  // called before every pose: her own keys stay at nought on him, and his joints follow his sliders
  S.sync = () => {
    if (S.on) for (const m of parts) for (const k of HER_ONLY) { const i = m.morphTargetDictionary[k]; if (i !== undefined) m.morphTargetInfluences[i] = 0; }
    const k = S.stamp(); if (k === key) return false; key = k; apply(); return true;
  };
  S.set = on => { S.on = !!on; if (g.index !== (S.on ? hisIndex : herIndex)) g.setIndex(S.on ? hisIndex : herIndex); key = ''; return S.sync(); };
  // whose vertex is it: the ones drawn now (her hands are his too)
  const hands = new Set(bones.map((b, i) => /^hand/.test(b.name) ? i : -1)), hand = i => { let w = 0, j = 0; for (let k = 0; k < 4; k++) { const x = g.attributes.skinWeight.getComponent(i, k); if (x > w) { w = x; j = g.attributes.skinIndex.getComponent(i, k); } } return hands.has(j); };
  S.mine = i => S.on ? i >= NH || hand(i) : i < NH;
  body.userData.man = S; S.sync(); return S;
}
