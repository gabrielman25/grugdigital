/* Her as a 3D model, in two files (read character/vtuber/README.md):
   - a .glb for games and any 3D project: metres, her feet on the ground, facing +Z (glTF's front), her skeleton and
     eleven clips (Idle, Talk, Walk, Run, Sprint, Jump, Wave, Slap, Kick, Death, Dance); the four faces ride along as
     KHR_materials_variants, so an engine that reads them can blink and talk, and any other shows the neutral one.
   - a .tuber for GrugTuber (/grugtuber/app), the VTuber app: read src/grugtuber/TUBER.md ("3D: kind rig"). What
     follows describes it; the .glb is the same model with the differences above.

   One binary glTF with the GRUG_tuber extension (required, so other glTF readers refuse it):
   - her body, clothes, shoes, accessories and style pieces as they are now, skinned to her skeleton. The shape sliders
     are baked into the shapes (no shape keys in the file), the toon materials become plain ones (no metal, fully rough),
     and the outlines are left out. 1 unit = 1 stud, she faces -Z, the origin is in her chest (where an R6's
     HumanoidRootPart is), so GrugTuber frames her from the hips up like its other characters.
   - the head is the studio's own, built again with four faces (neutral, blink, talk, talk_blink): the studio's face
     drawn with the eyes shut and with a talking mouth, the way the Avatar Maker's .tuber does it. They are
     KHR_materials_variants on the face, named Face_<face>.
   - two clips sampled from her own animations at 24 frames a second: Idle_Loop (her idle) and Idle_Talking_Loop (the
     idle with her hands talking). Tails sway and wings flap in both (their bones and pivots have tracks too).
   - GRUG_tuber says kind "rig", the head bone (head), the torso bone (chest), the two clips and the faces. */
import * as THREE from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';

export const FACES = ['neutral', 'blink', 'talk', 'talk_blink'];
const TALK_FOR = { 1: 2, 2: 4, 4: 2, 8: 4 };   // mouth → the mouth it talks with (as the Avatar Maker); any other → 2
const FPS = 24;

function glbSplit(u8) {
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength), n = dv.getUint32(12, true);
  return { j: JSON.parse(new TextDecoder().decode(u8.subarray(20, 20 + n))), bin: u8.slice(28 + n, 28 + n + dv.getUint32(20 + n, true)) };
}
function glbJoin(j, bin) {
  const pad = n => (4 - n % 4) % 4; j.buffers = [{ byteLength: bin.byteLength }];
  const js = new TextEncoder().encode(JSON.stringify(j)), jl = js.length + pad(js.length), bl = bin.byteLength + pad(bin.byteLength);
  const out = new Uint8Array(28 + jl + bl), dv = new DataView(out.buffer);
  dv.setUint32(0, 0x46546C67, true); dv.setUint32(4, 2, true); dv.setUint32(8, out.length, true);
  dv.setUint32(12, jl, true); dv.setUint32(16, 0x4E4F534A, true); out.set(js, 20); out.fill(32, 20 + js.length, 20 + jl);
  dv.setUint32(20 + jl, bl, true); dv.setUint32(24 + jl, 0x004E4942, true); out.set(bin, 28 + jl); return out;
}

/* the studio's head with four faces: its R6 file, built with state.head holding the four pictures */
async function headWithFaces(W) {
  const C = W.__creator, A = C && C.ANIM, D = C && C.D, F = C && C.FACE;
  const st = W.eval('state'), E0 = W.EMOTIONS, H0 = st.head, F0 = W.HEAD_FACE;
  const parts = !st.head && A && D && F && typeof W.headTex === 'function';
  // the studio's file comes from its own frame: copy it into this page's realm (instanceof checks in GLTFLoader)
  const mine = async x => new Uint8Array(typeof x.arrayBuffer === 'function' ? await x.arrayBuffer() : x.buffer || x).slice().buffer;
  if (!parts) return { buf: await mine(await W.buildCharacterGLB()), faces: ['open'] };
  const keep = { t: A.blinkT, d: A.blinkDur, m: D.mouth.i, pop: Object.assign({}, A.pop), up: A.browUp, nb: A.nextBlink };
  const hex = (W.document.querySelector('#skin') || {}).value || '#f2c39a', rgb = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  // the studio's own face, drawn with the eyes shut or open and this mouth: it redraws window.HEAD_FACE on its next frame
  // once ANIM is marked dirty (the Avatar Maker's .tuber does the same)
  const frames = () => new Promise(r => { let done = false; const go = () => { if (!done) { done = true; r(); } }; W.requestAnimationFrame(() => W.requestAnimationFrame(go)); setTimeout(go, 700); });
  const shot = async (blink, mouth) => {
    A.nextBlink = 1e9; A.blinkDur = 1; A.blinkT = blink ? 0.5 : 9; D.mouth.i = mouth; for (const k in A.pop) A.pop[k] = 9; A.browUp = 9; A.dirty = true;
    await frames();
    const f = W.HEAD_FACE, c = W.document.createElement('canvas'); c.width = f.width; c.height = f.height; c.getContext('2d').drawImage(f, 0, 0); c.faceW = f.faceW; return c;
  };
  let out;
  try {
    const m = F.mouth.i, talk = TALK_FOR[m] != null ? TALK_FOR[m] : (m === 2 ? 4 : 2);
    const shots = { neutral: await shot(0, m), blink: await shot(1, m), talk: await shot(0, talk), talk_blink: await shot(1, talk) }, heads = {};
    for (const k of FACES) { W.HEAD_FACE = shots[k]; heads[k] = W.headTex(rgb); }
    W.HEAD_FACE = F0;
    st.head = Object.assign({ open: heads.neutral }, heads); W.EMOTIONS = FACES.slice();
    out = await W.buildCharacterGLB();
  } finally {
    W.EMOTIONS = E0; st.head = H0; W.HEAD_FACE = F0;
    A.blinkT = keep.t; A.blinkDur = keep.d; D.mouth.i = keep.m; Object.assign(A.pop, keep.pop); A.browUp = keep.up; A.nextBlink = keep.nb; A.dirty = true;
  }
  return { buf: await mine(out), faces: FACES };
}

/* a material GrugTuber lights well: the toon colour and picture, no metal, fully rough */
function plain(src) {
  if (!src) return src;
  let map = src.map || null;
  if (map && map.channel) { map = map.clone(); map.channel = 0; }   // the body's clothes use its second UV set: the file gets them as its only one
  const m = new THREE.MeshStandardMaterial({ name: src.name || '', color: src.color ? src.color.clone() : 0xffffff, map, side: src.side,
    transparent: !!src.transparent, alphaTest: src.alphaTest || 0, roughness: 1, metalness: 0, vertexColors: !!src.vertexColors });
  if (src.opacity < 1) m.opacity = src.opacity;
  return m;
}
const isOutline = o => o.userData.isOutline || (o.material && !Array.isArray(o.material) && o.material.isMeshBasicMaterial && o.material.side === THREE.BackSide);
/* a skinned or plain mesh's shape with its shape keys baked in, and only what the file needs */
function bake(o, info) {
  const g0 = o.geometry, g = new THREE.BufferGeometry(), M = g0.morphAttributes.position, inf = o.morphTargetInfluences, rel = g0.morphTargetsRelative;
  const ch = [].concat(o.material).map(m => m && m.map ? m.map.channel : 0).find(c => c) || 0;   // read before plain() runs
  for (const k of ['position', 'normal', 'uv', 'skinIndex', 'skinWeight', 'color']) if (g0.attributes[k]) g.setAttribute(k, g0.attributes[k].clone());
  if (ch && g0.attributes['uv' + ch]) g.setAttribute('uv', g0.attributes['uv' + ch].clone());
  if (M && inf && inf.some(v => v)) {
    const P = g.attributes.position;
    for (let i = 0; i < P.count; i++) { let x = P.getX(i), y = P.getY(i), z = P.getZ(i);
      for (let k = 0; k < inf.length; k++) if (inf[k] && M[k]) { const w = inf[k]; if (rel) { x += w * M[k].getX(i); y += w * M[k].getY(i); z += w * M[k].getZ(i); } else { x += w * (M[k].getX(i) - P.getX(i)); y += w * (M[k].getY(i) - P.getY(i)); z += w * (M[k].getZ(i) - P.getZ(i)); } }
      P.setXYZ(i, x, y, z); }
    const MN = g0.morphAttributes.normal, N = g.attributes.normal;   // the normals turn with the shapes (seams stay smooth)
    if (MN && N) for (let i = 0; i < N.count; i++) { let x = N.getX(i), y = N.getY(i), z = N.getZ(i);
      for (let k = 0; k < inf.length; k++) if (inf[k] && MN[k]) { x += inf[k] * MN[k].getX(i); y += inf[k] * MN[k].getY(i); z += inf[k] * MN[k].getZ(i); }
      N.setXYZ(i, x, y, z); }
    else g.computeVertexNormals();
  }
  if (g0.index) g.setIndex(g0.index.clone());
  for (const gr of g0.groups) g.addGroup(gr.start, gr.count, gr.materialIndex);
  // what the page's shaders do to the sandal's footbed, the shoe shell and the foot inside it, done to the shapes
  const P = g.attributes.position, raw = g0.attributes.position;
  if (g0.attributes.solePin) { const S = g0.attributes.solePin; for (let i = 0; i < P.count; i++) P.setXYZ(i, P.getX(i) + S.getX(i), P.getY(i) + S.getY(i), P.getZ(i) + S.getZ(i)); }
  const keepTris = keep => { if (!g.index) return; const I = g.index.array, out = []; for (let t = 0; t < I.length; t += 3) if (keep(I[t], I[t + 1], I[t + 2])) out.push(I[t], I[t + 1], I[t + 2]); g.setIndex(out); g.clearGroups(); };
  if (info && info.on && o.material === info.shoeMat) {
    const N0 = g.attributes.normal, col = [];
    for (let i = 0; i < P.count; i++) { const nx = N0.getX(i), ny = N0.getY(i), nz = N0.getZ(i), l = Math.hypot(nx, ny, nz) || 1; P.setXYZ(i, P.getX(i) + nx / l * info.puff, P.getY(i) + ny / l * info.puff, P.getZ(i) + nz / l * info.puff);
      const c = raw.getY(i) > info.cut - info.band ? info.cuffCol : info.upper; col.push(c.r, c.g, c.b); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    keepTris((a, b, c) => Math.min(raw.getY(a), raw.getY(b), raw.getY(c)) <= info.cut);
    o.userData.vcol = true;
  }
  if (info && info.footCut > 0 && o.material === info.footMat) keepTris((a, b, c) => Math.min(raw.getY(a), raw.getY(b), raw.getY(c)) >= info.footCut);   // all of the foot in the shoe goes
  // every normal a real direction (a few of the body's own are not numbers, which glTF readers reject)
  const N = g.attributes.normal;
  if (N) for (let i = 0; i < N.count; i++) { const x = N.getX(i), y = N.getY(i), z = N.getZ(i), l = Math.hypot(x, y, z); if (!(l > 1e-8)) N.setXYZ(i, 0, 1, 0); else N.setXYZ(i, x / l, y / l, z / l); }
  o.geometry = g; if (o.morphTargetInfluences) { o.morphTargetInfluences = undefined; o.morphTargetDictionary = undefined; }
  if (g.index && !g.index.count) o.visible = false;   // nothing left (a foot all inside a boot): not in the file
}

// the clips: [name in the file, the body's clip, talking hands on top]
const TUBER_CLIPS = [['Idle_Loop', 'idle', false], ['Idle_Talking_Loop', 'idle', true]];
const GAME_CLIPS = [['Idle', 'idle', false], ['Talk', 'idle', true], ['Walk', 'walk', false], ['Run', 'jog', false], ['Sprint', 'run', false], ['Jump', 'jump', false],
  ['Wave', 'wave', false], ['Slap', 'slap', false], ['Kick', 'kick', false], ['Death', 'death', false], ['Dance', 'groove', false]];

export const makeTuber = o => makeModel(Object.assign({}, o, { format: 'tuber' }));
export const makeGLB = o => makeModel(Object.assign({}, o, { format: 'glb' }));
export async function makeModel({ name = 'My character', format = 'tuber', onStep = () => {} } = {}) {
  const tuber = format === 'tuber';
  const Wp = window.__wip, W = Wp.studioFrame(), oc = window.__oc;
  if (!W || !W.buildCharacterGLB) throw new Error('the studio is still loading');

  // 1. the head with its four faces
  onStep('Drawing her faces…', 0.1);
  const { buf: headBuf, faces } = await headWithFaces(W);
  const hg = await new GLTFLoader().parseAsync(headBuf.slice(0), '');
  const newHead = hg.scene.getObjectByName('Head');
  const hs = glbSplit(new Uint8Array(headBuf)), faceImg = {};
  (hs.j.materials || []).forEach(m => { const f = /^Face_(.+)$/.exec(m.name || ''); if (!f) return; const ti = m.pbrMetallicRoughness && m.pbrMetallicRoughness.baseColorTexture; if (!ti) return;
    const img = hs.j.images[hs.j.textures[ti.index].source], v = hs.j.bufferViews[img.bufferView]; faceImg[f[1]] = { bytes: hs.bin.slice(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength), mime: img.mimeType || 'image/png' }; });

  // 2. her animations, sampled (with the tail and wings, which move by time)
  onStep(tuber ? 'Recording her idle and talking…' : 'Recording her animations…', 0.3);
  const animated = oc ? oc.pieces.animated() : [], clips = [];
  const have = Wp.clips || {};
  let first = null;
  for (const [clipName, src, talk] of (tuber ? TUBER_CLIPS : GAME_CLIPS)) {
    if (!have[src]) continue;
    const dur = have[src].dur, n = Math.max(2, Math.round(dur * FPS)), pq = animated.map(() => []);
    // tails and wings sway in whole cycles over the clip (their own loop is LOOP / 2), so a looping clip loops them too
    const cyc = 1.7 * Math.max(1, Math.round(dur / 1.7)), tScale = have[src].loop === false ? dur : cyc;
    const s = Wp.sampleClip(src, n, (p, H) => {
      if (talk) {   // talking hands: the right forearm up and moving, the left a little, on whole beats so it loops
        const a = p * Math.PI * 2;
        H.arm('R', H.D - 0.42 - 0.08 * Math.sin(a * 3), 0.5 + 0.14 * Math.sin(a * 4), 1.45 + 0.3 * Math.sin(a * 6 + 0.7), 0.25 + 0.2 * Math.sin(a * 5), 0.2);
        H.arm('L', H.D - 0.12 - 0.05 * Math.sin(a * 2 + 1), 0.22 + 0.06 * Math.sin(a * 4 + 2), 0.7 + 0.2 * Math.sin(a * 4 + 1), 0.2);
      }
      if (oc) oc.pieces.poseAt(p * tScale);
      animated.forEach((o, k) => pq[k].push(o.quaternion.clone()));
    });
    const times = s.frames.map((_, i) => i / n * dur), tracks = [];
    s.bones.forEach((b, k) => tracks.push(new THREE.QuaternionKeyframeTrack(b.name + '.quaternion', times, s.frames.flatMap(f => f.q[k].toArray()))));
    tracks.push(new THREE.VectorKeyframeTrack('OC_root.position', times, s.frames.flatMap(f => f.p.toArray())));
    tracks.push(new THREE.QuaternionKeyframeTrack('OC_root.quaternion', times, s.frames.flatMap(f => f.r.toArray())));
    tracks.push(new THREE.VectorKeyframeTrack('OC_root.scale', times, s.frames.flatMap(f => f.s.toArray())));
    animated.forEach((o, k) => tracks.push(new THREE.QuaternionKeyframeTrack(o.name + '.quaternion', times, pq[k].flatMap(q => q.toArray()))));
    clips.push(new THREE.AnimationClip(clipName, dur, tracks));
    if (!first) first = s.frames[0];
  }
  Wp.render();

  // 3. her, copied: outlines and hidden things out, shapes baked, plain materials, the four-face head in place
  onStep('Packing her model…', 0.55);
  const src = Wp.root, copy = SkeletonUtils.clone(src), shoes = Wp.shoeInfo ? Wp.shoeInfo() : null;
  copy.name = 'OC_root';
  copy.traverse(o => { o.userData = {}; });   // the page's own notes on each object (outline links, sole pins…) stay out of the file
  const drop = [];
  copy.traverse(o => { if (o !== copy && (!o.visible || isOutline(o) || o.isLight || o.isCamera)) drop.push(o); });
  drop.forEach(o => o.parent && o.parent.remove(o));
  const oldHead = (() => { let h = null; copy.traverse(o => { if (!h && o.name === 'Head' && o.parent && o.parent.parent && o.parent.parent.parent && o.parent.parent.parent.isBone) h = o; }); return h; })();
  if (oldHead && newHead) {
    newHead.position.copy(oldHead.position); newHead.quaternion.copy(oldHead.quaternion); newHead.scale.copy(oldHead.scale);
    const e0 = oldHead.getObjectByName('Earrings'), e1 = newHead.getObjectByName('Earrings'); if (e0 && e1) e1.position.copy(e0.position);
    oldHead.parent.add(newHead); oldHead.parent.remove(oldHead);
  }
  copy.traverse(o => {
    if (!o.isMesh) return;
    if (o.parent === null) return;
    const inHead = (() => { for (let p = o; p; p = p.parent) if (p === newHead) return true; return false; })();
    if (!inHead) { bake(o, shoes); o.material = Array.isArray(o.material) ? o.material.map(plain) : plain(o.material); if (o.userData.vcol) { o.material.vertexColors = true; o.material.color.set('#ffffff'); delete o.userData.vcol; } }
    else [].concat(o.material).forEach(m => { if (m && 'metalness' in m) { m.metalness = 0; m.roughness = 1; } });
    o.frustumCulled = false;
  });
  // where the chest is, and how many studs a metre: hips to the top of the hair is 3.8 studs (an R6 from its hips up)
  copy.position.set(0, 0, 0); copy.quaternion.identity(); copy.scale.set(1, 1, 1); copy.updateMatrixWorld(true);
  if (!tuber) {   // a game model: metres, standing on the floor as in her first idle frame, facing +Z
    copy.position.copy(first.p); copy.quaternion.copy(first.r);
    const file = new THREE.Group(); file.name = name; file.add(copy);
    return finish(file);
  }
  const box = new THREE.Box3(); copy.traverse(o => { if (o.isMesh && o.geometry) { o.geometry.computeBoundingBox(); box.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)); } });
  const hipsY = (() => { const b = copy.getObjectByName('hips'); const v = new THREE.Vector3(); b.getWorldPosition(v); return v.y; })();
  const top = Math.max(box.max.y, hipsY + 0.9), k = 3.8 / (top - (hipsY - 0.07)), originY = top - 2.3 / k;
  const file = new THREE.Group(); file.name = 'Character';
  const turn = new THREE.Group(); turn.name = 'Studs'; turn.rotation.y = Math.PI; turn.scale.setScalar(k); file.add(turn);
  const lift = new THREE.Group(); lift.name = 'Origin'; lift.position.set(0, -originY, 0); turn.add(lift); lift.add(copy);
  return finish(file);

  async function finish(file) {

  // 4. the file
  onStep(tuber ? 'Writing the .tuber…' : 'Writing the .glb…', 0.75);
  file.traverse(o => { const q = o.quaternion.normalize(); for (const k of ['x', 'y', 'z', 'w']) q[k] = Math.max(-1, Math.min(1, q[k])); });   // rounding can leave a 1.0000000000000002
  const glb = await new GLTFExporter().parseAsync(file, { binary: true, animations: clips, onlyVisible: true, maxTextureSize: 2048 });
  const { j, bin } = glbSplit(new Uint8Array(glb));
  // the other three faces: their pictures from the studio's file, each a material like Face_neutral
  const fi = (j.materials || []).findIndex(m => m.name === 'Face_neutral');
  let outFaces = ['open'], parts = [bin], len = bin.byteLength;
  if (fi >= 0 && faces.length > 1) {
    const base = j.materials[fi], baseTex = j.textures[base.pbrMetallicRoughness.baseColorTexture.index], idx = { neutral: fi };
    for (const f of FACES) {
      if (f === 'neutral' || !faceImg[f]) continue;
      const pad = (4 - len % 4) % 4; if (pad) { parts.push(new Uint8Array(pad)); len += pad; }
      j.bufferViews.push({ buffer: 0, byteOffset: len, byteLength: faceImg[f].bytes.byteLength }); parts.push(faceImg[f].bytes); len += faceImg[f].bytes.byteLength;
      j.images.push({ bufferView: j.bufferViews.length - 1, mimeType: faceImg[f].mime, name: 'Face_' + f });
      j.textures.push(Object.assign({}, baseTex, { source: j.images.length - 1 }));
      const m = JSON.parse(JSON.stringify(base)); m.name = 'Face_' + f; m.pbrMetallicRoughness.baseColorTexture.index = j.textures.length - 1; j.materials.push(m); idx[f] = j.materials.length - 1;
    }
    outFaces = FACES.filter(f => idx[f] != null);
    j.extensions = Object.assign({}, j.extensions, { KHR_materials_variants: { variants: outFaces.map(n => ({ name: n })) } });
    for (const me of j.meshes) for (const pr of me.primitives) if (pr.material === fi) pr.extensions = Object.assign({}, pr.extensions, { KHR_materials_variants: { mappings: outFaces.map((f, v) => ({ material: idx[f], variants: [v] })) } });
    j.extensionsUsed = [...new Set([...(j.extensionsUsed || []), 'KHR_materials_variants'])];
  }
  const all = new Uint8Array(len); let at = 0; for (const p of parts) { all.set(p, at); at += p.byteLength; }
  if (!tuber) { j.asset = Object.assign({}, j.asset, { generator: 'Grug Character Maker (grugdigital.com/character/vtuber/)' }); onStep('Done', 1); return new Blob([glbJoin(j, all)], { type: 'model/gltf-binary' }); }
  j.extensions = Object.assign({}, j.extensions, { GRUG_tuber: { version: 1, kind: 'rig', app: 'Grug VTuber Maker', name, faces: outFaces, head: 'head', torso: 'chest',
    idle: 'Idle_Loop', talk: 'Idle_Talking_Loop', look: 'model',
    about: 'A Grug VTuber model for GrugTuber (grugdigital.com/grugtuber/): a skinned character, 1 unit = 1 stud, facing -Z. Faces are KHR_materials_variants on the face material.' } });
  j.extensionsUsed = [...new Set([...(j.extensionsUsed || []), 'GRUG_tuber'])];
  j.extensionsRequired = [...new Set([...(j.extensionsRequired || []), 'GRUG_tuber'])];
  j.asset = Object.assign({}, j.asset, { generator: 'Grug VTuber Maker (grugdigital.com/character/vtuber/)' });
  onStep('Done', 1);
  return new Blob([glbJoin(j, all)], { type: tuber ? 'application/vnd.grugdigital.tuber' : 'model/gltf-binary' });
  }
}

/* hand a .tuber to GrugTuber on this site: kept in its own storage for it to open, then the app opened */
export async function sendToGrugTuber(blob, name) {
  const buf = await blob.arrayBuffer();
  await new Promise((ok, no) => {
    const r = indexedDB.open('grugtuber', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => { const t = r.result.transaction('kv', 'readwrite'); t.objectStore('kv').put({ buf, name, at: Date.now() }, 'inbox'); t.oncomplete = () => { r.result.close(); ok(); }; t.onerror = () => no(t.error); };
    r.onerror = () => no(r.error);
  });
}
