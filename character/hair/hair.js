/* Grug Hair Studio (/character/hair/): the next hair editor.

   The player's own head (shape, size, skin and face, from the outfit they play as) and a duplicate of that head, pushed
   out a little, as the hair's base. The base is cut to a hairline drawn with a vector editor on a top-down map of the head
   (crown in the middle, the face at the bottom). Tufts are flat cards, each cut to a vector shape (spikes, leaves, locks,
   forks...) drawn in the same editor, then rooted on the head and bent, drooped, twisted and cupped into place.

   The design is saved in this browser (localStorage 'grug.hair2.v1'); window.GrugHair is a small API for tests and, later,
   for the Avatar Studio. See src/hair/README.md. */
(() => {
'use strict';

/* ---------- small helpers ---------- */
const $ = s => document.querySelector(s);
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const sm = (a, b, x) => { const t = clamp((x - a)/(b - a), 0, 1); return t*t*(3 - 2*t); };
const mix = (a, b, t) => a + (b - a)*t;
const DEG = Math.PI/180;
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const cnv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const clone = o => JSON.parse(JSON.stringify(o));
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function rng(seed){ let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0)/4294967296; }; }

/* ---------- the head: the same shapes as the Avatar Studio (only the part below the top's rounded edge changes) ---------- */
const H0 = 4, H1 = 5.25, HR = 0.65, HB = 0.32, HRC = HR - HB, YB = H1 - HB;
const HEADS = [
  { name: 'Classic' },
  { name: 'Round',   f: u => { const k = 1 - .30*Math.pow(1 - u, 2.2) + .04*Math.sin(Math.PI*u); return [k, k]; } },
  { name: 'Egg',     f: u => { const k = 1 - .27*Math.pow(1 - u, 1.2); return [k, k]; } },
  { name: 'Heart',   f: u => [1 - .42*Math.pow(1 - u, 1.3) + .05*Math.sin(Math.PI*u), 1 - .24*Math.pow(1 - u, 1.3)] },
  { name: 'Square',  sq: 1, f: u => [1, 1] },
  { name: 'Chubby',  f: u => { const g = Math.exp(-Math.pow((u - .32)/.3, 2)); return [1 + .1*g, 1 + .05*g]; } },
  { name: 'Slim',    f: u => [1 - .14*Math.pow(1 - u, .7), 1 - .03*Math.pow(1 - u, .7)] },
  { name: 'Pear',    f: u => [1 + .09*Math.pow(1 - u, 1.1), 1 + .04*Math.pow(1 - u, 1.1)] },
  { name: 'Diamond', f: u => [1 + .07*Math.exp(-Math.pow((u - .6)/.22, 2)) - .36*Math.pow(1 - u, 1.6), 1 - .15*Math.pow(1 - u, 1.6)] },
  { name: 'Chin',    f: u => { const k = 1 - .5*Math.pow(1 - u, 3); return [k, 1 - .3*Math.pow(1 - u, 3)]; } },
  { name: 'Bell',    f: u => { const k = 1 + .08*Math.pow(1 - u, 2.4) - .08*Math.sin(Math.PI*u); return [k, 1 - .03*Math.sin(Math.PI*u)]; } },
  { name: 'Jaw',     sq: .6, f: u => [1 + .05*Math.pow(1 - u, 1.5), 1] },
];
const LOOK = { head: 0, headSize: 1.1, skin: '#eab892', hairColor: '#7a4b2a', eyes: 0, brows: 0, mouth: 0, browColor: '#2a1d18' };

/* x and z scale of the chosen shape at angle th (0 = the face, +x = the head's left, our right) and height y */
function shapeAt(th, y){
  const S = HEADS[LOOK.head]; if (!S || !S.f || y >= YB) return [1, 1];
  const u = clamp((y - H0)/(YB - H0), 0, 1), w = 1 - sm(.8, 1, u); let [kx, kz] = S.f(u);
  kx = 1 + (kx - 1)*w; kz = 1 + (kz - 1)*w;
  if (S.sq){ const c = Math.max(Math.abs(Math.sin(th)), Math.abs(Math.cos(th))), s = Math.pow(1/c, .5)/1.1; kx *= 1 + w*S.sq*(s - 1); kz *= 1 + w*S.sq*(s - 1); }
  return [kx, kz];
}
/* the classic head's profile, crown to chin-bottom, by arc length: a softly domed top, a rounded rim, straight sides, a rounded bottom */
const PROF = (() => {
  const RB = HR - HB, pts = [];
  for (let k = 0; k <= 12; k++){ const r = RB*k/12; pts.push([r, H1 + .02*(1 - (r/RB)*(r/RB))]); }
  for (let k = 1; k <= 18; k++){ const a = Math.PI/2*(1 - k/18); pts.push([RB + HB*Math.cos(a), YB + HB*Math.sin(a)]); }
  const mapEnd0 = pts.length;
  for (let k = 1; k <= 12; k++) pts.push([HR, YB - (YB - H0 - HB)*k/12]);
  for (let k = 1; k <= 18; k++){ const a = -Math.PI/2*k/18; pts.push([RB + HB*Math.cos(a), H0 + HB + HB*Math.sin(a)]); }
  const mapEnd = pts.length - 1;
  for (let k = 1; k <= 12; k++){ const r = RB*(1 - k/12); pts.push([r, H0 - .02*(1 - (r/RB)*(r/RB))]); }
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i-1] + Math.hypot(pts[i][0] - pts[i-1][0], pts[i][1] - pts[i-1][1]));
  const at = s => { s = clamp(s, 0, L[L.length - 1]); let lo = 0, hi = L.length - 1; while (hi - lo > 1){ const m = (lo + hi) >> 1; if (L[m] <= s) lo = m; else hi = m; }
    const t = (s - L[lo])/((L[hi] - L[lo]) || 1); return [mix(pts[lo][0], pts[hi][0], t), mix(pts[lo][1], pts[hi][1], t)]; };
  return { at, LMAP: L[mapEnd], LALL: L[L.length - 1], rimT: L[12 + 18]/L[mapEnd], _e0: mapEnd0 };
})();
/* a point on the player's head: th round the head, t down the hair map (0 = crown, 1 = the bottom of the head's side) */
function headPoint(th, t){ const [r, y] = PROF.at(t*PROF.LMAP), [kx, kz] = shapeAt(th, y); return [Math.sin(th)*r*kx, y, Math.cos(th)*r*kz]; }
const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross3 = (a, b) => [a[1]*b[2] - a[2]*b[1], a[2]*b[0] - a[0]*b[2], a[0]*b[1] - a[1]*b[0]];
const norm3 = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0]/l, a[1]/l, a[2]/l]; };
function headNormal(th, t){
  if (t < .004) return [0, 1, 0];
  const e = 1e-3, tt = Math.max(t, .02), a = Math.max(0, tt - e);
  const dt = sub3(headPoint(th, tt + e), headPoint(th, a)), dth = sub3(headPoint(th + e, tt), headPoint(th - e, tt));
  return norm3(cross3(dt, dth));
}
/* the head's real radius in direction th at height y (for keeping cards out of it) */
function headRadAt(th, y){
  const r = y < H0 + HB ? HRC + Math.sqrt(Math.max(0, HB*HB - (H0 + HB - y)*(H0 + HB - y))) : HR, [kx, kz] = shapeAt(th, y);
  return r*Math.hypot(Math.sin(th)*kx, Math.cos(th)*kz);
}

/* ---------- the face: the studio's hand-drawn sheets, composed the same way ---------- */
const FP = window.GRUG_FP, TILES = { brow: [], eye: [], mouth: [] };
const facesReady = Promise.all([['brow', 'brows'], ['eye', 'eyes'], ['mouth', 'mouths']].map(([part, k]) => new Promise(res => {
  if (!FP){ res(); return; }
  const im = new Image(); im.onload = () => { for (let i = 0; i < FP.meta[k]; i++) TILES[part].push({ c: im, sx: (i % FP.meta.cols)*FP.meta.tile, sy: Math.floor(i/FP.meta.cols)*FP.meta.tile }); res(); };
  im.onerror = res; im.src = FP.src[k]; })));
const FB = { brow: { y: 58, gap: 80, d: 176, pair: 1 }, eye: { y: 106, gap: 78, d: 184, pair: 1 }, mouth: { y: 192, d: 200 } };
const faceC = cnv(600, 488), tintC = cnv(160, 160), strip = cnv(1024, 328); strip.getContext('2d', { willReadFrequently: true });
function composeFace(blink){
  const x = faceC.getContext('2d'); x.clearRect(0, 0, 600, 488);
  for (const part of ['mouth', 'eye', 'brow']){
    const i = part === 'eye' ? LOOK.eyes : part === 'brow' ? LOOK.brows : LOOK.mouth, B = FB[part], T = TILES[part][i] || TILES[part][0]; if (!T) continue;
    let src = T.c, sx = T.sx, sy = T.sy;
    if (part === 'brow'){ const tx = tintC.getContext('2d'); tx.globalCompositeOperation = 'source-over'; tx.clearRect(0, 0, 160, 160); tx.drawImage(T.c, T.sx, T.sy, 160, 160, 0, 0, 160, 160);
      tx.globalCompositeOperation = 'source-in'; tx.fillStyle = LOOK.browColor; tx.fillRect(0, 0, 160, 160); src = tintC; sx = sy = 0; }
    const y = B.y - (part === 'brow' ? 3*blink : 0), w = B.d, h = B.d*(part === 'eye' ? 1 - .9*blink : 1);
    const one = (cx, flip) => { x.save(); x.translate(cx + 150, y + 122); x.scale(flip ? -1 : 1, 1); x.drawImage(src, sx, sy, 160, 160, -w/2, -h/2, w, h); x.restore(); };
    if (!B.pair) one(150, false); else { one(150 + B.gap, false); one(150 - B.gap, true); }
  }
  const s = strip.getContext('2d'); s.fillStyle = LOOK.skin; s.fillRect(0, 0, 1024, 328); s.drawImage(faceC, 212, -92, 600, 488);
}

/* ---------- the design ---------- */
/* A path is a closed run of cubic curves: nodes { x, y, ix, iy, ox, oy, k } (handles relative to the node; k 's' smooth, 'c' corner).
   sym: the path is mirrored left to right about x = 0 while you edit it. */
const N = (x, y, k) => ({ x, y, ix: 0, iy: 0, ox: 0, oy: 0, k: k || 's' });
const mirrorNode = n => ({ x: -n.x, y: n.y, ix: -n.ox, iy: n.oy, ox: -n.ix, oy: n.iy, k: n.k });
function autoHandles(nodes, only){
  const L = nodes.length;
  nodes.forEach((n, i) => { if (only && only !== n) return;
    if (n.k === 'c'){ n.ix = n.iy = n.ox = n.oy = 0; return; }
    const p = nodes[(i + L - 1) % L], q = nodes[(i + 1) % L]; let dx = q.x - p.x, dy = q.y - p.y; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
    const a = Math.hypot(n.x - p.x, n.y - p.y)/3, b = Math.hypot(q.x - n.x, q.y - n.y)/3;
    n.ix = -dx*a; n.iy = -dy*a; n.ox = dx*b; n.oy = dy*b; });
  return nodes;
}
/* a point on segment i of a path, and splitting a segment in two without changing the curve */
function bezAt(a, b, t){ const u = 1 - t, P1 = [a.x + a.ox, a.y + a.oy], P2 = [b.x + b.ix, b.y + b.iy];
  return [u*u*u*a.x + 3*u*u*t*P1[0] + 3*u*t*t*P2[0] + t*t*t*b.x, u*u*u*a.y + 3*u*u*t*P1[1] + 3*u*t*t*P2[1] + t*t*t*b.y]; }
function splitAt(nodes, i, t){
  const L = nodes.length, a = nodes[i], b = nodes[(i + 1) % L], lp = (p, q) => [mix(p[0], q[0], t), mix(p[1], q[1], t)];
  const P0 = [a.x, a.y], P1 = [a.x + a.ox, a.y + a.oy], P2 = [b.x + b.ix, b.y + b.iy], P3 = [b.x, b.y];
  const A = lp(P0, P1), B = lp(P1, P2), C = lp(P2, P3), Q = lp(A, B), E = lp(B, C), F = lp(Q, E);
  a.ox = A[0] - a.x; a.oy = A[1] - a.y; b.ix = C[0] - b.x; b.iy = C[1] - b.y;
  const n = { x: F[0], y: F[1], ix: Q[0] - F[0], iy: Q[1] - F[1], ox: E[0] - F[0], oy: E[1] - F[1], k: 's' };
  nodes.splice(i + 1, 0, n); return n;
}
/* a whole symmetric path from its right half: [A on the axis, ...the nodes with x > 0..., B on the axis] */
function fromHalf(half){
  const A = half[0], B = half[half.length - 1], mid = half.slice(1, -1);
  return [A, ...mid, B, ...mid.slice().reverse().map(mirrorNode)];
}
const halfPath = (list, sym = true) => { const half = list.map(([x, y, k]) => N(x, y, k)); return { sym, nodes: autoHandles(sym ? fromHalf(half) : half) }; };
const polar = list => list.map(([a, t, k]) => [Math.abs(Math.sin(a*DEG)) < 1e-6 ? 0 : t*Math.sin(a*DEG), t*Math.cos(a*DEG), k]);

/* hairlines on the top-down map: crown in the middle, the face at the bottom (polar: [degrees round from the face, t]) */
const BASES = [
  { name: 'Crop',          vol: .05, crown: .05, path: () => halfPath(polar([[0, .37], [32, .37], [48, .42, 'c'], [72, .53], [95, .62], [135, .75], [180, .8]])) },
  { name: 'Fringe',        vol: .07, crown: .06, path: () => halfPath(polar([[0, .45], [36, .45], [52, .48, 'c'], [66, .56], [95, .66], [135, .8], [180, .86]])) },
  { name: "Widow's peak",  vol: .05, crown: .05, path: () => halfPath(polar([[0, .41, 'c'], [17, .33], [34, .36], [50, .43, 'c'], [74, .54], [95, .62], [135, .75], [180, .8]])) },
  { name: 'Side part',     vol: .07, crown: .05, path: () => { const p = halfPath(polar([[0, .42], [30, .44], [50, .5, 'c'], [66, .58], [95, .66], [135, .8], [180, .86], [-135, .8], [-95, .66], [-66, .58], [-50, .47, 'c'], [-28, .36], [-12, .38]]), false); return p; } },
  { name: 'Full',          vol: .08, crown: .07, path: () => halfPath(polar([[0, .43], [36, .44], [50, .5, 'c'], [57, .75], [100, .92], [180, .97]])) },
  { name: 'Buzz',          vol: .025, crown: .01, path: () => halfPath(polar([[0, .36], [38, .38], [54, .45, 'c'], [76, .55], [95, .62], [135, .75], [180, .8]])) },
];
/* card shapes in a box x -.5..5 (across), y 0 (the root) .. 1 (the tip) */
const SHAPES = [
  { id: 'leaf',   name: 'Leaf',   path: () => halfPath([[0, 0, 'c'], [.42, 0, 'c'], [.4, .42], [0, 1, 'c']]) },
  { id: 'spike',  name: 'Spike',  path: () => halfPath([[0, 0, 'c'], [.46, 0, 'c'], [.2, .55], [0, 1, 'c']]) },
  { id: 'lock',   name: 'Lock',   path: () => halfPath([[-.42, 0, 'c'], [.42, 0, 'c'], [.44, .32], [.2, .7], [.32, 1, 'c'], [-.08, .74], [-.36, .36]], false) },
  { id: 'fork',   name: 'Fork',   path: () => halfPath([[-.45, 0, 'c'], [.45, 0, 'c'], [.42, .45], [.34, 1, 'c'], [.1, .62], [-.14, .9, 'c'], [-.4, .48]], false) },
  { id: 'zigzag', name: 'Zigzag', path: () => halfPath([[0, 0, 'c'], [.5, 0, 'c'], [.5, .62], [.32, 1, 'c'], [.17, .74, 'c'], [0, .98, 'c']]) },
  { id: 'strip',  name: 'Strip',  path: () => halfPath([[0, 0, 'c'], [.4, 0, 'c'], [.4, .8], [.24, .99], [0, 1]]) },
];
const TUFT0 = { shape: 'leaf', x: 0, y: .3, len: .6, wid: .34, lift: 10, spin: 0, curve: .6, droop: 0, twist: 0, cup: .2, pair: false };
const tuft = o => Object.assign({}, TUFT0, o);
/* polar root ([degrees, t]) to map x, y */
const at = (a, t) => ({ x: t*Math.sin(a*DEG), y: t*Math.cos(a*DEG) });
function defaultDesign(color){
  const b = BASES[1];
  return { v: 1, color: color || LOOK.hairColor, strands: .5,
    base: { on: true, vol: b.vol, crown: b.crown, preset: b.name, path: b.path() },
    shapes: SHAPES.map(s => ({ id: s.id, name: s.name, path: s.path() })),
    tufts: [
      tuft(Object.assign(at(0, .36), { shape: 'zigzag', len: .34, wid: .62, lift: 0, curve: 1, droop: 1.3, cup: .3 })),
      tuft(Object.assign(at(30, .37), { shape: 'zigzag', len: .32, wid: .56, lift: 0, spin: 4, curve: 1, droop: 1.3, cup: .3, pair: true })),
      tuft(Object.assign(at(66, .47), { shape: 'leaf', len: .58, wid: .42, lift: 4, spin: 4, curve: .3, droop: .8, cup: .25, pair: true })),
      tuft(Object.assign(at(140, .62), { shape: 'leaf', len: .42, wid: .5, lift: 6, curve: .3, droop: .8, cup: .25, pair: true })),
      tuft(Object.assign(at(180, .64), { shape: 'leaf', len: .42, wid: .52, lift: 6, curve: .3, droop: .8, cup: .25 })),
      tuft(Object.assign(at(25, .08), { shape: 'lock', len: .42, wid: .2, lift: 62, spin: 0, curve: 2.6, droop: 0, cup: .1 })),
    ] };
}
const KEY = 'grug.hair2.v1';
let D = null;
const store = { load(){ try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.v === 1 && s.base && s.shapes && s.tufts) return s; } catch (e) {} return null; },
  save(){ try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) {} } };
const shapeById = id => D.shapes.find(s => s.id === id) || D.shapes[0];

/* undo / redo: snapshots of the whole design */
const HIST = { stack: [], i: -1 };
function commit(){
  const s = JSON.stringify(D); if (HIST.stack[HIST.i] === s) return;
  HIST.stack.splice(HIST.i + 1); HIST.stack.push(s); if (HIST.stack.length > 100) HIST.stack.shift(); HIST.i = HIST.stack.length - 1;
  store.save(); syncUndo();
}
function stepHist(d){ const j = HIST.i + d; if (j < 0 || j >= HIST.stack.length) return; HIST.i = j; D = JSON.parse(HIST.stack[j]); store.save();
  if (UI.tuft >= D.tufts.length) UI.tuft = D.tufts.length - 1; if (!D.shapes.some(s => s.id === UI.shape)) UI.shape = D.shapes[0].id;
  Ed.base.sel = Ed.shape.sel = null; rebuildAll(); syncPanel(); syncUndo(); }
function syncUndo(){ $('#undo').disabled = HIST.i <= 0; $('#redo').disabled = HIST.i >= HIST.stack.length - 1; }

/* ---------- three.js: the scene ---------- */
const view = $('#view');
const renderer = new THREE.WebGLRenderer({ canvas: view, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, 1, .1, 100);
scene.add(new THREE.HemisphereLight(0xffffff, 0xb9a796, .72));
const sun = new THREE.DirectionalLight(0xffffff, .5); sun.position.set(2.5, 5, 6); scene.add(sun);
const rim = new THREE.DirectionalLight(0xffffff, .18); rim.position.set(-4, 2, -5); scene.add(rim);
/* the head and its hair, scaled by the head size about the neck (y = 4), like the studio */
const headGroup = new THREE.Group(); headGroup.position.y = 4; scene.add(headGroup);
const inner = new THREE.Group(); inner.position.y = -4; headGroup.add(inner);
const faceTex = new THREE.CanvasTexture(strip); faceTex.anisotropy = 4;
const headMat = new THREE.MeshLambertMaterial({ map: faceTex });
const headMesh = new THREE.Mesh(new THREE.BufferGeometry(), headMat); inner.add(headMesh);
const baseC = cnv(1024, 1024), baseTex = new THREE.CanvasTexture(baseC); baseTex.anisotropy = 4;
const hairMat = map => new THREE.MeshLambertMaterial({ map, color: 0xffffff, alphaTest: .5, side: THREE.DoubleSide, alphaToCoverage: true });
const baseMat = hairMat(baseTex);
const baseMesh = new THREE.Mesh(new THREE.BufferGeometry(), baseMat); inner.add(baseMesh);
const tuftGroup = new THREE.Group(); inner.add(tuftGroup);
const knob = new THREE.Mesh(new THREE.SphereGeometry(.045, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffffff, depthTest: false, transparent: true }));
const knobRing = new THREE.Mesh(new THREE.SphereGeometry(.062, 16, 12), new THREE.MeshBasicMaterial({ color: 0x1f1a17, depthTest: false, side: THREE.BackSide, transparent: true }));
knob.renderOrder = 11; knobRing.renderOrder = 10; knob.add(knobRing); knob.visible = false; inner.add(knob);

/* a (th, t) grid as a mesh: columns round the head (the seam at the back), rows down from the crown */
function gridGeo(NA, ts, fn){
  const pos = [], nor = [], uv = [], idx = [];
  ts.forEach(t => { for (let j = 0; j <= NA; j++){ const th = -Math.PI + 2*Math.PI*j/NA, v = fn(th, t, j/NA); pos.push(...v.p); nor.push(...v.n); uv.push(...v.uv); } });
  for (let i = 0; i < ts.length - 1; i++) for (let j = 0; j < NA; j++){ const a = i*(NA + 1) + j, b = a + 1, c = a + NA + 1, d = c + 1; idx.push(a, c, d, a, d, b); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
}
function rebuildHead(){
  const ts = []; for (let i = 0; i <= 90; i++) ts.push(i/90*PROF.LALL/PROF.LMAP);
  const g = gridGeo(96, ts, (th, t, u) => { const p = headPoint(th, t), y = p[1], n = t >= PROF.LALL/PROF.LMAP - 1e-6 ? [0, -1, 0] : headNormal(th, t);
    return { p, n, uv: [u, clamp((y - H0)/(H1 - H0), .005, .995)] }; });
  headMesh.geometry.dispose(); headMesh.geometry = g;
  composeFace(0); faceTex.needsUpdate = true; drawFaceMap();
  headGroup.scale.setScalar(LOOK.headSize);
}
/* the base: the head again, pushed out along its normals (more at the crown), mapped to the top-down hairline map */
const baseOff = t => D.base.vol + D.base.crown*(1 - t)*(1 - t);
function rebuildBase(){
  const ts = []; for (let i = 0; i <= 64; i++) ts.push(i/64);
  const g = gridGeo(144, ts, (th, t) => { const p = headPoint(th, t), n = headNormal(th, t), o = baseOff(t);
    return { p: [p[0] + n[0]*o, p[1] + n[1]*o, p[2] + n[2]*o], n, uv: [.5 + .5*t*Math.sin(th), .5 - .5*t*Math.cos(th)] }; });
  baseMesh.geometry.dispose(); baseMesh.geometry = g;
}

/* ---------- textures: the hairline mask and each card shape, with a few strands and a darker root ---------- */
function pathOf(ctx, nodes, tx){
  ctx.beginPath(); const L = nodes.length; if (!L) return;
  let [x, y] = tx(nodes[0].x, nodes[0].y); ctx.moveTo(x, y);
  for (let i = 0; i < L; i++){ const a = nodes[i], b = nodes[(i + 1) % L], p1 = tx(a.x + a.ox, a.y + a.oy), p2 = tx(b.x + b.ix, b.y + b.iy), p3 = tx(b.x, b.y);
    ctx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]); }
  ctx.closePath();
}
function drawBaseTex(){
  const c = baseC.getContext('2d'), W = 1024, tx = (x, y) => [(x + 1)/2*W, (y + 1)/2*W];
  c.clearRect(0, 0, W, W); pathOf(c, D.base.path.nodes, tx);
  c.save(); c.clip(); c.fillStyle = '#e4e4e4'; c.fillRect(0, 0, W, W);
  const r = rng(7), k = D.strands;
  if (k > 0){ c.lineCap = 'round';
    for (let i = 0; i < 420; i++){ const a = r()*Math.PI*2, r0 = .03 + r()*.25, r1 = r0 + .35 + r()*.6, bend = (r() - .5)*.25, w = 1 + r()*2.2;
      c.strokeStyle = r() < .72 ? `rgba(40,30,25,${.28*k})` : `rgba(255,255,255,${.4*k})`; c.lineWidth = w; c.beginPath();
      const P = (rr, b) => tx(rr*Math.sin(a + b), rr*Math.cos(a + b)); let [x0, y0] = P(r0, 0), [x1, y1] = P((r0 + r1)/2, bend), [x2, y2] = P(r1, bend*1.6);
      c.moveTo(x0, y0); c.quadraticCurveTo(x1, y1, x2, y2); c.stroke(); } }
  c.restore(); baseTex.needsUpdate = true;
}
const SHP = {};   // id -> { c, tex, mat, alpha }
function shapeRes(id){
  if (!SHP[id]){ const c = cnv(256, 512); c.getContext('2d', { willReadFrequently: true }); const tex = new THREE.CanvasTexture(c); tex.anisotropy = 4; SHP[id] = { c, tex, mat: hairMat(tex), alpha: null }; SHP[id].mat.color.set(D.color); }
  return SHP[id];
}
const shapeTx = (W, H) => (x, y) => [(x + .5)*W, y*H];
function drawShapeTex(id){
  const S = shapeById(id), R = shapeRes(S.id), c = R.c.getContext('2d'), W = 256, H = 512, tx = shapeTx(W, H);
  c.clearRect(0, 0, W, H); pathOf(c, S.path.nodes, tx); c.save(); c.clip();
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#b4b4b4'); g.addColorStop(.3, '#f2f2f2'); g.addColorStop(1, '#ffffff'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const r = rng(11), k = D.strands;
  if (k > 0){ c.lineCap = 'round';
    for (let i = 0; i < 30; i++){ const x = r(), sway = (r() - .5)*.12, y0 = r()*.15, y1 = .45 + r()*.6, w = 1.5 + r()*3;
      c.strokeStyle = r() < .7 ? `rgba(40,30,25,${.3*k})` : `rgba(255,255,255,${.45*k})`; c.lineWidth = w; c.beginPath();
      c.moveTo(x*W, y0*H); c.quadraticCurveTo((x + sway)*W, (y0 + y1)/2*H, (x + sway*2)*W, y1*H); c.stroke(); } }
  c.restore(); R.tex.needsUpdate = true; R.alpha = c.getImageData(0, 0, W, H).data;
}

/* ---------- the tufts: flat cards cut to their shape, grown from a root on the head ---------- */
function pushOut(p, mg){
  const rr = Math.hypot(p.x, p.z), th = Math.atan2(p.x, p.z), y = p.y;
  let hit = false;
  if (y > H0 - mg*.5 && y < H1 + mg + .02){
    if (y <= YB){ const lim = headRadAt(th, Math.max(H0, y)) + mg; if (rr < lim){ if (rr < 1e-4){ p.x = Math.sin(th)*lim; p.z = Math.cos(th)*lim; } else { p.x *= lim/rr; p.z *= lim/rr; } hit = true; } }
    else if (rr <= HRC){ if (p.y < H1 + .02 + mg){ p.y = H1 + .02 + mg; hit = true; } }
    else { const dx = rr - HRC, dy = y - YB, l = Math.hypot(dx, dy), need = HB + mg; if (l < need){ const nr = HRC + dx/l*need; p.x *= nr/rr; p.z *= nr/rr; p.y = YB + dy/l*need; hit = true; } }
  }
  /* ...and out of the shoulders, which aren't shown here but are there in the games: slide round behind (or in front of) the body */
  const top = 4.04;
  if (p.y < top + .14 && Math.abs(p.x) < 2.1){ const lim = .55, k = sm(top + .14, top - .02, p.y), az = Math.abs(p.z);
    if (az < lim && k > 0){ p.z = mix(p.z, (p.z > .15 ? 1 : -1)*lim, k); hit = true; } }
  return hit;
}
function rotAround(v, axis, a){ return v.clone().applyAxisAngle(axis, a); }
function rootFrame(T){
  const t = clamp(Math.hypot(T.x, T.y), 0, 1), th = Math.atan2(T.x, T.y);
  const p = headPoint(th, t), n = V(...headNormal(th, t)), o = D.base.on ? baseOff(t) : 0;
  const tt = Math.max(t, .03), d = V(...sub3(headPoint(th, tt + .01), headPoint(th, tt - .01))).normalize();
  d.addScaledVector(n, -d.dot(n)).normalize();
  return { p: V(p[0], p[1], p[2]).addScaledVector(n, o + .006), n, d, t };
}
const CARD_L = 28, CARD_W = 6;
function cardGeo(T){
  const F = rootFrame(T), n = F.n, g = rotAround(F.d, n, T.spin*DEG), side = n.clone().cross(g).normalize();
  let dir = g.clone().multiplyScalar(Math.cos(T.lift*DEG)).addScaledVector(n, Math.sin(T.lift*DEG)).normalize();
  const mg = (D.base.on ? D.base.vol : 0) + .014, sp = [F.p.clone()], ds = T.len/CARD_L;
  let p = F.p.clone();
  for (let i = 1; i <= CARD_L; i++){
    dir = rotAround(dir, side, T.curve*ds); dir.y -= T.droop*ds; dir.normalize();
    const prev = p.clone(); p = p.clone().addScaledVector(dir, ds);
    const crown = D.base.on ? D.base.crown*Math.pow(clamp((p.y - 4.3)/.97, 0, 1), 2) : 0;
    if (i > 1 && pushOut(p, mg + crown)){ const nd = p.clone().sub(prev).normalize(); dir.add(nd).normalize(); }
    sp.push(p);
  }
  for (let pass = 0; pass < 2; pass++){ const c = sp.map(q => q.clone()); for (let i = 1; i < CARD_L; i++) sp[i] = c[i].clone().multiplyScalar(.5).addScaledVector(c[i-1], .25).addScaledVector(c[i+1], .25); }
  const pos = [], uv = [], idx = []; let W = side.clone();
  for (let i = 0; i <= CARD_L; i++){
    const tan = sp[Math.min(CARD_L, i + 1)].clone().sub(sp[Math.max(0, i - 1)]).normalize();
    W.addScaledVector(tan, -W.dot(tan)).normalize();
    const w = rotAround(W, tan, T.twist*DEG*i/CARD_L), cn = tan.clone().cross(w).normalize();
    for (let j = 0; j <= CARD_W; j++){ const u = j/CARD_W, e = 2*u - 1, q = sp[i].clone().addScaledVector(w, (u - .5)*T.wid).addScaledVector(cn, -T.cup*e*e*T.wid*.5);
      pos.push(q.x, q.y, q.z); uv.push(u, 1 - i/CARD_L); }
  }
  for (let i = 0; i < CARD_L; i++) for (let j = 0; j < CARD_W; j++){ const a = i*(CARD_W + 1) + j, b = a + 1, c = a + CARD_W + 1, d = c + 1; idx.push(a, c, d, a, d, b); }
  const make = flip => { const P = flip ? pos.map((v, k) => k % 3 === 0 ? -v : v) : pos, geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals(); return geo; };
  return { geo: make(false), mirror: T.pair ? make(true) : null, root: F.p };
}
function rebuildTuft(i){
  const T = D.tufts[i]; let grp = tuftGroup.children.find(g => g.userData.i === i);
  if (grp){ grp.children.forEach(m => m.geometry.dispose()); tuftGroup.remove(grp); }
  if (!T) return;
  const C = cardGeo(T), mat = shapeRes(shapeById(T.shape).id).mat; grp = new THREE.Group(); grp.userData.i = i;
  const a = new THREE.Mesh(C.geo, mat); a.userData = { i, side: 1 }; grp.add(a);
  if (C.mirror){ const b = new THREE.Mesh(C.mirror, mat); b.userData = { i, side: -1 }; grp.add(b); }
  grp.userData.root = C.root; tuftGroup.add(grp);
}
function rebuildTufts(){ while (tuftGroup.children.length){ const g = tuftGroup.children[0]; g.children.forEach(m => m.geometry.dispose()); tuftGroup.remove(g); } D.tufts.forEach((_, i) => rebuildTuft(i)); placeKnob(); }
function placeKnob(){ const g = tuftGroup.children.find(x => x.userData.i === UI.tuft); knob.visible = !!(g && UI.tab === 'tufts'); if (g) knob.position.copy(g.userData.root); }
function recolor(){ baseMat.color.set(D.color); Object.values(SHP).forEach(r => r.mat.color.set(D.color)); }
function rebuildAll(){ baseMesh.visible = D.base.on; drawBaseTex(); rebuildBase(); D.shapes.forEach(s => drawShapeTex(s.id)); recolor(); rebuildTufts(); Ed.base.draw(); Ed.shape.draw(); }

/* ---------- the vector editor (the hairline and the card shapes) ---------- */
function VecEd(canvas, o){
  const S = { sel: null, drag: null, canvas, W: 0, H: 0 };
  const vw = () => o.view, aspect = () => (vw()[2] - vw()[0])/(vw()[3] - vw()[1]);
  const toPx = (x, y) => { const v = vw(); return [(x - v[0])/(v[2] - v[0])*S.W, (y - v[1])/(v[3] - v[1])*S.H]; };
  const fromPx = (X, Y) => { const v = vw(); return [v[0] + X/S.W*(v[2] - v[0]), v[1] + Y/S.H*(v[3] - v[1])]; };
  const path = () => o.path();
  function size(){ const full = canvas.parentNode.clientWidth || 300, w = Math.min(full, Math.round((o.maxH || 1e4)*aspect())), h = Math.round(w/aspect()), dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px'; if (canvas.width !== Math.round(w*dpr) || canvas.height !== Math.round(h*dpr)){ canvas.width = Math.round(w*dpr); canvas.height = Math.round(h*dpr); } S.W = w; S.H = h; S.dpr = dpr; }
  function draw(){
    if (!D || !canvas.offsetParent) return;
    size(); const c = canvas.getContext('2d'), P = path(); c.setTransform(S.dpr, 0, 0, S.dpr, 0, 0); c.clearRect(0, 0, S.W, S.H);
    o.bg(c, toPx, S);
    if (!P) return;
    pathOf(c, P.nodes, toPx); o.fill(c, toPx, S);
    c.lineWidth = 1.5; c.strokeStyle = 'rgba(31,26,23,.85)'; c.stroke();
    if (o.over) o.over(c, toPx, S);
    const sel = S.sel && P.nodes.includes(S.sel) ? S.sel : null;
    if (sel){ c.strokeStyle = '#6e6b66'; c.lineWidth = 1; [['ix', 'iy'], ['ox', 'oy']].forEach(([hx, hy]) => { if (!sel[hx] && !sel[hy]) return;
      const a = toPx(sel.x, sel.y), b = toPx(sel.x + sel[hx], sel.y + sel[hy]); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
      c.fillStyle = '#47443f'; c.beginPath(); c.arc(b[0], b[1], 4.5, 0, 7); c.fill(); }); }
    P.nodes.forEach(n => { const [x, y] = toPx(n.x, n.y), on = n === sel; c.fillStyle = on ? '#9be338' : '#fff'; c.strokeStyle = '#1f1a17'; c.lineWidth = 1.5;
      c.beginPath(); if (n.k === 'c') c.rect(x - 5, y - 5, 10, 10); else c.arc(x, y, 5.5, 0, 7); c.fill(); c.stroke(); });
  }
  /* which node mirrors this one (itself when it sits on the axis) */
  const onAxis = n => Math.abs(n.x) < .004;
  function partner(n){ const P = path(); if (!P.sym) return null; if (onAxis(n)) return n;
    let best = null, bd = .03; P.nodes.forEach(m => { if (m === n) return; const d = Math.hypot(m.x + n.x, m.y - n.y); if (d < bd){ bd = d; best = m; } }); return best; }
  function mirrorInto(n, m){ if (m === n){ n.x = 0; n.ix = -n.ox; n.iy = n.oy; if (n.k === 's'){ n.oy = n.iy = 0; } return; } Object.assign(m, mirrorNode(n), { k: n.k }); }
  /* the nearest point on the path: segment index and curve parameter */
  function nearest(px, py){
    const P = path(), L = P.nodes.length; let best = { d: 1e9 };
    for (let i = 0; i < L; i++){ const a = P.nodes[i], b = P.nodes[(i + 1) % L];
      for (let s = 0; s <= 40; s++){ const t = s/40, q = bez(a, b, t), [X, Y] = toPx(q[0], q[1]), d = Math.hypot(X - px, Y - py); if (d < best.d) best = { d, i, t, q }; } }
    return best;
  }
  const bez = bezAt, split = (i, t) => splitAt(path().nodes, i, t);
  const hitR = e => e.pointerType === 'touch' ? 18 : 10;
  function down(e){
    const P = path(); if (!P) return; const r = canvas.getBoundingClientRect(), X = e.clientX - r.left, Y = e.clientY - r.top, R = hitR(e);
    canvas.setPointerCapture(e.pointerId);
    let hit = null;
    const sel = S.sel && P.nodes.includes(S.sel) ? S.sel : null;
    if (sel) for (const h of ['i', 'o']){ const hx = sel[h + 'x'], hy = sel[h + 'y']; if (!hx && !hy) continue; const [x, y] = toPx(sel.x + hx, sel.y + hy); if (Math.hypot(x - X, y - Y) < R){ hit = { node: sel, h }; break; } }
    if (!hit){ let bd = R; P.nodes.forEach(n => { const [x, y] = toPx(n.x, n.y), d = Math.hypot(x - X, y - Y); if (d < bd){ bd = d; hit = { node: n }; } }); }
    if (!hit){ const q = nearest(X, Y); if (q.d < R){ const n = split(q.i, q.t);
      if (P.sym && !onAxis(n)){ const m = [-n.x, n.y], [mx, my] = toPx(m[0], m[1]), q2 = nearest(mx, my); if (q2.d < 4) split(q2.i, q2.t); }
      else if (P.sym) mirrorInto(n, n);
      hit = { node: n, added: true }; o.change(true); } }
    const now = performance.now(), dbl = hit && !hit.h && !hit.added && S.last && S.last.node === hit.node && now - S.last.at < 380;
    S.last = hit && !hit.h ? { node: hit.node, at: now } : null;
    if (dbl){ S.last = null; toggleKind(hit.node); S.drag = null; return; }
    S.sel = hit ? hit.node : null;
    S.drag = hit ? { node: hit.node, h: hit.h, mate: partner(hit.node), sx: X, sy: Y, x0: hit.node.x, y0: hit.node.y, moved: false, added: hit.added } : null;
    draw(); o.select && o.select();
  }
  function move(e){
    const d = S.drag; if (!d) return; const r = canvas.getBoundingClientRect(), X = e.clientX - r.left, Y = e.clientY - r.top, n = d.node;
    if (!d.moved && Math.hypot(X - d.sx, Y - d.sy) < 2) return; d.moved = true;
    const [px, py] = fromPx(X, Y);
    if (d.h){ n[d.h + 'x'] = px - n.x; n[d.h + 'y'] = py - n.y;
      if (n.k === 's'){ const oh = d.h === 'i' ? 'o' : 'i', l = Math.hypot(n[oh + 'x'], n[oh + 'y']) || Math.hypot(n[d.h + 'x'], n[d.h + 'y']), m = Math.hypot(n[d.h + 'x'], n[d.h + 'y']) || 1;
        n[oh + 'x'] = -n[d.h + 'x']/m*l; n[oh + 'y'] = -n[d.h + 'y']/m*l; }
      if (d.mate === n){ if (d.h === 'o'){ n.ix = -n.ox; n.iy = n.oy; } else { n.ox = -n.ix; n.oy = n.iy; } if (n.k === 's'){ n.iy = n.oy = 0; } }
      else if (d.mate) mirrorInto(n, d.mate);
    } else {
      const [x0, y0] = fromPx(d.sx, d.sy); let x = d.x0 + px - x0, y = d.y0 + py - y0; [x, y] = o.clamp(x, y);
      n.x = d.mate === n ? 0 : x; n.y = y; if (d.mate && d.mate !== n) mirrorInto(n, d.mate);
    }
    o.change(true); draw();
  }
  function up(){ if (S.drag && (S.drag.moved || S.drag.added)) o.change(false); S.drag = null; }
  function toggleKind(n){ const P = path(); n.k = n.k === 's' ? 'c' : 's'; autoHandles(P.nodes, n); const m = partner(n); if (m && m !== n){ m.k = n.k; autoHandles(P.nodes, m); } if (m === n) mirrorInto(n, n); o.change(false); draw(); o.select && o.select(); }
  function removeSel(){ const P = path(), n = S.sel; if (!n || P.nodes.length <= 3) return; const m = partner(n);
    P.nodes.splice(P.nodes.indexOf(n), 1); if (m && m !== n && P.nodes.length > 3) P.nodes.splice(P.nodes.indexOf(m), 1);
    S.sel = null; o.change(false); draw(); o.select && o.select(); }
  canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.tabIndex = 0; canvas.addEventListener('keydown', e => { if ((e.key === 'Delete' || e.key === 'Backspace') && S.sel){ e.preventDefault(); removeSel(); } });
  if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(canvas.parentNode);
  return Object.assign(S, { draw, toggleKind: () => S.sel && toggleKind(S.sel), removeSel });
}
/* make a path symmetric again: cut it where it crosses the middle and mirror its right-hand side over */
function symmetrize(P){
  const nodes = clone(P.nodes), L = nodes.length, cuts = [], xAt = (i, t) => bezAt(nodes[i], nodes[(i + 1) % L], t)[0];
  for (let i = 0; i < L; i++){ let px = xAt(i, 0);
    for (let s = 1; s <= 64; s++){ const t = s/64, x = xAt(i, t);
      if (px !== 0 && x !== 0 && Math.sign(px) !== Math.sign(x)){ let lo = (s - 1)/64, hi = t; for (let k = 0; k < 30; k++){ const m = (lo + hi)/2; if (Math.sign(xAt(i, m)) === Math.sign(px)) lo = m; else hi = m; } cuts.push({ i, t: (lo + hi)/2 }); }
      px = x; } }
  cuts.sort((u, v) => v.i - u.i || v.t - u.t);
  let lastI = -1, lastT = 1;
  cuts.forEach(c => { const t = c.i === lastI ? c.t/lastT : c.t; const n = splitAt(nodes, c.i, t); n.x = 0; n.k = 'c'; lastI = c.i; lastT = c.t; });
  nodes.forEach(n => { if (Math.abs(n.x) < .004) n.x = 0; });
  const M = nodes.length, axis = i => nodes[i].x === 0;
  let A = -1; for (let i = 0; i < M; i++) if (axis(i) && nodes[(i + 1) % M].x > 0){ A = i; break; }
  if (A < 0) return false;
  const half = [nodes[A]]; for (let k = 1; k < M; k++){ const n = nodes[(A + k) % M]; half.push(n); if (n.x === 0) break; }
  if (half.length < 3 || half[half.length - 1].x !== 0) return false;
  const a = half[0], b = half[half.length - 1]; a.ix = -a.ox; a.iy = a.oy; b.ox = -b.ix; b.oy = b.iy;
  P.nodes = fromHalf(half); P.sym = true; return true;
}

/* ---------- the panel ---------- */
const UI = { tab: 'tufts', tuft: 0, shape: 'leaf', placing: false };
const HAIRCOLS = { black: '#1b1b1f', 'dark brown': '#2a1d18', brown: '#5a3a22', chestnut: '#7a4b2a', caramel: '#a8703a', golden: '#d9a441', blonde: '#f1d27a',
  red: '#c2452d', ginger: '#e8743b', grey: '#8e8e96', white: '#ece8df', pink: '#ff8fc2', blue: '#8aa8ff', teal: '#4fd8c4', lime: '#9be338', lavender: '#c59bff' };
const ICON = {
  mirror: '<svg viewBox="0 0 24 24"><path d="M12 3v18"/><path d="M8 7l-5 5 5 5V7z"/><path d="M16 7l5 5-5 5V7z"/></svg>',
  point: '<svg viewBox="0 0 24 24"><path d="M4 18c3-8 13-8 16 0"/><circle cx="12" cy="12" r="2.5"/></svg>',
  corner: '<svg viewBox="0 0 24 24"><path d="M4 19l8-13 8 13"/></svg>',
  del: '<svg viewBox="0 0 24 24"><path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/></svg>',
  flip: '<svg viewBox="0 0 24 24"><path d="M7 4L3 8l4 4"/><path d="M3 8h12a5 5 0 010 10h-2"/></svg>',
};
function swatches(){
  const box = $('#colors'); box.innerHTML = '';
  Object.entries(HAIRCOLS).forEach(([name, hex]) => { const b = el('button', 'sw' + (hex === D.color ? ' on' : '')); b.style.background = hex; b.title = name; b.setAttribute('aria-label', name);
    b.onclick = () => { D.color = hex; recolor(); commit(); swatches(); drawThumbs(); Ed.base.draw(); Ed.shape.draw(); }; box.appendChild(b); });
  const pk = el('label', 'sw pick' + (Object.values(HAIRCOLS).includes(D.color) ? '' : ' on')); pk.title = 'Any colour';
  const inp = el('input'); inp.type = 'color'; inp.value = D.color; inp.oninput = () => { D.color = inp.value; recolor(); Ed.base.draw(); Ed.shape.draw(); };
  inp.onchange = () => { commit(); swatches(); drawThumbs(); }; pk.appendChild(inp); box.appendChild(pk);
}
function rows(box, list){
  box.innerHTML = '';
  list.forEach(([label, min, max, step, get, set, fmt]) => {
    const lab = el('label', '', label), inp = el('input'), out = el('output'); inp.type = 'range'; inp.min = min; inp.max = max; inp.step = step; inp.value = get();
    const show = () => { out.textContent = fmt ? fmt(+inp.value) : (+inp.value).toFixed(2); }; show();
    inp.oninput = () => { set(+inp.value); show(); }; inp.onchange = commit; lab.onclick = () => inp.focus();
    box.append(lab, inp, out); });
}
function edbar(box, ed, extra){
  box.innerHTML = '';
  const P = ed === Ed.base ? D.base.path : shapeById(UI.shape).path, sel = ed.sel && P.nodes.includes(ed.sel) ? ed.sel : null;
  const b = (html, title, fn, on, dis) => { const x = el('button', 'btn sm ic' + (on ? ' on' : ''), html); x.title = title; x.setAttribute('aria-label', title); x.disabled = !!dis; x.onclick = fn; box.appendChild(x); return x; };
  b(ICON.mirror, P.sym ? 'Mirror: on' : 'Mirror: off', () => { if (P.sym) P.sym = false; else if (!symmetrize(P)) return; ed.sel = null; afterPath(ed); commit(); syncPanel(); }, P.sym);
  b(sel && sel.k === 'c' ? ICON.corner : ICON.point, sel && sel.k === 'c' ? 'Sharp point' : 'Smooth point', () => ed.toggleKind(), false, !sel);
  b(ICON.del, 'Delete point', () => ed.removeSel(), false, !sel || P.nodes.length <= 3);
  if (extra) extra(b);
}
function shapeBar(){
  edbar($('#shapeBar'), Ed.shape, b => {
    b(ICON.flip, 'Flip', () => { const P = shapeById(UI.shape).path; P.nodes = P.nodes.map(mirrorNode).reverse(); Ed.shape.sel = null; afterPath(Ed.shape); commit(); });
    if (!D.tufts.some(t => t.shape === UI.shape) && D.shapes.length > 1){ $('#shapeBar').appendChild(el('span', 'sp'));
      const x = el('button', 'btn sm', 'Remove shape'); x.onclick = () => { D.shapes = D.shapes.filter(s => s.id !== UI.shape); UI.shape = D.shapes[0].id; Ed.shape.sel = null; commit(); syncPanel(); }; $('#shapeBar').appendChild(x); }
  });
}
function afterPath(ed){ if (ed === Ed.base){ drawBaseTex(); } else { drawShapeTex(UI.shape); drawThumbs(); } ed.draw(); }
function syncPanel(){
  document.querySelectorAll('.tabs .btn').forEach(b => b.classList.toggle('on', b.dataset.tab === UI.tab));
  $('#tabBase').hidden = UI.tab !== 'base'; $('#tabTufts').hidden = UI.tab !== 'tufts';
  swatches();
  if (UI.tab === 'base'){
    const pr = $('#basePresets'); pr.innerHTML = '';
    [{ name: 'None' }, ...BASES].forEach(B => { const on = B.name === 'None' ? !D.base.on : D.base.on && D.base.preset === B.name, c = el('button', 'chip' + (on ? ' on' : ''), B.name);
      c.onclick = () => { if (B.name === 'None'){ D.base.on = false; } else { Object.assign(D.base, { on: true, preset: B.name, vol: B.vol, crown: B.crown, path: B.path() }); Ed.base.sel = null; }
        baseMesh.visible = D.base.on; rebuildBase(); drawBaseTex(); rebuildTufts(); commit(); syncPanel(); }; pr.appendChild(c); });
    edbar($('#baseBar'), Ed.base);
    rows($('#baseRows'), [
      ['Volume', .02, .25, .005, () => D.base.vol, v => { D.base.vol = v; rebuildBase(); rebuildTufts(); }],
      ['Crown', 0, .3, .005, () => D.base.crown, v => { D.base.crown = v; rebuildBase(); rebuildTufts(); }],
      ['Strands', 0, 1, .05, () => D.strands, v => { D.strands = v; drawBaseTex(); D.shapes.forEach(s => drawShapeTex(s.id)); Ed.base.draw(); }],
    ]);
    Ed.base.draw();
  } else {
    const T = D.tufts[UI.tuft]; if (T) UI.shape = shapeById(T.shape).id;
    const tl = $('#tuftList'); tl.innerHTML = '';
    D.tufts.forEach((t, i) => { const b = el('button', 'tile' + (i === UI.tuft ? ' on' : '')); b.title = shapeById(t.shape).name + ' ' + (i + 1); b.setAttribute('aria-label', b.title);
      b.appendChild(thumb(t.shape)); b.appendChild(el('span', 'n', String(i + 1))); b.onclick = () => { selectTuft(i, true); }; tl.appendChild(b); });
    const add = el('button', 'tile add' + (UI.placing ? ' on' : ''), '+'); add.title = 'Add a tuft'; add.setAttribute('aria-label', 'Add a tuft'); add.onclick = () => setPlacing(!UI.placing); tl.appendChild(add);
    const sl = $('#shapeList'); sl.innerHTML = '';
    D.shapes.forEach(s => { const b = el('button', 'tile' + (s.id === UI.shape ? ' on' : '')); b.title = s.name; b.setAttribute('aria-label', s.name); b.appendChild(thumb(s.id));
      b.onclick = () => { UI.shape = s.id; const t = D.tufts[UI.tuft]; if (t && t.shape !== s.id){ t.shape = s.id; rebuildTuft(UI.tuft); placeKnob(); commit(); } Ed.shape.sel = null; syncPanel(); }; sl.appendChild(b); });
    const ns = el('button', 'tile add', '+'); ns.title = 'New shape'; ns.setAttribute('aria-label', 'New shape');
    ns.onclick = () => { const src = shapeById(UI.shape), id = 's' + Date.now().toString(36); D.shapes.push({ id, name: src.name + ' copy', path: clone(src.path) }); drawShapeTex(id);
      UI.shape = id; const t = D.tufts[UI.tuft]; if (t){ t.shape = id; rebuildTuft(UI.tuft); placeKnob(); } commit(); syncPanel(); }; sl.appendChild(ns);
    shapeBar();
    const tr = $('#tuftRows'), acts = $('#tuftActs');
    if (T){
      const set = k => v => { T[k] = v; rebuildTuft(UI.tuft); placeKnob(); Ed.base.draw(); }, get = k => () => T[k], deg = v => Math.round(v) + '°';
      rows(tr, [
        ['Length', .15, 2.6, .01, get('len'), set('len')],
        ['Width', .06, 1.2, .01, get('wid'), set('wid')],
        ['Lift', -60, 90, 1, get('lift'), set('lift'), deg],
        ['Spin', -180, 180, 1, get('spin'), set('spin'), deg],
        ['Curve', -4, 4, .05, get('curve'), set('curve')],
        ['Droop', 0, 4, .05, get('droop'), set('droop')],
        ['Twist', -180, 180, 1, get('twist'), set('twist'), deg],
        ['Cup', -1, 1, .02, get('cup'), set('cup')],
      ]);
      acts.innerHTML = '';
      const a = (label, fn, on) => { const x = el('button', 'btn sm' + (on ? ' on' : ''), label); x.onclick = fn; acts.appendChild(x); };
      a('Pair', () => { T.pair = !T.pair; rebuildTuft(UI.tuft); commit(); syncPanel(); }, T.pair);
      a('Copy', () => { const c = clone(T); c.x = -c.x || c.x + .08; D.tufts.splice(UI.tuft + 1, 0, c); rebuildTufts(); selectTuft(UI.tuft + 1); commit(); });
      a('Delete', () => { D.tufts.splice(UI.tuft, 1); UI.tuft = Math.min(UI.tuft, D.tufts.length - 1); rebuildTufts(); commit(); syncPanel(); });
    } else { tr.innerHTML = ''; acts.innerHTML = ''; }
    Ed.shape.draw();
  }
  placeKnob();
}
function selectTuft(i, aim){ UI.tuft = i; UI.tab = 'tufts'; Ed.shape.sel = null; if (aim){ const T = D.tufts[i]; if (T) CAM.aim(Math.atan2(T.x, T.y)); } syncPanel(); }
function setPlacing(on){ UI.placing = on; $('#prompt').hidden = !on; view.classList.toggle('place', on); if (UI.tab === 'tufts') syncPanel(); }

/* little pictures of the card shapes */
const THUMBS = {};
function thumb(id){ const c = cnv(62, 72); c.dataset.shape = id; drawThumb(c, id); return c; }
function drawThumb(c, id){ const S = shapeById(id), x = c.getContext('2d'), tx = (X, Y) => [31 + X*48, 6 + Y*60];
  x.clearRect(0, 0, c.width, c.height); pathOf(x, S.path.nodes, tx); x.fillStyle = D.color; x.fill(); x.lineWidth = 1; x.strokeStyle = 'rgba(31,26,23,.6)'; x.stroke(); }
function drawThumbs(){ document.querySelectorAll('canvas[data-shape]').forEach(c => drawThumb(c, c.dataset.shape)); }

/* the hairline map's backdrop: the head seen from above, unrolled (crown in the middle, the face at the bottom) */
const faceMap = cnv(240, 240);
function drawFaceMap(){
  const W = 240, x = faceMap.getContext('2d'), img = x.createImageData(W, W), src = strip.getContext('2d').getImageData(0, 0, 1024, 328).data;
  for (let j = 0; j < W; j++) for (let i = 0; i < W; i++){ const mx = (i + .5)/W*2.08 - 1.04, my = (j + .5)/W*2.08 - 1.04, t = Math.hypot(mx, my), k = (j*W + i)*4;
    if (t > 1){ img.data[k + 3] = 0; continue; }
    const th = Math.atan2(mx, my), y = PROF.at(t*PROF.LMAP)[1], u = th/(2*Math.PI) + .5, v = clamp((H1 - y)/(H1 - H0), 0, .995);
    const sx = Math.min(1023, Math.floor(u*1024)), sy = Math.floor(v*328), s = (sy*1024 + sx)*4;
    img.data[k] = src[s]; img.data[k + 1] = src[s + 1]; img.data[k + 2] = src[s + 2]; img.data[k + 3] = 255; }
  x.putImageData(img, 0, 0);
}
const Ed = {};
Ed.base = VecEd($('#baseEd'), {
  view: [-1.04, -1.04, 1.04, 1.04], maxH: 300, path: () => D && D.base.path,
  clamp: (x, y) => { const r = Math.hypot(x, y); return r > 1 ? [x/r, y/r] : [x, y]; },
  bg(c, toPx, S){ c.fillStyle = '#eef0ec'; c.fillRect(0, 0, S.W, S.H); const [x0, y0] = toPx(-1.04, -1.04), [x1, y1] = toPx(1.04, 1.04); c.drawImage(faceMap, x0, y0, x1 - x0, y1 - y0);
    if (D.base.path.sym){ c.strokeStyle = 'rgba(31,26,23,.18)'; c.setLineDash([4, 4]); c.lineWidth = 1; c.beginPath(); c.moveTo(S.W/2, 0); c.lineTo(S.W/2, S.H); c.stroke(); c.setLineDash([]); } },
  fill(c){ c.save(); c.globalAlpha = D.base.on ? .6 : .25; c.fillStyle = D.color; c.fill(); c.restore(); },
  over(c, toPx){ D.tufts.forEach((T, i) => [1, T.pair ? -1 : 0].forEach(s => { if (!s) return; const [x, y] = toPx(T.x*s, T.y), on = i === UI.tuft;
    c.beginPath(); c.arc(x, y, on ? 5 : 3.5, 0, 7); c.fillStyle = on ? '#fff' : 'rgba(255,255,255,.75)'; c.fill(); c.lineWidth = 1.5; c.strokeStyle = '#1f1a17'; c.stroke(); })); },
  change(live){ if (live){ D.base.on = true; baseMesh.visible = true; D.base.preset = ''; drawBaseTex(); } else { commit(); syncPanel(); } },
  select(){ edbar($('#baseBar'), Ed.base); },
});
Ed.shape = VecEd($('#shapeEd'), {
  view: [-.62, -.1, .62, 1.06], maxH: 230, path: () => D && shapeById(UI.shape).path,
  clamp: (x, y) => [clamp(x, -.5, .5), clamp(y, 0, 1)],
  bg(c, toPx, S){ c.fillStyle = '#eef0ec'; c.fillRect(0, 0, S.W, S.H); const [x0, y0] = toPx(-.5, 0), [x1, y1] = toPx(.5, 1);
    c.fillStyle = '#fff'; c.fillRect(x0, y0, x1 - x0, y1 - y0); c.strokeStyle = '#c9c9c2'; c.lineWidth = 1; c.strokeRect(x0 + .5, y0 + .5, x1 - x0 - 1, y1 - y0 - 1);
    const [, r0] = toPx(0, -.1); c.fillStyle = LOOK.skin; c.fillRect(x0, r0, x1 - x0, y0 - r0);   // the root sits on the head
    if (shapeById(UI.shape).path.sym){ c.strokeStyle = 'rgba(31,26,23,.18)'; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(S.W/2, y0); c.lineTo(S.W/2, y1); c.stroke(); c.setLineDash([]); } },
  fill(c, toPx){ const R = shapeRes(UI.shape), [x0, y0] = toPx(-.5, 0), [x1, y1] = toPx(.5, 1); c.save(); c.clip(); c.fillStyle = D.color; c.fillRect(x0, y0, x1 - x0, y1 - y0);
    c.globalCompositeOperation = 'multiply'; c.drawImage(R.c, x0, y0, x1 - x0, y1 - y0); c.restore(); },
  change(live){ if (live){ drawShapeTex(UI.shape); drawThumbs(); } else { commit(); syncPanel(); } },
  select(){ shapeBar(); },
});

/* ---------- the camera, and touching the head ---------- */
const CAM = { yaw: .45, pitch: .16, dist: 4.6, yawT: null, pitchT: null, target: V(0, 4.68, 0),
  aim(th){ let d = (th + .3 - this.yaw) % (2*Math.PI); if (d > Math.PI) d -= 2*Math.PI; if (d < -Math.PI) d += 2*Math.PI; this.yawT = this.yaw + d; } };
function placeCam(){ const c = Math.cos(CAM.pitch), s = LOOK.headSize, ty = 4 + (CAM.target.y - 4)*s;
  camera.position.set(Math.sin(CAM.yaw)*c*CAM.dist*s, ty + Math.sin(CAM.pitch)*CAM.dist*s, Math.cos(CAM.yaw)*c*CAM.dist*s); camera.lookAt(0, ty, 0); }
function resize(){ const r = view.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); camera.aspect = r.width/Math.max(1, r.height);
  const small = r.width < 560; camera.fov = small ? 38 : 32; camera.updateProjectionMatrix(); }
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
function cast(e, objs){ const r = view.getBoundingClientRect(); ndc.set((e.clientX - r.left)/r.width*2 - 1, -(e.clientY - r.top)/r.height*2 + 1); ray.setFromCamera(ndc, camera); return ray.intersectObjects(objs, true); }
/* a card hit only counts where the card's shape is (not its empty corners) */
function hitTuft(e){
  for (const h of cast(e, tuftGroup.children)){ const T = D.tufts[h.object.userData.i]; if (!T) continue; const R = shapeRes(shapeById(T.shape).id); if (!R.alpha || !h.uv) return h;
    const X = Math.min(255, Math.floor(h.uv.x*256)), Y = Math.min(511, Math.floor((1 - h.uv.y)*512)); if (R.alpha[(Y*256 + X)*4 + 3] > 100) return h; }
  return null;
}
function mapAt(e){ const h = cast(e, [baseMesh])[0]; if (!h || !h.uv) return null; let x = h.uv.x*2 - 1, y = (1 - h.uv.y)*2 - 1; const r = Math.hypot(x, y); if (r > .98){ x *= .98/r; y *= .98/r; } return { x, y }; }
const PT = new Map(); let G = null;
view.addEventListener('pointerdown', e => {
  view.focus(); view.setPointerCapture(e.pointerId); PT.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (PT.size === 2){ const [a, b] = [...PT.values()]; G = { pinch: Math.hypot(a.x - b.x, a.y - b.y), dist: CAM.dist }; return; }
  G = { sx: e.clientX, sy: e.clientY, lx: e.clientX, ly: e.clientY, moved: false };
  if (!UI.placing){ const h = hitTuft(e); if (h){ const i = h.object.userData.i; if (i !== UI.tuft || UI.tab !== 'tufts') selectTuft(i); G.move = { i, side: h.object.userData.side }; } }
  CAM.yawT = CAM.pitchT = null;
});
view.addEventListener('pointermove', e => {
  if (!PT.has(e.pointerId)) return; PT.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (!G) return;
  if (G.pinch){ const [a, b] = [...PT.values()]; CAM.dist = clamp(G.dist*G.pinch/Math.max(10, Math.hypot(a.x - b.x, a.y - b.y)), 2.2, 9); return; }
  if (!G.moved && Math.hypot(e.clientX - G.sx, e.clientY - G.sy) > 5){ G.moved = true; view.classList.add('drag'); }
  if (!G.moved) return;
  if (G.move){ const m = mapAt(e); if (m){ const T = D.tufts[G.move.i]; T.x = m.x*G.move.side; T.y = m.y; rebuildTuft(G.move.i); placeKnob(); if (UI.tab === 'base') Ed.base.draw(); } }
  else { CAM.yaw -= (e.clientX - G.lx)*.008; CAM.pitch = clamp(CAM.pitch + (e.clientY - G.ly)*.006, -.7, 1.25); }
  G.lx = e.clientX; G.ly = e.clientY;
});
function endPointer(e){
  PT.delete(e.pointerId); view.classList.remove('drag'); if (!G) return;
  if (G.pinch){ if (PT.size < 2) G = null; return; }
  if (G.move && G.moved) commit();
  if (UI.placing && !G.moved){ const m = mapAt(e); if (m){ const src = D.tufts[UI.tuft], T = tuft(Object.assign(src ? clone(src) : {}, { x: m.x, y: m.y, shape: UI.shape, pair: false }));
    D.tufts.push(T); rebuildTuft(D.tufts.length - 1); setPlacing(false); selectTuft(D.tufts.length - 1); commit(); } }
  G = null;
}
view.addEventListener('pointerup', endPointer); view.addEventListener('pointercancel', endPointer);
view.addEventListener('wheel', e => { e.preventDefault(); CAM.dist = clamp(CAM.dist*Math.exp(e.deltaY*.0012), 2.2, 9); }, { passive: false });
addEventListener('keydown', e => {
  const k = e.key.toLowerCase(), typing = /input|select|textarea/i.test((e.target && e.target.tagName) || '');
  if ((e.ctrlKey || e.metaKey) && k === 'z' && !typing){ e.preventDefault(); stepHist(e.shiftKey ? 1 : -1); }
  else if ((e.ctrlKey || e.metaKey) && k === 'y' && !typing){ e.preventDefault(); stepHist(1); }
  else if (k === 'escape' && UI.placing) setPlacing(false);
});

/* ---------- the loop: a blink now and then, the camera easing to a tuft ---------- */
let last = performance.now(), nextBlink = 2.5, blinkT = 9;
function frame(now){
  requestAnimationFrame(frame);
  try {
    const dt = Math.min(.05, (now - last)/1000); last = now;
    if (CAM.yawT != null){ const d = CAM.yawT - CAM.yaw; CAM.yaw += d*Math.min(1, dt*6); if (Math.abs(d) < .002) CAM.yawT = null; }
    nextBlink -= dt; if (nextBlink <= 0){ nextBlink = 2.4 + Math.random()*3.2; blinkT = 0; }
    if (blinkT < .2){ blinkT += dt; composeFace(blinkT < .16 ? Math.sin(Math.PI*blinkT/.16) : 0); faceTex.needsUpdate = true; }
    placeCam();
    if (knob.visible){ const w = knob.getWorldPosition(V(0, 0, 0)), toCam = camera.position.clone().sub(w).normalize(), out = V(w.x, 0, w.z).normalize(); out.y = .6*clamp((w.y - 4 - .9*LOOK.headSize)/.4, 0, 1); knob.material.opacity = knobRing.material.opacity = toCam.dot(out.normalize()) < -.15 ? .25 : 1; }
    renderer.render(scene, camera);
  } catch (err){ window.GrugLoopErrors = (window.GrugLoopErrors || 0) + 1; if (window.GrugLoopErrors < 5) console.error(err); }
}

/* ---------- start: the player's own head and face ---------- */
async function readLook(){
  try { const rec = window.GrugOutfits && await GrugOutfits.activeRecord(); const L = rec && rec.look; if (!L) return;
    const hi = HEADS.findIndex(h => h.name.toLowerCase() === String(L.head || '').toLowerCase());
    if (hi >= 0) LOOK.head = hi;
    if (+L.headSize) LOOK.headSize = clamp(+L.headSize, .8, 1.3);
    ['skin', 'hairColor', 'browColor'].forEach(k => { if (/^#[0-9a-f]{6}$/i.test(L[k] || '')) LOOK[k] = L[k]; });
    ['eyes', 'brows', 'mouth'].forEach(k => { if (Number.isInteger(+L[k]) && L[k] !== '') LOOK[k] = +L[k]; });
  } catch (e) {}
}
function headPicker(){
  const s = $('#headPick'); s.innerHTML = ''; HEADS.forEach((h, i) => { const o = el('option', '', h.name); o.value = i; s.appendChild(o); }); s.value = LOOK.head;
  s.onchange = () => { LOOK.head = +s.value; rebuildHead(); rebuildBase(); rebuildTufts(); Ed.base.draw(); };
}
async function start(){
  await Promise.race([readLook(), new Promise(r => setTimeout(r, 2500))]);
  await facesReady;
  D = store.load() || defaultDesign(LOOK.hairColor);
  UI.shape = D.tufts[0] ? D.tufts[0].shape : D.shapes[0].id; UI.tuft = D.tufts.length ? 0 : -1;
  headPicker(); rebuildHead(); rebuildAll(); commit(); resize(); syncPanel();
  document.querySelectorAll('.tabs .btn').forEach(b => b.onclick = () => { UI.tab = b.dataset.tab; if (UI.placing) setPlacing(false); syncPanel(); });
  $('#undo').onclick = () => stepHist(-1); $('#redo').onclick = () => stepHist(1);
  addEventListener('resize', () => { resize(); Ed.base.draw(); Ed.shape.draw(); });
  requestAnimationFrame(frame);
  window.GrugHair.ready = true; dispatchEvent(new CustomEvent('grug:hair', { detail: 'ready' }));
}
window.GrugHair = {
  ready: false, LOOK, HEADS, UI, CAM,
  get design(){ return clone(D); },
  set(design){ D = clone(design); rebuildAll(); commit(); syncPanel(); },
  reset(){ D = defaultDesign(LOOK.hairColor); UI.tuft = 0; rebuildAll(); commit(); syncPanel(); },
  setHead(i){ LOOK.head = i; $('#headPick').value = i; rebuildHead(); rebuildBase(); rebuildTufts(); Ed.base.draw(); },
  tab(t){ UI.tab = t; syncPanel(); }, select: selectTuft, view: (yaw, pitch, dist) => { CAM.yaw = yaw; if (pitch != null) CAM.pitch = pitch; if (dist) CAM.dist = dist; CAM.yawT = null; },
  _ed: Ed, _symmetrize: symmetrize,
};
start();
})();
