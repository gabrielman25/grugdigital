/* Park trail: a sunny park built ONLY of the Grug game kit's blocks, for the character editor's backdrop.
   She stands on a gravel trail at the origin (feet at y 0, facing +z). The whole scene is one voxel world on a half-metre
   grid: a 3D array of block ids (whole blocks, or the kit's half-height slabs), meshed by emitting only the faces between a
   block and air or a see-through block, merged into rectangles. No rotations, no props, no planes, no decals, so no two
   faces can share a place (no z-fighting by construction), and every block stands on the ground or on a block it touches.
   A valley of grass, a gravel trail, a stream that steps down the terraced hills into a pond, a plank bridge, trees of log
   and leaf blocks, fences, a bench, lamps, a signpost, a white picket flower garden, flower beds, bushes and rocks.
   Look: the kit's own tiles ("Pixel Perfection" by XSSheep, CC BY-SA 4.0, packed in ./park/tiles.js; keep that credit),
   recoloured the way the kit's RETINT does it, its soft block edges (SHINE), its colour grade (GRADE), its water and its
   day sky (./park/sky-day.webp, the background). */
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
  const s = tilePx(id), d = new Uint8ClampedArray(1024), C = cols && how !== 'grey' ? cols.map(unGrade) : null;
  const pick = i => how === 'petals' ? !isGreen(s, i) : how === 'greens' ? isGreen(s, i) : true;
  let lo = 255, hi = 0; for (let i = 0; i < 1024; i += 4) if (s[i + 3] > 99 && pick(i)) { const l = lum(s, i); if (l < lo) lo = l; if (l > hi) hi = l; }
  for (let i = 0; i < 1024; i += 4) {
    d[i + 3] = s[i + 3];
    if (how === 'grey' && s[i + 3] > 99) { const g = lerp(cols[0], cols[1], clamp((lum(s, i) - lo) / (hi - lo || 1), 0, 1)) * 255; d[i] = d[i + 1] = d[i + 2] = g; }
    else if (how !== 'keep' && s[i + 3] > 99 && pick(i)) { let k = clamp((lum(s, i) - lo) / (hi - lo || 1), 0, 0.9999) * (C.length - 1); const n = Math.floor(k), t = k - n; for (let c = 0; c < 3; c++) d[i + c] = lerp(C[n][c], C[n + 1][c], t) * 255; }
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
  constructor() { this.cap = 1024; this.v = 0; this.n = 0; this.a = { P: 3, N: 3, UV: 2, C: 3, E: 4, T: 3, M: 2, S: 1 }; for (const k in this.a) this[k] = new Float32Array(this.cap * this.a[k]); this.I = new Uint32Array(this.cap * 1.5); }
  grow() { this.cap *= 2; for (const k in this.a) { const n = new Float32Array(this.cap * this.a[k]); n.set(this[k]); this[k] = n; } const I = new Uint32Array(this.cap * 1.5); I.set(this.I); this.I = I; }
  quad(P, N, T, UV, col, w, h, mask, W, sw) {
    if (this.v + 4 > this.cap) this.grow();
    const L = [0, 0, w, 0, w, h, 0, h];
    for (let k = 0; k < 4; k++) { const v = this.v + k;
      this.P.set(P[k], v * 3); this.N.set(N, v * 3); this.UV[v * 2] = UV[k][0]; this.UV[v * 2 + 1] = UV[k][1]; this.C.set(col, v * 3);
      this.E[v * 4] = L[k * 2]; this.E[v * 4 + 1] = L[k * 2 + 1]; this.E[v * 4 + 2] = w; this.E[v * 4 + 3] = h; this.T.set(T, v * 3); this.M[v * 2] = mask; this.M[v * 2 + 1] = W; this.S[v] = sw ? sw[k] : 0; }
    const v = this.v, I = this.I, o = this.n; I[o] = v; I[o + 1] = v + 1; I[o + 2] = v + 2; I[o + 3] = v; I[o + 4] = v + 2; I[o + 5] = v + 3; this.n += 6; this.v += 4;
  }
  geo(THREE) {
    const g = new THREE.BufferGeometry(), F = (k) => new THREE.BufferAttribute(this[k].slice(0, this.v * this.a[k]), this.a[k]);
    g.setAttribute('position', F('P')); g.setAttribute('normal', F('N')); g.setAttribute('uv', F('UV')); g.setAttribute('color', F('C'));
    g.setAttribute('aEdge', F('E')); g.setAttribute('aTan', F('T')); g.setAttribute('aMW', F('M')); g.setAttribute('aSway', F('S'));
    g.setIndex(new THREE.BufferAttribute(this.v > 65535 ? this.I.slice(0, this.n) : Uint16Array.from(this.I.subarray(0, this.n)), 1));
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
  const R = rng(20261221);

  /* ---------- the kit's tiles, recoloured, one per block face ---------- */
  function tex(canvas) {
    const t = new THREE.CanvasTexture(canvas); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
    t.anisotropy = aniso; t.wrapS = t.wrapT = THREE.RepeatWrapping; TEX.push(t); return t;
  }
  const T16 = (id, how, cols, fill) => tex(canvasOf(retint(id, how, cols, fill)));
  // the kit's own colourings only: its RETINT ramps (moss, rock, rockMoss, sand, woodPale, walnut, nero, bulb, lime, cherry, peony,
  // wisteria, amber), its grey plaster tinted white, and its LEAVES tinted with its foliage colour; everything else is the pack's tile as it is
  const tx = {
    grass: T16(0, 'ramp', ['#3f9a3a', '#5fb848', '#86d05a', '#a9e074']), gside: T16(3, 'keep'), dirt: T16(2, 'keep'), path: T16(19, 'keep'),
    sand: T16(18, 'ramp', ['#ecd9b2', '#f5e6c4', '#fbf0d5', '#fff8e6']), rock: T16(1, 'ramp', ['#8f8a94', '#a9a3ab', '#c0b8bd', '#d6cdcf']), cobble: T16(16, 'keep'),
    mossy: T16(36, 'petals', ['#8f8a94', '#a9a3ab', '#c0b8bd', '#d6cdcf']), bark: T16(20, 'keep'), logTop: T16(21, 'keep'), birch: T16(156, 'keep'), birchTop: T16(157, 'keep'),
    oakLeaf: T16(52, 'keep'), pineLeaf: T16(164, 'keep'), birchLeaf: T16(164, 'ramp', ['#2f8d36', '#4db23f', '#80cf4c', '#b4e76b']), blossom: T16(168, 'ramp', ['#d9688f', '#f391b2', '#ffbdd2', '#ffe3ec']),
    peony: T16(168, 'ramp', ['#b93a70', '#e2608f', '#f78cb0', '#ffbdd1']), wisteria: T16(167, 'ramp', ['#8a63c4', '#b08be6', '#d3b5fa', '#eedcff']), amber: T16(165, 'ramp', ['#d99a2e', '#f3bd48', '#ffda78', '#fff0b0']),
    plankLight: T16(150, 'ramp', ['#c39a78', '#dcb994', '#ebcfb0', '#f5e0c8']), plankDark: T16(149, 'ramp', ['#3f281a', '#5f3f29', '#7c5538', '#93694a']), oak: T16(4, 'keep'),
    white: T16(271, 'grey', [0.925, 1]), iron: T16(232, 'ramp', ['#1c1e22', '#282a2f', '#33363c', '#44474e']), lamp: T16(251, 'ramp', ['#f6c877', '#ffe1a0', '#fff1cb', '#fffbe9']),
  };
  const lin = c => c.map(v => Math.pow(v, 2.2));
  const TINT = { oakLeaf: lin([111 / 255, 172 / 255, 45 / 255]), white: lin(unGrade('#faf1ec')) };   // the kit's foliage colour (climCol 0.8, 0.4) and its white_plaster tint
  // water: the kit's sixteen frames in shades of its one water colour
  const WATER_HEX = '#43aedb';
  const waterFrames = (() => { const R8 = rawTiles(), o = TILE_AT.water, W4 = [mixHex(WATER_HEX, '#1f7fb0', 0.16), WATER_HEX, WATER_HEX, mixHex(WATER_HEX, '#ffffff', 0.2)].map(unGrade);
    let lo = 255, hi = 0; for (let i = 0; i < 4096; i++) { const l = R8[o + i]; if (l < lo) lo = l; if (l > hi) hi = l; }
    const F = []; for (let f = 0; f < 16; f++) { const d = new Uint8ClampedArray(1024); for (let p = 0; p < 256; p++) { const k = clamp((R8[o + f * 256 + p] - lo) / (hi - lo || 1), 0, 0.9999) * 3, n = Math.floor(k), t = k - n;
      for (let c = 0; c < 3; c++) d[p * 4 + c] = lerp(W4[n][c], W4[n + 1][c], t) * 255; d[p * 4 + 3] = 214; } F.push(new ImageData(d, 16, 16)); } return F; })();
  const waterCan = document.createElement('canvas'); waterCan.width = waterCan.height = 16; const waterCtx = waterCan.getContext('2d'); waterCtx.putImageData(waterFrames[0], 0, 0);
  tx.water = tex(waterCan); tx.fall = tex(waterCan);

  /* ---------- materials ---------- */
  function lam(map, o = {}) {
    const m = new THREE.MeshLambertMaterial({ map, vertexColors: true, transparent: !!o.transparent, depthWrite: o.depthWrite ?? true, alphaTest: o.alphaTest || 0, side: o.side ?? THREE.FrontSide });
    const spec = { value: o.spec ?? 0.06 }, amb = { value: o.amb ?? 0.16 };
    m.defines = {}; if (o.shine !== false) m.defines.PARK_SHINE = '';
    m.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, { uTime: U.time, uSun: U.sun, uSpec: spec, uAmb: amb });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', VHEAD).replace('#include <begin_vertex>', VBEGIN);
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', FHEAD).replace('#include <opaque_fragment>', FSHINE)
        .replace('#include <colorspace_fragment>', '#include <colorspace_fragment>\ngl_FragColor.rgb = parkGrade(gl_FragColor.rgb);');
    };
    m.customProgramCacheKey = () => 'park-' + (o.shine !== false ? 1 : 0);
    MATS.push(m); return m;
  }
  const M = {};
  const LEAFM = ['oakLeaf', 'pineLeaf', 'birchLeaf', 'blossom', 'peony', 'wisteria', 'amber'];
  for (const k in tx) if (k !== 'water' && k !== 'fall') M[k] = lam(tx[k], k === 'lamp' ? { amb: 0.95, spec: 0.2 } : LEAFM.includes(k) ? { alphaTest: 0.5, side: THREE.DoubleSide, spec: 0.03 } : {});
  M.water = lam(tx.water, { transparent: true, depthWrite: false, spec: 0.9, amb: 0.2, shine: false });
  M.fall = lam(tx.fall, { transparent: true, depthWrite: false, spec: 0.3, amb: 0.3, shine: false });
  const MATN = Object.keys(M), MI = {}; MATN.forEach((n, i) => { MI[n] = i; });

  /* ---------- the blocks: [side, top, bottom] faces ---------- */
  const AIR = 0, GRASS = 1, DIRT = 2, STONE = 3, PATH = 4, SAND = 5, LOG = 6, BIRCH = 7, LOAK = 8, LPINE = 9, LBIRCH = 10, LBLOS = 11, PLL = 12, PLD = 13, OAKP = 14, WHITE = 15,
    MOSSY = 16, COBBLE = 17, LAMP = 18, IRON = 19, LPEONY = 20, LWIST = 21, LAMBER = 22, WATER = 24;
  const FACES = [], LEAF = new Uint8Array(32);
  const def = (id, s, t, b) => { FACES[id] = [MI[s], MI[t || s], MI[b || t || s]]; };
  def(GRASS, 'gside', 'grass', 'dirt'); def(DIRT, 'dirt'); def(STONE, 'rock'); def(PATH, 'path'); def(SAND, 'sand'); def(LOG, 'bark', 'logTop'); def(BIRCH, 'birch', 'birchTop');
  def(LOAK, 'oakLeaf'); def(LPINE, 'pineLeaf'); def(LBIRCH, 'birchLeaf'); def(LBLOS, 'blossom'); def(PLL, 'plankLight'); def(PLD, 'plankDark'); def(OAKP, 'oak'); def(WHITE, 'white');
  def(MOSSY, 'mossy'); def(COBBLE, 'cobble'); def(LAMP, 'lamp'); def(IRON, 'iron'); def(LPEONY, 'peony'); def(LWIST, 'wisteria'); def(LAMBER, 'amber');
  for (const id of [LOAK, LPINE, LBIRCH, LBLOS, LPEONY, LWIST, LAMBER]) LEAF[id] = 1;
  const BLOOM = [LPEONY, LWIST, LAMBER, LBLOS];
  const FULL = 0, BOT = 1, TOPS = 2, NEARF = 128, OUTV = 127;   // a cell: id | shape << 5 | near << 7

  /* ---------- the world: NX x NX columns of half-metre blocks, NY high; layer KG - 1 is the ground whose top is y 0 ---------- */
  // one block is 0.55 m: she (1.65 m) is three blocks tall, and every face shows one whole 16 x 16 tile at that size
  const B = 0.55, NX = 352, NY = 64, KG = 8, HALF = NX * B / 2, Y0 = -KG * B, NXX = NX * NX;
  const V = new Uint8Array(NXX * NY), I3 = (i, j, k) => (k * NX + j) * NX + i;
  const CX = i => -HALF + (i + 0.5) * B, ci = x => Math.floor((x + HALF) / B), COL = (i, j) => j * NX + i;
  const inb = (i, j, k) => i >= 0 && j >= 0 && k >= 0 && i < NX && j < NX && k < NY;
  const get = (i, j, k) => inb(i, j, k) ? V[I3(i, j, k)] : OUTV;
  const CTOP = new Int16Array(NXX);   // each column's highest block
  const set = (i, j, k, id, sh = FULL, near = false) => { if (inb(i, j, k)) { V[I3(i, j, k)] = id | (sh << 5) | (near ? NEARF : 0); const c = j * NX + i; if (k > CTOP[c]) CTOP[c] = k; } };
  const setA = (i, j, k, id, sh = FULL, near = false) => { if (inb(i, j, k) && !V[I3(i, j, k)]) { set(i, j, k, id, sh, near); return true; } return false; };

  /* the land's shape */
  const pathX = z => 1.3 * Math.sin(0.13 * z) + 0.6 * (Math.sin(0.05 * z + 1) - Math.sin(1));
  const pathW = z => lerp(1.25, 1.0, smooth((Math.abs(z) - 18) / 15));
  const onPath = (x, z, m = 0) => Math.abs(x - pathX(z)) < pathW(z) + m;
  const POND = { x: -10.5, z: -12.5, a: 4.8, b: 3.4 };
  const pondE = (x, z) => { const u = (x - POND.x) / POND.a, v = (z - POND.z) / POND.b; return u * u + v * v - 0.22 * (vnoise(x * 0.7, z * 0.7, 21) - 0.5); };
  const CLEAR = 6.5;   // her play area: one flat floor, nothing standing on it, this far out from the middle
  const GARDEN = { x0: -10.5, x1: -7.0, z0: 5.0, z1: 9.0 };
  const SPOTS = [[3.6, 9.6, 2.5], [-2.7, -11.2, 1.5], [2.6, 8.0, 1.5], [0.8, -15.5, 1.5], [-2.9, 8.6, 1.5], [-8.75, 7.0, 4.0]];   // keep flat: bench, lamps, sign, garden
  const SC = [[-7.2, -11.8], [-4.2, -10.2], [-1.3, -9.2], [2.6, -9.4], [7.5, -10.4], [13.5, -11.2], [19.5, -12.3], [26, -15.2], [33, -19.5], [41, -23], [50, -26.5], [60, -30.5], [72, -34], [86, -37]];
  const SM = [];
  for (let k = 0; k < SC.length - 1; k++) { const p0 = SC[Math.max(0, k - 1)], p1 = SC[k], p2 = SC[k + 1], p3 = SC[Math.min(SC.length - 1, k + 2)], L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), n = Math.ceil(L / 0.25);
    for (let q = 0; q < n; q++) { const t = q / n, t2 = t * t, t3 = t2 * t, cr = (a, b, c, d) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (3 * b - a - 3 * c + d) * t3); SM.push([cr(p0[0], p1[0], p2[0], p3[0]), cr(p0[1], p1[1], p2[1], p3[1])]); } }
  const SD = new Float32Array(NXX).fill(99);
  for (const [sx, sz] of SM) for (let j = Math.max(0, ci(sz - 5)); j <= Math.min(NX - 1, ci(sz + 5)); j++) for (let i = Math.max(0, ci(sx - 5)); i <= Math.min(NX - 1, ci(sx + 5)); i++) {
    const d = Math.hypot(CX(i) - sx, CX(j) - sz), c = COL(i, j); if (d < SD[c]) SD[c] = d; }
  function rawH(x, z, sd) {
    const r = Math.hypot(x, z), t = smooth((r - 27) / 64);
    let h = t * (7 + 9 * fbm(x / 40 + 3, z / 40, 3)) + t * (fbm(x / 21, z / 21, 11) - 0.4) * 9 + t * (fbm(x / 11, z / 11, 5) - 0.45) * 3;
    if (r > 11 && r < 34) { let mask = smooth((Math.abs(x - pathX(z)) - 2.8) / 2) * smooth((sd - 3.4) / 2.5) * smooth((pondE(x, z) - 1.8) / 1) * smooth((r - 11.5) / 3);
      for (const [sx, sz, sr] of SPOTS) mask *= smooth((Math.hypot(x - sx, z - sz) - sr) / 2);
      h += Math.max(0, fbm(x / 6.5, z / 6.5, 9) - 0.56) * 9 * mask; }
    return h;
  }
  const HC = new Float32Array(NXX).fill(NaN);   // heights, worked out once per (coarse) block
  const TOP = new Int16Array(NXX), WT = new Int16Array(NXX).fill(-1), TM = new Uint8Array(NXX);
  for (let j = 0; j < NX; j++) for (let i = 0; i < NX; i++) {
    const x = CX(i), z = CX(j), r = Math.hypot(x, z), bs = r < 30 ? 1 : r < 56 ? 2 : 4, step = r < 40 ? 1 : 2;
    const bi = Math.floor(i / bs) * bs, bj = Math.floor(j / bs) * bs, mi = Math.min(NX - 1, bi + (bs >> 1)), mj = Math.min(NX - 1, bj + (bs >> 1));
    const bc = COL(bi, bj); if (HC[bc] !== HC[bc]) HC[bc] = rawH(CX(bi) + (bs - 1) * B / 2, CX(bj) + (bs - 1) * B / 2, SD[COL(mi, mj)]);
    const h = Math.max(0, Math.min(NY - KG - 20, Math.round(HC[bc] / B / step) * step));
    const c = COL(i, j); TOP[c] = KG - 1 + h; TM[c] = onPath(x, z) ? PATH : GRASS;
  }
  // the pond, with a sandy shore
  for (let j = ci(POND.z - 7); j <= ci(POND.z + 7); j++) for (let i = ci(POND.x - 9); i <= ci(POND.x + 9); i++) {
    const c = COL(i, j), e = pondE(CX(i), CX(j));
    if (e < 1) { TOP[c] = e < 0.42 ? KG - 3 : KG - 2; WT[c] = KG - 1; TM[c] = SAND; }
    else if (e < 1.32 && TM[c] !== PATH) { TOP[c] = KG - 1; TM[c] = SAND; }
    else if (e < 2.2) TOP[c] = KG - 1;
  }
  // the stream: its water layer never falls going upstream and stays a block under the land it cuts through
  const SS = new Int16Array(SM.length); { let s = KG - 1; for (let q = 0; q < SM.length; q++) { const [sx, sz] = SM[q], c = COL(clamp(ci(sx), 0, NX - 1), clamp(ci(sz), 0, NX - 1));
    s = Math.max(s, pondE(sx, sz) < 1.4 ? KG - 1 : TOP[c] - 1); SS[q] = s; } }
  { const BANK = new Int16Array(NXX).fill(-1), WS = new Int16Array(NXX).fill(-1);
    SM.forEach(([sx, sz], q) => { const w = 1.05 + 0.25 * vnoise(q * 0.02, 0, 31);
      for (let j = Math.max(0, ci(sz - 2.7)); j <= Math.min(NX - 1, ci(sz + 2.7)); j++) for (let i = Math.max(0, ci(sx - 2.7)); i <= Math.min(NX - 1, ci(sx + 2.7)); i++) {
        const d = Math.hypot(CX(i) - sx, CX(j) - sz), c = COL(i, j); if (d < 2.7 && SS[q] > BANK[c]) BANK[c] = SS[q]; if (d < w && SS[q] > WS[c]) WS[c] = SS[q]; } });
    for (let c = 0; c < NXX; c++) { if (WS[c] >= 0 && WT[c] < 0) { TOP[c] = WS[c] - 1; WT[c] = WS[c]; TM[c] = SAND; } else if (BANK[c] >= 0 && WT[c] < 0 && TOP[c] < BANK[c]) TOP[c] = BANK[c]; } }
  // fill the columns: the top block, three of dirt under it, stone below; water over the stream and pond beds
  for (let j = 0; j < NX; j++) for (let i = 0; i < NX; i++) { const c = COL(i, j), t = TOP[c];
    let p = c; for (let k = 0; k <= t; k++, p += NXX) V[p] = k === t ? TM[c] : k >= t - 3 ? DIRT : STONE;
    for (let k = t + 1; k <= WT[c]; k++, p += NXX) V[p] = WATER; CTOP[c] = Math.max(t, WT[c]); }
  const colAt = (x, z) => COL(clamp(ci(x), 0, NX - 1), clamp(ci(z), 0, NX - 1));
  const groundK = (i, j) => TOP[COL(i, j)] + 1;   // the first air layer over dry land
  const dry = (i, j) => i >= 0 && j >= 0 && i < NX && j < NX && WT[COL(i, j)] < 0;
  const grassAt = (i, j) => dry(i, j) && TM[COL(i, j)] === GRASS && !V[I3(i, j, groundK(i, j))];

  /* ---------- the bridge: a plank deck (slabs) where the trail crosses the stream, on posts standing in the water ---------- */
  { const zc = -9.2, ic = ci(pathX(zc)); let j0 = 1e9, j1 = -1e9;
    for (let j = ci(-12); j <= ci(-4); j++) if (WT[COL(ic, j)] >= 0) { j0 = Math.min(j0, j); j1 = Math.max(j1, j); }
    if (j1 >= j0) { j0--; j1++; const i0 = ci(pathX(zc) - 1.25), i1 = ci(pathX(zc) + 1.25), k = KG;
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        if (WT[COL(i, j)] < 0 && TOP[COL(i, j)] !== KG - 1) continue;
        const edge = i === i0 || i === i1, post = edge && ((j - j0) % 2 === 0 || j === j1);
        if (post) { set(i, j, k, PLD); set(i, j, k + 1, PLD); } else { set(i, j, k, OAKP, BOT); if (edge) set(i, j, k + 1, PLL, TOPS); }
        if (edge && WT[COL(i, j)] >= 0) for (let kk = TOP[COL(i, j)] + 1; kk <= WT[COL(i, j)]; kk++) set(i, j, kk, PLD);   // the posts go down to the stream bed
      } } }
  /* ---------- the bench, the lamps, the signpost (all beyond her play area) ---------- */
  const outside = cells => cells.every(([i, j]) => Math.hypot(CX(i), CX(j)) > CLEAR + 0.4);
  { const i = ci(3.6), j0 = ci(8.6), k = groundK(i, j0), cells = []; for (let j = j0; j <= j0 + 4; j++) cells.push([i, j], [i + 1, j]);
    if (outside(cells) && cells.every(([a, b]) => grassAt(a, b) && groundK(a, b) === k)) for (let j = j0; j <= j0 + 4; j++) { const end = j === j0 || j === j0 + 4;
      if (end) { set(i, j, k, PLD); set(i + 1, j, k, PLD); set(i + 1, j, k + 1, PLD); } else { set(i, j, k, PLL, TOPS); set(i + 1, j, k + 1, PLL, TOPS); } } }
  function lamp(x, z) { const i = ci(x), j = ci(z), k = groundK(i, j); if (!grassAt(i, j) || !outside([[i, j]])) return;
    for (let q = 0; q < 4; q++) set(i, j, k + q, IRON); set(i, j, k + 4, LAMP); set(i, j, k + 5, IRON, BOT); }   // five and a half blocks
  lamp(-2.7, -11.4); lamp(2.6, 7.9); lamp(0.9, -16.2);
  { const i = ci(-2.9), j = ci(8.6), k = groundK(i, j); if (grassAt(i, j) && grassAt(i, j + 1) && outside([[i, j], [i - 1, j]])) { for (let q = 0; q < 3; q++) set(i, j, k + q, LOG); set(i, j + 1, k + 2, OAKP); set(i, j + 2, k + 2, OAKP); set(i - 1, j, k + 1, OAKP); } }

  /* ---------- fences: log posts with a plank rail (a top half block) along the trail; a white one with a hedge round the garden ---------- */
  function fenceRun(cells, post, rail, hedge) {
    if (cells.length < 3 || !outside(cells)) return; const k = groundK(cells[0][0], cells[0][1]);
    for (const [i, j] of cells) if (!grassAt(i, j) || groundK(i, j) !== k || get(i, j, k + 1)) return;
    cells.forEach(([i, j], n) => { if (n % 3 === 0 || n === cells.length - 1) { set(i, j, k, post); set(i, j, k + 1, post); } else { set(i, j, k + 1, rail, TOPS); if (hedge) set(i, j, k, hedge); } });
  }
  function chain(pts) { const out = []; for (const [x, z] of pts) { const i = ci(x), j = ci(z), p = out[out.length - 1];
      if (p) { if (p[0] === i && p[1] === j) continue; let pi = p[0]; while (pi !== i) { pi += Math.sign(i - pi); out.push([pi, p[1]]); } if (p[1] !== j) out.push([i, j]); } else out.push([i, j]); }
    return out; }
  const along = (z0, z1, side) => { const p = [], n = Math.ceil(Math.abs(z1 - z0) / (B * 0.5)); for (let q = 0; q <= n; q++) { const z = lerp(z0, z1, q / n); p.push([pathX(z) + side * (pathW(z) + 0.6), z]); } return chain(p); };
  for (const [z0, z1, side] of [[11.0, 15.0, 1], [15.6, 19.6, 1], [-11.8, -15.0, -1], [-15.8, -19.4, -1], [-11.8, -14.8, 1], [16, 20, -1], [20.6, 24.6, -1]]) fenceRun(along(z0, z1, side), LOG, OAKP);
  { const i0 = ci(GARDEN.x0), i1 = ci(GARDEN.x1), j0 = ci(GARDEN.z0), j1 = ci(GARDEN.z1), gate = [ci(6.6), ci(7.4)];
    const side = cells => fenceRun(cells, WHITE, WHITE, LOAK), row = (a, b, fixed, alongI) => { const o = []; for (let t = a; t <= b; t++) o.push(alongI ? [t, fixed] : [fixed, t]); return o; };
    side(row(i0, i1, j0, true)); side(row(i0, i1, j1, true)); side(row(j0 + 1, j1 - 1, i0, false));
    side(row(j0 + 1, gate[0] - 1, i1, false)); side(row(gate[1] + 1, j1 - 1, i1, false));
    for (let j = j0 + 2; j <= j1 - 2; j += 2) for (let i = i0 + 2; i <= i1 - 2; i++) if (grassAt(i, j)) set(i, j, groundK(i, j), BLOOM[((j - j0) / 2 + (i > (i0 + i1) / 2 ? 1 : 0)) % 3]); }

  /* ---------- trees: log trunks and leaf-block crowns ---------- */
  const TREES = [];
  const freeAt = (x, z, r) => !TREES.some(t => Math.hypot(t[0] - x, t[1] - z) < t[2] + r);
  const cut = (dx, dz, r) => Math.abs(dx) === r && Math.abs(dz) === r;
  function layer(i, j, k, r, id, round) { for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) { if (round && cut(dx, dz, r)) continue; if (round === 2 && Math.abs(dx) + Math.abs(dz) > r + (r > 2 ? 1 : 0)) continue; setA(i + dx, j + dz, k, id); } }
  function trunk(i, j, k, h, id) { for (let q = 0; q < h; q++) set(i, j, k + q, id); }
  function tree(kind, x, z, s) {
    const i = ci(x), j = ci(z); if (!grassAt(i, j)) return false; const k = groundK(i, j), big = s > 1.2;
    for (let q = 0; q < 14; q++) if (get(i, j, k + q)) return false;
    if (kind === 'oak') { const th = 4 + Math.floor(R() * 2) + (big ? 1 : 0), w = big ? 3 : 2; trunk(i, j, k, th + 1, LOG);
      layer(i, j, k + th - 1, w, LOAK, 1); layer(i, j, k + th, w, LOAK, 1); layer(i, j, k + th + 1, w - 1, LOAK, 1); layer(i, j, k + th + 2, 1, LOAK, 2); }
    else if (kind === 'birch') { const th = 5 + Math.floor(R() * 2); trunk(i, j, k, th + 1, BIRCH);
      layer(i, j, k + th - 2, 1, LBIRCH, 0); layer(i, j, k + th - 1, 2, LBIRCH, 1); layer(i, j, k + th, 2, LBIRCH, 1); layer(i, j, k + th + 1, 1, LBIRCH, 0); layer(i, j, k + th + 2, 1, LBIRCH, 2); }
    else if (kind === 'pine') { const radii = big ? [3, 3, 2, 2, 2, 1, 1, 1, 0, 0] : [2, 2, 2, 1, 1, 1, 0, 0], k0 = k + 2; trunk(i, j, k, 2 + radii.length - 1, LOG);
      radii.forEach((r, q) => layer(i, j, k0 + q, r, LPINE, r > 1 ? 1 : 0)); }
    else { const th = 4; trunk(i, j, k, th + 1, LOG); const d = R() < 0.5 ? [1, 0] : [0, 1];
      set(i + d[0], j + d[1], k + th, LOG); set(i - d[0], j - d[1], k + th, LOG); set(i + 2 * d[0], j + 2 * d[1], k + th, LOG);
      layer(i, j, k + th + 1, 3, LBLOS, 2); layer(i, j, k + th + 2, 3, LBLOS, 2); layer(i, j, k + th + 3, 2, LBLOS, 1); layer(i, j, k + th + 4, 1, LBLOS, 2); }
    TREES.push([x, z, (kind === 'oak' ? (big ? 2.2 : 1.7) : kind === 'blossom' ? 2.2 : 1.6)]); return true;
  }
  for (const [kind, x, z, s] of [['blossom', -5.2, -16.2, 1], ['blossom', 10.4, 3.6, 1], ['blossom', -12.2, 5.5, 1], ['oak', 11.5, -4.5, 1.3], ['oak', -10.8, -2.5, 1.3], ['pine', -14.5, -6.5, 1.3],
    ['birch', 6.5, -13.5, 1], ['oak', 2.5, 13.5, 1.3], ['pine', -6.5, 12.5, 1], ['birch', 13.5, 10.5, 1], ['oak', -16.5, -17.5, 1.3], ['pine', 16.5, -17, 1.3]]) tree(kind, x, z, s);
  for (const [G0, G1, step] of [[11, 46, 3.4], [46, 99, 5.4]]) for (let gz = -98; gz < 98; gz += step) for (let gx = -98; gx < 98; gx += step) {
    const x = gx + R() * step, z = gz + R() * step, r = Math.hypot(x, z); if (r < G0 || r >= G1) continue;
    const want = r < 13 ? 0 : r < 22 ? 0.08 : r < 34 ? 0.22 : r < 46 ? 0.14 : r < 75 ? 0.15 : 0.24;
    if (R() > want || onPath(x, z, 2.4) || SD[colAt(x, z)] < 3.2 || pondE(x, z) < 2.4 || x > GARDEN.x0 - 3 && x < GARDEN.x1 + 3 && z > GARDEN.z0 - 3 && z < GARDEN.z1 + 3) continue;
    const s = r > 46 ? 1.3 : 0.9 + R() * 0.5; if (!freeAt(x, z, 1.6)) continue;
    const q = R(), kind = r < 30 ? (q < 0.42 ? 'oak' : q < 0.72 ? 'pine' : q < 0.92 ? 'birch' : 'blossom') : (q < 0.45 ? 'oak' : q < 0.88 ? 'pine' : 'birch');
    tree(kind, x, z, s);
  }

  /* ---------- bushes (the kit's flowering leaves too), rocks, stepping stones ---------- */
  const BUSH = [[8.2, -3.0, 3], [-7.9, -0.8, 3], [4.3, 11.2, 4], [-3.6, 11.4, 3], [8.4, 7.3, 4], [-9.0, 2.4, 4], [3.3, -12.8, 3], [-3.4, -13.2, 3], [6.2, 15.8, 4], [-5.8, 16.5, 4],
    [9.9, -7.8, 3], [-9.7, -5.9, 4], [12.6, 0.4, 4], [-2.6, -16.6, 3], [7.4, 2.6, 2], [-7.2, -3.6, 2], [5.6, -7.0, 2], [-5.4, 9.4, 2], [10.6, 4.8, 3], [-11.8, -1.4, 3], [8.6, -1.2, 2], [-8.6, -9.2, 3], [3.6, 13.6, 2], [-1.5, -20.5, 3]];
  for (const [x, z, n] of BUSH) {
    const i = ci(x), j = ci(z); if (!grassAt(i, j) || onPath(x, z, 0.6)) continue; const k = groundK(i, j), id = R() < 0.55 ? BLOOM[Math.floor(R() * 3)] : R() < 0.5 ? LBIRCH : LOAK;
    const cells = [[0, 0], [1, 0], [0, 1], [1, 1], [-1, 0], [0, -1]].slice(0, n + 1).filter(([dx, dz]) => grassAt(i + dx, j + dz) && groundK(i + dx, j + dz) === k && outside([[i + dx, j + dz]]));
    for (const [dx, dz] of cells) set(i + dx, j + dz, k, id);
    if (n >= 3 && cells.length) set(i + cells[0][0], j + cells[0][1], k + 1, id);
  }
  for (const [x, z, n] of [[6.3, -7.9, 3], [-6.8, 9.6, 3], [9.5, 11.5, 4], [-12.5, -10.2, 3], [-3.6, -11.3, 2], [3.2, -11.6, 2], [12.5, -9.2, 3], [-9.5, 14.5, 4], [15.5, 1.5, 4], [-15.5, 0.5, 4], [0.5, 18.5, 3], [20.5, -6.5, 5]]) {
    const i = ci(x), j = ci(z); if (!grassAt(i, j) || onPath(x, z, 0.5)) continue; const k = groundK(i, j), pick = () => [STONE, MOSSY, COBBLE][Math.floor(R() * 3)];
    const cells = [[0, 0], [1, 0], [0, 1], [-1, 0], [1, 1]].slice(0, n).filter(([dx, dz]) => grassAt(i + dx, j + dz) && groundK(i + dx, j + dz) === k && outside([[i + dx, j + dz]]));
    cells.forEach(([dx, dz], q) => { if (q === 0 && n > 2) { set(i + dx, j + dz, k, pick()); set(i + dx, j + dz, k + 1, pick(), R() < 0.5 ? BOT : FULL); } else set(i + dx, j + dz, k, pick(), q && R() < 0.5 ? BOT : FULL); });
  }
  for (let q = 0; q < 6; q++) { const z = lerp(-7.6, -13.4, q / 5), i = ci(9.4 + Math.sin(q * 1.7) * 0.3), j = ci(z), c = COL(i, j);
    if (WT[c] === KG - 1 && outside([[i, j]])) set(i, j, KG - 1, STONE); }

  /* ---------- meshing: only faces between a block and air (or water), merged into rectangles ---------- */
  const RANGES = [[0, 16], [0, 8], [8, 16], [0, 14], [14, 16], [8, 14]];
  const rangeCode = (a, b) => a === 0 ? (b === 16 ? 0 : b === 8 ? 1 : 3) : a === 8 ? (b === 16 ? 2 : 5) : 4;
  const idOf = v => v & 31, shOf = v => (v >> 5) & 3;
  // opaque: hides what is behind it (not air, water or the see-through leaves)
  const opq = v => v === OUTV || (v !== 0 && (v & 31) !== WATER && !LEAF[v & 31]);
  const solidFull = v => v === OUTV || (opq(v) && ((v >> 5) & 3) === FULL);
  const sideCover = v => v === OUTV ? [0, 16] : !opq(v) ? null : shOf(v) === FULL ? [0, 16] : shOf(v) === BOT ? [0, 8] : [8, 16];
  const wTop = (i, j, k) => idOf(get(i, j, k + 1)) === WATER ? 16 : 14;
  const DIRS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  const EDGE = [[[0, -1, 0], [0, 0, -1], [0, 1, 0], [0, 0, 1]], [[0, -1, 0], [0, 0, 1], [0, 1, 0], [0, 0, -1]], [[0, 0, 1], [1, 0, 0], [0, 0, -1], [-1, 0, 0]],
    [[0, 0, -1], [1, 0, 0], [0, 0, 1], [-1, 0, 0]], [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]], [[0, -1, 0], [-1, 0, 0], [0, 1, 0], [1, 0, 0]]];
  let FN = 0, FA = new Int32Array(5 << 18);   // faces: [group (dir * 8192 + plane), u, v, key, soft-edge mask]
  const push = (d, plane, u, v, key, mask) => { if (FN * 5 + 5 > FA.length) { const n = new Int32Array(FA.length * 2); n.set(FA); FA = n; } const o = FN * 5; FA[o] = d * 8192 + plane; FA[o + 1] = u; FA[o + 2] = v; FA[o + 3] = key; FA[o + 4] = mask; FN++; };
  // where each column's blocks start being worth looking at: under the lowest solid run of it and its four neighbours nothing shows
  const solidOf = (i, j) => i < 0 || j < 0 || i >= NX || j >= NX ? NY : TOP[COL(i, j)];   // every column is whole blocks up to its TOP
  const NB = [0, 0, 0, 0, 0, 0];
  for (let j = 0; j < NX; j++) for (let i = 0; i < NX; i++) {
    const c = COL(i, j), k0 = Math.max(0, Math.min(TOP[c], solidOf(i - 1, j), solidOf(i + 1, j), solidOf(i, j - 1), solidOf(i, j + 1)));
    for (let k = k0, p = I3(i, j, k0); k <= CTOP[c]; k++, p += NXX) {
      const A = V[p]; if (!A) continue;
      NB[0] = i + 1 < NX ? V[p + 1] : OUTV; NB[1] = i > 0 ? V[p - 1] : OUTV; NB[2] = k + 1 < NY ? V[p + NXX] : OUTV; NB[3] = k > 0 ? V[p - NXX] : OUTV; NB[4] = j + 1 < NX ? V[p + NX] : OUTV; NB[5] = j > 0 ? V[p - NX] : OUTV;
      if (solidFull(A) && solidFull(NB[0]) && solidFull(NB[1]) && solidFull(NB[2]) && solidFull(NB[3]) && solidFull(NB[4]) && solidFull(NB[5])) continue;
      const id = idOf(A), sh = shOf(A), near = A & NEARF ? 1 : 0, water = id === WATER, leaf = LEAF[id] === 1;
      for (let d = 0; d < 6; d++) {
        const dx = d === 0 ? 1 : d === 1 ? -1 : 0, dy = d === 2 ? 1 : d === 3 ? -1 : 0, dz = d === 4 ? 1 : d === 5 ? -1 : 0, N = NB[d]; let r0 = 0, r1 = 16, plane;
        if (leaf && N !== OUTV && LEAF[idOf(N)] && (d & 1)) continue;   // two leaf blocks share one face: only the +x / +y / +z one is drawn (the kit's way)
        if (d === 2) { if (water) { if (idOf(N) === WATER && N !== OUTV) continue; plane = k * 16 + 14; } else if (sh === BOT) plane = k * 16 + 8; else { if (solidFull(N) || (opq(N) && shOf(N) === BOT)) continue; plane = k * 16 + 16; } }
        else if (d === 3) { if (sh === TOPS) plane = k * 16 + 8; else { if (solidFull(N) || (opq(N) && shOf(N) === TOPS)) continue; if (water && idOf(N) === WATER) continue; plane = k * 16; } }
        else {
          if (water) { const top = wTop(i, j, k); if (N !== OUTV && idOf(N) === WATER) { const nt = wTop(i + dx, j + dz, k); if (top <= nt) continue; r0 = nt; r1 = top; } else { const cv = sideCover(N); if (cv && cv[0] === 0 && cv[1] >= top) continue; r1 = top; if (cv) { if (cv[0] === 0) r0 = cv[1]; else r1 = Math.min(top, cv[0]); } } }
          else { if (sh === BOT) r1 = 8; else if (sh === TOPS) r0 = 8; const cv = sideCover(N); if (cv && cv[0] <= r0 && cv[1] >= r1) continue;
            if (leaf && cv) { if (cv[0] === 0) r0 = cv[1]; else r1 = cv[0]; } }   // a leaf beside a half block: only the part the half block leaves open
          plane = (d === 0 ? i + 1 : d === 1 ? i : d === 4 ? j + 1 : j) * 16;
        }
        let mask = 0;
        if (!water) { const ED = EDGE[d]; for (let e = 0; e < 4; e++) { const ex = ED[e][0], ey = ED[e][1], ez = ED[e][2];
          if (ey && sh !== FULL && d !== 2 && d !== 3 && ((sh === BOT && ey > 0) || (sh === TOPS && ey < 0))) { mask |= 1 << e; continue; }
          const ii = i + ex, jj = j + ez, kk = k + ey, n = ii < 0 || jj < 0 || kk < 0 || ii >= NX || jj >= NX || kk >= NY ? OUTV : V[p + ex + ez * NX + ey * NXX];
          if (!(solidFull(n) || (opq(n) && shOf(n) === sh) || (leaf && n !== OUTV && idOf(n) === id))) mask |= 1 << e; } }
        const mat = water ? (d === 2 || d === 3 ? MI.water : MI.fall) : FACES[id][d === 2 ? 1 : d === 3 ? 2 : 0];
        const u = d < 2 ? j : i, v = d === 2 || d === 3 ? j : k;
        push(d, plane, u, v, mat | (rangeCode(r0, r1) << 10) | (near << 13), mask);
      }
    }
  }
  const G = {};
  const gb = (name, near) => { const e = G[name] || (G[name] = { far: new GB(), near: new GB() }); return near ? e.near : e.far; };
  function emit(d, plane, u0, v0, w, h, key, mask) {
    const m = key & 63, [r0, r1] = RANGES[(key >> 10) & 7], near = (key >> 13) & 1, pc = plane / 16 * B; let O, N, T, wm, hm;
    if (d < 2) { const x = -HALF + pc, z0 = -HALF + u0 * B, z1 = z0 + w * B, y0 = Y0 + (v0 + r0 / 16) * B, y1 = Y0 + (v0 + h - 1 + r1 / 16) * B; wm = z1 - z0; hm = y1 - y0;
      if (d === 0) { N = [1, 0, 0]; T = [0, 0, -1]; O = [x, y0, z1]; } else { N = [-1, 0, 0]; T = [0, 0, 1]; O = [x, y0, z0]; } }
    else if (d < 4) { const y = Y0 + pc, x0 = -HALF + u0 * B, z0 = -HALF + v0 * B; wm = w * B; hm = h * B;
      if (d === 2) { N = [0, 1, 0]; T = [1, 0, 0]; O = [x0, y, z0 + hm]; } else { N = [0, -1, 0]; T = [1, 0, 0]; O = [x0, y, z0]; } }
    else { const z = -HALF + pc, x0 = -HALF + u0 * B, x1 = x0 + w * B, y0 = Y0 + (v0 + r0 / 16) * B, y1 = Y0 + (v0 + h - 1 + r1 / 16) * B; wm = x1 - x0; hm = y1 - y0;
      if (d === 4) { N = [0, 0, 1]; T = [1, 0, 0]; O = [x0, y0, z]; } else { N = [0, 0, -1]; T = [-1, 0, 0]; O = [x1, y0, z]; } }
    face(gb(MATN[m], near), O, N, T, wm, hm, { mask, W: 0.07, col: TINT[MATN[m]], scale: B });
  }
  /* merged rectangles: same face kind only; an edge of a rectangle is soft where every block along it has a soft edge there */
  const EDGE_SIDE = [['v0', 'u0', 'v1', 'u1'], ['v0', 'u1', 'v1', 'u0'], ['v1', 'u1', 'v0', 'u0'], ['v0', 'u1', 'v1', 'u0'], ['v0', 'u1', 'v1', 'u0'], ['v0', 'u0', 'v1', 'u1']];   // bottom, right, top, left per direction
  { const NG = 6 * 8192, start = new Int32Array(NG + 1); for (let f = 0; f < FN; f++) start[FA[f * 5] + 1]++; for (let g = 0; g < NG; g++) start[g + 1] += start[g];
    const fill = start.slice(), order = new Int32Array(FN); for (let f = 0; f < FN; f++) order[fill[FA[f * 5]]++] = f;
    const grid = new Int32Array(NX * Math.max(NX, NY)), gm = new Uint8Array(grid.length);
    for (let g = 0; g < NG; g++) { const a = start[g], b = start[g + 1]; if (a === b) continue; const d = Math.floor(g / 8192), plane = g % 8192;
      let u0 = 1e9, u1 = -1, v0 = 1e9, v1 = -1; for (let q = a; q < b; q++) { const o = order[q] * 5; u0 = Math.min(u0, FA[o + 1]); u1 = Math.max(u1, FA[o + 1]); v0 = Math.min(v0, FA[o + 2]); v1 = Math.max(v1, FA[o + 2]); }
      const W = u1 - u0 + 1, H = v1 - v0 + 1; for (let q = a; q < b; q++) { const o = order[q] * 5, c = (FA[o + 2] - v0) * W + FA[o + 1] - u0; grid[c] = FA[o + 3] + 1; gm[c] = FA[o + 4]; }
      const codes = new Int32Array(b - a); for (let q = a; q < b; q++) { const o = order[q] * 5; codes[q - a] = (FA[o + 2] - v0) * W + FA[o + 1] - u0; } codes.sort();   // visit only the cells that have a face
      for (let cq = 0; cq < codes.length; cq++) { const cc = codes[cq], key = grid[cc]; if (!key) continue; const v = Math.floor(cc / W), u = cc - v * W;
        let w = 1; while (u + w < W && grid[v * W + u + w] === key) w++;
        let h = 1; if (((key - 1) >> 10 & 7) === 0) grow: while (v + h < H) { const r = (v + h) * W + u; for (let q = 0; q < w; q++) if (grid[r + q] !== key) break grow; h++; }
        let mask = 0; const ES = EDGE_SIDE[d]; for (let e = 0; e < 4; e++) { const side = ES[e]; let all = 1;
          if (side === 'v0' || side === 'v1') { const row = (side === 'v0' ? v : v + h - 1) * W + u; for (let q = 0; q < w && all; q++) all &= gm[row + q] >> e; }
          else { const col = side === 'u0' ? u : u + w - 1; for (let q = 0; q < h && all; q++) all &= gm[(v + q) * W + col] >> e; }
          if (all & 1) mask |= 1 << e; }
        for (let q = 0; q < h; q++) grid.fill(0, (v + q) * W + u, (v + q) * W + u + w);
        emit(d, plane, u0 + u, v0 + v, w, h, key - 1, mask); } } }
  for (const name in G) for (const near of [false, true]) { const b = G[name][near ? 'near' : 'far']; if (!b.v) continue;
    const g = b.geo(THREE), m = new THREE.Mesh(g, M[name]); m.name = name + (near ? '*' : ''); m.receiveShadow = true; m.castShadow = near; m.matrixAutoUpdate = false;
    if (name === 'water' || name === 'fall') m.renderOrder = 2; else if (LEAFM.includes(name)) m.renderOrder = 1; group.add(m); GEOS.push(g); }

  /* ---------- checks, for tests: every block joined to the ground (face to face), and what hangs in the air ---------- */
  group.userData.stats = () => {
    const seen = new Uint8Array(V.length), q = []; for (let c = 0; c < NXX; c++) if (V[c]) { seen[c] = 1; q.push(c); }
    while (q.length) { const c = q.pop(), k = Math.floor(c / NXX), j = Math.floor((c % NXX) / NX), i = c % NX;
      for (const [dx, dy, dz] of DIRS) { const ii = i + dx, jj = j + dz, kk = k + dy; if (!inb(ii, jj, kk)) continue; const n = I3(ii, jj, kk); if (V[n] && !seen[n]) { seen[n] = 1; q.push(n); } } }
    let blocks = 0, loose = 0; const overAir = {}; const NAME = ['air', 'grass', 'dirt', 'stone', 'path', 'sand', 'log', 'birch', 'oakLeaf', 'pineLeaf', 'birchLeaf', 'blossom', 'plankLight', 'plankDark', 'oak', 'white', 'mossy', 'cobble', 'lamp', 'iron', 'peony', 'wisteria', 'amber', '?', 'water'];
    for (let c = 0; c < V.length; c++) { if (!V[c]) continue; blocks++; if (!seen[c]) loose++; if (c >= NXX && !V[c - NXX]) { const n = NAME[V[c] & 31] + (shOf(V[c]) ? (shOf(V[c]) === 1 ? '/bottomSlab' : '/topSlab') : ''); overAir[n] = (overAir[n] || 0) + 1; } }
    let inPlay = 0, floorOff = 0; for (let j = 0; j < NX; j++) for (let i = 0; i < NX; i++) { if (Math.hypot(Math.abs(CX(i)) + B / 2, Math.abs(CX(j)) + B / 2) > CLEAR) continue;
      if (TOP[COL(i, j)] !== KG - 1 || WT[COL(i, j)] >= 0) floorOff++; for (let k = KG; k < NY; k++) if (V[I3(i, j, k)]) inPlay++; }
    return { blocks, notJoinedToGround: loose, withAirUnder: overAir, faces: FN, playArea: { radius: CLEAR, blocksAboveFloor: inPlay, floorNotFlat: floorOff } };
  };

  /* ---------- the sky: the kit's day sky as the background, turned so its sun is where the light comes from ---------- */
  const skyCan = document.createElement('canvas'); skyCan.width = 1024; skyCan.height = 512;
  { const g = skyCan.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#7fb1ee'); gr.addColorStop(0.46, '#adc3f0'); gr.addColorStop(0.52, '#aec3f2'); gr.addColorStop(1, '#aec3f2'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512); }
  const bg = new THREE.CanvasTexture(skyCan); bg.mapping = THREE.EquirectangularReflectionMapping; bg.colorSpace = THREE.SRGBColorSpace; TEX.push(bg);
  let disposed = false;
  new THREE.TextureLoader().load(new URL('./park/sky-day.webp', import.meta.url).href, t => { if (disposed) { t.dispose(); return; }
    const g = skyCan.getContext('2d'), uSun = Math.atan2(SUN[2], SUN[0]) / (2 * Math.PI) + 0.5, sh = ((((uSun - 0.915) % 1) + 1) % 1) * 1024;
    g.drawImage(t.image, sh, 0, 1024, 512); g.drawImage(t.image, sh - 1024, 0, 1024, 512); t.dispose();
    const gr = g.createLinearGradient(0, 235, 0, 270); gr.addColorStop(0, 'rgba(174,195,242,0)'); gr.addColorStop(1, 'rgb(174,195,242)'); g.fillStyle = gr; g.fillRect(0, 235, 1024, 35); g.fillStyle = 'rgb(174,195,242)'; g.fillRect(0, 270, 1024, 242);
    bg.needsUpdate = true; bg.dispose();   // dispose drops the renderer's converted copy, so the new picture is converted on the next frame
  });

  let frame = -1;
  function update(dt, t) {
    U.time.value = t;
    const f = Math.floor(t * 10) % 16; if (f !== frame) { frame = f; waterCtx.putImageData(waterFrames[f], 0, 0); tx.water.needsUpdate = true; tx.fall.needsUpdate = true; }
    tx.fall.offset.y = (t * 1.6) % 1;
  }
  function dispose() { disposed = true; for (const g of GEOS) g.dispose(); for (const m of MATS) m.dispose(); for (const t of TEX) t.dispose(); group.clear(); }

  return {
    group,
    background: bg,
    fog: new THREE.Fog('#aec3f2', 28, 190),
    light: { sun: { color: '#fff3df', intensity: 2.15, dir: SUN }, hemi: { sky: '#e2eeff', ground: '#a9bb8a', intensity: 1.55 }, shadow: 5 },
    play: { r: 6 },
    update, dispose,
  };
}
