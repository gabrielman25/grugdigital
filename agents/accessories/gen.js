/* ===== Grug Accessory Generator (/agents/accessories/) → window.GrugAccessories =====
   Makes themed sets of accessories (glasses and goggles, earrings, necklaces, headphones, bags, swords) and everything
   an itch.io pack page needs for them: every piece as a .glb, the cover, the GIFs, the screenshots, the upload zips and
   the page's words, in one download (GrugItchMedia.kit, /static/itch-media.js).

   The pieces come from the same engines as the Character Studio's Clothing tab (/character/acc/, read its README),
   fitted to a plain white mannequin: the classic Roblox R6 body with its cylinder head (1.25 studs across and tall,
   rounded at the top and bottom). The owner's call (December 2026): the packs are for Roblox users, so the pieces are
   made for that head, not for the studio's rounded block. A theme is a handful of colours, a few
   metals and (optionally) a family of charms; the engines roll every piece from it, so a set looks like a set.
   The stand-in body the engines fit to is a copy of the one in src/character/accessories.js (field, the ears, the eye
   line): change them together.

     await GrugAccessories.whenReady
     await GrugAccessories.makeSet({ name: 'Deep Sea', theme: 'ocean', count: 12 })     // or theme: { cols: [...], metal: [...], charm }
     GrugAccessories.list()                                                              // [{ i, kind, name }]
     await GrugAccessories.reroll(3) · remove(3) · add('eyewear', { design: {…} }) · design(3) · update(3, {…})
     await GrugAccessories.kit({ free: 3, tags: [...], blurb: '…' })                     // downloads <slug>-itch-kit.zip */
(() => {
'use strict';
const BASE = '/character/acc/', K = 22, KH = 16.5, Y0 = 149.4, HC = [0, 4.625, 0], EYE_Y = 4.8, HS = 1, HR = .625, T = 16, SIZE = 256;
const $ = s => document.querySelector(s);
const KINDS = [['eyewear', 'Glasses and goggles', 'head'], ['necklaces', 'Necklaces', 'body'], ['sound', 'Headphones', 'head'], ['purses', 'Bags', 'body'], ['earrings', 'Earrings', 'head'], ['back', 'Swords', 'body']];
const KIND = Object.fromEntries(KINDS.map(k => [k[0], { word: k[1], frame: k[2] }]));
const ALIAS = { glasses: 'eyewear', goggles: 'eyewear', shades: 'eyewear', necklace: 'necklaces', headphones: 'sound', bag: 'purses', bags: 'purses', purse: 'purses', sword: 'back', swords: 'back', earring: 'earrings' };
const kindOf = k => { const v = ALIAS[String(k).toLowerCase()] || String(k).toLowerCase(); if (!KIND[v]) throw new Error(`Unknown kind "${k}". Kinds: ${KINDS.map(x => x[0]).join(', ')}.`); return v; };
// where the camera looks for each kind: [look-at height, half the picture's height, the turn's first angle]
const CAM = { eyewear: [4.72, 1.02, -.5], earrings: [4.5, .78, -.95], sound: [4.78, 1.12, -.6], necklaces: [4.05, 1.3, -.4], purses: [3.15, 1.75, .35], back: [2.9, 2.5, Math.PI - .6] };
const isHex = c => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c);

/* ---------- the engines ---------- */
const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('could not load ' + src)); document.head.appendChild(s); });
let GE, J, R, scene, dummy, stand;
const ready = (async () => {
  window.GRUG_ASSETS = BASE;
  await script(BASE + 'three.min.js'); if (THREE.ColorManagement) THREE.ColorManagement.enabled = false;
  await script(BASE + 'patterns.js'); await script(BASE + 'eyewear.js'); await script(BASE + 'jewelry.js');
  GE = window.GrugEyewear; J = window.GrugJewelry; await J.ready();
  R = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); R.setSize(SIZE, SIZE, false); R.setClearColor(0, 0);
  scene = new THREE.Scene(); scene.add(new THREE.AmbientLight(0xffffff, 1.65)); const sun = new THREE.DirectionalLight(0xffffff, 1.5); sun.position.set(-.5, .9, 1); scene.add(sun);
  buildDummy(); buildStand();
})();

/* ---------- the mannequin: the classic Roblox R6 body and its cylinder head ---------- */
function roundBox(w, h, d, r, n) {   // a box with rounded edges, as points and corners
  const g = new THREE.BoxGeometry(w, h, d, n, n, n), p = g.attributes.position, v = new THREE.Vector3(), c = new THREE.Vector3(), hx = w/2 - r, hy = h/2 - r, hz = d/2 - r;
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); c.set(Math.max(-hx, Math.min(hx, v.x)), Math.max(-hy, Math.min(hy, v.y)), Math.max(-hz, Math.min(hz, v.z))); v.sub(c); if (v.lengthSq() > 1e-9) v.setLength(r); v.add(c); p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals(); return g;
}
const PARTS = [[-1, 2, -.5, 1, 4, .5], [1, 2, -.5, 2, 4, .5], [-2, 2, -.5, -1, 4, .5], [-1, 0, -.5, 0, 2, .5], [0, 0, -.5, 1, 2, .5]];   // torso, arms, legs
let headGeo;
function buildDummy() {
  dummy = new THREE.Group(); const mat = new THREE.MeshLambertMaterial({ color: 0xf2f2f5 });
  { const b = .2, prof = [[0, 4]], arc = (cx, cy, a0, a1) => { for (let k = 0; k <= 6; k++) { const a = a0 + (a1 - a0)*k/6; prof.push([cx + Math.cos(a)*b, cy + Math.sin(a)*b]); } };
    arc(HR - b, 4 + b, -Math.PI/2, 0); arc(HR - b, 5.25 - b, 0, Math.PI/2); prof.push([0, 5.25]);   // a cylinder with its top and bottom edges rounded
    headGeo = new THREE.LatheGeometry(prof.map(p => new THREE.Vector2(p[0], p[1])), 40); headGeo.computeVertexNormals(); }
  const head = new THREE.Mesh(headGeo, mat); head.position.y = 4; head.scale.setScalar(HS); head.geometry = headGeo.clone().translate(0, -4, 0); dummy.add(head);
  for (const [x0, y0, z0, x1, y1, z1] of PARTS) { const m = new THREE.Mesh(roundBox(x1 - x0 - .02, y1 - y0 - .02, z1 - z0, .06, 3), mat); m.position.set((x0 + x1)/2, (y0 + y1)/2, (z0 + z1)/2); dummy.add(m); }
  scene.add(dummy);
}
// front and back surfaces of the body over a grid (the old avatar's world, cm): see field() in src/character/accessories.js
function field() {   // a blocky torso: 2 studs wide and 1 deep, flat front and back; above its top the same surfaces carry on up
  const in_ = x => Math.abs(x) <= K + .01, F = { front: x => in_(x) ? .5*K : 0, back: x => in_(x) ? -.5*K : 0, halfW: () => K, neckY: Y0 + .7, zc: 0, hz: 11.4 };
  return F;
}
function buildStand() {
  const hg = new THREE.Group(), root = new THREE.Group(); root.add(hg);
  hg.position.set(0, Y0 + (HC[1] - 4)*HS*K, 0); hg.scale.setScalar(HS*K/KH);
  const g = headGeo.clone().translate(-HC[0], -HC[1], -HC[2]).scale(KH, KH, KH), head = new THREE.Mesh(g, new THREE.MeshBasicMaterial()); head.name = 'head'; hg.add(head);
  const earY = (-.625 + 1.25*.38)*KH, sideX = HR*KH;
  for (const sx of [1, -1]) { const e = new THREE.Mesh(new THREE.BoxGeometry(1, 5, 2.4), new THREE.MeshBasicMaterial()); e.name = 'ear'; e.position.set(sx*(sideX + .1), earY, -.6); hg.add(e); }
  const face = new THREE.Mesh(new THREE.BoxGeometry(2, 10, 1), new THREE.MeshBasicMaterial()); face.name = 'face'; face.visible = false; face.position.set(0, (EYE_Y - HC[1])*KH + .6, 0); hg.add(face);
  root.updateMatrixWorld(true);
  const sandy = { object3d: root, n3: { headGroup: hg, headMesh: head, faceMesh: face, hairMesh: null }, __jfield: field(), __ruffle: null };
  const hm = GE.headModel(sandy); hm.skin = hm; stand = { sandy, hm };
}

/* ---------- themes: a handful of colours, a few metals, a family of charms ---------- */
const CHARMS = ['valentines', 'christmas', 'halloween'];
function themeOf(t) {
  if (t == null) t = 'classic';
  if (typeof t === 'string') { const b = J.THEMES[t.toLowerCase()]; if (!b) throw new Error(`Unknown theme "${t}". Built in: ${Object.keys(J.THEMES).join(', ')}. Or pass { cols: ['#…', at least 3], metal: ['#…'], charm: 'valentines' | 'christmas' | 'halloween' | null }.`); return Object.assign({ id: t.toLowerCase() }, b); }
  const cols = (t.cols || t.colors || t.colours || []).filter(isHex); if (cols.length < 3) throw new Error('A theme needs cols: at least three colours as #rrggbb.');
  const metal = (t.metal || t.metals || []).filter(isHex);
  return { id: 'custom', label: String(t.label || t.name || 'Custom'), cols, metal: metal.length ? metal : ['#d4af37', '#c8ccd2'], charm: CHARMS.includes(t.charm) ? t.charm : null };
}
// the jewelry engine picks one of its own themes from the seed: while it rolls, every one of them is ours
function withTheme(Tm, fn) { const keep = {}; for (const k of Object.keys(J.THEMES)) { keep[k] = J.THEMES[k]; J.THEMES[k] = Tm; } try { return fn(); } finally { Object.assign(J.THEMES, keep); } }
function roll(kind, seed, Tm) {
  if (kind !== 'eyewear') { const d = withTheme(Tm, () => J.random(kind, seed, { brand: 'grug' })); return J.validate(kind, d.d || d, 'grug').d; }
  const r = GE.util.rng('theme:' + seed), d = GE.random(seed), pick = () => r.pick(Tm.cols), dark = () => Tm.cols.slice().sort((a, b) => GE.util.lum(a) - GE.util.lum(b))[0];
  d.frame = d.finish === 'metal' ? r.pick(Tm.metal) : pick(); d.frame2 = pick(); d.tint = pick(); d.tint2 = pick(); d.strap = pick(); d.strap2 = pick(); d.gasket = dark(); d.logo = 'none';
  return GE.validate(d).d;
}
const nameOf = (kind, d, seed) => { try { return kind === 'eyewear' ? GE.nameFor(d, seed) : J.nameFor(kind, d, seed); } catch (e) { return KIND[kind].word; } };

/* ---------- one piece: built, baked to one mesh and one picture, put on the mannequin ---------- */
const items = []; let setInfo = { name: 'Accessory set', theme: null, seed: 'set' };
function make(kind, seed, d, name, nFrames) {
  let b; if (kind === 'eyewear') b = GE.build(d, stand.hm, { seed }); else { J.init({ sandy: stand.sandy, hm: stand.hm, env: null }); b = J.build(kind, d); }
  const frame = kind === 'eyewear' || b.frame === 'head' ? 'head' : 'body', grp = GE.bakeSingle(b.root, 1024), src = grp.children.find(o => o.isMesh); if (!src) throw new Error('nothing to show for that design');
  const g = src.geometry, P = g.attributes.position;
  // into the studio's units (studs), where the mannequin stands: feet at the origin, facing +z
  for (let i = 0; i < P.count; i++) { let x = P.getX(i), y = P.getY(i), z = P.getZ(i);
    if (frame === 'head') { x = (HC[0] + x/KH)*HS; y = 4 + (HC[1] + y/KH - 4)*HS; z = (HC[2] + z/KH)*HS; } else { x /= K; y = 4 + (y - Y0)/K; z /= K; }
    P.setXYZ(i, x, y, z); }
  P.needsUpdate = true; g.computeBoundingBox();
  const m = src.material, mesh = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: m.map, side: THREE.DoubleSide, transparent: !!m.transparent, alphaTest: m.alphaTest || 0 }));
  const it = { kind, seed, d, name: name || nameOf(kind, d, seed), frame, mesh, canvas: m.map.userData.canvas, blend: !!m.transparent, mask: m.alphaTest > 0, tris: g.index.count/3, frames: null };
  try { b.dispose && b.dispose(); } catch (e) {}
  it.frames = turn(it, nFrames); return it;
}
let showDummy = true;   // mannequin(false): the turns show the piece alone (the Blind Box game's shelf and silhouettes)
function turn(it, n) {   // one turn of the mannequin wearing it, on a clear background (n: how many of the T pictures, from the first)
  const [ly, half, yaw0] = CAM[it.kind], cam = new THREE.OrthographicCamera(-half, half, half, -half, .1, 60), out = [];
  dummy.visible = showDummy; scene.add(it.mesh);
  for (let f = 0; f < (n || T); f++) { const a = yaw0 + f/T*Math.PI*2; cam.position.set(Math.sin(-a)*20, ly + 3.2, Math.cos(a)*20); cam.lookAt(0, ly, 0); R.render(scene, cam);
    const c = document.createElement('canvas'); c.width = c.height = SIZE; c.getContext('2d').drawImage(R.domElement, 0, 0); out.push(c); }
  scene.remove(it.mesh); dummy.visible = true; return out;
}
function dropItem(it) { try { it.mesh.geometry.dispose(); it.mesh.material.map.dispose(); it.mesh.material.dispose(); } catch (e) {} }

/* ---------- the .glb of a piece: one mesh, one picture, in studs, placed where the studio's own character .glb has it ----------
   (about the HumanoidRootPart, 3 studs up, facing -Z as Roblox does), so it drops straight onto a studio character. */
async function glb(it) {
  const g = it.mesh.geometry, P0 = g.attributes.position.array, N0 = g.attributes.normal.array, U0 = g.attributes.uv.array, n = P0.length/3, P = new Float32Array(n*3), N = new Float32Array(n*3), U = new Float32Array(n*2), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (let i = 0; i < n; i++) { const q = [-P0[i*3], P0[i*3 + 1] - 3, -P0[i*3 + 2]]; P.set(q, i*3); N.set([-N0[i*3], N0[i*3 + 1], -N0[i*3 + 2]], i*3); U[i*2] = U0[i*2]; U[i*2 + 1] = 1 - U0[i*2 + 1]; for (let c = 0; c < 3; c++) { lo[c] = Math.min(lo[c], q[c]); hi[c] = Math.max(hi[c], q[c]); } }
  const I = Uint32Array.from(g.index.array), png = await GrugItchMedia.png(it.canvas), chunks = [], views = []; let len = 0;
  const view = (a, target) => { const b = new Uint8Array(a.buffer, a.byteOffset, a.byteLength), pad = (4 - len % 4) % 4; if (pad) { chunks.push(new Uint8Array(pad)); len += pad; } views.push(Object.assign({ buffer: 0, byteOffset: len, byteLength: b.byteLength }, target ? { target } : {})); chunks.push(b); len += b.byteLength; return views.length - 1; };
  const j = { asset: { version: '2.0', generator: 'Grug Accessory Generator', extras: { units: '1 unit = 1 stud. Placed for a classic Roblox R6 character (cylinder head 1.25 studs across): the origin is its HumanoidRootPart (3 studs up), it faces -Z.', wornOn: it.frame === 'head' ? 'Head' : 'Torso', kind: it.kind } },
    scene: 0, scenes: [{ nodes: [0] }], nodes: [{ name: it.name, mesh: 0 }],
    meshes: [{ name: it.name, primitives: [{ attributes: { POSITION: 0, NORMAL: 1, TEXCOORD_0: 2 }, indices: 3, material: 0 }] }],
    accessors: [{ bufferView: view(P, 34962), componentType: 5126, count: n, type: 'VEC3', min: lo, max: hi }, { bufferView: view(N, 34962), componentType: 5126, count: n, type: 'VEC3' }, { bufferView: view(U, 34962), componentType: 5126, count: n, type: 'VEC2' }, { bufferView: view(I, 34963), componentType: 5125, count: I.length, type: 'SCALAR' }],
    images: [{ bufferView: view(png), mimeType: 'image/png' }], samplers: [{ magFilter: 9729, minFilter: 9729, wrapS: 33071, wrapT: 33071 }], textures: [{ source: 0, sampler: 0 }],
    materials: [Object.assign({ name: it.name, doubleSided: true, pbrMetallicRoughness: { baseColorTexture: { index: 0 }, metallicFactor: 0, roughnessFactor: .6 } }, it.blend ? { alphaMode: 'BLEND' } : it.mask ? { alphaMode: 'MASK', alphaCutoff: .4 } : {})],
    bufferViews: views, buffers: [{ byteLength: len }] };
  const js = new TextEncoder().encode(JSON.stringify(j)), jp = (4 - js.length % 4) % 4, bp = (4 - len % 4) % 4, total = 28 + js.length + jp + len + bp, out = new Uint8Array(total), dv = new DataView(out.buffer);
  dv.setUint32(0, 0x46546C67, true); dv.setUint32(4, 2, true); dv.setUint32(8, total, true); dv.setUint32(12, js.length + jp, true); dv.setUint32(16, 0x4E4F534A, true); out.set(js, 20); out.fill(32, 20 + js.length, 20 + js.length + jp);
  let o = 20 + js.length + jp; dv.setUint32(o, len + bp, true); dv.setUint32(o + 4, 0x004E4942, true); o += 8; for (const c of chunks) { out.set(c, o); o += c.byteLength; } return out;
}

/* ---------- one piece on its own, for games (the Blind Box Simulator, /arcade/blind-box/): rolled from a seed and a
   theme, never added to the set on the page. Gives its mesh (in studs, as the .glb has it: facing -Z, its uv's v from the
   top of the picture), its picture (the baked texture), and one picture of it turned three quarters, without the mannequin.
     await GrugAccessories.piece({ kind: 'sound', theme: { cols, metal, charm }, seed: 'abc', design: { top: 'cat' } })
     → { kind, name, seed, design, P, N, T, I, texture: canvas, thumb: canvas, blend } */
async function piece(o) {
  await ready; o = o || {}; const Tm = themeOf(o.theme), kind = kindOf(o.kind || 'eyewear'), seed = String(o.seed == null ? Math.random() : o.seed), keep = showDummy;
  showDummy = false; let it;
  let d = roll(kind, seed, Tm);
  if (o.design) { const m = Object.assign(d, o.design); d = kind === 'eyewear' ? GE.validate(m).d : J.validate(kind, m, 'grug').d; }   // o.design: keys to set after the roll (a shape, a pattern…)
  try { it = make(kind, seed, d, o.name, 1); } finally { showDummy = keep; }
  const g = it.mesh.geometry, P0 = g.attributes.position.array, N0 = g.attributes.normal.array, U0 = g.attributes.uv.array, n = P0.length / 3;
  const P = new Float32Array(n * 3), N = new Float32Array(n * 3), T2 = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) { P[i*3] = -P0[i*3]; P[i*3 + 1] = P0[i*3 + 1] - 3; P[i*3 + 2] = -P0[i*3 + 2]; N[i*3] = -N0[i*3]; N[i*3 + 1] = N0[i*3 + 1]; N[i*3 + 2] = -N0[i*3 + 2]; T2[i*2] = U0[i*2]; T2[i*2 + 1] = 1 - U0[i*2 + 1]; }
  const out = { kind, name: it.name, seed, design: it.d, P, N, T: T2, I: Uint32Array.from(g.index.array), texture: it.canvas, thumb: it.frames[0], blend: it.blend };
  try { it.mesh.geometry.dispose(); it.mesh.material.dispose(); } catch (e) {}
  return out;
}

/* ---------- the set ---------- */
const list = () => items.map((it, i) => ({ i, kind: it.kind, name: it.name, triangles: it.tris }));
const tick = () => new Promise(r => setTimeout(r, 0));
async function makeSet(o) {
  await ready; o = o || {};
  const Tm = themeOf(o.theme), count = Math.max(1, Math.min(48, o.count | 0 || 12)), kinds = (o.kinds && o.kinds.length ? o.kinds : KINDS.map(k => k[0])).map(kindOf), name = String(o.name || Tm.label + ' accessories').slice(0, 60), seed = String(o.seed || name);
  items.splice(0).forEach(dropItem); setInfo = { name, theme: Tm, seed }; say('Making ' + count + '…'); draw();
  for (let n = 0, tries = 0; items.length < count && tries < count*3; n++, tries++) { const kind = kinds[n % kinds.length], s = seed + '-' + n;
    try { const d = roll(kind, s, Tm); if (items.some(x => x.kind === kind && JSON.stringify(x.d) === JSON.stringify(d))) continue; items.push(make(kind, s, d)); } catch (e) { console.warn('skipped', kind, s, e); }
    draw(); await tick(); }
  say(''); return { name, theme: Tm.id, items: list() };
}
async function add(kind, what) {
  await ready; kind = kindOf(kind); what = what || {}; const Tm = setInfo.theme || themeOf('classic'), seed = String(what.seed || setInfo.seed + '-add-' + Date.now().toString(36));
  const d = what.design ? (kind === 'eyewear' ? GE.validate(Object.assign(GE.DEF(), what.design)).d : J.validate(kind, Object.assign(J.DEF(kind), what.design), 'grug').d) : roll(kind, seed, Tm);
  items.push(make(kind, seed, d, what.name)); draw(); return list()[items.length - 1];
}
async function reroll(i) { await ready; const it = items[i]; if (!it) throw new Error('No piece ' + i + '.'); const seed = it.seed + '~', n = make(it.kind, seed, roll(it.kind, seed, setInfo.theme || themeOf('classic'))); dropItem(it); items[i] = n; draw(); return list()[i]; }
async function update(i, design, name) { await ready; const it = items[i]; if (!it) throw new Error('No piece ' + i + '.'); const d = Object.assign({}, it.d, design), v = it.kind === 'eyewear' ? GE.validate(d).d : J.validate(it.kind, d, 'grug').d, n = make(it.kind, it.seed, v, name || it.name); dropItem(it); items[i] = n; draw(); return list()[i]; }
function remove(i) { const it = items.splice(i, 1)[0]; if (it) dropItem(it); draw(); return list(); }
function move(i, to) { const it = items.splice(i, 1)[0]; if (it) items.splice(Math.max(0, Math.min(items.length, to | 0)), 0, it); draw(); return list(); }   // the first six are the cover
function rename(i, name) { if (i == null) { setInfo.name = String(name).slice(0, 60); draw(); return setInfo.name; } items[i].name = String(name).slice(0, 60); draw(); return list()[i]; }
const fileOf = (it, i) => String(i + 1).padStart(2, '0') + '-' + GrugItchMedia.slug(it.name) + '.glb';
async function files() { await ready; const out = []; for (let i = 0; i < items.length; i++) out.push({ name: fileOf(items[i], i), data: await glb(items[i]) }); return out; }
async function kit(o) {
  await ready; o = o || {}; if (!items.length) throw new Error('Make a set first: await GrugAccessories.makeSet({ name, theme, count }).');
  say('Making the pack…'); await tick();
  const models = await files(), kinds = [...new Set(items.map(it => KIND[it.kind].word.toLowerCase()))];
  const readme = `${setInfo.name}\n${items.length} accessories as .glb files, by Grug Digital (https://grugdigital.com).\n\nEach file is one mesh with one texture. 1 unit = 1 stud. Every piece is made for the classic Roblox R6\ncharacter: the cylinder head (1.25 studs across and tall) and the 2 x 2 x 1 torso. The origin is the character's\nHumanoidRootPart, 3 studs up, facing -Z. Put a piece at the character's root and parent it to the Head or the Torso\n(extras.wornOn in each file says which).\n\nUse them in your own games, free or sold. Don't resell the files on their own.\n\n${items.map((it, i) => fileOf(it, i) + '  ' + it.name + ' (' + (it.frame === 'head' ? 'Head' : 'Torso') + ')').join('\n')}\n`;
  const k = await GrugItchMedia.kit({ title: o.title || setInfo.name, slug: o.slug, what: 'accessories', items: items.map(it => ({ name: it.name, frames: it.frames })), models, extra: [{ name: 'README.txt', data: readme }], free: o.free,
    price: o.price, tags: o.tags || ['accessories', 'roblox', 'r6', 'low-poly', '3d', 'characters', 'asset-pack'],
    blurb: o.blurb || `${items.length} ${setInfo.theme && setInfo.theme.id !== 'custom' ? setInfo.theme.label.toLowerCase() + ' ' : ''}accessories for Roblox-style characters: ${kinds.join(', ')}. Each one is a single mesh with a single texture, sized in studs and made for the classic R6 cylinder head and torso, so it drops straight on.`,
    bullets: o.bullets || [`${items.length} accessories as .glb files (${kinds.join(', ')})`, 'One mesh and one texture each, under 4,000 triangles', 'Made for the classic Roblox R6 head and torso: no fitting to do', 'Use them in your own games, free or sold'] });
  if (o.download !== false) k.download(); say(''); lastKit = k; return { file: k.slug + '-itch-kit.zip', downloaded: o.download !== false, files: k.list };
}
let lastKit = null;

/* ---------- the page ---------- */
const say = m => { const e = $('#msg'); if (e) e.textContent = m; };
let spin = 0;
function draw() {
  const g = $('#grid'); if (!g) return; $('#setName').textContent = setInfo.name; $('#count').textContent = items.length ? items.length + ' pieces' : '';
  while (g.children.length > items.length) g.lastChild.remove();
  items.forEach((it, i) => { let c = g.children[i]; if (!c) { c = document.createElement('figure'); c.innerHTML = '<canvas width="192" height="192"></canvas><figcaption></figcaption><button type="button" title="Another one">↻</button><button type="button" title="Take out">✕</button>'; g.appendChild(c);
      c.children[2].onclick = () => reroll([...g.children].indexOf(c)); c.children[3].onclick = () => remove([...g.children].indexOf(c)); }
    c.style.background = GrugItchMedia.VIBRANT[i % GrugItchMedia.VIBRANT.length]; c.children[1].textContent = it.name; c._it = it; });
  $('#kit').disabled = !items.length;
}
setInterval(() => { spin++; document.querySelectorAll('#grid figure').forEach(c => { const it = c._it; if (!it || !it.frames) return; const x = c.firstChild.getContext('2d'); x.clearRect(0, 0, 192, 192); x.drawImage(it.frames[spin % T], 0, 0, 192, 192); }); }, 110);
ready.then(() => {
  const sel = $('#theme'); if (sel) { Object.keys(J.THEMES).forEach(k => { const o = document.createElement('option'); o.value = k; o.textContent = J.THEMES[k].label; sel.appendChild(o); }); sel.value = 'classic'; }
  const go = $('#make'); if (go) go.onclick = () => makeSet({ theme: sel.value, count: +$('#n').value || 12, name: $('#nameIn').value.trim() || undefined, seed: ($('#nameIn').value.trim() || sel.value) + '-' + Math.random().toString(36).slice(2, 6) }).catch(e => say(e.message));
  const kb = $('#kit'); if (kb) kb.onclick = () => kit().catch(e => say(e.message));
  document.body.classList.add('ready'); say('');
}).catch(e => { console.error(e); say("Couldn't load. Try again in a moment."); });

window.GrugAccessories = { whenReady: ready, kinds: KINDS.map(k => ({ kind: k[0], what: k[1], wornOn: k[2] })), themes: () => Object.fromEntries(Object.keys(J.THEMES).map(k => [k, { label: J.THEMES[k].label, cols: J.THEMES[k].cols, metal: J.THEMES[k].metal, charm: J.THEMES[k].charm }])),
  makeSet, list, add, reroll, update, remove, rename, move, piece, mannequin: on => (showDummy = on !== false), clear: () => { items.splice(0).forEach(dropItem); draw(); return []; },
  design: i => JSON.parse(JSON.stringify(items[i].d)), shot: (i, f) => items[i].frames[(f | 0) % T].toDataURL('image/png'), files, kit, lastKit: () => lastKit,
  help: () => 'Grug Accessory Generator. Guide: ' + location.origin + '/agents/accessories/claude.md\n1. await GrugAccessories.makeSet({ name, theme, count, kinds? })   theme: ' + Object.keys(J ? J.THEMES : {}).join(', ') + ', or { cols: [hex × 3+], metal: [hex], charm }\n2. Screenshot the page and look. reroll(i) · remove(i) · add(kind, { design? }) · design(i) / update(i, { … }) · rename(i, name) · move(i, to)\n3. await GrugAccessories.kit({ free: 3, tags, blurb }) downloads <slug>-itch-kit.zip: media/ (cover.gif, cover.png, all.gif, screenshots), upload/ (full and free zips of .glb files), page.md' };
})();
