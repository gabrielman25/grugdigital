/* ===== Grug Minecraft Skin Studio (/agents/minecraft/) =====
   A featureless blocky mannequin wearing a shirt and trousers, saved as a Minecraft skin: HD 128 x 128 (16 x 16 head, for
   Bedrock) or Standard 64 x 64 (8 x 8 head). The outfits are the Avatar Studio's Wardrobe, converted by
   src/minecraft/convert.py into clothing layers (agents/minecraft/skins/<id>-<res>.png: clothes only, skin transparent), or
   one painted in Gemini: the page renders two grey mannequins, Gemini paints the clothes on, and the painted picture is
   lined up and read back onto the skin. Everything stays in the browser. window.GrugMinecraft does what the panel does. */
(() => {
'use strict';
// a page may leave pieces out (the players' page, /minecraft/, has no Gemini, Roblox, colour or API panels): a missing
// element is a stub that quietly does nothing
const STUB = new Proxy(function(){}, { get: (t, k) => k === 'classList' ? { add(){}, remove(){}, toggle(){}, contains: () => false } :
  k === Symbol.toPrimitive ? () => '' : ['value', 'textContent', 'innerHTML', 'className'].includes(k) ? '' : STUB, set: () => true, apply: () => STUB });
const $ = s => document.querySelector(s) || STUB, $$ = s => [...document.querySelectorAll(s)];
const KIDS = document.documentElement.hasAttribute('data-kids');   // the players' page: plain words, wardrobe only
// a page with its own paste, drop and saving (/agents/minecraft/simple/): the engine starts bare, leaves the clipboard and
// drops alone, and doesn't read or write grug.mcskin.v1
const OWN = document.documentElement.hasAttribute('data-own-input');
const cnv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const ctx2 = c => c.getContext('2d', { willReadFrequently: true });
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const slug = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
const hex = c => '#' + c.map(v => (v | 0).toString(16).padStart(2, '0')).join('');
const unhex = h => { const m = /^#?([0-9a-f]{6})$/i.exec(String(h).trim()); if (!m) return null; const n = parseInt(m[1], 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const toast = m => { if (window.GRUG_SAID) GRUG_SAID(m, 2600); };   // said in the button that was pressed, or beside it (static/grug/said.js)
const emit = type => dispatchEvent(new CustomEvent('grug:minecraft', { detail: { type } }));

/* ================================================================
   The Minecraft skin layout, in 64 x 64 units (HD doubles every number)
   ================================================================ */
const box = (u, v, w, h, d) => ({ U: [u + d, v, w, d], D: [u + d + w, v, w, d], R: [u, v + d, d, h], F: [u + d, v + d, w, h], L: [u + d + w, v + d, d, h], B: [u + 2 * d + w, v + d, w, h] });
const UV = { head: box(0, 0, 8, 8, 8), body: box(16, 16, 8, 12, 4), rarm: box(40, 16, 4, 12, 4), larm: box(32, 48, 4, 12, 4), rleg: box(0, 16, 4, 12, 4), lleg: box(16, 48, 4, 12, 4) };
// the model, in skin pixels, feet on the ground, facing +z; the character's right is -x
const GEO = { head: { min: [-4, 24, -4], max: [4, 32, 4] }, body: { min: [-4, 12, -2], max: [4, 24, 2] }, rarm: { min: [-8, 12, -2], max: [-4, 24, 2] },
  larm: { min: [4, 12, -2], max: [8, 24, 2] }, rleg: { min: [-4, 0, -2], max: [0, 12, 2] }, lleg: { min: [0, 0, -2], max: [4, 12, 2] } };
const PARTS = ['head', 'body', 'rarm', 'larm', 'rleg', 'lleg'], FACES = ['F', 'B', 'R', 'L', 'U', 'D'];
const TOP_PARTS = ['body', 'rarm', 'larm'], BOTTOM_PARTS = ['rleg', 'lleg'];
const MIRROR = { head: 'head', body: 'body', rarm: 'larm', larm: 'rarm', rleg: 'lleg', lleg: 'rleg' }, MIRROR_FACE = { F: 'F', B: 'B', R: 'L', L: 'R', U: 'U', D: 'D' };
const NORMAL = { F: [0, 0, 1], B: [0, 0, -1], R: [-1, 0, 0], L: [1, 0, 0], U: [0, 1, 0], D: [0, -1, 0] };
/* A face's texture runs as Minecraft unfolds it: the side strip left of the front is the character's right, tops have the
   front edge at the bottom row. (fx, fy) in 0..1 across the face's rectangle in the skin. */
function facePoint(g, f, fx, fy){
  const [x0, y0, z0] = g.min, [x1, y1, z1] = g.max, w = x1 - x0, h = y1 - y0, d = z1 - z0;
  switch (f) {
    case 'F': return [x0 + fx * w, y1 - fy * h, z1];
    case 'B': return [x1 - fx * w, y1 - fy * h, z0];
    case 'R': return [x0, y1 - fy * h, z0 + fx * d];
    case 'L': return [x1, y1 - fy * h, z1 - fx * d];
    case 'U': return [x0 + fx * w, y1, z0 + fy * d];
    default:  return [x0 + fx * w, y0, z0 + fy * d];   // D
  }
}
function faceLocal(g, f, p){
  const [x0, y0, z0] = g.min, [x1, y1, z1] = g.max, w = x1 - x0, h = y1 - y0, d = z1 - z0;
  switch (f) {
    case 'F': return [(p[0] - x0) / w, (y1 - p[1]) / h];
    case 'B': return [(x1 - p[0]) / w, (y1 - p[1]) / h];
    case 'R': return [(p[2] - z0) / d, (y1 - p[1]) / h];
    case 'L': return [(z1 - p[2]) / d, (y1 - p[1]) / h];
    default:  return [(p[0] - x0) / w, (p[2] - z0) / d];   // U, D
  }
}
const isHand = (part, f, fy) => (part === 'rarm' || part === 'larm') && (f === 'D' || (f !== 'U' && fy > 11 / 12));

/* ================================================================
   State, skin tones, colour sliders
   ================================================================ */
const SKINS = [['Pastel brown', [255, 204, 153]], ['Light orange', [234, 184, 146]], ['Nougat', [204, 142, 105]], ['Dark orange', [160, 95, 53]],
  ['Brown', [124, 92, 70]], ['Reddish brown', [105, 64, 40]], ['Bright yellow', [245, 205, 48]], ['Medium stone grey', [163, 162, 165]]];
const ADJ = [['brightness', 'Brightness', -50, 50], ['contrast', 'Contrast', -50, 50], ['saturation', 'Saturation', -100, 100]];
const STORE = 'grug.mcskin.v1';
const state = { name: '', res: 128, tone: [234, 184, 146], top: 'look-grug', bottom: 'look-grug', adj: { brightness: 0, contrast: 0, saturation: 0 },
  outfit: '', painted: null, paintedAt: 0, rbx: { shirt: null, pants: null } };   // rbx: pieces converted from Roblox catalog pictures
let items = [], themes = [], tab = 'top', theme = 'All';
// the folder this script was loaded from (/agents/minecraft/ on the site; the zip's root in the itch.io build)
const HOME = (() => { try { return new URL('.', document.currentScript.src).href; } catch (e) { return '/agents/minecraft/'; } })();
const BASE = HOME + 'skins/';

function save(){
  if (OWN) return;
  try {
    const o = { name: state.name, res: state.res, tone: state.tone, top: state.top, bottom: state.bottom, adj: state.adj, outfit: state.outfit };
    if (state.painted) o.painted = { 64: state.painted[64].toDataURL(), 128: state.painted[128].toDataURL(), at: state.paintedAt };
    o.rbx = {}; ['shirt', 'pants'].forEach(k => { const L = state.rbx[k]; if (L) o.rbx[k] = { 64: L[64].toDataURL(), 128: L[128].toDataURL(), under: !!L.under, name: L.name || '' }; });
    localStorage.setItem(STORE, JSON.stringify(o));
  } catch (e) {}
}
async function restore(){
  if (OWN) { state.top = state.bottom = 'none'; return; }
  let o; try { o = JSON.parse(localStorage.getItem(STORE) || 'null'); } catch (e) {}
  if (!o) return;
  if (typeof o.name === 'string') state.name = o.name.slice(0, 24);
  if (o.res === 64 || o.res === 128) state.res = o.res;
  if (Array.isArray(o.tone) && o.tone.length === 3) state.tone = o.tone.map(v => clamp(v | 0, 0, 255));
  if (o.adj) ADJ.forEach(([k, , lo, hi]) => { if (typeof o.adj[k] === 'number') state.adj[k] = clamp(Math.round(o.adj[k]), lo, hi); });
  if (typeof o.outfit === 'string') state.outfit = o.outfit;
  if (o.painted && o.painted[64] && o.painted[128]) {
    try { state.painted = { 64: await canvasFrom(o.painted[64]), 128: await canvasFrom(o.painted[128]) }; state.paintedAt = o.painted.at || 1; } catch (e) {}
  }
  if (o.rbx) for (const k of ['shirt', 'pants']) { const L = o.rbx[k]; if (!L || !L[64] || !L[128]) continue;
    try { state.rbx[k] = { 64: await canvasFrom(L[64]), 128: await canvasFrom(L[128]), under: !!L.under, name: L.name || '' }; } catch (e) {} }
  if (o.top) state.top = o.top; if (o.bottom) state.bottom = o.bottom;
}
const loadImg = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('Could not load ' + String(src).slice(0, 80))); i.src = src; });
async function canvasFrom(src){ const i = await loadImg(src); const c = cnv(i.naturalWidth, i.naturalHeight); c.getContext('2d').drawImage(i, 0, 0); return c; }

/* the clothes' colour: saturation, then contrast, then brightness. The skin tone is never touched. */
function adjust(src){
  const { brightness: b, contrast: c, saturation: s } = state.adj;
  if (!b && !c && !s) return src;
  const out = cnv(src.width, src.height), x = ctx2(out); x.drawImage(src, 0, 0);
  const id = x.getImageData(0, 0, out.width, out.height), d = id.data;
  const sk = 1 + s / 100, ck = 1 + c / 100, bk = 1 + b / 100;
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    let r = d[i], g = d[i + 1], bl = d[i + 2];
    const L = 0.2126 * r + 0.7152 * g + 0.0722 * bl;
    r = L + (r - L) * sk; g = L + (g - L) * sk; bl = L + (bl - L) * sk;
    r = (r - 128) * ck + 128; g = (g - 128) * ck + 128; bl = (bl - 128) * ck + 128;
    d[i] = r * bk; d[i + 1] = g * bk; d[i + 2] = bl * bk;
  }
  x.putImageData(id, 0, 0); return out;
}

/* ---------- the clothing layers ---------- */
const layerCache = new Map();
function layer(id, res){
  if (id === 'painted') return Promise.resolve(state.painted ? state.painted[res] : null);
  if (id === 'rbx-shirt' || id === 'rbx-pants') { const L = state.rbx[id.slice(4)]; return Promise.resolve(L ? L[res] : null); }
  if (!id || id === 'none') return Promise.resolve(null);
  const k = id + '-' + res;
  if (!layerCache.has(k)) layerCache.set(k, canvasFrom(`${BASE}${id}-${res}.png`).catch(e => { layerCache.delete(k); throw e; }));
  return layerCache.get(k);
}
function composeSkin(res, tone, top, bottom, under, parts){   // under: the bottoms paint the torso too (Roblox pants), shown wherever the top leaves it bare
  const s = res / 64, c = cnv(res, res), x = ctx2(c);   // parts: { head, body, rarm, larm, rleg, lleg } colours (a Roblox player's body colours), else all the tone
  const col = p => hex(parts && parts[p] || tone);
  PARTS.forEach(p => { x.fillStyle = col(p); FACES.forEach(f => { const [u, v, w, h] = UV[p][f]; x.fillRect(u * s, v * s, w * s, h * s); }); });
  const lay = (L, parts) => L && parts.forEach(p => FACES.forEach(f => { const [u, v, w, h] = UV[p][f]; x.drawImage(L, u * s, v * s, w * s, h * s, u * s, v * s, w * s, h * s); }));
  if (under) lay(bottom, TOP_PARTS);
  lay(top, TOP_PARTS); lay(bottom, BOTTOM_PARTS);
  // the hands: 1 pixel at 64, 2 at 128, and the arm ends
  ['rarm', 'larm'].forEach(p => { x.fillStyle = col(p); 'FBLR'.split('').forEach(f => { const [u, v, w, h] = UV[p][f]; x.fillRect(u * s, (v + h - 1) * s, w * s, s); });
    const [u, v, w, h] = UV[p].D; x.fillRect(u * s, v * s, w * s, h * s); });
  return c;
}

let skin = null, buildN = 0;
async function rebuild(){
  const n = ++buildN;
  let top = null, bottom = null;
  try { [top, bottom] = await Promise.all([layer(state.top, state.res), layer(state.bottom, state.res)]); }
  catch (e) { console.error(e); toast("Couldn't load that outfit"); }
  if (n !== buildN) return;
  skin = composeSkin(state.res, state.tone, top && adjust(top), bottom && adjust(bottom), state.bottom === 'rbx-pants' && state.rbx.pants && state.rbx.pants.under, state.parts);
  view.setTexture(window.GrugCode && GrugCode.on && !window.GRUG_IN ? GrugCode.shown(skin) : skin);   // watermarked while the Grug Code step is on and the skin isn't paid for
  const f = $('#flat'); f.width = f.height = state.res; f.getContext('2d').drawImage(skin, 0, 0);
  drawPanel(); save(); emit('skin');
}

/* ================================================================
   The 3D view (WebGL)
   ================================================================ */
const view = (() => {
  const c = $('#view'), gl = c.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: false, preserveDrawingBuffer: true });
  const stub = { setTexture(){}, cam(){}, walk(){}, png: () => null };
  if (!gl) { $('#mv').insertAdjacentHTML('beforeend', '<p style="position:absolute;inset:40% 10% auto;text-align:center;color:#9da1a9">This browser has no WebGL, so there\'s no 3D preview. The skin file below still works.</p>'); return stub; }
  const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec3 p;attribute vec2 t;attribute vec3 n;uniform mat4 M,V,P;varying vec2 vt;varying vec3 vn;void main(){vt=t;vn=(M*vec4(n,0.)).xyz;gl_Position=P*V*M*vec4(p,1.);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision mediump float;uniform sampler2D tex;uniform float mode;varying vec2 vt;varying vec3 vn;void main(){if(mode>.5){float r=length(vt*2.-1.);gl_FragColor=vec4(0.,0.,0.,(1.-smoothstep(.15,1.,r))*.35);return;}vec4 c=texture2D(tex,vt);if(c.a<.5)discard;vec3 L=normalize(vec3(-.35,.85,.55));float d=max(dot(normalize(vn),L),0.);gl_FragColor=vec4(c.rgb*(.6+.45*d),1.);}'));
  gl.linkProgram(pr); gl.useProgram(pr);
  const A = { p: gl.getAttribLocation(pr, 'p'), t: gl.getAttribLocation(pr, 't'), n: gl.getAttribLocation(pr, 'n') };
  const U = { M: gl.getUniformLocation(pr, 'M'), V: gl.getUniformLocation(pr, 'V'), P: gl.getUniformLocation(pr, 'P'), mode: gl.getUniformLocation(pr, 'mode') };
  const mesh = {};
  const idx = []; for (let f = 0; f < 6; f++) idx.push(f * 4, f * 4 + 1, f * 4 + 2, f * 4, f * 4 + 2, f * 4 + 3);
  const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
  PARTS.forEach(p => {
    const v = [];
    FACES.forEach(f => { const [u0, v0, w, h] = UV[p][f], e = 0.01;
      [[0, 0], [1, 0], [1, 1], [0, 1]].forEach(([fx, fy]) => { v.push(...facePoint(GEO[p], f, fx, fy), (u0 + e + fx * (w - 2 * e)) / 64, (v0 + e + fy * (h - 2 * e)) / 64, ...NORMAL[f]); }); });
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); mesh[p] = b;
  });
  const shadow = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, shadow);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-11, 0, -11, 0, 0, 0, 1, 0, 11, 0, -11, 1, 0, 0, 1, 0, 11, 0, 11, 1, 1, 0, 1, 0, -11, 0, 11, 0, 1, 0, 1, 0]), gl.STATIC_DRAW);
  const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
  [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([200, 200, 200, 255]));
  gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

  const m4 = () => { const o = new Float32Array(16); o[0] = o[5] = o[10] = o[15] = 1; return o; };
  const mul = (a, b) => { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = s; } return o; };
  const tr = (x, y, z) => { const o = m4(); o[12] = x; o[13] = y; o[14] = z; return o; };
  const rx = a => { const o = m4(), C = Math.cos(a), S = Math.sin(a); o[5] = C; o[6] = S; o[9] = -S; o[10] = C; return o; };
  const rz = a => { const o = m4(), C = Math.cos(a), S = Math.sin(a); o[0] = C; o[1] = S; o[4] = -S; o[5] = C; return o; };
  const persp = (fov, asp, n, f) => { const t = 1 / Math.tan(fov / 2), o = new Float32Array(16); o[0] = t / asp; o[5] = t; o[10] = (f + n) / (n - f); o[11] = -1; o[14] = 2 * f * n / (n - f); return o; };
  const look = (e, c) => { const z = norm(sub(e, c)), x = norm(cross([0, 1, 0], z)), y = cross(z, x), o = m4();
    o[0] = x[0]; o[4] = x[1]; o[8] = x[2]; o[1] = y[0]; o[5] = y[1]; o[9] = y[2]; o[2] = z[0]; o[6] = z[1]; o[10] = z[2];
    o[12] = -(x[0] * e[0] + x[1] * e[1] + x[2] * e[2]); o[13] = -(y[0] * e[0] + y[1] * e[1] + y[2] * e[2]); o[14] = -(z[0] * e[0] + z[1] * e[1] + z[2] * e[2]); return o; };
  const PIV = { rarm: [-6, 22, 0], larm: [6, 22, 0], rleg: [-2, 12, 0], lleg: [2, 12, 0] };
  const FRONT = -0.5, cam = { yaw: FRONT, pitch: 0.14, dist: 64, tyaw: FRONT };
  let walking = false, t0 = performance.now(), dragging = null, dirty = true, auto = false, spinning = null;   // spinning: a showcase turn { from, at, ms }

  function frame(now){
    requestAnimationFrame(frame);
    if (document.hidden) return;
    const t = (now - t0) / 1000;
    if (spinning) { const k = Math.min(1, (now - spinning.at) / spinning.ms), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; cam.yaw = spinning.from + e * Math.PI * 2; if (k >= 1) spinning = null; }
    if (auto) { cam.yaw += (cam.tyaw - cam.yaw) * 0.12; if (Math.abs(cam.tyaw - cam.yaw) < 0.002) { cam.yaw = cam.tyaw; auto = false; } }
    const dpr = Math.min(devicePixelRatio || 1, 2), W = Math.round(c.clientWidth * dpr), H = Math.round(c.clientHeight * dpr);
    if (!W || !H) return;
    if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
    gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const dist = cam.dist * (W < H ? 1.15 : 1), tgt = [0, 16, 0], e = [tgt[0] + dist * Math.sin(cam.yaw) * Math.cos(cam.pitch), tgt[1] + dist * Math.sin(cam.pitch), tgt[2] + dist * Math.cos(cam.yaw) * Math.cos(cam.pitch)];
    gl.uniformMatrix4fv(U.P, false, persp(0.62, W / H, 4, 400)); gl.uniformMatrix4fv(U.V, false, look(e, tgt));
    const sw = walking ? Math.sin(t * 5.5) * 0.65 : 0, idle = Math.sin(t * 1.3) * 0.045;
    const rot = { rarm: mul(rx(sw), rz(-0.035 - idle)), larm: mul(rx(-sw), rz(0.035 + idle)), rleg: rx(-sw), lleg: rx(sw) };
    const bind = b => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(A.p); gl.vertexAttribPointer(A.p, 3, gl.FLOAT, false, 32, 0);
      gl.enableVertexAttribArray(A.t); gl.vertexAttribPointer(A.t, 2, gl.FLOAT, false, 32, 12); gl.enableVertexAttribArray(A.n); gl.vertexAttribPointer(A.n, 3, gl.FLOAT, false, 32, 20); };
    gl.uniform1f(U.mode, 0);
    PARTS.forEach(p => { bind(mesh[p]); const P = PIV[p]; gl.uniformMatrix4fv(U.M, false, P ? mul(mul(tr(...P), rot[p]), tr(-P[0], -P[1], -P[2])) : m4()); gl.drawElements(gl.TRIANGLES, 36, gl.UNSIGNED_SHORT, 0); });
    gl.uniform1f(U.mode, 1); gl.depthMask(false); bind(shadow); gl.uniformMatrix4fv(U.M, false, tr(0, 0.02, 0)); gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0); gl.depthMask(true);
  }
  requestAnimationFrame(frame);
  c.addEventListener('pointerdown', e => { dragging = { x: e.clientX, y: e.clientY }; auto = false; spinning = null; c.setPointerCapture(e.pointerId); c.classList.add('drag'); });
  c.addEventListener('pointermove', e => { if (!dragging) return; cam.yaw -= (e.clientX - dragging.x) * 0.01; cam.pitch = clamp(cam.pitch + (e.clientY - dragging.y) * 0.006, -0.35, 0.95); dragging = { x: e.clientX, y: e.clientY }; });
  const up = () => { dragging = null; c.classList.remove('drag'); };
  c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
  c.addEventListener('wheel', e => { e.preventDefault(); cam.dist = clamp(cam.dist * (1 + Math.sign(e.deltaY) * 0.08), 34, 120); }, { passive: false });
  c.addEventListener('dblclick', () => api.cam('front'));
  const api = {
    setTexture(canvas){ gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas); },
    cam(which){ const two = Math.PI * 2, base = which === 'back' ? FRONT + Math.PI : FRONT; cam.tyaw = base + Math.round((cam.yaw - base) / two) * two; cam.pitch = 0.14; auto = true; },
    walk(on){ walking = on == null ? !walking : !!on; return walking; },
    spin(ms){ const two = Math.PI * 2; auto = false; cam.pitch = 0.14; spinning = { from: FRONT + Math.round((cam.yaw - FRONT) / two) * two, at: performance.now(), ms: ms || 2600 }; },   // one full turn, ending face on
    png: () => c.toDataURL('image/png'),
  };
  return api;
})();

/* ================================================================
   The panel
   ================================================================ */
function drawPanel(){
  $$('.res .seg button').forEach(b => b.classList.toggle('on', +b.dataset.res === state.res));
  $('#resBig').innerHTML = KIDS ? (state.res === 128 ? 'Super sharp (HD)<span>For Minecraft on phones, tablets and Windows (Bedrock)</span>' : 'Classic<span>Works in every Minecraft, Java too</span>')
    : state.res === 128 ? 'HD skin · 128 × 128<span>16 × 16 head · Minecraft Bedrock</span>' : 'Standard skin · 64 × 64<span>8 × 8 head · Minecraft Java and Bedrock</span>';
  $('#tagRes').innerHTML = state.res === 128 ? '<b>HD 128 × 128</b> · 16 × 16 head' : '<b>Standard 64 × 64</b> · 8 × 8 head';
  $$('#tones .tone').forEach(b => b.classList.toggle('on', b.dataset.hex === hex(state.tone)));
  if (document.activeElement !== $('#name')) $('#name').value = state.name;
  ADJ.forEach(([k]) => { const r = $('#adj_' + k); if (r && document.activeElement !== r) r.value = state.adj[k]; const o = $('#adjv_' + k); if (o) o.textContent = (state.adj[k] > 0 ? '+' : '') + state.adj[k]; });
  $('#download').textContent = KIDS ? 'Download my skin' : 'Download ' + fileName();
  if (document.activeElement !== $('#desc') && state.outfit && !$('#desc').value) $('#desc').value = state.outfit;
  $('#next span').textContent = status().next;
}
const fileName = () => (state.name.trim().replace(/[\\/:*?"<>|]+/g, '').replace(/\s+/g, '-') || 'grug-skin') + (state.res === 128 ? '-hd' : '') + '.png';

$('#tones').innerHTML = SKINS.map(([n, c]) => `<button class="tone" title="${esc(n)}" aria-label="${esc(n)}" data-hex="${hex(c)}" style="background:${hex(c)}"></button>`).join('') +
  '<label class="tone-pick" title="Any colour">+<input type="color" id="toneAny" aria-label="Any skin colour"></label>';
$('#tones').addEventListener('click', e => { const b = e.target.closest('.tone'); if (b) set({ skin: b.dataset.hex }); });
$('#toneAny').addEventListener('input', e => set({ skin: e.target.value }));
$$('.res .seg button').forEach(b => b.addEventListener('click', () => set({ res: +b.dataset.res })));
$('#name').addEventListener('input', e => { state.name = e.target.value.slice(0, 24); drawPanel(); save(); });

$('#adj').innerHTML = ADJ.map(([k, n, lo, hi]) => `<label for="adj_${k}">${n}</label><input type="range" id="adj_${k}" min="${lo}" max="${hi}" step="1" value="0"><output id="adjv_${k}">0</output>`).join('');
let adjT = 0;
ADJ.forEach(([k]) => $('#adj_' + k).addEventListener('input', e => { state.adj[k] = +e.target.value; $('#adjv_' + k).textContent = (state.adj[k] > 0 ? '+' : '') + state.adj[k];
  clearTimeout(adjT); adjT = setTimeout(() => { rebuild(); drawThumbs(); }, 40); }));
$('#adjReset').addEventListener('click', () => set({ brightness: 0, contrast: 0, saturation: 0 }));
$('#adjCopy').addEventListener('click', async () => {
  const t = JSON.stringify(state.adj);
  try { await navigator.clipboard.writeText(t); $('#outfitMsg').textContent = 'Copied ' + t; $('#outfitMsg').className = 'msg ok'; }
  catch (e) { $('#outfitMsg').textContent = t; $('#outfitMsg').className = 'msg'; }
});
$$('[data-cam]').forEach(b => b.addEventListener('click', () => view.cam(b.dataset.cam)));
$('#walk').addEventListener('click', e => e.currentTarget.classList.toggle('on', view.walk()));

/* ---------- the Wardrobe ---------- */
$$('.tabs button').forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));
function setTab(t){
  tab = t;
  $$('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === t));
  $('#wardrobe').hidden = t === 'paint' || t === 'roblox'; $('#paint').hidden = t !== 'paint'; $('#roblox').hidden = t !== 'roblox';
  if (t === 'paint') ensureReference();
  else if (t !== 'roblox') renderGrid();
}
function renderGrid(){
  if (tab === 'paint' || tab === 'roblox') return;
  const counts = { All: items.length }; items.forEach(i => { counts[i.theme] = (counts[i.theme] || 0) + 1; });
  $('#themes').innerHTML = ['All'].concat(themes.filter(t => counts[t])).map(t => `<button class="${t === theme ? 'on' : ''}" data-theme="${esc(t)}">${esc(t)}</button>`).join('');
  const mine = [];
  if (state.painted && !KIDS) mine.push({ id: 'painted', name: 'Your painted outfit', theme: 'Gemini' });
  if (tab === 'top' && state.rbx.shirt && !KIDS) mine.push({ id: 'rbx-shirt', name: state.rbx.shirt.name || 'Roblox shirt', theme: 'From Roblox' });
  if (tab === 'bottom' && state.rbx.pants && !KIDS) mine.push({ id: 'rbx-pants', name: state.rbx.pants.name || 'Roblox pants', theme: 'From Roblox' });
  mine.push({ id: 'none', name: tab === 'top' ? (KIDS ? 'No shirt' : 'No top') : (KIDS ? 'No pants' : 'No bottoms'), theme: KIDS ? 'Nothing' : 'Bare' });
  const list = mine.concat(items.filter(i => theme === 'All' || i.theme === theme));
  const cur = tab === 'top' ? state.top : state.bottom;
  $('#grid').innerHTML = list.map(i => `<button class="it${i.id === cur ? ' on' : ''}" data-id="${esc(i.id)}" title="${esc(i.desc || i.name)}"><canvas width="64" height="64" data-thumb="${esc(i.id)}"></canvas>${esc(i.name)}<small>${esc(i.theme)}</small></button>`).join('');
  drawThumbs();
}
$('#themes').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { theme = b.dataset.theme; renderGrid(); } });
$('#grid').addEventListener('click', e => { const b = e.target.closest('.it'); if (!b) return;
  const it = items.find(i => i.id === b.dataset.id) || { name: b.textContent.trim() };
  set(tab === 'top' ? { top: b.dataset.id } : { bottom: b.dataset.id }).then(() => toast(tab === 'top' ? `${KIDS ? 'Shirt' : 'Top'}: ${it.name}` : `${KIDS ? 'Pants' : 'Bottoms'}: ${it.name}`)); });
let thumbN = 0;
async function drawThumbs(){
  const n = ++thumbN, cs = $$('#grid canvas[data-thumb]'), res = state.res, s = res / 64;
  for (const c of cs) {
    let L; try { L = await layer(c.dataset.thumb, res); } catch (e) { continue; }
    if (n !== thumbN) return;
    const A = L && adjust(L), sk = composeSkin(res, state.tone, A, A, c.dataset.thumb === 'rbx-pants'), x = c.getContext('2d');
    x.imageSmoothingEnabled = false; x.clearRect(0, 0, 64, 64);
    const k = 4 / s;   // canvas pixels per skin pixel: 16 skin units across 64 canvas pixels
    const put = (part, f, sx, sy, sw, sh, dx, dy) => { const [u, v] = UV[part][f]; x.drawImage(sk, (u + sx) * s, (v + sy) * s, sw * s, sh * s, dx * 4, dy * 4, sw * 4, sh * 4); };
    if (tab === 'top') {   // the shirt: head's chin, body and both arms from the front
      put('head', 'F', 0, 6, 8, 2, 4, 0); put('body', 'F', 0, 0, 8, 12, 4, 2); put('rarm', 'F', 0, 0, 4, 12, 0, 2); put('larm', 'F', 0, 0, 4, 12, 12, 2);
    } else {                // the trousers: the waist and both legs from the front
      put('body', 'F', 0, 10, 8, 2, 4, 1); put('rleg', 'F', 0, 0, 4, 12, 4, 3); put('lleg', 'F', 0, 0, 4, 12, 8, 3);
    }
    void k;
  }
}

/* ================================================================
   Painting in Gemini: the reference picture, the prompt, the paste, the line-up, the read-back
   ================================================================ */
const REF = { W: 1536, H: 1024, BAND: 84 };
const REF_COLOR = { body: [127, 164, 214], rarm: [221, 154, 157], larm: [160, 214, 152], rleg: [218, 198, 118], lleg: [177, 148, 214] };
const EXPLODE = { head: [0, 5, 0], body: [0, 0, 0], rarm: [-4.5, 0, 0], larm: [4.5, 0, 0], rleg: [-3, -4.5, 0], lleg: [3, -4.5, 0] };
const PITCH = 0.36;
// a smaller head in the picture only (the skin keeps the real one): a full Minecraft head hides the top of the chest
const REF_GEO = { ...GEO, head: { min: [-2.5, 24, -2], max: [2.5, 28.5, 2] } };
const VIEWS = [{ yaw: -Math.PI / 4, explode: false, label: 'FRONT VIEW (STANDING)' }, { yaw: Math.PI * 3 / 4, explode: true, label: 'BACK VIEW (EXPLODED)' }];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
let ref = null;   // { canvas, id (Int8: 0 none, else 1 + view*6 + part), face (Uint8), fx, fy (Float32), shade[view][face], tone, outline, bbox }

function buildReference(paintWith){   // paintWith: a skin canvas to paint the clothes from (the self-test); otherwise the grey-and-colour mannequins
  const tone = state.tone.slice(), { W, H, BAND } = REF;
  const tex = paintWith ? ctx2(paintWith).getImageData(0, 0, paintWith.width, paintWith.height) : null, ts = tex ? paintWith.width / 64 : 0;
  const V = VIEWS.map(v => {
    const cv = [Math.sin(v.yaw) * Math.cos(PITCH), Math.sin(PITCH), Math.cos(v.yaw) * Math.cos(PITCH)], r = [Math.cos(v.yaw), 0, -Math.sin(v.yaw)], u = norm(cross(cv, r));
    const boxes = PARTS.map(p => { const o = v.explode ? EXPLODE[p] : [0, 0, 0], g = REF_GEO[p]; return { p, min: [g.min[0] + o[0], g.min[1] + o[1], g.min[2] + o[2]], max: [g.max[0] + o[0], g.max[1] + o[1], g.max[2] + o[2]], o }; });
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    boxes.forEach(b => { for (let i = 0; i < 8; i++) { const P = [i & 1 ? b.max[0] : b.min[0], i & 2 ? b.max[1] : b.min[1], i & 4 ? b.max[2] : b.min[2]]; const a = dot(P, r), bb = dot(P, u);
      x0 = Math.min(x0, a); x1 = Math.max(x1, a); y0 = Math.min(y0, bb); y1 = Math.max(y1, bb); } });
    const L = norm([cv[0] * 0.75 - r[0] * 0.2, cv[1] * 0.75 + 0.55, cv[2] * 0.75 - r[2] * 0.2]);
    const raw = {}; FACES.forEach(f => { raw[f] = 0.62 + 0.42 * Math.max(0, dot(NORMAL[f], L)); });
    const mx = Math.max(...FACES.map(f => raw[f])), shade = {}; FACES.forEach(f => { shade[f] = raw[f] / mx; });
    return { ...v, cv, r, u, boxes, x0, x1, y0, y1, shade };
  });
  const margin = 40, scale = Math.min(...V.map(v => Math.min((W / 2 - 2 * margin) / (v.x1 - v.x0), (H - BAND - 2 * margin) / (v.y1 - v.y0))));
  V.forEach((v, i) => { v.ox = W / 4 + i * W / 2 - (v.x0 + v.x1) / 2 * scale; v.oy = BAND + (H - BAND) / 2 + (v.y0 + v.y1) / 2 * scale; });

  const id = new Int8Array(W * H), face = new Uint8Array(W * H), fxA = new Float32Array(W * H), fyA = new Float32Array(W * H), col = new Uint8ClampedArray(W * H * 4);
  const SS = [[0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]];
  const hit = (v, sx, sy) => {
    const a = (sx - v.ox) / scale, b = -(sy - v.oy) / scale, O = [v.r[0] * a + v.u[0] * b + v.cv[0] * 200, v.r[1] * a + v.u[1] * b + v.cv[1] * 200, v.r[2] * a + v.u[2] * b + v.cv[2] * 200], D = [-v.cv[0], -v.cv[1], -v.cv[2]];
    let best = null, bt = 1e9;
    for (const B of v.boxes) {
      let tn = -1e9, tf = 1e9, ax = -1;
      for (let k = 0; k < 3; k++) {
        if (Math.abs(D[k]) < 1e-9) { if (O[k] < B.min[k] || O[k] > B.max[k]) { tn = 1e9; break; } continue; }
        let t1 = (B.min[k] - O[k]) / D[k], t2 = (B.max[k] - O[k]) / D[k]; if (t1 > t2) { const s = t1; t1 = t2; t2 = s; }
        if (t1 > tn) { tn = t1; ax = k; } if (t2 < tf) tf = t2;
      }
      if (tn <= tf && tn > 0 && tn < bt) { bt = tn; best = { B, ax }; }
    }
    if (!best) return null;
    const P = [O[0] + D[0] * bt, O[1] + D[1] * bt, O[2] + D[2] * bt], k = best.ax, s = -Math.sign(D[k]);
    const f = k === 0 ? (s > 0 ? 'L' : 'R') : k === 1 ? (s > 0 ? 'U' : 'D') : (s > 0 ? 'F' : 'B');
    const g = REF_GEO[best.B.p], Pl = [P[0] - best.B.o[0], P[1] - best.B.o[1], P[2] - best.B.o[2]], [fx, fy] = faceLocal(g, f, Pl);
    return { p: best.B.p, f, fx: clamp(fx, 0, 1), fy: clamp(fy, 0, 1) };
  };
  for (let py = BAND; py < H; py++) for (let px = 0; px < W; px++) {
    const vi = px < W / 2 ? 0 : 1, v = V[vi];
    let r = 0, g = 0, b = 0, n = 0;
    for (let k = 0; k < 4; k++) {
      const h = hit(v, px + SS[k][0], py + SS[k][1]);
      if (k === 0 && h) { const i = py * W + px; id[i] = 1 + vi * 6 + PARTS.indexOf(h.p); face[i] = FACES.indexOf(h.f); fxA[i] = h.fx; fyA[i] = h.fy; }
      if (!h) { r += 255; g += 255; b += 255; continue; }
      let base = h.p === 'head' || isHand(h.p, h.f, h.fy) ? tone : REF_COLOR[h.p];
      if (tex && h.p !== 'head') { const [ru, rv, rw, rh] = UV[h.p][h.f], tx = Math.min(Math.floor((ru + h.fx * rw) * ts), (ru + rw) * ts - 1), ty = Math.min(Math.floor((rv + h.fy * rh) * ts), (rv + rh) * ts - 1), o = (ty * tex.width + tx) * 4; base = [tex.data[o], tex.data[o + 1], tex.data[o + 2]]; }
      const sh = v.shade[h.f];
      r += base[0] * sh; g += base[1] * sh; b += base[2] * sh; n++;
    }
    const i = (py * W + px) * 4; col[i] = r / 4; col[i + 1] = g / 4; col[i + 2] = b / 4; col[i + 3] = 255;
  }
  const canvas = cnv(W, H), x = ctx2(canvas);
  x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
  const im = new ImageData(col, W, H); for (let i = 0; i < BAND * W * 4; i += 4) { col[i] = col[i + 1] = col[i + 2] = col[i + 3] = 255; }
  x.putImageData(im, 0, 0);
  x.fillStyle = '#3d3d3d'; x.font = 'bold 22px Allo, Arial, sans-serif'; x.textAlign = 'center';
  V.forEach((v, i) => x.fillText(v.label, W / 4 + i * W / 2, 42));
  // the blue outlines for the line-up sheet, and the figures' bounding box
  const outline = cnv(W, H), ox = ctx2(outline), od = ox.createImageData(W, H);
  let bx0 = W, bx1 = 0, by0 = H, by1 = 0;
  for (let py = 1; py < H - 1; py++) for (let px = 1; px < W - 1; px++) {
    const i = py * W + px, a = id[i]; if (!a) continue;
    if (px < bx0) bx0 = px; if (px > bx1) bx1 = px; if (py < by0) by0 = py; if (py > by1) by1 = py;
    if (id[i - 1] !== a || id[i + 1] !== a || id[i - W] !== a || id[i + W] !== a) { const o = i * 4; od.data[o] = 30; od.data[o + 1] = 110; od.data[o + 2] = 255; od.data[o + 3] = 255; }
  }
  ox.putImageData(od, 0, 0);
  if (tex) return canvas;
  ref = { canvas, id, face, fx: fxA, fy: fyA, shade: V.map(v => v.shade), tone, outline, bbox: [bx0, by0, bx1, by1] };
  return ref;
}
let refT = 0;
function ensureReference(){ if (!ref || hex(ref.tone) !== hex(state.tone)) buildReference(); return ref; }
// the skin tone changed while the Paint tab is open: redraw the picture a moment later
const refreshRefSoon = () => { if (!ref) return; clearTimeout(refT); refT = setTimeout(() => { if (tab === 'paint') buildReference(); else ref = null; }, 250); };

function prompt(outfit){
  if (outfit != null) { state.outfit = String(outfit); $('#desc').value = state.outfit; save(); }
  const o = (state.outfit || '').trim() || 'a casual outfit with a t-shirt, jeans and sneakers';
  return `Add clothing to these two blocky Minecraft-style mannequins: ${o}.

Both are the same character wearing the same outfit. The left one shows the FRONT, standing. The right one shows the BACK as an exploded view: its arms, legs and head are pulled apart from the body so you can see the inner sides of the arms and legs and the sides of the body. Paint the outfit on every side you can see, including those inner sides and the tops of the shoulders and legs, and keep every block exactly where it is.

Paint the clothes flat onto the blocks like a Minecraft skin: the shirt or jacket covers the body and the arms, the trousers cover the legs, and the shoes are painted at the bottom of the legs. Leave the hands (the skin-coloured band at the bottom of each arm) and the heads bare, in exactly the skin colour they have now. Use clear colours and bold, simple patterns that still read when the picture is shrunk to a few pixels per block: strong shapes rather than fine detail.

Keep everything else exactly the same: same pose, camera angle, size, position, blocky proportions and plain white background. Don't add faces, hair, hats, capes, accessories, shadows or anything that changes the silhouette. Keep the lighting soft and even.`;
}
const templateBlob = () => new Promise(r => ensureReference().canvas.toBlob(r, 'image/png'));
const CLICK_NOTE = 'The clipboard needs a real click: click the "Copy picture" / "Copy prompt" button on the page instead of calling this from code.';
const within = (p, ms) => Promise.race([p, new Promise((_, j) => setTimeout(() => j(new Error('timeout')), ms))]);
async function copyTemplate(){
  try { await within(navigator.clipboard.write([new ClipboardItem({ 'image/png': templateBlob() })]), 5000); toast('Picture copied. Paste it into Gemini.'); emit('copy'); return true; }
  catch (e) { toast("Couldn't copy the picture here. Use Save the picture instead."); return CLICK_NOTE; }
}
async function copyPrompt(outfit){
  const t = prompt(outfit);
  try { await within(navigator.clipboard.writeText(t), 5000); toast('Prompt copied. Paste it after the picture, then send.'); return true; }
  catch (e) { return CLICK_NOTE; }
}
async function downloadTemplate(){ const b = await templateBlob(); dl(URL.createObjectURL(b), 'minecraft-skin-reference.png'); return 'minecraft-skin-reference.png'; }
function dl(url, name){ const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000); }

$('#desc').addEventListener('input', e => { state.outfit = e.target.value; save(); drawPanel(); });
const needDesc = () => { if ($('#desc').value.trim()) return true; say('Describe the outfit first: garments, colours, patterns, shoes.', 'err'); $('#desc').focus(); return false; };
const say = (t, kind) => { const m = $('#outfitMsg'); m.textContent = t; m.className = 'msg' + (kind ? ' ' + kind : ''); };
$('#copyPic').addEventListener('click', async () => { const r = await copyTemplate(); say(r === true ? 'Picture copied. Paste it into Gemini.' : "Couldn't copy here: use Save the picture and attach it in Gemini.", r === true ? 'ok' : 'err'); });
$('#copyPrompt').addEventListener('click', async () => { if (!needDesc()) return; const r = await copyPrompt($('#desc').value); say(r === true ? 'Prompt copied. Paste it after the picture in Gemini, then send.' : "Couldn't copy here: select the text of the prompt from GrugMinecraft.prompt().", r === true ? 'ok' : 'err'); });
$('#dlTpl').addEventListener('click', () => downloadTemplate());
$('#choose').addEventListener('click', () => $('#file').click());
$('#file').addEventListener('change', e => { const f = e.target.files[0]; if (f) loadPainted(f).catch(err => toast(err.message)); e.target.value = ''; });
$('#rFile').addEventListener('change', e => { const f = e.target.files[0]; if (f) { setTab('roblox'); takePicture(f); } e.target.value = ''; });
$('#rChoose').addEventListener('click', () => $('#rFile').click());
$('#rDrop').addEventListener('click', () => $('#rFile').click());
$('#rDrop').addEventListener('dragover', () => $('#rDrop').classList.add('over'));
$('#rDrop').addEventListener('dragleave', () => $('#rDrop').classList.remove('over'));
addEventListener('dragover', e => e.preventDefault());
// a dropped or pasted picture: a square one (or anything while the From Roblox tab is open) is a Roblox catalog picture,
// anything else is Gemini's painted mannequins
async function takePicture(file){
  try {
    const c = await toCanvas(file), r = c.width / c.height;
    if (tab === 'roblox' || (tab !== 'paint' && r > 0.8 && r < 1.25)) { setTab('roblox'); await importRoblox(c); }
    else await loadPainted(c);
  } catch (err) { toast(err.message); if (tab === 'roblox') rsay(err.message, 'err'); }
}
if (!OWN) addEventListener('drop', e => { e.preventDefault(); $('#rDrop').classList.remove('over'); const f = [...(e.dataTransfer?.files || [])].find(f => f.type.startsWith('image/')); if (f) takePicture(f); });
if (!OWN) addEventListener('paste', e => { const it = [...(e.clipboardData?.items || [])].find(i => i.type.startsWith('image/')); if (it) { e.preventDefault(); takePicture(it.getAsFile()); } });

/* ---------- the painted picture: its mask, the line-up, the match ---------- */
let painted = null;   // { img (canvas), w, h, mask (Uint8Array), A: { kx, ky, bx, by }, match }
async function toCanvas(src){
  if (src instanceof HTMLCanvasElement) return src;
  if (src instanceof Blob) { const u = URL.createObjectURL(src); try { return await canvasFrom(u); } finally { URL.revokeObjectURL(u); } }
  if (src instanceof HTMLImageElement) { await (src.complete ? Promise.resolve() : new Promise(r => { src.onload = r; })); const c = cnv(src.naturalWidth, src.naturalHeight); c.getContext('2d').drawImage(src, 0, 0); return c; }
  let s = String(src);
  if (!/^(data:|blob:|https?:|\/)/.test(s)) s = 'data:image/png;base64,' + s.replace(/\s+/g, '');
  return canvasFrom(s);
}
async function loadPainted(src, opts){
  opts = opts || {};
  ensureReference();
  const img = await toCanvas(src), w = img.width, h = img.height;
  if (w < 200 || h < 150) throw new Error('That picture is too small to be the painted mannequins.');
  const d = ctx2(img).getImageData(0, 0, w, h).data, mask = new Uint8Array(w * h);
  for (let i = 0, j = 0; j < mask.length; i += 4, j++) { const mn = Math.min(d[i], d[i + 1], d[i + 2]), mx = Math.max(d[i], d[i + 1], d[i + 2]); mask[j] = d[i + 3] > 128 && (255 - mn > 30 || mx - mn > 26) ? 1 : 0; }
  painted = { img, w, h, mask, A: null, match: null };
  autoAlign();
  emit('image');
  if (opts.review !== false) openSheet();
  return painted;
}
function paintedBox(){
  const { w, h, mask } = painted, hx = new Uint32Array(w), hy = new Uint32Array(h); let n = 0;
  const yTop = Math.round(h * 0.075);
  for (let y = yTop; y < h; y++) for (let x = 0; x < w; x++) { if (!mask[y * w + x] || (x > w * 0.88 && y > h * 0.88)) continue; hx[x]++; hy[y]++; n++; }
  if (n < 500) return null;
  const pct = (hst, q) => { let s = 0; const t = n * q; for (let i = 0; i < hst.length; i++) { s += hst[i]; if (s >= t) return i; } return hst.length - 1; };
  return [pct(hx, 0.0015), pct(hy, 0.0015), pct(hx, 0.9985), pct(hy, 0.9985)];
}
function iou(A){
  const { W, H, BAND } = REF, { w, h, mask } = painted, id = ref.id; let I = 0, Un = 0;
  for (let Y = BAND; Y < H; Y += 6) for (let X = 0; X < W; X += 6) {
    const r = id[Y * W + X] ? 1 : 0, x = Math.round(X * A.kx + A.bx), y = Math.round(Y * A.ky + A.by);
    const p = x >= 0 && y >= 0 && x < w && y < h && !(x > w * 0.88 && y > h * 0.88) ? mask[y * w + x] : 0;
    I += r & p; Un += r | p;
  }
  return Un ? I / Un : 0;
}
function autoAlign(){
  const pb = paintedBox(), [rx0, ry0, rx1, ry1] = ref.bbox;
  let A;
  if (pb) { const kx = (pb[2] - pb[0]) / (rx1 - rx0), ky = (pb[3] - pb[1]) / (ry1 - ry0); A = { kx, ky, bx: pb[0] - rx0 * kx, by: pb[1] - ry0 * ky }; }
  else A = { kx: painted.w / REF.W, ky: painted.h / REF.H, bx: 0, by: 0 };
  let best = iou(A);
  const cx = (rx0 + rx1) / 2, cy = (ry0 + ry1) / 2;
  const tweaks = s => [['kx', s], ['kx', -s], ['ky', s], ['ky', -s]];
  for (const st of [0.03, 0.015, 0.006]) {
    for (let round = 0; round < 6; round++) {
      let improved = false;
      for (const [k, s] of tweaks(st)) {   // scale about the figures' centre, so the scale steps don't also move them
        const B = { ...A }; B[k] = A[k] * (1 + s);
        if (k === 'kx') B.bx = A.bx + cx * (A.kx - B.kx); else B.by = A.by + cy * (A.ky - B.ky);
        const m = iou(B); if (m > best) { best = m; A = B; improved = true; }
      }
      for (const px of [12 * st / 0.03, -12 * st / 0.03]) for (const k of ['bx', 'by']) {
        const B = { ...A }; B[k] += px * (k === 'bx' ? A.kx : A.ky); const m = iou(B); if (m > best) { best = m; A = B; improved = true; }
      }
      if (!improved) break;
    }
  }
  painted.A = A; painted.match = Math.round(best * 1000) / 1000;
  drawSheet();
  return painted.match;
}

/* the sheet */
function openSheet(){ $('#sheet').classList.add('open'); drawSheet(); $('#wearIt').focus(); }
function closeSheet(){ $('#sheet').classList.remove('open'); }
function drawSheet(){
  if (!painted || !ref) return;
  const c = $('#alignView'), x = c.getContext('2d'), A = painted.A, k = c.width / REF.W;
  x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
  x.setTransform(k / A.kx, 0, 0, k / A.ky, -A.bx * k / A.kx, -A.by * k / A.ky); x.drawImage(painted.img, 0, 0);
  x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(ref.outline, 0, 0, c.width, c.height);
  const m = painted.match;
  $('#matchPct').innerHTML = `${m == null ? '–' : Math.round(m * 100) + '%'}<small>Silhouette match${m != null && m < 0.8 ? ': low. Ask Gemini to keep the exact layout and only paint the clothes.' : ''}</small>`;
}
$('#autoAlign').addEventListener('click', () => { autoAlign(); emit('align'); });
$('#cancelAlign').addEventListener('click', closeSheet);
$('#wearIt').addEventListener('click', () => { wearIt(); });
$$('.nudge button').forEach(b => b.addEventListener('click', () => {
  const A = painted && painted.A; if (!A) return;
  const [rx0, ry0, rx1, ry1] = ref.bbox, cx = (rx0 + rx1) / 2, cy = (ry0 + ry1) / 2;
  const sc = (k, f) => { const o = A[k]; A[k] *= f; if (k === 'kx') A.bx += cx * (o - A.kx); else A.by += cy * (o - A.ky); };
  ({ left: () => { A.bx += 3 * A.kx; }, right: () => { A.bx -= 3 * A.kx; }, up: () => { A.by += 3 * A.ky; }, down: () => { A.by -= 3 * A.ky; },
     wider: () => sc('kx', 1 / 1.01), narrower: () => sc('kx', 1.01), taller: () => sc('ky', 1 / 1.01), shorter: () => sc('ky', 1.01) })[b.dataset.n]();
  painted.match = Math.round(iou(A) * 1000) / 1000; drawSheet();
}));
addEventListener('keydown', e => { if (e.key === 'Escape' && $('#sheet').classList.contains('open')) closeSheet(); });

/* ---------- reading the painted picture back onto the skin ---------- */
function extract(){
  const { W, H } = REF, A = painted.A, fr = cnv(W, H), fx = ctx2(fr);
  fx.fillStyle = '#fff'; fx.fillRect(0, 0, W, H);
  fx.setTransform(1 / A.kx, 0, 0, 1 / A.ky, -A.bx / A.kx, -A.by / A.ky); fx.imageSmoothingQuality = 'high'; fx.drawImage(painted.img, 0, 0); fx.setTransform(1, 0, 0, 1, 0, 0);
  const P = fx.getImageData(0, 0, W, H).data, out = {};
  for (const res of [64, 128]) {
    const s = res / 64, acc = new Float32Array(res * res * 4);
    for (let i = 0; i < W * H; i++) {
      const a = ref.id[i]; if (!a) continue;
      const vi = a > 6 ? 1 : 0, part = PARTS[(a - 1) % 6]; if (part === 'head') continue;
      const f = FACES[ref.face[i]], u = ref.fx[i], v = ref.fy[i];
      if (u < 0.03 || u > 0.97 || v < 0.03 || v > 0.97) continue;
      const [ru, rv, rw, rh] = UV[part][f], tx = Math.min(ru * s + Math.floor(u * rw * s), (ru + rw) * s - 1), ty = Math.min(rv * s + Math.floor(v * rh * s), (rv + rh) * s - 1);
      const k = Math.pow(1 / ref.shade[vi][f], 0.7), o = (ty * res + tx) * 4, p = i * 4;
      acc[o] += P[p] * k; acc[o + 1] += P[p + 1] * k; acc[o + 2] += P[p + 2] * k; acc[o + 3]++;
    }
    out[res] = finishLayer(acc, res);
  }
  return out;
}
function finishLayer(acc, res){
  const s = res / 64, N = res * res, col = new Float32Array(N * 3), have = new Uint8Array(N);
  for (let i = 0; i < N; i++) if (acc[i * 4 + 3] > 0) { const n = acc[i * 4 + 3]; col[i * 3] = acc[i * 4] / n; col[i * 3 + 1] = acc[i * 4 + 1] / n; col[i * 3 + 2] = acc[i * 4 + 2] / n; have[i] = 1; }
  const parts = TOP_PARTS.concat(BOTTOM_PARTS);
  const each = (fn) => parts.forEach(p => FACES.forEach(f => { const [u, v, w, h] = UV[p][f]; for (let y = 0; y < h * s; y++) for (let x = 0; x < w * s; x++) fn(p, f, x, y, (v * s + y) * res + u * s + x, w * s, h * s); }));
  // 1. a texel nobody saw takes its mirror twin's colour (the torso's right side from its left, the left arm's inner side from the right arm's)
  const filled = new Uint8Array(N);
  each((p, f, x, y, i, w) => { if (have[i]) return; const [mu, mv] = UV[MIRROR[p]][MIRROR_FACE[f]], j = (mv * s + y) * res + mu * s + (w - 1 - x);
    if (have[j]) { col[i * 3] = col[j * 3]; col[i * 3 + 1] = col[j * 3 + 1]; col[i * 3 + 2] = col[j * 3 + 2]; filled[i] = 1; } });
  for (let i = 0; i < N; i++) if (filled[i]) have[i] = 1;
  // 2. the bottoms of the legs and body (never in the picture): the colour along the bottom of their sides
  ['body', 'rleg', 'lleg'].forEach(p => { const [u, v, w, h] = UV[p].D; let r = 0, g = 0, b = 0, n = 0;
    'FBLR'.split('').forEach(f => { const [fu, fv, fw, fh] = UV[p][f], y = (fv + fh) * s - 1; for (let x = fu * s; x < (fu + fw) * s; x++) { const i = y * res + x; if (have[i]) { r += col[i * 3]; g += col[i * 3 + 1]; b += col[i * 3 + 2]; n++; } } });
    if (!n) return;
    for (let y = v * s; y < (v + h) * s; y++) for (let x = u * s; x < (u + w) * s; x++) { const i = y * res + x; if (!have[i]) { col[i * 3] = r / n; col[i * 3 + 1] = g / n; col[i * 3 + 2] = b / n; have[i] = 1; } } });
  // 3. anything still empty grows in from its neighbours on the same face
  for (let pass = 0; pass < 24; pass++) {
    let left = 0; const add = [];
    each((p, f, x, y, i, w, h) => { if (have[i]) return; left++;
      let r = 0, g = 0, b = 0, n = 0;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= w || Y >= h) return; const j = i + dy * res + dx; if (have[j]) { r += col[j * 3]; g += col[j * 3 + 1]; b += col[j * 3 + 2]; n++; } });
      if (n) add.push([i, r / n, g / n, b / n]); });
    add.forEach(([i, r, g, b]) => { col[i * 3] = r; col[i * 3 + 1] = g; col[i * 3 + 2] = b; have[i] = 1; });
    if (!left || !add.length) break;
  }
  // 4. bare skin (close to the tone the picture was painted with) and the hands are left clear for the chosen tone
  const c = cnv(res, res), x = ctx2(c), im = x.createImageData(res, res), d = im.data, t = ref.tone;
  each((p, f, X, Y, i, w, h) => {
    if (!have[i]) return;
    const r = col[i * 3], g = col[i * 3 + 1], b = col[i * 3 + 2];
    if (Math.hypot(r - t[0], g - t[1], b - t[2]) < 38) return;
    if ((p === 'rarm' || p === 'larm') && (f === 'D' || (f !== 'U' && Y >= h - s))) return;
    d[i * 4] = r; d[i * 4 + 1] = g; d[i * 4 + 2] = b; d[i * 4 + 3] = 255;
  });
  x.putImageData(im, 0, 0);
  return c;
}
async function wearIt(){
  if (!painted || !painted.A) throw new Error('No painted picture yet. Paste the Gemini picture into the page first (or call GrugMinecraft.wear(image)).');
  const L = extract();
  state.painted = L; state.paintedAt = Date.now(); state.top = state.bottom = 'painted';
  layerCache.clear(); closeSheet();
  await rebuild(); if (tab !== 'paint') renderGrid();
  toast('Wearing your painted outfit'); emit('wear');
  return status();
}

/* ================================================================
   From Roblox: a catalog picture of a shirt or pants (the 420 x 420 thumbnail, always the same camera) ripped onto the skin
   ================================================================ */
/* The thumbnail camera, fitted to the bare mannequin (agents/minecraft/roblox-mannequin.png): its outline, and the edges
   between its flat-shaded front, side and top faces, so every face is read back square and level (head on). The R6 body
   in studs: torso 2 x 2 x 1, limbs 1 x 2 x 1, facing +z, the character's right at -x. The camera is in front, a little to
   the character's left and above. Only the fronts are read: the side strips and arm tops it also sees are a few pixels wide
   and mostly rounded edge, so they (and the back) are filled from the fronts. */
const RBX = { E: [2.749458, 3.272753, 5.708434], X: [0.900906, 0.000075, -0.434014], Y: [-0.189168, 0.900084, -0.39251], Z: [0.39062, 0.435716, 0.810905], f: 362.783, cx: 212.811, cy: 223.954, size: 420 };
const R6 = { body: { min: [-1, 0, -0.5], max: [1, 2, 0.5] }, rarm: { min: [-2, 0, -0.5], max: [-1, 2, 0.5] }, larm: { min: [1, 0, -0.5], max: [2, 2, 0.5] },
  rleg: { min: [-1, -2, -0.5], max: [0, 0, 0.5] }, lleg: { min: [0, -2, -0.5], max: [1, 0, 0.5] } };
const RBX_SEEN = { body: ['F'], rarm: ['F'], larm: ['F'], rleg: ['F'], lleg: ['F'] };
/* Bare or not: a pixel is bare (it becomes the skin tone) only when it and its neighbourhood match the bare mannequin's
   own pixels almost exactly. White cloth renders very close to the light grey body, but never identically: the fabric,
   folds and edges the creator drew differ by a few levels, where truly bare pixels differ by 0 to 2 in a catalog picture.
   The limit is set per picture from the part the item leaves bare (the arms for pants, the legs for shirts), so a
   resized screenshot, which differs everywhere a little, gets a looser one. */
const RBX_TOL = { min: 4, max: 22, win: 2, weak: 2.5 };   // win: the neighbourhood is (2*win+1) pixels square
const rbxProject = P => { const d = sub(P, RBX.E), z = -dot(d, RBX.Z); return [RBX.cx + RBX.f * dot(d, RBX.X) / z, RBX.cy - RBX.f * dot(d, RBX.Y) / z]; };
let mannequin = null;
async function loadMannequin(){
  if (mannequin) return mannequin;
  // one copy on the site, shared with the agents' engine (agents/minecraft/studio.js) and src/minecraft/daily/find.py
  const c = await canvasFrom('/agents/minecraft/roblox-mannequin.png'), N = RBX.size, d = ctx2(c).getImageData(0, 0, N, N).data, mask = new Uint8Array(N * N);
  let x0 = N, y0 = N, x1 = 0, y1 = 0;
  for (let i = 0; i < N * N; i++) if (d[i * 4 + 3] > 128) { mask[i] = 1; const x = i % N, y = (i / N) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return (mannequin = { d, mask, bbox: [x0, y0, x1, y1] });
}
/* the picture's figure: its alpha if it has one, otherwise everything that isn't the page's background colour */
function figureMask(img){
  const w = img.width, h = img.height, d = ctx2(img).getImageData(0, 0, w, h).data, m = new Uint8Array(w * h);
  let transparent = 0; for (let i = 3; i < d.length; i += 16) if (d[i] < 20) transparent++;
  if (transparent > d.length / 16 * 0.2) { for (let i = 0; i < w * h; i++) m[i] = d[i * 4 + 3] > 128 ? 1 : 0; return { m, w, h, d }; }
  const bs = []; for (let x = 0; x < w; x += 3) bs.push((0 * w + x) * 4, ((h - 1) * w + x) * 4); for (let y = 0; y < h; y += 3) bs.push((y * w) * 4, (y * w + w - 1) * 4);
  const med = k => { const v = bs.map(i => d[i + k]).sort((a, b) => a - b); return v[v.length >> 1]; }, bg = [med(0), med(1), med(2)];
  for (let i = 0; i < w * h; i++) m[i] = Math.hypot(d[i * 4] - bg[0], d[i * 4 + 1] - bg[1], d[i * 4 + 2] - bg[2]) > 36 ? 1 : 0;
  return { m, w, h, d };
}
function alignToMannequin(P){
  const N = RBX.size, M = mannequin, hx = new Uint32Array(P.w), hy = new Uint32Array(P.h); let n = 0;
  for (let y = 0; y < P.h; y++) for (let x = 0; x < P.w; x++) if (P.m[y * P.w + x]) { hx[x]++; hy[y]++; n++; }
  if (n < 400) throw new Error("Couldn't find the character in that picture. Use the catalog's preview picture of a shirt or pants.");
  const pct = (hst, q) => { let s = 0; for (let i = 0; i < hst.length; i++) { s += hst[i]; if (s >= n * q) return i; } return hst.length - 1; };
  const pb = [pct(hx, 0.001), pct(hy, 0.001), pct(hx, 0.999), pct(hy, 0.999)], [rx0, ry0, rx1, ry1] = M.bbox;
  const score = A => { let I = 0, U = 0; for (let Y = 0; Y < N; Y += 3) for (let X = 0; X < N; X += 3) { const r = M.mask[Y * N + X], x = Math.round(X * A.kx + A.bx), y = Math.round(Y * A.ky + A.by);
    const p = x >= 0 && y >= 0 && x < P.w && y < P.h ? P.m[y * P.w + x] : 0; I += r & p; U += r | p; } return U ? I / U : 0; };
  const k = ((pb[2] - pb[0]) / (rx1 - rx0) + (pb[3] - pb[1]) / (ry1 - ry0)) / 2;
  let A = { kx: k, ky: k, bx: pb[0] - rx0 * k, by: pb[1] - ry0 * k }, best = score(A);
  if (P.w === N && P.h === N) { const I = { kx: 1, ky: 1, bx: 0, by: 0 }, m = score(I); if (m >= best - 0.01) { A = I; best = m; } }
  for (const st of [0.02, 0.008, 0.003]) for (let round = 0; round < 6; round++) {
    let better = false;
    const tries = [['k', st], ['k', -st], ['bx', 4 * st / 0.02], ['bx', -4 * st / 0.02], ['by', 4 * st / 0.02], ['by', -4 * st / 0.02]];
    for (const [key, v] of tries) {
      const B = { ...A };
      if (key === 'k') { const cx = (rx0 + rx1) / 2, cy = (ry0 + ry1) / 2, f = 1 + v; B.kx = A.kx * f; B.ky = A.ky * f; B.bx = A.bx + cx * (A.kx - B.kx); B.by = A.by + cy * (A.ky - B.ky); }
      else B[key] += v * A.kx;
      const m = score(B); if (m > best) { best = m; A = B; better = true; }
    }
    if (!better) break;
  }
  return { A, match: Math.round(best * 1000) / 1000 };
}
/* read every texel of the faces the camera sees, then fill the rest from them */
function bareMap(d){
  const N = RBX.size, M = mannequin.d, diff = new Float32Array(N * N);
  for (let i = 0; i < N * N; i++) { const o = i * 4; diff[i] = Math.max(Math.abs(d[o] - M[o]), Math.abs(d[o + 1] - M[o + 1]), Math.abs(d[o + 2] - M[o + 2])); }
  // the picture's own noise: the 75th percentile of the difference over whichever of the arms or the legs the item left bare
  const p75 = rects => { const v = []; rects.forEach(([x0, y0, x1, y1]) => { for (let y = y0; y < y1; y += 2) for (let x = x0; x < x1; x += 2) v.push(diff[y * N + x]); }); v.sort((a, b) => a - b); return v[Math.floor(v.length * 0.75)]; };
  const noise = Math.min(p75([[108, 150, 138, 225], [272, 160, 318, 235]]), p75([[160, 265, 195, 330], [205, 270, 240, 335]]));
  const tol = clamp(noise * 2 + RBX_TOL.min, RBX_TOL.min, RBX_TOL.max), w = RBX_TOL.win;
  const sat = new Float64Array((N + 1) * (N + 1));   // summed-area table of the difference, for the neighbourhood mean
  for (let y = 0; y < N; y++) { let row = 0; for (let x = 0; x < N; x++) { row += diff[y * N + x]; sat[(y + 1) * (N + 1) + x + 1] = sat[y * (N + 1) + x + 1] + row; } }
  const bare = new Uint8Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = y * N + x; if (diff[i] > tol * 1.5) continue;
    const x0 = Math.max(0, x - w), y0 = Math.max(0, y - w), x1 = Math.min(N, x + w + 1), y1 = Math.min(N, y + w + 1);
    const sum = sat[y1 * (N + 1) + x1] - sat[y0 * (N + 1) + x1] - sat[y1 * (N + 1) + x0] + sat[y0 * (N + 1) + x0];
    if (sum / ((x1 - x0) * (y1 - y0)) <= tol) bare[i] = 1;
  }
  // cloth grows from what is surely cloth into neighbours that differ even a little (white socks, pale lace): bare
  // skin in a catalog picture differs by 0 to 2, so a run of slightly different pixels touching cloth is cloth too
  const weak = Math.max(RBX_TOL.weak, noise * 1.5), q = [];
  for (let i = 0; i < N * N; i++) if (!bare[i] && mannequin.mask[i]) q.push(i);
  while (q.length) { const i = q.pop(), x = i % N;
    for (const j of [x > 0 ? i - 1 : -1, x < N - 1 ? i + 1 : -1, i - N, i + N]) if (j >= 0 && j < N * N && bare[j] && diff[j] > weak) { bare[j] = 0; q.push(j); } }
  return { bare, tol, noise, diff };
}
function ripRoblox(src){
  const N = RBX.size, M = mannequin, d = src, out = {}, cover = {}, B = bareMap(d);
  const bil = (a, x, y, k) => { x = clamp(x, 0, N - 1.001); y = clamp(y, 0, N - 1.001); const x0 = x | 0, y0 = y | 0, tx = x - x0, ty = y - y0, i = (y0 * N + x0) * 4 + k;
    return a[i] * (1 - tx) * (1 - ty) + a[i + 4] * tx * (1 - ty) + a[i + N * 4] * (1 - tx) * ty + a[i + N * 4 + 4] * tx * ty; };
  for (const res of [64, 128]) {
    const s = res / 64, n = res === 64 ? 4 : 3, ins = 0.07, c = cnv(res, res), x = ctx2(c), im = x.createImageData(res, res), D = im.data;
    const seen = new Uint8Array(res * res), shade = new Uint8Array(res * res);
    for (const part in RBX_SEEN) for (const f of RBX_SEEN[part]) {
      const [u, v, w, h] = UV[part][f], W = w * s, H = h * s;
      for (let ty = 0; ty < H; ty++) for (let tx = 0; tx < W; tx++) {
        let r = 0, g = 0, b = 0, cl = 0, bare = 0, mr = 0, mg = 0, mb = 0;
        for (let sy = 0; sy < n; sy++) for (let sx = 0; sx < n; sx++) {
          const fx = ins + (1 - 2 * ins) * (tx + (sx + 0.5) / n) / W, fy = ins + (1 - 2 * ins) * (ty + (sy + 0.5) / n) / H;
          const [X, Y] = rbxProject(facePoint(R6[part], f, fx, fy));
          const pr = bil(d, X, Y, 0), pg = bil(d, X, Y, 1), pb = bil(d, X, Y, 2);
          if (B.bare[clamp(Math.round(Y), 0, N - 1) * N + clamp(Math.round(X), 0, N - 1)]) bare++;
          else { r += pr; g += pg; b += pb; cl++; mr += bil(M.d, X, Y, 0); mg += bil(M.d, X, Y, 1); mb += bil(M.d, X, Y, 2); }
        }
        const i = ((v * s + ty) * res + u * s + tx); seen[i] = 1;
        if (cl > bare) { D[i * 4] = r / cl; D[i * 4 + 1] = g / cl; D[i * 4 + 2] = b / cl; D[i * 4 + 3] = 255;
          // the shadow a hem casts on the bare body: grey, a little darker than the body there, at the cloth's edge
          const dr = r / cl - mr / cl, dg = g / cl - mg / cl, db = b / cl - mb / cl, R = r / cl, G = g / cl, Bl = b / cl;
          if (Math.max(R, G, Bl) - Math.min(R, G, Bl) < 22 && dr + dg + db < 0 && Math.max(-dr, -dg, -db) < 45) shade[i] = bare ? 2 : 1; }
      }
      cleanFace(D, shade, res, (u * s), (v * s), W, H);
    }
    fillUnseen(D, res);
    x.putImageData(im, 0, 0); out[res] = c;
    if (res === 64) {
      const frac = parts => { let o = 0, t = 0; parts.forEach(p => { const [u, v, w, h] = UV[p].F; for (let y = v; y < v + h - (p.endsWith('arm') ? 1 : 0); y++) for (let X = u; X < u + w; X++) { t++; if (D[(y * res + X) * 4 + 3]) o++; } }); return o / t; };
      Object.assign(cover, { torso: frac(['body']), arms: frac(['rarm', 'larm']), legs: frac(['rleg', 'lleg']) });
    }
  }
  return { layer: out, cover, tol: B.tol };
}
/* tidy one front face: a hem's shadow along the cloth's edge goes, and lone specks (a clear texel inside cloth, a cloth
   texel alone on bare skin) follow their neighbours, so pale cloth comes out whole instead of speckled */
function cleanFace(D, shade, res, u0, v0, W, H){
  const at = (x, y) => ((v0 + y) * res + u0 + x), on = (x, y) => x >= 0 && y >= 0 && x < W && y < H && D[at(x, y) * 4 + 3] > 0;
  const edge = (x, y) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => x + a >= 0 && y + b >= 0 && x + a < W && y + b < H && !on(x + a, y + b));
  const drop = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = at(x, y); if (shade[i] === 2 || (shade[i] && edge(x, y))) drop.push(i); }
  drop.forEach(i => { D[i * 4 + 3] = 0; });
  for (let pass = 0; pass < 2; pass++) {
    const fill = [], clear = [];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      let n = 0, t = 0, r = 0, g = 0, b = 0;
      for (let b2 = -1; b2 <= 1; b2++) for (let a = -1; a <= 1; a++) { if (!a && !b2) continue; const X = x + a, Y = y + b2; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; t++;
        if (on(X, Y)) { n++; const j = at(X, Y) * 4; r += D[j]; g += D[j + 1]; b += D[j + 2]; } }
      const i = at(x, y);
      if (!on(x, y) && n >= Math.max(5, t - 2)) fill.push([i, r / n, g / n, b / n]);
      else if (on(x, y) && n <= Math.min(1, t - 4)) clear.push(i);
    }
    fill.forEach(([i, r, g, b]) => { D[i * 4] = r; D[i * 4 + 1] = g; D[i * 4 + 2] = b; D[i * 4 + 3] = 255; });
    clear.forEach(i => { D[i * 4 + 3] = 0; });
  }
}
function fillUnseen(D, res){
  const s = res / 64;
  const at = (p, f, X, Y) => { const [u, v] = UV[p][f]; return ((v * s + Y) * res + u * s + X) * 4; };
  const dims = (p, f) => { const [, , w, h] = UV[p][f]; return [w * s, h * s]; };
  const copy = (di, si) => { D[di] = D[si]; D[di + 1] = D[si + 1]; D[di + 2] = D[si + 2]; D[di + 3] = D[si + 3]; };
  // the back: the front mirrored, with anything in the middle that isn't the row's cloth (a tie, a zip, a logo, an open
  // jacket's shirt or skin) painted over in the cloth's colour, taken from the outer quarters of the same row
  const back = p => { const [w, h] = dims(p, 'F'), q = Math.max(1, Math.round(w / 4)); for (let Y = 0; Y < h; Y++) {
    const cnt = new Map(); let clear = 0, outer = 0;
    for (let X = 0; X < w; X++) { if (X >= q && X < w - q) continue; outer++; const i = at(p, 'F', X, Y); if (!D[i + 3]) { clear++; continue; }
      const k = (D[i] >> 4) << 8 | (D[i + 1] >> 4) << 4 | D[i + 2] >> 4; const e = cnt.get(k) || [0, 0, 0, 0]; e[0]++; e[1] += D[i]; e[2] += D[i + 1]; e[3] += D[i + 2]; cnt.set(k, e); }
    let top = null; cnt.forEach(e => { if (!top || e[0] > top[0]) top = e; });
    const cloth = top && clear * 2 <= outer ? [top[1] / top[0], top[2] / top[0], top[3] / top[0]] : null;
    for (let X = 0; X < w; X++) {
      const j = at(p, 'B', X, Y), i = at(p, 'F', w - 1 - X, Y), mid = X >= q && X < w - q;
      if (!cloth) { if (mid) D[j + 3] = 0; else copy(j, i); continue; }
      const far = !D[i + 3] || Math.hypot(D[i] - cloth[0], D[i + 1] - cloth[1], D[i + 2] - cloth[2]) > 70;
      if (mid && far) { D[j] = cloth[0]; D[j + 1] = cloth[1]; D[j + 2] = cloth[2]; D[j + 3] = 255; } else copy(j, i);
    } } };
  const sideFromFront = (p, f, col) => { const [w, h] = dims(p, f), [fw] = dims(p, 'F'); for (let Y = 0; Y < h; Y++) for (let X = 0; X < w; X++) copy(at(p, f, X, Y), at(p, 'F', col === 'left' ? Math.min(s, fw - 1) : Math.max(fw - 1 - s, 0), Y)); };
  const topFromFront = p => { const [w, h] = dims(p, 'U'); for (let Y = 0; Y < h; Y++) for (let X = 0; X < w; X++) copy(at(p, 'U', X, Y), at(p, 'F', X, 0)); };
  const bottomFromSides = p => { const [w, h] = dims(p, 'D'); let r = 0, g = 0, b = 0, n = 0, clear = 0;
    ['F', 'L'].forEach(f => { const [fw, fh] = dims(p, f); for (let X = 0; X < fw; X++) { const i = at(p, f, X, fh - 1); if (D[i + 3]) { r += D[i]; g += D[i + 1]; b += D[i + 2]; n++; } else clear++; } });
    for (let Y = 0; Y < h; Y++) for (let X = 0; X < w; X++) { const j = at(p, 'D', X, Y); if (n > clear) { D[j] = r / n; D[j + 1] = g / n; D[j + 2] = b / n; D[j + 3] = 255; } else D[j + 3] = 0; } };
  // every part: the sides carry on the front's edge columns round the corner, the top is the front's top row, the back
  // repeats each row's main colour, the bottom is the colour along the bottom edge
  ['body', 'rarm', 'larm', 'rleg', 'lleg'].forEach(p => { sideFromFront(p, 'R', 'left'); sideFromFront(p, 'L', 'right'); topFromFront(p); back(p); bottomFromSides(p); });

}
/* ---------- a Roblox classic clothing template (585 x 559, the shirt or pants file itself) ---------- */
// the template's faces [x, y, w, h]; each maps onto the Minecraft face of the same name (both unfold the same way), as in
// src/minecraft/convert.py. Transparent template pixels are bare skin.
const TPL = { w: 585, h: 559,
  torso: { F: [231, 74, 128, 128], B: [427, 74, 128, 128], R: [165, 74, 64, 128], L: [361, 74, 64, 128], U: [231, 8, 128, 64], D: [231, 204, 128, 64] },
  rlimb: { L: [19, 355, 64, 128], B: [85, 355, 64, 128], R: [151, 355, 64, 128], F: [217, 355, 64, 128], U: [217, 289, 64, 64], D: [217, 485, 64, 64] },
  llimb: { F: [308, 355, 64, 128], L: [374, 355, 64, 128], B: [440, 355, 64, 128], R: [506, 355, 64, 128], U: [308, 289, 64, 64], D: [308, 485, 64, 64] } };
const isTemplate = img => Math.abs(img.width / img.height - TPL.w / TPL.h) < 0.012 && img.width >= 290;
function ripTemplate(img, kind){
  const t = cnv(TPL.w, TPL.h), tx = ctx2(t); tx.imageSmoothingEnabled = img.width !== TPL.w; tx.drawImage(img, 0, 0, TPL.w, TPL.h);
  const d = tx.getImageData(0, 0, TPL.w, TPL.h).data, ins = 2;
  const parts = kind === 'pants' ? [['rleg', 'rlimb'], ['lleg', 'llimb'], ['body', 'torso']] : [['body', 'torso'], ['rarm', 'rlimb'], ['larm', 'llimb']];
  const out = {}; let torso = 0, torsoN = 0;
  for (const res of [64, 128]) {
    const s = res / 64, c = cnv(res, res), x = ctx2(c), im = x.createImageData(res, res), D = im.data;
    for (const [part, src] of parts) for (const f of FACES) {
      const [sx, sy, sw, sh] = TPL[src][f], [u, v, w, h] = UV[part][f], W = w * s, H = h * s;
      const X0 = sx + ins, Y0 = sy + ins, SW = sw - 2 * ins, SH = sh - 2 * ins;
      for (let ty = 0; ty < H; ty++) for (let tx2 = 0; tx2 < W; tx2++) {
        const ya = Y0 + Math.floor(ty * SH / H), yb = Math.max(ya + 1, Y0 + Math.floor((ty + 1) * SH / H));
        const xa = X0 + Math.floor(tx2 * SW / W), xb = Math.max(xa + 1, X0 + Math.floor((tx2 + 1) * SW / W));
        const bins = new Map(); let n = 0, on = 0, r = 0, g = 0, b = 0;
        for (let yy = ya; yy < yb; yy++) for (let xx = xa; xx < xb; xx++) { const i = (yy * TPL.w + xx) * 4; n++; if (d[i + 3] < 128) continue; on++;
          r += d[i]; g += d[i + 1]; b += d[i + 2]; const k = (d[i] / 24 | 0) * 10000 + (d[i + 1] / 24 | 0) * 100 + (d[i + 2] / 24 | 0), e = bins.get(k) || [0, 0, 0, 0];
          e[0]++; e[1] += d[i]; e[2] += d[i + 1]; e[3] += d[i + 2]; bins.set(k, e); }
        if (res === 64 && part === 'body' && f === 'F') { torsoN++; if (on * 2 >= n) torso++; }
        if (on * 2 < n) continue;   // mostly see-through: bare skin
        let top = null; bins.forEach(e => { if (!top || e[0] > top[0]) top = e; });
        let col = [r / on, g / on, b / on];
        if (top[0] / on >= 0.45) col = col.map((m, k) => top[k + 1] / top[0] * 0.7 + m * 0.3);   // crisp stripes and letters
        const yo = f === 'D' ? H - 1 - ty : ty, o = ((v * s + yo) * res + u * s + tx2) * 4;   // Minecraft's bottom faces run back to front
        D[o] = col[0]; D[o + 1] = col[1]; D[o + 2] = col[2]; D[o + 3] = 255;
      }
    }
    x.putImageData(im, 0, 0); out[res] = c;
  }
  return { layer: out, cover: { torso: torsoN ? torso / torsoN : 0 } };
}
/* a Roblox picture (a catalog preview or the template itself) → a clothing layer at 64 and 128, without wearing it */
async function convertRoblox(src, opts){
  opts = opts || {};
  const img = await toCanvas(src);
  if (isTemplate(img)) {
    const kind = opts.as === 'pants' ? 'pants' : 'shirt', { layer, cover } = ripTemplate(img, kind);
    return { kind, match: 1, template: true, layers: layer, under: kind === 'pants' && cover.torso > 0.08, cover };
  }
  await loadMannequin();
  const P = figureMask(img), { A, match } = alignToMannequin(P), N = RBX.size;
  const fr = cnv(N, N), fx = ctx2(fr);
  fx.setTransform(1 / A.kx, 0, 0, 1 / A.ky, -A.bx / A.kx, -A.by / A.ky); fx.imageSmoothingQuality = 'high'; fx.drawImage(img, 0, 0);
  const { layer: L, cover } = ripRoblox(fx.getImageData(0, 0, N, N).data);
  const kind = opts.as || (cover.arms > 0.15 && cover.legs > 0.15 ? 'outfit' : cover.arms > 0.15 ? 'shirt' : cover.legs > 0.15 ? 'pants' : cover.torso > 0.15 ? 'shirt' : null);
  if (!kind) throw new Error("That picture matches the bare mannequin: there's no shirt or pants on it to convert. (A plain white item renders exactly like the bare body, so there's nothing to tell it apart by.)");
  return { kind, match, template: false, layers: L, under: kind === 'pants' && cover.torso > 0.08, cover };
}
/* wear clothing layers directly: { top: { 64, 128 } | null, bottom: { 64, 128, under } | null } */
async function wearLayers(o){
  o = o || {};
  if ('top' in o) { state.rbx.shirt = o.top ? { 64: o.top[64], 128: o.top[128], name: o.top.name || 'Roblox shirt' } : null; state.top = o.top ? 'rbx-shirt' : 'none'; }
  if ('bottom' in o) { state.rbx.pants = o.bottom ? { 64: o.bottom[64], 128: o.bottom[128], under: !!o.bottom.under, name: o.bottom.name || 'Roblox pants' } : null; state.bottom = o.bottom ? 'rbx-pants' : 'none'; }
  await rebuild();
  return get();
}
async function importRoblox(src, opts){
  opts = opts || {};
  const { kind, match, layers: L, under: under0, cover } = await convertRoblox(src, opts);
  const name = String(opts.name || '').slice(0, 24);
  if (kind === 'shirt' || kind === 'outfit') { state.rbx.shirt = { 64: L[64], 128: L[128], name: name || 'Roblox shirt' }; state.top = 'rbx-shirt'; }
  if (kind === 'pants' || kind === 'outfit') {
    const under = under0;
    state.rbx.pants = { 64: L[64], 128: L[128], under, name: name || 'Roblox pants' }; state.bottom = 'rbx-pants';
    if (under && !opts.keepTop) state.top = 'none';   // Roblox pants that paint the torso: show it (a top would cover it, as in Roblox)
  }
  await rebuild(); renderGrid();
  const what = { shirt: 'a shirt: wearing it as the top', pants: 'pants: wearing them as the bottoms' + (state.top === 'none' && state.rbx.pants.under ? ' (with no top, so their top half shows)' : ''), outfit: 'a whole outfit: wearing it as the top and the bottoms' }[kind];
  rsay(`Converted ${what}. Match ${Math.round(match * 100)}%${match < 0.85 ? ': low, so check it. The picture should be the catalog preview of one shirt or pants, uncropped.' : '.'}`, match < 0.85 ? 'err' : 'ok');
  toast('Converted from Roblox'); emit('roblox');
  return { kind, match, cover, top: state.top, bottom: state.bottom, under: !!(state.rbx.pants && state.rbx.pants.under && state.bottom === 'rbx-pants') };
}
/* the examples on the From Roblox tab: catalog pictures of two shirts and two pants (heads flattened, like the mannequin) */
const RBX_EXAMPLES = [
  { id: 'suit-jacket', name: 'Suit jacket', kind: 'Shirt' }, { id: 'blue-jacket', name: 'Blue jacket', kind: 'Shirt' },
  { id: 'jeans', name: 'Jeans', kind: 'Pants' }, { id: 'cami-and-shorts', name: 'Cami and shorts', kind: 'Pants' },
];
const exSrc = id => `${HOME}roblox-examples/${id}.png`;
$('#rEx').innerHTML = RBX_EXAMPLES.map(e => `<button data-ex="${e.id}" title="Convert the ${esc(e.name)}"><img src="${exSrc(e.id)}" alt="Roblox catalog picture: ${esc(e.name)}" loading="lazy">${esc(e.name)}<small>${e.kind}</small></button>`).join('');
$('#rEx').addEventListener('click', async e => {
  const b = e.target.closest('[data-ex]'); if (!b) return;
  const ex = RBX_EXAMPLES.find(x => x.id === b.dataset.ex);
  $$('#rEx button').forEach(x => x.classList.toggle('on', x === b));
  try { await importRoblox(exSrc(ex.id), { name: ex.name }); } catch (err) { rsay(err.message, 'err'); }
});
const rsay = (t, kind) => { const m = $('#rMsg'); if (!m) return; m.textContent = t; m.className = 'msg' + (kind ? ' ' + kind : ''); };

/* ================================================================
   The API (window.GrugMinecraft), recipe links, start-up
   ================================================================ */
function findItem(v){
  if (v == null || v === '') return null;
  if (v === 'painted' || slug(v) === 'painted' || slug(v) === 'yourpaintedoutfit') { if (!state.painted) throw new Error('There is no painted outfit yet: paint one in Gemini first.'); return 'painted'; }
  if (slug(v) === 'none' || slug(v) === 'nothing' || slug(v) === 'notop' || slug(v) === 'nobottoms') return 'none';
  if (v === 'rbx-shirt' || v === 'rbx-pants') { if (!state.rbx[v.slice(4)]) throw new Error(`No ${v.slice(4)} converted from Roblox yet: GrugMinecraft.importRoblox(image) first.`); return v; }
  const i = items.find(i => i.id === v || slug(i.id) === slug(v) || slug(i.name) === slug(v));
  if (!i) throw new Error(`No outfit "${v}". GrugMinecraft.wardrobe() lists them.`);
  return i.id;
}
function toneFrom(v){
  if (Array.isArray(v)) return v.map(n => clamp(n | 0, 0, 255));
  const h = unhex(v); if (h) return h;
  const s = SKINS.find(([n]) => slug(n) === slug(v)); if (s) return s[1].slice();
  const k = typeof v === 'number' ? SKINS[v] : null; if (k) return k[1].slice();
  throw new Error(`Unknown skin tone "${v}". Use a hex colour or one of: ${SKINS.map(s => s[0]).join(', ')}.`);
}
async function set(o){
  o = o || {};
  await whenReady;
  if (o.reset) { Object.assign(state, { name: '', res: 128, tone: [234, 184, 146], top: 'look-grug', bottom: 'look-grug', adj: { brightness: 0, contrast: 0, saturation: 0 } }); }
  if (o.name != null) state.name = String(o.name).slice(0, 24);
  if (o.res != null) { const r = String(o.res).toLowerCase(); state.res = /^(64|standard|std|sd|java|classic)$/.test(r) ? 64 : /^(128|hd|bedrock)$/.test(r) ? 128 : (() => { throw new Error('res is 128 (HD, the default) or 64 (Standard).'); })(); }
  if (o.skin != null) { state.tone = toneFrom(o.skin); refreshRefSoon(); }
  if ('parts' in o) state.parts = o.parts ? Object.fromEntries(PARTS.map(p => [p, toneFrom(o.parts[p] || hex(state.tone))])) : null;   // body colours per part, or null for the one tone
  if (o.outfit != null) prompt(o.outfit);
  if (o.look != null || o.wear != null) { const id = findItem(o.look != null ? o.look : o.wear); state.top = state.bottom = id; }
  if (o.top != null) state.top = findItem(o.top);
  if (o.bottom != null) state.bottom = findItem(o.bottom);
  ADJ.forEach(([k, , lo, hi]) => { if (o[k] != null) state.adj[k] = clamp(Math.round(+o[k] || 0), lo, hi); });
  await rebuild();
  if (tab !== 'paint') renderGrid();
  emit('set');
  return get();
}
function get(){
  return { name: state.name, res: state.res, skin: hex(state.tone), top: state.top, bottom: state.bottom, brightness: state.adj.brightness, contrast: state.adj.contrast,
    saturation: state.adj.saturation, outfit: state.outfit, painted: !!state.painted, file: fileName(),
    parts: state.parts ? Object.fromEntries(PARTS.map(p => [p, hex(state.parts[p])])) : null };
}
function status(){
  const custom = state.top === 'painted' || state.bottom === 'painted';
  const next = painted && $('#sheet').classList.contains('open') ? `Painted picture loaded, silhouette match ${painted.match}. Click "Wear it" (or GrugMinecraft.wearIt()).${painted.match < 0.8 ? ' The match is low: ask Gemini to keep the exact layout and only paint the clothes, then paste again.' : ''}`
    : custom ? `Wearing the painted outfit. Check the 3D view, then download ${fileName()} (GrugMinecraft.download()).`
    : (state.outfit || '').trim() ? 'Click Copy picture and paste it into Gemini, click Copy prompt and paste it after the picture, send, then copy Gemini\'s picture and paste it back here (Ctrl/⌘+V).'
    : 'Describe the outfit (garments, colours, patterns, shoes), or pick a ready-made one from the Wardrobe.';
  return { res: state.res, file: fileName(), customOutfit: custom, match: painted ? painted.match : null, aligning: !!(painted && $('#sheet').classList.contains('open')), next };
}
const STEPS = [
  'CLICK the page\'s "Copy picture" button (Paint in Gemini tab). A real click is needed: copying from code is blocked by the browser. Wait until the button says "Copied".',
  'Open https://gemini.google.com/app in a new tab. Click the message box and press Ctrl+V (Cmd+V on a Mac). A thumbnail of two grey blocky mannequins appears. If Gemini asks the person to sign in, ask them to.',
  'Back on this page, CLICK "Copy prompt". In Gemini click the message box after the thumbnail and press Ctrl+V. Don\'t type the prompt: it has line breaks and Enter would send it early.',
  'Click Gemini\'s Send button and wait 20 to 60 seconds. If it answers with text only, reply "Please generate the edited image now, keeping the picture exactly the same apart from the clothes."',
  'Check the picture: the same two mannequins in the same places, on white, no faces, hair, hats or props added. If not, ask again: "Keep the exact same picture, layout and camera. Only paint the clothes onto the blocks."',
  'Hover Gemini\'s picture and click its "Copy image" button.',
  'Back on this page click an empty part of the 3D view and press Ctrl+V. The line-up sheet opens with a silhouette match: 80% or more, click "Wear it"; lower, click Auto-align, check the blue outlines, or ask Gemini again.',
  'Check the 3D view, then download the skin: GrugMinecraft.download() or the Download button.',
];
async function paintOutfit(outfit){ await whenReady; prompt(outfit); setTab('paint'); drawPanel(); emit('paint'); return STEPS.map((s, i) => `${i + 1}. ${s}`); }
async function download(){ await whenReady; if (!skin) await rebuild(); const b = await new Promise(r => skin.toBlob(r, 'image/png')); dl(URL.createObjectURL(b), fileName()); emit('download'); return { file: fileName(), res: state.res }; }
const help = () =>
  'GrugMinecraft: a Minecraft skin of a featureless mannequin in a shirt and trousers. HD 128x128 (16x16 head, Bedrock) by default, or Standard 64x64.\n' +
  'set({ name, res: 128|64, skin: "#hex"|name, top, bottom, look, brightness, contrast, saturation, outfit }) · get() · options() · wardrobe()\n' +
  'wearTop(id) · wearBottom(id) · wearOutfit(id): ready-made outfits from the Wardrobe\n' +
  'paintOutfit("<garments, colours, patterns, shoes>") → the Gemini steps · prompt() · copyTemplate() · copyPrompt() · downloadTemplate() · templateDataURL()\n' +
  'wear(image, { review }) paste, line up and wear Gemini\'s picture · wearIt() · match() · status() (its next field says what to do)\n' +
  'importRoblox(image, { as: "shirt"|"pants"|"outfit", name }) a Roblox catalog preview picture (or a 585x559 clothing template) of a shirt or pants → the top or bottoms (tops: "none" for no top)\n' +
  'convertRoblox(image, { as }) → { kind, layers: { 64, 128 }, under } without wearing · wearLayers({ top, bottom })\n' +
  'skinDataURL() · download() → <name>-hd.png or <name>.png · cam("front"|"back") · walk(on)';

let readyRes; const whenReady = new Promise(r => { readyRes = r; });
const api = window.GrugMinecraft = {
  whenReady, ready: false, help, get, set, status, steps: () => STEPS.map((s, i) => `${i + 1}. ${s}`),
  options: () => ({ resolutions: [{ res: 128, name: 'HD', head: '16x16', for: 'Minecraft Bedrock', default: true }, { res: 64, name: 'Standard', head: '8x8', for: 'Minecraft Java and Bedrock' }],
    skins: SKINS.map(([name, c]) => ({ name, hex: hex(c) })), adjust: ADJ.map(([key, name, min, max]) => ({ key, name, min, max, default: 0 })), wardrobe: api.wardrobe() }),
  wardrobe: () => items.map(i => ({ id: i.id, name: i.name, theme: i.theme, desc: i.desc })),
  wearTop: id => set({ top: id }), wearBottom: id => set({ bottom: id }), wearOutfit: id => set({ look: id }),
  paintOutfit, prompt: o => prompt(o), copyTemplate, copyPrompt, downloadTemplate, templateDataURL: () => ensureReference().canvas.toDataURL('image/png'),
  wear: async (image, o) => { await whenReady; await loadPainted(image, { review: !!(o && o.review) }); if (o && o.review) return status(); const st = await wearIt(); return { ...st, match: painted.match, note: painted.match < 0.8 ? 'The silhouette match is low: check the 3D view; if it looks wrong, ask Gemini again for the same picture with nothing moved.' : 'Looks lined up.' }; },
  importRoblox: async (image, o) => { await whenReady; return importRoblox(image, o); },
  convertRoblox: async (image, o) => { await whenReady; return convertRoblox(image, o); }, wearLayers: async o => { await whenReady; return wearLayers(o); },
  robloxExamples: () => RBX_EXAMPLES.map(e => ({ ...e, url: exSrc(e.id) })),
  wearIt, match: () => painted ? painted.match : null, autoAlign: () => painted ? autoAlign() : null,
  skinDataURL: () => skin ? skin.toDataURL('image/png') : null, skinCanvas: () => skin || null, download,
  // self-test: the reference picture as if Gemini had painted the current skin onto it perfectly (feed it to wear() to check the round trip)
  _paintedFromSkin: () => { ensureReference(); return buildReference(skin).toDataURL('image/png'); }, cam: w => view.cam(w), walk: on => view.walk(on), spin: ms => view.spin(ms),
};
$('#help').textContent = help();
$('#download').addEventListener('click', () => download().then(r => { $('#exportMsg').textContent = `Saved ${r.file}.`; $('#exportMsg').className = 'msg ok'; }));

(async () => {
  await restore();
  if (!OWN) try { const w = await (await fetch(BASE + 'outfits.json')).json(); items = w.items || []; themes = w.themes || []; } catch (e) { $('#grid').innerHTML = '<p class="msg err">The wardrobe didn\'t load.</p>'; }
  const known = (id, k) => id === 'painted' || id === 'none' || (id === 'rbx-' + k && state.rbx[k]) || items.find(i => i.id === id);
  if (!known(state.top, 'shirt')) state.top = 'look-grug';
  if (!known(state.bottom, 'pants')) state.bottom = 'look-grug';
  if ((state.top === 'painted' || state.bottom === 'painted') && !state.painted) state.top = state.bottom = 'look-grug';
  await rebuild(); renderGrid();
  api.ready = true; readyRes(true);
  // a recipe link: ?name=…&res=hd|standard&skin=…&top=…&bottom=…&look=…&outfit=…&brightness=…
  const q = new URLSearchParams(location.search), o = {};
  ['name', 'res', 'skin', 'top', 'bottom', 'look', 'outfit', 'brightness', 'contrast', 'saturation'].forEach(k => { if (q.has(k)) o[k] = q.get(k).replace(/-/g, k === 'skin' || k === 'outfit' || k === 'name' ? ' ' : '-'); });
  if (o.skin && /^[0-9a-f]{6}$/i.test(o.skin)) o.skin = '#' + o.skin;
  if (Object.keys(o).length) { try { await set(o); if (o.outfit) await paintOutfit(o.outfit); } catch (e) { toast(e.message); } }
  drawPanel(); emit('ready');
})();
})();
