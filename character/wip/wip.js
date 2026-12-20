/* The new body (work in progress). Read src/character/wip/README.md.

   One rigged body (body.glb: built from src/character/wip/) drawn with toon shading and an inverted-hull outline, and
   everything it wears drawn the same way:
   - Clothes: Roblox shirt and pants templates. The body's second UV map wraps each part (torso, arms, legs) like a
     sleeve around one gapless strip of the template's sides (STRIPS below), plus a column of skin and a clear column
     (the old outfit-only pieces). The torso shows the shirt over the pants' torso, as R6 does, and the bust's shirt
     panel (its own mesh) shows with a top on. The shirt and pants areas are drawn flat over the naked texture's baked
     shading. Shirts and pants come from the one wardrobe (character/wardrobe/wardrobe.json) or a template of your own.
   - Head, hair and face: the studio's own blocky head. The agents' studio runs in a hidden frame (/agents/studio/); its
     GrugStudio.set() takes the choices and its buildCharacterGLB() gives the R6 file, whose Head node (head, face and
     hair, one mesh) is carried by this body's head bone. Every choice is read from GrugStudio.options(): nothing listed here.
   - Extras: the studio's Clothing pieces (GrugStudio.accessories). Head pieces ride inside the Head node; the rest come
     on the Torso node and are fitted onto this body's chest.
   The hidden studio shares storage with the Character Studio, so its storage writes are blocked and anything it
   touched while loading is put back: making a head here never changes a saved avatar. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { TransformControls } from 'three/addons/controls/TransformControls.js';

const $ = s => document.querySelector(s);
const el = (t, a = {}, ...k) => { const e = document.createElement(t); for (const [n, v] of Object.entries(a)) { if (n === 'class') e.className = v; else if (n === 'style') e.style.cssText = v; else e[n] = v; } k.forEach(x => x != null && e.append(x)); return e; };
const status = t => { $('#status').textContent = t || ''; };
const toast = t => (window.GRUG && GRUG.toast) ? GRUG.toast(t) : console.warn(t);
if (window.GRUG && GRUG.hydrate) GRUG.hydrate(document);

// ---------- scene: the paper page, a soft floor, toon light ----------
const view = $('#view');
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
view.prepend(renderer.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color('#EFEFEF');
const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 60); camera.position.set(0.9, 1.35, 4.6);
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 1.0, 0); controls.enableDamping = true; controls.minDistance = 0.6; controls.maxDistance = 9;
scene.add(new THREE.HemisphereLight('#ffffff', '#8a8a92', 1.7));
const sun = new THREE.DirectionalLight('#ffffff', 2.0);
sun.position.set(2.5, 4, 3); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -1.5, right: 1.5, top: 2.5, bottom: -0.5 }); sun.shadow.bias = -0.0005;
scene.add(sun);
const floor = new THREE.Mesh(new THREE.CircleGeometry(1.5, 56), new THREE.MeshStandardMaterial({ color: '#E2E2E2', roughness: 1 }));
floor.rotation.x = -Math.PI / 2; floor.position.y = -0.004; floor.receiveShadow = true; scene.add(floor);
function resize() { const w = view.clientWidth, h = view.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
new ResizeObserver(resize).observe(view); resize();

// toon ramp and the outline every piece gets
const ramp = new THREE.DataTexture(new Uint8Array([150, 150, 150, 255, 215, 215, 215, 255, 255, 255, 255, 255]), 3, 1);
ramp.minFilter = ramp.magFilter = THREE.NearestFilter; ramp.needsUpdate = true;
const OUTLINE = 0.006;                                // outline thickness in metres
function outlineMat(width, map) {
  const m = new THREE.MeshBasicMaterial({ color: '#1F1A17', side: THREE.BackSide, map: map || null, alphaTest: map ? 0.5 : 0 });
  m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = vec3(position) + normal * ${width.toFixed(5)};`); };
  return m;
}
// give an imported piece (the head, hair, an extra) this body's look: toon shading and the outline
function styleTree(root) {
  root.updateMatrixWorld(true);
  const meshes = []; root.traverse(o => { if (o.isMesh && !o.userData.isOutline) meshes.push(o); });
  for (const o of meshes) {
    const src = Array.isArray(o.material) ? o.material[0] : o.material;
    const map = src.map || null;
    if (map) map.colorSpace = THREE.SRGBColorSpace;
    o.material = new THREE.MeshToonMaterial({ map, color: map ? 0xffffff : (src.color || 0xffffff), gradientMap: ramp, alphaTest: src.alphaTest || (src.transparent ? 0.5 : 0), side: src.side });
    o.castShadow = true;
    const s = new THREE.Vector3(); o.matrixWorld.decompose(new THREE.Vector3(), new THREE.Quaternion(), s);
    const ol = new THREE.Mesh(o.geometry, outlineMat(OUTLINE / Math.max(1e-4, (s.x + s.y + s.z) / 3), (src.alphaTest || src.transparent) ? map : null));
    ol.userData.isOutline = true; o.add(ol);
  }
}

// ---------- clothes: the body's atlas ----------
// The body's second UV map is NOT the Roblox template: each part's sides are copied out of the template into one
// gapless strip (side, front, side, back, then the first side again so faces across the seam run on), one row per part.
// Same layout as STRIPS in src/character/wip/cheep_build.py: keep the two in step.
const AW = 540, AH = 688, SKIN_X = 520, CLEAR_X = 530, ROW = 128;
const TPL = {   // the Roblox template's rectangles (585 x 559): [x, y, w, h]
  torso: { F: [231, 74, 128, 128], B: [427, 74, 128, 128], R: [165, 74, 64, 128], L: [361, 74, 64, 128], U: [231, 8, 128, 64], D: [231, 204, 128, 64] },
  right: { L: [19, 355, 64, 128], B: [85, 355, 64, 128], R: [151, 355, 64, 128], F: [217, 355, 64, 128], U: [217, 289, 64, 64], D: [217, 485, 64, 64] },
  left: { F: [308, 355, 64, 128], L: [374, 355, 64, 128], B: [440, 355, 64, 128], R: [506, 355, 64, 128], U: [308, 289, 64, 64], D: [308, 485, 64, 64] } };
const STRIPS = [   // [part, row y, template, rect set, sides along the strip]
  ['torso', 4, 'shirt', 'torso', 'BRFLB'], ['rarm', 140, 'shirt', 'right', 'LBRFL'], ['larm', 276, 'shirt', 'left', 'FLBRF'],
  ['rleg', 412, 'pants', 'right', 'LBRFL'], ['lleg', 548, 'pants', 'left', 'FLBRF']];
const atlas = el('canvas', { width: AW, height: AH }), actx = atlas.getContext('2d');
const atlasTex = new THREE.CanvasTexture(atlas);
Object.assign(atlasTex, { flipY: false, colorSpace: THREE.SRGBColorSpace, channel: 1, anisotropy: 4 });
const state = { tone: '#ffaa60', nail: '#ff0000', sandals: false, shirt: null, pants: null, top: null, bottom: null, toes: 'As drawn', strap: '#2F4BE0', soleColor: '#f1ece0', shirtData: null, pantsData: null };
const neckSkin = { value: new THREE.Color(state.tone) };   // the skin inside the neck hole (see the body's shader)
let bareShade = null;   // the naked texture's painted shading, baked into the strips (white = none)
// copy one template's sides into a strip row (any template size: scaled from 585 x 559), the rows' edges stretched into the gaps
function drawStrip(x, img, set, sides, y) {
  const k = img.width / 585, kh = img.height / 559; let dx = 0;
  for (const c of sides) { const [rx, ry, rw, rh] = TPL[set][c];
    x.drawImage(img, rx * k, ry * kh, rw * k, rh * kh, dx, y, rw, ROW);
    x.drawImage(img, rx * k, ry * kh, rw * k, 1, dx, y - 4, rw, 4);                    // pad above and below with the edge rows
    x.drawImage(img, rx * k, (ry + rh - 1) * kh, rw * k, 1, dx, y + ROW, rw, 4);
    dx += rw; }
}
function paintAtlas() {
  actx.clearRect(0, 0, AW, AH);
  actx.fillStyle = state.tone; actx.fillRect(0, 0, CLEAR_X, AH);              // bare skin under everything
  if (bareShade) { actx.globalCompositeOperation = 'multiply'; actx.drawImage(bareShade, 0, 0); actx.globalCompositeOperation = 'source-over'; }
  if (state.pants) drawStrip(actx, state.pants, 'torso', 'BRFLB', 4);       // the pants' torso, under the shirt
  for (const [, y, from, set, sides] of STRIPS) if (state[from]) drawStrip(actx, state[from], set, sides, y);
  actx.fillStyle = state.tone; actx.fillRect(SKIN_X, 0, CLEAR_X - SKIN_X, AH);
  neckSkin.value.set(state.tone);
  atlasTex.needsUpdate = true;
  if (typeof showPanel === 'function') showPanel();
}
// a bare template: the skin colour with the body's shading, put back into the Roblox layout
function bareTemplate(kind) {
  const full = el('canvas', { width: AW, height: AH }), f = full.getContext('2d');
  f.fillStyle = state.tone; f.fillRect(0, 0, AW, AH);
  if (bareShade) { f.globalCompositeOperation = 'multiply'; f.drawImage(bareShade, 0, 0); f.globalCompositeOperation = 'source-over'; }
  const c = el('canvas', { width: 585, height: 559 }), x = c.getContext('2d');
  const back = (set, sides, y) => { let dx = 0; for (const ch of sides.slice(0, 4)) { const [rx, ry, rw, rh] = TPL[set][ch]; x.drawImage(full, dx, y, rw, ROW, rx, ry, rw, rh); dx += rw; } };
  x.fillStyle = state.tone; for (const set of ['torso', 'right', 'left']) for (const ch of 'UD') { const [rx, ry, rw, rh] = TPL[set][ch]; x.fillRect(rx, ry, rw, rh); }
  back('torso', 'BRFL', 4);
  for (const [, y, from, set, sides] of STRIPS) if (from === (kind === 'pants' ? 'pants' : 'shirt') && set !== 'torso') back(set, sides, y);
  return c;
}
const loadImg = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });

// ---------- the feet: the owner's drawing, recoloured (skin + nail + line, split per pixel) ----------
let footSrc = null, footCtx = null, footTex = null;
const hex255 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
function paintFoot() {
  if (!footSrc) return;
  const src = footSrc.data, out = new ImageData(footSrc.width, footSrc.height), o = out.data;
  // hex straight to 0..255 (THREE.Color would turn it into linear light and darken the skin)
  const [tr, tg, tb] = hex255(state.tone), [nr, ng, nb] = hex255(state.nail);
  for (let i = 0; i < src.length; i += 4) {
    const r = src[i], g = src[i + 1], b = src[i + 2];
    const sk = Math.min(1, (g / 170 + b / 96) / 2), nl = Math.max(0, Math.min(1 - sk, r / 255 - sk));
    o[i] = tr * sk + nr * nl; o[i + 1] = tg * sk + ng * nl; o[i + 2] = tb * sk + nb * nl; o[i + 3] = 255;
  }
  footCtx.putImageData(out, 0, 0); footTex.needsUpdate = true;
}
function paintSkin() { paintAtlas(); paintFoot(); studioSet({ skin: state.tone }); }

// ---------- the body ----------
status('Loading the body…');
const gltf = await new Promise((res, rej) => new GLTFLoader().load('./body.glb', res, undefined, rej));
const root = gltf.scene; scene.add(root);
let body = null, foot = null, sole = null, strap = null, panel = null; const bones = {};
root.traverse(o => { if (o.isBone) bones[o.name] = o;
  if (o.isSkinnedMesh) { const n = o.material.name; if (n === 'Foot') foot = o; else if (n === 'SandalSole') sole = o; else if (n === 'SandalStrap') strap = o; else if (n === 'ShirtPanel') panel = o; else body = o; } });
const B = n => bones[n.replace(/[.\[\]:\/]/g, '')];       // GLTFLoader strips '.' from names
const bodyParts = [body, foot, sole, strap, panel].filter(Boolean), sandalParts = [sole, strap].filter(Boolean);
{ const img = await loadImg('./foot.png');   // the owner's drawing itself (the copy inside the .glb was converted to linear colour on export)
  const c = el('canvas', { width: img.width, height: img.height });
  footCtx = c.getContext('2d', { willReadFrequently: true }); footCtx.drawImage(img, 0, 0); footSrc = footCtx.getImageData(0, 0, c.width, c.height);
  footTex = new THREE.CanvasTexture(c); Object.assign(footTex, { flipY: false, colorSpace: THREE.SRGBColorSpace, anisotropy: 4 });
  foot.material = new THREE.MeshToonMaterial({ map: footTex, gradientMap: ramp }); }
body.material = new THREE.MeshToonMaterial({ map: atlasTex, gradientMap: ramp, alphaTest: 0.5 });   // clothes on the second UV map
// the shirt and pants areas are drawn flat (no cel steps: they darkened whole faces); hands and neck keep the toon light
// The neck hole is cut here, as a smooth scoop, not along the mesh's edges (which made square corners): over the torso,
// anything inside an ellipse around the neck (deep at the front, shallow at the back) is drawn as lit skin.
body.material.onBeforeCompile = sh => {
  sh.uniforms.neckSkin = neckSkin;
  sh.vertexShader = 'varying vec3 vRest;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest = position;');
  sh.fragmentShader = 'varying vec3 vRest;\nuniform vec3 neckSkin;\n' + sh.fragmentShader
    .replace('#include <map_fragment>', `#include <map_fragment>
    bool cloth = vMapUv.x < ${(SKIN_X / AW).toFixed(5)};
    float rz = mix(0.08, 0.175, smoothstep(-0.03, 0.06, vRest.z));         // glTF +z is the front: deep there, shallow at the back
    vec2 e = vec2(vRest.x / 0.145, (1.62 - vRest.y) / rz);
    if (cloth && vRest.y > 1.40 && dot(e, e) < 1.0) { diffuseColor.rgb = neckSkin; cloth = false; }`)
    .replace('#include <opaque_fragment>', 'if (cloth) outgoingLight = diffuseColor.rgb;\n#include <opaque_fragment>');
};
try { bareShade = await loadImg('./bare-shading.png'); } catch (e) { console.warn('bare shading', e); }
if (panel) panel.material = body.material;   // the bust's shirt layer: same atlas, shown only with a top on
paintAtlas();
const soleMat = new THREE.MeshToonMaterial({ color: '#f1ece0', gradientMap: ramp });
const strapMat = new THREE.MeshToonMaterial({ color: '#2F4BE0', gradientMap: ramp });
// the sandal's bottom is pinned flat to one plane per foot (soleFlag.x: 0.25 left / 0.75 right; .y: 0.05 bottom, 0.5 side, 0.95 top)
const soleU = { planeL: { value: 0 }, planeR: { value: 0 }, teff: { value: 0.018 } };
function pinSole(shader) {
  Object.assign(shader.uniforms, soleU);
  shader.vertexShader = 'attribute vec2 soleFlag;\nuniform float planeL, planeR, teff;\n' + shader.vertexShader.replace('#include <skinning_vertex>', `#include <skinning_vertex>
  { vec4 wp = modelMatrix * vec4(transformed, 1.0);
    float plane = soleFlag.x < 0.5 ? planeL : planeR;
    if (soleFlag.y < 0.25) wp.y = plane;
    else if (soleFlag.y < 0.75) wp.y = 0.5 * (wp.y + 0.5 * teff + plane);
    transformed = (inverse(modelMatrix) * wp).xyz; }`);
}
if (sole) { sole.geometry.setAttribute('soleFlag', sole.geometry.attributes.uv.clone()); soleMat.onBeforeCompile = pinSole; sole.material = soleMat; }
if (strap) strap.material = strapMat;
let outlineOn = true;
for (const m of bodyParts) {
  const map = (m === body || m === panel) ? atlasTex : null;
  const mat = outlineMat(OUTLINE, map);
  if (m === sole) { const prev = mat.onBeforeCompile; mat.onBeforeCompile = s => { prev(s); pinSole(s); }; }
  const ol = new THREE.SkinnedMesh(m.geometry, mat);
  ol.bind(m.skeleton, m.bindMatrix); ol.morphTargetInfluences = m.morphTargetInfluences; ol.morphTargetDictionary = m.morphTargetDictionary;
  m.parent.add(ol); ol.position.copy(m.position); ol.quaternion.copy(m.quaternion);
  m.castShadow = true; m.userData.outline = ol;
}
// skinned and reshaped by the sliders, the parts can leave the box three.js would cull them by: never cull them
root.traverse(o => { if (o.isMesh) o.frustumCulled = false; });
function showPanel() { if (!panel || !panel.userData.outline) return; panel.visible = !!state.shirt; panel.userData.outline.visible = panel.visible && outlineOn; }
function setSandals(on) { state.sandals = on; for (const m of sandalParts) { m.visible = on; m.userData.outline.visible = on && outlineOn; } }
function setMorph(name, val) { for (const m of bodyParts) { const i = m.morphTargetDictionary[name]; if (i !== undefined) m.morphTargetInfluences[i] = val; } }
const mi = n => body.morphTargetInfluences[body.morphTargetDictionary[n]] || 0;
setSandals(false); paintAtlas(); paintFoot();

// where the studio's pieces sit: anchors made in the rest pose and carried by the head and chest bones
root.updateMatrixWorld(true);
const RY = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI);   // the R6 file faces -Z
function anchorOn(bone, pos, scale) {
  const a = new THREE.Group(); scene.add(a); a.position.copy(pos); a.quaternion.copy(RY); a.scale.copy(scale);
  a.updateMatrixWorld(true); bone.attach(a); const fit = new THREE.Group(); a.add(fit); return { a, fit };
}
const headPos = new THREE.Vector3(); B('head').getWorldPosition(headPos);
const HEAD_K = 0.27;                                  // metres per stud for the blocky head (clearly wider than the neck)
const headA = anchorOn(B('head'), new THREE.Vector3(0, headPos.y + 0.005, headPos.z), new THREE.Vector3(HEAD_K, HEAD_K, HEAD_K));
const torsoA = anchorOn(B('chest'), new THREE.Vector3(0, 1.18, headPos.z), new THREE.Vector3(0.215, 0.30, 0.33));
const fitH = { size: 1, up: 0, fwd: 0 }, fitT = { size: 1, up: 0, fwd: 0 };
function applyFit() {
  headA.fit.scale.setScalar(fitH.size); headA.fit.position.set(0, fitH.up, -fitH.fwd);
  torsoA.fit.scale.setScalar(fitT.size); torsoA.fit.position.set(0, fitT.up, -fitT.fwd);
}

// ---------- pose + procedural walk (same as the viewer) ----------
const rest = {}; for (const [n, b] of Object.entries(bones)) rest[n] = b.quaternion.clone();
const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1);
const qa = (axis, ang) => new THREE.Quaternion().setFromAxisAngle(axis, ang);
const rq = new THREE.Quaternion();
function rot(b, qChar) {
  const wr = rq.clone().multiply(qChar).multiply(rq.clone().invert());
  const pq = new THREE.Quaternion(); b.parent.getWorldQuaternion(pq);
  b.quaternion.copy(pq.clone().invert().multiply(wr).multiply(pq).multiply(rest[b.name]));
}
const ANIM = ['hips', 'spine', 'upper_leg.L', 'upper_leg.R', 'lower_leg.L', 'lower_leg.R', 'foot.L', 'foot.R', 'toes.L', 'toes.R', 'upper_arm.L', 'upper_arm.R', 'lower_arm.L', 'lower_arm.R'];
const ARM_K = { bustOut: 0.10, hipsOut: 0.16, bellyOut: 0.06, hipsIn: 0.07, bustIn: 0.03, bellyIn: 0.10, handOut: 0.22 };
const pose = { relaxed: true, walking: false, phase: 0, hands: 1, custom: false };
function armsDownAngle() {
  const hi = mi('Hips') - 1.25 * mi('HipsSlim'), bu = mi('Bust') - mi('BustFlat'), be = mi('Belly');
  return 1.22 - ARM_K.bustOut * Math.max(0, bu) - ARM_K.hipsOut * Math.max(0, hi) - ARM_K.bellyOut * Math.max(0, be)
    + ARM_K.hipsIn * Math.max(0, -hi) + ARM_K.bustIn * Math.max(0, -bu) + ARM_K.bellyIn * Math.max(0, -be) - ARM_K.handOut * Math.max(0, pose.hands - 1);
}
const FLOOR_LIFT = 0.007, SOLE_T = 0.018, PLATFORM_MAX = 0.04, HEEL_MAX = 25 * Math.PI / 180;
const sandal = { platform: 0, heel: 0 };
const soleSamples = { L: [], R: [] };
if (sole) { const f = sole.geometry.attributes.soleFlag; for (let i = 0; i < f.count; i += 2) if (f.getY(i) < 0.25) soleSamples[f.getX(i) < 0.5 ? 'L' : 'R'].push(i); }
const _v = new THREE.Vector3();
function lowestSole(side) { let m = Infinity; for (const i of soleSamples[side]) { sole.getVertexPosition(i, _v); sole.localToWorld(_v); if (_v.y < m) m = _v.y; } return m; }
function ground(bob) {
  if (!state.sandals || !sole) { root.position.y = FLOOR_LIFT + bob; return; }
  root.position.y = 0; root.updateMatrixWorld(true);
  const L = lowestSole('L'), R = lowestSole('R'), lift = FLOOR_LIFT - Math.min(L, R);
  root.position.y = lift; soleU.planeL.value = L + lift; soleU.planeR.value = R + lift; soleU.teff.value = SOLE_T + PLATFORM_MAX * sandal.platform;
}
function animate() {
  root.getWorldQuaternion(rq);
  for (const n of ['hand.L', 'hand.R']) B(n).scale.setScalar(pose.hands);
  setMorph('SandalPlatform', state.sandals ? sandal.platform : 0);
  if (pose.custom) { ground(0); return; }
  for (const n of ANIM) B(n).quaternion.copy(rest[B(n).name]);
  let bob = 0, swing = 0;
  if (pose.walking) {
    const p = pose.phase, s = Math.sin(p), c = Math.cos(p);
    bob = 0.022 * Math.cos(2 * p) - 0.012;
    rot(B('hips'), qa(Y, 0.10 * s)); rot(B('spine'), qa(Y, -0.14 * s));
    for (const [side, sg] of [['L', 1], ['R', -1]]) {
      const thigh = -0.42 * s * sg, knee = 0.08 + 0.75 * Math.max(0, c * sg);
      rot(B('upper_leg.' + side), qa(X, thigh)); rot(B('lower_leg.' + side), qa(X, knee)); rot(B('foot.' + side), qa(X, -(thigh + knee) * 0.85));
    }
    swing = 0.38 * s;
  }
  if (state.sandals && sandal.heel > 0) { const th = HEEL_MAX * sandal.heel; for (const side of ['L', 'R']) { rot(B('foot.' + side), qa(X, th)); rot(B('toes.' + side), qa(X, -th)); } }
  ground(bob);
  if (pose.relaxed || pose.walking) {
    const D = armsDownAngle();
    rot(B('upper_arm.L'), qa(X, swing).multiply(qa(Z, -D))); rot(B('upper_arm.R'), qa(X, -swing).multiply(qa(Z, D)));
    if (pose.walking) { rot(B('lower_arm.L'), qa(X, -0.25)); rot(B('lower_arm.R'), qa(X, -0.25)); }
  }
}

// ---------- UI pieces in the brand kit ----------
document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => {
  document.querySelectorAll('#tabs button').forEach(x => x.classList.toggle('is-on', x === b));
  document.querySelectorAll('.wb-pane').forEach(p => p.classList.toggle('is-on', p.dataset.pane === b.dataset.tab));
});
const SLIDERS = {};      // key -> the range input: what Export reads and Import sets
function slider(host, label, min, max, val, fmt, on, key) {
  const r = el('input', { type: 'range', min, max, step: 1, value: val, class: 'g-range' }), out = el('output', { textContent: fmt(val) });
  r.oninput = () => { out.textContent = fmt(+r.value); on(+r.value); };
  if (key) SLIDERS[key] = r;
  host.append(el('div', { class: 'wb-row' }, el('label', { textContent: label }), r, out)); return r;
}
function setSlider(key, v) { const r = SLIDERS[key]; if (!r || v == null) return; r.value = v; r.dispatchEvent(new Event('input')); }
function pills(host, items, current, onPick, multi) {
  const btns = items.map(([v, l]) => { const b = el('button', { class: 'g-pill g-pill--line' + (v === current ? ' is-on' : ''), textContent: l });
    b.onclick = () => { if (multi) { b.classList.toggle('is-on'); onPick(v, b.classList.contains('is-on')); return; } btns.forEach(x => x.classList.remove('is-on')); b.classList.add('is-on'); onPick(v); };
    host.append(b); return b; });
  return btns;
}
function swatches(host, colors, current, onPick) {
  const sws = colors.map(([c, title, bg]) => { const b = el('button', { title: title || c, class: c === current ? 'is-on' : '' }); b.style.background = bg || c;
    b.onclick = () => { sws.forEach(x => x.classList.remove('is-on')); b.classList.add('is-on'); onPick(c); }; host.append(b); return b; });
  return { clear: () => sws.forEach(x => x.classList.remove('is-on')) };
}
function stepper(host, label, names, idx, onPick) {
  const sel = el('select', { class: 'g-input g-input--pill' }); names.forEach((n, i) => sel.append(el('option', { value: i, textContent: n })));
  sel.value = idx;
  const go = d => { sel.value = (+sel.value + d + names.length) % names.length; onPick(+sel.value); };
  const prev = el('button', { class: 'g-btn g-btn--outline g-btn--sm', title: 'Previous', innerHTML: '<i data-g-icon="arrow_left"></i>' });
  const next = el('button', { class: 'g-btn g-btn--outline g-btn--sm', title: 'Next', innerHTML: '<i data-g-icon="arrow_right"></i>' });
  prev.onclick = () => go(-1); next.onclick = () => go(1); sel.onchange = () => onPick(+sel.value);
  host.append(el('div', { class: 'wb-step' }, el('label', { textContent: label }), prev, sel, next));
  if (window.GRUG && GRUG.hydrate) GRUG.hydrate(host);
  return sel;
}

// ---------- Body tab ----------
const TONES = ['#ffaa60', '#fae870', '#fce3d3', '#f6d2b5', '#edbe98', '#d9a273', '#c1864f', '#9c6339', '#7a4a2a', '#563320', '#3b2418', '#8ec9f0', '#9fe0b5', '#f5a9c8', '#c3a6f0', '#b8b8b8'];
let skinTimer = 0;
const skinSw = swatches($('#swatches'), TONES.map(c => [c]), state.tone, c => { state.tone = c; $('#customTone').value = c; paintAtlas(); paintFoot(); clearTimeout(skinTimer); skinTimer = setTimeout(() => studioSet({ skin: c }), 120); });
$('#customTone').oninput = e => { skinSw.clear(); state.tone = e.target.value; paintAtlas(); paintFoot(); clearTimeout(skinTimer); skinTimer = setTimeout(() => studioSet({ skin: state.tone }), 200); };
// [morph, label, min, max, default]: max is capped inside the model; negative hips / bust use their own shapes
const BODY = [['Hips', 'Hips', -125], ['Waist', 'Waist', -35], ['Bust', 'Bust', -38], ['Belly', 'Belly', -26], ['BIGARMS', 'Arm muscle', 0], ['Neck', 'Neck', 0]];
const LEGS = [['FootSize', 'Foot size', -100], ['FootLength', 'Foot length', -100, 250], ['FootWidth', 'Foot width', -100], ['FootHeight', 'Foot height', -100],
  ['ToeLength', 'Toe length', -100], ['Ankle', 'Ankle', -100], ['Calf', 'Calf', -100], ['Thigh', 'Thigh', -100, 100, -45]];
// the body file stores its shape keys at full strength: start every key at 0, so what you see is what the sliders say
for (const m of bodyParts) m.morphTargetInfluences.fill(0);
for (const [host, list] of [['#bodySliders', BODY], ['#legSliders', LEGS]])
  for (const [key, label, min, max = 100, def = 0] of list) {
    if (body.morphTargetDictionary[key] === undefined) continue;
    if (def) setMorph(key, def / 100);
    const alt = key === 'Hips' ? 'HipsSlim' : key === 'Bust' ? 'BustFlat' : null;
    slider($(host), label, min, max, def, v => v, v => {
      if (alt) { setMorph(key, Math.max(0, v) / 100); setMorph(alt, Math.max(0, -v) / (key === 'Hips' ? 125 : 100)); } else setMorph(key, v / 100);
    }, key);
  }
slider($('#bodySliders'), 'Hand size', 80, 240, 160, v => (v / 100).toFixed(1) + '×', v => { pose.hands = v / 160; }, 'handSize');
slider($('#legSliders'), 'Foot edges', -100, 100, 0, v => v, v => { setMorph('EdgeSharp', Math.max(0, v) / 100); setMorph('EdgeRound', Math.max(0, -v) / 100); }, 'footEdges');
const TOE_SHAPES = [['As drawn', [0, 0, 0, 0, 0]], ['Egyptian', [0.3, -0.5, -0.7, -0.7, -0.4]], ['Greek', [-0.4, 0.6, 0.15, 0, 0]], ['Roman', [0, 0, 0.5, 0.25, 0]], ['Germanic', [0.4, -0.4, -0.2, 0, 0.1]]];
const toeBtns = pills($('#toeShapes'), TOE_SHAPES.map(([l]) => [l, l]), 'As drawn', l => setToes(l));
function setToes(l) { const t = TOE_SHAPES.find(x => x[0] === l) || TOE_SHAPES[0]; state.toes = t[0]; t[1].forEach((v, k) => setMorph('Toe' + (k + 1), v));
  toeBtns.forEach(b => b.classList.toggle('is-on', b.textContent === t[0])); }
const NAILS = ['#ff0000', '#e0115f', '#ff6f61', '#f7a1c4', '#b05cd6', '#2f6fe4', '#1aa37a', '#f2d75c', '#ffffff', '#20202a', '#8a5a44', 'skin'];
const nailSw = swatches($('#nailSwatches'), NAILS.map(c => [c, c === 'skin' ? 'Natural' : c, c === 'skin' ? 'linear-gradient(135deg,#ffcfa8 50%,#ffaa60 50%)' : null]), state.nail, c => {
  state.nail = c === 'skin' ? '#' + new THREE.Color(state.tone).lerp(new THREE.Color('#ffd9d0'), 0.35).getHexString() : c; $('#customNail').value = state.nail; paintFoot(); });
$('#customNail').oninput = e => { nailSw.clear(); state.nail = e.target.value; paintFoot(); };

// sandals (Clothes tab)
let sandalBtn = null;
function showSandals(on) { setSandals(on); $('#sandalPanel').hidden = !on; if (sandalBtn) sandalBtn.classList.toggle('is-on', on); }
{ const panel = $('#sandalPanel');
  sandalBtn = pills($('#sandalToggle'), [['on', 'Sandals']], null, (v, on) => showSandals(on), true)[0];
  slider(panel, 'Platform', 0, 100, 0, v => v, v => { sandal.platform = v / 100; }, 'platform');
  slider(panel, 'Heel', 0, 100, 0, v => v, v => { sandal.heel = v / 100; }, 'heel');
  const COLS = ['#2F4BE0', '#EF5023', '#FFC833', '#9BE338', '#2C7D46', '#6C00FF', '#FF8FC2', '#1F1A17', '#f1ece0', '#8a5a44'];
  panel.append(el('span', { class: 'g-field-label', textContent: 'Strap', style: 'margin-top:.6rem' }));
  const s1 = el('div', { class: 'wb-sw' }); panel.append(s1); swatches(s1, COLS.map(c => [c]), '#2F4BE0', c => { state.strap = c; strapMat.color.set(c); });
  panel.append(el('span', { class: 'g-field-label', textContent: 'Sole', style: 'margin-top:.6rem' }));
  const s2 = el('div', { class: 'wb-sw' }); panel.append(s2); swatches(s2, COLS.map(c => [c]), '#f1ece0', c => { state.soleColor = c; soleMat.color.set(c); }); }

// ---------- Clothes tab: the one wardrobe ----------
async function wardrobe() {
  let items = [];
  try { items = (await (await fetch('/character/wardrobe/wardrobe.json')).json()).items || []; } catch (e) { toast('The wardrobe did not load'); }
  // where a template lives: the same rule as the studio's wardrobe (src/character/wardrobe.js)
  const tpl = (it, part) => it.look ? `/character/looks/${it.look}/${part}.png` : `/character/wardrobe/${it.id}/${part}.webp`;
  const make = (host, kind, file, pictureOf) => {
    const btns = [];
    const pick = async (b, id) => { btns.forEach(x => x.classList.toggle('is-on', x === b)); state[kind === 'shirt' ? 'top' : 'bottom'] = id;
      const it = items.find(x => x.id === id);
      try { state[kind] = it ? await loadImg(tpl(it, file)) : null; paintAtlas(); } catch (e) { toast('That one did not load'); } };
    const none = el('button', { title: 'Bare', innerHTML: '<span class="wb-none">Bare</span>' }); none.onclick = () => pick(none, null); host.append(none); btns.push(none);
    for (const it of items) {
      const b = el('button', { title: it.name }, el('img', { src: `/character/wardrobe/${it.id}/${pictureOf}`, alt: it.name, loading: 'lazy' }));
      b.onclick = () => pick(b, it.id); host.append(b); btns.push(b);
    }
    return { pick: id => { const i = items.findIndex(x => x.id === id); if (i >= 0) btns[i + 1].click(); }, none: () => btns[0].click(), clear: () => btns.forEach(x => x.classList.remove('is-on')) };
  };
  const tops = make($('#tops'), 'shirt', 'shirt', 'top.webp'), bottoms = make($('#bottoms'), 'pants', 'pants', 'bottom.webp');
  const own = (input, kind, grid) => input.onchange = async () => { const f = input.files[0]; if (!f) return;
    try { const data = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(f); });
      await WARD.own(kind, data); } catch (e) { toast('That picture did not load'); } };
  WARD.own = async (kind, data) => { state[kind] = await loadImg(data); state[kind + 'Data'] = data; state[kind === 'shirt' ? 'top' : 'bottom'] = null;
    (kind === 'shirt' ? tops : bottoms).clear(); paintAtlas(); };
  WARD.pick = (kind, id) => { state[kind + 'Data'] = null; const g = kind === 'shirt' ? tops : bottoms; if (id) g.pick(id); else g.none(); };
  own($('#ownShirt'), 'shirt', tops); own($('#ownPants'), 'pants', bottoms);
  tops.none(); bottoms.none();      // the bare body is the default: the naked texture's shading in the skin colour
}
$('#getTemplates').onclick = () => {
  for (const kind of ['shirt', 'pants']) {
    const a = el('a', { href: bareTemplate(kind).toDataURL('image/png'), download: `bare-${kind}-template.png` }); document.body.append(a); a.click(); a.remove();
  }
  toast('Saved bare-shirt-template.png and bare-pants-template.png');
};
const WARD = {};
const wardrobeReady = wardrobe();

// ---------- Move tab ----------
const dotGeo = new THREE.SphereGeometry(0.022, 12, 8);
const JOINTS = ['hips', 'spine', 'chest', 'neck', 'head', 'shoulder.L', 'upper_arm.L', 'lower_arm.L', 'hand.L', 'shoulder.R', 'upper_arm.R', 'lower_arm.R', 'hand.R',
  'upper_leg.L', 'lower_leg.L', 'foot.L', 'toes.L', 'upper_leg.R', 'lower_leg.R', 'foot.R', 'toes.R'].filter(n => B(n));
const dots = JOINTS.map(n => { const m = new THREE.Mesh(dotGeo, new THREE.MeshBasicMaterial({ color: '#9BE338', depthTest: false, transparent: true, opacity: 0.95 }));
  m.renderOrder = 999; m.visible = false; m.userData.bone = B(n); scene.add(m); return m; });
const tc = new TransformControls(camera, renderer.domElement);
tc.setMode('rotate'); tc.setSpace('local'); tc.setSize(0.7); scene.add(tc.getHelper ? tc.getHelper() : tc);
tc.addEventListener('dragging-changed', e => { controls.enabled = !e.value; });
let poseMode = false, spin = false;
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
renderer.domElement.addEventListener('pointerdown', e => {
  if (!poseMode || tc.dragging) return;
  const r = renderer.domElement.getBoundingClientRect(); ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ptr, camera); const hit = ray.intersectObjects(dots)[0];
  if (hit) { dots.forEach(d => d.material.color.set('#9BE338')); hit.object.material.color.set('#1F1A17'); tc.attach(hit.object.userData.bone); }
});
const viewBtns = pills($('#viewToggles'), [['walk', 'Walk'], ['arms', 'Arms down'], ['spin', 'Turntable'], ['outline', 'Outline']], null, (v, on) => {
  if (v === 'walk') { pose.walking = on; if (on) { pose.custom = false; tc.detach(); } }
  if (v === 'arms') pose.relaxed = on;
  if (v === 'spin') spin = on;
  if (v === 'outline') { outlineOn = on; root.traverse(o => { if (o.userData.outline) o.userData.outline.visible = on && o.visible; }); scene.traverse(o => { if (o.userData.isOutline) o.visible = on; }); }
}, true);
viewBtns[1].classList.add('is-on'); viewBtns[3].classList.add('is-on');
pills($('#poseTools'), [['pose', 'Pose mode'], ['reset', 'Reset pose']], null, (v, on) => {
  if (v === 'pose') { poseMode = on; dots.forEach(d => d.visible = on); if (on) { pose.custom = true; pose.walking = false; viewBtns[0].classList.remove('is-on'); } else tc.detach(); }
  if (v === 'reset') { pose.custom = false; animate(); pose.custom = poseMode; tc.detach(); document.querySelectorAll('#poseTools .g-pill')[1].classList.remove('is-on'); }
}, true);

// ---------- the studio's head, hair, face and extras (hidden agents' studio) ----------
const frame = el('iframe', { title: 'studio', src: '/agents/studio/', style: 'position:fixed;left:-4000px;top:0;width:640px;height:640px;border:0;visibility:hidden', tabIndex: -1 });
frame.setAttribute('aria-hidden', 'true');
const snapshot = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); snapshot[k] = localStorage.getItem(k); }
function restoreStorage() {   // put back anything the hidden studio wrote while it loaded
  for (const [k, v] of Object.entries(snapshot)) if (localStorage.getItem(k) !== v) localStorage.setItem(k, v);
  for (let i = localStorage.length - 1; i >= 0; i--) { const k = localStorage.key(i); if (!(k in snapshot) && /^grug/i.test(k)) localStorage.removeItem(k); }
}
let W = null, S = null, opts = null;
const pending = {}; let busy = false, again = false;
function studioSet(o) { if (!S) return; Object.assign(pending, o); rebuild(); }
// The studio animates its face (parts spring into place, the eyes blink while they swap, random blinks) and the head
// is a snapshot of it, so wait until the face it draws (D) is the one chosen (FACE) and every little animation is over.
async function waitFace() {
  const C = W.__creator; if (!C || !C.ANIM || !C.D) return;
  const keys = ['size', 'x', 'y', 'rot', 'sx', 'sy'], parts = ['brow', 'eye', 'mouth'], t0 = performance.now();
  while (performance.now() - t0 < 4000) {
    const A = C.ANIM, F = C.FACE, D = C.D; A.nextBlink = 1e9;          // no random blinks in the hidden studio
    if (!A.swap && A.blinkT >= A.blinkDur + 0.02 && A.browUp >= 0.7 && A.nod >= 0.7 &&
        parts.every(p => D[p].i === F[p].i && keys.every(k => D[p][k] === F[p][k]) && A.pop[p] >= 0.7)) break;
    await new Promise(r => setTimeout(r, 50));
  }
  await Promise.race([new Promise(r => W.requestAnimationFrame(() => W.requestAnimationFrame(r))), new Promise(r => setTimeout(r, 250))]);
}
async function rebuild() {
  if (!S) return; if (busy) { again = true; return; } busy = true; status('Updating the head…');
  try {
    const p = Object.assign({}, pending); for (const k in pending) delete pending[k];
    if (Object.keys(p).length) await S.set(p);
    // the studio builds accessory pieces in the background: wait until every worn piece is built, or the file comes without it
    const GA = W.GrugAcc;
    if (GA && GA.built) for (let i = 0; i < 6; i++) { const w = GA.worn(), bu = GA.built(); if (Object.keys(w).every(k => bu[k])) break; await GA.ready(); await new Promise(r => setTimeout(r, 200)); }
    await waitFace();
    const blob = await W.buildCharacterGLB();
    const raw = blob.arrayBuffer ? await blob.arrayBuffer() : blob;     // made in the frame: copy into this page's own buffer
    const src8 = new Uint8Array(raw.buffer || raw, raw.byteOffset || 0, raw.byteLength), mine = new Uint8Array(src8.length); mine.set(src8);
    const buf = mine.buffer;
    const g = await new Promise((res, rej) => new GLTFLoader().parse(buf, '', res, rej));
    swapPieces(g.scene); status('');
  } catch (e) { console.error(e); status(''); toast(String(e.message || e).slice(0, 120)); }
  busy = false; if (again) { again = false; rebuild(); }
}
const R6 = new Set(['Head', 'Right Arm', 'Left Arm', 'Right Leg', 'Left Leg', 'Right_Arm', 'Left_Arm', 'Right_Leg', 'Left_Leg', 'RightArm', 'LeftArm', 'RightLeg', 'LeftLeg']);
function swapPieces(sc) {
  const head = sc.getObjectByName('Head'), torso = sc.getObjectByName('Torso');
  headA.fit.clear(); torsoA.fit.clear();
  if (head) { head.parent.remove(head); head.position.set(0, 0, 0); head.quaternion.identity(); head.scale.set(1, 1, 1); headA.fit.add(head); styleTree(head); }
  if (torso) { torso.updateMatrixWorld(true);
    for (const c of [...torso.children]) { if (R6.has(c.name) || c.isMesh && c === torso) continue; torsoA.fit.add(c); }
    torsoA.fit.children.forEach(c => styleTree(c)); }
}
async function bootStudio() {
  document.body.append(frame);
  await new Promise(r => frame.addEventListener('load', r, { once: true }));
  W = frame.contentWindow;
  const block = function () {}; W.Storage.prototype.setItem = block; W.Storage.prototype.removeItem = block; W.Storage.prototype.clear = block;
  await W.GrugStudio.whenReady; restoreStorage(); S = W.GrugStudio; opts = S.options();
  try { if (S.accessories && S.accessories.clear) await S.accessories.clear(); } catch (e) {}
  buildHeadUI(); buildAccUI();
  studioSet({ skin: state.tone });
  try { const r = await fetch('./default.json', { cache: 'no-cache' }); if (r.ok) await importLook(await r.json(), true); } catch (e) { console.warn('default.json', e); }
}
const HUI = {};
function syncHeadUI() {   // after Import: show what the studio now has
  const look = S.get();
  HUI.shapes.forEach((b, i) => b.classList.toggle('is-on', opts.heads[i] === look.head));
  HUI.eyes.value = look.eyes || 0; HUI.brows.value = look.brows || 0; HUI.mouth.value = look.mouth || 0;
  HUI.hair.value = Math.max(0, opts.hair.indexOf(look.hair));
}
function buildHeadUI() {
  const look = S.get();
  HUI.shapes = pills($('#headShapes'), opts.heads.map((n, i) => [i, n]), opts.heads.indexOf(look.head), i => studioSet({ head: opts.heads[i] }));
  const rows = $('#faceRows'), names = (list) => list.map(x => typeof x === 'string' ? x : (x.label || x.name || String(x)));
  HUI.eyes = stepper(rows, 'Eyes', names(opts.eyes), look.eyes || 0, i => studioSet({ eyes: i }));
  HUI.brows = stepper(rows, 'Brows', names(opts.brows), look.brows || 0, i => studioSet({ brows: i }));
  HUI.mouth = stepper(rows, 'Mouth', names(opts.mouths), look.mouth || 0, i => studioSet({ mouth: i }));
  HUI.hair = stepper($('#hairRow'), 'Style', opts.hair, Math.max(0, opts.hair.indexOf(look.hair)), i => studioSet({ hair: opts.hair[i] }));
  const hc = Object.entries(opts.hairColors);
  swatches($('#hairColors'), hc.map(([n, hex]) => [n, n, hex]), null, n => studioSet({ hairColor: n, browColor: n }));
  const fit = $('#headFit'), hs = opts.headSize;
  slider(fit, 'Head size', Math.round(hs.min * 100), Math.round(hs.max * 100), Math.round((look.headSize || hs.default) * 100), v => (v / 100).toFixed(2), v => studioSet({ headSize: v / 100 }), 'studioHeadSize');
  slider(fit, 'Scale', 60, 160, 100, v => (v / 100).toFixed(2) + '×', v => { fitH.size = v / 100; applyFit(); }, 'headScale');
  slider(fit, 'Up and down', -40, 40, 0, v => v, v => { fitH.up = v / 100; applyFit(); }, 'headUp');
  slider(fit, 'Forward', -40, 40, 0, v => v, v => { fitH.fwd = v / 100; applyFit(); }, 'headForward');
  $('#randomHead').onclick = async () => { studioSet({ random: true, skin: state.tone }); setTimeout(syncHeadUI, 400); };
  $('#headWait').hidden = true; $('#headUI').hidden = false;
}
async function buildAccUI() {
  const A = S.accessories; if (!A) { $('#accWait').textContent = 'No extras in this studio.'; return; }
  const KINDS = [['eyewear', 'Glasses'], ['earrings', 'Earrings'], ['necklaces', 'Necklaces'], ['sound', 'Headphones'], ['purses', 'Bags'], ['back', 'Swords']];
  let kind = 'eyewear', page = 0;
  const list = $('#accList');
  const show = async (more) => {
    if (!more) { page = 0; list.innerHTML = ''; } else page++;
    let got = []; try { got = await A.browse(kind, page); } catch (e) { toast(String(e.message || e).slice(0, 100)); }
    for (const it of got) { const b = el('button', { textContent: it.name, title: it.name });
      b.onclick = async () => { list.querySelectorAll('button').forEach(x => x.classList.toggle('is-on', x === b)); status('Fitting…');
        try { await A.wear(kind, it.n != null ? it.n : it.name); } catch (e) { toast(String(e.message || e).slice(0, 100)); }
        rebuild(); };
      list.append(b); }
  };
  pills($('#accKinds'), KINDS, kind, k => { kind = k; show(false); });
  $('#accMore').onclick = () => show(true);
  $('#accOff').onclick = async () => { try { await A.remove(kind); } catch (e) {} list.querySelectorAll('button').forEach(x => x.classList.remove('is-on')); rebuild(); };
  const tf = $('#torsoFit');
  slider(tf, 'Size', 60, 160, 100, v => (v / 100).toFixed(2) + '×', v => { fitT.size = v / 100; applyFit(); }, 'extrasSize');
  slider(tf, 'Up and down', -60, 60, 0, v => v, v => { fitT.up = v / 100; applyFit(); }, 'extrasUp');
  slider(tf, 'Forward', -60, 60, 0, v => v, v => { fitT.fwd = v / 100; applyFit(); }, 'extrasForward');
  $('#accWait').hidden = true; $('#accUI').hidden = false; show(false);
}
// ---------- Export / Import: the whole character as JSON ----------
const STUDIO_KEYS = ['head', 'headSize', 'hair', 'hairColor', 'eyes', 'brows', 'mouth', 'browColor'];
function exportLook() {
  const look = { kind: 'grug-new-body', version: 1, skin: state.tone, nails: state.nail, toes: state.toes,
    sliders: Object.fromEntries(Object.entries(SLIDERS).map(([k, r]) => [k, +r.value])),
    clothes: { top: state.top, bottom: state.bottom, shirtImage: state.shirtData, pantsImage: state.pantsData },
    sandals: { on: state.sandals, strap: state.strap, sole: state.soleColor } };
  if (S) { const g = S.get(); look.studio = Object.fromEntries(STUDIO_KEYS.filter(k => g[k] != null).map(k => [k, g[k]])); if (g.accessories) look.studio.accessories = g.accessories; }
  return look;
}
async function importLook(o, quiet) {
  if (!o || typeof o !== 'object') throw new Error('Not a character file');
  if (o.skin) { state.tone = o.skin; $('#customTone').value = o.skin; skinSw.clear(); document.querySelectorAll('#swatches button').forEach(b => b.classList.toggle('is-on', b.title === o.skin)); }
  if (o.nails) { state.nail = o.nails; $('#customNail').value = o.nails; nailSw.clear(); }
  if (o.toes) setToes(o.toes);
  if (o.sliders) for (const [k, v] of Object.entries(o.sliders)) setSlider(k, v);
  if (o.sandals) { if (o.sandals.strap) { state.strap = o.sandals.strap; strapMat.color.set(o.sandals.strap); } if (o.sandals.sole) { state.soleColor = o.sandals.sole; soleMat.color.set(o.sandals.sole); } showSandals(!!o.sandals.on); }
  if (o.clothes) { await wardrobeReady; const c = o.clothes;
    if (c.shirtImage) await WARD.own('shirt', c.shirtImage); else WARD.pick('shirt', c.top || null);
    if (c.pantsImage) await WARD.own('pants', c.pantsImage); else WARD.pick('pants', c.bottom || null); }
  paintAtlas(); paintFoot();
  if (S) { const st = Object.assign({}, o.studio || {}, { skin: state.tone });
    studioSet(st);            // through the same queue as the sliders, so nothing older lands on top
    while (busy || again || Object.keys(pending).length) await new Promise(r => setTimeout(r, 100));
    syncHeadUI(); }
  else if (o.studio) pendingImport = o;
  if (!quiet) toast('Character loaded');
}
let pendingImport = null;
$('#exportBtn').onclick = () => {
  const txt = JSON.stringify(exportLook(), null, 2);
  try { navigator.clipboard && navigator.clipboard.writeText(txt); } catch (e) {}
  const a = el('a', { href: URL.createObjectURL(new Blob([txt], { type: 'application/json' })), download: 'new-body-character.json' }); document.body.append(a); a.click(); a.remove();
  toast('Saved new-body-character.json (and copied it)');
};
$('#importFile').onchange = async e => { const f = e.target.files[0]; if (!f) return;
  try { await importLook(JSON.parse(await f.text())); } catch (er) { toast('That file is not a character: ' + String(er.message || er).slice(0, 80)); } e.target.value = ''; };

bootStudio().then(() => { if (pendingImport) { const o = pendingImport; pendingImport = null; importLook(o, true); } }).catch(e => { console.error(e); $('#headWait').textContent = 'The head did not load. Try again later.'; });

// ---------- loop ----------
const _wp = new THREE.Vector3();
$('#stats').textContent = `${bodyParts.reduce((t, m) => t + m.geometry.index.count / 3, 0).toLocaleString()} triangles`;
status('');
const clock = new THREE.Clock();
window.__wip = { pose, camera, controls, renderer, setMorph, sandal, setSandals, state, studio: () => S, rebuild, B, exportLook, importLook, bareTemplate,
  render: () => { animate(); controls.update(); renderer.render(scene, camera); } };
renderer.setAnimationLoop(() => {
  const dt = Math.min(clock.getDelta(), 0.1);
  if (spin) root.rotation.y += dt * 0.6;
  if (pose.walking) pose.phase += dt * Math.PI * 2 * 0.95;
  animate();
  if (poseMode) for (const d of dots) { d.userData.bone.getWorldPosition(_wp); d.position.copy(_wp); }
  controls.update(); renderer.render(scene, camera);
});
