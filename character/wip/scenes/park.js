/* Park trail: a sunny park in the Grug game kit's blocky look, for the character editor's backdrop.
   She stands on a gravel trail at the origin (feet at y 0, facing +z). The ground is a block terrain on a half-metre grid
   (grass a sixteenth higher than the trail, so the trail has little grassy lips), in a valley ringed by terraced hills
   with a tree line on top, so the horizon reads from every side and no camera height can see past it. A stream runs
   down the hills in little falls, under a wooden bridge behind her, into a pond with lily pads.
   Look: the kit's own tiles ("Pixel Perfection" by XSSheep, CC BY-SA 4.0, packed in ./park/tiles.js; keep that credit),
   recoloured the way the kit's RETINT does it (a tile's light and dark mapped onto a ramp of colours), its soft block
   edges (SHINE: the edge's bent normal catches extra sun, never darker), its colour grade (GRADE), its water colour
   and its day sky (./park/sky-day.webp). Everything is built at runtime into about 30 merged meshes. */
import { TILE_AT, TILE_DATA } from './park/tiles.js';

export const info = { id: 'park', label: 'Park trail', camera: { target: [0, 0.95, 0] } };

/* ---------- the kit's colour grade, and its inverse (a colour as it should look → the colour to store) ---------- */
const GRADE = { sat: 1.22, vib: 0.65, con: 1.1, lift: 0.84, warm: 0.04 };
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
function gradeJS(c, o) {
  const l = c[0] * 0.299 + c[1] * 0.587 + c[2] * 0.114, s = Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]), G = GRADE;
  const k = G.con * G.sat * (1 + G.vib) - G.con * G.sat * G.vib * G.sat * s, b = l * G.con + 0.5 - 0.5 * G.con, w = [1, 0.4, -0.6];
  for (let i = 0; i < 3; i++) o[i] = Math.min(1, Math.pow(clamp((c[i] - l) * k + b, 0, 1), G.lift) * (1 + l * G.warm * w[i]));
  return o;
}
const hex3 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
function unGrade(h) { const t = hex3(h), o = [0, 0, 0], c = t.slice(); for (let n = 0; n < 60; n++) { gradeJS(c, o); for (let i = 0; i < 3; i++) c[i] = clamp(c[i] + (t[i] - o[i]) * 0.5, 0, 1); } return c; }
const mixHex = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), k)).toString(16).padStart(2, '0')).join('');
const GRADE_GLSL = `vec3 parkGrade(vec3 c){
  float l = dot(c, vec3(0.299, 0.587, 0.114)), s = max(c.r, max(c.g, c.b)) - min(c.r, min(c.g, c.b));
  c = (c - l) * (${(GRADE.con * GRADE.sat * (1 + GRADE.vib)).toFixed(5)} - ${(GRADE.con * GRADE.sat * GRADE.vib * GRADE.sat).toFixed(5)} * s) + (l * ${GRADE.con.toFixed(3)} - ${(0.5 * GRADE.con - 0.5).toFixed(3)});
  return min(pow(clamp(c, 0.0, 1.0), vec3(${GRADE.lift.toFixed(3)})) * (1.0 + l * vec3(${GRADE.warm.toFixed(4)}, ${(GRADE.warm * 0.4).toFixed(4)}, ${(-GRADE.warm * 0.6).toFixed(4)})), 1.0); }`;

/* ---------- small helpers: random numbers and value noise ---------- */
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function hash2(i, j, s) { let h = (Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(s, 1442695041)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296; }
function vnoise(x, z, s) { const i = Math.floor(x), j = Math.floor(z), fx = x - i, fz = z - j, u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz);
  const a = hash2(i, j, s), b = hash2(i + 1, j, s), c = hash2(i, j + 1, s), d = hash2(i + 1, j + 1, s); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
const fbm = (x, z, s) => vnoise(x, z, s) * 0.55 + vnoise(x * 2.03, z * 2.03, s + 7) * 0.3 + vnoise(x * 4.1, z * 4.1, s + 13) * 0.15;
const smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

/* ---------- the pack's tiles ---------- */
let RAW = null;
function rawTiles() { if (!RAW) { const s = atob(TILE_DATA); RAW = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) RAW[i] = s.charCodeAt(i); } return RAW; }
function tilePx(id) { const R = rawTiles(); let o = TILE_AT[id]; const n = R[o++], pal = R.subarray(o, o + n * 4); o += n * 4; const px = new Uint8ClampedArray(1024);
  for (let k = 0; k < 256; k++) { const p = R[o + k] * 4; px[k * 4] = pal[p]; px[k * 4 + 1] = pal[p + 1]; px[k * 4 + 2] = pal[p + 2]; px[k * 4 + 3] = pal[p + 3]; } return px; }
const lum = (s, i) => s[i] * 0.3 + s[i + 1] * 0.59 + s[i + 2] * 0.11;
const isGreen = (s, i) => s[i + 1] > s[i] * 1.06 && s[i + 1] > s[i + 2] * 1.12;
/* RETINT, as the kit does it. how: 'ramp' (light and dark onto the colours), 'petals' (the same, greens kept), 'greens' (only the greens
   recoloured: the grass on a grass side), 'keep'. fill: a colour for the see-through pixels (opaque leaves). */
function retint(id, how, cols, fill) {
  const s = tilePx(id), d = new Uint8ClampedArray(1024), C = cols ? cols.map(unGrade) : null;
  const pick = i => how === 'petals' ? !isGreen(s, i) : how === 'greens' ? isGreen(s, i) : true;
  let lo = 255, hi = 0; for (let i = 0; i < 1024; i += 4) if (s[i + 3] > 99 && pick(i)) { const l = lum(s, i); if (l < lo) lo = l; if (l > hi) hi = l; }
  for (let i = 0; i < 1024; i += 4) {
    d[i + 3] = s[i + 3];
    if (how !== 'keep' && s[i + 3] > 99 && pick(i)) { let k = clamp((lum(s, i) - lo) / (hi - lo || 1), 0, 0.9999) * (C.length - 1); const n = Math.floor(k), t = k - n; for (let c = 0; c < 3; c++) d[i + c] = lerp(C[n][c], C[n + 1][c], t) * 255; }
    else for (let c = 0; c < 3; c++) d[i + c] = s[i + c];
    if (fill && s[i + 3] < 100) { const f = unGrade(fill); for (let c = 0; c < 3; c++) d[i + c] = f[c] * 255; d[i + 3] = 255; }
  }
  return d;
}
function canvasOf(px, w = 16, h = 16) { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').putImageData(new ImageData(px, w, h), 0, 0); return c; }

/* ---------- the soft-edged block material (the kit's SHINE + GRADE over three's Lambert) ---------- */
const VHEAD = `#include <common>
attribute vec4 aEdge; attribute vec3 aTan; attribute vec2 aMW; attribute float aSway;
varying vec4 vEdge; varying vec3 vTan; varying vec2 vMW; varying vec3 vWN; varying vec3 vWP;
uniform float uTime;`;
const VBEGIN = `vec3 transformed = vec3(position);
#ifdef PARK_SWAY
{ float ph = uTime * 1.6 + position.x * 0.5 + position.z * 0.37;
  transformed.x += aSway * (sin(ph) + 0.4 * sin(ph * 2.3 + 1.3));
  transformed.z += aSway * 0.8 * cos(ph * 0.83 + 0.6); }
#endif
vEdge = aEdge; vTan = mat3(modelMatrix) * aTan; vMW = aMW; vWN = mat3(modelMatrix) * normal; vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`;
const FHEAD = `#include <common>
varying vec4 vEdge; varying vec3 vTan; varying vec2 vMW; varying vec3 vWN; varying vec3 vWP;
uniform vec3 uSun; uniform float uSpec; uniform float uAmb;
${GRADE_GLSL}`;
const FSHINE = `outgoingLight += diffuseColor.rgb * uAmb;
#ifdef PARK_SHINE
{ vec3 N = normalize(vWN); if (!gl_FrontFacing) N = -N; vec3 T = normalize(vTan); vec3 B = cross(N, T);
  float mk = floor(vMW.x + 0.5); vec4 msk = vec4(mod(mk, 2.0), mod(floor(mk * 0.5), 2.0), mod(floor(mk * 0.25), 2.0), floor(mk * 0.125));
  vec4 dd = vec4(vEdge.y, vEdge.z - vEdge.x, vEdge.w - vEdge.y, vEdge.x);
  vec4 t = clamp(1.0 - dd / max(vMW.y, 1e-4), 0.0, 1.0) * msk; t *= t;
  vec3 n = normalize(N + (T * (t.y - t.w) + B * (t.z - t.x)) * 1.5);
  vec3 L = normalize(uSun), V = normalize(cameraPosition - vWP), H = normalize(L + V);
  outgoingLight *= 1.0 + max(max(dot(n, L), 0.0) - max(dot(N, L), 0.0), 0.0) * 0.55;
  outgoingLight += vec3(1.0, 0.96, 0.88) * pow(max(dot(n, H), 0.0), 70.0) * uSpec + vec3(pow(1.0 - max(dot(n, V), 0.0), 5.0) * 0.05);
}
#endif
#include <opaque_fragment>`;

/* ---------- geometry: quads with what the soft edges need (where on the face, its size, which edges are soft) ---------- */
class GB {
  constructor() { this.P = []; this.N = []; this.UV = []; this.C = []; this.E = []; this.T = []; this.M = []; this.S = []; this.I = []; this.v = 0; }
  quad(P, N, T, UV, col, w, h, mask, W, sw) {
    const L = [0, 0, w, 0, w, h, 0, h];
    for (let k = 0; k < 4; k++) {
      this.P.push(P[k][0], P[k][1], P[k][2]); this.N.push(N[0], N[1], N[2]); this.UV.push(UV[k][0], UV[k][1]); this.C.push(col[0], col[1], col[2]);
      this.E.push(L[k * 2], L[k * 2 + 1], w, h); this.T.push(T[0], T[1], T[2]); this.M.push(mask, W); this.S.push(sw ? sw[k] : 0);
    }
    const v = this.v; this.I.push(v, v + 1, v + 2, v, v + 2, v + 3); this.v += 4;
  }
  geo(THREE) {
    const g = new THREE.BufferGeometry(), F = (a, n) => new THREE.Float32BufferAttribute(a, n);
    g.setAttribute('position', F(this.P, 3)); g.setAttribute('normal', F(this.N, 3)); g.setAttribute('uv', F(this.UV, 2)); g.setAttribute('color', F(this.C, 3));
    g.setAttribute('aEdge', F(this.E, 4)); g.setAttribute('aTan', F(this.T, 3)); g.setAttribute('aMW', F(this.M, 2)); g.setAttribute('aSway', F(this.S, 1));
    g.setIndex(this.v > 65535 ? new THREE.Uint32BufferAttribute(this.I, 1) : new THREE.Uint16BufferAttribute(this.I, 1));
    g.computeBoundingSphere(); return g;
  }
}
const cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const WHITE = [1, 1, 1];
/* one face: O its bottom-left corner, N out of it, T along it (u); B = N x T up it (v). */
function face(g, O, N, T, w, h, o = {}) {
  const B = cross3(N, T), P = [O, [O[0] + T[0] * w, O[1] + T[1] * w, O[2] + T[2] * w], [O[0] + T[0] * w + B[0] * h, O[1] + T[1] * w + B[1] * h, O[2] + T[2] * w + B[2] * h], [O[0] + B[0] * h, O[1] + B[1] * h, O[2] + B[2] * h]];
  let UV;
  if (o.rect) { const [u0, v0, u1, v1] = o.rect; UV = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]; }
  else if (o.uvf) UV = P.map(p => o.uvf(p, T, B));
  else { const s = o.scale || 0.5, ou = o.off ? o.off[0] : 0, ov = o.off ? o.off[1] : 0; UV = P.map(p => [dot3(p, T) / s + ou, dot3(p, B) / s + ov]); }
  g.quad(P, N, T, UV, o.col || WHITE, w, h, o.mask ?? 15, o.W ?? 0.06, o.sway ? P.map(p => o.sway(p[1])) : null);
}

export function build(THREE, { renderer } = {}) {
  const group = new THREE.Group(); group.name = 'park-trail';
  const TEX = [], MATS = [], GEOS = [];
  const SUN = (() => { const el = 50.4 * Math.PI / 180, az = 38 * Math.PI / 180; return [Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az)]; })();
  const U = { time: { value: 0 }, sun: { value: new THREE.Vector3(...SUN) } };
  const aniso = renderer && renderer.capabilities ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 1;
  const R = rng(20261220);

  /* ---------- textures ---------- */
  function tex(canvas, wrap = true) {
    const t = new THREE.CanvasTexture(canvas); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
    t.anisotropy = aniso; if (wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping; TEX.push(t); return t;
  }
  const T16 = (id, how, cols, fill) => tex(canvasOf(retint(id, how, cols, fill)));
  const MOSS = ['#3f9a3a', '#5fb848', '#86d05a', '#a9e074'];
  const tx = {
    grass: T16(0, 'ramp', MOSS),
    dirt: T16(2, 'ramp', ['#5d3b22', '#7a5032', '#946541', '#a97a52']),
    path: T16(19, 'ramp', ['#a88b69', '#c2a582', '#d8c09c', '#ecdcbd']),
    sand: T16(18, 'ramp', ['#e2cc9f', '#ecd9b2', '#f5e6c4', '#fbf0d5']),
    rock: T16(1, 'ramp', ['#8f8a94', '#a9a3ab', '#c0b8bd', '#d6cdcf']),
    rockMoss: T16(36, 'petals', ['#8f8a94', '#a9a3ab', '#c0b8bd', '#d6cdcf']),
    bark: T16(20, 'keep'),
    birch: T16(156, 'keep'),
    oakLeaf: T16(168, 'ramp', ['#2f8d36', '#4db23f', '#80cf4c', '#b4e76b'], '#246f2b'),
    pineLeaf: T16(164, 'ramp', ['#1c5a34', '#2a7342', '#3c8d50', '#5aa765'], '#164a2a'),
    birchLeaf: T16(168, 'ramp', ['#5e9f2c', '#86c03c', '#acd85a', '#d4ef8a'], '#4c8a22'),
    blossom: T16(168, 'ramp', ['#d9688f', '#f391b2', '#ffbdd2', '#ffe3ec'], '#c4567c'),
    plankLight: T16(150, 'ramp', ['#c39a78', '#dcb994', '#ebcfb0', '#f5e0c8']),
    plankDark: T16(149, 'ramp', ['#3f281a', '#5f3f29', '#7c5538', '#93694a']),
    oak: T16(4, 'ramp', ['#8a5a32', '#a87446', '#c08c58', '#d4a46c']),
    paint: T16(64, 'ramp', ['#e0e0e0', '#f4f4f4', '#ffffff']),
  };
  // the sprites (cross quads): tall grass, ferns, the pack's flowers and mushrooms, in one 64 x 64 sheet
  const SPR = [[92, 'ramp', ['#2f8f35', '#55b643', '#98dc5c', '#c8f285']], [88, 'ramp', ['#2f8f35', '#55b643', '#98dc5c', '#c8f285']], [200, 'ramp', ['#2d8a3c', '#52b04a', '#92d865']],
    [12], [13], [189], [190], [191], [192], [193], [194], [196], [197], [28], [29], [92, 'ramp', ['#3c9a3a', '#6cc04a', '#b2e468', '#e2f7a0']]];
  const sprCan = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
    SPR.forEach(([id, how, cols], k) => g.drawImage(canvasOf(retint(id, how || 'keep', cols)), (k & 3) * 16, (k >> 2) * 16)); return c; })();
  tx.sprites = tex(sprCan, false);
  // a terrace's side, one picture top to bottom: the grass side over three dirt tiles (2 m), so a step is one quad
  tx.gside = (() => { const c = document.createElement('canvas'); c.width = 16; c.height = 64; const g = c.getContext('2d'), d = canvasOf(retint(2, 'ramp', ['#5d3b22', '#7a5032', '#946541', '#a97a52']));
    g.drawImage(canvasOf(retint(3, 'greens', MOSS)), 0, 0); for (let y = 16; y < 64; y += 16) g.drawImage(d, 0, y); const t = tex(c); t.wrapT = THREE.ClampToEdgeWrapping; return t; })();
  const SP = { grass: 0, short: 1, fern: 2, rose: 3, dandelion: 4, allium: 5, orchid: 6, bluebell: 7, cornflower: 8, tulipO: 9, tulipP: 10, tulipW: 11, daisy: 12, mushR: 13, mushB: 14, grassL: 15 };
  const sprRect = k => { const u0 = (k & 3) / 4, v1 = 1 - (k >> 2) / 4, e = 0.4 / 64; return [u0 + e, v1 - 0.25 + e, u0 + 0.25 - e, v1 - e]; };
  // water: the kit's sixteen frames in shades of its one water colour
  const WATER_HEX = '#43aedb';
  const waterFrames = (() => { const R8 = rawTiles(), o = TILE_AT.water, W4 = [mixHex(WATER_HEX, '#1f7fb0', 0.16), WATER_HEX, WATER_HEX, mixHex(WATER_HEX, '#ffffff', 0.2)].map(unGrade);
    let lo = 255, hi = 0; for (let i = 0; i < 4096; i++) { const l = R8[o + i]; if (l < lo) lo = l; if (l > hi) hi = l; }
    const F = []; for (let f = 0; f < 16; f++) { const d = new Uint8ClampedArray(1024); for (let p = 0; p < 256; p++) { let k = clamp((R8[o + f * 256 + p] - lo) / (hi - lo || 1), 0, 0.9999) * 3; const n = Math.floor(k), t = k - n;
      for (let c = 0; c < 3; c++) d[p * 4 + c] = lerp(W4[n][c], W4[n + 1][c], t) * 255; d[p * 4 + 3] = 214; } F.push(new ImageData(d, 16, 16)); } return F; })();
  const waterCan = document.createElement('canvas'); waterCan.width = waterCan.height = 16; const waterCtx = waterCan.getContext('2d'); waterCtx.putImageData(waterFrames[0], 0, 0);
  tx.water = tex(waterCan); tx.fall = tex(waterCan);
  // the signpost's boards: the pack's planks with two words in a little pixel font
  const signCan = (() => {
    const c = document.createElement('canvas'); c.width = 64; c.height = 48; const g = c.getContext('2d'), pl = canvasOf(retint(4, 'ramp', ['#9a6a3e', '#b8834f', '#cf9c64', '#e2b67c']));
    for (let y = 0; y < 48; y += 16) for (let x = 0; x < 64; x += 16) g.drawImage(pl, x, y);
    const FONT = { P: '11110100011000111110100001000010000', O: '01110100011000110001100011000101110', N: '10001110011010110011100011000110001', D: '11110100011000110001100011000111110',
      H: '10001100011000111111100011000110001', I: '11111001000010000100001000010011111', L: '10000100001000010000100001000011111', S: '01111100001000001110000010000111110' };
    g.fillStyle = '#3a2414';
    [['POND', 0], ['HILLS', 1]].forEach(([w, row]) => { let x = Math.round((64 - (w.length * 6 - 1)) / 2); for (const ch of w) { const b = FONT[ch]; for (let k = 0; k < 35; k++) if (b[k] === '1') g.fillRect(x + (k % 5), row * 16 + 4 + Math.floor(k / 5), 1, 1); x += 6; } });
    return c; })();
  tx.sign = tex(signCan, false);
  // a soft rounded square, for the shade under the trees
  const shadeCan = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'), d = g.createImageData(32, 32);
    for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) { const ax = Math.abs(x - 15.5) / 16, ay = Math.abs(y - 15.5) / 16, r = Math.pow(Math.pow(ax, 4) + Math.pow(ay, 4), 0.25), a = smooth((1 - r) / 0.45);
      const i = (y * 32 + x) * 4; d.data[i] = d.data[i + 1] = d.data[i + 2] = a * 255; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); return c; })();
  const shadeTex = new THREE.CanvasTexture(shadeCan); TEX.push(shadeTex);

  /* ---------- materials ---------- */
  function lam(map, o = {}) {
    const m = new THREE.MeshLambertMaterial({ map, vertexColors: true, side: o.side ?? THREE.FrontSide, transparent: !!o.transparent, alphaTest: o.alphaTest || 0, depthWrite: o.depthWrite ?? true });
    const spec = { value: o.spec ?? 0.06 }, amb = { value: o.amb ?? 0.16 };
    m.defines = {}; if (o.shine !== false) m.defines.PARK_SHINE = ''; if (o.sway) m.defines.PARK_SWAY = '';
    m.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, { uTime: U.time, uSun: U.sun, uSpec: spec, uAmb: amb });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', VHEAD).replace('#include <begin_vertex>', VBEGIN);
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', FHEAD).replace('#include <opaque_fragment>', FSHINE)
        .replace('#include <colorspace_fragment>', '#include <colorspace_fragment>\ngl_FragColor.rgb = parkGrade(gl_FragColor.rgb);');
    };
    m.customProgramCacheKey = () => 'park-' + (o.shine !== false ? 1 : 0) + (o.sway ? 1 : 0);
    MATS.push(m); return m;
  }
  const M = {};
  for (const k of ['grass', 'gside', 'dirt', 'path', 'sand', 'rock', 'rockMoss', 'bark', 'birch', 'plankLight', 'plankDark', 'oak', 'paint', 'sign']) M[k] = lam(tx[k]);
  for (const k of ['oakLeaf', 'pineLeaf', 'birchLeaf', 'blossom']) M[k] = lam(tx[k], { sway: true, spec: 0.03 });
  M.sprites = lam(tx.sprites, { shine: false, sway: true, side: THREE.DoubleSide, alphaTest: 0.45, amb: 0.22 });
  M.water = lam(tx.water, { transparent: true, depthWrite: false, spec: 0.9, amb: 0.2 });
  M.fall = lam(tx.fall, { transparent: true, depthWrite: false, spec: 0.3, amb: 0.3, shine: false, side: THREE.DoubleSide });
  M.glow = new THREE.MeshBasicMaterial({ color: '#fff1c4' }); MATS.push(M.glow);
  M.shade = new THREE.MeshBasicMaterial({ color: '#173a1c', alphaMap: shadeTex, transparent: true, opacity: 0.38, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }); MATS.push(M.shade);

  /* ---------- buffers by material: "far" ones, and "near" ones that cast shadows (only props close to her, so no shadow is cut off) ---------- */
  const G = {};
  const gb = (name, near) => { const e = G[name] || (G[name] = { far: new GB(), near: new GB() }); return near ? e.near : e.far; };
  const neg = v => [-v[0], -v[1], -v[2]];
  /* a box: (x, y, z) the middle of its bottom, sizes along its own axes, turned by yaw. m: a material, or { s, t, b } for sides / top / bottom. */
  function box(o) {
    const c = Math.cos(o.yaw || 0), s = Math.sin(o.yaw || 0), ex = [c, 0, -s], ey = [0, 1, 0], ez = [s, 0, c];
    const hx = o.sx / 2, hy = o.sy / 2, hz = o.sz / 2, C = [o.x, o.y + hy, o.z];
    const at = (a, b, d) => [C[0] + ex[0] * a + ez[0] * d, C[1] + b, C[2] + ex[2] * a + ez[2] * d];
    const F = { px: [ex, neg(ez), at(hx, -hy, hz), o.sz, o.sy], nx: [neg(ex), ez, at(-hx, -hy, -hz), o.sz, o.sy], pz: [ez, ex, at(-hx, -hy, hz), o.sx, o.sy],
      nz: [neg(ez), neg(ex), at(hx, -hy, -hz), o.sx, o.sy], py: [ey, ex, at(-hx, hy, hz), o.sx, o.sz], ny: [neg(ey), ex, at(-hx, -hy, -hz), o.sx, o.sz] };
    const skip = o.skip ?? 'ny';
    for (const f in F) {
      if (skip.includes(f)) continue;
      const [N, T, O, w, h] = F[f], mn = typeof o.m === 'string' ? o.m : f === 'py' ? o.m.t : f === 'ny' ? (o.m.b || o.m.t) : o.m.s;
      face(gb(mn, o.near), O, N, T, w, h, { rect: o.rect ? o.rect(f) : null, scale: o.scale, off: o.off, col: o.col, mask: o.mask, W: o.W ?? Math.min(0.065, 0.3 * Math.min(w, h)), sway: o.sway });
    }
  }
  function sprite(x, y, z, size, k, rot, col, near) {
    const r = sprRect(k), up = [0, 1, 0], a = size * (0.05 + 0.03 * Math.sin(x * 3.1 + z * 1.7));
    for (let q = 0; q < 2; q++) { const an = rot + q * Math.PI / 2, d = [Math.cos(an), 0, Math.sin(an)], O = [x - d[0] * size / 2, y, z - d[2] * size / 2];
      const P = [O, [O[0] + d[0] * size, y, O[2] + d[2] * size], [O[0] + d[0] * size, y + size, O[2] + d[2] * size], [O[0], y + size, O[2]]];
      gb('sprites', near).quad(P, up, d, [[r[0], r[1]], [r[2], r[1]], [r[2], r[3]], [r[0], r[3]]], col || WHITE, size, size, 0, 0, [0, 0, a, a]); }
  }

  /* ---------- the land ---------- */
  const CS = 0.5, NC = 384, HALF = NC * CS / 2, ID = (i, j) => j * NC + i, CX = i => -HALF + (i + 0.5) * CS;
  const GRASS = 0, PATH = 1, SAND = 2;
  const pathX = z => 1.3 * Math.sin(0.13 * z) + 0.6 * (Math.sin(0.05 * z + 1) - Math.sin(1));
  const pathW = z => lerp(1.2, 0.95, smooth((Math.abs(z) - 18) / 15));
  const POND = { x: -10.5, z: -12.5, a: 4.8, b: 3.4 };
  const pondE = (x, z) => { const u = (x - POND.x) / POND.a, v = (z - POND.z) / POND.b; return u * u + v * v - 0.22 * (vnoise(x * 0.7, z * 0.7, 21) - 0.5); };
  // the stream, from the pond up into the hills (a smooth curve through these points), sampled every quarter metre
  const SC = [[-7.2, -11.4], [-4.2, -9.4], [-1.3, -8.1], [2.6, -8.3], [7.5, -9.7], [13.5, -11.2], [19.5, -12.3], [26, -15.2], [33, -19.5], [41, -23], [50, -26.5], [60, -30.5], [72, -34], [86, -37]];
  const SM = [];
  for (let k = 0; k < SC.length - 1; k++) { const p0 = SC[Math.max(0, k - 1)], p1 = SC[k], p2 = SC[k + 1], p3 = SC[Math.min(SC.length - 1, k + 2)], L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), n = Math.ceil(L / 0.25);
    for (let q = 0; q < n; q++) { const t = q / n, t2 = t * t, t3 = t2 * t, cr = (a, b, c, d) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (3 * b - a - 3 * c + d) * t3); SM.push([cr(p0[0], p1[0], p2[0], p3[0]), cr(p0[1], p1[1], p2[1], p3[1])]); } }
  const SD = new Float32Array(NC * NC).fill(99);   // how far each cell is from the stream
  const cellOf = v => Math.floor((v + HALF) / CS);
  for (const [sx, sz] of SM) { const i0 = cellOf(sx - 5), i1 = cellOf(sx + 5), j0 = cellOf(sz - 5), j1 = cellOf(sz + 5);
    for (let j = Math.max(0, j0); j <= Math.min(NC - 1, j1); j++) for (let i = Math.max(0, i0); i <= Math.min(NC - 1, i1); i++) { const d = Math.hypot(CX(i) - sx, CX(j) - sz), k = ID(i, j); if (d < SD[k]) SD[k] = d; } }
  // heights, in sixteenths of a metre
  const H = new Int16Array(NC * NC), MAT = new Uint8Array(NC * NC), WL = new Int16Array(NC * NC).fill(-32000);
  function rawH(x, z, sd) {
    const r = Math.hypot(x, z), t = smooth((r - 27) / 64);
    let h = t * (7 + 9 * fbm(x / 40 + 3, z / 40, 3)) + t * (fbm(x / 21, z / 21, 11) - 0.4) * 9 + t * (fbm(x / 11, z / 11, 5) - 0.45) * 3;
    if (r > 7 && r < 34) { const dp = Math.abs(x - pathX(z)), e = pondE(x, z), mask = smooth((dp - 2.6) / 2) * smooth((sd - 3.2) / 2.5) * smooth((e - 1.7) / 1) * smooth((r - 7.5) / 3);
      h += Math.max(0, fbm(x / 6.5, z / 6.5, 9) - 0.56) * 9 * mask; }
    return h;
  }
  for (let j = 0; j < NC; j++) for (let i = 0; i < NC; i++) {
    const x = CX(i), z = CX(j), r = Math.hypot(x, z), bs = r < 30 ? 1 : r < 56 ? 2 : 4;
    const bi = Math.floor(i / bs) * bs, bj = Math.floor(j / bs) * bs, bx = -HALF + (bi + bs / 2) * CS, bz = -HALF + (bj + bs / 2) * CS;
    const step = r < 40 ? 8 : 16, h = rawH(bx, bz, SD[ID(Math.min(NC - 1, bi + (bs >> 1)), Math.min(NC - 1, bj + (bs >> 1)))]);
    const k = ID(i, j); H[k] = Math.max(0, Math.round(h * 16 / step) * step);
    if (Math.abs(x - pathX(z)) < pathW(z)) MAT[k] = PATH;
  }
  // the pond, with a sandy shore
  for (let j = cellOf(POND.z - 7); j <= cellOf(POND.z + 7); j++) for (let i = cellOf(POND.x - 9); i <= cellOf(POND.x + 9); i++) {
    const k = ID(i, j), e = pondE(CX(i), CX(j));
    if (e < 1) { H[k] = e < 0.42 ? -16 : -8; MAT[k] = SAND; WL[k] = -2; }
    else if (e < 1.32 && MAT[k] !== PATH) { H[k] = 0; MAT[k] = SAND; }
    else if (e < 2.2) H[k] = 0;
  }
  // the stream's level along it: never lower than one step under the land it runs through, never falling upstream
  const SS = new Int16Array(SM.length); { let s = 0; for (let q = 0; q < SM.length; q++) { const [sx, sz] = SM[q], i = clamp(cellOf(sx), 0, NC - 1), j = clamp(cellOf(sz), 0, NC - 1);
    s = Math.max(s, pondE(sx, sz) < 1.4 ? 0 : H[ID(i, j)] - 8); SS[q] = s; } }
  { const BANK = new Int16Array(NC * NC).fill(-32000), WS = new Int16Array(NC * NC).fill(-32000);
    SM.forEach(([sx, sz], q) => { const i0 = cellOf(sx - 2.7), i1 = cellOf(sx + 2.7), j0 = cellOf(sz - 2.7), j1 = cellOf(sz + 2.7), w = 1.05 + 0.25 * vnoise(q * 0.02, 0, 31);
      for (let j = Math.max(0, j0); j <= Math.min(NC - 1, j1); j++) for (let i = Math.max(0, i0); i <= Math.min(NC - 1, i1); i++) { const d = Math.hypot(CX(i) - sx, CX(j) - sz), k = ID(i, j);
        if (d < 2.7 && SS[q] > BANK[k]) BANK[k] = SS[q]; if (d < w && SS[q] > WS[k]) WS[k] = SS[q]; } });
    for (let k = 0; k < NC * NC; k++) { if (WS[k] > -32000 && WL[k] === -32000) { H[k] = WS[k] - 8; WL[k] = WS[k] - 2; MAT[k] = SAND; } else if (BANK[k] > -32000 && WL[k] === -32000) { if (H[k] < BANK[k]) H[k] = BANK[k]; } }
  }
  const YT = new Int16Array(NC * NC); for (let k = 0; k < NC * NC; k++) YT[k] = H[k] + (MAT[k] === GRASS ? 1 : 0);
  const cellAt = (x, z) => ID(clamp(cellOf(x), 0, NC - 1), clamp(cellOf(z), 0, NC - 1));
  const groundY = (x, z) => YT[cellAt(x, z)] / 16;
  const isWater = (x, z) => WL[cellAt(x, z)] > -32000;
  const nearWater = (x, z, r) => { for (const [dx, dz] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r], [r * .7, r * .7], [-r * .7, r * .7], [r * .7, -r * .7], [-r * .7, -r * .7]]) if (isWater(x + dx, z + dz)) return true; return false; };
  const onPath = (x, z, m = 0) => Math.abs(x - pathX(z)) < pathW(z) + m;
  const flatAround = (x, z, r) => { const y = YT[cellAt(x, z)]; for (const [dx, dz] of [[r, 0], [-r, 0], [0, r], [0, -r]]) if (YT[cellAt(x + dx, z + dz)] !== y) return false; return true; };

  // the land's tops, merged into big rectangles (same height, same ground, same soft edges)
  { const KEY = new Int32Array(NC * NC), done = new Uint8Array(NC * NC);
    for (let j = 0; j < NC; j++) for (let i = 0; i < NC; i++) { const k = ID(i, j), y = YT[k];
      const m = Math.abs(CX(i)) > 44 || Math.abs(CX(j)) > 44 ? 0 : (j + 1 < NC && YT[k + NC] < y ? 1 : 0) | (i + 1 < NC && YT[k + 1] < y ? 2 : 0) | (j > 0 && YT[k - NC] < y ? 4 : 0) | (i > 0 && YT[k - 1] < y ? 8 : 0);
      KEY[k] = ((y + 4096) << 8) | (MAT[k] << 4) | m; }
    const TOPM = ['grass', 'path', 'sand'];
    for (let j = 0; j < NC; j++) for (let i = 0; i < NC; i++) { const k = ID(i, j); if (done[k]) continue; const key = KEY[k];
      let w = 1; while (i + w < NC && !done[k + w] && KEY[k + w] === key) w++;
      let h = 1; grow: while (j + h < NC) { const r = (j + h) * NC + i; for (let q = 0; q < w; q++) if (done[r + q] || KEY[r + q] !== key) break grow; h++; }
      for (let q = 0; q < h; q++) done.fill(1, (j + q) * NC + i, (j + q) * NC + i + w);
      const x0 = -HALF + i * CS, z1 = -HALF + (j + h) * CS, y = (key >> 8) - 4096;
      face(gb(TOPM[(key >> 4) & 15]), [x0, y / 16, z1], [0, 1, 0], [1, 0, 0], w * CS, h * CS, { mask: key & 15, W: 0.065 }); }
  }
  // the land's sides: a grass side on top of a grass step, dirt under it; merged along straight runs
  function wall(axis, plane, s0, s1, yl, yh, dir, mat, soft0, soft1) {
    let N, T, O, left, right;
    if (axis === 'x') { if (dir > 0) { N = [1, 0, 0]; T = [0, 0, -1]; O = [plane, 0, s1]; left = soft1; right = soft0; } else { N = [-1, 0, 0]; T = [0, 0, 1]; O = [plane, 0, s0]; left = soft0; right = soft1; } }
    else if (dir > 0) { N = [0, 0, 1]; T = [1, 0, 0]; O = [s0, 0, plane]; left = soft0; right = soft1; } else { N = [0, 0, -1]; T = [-1, 0, 0]; O = [s1, 0, plane]; left = soft1; right = soft0; }
    const bands = [[yl, yh, mat === GRASS ? 'gside' : mat === SAND ? 'sand' : 'dirt']];
    for (const [a, b, m] of bands) { if (b <= a) continue;
      const mask = (b === yh ? 4 : 0) | (left ? 8 : 0) | (right ? 2 : 0), top = yh / 16;
      // far off, a tall step wears one grass side stretched down it, so the hills read green rather than striped with dirt
      const far = Math.max(Math.abs(O[0]), Math.abs(O[2]), Math.abs(s0), Math.abs(s1)) > 34, D = far ? 2 * Math.max(1, (yh - yl) / 8) : 2;
      face(gb(m), [O[0], a / 16, O[2]], N, T, s1 - s0, (b - a) / 16, { mask, W: 0.065, uvf: m === 'gside' ? (p, t) => [dot3(p, t) / 0.5, 1 - (top - p[1]) / D] : null }); }
  }
  for (let i = 0; i < NC - 1; i++) for (let j = 0; j < NC;) {
    const a = ID(i, j), ya = YT[a], yb = YT[a + 1]; if (ya === yb) { j++; continue; }
    const hl = ya > yb, yh = hl ? ya : yb, yl = hl ? yb : ya, hi = hl ? i : i + 1, lo = hl ? i + 1 : i, mh = MAT[ID(hi, j)];
    let j2 = j + 1; while (j2 < NC && YT[ID(hi, j2)] === yh && YT[ID(lo, j2)] === yl && MAT[ID(hi, j2)] === mh) j2++;
    wall('x', -HALF + (i + 1) * CS, -HALF + j * CS, -HALF + j2 * CS, yl, yh, hl ? 1 : -1, mh, j > 0 && YT[ID(hi, j - 1)] < yh, j2 < NC && YT[ID(hi, j2)] < yh); j = j2;
  }
  for (let j = 0; j < NC - 1; j++) for (let i = 0; i < NC;) {
    const a = ID(i, j), ya = YT[a], yb = YT[a + NC]; if (ya === yb) { i++; continue; }
    const hl = ya > yb, yh = hl ? ya : yb, yl = hl ? yb : ya, hj = hl ? j : j + 1, lj = hl ? j + 1 : j, mh = MAT[ID(i, hj)];
    let i2 = i + 1; while (i2 < NC && YT[ID(i2, hj)] === yh && YT[ID(i2, lj)] === yl && MAT[ID(i2, hj)] === mh) i2++;
    wall('z', -HALF + (j + 1) * CS, -HALF + i * CS, -HALF + i2 * CS, yl, yh, hl ? 1 : -1, mh, i > 0 && YT[ID(i - 1, hj)] < yh, i2 < NC && YT[ID(i2, hj)] < yh); i = i2;
  }
  // water: the still surface (merged), and falls where the stream steps down
  { const done = new Uint8Array(NC * NC);
    for (let j = 0; j < NC; j++) for (let i = 0; i < NC; i++) { const k = ID(i, j); if (done[k] || WL[k] === -32000) continue; const lv = WL[k];
      let w = 1; while (i + w < NC && !done[k + w] && WL[k + w] === lv) w++;
      let h = 1; grow: while (j + h < NC) { const r = (j + h) * NC + i; for (let q = 0; q < w; q++) if (done[r + q] || WL[r + q] !== lv) break grow; h++; }
      for (let q = 0; q < h; q++) done.fill(1, (j + q) * NC + i, (j + q) * NC + i + w);
      face(gb('water'), [-HALF + i * CS, lv / 16, -HALF + (j + h) * CS], [0, 1, 0], [1, 0, 0], w * CS, h * CS, { mask: 0 }); }
    for (let j = 0; j < NC - 1; j++) for (let i = 0; i < NC - 1; i++) { const k = ID(i, j); if (WL[k] === -32000) continue;
      for (const [n, axis] of [[k + 1, 'x'], [k + NC, 'z']]) { if (WL[n] === -32000 || WL[n] === WL[k]) continue;
        const hiK = WL[k] > WL[n], yh = Math.max(WL[k], WL[n]) / 16, yl = Math.min(WL[k], WL[n]) / 16, dir = hiK ? 1 : -1;
        if (axis === 'x') { const x = -HALF + (i + 1) * CS, z0 = -HALF + j * CS; face(gb('fall'), dir > 0 ? [x, yl, z0 + CS] : [x, yl, z0], [dir, 0, 0], [0, 0, -dir], CS, yh - yl, { mask: 0 }); }
        else { const z = -HALF + (j + 1) * CS, x0 = -HALF + i * CS; face(gb('fall'), dir > 0 ? [x0, yl, z] : [x0 + CS, yl, z], [0, 0, dir], [dir, 0, 0], CS, yh - yl, { mask: 0 }); } } }
  }

  /* ---------- trees ---------- */
  const SHADE = new GB();
  function shadeAt(x, z, w, d, y) { const s = [-SUN[0] / SUN[1], -SUN[2] / SUN[1]]; void s; face(SHADE, [x - w / 2, y + 0.012, z + d / 2], [0, 1, 0], [1, 0, 0], w, d, { rect: [0, 0, 1, 1], mask: 0 }); }
  const swayLeaf = base => y => clamp((y - base) * 0.012, 0, 0.035);
  const leafBox = (m, x, y, z, sx, sy, sz, base, col, yaw) => box({ m, x, y, z, sx, sy, sz, yaw, col, skip: '', sway: swayLeaf(base), off: [x * 0.37, z * 0.29] });
  const tint = (k, r) => { const v = 1 + (r - 0.5) * k; return [v, v, v * (1 + (r - 0.5) * 0.04)]; };
  function trunkBase(x, z, w) { let y = Infinity; for (const [dx, dz] of [[-w, -w], [w, -w], [-w, w], [w, w], [0, 0]]) y = Math.min(y, groundY(x + dx, z + dz)); return y - 0.06; }
  function oak(x, z, s, near, far) {
    const y0 = trunkBase(x, z, 0.25), th = (1.9 + R() * 0.7) * s, top = y0 + th, yaw = R() * 1.5, col = tint(0.16, R());
    box({ m: 'bark', x, y: y0, z, sx: 0.5 * s, sy: th + 0.6 * s, sz: 0.5 * s, yaw, off: [R() * 4, 0] });
    leafBox('oakLeaf', x, top - 0.4 * s, z, 3.0 * s, 1.7 * s, 3.0 * s, y0, col, yaw);
    leafBox('oakLeaf', x, top - 0.1 * s, z, 4.0 * s, 1.1 * s, 2.0 * s, y0, col, yaw);
    if (!far) leafBox('oakLeaf', x, top - 0.1 * s, z, 2.0 * s, 1.1 * s, 4.0 * s, y0, col, yaw);
    leafBox('oakLeaf', x, top + 1.3 * s, z, 2.0 * s, 0.75 * s, 2.0 * s, y0, col, yaw);
    if (near) shadeAt(x - SUN[0] / SUN[1] * (top + 0.4 - y0), z - SUN[2] / SUN[1] * (top + 0.4 - y0), 3.6 * s, 3.6 * s, groundY(x, z));
  }
  function birch(x, z, s, near) {
    const y0 = trunkBase(x, z, 0.2), th = (2.6 + R() * 0.8) * s, top = y0 + th, yaw = R() * 1.5, col = tint(0.14, R());
    box({ m: 'birch', x, y: y0, z, sx: 0.4 * s, sy: th + 1.2 * s, sz: 0.4 * s, yaw, off: [R() * 4, 0] });
    leafBox('birchLeaf', x, top - 0.3 * s, z, 2.2 * s, 2.0 * s, 2.2 * s, y0, col, yaw);
    leafBox('birchLeaf', x, top + 0.2 * s, z, 3.0 * s, 1.0 * s, 1.5 * s, y0, col, yaw);
    leafBox('birchLeaf', x, top + 1.7 * s, z, 1.3 * s, 0.8 * s, 1.3 * s, y0, col, yaw);
    if (near) shadeAt(x - SUN[0] / SUN[1] * (top + 0.6 - y0), z - SUN[2] / SUN[1] * (top + 0.6 - y0), 2.6 * s, 2.6 * s, groundY(x, z));
  }
  function pine(x, z, s, near, far) {
    const y0 = trunkBase(x, z, 0.2), yaw = R() * 1.5, col = tint(0.18, R()), tiers = far ? 3 : 4 + (R() < 0.4 ? 1 : 0), th = (far ? 1.15 : 0.9) * s;
    box({ m: 'bark', x, y: y0, z, sx: 0.4 * s, sy: 1.4 * s + tiers * th * 0.8, sz: 0.4 * s, yaw, col: [0.78, 0.74, 0.72], off: [R() * 4, 0] });
    let y = y0 + 1.1 * s;
    for (let k = 0; k < tiers; k++) { const w = (3.0 - k * (2.3 / tiers)) * s; leafBox('pineLeaf', x, y, z, w, th, w, y0, col, yaw + k * 0.35); y += th * 0.82; }
    leafBox('pineLeaf', x, y, z, 0.55 * s, 0.9 * s, 0.55 * s, y0, col, yaw);
    if (near) shadeAt(x - SUN[0] / SUN[1] * 2.6 * s, z - SUN[2] / SUN[1] * 2.6 * s, 2.6 * s, 2.6 * s, groundY(x, z));
  }
  const PETAL_SRC = [];
  function blossom(x, z, s, near) {
    const y0 = trunkBase(x, z, 0.25), th = 1.7 * s, top = y0 + th, yaw = R() * 3, col = tint(0.1, R()), c = Math.cos(yaw), sn = Math.sin(yaw);
    box({ m: 'bark', x, y: y0, z, sx: 0.5 * s, sy: th + 0.5 * s, sz: 0.5 * s, yaw, col: [0.85, 0.78, 0.78] });
    box({ m: 'bark', x: x + c * 0.7 * s, y: top - 0.1 * s, z: z - sn * 0.7 * s, sx: 1.4 * s, sy: 0.32 * s, sz: 0.32 * s, yaw, col: [0.85, 0.78, 0.78], skip: '' });
    box({ m: 'bark', x: x - c * 0.6 * s, y: top + 0.2 * s, z: z + sn * 0.6 * s, sx: 1.2 * s, sy: 0.3 * s, sz: 0.3 * s, yaw, col: [0.85, 0.78, 0.78], skip: '' });
    leafBox('blossom', x, top + 0.1 * s, z, 3.6 * s, 1.3 * s, 3.2 * s, y0, col, yaw);
    leafBox('blossom', x + c * 1.3 * s, top - 0.2 * s, z - sn * 1.3 * s, 2.2 * s, 1.0 * s, 2.2 * s, y0, col, yaw);
    leafBox('blossom', x - c * 1.3 * s, top + 0.25 * s, z + sn * 1.3 * s, 2.0 * s, 1.0 * s, 2.0 * s, y0, col, yaw);
    leafBox('blossom', x, top + 1.4 * s, z, 2.2 * s, 0.7 * s, 2.0 * s, y0, col, yaw);
    PETAL_SRC.push([x, top + 1.0 * s, z, 1.8 * s, groundY(x, z)]);
    if (near) shadeAt(x - SUN[0] / SUN[1] * (top + 0.5 - y0), z - SUN[2] / SUN[1] * (top + 0.5 - y0), 3.8 * s, 3.6 * s, groundY(x, z));
  }
  const TREES = [];   // [x, z, radius] of every trunk, so nothing grows through one
  const freeAt = (x, z, r) => !TREES.some(t => Math.hypot(t[0] - x, t[1] - z) < t[2] + r);
  function plant(kind, x, z, s, near, far) { TREES.push([x, z, 1.4 * s]); (kind === 'oak' ? oak : kind === 'pine' ? pine : kind === 'birch' ? birch : blossom)(x, z, s, near, far); }
  // the trees she can see best, placed by hand
  plant('blossom', -5.2, -16.2, 1.0, true); plant('blossom', 10.4, 3.6, 0.95, true); plant('blossom', -12.2, 5.5, 1.05, true);
  plant('oak', 11.5, -4.5, 1.1, true); plant('oak', -10.8, -2.5, 1.15, true); plant('pine', -14.5, -6.5, 1.1, true); plant('birch', 6.5, -13.5, 1.0, true);
  plant('oak', 2.5, 13.5, 1.05, true); plant('pine', -6.5, 12.5, 1.0, true); plant('birch', 13.5, 10.5, 1.0, true); plant('oak', -16.5, -17.5, 1.2, true); plant('pine', 16.5, -17, 1.15, true);
  // and the rest: an open lawn near her, woods further off, a tree line on the hills
  for (const [G0, G1, step] of [[11, 46, 3.2], [46, 99, 5.2]]) for (let gz = -98; gz < 98; gz += step) for (let gx = -98; gx < 98; gx += step) {
    const x = gx + R() * step, z = gz + R() * step, r = Math.hypot(x, z);
    if (r < G0 || r >= G1) continue;
    const want = r < 22 ? 0.07 : r < 34 ? 0.24 : r < 46 ? 0.2 : r < 75 ? 0.3 : 0.42;
    if (R() > want || onPath(x, z, 2.2) || nearWater(x, z, 2.6) || pondE(x, z) < 2.3) continue;
    const far = r > 46, s = (far ? 1.25 + R() * 0.45 : 0.9 + R() * 0.4); if (!freeAt(x, z, 1.4 * s)) continue;
    const q = R(), kind = r < 30 ? (q < 0.42 ? 'oak' : q < 0.72 ? 'pine' : q < 0.92 ? 'birch' : 'blossom') : (q < 0.45 ? 'oak' : q < 0.88 ? 'pine' : 'birch');
    plant(kind, x, z, s, r < 26 && flatAround(x, z, 2), far);
  }

  /* ---------- things along the trail ---------- */
  const place = (x, z, yaw, near) => { const c = Math.cos(yaw), s = Math.sin(yaw), y = groundY(x, z);
    return (o) => box(Object.assign({}, o, { x: x + c * (o.lx || 0) + s * (o.lz || 0), z: z - s * (o.lx || 0) + c * (o.lz || 0), y: y + (o.ly || 0), yaw: yaw + (o.yaw || 0), near })); };
  // the bench, facing the trail
  { const b = place(1.8, -5.7, -Math.PI / 2 - 0.08, false); shadeAt(1.8 - 0.35, -5.7 - 0.45, 1.0, 2.0, groundY(1.8, -5.7));
    for (const lz of [-0.15, 0.0, 0.15]) b({ m: 'plankLight', lx: 0, ly: 0.42, lz, sx: 1.7, sy: 0.05, sz: 0.13, skip: '' });
    for (const ly of [0.6, 0.78]) b({ m: 'plankLight', lx: 0, ly, lz: -0.25, sx: 1.7, sy: 0.13, sz: 0.04, skip: '' });
    for (const lx of [-0.72, 0.72]) { b({ m: 'plankDark', lx, ly: 0, lz: 0.16, sx: 0.08, sy: 0.42, sz: 0.08 }); b({ m: 'plankDark', lx, ly: 0, lz: -0.25, sx: 0.08, sy: 0.92, sz: 0.08 });
      b({ m: 'plankDark', lx, ly: 0.38, lz: -0.04, sx: 0.07, sy: 0.05, sz: 0.44, skip: '' }); b({ m: 'plankDark', lx: lx * 1.03, ly: 0.62, lz: -0.02, sx: 0.07, sy: 0.05, sz: 0.5, skip: '' });
      b({ m: 'plankDark', lx: lx * 1.03, ly: 0.47, lz: 0.2, sx: 0.06, sy: 0.15, sz: 0.06 }); } }
  // lamp posts
  function lamp(x, z, near) { const b = place(x, z, 0.3, near), iron = [0.03, 0.033, 0.042];
    b({ m: 'paint', ly: 0, sx: 0.26, sy: 0.26, sz: 0.26, col: iron }); b({ m: 'paint', ly: 0.26, sx: 0.18, sy: 0.1, sz: 0.18, col: iron }); b({ m: 'paint', ly: 0.36, sx: 0.09, sy: 2.0, sz: 0.09, col: iron });
    b({ m: 'paint', ly: 2.32, sx: 0.16, sy: 0.06, sz: 0.16, col: iron }); b({ m: 'paint', ly: 2.36, sx: 0.32, sy: 0.04, sz: 0.32, col: iron, skip: '' });
    for (const [lx, lz] of [[-0.14, -0.14], [0.14, -0.14], [-0.14, 0.14], [0.14, 0.14]]) b({ m: 'paint', lx, lz, ly: 2.4, sx: 0.035, sy: 0.32, sz: 0.035, col: iron, skip: '' });
    b({ m: 'glow', ly: 2.42, sx: 0.2, sy: 0.27, sz: 0.2, skip: '' });
    b({ m: 'paint', ly: 2.72, sx: 0.38, sy: 0.05, sz: 0.38, col: iron, skip: '' }); b({ m: 'paint', ly: 2.77, sx: 0.24, sy: 0.06, sz: 0.24, col: iron }); b({ m: 'paint', ly: 2.83, sx: 0.08, sy: 0.08, sz: 0.08, col: iron }); }
  lamp(-2.1, -2.3, true); lamp(2.35, 7.2, false); lamp(-1.0, -15.5, false);
  // the signpost: one board to the pond, one to the hills (back along the trail, +z)
  { const x = -2.75, z = 5.0, y = groundY(x, z), rect = (row, f) => f === 'pz' || f === 'nz' ? [0, 1 - (row + 1) / 3, 1, 1 - row / 3] : [0, 0, 1, 1 / 3];
    box({ m: 'oak', x, y, z, sx: 0.11, sy: 1.68, sz: 0.11, near: false }); box({ m: 'oak', x, y: y + 1.68, z, sx: 0.15, sy: 0.06, sz: 0.15, near: false, skip: '' });
    for (const [row, tx_, tz_, yy] of [[0, POND.x, POND.z, 1.4], [1, pathX(30), 30, 1.1]]) {
      const dx = tx_ - x, dz = tz_ - z, L = Math.hypot(dx, dz), yaw = Math.atan2(-dz / L, dx / L), c = Math.cos(yaw), s = Math.sin(yaw);
      box({ m: 'sign', x: x + c * 0.36, y: y + yy, z: z - s * 0.36, sx: 0.62, sy: 0.2, sz: 0.04, yaw, near: false, skip: '', rect: f => rect(row, f) });
      box({ m: 'sign', x: x + c * 0.725, y: y + yy + 0.03, z: z - s * 0.725, sx: 0.11, sy: 0.14, sz: 0.04, yaw, near: false, skip: '', rect: f => [0, 0, 0.17, 0.2] });
      box({ m: 'sign', x: x + c * 0.81, y: y + yy + 0.06, z: z - s * 0.81, sx: 0.06, sy: 0.08, sz: 0.04, yaw, near: false, skip: '', rect: f => [0, 0, 0.1, 0.12] }); } }
  // the bridge over the stream, where the trail crosses it
  { const zc = -8.15, xc = pathX(zc), yaw = Math.atan(1.3 * 0.13 * Math.cos(0.13 * zc) + 0.6 * 0.05 * Math.cos(0.05 * zc + 1)), L = 4.6, Wd = 2.3;
    const c = Math.cos(yaw), s = Math.sin(yaw), at = (lx, lz) => [xc + c * lx + s * lz, zc - s * lx + c * lz];
    const arch = lz => 0.1 + 0.32 * Math.cos(Math.PI * lz / (L + 0.6));
    for (let lz = -L / 2 + 0.13; lz < L / 2; lz += 0.27) { const [px, pz] = at(0, lz); box({ m: 'oak', x: px, y: arch(lz), z: pz, sx: Wd, sy: 0.08, sz: 0.25, yaw, skip: '', off: [R() * 4, R() * 4], col: tint(0.12, R()) }); }
    for (const lx of [-0.75, 0.75]) for (let k = 0; k < 6; k++) { const lz = -L / 2 + (k + 0.5) * L / 6, [px, pz] = at(lx, lz), y = arch(lz); box({ m: 'plankDark', x: px, y: -0.45, z: pz, sx: 0.14, sy: y + 0.45, sz: L / 6 + 0.02, yaw }); }
    for (const lx of [-Wd / 2 + 0.06, Wd / 2 - 0.06]) {
      for (const lz of [-L / 2 + 0.1, 0, L / 2 - 0.1]) { const [px, pz] = at(lx, lz); box({ m: 'plankDark', x: px, y: arch(lz), z: pz, sx: 0.12, sy: 0.9, sz: 0.12, yaw }); box({ m: 'plankDark', x: px, y: arch(lz) + 0.9, z: pz, sx: 0.16, sy: 0.05, sz: 0.16, yaw, skip: '' }); }
      for (let k = 0; k < 8; k++) { const lz = -L / 2 + 0.1 + (k + 0.5) * (L - 0.2) / 8, [px, pz] = at(lx, lz); box({ m: 'plankLight', x: px, y: arch(lz) + 0.78, z: pz, sx: 0.08, sy: 0.07, sz: (L - 0.2) / 8 + 0.03, yaw, skip: '' });
        box({ m: 'plankLight', x: px, y: arch(lz) + 0.4, z: pz, sx: 0.05, sy: 0.05, sz: (L - 0.2) / 8 + 0.03, yaw, skip: '' }); } } }
  // rail fences along the trail
  function fence(pts, near) {
    for (let k = 0; k < pts.length; k++) { const [x, z] = pts[k], y = groundY(x, z); box({ m: 'oak', x, y: y - 0.05, z, sx: 0.12, sy: 0.95, sz: 0.12, near, off: [k * 0.3, 0] }); box({ m: 'oak', x, y: y + 0.9, z, sx: 0.15, sy: 0.05, sz: 0.15, near, skip: '' });
      if (k) { const [px, pz] = pts[k - 1], dx = x - px, dz = z - pz, L = Math.hypot(dx, dz), yaw = Math.atan2(-dz, dx), my = (y + groundY(px, pz)) / 2;
        for (const h of [0.36, 0.7]) box({ m: 'oak', x: (x + px) / 2, y: my + h, z: (z + pz) / 2, sx: L, sy: 0.07, sz: 0.05, yaw, near, skip: '', off: [k * 0.7, h] }); } }
  }
  const along = (z0, z1, side, n) => { const p = []; for (let k = 0; k <= n; k++) { const z = lerp(z0, z1, k / n); p.push([pathX(z) + side * (pathW(z) + 0.5), z]); } return p; };
  fence(along(4.6, 13.5, 1, 6)); fence(along(-4.2, -6.0, -1, 1)); fence(along(-10.6, -19, -1, 6)); fence(along(-10.6, -18, 1, 5)); fence(along(16, 25, -1, 6));
  // the white picket fence round a flower garden, open to the trail
  { const x0 = -7.4, x1 = -3.9, z0 = 4.3, z1 = 7.9, y = groundY(-5.5, 6), wht = [1, 0.99, 0.97];
    const run = (ax, az, bx, bz) => { const dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz), yaw = Math.atan2(-dz, dx), n = Math.round(L / 0.2);
      for (const h of [0.2, 0.5]) box({ m: 'paint', x: (ax + bx) / 2, y: y + h, z: (az + bz) / 2, sx: L, sy: 0.06, sz: 0.04, yaw, col: wht, skip: '' });
      for (let k = 0; k <= n; k++) { const t = k / n, px = lerp(ax, bx, t), pz = lerp(az, bz, t), post = k === 0 || k === n;
        box({ m: 'paint', x: px, y, z: pz, sx: post ? 0.1 : 0.075, sy: post ? 0.78 : 0.64, sz: post ? 0.1 : 0.035, yaw, col: wht });
        box({ m: 'paint', x: px, y: y + (post ? 0.78 : 0.64), z: pz, sx: post ? 0.06 : 0.04, sy: 0.05, sz: post ? 0.06 : 0.035, yaw, col: wht, skip: '' }); } };
    run(x0, z0, x1, z0); run(x0, z1, x1, z1); run(x0, z0, x0, z1); run(x1, z0, x1, 5.55); run(x1, 6.65, x1, z1);
    const kinds = [SP.tulipP, SP.tulipO, SP.tulipW, SP.daisy, SP.rose];
    for (let r = 0; r < 5; r++) for (let k = 0; k < 9; k++) { const x = x0 + 0.38 + k * 0.36 + (R() - 0.5) * 0.1, z = z0 + 0.4 + r * 0.7 + (R() - 0.5) * 0.12; if (x > x1 - 0.3) continue; sprite(x, groundY(x, z), z, 0.42 + R() * 0.1, kinds[(r + (k > 4 ? 1 : 0)) % 5], R() * 3); } }
  // bushes
  const BUSH = [[6.9, -3.0, 0.75], [-6.5, -0.8, 0.7], [4.3, 9.8, 1.0], [-3.3, 9.9, 0.9], [8.4, 7.3, 0.9], [-9.0, 2.4, 1.0], [3.3, -12.3, 0.9], [-3.2, -12.8, 1.0], [6.2, 15.8, 1.1], [-5.8, 16.5, 1.0], [9.9, -7.8, 1.0], [-9.7, -5.9, 1.0], [12.6, 0.4, 1.1], [-2.6, -16.6, 0.9]];
  for (const [x, z, s] of BUSH) { if (onPath(x, z, 0.8)) continue; const y = groundY(x, z), near = Math.hypot(x, z) < 5, yaw = R(), col = tint(0.14, R()), m = R() < 0.3 ? 'birchLeaf' : 'oakLeaf';
    box({ m, x, y: y - 0.05, z, sx: 1.1 * s, sy: 0.7 * s, sz: 1.0 * s, yaw, col, near, off: [x, z], sway: y0 => clamp((y0 - y) * 0.01, 0, 0.01) });
    box({ m, x: x + 0.1 * s, y: y + 0.6 * s, z, sx: 0.65 * s, sy: 0.35 * s, sz: 0.6 * s, yaw: yaw + 0.4, col, near, off: [z, x], sway: y0 => clamp((y0 - y) * 0.01, 0, 0.012) });
    if (R() < 0.6) for (let k = 0; k < 5; k++) sprite(x + (R() - 0.5) * 0.9 * s, y + 0.62 * s, z + (R() - 0.5) * 0.8 * s, 0.3, R() < 0.5 ? SP.rose : SP.allium, R() * 3, null, near); }
  // rocks, some mossy, with mushrooms at their feet
  function rocks(x, z, s, near) { const y = groundY(x, z), n = 2 + Math.floor(R() * 2);
    for (let k = 0; k < n; k++) { const sz = s * (k ? 0.5 + R() * 0.3 : 1), a = R() * 6, rx = x + (k ? Math.cos(a) * s * 0.7 : 0), rz = z + (k ? Math.sin(a) * s * 0.6 : 0);
      box({ m: { s: R() < 0.5 ? 'rockMoss' : 'rock', t: 'rockMoss' }, x: rx, y: groundY(rx, rz) - 0.12, z: rz, sx: sz * (0.9 + R() * 0.5), sy: sz * (0.55 + R() * 0.35), sz: sz * (0.8 + R() * 0.4), yaw: R() * 3, near, off: [R() * 4, R() * 4] }); }
    for (let k = 0; k < 3; k++) { const a = R() * 6, d = s * (0.9 + R() * 0.5), mx = x + Math.cos(a) * d, mz = z + Math.sin(a) * d; if (!onPath(mx, mz) && !isWater(mx, mz)) sprite(mx, groundY(mx, mz), mz, 0.28, R() < 0.6 ? SP.mushR : SP.mushB, R() * 3, null, near); } }
  for (const [x, z, s] of [[-3.7, 1.5, 0.45], [6.3, -7.6, 0.9], [-6.8, 9.6, 0.8], [9.5, 11.5, 1.0], [-12.5, -10.2, 0.7], [-3.6, -9.6, 0.55], [3.0, -9.8, 0.5], [12.5, -9.2, 0.8], [-9.5, 14.5, 1.1], [15.5, 1.5, 1.2], [-15.5, 0.5, 1.0], [0.5, 18.5, 0.9], [20.5, -6.5, 1.3]])
    if (!onPath(x, z, 0.5) && !isWater(x, z)) rocks(x, z, s, Math.hypot(x, z) < 4.5);
  // stepping stones across the stream, upstream of the bridge
  for (let k = 0; k < 5; k++) { const sz = lerp(-7.2, -12.6, k / 4), sx = 9.4 + Math.sin(k * 1.7) * 0.25, y = isWater(sx, sz) ? WL[cellAt(sx, sz)] / 16 - 0.25 : groundY(sx, sz) - 0.2;
    box({ m: { s: 'rock', t: 'rock' }, x: sx, y, z: sz, sx: 0.75, sy: 0.38, sz: 0.62, yaw: R() * 0.6, off: [k, k] }); }
  // lily pads and cattails on the pond
  for (let k = 0; k < 16; k++) { const a = R() * 6.283, d = 0.2 + R() * 0.7, x = POND.x + Math.cos(a) * POND.a * d, z = POND.z + Math.sin(a) * POND.b * d; if (!isWater(x, z) || !isWater(x + 0.3, z) || !isWater(x, z + 0.3)) continue;
    const y = WL[cellAt(x, z)] / 16 + 0.004, s = 0.6 + R() * 0.4, yaw = R() * 3, col = tint(0.2, R());
    box({ m: 'oakLeaf', x, y, z, sx: 0.55 * s, sy: 0.025, sz: 0.36 * s, yaw, col, off: [x, z] }); box({ m: 'oakLeaf', x, y, z, sx: 0.36 * s, sy: 0.025, sz: 0.55 * s, yaw, col, off: [z, x] });
    if (R() < 0.35) { box({ m: 'paint', x, y: y + 0.025, z, sx: 0.13, sy: 0.07, sz: 0.13, yaw: yaw + 0.78, col: [1.0, 0.62, 0.78] }); box({ m: 'paint', x, y: y + 0.07, z, sx: 0.05, sy: 0.03, sz: 0.05, yaw, col: [1, 0.86, 0.3] }); } }
  for (let k = 0; k < 40; k++) { const a = R() * 6.283, x = POND.x + Math.cos(a) * POND.a * (0.95 + R() * 0.12), z = POND.z + Math.sin(a) * POND.b * (0.95 + R() * 0.12); if (onPath(x, z, 0.4)) continue;
    const y = isWater(x, z) ? WL[cellAt(x, z)] / 16 - 0.3 : groundY(x, z), h = 0.7 + R() * 0.6, sw = yy => clamp((yy - y) * 0.03, 0, 0.04);
    if (R() < 0.55) { box({ m: 'paint', x, y, z, sx: 0.035, sy: h, sz: 0.035, col: [0.36, 0.62, 0.22], sway: sw }); box({ m: 'paint', x, y: y + h - 0.05, z, sx: 0.07, sy: 0.2, sz: 0.07, col: [0.45, 0.27, 0.15], sway: sw }); }
    else sprite(x, y + (isWater(x, z) ? 0.3 : 0), z, 0.55, SP.grassL, R() * 3); }

  /* ---------- the meadow: tall grass, ferns and flowers ---------- */
  const FLOW = [SP.rose, SP.dandelion, SP.allium, SP.orchid, SP.bluebell, SP.cornflower, SP.tulipO, SP.tulipP, SP.tulipW, SP.daisy];
  const okFor = (x, z, r) => MAT[cellAt(x, z)] === GRASS && !onPath(x, z, 0.15) && !nearWater(x, z, 0.5) && freeAt(x, z, 0.1) && Math.hypot(x, z) > Math.max(r, 2.6);
  const PATCH = [[3.4, 1.9], [-3.2, -1.2], [4.6, -4.4], [-4.4, -3.2], [6.6, 5.6], [-2.8, 6.4], [3.6, 11.2], [-4.6, 12.8], [8.6, -1.2], [-8.6, -9.2], [5.2, -15.5], [-1.5, -20.5], [11.5, 7.5], [-11.5, 10.5]];
  for (const [px, pz] of PATCH) { const a = FLOW[Math.floor(R() * FLOW.length)], b = FLOW[Math.floor(R() * FLOW.length)];
    for (let k = 0; k < 16; k++) { const r = Math.sqrt(R()) * 1.3, an = R() * 6.283, x = px + Math.cos(an) * r, z = pz + Math.sin(an) * r; if (!okFor(x, z, 1.6)) continue;
      sprite(x, groundY(x, z), z, 0.36 + R() * 0.14, R() < 0.6 ? a : b, R() * 3, null, Math.hypot(x, z) < 4); } }
  for (let k = 0; k < 2600; k++) {
    const r = 1.6 + Math.pow(R(), 1.6) * 34, an = R() * 6.283, x = Math.cos(an) * r, z = Math.sin(an) * r; if (!okFor(x, z, 1.6)) continue;
    const edge = Math.abs(Math.abs(x - pathX(z)) - pathW(z)) < 0.6, q = R();
    if (!edge && q < 0.35) continue;
    const low = r < 9.5, kind = q < 0.07 ? FLOW[Math.floor(R() * FLOW.length)] : low || q < 0.45 ? (q < 0.15 && !low ? SP.fern : SP.short) : R() < 0.5 ? SP.grassL : SP.grass;
    sprite(x, groundY(x, z), z, (kind === SP.short ? (low ? 0.24 : 0.32) : 0.42) + R() * (low ? 0.1 : 0.16), kind, R() * 3, tint(0.12, R()), r < 4);
  }

  /* ---------- meshes ---------- */
  for (const name in G) for (const near of [false, true]) { const b = G[name][near ? 'near' : 'far']; if (!b.v) continue;
    const g = b.geo(THREE), m = new THREE.Mesh(g, M[name]); m.receiveShadow = name !== 'glow'; m.castShadow = near && name !== 'sprites'; m.matrixAutoUpdate = false; m.name = name + (near ? '*' : '');
    if (name === 'water' || name === 'fall') m.renderOrder = 2; group.add(m); GEOS.push(g); }
  if (SHADE.v) { const g = SHADE.geo(THREE), m = new THREE.Mesh(g, M.shade); m.name = 'shade'; m.renderOrder = 1; m.matrixAutoUpdate = false; group.add(m); GEOS.push(g); }

  /* ---------- the sky: the kit's day sky on a big sphere, turned so its sun is where the light comes from ---------- */
  const skyMat = new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, depthWrite: false, color: '#ffffff' }); MATS.push(skyMat);
  { const c = document.createElement('canvas'); c.width = 4; c.height = 64; const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 64);
    gr.addColorStop(0, '#7fb1ee'); gr.addColorStop(0.45, '#adc3f0'); gr.addColorStop(0.5, '#b0c4f2'); gr.addColorStop(1, '#aec3f2'); g.fillStyle = gr; g.fillRect(0, 0, 4, 64);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; TEX.push(t); skyMat.map = t; }
  const skyGeo = new THREE.SphereGeometry(300, 32, 16); GEOS.push(skyGeo);
  const sky = new THREE.Mesh(skyGeo, skyMat); sky.name = 'sky'; sky.renderOrder = -100; sky.frustumCulled = false; group.add(sky);
  { // the picture's sun sits at u 0.915, v 0.22: turn the sphere so it lands in SUN's direction
    const ph = 0.915 * Math.PI * 2, azPic = Math.atan2(-Math.cos(ph), Math.sin(ph)), azSun = Math.atan2(SUN[0], SUN[2]); sky.rotation.y = azSun - azPic; }
  let disposed = false;
  new THREE.TextureLoader().load(new URL('./park/sky-day.webp', import.meta.url).href, t => { if (disposed) { t.dispose(); return; } const im = t.image, c = document.createElement('canvas'); c.width = 2048; c.height = 1024; const g = c.getContext('2d'); g.drawImage(im, 0, 0, 2048, 1024);
    const gr = g.createLinearGradient(0, 470, 0, 540); gr.addColorStop(0, 'rgba(174,195,242,0)'); gr.addColorStop(1, 'rgb(174,195,242)'); g.fillStyle = gr; g.fillRect(0, 470, 2048, 70); g.fillStyle = 'rgb(174,195,242)'; g.fillRect(0, 540, 2048, 484);
    t.dispose(); const ct = new THREE.CanvasTexture(c); ct.colorSpace = THREE.SRGBColorSpace; ct.anisotropy = aniso; TEX.push(ct); skyMat.map = ct; skyMat.needsUpdate = true; });

  /* ---------- a little life: butterflies, and petals off the blossom trees ---------- */
  const NB = 7, NP = 36, NQ = NB * 2 + NP;
  const dyn = new THREE.BufferGeometry(), dP = new Float32Array(NQ * 12), dC = new Float32Array(NQ * 12), dI = [];
  for (let q = 0; q < NQ; q++) dI.push(q * 4, q * 4 + 1, q * 4 + 2, q * 4, q * 4 + 2, q * 4 + 3);
  dyn.setAttribute('position', new THREE.BufferAttribute(dP, 3)); dyn.setAttribute('color', new THREE.BufferAttribute(dC, 3)); dyn.setIndex(dI); GEOS.push(dyn);
  const lin = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
  const BF = [];
  const BCOL = ['#ff9a2e', '#ffe14d', '#7cc8ff', '#ffffff', '#ff8fc4', '#b58cff', '#ffb347'];
  const BHOME = [[3.4, 1.9], [-3.6, -1.4], [-5.6, 6.1], [6.6, 5.6], [4.6, -4.4], [-2.8, 6.4], [8.6, -1.2]];
  for (let k = 0; k < NB; k++) { const [hx, hz] = BHOME[k]; BF.push({ hx, hz, r: 1.1 + R() * 1.4, w: 0.25 + R() * 0.2, ph: R() * 6.28, y: 0.55 + R() * 0.7, col: lin(BCOL[k]) }); }
  const PT = []; for (let k = 0; k < NP; k++) { const src = PETAL_SRC[k % Math.max(1, PETAL_SRC.length)] || [0, 3, -20, 2, 0]; PT.push({ src, off: R() * 9, dur: 5 + R() * 4, a: R() * 6.28, d: R() * src[3], col: lin(mixHex('#f7a1bf', '#ffe3ec', R())) }); }
  for (let q = 0; q < NQ; q++) { const c = q < NB * 2 ? BF[q >> 1].col : PT[q - NB * 2].col; for (let v = 0; v < 4; v++) dC.set(c, q * 12 + v * 3); }
  const dynTex = (() => { const c = document.createElement('canvas'); c.width = 16; c.height = 8; const g = c.getContext('2d');
    const WING = ['.#####..', '########', '###.####', '.######.', '.####...', '.#####..', '..####..', '...##...'];
    WING.forEach((row, y) => [...row].forEach((ch, x) => { if (ch === '.') return; const edge = x === 7 || !WING[y][x + 1] || WING[y][x + 1] === '.' || y === 0 || y === 7 || (WING[y - 1] || '')[x] === '.' || (WING[y + 1] || '')[x] === '.';
      g.fillStyle = ch === '#' && !edge ? '#ffffff' : '#4a4038'; if (y === 2 && x === 3) g.fillStyle = '#4a4038'; g.fillRect(x, y, 1, 1); }));
    g.fillStyle = '#ffffff'; g.fillRect(10, 2, 4, 4); g.fillRect(11, 1, 2, 6); g.fillRect(9, 3, 6, 2);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; TEX.push(t); return t; })();
  const dUV = new Float32Array(NQ * 8); for (let q = 0; q < NQ; q++) dUV.set(q < NB * 2 ? (q & 1 ? [0, 1, 0, 0, 0.5, 0, 0.5, 1] : [0, 0, 0, 1, 0.5, 1, 0.5, 0]) : [0.5, 0, 1, 0, 1, 1, 0.5, 1], q * 8);
  dyn.setAttribute('uv', new THREE.BufferAttribute(dUV, 2));
  const dynMat = new THREE.MeshBasicMaterial({ map: dynTex, vertexColors: true, side: THREE.DoubleSide, alphaTest: 0.5 }); MATS.push(dynMat);
  const dynMesh = new THREE.Mesh(dyn, dynMat); dynMesh.name = 'life'; dynMesh.frustumCulled = false; group.add(dynMesh);
  function setQuad(q, a, b, c, d) { const o = q * 12; dP.set(a, o); dP.set(b, o + 3); dP.set(c, o + 6); dP.set(d, o + 9); }
  function animate(t) {
    for (let k = 0; k < NB; k++) { const b = BF[k], s = t * b.w + b.ph;
      const x = b.hx + Math.cos(s) * b.r + Math.sin(s * 2.3) * 0.3, z = b.hz + Math.sin(s * 1.3) * b.r * 0.8, y = groundY(b.hx, b.hz) + b.y + Math.sin(s * 3.1) * 0.25 + Math.sin(t * 2.1 + k) * 0.08;
      const vx = -Math.sin(s) * b.r + 0.69 * Math.cos(s * 2.3), vz = 1.3 * Math.cos(s * 1.3) * b.r * 0.8, L = Math.hypot(vx, vz) || 1, hx = vx / L, hz = vz / L, sx = -hz, sz = hx;
      const flap = Math.sin(t * 15 + k * 2) * 0.95, span = 0.1, half = 0.06, cs = Math.cos(flap) * span, sn = Math.sin(flap) * span;
      const f = [x + hx * half, y, z + hz * half], bk = [x - hx * half, y, z - hz * half];
      setQuad(k * 2, bk, f, [f[0] + sx * cs, y + sn, f[2] + sz * cs], [bk[0] + sx * cs, y + sn, bk[2] + sz * cs]);
      setQuad(k * 2 + 1, f, bk, [bk[0] - sx * cs, y + sn, bk[2] - sz * cs], [f[0] - sx * cs, y + sn, f[2] - sz * cs]); }
    for (let k = 0; k < NP; k++) { const p = PT[k], [sx, sy, sz, , gy] = p.src, u = ((t + p.off) % p.dur) / p.dur, fall = (sy - gy) * u;
      const x = sx + Math.cos(p.a) * p.d + Math.sin(t * 1.3 + k) * 0.25 + u * 1.2, z = sz + Math.sin(p.a) * p.d + Math.cos(t * 1.1 + k) * 0.2, y = Math.max(gy + 0.02, sy - fall), r = 0.05, sp = t * 3 + k;
      const ax = Math.cos(sp) * r, az = Math.sin(sp) * r, ay = Math.sin(sp * 1.7) * r * 0.6;
      setQuad(NB * 2 + k, [x - ax, y - ay, z - az], [x + az, y, z - ax], [x + ax, y + ay, z + az], [x - az, y, z + ax]); }
    dyn.attributes.position.needsUpdate = true;
  }
  animate(0);

  let frame = -1;
  function update(dt, t) {
    U.time.value = t;
    const f = Math.floor(t * 10) % 16; if (f !== frame) { frame = f; waterCtx.putImageData(waterFrames[f], 0, 0); tx.water.needsUpdate = true; tx.fall.needsUpdate = true; }
    tx.fall.offset.y = (t * 1.6) % 1;
    animate(t);
  }
  function dispose() { disposed = true; for (const g of GEOS) g.dispose(); for (const m of MATS) m.dispose(); for (const t of TEX) t.dispose(); group.clear(); }

  return {
    group,
    background: new THREE.Color('#aec3f2'),
    fog: new THREE.Fog('#aec3f2', 28, 190),
    light: { sun: { color: '#fff3df', intensity: 2.15, dir: SUN }, hemi: { sky: '#e2eeff', ground: '#a9bb8a', intensity: 1.55 }, shadow: 5 },
    update, dispose,
  };
}
