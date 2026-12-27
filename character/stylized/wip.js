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
import { makeClothes } from './clothes.js';
import { makeFitPieces } from './fitpieces.js';
import { makeCatalog } from './catalog.js';
import { makeSword, swordClips } from './sword.js';
import { makeHats } from './hats.js';
import { backwear } from './back.js';
import { makeGear } from './gear.js';
import { wear } from './gear-wear.js';   // belts, keychains, bracelets, watches, anklets
import { makeHeadwear } from './head-wear.js';
import { makeHeads } from './heads.js';
import { makeToon } from './toon.js';
import { makeEars } from './ears.js';
import { makeRoxy3D, coverShader, easeShader } from './roxy3d.js';
import { makeRoxyMaker } from './roxymake.js';
import { makeFlat2D } from './flat2d.js';
import { makeRoxy } from './roxy.js';

const $ = s => document.querySelector(s);
const el = (t, a = {}, ...k) => { const e = document.createElement(t); for (const [n, v] of Object.entries(a)) { if (n === 'class') e.className = v; else if (n === 'style') e.style.cssText = v; else e[n] = v; } k.forEach(x => x != null && e.append(x)); return e; };
const status = t => { $('#status').textContent = t || ''; };
// the loading screen: steps along a bar; it goes once her body and head are on (or after 40 s, whatever happens)
const loading = { done: false };
function loadStep(text, frac) { if (loading.done) return; $('#loadStep').textContent = text; $('#loadBar').style.width = Math.round(frac * 100) + '%'; }
function loadDone() {
  if (loading.done) return; loading.done = true; loadStep('Ready', 1);
  $('#loader').classList.add('is-done'); setTimeout(() => $('#loader').remove(), 600);
  // then, one at a time: the catalogue's pictures start (slowly), and the backdrop last
  document.body.classList.add('wb-ready'); window.dispatchEvent(new Event('wip:ready'));
  setTimeout(() => { if (loading.backdrop) { const id = loading.backdrop; loading.backdrop = null; setBackdrop(id, true); } }, 2500);
}
setTimeout(loadDone, 40000);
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
const hemi = new THREE.HemisphereLight('#ffffff', '#8a8a92', 1.7); scene.add(hemi);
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
// Soft edges (the game kit's look, a toggle): a rim where the surface turns away catches the sun, plus a little sheen
const softU = { on: { value: 1 }, sun: { value: new THREE.Vector3(0.5, 0.7, 0.5) } };
function soft(mat) {
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh, r) => { if (prev) prev.call(mat, sh, r); sh.uniforms.softOn = softU.on; sh.uniforms.softSun = softU.sun;
    sh.fragmentShader = 'uniform float softOn;\nuniform vec3 softSun;\n' + sh.fragmentShader.replace('#include <opaque_fragment>', `if (softOn > 0.5) {
    vec3 Vd = normalize(vViewPosition); float rim = pow(1.0 - clamp(dot(normal, Vd), 0.0, 1.0), 2.5), lit = max(dot(normal, softSun), 0.0);
    outgoingLight += diffuseColor.rgb * rim * (0.2 + 0.6 * lit) + vec3(pow(max(dot(normal, normalize(softSun + Vd)), 0.0), 40.0) * 0.12); }
#include <opaque_fragment>`); };
  const key = (prev ? prev.toString() : '') + '|soft'; mat.customProgramCacheKey = () => key;   // one program per wrapped shader
  return mat;
}
const OUTLINE = 0.006;                                // outline thickness in metres
function outlineMat(width, map) {
  const m = new THREE.MeshBasicMaterial({ color: '#1F1A17', side: THREE.BackSide, map: map || null, alphaTest: map ? 0.5 : 0 });
  // pushed out along the normal AFTER the sliders' shapes (morph normals), so a reshaped surface (the shirt's drape)
  // doesn't leave the shell sticking out in front of it as a stray line
  m.onBeforeCompile = s => { s.vertexShader = s.vertexShader
    .replace('void main() {', 'void main() {\n  vec3 olN = normal;')
    .replace('#include <morphnormal_vertex>', '#include <morphnormal_vertex>\n  olN = objectNormal;')
    .replace('#include <morphtarget_vertex>', `#include <morphtarget_vertex>\n  transformed += normalize(olN) * ${width.toFixed(5)};`); };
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
    o.material = soft(new THREE.MeshToonMaterial({ map, color: map ? 0xffffff : (src.color || 0xffffff), gradientMap: ramp, alphaTest: src.alphaTest || (src.transparent ? 0.5 : 0), side: src.side }));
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
// Bell bottoms (on by default): the pants hug the leg down to mid-thigh (FLARE_TOP), and below it their legs are a loose
// tube (the 'Flare' part of body.glb, a copy of the leg's skin wearing the same strips). bareTex is the atlas before any
// clothes (the leg inside the tube is bare skin); flareTex is the atlas with only the pants legs kept (their own
// see-through parts stay see-through, so shorts leave no tube).
const FLARE_TOP = 0.65;
let outlineOn = true;
let clothes = null;        // made clothes (clothes.js), set up once the body is in
let sword = { attach() {}, tick() {}, held: () => false, inHand: () => true, setHand() {} };   // a sword in her hand (sword.js), made below
let fitPieces = null;      // necklaces and bags fitted to her (fitpieces.js)
let roxy = null;           // Roxy's 3D clothes (roxy3d.js)
let rcat = null;           // all her pieces, 3D and painted, for the catalogue (roxy.js)
let hats = null;           // hats fitted to her head, with her hair pressed under them (hats.js)
let gear = null;           // her new accessories (gear.js)
let heads = null;          // her head shapes (heads.js)
let toon = null;           // Noelle's cartoony heads (toon.js)
const headNow = () => toon && toon.up ? toon.as : heads;   // who answers for the head that hangs on her
let ears = null;           // her ears (ears.js)
let catalog = null;        // the Clothing and Accessories catalogue and the Randomize tab (catalog.js)
const bareCv = el('canvas', { width: AW, height: AH }), bctx = bareCv.getContext('2d'), bareTex = new THREE.CanvasTexture(bareCv);
const flareCv = el('canvas', { width: AW, height: AH }), fctx = flareCv.getContext('2d'), flareTex = new THREE.CanvasTexture(flareCv);
const maskCv = el('canvas', { width: AW, height: AH }), mctx = maskCv.getContext('2d');
// where clothes are drawn on the atlas (alpha): everywhere else on the body is skin, lit like her feet, hands and head
const covCv = el('canvas', { width: AW, height: AH }), cctx = covCv.getContext('2d'), covTex = new THREE.CanvasTexture(covCv);
for (const t of [bareTex, flareTex, covTex]) Object.assign(t, { flipY: false, colorSpace: THREE.SRGBColorSpace, channel: 1, anisotropy: 4 });
const flareU = { flareOn: { value: 0 }, flareTop: { value: FLARE_TOP }, flareLow: { value: 0.05 }, flareHem: { value: -1 }, flareLoose: { value: 0 }, flareK: { value: 0.05 }, flareC: { value: new THREE.Vector4(0.148, 0, -0.148, 0) }, bareMap: { value: bareTex } };
const state = { tone: '#ffaa60', nail: '#ff0000', sandals: false, shirt: null, pants: null, top: null, bottom: null, toes: 'As drawn', strap: '#2F4BE0', soleColor: '#f1ece0', shirtData: null, pantsData: null, footwear: 'none', bootTop: 0.35, shoeColor: {}, texLook: 'psx', shortTop: true, backdrop: 'dream', chroma: '#00b140', softEdges: true, tightCalves: false, flare: 0.05, flareTop: FLARE_TOP, flareLen: 1, flareLoose: 0 };
const neckSkin = { value: new THREE.Color(state.tone) };
const hemU = { y: { value: 0.875 }, on: { value: 0 }, top: { value: 0 } };   // where the top ends (0.875 m, or 1.10 with the short top), and whether one is worn   // the skin inside the neck hole (see the body's shader)
let bareShade = null, bareShadeShort = null;   // the naked texture's painted shading, baked into the strips (white = none), per layout
// copy one template's sides into a strip row (any template size: scaled from 585 x 559), the rows' edges stretched into the gaps
// Texture looks for shirts and pants (state.texLook):
//   'psx'   half size, colours cut to 16 levels a channel with a 4 x 4 ordered dither, a hard see-through edge, and the
//           atlas shows its texels as square pixels;
//   'n64'   about a third of the size, 32 levels a channel, no dither, then drawn soft (bilinear) with trilinear mipmaps
//           and a slight blur, like the Nintendo 64's filtering;
//   'clean' the picture as it is.
// Every template first gets its panels' edge pixels filled from their neighbours: many templates leave the outermost
// pixel of a panel see-through, which showed the skin as thin lines along the panel edges.
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const edgeCache = new WeakMap(), psxHers = new WeakMap(), n64Cache = new WeakMap();
function fixEdges(img) {
  if (edgeCache.has(img)) return edgeCache.get(img);
  const c = el('canvas', { width: 585, height: 559 }), x = c.getContext('2d');
  x.drawImage(img, 0, 0, 585, 559);
  x.globalCompositeOperation = 'destination-over';        // only fills pixels that are see-through
  for (const set of Object.values(TPL)) for (const [rx, ry, rw, rh] of Object.values(set)) {
    x.save(); x.beginPath(); x.rect(rx, ry, rw, rh); x.clip();
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [0, 2], [0, -2]])
      x.drawImage(img, rx, ry, rw, rh, rx + dx, ry + dy, rw, rh);
    x.restore();
  }
  edgeCache.set(img, c); return c;
}
function n64Of(img) {
  if (n64Cache.has(img)) return n64Cache.get(img);
  const w = Math.round(585 / 3), h = Math.round(559 / 3), c = el('canvas', { width: w, height: h }), x = c.getContext('2d', { willReadFrequently: true });
  x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, w, h);
  const d = x.getImageData(0, 0, w, h), a = d.data, STEP = 255 / 31;
  for (let i = 0; i < a.length; i += 4) { for (let k = 0; k < 3; k++) a[i + k] = Math.round(a[i + k] / STEP) * STEP; a[i + 3] = a[i + 3] < 128 ? 0 : 255; }
  x.putImageData(d, 0, 0);
  const big = el('canvas', { width: 585, height: 559 }), bx = big.getContext('2d');      // drawn back up soft, with a little blur
  bx.imageSmoothingEnabled = true; bx.filter = 'blur(1.2px)'; bx.drawImage(c, 0, 0, 585, 559);
  n64Cache.set(img, big); return big;
}
const psxHis = new WeakMap();     // he is up to 2.5 times as wide: his clothes get the finer grain, and less of it
function psxOf(img, by = 2) {
  const psxCache = man.on ? psxHis : psxHers, G = man.on ? 0.6 : 1; if (man.on) by = 1;
  if (psxCache.has(img)) return psxCache.get(img);
  const w = Math.round(585 / by), h = Math.round(559 / by), c = el('canvas', { width: w, height: h }), x = c.getContext('2d', { willReadFrequently: true });
  x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, w, h);
  const d = x.getImageData(0, 0, w, h), a = d.data, STEP = 255 / 15;
  for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < w; xx++) {
    const i = 4 * (yy * w + xx), t = ((BAYER[(yy & 3) * 4 + (xx & 3)] + 0.5) / 16 - 0.5) * G;
    for (let k = 0; k < 3; k++) a[i + k] = Math.max(0, Math.min(255, Math.round(a[i + k] / STEP + t) * STEP));
    a[i + 3] = a[i + 3] < 128 ? 0 : 255;
  }
  x.putImageData(d, 0, 0); psxCache.set(img, c); return c;
}
const fineImgs = new WeakSet();   // Roxy's painted pieces: PSX at the template's own size (as fine as her 3D pieces), and the prints kept flat
let flat2d = null;
const look = img => { const fine = fineImgs.has(img); if (fine && flat2d) { const w = flat2d.flat(img); if (img === state.shirt || img !== state.pants) img = w; } const f = fixEdges(img); return state.texLook === 'psx' ? psxOf(f, fine ? 1 : 2) : state.texLook === 'n64' ? n64Of(f) : f; };
function drawStrip(x, img, set, sides, y, h = ROW, padTop = true, padBottom = true) {
  const k = img.width / 585, kh = img.height / 559; let dx = 0;
  for (const c of sides) { let [rx, ry, rw, rh] = TPL[set][c];
    rx += 1; rw -= 2;       // leave out each panel's edge pixel: templates often keep a border line or a see-through edge there
    x.drawImage(img, rx * k, ry * kh, rw * k, rh * kh, dx, y, rw + 2, h);
    if (padTop) x.drawImage(img, rx * k, ry * kh, rw * k, 1, dx, y - 4, rw + 2, 4);              // pad above and below with the edge rows
    if (padBottom) x.drawImage(img, rx * k, (ry + rh - 1) * kh, rw * k, 1, dx, y + h, rw + 2, 4);
    dx += rw + 2; }
}
// Experimental (state.shortTop): a petite top that ends just above the butt (1.10 m up the body) and pants that start
// there. The body has a third UV set for it (TEXCOORD_2, 'RobloxShort'): the same strips, but everything below the new hem
// belongs to the legs, so the pants wrap on down from the hem with no line where the top used to end. The page only
// switches which UV set the atlas uses (and the bare shading baked for it).
// Panels of a template often don't match at their edges (a light front, a dark side): blur a short band across every
// join in every strip, so a change of colour fades instead of showing as a hard seam.
const SEAM_W = 10, SEAM_BLUR = 4;
const seamTmp = el('canvas', { width: 2 * SEAM_W + 4 * SEAM_BLUR, height: ROW + 8 }), seamCtx = seamTmp.getContext('2d');
const seamOut = el('canvas', { width: 2 * SEAM_W, height: ROW + 8 }), seamOutCtx = seamOut.getContext('2d');
const seamMask = (() => { const g = seamOutCtx.createLinearGradient(0, 0, 2 * SEAM_W, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.5, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); return g; })();
function featherSeams() {
  const pad = 2 * SEAM_BLUR, w = 2 * SEAM_W;
  for (const [, y, , set, sides] of STRIPS) {
    let dx = 0;
    for (let i = 0; i < sides.length - 1; i++) {
      dx += TPL[set][sides[i]][2];
      const x0 = dx - SEAM_W;
      seamCtx.clearRect(0, 0, seamTmp.width, seamTmp.height);
      seamCtx.drawImage(atlas, x0 - pad, y - 4, w + 2 * pad, ROW + 8, 0, 0, w + 2 * pad, ROW + 8);
      seamOutCtx.clearRect(0, 0, w, ROW + 8);
      if (man.on) { for (let i = -SEAM_BLUR; i <= SEAM_BLUR; i++) { seamOutCtx.globalAlpha = 1 / (i + SEAM_BLUR + 1); seamOutCtx.drawImage(seamTmp, i - pad, 0); } seamOutCtx.globalAlpha = 1; }
      else { seamOutCtx.filter = `blur(${SEAM_BLUR}px)`; seamOutCtx.drawImage(seamTmp, -pad, 0); seamOutCtx.filter = 'none'; }
      seamOutCtx.globalCompositeOperation = 'destination-in'; seamOutCtx.fillStyle = seamMask; seamOutCtx.fillRect(0, 0, w, ROW + 8);
      seamOutCtx.globalCompositeOperation = 'source-over';
      actx.drawImage(seamOut, x0, y - 4);
    }
  }
}
function paintAtlas() {
  actx.clearRect(0, 0, AW, AH);
  actx.fillStyle = state.tone; actx.fillRect(0, 0, CLEAR_X, AH);              // bare skin under everything
  const shade = man.on ? null : state.shortTop ? bareShadeShort : bareShade;
  if (shade) { actx.globalCompositeOperation = 'multiply'; actx.drawImage(shade, 0, 0); actx.globalCompositeOperation = 'source-over'; }
  bctx.clearRect(0, 0, AW, AH); bctx.drawImage(atlas, 0, 0);                 // the bare body, for the leg inside the bell bottoms
  const ch = state.shortTop ? 2 : 1;
  if (atlasTex.channel !== ch) { atlasTex.channel = bareTex.channel = flareTex.channel = ch; for (const m of [body, panel, flareM]) if (m) { m.material.needsUpdate = true; m.userData.outline && (m.userData.outline.material.needsUpdate = true); } }
  actx.imageSmoothingEnabled = state.texLook !== 'psx';
  if (state.pants && !state.shortTop) drawStrip(actx, look(state.pants), 'torso', 'BRFLB', 4);       // the pants' torso, under the shirt
  for (const [, y, from, set, sides] of STRIPS) if (state[from]) drawStrip(actx, look(state[from]), set, sides, y);
  cctx.clearRect(0, 0, AW, AH); cctx.imageSmoothingEnabled = actx.imageSmoothingEnabled;
  if (state.pants && !state.shortTop) drawStrip(cctx, look(state.pants), 'torso', 'BRFLB', 4);
  for (const [, y, from, set, sides] of STRIPS) if (state[from]) drawStrip(cctx, look(state[from]), set, sides, y);
  covTex.channel = atlasTex.channel; covTex.needsUpdate = true;
  actx.imageSmoothingEnabled = true;
  if (state.shirt || state.pants) featherSeams();
  const mag = state.texLook === 'psx' ? THREE.NearestFilter : THREE.LinearFilter;
  const min = state.texLook === 'psx' ? THREE.NearestMipmapNearestFilter : THREE.LinearMipmapLinearFilter;   // N64 and clean: trilinear
  for (const t of [atlasTex, bareTex, flareTex]) if (t.magFilter !== mag || t.minFilter !== min) { t.magFilter = mag; t.minFilter = min; t.dispose(); }
  actx.fillStyle = state.tone; actx.fillRect(SKIN_X, 0, CLEAR_X - SKIN_X, AH);
  // the bell bottoms' tube: the finished atlas, kept only where the pants' legs are drawn
  mctx.clearRect(0, 0, AW, AH); fctx.clearRect(0, 0, AW, AH);
  if (state.pants) { mctx.imageSmoothingEnabled = state.texLook !== 'psx';
    for (const [part, y, from, set, sides] of STRIPS) if (from === 'pants' && part.endsWith('leg')) drawStrip(mctx, look(state.pants), set, sides, y);
    fctx.drawImage(atlas, 0, 0); fctx.globalCompositeOperation = 'destination-in'; fctx.drawImage(maskCv, 0, 0); fctx.globalCompositeOperation = 'source-over'; }
  bareTex.needsUpdate = flareTex.needsUpdate = true;
  showFlare(); manForms();
  if (clothes) clothes.sync();
  neckSkin.value.set(state.tone); if (toon) toon.tone();
  const topOn = state.shirt && !state.braOnly;
  hemU.y.value = state.shortTop ? 1.10 : 0.875; hemU.on.value = topOn && state.pants ? 1 : 0; hemU.top.value = topOn ? 1 : 0;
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
loadStep('Loading her body…', 0.12);
const gltf = await new Promise((res, rej) => new GLTFLoader().load('./body.glb', res, undefined, rej));
loadStep('Putting her together…', 0.35);
const root = gltf.scene; scene.add(root);
let body = null, foot = null, sole = null, strap = null, panel = null, shoe = null, flareM = null; const bones = {};
root.traverse(o => { if (o.isBone) bones[o.name] = o;
  if (o.isSkinnedMesh) { const n = o.material.name; if (n === 'Foot') foot = o; else if (n === 'SandalSole') sole = o; else if (n === 'SandalStrap') strap = o; else if (n === 'ShirtPanel') panel = o; else if (n === 'Shoe') shoe = o; else if (n === 'Flare') flareM = o; else body = o; } });
const B = n => bones[n.replace(/[.\[\]:\/]/g, '')];       // GLTFLoader strips '.' from names
const bodyParts = [body, foot, sole, strap, panel, shoe, flareM].filter(Boolean), sandalParts = [sole, strap].filter(Boolean);
const man = await (await import('./man.js')).makeMan({ THREE, parts: bodyParts, body });   // him (man.js): the same body file, his own skin, shape keys and joints
const manU = { lit: { value: 0 }, formK: { value: new THREE.Vector2() }, legC: { value: new THREE.Vector4(0.148, 0, -0.148, 0) } };
const formTex = new THREE.Texture(), formImg = await Promise.all(['./man-forms.png', './man-forms-short.png'].map(loadImg)); Object.assign(formTex, { image: formImg[1], flipY: false, channel: 2, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, anisotropy: 4, needsUpdate: true });   // the lines of his chest, stomach and back (the strips' two layouts)
const manForms = () => { const im = formImg[state.shortTop ? 1 : 0]; if (formTex.image !== im) { formTex.image = im; formTex.needsUpdate = true; } manU.formK.value.set(...(man.on ? man.forms() : [0, 0])); };
{ const img = await loadImg('./foot.png');   // the owner's drawing itself (the copy inside the .glb was converted to linear colour on export)
  const c = el('canvas', { width: img.width, height: img.height });
  footCtx = c.getContext('2d', { willReadFrequently: true }); footCtx.drawImage(img, 0, 0); footSrc = footCtx.getImageData(0, 0, c.width, c.height);
  footTex = new THREE.CanvasTexture(c); Object.assign(footTex, { flipY: false, colorSpace: THREE.SRGBColorSpace, anisotropy: 4 });
  foot.material = new THREE.MeshToonMaterial({ map: footTex, gradientMap: ramp });
  foot.material.onBeforeCompile = footCutShader; }
body.material = new THREE.MeshToonMaterial({ map: atlasTex, gradientMap: ramp, alphaTest: 0.5 });   // clothes on the second UV map
// the shirt and pants areas are drawn flat (no cel steps: they darkened whole faces); hands and neck keep the toon light
// The neck hole is cut here, as a smooth scoop, not along the mesh's edges (which made square corners): over the torso,
// anything inside an ellipse around the neck (deep at the front, shallow at the back) is drawn as lit skin.
body.material.onBeforeCompile = sh => {
  legShrink(sh); coverShader(sh);
  sh.uniforms.neckSkin = neckSkin; sh.uniforms.hemY = hemU.y; sh.uniforms.hemOn = hemU.on; sh.uniforms.topOn = hemU.top;
  sh.uniforms.flareOn = flareU.flareOn; sh.uniforms.flareTop = flareU.flareTop; sh.uniforms.bareMap = flareU.bareMap; sh.uniforms.covMap = { value: covTex }; sh.uniforms.manLit = manU.lit; sh.uniforms.formK = manU.formK; sh.uniforms.formMap = { value: formTex };
  sh.vertexShader = 'varying vec3 vRest;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest = position;');
  sh.fragmentShader = 'varying vec3 vRest;\nuniform vec3 neckSkin;\nuniform float hemY, hemOn, topOn, flareOn, flareTop, manLit;\nuniform vec2 formK;\nuniform sampler2D formMap;\nuniform sampler2D bareMap, covMap;\n' + sh.fragmentShader
    .replace('#include <map_fragment>', `#include <map_fragment>
    // clothes are drawn flat; bare skin (no clothes drawn there) is lit like her feet, hands and head, so it all matches
    bool cloth = vMapUv.x < ${(SKIN_X / AW).toFixed(5)} && texture2D(covMap, vMapUv).a > 0.5;
    if (cloth && flareOn > 0.5 && vRest.y < min(flareTop - 0.11, 0.40) && abs(vRest.x) < 0.4) { diffuseColor.rgb = texture2D(bareMap, vMapUv).rgb; cloth = false; }   // bare leg inside the bell bottoms (from just above the knee: higher up, wherever the thigh touches the tube it shows the same pants)
    float rz = mix(0.08, 0.175, smoothstep(-0.03, 0.06, vRest.z));         // glTF +z is the front: deep there, shallow at the back
    vec2 e = vec2(vRest.x / 0.145, (1.62 - vRest.y) / rz);
    float er = length(e), ew = fwidth(er) * 1.8;                           // the neckline's outline: about 2 px on screen
    if (cloth && vRest.y > 1.40 && er < 1.0) { diffuseColor.rgb = neckSkin; cloth = false; }
    else if (cloth && topOn > 0.5 && vRest.y > 1.40 && er < 1.0 + ew) { diffuseColor.rgb = vec3(0.012, 0.010, 0.009); }   // the collar line: only with a top on
    // the top's hem over the pants: a thin outline like the others, and a soft shadow just under it, so the top reads
    // as a layer lapping over the pants
    if (cloth && hemOn > 0.5 && abs(vRest.x) < 0.42) {
      float dy = vRest.y - hemY, hw = fwidth(vRest.y) * 1.5;
      if (dy > -hw && dy < hw * 0.35) diffuseColor.rgb = vec3(0.012, 0.010, 0.009);
      else if (dy < 0.0 && dy > -0.025) diffuseColor.rgb *= mix(0.72, 1.0, smoothstep(0.0, 0.025, -dy));
    }
    if (formK.y > 0.0 && vMapUv.x < 0.963) { vec2 fm = texture2D(formMap, vMapUv).rg; diffuseColor.rgb *= cloth ? vec3(1.0 - 0.68 * min(1.0, fm.r * formK.x)) : mix(vec3(1.0), vec3(0.62, 0.46, 0.40), min(1.0, fm.g * formK.y)); }   // his chest, stomach and back`)
    .replace('#include <opaque_fragment>', 'if (cloth) outgoingLight = mix(diffuseColor.rgb, min(outgoingLight, diffuseColor.rgb * 1.04), manLit);\n#include <opaque_fragment>');
};
try { [bareShade, bareShadeShort] = await Promise.all([loadImg('./bare-shading.png'), loadImg('./bare-shading-short.png')]); } catch (e) { console.warn('bare shading', e); }
if (panel) panel.material = body.material;   // the bust's shirt layer: same atlas, shown only with a top on
paintAtlas();
const soleMat = new THREE.MeshToonMaterial({ color: '#f1ece0', gradientMap: ramp });
const strapMat = new THREE.MeshToonMaterial({ color: '#2F4BE0', gradientMap: ramp });
// The footbed's bottom is made flat once, in the standing pose (standSole below): each bottom vertex gets an offset
// (solePin) that puts it on the floor there, added before skinning, so in a walk the sandal keeps that shape and moves
// with the foot. soleFlag.x: 0.25 left / 0.75 right; .y: 0.05 bottom, 0.5 side, 0.95 top (the build writes it in the uv).
function pinSole(shader) {
  shader.vertexShader = 'attribute vec3 solePin;\n' + shader.vertexShader.replace('#include <morphtarget_vertex>', '#include <morphtarget_vertex>\ntransformed += solePin;');
}
// The shoe shell (boots, sneakers, slippers): cut at the cuff height (in the rest pose, so it follows the sliders), puffed
// out along its normals by the kind of shoe, a band of cuff colour at the top and a darker lining inside.
const footCut = { value: -1 };
const shoeU = { cut: { value: 0.12 }, puff: { value: 0.004 }, cuffCol: { value: new THREE.Color('#000') }, lining: { value: new THREE.Color('#000') }, band: { value: 0.02 } };
function shoeShader(sh, lit) {
  Object.assign(sh.uniforms, shoeU);
  sh.vertexShader = 'uniform float puff;\nvarying vec3 vRestS;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvRestS = position;\ntransformed += normalize(objectNormal) * puff;');
  sh.fragmentShader = 'uniform float cut, band;\nuniform vec3 cuffCol, lining;\nvarying vec3 vRestS;\n' + sh.fragmentShader.replace('void main() {', 'void main() {\n  if (vRestS.y > cut) discard;')
    .replace(lit ? '#include <color_fragment>' : '#include <map_fragment>', (lit ? '#include <color_fragment>' : '#include <map_fragment>') +
      (lit ? '\n  if (!gl_FrontFacing) diffuseColor.rgb = lining; else if (vRestS.y > cut - band) diffuseColor.rgb = cuffCol;' : ''));
}
// inside a shoe the foot isn't drawn (the sliders can make it bulge through the shell): everything below the shoe's top
function footCutShader(sh) {
  sh.uniforms.footCut = footCut;
  sh.vertexShader = 'varying float vRestY;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvRestY = position.y;');
  sh.fragmentShader = 'uniform float footCut;\nvarying float vRestY;\n' + sh.fragmentShader.replace('void main() {', 'void main() {\n  if (vRestY < footCut) discard;');
}
const shoeMat = new THREE.MeshToonMaterial({ color: '#3b2418', gradientMap: ramp, side: THREE.DoubleSide });
shoeMat.onBeforeCompile = sh => shoeShader(sh, true);
if (shoe) shoe.material = shoeMat;
// the bell bottoms' tube: pushed out from the leg's line, more towards the hem (rest pose, after the sliders' shapes, so
// the flare follows them and bends with the knee); the inside a shade darker; drawn flat like the other clothes
function flareShader(sh, lit) {
  Object.assign(sh.uniforms, flareU);
  // flareTop: where the tube starts (the pants hug the thigh above it); flareHem: where it ends (cut there, so it can be
  // short); flareLoose: how far off the thigh it sits at the top (eased in over 5 cm); flareK: the extra width at the hem
  sh.vertexShader = 'uniform float flareTop, flareLow, flareHem, flareK, flareLoose;\nuniform vec4 flareC;\nvarying float vRestFY;\n' + sh.vertexShader
    .replace('#include <morphtarget_vertex>', `#include <morphtarget_vertex>
  { vec2 c = position.x > 0.0 ? flareC.xy : flareC.zw; vec2 d = position.xz - c; float L = length(d); d = L > 1e-5 ? d / L : vec2(0.0);
    float hem = max(flareHem, flareLow), t = clamp((flareTop - position.y) / max(0.05, flareTop - hem), 0.0, 1.0);
    // the back of the knee: a little extra room behind it, so a bent knee's crease stays inside when she walks
    float knee = smoothstep(0.25, 0.42, position.y) * (1.0 - smoothstep(0.55, 0.68, position.y)) * smoothstep(0.0, 0.05, flareTop - position.y);
    transformed.xz += d * (flareK * (0.15 * t + 0.85 * t * t) + flareLoose * smoothstep(0.0, 0.05, flareTop - position.y) + 0.016 * knee * max(0.0, -d.y)); }
  vRestFY = position.y;`);
  // the outline leaves the top 4 cm out: where the tube starts on the thigh it would draw a stray line across the pants
  sh.fragmentShader = 'uniform float flareTop, flareHem;\nvarying float vRestFY;\n' + sh.fragmentShader.replace('void main() {', 'void main() {\n  if (vRestFY > flareTop' + (lit ? '' : ' - 0.04') + ' || vRestFY < flareHem) discard;');
  if (lit) sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n  if (!gl_FrontFacing) diffuseColor.rgb *= 0.55;')
    .replace('#include <opaque_fragment>', 'outgoingLight = diffuseColor.rgb;\n#include <opaque_fragment>');
}
if (flareM) {
  flareM.material = new THREE.MeshToonMaterial({ map: flareTex, gradientMap: ramp, alphaTest: 0.5, side: THREE.DoubleSide });
  flareM.material.onBeforeCompile = sh => { flareShader(sh, true); easeShader(sh); };
  // the leg's line for each side, and the hem's height, from the tube itself
  const P = flareM.geometry.attributes.position, sum = { L: [0, 0, 0], R: [0, 0, 0] }; let low = 1;
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), k = x > 0 ? 'L' : 'R'; sum[k][0] += x; sum[k][1] += P.getZ(i); sum[k][2]++; low = Math.min(low, P.getY(i)); }
  flareU.flareC.value.set(sum.L[0] / sum.L[2], sum.L[1] / sum.L[2], sum.R[0] / sum.R[2], sum.R[1] / sum.R[2]); flareU.flareLow.value = low; manU.legC.value.copy(flareU.flareC.value);
}
// inside the tube the bare leg is drawn 8 mm slimmer, so no slider or pose pushes the calf out through it (below the hem
// it eases back to its own size; above, where the thigh shows the same pants as the tube, nothing changes)
function legShrink(sh) {
  for (const k of ['flareOn', 'flareTop', 'flareHem']) sh.uniforms[k] = flareU[k]; sh.uniforms.legC = manU.legC;
  sh.vertexShader = 'uniform float flareOn, flareTop, flareHem;\nuniform vec4 legC;\n' + sh.vertexShader.replace('#include <morphtarget_vertex>', `#include <morphtarget_vertex>
  if (flareOn > 0.5 && abs(position.x) > 0.02 && abs(position.x) < 0.4 && position.y < flareTop) {
    vec2 c = position.x > 0.0 ? legC.xy : legC.zw; vec2 d = transformed.xz - c; float L = length(d);
    float w = smoothstep(0.0, 0.05, flareTop - 0.04 - position.y) * smoothstep(flareHem - 0.04, flareHem + 0.01, position.y);
    if (L > 0.012) transformed.xz -= d / L * (0.008 + 0.006 * max(0.0, -d.y / L)) * w; }
  // the leg's open bottom edge reaches down into the foot, each vertex as far as the foot under it needs (aLegDrop)
  transformed.y -= aLegDrop;`);
  sh.vertexShader = 'attribute float aLegDrop;\n' + sh.vertexShader;
}
function showFlare() {
  const on = !!(flareM && state.pants && !state.tightCalves); flareU.flareOn.value = on ? 1 : 0; flareU.flareK.value = state.flare;
  flareU.flareTop.value = state.flareTop; flareU.flareLoose.value = state.flareLoose;
  const full = flareU.flareLow.value - 0.05, knee = 0.44;                 // length: 100 = over the ankle, 0 = just under the knee
  flareU.flareHem.value = state.flareLen >= 1 ? full : Math.min(state.flareTop - 0.08, knee + (full - knee) * state.flareLen);
  if (flareM) { flareM.visible = on; if (flareM.userData.outline) flareM.userData.outline.visible = on && outlineOn; }
}
if (sole) { sole.geometry.setAttribute('soleFlag', sole.geometry.attributes.uv.clone()); sole.geometry.setAttribute('solePin', new THREE.BufferAttribute(new Float32Array(sole.geometry.attributes.position.count * 3), 3)); soleMat.onBeforeCompile = pinSole; sole.material = soleMat; }
if (strap) strap.material = strapMat;
soft(soleMat); soft(strapMat); soft(shoeMat);
// where the leg ends and the foot begins the two meshes meet edge to edge: their outlines fade out over the last 3 cm
// (the bottom of the leg, the top of the foot), so no black line runs round her ankle
const ANKLE = (() => {
  const P = body.geometry.attributes.position; let lo = Infinity; for (let i = 0; i < P.count; i++) if (Math.abs(P.getX(i)) > 0.03) lo = Math.min(lo, P.getY(i));
  let hi = -Infinity; if (foot) { const F = foot.geometry.attributes.position; for (let i = 0; i < F.count; i++) hi = Math.max(hi, F.getY(i)); }
  return { leg: lo, foot: hi };
})();
// How far the leg must reach down. The leg ends in an open edge that rests in the top of the foot; the sliders (Ankle,
// Foot height…) lift parts of that edge above the foot (at the front the instep slopes away under it), which opened a
// gap you could see through. So for every vertex of that edge, the top of the foot right under it is found (on the
// shapes with her sliders applied) and the vertex goes 2 cm below it. Worked out again whenever the sliders change.
const legEdge = (() => {   // the leg's open bottom edge: edges used by one triangle only, low on the legs
  const idx = body.geometry.index.array, P = body.geometry.attributes.position, cnt = new Map();
  for (let t = 0; t < idx.length; t += 3) for (let e = 0; e < 3; e++) { const a = idx[t + e], b = idx[t + (e + 1) % 3], k = a < b ? a + ',' + b : b + ',' + a; cnt.set(k, (cnt.get(k) || 0) + 1); }
  const out = new Set(); for (const [k, n] of cnt) if (n === 1) for (const v of k.split(',').map(Number)) if (Math.abs(P.getX(v)) > 0.03 && P.getY(v) < ANKLE.leg + 0.06) out.add(v);
  // the same corner can be split into several vertices (seams): take every vertex at the same place
  const pos = [...out].map(i => [P.getX(i), P.getY(i), P.getZ(i)]);
  for (let i = 0; i < P.count; i++) if (!out.has(i) && P.getY(i) < ANKLE.leg + 0.06 && pos.some(q => Math.abs(q[0] - P.getX(i)) + Math.abs(q[1] - P.getY(i)) + Math.abs(q[2] - P.getZ(i)) < 1e-5)) out.add(i);
  return [...out];
})();
body.geometry.setAttribute('aLegDrop', new THREE.BufferAttribute(new Float32Array(body.geometry.attributes.position.count), 1));
const footTopI = foot ? (() => { const F = foot.geometry.attributes.position, o = []; for (let i = 0; i < F.count; i++) if (F.getY(i) > ANKLE.foot - 0.07) o.push(i); return o; })() : [];
let legDropKey = '';
function updateLegDrop() {
  if (!foot || !legEdge.length) return; const key = body.morphTargetInfluences.join(); if (key === legDropKey) return; legDropKey = key;
  const at = (m, i, o) => { const P = m.geometry.attributes.position, MA = m.geometry.morphAttributes.position || [], inf = m.morphTargetInfluences, rel = m.geometry.morphTargetsRelative;
    o[0] = P.getX(i); o[1] = P.getY(i); o[2] = P.getZ(i);
    for (let k = 0; k < MA.length; k++) if (inf[k]) for (let a = 0; a < 3; a++) o[a] += (rel ? MA[k].getComponent(i, a) : MA[k].getComponent(i, a) - P.getComponent(i, a)) * inf[k]; return o; };
  const fp = footTopI.map(i => at(foot, i, [0, 0, 0])), A = body.geometry.attributes.aLegDrop, q = [0, 0, 0];
  for (const i of legEdge) {
    at(body, i, q); let best = -Infinity;
    for (const f of fp) { const d = Math.hypot(f[0] - q[0], f[2] - q[2]); if (d < 0.025 && f[1] > best) best = f[1]; }
    A.setX(i, best === -Infinity ? 0 : Math.max(0, Math.min(0.06, q[1] - (best - 0.02))));
  }
  A.needsUpdate = true;
}
// The top of each foot is closed: a lid over the opening the leg goes into (the owner's call, for now: with the leg's
// edge not quite meeting the foot, you could look in). The opening's edge is found on the foot mesh itself (edges used
// by one triangle, with the vertices split at texture seams joined by position), and a fan of triangles to its middle
// closes it. The new middle vertex takes the averages of the edge (shape keys too, so the lid follows the sliders) and
// the edge's bone weights, so it moves with the foot.
if (foot) (() => {
  const g = foot.geometry, P = g.attributes.position, idx = Array.from(g.index.array), n0 = P.count;
  const key = i => `${P.getX(i).toFixed(5)},${P.getY(i).toFixed(5)},${P.getZ(i).toFixed(5)}`, canon = new Map(), cid = new Int32Array(n0);
  for (let i = 0; i < n0; i++) { const k = key(i); if (!canon.has(k)) canon.set(k, i); cid[i] = canon.get(k); }
  const edges = new Map();
  for (let t = 0; t < idx.length; t += 3) for (let e = 0; e < 3; e++) { const a = idx[t + e], b = idx[t + (e + 1) % 3], ca = cid[a], cb = cid[b], k = ca < cb ? ca + ',' + cb : cb + ',' + ca;
    const r = edges.get(k); if (r) r.n++; else edges.set(k, { n: 1, a, b }); }
  const top = ANKLE.foot - 0.06, open = { L: [], R: [] };
  for (const r of edges.values()) if (r.n === 1 && P.getY(r.a) > top && P.getY(r.b) > top) open[P.getX(r.a) > 0 ? 'L' : 'R'].push([r.a, r.b]);
  if (!open.L.length && !open.R.length) return;
  const attrs = Object.keys(g.attributes), add = {}; for (const k of attrs) add[k] = [];
  const morphs = g.morphAttributes.position || [], mAdd = morphs.map(() => []), nAdd = (g.morphAttributes.normal || []).map(() => []);
  const newTris = []; let next = n0;
  for (const side of ['L', 'R']) {
    const E = open[side]; if (!E.length) continue;
    const vs = [...new Set(E.flat())];
    // the middle: averages of the edge's vertices, for every attribute
    for (const k of attrs) { const A = g.attributes[k], sz = A.itemSize, sum = new Array(sz).fill(0); for (const v of vs) for (let c = 0; c < sz; c++) sum[c] += A.getComponent(v, c); add[k].push(...sum.map(x => x / vs.length)); }
    morphs.forEach((M, j) => { const sum = [0, 0, 0]; for (const v of vs) for (let c = 0; c < 3; c++) sum[c] += M.getComponent(v, c); mAdd[j].push(...sum.map(x => x / vs.length)); });
    (g.morphAttributes.normal || []).forEach((M, j) => nAdd[j].push(0, 0, 0));
    const c = next++;
    for (const [a, b] of E) newTris.push([a, b, c]);
  }
  // write the grown attributes back on the same geometry (its outline shares it)
  for (const k of attrs) { const A = g.attributes[k], sz = A.itemSize, arr = new A.array.constructor((n0 + add[k].length / sz) * sz); arr.set(A.array); arr.set(add[k], A.array.length);
    if (k === 'skinIndex' || k === 'skinWeight') {   // bone weights: those of the edge vertex nearest the middle, not averages of indices
      for (let m = 0; m < add[k].length / sz; m++) { const side = m === 0 && open.L.length ? 'L' : 'R', vs = [...new Set(open[side].flat())]; const src = vs[0]; for (let c2 = 0; c2 < sz; c2++) arr[(n0 + m) * sz + c2] = A.getComponent(src, c2); } }
    g.setAttribute(k, new THREE.BufferAttribute(arr, sz, A.normalized)); }
  if (g.attributes.normal) for (let m = n0; m < next; m++) g.attributes.normal.setXYZ(m, 0, 1, 0);
  morphs.forEach((M, j) => { const arr = new Float32Array((n0 + mAdd[j].length / 3) * 3); arr.set(M.array); arr.set(mAdd[j], M.array.length); g.morphAttributes.position[j] = new THREE.BufferAttribute(arr, 3); });
  (g.morphAttributes.normal || []).forEach((M, j) => { const arr = new Float32Array((n0 + nAdd[j].length / 3) * 3); arr.set(M.array); arr.set(nAdd[j], M.array.length); g.morphAttributes.normal[j] = new THREE.BufferAttribute(arr, 3); });
  // the fan, each triangle facing up
  const Pn = g.attributes.position, v = i => new THREE.Vector3(Pn.getX(i), Pn.getY(i), Pn.getZ(i));
  for (const [a, b, c] of newTris) { const nrm = new THREE.Vector3().crossVectors(v(b).sub(v(a)), v(c).sub(v(a))); if (nrm.y >= 0) idx.push(a, b, c); else idx.push(b, a, c); }
  g.setIndex(idx);
})();
function rimFade(s, y, dir) {   // dir 1: fade towards the lowest y (the leg's rim); -1: towards the highest (the foot's)
  s.vertexShader = s.vertexShader.replace(/transformed \+= normalize\(olN\) \* ([0-9.]+);/, (m, w) =>
    `transformed += normalize(olN) * ${w} * ${dir > 0 ? `smoothstep(${y.toFixed(4)}, ${(y + 0.03).toFixed(4)}, position.y)` : `(1.0 - smoothstep(${(y - 0.03).toFixed(4)}, ${y.toFixed(4)}, position.y))`};`);
}
for (const m of bodyParts) {
  const map = (m === body || m === panel) ? atlasTex : m === flareM ? flareTex : null;
  const mat = outlineMat(OUTLINE, map);
  if (m === sole) { const prev = mat.onBeforeCompile; mat.onBeforeCompile = s => { prev(s); pinSole(s); }; }
  if (m === shoe) { const prev = mat.onBeforeCompile; mat.onBeforeCompile = s => { prev(s); shoeShader(s, false); }; }
  if (m === foot) { const prev = mat.onBeforeCompile; mat.onBeforeCompile = s => { prev(s); footCutShader(s); }; }
  if (m === flareM) { const prev = mat.onBeforeCompile; mat.onBeforeCompile = s => { flareShader(s, false); prev(s); easeShader(s); }; }
  if (m === body) { const prev = mat.onBeforeCompile; mat.onBeforeCompile = s => { legShrink(s); prev(s); rimFade(s, ANKLE.leg, 1); coverShader(s); }; }
  if (m === panel) { const prev = mat.onBeforeCompile; mat.onBeforeCompile = s => { prev(s); coverShader(s); }; }
  if (m === foot) { const prev2 = mat.onBeforeCompile; mat.onBeforeCompile = s => { prev2(s); rimFade(s, ANKLE.foot, -1); }; }
  const ol = new THREE.SkinnedMesh(m.geometry, mat);
  ol.bind(m.skeleton, m.bindMatrix); ol.morphTargetInfluences = m.morphTargetInfluences; ol.morphTargetDictionary = m.morphTargetDictionary;
  m.parent.add(ol); ol.position.copy(m.position); ol.quaternion.copy(m.quaternion);
  m.castShadow = true; m.userData.outline = ol;
}
// skinned and reshaped by the sliders, the parts can leave the box three.js would cull them by: never cull them
root.traverse(o => { if (o.isMesh) o.frustumCulled = false; });
// the bust's shirt panel: with a top on, the shirt spans from the bust down instead of being painted onto it (with the
// ShirtDrape shape softening the crease); hidden with no top, or with only a bra (made clothes)
function showPanel() { if (!panel || !panel.userData.outline) return; const on = !!state.shirt && !state.braOnly && !man.on; panel.visible = on; panel.userData.outline.visible = on && outlineOn; }
// footwear: 'none', 'sandals' (footbed + strap), or a shoe from SHOES (footbed + the shell)
const SHOES = {   // cut: the shell's top (m, rest pose); puff: how far out; colours: upper, sole, cuff
  boots: { cut: null, puff: 0.005, upper: '#3b2418', sole: '#1F1A17', band: 0.03 },
  sneakers: { cut: 0.118, puff: 0.006, upper: '#f4f4f4', sole: '#f4f4f4', band: 0.012 },
  slippers: { cut: 0.072, puff: 0.010, upper: '#FF8FC2', sole: '#f1ece0', band: 0.016 } };
const BOOT_MIN = 0.12, BOOT_MAX = 0.84;
function setSandals(on) { setFootwear(on ? (state.footwear && state.footwear !== 'none' ? state.footwear : 'sandals') : 'none'); }
function setFootwear(kind) {
  state.footwear = kind; state.sandals = kind !== 'none';
  const vis = (m, on) => { if (!m) return; m.visible = on; m.userData.outline && (m.userData.outline.visible = on && outlineOn); };
  vis(sole, kind !== 'none'); vis(strap, kind === 'sandals'); vis(shoe, !!SHOES[kind]);
  if (SHOES[kind] && !state.solePicked) soleMat.color.set(SHOES[kind].sole); else soleMat.color.set(state.soleColor);
  applyShoe(); standDirty = true;
}
function applyShoe() {
  const k = SHOES[state.footwear]; footCut.value = -1; if (!k) return;
  shoeU.cut.value = k.cut ?? (BOOT_MIN + (BOOT_MAX - BOOT_MIN) * state.bootTop); shoeU.puff.value = k.puff; shoeU.band.value = k.band;
  footCut.value = shoeU.cut.value - 0.004;
  const up = new THREE.Color(state.shoeColor[state.footwear] || k.upper);
  shoeMat.color.copy(up); shoeU.lining.value.copy(up).multiplyScalar(0.45);
  shoeU.cuffCol.value.copy(up).lerp(new THREE.Color('#ffffff'), state.footwear === 'sneakers' ? 0 : 0.18);
}
function setMorph(name, val) { for (const m of bodyParts) { const i = m.morphTargetDictionary[name]; if (i !== undefined) m.morphTargetInfluences[i] = val; } }
const mi = n => body.morphTargetInfluences[body.morphTargetDictionary[n]] || 0;
let standDirty = true;
setFootwear('none'); paintAtlas(); paintFoot();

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
const ANIM = ['hips', 'spine', 'chest', 'neck', 'head', 'shoulder.L', 'shoulder.R', 'upper_leg.L', 'upper_leg.R', 'lower_leg.L', 'lower_leg.R', 'foot.L', 'foot.R', 'toes.L', 'toes.R', 'upper_arm.L', 'upper_arm.R', 'lower_arm.L', 'lower_arm.R', 'hand.L', 'hand.R'].filter(n => B(n));
const ARM_K = { bustOut: 0.10, hipsOut: 0.16, bellyOut: 0.06, hipsIn: 0.07, bustIn: 0.03, bellyIn: 0.10, handOut: 0.22 };
const play = { on: false, x: 0, z: 0, y: 0, vy: 0 };   // play mode (walk her round the backdrop): where she is on the floor
const pose = { yaw0: 0, relaxed: true, clip: 'idle', t: 0, speed: 1, playing: true, loop: true, hands: 1, custom: false, get walking() { return this.clip === 'walk'; } };
function armsDownAngle() {
  if (man.on) return man.hang() - (clothes ? clothes.armsOut() : 0) - (roxy ? roxy.armsOut() : 0) - ARM_K.handOut * Math.max(0, pose.hands - 1);
  const hi = mi('Hips') - 1.25 * mi('HipsSlim'), bu = mi('Bust') - mi('BustFlat'), be = mi('Belly');
  return 1.05 - (clothes ? clothes.armsOut() : 0) - (roxy ? roxy.armsOut() : 0) - ARM_K.bustOut * Math.max(0, bu) - ARM_K.hipsOut * Math.max(0, hi) - ARM_K.bellyOut * Math.max(0, be)
    + ARM_K.hipsIn * Math.max(0, -hi) + ARM_K.bustIn * Math.max(0, -bu) + ARM_K.bellyIn * Math.max(0, -be) - ARM_K.handOut * Math.max(0, pose.hands - 1);
}
const FLOOR_LIFT = 0.007, SOLE_T = 0.018, PLATFORM_MAX = 0.04, HEEL_MAX = 25 * Math.PI / 180;
const sandal = { platform: 0, heel: 0 };
// In the standing pose (no walk, the heel slider's tip applied), work out where the floor is: lift the body so the lowest
// point of the footbed sits on it, and give every bottom vertex the offset (solePin) that lays it flat there. Done again
// only when something that shapes the standing pose changes; a walk then carries the finished sandal with the foot.
const FLOOR = FLOOR_LIFT;
const drape = { k: 0.4 };   // how strongly a top hangs from the bust (ShirtDrape): softens the crease; full strength flattened the breasts
let standLift = FLOOR_LIFT, standKey = '';
const _m4 = new THREE.Matrix4(), _sk = new THREE.Matrix4(), _v4 = new THREE.Vector3();
function skinMatrix(mesh, i, out) {     // object space (after morphs) -> world, for vertex i
  const si = mesh.geometry.attributes.skinIndex, sw = mesh.geometry.attributes.skinWeight, sk = mesh.skeleton;
  out.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (!w) continue;
    const j = si.getComponent(i, k); _m4.multiplyMatrices(sk.bones[j].matrixWorld, sk.boneInverses[j]);
    for (let e = 0; e < 16; e++) out.elements[e] += w * _m4.elements[e]; }
  return out.premultiply(mesh.bindMatrixInverse).multiply(mesh.bindMatrix).premultiply(mesh.matrixWorld);
}
function morphed(mesh, i, out) {
  const g = mesh.geometry, P = g.attributes.position, inf = mesh.morphTargetInfluences, M = g.morphAttributes.position;
  out.fromBufferAttribute(P, i);
  for (let k = 0; k < inf.length; k++) if (inf[k]) { out.x += inf[k] * M[k].getX(i); out.y += inf[k] * M[k].getY(i); out.z += inf[k] * M[k].getZ(i); }
  return out;
}
function standSole() {
  if (!sole) return;
  const F = sole.geometry.attributes.soleFlag, pin = sole.geometry.attributes.solePin, n = F.count, teff = SOLE_T + PLATFORM_MAX * sandal.platform;
  root.position.y = 0; root.updateMatrixWorld(true);
  const W = new Float32Array(n * 3), lowest = { L: Infinity, R: Infinity }, mats = [];
  for (let i = 0; i < n; i++) { const M = skinMatrix(sole, i, new THREE.Matrix4()); mats.push(M);
    morphed(sole, i, _v4).applyMatrix4(M); W[3 * i] = _v4.x; W[3 * i + 1] = _v4.y; W[3 * i + 2] = _v4.z;
    if (F.getY(i) < 0.25) { const sd = F.getX(i) < 0.5 ? 'L' : 'R'; if (_v4.y < lowest[sd]) lowest[sd] = _v4.y; } }
  standLift = FLOOR - Math.min(lowest.L, lowest.R);
  const inv = new THREE.Matrix4(), base = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    const fy = F.getY(i); if (fy >= 0.75) { pin.setXYZ(i, 0, 0, 0); continue; }
    const plane = lowest[F.getX(i) < 0.5 ? 'L' : 'R'], y = W[3 * i + 1];
    const ty = fy < 0.25 ? plane : 0.5 * (y + 0.5 * teff + plane);
    _v4.set(W[3 * i], ty, W[3 * i + 2]).applyMatrix4(inv.copy(mats[i]).invert());
    morphed(sole, i, base); pin.setXYZ(i, _v4.x - base.x, _v4.y - base.y, _v4.z - base.z);
  }
  pin.needsUpdate = true;
}
// ---------- animations ----------
// Each one is a function of how far through it is (p, 0..1) that turns the joints (in the character's own axes:
// X across her, Y up, Z forward; a negative X turn swings a limb forward). Game-ready set: loops for idle, walk, run and
// wave; one-shots for jump, slap and kick; death falls back and holds. Girly on purpose: hip sway, soft wrists, a heel kick.
const TAU = Math.PI * 2;
const sm = t => t * t * (3 - 2 * t);
const seg = (p, a, b) => sm(Math.min(1, Math.max(0, (p - a) / (b - a))));        // eases 0 -> 1 over [a, b]
const R = (n, q) => { const b = B(n); if (b) rot(b, q); };
const qx = a => qa(X, a), qy = a => qa(Y, a), qz = a => qa(Z, a);
const mul = (...qs) => qs.reduce((m, q) => m.multiply(q), new THREE.Quaternion());
// ---- censor bars (Sims style): a flat black bar across the bust with no top on, and a smaller one at the front of the
// crotch with no pants on. Each rides a bone (chest, hips), so every animation carries it, and each is sized and placed
// from the mesh itself (with the sliders' shapes), so the Bust, Hips and Belly sliders keep it covering.
const censor = (() => {
  const mat = new THREE.MeshBasicMaterial({ color: '#000000' });
  const bust = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mat), crotch = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mat);
  bust.visible = crotch.visible = false; bust.frustumCulled = crotch.frustumCulled = false;
  root.updateMatrixWorld(true);
  const toChest = B('chest').matrixWorld.clone().invert().multiply(root.matrixWorld), toHips = B('hips').matrixWorld.clone().invert().multiply(root.matrixWorld);
  B('chest').add(bust); B('hips').add(crotch);
  // which body points to measure: the breasts (moved mostly by the Boob bones), and the front of the crotch
  const si = body.geometry.attributes.skinIndex, sw = body.geometry.attributes.skinWeight, P0 = body.geometry.attributes.position, bustI = [], crotchI = [];
  for (let i = 0; i < P0.count; i++) {
    let best = 0, bj = 0; for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (w > best) { best = w; bj = si.getComponent(i, k); } }
    const n = body.skeleton.bones[bj].name, x = P0.getX(i), y = P0.getY(i), z = P0.getZ(i);
    if (/^Boob/.test(n)) bustI.push(i);
    else if (Math.abs(x) < 0.09 && y > 0.70 && y < 0.98 && z > -0.02) crotchI.push(i);
  }
  const v = new THREE.Vector3(), pos = new THREE.Vector3(), qq = new THREE.Quaternion(), sc = new THREE.Vector3();
  function put(mesh, to, center, w, h) {
    to.decompose(pos, qq, sc);
    mesh.position.copy(center).applyMatrix4(to); mesh.quaternion.copy(qq); mesh.scale.set(w / sc.x, h / sc.y, 0.004 / sc.z);
  }
  let key = '';
  function place() {
    const k = body.morphTargetInfluences.join(); if (k === key) return; key = k;
    // bust: across both breasts, at the height of their tips, just in front of the furthest point
    let x0 = 1, x1 = -1, y0 = 9, y1 = -9, zf = -9, ytip = 0;
    for (const i of bustI) { morphed(body, i, v); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); if (v.z > zf) { zf = v.z; ytip = v.y; } }
    put(bust, toChest, new THREE.Vector3(0, ytip, zf + 0.012), (x1 - x0) * 0.98, Math.max(0.07, (y1 - y0) * 0.5));
    // crotch: anchored at the top of the gap between the legs (the lowest front point on the middle line), covering from
    // there up, just in front of the most forward point of that stretch
    let ya = 9;
    for (const i of crotchI) { morphed(body, i, v); if (Math.abs(v.x) < 0.025 && v.y < ya) ya = v.y; }
    let cz = -9;
    for (const i of crotchI) { morphed(body, i, v); if (v.y > ya - 0.01 && v.y < ya + 0.11 && v.z > cz) cz = v.z; }
    put(crotch, toHips, new THREE.Vector3(0, ya + 0.045, cz + 0.012), 0.16, 0.10);
  }
  function show() { bust.visible = !man.on && (!state.shirt || !!(state.braOnly && state.underOff)) && !(roxy && roxy.covers('top')); crotch.visible = (!state.pants || !!(state.briefsOnly && state.underOff && state.pants)) && !(roxy && roxy.covers('bottom')); }
  return { place, show, bust, crotch };
})();
// The elbow is a hinge in the arm's own frame: it only bends the natural way (forearm toward the front when the arm hangs)
// and never past straight, whatever the upper arm is doing. ELB: the hinge axis in each forearm's own frame (from the
// rest pose, where the arms are straight out to the sides and a bend swings the forearm forward).
const ELB = {}, ULEN = {};
{ root.updateMatrixWorld(true);
  for (const [side, sg] of [['L', -1], ['R', 1]]) {
    const la = B('lower_arm.' + side), ua = B('upper_arm.' + side), wq = new THREE.Quaternion(); la.getWorldQuaternion(wq);
    ELB[side] = new THREE.Vector3(0, sg, 0).applyQuaternion(wq.invert()).normalize();
    const uq = new THREE.Quaternion(); ua.getWorldQuaternion(uq);
    ULEN[side] = new THREE.Vector3(-sg, 0, 0).applyQuaternion(uq.invert()).normalize();     // the upper arm's own length axis
  } }
// an arm: down = how far below horizontal (the rest pose is the T), fwd = swing forward, elbow = bend (0 .. 2.6, natural
// way only), wrist = hand bend, twist = turn the whole arm about the vertical, roll = spin the upper arm about its own
// length (with the elbow bent this swings the forearm: + up / out, - down / in)
function arm(side, down, fwd = 0, elbow = 0, wrist = 0, twist = 0, roll = 0) {
  const sg = side === 'L' ? -1 : 1;
  R('upper_arm.' + side, mul(qx(-fwd), qz(sg * down), qy(-sg * twist)));
  if (roll) B('upper_arm.' + side).quaternion.multiply(qa(ULEN[side], roll));
  const la = B('lower_arm.' + side); la.quaternion.copy(rest[la.name]).multiply(qa(ELB[side], Math.min(2.6, Math.max(0, elbow))));
  if (wrist) R('hand.' + side, qx(-wrist));
}
const bounce = (x, k = 3) => Math.exp(-k * x) * Math.cos(2.5 * Math.PI * x);   // a damped wobble from 1 down to 0, for settling

// ---- floor contact for the poses that lie on the floor (death): measured on the skinned mesh itself ----
// sample points of every body part, grouped by the bone that mostly moves them
const GROUPS = { torso: /^(hips|spine|chest|booty|Belly|Boob)/, legL: /^(upper_legL|lower_legL|footL|toesL)/, legR: /^(upper_legR|lower_legR|footR|toesR)/,
  armL: /^(shoulderL|upper_armL|lower_armL|handL)/, armR: /^(shoulderR|upper_armR|lower_armR|handR)/ };
let samples = null;
function buildSamples() {
  samples = {}; for (const g in GROUPS) samples[g] = [];
  for (const m of [body, foot, sole, shoe]) { if (!m) continue;
    const si = m.geometry.attributes.skinIndex, sw = m.geometry.attributes.skinWeight, n = si.count, step = m === body ? 3 : 7;
    for (let i = 0; i < n; i += step) {
      let best = 0, bj = 0; for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (w > best) { best = w; bj = si.getComponent(i, k); } }
      const name = m.skeleton.bones[bj].name;
      for (const g in GROUPS) if (GROUPS[g].test(name)) { samples[g].push([m, i]); break; }
    }
  }
}
const _lv = new THREE.Vector3();
function lowest(g) {
  if (!samples) buildSamples();
  let lo = Infinity;
  for (const [m, i] of samples[g]) { if (!m.visible) continue; m.getVertexPosition(i, _lv); m.localToWorld(_lv); if (_lv.y < lo) lo = _lv.y; }
  return lo;
}
// turn one bone (rotation = q(d)) until the lowest point of a group sits at y: a few Newton steps
const solveMem = {};
function solveDown(bone, q, g, y, lim = 1.2) {
  const f = d => { R(bone, q(d)); root.updateMatrixWorld(true); return lowest(g) - y; };
  const key = bone + g; let d = solveMem[key] ?? 0;          // start from last frame's answer
  for (let it = 0; it < (baking ? 10 : 4); it++) {
    const f0 = f(d), f1 = f(d + 0.02), slope = (f1 - f0) / 0.02;
    if (Math.abs(f0) < 0.002 || Math.abs(slope) < 1e-4) break;
    d = Math.max(-lim, Math.min(lim, d - f0 / slope));
  }
  const prev = solveMem[key]; if (prev !== undefined && !baking) d = prev + (d - prev) * 0.45;   // smoothed: no frame-to-frame jitter
  solveMem[key] = d;
  R(bone, q(d)); root.updateMatrixWorld(true);
  return d;
}
const smooth = {};       // other measured corrections, smoothed the same way
const sm1 = (k, v, a = 0.45) => (smooth[k] = smooth[k] === undefined || baking ? v : smooth[k] + (v - smooth[k]) * a);
// ---- baked clips: a clip that measures her against the floor every frame (death) is worked out once for what she has
// on, frame by frame to full precision, and then played back from that table: no frame-to-frame searching, so no jitter.
// Baked again when her shape, shoes, heels or hand size change.
let baking = false;
const BAKE = { death: { n: 90 } }, bakes = {};
function bakeKey() { return body.morphTargetInfluences.map(v => v.toFixed(3)).join() + '|' + state.footwear + '|' + state.sandals + '|' + (sandal ? sandal.heel + ',' + sandal.platform : '') + '|' + pose.hands + '|' + armsDownAngle().toFixed(3); }
function bakeClip(id) {
  const c = CLIPS[id], N = BAKE[id].n, keep = { t: pose.t, clip: pose.clip, playing: pose.playing }, frames = [];
  baking = true; for (const k in solveMem) delete solveMem[k]; for (const k in smooth) delete smooth[k];
  try {
    for (let i = 0; i <= N; i++) {
      pose.clip = id; pose.t = i / N * c.dur * (i === N ? 0.9999 : 1); animate();
      frames.push({ q: ANIM.map(n => B(n).quaternion.clone()), y: root.position.y, bx: root.position.x - play.x, bz: root.position.z - play.z,
        rx: root.rotation.x, rz: root.rotation.z, s: root.scale.clone() });
    }
  } finally { baking = false; for (const k in solveMem) delete solveMem[k]; for (const k in smooth) delete smooth[k]; Object.assign(pose, keep); }
  return frames;
}
function playBaked(id, p) {
  const key = bakeKey(); let b = bakes[id];
  if (!b || b.key !== key) { b = bakes[id] = { key, frames: bakeClip(id) }; }
  const F = b.frames, N = F.length - 1, x = Math.max(0, Math.min(1, p)) * N, i = Math.min(N - 1, Math.floor(x)), t = x - i, A = F[i], Bf = F[i + 1];
  ANIM.forEach((n, k) => B(n).quaternion.copy(A.q[k]).slerp(Bf.q[k], t));
  root.rotation.x = A.rx + (Bf.rx - A.rx) * t; root.rotation.z = A.rz + (Bf.rz - A.rz) * t;
  root.scale.lerpVectors(A.s, Bf.s, t);
  root.position.set(play.x + A.bx + (Bf.bx - A.bx) * t, A.y + (Bf.y - A.y) * t, play.z + A.bz + (Bf.bz - A.bz) * t);
}
const heelTh = () => (state.sandals && sandal.heel > 0 ? HEEL_MAX * sandal.heel : 0);
function leg(side, thigh, knee = 0, foot = 0, out = 0) {
  R('upper_leg.' + side, mul(qx(thigh), qz((side === 'L' ? 1 : -1) * out))); R('lower_leg.' + side, qx(knee)); R('foot.' + side, qx(foot + heelTh()));
  if (heelTh()) R('toes.' + side, qx(-heelTh()));
}
// the jog and the run share one pose: pa = the phase of everything above the torso, pl = the legs' phase
function jogPose(pa, pl, D, P) {
  const a = pa * TAU, s = Math.sin(a), b = pl * TAU, sl = Math.sin(b), cl = Math.cos(b);
  P.bob = 0.045 * Math.abs(cl) - 0.02; P.sq = 1 + 0.05 * (Math.abs(cl) - 0.6);      // the bounce follows the footfalls
  R('hips', mul(qy(0.12 * sl), qz(0.12 * sl))); R('spine', mul(qx(0.1), qy(-0.12 * s), qz(-0.08 * s))); R('head', mul(qx(-0.08), qz(0.1 * s)));
  for (const [side, sg] of [['L', 1], ['R', -1]]) {
    // in a skirt or dress the heel flicks up less, so the foot stays out of the back of the skirt
    const flick = clothes && clothes.armsOut() > 0 ? 0.75 : 1.5;
    const th = -0.55 * sl * sg - 0.14, kn = 0.4 + flick * Math.max(0, cl * sg);      // -0.14: feet land a little more in front
    leg(side, th, kn, -(th + kn) * 0.5 + 0.25, -0.1);
    R('lower_leg.' + side, mul(qz(sg * 0.45 * Math.max(0, cl * sg)), qx(kn)));      // heel flicks out to the side
  }
  // arms swing forward and back against the legs, elbows bent about a right angle, hands loose (a runner's pump)
  arm('L', D - 0.22, -0.75 * s, 1.25 + 0.35 * Math.max(0, -s), 0.35, 0, 0.12); arm('R', D - 0.22, 0.75 * s, 1.25 + 0.35 * Math.max(0, s), 0.35, 0, 0.12);
}
const CLIPS = {
  idle: { dur: 3.4, loop: true, plant: true, fn(p, D, P) {
    const s = Math.sin(p * TAU), s2 = Math.sin(p * TAU * 2);
    R('hips', mul(qz(0.08 * s), qy(0.06 * s)));                  // weight shifts from hip to hip
    R('spine', qz(-0.06 * s)); R('chest', qz(-0.03 * s)); R('head', mul(qz(0.07 * s + 0.05), qx(0.03 * s2)));
    leg('L', -0.03 + 0.06 * Math.max(0, -s), 0.12 * Math.max(0, -s), -0.06 * Math.max(0, -s));
    leg('R', -0.03 + 0.06 * Math.max(0, s), 0.12 * Math.max(0, s), -0.06 * Math.max(0, s));
    arm('L', D + 0.03 * s2, 0.06, 0.2, 0.2); arm('R', D - 0.03 * s2, 0.06, 0.2, 0.2);
    P.bob = -0.006 * Math.abs(s); P.sq = 1 + 0.012 * s2;            // breathing
  } },
  // girly walk: big hip sway, feet crossing onto one line, soft swinging arms with limp wrists, a bounce in each step
  walk: { dur: 1.0, loop: true, fn(p, D, P) {
    const a = p * TAU, s = Math.sin(a), c = Math.cos(a), b2 = Math.cos(2 * a);
    P.bob = 0.026 * b2 - 0.014; P.sq = 1 + 0.025 * b2;
    R('hips', mul(qy(0.16 * s), qz(0.15 * s))); R('spine', mul(qy(-0.2 * s), qz(-0.1 * s))); R('chest', qz(-0.04 * s));
    R('head', mul(qz(-0.05 * s), qx(-0.03 * b2)));
    for (const [side, sg] of [['L', 1], ['R', -1]]) {
      const th = -0.44 * s * sg, kn = 0.1 + 0.7 * Math.max(0, c * sg);
      leg(side, th, kn, -(th + kn) * 0.85, -0.09);                  // crossing over: a catwalk line
    }
    arm('L', D + 0.05, -0.3 * s, 0.35 - 0.15 * s, 0.55, 0, 0.2); arm('R', D + 0.05, 0.3 * s, 0.35 + 0.15 * s, 0.55, 0, 0.2);
  } },
  // girly jog (the old run at 0.8x, now its 1x): knees together and heels flicking out, feet landing a little in front,
  // elbows out, forearms flapping to the sides, a bouncy head
  jog: { dur: 0.7, loop: true, fn(p, D, P) { jogPose(p, p, D, P); } },
  // run: the jog's upper body and timing above the torso, with the legs turning over 1.4x as fast (5 arm swings to 7
  // strides make one loop, so both rhythms come round together)
  run: { dur: 3.5, loop: true, fn(p, D, P) { jogPose((p * 7) % 1, (p * 7) % 1, D, P); } },   // arms in step with the legs
  jump: { dur: 1.2, loop: false, fn(p, D, P) {
    const crouch = seg(p, 0, 0.2) * (1 - seg(p, 0.2, 0.3)), land = seg(p, 0.76, 0.82) * (1 - seg(p, 0.82, 0.95));
    const air = seg(p, 0.26, 0.38) * (1 - seg(p, 0.64, 0.78));
    const h = p > 0.28 && p < 0.78 ? Math.sin(Math.PI * (p - 0.28) / 0.5) : 0;
    P.lift = 0.45 * h - 0.1 * (crouch + land);
    // squash in the crouch and the landing, stretch on the way up, a wobble after landing
    P.sq = 1 - 0.12 * (crouch + land) + 0.1 * seg(p, 0.26, 0.34) * (1 - seg(p, 0.34, 0.5)) + (p > 0.86 ? 0.05 * bounce((p - 0.86) / 0.14) : 0);
    R('spine', qx(0.35 * (crouch + land) - 0.12 * air)); R('head', mul(qx(-0.12 * air), qz(0.12 * air)));
    for (const side of ['L', 'R']) leg(side, -0.6 * (crouch + land) + 0.1 * air, 1.1 * (crouch + land) + 1.6 * air, -0.5 * (crouch + land) + 0.35 * air);   // heels kick up behind
    const up = air * 2.7;                                         // arms up in a V, wrists flicking
    arm('L', D - up - 0.3 * crouch, 0.5 * (crouch + land), 0.35, 0.6 * air); arm('R', D - up - 0.3 * crouch, 0.5 * (crouch + land), 0.35, 0.6 * air);
  } },
  // a bubbly wave: on her toes in a little bounce, hip popped out, head tilting, the other hand at her chest
  // a bubbly wave: on her toes in a little bounce, hip popped out, head tilting, the other hand at her chest. The wave is
  // the shoulder: the upper arm out and up, forearm up, the whole arm rolling side to side (the elbow only ever bends
  // the natural way), the shoulder lifting with it.
  wave: { dur: 1.4, loop: true, fn(p, D, P) {
    const s = Math.sin(p * TAU * 2), b = Math.abs(Math.sin(p * TAU * 2)), s1 = Math.sin(p * TAU);
    P.bob = 0.018 * b - 0.006; P.sq = 1 + 0.03 * (b - 0.5);
    R('hips', mul(qz(0.12 + 0.03 * s1), qy(-0.1))); R('spine', mul(qz(-0.1 - 0.02 * s1), qy(0.06))); R('chest', qz(-0.03 * s));
    R('head', mul(qz(0.16 + 0.08 * s1), qy(-0.12), qx(0.04 * s)));
    leg('L', 0.03, 0.22 + 0.08 * b, -0.18); leg('R', -0.05, 0.04 * b, -0.04 * b);
    arm('L', D - 0.35, 0.75, 1.9, 0.3);                            // left hand up at her chest
    R('shoulder.R', qz(-0.12 - 0.05 * b));                         // the shoulder lifts with the wave
    arm('R', -0.15 - 0.05 * b, 0.35, 1.45, -0.2 * s, 0, 1.35 + 0.42 * s);
  } },
  // slap: a big wind-up with the waist turned away, then the whole body swings through and wobbles back
  slap: { dur: 1.05, loop: false, fn(p, D, P) {
    const wind = seg(p, 0, 0.32) * (1 - seg(p, 0.32, 0.44)), hit = seg(p, 0.32, 0.44) * (1 - seg(p, 0.62, 0.9));
    const wob = p > 0.44 ? 0.25 * bounce((p - 0.44) / 0.56, 4) : 0;
    P.sq = 1 + 0.05 * wind - 0.05 * seg(p, 0.36, 0.44) * (1 - seg(p, 0.44, 0.6));
    R('hips', mul(qy(0.45 * wind - 0.55 * hit - wob), qz(0.06 * wind)));
    R('spine', mul(qy(0.55 * wind - 0.7 * hit - wob), qx(-0.08 * wind + 0.1 * hit)));
    R('chest', qy(0.2 * wind - 0.25 * hit)); R('head', mul(qy(-0.25 * wind - 0.2 * hit), qz(0.12 * wind - 0.06 * hit)));
    leg('L', -0.12 * hit, 0.12 + 0.1 * hit, 0); leg('R', 0.1 * wind, 0.18 * wind, -0.1 * wind);
    arm('L', D - 0.15, 0.2 + 0.4 * hit, 0.7 * (wind + hit), 0.4);
    // right hand: up and well back, then a flat swing all the way across
    arm('R', D - 1.25 * wind - 1.0 * hit, -0.25 * wind + 1.35 * hit, 1.0 * wind + 0.1 * hit, 0.5 * wind - 0.3 * hit, -1.3 * wind + 1.2 * hit);
  } },
  // a girly spin kick: wind up, then twirl a full turn on the standing foot (up on her toes) with the kicking leg up at
  // head height and above, arms out like a dancer, a squash-and-stretch pop at the top, then a cute finish (hand on hip)
  kick: { dur: 1.7, loop: false,
    yaw: p => TAU * (sm(Math.min(1, Math.max(0, (p - 0.2) / 0.45)))),
    fn(p, D, P) {
      const wind = seg(p, 0, 0.18) * (1 - seg(p, 0.18, 0.26)), up = seg(p, 0.22, 0.34) * (1 - seg(p, 0.56, 0.68));
      const pop = seg(p, 0.33, 0.38) * (1 - seg(p, 0.38, 0.48)), finish = seg(p, 0.66, 0.74) * (1 - seg(p, 0.88, 1));
      const wob = p > 0.68 ? bounce((p - 0.68) / 0.32, 4) : 0;
      P.sq = 1 - 0.1 * wind + 0.1 * pop - 0.06 * seg(p, 0.66, 0.7) * (1 - seg(p, 0.7, 0.78)) + 0.04 * wob;
      P.bob = -0.05 * wind + 0.03 * up;                              // up on her toes while she spins
      R('hips', mul(qz(-0.1 * up + 0.12 * finish), qy(0.2 * wind)));
      R('spine', mul(qx(-0.2 * wind - 0.38 * up + 0.12 * pop), qz(0.18 * up - 0.08 * finish)));     // leans back to get the leg up
      R('head', mul(qx(0.2 * wind + 0.15 * up), qz(-0.15 * up + 0.18 * finish)));
      // kicking leg: chambered in the wind-up, then straight up past her head, then down to a pointed-toe finish
      const thigh = 0.4 * wind - 2.55 * up - 0.15 * finish, knee = 1.5 * wind * (1 - up) + 0.25 * up * (1 - pop) + 0.2 * finish;
      leg('R', thigh, knee, 0.6 * up - 0.2 * wind + 0.3 * finish, 0.08 * up);
      leg('L', 0.03, 0.2 * wind + 0.05 * up + 0.12 * finish, -0.45 * up - 0.05 * wind);   // standing foot: up on the toes
      // arms: tucked in the wind-up, out and up like a dancer in the spin, then a hand on the hip and a little wave up
      arm('L', D - 0.4 * wind - 1.25 * up + 0.3 * finish, 0.5 * wind - 0.2 * up + 0.2 * finish, 1.6 * wind + 0.35 * up + 1.7 * finish, 0.4, 0, -0.6 * finish);
      arm('R', D - 0.4 * wind - 1.0 * up - 1.6 * finish, 0.5 * wind + 0.3 * up + 0.3 * finish, 1.6 * wind + 0.35 * up + 0.4 * finish, 0.4 + 0.3 * finish);
    } },
  // death, cartoon style: hit, stumble back windmilling her arms, sit down hard, two little butt bounces that scoot her
  // back, then tip over onto her back. Every frame from the sit on is measured against the floor.
  death: { dur: 3.6, loop: false, hold: true, fn(p, D, P) {
    const base = state.sandals && sole ? standLift : FLOOR_LIFT;
    const hit = seg(p, 0, 0.04) * (1 - seg(p, 0.04, 0.14)), stum = seg(p, 0.05, 0.36), sit = seg(p, 0.33, 0.45);
    const tip = seg(p, 0.64, 0.82), rest = seg(p, 0.8, 0.92);
    // two low bounces after the sit (the second smaller), each scooting her back a little
    let bh = 0, scoot = 0;
    if (p > 0.45 && p < 0.65) { const q = (p - 0.45) / 0.2, k = q < 0.55 ? q / 0.55 : (q - 0.55) / 0.45;
      bh = (q < 0.55 ? 0.05 : 0.022) * Math.sin(Math.PI * k); scoot = 0.025 * seg(q, 0, 0.55) + 0.02 * seg(q, 0.55, 1); }
    else if (p >= 0.65) scoot = 0.045;
    const contact = p > 0.45 && p < 0.66 && bh < 0.004 ? 1 : 0;
    // tipping over: rotate about her butt (not her feet), so she doesn't slide
    const th = -Math.PI / 2 * tip, py = 0.80, pz = -0.12;
    const zAfter = py * Math.sin(th) + pz * Math.cos(th);
    root.rotation.x = th; root.updateMatrixWorld(true); root.getWorldQuaternion(rq);
    P.back = 0.30 * stum + scoot - (pz - zAfter);
    P.sq = 1 - 0.1 * hit + (hit > 0 ? 0 : 0.04 * bounce(Math.max(0, (p - 0.08) / 0.2))) - 0.07 * contact - 0.05 * seg(p, 0.78, 0.8) * (1 - seg(p, 0.8, 0.88));
    // the stumble: steps back, swaying at the waist; the arms windmill (big circles) to keep her balance
    const step = Math.sin(stum * Math.PI * 3), wm = (p - 0.1) / 0.3 * TAU * 2.2, wind = seg(p, 0.08, 0.14) * (1 - seg(p, 0.36, 0.44));
    R('hips', mul(qz(0.08 * step * (1 - sit)), qx(-0.1 * hit)));
    R('spine', mul(qx(-0.45 * hit - 0.25 * stum * (1 - sit) + 0.1 * Math.sin(wm * 0.5) * wind - 0.22 * sit * (1 - tip)), qz(-0.06 * step)));
    R('head', mul(qx(-0.5 * hit + 0.12 * sit * (1 - tip) + 0.1 * tip), qz(0.1 * Math.sin(wm * 0.5) * wind)));
    for (const [side, sg] of [['L', 1], ['R', -1]]) {
      const st = 0.35 * step * sg * (1 - sit);                         // stepping back
      const thigh = (0.12 + st) * (1 - sit) + (-1.3 + 1.2 * tip) * sit, knee = (0.15 + 0.3 * Math.max(0, -st)) * (1 - sit) + (0.35 - 0.2 * tip) * sit;   // sitting: legs out in front
      leg(side, thigh, knee, 0.2 * sit, 0.05 * sit);
    }
    for (const [side, ph] of [['L', 0], ['R', Math.PI]]) {
      const a = wm + ph;
      const down = (D - 0.8 * hit) * (1 - wind) + (D - 1.5 + 0.7 * Math.cos(a)) * wind;
      const fwd = (-0.4 * hit) * (1 - wind) + 1.1 * Math.sin(a) * wind;
      arm(side, down + 0.15 * sit * (1 - tip) - 0.9 * tip, fwd - 0.55 * sit * (1 - tip), 0.3 + 0.3 * wind - 0.2 * sit, 0.6 * wind - 0.5 * sit);   // sitting: leaning back on her hands
    }
    // on the floor from the sit on: lower her until her butt (then her back) rests on it, plus the bounce
    if (sit > 0) {
      root.position.y = base; root.updateMatrixWorld(true);
      P.lift = sit * (sm1('sit', FLOOR - lowest('torso')) + bh);
      root.position.y = base + P.lift; root.updateMatrixWorld(true);
      if (rest <= 0) for (const [side, sg] of [['L', 1], ['R', -1]]) {      // legs out in front: resting on the floor, never in it
        if (lowest('leg' + side) >= FLOOR) continue;
        const thigh = (-1.3 + 1.2 * tip) * sit + (1 - sit) * 0.12, out = 0.05 * sit;
        const d = solveDown('upper_leg.' + side, x => mul(qx(thigh + x), qz(sg * out)), 'leg' + side, FLOOR + 0.002);
        if (d > 0) R('upper_leg.' + side, mul(qx(thigh), qz(sg * out)));    // (only ever lift a leg, never push it down)
      }
    } else P.lift = 0;
    if (rest <= 0) return;
    // lying down: both heels and both hands down on the floor; the head kept above it
    root.position.y = base + P.lift; root.updateMatrixWorld(true);
    for (const [side, sg] of [['L', -1], ['R', 1]]) {
      const th0 = -0.1, out = side === 'L' ? 0 : 0.08;
      const d = solveDown('upper_leg.' + side, x => mul(qx(th0 + x), qz(-sg * out)), 'leg' + side, FLOOR);
      R('upper_leg.' + side, mul(qx(th0 + d * rest), qz(-sg * out)));      // (the knee and foot keep the pose above, heel tilt included)
      const down = D - 0.9;
      const e = solveDown('upper_arm.' + side, x => mul(qz(sg * down), qy(sg * x)), 'arm' + side, FLOOR);
      R('upper_arm.' + side, mul(qz(sg * down), qy(sg * e * rest)));
    }
    root.updateMatrixWorld(true);
    const hb = new THREE.Box3().setFromObject(headA.fit);
    if (hb.min.y < FLOOR) R('head', qx(0.1 + Math.min(0.8, (FLOOR - hb.min.y) * 6) * rest));
  } },
};
// the game's jump (play mode): straight up off the floor, no wind-up. Knees tuck on the way up, arms fling up, the legs
// reach down again for the landing; play mode lifts her itself, with the kit's gravity
CLIPS.air = { dur: 0.54, loop: false, hidden: true, fn(p, D, P) {
  const up = sm(Math.min(1, p / 0.18)), tuck = Math.sin(Math.min(1, p) * Math.PI), land = seg(p, 0.75, 1);
  P.sq = 1 + 0.06 * up * (1 - seg(p, 0.2, 0.5));
  R('spine', qx(-0.1 * up + 0.12 * land)); R('head', mul(qx(-0.12 * tuck), qz(0.08 * tuck)));
  leg('L', -0.35 * tuck - 0.1 * land, 0.35 + 0.95 * tuck, 0.3 * tuck); leg('R', -0.15 * tuck, 0.2 + 0.7 * tuck, 0.25 * tuck);
  arm('L', D - 2.2 * up * (1 - 0.5 * land), 0.25, 0.3, 0.5 * tuck); arm('R', D - 2.2 * up * (1 - 0.5 * land), 0.25, 0.3, 0.5 * tuck);
} };
// the sword moves (sword.js): offered while she holds a sword
for (const [k, c] of Object.entries(swordClips({ R, arm, leg, qx, qy, qz, mul, seg, sm, TAU }))) CLIPS[k] = c;
// more clips (dances…) from dances.js: each { dur, loop, label, fn(p, D, P) } in the same form, with the same helpers
const EXTRA_NAMES = Object.entries(CLIPS).filter(([, c]) => c.sword).map(([k, c]) => [k, c.label]);
try { const m = await import('./dances.js');
  const more = m.makeDances({ THREE, B, R, arm, leg, qx, qy, qz, qa, mul, seg, sm, bounce, TAU, jogPose, rest, X, Y, Z, lowest, solveDown, FLOOR, root });
  for (const [k, c] of Object.entries(more)) { CLIPS[k] = c; EXTRA_NAMES.push([k, c.label || k]); } } catch (e) { console.warn('dances', e); }
// ---- reactions: a short, soft movement over whatever she's doing when a piece changes (looks down at new pants and
// gives one leg a little shake, looks at a new top and tugs it, touches her new hair). Laid over the standing clips only.
const REACT = {
  pants: { dur: 1.9, fn(p, D) {
    const sh = seg(p, 0.35, 0.45) * (1 - seg(p, 0.75, 0.85)), w = Math.sin(p * TAU * 6) * sh;
    R('spine', qx(0.12)); R('chest', qx(0.06)); R('head', mul(qx(0.5), qz(0.06)));
    leg('R', -0.2 + 0.08 * w, 0.4 + 0.25 * w, -0.1 + 0.4 * w, -0.06 + 0.1 * w); leg('L', 0.02, 0.06, -0.04);
    arm('L', D - 0.15, 0.1, 0.35, 0.3); arm('R', D - 0.25, 0.15, 0.3, 0.3);
  } },
  shoes: { dur: 1.9, fn(p, D) {
    const tap = Math.max(0, Math.sin(p * TAU * 3)) * seg(p, 0.25, 0.35) * (1 - seg(p, 0.8, 0.9));
    R('spine', qx(0.16)); R('chest', qx(0.06)); R('head', mul(qx(0.55), qy(-0.12)));
    leg('L', -0.12, 0.2 + 0.1 * tap, 0.35 - 0.5 * tap, 0.08); leg('R', 0.03, 0.05, -0.03);   // toe pointed, tapping
    arm('L', D - 0.2, 0.1, 0.3, 0.3); arm('R', D - 0.2, 0.1, 0.3, 0.3);
  } },
  top: { dur: 2.0, fn(p, D) {
    const tug = seg(p, 0.3, 0.45) * (1 - seg(p, 0.6, 0.75));
    R('hips', qy(0.1)); R('spine', mul(qx(0.1), qy(-0.12))); R('chest', qy(-0.08)); R('head', mul(qx(0.42), qy(0.22), qz(-0.08)));
    arm('L', D - 0.3, 0.7, 1.75 - 0.35 * tug, 0.3 + 0.3 * tug);   // both hands come in to the front of her top and tug it
    arm('R', D - 0.3, 0.7, 1.75 - 0.35 * tug, 0.3 + 0.3 * tug);
  } },
  hair: { dur: 2.1, fn(p, D) {
    const fl = Math.sin(seg(p, 0.35, 0.75) * Math.PI);    // a little flick through it
    R('hips', qz(-0.06)); R('spine', qz(0.06)); R('head', mul(qz(0.2 + 0.06 * fl), qy(0.12), qx(-0.04)));
    arm('R', -0.55 - 0.12 * fl, 0.32, 2.3, 0.5 + 0.2 * fl, 0, 1.05);
    arm('L', D - 0.05, 0.15, 0.35, 0.3);
  } },
  face: { dur: 1.6, fn(p, D) {
    const b = Math.sin(seg(p, 0.1, 0.9) * Math.PI);
    R('head', mul(qz(0.16 * b), qy(0.1 * b), qx(-0.05 * b))); R('spine', qz(-0.04 * b));
    arm('L', D - 0.4, 0.6, 2.0, 0.4); arm('R', D - 0.4, 0.6, 2.0, 0.4);   // hands together under her chin
  } },
};
(await import('./man-moves.js')).manMoves({ man, CLIPS, B, R, arm, leg, qx, qy, qz, mul, seg, sm, TAU, FLOOR, root });   // his own walk, run, jump…
const react = { kind: null, t: 0, on: false, shooting: false };
function reactTo(kind) {
  if (!react.on || play.on || pose.custom || !REACT[kind]) return;
  const c = CLIPS[pose.clip]; if (c && !c.plant && pose.clip !== 'idle') return;   // only while she's standing about
  react.kind = kind; react.t = 0;
}
function reactLayer(D) {
  if (!react.kind || react.shooting) return;
  const r = REACT[react.kind], p = Math.min(1, react.t / r.dur), w = sm(seg(p, 0, 0.22)) * (1 - sm(seg(p, 0.72, 1)));
  if (p >= 1) { react.kind = null; return; }
  const was = ANIM.map(n => B(n).quaternion.clone());
  r.fn(p, D);
  ANIM.forEach((n, i) => { const q = B(n).quaternion; q.copy(was[i].slerp(q.clone(), w)); });
}
function ground(bob) { root.position.y = (state.sandals && sole ? standLift : FLOOR_LIFT) + bob; }
// ---- stop motion (the owner's call, on by default): her animations step at a low frame rate (STOP.fps, 5 to 60, in
// Scene, Backgrounds), so between steps her pose is reused and nothing is worked out again. Only the animation steps:
// where she is, her turn and the camera stay smooth every frame. Pictures, baking and posing are always exact.
const STOP = { fps: 12 }; try { const v = +localStorage.getItem('grug.newbody.fps'); if (v >= 5 && v <= 60) STOP.fps = v; } catch (e) {}
let stopLast = null;
function animate() {
  if (baking || react.shooting || pose.custom || STOP.fps >= 60) { stopLast = null; return animateFull(); }
  const q = x => Math.floor((x || 0) * STOP.fps + 1e-6) / STOP.fps, py = play.on ? play.y : 0;
  const key = [pose.clip, q(pose.t), react.kind, q(react.t), body.morphTargetInfluences.join(), state.footwear, sandal ? sandal.heel : 0, pose.hands, clothes ? clothes.armsOut() : 0, roxy ? roxy.armsOut() : 0, play.dead].join('|');
  if (stopLast && stopLast.key === key) {     // the same step: only her place and turn follow
    root.rotation.y = (pose.yaw0 || 0) + stopLast.yaw; root.position.x = play.x + stopLast.dx; root.position.z = play.z + stopLast.dz;
    root.position.y = stopLast.y + (py - stopLast.py); root.updateMatrixWorld(true); return;
  }
  const t = pose.t, rt = react.t; pose.t = q(t); react.t = q(rt);
  try { animateFull(); } finally { pose.t = t; react.t = rt; }
  stopLast = { key, yaw: root.rotation.y - (pose.yaw0 || 0), dx: root.position.x - play.x, dz: root.position.z - play.z, y: root.position.y, py };
}
function animateFull() {
  root.rotation.order = 'YXZ'; root.scale.set(1, 1, 1);
  man.sync(); if (man.on) manSun();
  censor.place(); censor.show();
  { const c = CLIPS[pose.clip], pp = c ? (c.loop || pose.t < c.dur ? (pose.t % c.dur) / c.dur : 1) : 0;
    root.rotation.x = pose.custom && pose.held ? pose.held.pitch || 0 : c && c.pitch ? c.pitch(pp) : 0;
    root.rotation.y = (pose.yaw0 || 0) + (c && c.yaw ? c.yaw(pp) : 0); }     // the turntable, plus an animation's own turn
  root.updateMatrixWorld(true);
  root.getWorldQuaternion(rq);
  for (const n of ['hand.L', 'hand.R']) B(n).scale.setScalar(pose.hands);
  setMorph('SandalPlatform', state.sandals ? sandal.platform : 0);
  setMorph('ShirtDrape', state.shirt && !state.braOnly && !man.on ? drape.k * Math.max(0, 1 - mi('BustFlat')) : 0);
  if (pose.custom) { if (pose.held && pose.held.y !== undefined) root.position.y = pose.held.y; else ground(0); return; }
  if (BAKE[pose.clip] && !baking) { const c = CLIPS[pose.clip]; playBaked(pose.clip, pose.t < c.dur ? (pose.t % c.dur) / c.dur : 1); return; }
  for (const n of ANIM) B(n).quaternion.copy(rest[B(n).name]);
  if (state.sandals && sole) {     // the standing pose decides the footbed: only when its shape could have changed
    const key = body.morphTargetInfluences.join() + '|' + sandal.heel + '|' + state.footwear;
    if (standDirty || key !== standKey) {
      if (sandal.heel > 0) { const th = HEEL_MAX * sandal.heel; for (const side of ['L', 'R']) { rot(B('foot.' + side), qa(X, th)); rot(B('toes.' + side), qa(X, -th)); } }
      standSole(); standKey = key; standDirty = false;
      for (const n of ANIM) B(n).quaternion.copy(rest[B(n).name]);
    }
  }
  const D = armsDownAngle();
  const c = CLIPS[pose.clip], p = c ? (pose.t % c.dur) / c.dur : 0;
  const P = { bob: 0, lift: 0, pitch: 0, sq: 1, back: 0 };
  if (heelTh()) for (const side of ['L', 'R']) { rot(B('foot.' + side), qa(X, heelTh())); rot(B('toes.' + side), qa(X, -heelTh())); }   // the heel tilt, under any pose
  if (c) c.fn(c.loop || pose.t < c.dur ? p : 1, D, P);
  else if (pose.relaxed) { arm('L', D); arm('R', D); }
  reactLayer(D);
  ground(P.bob + P.lift + (play.on ? play.y : 0));
  root.position.x = play.x - Math.sin(root.rotation.y) * P.back; root.position.z = play.z - Math.cos(root.rotation.y) * P.back;
  if (c && c.plant) {   // standing clips: the lower foot (heel, sole, whatever she wears) rests on the floor, never above it
    root.updateMatrixWorld(true);
    root.position.y += sm1('plant', FLOOR - Math.min(lowest('legL'), lowest('legR')), 0.5);
  }
  if (c) {      // whatever the animation does, her feet and legs stay out of the floor
    root.updateMatrixWorld(true);
    const need = Math.max(0, FLOOR - Math.min(lowest('legL'), lowest('legR')));
    smooth.guard = Math.max(need, (smooth.guard || 0) * 0.85);      // up at once, back down gently: no flicker
    root.position.y += smooth.guard;
  }
  if (P.sq !== 1) {      // squash and stretch, keeping her volume, scaled from the floor so it never pushes her into it
    root.scale.set(1 / Math.sqrt(P.sq), P.sq, 1 / Math.sqrt(P.sq));
    root.position.y = FLOOR + (root.position.y - FLOOR) * P.sq;
  }
}

// ---------- UI pieces in the brand kit ----------
document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => {
  document.querySelectorAll('#tabs button').forEach(x => x.classList.toggle('is-on', x === b));
  document.querySelectorAll('.wb-pane').forEach(p => p.classList.toggle('is-on', p.dataset.pane === b.dataset.tab));
  document.body.dataset.tab = b.dataset.tab;
  if (catalog) catalog.onTab(b.dataset.tab);
});
document.body.dataset.tab = 'all'; document.body.dataset.sec = 'outfit';
// the three sections: Outfit (clothes and accessories), Character (hair, face, body), Scene (moves, backdrops, random).
// Each remembers the tab it was on.
{ const lastTab = { outfit: 'all', character: 'head', scene: 'anim' };
  document.querySelectorAll('#tabs button').forEach(b => b.addEventListener('click', () => { lastTab[b.dataset.sec] = b.dataset.tab; }));
  document.querySelectorAll('#sectionSeg button').forEach(sb => sb.onclick = () => {
    const sec = sb.dataset.sec; if (document.body.dataset.sec === sec) return;
    document.querySelectorAll('#sectionSeg button').forEach(x => x.classList.toggle('is-on', x === sb)); document.body.dataset.sec = sec;
    document.querySelectorAll('#tabs button').forEach(t => { t.hidden = t.dataset.sec !== sec; });
    document.querySelector(`#tabs button[data-tab="${lastTab[sec]}"]`).click();
  }); }
// the handle on the catalogue's edge: drag to share the screen differently (kept in this browser)
{ const panel = $('#panel'), h = $('#resizer'), KEY = 'grug.newbody.panel', phone = () => matchMedia('(max-width:760px)').matches;
  const put = v => { if (phone()) { const vh = Math.max(22, Math.min(70, v)); $('#view').style.height = vh + 'vh'; } else { const w = Math.max(320, Math.min(innerWidth - 280, v)); panel.style.width = w + 'px'; } resize(); };
  try { const o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o) put(phone() ? o.vh : o.w); } catch (e) {}
  let drag = null;
  h.addEventListener('pointerdown', e => { drag = e.pointerId; h.setPointerCapture(drag); e.preventDefault(); });
  h.addEventListener('pointermove', e => { if (e.pointerId !== drag) return; if (phone()) put((e.clientY - 70) / innerHeight * 100); else put(e.clientX - panel.getBoundingClientRect().left); });
  h.addEventListener('pointerup', e => { if (e.pointerId !== drag) return; drag = null;
    try { localStorage.setItem(KEY, JSON.stringify({ w: parseFloat(panel.style.width) || null, vh: parseFloat($('#view').style.height) || null })); } catch (err) {} }); }
const SLIDERS = {};      // key -> the range input: what Export reads and Import sets
function slider(host, label, min, max, val, fmt, on, key) {
  const r = el('input', { type: 'range', min, max, step: 1, value: val, class: 'g-range' }), out = el('output', { textContent: fmt(val) });
  r.oninput = () => { out.textContent = fmt(+r.value); on(+r.value); };
  if (key) SLIDERS[key] = r;
  host.append(el('div', { class: 'wb-row' }, el('label', { textContent: label }), r, out)); return r;
}
function setSlider(key, v) { const r = SLIDERS[key]; if (!r || v == null) return; r.value = v; r.dispatchEvent(new Event('input')); }
function pills(host, items, current, onPick, multi) {
  const btns = items.map(([v, l]) => { const b = el('button', { class: 'g-pill g-pill--line' + (v === current ? ' is-on' : ''), textContent: l }); b.dataset.id = v;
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
// a new skin colour: the body waits for the head (made in the studio), so the two change at the same moment
function setTone(c, wait) {
  state.tone = c; clearTimeout(skinTimer);
  const paint = () => { if (state.tone === c) { paintAtlas(); paintFoot(); } };
  if (!S) return paint();
  skinTimer = setTimeout(() => { afterHead.push(paint); studioSet({ skin: c }); }, wait);
}
const skinSw = swatches($('#swatches'), TONES.map(c => [c]), state.tone, c => { $('#customTone').value = c; setTone(c, 60); });
$('#customTone').oninput = e => { skinSw.clear(); setTone(e.target.value, 200); };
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
let shoeBtns = null; const SHOE_KINDS = [['none', 'Barefoot'], ['sandals', 'Sandals'], ['boots', 'Boots'], ['sneakers', 'Sneakers'], ['slippers', 'Slippers']];
const shoeUI = {};
function showFootwear(kind) {
  setFootwear(kind);
  if (shoeBtns) shoeBtns.forEach((b, i) => b.classList.toggle('is-on', SHOE_KINDS[i][0] === kind));
  $('#sandalPanel').hidden = kind === 'none';
  shoeUI.bootRow.hidden = kind !== 'boots';
  shoeUI.upLabel.textContent = kind === 'sandals' ? 'Strap' : 'Shoe';
}
function showSandals(on) { showFootwear(on ? 'sandals' : 'none'); }
{ const panel = $('#sandalPanel');
  shoeBtns = pills($('#sandalToggle'), SHOE_KINDS, 'none', v => showFootwear(v));
  const boot = el('div'); panel.append(boot); shoeUI.bootRow = boot;
  slider(boot, 'Boot top', 0, 100, Math.round(state.bootTop * 100), v => v === 0 ? 'Ankle' : v === 100 ? 'Thigh' : v, v => { state.bootTop = v / 100; applyShoe(); }, 'bootTop');
  slider(panel, 'Platform', 0, 100, 0, v => v, v => { sandal.platform = v / 100; standDirty = true; }, 'platform');
  slider(panel, 'Heel', 0, 100, 0, v => v, v => { sandal.heel = v / 100; standDirty = true; }, 'heel');
  const COLS = ['#2F4BE0', '#EF5023', '#FFC833', '#9BE338', '#2C7D46', '#6C00FF', '#FF8FC2', '#1F1A17', '#f4f4f4', '#f1ece0', '#8a5a44', '#3b2418'];
  shoeUI.upLabel = el('span', { class: 'g-field-label', textContent: 'Strap', style: 'margin-top:.6rem' }); panel.append(shoeUI.upLabel);
  const s1 = el('div', { class: 'wb-sw' }); panel.append(s1);
  swatches(s1, COLS.map(c => [c]), '#2F4BE0', c => { if (state.footwear === 'sandals') { state.strap = c; strapMat.color.set(c); } else { state.shoeColor[state.footwear] = c; applyShoe(); } });
  panel.append(el('span', { class: 'g-field-label', textContent: 'Sole', style: 'margin-top:.6rem' }));
  const s2 = el('div', { class: 'wb-sw' }); panel.append(s2); swatches(s2, COLS.map(c => [c]), '#f1ece0', c => { state.soleColor = c; state.solePicked = true; soleMat.color.set(c); });
  showFootwear('none'); }
// the PSX look on clothes
const tightBtn = pills($('#legToggle'), [['tight', 'Skin-tight calves']], state.tightCalves ? 'tight' : null, (v, on) => { state.tightCalves = on; showFlare(); flareRow.hidden = on; }, true)[0];
const flareRow = el('div'); $('#legToggle').after(flareRow);
// the loose part of the pants' legs: where it starts, how loose it is there, how wide at the hem, and how long
slider(flareRow, 'Loose from', 0, 100, Math.round((state.flareTop - 0.42) / 0.30 * 100), v => v === 0 ? 'Knee' : v === 100 ? 'Hip' : v, v => { state.flareTop = 0.42 + v / 100 * 0.30; showFlare(); }, 'flareTop');
slider(flareRow, 'Thigh fit', 0, 100, Math.round(state.flareLoose / 0.03 * 100), v => v === 0 ? 'Snug' : v, v => { state.flareLoose = v / 100 * 0.03; showFlare(); }, 'flareLoose');
slider(flareRow, 'Hem width', 0, 100, Math.round(state.flare / 0.08 * 100), v => v === 0 ? 'Straight' : v, v => { state.flare = v / 100 * 0.08; showFlare(); }, 'flare');
slider(flareRow, 'Length', 0, 100, Math.round(state.flareLen * 100), v => v === 100 ? 'Ankle' : v === 0 ? 'Knee' : v, v => { state.flareLen = v / 100; showFlare(); }, 'flareLen');
// made clothes (clothes.js): what it needs from the page
const clothesCtx = { gear: () => gear, hatOn: () => !!(hats && hats.design), armsCovered: () => !!roxy && (roxy.covers('top') || roxy.covers('jacket')), beltOver: () => roxy && roxy.covers('bottom') ? 0.016 : 0, onSurprise: () => rcat && rcat.clear(), THREE, soft, state, el, $, pills, slider, toast, body, B, root, morphed, ramp, outlineMat, OUTLINE, TPL, AW, CLEAR_X, paintAtlas,
  rebuildHead: () => rebuild(),
  setShoes: o => { showFootwear(o.kind);
    if (o.kind === 'sandals') { state.strap = o.upper; strapMat.color.set(o.upper); } else if (o.kind !== 'none') { state.shoeColor[o.kind] = o.upper; applyShoe(); }
    state.soleColor = o.sole; state.solePicked = true; soleMat.color.set(o.sole);
    setSlider('platform', Math.round(o.platform * 100)); setSlider('heel', Math.round(o.heel * 100)); setSlider('bootTop', Math.round(o.bootTop * 100)); },
  getShoes: () => ({ kind: state.footwear, upper: state.footwear === 'sandals' ? state.strap : state.shoeColor[state.footwear] || (SHOES[state.footwear] || {}).upper || '#3b2418',
    sole: state.soleColor, platform: sandal.platform, heel: sandal.heel, bootTop: state.bootTop }),
  showFlare: () => showFlare(),
  getFrame: () => { try { return W; } catch (e) { return null; } }, outlineOn: () => outlineOn, wardClear: () => WARD.clear && WARD.clear(),
  setLegs: o => { state.tightCalves = !!o.tight; tightBtn.classList.toggle('is-on', state.tightCalves); flareRow.hidden = state.tightCalves;
    if (!o.tight) { if (o.width != null) setSlider('flare', Math.round(o.width * 100)); if (o.from != null) setSlider('flareTop', Math.round(o.from * 100)); if (o.loose != null) setSlider('flareLoose', Math.round(o.loose * 100)); setSlider('flareLen', 100); }
    showFlare(); } };
clothes = makeClothes(clothesCtx);
// Roxy's 3D clothes: over the painted ones, fitted to her as the sliders have her
const sliderInfluences = sl => { const D = body.morphTargetDictionary, f = new Array(body.morphTargetInfluences.length).fill(0), put = (k, v) => { if (D[k] !== undefined) f[D[k]] = v; };
  for (const [k, v] of Object.entries(sl)) { if (k === 'Hips') { put('Hips', Math.max(0, v) / 100); put('HipsSlim', Math.max(0, -v) / 125); } else if (k === 'Bust') { put('Bust', Math.max(0, v) / 100); put('BustFlat', Math.max(0, -v) / 100); } else put(k, v / 100); } return f; };
// where Roxy's painted clothes are on her (roxy3d.js evens the shape there); null: she wears none
const paintIds = new WeakMap(); let paintN = 0;
const painted = () => {
  const s = state.shirt && !state.braOnly && fineImgs.has(state.shirt) ? state.shirt : null, p = state.pants && !state.briefsOnly && fineImgs.has(state.pants) ? state.pants : null; if (!s && !p) return null;
  const id = i => { if (!i) return ''; if (!paintIds.has(i)) paintIds.set(i, ++paintN); return paintIds.get(i); };
  return { key: 's' + id(s) + 'p' + id(p) + state.shortTop, sample() { const d = cctx.getImageData(0, 0, AW, AH).data, U = body.geometry.attributes[state.shortTop ? 'uv2' : 'uv1']; return i => { const x = Math.min(AW - 1, Math.max(0, Math.round(U.getX(i) * AW))), y = Math.min(AH - 1, Math.max(0, Math.round(U.getY(i) * AH))); if (!(y < 408 ? s : p) || x >= SKIN_X) return 0; return d[(y * AW + x) * 4 + 3] > 128 ? 1 : 0; }; } };
};
roxy = makeRoxy3D({ man, painted, flare: flareM, onChange: () => { stopLast = null; clothes.vis(); clothes.reshape(); }, THREE, body, panel, B, ramp, outlineMat, OUTLINE, state, AW, CLEAR_X, outlineOn: () => outlineOn, influencesOf: sliderInfluences });
flat2d = makeFlat2D({ man, THREE, body, panel, state, influencesOf: sliderInfluences, sliders: () => roxy.meta().sliders, SKIN_X, AW, AH });
rcat = makeRoxy({ fine: i => fineImgs.add(i), state, clothes, r3d: roxy, loadImg, paintAtlas, wardClear: k => WARD.clear && WARD.clear(k), setLegs: o => clothesCtx.setLegs(o), setShoes: o => clothesCtx.setShoes(o), getShoes: () => clothesCtx.getShoes() });
clothes.buildUI($('#madeClothes'));
const rmake = makeRoxyMaker({ rcat, kimiland: rcat.KIMILAND, famOf: h => clothes.catalog.swatchOf(clothes.catalog.famOf(h)) }); rcat.remake = rmake.remake;
heads = makeHeads({ THREE, el, state, renderer, ramp, outlineMat, getFrame: () => { try { return W; } catch (e) { return null; } }, body: () => body, scale: () => headA.a.scale.x * fitH.size, rebuild: () => rebuild(), outlineOn: () => outlineOn, busy: () => busy || jobs.length > 2 || play.on, other: () => !!(toon && toon.worn), leave: () => toon && toon.off() });
toon = makeToon({ body, THREE, el, state, ramp, soft, outlineMat, OUTLINE, renderer, status, toast, stud: () => headA.a.scale.x * fitH.size, size: () => ((S && S.get && S.get().headSize) || 1.1) / 1.1, outlineOn: () => outlineOn, hats: () => hats, gear: () => gear, changed: () => { heads.mark(); if (catalog) catalog.headOn(); },
  setTone: c => { $('#customTone').value = c; skinSw.clear(); document.querySelectorAll('#swatches button').forEach(b => b.classList.toggle('is-on', b.title === c)); setTone(c, 0); } });
hats = makeHats({ heads: headNow, THREE, soft, ramp, outlineMat, OUTLINE, el, state, getFrame: () => { try { return W; } catch (e) { return null; } }, renderer: () => renderer });
{ const host = el('div'); $('#swordRow').parentNode.before(el('div', { class: 'wb-group' }, el('span', { class: 'g-field-label', textContent: 'Hat' }), host)); hats.buildUI(host, slider); hats.helms.buildUI(host.parentNode, slider); }
// going back to what she wore before a piece: only that place goes back, what was put on elsewhere since stays
const onlySlot = (S, slot) => {
  if (!['top', 'bottom', 'jacket'].includes(slot)) return S; const N = { c: clothes.snapshot(), rx: Object.assign({}, state.rx), w: roxy.worn() }, C = Object.assign({}, N.c), rx = N.rx, w = N.w, D = S.c.design, E = C.design, dress = d => d && d.bottom && d.bottom.kind === 'dress';
  if (slot === 'jacket') { w.jacket = S.w.jacket; return { c: C, rx, w }; }
  if (dress(D) || dress(E) || !D !== !E) return S;
  const top = slot === 'top'; for (const k of top ? ['shirt', 'braOnly', 'top', 'shirtData', 'myShirt'] : ['pants', 'bottom', 'pantsData', 'myPants', 'legs', 'shoes']) C[k] = S.c[k];
  if (E) { C.design = JSON.parse(JSON.stringify(E)); C.design[slot] = D[slot]; if (!top) C.design.belt = D.belt; } rx[top ? 'shirt' : 'pants'] = S.rx[top ? 'shirt' : 'pants']; w[slot] = S.w[slot]; return { c: C, rx, w };
};
ears = makeEars({ THREE, soft, ramp, el, OUTLINE, outlineMat, gear: () => gear, hats: () => hats, outlineOn: () => outlineOn });
const headwear = makeHeadwear({ gear: () => gear, hats: () => hats, frame: () => { try { return W; } catch (e) { return null; } } });   // bows, clips, headbands, scarves
gear = makeGear({ heads: headNow, ears: () => ears, THREE, soft, ramp, outlineMat, OUTLINE, el, state, body, root, B, pose, morphed, getFrame: () => { try { return W; } catch (e) { return null; } }, hats: () => hats, roxy: () => roxy, sword: () => sword, AW, CLEAR_X, renderer: () => renderer, legs: () => ({ mesh: flareM, u: flareU }), clothes: () => clothes, moreGear: [wear, backwear(() => ({ camera, controls, pose, play, spin: () => spin })), headwear.kinds, ], rebuild: () => rebuild(), redone: () => catalog && catalog.drawWearing(), outlineOn: () => outlineOn });
headwear.join(gear);
{ const host = el('div'); $('#swordRow').parentNode.before(host); gear.buildUI(host, slider, pills); }
const himPage = (await import('./man-page.js')).makeManPage({ man, setMan, manShape: () => manShape(), el, $, slider, setSlider, exportLook, importLook, studioSet: o => studioSet(o), studioOpts: () => opts, syncHeadUI: () => syncHeadUI(), toon: () => toon, catalog: () => catalog, refit: () => { if (roxy && roxy.refit) roxy.refit(); }, bareShoes: () => { state.shoeColor = {}; state.solePicked = false; }, still: () => { renderer.render(scene, camera); return renderer.domElement; },
  setMorphRows: (keys, on) => { for (const k of keys) if (SLIDERS[k]) SLIDERS[k].closest('.wb-row').style.display = on ? '' : 'none'; } });      // the Her | Him switch, his sliders, his part of the file
// the heads of the catalogue: the plain one, the cartoony ones, then hers and their mixes
const allHeads = { nth: n => n === 0 ? heads.nth(0) : n <= toon.TOONS.length ? { d: { toon: toon.TOONS[n - 1][0] }, name: toon.TOONS[n - 1][1] } : heads.nth(n - toon.TOONS.length),
  picture: d => d && d.toon ? new URL(`./toon/${d.toon}.webp`, import.meta.url).href : heads.picture(d), isOn: d => d && d.toon ? !!toon.worn && toon.worn.id === d.toon : heads.isOn(d),
  wear: d => d && d.kind === 'toon' ? toon.wear(d.look) : d && d.toon ? toon.wear({ id: d.toon }) : heads.wear(d), exportHead: () => toon.worn ? { kind: 'toon', look: toon.exportToon() } : heads.exportHead() };
catalog = makeCatalog({ him: himPage, gear: () => gear, hats: () => hats, maker: rmake, roxy: rcat, snap: () => ({ c: clothes.snapshot(), rx: Object.assign({}, state.rx), w: roxy.worn() }), unsnap: async (S, slot) => { S = onlySlot(S, slot); clothes.restore(S.c, slot); if (['shoes', 'anklets'].includes(slot)) return; Object.assign(state.rx, S.rx); for (const s of ['bottom', 'top', 'jacket']) if (JSON.stringify(roxy.worn()[s]) !== JSON.stringify(S.w[s])) await roxy.wear(s, S.w[s]); }, schedule, state: () => state, shootNow: k => shootNow(k), swordHeld: () => sword.held(), studioSet: o => studioSet(o), heads: () => allHeads, toon: () => toon, studioGet: () => S && S.get(), studioOpts: () => opts, el, $, clothes, toast, shootBatch: items => shootBatch(items), shootPose: (c, p) => shootPose(c, p), shootBlanks: k => shootBlanks(k), clips: () => CLIPS, pickClip: id => animUI.pick(id), currentClip: () => pose.clip, setSlider, sliders: () => SLIDERS, rebuild: () => rebuild(), getFrame: () => { try { return W; } catch (e) { return null; } } });
catalog.onTab('all');
sword = makeSword({ THREE, body, B, pose });
{ const h = sword.held; sword.held = () => h() || !!(gear && gear.swordInHand()); }   // the sword moves count for the new swords too
{ const host = $('#swordRow'); if (host) pills(host, [['hand', 'In hand'], ['back', 'On the back']], sword.inHand() ? 'hand' : 'back', v => sword.setHand(v === 'hand')); }
fitPieces = makeFitPieces({ THREE, state, body, B, root, morphed, ramp, outlineMat, OUTLINE, soft, styleTree, AW, CLEAR_X,
  getFrame: () => { try { return W; } catch (e) { return null; } }, torsoFit: () => torsoA.fit, outlineOn: () => outlineOn, rebuild: () => rebuild() });
const shortBtn = pills($('#shortToggle'), [['on', 'Short top, high pants']], state.shortTop ? 'on' : null, (v, on) => { state.shortTop = on; paintAtlas(); }, true)[0];
const lookBtns = pills($('#psxToggle'), [['psx', 'PSX'], ['n64', 'N64'], ['clean', 'Clean']], state.texLook, v => { state.texLook = v; paintAtlas(); });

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
  WARD.clear = k => { if (k !== 'pants') tops.clear(); if (k !== 'shirt') bottoms.clear(); };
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
const viewBtns = pills($('#viewToggles'), [['arms', 'Arms down'], ['spin', 'Turntable'], ['outline', 'Outline']], null, (v, on) => {
  if (v === 'arms') pose.relaxed = on;
  if (v === 'spin') spin = on;
  if (v === 'outline') { outlineOn = on; root.traverse(o => { if (o.userData.outline) o.userData.outline.visible = on && o.visible; }); showPanel(); scene.traverse(o => { if (o.userData.isOutline) o.visible = on; }); if (clothes) clothes.vis(); if (roxy) roxy.show(); }
}, true);
viewBtns[0].classList.add('is-on'); viewBtns[2].classList.add('is-on');
// Soft edges (the game kit's look, on by default): the rounded edge catches the sun and a little plastic sheen, on the
// sandals, shoes, belt, head, hair and extras. One shader patch (soft) on their materials, switched by softU.
const softBtn = pills($('#viewToggles'), [['soft', 'Soft edges']], 'soft', (v, on) => { softU.on.value = on ? 1 : 0; state.softEdges = on; }, true)[0];
{ const { look, ACCENTS } = await import('./feel.js');   // the editor's own look: light or dark, and its accent colour
  const host = el('div', { class: 'wb-group' }, el('span', { class: 'g-field-label', textContent: 'Editor colours' })), row = el('div', { class: 'wb-pills' }), acc = el('div', { class: 'wb-looks' });
  host.append(row, acc); $('#playRow').parentNode.append(host);
  const cur = look();
  pills(row, [['light', 'Light'], ['dark', 'Dark']], cur.theme, v => look({ theme: v }));
  const mark = () => { const c = look(); acc.querySelectorAll('.wb-acc').forEach(b => b.classList.toggle('is-on', c.custom ? b.classList.contains('any') : b.dataset.acc === c.accent)); };
  for (const a of ACCENTS) { const b = el('button', { class: 'wb-acc', title: a }); b.dataset.acc = a; b.style.background = `var(--g-${a})`; b.onclick = () => { look({ accent: a, custom: null }); mark(); }; acc.append(b); }
  const any = el('label', { class: 'wb-acc any', title: 'Any colour' }, el('input', { type: 'color', value: cur.custom || '#c2ff3d' }));
  any.firstChild.oninput = e => { look({ custom: e.target.value }); mark(); }; acc.append(any); mark(); }
{ const { sounds } = await import('./feel.js');   // the editor's soft UI sounds (feel.js): on unless turned off here
  const host = el('div', { class: 'wb-group' }, el('span', { class: 'g-field-label', textContent: 'Sounds' })), row = el('div', { class: 'wb-pills' }); host.append(row); $('#playRow').parentNode.append(host);
  pills(row, [['on', 'On'], ['off', 'Off']], sounds.on ? 'on' : 'off', v => sounds.set(v === 'on')); }
{ const host = el('div', { class: 'wb-group' }, el('span', { class: 'g-field-label', textContent: 'Animation frame rate' })); $('#playRow').parentNode.append(host);
  slider(host, 'Stop motion', 5, 60, STOP.fps, v => v >= 60 ? 'Smooth' : v + ' fps', v => { STOP.fps = v; stopLast = null; try { localStorage.setItem('grug.newbody.fps', v); } catch (e) {} }, 'animFps'); }

// ---------- backdrops: plain, the three scenes (scenes/<id>.js) and a chroma key in any colour ----------
const BACKDROPS = [['plain', 'Plain'], ['studio', 'Photo studio'], ['city', 'City centre'], ['park', 'Park trail'], ['beach', 'Beach'], ['dream', 'Dream'], ['chroma', 'Chroma key']];
const DEF_LIGHT = { hemi: [hemi.color.clone(), hemi.groundColor.clone(), hemi.intensity], sun: [sun.color.clone(), sun.intensity, sun.position.clone()], sh: Object.assign({}, sun.shadow.camera) };
let backdrop = null, bdToken = 0;
async function setBackdrop(id, quiet) {
  const tk = ++bdToken; state.backdrop = id; if (play.on) { play.x = play.z = 0; floor.scale.setScalar(id === 'plain' || id === 'chroma' ? 5 : 1); }
  backdropBtns.forEach(b => b.classList.toggle('is-on', b.dataset.id === id));
  $('#chromaRow').hidden = id !== 'chroma';
  if (backdrop) { scene.remove(backdrop.group); try { backdrop.dispose && backdrop.dispose(); } catch (e) {} backdrop = null; }
  // back to the plain room first
  scene.background = new THREE.Color('#EFEFEF'); scene.fog = null; floor.visible = true; sun.castShadow = true;
  hemi.color.copy(DEF_LIGHT.hemi[0]); hemi.groundColor.copy(DEF_LIGHT.hemi[1]); hemi.intensity = DEF_LIGHT.hemi[2];
  sun.color.copy(DEF_LIGHT.sun[0]); sun.intensity = DEF_LIGHT.sun[1]; sun.position.copy(DEF_LIGHT.sun[2]);
  Object.assign(sun.shadow.camera, { left: -1.5, right: 1.5, top: 2.5, bottom: -0.5, far: 500 }); sun.shadow.camera.updateProjectionMatrix();
  camera.far = 60; camera.updateProjectionMatrix();
  if (id === 'plain') return;
  if (id === 'chroma') { scene.background = new THREE.Color(state.chroma); floor.visible = false; return; }
  status('Loading the backdrop…');
  try {
    const mod = await import(`./scenes/${id}.js`);
    if (tk !== bdToken) return;
    const b = mod.build(THREE, { renderer });
    if (tk !== bdToken) { try { b.dispose && b.dispose(); } catch (e) {} return; }
    backdrop = b; scene.add(b.group); floor.visible = false;
    if (b.background !== undefined) scene.background = b.background;
    if (b.fog !== undefined) scene.fog = b.fog;
    const L = b.light || {};
    if (L.sun) { if (L.sun.color) sun.color.set(L.sun.color); if (L.sun.intensity != null) sun.intensity = L.sun.intensity; if (L.sun.dir) sun.position.set(...L.sun.dir).normalize().multiplyScalar(6); }
    if (L.hemi) { if (L.hemi.sky) hemi.color.set(L.hemi.sky); if (L.hemi.ground) hemi.groundColor.set(L.hemi.ground); if (L.hemi.intensity != null) hemi.intensity = L.hemi.intensity; }
    if (L.shadow) { const h = L.shadow; Object.assign(sun.shadow.camera, { left: -h, right: h, top: h, bottom: -h, near: 0.1, far: 40 }); sun.shadow.camera.updateProjectionMatrix(); }
    camera.far = 400; camera.updateProjectionMatrix();
  } catch (e) { console.error(e); if (!quiet) toast('That backdrop did not load'); }
  status('');
}
const backdropBtns = pills($('#backdrops'), BACKDROPS, 'dream', v => setBackdrop(v));

// ---------- pictures of her wearing a piece (the catalogue's tiles) ----------
// Drawn into a render target, never on screen: the backdrop is hidden behind a soft card colour, she stands in the idle's
// first frame facing the camera, and the camera frames just the part the piece is on (all of a sandal, all of a skirt).
const TS = 176; const thumbRT = new THREE.WebGLRenderTarget(TS, TS, { samples: 4 }); thumbRT.texture.colorSpace = THREE.SRGBColorSpace;
const thumbCam = new THREE.PerspectiveCamera(26, 1, 0.02, 60), thumbBg = new THREE.Color('#ecebe7'), blankMat = new THREE.MeshLambertMaterial({ color: '#c9c8cf' });
const _tv = new THREE.Vector3(), wpos = n => B(n).getWorldPosition(new THREE.Vector3());
function shoot(fr) {
  react.shooting = true; try { if (ears) ears.tick(); return shootIn(fr); } finally { react.shooting = false; }
}
function shootIn(fr) {
  const keep = { clip: pose.clip, t: pose.t, custom: pose.custom, playing: pose.playing, yaw0: pose.yaw0, held: pose.held, px: play.x, pz: play.z, bg: scene.background, fog: scene.fog, fl: floor.visible, bd: backdrop && backdrop.group.visible };
  const clip = fr.clip && CLIPS[fr.clip] ? fr.clip : 'idle';
  pose.clip = clip; pose.t = (fr.p || 0) * CLIPS[clip].dur * (fr.p >= 1 ? 0.999 : 1); pose.custom = false; pose.held = null; pose.yaw0 = 0; play.x = play.z = 0;
  for (let i = 0; i < 3; i++) animate();               // the floor and plant solves settle
  root.updateMatrixWorld(true); if (roxy) roxy.legs();
  scene.background = thumbBg; scene.fog = null; floor.visible = true; if (backdrop) backdrop.group.visible = false;
  // what to frame: a centre and a size (metres), and the view's turn and tilt
  const neck = wpos('neck'), hips = wpos('hips'), kneeY = (wpos('lower_leg.L').y + wpos('lower_leg.R').y) / 2, fL = wpos('foot.L'), fR = wpos('foot.R');
  const waist0 = state.shortTop ? 1.10 : 0.875, wk = man.on ? man.waist(waist0) / waist0 : 1, mz = man.on ? man.size() : 1, wide = man.on ? 1 + 0.45 * man.v.build / 100 : 1;     // his waist, his size, how much wider than tall
  const top = neck.y + 0.05 * mz, hemOf = len => wk * Math.max(0.12, waist0 - (0.22 + (len ?? 0.5) * (waist0 - 0.18)));
  let c, size, yaw = 0.5, pitch = 0.1;
  if (fr.kind === 'top') { c = new THREE.Vector3(0, (top + hips.y + 0.1) / 2, 0.02); size = (top - hips.y) * 1.75 * wide; }
  else if (fr.kind === 'dress') { const lo = hemOf(fr.len); c = new THREE.Vector3(0, (top + lo) / 2, 0.02); size = (top - lo) * 1.2 * wide + 0.15; }
  else if (fr.kind === 'skirt') { const lo = hemOf(fr.len); c = new THREE.Vector3(0, (hips.y + 0.25 + lo) / 2, 0.02); size = (hips.y + 0.25 - lo) * 1.25 + 0.12; }
  else if (fr.kind === 'thighs') { c = new THREE.Vector3(0, (hips.y + 0.2 + kneeY) / 2, 0.02); size = (hips.y + 0.2 - kneeY) * 1.35; }
  else if (fr.kind === 'legs') { c = new THREE.Vector3(0, (hips.y + 0.2) / 2, 0.02); size = (hips.y + 0.2) * 1.12; }
  else if (fr.kind === 'feet') { c = new THREE.Vector3((fL.x + fR.x) / 2, 0.09, (fL.z + fR.z) / 2 + 0.05); size = Math.abs(fL.x - fR.x) + 0.42 * mz; pitch = 0.32; yaw = 0.55; }
  else if (fr.kind === 'ankles') { c = new THREE.Vector3((fL.x + fR.x) / 2, 0.11, (fL.z + fR.z) / 2 + 0.03); size = Math.abs(fL.x - fR.x) + 0.3; pitch = 0.25; }
  else if (fr.kind === 'charm' && fr.obj) {   // square on to the charm, whichever way it hangs
    root.updateMatrixWorld(true); if (fr.prep) fr.prep(); c = fr.obj.getWorldPosition(new THREE.Vector3()); size = 0.095; pitch = 0.05;
    const n = new THREE.Vector3(0, 0, 1).applyQuaternion(fr.obj.getWorldQuaternion(new THREE.Quaternion()));
    if (n.x * c.x + n.z * c.z < 0) n.negate(); yaw = Math.atan2(n.x, n.z); pitch = Math.asin(Math.max(-0.6, Math.min(0.6, n.y))); }
  else if (fr.kind === 'gear') { c = fr.at.clone(); size = fr.size; yaw = fr.yaw; pitch = fr.pitch; }
  else if (fr.kind === 'hat') { c = wpos('head'); c.y += fr.up * man.head(); c.z += 0.02; size = fr.size * man.head(); yaw = 0.5; pitch = 0.04; }
  else if (fr.kind === 'crown') { const h = wpos('head'); c = new THREE.Vector3(h.x, h.y + 0.17 * man.head(), h.z + 0.03); size = 0.84 * man.head(); yaw = 0.6; }   // what sits on her head, whole
  else if (fr.kind === 'head') { const h = wpos('head'); c = new THREE.Vector3(h.x, h.y + 0.1 * man.head(), h.z + 0.03); size = 0.62 * man.head(); yaw = 0.45; }
  else if (fr.kind === 'behind') { const h = wpos('head'), lo = wpos('hips'); c = new THREE.Vector3(h.x, h.y * 0.56 + lo.y * 0.44, h.z - 0.05); size = (h.y - lo.y) * 1.55 * Math.max(1, wide * 0.9); yaw = Math.PI - 0.55; pitch = 0.08; }   // back.js
  else if (fr.kind === 'full') {   // the whole of her, wherever the pose put her (a jump, lying down)
    const b = new THREE.Box3(); for (const n of ['head', 'hand.L', 'hand.R', 'foot.L', 'foot.R', 'hips', 'toes.L', 'toes.R']) b.expandByPoint(wpos(n));
    b.expandByScalar(0.18 * mz * wide); b.max.y += 0.15; c = b.getCenter(new THREE.Vector3()); const sz = b.getSize(new THREE.Vector3()); size = Math.max(sz.x, sz.y, sz.z) * 1.05; yaw = 0.6; pitch = 0.12; }
  else { c = new THREE.Vector3(0, (waist0 - 0.06) * wk, 0.05 * mz); size = 0.62 * mz; yaw = 0.7; }
  const d = size / 2 / Math.tan(THREE.MathUtils.degToRad(thumbCam.fov / 2)) * 1.08;
  thumbCam.position.set(c.x + Math.sin(yaw) * Math.cos(pitch) * d, c.y + Math.sin(pitch) * d, c.z + Math.cos(yaw) * Math.cos(pitch) * d); thumbCam.lookAt(c);
  const sunWas = sun.position.clone(); sun.position.set(2.5, 4, 3);
  // a blank: her shape in plain grey with her outline, for a card whose picture hasn't come yet
  const swapped = [], hid = [];
  if (fr.blank) root.traverse(o => { if (!o.isMesh || !o.visible) return; const m = o.material;
    if (m && m.side === THREE.BackSide && m.isMeshBasicMaterial) return;   // the outline shells stay dark
    if (m && m.isMeshBasicMaterial && m.color.getHex() === 0) { o.visible = false; hid.push(o); return; }   // a plain mannequin needs no censor bars
    swapped.push([o, m]); o.material = blankMat; });
  renderer.setRenderTarget(thumbRT); renderer.render(scene, thumbCam);
  for (const [o, m] of swapped) o.material = m; for (const o of hid) o.visible = true;
  const px = new Uint8Array(TS * TS * 4); renderer.readRenderTargetPixels(thumbRT, 0, 0, TS, TS, px); renderer.setRenderTarget(null);
  sun.position.copy(sunWas);
  // put the room back as it was
  Object.assign(pose, { clip: keep.clip, t: keep.t, custom: keep.custom, playing: keep.playing, yaw0: keep.yaw0, held: keep.held }); play.x = keep.px; play.z = keep.pz;
  scene.background = keep.bg; scene.fog = keep.fog; floor.visible = keep.fl; if (backdrop) backdrop.group.visible = keep.bd;
  const cv = el('canvas', { width: TS, height: TS }), cx = cv.getContext('2d'), im = cx.createImageData(TS, TS), row = TS * 4;
  for (let y = 0; y < TS; y++) im.data.set(px.subarray((TS - 1 - y) * row, (TS - y) * row), y * row);   // the render target's rows run bottom up
  cx.putImageData(im, 0, 0);
  return cv.toDataURL('image/webp', 0.8);
}
function shootBatch(items) { if (play.on) return items.map(() => null);
  const it = items[0] || {}, away = { tops: ['top', 'jacket'], bottoms: ['bottom'], dresses: ['top', 'jacket', 'bottom'], anklets: ['bottom'], shoes: [] }[it.cat] || [];
  const out = it.cat === 'gear' ? gear.shootBatch(items, shoot) : it.cat === 'hats' ? hats.shootBatch(items, shoot) : it.cat === 'roxy' ? items.map(i => rcat.shootOne(i, shoot)) : roxy.without(away, () => clothes.catalog.shootBatch(items, shoot)); animate(); return out; }
// an animation's card: her in its key pose (dressed as she is)
// the grey stand-ins for each kind of card (her body, undressed and plain grey), made once when the editor starts
const MODEST = { Hips: -125, Waist: 10, Bust: -30, Belly: -26, Thigh: -85, Calf: -80 };   // a plainer figure for the grey stand-ins
function shootBlanks(kinds) {
  if (play.on) return null;
  const was = {}; for (const k in MODEST) if (SLIDERS[k]) { was[k] = +SLIDERS[k].value; setSlider(k, MODEST[k]); }
  root.updateMatrixWorld(true);
  try { return roxy.without(['top', 'jacket', 'bottom'], () => clothes.catalog.shootBatch(kinds.map(k => ({ cat: 'blank', kind: k })), fr => shoot(fr))); }
  finally { for (const k in was) setSlider(k, was[k]); animate(); }
}
// a picture of her as she is now, framed on one part (the catalogue's "What she has on")
function shootNow(kind) { if (play.on) return null; const u = shoot({ kind }); animate(); return u; }
function shootPose(clip, p) { if (play.on) return null; const u = shoot({ kind: 'full', clip, p }); animate(); return u; }

// ---------- play mode: walk her round the chosen backdrop with the game kit's R6 controls ----------
// As in the kit's character controller: W A S D (or up / down) walk the way the camera faces and she turns to where she
// walks; Space jumps (hold it to keep jumping); right mouse button and drag turns the camera round her, the wheel zooms,
// left / right arrows turn the camera; Shift is shift lock (the mouse is held, the camera sits over her right shoulder and
// she faces where it looks; Shift again lets go); R respawns. Here also: Ctrl (held) runs, K falls over (any move gets
// her up), Esc or Stop leaves. She stays on the floor inside the backdrop's clear area (PLAY_AREA or the backdrop's play).
const HEIGHT = 1.65;   // her height in play mode's sums (3 blocks of the scenes)
const PLAY_AREA = { plain: { r: 6 }, chroma: { r: 6 }, studio: { r: 4.2 }, city: { box: [-7, 7, -7, 7] }, park: { r: 5.5 } };
const keys = new Set(), stick = { x: 0, y: 0 };
const PCAM = { yaw: 0, pitch: 0.25, dist: 4.2, target: 4.2, rmb: false, shift: false, turn: 0 };
let playSaved = null;
const canvasEl = renderer.domElement;
function playStart() {
  play.on = true; play.x = 0; play.z = 0; play.dead = false; play.yaw = pose.yaw0 || 0;
  play.y = play.vy = 0;
  playSaved = { speed: pose.speed, clip: pose.clip, loop: pose.loop, spin, target: controls.target.clone(), cam: camera.position.clone() };
  spin = false; pose.loop = false; pose.custom = false; tc.detach();   // one-shots (jump, death) end instead of looping
  controls.enabled = false;
  PCAM.yaw = play.yaw + Math.PI; PCAM.pitch = 0.25; PCAM.dist = PCAM.target = 4.2 * roomS; PCAM.shift = false;
  if (state.backdrop === 'plain' || state.backdrop === 'chroma') floor.scale.setScalar(5);
  sun.target.position.set(0, 0, 0); scene.add(sun.target);
  playClip('idle'); document.body.classList.add('is-playing'); playBtn.textContent = 'Stop playing';
}
function playStop() {
  play.on = false; keys.clear(); stick.x = stick.y = 0; PCAM.rmb = false; setShiftLock(false);
  play.x = play.z = 0; floor.scale.setScalar(1); sun.target.position.set(0, 0, 0); controls.enabled = true;
  play.y = play.vy = 0;
  if (playSaved) { pose.speed = playSaved.speed; spin = playSaved.spin; pose.loop = playSaved.loop; controls.target.copy(playSaved.target); camera.position.copy(playSaved.cam); animUI.pick(playSaved.clip); }
  document.body.classList.remove('is-playing'); playBtn.textContent = 'Play here';
}
function setShiftLock(on) {
  PCAM.shift = on;
  if (on) { try { const r = canvasEl.requestPointerLock(); if (r && r.catch) r.catch(() => {}); } catch (e) {} }
  else if (document.pointerLockElement === canvasEl) document.exitPointerLock();
}
function playClip(id) { if (pose.clip === id && pose.playing) return; animUI.pick(id); }
const _head = new THREE.Vector3();
function playStep(dt) {
  const f = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0) + stick.y;
  const r = (keys.has('KeyD') ? 1 : 0) - (keys.has('KeyA') ? 1 : 0) + stick.x;
  PCAM.yaw += ((keys.has('ArrowLeft') ? 1 : 0) - (keys.has('ArrowRight') ? 1 : 0)) * 2.4 * dt;
  let ix = r, iy = f; const len = Math.hypot(ix, iy); if (len > 1) { ix /= len; iy /= len; }
  const moving = len > 0.15, running = keys.has('ControlLeft') || keys.has('ControlRight') || Math.hypot(stick.x, stick.y) > 0.92;
  if (play.dead) { if (moving || keys.has('Space')) { play.dead = false; playClip('idle'); } else { followCam(dt); return; } }
  // the kit's numbers, in her size (an R6 is 5 studs tall, she is HEIGHT m): walk 16 studs/s, jump 7.2 studs high, gravity 196.2
  const ST = HEIGHT / 5, G = 196.2 * ST, VJ = Math.sqrt(2 * 196.2 * 7.2) * ST;
  if (keys.has('Space') && play.y <= 0 && play.vy <= 0) { play.vy = VJ; pose.clip = 'air'; pose.t = 0; pose.playing = true; }   // hold Space to keep jumping
  if (play.y > 0 || play.vy > 0) { play.vy -= G * dt; play.y += play.vy * dt; if (play.y <= 0) { play.y = 0; play.vy = 0; } }
  const jumping = play.y > 0 || play.vy > 0;
  // the camera's forward on the floor: it looks from (yaw) towards her
  const fx = -Math.sin(PCAM.yaw), fz = -Math.cos(PCAM.yaw), rx = -fz, rz = fx;
  if (moving) {
    const dx = fx * iy + rx * ix, dz = fz * iy + rz * ix, speed = 16 * ST * (running ? 1.35 : 1) * Math.min(1, len);
    play.x += dx * speed * dt; play.z += dz * speed * dt;
    if (!PCAM.shift) { const want = Math.atan2(dx, dz); let d = want - play.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); play.yaw += d * Math.min(1, dt * 12); }
  }
  if (PCAM.shift) play.yaw = Math.atan2(fx, fz);           // shift lock: she faces where the camera looks
  const A = (backdrop && backdrop.play) || PLAY_AREA[state.backdrop] || PLAY_AREA.plain;   // a backdrop says how big its clear floor is
  if (A.r) { const rr = Math.hypot(play.x, play.z); if (rr > A.r) { play.x *= A.r / rr; play.z *= A.r / rr; } }
  if (A.box) { play.x = Math.max(A.box[0], Math.min(A.box[1], play.x)); play.z = Math.max(A.box[2], Math.min(A.box[3], play.z)); }
  pose.yaw0 = play.yaw;
  const swinging = CLIPS[pose.clip] && CLIPS[pose.clip].sword && pose.playing;   // a swing plays out, then she moves on
  if (!jumping && !swinging) playClip(moving ? (running ? 'run' : 'jog') : 'idle');
  pose.speed = !jumping && moving ? (running ? 1.25 : 1.6) * Math.max(0.5, Math.min(1, len)) : 1;   // her steps keep up with the ground
  followCam(dt);
}
function followCam(dt) {
  PCAM.dist += (PCAM.target - PCAM.dist) * (1 - Math.exp(-14 * dt));
  _head.set(play.x, 1.45, play.z);
  let ox = 0, oz = 0; if (PCAM.shift) { ox = Math.cos(PCAM.yaw) * 0.55; oz = -Math.sin(PCAM.yaw) * 0.55; }   // over her right shoulder
  const cp = Math.cos(PCAM.pitch), dx = Math.sin(PCAM.yaw) * cp, dy = Math.sin(PCAM.pitch), dz = Math.cos(PCAM.yaw) * cp;
  const d = dy < 0 ? Math.min(PCAM.dist, (_head.y - 0.15) / -dy) : PCAM.dist;               // never under the floor
  camera.position.set(_head.x + ox + dx * d, _head.y + dy * d, _head.z + oz + dz * d);
  controls.target.set(_head.x + ox, _head.y, _head.z + oz); camera.lookAt(controls.target);
  const sd = backdrop && backdrop.light && backdrop.light.sun && backdrop.light.sun.dir ? new THREE.Vector3(...backdrop.light.sun.dir) : DEF_LIGHT.sun[2].clone();
  sun.position.copy(sd.normalize().multiplyScalar(6)).add(new THREE.Vector3(play.x, 0, play.z)); sun.target.position.set(play.x, 0, play.z);
}
const turnBy = (dx, dy) => { PCAM.yaw -= dx * 0.0055; PCAM.pitch = Math.max(-1.2, Math.min(1.35, PCAM.pitch + dy * 0.0055)); };
canvasEl.addEventListener('contextmenu', e => { if (play.on) e.preventDefault(); });
canvasEl.addEventListener('mousedown', e => { if (play.on && e.button === 2) PCAM.rmb = true; if (play.on && e.button === 0 && sword.held() && !play.dead) animUI.pick('slash'); });
addEventListener('mouseup', e => { if (e.button === 2) PCAM.rmb = false; });
addEventListener('mousemove', e => { if (!play.on) return; if (PCAM.rmb || (PCAM.shift && document.pointerLockElement === canvasEl)) { if (Math.abs(e.movementX) < 250 && Math.abs(e.movementY) < 250) turnBy(e.movementX, e.movementY); } });
canvasEl.addEventListener('wheel', e => { if (!play.on) return; e.preventDefault(); PCAM.target = Math.max(1.0, Math.min(14, PCAM.target * (e.deltaY > 0 ? 1.18 : 1 / 1.18))); }, { passive: false });
document.addEventListener('pointerlockchange', () => { if (document.pointerLockElement !== canvasEl && PCAM.shift) PCAM.shift = false; });
addEventListener('keydown', e => {
  if (!play.on || e.target.closest && e.target.closest('input, textarea')) return;
  if (e.code === 'Escape') { if (!PCAM.shift) playStop(); return; }
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ControlLeft', 'ControlRight'].includes(e.code)) e.preventDefault();
  if ((e.code === 'ShiftLeft' || e.code === 'ShiftRight') && !e.repeat) { setShiftLock(!PCAM.shift); return; }
  if (e.code === 'KeyR' && !e.repeat) { play.x = play.z = 0; play.dead = false; playClip('idle'); return; }
  if (e.code === 'KeyK' && !e.repeat) { play.dead = true; animUI.pick('death'); }
  if ((e.code === 'KeyF' || e.code === 'KeyG') && !e.repeat && sword.held() && !play.dead) animUI.pick(e.code === 'KeyG' ? 'spin' : 'slash');   // F swings the sword, G spins with it (Shift is the camera lock)
  keys.add(e.code);
});
addEventListener('keyup', e => keys.delete(e.code));
addEventListener('blur', () => keys.clear());
const playBtn = el('button', { class: 'g-btn g-btn--primary g-btn--sm', textContent: 'Play here' });
playBtn.onclick = () => play.on ? playStop() : playStart();
$('#playRow').append(playBtn);
$('#playPill').onclick = () => { if (!play.on) playStart(); };
// touch: a stick on the left of the view, and Jump / Run buttons on the right
{ const pad = el('div', { class: 'wb-stick' }, el('i')), knob = pad.firstChild, btns = el('div', { class: 'wb-playbtns' });
  const jb = el('button', { textContent: 'Jump' }), db = el('button', { textContent: 'Fall' }), xb = el('button', { textContent: 'Stop' });
  jb.onclick = () => { if (!play.dead) { keys.add('Space'); setTimeout(() => keys.delete('Space'), 120); } }; db.onclick = () => { play.dead = true; animUI.pick('death'); }; xb.onclick = playStop;
  // touch: a drag on the view (not on the stick or buttons) turns the camera, as the kit does
  let tid = null, tx = 0, ty = 0;
  canvasEl.addEventListener('pointerdown', e => { if (!play.on || e.pointerType === 'mouse') return; tid = e.pointerId; tx = e.clientX; ty = e.clientY; });
  canvasEl.addEventListener('pointermove', e => { if (e.pointerId !== tid) return; turnBy((e.clientX - tx) * 1.2, (e.clientY - ty) * 1.2); tx = e.clientX; ty = e.clientY; });
  canvasEl.addEventListener('pointerup', e => { if (e.pointerId === tid) tid = null; });
  btns.append(jb, db, xb); $('#view').append(pad, btns);
  let id = null, cx = 0, cy = 0;
  pad.addEventListener('pointerdown', e => { id = e.pointerId; const r = pad.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2; pad.setPointerCapture(id); move(e); });
  const move = e => { if (e.pointerId !== id) return; let x = (e.clientX - cx) / 50, y = (e.clientY - cy) / 50; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } stick.x = x; stick.y = -y; knob.style.transform = `translate(${x * 34}px,${y * 34}px)`; };
  pad.addEventListener('pointermove', move);
  const end = e => { if (e.pointerId !== id) return; id = null; stick.x = stick.y = 0; knob.style.transform = ''; };
  pad.addEventListener('pointerup', end); pad.addEventListener('pointercancel', end); }
backdropBtns.forEach((b, i) => b.dataset.id = BACKDROPS[i][0]);
{ const host = $('#chromaRow');
  swatches(host, [['#00b140', 'Green'], ['#0047bb', 'Blue'], ['#ff00ff', 'Magenta'], ['#ffffff', 'White'], ['#000000', 'Black']], '#00b140', c => { state.chroma = c; pick.value = c; if (state.backdrop === 'chroma') scene.background = new THREE.Color(c); });
  const pick = el('input', { type: 'color', value: state.chroma, title: 'Any colour', class: 'wb-color' });
  pick.oninput = () => { state.chroma = pick.value; host.querySelectorAll('button').forEach(b => b.classList.remove('is-on')); if (state.backdrop === 'chroma') scene.background = new THREE.Color(pick.value); };
  host.append(pick); }
// the animation panel: pick one, play / pause, loop, speed, and a position slider that stops on any frame
const animUI = (() => {
  const host = $('#animUI'), NAMES = [['none', 'Still'], ['idle', 'Idle'], ['walk', 'Walk'], ['jog', 'Jog'], ['run', 'Run'], ['jump', 'Jump'], ['wave', 'Wave'], ['slap', 'Slap'], ['kick', 'Kick'], ['death', 'Death'], ...EXTRA_NAMES];
  const row = el('div', { class: 'wb-pills' }); host.append(row);
  const btns = pills(row, NAMES, pose.clip, v => pick(v));
  const ctl = el('div', { class: 'wb-anim' }); host.append(ctl);
  const play = el('button', { class: 'g-btn g-btn--primary g-btn--sm', id: 'animPlay' });
  const loopB = el('button', { class: 'g-pill g-pill--line is-on', textContent: 'Loop' });
  ctl.append(play, loopB);
  const speed = slider(host, 'Speed', 10, 200, 100, v => (v / 100).toFixed(1) + '×', v => { pose.speed = v / 100; }, 'animSpeed');
  const pos = slider(host, 'Position', 0, 1000, 0, v => Math.round(v / 10) + '%', v => { const c = CLIPS[pose.clip]; if (!c) return; pose.playing = false; pose.t = c.dur * v / 1000; sync(); });
  pos.addEventListener('pointerdown', () => { pose.playing = false; sync(); });
  function sync() { play.innerHTML = pose.playing ? 'Pause' : '<i data-g-icon="play"></i>Play'; if (window.GRUG && GRUG.hydrate) GRUG.hydrate(ctl); }
  function pick(v) { pose.held = null; pose.clip = v; pose.t = 0; pose.playing = v !== 'none'; if (v !== 'none') { pose.custom = false; tc.detach(); }
    btns.forEach((b, i) => b.classList.toggle('is-on', NAMES[i][0] === v)); tick(); sync(); }
  function tick() { const c = CLIPS[pose.clip]; if (!c) return; const f = c.loop ? (pose.t % c.dur) / c.dur : Math.min(1, pose.t / c.dur);
    pos.value = Math.round(f * 1000); pos.nextSibling.textContent = Math.round(f * 100) + '%'; }
  play.onclick = () => { const c = CLIPS[pose.clip]; if (!c) return; if (!pose.playing && !c.loop && pose.t >= c.dur) pose.t = 0; pose.playing = !pose.playing; sync(); };
  loopB.onclick = () => { pose.loop = !pose.loop; loopB.classList.toggle('is-on', pose.loop); };
  sync();
  return { pick, tick, sync };
})();
// ---------- Pose bank: save the pose on screen (a paused frame, a scrubbed frame or a hand-made pose) into a bank, kept in
// this browser; load one back to look at it; Save all to JSON for building new animations from them. Each joint is
// stored as its turn away from the rest pose (x, y, z, w, in the joint's own frame), with her height, tilt and turn.
const POSE_BONES = [...new Set([...ANIM, ...JOINTS])].filter(n => B(n));
const BANK_KEY = 'grug.newbody.poses.v1';
const poseBank = (() => {
  let list = []; try { list = JSON.parse(localStorage.getItem(BANK_KEY) || '[]'); } catch (e) {}
  const host = $('#poseBank'), row = el('div', { class: 'wb-pills' }); host.append(row);
  const saveB = el('button', { class: 'g-btn g-btn--primary g-btn--sm', textContent: 'Save pose' });
  const allB = el('button', { class: 'g-btn g-btn--outline g-btn--sm', textContent: 'Save all to JSON' });
  const loadL = el('label', { class: 'g-btn g-btn--outline g-btn--sm', textContent: 'Load JSON' }), loadI = el('input', { type: 'file', accept: '.json,application/json', hidden: true });
  loadL.append(loadI); row.append(saveB, allB, loadL);
  const det = el('details', { class: 'wb-bank' }), sum = el('summary'), ol = el('ol'); det.append(sum, ol); host.append(det);
  const store = () => { try { localStorage.setItem(BANK_KEY, JSON.stringify(list)); } catch (e) {} };
  const r4 = x => Math.round(x * 10000) / 10000;
  function capture() {
    const q = {}, inv = new THREE.Quaternion(), d = new THREE.Quaternion();
    for (const n of POSE_BONES) { const b = B(n); inv.copy(rest[b.name]).invert(); d.copy(inv).multiply(b.quaternion); q[n] = [r4(d.x), r4(d.y), r4(d.z), r4(d.w)]; }
    const c = CLIPS[pose.clip];
    return { name: 'Pose ' + (list.length + 1), q,
      root: { y: r4(root.position.y), pitch: r4(root.rotation.x), yaw: r4(root.rotation.y - (pose.yaw0 || 0)), back: r4(Math.hypot(root.position.x, root.position.z)), squash: r4(root.scale.y) },
      from: pose.custom ? 'pose mode' : c ? { clip: pose.clip, at: r4(c.loop ? (pose.t % c.dur) / c.dur : Math.min(1, pose.t / c.dur)) } : 'still' };
  }
  function apply(p) {        // show a saved pose: stop the animation and hold the joints there
    animUI.pick('none'); pose.custom = true; animate();
    const d = new THREE.Quaternion();
    for (const n of POSE_BONES) { const v = p.q[n]; if (!v) continue; const b = B(n); d.set(v[0], v[1], v[2], v[3]); b.quaternion.copy(rest[b.name]).multiply(d); }
    pose.held = p.root || null;      // her height and tilt stay as saved
  }
  function draw() {
    sum.textContent = `Saved poses (${list.length})`; ol.textContent = '';
    list.forEach((p, i) => {
      const name = el('input', { class: 'g-input g-input--pill', value: p.name }); name.onchange = () => { p.name = name.value; store(); };
      const look = el('button', { class: 'g-btn g-btn--outline g-btn--sm', textContent: 'Load' }); look.onclick = () => apply(p);
      const del = el('button', { class: 'g-btn g-btn--outline g-btn--sm', textContent: '✕', title: 'Delete' }); del.onclick = () => { list.splice(i, 1); store(); draw(); };
      ol.append(el('li', {}, name, look, del));
    });
  }
  saveB.onclick = () => { list.push(capture()); store(); draw(); toast(`Saved ${list[list.length - 1].name}`); };
  allB.onclick = () => {
    const txt = JSON.stringify({ kind: 'grug-new-body-poses', version: 1, bones: POSE_BONES, note: 'q: each joint as its turn away from the rest pose (T-pose), [x, y, z, w] in the joint frame; root: height (m), tilt and turn (rad)', poses: list }, null, 1);
    const a = el('a', { href: URL.createObjectURL(new Blob([txt], { type: 'application/json' })), download: 'new-body-poses.json' }); document.body.append(a); a.click(); a.remove();
    toast(`Saved new-body-poses.json (${list.length} poses)`);
  };
  loadI.onchange = async () => { const f = loadI.files[0]; if (!f) return;
    try { const o = JSON.parse(await f.text()); if (!Array.isArray(o.poses)) throw new Error('no poses'); list = list.concat(o.poses); store(); draw(); det.open = true; toast(`Loaded ${o.poses.length} poses`); }
    catch (e) { toast('That file has no poses'); } loadI.value = ''; };
  draw();
  return { list: () => list, capture, apply };
})();
pills($('#poseTools'), [['pose', 'Pose mode'], ['reset', 'Reset pose']], null, (v, on) => {
  if (v === 'pose') { poseMode = on; dots.forEach(d => d.visible = on); if (on) { pose.custom = true; animUI.pick('none'); } else tc.detach(); }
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
function studioSet(o) { if (!S) return; Object.assign(pending, o); rebuild();
  if ('hair' in o || 'hairColor' in o || 'head' in o) reactTo('hair'); else if ('eyes' in o || 'brows' in o || 'mouth' in o) reactTo('face'); }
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
    if (Object.keys(p).length) await S.set(p); if (heads) heads.face();
    // the studio builds accessory pieces in the background: wait until every worn piece is built, or the file comes without it
    const GA = W.GrugAcc;
    if (GA && GA.built) for (let i = 0; i < 6; i++) { const w = GA.worn(), bu = GA.built(); if (Object.keys(w).every(k => bu[k])) break; await GA.ready(); await new Promise(r => setTimeout(r, 200)); }
    await waitFace();
    const blob = await W.buildCharacterGLB();
    const raw = blob.arrayBuffer ? await blob.arrayBuffer() : blob;     // made in the frame: copy into this page's own buffer
    const src8 = new Uint8Array(raw.buffer || raw, raw.byteOffset || 0, raw.byteLength), mine = new Uint8Array(src8.length); mine.set(src8);
    const buf = mine.buffer;
    const g = await new Promise((res, rej) => new GLTFLoader().parse(buf, '', res, rej));
    await swapPieces(g.scene); status('');
  } catch (e) { console.error(e); status(''); toast(String(e.message || e).slice(0, 120)); }
  busy = false; if (again) { again = false; rebuild(); }
}
const R6 = new Set(['Head', 'Right Arm', 'Left Arm', 'Right Leg', 'Left Leg', 'Right_Arm', 'Left_Arm', 'Right_Leg', 'Left_Leg', 'RightArm', 'LeftArm', 'RightLeg', 'LeftLeg']);
// the new head and pieces are styled and their shaders compiled off screen first, then swapped in all at once: she never
// shows a half-made look (a white head, a piece popping into place)
const afterHead = [];   // things that wait for the new head (her skin colour on the body, so body and head change together)
async function swapPieces(sc) {
  const head = sc.getObjectByName('Head'), torso = sc.getObjectByName('Torso'), stage = new THREE.Group();
  const own = toon && toon.ready(); if (own && !own.mesh.parent) stage.add(own.mesh);
  if (head) { head.parent.remove(head); head.position.set(0, 0, 0); head.quaternion.identity(); head.scale.set(1, 1, 1); styleTree(head); stage.add(head); lowerEarrings(head); }
  const kids = [];
  if (torso) { torso.updateMatrixWorld(true); for (const c of [...torso.children]) { if (R6.has(c.name) || c.isMesh && c === torso) continue; kids.push(c); } }
  kids.forEach(c => { styleTree(c); stage.add(c); });
  try { if (renderer.compileAsync) await renderer.compileAsync(stage, camera, scene); } catch (e) {}
  headA.fit.clear(); torsoA.fit.clear();
  if (heads) heads.attach(head); const hung = toon && toon.hang(own) || head;   // one of the cartoony heads takes the place of the studio's
  if (hung) headA.fit.add(hung);
  if (gear) gear.attach(hung);
  if (hats) hats.attach(hung);
  if (ears) ears.settle(); if (gear) gear.press();
  kids.forEach(c => torsoA.fit.add(c));
  if (fitPieces) try { fitPieces.attach(torsoA.fit); } catch (e) { console.warn('fit pieces', e); }
  try { sword.attach(torsoA.fit); } catch (e) { console.warn('sword', e); }
  for (const f of afterHead.splice(0)) try { f(); } catch (e) {}
  if (catalog) try { catalog.refreshAll(); } catch (e) {}   // What she has on follows the new pieces
}
// earrings hang below her hair: moved down until their top clears the hair at the sides of her head, but never lower
// than the lower part of the head (long hair: they sit there)
function lowerEarrings(head) {
  const ear = head.getObjectByName('Earrings'); if (!ear) return;
  head.updateMatrixWorld(true);
  const pts = (o, keep) => { const out = []; o.traverse(m => { if (!m.isMesh || !m.geometry.attributes.position) return; const P = m.geometry.attributes.position, st = Math.max(1, Math.floor(P.count / 3000));
    for (let i = 0; i < P.count; i += st) { const v = new THREE.Vector3().fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld); if (keep(v)) out.push(v); } }); return out; };
  // the head block: the studio puts earrings at ear height, the middle of the block, which is 1.2 studs tall at size 1
  // (the head's mesh also holds the hair, so its own box can't tell)
  const eb = new THREE.Box3().setFromObject(ear), hs = (S && S.get && S.get().headSize) || 1.1, half = 0.6 * hs, mid = (eb.min.y + eb.max.y) / 2;
  const eCx = 0, sideX = half * 0.8;
  let hairLow = Infinity;   // the lowest hair at the sides of her head, near the ears
  head.traverse(m => { if (!m.isMesh || /Earrings|Glasses|Headphones/i.test(m.name) || (m.parent && /Earrings|Glasses|Headphones/i.test(m.parent.name))) return;
    for (const v of pts(m, v => Math.abs(v.x - eCx) > sideX && Math.abs(v.x - eCx) < half * 1.6 && Math.abs(v.z) < half * 0.7 && v.y < mid + half)) hairLow = Math.min(hairLow, v.y); });
  const lowest = mid - half * 0.45;                         // the earring's top never below the lower part of the head
  let top = eb.max.y;
  if (hairLow < Infinity && hairLow < top) top = hairLow - half * 0.05;
  top = Math.max(top, lowest);
  const dy = top - eb.max.y; if (dy < 0) ear.position.y += dy / (ear.parent ? ear.parent.getWorldScale(new THREE.Vector3()).y : 1);
}
async function bootStudio() {
  loadStep('Loading her head and hair…', 0.5);
  document.body.append(frame);
  await new Promise(r => frame.addEventListener('load', r, { once: true }));
  W = frame.contentWindow;
  { const raf = W.requestAnimationFrame.bind(W); const held = []; let id = 0, last = 0;       // it is out of sight: while somebody waits for new clothes it stands still, in the background it draws once a second (roxymake.js)
    W.requestAnimationFrame = f => { const w = rmake.working(); if (!w) return raf(f); held.push([++id + 1e8, f]); return id + 1e8; };
    const cancel = W.cancelAnimationFrame.bind(W); W.cancelAnimationFrame = i => { const k = held.findIndex(h => h[0] === i); if (k >= 0) held.splice(k, 1); else cancel(i); };
    setInterval(() => { const w = rmake.working(), t = performance.now(); if (!held.length || w === 2 || (w === 1 && t - last < 1000)) return; last = t; for (const [, f] of held.splice(0)) raf(f); }, 120); }
  const block = function () {}; W.Storage.prototype.setItem = block; W.Storage.prototype.removeItem = block; W.Storage.prototype.clear = block;
  await W.GrugStudio.whenReady; restoreStorage(); S = W.GrugStudio; opts = S.options();
  try { if (S.accessories && S.accessories.clear) await S.accessories.clear(); } catch (e) {}
  heads.install(); buildHeadUI(); buildAccUI();
  studioSet({ skin: state.tone });
  loadStep('Dressing her…', 0.7);
  try { const r = await fetch('./default.json', { cache: 'no-cache' }); if (r.ok) await importLook(await r.json(), true); } catch (e) { console.warn('default.json', e); }
  loadDone();
  setTimeout(() => { react.last = null; react.on = true; }, 2500);   // no reactions to the starting outfit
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
  heads.buildUI($('#headPics'), slider, $('#headShapes'));
  { const box = el('div', { class: 'wb-group' }); $('#headPics').parentNode.before(box); toon.buildUI($('#headPics .wb-heads'), box, slider); }
  const rows = $('#faceRows'), names = (list) => list.map(x => typeof x === 'string' ? x : (x.label || x.name || String(x)));
  HUI.eyes = stepper(rows, 'Eyes', names(opts.eyes), look.eyes || 0, i => studioSet({ eyes: i }));
  HUI.brows = stepper(rows, 'Brows', names(opts.brows), look.brows || 0, i => studioSet({ brows: i }));
  HUI.mouth = stepper(rows, 'Mouth', names(opts.mouths), look.mouth || 0, i => studioSet({ mouth: i }));
  HUI.hair = stepper($('#hairRow'), 'Style', opts.hair, Math.max(0, opts.hair.indexOf(look.hair)), i => studioSet({ hair: opts.hair[i] }));
  const hc = Object.entries(opts.hairColors);
  swatches($('#hairColors'), hc.map(([n, hex]) => [n, n, hex]), null, n => studioSet({ hairColor: n, browColor: n }));
  ears.buildUI($('#earRow'), slider, pills);
  const fit = $('#headFit'), hs = opts.headSize;
  slider(fit, 'Head size', Math.round(hs.min * 100), Math.round(hs.max * 100), Math.round((look.headSize || hs.default) * 100), v => (v / 100).toFixed(2), v => studioSet({ headSize: v / 100 }), 'studioHeadSize');
  slider(fit, 'Scale', 60, 160, 100, v => (v / 100).toFixed(2) + '×', v => { fitH.size = v / 100; applyFit(); }, 'headScale');
  slider(fit, 'Up and down', -40, 40, 0, v => v, v => { fitH.up = v / 100; applyFit(); }, 'headUp');
  slider(fit, 'Forward', -40, 40, 0, v => v, v => { fitH.fwd = v / 100; applyFit(); }, 'headForward');
  $('#randomHead').onclick = async () => { studioSet({ random: true, skin: state.tone }); ears.random(); heads.random(); toon.roll(); setTimeout(syncHeadUI, 400); };
  $('#headWait').hidden = true; $('#headUI').hidden = false;
}
async function buildAccUI() {
  const A = S.accessories; if (!A) { $('#accWait').textContent = 'No extras in this studio.'; return; }
  const KINDS = [['eyewear', 'Glasses'], ['earrings', 'Earrings'], ['necklaces', 'Necklaces'], ['sound', 'Headphones'], ['purses', 'Bags'], ['back', 'Swords']];
  let kind = 'eyewear', page = 0;
  const list = $('#accList');
  const show = async (more) => {
    if (!more) { page = 0; list.innerHTML = ''; } else page++;
    let got = []; try { got = gear.has(kind) ? gear.find(kind, page * 24, 24).items : await A.browse(kind, page); } catch (e) { toast(String(e.message || e).slice(0, 100)); }
    for (const it of got) { const b = el('button', { textContent: it.name, title: it.name });
      b.onclick = async () => { list.querySelectorAll('button').forEach(x => x.classList.toggle('is-on', x === b)); status('Fitting…');
        try { if (gear.has(kind)) await gear.wear(it); else await A.wear(kind, it.n != null ? it.n : it.name); } catch (e) { toast(String(e.message || e).slice(0, 100)); }
        rebuild(); };
      list.append(b); }
  };
  pills($('#accKinds'), KINDS, kind, k => { kind = k; show(false); });
  $('#accMore').onclick = () => show(true);
  $('#accOff').onclick = async () => { try { gear.takeOff(kind); await A.remove(kind); } catch (e) {} list.querySelectorAll('button').forEach(x => x.classList.remove('is-on')); rebuild(); };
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
    sandals: { on: state.footwear === 'sandals', strap: state.strap, sole: state.soleColor },
    footwear: { kind: state.footwear, colors: state.shoeColor, sole: state.solePicked ? state.soleColor : null, bootTop: state.bootTop }, textures: state.texLook, shortTop: state.shortTop, pantsLegs: { tightCalves: state.tightCalves } };
  const hm = himPage.write(); if (hm) look.him = hm;
  const made = clothes && clothes.exportDesign(); if (made) look.made = made;
  const hat = hats && hats.exportHat(); if (hat) look.hat = hat;
  const gr = gear && gear.exportGear(); if (gr) look.gear = gr;
  const er = ears && ears.exportEars(); if (er) look.ears = er;
  const hd = heads && heads.exportHead(); if (hd) look.headShape = hd;
  const tn = toon && toon.exportToon(); if (tn) look.toon = tn;
  const rl = rcat && rcat.exportLook(); if (rl) look.roxy = rl;
  look.view = { backdrop: state.backdrop, chroma: state.chroma, softEdges: state.softEdges };
  if (S) { const g = S.get(); look.studio = Object.fromEntries(STUDIO_KEYS.filter(k => g[k] != null).map(k => [k, g[k]])); if (g.accessories) look.studio.accessories = g.accessories; }
  return look;
}
async function importLook(o, quiet) {
  if (!o || typeof o !== 'object') throw new Error('Not a character file');
  const wasHim = man.on; himPage.read(o.him); if (man.on !== wasHim && catalog && !himPage.busy()) catalog.hold(true);     // no pictures while one turns into the other
  if (o.skin) { state.tone = o.skin; $('#customTone').value = o.skin; skinSw.clear(); document.querySelectorAll('#swatches button').forEach(b => b.classList.toggle('is-on', b.title === o.skin)); }
  if (o.nails) { state.nail = o.nails; $('#customNail').value = o.nails; nailSw.clear(); }
  if (o.toes) setToes(o.toes);
  if (o.sliders) for (const [k, v] of Object.entries(o.sliders)) setSlider(k, v);
  if (o.sandals) { if (o.sandals.strap) { state.strap = o.sandals.strap; strapMat.color.set(o.sandals.strap); } if (o.sandals.sole) { state.soleColor = o.sandals.sole; soleMat.color.set(o.sandals.sole); } }
  if (o.footwear) { Object.assign(state.shoeColor, o.footwear.colors || {}); if (o.footwear.sole) { state.soleColor = o.footwear.sole; state.solePicked = true; } showFootwear(SHOES[o.footwear.kind] || o.footwear.kind === 'sandals' ? o.footwear.kind : 'none'); }
  else if (o.sandals) showSandals(!!o.sandals.on);
  if (o.pantsLegs) { state.tightCalves = !!o.pantsLegs.tightCalves; tightBtn.classList.toggle('is-on', state.tightCalves); flareRow.hidden = state.tightCalves;
    showFlare(); }
  if (typeof o.shortTop === 'boolean') { state.shortTop = o.shortTop; shortBtn.classList.toggle('is-on', o.shortTop); paintAtlas(); }
  const tl = o.textures || (o.psx === false ? 'clean' : null);
  if (['psx', 'n64', 'clean'].includes(tl)) { state.texLook = tl; lookBtns.forEach(b => b.classList.toggle('is-on', b.textContent === tl.toUpperCase() || (tl === 'clean' && b.textContent === 'Clean'))); paintAtlas(); }
  if (o.clothes) { await wardrobeReady; const c = o.clothes;
    if (c.shirtImage) await WARD.own('shirt', c.shirtImage); else WARD.pick('shirt', c.top || null);
    if (c.pantsImage) await WARD.own('pants', c.pantsImage); else WARD.pick('pants', c.bottom || null); }
  if (o.view) { if (o.view.chroma) state.chroma = o.view.chroma; if (typeof o.view.softEdges === 'boolean') { softU.on.value = o.view.softEdges ? 1 : 0; state.softEdges = o.view.softEdges; softBtn.classList.toggle('is-on', o.view.softEdges); }
    if (o.view.backdrop && BACKDROPS.some(b => b[0] === o.view.backdrop)) {
      if (loading.done) setBackdrop(o.view.backdrop, true);
      else { loading.backdrop = o.view.backdrop; backdropBtns.forEach(b => b.classList.toggle('is-on', b.dataset.id === o.view.backdrop)); } } }   // while loading: a plain room, the scene after
  if (o.made && clothes) { try { await clothes.importDesign(o.made); } catch (e) { console.warn('made clothes', e); } }
  if (rcat) try { await rcat.importLook(o.roxy || null); } catch (e) { console.warn('Roxy', e); }
  if (ears) ears.importEars(o.ears);   // a file from before her ears: none
  if (heads) heads.importHead(o.headShape);   // a file from before the head shapes: the studio's own head
  if (toon) await toon.importToon(o.toon);
  if (gear) try { await gear.importGear(o.gear); } catch (e) { console.warn('gear', e); }
  if (hats) try { await hats.importHat(o.hat); } catch (e) { console.warn('hat', e); }
  paintAtlas(); paintFoot();
  if (S) { const st = Object.assign({}, o.studio || {}, { skin: state.tone });
    studioSet(st);            // through the same queue as the sliders, so nothing older lands on top
    while (busy || again || Object.keys(pending).length) await new Promise(r => setTimeout(r, 100));
    syncHeadUI(); }
  else if (o.studio) pendingImport = o;
  if (man.on !== wasHim && !himPage.busy()) { dispatchEvent(new Event('wip:who')); if (catalog) { catalog.swapped(); catalog.hold(false); } }     // a file with the other body: in the picture, and the catalogue shows them
  if (!quiet) toast('Character loaded');
}
let pendingImport = null;
$('#exportBtn').onclick = () => {
  const txt = JSON.stringify(exportLook(), null, 2);
  let copy;
  try { if (navigator.clipboard) copy = navigator.clipboard.writeText(txt); } catch (e) {}
  const a = el('a', { href: URL.createObjectURL(new Blob([txt], { type: 'application/json' })), download: 'new-body-character.json' }); document.body.append(a); a.click(); a.remove();
  const saved = () => toast('Saved new-body-character.json');
  if (copy) copy.then(() => toast('Saved new-body-character.json (and copied it)'), saved);
  else saved();
};
$('#importFile').onchange = async e => { const f = e.target.files[0]; if (!f) return;
  try { await importLook(JSON.parse(await f.text())); } catch (er) { toast('That file is not a character: ' + String(er.message || er).slice(0, 80)); } e.target.value = ''; };

bootStudio().then(() => { if (pendingImport) { const o = pendingImport; pendingImport = null; importLook(o, true); } }).catch(e => { console.error(e); $('#headWait').textContent = 'The head did not load. Try again later.'; }).finally(loadDone);

// ---------- loop ----------
const _wp = new THREE.Vector3();
tally();
status('');
const headScale0 = headA.a.scale.clone();
// the view, the floor and the sun's shadow make room for his size
let roomS = 1, roomC = 1;     // roomC: the camera's part, so his arms fit a narrow view too
function manRoom() { const s = man.on ? Math.max(1, man.height() / 1.95) : 1; const b = Math.max(0, Math.min(3, man.v.build / 33.34)), i = Math.min(2, Math.floor(b)), W = [0.6, 0.86, 1.33, 1.95], half = W[i] + (W[i + 1] - W[i]) * (b - i), c = man.on ? Math.max(s, half * 0.83 / Math.max(0.4, camera.aspect)) : 1;
  if (Math.abs(s - roomS) < 1e-4 && Math.abs(c - roomC) < 1e-4) return; const k = s / roomS, kc = c / roomC; roomS = s; roomC = c;
  Object.assign(sun.shadow.camera, { left: -1.5 * s, right: 1.5 * s, top: 2.5 * s, bottom: -0.5 * s, far: 500 }); sun.shadow.camera.updateProjectionMatrix(); controls.maxDistance = 9 * c;
  if (play.on) return; floor.scale.setScalar(s); const off = camera.position.clone().sub(controls.target).multiplyScalar(kc); controls.target.multiplyScalar(k); camera.position.copy(controls.target).add(off); controls.update(); }
// a backdrop puts the shadow and the floor back to her size: his again
function manSun() { const c = sun.shadow.camera, r = 1.5 * roomS; if (c.right < r - 1e-3) { Object.assign(c, { left: -r, right: r, top: 2.5 * roomS, bottom: -0.5 * roomS }); c.updateProjectionMatrix(); } if (!play.on && floor.scale.x < roomS - 1e-3) floor.scale.setScalar(roomS); }
function manShape() { man.sync(); const c = flareU.flareC.value, x = man.on ? man.legX() : 0; manU.legC.value.copy(man.on ? new THREE.Vector4(x, 0, -x, 0) : c); manRoom(); headA.a.scale.copy(headScale0).multiplyScalar(man.head()); manForms(); stopLast = null;
  if (flat2d && man.on && flat2d.step() !== hisStep) { clearTimeout(stepT); stepT = setTimeout(() => { hisStep = flat2d.step(); paintAtlas(); stopLast = null; }, 200); } }   // his shirt's picture is laid for his size
let hisStep = -9, stepT = 0;
function tally() { $('#stats').textContent = `${bodyParts.reduce((t, m) => t + m.geometry.index.count / 3, 0).toLocaleString()} triangles`; }
function setMan(on) { man.set(on); tally(); state.him = man.on; manShape(); manU.lit.value = man.on ? 0.55 : 0; standDirty = true; stopLast = null; if (samples) samples = null; paintAtlas(); showPanel(); if (clothes && clothes.reapply) clothes.reapply(); }
const clock = new THREE.Clock();
window.__wipUI = { el, $, schedule, studioSet: o => studioSet(o), studioOpts: () => opts, headBusy: () => busy || again || Object.keys(pending).length > 0, SLIDERS, setSlider, slider, pills, setTone, setToes, showFootwear, setBackdrop, play, spinning: () => spin, snap: () => ({ c: clothes.snapshot(), rx: Object.assign({}, state.rx), w: roxy.worn() }),      // for ui.js
  unsnap: async S => { clothes.restore(S.c); Object.assign(state.rx, S.rx); for (const s of ['bottom', 'top', 'jacket']) if (JSON.stringify(roxy.worn()[s]) !== JSON.stringify(S.w[s])) await roxy.wear(s, S.w[s]); paintAtlas(); }, paintFoot, syncHead: () => syncHeadUI() };
window.__wip = { toon: () => toon, gear: () => gear, hats: () => hats, ears: () => ears, heads: () => heads, rmake, get flat2d() { return flat2d; },  roxy, rcat, catalog, THREE, scene, setBackdrop, showPanel, shoot, panel: () => panel, body: () => body, clothes: () => clothes, poseBank: () => poseBank, clips: CLIPS, drape, atlasTex, pose, camera, controls, renderer, setMorph, sandal, setSandals, state, studio: () => S, rebuild, B, exportLook, importLook, bareTemplate,
  render: () => { animate(); root.updateMatrixWorld(true); roxy.legs(); controls.update(); renderer.render(scene, camera); }, react, reactTo, setSlider, shootNow: k => shootNow(k), meshes: () => ({ body, foot, ANKLE, B }) };
Object.assign(window.__wip, { man, setMan, manShape, setShoes: o => clothesCtx.setShoes(o) });
// ---- her frame rate comes first: the catalogue's heavy work (its pictures are drawn by this same renderer) waits in a
// queue and runs one job at a time, only on a frame that had time to spare, and never two frames running. The catalogue
// may fill in slower; she keeps moving smoothly.
const partsSeen = [null, null];
const jobs = []; let jobGap = 0, lastFrame = 0;
function schedule(fn) { return new Promise(res => jobs.push([fn, res, performance.now()])); }
function runJobs(t0) {
  const now = performance.now(), frameGap = now - lastFrame; lastFrame = now;
  if (jobGap > 0) { jobGap--; return; }
  if (!jobs.length || play.on) return;
  if ((frameGap > 26 || now - t0 > 7) && now - jobs[0][2] < 1500) { jobGap = 2; return; }   // she's already behind: wait (but a job never waits past 1.5 s)
  const [fn, res] = jobs.shift(); let out = null;
  try { out = fn(); } catch (e) { console.warn('job', e); }
  res(out); jobGap = 2;                                     // then at least two frames just for her
}
// While Roxy's maker sews, a slow graphics side is shared out: what a frame really costs is measured with a fence, and the
// view then draws only so often that most of the time is left for the maker. On a fast machine nothing changes.
const share = { cost: 0, sync: null, at: 0 };
function mayDraw() {
  const w = rmake.working(), gl = renderer.getContext(), now = performance.now(); if (!w || play.on) { share.sync = null; return true; }
  if (share.sync) { const done = gl.getSyncParameter(share.sync, gl.SYNC_STATUS) === gl.SIGNALED; if (!done && now - share.at < 3000) return false; gl.deleteSync(share.sync); share.sync = null; share.cost = now - share.at; }
  if (share.cost > 34 && now - share.at < share.cost * (w === 2 ? 5 : 2)) return false;
  share.at = now; queueMicrotask(() => { share.sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); }); return true;
}
renderer.setAnimationLoop(() => {
  const t0 = performance.now();
  const dt = Math.min(clock.getDelta(), 0.1);
  if (clothes) clothes.tick(dt);
  if (roxy) { roxy.tick();   // a painted top or pair of pants put on by anything else takes the 3D one's place
    if (state.shirt !== partsSeen[0]) { partsSeen[0] = state.shirt; if (state.shirt && !state.braOnly && roxy.worn().top) roxy.wear('top', null); }
    if (state.pants !== partsSeen[1]) { partsSeen[1] = state.pants; if (state.pants && !state.briefsOnly && roxy.worn().bottom) roxy.wear('bottom', null); } }
  updateLegDrop();
  if (fitPieces) try { fitPieces.tick(dt); } catch (e) {}
  sword.tick(); if (heads) heads.tick(); if (toon) toon.tick(dt); if (hats) hats.tick(); if (ears) ears.tick(); if (gear) gear.tick(dt);
  if (backdrop && backdrop.update) { try { backdrop.update(dt, clock.elapsedTime); } catch (e) {} }
  if (softU.on.value) softU.sun.value.copy(sun.position).normalize().transformDirection(camera.matrixWorldInverse);
  if (spin && !play.on) pose.yaw0 += dt * 0.6;
  if (play.on) playStep(dt);
  if (react.kind) react.t += dt;
  if (react.on) {   // what she has on, compared with last frame: a change gets a reaction
    const rw = roxy ? roxy.worn() : {}, now = [state.shirt, state.pants, state.footwear + (sandal ? sandal.heel + ',' + sandal.platform : ''), (rw.top || {}).id + '|' + (rw.jacket || {}).id, (rw.bottom || {}).id];
    if (react.last) { if (now[0] !== react.last[0] || now[3] !== react.last[3]) reactTo('top'); else if (now[1] !== react.last[1] || now[4] !== react.last[4]) reactTo('pants'); else if (now[2] !== react.last[2]) reactTo('shoes'); }
    react.last = now;
  }
  const c = CLIPS[pose.clip];
  if (c && pose.playing && !pose.custom) {
    pose.t += dt * pose.speed;
    if (!c.loop && pose.t >= c.dur) { if (pose.loop && !c.hold) pose.t = 0; else { pose.t = c.dur; pose.playing = false; animUI.sync(); } }
    animUI.tick();
  }
  animate(); if (roxy) { root.updateMatrixWorld(true); roxy.legs(); }
  if (poseMode) for (const d of dots) { d.userData.bone.getWorldPosition(_wp); d.position.copy(_wp); }
  controls.update(); if (mayDraw()) renderer.render(scene, camera);
  runJobs(t0);
});
