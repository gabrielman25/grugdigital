/* Beach: a sunny beach built ONLY of the Grug game kit's blocks, for the character editor's backdrop.
   She stands on a wide flat stretch of pale sand at the origin (feet at y 0, facing +z). One voxel world on one axis-aligned
   grid of 0.55 m blocks (she is three blocks tall): a 3D array of block ids (whole blocks, or the kit's half-height slabs),
   meshed by emitting only the faces between a block and air or a see-through block (water, leaves), merged into rectangles.
   No rotations, no props, no planes, no decals, so no two faces can share a place (no z-fighting by construction), and every
   block stands on the ground or on a block it touches (stats() proves both).
   Her flat, empty floor reaches 9.4 m (play.r), past the editor camera's 9 m, so the camera never ends up inside anything.
   To the north (-z) the sea, in the kit's animated water blocks over a sand floor that deepens going out, rocks, a plank
   pier, a sand islet with two palms and a rocky headland with a red and white lighthouse; to the south a boardwalk of
   planks on posts, six beach huts in the kit's tinted plasters, a snack kiosk with a counter of fruit crates and an ice
   cream on its roof, palms (the kit's palm: a stripped birch trunk, a crown of lime leaves), parasols, sandcastles, a
   lifeguard tower and dunes with shrubs.
   Look: the kit's own tiles ("Pixel Perfection" by XSSheep, CC BY-SA 4.0, packed in ./beach/tiles.js; keep that credit),
   recoloured only the kit's ways (its RETINT ramps, its grey plaster and fabric tinted like its tint() blocks), its soft
   block edges (SHINE), its colour grade (GRADE), its water and its day sky (./beach/sky-day.webp, the background). */
import { TILE_AT, TILE_DATA } from './beach/tiles.js';

export const info = { id: 'beach', label: 'Beach', camera: { target: [0, 0.95, 0] } };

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
const GRADE_GLSL = `vec3 beachGrade(vec3 c){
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
#ifdef BEACH_SWAY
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
#ifdef BEACH_SHINE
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
  const group = new THREE.Group(); group.name = 'beach';
  const TT = [['start', performance.now()]], tick = n => TT.push([n, performance.now()]);   // build timings, for tests (userData.timing)
  const TEX = [], MATS = [], GEOS = [];
  const SUN = (() => { const el = 52 * Math.PI / 180, az = 32 * Math.PI / 180; return [Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az)]; })();
  const U = { time: { value: 0 }, sun: { value: new THREE.Vector3(...SUN) } };
  const aniso = renderer && renderer.capabilities ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 1;
  const R = rng(20261222);

  /* ---------- the kit's tiles, recoloured the kit's ways, one per block face ---------- */
  function tex(canvas) {
    const t = new THREE.CanvasTexture(canvas); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
    t.anisotropy = aniso; t.wrapS = t.wrapT = THREE.RepeatWrapping; TEX.push(t); return t;
  }
  const T16 = (id, how, cols, fill) => tex(canvasOf(retint(id, how, cols, fill)));
  // only the kit's own colourings: its RETINT ramps (sand, rock, rockMoss, moss, woodPale, walnut, slat, lime, wicker, prodRed, prodYellow,
  // bulb, nero), its two grey copies (plaster, fabric) that its tinted blocks are made of, and the pack's tiles as they are
  const tx = {
    psand: T16(18, 'ramp', ['#ecd9b2', '#f5e6c4', '#fbf0d5', '#fff8e6']), wsand: T16(18, 'keep'), gravel: T16(19, 'keep'),
    rock: T16(1, 'ramp', ['#8f8a94', '#a9a3ab', '#c0b8bd', '#d6cdcf']), mossy: T16(36, 'petals', ['#8f8a94', '#a9a3ab', '#c0b8bd', '#d6cdcf']),
    grass: T16(0, 'ramp', ['#3f9a3a', '#5fb848', '#86d05a', '#a9e074']), gside: T16(3, 'keep'), dirt: T16(2, 'keep'),
    deck: T16(150, 'ramp', ['#c39a78', '#dcb994', '#ebcfb0', '#f5e0c8']), walnut: T16(149, 'ramp', ['#3f281a', '#5f3f29', '#7c5538', '#93694a']),
    slat: T16(151, 'ramp', ['#2e1c12', '#593a26', '#775135', '#8f6543']),
    ssSide: T16(212, 'keep'), ssTop: T16(213, 'keep'), ssBot: T16(214, 'keep'), ssChis: T16(215, 'keep'), ssCut: T16(216, 'keep'),
    birch: T16(321, 'keep'), birchTop: T16(322, 'keep'), lime: T16(164, 'ramp', ['#2f8d36', '#4db23f', '#80cf4c', '#b4e76b']),
    plaster: T16(271, 'grey', [0.925, 1]), fabric: T16(64, 'grey', [0.88, 1]),
    wicker: T16(43, 'ramp', ['#8f5f35', '#c08a55', '#dcae76', '#edc996']), prodRed: T16(347, 'ramp', ['#8e2030', '#d93f50', '#f25f6b', '#ff9a9c']),
    prodYellow: T16(349, 'ramp', ['#c98f20', '#f2bf3c', '#ffda62', '#fff0a8']),
    bulb: T16(251, 'ramp', ['#f6c877', '#ffe1a0', '#fff1cb', '#fffbe9']), nero: T16(232, 'ramp', ['#1c1e22', '#282a2f', '#33363c', '#44474e']), terra: T16(301, 'keep'),
  };
  // water: the kit's sixteen frames in shades of its one water colour
  const WATER_HEX = '#43aedb';
  const waterFrames = (() => { const R8 = rawTiles(), o = TILE_AT.water, W4 = [mixHex(WATER_HEX, '#1f7fb0', 0.16), WATER_HEX, WATER_HEX, mixHex(WATER_HEX, '#ffffff', 0.16)].map(unGrade);
    let lo = 255, hi = 0; for (let i = 0; i < 4096; i++) { const l = R8[o + i]; if (l < lo) lo = l; if (l > hi) hi = l; }
    const F = []; for (let f = 0; f < 16; f++) { const d = new Uint8ClampedArray(1024); for (let p = 0; p < 256; p++) { const k = clamp((R8[o + f * 256 + p] - lo) / (hi - lo || 1), 0, 0.9999) * 3, n = Math.floor(k), t = k - n;
      for (let c = 0; c < 3; c++) d[p * 4 + c] = lerp(W4[n][c], W4[n + 1][c], t) * 255; d[p * 4 + 3] = 220; } F.push(new ImageData(d, 16, 16)); } return F; })();
  const waterCan = document.createElement('canvas'); waterCan.width = waterCan.height = 16; const waterCtx = waterCan.getContext('2d'); waterCtx.putImageData(waterFrames[0], 0, 0);
  tx.water = tex(waterCan);

  /* ---------- materials: one per tile; a tinted block is its tile with the kit's tint as the vertex colour ---------- */
  function lam(map, o = {}) {
    const m = new THREE.MeshLambertMaterial({ map, vertexColors: true, transparent: !!o.transparent, depthWrite: o.depthWrite ?? true, alphaTest: o.alphaTest || 0, side: o.side ?? THREE.FrontSide });
    const spec = { value: o.spec ?? 0.06 }, amb = { value: o.amb ?? 0.16 };
    m.defines = {}; if (o.shine !== false) m.defines.BEACH_SHINE = '';
    m.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, { uTime: U.time, uSun: U.sun, uSpec: spec, uAmb: amb });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', VHEAD).replace('#include <begin_vertex>', VBEGIN);
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', FHEAD).replace('#include <opaque_fragment>', FSHINE)
        .replace('#include <colorspace_fragment>', '#include <colorspace_fragment>\ngl_FragColor.rgb = beachGrade(gl_FragColor.rgb);');
    };
    m.customProgramCacheKey = () => 'beach-' + (o.shine !== false ? 1 : 0);
    MATS.push(m); return m;
  }
  const M = {};
  for (const k in tx) if (k !== 'water') M[k] = lam(tx[k], k === 'bulb' ? { amb: 0.95, spec: 0.2 } : k === 'lime' ? { alphaTest: 0.5, side: THREE.DoubleSide, spec: 0.03 } : {});
  M.water = lam(tx.water, { transparent: true, depthWrite: false, spec: 0.9, amb: 0.2, shine: false });

  tick('tiles');
  /* ---------- the blocks. A face kind is a tile and a tint; FACES[id] = [side, top, bottom] kinds ---------- */
  const lin = c => c.map(v => Math.pow(v, 2.2));
  const KINDS = [], KI = {};
  const kind = (t, tint, under) => { const key = t + '|' + (tint || '') + '|' + (under ? 1 : 0); if (KI[key] === undefined) { let col = [1, 1, 1];
      if (tint) { col = lin(unGrade(tint)); if (under) col = col.map(v => v * 1.42); }   // the kit's tinted blocks: a little light from below on their undersides (its `under`)
      KI[key] = KINDS.length; KINDS.push({ t, col }); } return KI[key]; };
  const AIR = 0, PSAND = 1, WSAND = 2, ROCK = 3, MOSSY = 4, GRASS = 5, DIRT = 6, DECK = 7, WALNUT = 8, SLAT = 9, SSTONE = 10, SSCHIS = 11, SSCUT = 12, BIRCH = 13, LIME = 14,
    WPLAST = 15, SKYP = 16, CORALP = 17, BUTTERP = 18, MINTP = 19, HOTW = 20, CREAMW = 21, SKYW = 22, CRATER = 23, CRATEY = 24, LAMP = 25, NERO = 26, TERRA = 27, GRAVEL = 28, BLUSHP = 29,
    WATER = 30, BUTTERW = 31;
  const FACES = [], LEAF = new Uint8Array(32), NAME = [];
  const def = (id, name, s, t, b, tint) => { NAME[id] = name; FACES[id] = [kind(s, tint), kind(t || s, tint), kind(b || t || s, tint, !!tint)]; };
  def(PSAND, 'paleSand', 'psand'); def(WSAND, 'sand', 'wsand'); def(GRAVEL, 'gravel', 'gravel'); def(ROCK, 'cliff', 'rock'); def(MOSSY, 'mossyCliff', 'mossy');
  def(GRASS, 'grass', 'gside', 'grass', 'dirt'); def(DIRT, 'dirt', 'dirt'); def(DECK, 'deck', 'deck'); def(WALNUT, 'walnut', 'walnut'); def(SLAT, 'slat', 'slat', 'walnut');
  def(SSTONE, 'sandstone', 'ssSide', 'ssTop', 'ssBot'); def(SSCHIS, 'chiseledSandstone', 'ssChis'); def(SSCUT, 'cutSandstone', 'ssCut'); def(BIRCH, 'strippedBirchLog', 'birch', 'birchTop');
  def(LIME, 'limeLeaves', 'lime'); LEAF[LIME] = 1;
  // the kit's tinted plasters and wools (its tint(): a grey copy of the tile, tinted)
  def(WPLAST, 'whitePlaster', 'plaster', 0, 0, '#faf1ec'); def(SKYP, 'skyPlaster', 'plaster', 0, 0, '#cfe6f7'); def(CORALP, 'coralPlaster', 'plaster', 0, 0, '#ffc9b5');
  def(BUTTERP, 'butterPlaster', 'plaster', 0, 0, '#fdeebb'); def(MINTP, 'mintPlaster', 'plaster', 0, 0, '#cdf0dd'); def(BLUSHP, 'blushPlaster', 'plaster', 0, 0, '#ffd9e4');
  def(HOTW, 'hotWool', 'fabric', 0, 0, '#ee6d9b'); def(CREAMW, 'creamWool', 'fabric', 0, 0, '#fbf1e8'); def(SKYW, 'skyWool', 'fabric', 0, 0, '#9ccbea'); def(BUTTERW, 'butterWool', 'fabric', 0, 0, '#fbd977');
  def(CRATER, 'crateRed', 'wicker', 'prodRed', 'wicker'); def(CRATEY, 'crateYellow', 'wicker', 'prodYellow', 'wicker');
  def(LAMP, 'warmLamp', 'bulb'); def(NERO, 'nero', 'nero'); def(TERRA, 'redTerracotta', 'terra');
  NAME[WATER] = 'water'; const KW = kind('water');
  const FULL = 0, BOT = 1, TOPS = 2, OUTV = 127;   // a cell: id | shape << 5
  const idOf = v => v & 31, shOf = v => (v >> 5) & 3;

  tick('blocks');
  /* ---------- the world: NX x NX columns of 0.55 m blocks (she is three blocks tall), NY high; layer KG - 1 is the ground whose top is y 0 ---------- */
  const B = 0.55, NX = 480, NY = 64, KG = 10, HALF = NX * B / 2, Y0 = -KG * B, NXX = NX * NX;
  const V = new Uint8Array(NXX * NY), I3 = (i, j, k) => (k * NX + j) * NX + i;
  const CX = i => -HALF + (i + 0.5) * B, ci = x => Math.floor((x + HALF) / B), COL = (i, j) => j * NX + i;
  const inb = (i, j, k) => i >= 0 && j >= 0 && k >= 0 && i < NX && j < NX && k < NY;
  const get = (i, j, k) => inb(i, j, k) ? V[I3(i, j, k)] : OUTV;
  const CTOP = new Int16Array(NXX);   // each column's highest block
  const set = (i, j, k, id, sh = FULL) => { if (inb(i, j, k)) { V[I3(i, j, k)] = id | (sh << 5); const c = j * NX + i; if (k > CTOP[c]) CTOP[c] = k; } };
  const setA = (i, j, k, id, sh = FULL) => { if (inb(i, j, k) && !V[I3(i, j, k)]) { set(i, j, k, id, sh); return true; } return false; };
  const CLEAR = 9.4;   // her play area: one flat floor of sand, nothing standing on it, this far out from the middle (17 blocks): past the
                       // editor camera's 9 m, so the camera never ends up inside a castle or a parasol while she stands in the middle
  const nearest = (i, j) => Math.hypot(Math.max(0, Math.abs(CX(i)) - B / 2), Math.max(0, Math.abs(CX(j)) - B / 2));   // the column's nearest point to her
  const outside = cells => cells.every(([i, j]) => nearest(i, j) > CLEAR);

  /* the land's shape: the sea to the north (-z), the beach, a boardwalk, huts and dunes to the south; a rocky headland with a lighthouse */
  const shoreZ = x => -10.9 + 1.1 * (vnoise(x * 0.13, 3.3, 41) - 0.5) - 0.003 * Math.min(900, Math.max(0, Math.abs(x) - 16) ** 2);
  const HA = [-32, -9], HB = [-19, -50];   // the headland: a ridge from the beach out to the lighthouse
  function headland(x, z) {
    const dx = HB[0] - HA[0], dz = HB[1] - HA[1], L2 = dx * dx + dz * dz, t = clamp(((x - HA[0]) * dx + (z - HA[1]) * dz) / L2, 0, 1);
    const d = Math.hypot(x - HA[0] - dx * t, z - HA[1] - dz * t), rr = 6.5 + 3 * t + 3.2 * (vnoise(x / 6, z / 6, 17) - 0.5);
    return { e: rr - d, t };
  }
  const ISLE = [13.5, -37], isleE = (x, z) => 4.6 + 1.6 * (vnoise(x / 3, z / 3, 29) - 0.5) - Math.hypot(x - ISLE[0], (z - ISLE[1]) * 1.25);   // a sand islet out at sea
  function duneH(x, z) {   // in blocks
    const sd = z - shoreZ(x), dune = smooth((z - 21) / 15), ends = smooth((Math.abs(x) - 52) / 30) * smooth((sd - 9) / 9), far = smooth((z - 62) / 40);
    const amp = Math.max(dune, ends);
    return amp * (2.2 + 6.5 * fbm(x / 26 + 5, z / 26, 3)) + amp * (fbm(x / 9, z / 9, 7) - 0.45) * 3 + far * 7;
  }
  const TOP = new Int16Array(NXX), TM = new Uint8Array(NXX), SUBM = new Uint8Array(NXX), LANDF = new Uint8Array(NXX), WT = new Int16Array(NXX).fill(-1);
  const HC = new Float32Array(NXX).fill(NaN), SZ = new Float32Array(NX); for (let i = 0; i < NX; i++) SZ[i] = shoreZ(CX(i));
  const NOHL = { e: -1, t: 0 }, inHL = (x, z) => x > -50 && x < 0 && z > -68 && z < 6;   // the headland's box
  for (let j = 0; j < NX; j++) for (let i = 0; i < NX; i++) {
    const x = CX(i), z = CX(j), r = Math.hypot(x, z), c = COL(i, j), hl = inHL(x, z) ? headland(x, z) : NOHL;
    const ie = Math.abs(x - ISLE[0]) < 9 && Math.abs(z - ISLE[1]) < 9 ? isleE(x, z) : -1, land = z > SZ[i] || hl.e > 0 || ie > 0; LANDF[c] = land ? 1 : 0;
    if (!land) continue;
    const bs = r < 45 ? 1 : r < 90 ? 2 : 4, bi = Math.floor(i / bs) * bs, bj = Math.floor(j / bs) * bs, bc = COL(bi, bj);
    if (HC[bc] !== HC[bc]) HC[bc] = duneH(CX(bi) + (bs - 1) * B / 2, CX(bj) + (bs - 1) * B / 2);
    let h = r < 20 ? 0 : Math.max(0, Math.min(NY - KG - 30, Math.round(HC[bc]))), m = PSAND, sub = PSAND;
    if (hl.e > 0) { const cap = Math.round(1 + 5 * smooth(hl.t * 1.15)), hb = Math.min(cap, Math.floor(hl.e / 0.75));
      if (hb >= h && hb > 0) { h = hb; m = hb >= 3 && hl.e > 3.2 ? GRASS : vnoise(x * 0.7, z * 0.7, 23) > 0.6 ? MOSSY : ROCK; sub = ROCK; } }
    if (ie > 2.2) h = 1;
    TOP[c] = KG - 1 + h; TM[c] = m; SUBM[c] = m === GRASS ? DIRT : sub;
  }
  tick('heights');
  // distances (in blocks, four ways) from the land out to sea: the sea floor (the pack's sand as it is) gets deeper going out
  function bfs(from) { const D = new Int16Array(NXX).fill(-1), q = new Int32Array(NXX); let qh = 0, qt = 0;
    for (let c = 0; c < NXX; c++) if (LANDF[c] === from) { D[c] = 0; q[qt++] = c; }
    while (qh < qt) { const c = q[qh++], i = c % NX, j = (c - i) / NX, d = D[c] + 1;
      if (i > 0 && D[c - 1] < 0) { D[c - 1] = d; q[qt++] = c - 1; } if (i < NX - 1 && D[c + 1] < 0) { D[c + 1] = d; q[qt++] = c + 1; }
      if (j > 0 && D[c - NX] < 0) { D[c - NX] = d; q[qt++] = c - NX; } if (j < NX - 1 && D[c + NX] < 0) { D[c + NX] = d; q[qt++] = c + NX; } }
    return D; }
  const toLand = bfs(1);
  for (let c = 0; c < NXX; c++) {
    if (!LANDF[c]) { const depth = clamp(1 + Math.floor(toLand[c] / 4), 1, 3); TOP[c] = KG - 1 - depth; WT[c] = KG - 1; TM[c] = toLand[c] > 40 ? GRAVEL : WSAND; SUBM[c] = WSAND; }
  }
  tick('bfs');
  // fill the columns: the top block, three of its under-layer, sandstone below; water over the sea floor
  for (let j = 0; j < NX; j++) for (let i = 0; i < NX; i++) { const c = COL(i, j), t = TOP[c];
    let p = c; for (let k = 0; k <= t; k++, p += NXX) V[p] = k === t ? TM[c] : k >= t - 3 ? SUBM[c] : SSTONE;
    for (let k = t + 1; k <= WT[c]; k++, p += NXX) V[p] = WATER; CTOP[c] = Math.max(t, WT[c]); }
  const groundK = (i, j) => TOP[COL(i, j)] + 1;   // the first air layer over dry land
  const dry = (i, j) => i >= 0 && j >= 0 && i < NX && j < NX && WT[COL(i, j)] < 0;
  const freeCol = (i, j) => dry(i, j) && !V[I3(i, j, groundK(i, j))];
  const flatAt = (cells, k) => cells.every(([i, j]) => freeCol(i, j) && groundK(i, j) === k);
  const rect = (i0, j0, w, d) => { const o = []; for (let j = j0; j < j0 + d; j++) for (let i = i0; i < i0 + w; i++) o.push([i, j]); return o; };
  const col = (i, j, k0, k1, id) => { for (let k = k0; k <= k1; k++) set(i, j, k, id); };

  tick('fill');
  /* ---------- the boardwalk: pale planks (top half blocks) on walnut posts, a step down to the sand in front of each door ---------- */
  const JB = ci(11.4), JH = JB + 5;   // the boardwalk's first row; the huts' front row
  const DOORS = [];
  { const k = KG, edges = [JB, JB + 3];
    for (let i = ci(-74); i <= ci(74); i++) { const cells = [[i, JB], [i, JB + 1], [i, JB + 2], [i, JB + 3]]; if (!flatAt(cells, k)) continue;
      for (const [ii, jj] of cells) { const post = edges.includes(jj) && (i % 4 === 0); set(ii, jj, k, post ? WALNUT : DECK, post ? FULL : TOPS); } } }
  // lamp posts on the boardwalk's back edge
  for (const x of [-33, -15.5, 15.5, 33]) { let i = ci(x); i -= ((i % 4) + 4) % 4; if (idOf(get(i, JB + 3, KG)) !== WALNUT) continue;
    col(i, JB + 3, KG + 1, KG + 3, WALNUT); set(i, JB + 3, KG + 4, LAMP); set(i, JB + 3, KG + 5, WALNUT, BOT); }

  /* ---------- beach huts: tinted plaster with white corners, a recessed slat door four blocks high, a striped wool awning, a stepped plank roof ---------- */
  function hut(x, wall, roof, awn) {
    const W = 6, D = 6, i0 = ci(x) - 3, j0 = JH, k = KG; if (!flatAt(rect(i0 - 1, j0 - 1, W + 2, D + 2), k)) return;
    for (let j = j0; j < j0 + D; j++) for (let i = i0; i < i0 + W; i++) { const corner = (i === i0 || i === i0 + W - 1) && (j === j0 || j === j0 + D - 1);
      for (let q = 0; q < 5; q++) set(i, j, k + q, corner ? WPLAST : q === 0 ? WPLAST : wall); }
    for (let q = 0; q < 4; q++) for (const di of [2, 3]) { set(i0 + di, j0, k + q, AIR); set(i0 + di, j0 + 1, k + q, SLAT); }   // the door, a block deep
    for (const di of [0, W - 1]) for (const dj of [2, 3]) for (const q of [2, 3]) { set(i0 + di, j0 + dj, k + q, AIR); set(i0 + (di ? di - 1 : 1), j0 + dj, k + q, NERO); }   // side windows
    for (let di = 1; di < W - 1; di++) set(i0 + di, j0 - 1, k + 4, awn[di & 1], BOT);   // the awning over the door
    for (let di = 1; di < W - 1; di++) set(i0 + di, j0 - 1, k, DECK, BOT);              // a step from the boardwalk
    for (let c = -1; c <= W; c++) { const H = Math.min(c + 1, W - c) + 1; for (let j = j0 - 1; j <= j0 + D; j++) {
      for (let q = 0; q < H >> 1; q++) set(i0 + c, j, k + 5 + q, roof); if (H & 1) set(i0 + c, j, k + 5 + (H >> 1), roof, BOT); } }
    DOORS.push(ci(x));
  }
  hut(-27.2, SKYP, DECK, [HOTW, CREAMW]); hut(-19.6, CORALP, WALNUT, [SKYW, CREAMW]); hut(-12.0, MINTP, DECK, [BUTTERW, CREAMW]);
  hut(12.0, BUTTERP, WALNUT, [HOTW, CREAMW]); hut(19.6, BLUSHP, DECK, [SKYW, CREAMW]); hut(27.2, SKYP, WALNUT, [BUTTERW, CREAMW]);

  /* ---------- the snack kiosk: white plaster, a counter of the kit's fruit crates, a striped awning, a big ice cream on the roof ---------- */
  { const W = 9, D = 5, i0 = ci(0) - 4, j0 = JH, k = KG;
    if (flatAt(rect(i0 - 1, j0 - 1, W + 2, D + 2), k)) {
      for (let j = j0; j < j0 + D; j++) for (let i = i0; i < i0 + W; i++) for (let q = 0; q < 5; q++) set(i, j, k + q, q === 4 || i === i0 || i === i0 + W - 1 ? WPLAST : BUTTERP);
      for (let i = i0 + 1; i < i0 + W - 1; i++) { for (const q of [1, 2, 3]) { set(i, j0, k + q, AIR); set(i, j0 + 1, k + q, AIR); } set(i, j0, k, (i & 1) ? CRATER : CRATEY); set(i, j0 + 1, k, WPLAST); }
      for (let i = i0 + 2; i < i0 + W - 2; i += 2) set(i, j0 + 2, k + 3, LAMP);
      for (let i = i0; i < i0 + W; i++) { const m = (i & 1) ? HOTW : CREAMW; set(i, j0 - 1, k + 4, m, TOPS); set(i, j0 - 2, k + 4, m, BOT); }
      for (let i = i0; i < i0 + W; i++) for (let j = j0; j < j0 + D; j++) if (i === i0 || i === i0 + W - 1 || j === j0 || j === j0 + D - 1) set(i, j, k + 5, WPLAST, BOT);   // a low parapet round the roof
      const ic = i0 + 4, jc = j0 + 2;   // the ice cream: a cone of butter plaster, scoops of pink wool, a strawberry crate's top
      set(ic, jc, k + 5, BUTTERP); set(ic, jc, k + 6, BUTTERP);
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { set(ic + a, jc + b, k + 7, BUTTERP); if (Math.abs(a) + Math.abs(b) < 2) { set(ic + a, jc + b, k + 8, HOTW); } else set(ic + a, jc + b, k + 8, HOTW, BOT); }
      set(ic, jc, k + 9, HOTW); set(ic, jc, k + 10, CRATER, BOT);
    } }

  /* ---------- the lifeguard tower: birch legs, a plank floor, a striped cabin open to the sea, steps up the back, a flag ---------- */
  { const i0 = ci(10.6), j0 = ci(-5.6), k = KG;
    if (outside(rect(i0 - 1, j0 - 1, 6, 11)) && flatAt(rect(i0, j0, 4, 9), k)) {
      for (const [a, b] of [[0, 0], [3, 0], [0, 3], [3, 3]]) col(i0 + a, j0 + b, k, k + 4, BIRCH);
      for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) set(i0 + a, j0 + b, k + 5, DECK);
      for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) { const edge = a === 0 || a === 3 || b === 0 || b === 3, corner = (a === 0 || a === 3) && (b === 0 || b === 3); if (!edge) continue;
        if (corner) { col(i0 + a, j0 + b, k + 6, k + 8, WPLAST); continue; }
        if (b === 0) { set(i0 + a, j0 + b, k + 6, WPLAST, BOT); continue; }   // the front: a low rail, open to the sea
        if (b === 3 && (a === 1 || a === 2)) continue;                         // the back: the way in
        set(i0 + a, j0 + b, k + 6, HOTW); set(i0 + a, j0 + b, k + 7, WPLAST); set(i0 + a, j0 + b, k + 8, HOTW); }
      for (let a = -1; a <= 4; a++) for (let b = -1; b <= 4; b++) set(i0 + a, j0 + b, k + 9, (a + b) & 1 ? HOTW : CREAMW, BOT);
      col(i0 + 3, j0 + 3, k + 9, k + 12, NERO); set(i0 + 3, j0 + 3, k + 9, NERO); set(i0 + 4, j0 + 3, k + 12, HOTW); set(i0 + 5, j0 + 3, k + 12, HOTW); set(i0 + 4, j0 + 3, k + 11, HOTW);
      for (let n = 0; n < 5; n++) for (const a of [1, 2]) col(i0 + a, j0 + 4 + n, k, k + 4 - n, DECK);   // the steps
    } }

  /* ---------- sandcastles and sand piles: pale sand, a chiseled sandstone half block on top ---------- */
  function castle(x, z) {
    const i0 = ci(x), j0 = ci(z), k = groundK(i0, j0), cells = rect(i0, j0, 5, 5); if (!outside(cells) || !flatAt(cells, k)) return;
    for (const [i, j] of cells) { const a = i - i0, b = j - j0, cor = (a === 0 || a === 4) && (b === 0 || b === 4), wall = a === 0 || a === 4 || b === 0 || b === 4;
      set(i, j, k, PSAND);
      if (cor) { set(i, j, k + 1, PSAND); set(i, j, k + 2, PSAND); set(i, j, k + 3, PSAND, BOT); }
      else if (wall) { set(i, j, k + 1, PSAND); if ((a + b) & 1) set(i, j, k + 2, PSAND, BOT); }
      else if (a === 2 && b === 2) { set(i, j, k + 1, PSAND); set(i, j, k + 2, PSAND); set(i, j, k + 3, PSAND); set(i, j, k + 4, SSCHIS, BOT); } }
    for (const q of [1]) set(i0 + 2, j0 + 4, k + q, AIR);   // a gate
  }
  function pile(x, z) {
    const i0 = ci(x), j0 = ci(z), k = groundK(i0, j0), cells = rect(i0, j0, 3, 3); if (!outside(cells) || !flatAt(cells, k)) return;
    for (const [i, j] of cells) set(i, j, k, PSAND, (i - i0 === 1 && j - j0 === 1) || !((i + j - i0 - j0) & 1) ? FULL : BOT);
    set(i0 + 1, j0 + 1, k + 1, PSAND); set(i0 + 1, j0 + 1, k + 2, SSCHIS, BOT);
  }
  castle(-12.4, -8.0); castle(7.6, -9.6); pile(-5.0, 9.0); pile(13.8, -8.6); pile(-13.5, -1.2);

  /* ---------- parasols: the kit's own (a birch post, a canopy three across of striped wool slabs, a cap) ---------- */
  function parasol(x, z, a, b) {
    const i = ci(x), j = ci(z), k = groundK(i, j); if (!freeCol(i, j) || !outside(rect(i - 1, j - 1, 3, 3))) return;
    for (let q = 0; q < 3; q++) if (get(i, j, k + q)) return;
    col(i, j, k, k + 2, BIRCH);
    for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) if (di || dj) set(i + di, j + dj, k + 3, (di + dj) & 1 ? b : a, BOT);
    set(i, j, k + 3, CREAMW); set(i, j, k + 4, b, BOT);
  }
  parasol(-11.0, -1.5, HOTW, CREAMW); parasol(10.0, 4.8, SKYW, CREAMW); parasol(-7.6, 9.9, BUTTERW, CREAMW); parasol(16.5, -7.5, HOTW, CREAMW); parasol(-17.5, 6.5, BUTTERW, CREAMW); parasol(4.4, 10.2, HOTW, CREAMW);

  /* ---------- the pier: plank half blocks on walnut posts that stand on the sea floor ---------- */
  { const i0 = ci(21.0), k = KG;
    for (let j = ci(-27); j <= ci(-6.5); j++) for (let a = 0; a < 4; a++) { const i = i0 + a, c = COL(i, j), edge = a === 0 || a === 3, post = edge && j % 4 === 0;
      if (dry(i, j) && TOP[c] !== KG - 1) continue;
      if (post) { col(i, j, WT[c] >= 0 ? TOP[c] + 1 : k, k, WALNUT); if (j < ci(-14)) set(i, j, k + 1, BIRCH); } else set(i, j, k, DECK, TOPS);
      if (edge && !post && j < ci(-14)) set(i, j, k + 1, BIRCH, BOT); } }

  /* ---------- the lighthouse on the headland's tip: red and white bands, a gallery, a lamp room ---------- */
  { const i = ci(HB[0] + 0.6), j = ci(HB[1] + 3.2), k = groundK(i, j), R2 = 6.6;
    const disc = (r2, f) => { for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) if (a * a + b * b <= r2) f(i + a, j + b, a, b); };
    for (let q = -6; q < 0; q++) disc(R2, (ii, jj) => { if (k + q > TOP[COL(ii, jj)]) set(ii, jj, k + q, ROCK); });   // its footing goes down to the rock
    for (let q = 0; q < 18; q++) disc(R2, (ii, jj) => set(ii, jj, k + q, Math.floor(q / 3) & 1 ? WPLAST : TERRA));
    for (let q = 0; q < 4; q++) { set(i, j + 2, k + q, AIR); set(i, j + 1, k + q, SLAT); }   // a door, toward the beach
    for (const q of [8, 14]) { set(i, j + 2, k + q, AIR); set(i, j + 1, k + q, NERO); set(i, j - 2, k + q, AIR); set(i, j - 1, k + q, NERO); }
    disc(12.5, (ii, jj, a, b) => { if (a * a + b * b > R2) { set(ii, jj, k + 17, NERO, TOPS); if (a === 0 || b === 0 || Math.abs(a) === Math.abs(b)) set(ii, jj, k + 18, NERO, BOT); } });   // the gallery, flush with the tower's top, and its rail posts
    disc(2, (ii, jj) => { set(ii, jj, k + 18, LAMP); set(ii, jj, k + 19, LAMP); });
    disc(4.5, (ii, jj) => set(ii, jj, k + 20, TERRA, BOT)); disc(2, (ii, jj) => set(ii, jj, k + 20, TERRA)); set(i, j, k + 21, TERRA); set(i, j, k + 22, NERO, BOT);
  }

  /* ---------- palms: the kit's palm (a stripped birch trunk that steps over twice, a crown of lime leaves), every leaf held face to face ---------- */
  const PALMS = [];
  const CROWN = (() => { const o = [[0, 0, 1], [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1]];
    for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) if (Math.abs(a) + Math.abs(b) <= 3) o.push([a, b, 0]);
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (const [s, y] of [[3, -1], [4, -1], [4, -2], [5, -2], [5, -3]]) o.push([a * s, b * s, y]);
    for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) for (const [p, q, y] of [[2, 1, -1], [1, 2, -1], [2, 2, -1], [2, 2, -2], [3, 2, -2], [2, 3, -2], [3, 3, -2], [3, 3, -3]]) o.push([a * p, b * q, y]);
    return o; })();
  function palm(x, z, h, lean, nuts) {
    const i = ci(x), j = ci(z); if (!freeCol(i, j)) return false; const k = groundK(i, j), [a, b] = lean;
    let X = i, Z = j; const trunk = [];
    for (let q = 0; q < h; q++) { if (q === Math.floor(h * 0.45) || q === Math.floor(h * 0.8)) { trunk.push([X, Z, k + q]); X += a; Z += b; } trunk.push([X, Z, k + q]); }
    const t = k + h, cells = CROWN.map(([dx, dz, dy]) => [X + dx, Z + dz, t + dy]);
    if (!outside(trunk.concat(cells))) return false;
    for (const [ii, jj, kk] of trunk.concat(cells)) if (get(ii, jj, kk)) return false;
    if (PALMS.some(p => Math.hypot(p[0] - X, p[1] - Z) < 9)) return false;
    for (const [ii, jj, kk] of trunk) set(ii, jj, kk, BIRCH);
    for (const [ii, jj, kk] of cells) setA(ii, jj, kk, LIME);
    if (nuts) for (const [dx, dz] of [[1, 0], [0, -1]]) set(X + dx, Z + dz, t - 1, WALNUT);
    PALMS.push([X, Z]); return true;
  }
  for (const [x, z, h, l, n] of [[-13.2, -5.4, 12, [-1, 0], 1], [15.2, 2.6, 13, [1, 0], 1], [-16.8, 3.0, 11, [0, -1], 0], [-11.0, 8.0, 10, [-1, 0], 0], [19.2, -5.6, 11, [0, -1], 1],
    [-22.5, -3.4, 14, [-1, 0], 0], [24.0, 6.6, 12, [1, 0], 1], [-29.0, 5.6, 13, [0, -1], 1], [14.0, 8.4, 10, [1, 0], 0],
    [-5.5, 25.5, 14, [0, 1], 1], [6.2, 26.5, 12, [1, 0], 0], [16.5, 24.0, 14, [0, 1], 1], [-17.5, 24.5, 12, [-1, 0], 0], [28.5, 22.5, 13, [1, 0], 0], [-30.5, 22.0, 14, [0, 1], 1],
    [39.0, 17.5, 12, [1, 0], 1], [-41.0, 16.0, 13, [-1, 0], 0], [48.0, 8.0, 14, [0, -1], 1], [-50.0, 6.5, 12, [-1, 0], 0], [36.0, -6.0, 11, [1, 0], 0], [-44.0, -2.5, 12, [0, -1], 1],
    [-27.5, -18.0, 11, [-1, 0], 1], [-24.0, -30.0, 10, [0, -1], 0], [58.0, -4.0, 13, [1, 0], 0], [11.6, -37.0, 11, [-1, 0], 1], [16.2, -36.6, 9, [1, 0], 0], [0.5, 31.0, 13, [0, 1], 1], [-10.5, 33.0, 12, [-1, 0], 0], [22.0, 33.5, 12, [0, 1], 0]]) palm(x, z, h, l, n);

  /* ---------- rocks on the sand, at the water's edge and standing in the sea ---------- */
  const pickRock = () => R() < 0.6 ? ROCK : MOSSY;
  function rocks(x, z, n) {
    const i = ci(x), j = ci(z), cells = [[0, 0], [1, 0], [0, 1], [-1, 0], [1, 1], [0, -1], [-1, 1]].slice(0, n).map(([a, b]) => [i + a, j + b]);
    if (!outside(cells)) return;
    cells.forEach(([ii, jj], q) => { const c = COL(ii, jj); let k0, top;
      if (WT[c] >= 0) { k0 = TOP[c] + 1; top = KG - 1 + (q === 0 ? 2 : q < 3 ? 1 : 0); }
      else { k0 = groundK(ii, jj); top = k0 + (q === 0 && n > 2 ? 1 : 0); if (get(ii, jj, k0)) return; }
      for (let kk = k0; kk <= top; kk++) set(ii, jj, kk, pickRock(), kk === top && kk >= KG && q > 0 && R() < 0.5 ? BOT : FULL); });
  }
  for (const [x, z, n] of [[-15.5, -11.0, 5], [14.0, -11.8, 4], [-6.5, -17.5, 6], [9.5, -21.0, 5], [30.0, -14.5, 6], [-26.0, -11.5, 7], [-24.5, -22.5, 6], [-14.0, -40.0, 7],
    [-25.0, -44.0, 6], [40.0, -18.0, 6], [3.0, -30.0, 4], [-36.0, 2.5, 5], [33.5, 4.0, 4], [-11.0, -14.5, 3], [24.5, -10.5, 3]]) rocks(x, z, n);

  /* ---------- shrubs of lime leaves on the dunes ---------- */
  for (let q = 0; q < 900; q++) { const x = (R() - 0.5) * 220, z = 20 + R() * 100 * R(), i = ci(x), j = ci(z); if (!freeCol(i, j)) continue;
    const c = COL(i, j), k = groundK(i, j); if (TOP[c] < KG + 1 && Math.abs(x) < 52 && R() < 0.85) continue; if (TM[c] !== PSAND) continue;
    const cells = [[0, 0], [1, 0], [0, 1], [-1, 0]].slice(0, 1 + Math.floor(R() * 4)).map(([a, b]) => [i + a, j + b]).filter(([a, b]) => freeCol(a, b) && groundK(a, b) === k);
    if (!outside(cells)) continue; for (const [a, b] of cells) set(a, b, k, LIME); if (cells.length > 2) set(i, j, k + 1, LIME); }

  tick('things');
  /* ---------- meshing: only faces between a block and air (or water, or leaves), merged into rectangles ---------- */
  const RANGES = [[0, 16], [0, 8], [8, 16], [0, 14], [14, 16], [8, 14]];
  const rangeCode = (a, b) => a === 0 ? (b === 16 ? 0 : b === 8 ? 1 : 3) : a === 8 ? (b === 16 ? 2 : 5) : 4;
  // opaque: hides what is behind it (not air, water or the see-through leaves)
  const opq = v => v === OUTV || (v !== 0 && (v & 31) !== WATER && !LEAF[v & 31]);
  const solidFull = v => v === OUTV || (opq(v) && ((v >> 5) & 3) === FULL);
  const CV_FULL = [0, 16], CV_BOT = [0, 8], CV_TOP = [8, 16];
  const sideCover = v => v === OUTV ? CV_FULL : !opq(v) ? null : shOf(v) === FULL ? CV_FULL : shOf(v) === BOT ? CV_BOT : CV_TOP;
  const OPQ_T = new Uint8Array(256), SF_T = new Uint8Array(256), CV_T = []; for (let v = 0; v < 256; v++) { OPQ_T[v] = opq(v) ? 1 : 0; SF_T[v] = solidFull(v) ? 1 : 0; CV_T[v] = sideCover(v); }   // the same tests, looked up
  const wTop = (i, j, k) => k + 1 < NY && idOf(V[I3(i, j, k + 1)]) === WATER ? 16 : 14;
  const DIRS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  const EDGE = [[[0, -1, 0], [0, 0, -1], [0, 1, 0], [0, 0, 1]], [[0, -1, 0], [0, 0, 1], [0, 1, 0], [0, 0, -1]], [[0, 0, 1], [1, 0, 0], [0, 0, -1], [-1, 0, 0]],
    [[0, 0, -1], [1, 0, 0], [0, 0, 1], [-1, 0, 0]], [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]], [[0, -1, 0], [-1, 0, 0], [0, 1, 0], [1, 0, 0]]];
  let FN = 0, FA = new Int32Array(5 * 420000);   // faces: [group (dir * 8192 + plane), u, v, key, soft-edge mask]
  const push = (d, plane, u, v, key, mask) => { if (FN * 5 + 5 > FA.length) { const n = new Int32Array(FA.length * 2); n.set(FA); FA = n; } const o = FN * 5; FA[o] = d * 8192 + plane; FA[o + 1] = u; FA[o + 2] = v; FA[o + 3] = key; FA[o + 4] = mask; FN++; };
  // where each column's blocks start being worth looking at: under the lowest solid run of it and its four neighbours nothing shows
  const solidOf = (i, j) => i < 0 || j < 0 || i >= NX || j >= NX ? NY : TOP[COL(i, j)];   // every column is whole blocks up to its TOP
  const NB = [0, 0, 0, 0, 0, 0];
  for (let j = 0; j < NX; j++) for (let i = 0; i < NX; i++) {
    const c = COL(i, j), k0 = Math.max(0, Math.min(TOP[c], solidOf(i - 1, j), solidOf(i + 1, j), solidOf(i, j - 1), solidOf(i, j + 1)));
    for (let k = k0, p = I3(i, j, k0); k <= CTOP[c]; k++, p += NXX) {
      const A = V[p]; if (!A) continue;
      NB[0] = i + 1 < NX ? V[p + 1] : OUTV; NB[1] = i > 0 ? V[p - 1] : OUTV; NB[2] = k + 1 < NY ? V[p + NXX] : OUTV; NB[3] = k > 0 ? V[p - NXX] : OUTV; NB[4] = j + 1 < NX ? V[p + NX] : OUTV; NB[5] = j > 0 ? V[p - NX] : OUTV;
      if (SF_T[A] && SF_T[NB[0]] && SF_T[NB[1]] && SF_T[NB[2]] && SF_T[NB[3]] && SF_T[NB[4]] && SF_T[NB[5]]) continue;
      const id = idOf(A), sh = shOf(A), water = id === WATER, leaf = LEAF[id] === 1;
      for (let d = 0; d < 6; d++) {
        const dx = d === 0 ? 1 : d === 1 ? -1 : 0, dz = d === 4 ? 1 : d === 5 ? -1 : 0, N = NB[d]; let r0 = 0, r1 = 16, plane;
        if (leaf && N !== OUTV && LEAF[idOf(N)] && (d & 1)) continue;   // two leaf blocks share one face: only the +x / +y / +z one is drawn (the kit's way)
        if (d === 2) { if (water) { if (idOf(N) === WATER && N !== OUTV) continue; plane = k * 16 + 14; } else if (sh === BOT) plane = k * 16 + 8; else { if (SF_T[N] || (OPQ_T[N] && shOf(N) === BOT)) continue; plane = k * 16 + 16; } }
        else if (d === 3) { if (sh === TOPS) plane = k * 16 + 8; else { if (SF_T[N] || (OPQ_T[N] && shOf(N) === TOPS)) continue; if (water && idOf(N) === WATER) continue; plane = k * 16; } }
        else {
          if (water) { const top = wTop(i, j, k); if (N !== OUTV && idOf(N) === WATER) { const nt = wTop(i + dx, j + dz, k); if (top <= nt) continue; r0 = nt; r1 = top; } else { const cv = CV_T[N]; if (cv && cv[0] === 0 && cv[1] >= top) continue; r1 = top; if (cv) { if (cv[0] === 0) r0 = cv[1]; else r1 = Math.min(top, cv[0]); } } }
          else { if (sh === BOT) r1 = 8; else if (sh === TOPS) r0 = 8; const cv = CV_T[N]; if (cv && cv[0] <= r0 && cv[1] >= r1) continue;
            if (cv) { if (cv[0] <= r0 && cv[1] > r0) r0 = cv[1]; else if (cv[1] >= r1 && cv[0] < r1) r1 = cv[0]; } }   // beside a half block: only the part it leaves open
          plane = (d === 0 ? i + 1 : d === 1 ? i : d === 4 ? j + 1 : j) * 16;
        }
        let mask = 0;
        if (!water) { const ED = EDGE[d]; for (let e = 0; e < 4; e++) { const ex = ED[e][0], ey = ED[e][1], ez = ED[e][2];
          if (ey && sh !== FULL && d !== 2 && d !== 3 && ((sh === BOT && ey > 0) || (sh === TOPS && ey < 0))) { mask |= 1 << e; continue; }
          const ii = i + ex, jj = j + ez, kk = k + ey, n = ii < 0 || jj < 0 || kk < 0 || ii >= NX || jj >= NX || kk >= NY ? OUTV : V[p + ex + ez * NX + ey * NXX];
          if (!(SF_T[n] || (OPQ_T[n] && shOf(n) === sh) || (leaf && n !== OUTV && idOf(n) === id))) mask |= 1 << e; } }
        const kd = water ? KW : FACES[id][d === 2 ? 1 : d === 3 ? 2 : 0];
        const u = d < 2 ? j : i, v = d === 2 || d === 3 ? j : k;
        push(d, plane, u, v, kd | (rangeCode(r0, r1) << 10), mask);
      }
    }
  }
  tick('faces');
  const G = {};
  const gb = name => G[name] || (G[name] = new GB());
  const SW = 0.13 * B;   // the kit's SHINE width: 0.13 of a block
  function emit(d, plane, u0, v0, w, h, key, mask) {
    const K = KINDS[key & 63], [r0, r1] = RANGES[(key >> 10) & 7], pc = plane / 16 * B; let O, N, T, wm, hm;
    if (d < 2) { const x = -HALF + pc, z0 = -HALF + u0 * B, z1 = z0 + w * B, y0 = Y0 + (v0 + r0 / 16) * B, y1 = Y0 + (v0 + h - 1 + r1 / 16) * B; wm = z1 - z0; hm = y1 - y0;
      if (d === 0) { N = [1, 0, 0]; T = [0, 0, -1]; O = [x, y0, z1]; } else { N = [-1, 0, 0]; T = [0, 0, 1]; O = [x, y0, z0]; } }
    else if (d < 4) { const y = Y0 + pc, x0 = -HALF + u0 * B, z0 = -HALF + v0 * B; wm = w * B; hm = h * B;
      if (d === 2) { N = [0, 1, 0]; T = [1, 0, 0]; O = [x0, y, z0 + hm]; } else { N = [0, -1, 0]; T = [1, 0, 0]; O = [x0, y, z0]; } }
    else { const z = -HALF + pc, x0 = -HALF + u0 * B, x1 = x0 + w * B, y0 = Y0 + (v0 + r0 / 16) * B, y1 = Y0 + (v0 + h - 1 + r1 / 16) * B; wm = x1 - x0; hm = y1 - y0;
      if (d === 4) { N = [0, 0, 1]; T = [1, 0, 0]; O = [x0, y0, z]; } else { N = [0, 0, -1]; T = [-1, 0, 0]; O = [x1, y0, z]; } }
    face(gb(K.t), O, N, T, wm, hm, { mask, W: SW, col: K.col, scale: B });   // one tile per block face, unscaled: the UVs count blocks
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
  tick('merge');
  for (const name in G) { const b = G[name]; if (!b.v) continue;
    const g = b.geo(THREE), m = new THREE.Mesh(g, M[name]); m.name = name; m.receiveShadow = true; m.castShadow = false; m.matrixAutoUpdate = false;
    if (name === 'water') m.renderOrder = 2; else if (name === 'lime') m.renderOrder = 1; group.add(m); GEOS.push(g); }

  tick('meshes');
  /* ---------- checks, for tests: every block joined to the ground (face to face), what hangs in the air, her play area ---------- */
  group.userData.stats = () => {
    const seen = new Uint8Array(V.length), q = []; for (let c = 0; c < NXX; c++) if (V[c]) { seen[c] = 1; q.push(c); }
    while (q.length) { const c = q.pop(), k = Math.floor(c / NXX), j = Math.floor((c % NXX) / NX), i = c % NX;
      for (const [dx, dy, dz] of DIRS) { const ii = i + dx, jj = j + dz, kk = k + dy; if (!inb(ii, jj, kk)) continue; const n = I3(ii, jj, kk); if (V[n] && !seen[n]) { seen[n] = 1; q.push(n); } } }
    let blocks = 0, loose = 0; const overAir = {}, looseAt = [];
    for (let c = 0; c < V.length; c++) { if (!V[c]) continue; blocks++; if (!seen[c]) { loose++; if (looseAt.length < 10) looseAt.push([NAME[V[c] & 31], CX(c % NX).toFixed(2), (Y0 + Math.floor(c / NXX) * B).toFixed(2), CX(Math.floor((c % NXX) / NX)).toFixed(2)]); }
      if (c >= NXX && !V[c - NXX]) { const n = NAME[V[c] & 31] + (shOf(V[c]) ? (shOf(V[c]) === 1 ? '/bottomSlab' : '/topSlab') : ''); overAir[n] = (overAir[n] || 0) + 1; } }
    let inPlay = 0, floorOff = 0, cols = 0; for (let j = 0; j < NX; j++) for (let i = 0; i < NX; i++) { if (nearest(i, j) >= CLEAR) continue; cols++;
      if (TOP[COL(i, j)] !== KG - 1 || WT[COL(i, j)] >= 0 || !opq(V[I3(i, j, KG - 1)]) || shOf(V[I3(i, j, KG - 1)]) !== FULL) floorOff++; for (let k = KG; k < NY; k++) if (V[I3(i, j, k)]) inPlay++; }
    return { blocks, notJoinedToGround: loose, looseAt, withAirUnder: overAir, faces: FN, palms: PALMS.length, playArea: { radius: CLEAR, columns: cols, blocksAboveFloor: inPlay, floorNotFlat: floorOff } };
  };

  group.userData.timing = () => TT.map(([n, t], q) => [n, q ? Math.round(t - TT[q - 1][1]) : 0]);

  /* ---------- the sky: the kit's day sky as the background, turned so its sun is where the light comes from ---------- */
  const skyCan = document.createElement('canvas'); skyCan.width = 1024; skyCan.height = 512;
  { const g = skyCan.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#7fb1ee'); gr.addColorStop(0.46, '#adc3f0'); gr.addColorStop(0.52, '#aec3f2'); gr.addColorStop(1, '#aec3f2'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512); }
  const bg = new THREE.CanvasTexture(skyCan); bg.mapping = THREE.EquirectangularReflectionMapping; bg.colorSpace = THREE.SRGBColorSpace; TEX.push(bg);
  let disposed = false;
  new THREE.TextureLoader().load(new URL('./beach/sky-day.webp', import.meta.url).href, t => { if (disposed) { t.dispose(); return; }
    const g = skyCan.getContext('2d'), uSun = Math.atan2(SUN[2], SUN[0]) / (2 * Math.PI) + 0.5, sh = ((((uSun - 0.915) % 1) + 1) % 1) * 1024;
    g.drawImage(t.image, sh, 0, 1024, 512); g.drawImage(t.image, sh - 1024, 0, 1024, 512); t.dispose();
    const gr = g.createLinearGradient(0, 235, 0, 270); gr.addColorStop(0, 'rgba(174,195,242,0)'); gr.addColorStop(1, 'rgb(174,195,242)'); g.fillStyle = gr; g.fillRect(0, 235, 1024, 35); g.fillStyle = 'rgb(174,195,242)'; g.fillRect(0, 270, 1024, 242);
    bg.needsUpdate = true; bg.dispose();   // dispose drops the renderer's converted copy, so the new picture is converted on the next frame
  });

  let frame = -1;
  function update(dt, t) {
    U.time.value = t;
    const f = Math.floor(t * 10) % 16; if (f !== frame) { frame = f; waterCtx.putImageData(waterFrames[f], 0, 0); tx.water.needsUpdate = true; }
  }
  function dispose() { disposed = true; for (const g of GEOS) g.dispose(); for (const m of MATS) m.dispose(); for (const t of TEX) t.dispose(); group.clear(); }

  return {
    group,
    background: bg,
    fog: new THREE.Fog('#aec3f2', 36, 104),
    light: { sun: { color: '#fff3df', intensity: 2.15, dir: SUN }, hemi: { sky: '#e2eeff', ground: '#d6c7a2', intensity: 1.55 }, shadow: 5 },
    play: { r: CLEAR },
    update, dispose,
  };
}
