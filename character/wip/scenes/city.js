/* City centre: a cute anime city centre at golden hour, in the look of the Grug game kit.
   She stands in the middle of a big scramble crossing; four streets run off between pastel buildings covered in
   screens, billboards, neon blade signs and glowing shop fronts, each street closed by a building with a giant
   screen, and a faint skyline behind. Everything is built here at run time:
   - block faces use the kit's own 16 px tiles (luminance + alpha kept in TILES at the bottom), recoloured the
     kit's way (RETINT: a grey copy that a vertex colour tints, or a colour ramp), nearest-neighbour like the kit;
   - the kit's soft block edges (SHINE / RIM: edges bend toward the sun and only ever get lighter) and its colour
     grade (GRADE) are added to MeshLambertMaterial with onBeforeCompile;
   - every picture (screens, billboards, neon, shop windows, signs) is painted once into one canvas atlas and drawn
     unlit in one draw call; animated screens step through frames in the vertex shader (aAnim);
   - the sky is the kit's sky-sunset.webp (city/sky-sunset.webp) on a sphere that follows the camera.
   All mascots, names and words are invented. */
export const info = { id: 'city', label: 'City centre', camera: { target: [0, 0.95, 0] } };

const SUN = [0.5, 0.66, 0.56];            // toward the sun (world); the sky picture is turned so its sun sits here
const GRADE = { sat: 1.22, vib: 0.65, con: 1.1, lift: 0.84, warm: 0.04 };   // the kit's colour grade
const FOG = '#f4cdb8';

export function build(THREE, { renderer } = {}) {
  const group = new THREE.Group(); group.name = 'city';
  const owned = [];
  const own = x => (owned.push(x), x);
  const PI = Math.PI;

  /* ---------------- little helpers ---------------- */
  let seed = 20261220;
  const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const pick = a => a[Math.floor(rnd() * a.length)];
  const COLS = new Map();
  const lin = hex => { let c = COLS.get(hex); if (!c) { const k = new THREE.Color(hex); c = [k.r, k.g, k.b]; COLS.set(hex, c); } return c; };
  const hex3 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const lerp = (a, b, t) => a + (b - a) * t;
  const aniso = renderer && renderer.capabilities ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 4;

  /* ---------------- the kit's tiles, recoloured ---------------- */
  function tileData(name) { const s = atob(TILES[name]), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
  // how: 'grey' [dark, light] (0..1) or 'ramp' [colours...]; returns a 16 x 16 canvas
  function tileCanvas(name, how, args, keepAlpha = true) {
    const u = tileData(name); let lo = 255, hi = 0;
    for (let i = 0; i < 256; i++) if (u[256 + i]) { lo = Math.min(lo, u[i]); hi = Math.max(hi, u[i]); }
    const cv = document.createElement('canvas'); cv.width = cv.height = 16; const g = cv.getContext('2d'), im = g.createImageData(16, 16), D = im.data;
    const ramp = how === 'ramp' ? args.map(hex3) : null;
    for (let i = 0; i < 256; i++) {
      const k = Math.min(Math.max((u[i] - lo) / (hi - lo || 1), 0), 0.9999), o = i * 4;
      if (ramp) { const f = k * (ramp.length - 1), n = Math.floor(f), t = f - n; for (let c = 0; c < 3; c++) D[o + c] = lerp(ramp[n][c], ramp[n + 1][c], t); }
      else D[o] = D[o + 1] = D[o + 2] = lerp(args[0], args[1], k) * 255;
      D[o + 3] = keepAlpha ? u[256 + i] : 255;
    }
    g.putImageData(im, 0, 0); return cv;
  }
  function tex(cv, { nearest = true, repeat = true, mips = true } = {}) {
    const t = own(new THREE.CanvasTexture(cv)); t.colorSpace = THREE.SRGBColorSpace;
    t.magFilter = nearest ? THREE.NearestFilter : THREE.LinearFilter;
    t.minFilter = mips ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter; t.generateMipmaps = mips;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; return t;
  }
  // the sidewalk: the kit's paving in a two-colour checker (like its sand_paving / butter_marble squares)
  function checker(name, a, b, grey) {
    const cv = document.createElement('canvas'); cv.width = cv.height = 32; const g = cv.getContext('2d');
    const t = tileCanvas(name, 'grey', grey, false), A = hex3(a), B = hex3(b);
    for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) g.drawImage(t, i * 16, j * 16);
    const im = g.getImageData(0, 0, 32, 32), D = im.data;
    for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) { const o = (y * 32 + x) * 4, C = ((x >> 4) + (y >> 4)) & 1 ? A : B; for (let c = 0; c < 3; c++) D[o + c] = D[o + c] * C[c] / 255; }
    g.putImageData(im, 0, 0); return cv;
  }
  // windows: the kit's glass tile (its frame, its panes) four by four, each pane lit or showing the evening sky
  function windowCanvases() {
    const u = tileData('glass'); let lo = 255, hi = 0; for (let i = 0; i < 256; i++) if (u[256 + i]) { lo = Math.min(lo, u[i]); hi = Math.max(hi, u[i]); }
    const N = 4, S = 16 * N, a = document.createElement('canvas'), e = document.createElement('canvas'); a.width = a.height = e.width = e.height = S;
    const ga = a.getContext('2d'), ge = e.getContext('2d'), A = ga.createImageData(S, S), E = ge.createImageData(S, S);
    const LIT = ['#ffd89a', '#ffe7b8', '#ffc9da', '#fff3d6', '#ffd0a6'], SKY = ['#9fb0dc', '#b2b9e6', '#c7b6e2', '#a9c3e8'];
    for (let cy = 0; cy < N; cy++) for (let cx = 0; cx < N; cx++) {
      const lit = rnd() < 0.42, pane = hex3(lit ? pick(LIT) : pick(SKY)), dark = [96, 86, 104];
      for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
        const i = y * 16 + x, o = ((cy * 16 + y) * S + cx * 16 + x) * 4;
        if (u[256 + i]) { const v = lerp(0.8, 1, (u[i] - lo) / (hi - lo || 1)) * 255; A.data[o] = A.data[o + 1] = A.data[o + 2] = v; E.data[o] = E.data[o + 1] = E.data[o + 2] = 0; }
        else {
          const shine = !lit && ((x - y + 16) % 11 < 2) ? 1.18 : 1;
          for (let c = 0; c < 3; c++) { A.data[o + c] = lit ? dark[c] : Math.min(255, pane[c] * shine); E.data[o + c] = lit ? pane[c] : 0; }
        }
        A.data[o + 3] = E.data[o + 3] = 255;
      }
    }
    ga.putImageData(A, 0, 0); ge.putImageData(E, 0, 0); return [a, e];
  }

  /* ---------------- materials ---------------- */
  const SUNV = new THREE.Vector3(...SUN).normalize();
  const GRADE_GLSL = `vec3 grade(vec3 c){
  float l = dot(c, vec3(0.299, 0.587, 0.114)), s = max(c.r, max(c.g, c.b)) - min(c.r, min(c.g, c.b));
  c = (c - l) * (${(GRADE.con * GRADE.sat * (1 + GRADE.vib)).toFixed(6)} - ${(GRADE.con * GRADE.sat * GRADE.vib * GRADE.sat).toFixed(6)} * s) + (l * ${GRADE.con.toFixed(4)} + ${(0.5 - 0.5 * GRADE.con).toFixed(4)});
  return min(pow(clamp(c, 0.0, 1.0), vec3(${GRADE.lift.toFixed(3)})) * (1.0 + l * vec3(${GRADE.warm.toFixed(4)}, ${(GRADE.warm * 0.4).toFixed(4)}, ${(-GRADE.warm * 0.6).toFixed(4)})), 1.0); }`;
  // the kit's SHINE: near a face's edge the normal bends out over the edge, so the edge catches the sun (never darker), with a little sheen and glint
  const SHINE_GLSL = `vec3 shine(vec3 c){
  vec4 t = clamp(1.0 - vEdge, 0.0, 1.0); t *= t;
  float e = max(max(t.x, t.y), max(t.z, t.w));
  if (e <= 0.0) return c;
  vec3 N = normalize(vNrmW), T = normalize(vTanW), B = cross(N, T);
  vec3 n = normalize(N + (T * (t.y - t.w) + B * (t.z - t.x)) * 1.5);
  vec3 L = normalize(uSunW), V = normalize(cameraPosition - vPosW), H = normalize(L + V);
  float k = max(max(dot(n, L), 0.0) - max(dot(N, L), 0.0), 0.0) * 0.6;
  float spec = pow(max(dot(n, H), 0.0), 60.0) * 0.28 * e;
  float fres = pow(1.0 - max(dot(n, V), 0.0), 5.0) * 0.06 * e;
  return c * (1.0 + k + e * 0.07) + vec3(1.0, 0.9, 0.78) * spec + vec3(fres); }`;
  function blockMat(params, key) {
    const m = own(new THREE.MeshLambertMaterial(Object.assign({ vertexColors: true }, params)));
    m.onBeforeCompile = sh => {
      sh.uniforms.uSunW = { value: SUNV };
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nattribute vec4 aEdge; attribute vec3 aTan; varying vec4 vEdge; varying vec3 vTanW; varying vec3 vNrmW; varying vec3 vPosW;')
        .replace('#include <fog_vertex>', '#include <fog_vertex>\n  vEdge = aEdge; vTanW = mat3(modelMatrix) * aTan; vNrmW = mat3(modelMatrix) * normal; vPosW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform vec3 uSunW; varying vec4 vEdge; varying vec3 vTanW; varying vec3 vNrmW; varying vec3 vPosW;\n' + GRADE_GLSL + '\n' + SHINE_GLSL)
        .replace('#include <opaque_fragment>', 'outgoingLight = shine(outgoingLight);\n#include <opaque_fragment>')
        .replace('#include <colorspace_fragment>', '#include <colorspace_fragment>\n  gl_FragColor.rgb = grade(gl_FragColor.rgb);');
    };
    m.customProgramCacheKey = () => 'grug-city-block-' + key;
    return m;
  }
  const T = {
    plaster: tex(tileCanvas('plaster', 'grey', [0.9, 1])),
    marble: tex(tileCanvas('marble', 'grey', [0.82, 1])),
    road: tex(tileCanvas('concrete', 'grey', [0.84, 1])),
    fabric: tex(tileCanvas('fabric', 'grey', [0.86, 1])),
    brick: tex(tileCanvas('brick', 'grey', [0.7, 1])),
    metal: tex(tileCanvas('gold', 'grey', [0.72, 1])),
    flute: tex(tileCanvas('flute', 'grey', [0.75, 1])),
    wood: tex(tileCanvas('plank', 'ramp', ['#c39a78', '#dcb994', '#ebcfb0', '#f5e0c8'])),
    bark: tex(tileCanvas('log', 'ramp', ['#4a3028', '#6a463a', '#86604f', '#a07a66'])),
    leaf: tex(tileCanvas('leaf', 'grey', [0.62, 1])),
    lamp: tex(tileCanvas('lamp', 'grey', [0.78, 1])),
    walk: tex(checker('paving', '#f3e7de', '#f0d2dc', [0.8, 1])),
  };
  const [winA, winE] = windowCanvases(); T.win = tex(winA); T.winE = tex(winE);
  const M = {
    plaster: blockMat({ map: T.plaster }, 'plaster'),
    marble: blockMat({ map: T.marble }, 'marble'),
    road: blockMat({ map: T.road }, 'road'),
    walk: blockMat({ map: T.walk }, 'walk'),
    paint: blockMat({ map: T.plaster, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }, 'paint'),
    fabric: blockMat({ map: T.fabric, side: THREE.DoubleSide }, 'fabric'),
    brick: blockMat({ map: T.brick }, 'brick'),
    metal: blockMat({ map: T.metal }, 'metal'),
    flute: blockMat({ map: T.flute }, 'flute'),
    wood: blockMat({ map: T.wood }, 'wood'),
    bark: blockMat({ map: T.bark }, 'bark'),
    leaf: blockMat({ map: T.leaf, alphaTest: 0.5, side: THREE.DoubleSide }, 'leaf'),
    win: blockMat({ map: T.win, emissiveMap: T.winE, emissive: 0xffffff, emissiveIntensity: 0.95 }, 'win'),
    glow: own(new THREE.MeshBasicMaterial({ map: T.lamp, vertexColors: true })),
  };

  /* ---------------- geometry: boxes, quads and pictures, merged per material ---------------- */
  class Geo {
    constructor(mat, o = {}) { this.mat = mat; this.o = o; this.P = []; this.N = []; this.U = []; this.C = []; this.E = []; this.Tn = []; this.A = []; this.I = []; this.n = 0; }
    v(p, n, u, v, c, e, t, a) {
      this.P.push(p[0], p[1], p[2]); this.N.push(n[0], n[1], n[2]); this.U.push(u, v); this.C.push(c[0], c[1], c[2]);
      this.E.push(e[0], e[1], e[2], e[3]); this.Tn.push(t[0], t[1], t[2]); this.A.push(a[0], a[1], a[2], a[3]); return this.n++;
    }
    quad(a, b, c, d) { this.I.push(a, b, c, a, c, d); }
    mesh() {
      if (!this.n) return null;
      const g = own(new THREE.BufferGeometry());
      g.setAttribute('position', new THREE.Float32BufferAttribute(this.P, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(this.N, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(this.U, 2));
      g.setAttribute('color', new THREE.Float32BufferAttribute(this.C, 3));
      g.setAttribute('aEdge', new THREE.Float32BufferAttribute(this.E, 4));
      g.setAttribute('aTan', new THREE.Float32BufferAttribute(this.Tn, 3));
      if (this.o.anim) g.setAttribute('aAnim', new THREE.Float32BufferAttribute(this.A, 4));
      g.setIndex(this.n > 65535 ? new THREE.Uint32BufferAttribute(this.I, 1) : new THREE.Uint16BufferAttribute(this.I, 1));
      g.computeBoundingSphere();
      const m = new THREE.Mesh(g, this.mat); m.matrixAutoUpdate = false; m.receiveShadow = !!this.o.shadow; m.castShadow = false;
      if (this.o.order !== undefined) m.renderOrder = this.o.order;
      return m;
    }
  }
  const G = {}; for (const k in M) G[k] = new Geo(M[k], { shadow: ['road', 'walk', 'paint', 'marble', 'plaster'].includes(k) });
  const NO_A = [0, 1, 0, 0], NO_E = [99, 99, 99, 99];

  const W0 = { o: [0, 0, 0], ry: 0 };
  const frame = (x, y, z, ry = 0) => ({ o: [x, y, z], ry });
  const toW = (F, x, y, z) => { const c = Math.cos(F.ry), s = Math.sin(F.ry); return [F.o[0] + c * x + s * z, F.o[1] + y, F.o[2] - s * x + c * z]; };
  const dirW = (F, x, y, z) => { const c = Math.cos(F.ry), s = Math.sin(F.ry); return [c * x + s * z, y, -s * x + c * z]; };
  const FACES = [['+x', [1, 0, 0], [0, 0, -1], 0, 2, 1], ['-x', [-1, 0, 0], [0, 0, 1], 0, 2, 1], ['+y', [0, 1, 0], [1, 0, 0], 1, 0, 2],
    ['-y', [0, -1, 0], [1, 0, 0], 1, 0, 2], ['+z', [0, 0, 1], [1, 0, 0], 2, 0, 1], ['-z', [0, 0, -1], [-1, 0, 0], 2, 0, 1]];
  const _q = new THREE.Quaternion(), _qb = new THREE.Quaternion(), _eu = new THREE.Euler(), _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
  let BOXES = 0;
  /* a box in frame F: centred on local (cx, cz), from y0 up h; w along local x, d along local z.
     o: c colour, rx/ry/rz own turn (about its centre), uvs tiles per metre, uvLocal (texture from the face's own corner),
     uvFit (one picture per face), ew soft-edge width (m), noEdge, skip ('-y+z'...), only ('+y') */
  function box(g, F, cx, y0, cz, w, h, d, o = {}) {
    BOXES++;
    const col = lin(o.c || '#ffffff'), S = [w, h, d], s = o.uvs || 1, ew = o.ew || 0.09;
    const C = toW(F, cx, y0 + h / 2, cz);
    _q.setFromAxisAngle(_a.set(0, 1, 0), F.ry);
    if (o.rx || o.ry || o.rz) { _eu.set(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ'); _qb.setFromEuler(_eu); _q.multiply(_qb); }
    const skip = o.skip !== undefined ? o.skip : (y0 <= 0.2 && !o.rx && !o.rz ? '-y' : '');
    for (const [key, nl, tl, ia, it, ib] of FACES) {
      if (o.only ? !o.only.includes(key) : skip.includes(key)) continue;
      const n = _a.set(...nl).applyQuaternion(_q).toArray(), t = _b.set(...tl).applyQuaternion(_q).toArray(), b = _c.set(...nl).cross(_b.set(...tl)).applyQuaternion(_q).toArray();
      const Ln = S[ia], Lt = S[it], Lb = S[ib], wt = Math.min(ew, Lt * 0.3), wb = Math.min(ew, Lb * 0.3);
      const idx = [];
      for (const [su, sv] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const p = [0, 1, 2].map(k => C[k] + n[k] * Ln / 2 + t[k] * su * Lt / 2 + b[k] * sv * Lb / 2);
        let u, v;
        if (o.uvFit) { u = (su + 1) / 2; v = (sv + 1) / 2; }
        else if (o.uvLocal) { u = (su + 1) / 2 * Lt * s; v = (sv + 1) / 2 * Lb * s; }
        else { u = (p[0] * t[0] + p[1] * t[1] + p[2] * t[2]) * s; v = (p[0] * b[0] + p[1] * b[1] + p[2] * b[2]) * s; }
        const e = o.noEdge ? NO_E : [(sv + 1) / 2 * Lb / wb, (1 - su) / 2 * Lt / wt, (1 - sv) / 2 * Lb / wb, (su + 1) / 2 * Lt / wt];
        idx.push(g.v(p, n, u, v, col, e, t, NO_A));
      }
      g.quad(...idx);
    }
  }
  // a flat picture in frame F centred on local (cx, cy, cz), facing local +z (turned by o.ry about its centre)
  function pic(F, cx, cy, cz, w, h, R, o = {}) {
    const g = G.pics, r = o.ry || 0, cr = Math.cos(r), sr = Math.sin(r);
    const right = dirW(F, cr, 0, -sr), nrm = dirW(F, sr, 0, cr), C = toW(F, cx, cy, cz), col = lin(o.c || '#ffffff');
    const a = o.anim || NO_A, idx = [], f = o.flip ? -1 : 1;
    for (const [su, sv] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const p = [C[0] + right[0] * su * w / 2, C[1] + sv * h / 2, C[2] + right[2] * su * w / 2];
      idx.push(g.v(p, nrm, su * f > 0 ? R.u1 : R.u0, sv > 0 ? R.v1 : R.v0, col, NO_E, right, a));
    }
    g.quad(...idx);
  }
  // a triangle fan (umbrella tops): apex and rim points in world, one colour per segment
  function tri(g, A, B, Cc, col) {
    const ab = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], ac = [Cc[0] - A[0], Cc[1] - A[1], Cc[2] - A[2]];
    const n = new THREE.Vector3(ab[1] * ac[2] - ab[2] * ac[1], ab[2] * ac[0] - ab[0] * ac[2], ab[0] * ac[1] - ab[1] * ac[0]).normalize().toArray();
    const t = new THREE.Vector3(...ab).normalize().toArray(), c = lin(col);
    const i0 = g.v(A, n, 0.5, 1, c, NO_E, t, NO_A), i1 = g.v(B, n, 0, 0, c, NO_E, t, NO_A), i2 = g.v(Cc, n, 1, 0, c, NO_E, t, NO_A);
    g.I.push(i0, i1, i2);
  }

  /* ---------------- the pictures: one canvas atlas ---------------- */
  const PW = 2048, PH = 2560, pcv = document.createElement('canvas'); pcv.width = PW; pcv.height = PH;
  const pg = pcv.getContext('2d');
  const shelves = [], PAD = 4;
  function slot(w, h) {             // shelf packing: the lowest shelf that is tall and wide enough, or a new one
    let best = null;
    for (const s of shelves) if (s.h >= h && PW - s.x >= w && (!best || s.h < best.h)) best = s;
    if (!best) { const l = shelves[shelves.length - 1]; best = { x: 0, y: l ? l.y + l.h + PAD : 0, h }; shelves.push(best); if (best.y + h > PH) console.warn('city: picture atlas is full'); }
    const r = { x: best.x, y: best.y }; best.x += w + PAD; return r;
  }
  function paint(w, h, frames, draw) {
    const r = slot(w * frames, h);
    for (let f = 0; f < frames; f++) { pg.save(); pg.translate(r.x + f * w, r.y); pg.beginPath(); pg.rect(0, 0, w, h); pg.clip(); draw(pg, w, h, f); pg.restore(); }
    return { u0: (r.x + 0.5) / PW, u1: (r.x + w - 0.5) / PW, v0: 1 - (r.y + h - 0.5) / PH, v1: 1 - (r.y + 0.5) / PH, stride: w / PW, frames, aspect: w / h };
  }
  const FONT = (s, w = 900) => `${w} ${s}px "Arial Rounded MT Bold","Varela Round","Nunito","Baloo 2","Trebuchet MS","DejaVu Sans",Arial,sans-serif`;
  const INK = '#4a2c3d';
  function say(g, str, x, y, size, fill, { stroke = '#ffffff', lw = 0.22, maxW = 0, shadow = INK, rot = 0 } = {}) {
    g.save(); g.translate(x, y); g.rotate(rot); g.font = FONT(size); g.textAlign = 'center'; g.textBaseline = 'middle';
    if (maxW) { const m = g.measureText(str).width; if (m > maxW) { size *= maxW / m; g.font = FONT(size); } }
    g.lineJoin = 'round';
    if (shadow) { g.lineWidth = size * lw + size * 0.12; g.strokeStyle = shadow; g.strokeText(str, size * 0.04, size * 0.07); }
    if (stroke) { g.lineWidth = size * lw; g.strokeStyle = stroke; g.strokeText(str, 0, 0); }
    g.fillStyle = fill; g.fillText(str, 0, 0); g.restore();
  }
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function starP(g, cx, cy, r1, r2, n = 5, rot = -PI / 2) { g.beginPath(); for (let i = 0; i < n * 2; i++) { const r = i & 1 ? r2 : r1, a = rot + i * PI / n; g[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * r, cy + Math.sin(a) * r); } g.closePath(); }
  function heartP(g, cx, cy, s) { g.beginPath(); g.moveTo(cx, cy + s * 0.42); g.bezierCurveTo(cx - s * 1.05, cy - s * 0.2, cx - s * 0.5, cy - s * 0.95, cx, cy - s * 0.42); g.bezierCurveTo(cx + s * 0.5, cy - s * 0.95, cx + s * 1.05, cy - s * 0.2, cx, cy + s * 0.42); g.closePath(); }
  function fillLine(g, fill, line, lw) { g.fillStyle = fill; g.fill(); if (line) { g.lineWidth = lw; g.strokeStyle = line; g.lineJoin = 'round'; g.stroke(); } }
  function burst(g, w, h, a, b, n = 18, cx = w / 2, cy = h / 2) {
    g.fillStyle = a; g.fillRect(0, 0, w, h); g.fillStyle = b; const R = Math.hypot(w, h);
    for (let i = 0; i < n; i++) { const a0 = i / n * 2 * PI, a1 = (i + 0.5) / n * 2 * PI; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a0) * R, cy + Math.sin(a0) * R); g.lineTo(cx + Math.cos(a1) * R, cy + Math.sin(a1) * R); g.fill(); }
    const rg = g.createRadialGradient(cx, cy, 0, cx, cy, R * 0.6); rg.addColorStop(0, 'rgba(255,255,255,0.55)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rg; g.fillRect(0, 0, w, h);
  }
  function dots(g, w, h, bg, dot, step, r) { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = dot; for (let y = 0, j = 0; y < h + step; y += step * 0.87, j++) for (let x = (j & 1) * step / 2; x < w + step; x += step) { g.beginPath(); g.arc(x, y, r, 0, 2 * PI); g.fill(); } }
  function stripes(g, w, h, a, b, step) { g.fillStyle = a; g.fillRect(0, 0, w, h); g.fillStyle = b; for (let x = -h; x < w + h; x += step * 2) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + step, 0); g.lineTo(x + step - h, h); g.lineTo(x - h, h); g.fill(); } }
  function sparkle(g, x, y, s, col = '#ffffff') { g.beginPath(); g.moveTo(x, y - s); g.quadraticCurveTo(x, y, x + s, y); g.quadraticCurveTo(x, y, x, y + s); g.quadraticCurveTo(x, y, x - s, y); g.quadraticCurveTo(x, y, x, y - s); g.fillStyle = col; g.fill(); }
  function sparkles(g, w, h, n, col = '#ffffff', s = 0.03) { for (let i = 0; i < n; i++) sparkle(g, rnd() * w, rnd() * h, (0.5 + rnd()) * s * Math.min(w, h) * 1.5, col); }
  function face(g, cx, cy, s, { mouth = 'w', wink = false, sleepy = false } = {}) {
    g.save();
    g.fillStyle = 'rgba(255,120,150,0.55)';
    for (const k of [-1, 1]) { g.beginPath(); g.ellipse(cx + k * s * 0.55, cy + s * 0.2, s * 0.16, s * 0.1, 0, 0, 2 * PI); g.fill(); }
    g.fillStyle = INK; g.strokeStyle = INK; g.lineCap = 'round'; g.lineWidth = s * 0.07;
    for (const k of [-1, 1]) {
      const ex = cx + k * s * 0.33, ey = cy - s * 0.05;
      if (sleepy || (wink && k > 0)) { g.beginPath(); g.arc(ex, ey - s * 0.02, s * 0.1, 0.15 * PI, 0.85 * PI); g.stroke(); continue; }
      g.beginPath(); g.ellipse(ex, ey, s * 0.1, s * 0.14, 0, 0, 2 * PI); g.fill();
      g.fillStyle = '#ffffff'; g.beginPath(); g.arc(ex - s * 0.03, ey - s * 0.05, s * 0.045, 0, 2 * PI); g.fill(); g.beginPath(); g.arc(ex + s * 0.035, ey + s * 0.05, s * 0.02, 0, 2 * PI); g.fill(); g.fillStyle = INK;
    }
    g.lineWidth = s * 0.06; g.beginPath();
    if (mouth === 'w') { g.arc(cx - s * 0.07, cy + s * 0.12, s * 0.07, 0.1 * PI, 0.9 * PI); g.moveTo(cx + s * 0.14, cy + s * 0.14); g.arc(cx + s * 0.07, cy + s * 0.12, s * 0.07, 0.1 * PI, 0.9 * PI); g.stroke(); }
    else if (mouth === 'o') { g.fillStyle = '#e0506f'; g.ellipse(cx, cy + s * 0.17, s * 0.09, s * 0.11, 0, 0, 2 * PI); g.fill(); }
    else { g.arc(cx, cy + s * 0.08, s * 0.13, 0.15 * PI, 0.85 * PI); g.stroke(); }
    g.restore();
  }
  // the mascots (all invented): Mochi the bunny blob, Kira the star, Hartie, Pawpaw the cat, Rawr the dino, Wobble the jelly
  const OUT = INK;
  function mochi(g, cx, cy, s, body = '#fff6f9', inner = '#ffb3cb') {
    for (const k of [-1, 1]) { g.save(); g.translate(cx + k * s * 0.38, cy - s * 0.78); g.rotate(k * 0.25); g.beginPath(); g.ellipse(0, 0, s * 0.2, s * 0.45, 0, 0, 2 * PI); fillLine(g, body, OUT, s * 0.06); g.beginPath(); g.ellipse(0, s * 0.04, s * 0.09, s * 0.3, 0, 0, 2 * PI); g.fillStyle = inner; g.fill(); g.restore(); }
    g.beginPath(); g.moveTo(cx - s, cy + s * 0.55); g.bezierCurveTo(cx - s * 1.08, cy - s * 0.75, cx + s * 1.08, cy - s * 0.75, cx + s, cy + s * 0.55); g.quadraticCurveTo(cx, cy + s * 0.75, cx - s, cy + s * 0.55); fillLine(g, body, OUT, s * 0.06);
    face(g, cx, cy + s * 0.05, s * 0.9);
  }
  function kira(g, cx, cy, s, col = '#ffd84d') { starP(g, cx, cy + s * 0.08, s, s * 0.55); g.lineJoin = 'round'; g.lineWidth = s * 0.22; g.strokeStyle = col; g.stroke(); fillLine(g, col, null); g.lineWidth = s * 0.06; g.strokeStyle = '#c98a1a'; starP(g, cx, cy + s * 0.08, s * 1.06, s * 0.6); g.stroke(); face(g, cx, cy + s * 0.12, s * 0.55, { mouth: 'smile' }); }
  function hartie(g, cx, cy, s, col = '#ff6f9f') { heartP(g, cx, cy + s * 0.2, s * 1.1); fillLine(g, col, OUT, s * 0.06); g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(cx - s * 0.45, cy - s * 0.35, s * 0.14, s * 0.08, -0.6, 0, 2 * PI); g.fill(); face(g, cx, cy, s * 0.62, { mouth: 'o' }); }
  function pawpaw(g, cx, cy, s, col = '#ffcf9e') {
    for (const k of [-1, 1]) { g.beginPath(); g.moveTo(cx + k * s * 0.85, cy - s * 0.2); g.lineTo(cx + k * s * 0.7, cy - s * 1.0); g.lineTo(cx + k * s * 0.2, cy - s * 0.62); g.closePath(); fillLine(g, col, OUT, s * 0.06); }
    g.beginPath(); g.ellipse(cx, cy, s, s * 0.78, 0, 0, 2 * PI); fillLine(g, col, OUT, s * 0.06);
    g.strokeStyle = '#f09a5c'; g.lineWidth = s * 0.09; g.lineCap = 'round'; for (const k of [-0.18, 0, 0.18]) { g.beginPath(); g.moveTo(cx + k * s, cy - s * 0.74); g.lineTo(cx + k * s, cy - s * 0.5); g.stroke(); }
    g.strokeStyle = OUT; g.lineWidth = s * 0.03; for (const k of [-1, 1]) for (const d of [-0.08, 0.06]) { g.beginPath(); g.moveTo(cx + k * s * 0.62, cy + s * (0.12 + d)); g.lineTo(cx + k * s * 1.05, cy + s * (0.06 + d * 1.6)); g.stroke(); }
    face(g, cx, cy + s * 0.02, s * 0.8);
  }
  function rawr(g, cx, cy, s, col = '#86dc8f') {
    for (let i = -2; i <= 2; i++) { const a = -PI / 2 + i * 0.42, p = (r, b) => [cx + Math.cos(b) * r * s, cy + Math.sin(b) * r * s * 0.9]; g.beginPath(); g.moveTo(...p(0.85, a - 0.17)); g.lineTo(...p(1.28, a)); g.lineTo(...p(0.85, a + 0.17)); g.closePath(); fillLine(g, '#5fc47a', OUT, s * 0.05); }
    g.beginPath(); g.ellipse(cx, cy, s, s * 0.86, 0, 0, 2 * PI); fillLine(g, col, OUT, s * 0.06);
    g.beginPath(); g.ellipse(cx, cy + s * 0.42, s * 0.55, s * 0.34, 0, 0, 2 * PI); g.fillStyle = '#d6f5c9'; g.fill();
    face(g, cx, cy - s * 0.05, s * 0.8, { mouth: 'o' });
  }
  function wobble(g, cx, cy, s, col = '#6fd6d0') {
    rr(g, cx - s, cy - s * 0.8, s * 2, s * 1.65, s * 0.45); fillLine(g, col, OUT, s * 0.06);
    g.fillStyle = col; for (const k of [-0.5, 0.15, 0.6]) { g.beginPath(); g.ellipse(cx + k * s, cy + s * 0.88, s * 0.1, s * 0.16, 0, 0, 2 * PI); g.fill(); }
    g.fillStyle = 'rgba(255,255,255,0.65)'; rr(g, cx - s * 0.78, cy - s * 0.62, s * 0.3, s * 0.16, s * 0.08); g.fill();
    face(g, cx, cy + s * 0.05, s * 0.8);
  }
  function boba(g, cx, cy, s) {
    g.save(); g.translate(cx + s * 0.25, cy - s * 1.2); g.rotate(0.25); g.fillStyle = '#ff7fae'; rr(g, -s * 0.07, -s * 0.5, s * 0.14, s * 0.9, s * 0.05); g.fill(); g.restore();
    g.beginPath(); g.moveTo(cx - s * 0.7, cy - s * 0.65); g.lineTo(cx + s * 0.7, cy - s * 0.65); g.lineTo(cx + s * 0.55, cy + s * 0.95); g.quadraticCurveTo(cx, cy + s * 1.05, cx - s * 0.55, cy + s * 0.95); g.closePath();
    fillLine(g, '#f2c9a5', OUT, s * 0.06);
    g.fillStyle = '#5a3a32'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(cx + (i % 5 - 2) * s * 0.2 + (i > 4 ? s * 0.1 : 0), cy + s * (i > 4 ? 0.62 : 0.8), s * 0.09, 0, 2 * PI); g.fill(); }
    g.beginPath(); g.ellipse(cx, cy - s * 0.66, s * 0.78, s * 0.42, 0, PI, 2 * PI); fillLine(g, 'rgba(255,255,255,0.85)', OUT, s * 0.05);
    face(g, cx, cy - s * 0.05, s * 0.62);
  }
  function ramen(g, cx, cy, s) {
    g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = s * 0.07; g.lineCap = 'round';
    for (const k of [-0.35, 0, 0.35]) { g.beginPath(); g.moveTo(cx + k * s, cy - s * 0.35); g.bezierCurveTo(cx + k * s - s * 0.15, cy - s * 0.6, cx + k * s + s * 0.15, cy - s * 0.8, cx + k * s, cy - s * 1.05); g.stroke(); }
    g.beginPath(); g.ellipse(cx, cy - s * 0.2, s * 1.05, s * 0.28, 0, 0, 2 * PI); fillLine(g, '#ffd877', OUT, s * 0.05);
    g.strokeStyle = '#f0b43c'; g.lineWidth = s * 0.04; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(cx + i * s * 0.22, cy - s * 0.3); g.quadraticCurveTo(cx + i * s * 0.22 + s * 0.1, cy - s * 0.18, cx + i * s * 0.2, cy - s * 0.08); g.stroke(); }
    g.beginPath(); g.arc(cx + s * 0.45, cy - s * 0.28, s * 0.2, 0, 2 * PI); fillLine(g, '#ffffff', OUT, s * 0.03); g.beginPath(); g.arc(cx + s * 0.45, cy - s * 0.28, s * 0.09, 0, 2 * PI); g.fillStyle = '#ffb028'; g.fill();
    g.beginPath(); g.arc(cx - s * 0.45, cy - s * 0.27, s * 0.17, 0, 2 * PI); fillLine(g, '#fff4f6', OUT, s * 0.03); g.strokeStyle = '#ff7fa6'; g.lineWidth = s * 0.035; g.beginPath(); g.arc(cx - s * 0.45, cy - s * 0.27, s * 0.08, 0, 1.6 * PI); g.stroke();
    g.beginPath(); g.moveTo(cx - s * 1.1, cy - s * 0.2); g.quadraticCurveTo(cx - s * 1.05, cy + s * 0.85, cx, cy + s * 0.85); g.quadraticCurveTo(cx + s * 1.05, cy + s * 0.85, cx + s * 1.1, cy - s * 0.2); g.closePath(); fillLine(g, '#ff8a5c', OUT, s * 0.06);
    g.fillStyle = '#ffd2b8'; for (let i = -2; i <= 2; i++) { g.beginPath(); g.arc(cx + i * s * 0.4, cy + s * 0.08, s * 0.06, 0, 2 * PI); g.fill(); }
    face(g, cx, cy + s * 0.42, s * 0.55, { mouth: 'smile' });
    g.strokeStyle = '#c9864a'; g.lineWidth = s * 0.07; g.beginPath(); g.moveTo(cx + s * 0.6, cy - s * 0.9); g.lineTo(cx + s * 1.3, cy + s * 0.1); g.moveTo(cx + s * 0.8, cy - s * 1.0); g.lineTo(cx + s * 1.45, cy - s * 0.05); g.stroke();
  }
  function cone(g, cx, cy, s) {
    g.beginPath(); g.moveTo(cx - s * 0.55, cy + s * 0.1); g.lineTo(cx + s * 0.55, cy + s * 0.1); g.lineTo(cx, cy + s * 1.35); g.closePath(); fillLine(g, '#eab174', OUT, s * 0.05);
    g.strokeStyle = '#c98a4a'; g.lineWidth = s * 0.03; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(cx + i * s * 0.22, cy + s * 0.1); g.lineTo(cx + i * s * 0.22 + s * 0.35, cy + s * 0.75); g.stroke(); g.beginPath(); g.moveTo(cx + i * s * 0.22, cy + s * 0.1); g.lineTo(cx + i * s * 0.22 - s * 0.35, cy + s * 0.75); g.stroke(); }
    const sc = [['#bff0d6', 0.05, -0.08], ['#ffe39a', 0, -0.58], ['#ffb3cb', 0, -1.05]];
    for (const [c, dx, dy] of sc) { g.beginPath(); g.arc(cx + dx * s, cy + dy * s, s * 0.5, 0, 2 * PI); fillLine(g, c, OUT, s * 0.05); }
    g.beginPath(); g.arc(cx + s * 0.1, cy - s * 1.58, s * 0.14, 0, 2 * PI); fillLine(g, '#ff4d6d', OUT, s * 0.04);
    face(g, cx, cy - s * 1.02, s * 0.42);
  }
  function berry(g, cx, cy, s) {
    g.beginPath(); g.moveTo(cx, cy + s * 1.0); g.bezierCurveTo(cx - s * 1.2, cy + s * 0.2, cx - s * 0.95, cy - s * 0.75, cx, cy - s * 0.62); g.bezierCurveTo(cx + s * 0.95, cy - s * 0.75, cx + s * 1.2, cy + s * 0.2, cx, cy + s * 1.0); fillLine(g, '#ff5a74', OUT, s * 0.06);
    g.fillStyle = '#ffe7a6'; for (let i = 0; i < 14; i++) { const a = rnd() * 2 * PI, r = rnd() * 0.6; g.beginPath(); g.ellipse(cx + Math.cos(a) * r * s * 0.8, cy + s * 0.15 + Math.sin(a) * r * s * 0.6, s * 0.03, s * 0.05, 0, 0, 2 * PI); g.fill(); }
    starP(g, cx, cy - s * 0.66, s * 0.45, s * 0.18, 5, -PI / 2); fillLine(g, '#5fc47a', OUT, s * 0.04);
    face(g, cx, cy + s * 0.05, s * 0.6);
  }
  function donut(g, cx, cy, s) {
    g.beginPath(); g.arc(cx, cy, s, 0, 2 * PI); fillLine(g, '#f2b77d', OUT, s * 0.06);
    g.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * 2 * PI, r = s * (0.86 + 0.06 * Math.sin(i * 2.6)); g[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * r, cy + Math.sin(a) * r); } fillLine(g, '#ff9ec4', null);
    const cols = ['#ffffff', '#7fd6ff', '#ffe066', '#9be89b', '#c49bff']; for (let i = 0; i < 26; i++) { const a = rnd() * 2 * PI, r = s * (0.45 + rnd() * 0.35); g.save(); g.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r); g.rotate(rnd() * PI); g.fillStyle = pick(cols); rr(g, -s * 0.06, -s * 0.02, s * 0.12, s * 0.04, s * 0.02); g.fill(); g.restore(); }
    g.beginPath(); g.arc(cx, cy, s * 0.3, 0, 2 * PI); g.fillStyle = '#fff4f8'; g.fill(); g.lineWidth = s * 0.05; g.strokeStyle = OUT; g.stroke();
    face(g, cx, cy - s * 0.55, s * 0.38, { wink: true });
  }
  function mic(g, cx, cy, s) {
    g.save(); g.translate(cx, cy); g.rotate(-0.3);
    rr(g, -s * 0.22, s * 0.25, s * 0.44, s * 1.0, s * 0.18); fillLine(g, '#c9b6ff', OUT, s * 0.05);
    g.beginPath(); g.arc(0, -s * 0.15, s * 0.55, 0, 2 * PI); fillLine(g, '#e8e4f2', OUT, s * 0.06);
    g.strokeStyle = 'rgba(74,44,61,0.25)'; g.lineWidth = s * 0.025; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(i * s * 0.18, -s * 0.66); g.lineTo(i * s * 0.18, s * 0.36); g.stroke(); }
    face(g, 0, -s * 0.12, s * 0.45, { mouth: 'o' }); g.restore();
  }
  function moon(g, cx, cy, s) {
    g.beginPath(); g.arc(cx, cy, s, 0.35 * PI, 1.65 * PI, false); g.arc(cx + s * 0.55, cy - s * 0.15, s * 0.82, 1.55 * PI, 0.45 * PI, true); g.closePath(); fillLine(g, '#ffe58a', OUT, s * 0.05);
    face(g, cx - s * 0.45, cy + s * 0.1, s * 0.42, { sleepy: true, mouth: 'smile' });
  }

  // animated screens (frames side by side; the shader steps through them)
  const SA = paint(352, 704, 4, (g, w, h, f) => {
    if (f === 0) { burst(g, w, h, '#ff9ec4', '#ffbfd6', 16, w / 2, h * 0.55); mochi(g, w / 2, h * 0.58, w * 0.3); say(g, 'HELLO!', w / 2, h * 0.16, w * 0.2, '#ff4f8b', { maxW: w * 0.86 }); for (let i = 0; i < 6; i++) { heartP(g, w * (0.12 + 0.15 * i), h * (0.86 + 0.05 * Math.sin(i * 2)), w * 0.05); fillLine(g, '#ffffff', null); } }
    if (f === 1) { dots(g, w, h, '#a8ecd9', '#c9f6e9', 46, 12); boba(g, w / 2, h * 0.6, w * 0.32); say(g, 'BOBA', w / 2, h * 0.15, w * 0.24, '#2fae8f', { maxW: w * 0.85 }); sparkles(g, w, h * 0.3, 6); }
    if (f === 2) { stripes(g, w, h, '#d9c4fb', '#e8dbff', 26); hartie(g, w / 2, h * 0.55, w * 0.32); say(g, 'LOVE', w / 2, h * 0.15, w * 0.24, '#ff5f95', { maxW: w * 0.85 }); say(g, 'LOVE', w / 2, h * 0.88, w * 0.12, '#9a6be0', { shadow: null }); }
    if (f === 3) { burst(g, w, h, '#8fd0ff', '#b8e3ff', 14, w / 2, h * 0.55); kira(g, w / 2, h * 0.56, w * 0.34); say(g, 'KIRA!', w / 2, h * 0.15, w * 0.22, '#ffcf2e', { maxW: w * 0.85 }); sparkles(g, w, h, 10); }
  });
  const SB = paint(512, 256, 4, (g, w, h, f) => {
    if (f === 0) { stripes(g, w, h, '#ffd0e0', '#ffe4ee', 22); mochi(g, w * 0.16, h * 0.62, h * 0.24, '#fff6f9'); mochi(g, w * 0.84, h * 0.6, h * 0.24, '#e6f7ff', '#9fd3ff'); mochi(g, w * 0.5, h * 0.74, h * 0.16, '#fff6d6', '#ffd36b'); say(g, 'MOCHI POP', w / 2, h * 0.3, h * 0.24, '#ff4f8b', { maxW: w * 0.6 }); }
    if (f === 1) { burst(g, w, h, '#ffb36b', '#ffc98f', 20, w * 0.28, h * 0.55); ramen(g, w * 0.28, h * 0.58, h * 0.3); say(g, 'RAMEN', w * 0.7, h * 0.42, h * 0.27, '#ffffff', { stroke: '#ff6b3d', maxW: w * 0.5 }); say(g, 'HOT & YUMMY', w * 0.7, h * 0.72, h * 0.1, '#fff4d6', { shadow: null, stroke: '#e0582e' }); }
    if (f === 2) { dots(g, w, h, '#fff0a8', '#ffe27a', 34, 8); cone(g, w * 0.25, h * 0.48, h * 0.24); say(g, 'NEW!', w * 0.66, h * 0.45, h * 0.36, '#ff6fa3', { maxW: w * 0.5 }); sparkles(g, w, h, 8); }
    if (f === 3) { burst(g, w, h, '#9fe6a6', '#c3f2c5', 18, w * 0.3, h * 0.6); rawr(g, w * 0.3, h * 0.6, h * 0.28); say(g, 'RAWR!', w * 0.7, h * 0.45, h * 0.3, '#3fae5e', { maxW: w * 0.5 }); starP(g, w * 0.9, h * 0.2, h * 0.08, h * 0.035); fillLine(g, '#fffbe0', null); }
  });
  const SC = paint(500, 250, 3, (g, w, h, f) => {
    if (f === 0) { dots(g, w, h, '#ffe2c9', '#ffd2ad', 40, 10); pawpaw(g, w * 0.27, h * 0.56, h * 0.3); say(g, 'PAWPAW', w * 0.68, h * 0.48, h * 0.22, '#ff8a4c', { maxW: w * 0.52 }); }
    if (f === 1) { dots(g, w, h, '#ffd6e2', '#ffe9f0', 30, 9); berry(g, w * 0.26, h * 0.5, h * 0.3); say(g, 'SWEET', w * 0.68, h * 0.48, h * 0.26, '#ff4f78', { maxW: w * 0.5 }); for (let i = 0; i < 5; i++) { heartP(g, w * (0.5 + i * 0.1), h * 0.84, h * 0.05); fillLine(g, '#ff8fb0', null); } }
    if (f === 2) { stripes(g, w, h, '#b9f0ec', '#d4f7f4', 24); wobble(g, w * 0.26, h * 0.5, h * 0.27); say(g, 'JELLY', w * 0.68, h * 0.46, h * 0.28, '#24a9a1', { maxW: w * 0.5 }); sparkles(g, w, h, 6); }
  });
  const SALE = paint(500, 250, 1, (g, w, h) => { burst(g, w, h, '#ff6f9f', '#ff8fb5', 22); say(g, 'SALE', w / 2, h * 0.42, h * 0.4, '#fff36b', { stroke: '#ffffff', shadow: '#b8235a' }); say(g, 'UP TO 50%', w / 2, h * 0.78, h * 0.13, '#ffffff', { shadow: '#b8235a' }); for (const [x, y] of [[0.1, 0.2], [0.9, 0.25], [0.12, 0.8], [0.88, 0.78]]) { heartP(g, w * x, h * y, h * 0.09); fillLine(g, '#ffffff', null); } });
  // the neon blade signs (letters stacked, glass tubes on a dark board) and the rest of the static pictures
  function neon(g, w, h, word, col, glow) {
    g.fillStyle = '#271d3a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#3c2d57'; g.lineWidth = 6; g.strokeRect(5, 5, w - 10, h - 10);
    const n = word.length, step = (h - 40) / n, sz = Math.min(w * 0.78, step * 0.92);
    g.font = FONT(sz); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    for (let i = 0; i < n; i++) {
      const y = 20 + step * (i + 0.5);
      g.save(); g.shadowColor = glow; g.shadowBlur = sz * 0.35; g.strokeStyle = col; g.lineWidth = sz * 0.13; g.strokeText(word[i], w / 2, y); g.restore();
      g.strokeStyle = '#ffffff'; g.lineWidth = sz * 0.045; g.strokeText(word[i], w / 2, y);
    }
  }
  const NEON = [['CAFE', '#ff7ab8', '#ff3d97'], ['BOBA', '#7ff0ff', '#25c9ff'], ['GAME', '#c9a0ff', '#8f4dff'], ['STAR', '#ffe47a', '#ffb020'], ['NEKO', '#9dff9a', '#33d65a'], ['LOVE', '#ff8a8a', '#ff3d5a']]
    .map(([w, c, gl]) => paint(120, 480, 1, (g, W, H) => neon(g, W, H, w, c, gl)));
  const KARA = paint(500, 250, 1, (g, w, h) => { stripes(g, w, h, '#b9a2ff', '#c9b6ff', 20); mic(g, w * 0.25, h * 0.52, h * 0.32); say(g, 'KARAOKE', w * 0.66, h * 0.42, h * 0.2, '#ffffff', { stroke: '#7a4fe0', shadow: '#3c2378', maxW: w * 0.56 }); say(g, 'SING ALL NIGHT', w * 0.66, h * 0.72, h * 0.09, '#fff2a0', { shadow: null, stroke: '#5a36b8' }); for (let i = 0; i < 5; i++) { g.fillStyle = '#fff2a0'; g.font = FONT(h * 0.12); g.fillText('♪', w * (0.45 + i * 0.12), h * (0.12 + 0.04 * (i % 2))); } });
  const DREAM = paint(340, 340, 1, (g, w, h) => { const lg = g.createLinearGradient(0, 0, 0, h); lg.addColorStop(0, '#5b4aa8'); lg.addColorStop(1, '#c48ad6'); g.fillStyle = lg; g.fillRect(0, 0, w, h); sparkles(g, w, h * 0.7, 14, '#fff6c9', 0.025); moon(g, w * 0.48, h * 0.42, w * 0.26); say(g, 'DREAM', w / 2, h * 0.84, w * 0.15, '#fff1a8', { shadow: '#3a2a78', stroke: '#8b6fd6' }); });
  const WOW = paint(340, 340, 1, (g, w, h) => { burst(g, w, h, '#7fd6ff', '#a9e4ff', 18); kira(g, w * 0.5, h * 0.48, w * 0.3, '#ffe066'); say(g, 'WOW!', w / 2, h * 0.86, w * 0.17, '#ff6fa3'); });
  const YUM = paint(340, 340, 1, (g, w, h) => { dots(g, w, h, '#ffe6f0', '#ffd0e2', 34, 8); donut(g, w * 0.5, h * 0.46, w * 0.3); say(g, 'YUM!', w / 2, h * 0.87, w * 0.16, '#ff5f95'); });
  const VEND = ['#ff8fb5', '#7fc8ff'].map(c => paint(120, 240, 1, (g, w, h) => {
    g.fillStyle = c; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; rr(g, 8, 8, w - 16, h * 0.58, 6); g.fill();
    const bc = ['#ff6f9f', '#ffd84d', '#6fd6a0', '#7fb8ff', '#c49bff', '#ff9f6b'];
    for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) { g.fillStyle = bc[(r * 4 + k + r) % bc.length]; rr(g, 15 + k * 24, 16 + r * 33, 17, 26, 5); g.fill(); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(18 + k * 24, 20 + r * 33, 3, 14); }
    g.fillStyle = '#2b2440'; rr(g, 14, h * 0.74, w - 28, h * 0.14, 5); g.fill(); heartP(g, w * 0.5, h * 0.66, 9); fillLine(g, '#ffffff', null);
  }));
  const BUSAD = paint(180, 360, 1, (g, w, h) => { burst(g, w, h, '#a8ecd9', '#c9f6e9', 14, w / 2, h * 0.55); mochi(g, w / 2, h * 0.6, w * 0.3, '#fff6f9'); say(g, 'HI', w / 2, h * 0.17, w * 0.3, '#ff5f95'); say(g, 'CITY', w / 2, h * 0.9, w * 0.17, '#2fae8f', { shadow: null }); });
  function shopInside(g, w, h, wall, cols) {
    const lg = g.createLinearGradient(0, 0, 0, h); lg.addColorStop(0, '#fff4dc'); lg.addColorStop(1, wall); g.fillStyle = lg; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) { const x = w * (0.12 + i * 0.25); const rg = g.createRadialGradient(x, h * 0.08, 0, x, h * 0.08, h * 0.5); rg.addColorStop(0, 'rgba(255,250,220,0.95)'); rg.addColorStop(1, 'rgba(255,250,220,0)'); g.fillStyle = rg; g.fillRect(0, 0, w, h); g.fillStyle = '#fff8e8'; g.beginPath(); g.ellipse(x, h * 0.08, 14, 6, 0, 0, 2 * PI); g.fill(); }
    for (const y of [0.38, 0.62]) { g.fillStyle = 'rgba(120,80,70,0.35)'; g.fillRect(0, h * y, w, 5); for (let x = 8; x < w - 20; x += 16 + rnd() * 10) { g.fillStyle = pick(cols); rr(g, x, h * y - 22 - rnd() * 10, 12 + rnd() * 8, 32, 4); g.fill(); } }
    g.fillStyle = 'rgba(90,60,70,0.28)'; g.fillRect(0, h * 0.8, w, h * 0.2); g.fillStyle = 'rgba(255,255,255,0.25)'; for (let x = -h; x < w; x += 90) { g.beginPath(); g.moveTo(x, h); g.lineTo(x + 30, h); g.lineTo(x + 30 + h * 0.6, 0); g.lineTo(x + h * 0.6, 0); g.fill(); }
  }
  const INSIDE = [['#ffd2c4', ['#ff8fb5', '#ffd84d', '#ffffff', '#ff6f9f', '#f6b8d0']], ['#c9e4ff', ['#7fb8ff', '#c49bff', '#6fd6a0', '#ffd84d', '#ff9f6b']], ['#d8f2d0', ['#ff6f9f', '#ffffff', '#ffb3cb', '#c49bff', '#86dc8f']], ['#efd6ff', ['#ffe066', '#7fd6ff', '#ff8fb5', '#ffffff', '#9be89b']]]
    .map(([wall, cols]) => paint(512, 160, 1, (g, w, h) => shopInside(g, w, h, wall, cols)));
  const OPEN = paint(256, 160, 1, (g, w, h) => {
    g.fillStyle = '#271d3a'; rr(g, 0, 0, w, h, 20); g.fill(); g.lineJoin = 'round';
    g.save(); g.shadowColor = '#ff3d97'; g.shadowBlur = 16; heartP(g, w * 0.2, h * 0.52, h * 0.32); g.strokeStyle = '#ff7ab8'; g.lineWidth = 8; g.stroke(); g.restore(); heartP(g, w * 0.2, h * 0.52, h * 0.32); g.strokeStyle = '#ffffff'; g.lineWidth = 2.5; g.stroke();
    g.font = FONT(h * 0.36); g.textAlign = 'center'; g.textBaseline = 'middle'; g.save(); g.shadowColor = '#25c9ff'; g.shadowBlur = 16; g.strokeStyle = '#7ff0ff'; g.lineWidth = 8; g.strokeText('OPEN', w * 0.63, h * 0.52); g.restore(); g.strokeStyle = '#ffffff'; g.lineWidth = 2.5; g.strokeText('OPEN', w * 0.63, h * 0.52);
  });
  const WALKER = paint(64, 64, 1, (g, w, h) => { g.fillStyle = '#1d1a26'; g.fillRect(0, 0, w, h); g.fillStyle = '#5dffb0'; g.shadowColor = '#5dffb0'; g.shadowBlur = 6; g.beginPath(); g.arc(34, 13, 6, 0, 2 * PI); g.fill(); g.lineCap = 'round'; g.strokeStyle = '#5dffb0'; g.lineWidth = 7; g.beginPath(); g.moveTo(32, 22); g.lineTo(28, 38); g.lineTo(20, 54); g.moveTo(28, 38); g.lineTo(38, 54); g.moveTo(31, 25); g.lineTo(42, 34); g.moveTo(31, 25); g.lineTo(21, 34); g.stroke(); });
  const BUSSIGN = paint(64, 64, 1, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.beginPath(); g.arc(32, 32, 29, 0, 2 * PI); g.fillStyle = '#5aa8ff'; g.fill(); g.fillStyle = '#ffffff'; rr(g, 16, 18, 32, 24, 5); g.fill(); g.fillStyle = '#5aa8ff'; g.fillRect(20, 22, 24, 8); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(22, 45, 4, 0, 2 * PI); g.arc(42, 45, 4, 0, 2 * PI); g.fill(); });
  const SIGNS = [['CAFE', '#ffffff', '#ff7fa6', 'heart'], ['BAKERY', '#fff3d6', '#e0954a', 'star'], ['TOYS', '#dff3ff', '#4c9be8', 'star'], ['FLOWERS', '#ffe4ef', '#e0508a', 'heart'], ['GAMES', '#efe4ff', '#8a5ce0', 'star'], ['BOBA TEA', '#dff8f2', '#26a98c', 'heart']]
    .map(([word, bg, ink, icon]) => paint(500, 90, 1, (g, w, h) => {
      g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = ink; g.lineWidth = 6; rr(g, 8, 8, w - 16, h - 16, 16); g.stroke();
      say(g, word, w / 2, h * 0.54, h * 0.52, ink, { shadow: null, stroke: null, maxW: w * 0.62 });
      for (const x of [w * 0.1, w * 0.9]) { if (icon === 'heart') heartP(g, x, h * 0.55, h * 0.22); else starP(g, x, h * 0.53, h * 0.24, h * 0.1); fillLine(g, ink, null); }
    }));
  const BANNERS = [['#ff9ec4', 'heart'], ['#9fd8ff', 'star'], ['#c9b6ff', 'heart'], ['#ffd76b', 'star'], ['#9fe6b4', 'heart']].map(([c, icon]) => paint(64, 192, 1, (g, w, h) => {
    g.fillStyle = c; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.35)'; for (let y = 10, j = 0; y < h; y += 20, j++) { g.beginPath(); g.arc(w * (j & 1 ? 0.25 : 0.75), y, 4, 0, 2 * PI); g.fill(); }
    if (icon === 'heart') heartP(g, w / 2, h * 0.42, w * 0.3); else starP(g, w / 2, h * 0.42, w * 0.32, w * 0.14); fillLine(g, '#ffffff', INK, 3);
    g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(0, h); g.lineTo(w / 2, h - 14); g.lineTo(w, h); g.fill();
  }));
  const pTex = tex(pcv, { nearest: false, repeat: false });
  M.pics = own(new THREE.MeshBasicMaterial({ map: pTex, vertexColors: true, toneMapped: false }));
  const uTime = { value: 0 };
  M.pics.onBeforeCompile = sh => {
    sh.uniforms.uTime = uTime;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 aAnim; uniform float uTime; varying float vBlink;')
      .replace('#include <uv_vertex>', `#include <uv_vertex>
  float fr = floor(mod(uTime / 4.5 + aAnim.z, max(aAnim.y, 1.0)));
  vMapUv.x += aAnim.x * fr;
  float ph = fract(uTime * 0.23 + aAnim.z);
  vBlink = aAnim.w > 0.5 ? ((ph > 0.86 && ph < 0.88) || (ph > 0.9 && ph < 0.93) ? 0.28 : 1.0) : 1.0;`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vBlink;')
      .replace('#include <color_fragment>', '#include <color_fragment>\n  diffuseColor.rgb *= vBlink;');
  };
  M.pics.customProgramCacheKey = () => 'grug-city-pics';
  G.pics = new Geo(M.pics, { anim: true });
  const anim = (R, phase = 0, blink = 0) => [R.stride, R.frames, phase, blink];

  /* ---------------- the ground: the crossing, the streets, the sidewalks ---------------- */
  const RD = 8, BL = 12, ARM = 64, KERB = 0.16;
  const ROAD = '#9597ad', PAINT = '#fbf7ff', YELLOW = '#ffe38a';
  box(G.road, W0, 0, -0.4, 0, RD * 2, 0.4, ARM * 2, { c: ROAD, skip: '-y', ew: 0.01, noEdge: true });
  for (const s of [-1, 1]) box(G.road, W0, s * (RD + ARM) / 2, -0.4, 0, ARM - RD, 0.4, RD * 2, { c: ROAD, skip: '-y', noEdge: true });
  // the four sidewalk corners (buildings stand on them), with kerbs of the kit's marble
  for (const qx of [-1, 1]) for (const qz of [-1, 1]) {
    const a = RD + 0.3, b = ARM + 18;
    box(G.walk, W0, qx * (a + b) / 2, 0, qz * (a + b) / 2, b - a, KERB, b - a, { uvs: 0.5, noEdge: true, skip: '-y' });
    box(G.marble, W0, qx * (RD + 0.15), 0, qz * (RD + b) / 2, 0.3, KERB + 0.02, b - RD, { c: '#f6eef8', skip: '-y' });
    box(G.marble, W0, qx * (RD + 0.3 + b) / 2, 0, qz * (RD + 0.15), b - RD - 0.3, KERB + 0.02, 0.3, { c: '#f6eef8', skip: '-y' });
  }
  for (const s of [-1, 1]) { // a strip of sidewalk at each street's end, in front of the building that closes it
    box(G.walk, W0, 0, 0, s * (ARM - 1.5), RD * 2, KERB, 3, { uvs: 0.5, noEdge: true, skip: '-y' });
    box(G.walk, W0, s * (ARM - 1.5), 0, 0, 3, KERB, RD * 2, { uvs: 0.5, noEdge: true, skip: '-y' });
    box(G.marble, W0, 0, 0, s * (ARM - 3.1), RD * 2, KERB + 0.02, 0.3, { c: '#f6eef8', skip: '-y' });
    box(G.marble, W0, s * (ARM - 3.1), 0, 0, 0.3, KERB + 0.02, RD * 2, { c: '#f6eef8', skip: '-y' });
  }
  // paint: the scramble (two diagonals through the middle, where she stands) and a zebra across each street
  const PH0 = 0, PT = 0.002, flat = { only: '+y', noEdge: true, c: PAINT };
  for (const d of [1, -1]) {
    const F = frame(0, 0, 0, d * PI / 4);
    for (let s = -9; s <= 9.01; s += 1.0) if (d > 0 || Math.abs(s) > 2.5) box(G.paint, F, 0, PH0, s, 3.6, PT, 0.5, flat);   // the second one breaks where it meets the first
    for (const e of [-1.95, 1.95]) { if (d > 0) box(G.paint, F, e, PH0, 0, 0.14, PT, 19, flat); else for (const k of [-1, 1]) box(G.paint, F, e, PH0, k * 6.1, 0.14, PT, 6.8, flat); }
  }
  for (const s of [-1, 1]) {
    for (let k = -7; k <= 7; k++) { box(G.paint, W0, k + 0.0, PH0, s * 10.5, 0.5, PT, 3.6, flat); box(G.paint, W0, s * 10.5, PH0, k, 3.6, PT, 0.5, flat); }
    box(G.paint, W0, -s * 3.9, PH0, s * 13.0, 7.6, PT, 0.35, flat);           // stop lines (cars keep left here)
    box(G.paint, W0, s * 13.0, PH0, s * 3.9, 0.35, PT, 7.6, flat);
    for (let z = 14; z < ARM - 4; z += 6) {                                    // lane dashes and the double yellow line
      for (const x of [-4, 4]) { box(G.paint, W0, x, PH0, s * (z + 1.5), 0.18, PT, 3, flat); box(G.paint, W0, s * (z + 1.5), PH0, x, 3, PT, 0.18, flat); }
    }
    for (const o of [-0.16, 0.16]) { box(G.paint, W0, o, PH0, s * (13.4 + ARM - 3.5) / 2, 0.12, PT, ARM - 3.5 - 13.4, Object.assign({}, flat, { c: YELLOW })); box(G.paint, W0, s * (13.4 + ARM - 3.5) / 2, PH0, o, ARM - 3.5 - 13.4, PT, 0.12, Object.assign({}, flat, { c: YELLOW })); }
  }

  /* ---------------- buildings ---------------- */
  const WALLS = ['#ffd9e4', '#e0cdf7', '#cdf0dd', '#cfe6f7', '#fdeebb', '#ffdcc2', '#faf1ec', '#ffc9b5', '#f9c6dc', '#d3e4ff', '#e8f6d2'];
  const TRIMS = ['#f986a9', '#a98be6', '#5fc29d', '#74b4ea', '#f2b84b', '#ff9f7a', '#ffffff', '#ef7fa6', '#8fd0c8'];
  const AWN = ['#ff8fb5', '#7fc8ff', '#9fe6b4', '#ffd76b', '#c9a8ff', '#ff9f7a'];
  const NEONC = ['#ff7ab8', '#7ff0ff', '#c9a0ff', '#ffe47a', '#9dff9a'];
  const DARK = '#3a3350';
  function facade(x0, z0, x1, z1, side) {
    if (side === '+x') return { o: [x1, 0, z1], ry: PI / 2, W: z1 - z0 };
    if (side === '-x') return { o: [x0, 0, z0], ry: -PI / 2, W: z1 - z0 };
    if (side === '+z') return { o: [x0, 0, z1], ry: 0, W: x1 - x0 };
    return { o: [x1, 0, z0], ry: PI, W: x1 - x0 };
  }
  function board(F, cx, y0, w, h, R, o = {}) {      // a framed screen or billboard on a wall, with three little lamps over it
    const z = o.z || 0;
    box(G.metal, F, cx, y0 - 0.35, z + 0.35, w + 0.7, h + 0.7, 0.7, { c: o.frame || DARK, ew: 0.12 });
    pic(F, cx, y0 + h / 2, z + 0.72, w, h, R, { anim: o.anim });
    if (o.lamps !== false) for (const k of [-0.33, 0, 0.33]) { box(G.metal, F, cx + k * w, y0 + h + 0.35, z + 1.0, 0.08, 0.08, 0.7, { c: DARK }); box(G.glow, F, cx + k * w, y0 + h + 0.25, z + 1.35, 0.4, 0.18, 0.28, { c: '#fff1c9', uvFit: true }); }
  }
  function blade(F, x, y0, R, h = 4.8) {           // a vertical neon sign sticking out of the wall
    box(G.metal, F, x, y0 - 0.1, 0.9, 0.3, h + 0.2, 1.5, { c: '#2b2440' });
    for (const yy of [y0 + 0.4, y0 + h - 0.6]) box(G.metal, F, x, yy, 0.1, 0.12, 0.12, 0.3, { c: DARK });
    pic(F, x + 0.16, y0 + h / 2, 0.9, 1.2, h - 0.2, R, { ry: PI / 2 });
    pic(F, x - 0.16, y0 + h / 2, 0.9, 1.2, h - 0.2, R, { ry: -PI / 2 });
  }
  function shops(F, W, wall, trim) {               // ground floor: shop windows, signs, awnings, columns, then a cornice
    const n = Math.max(1, Math.round((W - 1) / 7)), sw = (W - 0.6) / n;
    for (let k = 0; k <= n; k++) box(G.marble, F, 0.3 + k * sw, KERB, 0.15, 0.6, 4.55 - KERB, 0.3, { c: '#fbf4f0' });
    for (let k = 0; k < n; k++) {
      const a = 0.3 + k * sw + 0.3, b = 0.3 + (k + 1) * sw - 0.3, cx = (a + b) / 2, ww = b - a;
      box(G.marble, F, cx, KERB, 0.08, ww, 0.35, 0.16, { c: trim });
      pic(F, cx, KERB + 0.35 + 1.4, 0.03, ww, 2.8, pick(INSIDE));
      box(G.metal, F, cx, KERB + 3.1, 0.06, ww, 0.12, 0.12, { c: '#ffffff' });
      for (const m of [cx - ww / 6, cx + ww / 6]) box(G.metal, F, m, KERB + 0.35, 0.05, 0.08, 2.75, 0.08, { c: '#ffffff' });
      box(G.plaster, F, cx, 3.7, 0.15, ww - 0.2, 0.8, 0.3, { c: trim });
      pic(F, cx, 4.1, 0.31, Math.min(ww - 0.6, 3.6), Math.min(ww - 0.6, 3.6) * 0.18, pick(SIGNS));
      if (rnd() < 0.8) {                         // a striped awning under the sign
        const ac = pick(AWN), m = Math.max(4, Math.round(ww / 0.55)), st = ww / m;
        for (let i = 0; i < m; i++) box(G.fabric, F, a + (i + 0.5) * st, 3.05, 0.62, st, 0.06, 1.35, { c: i & 1 ? '#ffffff' : ac, rx: 0.36, ew: 0.03 });
        for (let i = 0; i < m; i++) box(G.fabric, F, a + (i + 0.5) * st, 2.62, 1.26, st, 0.22, 0.04, { c: i & 1 ? '#ffffff' : ac, noEdge: true });
      }
    }
    box(G.marble, F, W / 2, 4.55, 0.18, W + 0.2, 0.4, 0.36, { c: '#fbf4f0' });
  }
  function upper(F, W, h, style, wall, trim, y0 = 6.0) {
    if (style === 'curtain') {
      const ww = Math.floor((W - 1.6) / 1.2) * 1.2, top = y0 + Math.floor((h - 1.4 - y0) / 1.2) * 1.2;
      box(G.win, F, W / 2, y0, 0.03, ww, top - y0, 0.06, { uvLocal: true, uvs: 1 / 4.8, noEdge: true });
      for (let y = y0 + 3.6; y < top - 0.5; y += 3.6) box(G.plaster, F, W / 2, y - 0.12, 0.12, ww + 0.2, 0.24, 0.24, { c: trim });
      for (let x = W / 2 - ww / 2; x <= W / 2 + ww / 2 + 0.01; x += 2.4) box(G.plaster, F, x, y0 - 0.2, 0.15, 0.18, top - y0 + 0.4, 0.3, { c: '#ffffff' });
      return;
    }
    const nf = Math.floor((h - 1.2 - y0) / 3.6);
    for (let f = 0; f < nf; f++) {
      const y = y0 + f * 3.6;
      if (style === 'grid') {
        const n = Math.max(1, Math.floor((W - 1.2) / 2.4)), st = (W - 1.2) / n;
        for (let i = 0; i < n; i++) { const x = 0.6 + (i + 0.5) * st; box(G.win, F, x, y, 0.02, 1.2, 2.4, 0.06, { uvLocal: true, uvs: 1 / 4.8, noEdge: true }); box(G.plaster, F, x, y - 0.2, 0.12, 1.6, 0.2, 0.24, { c: trim }); box(G.plaster, F, x, y + 2.4, 0.06, 1.5, 0.14, 0.12, { c: '#ffffff' }); }
      } else {
        const ww = Math.floor((W - 1.6) / 1.2) * 1.2;
        box(G.win, F, W / 2, y, 0.02, ww, 2.4, 0.06, { uvLocal: true, uvs: 1 / 4.8, noEdge: true });
        box(G.plaster, F, W / 2, y - 0.25, 0.14, ww + 0.3, 0.25, 0.28, { c: trim });
      }
    }
    if (style !== 'grid') for (const x of [0.4, W - 0.4]) box(G.plaster, F, x, 4.95, 0.1, 0.8, h - 4.95, 0.2, { c: trim });
  }
  function roofTop(b, [x0, z0, x1, z1], things) {     // parapet and a few roof things
    const h = b.h, t = 0.35, c = b.trim;
    box(G.plaster, W0, (x0 + x1) / 2, h, z0 + t / 2, x1 - x0, 0.8, t, { c }); box(G.plaster, W0, (x0 + x1) / 2, h, z1 - t / 2, x1 - x0, 0.8, t, { c });
    box(G.plaster, W0, x0 + t / 2, h, (z0 + z1) / 2, t, 0.8, z1 - z0 - 2 * t, { c }); box(G.plaster, W0, x1 - t / 2, h, (z0 + z1) / 2, t, 0.8, z1 - z0 - 2 * t, { c });
    if (!things) return;
    const cx = lerp(x0, x1, 0.3 + rnd() * 0.4), cz = lerp(z0, z1, 0.3 + rnd() * 0.4);
    box(G.plaster, W0, cx, h, cz, 3, 2.2, 3, { c: '#ffffff' }); box(G.metal, W0, cx + 2.2, h, cz - 1, 1.4, 1.1, 1.2, { c: '#cfd6e6' });
  }
  function building(b) {
    (b.parts || [[b.x0, b.z0, b.x1, b.z1]]).forEach((p, i) => { const [x0, z0, x1, z1] = p; box(G[b.mat || 'plaster'], W0, (x0 + x1) / 2, 0, (z0 + z1) / 2, x1 - x0, b.h, z1 - z0, { c: b.wall, ew: 0.16 }); roofTop(b, p, i === 0); });
    for (const fc of b.faces) {
      const [x0, z0, x1, z1] = fc.box || [b.x0, b.z0, b.x1, b.z1], F = facade(x0, z0, x1, z1, fc.side), W = F.W;
      shops(F, W, b.wall, b.trim);
      upper(F, W, b.h, b.style, b.wall, b.trim);
      if (b.neon) box(G.glow, F, W / 2, b.h - 0.55, 0.04, W - 0.4, 0.14, 0.08, { c: b.neon, uvFit: true });
      for (const bd of fc.boards || []) board(F, bd.x ?? W / 2, bd.y, bd.w, bd.w / bd.R.aspect, bd.R, { anim: bd.anim, frame: bd.frame });
      for (const bl of fc.blades || []) blade(F, bl.x, bl.y, bl.R, bl.h);
    }
    for (const sd of b.sides || []) {              // a side wall standing over a lower neighbour: a big billboard on it
      const F = facade(b.x0, b.z0, b.x1, b.z1, sd.side);
      board(F, F.W / 2, sd.y, sd.w, sd.w / sd.R.aspect, sd.R, { anim: sd.anim });
    }
  }
  const S_ = (q, v) => q * v;   // mirror helper
  const opp = (s, axis) => (s > 0 ? '-' : '+') + axis;
  const STY = ['strips', 'grid', 'curtain'];
  let phase = 0;
  // the four corner buildings, each with a tower turned to face the crossing
  const corners = [[1, 1, 34, '#e0cdf7', '#a98be6', 'grid', '#c9a0ff'], [-1, 1, 30, '#ffd9e4', '#f986a9', 'strips', '#ff7ab8'], [-1, -1, 38, '#cfe6f7', '#74b4ea', 'curtain', '#7ff0ff'], [1, -1, 28, '#fdeebb', '#f2b84b', 'strips', '#ffe47a']];
  for (const [qx, qz, h, wall, trim, style, nc] of corners) {
    const xa = [BL, 30], za = [16, 30], xb = [16, 30], zb = [BL, 16];
    const rect = (xs, zs) => { const X = xs.map(v => qx * v).sort((a, b) => a - b), Z = zs.map(v => qz * v).sort((a, b) => a - b); return [X[0], Z[0], X[1], Z[1]]; };
    const A = rect(xa, za), B = rect(xb, zb);
    building({ parts: [A, B], x0: Math.min(A[0], B[0]), z0: Math.min(A[1], B[1]), x1: Math.max(A[2], B[2]), z1: Math.max(A[3], B[3]), h, wall, trim, style, neon: nc,
      faces: [
        { side: opp(qx, 'x'), box: A, boards: [{ y: 10 + (qx + qz + 2) * 0.8, w: 10, R: (qx * qz > 0 ? SC : SB), anim: anim(qx * qz > 0 ? SC : SB, phase += 1.3) }], blades: [{ x: 12.9, y: 6.5, R: NEON[(qx + 1) + (qz + 1) / 2 | 0] }] },
        { side: opp(qz, 'z'), box: B, boards: [(() => { const R = [KARA, YUM, SALE, DREAM][(qx + 1) + (qz + 1) / 2 | 0]; return { y: 8.5, w: R.aspect > 1.5 ? 9 : 6, R }; })()] },
      ] });
    // the tower on the corner
    const th = h + 7, ry = Math.atan2(-qx, -qz), F = frame(qx * 15, 0, qz * 15, ry), tw = 6.4;
    box(G.plaster, F, 0, KERB, -3, tw, th - KERB, 10, { c: '#ffffff', ew: 0.16 });
    box(G.plaster, F, 0, th, -3, tw + 0.4, 1.0, 10.4, { c: trim });
    box(G.glow, F, 0, th - 0.5, 2.06, tw - 0.4, 0.16, 0.1, { c: nc, uvFit: true });
    for (const k of [-1, 1]) box(G.plaster, F, k * (tw / 2 + 0.05), KERB, 1.6, 0.5, th - KERB, 0.9, { c: trim });
    pic(F, 0, 1.75, 2.03, tw - 1.4, 2.8, pick(INSIDE)); box(G.plaster, F, 0, 3.4, 2.15, tw - 1, 0.8, 0.3, { c: trim }); pic(F, 0, 3.8, 2.31, 3.6, 0.65, pick(SIGNS));
    for (const k of [-1, 1]) box(G.marble, F, k * (tw / 2 - 0.9), KERB, 2.12, 0.4, 3.2, 0.25, { c: '#fbf4f0' });
    const tall = qx === qz, sw = tall ? 5.2 : 5.6, shh = tall ? sw * 2 : sw / 2;
    const sy0 = tall ? 7.6 : 9.2, wy0 = Math.ceil((sy0 + shh + 1.0) / 1.2) * 1.2;   // the screen low enough to be seen from the crossing, windows over it
    board(F, 0, sy0, sw, shh, tall ? SA : SB, { anim: anim(tall ? SA : SB, qx > 0 ? 0 : 2), z: 2, lamps: !tall });
    upper({ o: toW(F, -tw / 2, 0, 2), ry: F.ry }, tw, th, 'grid', '#ffffff', trim, wy0);
    for (const k of [-1, 1]) for (let y = 6; y < th - 2; y += 1.2) box(G.glow, F, k * (tw / 2 - 0.25), y, 2.08, 0.16, 0.5, 0.1, { c: nc, uvFit: true });
  }
  // the buildings along each street (two each side) and the one that closes the street
  const SIDEW = [[30, 47], [47, ARM]];
  for (const [ax, az] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
    for (const side of [-1, 1]) {
      SIDEW.forEach(([a, b], i) => {
        const along = [a, b], across = [BL, BL + 14 + rnd() * 4];
        const s = ax !== 0 ? ax : az;
        let x0, z0, x1, z1, faceSide;
        if (az !== 0) { [x0, x1] = across.map(v => side * v).sort((p, q) => p - q); [z0, z1] = along.map(v => s * v).sort((p, q) => p - q); faceSide = side > 0 ? '-x' : '+x'; }
        else { [z0, z1] = across.map(v => side * v).sort((p, q) => p - q); [x0, x1] = along.map(v => s * v).sort((p, q) => p - q); faceSide = side > 0 ? '-z' : '+z'; }
        const h = i === 0 ? 30 + rnd() * 12 : 22 + rnd() * 14, wall = pick(WALLS), trim = pick(TRIMS), style = pick(STY);
        const boards = [], blades = [], Wf = b - a;
        const r = rnd();
        if (r < 0.45) boards.push({ y: 9.5 + rnd() * 4, w: Math.min(Wf - 4, 11), R: pick([SB, SC]), anim: null });
        else if (r < 0.7) boards.push({ y: 8.5, w: 6.5, R: pick([DREAM, WOW, YUM]) });
        else boards.push({ y: 9, w: 9, R: pick([KARA, SALE]) });
        if (boards[0].R === SB || boards[0].R === SC) boards[0].anim = anim(boards[0].R, phase += 0.9);
        blades.push({ x: rnd() < 0.5 ? 1.1 : Wf - 1.1, y: 5.6 + rnd() * 2, R: pick(NEON) });
        const fc = { side: faceSide, boards, blades };
        const sides = [];
        building({ x0, z0, x1, z1, h, wall, trim, style, neon: rnd() < 0.6 ? pick(NEONC) : null, faces: [fc], sides, mat: rnd() < 0.25 ? 'brick' : 'plaster' });
        if (i === 0) { // the inner side wall, seen from the crossing over the corner building: a tall billboard
          const sideKey = (az !== 0 ? (s > 0 ? '-z' : '+z') : (s > 0 ? '-x' : '+x'));
          const F = facade(x0, z0, x1, z1, sideKey);
          if (h > 34) board(F, F.W / 2, h - 10.5, 7, 3.5, pick([SALE, KARA]), {});
        }
      });
    }
    // the building closing the street, with the biggest screen
    const s = ax !== 0 ? ax : az, h = 26;
    let x0, z0, x1, z1, faceSide;
    if (az !== 0) { x0 = -26; x1 = 26; [z0, z1] = [ARM, ARM + 16].map(v => s * v).sort((p, q) => p - q); faceSide = s > 0 ? '-z' : '+z'; }
    else { z0 = -26; z1 = 26; [x0, x1] = [ARM, ARM + 16].map(v => s * v).sort((p, q) => p - q); faceSide = s > 0 ? '-x' : '+x'; }
    const R = (ax + az * 2 + 3) % 2 ? SB : SC;
    building({ x0, z0, x1, z1, h, wall: pick(WALLS), trim: pick(TRIMS), style: 'strips', neon: pick(NEONC),
      faces: [{ side: faceSide, boards: [{ y: 7.5, w: 22, R, anim: anim(R, phase += 1.7) }], blades: [{ x: 6, y: 5.6, R: pick(NEON) }, { x: 46, y: 5.6, R: pick(NEON) }] }] });
  }
  // a faint skyline far behind (it fades into the evening haze)
  for (let i = 0; i < 26; i++) {
    const a = i / 26 * 2 * PI + rnd() * 0.12, r = 95 + rnd() * 40, x = Math.cos(a) * r, z = Math.sin(a) * r, w = 12 + rnd() * 14, h = 40 + rnd() * 45;
    const F = frame(x, 0, z, Math.atan2(-x, -z));
    box(G.plaster, F, 0, 0, 0, w, h, w, { c: pick(WALLS), ew: 0.3 });
    box(G.win, F, 0, 6, w / 2 + 0.02, Math.floor((w - 2) / 1.2) * 1.2, Math.floor((h - 10) / 1.2) * 1.2, 0.05, { uvLocal: true, uvs: 1 / 4.8, noEdge: true, only: '+z' });
    if (rnd() < 0.5) box(G.glow, F, 0, h, 0, 0.3, 4, 0.3, { c: '#ff8aa8', uvFit: true });
  }

  /* ---------------- street things ---------------- */
  function lamp(x, z, ry, banner) {               // a street lamp leaning over the road, with a banner
    const F = frame(x, KERB, z, ry);
    box(G.metal, F, 0, 0, 0, 0.36, 0.3, 0.36, { c: '#6c6488' });
    box(G.metal, F, 0, 0.3, 0, 0.16, 5.4, 0.16, { c: '#6c6488' });
    box(G.metal, F, 0, 5.55, 0.55, 0.12, 0.12, 1.3, { c: '#6c6488' });
    box(G.metal, F, 0, 5.4, 1.15, 0.5, 0.18, 0.62, { c: '#6c6488' });
    box(G.glow, F, 0, 5.28, 1.15, 0.42, 0.12, 0.54, { c: '#fff0c4', uvFit: true });
    if (banner) { box(G.metal, F, 0, 4.6, 0.32, 0.06, 0.06, 0.55, { c: '#6c6488' }); box(G.metal, F, 0, 2.7, 0.32, 0.06, 0.06, 0.55, { c: '#6c6488' }); pic(F, -0.04, 3.65, 0.45, 0.55, 1.65, banner, { ry: -PI / 2 }); pic(F, 0.04, 3.65, 0.45, 0.55, 1.65, banner, { ry: PI / 2, flip: false }); }
  }
  function tree(x, z, s = 1) {                     // a cherry tree in a planter (the kit's leaves, pink)
    const F = frame(x, KERB, z, rnd() * PI);
    box(G.marble, F, 0, 0, 0, 1.5, 0.5, 1.5, { c: '#fbf4f0' });
    box(G.plaster, F, 0, 0.5, 0, 1.2, 0.02, 1.2, { c: '#8a6a58', noEdge: true, only: '+y' });
    box(G.bark, F, 0, 0.5, 0, 0.32, 2.4 * s, 0.32, {});
    box(G.bark, F, 0.35, 1.9 * s, 0, 0.7, 0.22, 0.22, { rz: 0.5 });
    const P = ['#ffb7cf', '#ffc9da', '#ffa6c3'];
    box(G.leaf, F, 0, 2.3 * s, 0, 2.8 * s, 1.5 * s, 2.8 * s, { c: P[0], uvs: 1.6, noEdge: true, skip: '' });
    box(G.leaf, F, 0.4 * s, 3.5 * s, -0.2 * s, 2.0 * s, 1.1 * s, 2.0 * s, { c: P[1], uvs: 1.6, noEdge: true, skip: '' });
    box(G.leaf, F, -0.9 * s, 2.0 * s, 0.6 * s, 1.3 * s, 1.0 * s, 1.3 * s, { c: P[2], uvs: 1.6, noEdge: true, skip: '' });
    box(G.leaf, F, 0.8 * s, 2.6 * s, 0.9 * s, 1.1 * s, 0.9 * s, 1.1 * s, { c: P[1], uvs: 1.6, noEdge: true, skip: '' });
    return toW(F, 0, 3 * s, 0);
  }
  const trees = [];
  for (const [ax, az] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
    const s = ax !== 0 ? ax : az;
    for (const side of [-1, 1]) {
      const at = (along, across) => az !== 0 ? [side * across, s * along] : [s * along, side * across];
      const ry = az !== 0 ? (side > 0 ? -PI / 2 : PI / 2) : (side > 0 ? PI : 0);
      for (const d of [18, 30, 42, 54]) { const [x, z] = at(d, 8.75); lamp(x, z, ry, BANNERS[(d / 6 + side + 4 + ax) % BANNERS.length | 0]); }
      for (const d of [24, 36, 48]) { const [x, z] = at(d, 10.4); trees.push(tree(x, z, 0.9 + rnd() * 0.25)); }
      for (const d of [15.0, 15.9, 16.8]) { const [x, z] = at(d, 8.65); const F = frame(x, KERB, z, 0); box(G.metal, F, 0, 0, 0, 0.26, 0.8, 0.26, { c: '#ffffff' }); box(G.metal, F, 0, 0.55, 0, 0.28, 0.12, 0.28, { c: pick(AWN) }); }
    }
  }
  // traffic lights at the end of each zebra: the cars' lights are red and the walkers' green (everyone is crossing)
  for (const qx of [-1, 1]) for (const qz of [-1, 1]) {
    const px = qx * 8.75, pz = qz * 13.3, F = frame(px, KERB, pz, 0), P = '#6c6488';
    box(G.metal, F, 0, 0, 0, 0.36, 0.3, 0.36, { c: P }); box(G.metal, F, 0, 0.3, 0, 0.18, 5.4, 0.18, { c: P });
    box(G.metal, F, -qx * 1.9, 5.3, 0, 3.8, 0.14, 0.14, { c: P });
    const H = frame(px - qx * 3.4, KERB + 4.9, pz, qz > 0 ? 0 : PI);
    box(G.metal, H, 0, 0, 0, 1.15, 0.42, 0.34, { c: '#3a3350' });
    for (const [k, c] of [[-0.35, '#2f5a4a'], [0, '#5c5040'], [0.35, '#ff5a6a']]) { box(G.glow, H, k, 0.07, 0.19, 0.27, 0.27, 0.05, { c, uvFit: true }); box(G.metal, H, k, 0.33, 0.28, 0.33, 0.04, 0.2, { c: '#3a3350' }); }
    const S = frame(px, KERB + 2.4, pz, qx > 0 ? -PI / 2 : PI / 2);   // the walkers' signal, facing across the zebra
    box(G.metal, S, 0, 0, 0.2, 0.46, 0.58, 0.26, { c: '#3a3350' }); pic(S, 0, 0.29, 0.335, 0.36, 0.36, WALKER);
  }
  // a bus stop, a cafe with umbrellas, vending machines, benches and planters on the corners
  { const F = frame(30, KERB, 10.6, PI);           // bus stop on the east street
    box(G.metal, F, 0, 2.5, 0, 4.6, 0.14, 1.8, { c: '#ffffff' }); box(G.glow, F, 0, 2.46, 0, 4.2, 0.04, 1.4, { c: '#fff4d8', uvFit: true });
    for (const x of [-2.1, 2.1]) box(G.metal, F, x, 0, -0.7, 0.12, 2.5, 0.12, { c: '#5aa8ff' });
    box(G.metal, F, 0, 0.1, -0.78, 4.3, 2.3, 0.08, { c: '#d9ecff' }); pic(F, 1.4, 1.3, -0.73, 0.9, 1.8, BUSAD); pic(F, -1.4, 1.3, -0.73, 0.9, 1.8, BUSAD);
    box(G.wood, F, 0, 0.45, -0.45, 2.4, 0.1, 0.45, {}); for (const x of [-1, 1]) box(G.metal, F, x, 0, -0.45, 0.08, 0.45, 0.35, { c: '#5aa8ff' });
    box(G.metal, F, 2.8, 0, 0.6, 0.1, 2.6, 0.1, { c: '#6c6488' }); pic(F, 2.8, 2.85, 0.66, 0.6, 0.6, BUSSIGN); pic(F, 2.8, 2.85, 0.54, 0.6, 0.6, BUSSIGN, { ry: PI });
  }
  const UMB = [['#ff8fb5', '#ffffff'], ['#7fc8ff', '#ffffff'], ['#ffd76b', '#ffffff']];
  [[-10.4, 19.5], [-10.4, 29.8], [-10.4, 41.6]].forEach(([x, z], i) => {   // the cafe on the north street
    const F = frame(x, KERB, z, 0);
    box(G.metal, F, 0, 0, 0, 0.1, 2.35, 0.1, { c: '#ffffff' });
    box(G.wood, F, 0, 0.72, 0, 1.0, 0.06, 1.0, {}); box(G.metal, F, 0, 0, 0, 0.5, 0.06, 0.5, { c: '#6c6488' });
    for (const [cx, cz] of [[-0.9, 0], [0.9, 0]]) { box(G.wood, F, cx, 0.42, cz, 0.45, 0.06, 0.45, {}); box(G.wood, F, cx + Math.sign(cx) * 0.2, 0.42, cz, 0.06, 0.5, 0.45, {}); for (const dz of [-0.18, 0.18]) for (const dx of [-0.18, 0.18]) box(G.metal, F, cx + dx, 0, cz + dz, 0.05, 0.42, 0.05, { c: '#ffffff' }); }
    const top = toW(F, 0, 2.95, 0), [c1, c2] = UMB[i], n = 8, R = 1.25;
    for (let k = 0; k < n; k++) {
      const a0 = k / n * 2 * PI, a1 = (k + 1) / n * 2 * PI, p0 = [top[0] + Math.cos(a0) * R, top[1] - 0.6, top[2] + Math.sin(a0) * R], p1 = [top[0] + Math.cos(a1) * R, top[1] - 0.6, top[2] + Math.sin(a1) * R];
      tri(G.fabric, top, p1, p0, k & 1 ? c2 : c1);
    }
  });
  { const F = frame(-12.45, KERB, -17.5, PI / 2);  // vending machines on the south street
    ['#ff8fb5', '#7fc8ff', '#ffffff'].forEach((c, i) => { const x = -1.2 + i * 1.2; box(G.plaster, F, x, 0, 0.42, 1.1, 1.95, 0.8, { c }); pic(F, x, 1.05, 0.83, 0.9, 1.6, VEND[i % 2]); box(G.glow, F, x, 1.88, 0.83, 0.9, 0.04, 0.04, { c: '#ffffff', uvFit: true }); });
    pic(F, 2.7, 5.45, 0.4, 1.3, 0.81, OPEN, { anim: [0, 1, 0.3, 1] });
  }
  for (const [x, z, ry] of [[11.2, -20, PI / 2], [-11.2, 52, -PI / 2], [20, -11.2, 0], [-30, 11.2, PI]]) {   // benches
    const F = frame(x, KERB, z, ry); box(G.wood, F, 0, 0.42, 0, 1.8, 0.08, 0.5, {}); box(G.wood, F, 0, 0.55, -0.22, 1.8, 0.4, 0.06, {}); for (const k of [-0.75, 0.75]) box(G.metal, F, k, 0, 0, 0.08, 0.42, 0.45, { c: '#6c6488' });
  }
  for (const qx of [-1, 1]) for (const qz of [-1, 1]) {    // flower planters on each corner
    for (const [a, b] of [[10.8, 13.4], [13.4, 10.8]]) {
      const F = frame(qx * a, KERB, qz * b, 0); box(G.marble, F, 0, 0, 0, 1.2, 0.55, 1.2, { c: '#fbf4f0' });
      box(G.leaf, F, 0, 0.5, 0, 1.0, 0.55, 1.0, { c: pick(['#9fe6a0', '#ffb3cb', '#d0b8ff']), uvs: 2, noEdge: true });
    }
  }
  // string lights across each street
  for (const [ax, az] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
    const s = ax !== 0 ? ax : az;
    for (const d of [22, 38, 54]) {
      const n = 34, cols = ['#fff1b8', '#ffc4dc', '#c9f2ff', '#fff1b8'];
      for (let k = 0; k <= n; k++) {
        const u = k / n, acr = -BL + u * 2 * BL, y = 8.4 - Math.sin(u * PI) * 1.4;
        const [x, z] = az !== 0 ? [acr, s * d] : [s * d, acr];
        if (k < n) {
          const u2 = (k + 1) / n, acr2 = -BL + u2 * 2 * BL, y2 = 8.4 - Math.sin(u2 * PI) * 1.4, am = (acr + acr2) / 2, len = Math.hypot(acr2 - acr, y2 - y);
          const F = az !== 0 ? frame(am, 0, s * d, 0) : frame(s * d, 0, am, -PI / 2);
          box(G.metal, F, 0, (y + y2) / 2 - 0.015, 0, len + 0.01, 0.03, 0.03, { c: '#4a4060', noEdge: true, rz: Math.atan2(y2 - y, acr2 - acr) });
        }
        if (k % 2 === 1) box(G.glow, frame(x, 0, z, 0), 0, y - 0.2, 0, 0.13, 0.17, 0.13, { c: cols[k % 4], uvFit: true });
      }
    }
  }
  // a few cars waiting at the red lights (they let everyone cross)
  function car(x, z, ry, body, bus) {
    const F = frame(x, 0, z, ry), L = bus ? 9 : 3.7, Wd = bus ? 2.5 : 1.75, H = bus ? 2.7 : 0.75;
    box(G.plaster, F, 0, 0.32, 0, Wd, H, L, { c: body, ew: 0.18 });
    if (bus) { box(G.win, F, 0, 1.3, 0, Wd + 0.04, 1.2, L - 1.2, { uvLocal: true, uvs: 1 / 4.8, noEdge: true, only: '+x-x' }); box(G.plaster, F, 0, 3.02, 0, Wd - 0.2, 0.2, L - 0.6, { c: '#ffffff' }); box(G.win, F, 0, 1.3, L / 2 + 0.02, Wd - 0.4, 1.2, 0.04, { uvLocal: true, uvs: 1 / 4.8, noEdge: true, only: '+z' }); pic(F, 0, 2.62, L / 2 + 0.03, 1.6, 0.29, SIGNS[0]); }
    else { box(G.plaster, F, 0, 1.07, -0.25, Wd - 0.22, 0.62, 2.0, { c: '#cfe8ff', ew: 0.12 }); box(G.plaster, F, 0, 1.65, -0.25, Wd - 0.12, 0.1, 2.1, { c: body }); }
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(G.metal, F, sx * (Wd / 2 - 0.12), 0, sz * (L / 2 - (bus ? 1.5 : 0.75)), 0.3, 0.62, 0.62, { c: '#3a3350', skip: '' });
    for (const sx of [-1, 1]) { box(G.glow, F, sx * (Wd / 2 - 0.3), 0.6, L / 2 + 0.01, 0.38, 0.22, 0.05, { c: '#fff7d6', uvFit: true }); box(G.glow, F, sx * (Wd / 2 - 0.3), 0.6, -L / 2 - 0.01, 0.34, 0.2, 0.05, { c: '#ff6a7a', uvFit: true }); }
    box(G.marble, F, 0, 0.3, L / 2 + 0.05, Wd + 0.06, 0.2, 0.2, { c: '#ffffff' }); box(G.marble, F, 0, 0.3, -L / 2 - 0.05, Wd + 0.06, 0.2, 0.2, { c: '#ffffff' });
  }
  car(-3.9, 15.6, PI, '#ff9ec4'); car(-3.9, 21.2, PI, '#9fe6b4');
  car(3.9, -20, 0, '#7fc8ff', true);
  car(15.6, 3.9, -PI / 2, '#ffd76b'); car(-15.6, -3.9, PI / 2, '#c9a8ff'); car(-21.4, -3.9, PI / 2, '#ffffff');

  /* ---------------- the sky: the kit's sunset, turned so its sun is where the light comes from ---------------- */
  let skyMat = null;
  const skyTex = own(new THREE.TextureLoader().load(new URL('./city/sky-sunset.webp', import.meta.url).href, () => { if (skyMat) skyMat.uniforms.uHas.value = 1; }));
  skyTex.colorSpace = THREE.SRGBColorSpace; skyTex.wrapS = THREE.RepeatWrapping; skyTex.minFilter = THREE.LinearFilter; skyTex.generateMipmaps = false;
  const sunU = Math.atan2(SUNV.z, SUNV.x) / (2 * PI) + 0.5;
  skyMat = own(new THREE.ShaderMaterial({
    uniforms: { uSky: { value: skyTex }, uHas: { value: 0 }, uRot: { value: 0.915 - sunU }, uFog: { value: new THREE.Color(FOG) }, uTop: { value: new THREE.Color('#b9a6ee') } },
    vertexShader: 'varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0); gl_Position = p.xyww; }',
    fragmentShader: `uniform sampler2D uSky; uniform float uHas; uniform float uRot; uniform vec3 uFog; uniform vec3 uTop; varying vec3 vDir;
      void main(){ vec3 d = normalize(vDir); float u = atan(d.z, d.x) / 6.2831853 + 0.5 + uRot, v = asin(clamp(d.y, -1.0, 1.0)) / 3.14159265 + 0.5;
        vec3 c = uHas > 0.5 ? texture2D(uSky, vec2(u, clamp(v, 0.0, 1.0))).rgb : mix(vec3(0.95, 0.62, 0.52), vec3(0.98, 0.86, 0.72), smoothstep(0.0, 0.6, d.y));
        c = mix(c, c * 0.4 + uTop * 0.7, smoothstep(0.0, 0.7, d.y) * 0.85);
        c = mix(uFog, c, smoothstep(-0.03, 0.16, d.y));
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
    depthWrite: false, depthTest: false, side: THREE.BackSide, fog: false,
  }));
  const sky = new THREE.Mesh(own(new THREE.SphereGeometry(100, 32, 16)), skyMat); sky.renderOrder = -1000; sky.frustumCulled = false; group.add(sky);

  /* ---------------- petals drifting down ---------------- */
  const NP = 150, petalGeo = own(new THREE.BufferGeometry());   // a little diamond-shaped petal
  petalGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, -0.022, 0, 0.016, 0.002, 0, 0, 0.026, 0, -0.016, 0.002, 0], 3)); petalGeo.setIndex([0, 1, 2, 0, 2, 3]);
  const petalMat = own(new THREE.MeshBasicMaterial({ color: '#ffcadb', side: THREE.DoubleSide }));
  const petals = new THREE.InstancedMesh(petalGeo, petalMat, NP); petals.frustumCulled = false;
  const PS = [];
  const spawn = (p, top) => { const a = rnd() * 2 * PI, r = 3 + rnd() * 14; p.x = Math.cos(a) * r; p.z = Math.sin(a) * r; p.y = top ? 7 + rnd() * 3 : rnd() * 9; p.ph = rnd() * 10; p.sp = 0.25 + rnd() * 0.25; p.spin = 1 + rnd() * 2; };
  for (let i = 0; i < NP; i++) { const p = {}; spawn(p, false); PS.push(p); }
  const _m4 = new THREE.Matrix4(), _p = new THREE.Vector3(), _r = new THREE.Quaternion(), _s = new THREE.Vector3(1, 1, 1), _e2 = new THREE.Euler();
  function petalStep(dt, t) {
    for (let i = 0; i < NP; i++) {
      const p = PS[i]; p.y -= p.sp * dt; p.x += (0.22 + Math.sin(t * 0.8 + p.ph) * 0.25) * dt; p.z += Math.cos(t * 0.6 + p.ph) * 0.15 * dt;
      if (p.y < 0.02 || Math.hypot(p.x, p.z) > 20) spawn(p, true);
      _e2.set(t * p.spin + p.ph, t * 0.7 + p.ph, p.ph); _r.setFromEuler(_e2); _p.set(p.x, p.y, p.z); _m4.compose(_p, _r, _s); petals.setMatrixAt(i, _m4);
    }
    petals.instanceMatrix.needsUpdate = true;
  }
  petalStep(0, 0); group.add(petals);

  /* ---------------- put it together ---------------- */
  for (const k in G) { const m = G[k].mesh(); if (m) { m.name = 'city-' + k; group.add(m); } }

  return {
    group,
    background: new THREE.Color(FOG),
    fog: new THREE.Fog(FOG, 40, 230),
    light: { sun: { color: '#ffe1c2', intensity: 2.2, dir: SUN }, hemi: { sky: '#f2e4ff', ground: '#cbb8d4', intensity: 1.5 }, shadow: 3 },
    update(dt, t) { uTime.value = t; petalStep(Math.min(dt, 0.1), t); },
    dispose() { for (const o of owned) if (o && o.dispose) o.dispose(); petals.dispose(); },
    stats: { boxes: BOXES },
  };
}

/* the kit's own tiles (grug-game-template.html atlas: plaster 271, marble 232, paving 208, wool 64, concrete 278, bricks 7, leaves 168,
   planks 150, walnut 149, gold 55, quartz pillar 233, sea lantern 251, glass 49, stone 1, log 20, smooth stone 147): 256 luminance bytes, then 256 alpha bytes, base64 */
const TILES = {
  plaster: '1tbMzNbW1tbW1szM1tbW1tbMzN7W1szMzMTEzMzMzMzW1tbW1tbWzNbW1tbWzMze1tbW1szMzMzW1tbWzMze1tbW1szMzNbezMzMzNbW1tbW1tbW1tbW1t7W1tbW1tbWzMzW1tbW1tbWzMzW1tbWxMzW1szMzNbW1tbM1tbExMzM1tbMzN7W1tbW1tbW1szM1szExNbW1szMzNbW1tbW1tbWzMzW1tbWzNbWzNbW1tbW1szM1szMzMzW1tbM1tbW1tbWzMzM3t7MzMzMzNbW1szW1tbW3tbW1t7MzNbWzMzMzNbW1tbW1tbW1szMzMzM1tbW1tbW1tbW1tbMzNbM1v////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8=',
  marble: 'm7q6q6ubm5ubq7q6q7q6bJuburqrq6urq6ururq6gGOrm6u6uqubm5ubq6ubi2Njm6ubupuLi4uLm6urq5tjY6u6upuLi4ubm5ubq6ubY3WrupuLi4ubm5ubm5ubm2OAq7qbm4ubi5uLm5ubm5tsgJu6m5ubm5ubm5ubm5uLbICbupubm6ubq6urm5uLi2yAm6ubm5ubq6urm5ubi5t1gKurm6ubq5urm5ubm5uAdYCrupubm5ubm5ubm5uAbGxsurqrq6urm6urm5uLi4t1dbqbm6urq6ubq6ubm5uLdWybY2NjY2NsY4BsgHV1dXVsY2NjY2xsbGxsgHWAdWxsbP////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8=',
  paving: 'dXV1bHVsdXV1gFJEWYCAdYCAdYBsdWx1gGxERGxsgIBZUllSWVlZWVlZRERsbFlSUllSWVljWVlZY0RSY2xSUllZWVljWVlZY2NSRGNsWVJZUlJjWVlSY2NjRFJjbFlZUlJjWWNSY2NjWVJSY2xZWURERERERDk5OTk5OTlERER1bGxsbFlSOYB1dXV1dXV1WVJZY2NSUjmAgGNZY1lZUllZY2NjUlJEbIBZY1lZWVlZUmNZY1JSRGxsY1lZWVlSWVlZY1lSWURsbFlZWVlZWWNjY2NjUllEWWxjY2NjY2NSUlJSUlJSOVJSUlJSUlJSREREREQ5OTk5OTk5OURERP////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8=',
  fabric: 'wcnB0MHJwdDQ0MHJwdDJ0MnQ0MnJ0NDQ2cnJ0NDJ2cHB2dnJydDQ2cnJydDZ4tm40NnJycnQ2cnQ2dDZ4tnJwcnQ0NnZ0MnQ4tDZ4snJwbjQ0NDZydnZ4tnZ2dnJwdDBwdDZydnJ2dnQ0NnJ2dnQuNDi0NnJydDQ0NDJ0NDZ4sHJ2dnQ2dnQ0NnQ0NDZ4sm40MnZ2dDZ2dnQ2dni4snJycHQ0MnQ4uLJ2dDQ4tnJybjJ0MnQ4uLi2dDQ0NnZ2dnBwcnQ4tnQ2dnQ0MnJ0NDZuMnJ2dnJ0NnZ2cnJydDQ0MnB0NDJwdDQ2cnJydnQ0OK40Mm4wbjBuMHJ0LjBuMHQwf////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8=',
  concrete: 'enpycnp6enp6enJyenp6enpycoV6enJycmpqcnJycnJ6enp6enp6cnp6enp6cnKFenp6enJycnJ6enp6cnKFenp6enJycnqFcnJycnp6enp6enp6enp6eoV6enp6enp6cnJ6enp6enp6cnJ6enp6anJ6enJycnp6enpyenpqanJyenpycoV6enp6enp6enJyenJqanp6enJycnp6enp6enp6cnJ6enp6cnp6cnp6enp6enJyenJycnJ6enpyenp6enp6cnJyhYVycnJycnp6enJ6enp6hXp6eoVycnp6cnJycnp6enp6enp6enJycnJyenp6enp6enp6enpycnpyev////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8=',
  brick: 'XFxRdFxkZFxcUXRRZGRkZFxRUXRRZFxkXFF0UVFkXFxRUUZ0UVFRRkZGiFFRUUZGdJOTk5OIiIiIk5OTk3R0dGRcXFF0XFF0XGRkZGRcdFxcXFFGdFxcdFFcZGRcRnRRUVFRRohRUXRRUVFRRkaIUYiIiJOTiIiIk5N0dHSTk5NcXHRRZGRkZFxcRnRcZGRcXFF0UVFcZGRcRkZ0UWRcZFFRdFFRUVFRUUZRiFFRUVGTk5OTdHR0dHR0k5OTk3R0XGRkXGRcRnRkXGRcXFxRdFFkXGRcRlF0UWRcXFxRUXRRRkZGUVFRiFFRRkZGUVF0k3R0dHSTk5OTk3R0iIiTk/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8=',
  leaf: 'Tk4wMFpa1tZOTlowTk45OU5OQ9ZaTk45Tk5OQ05OOdbWQ0PWOU5OOTlOWlrW1k5OTk4wWlo5OTk5Wlow1jlOTk5OOVpaTjlOTtYwWlpaOU5D1jk5Tk5DTk7WTk5aWjlD1tbWTk5OQ0M5OU5OTtY5ME5O1k5O1kNOOTlDQ9bWMDBOTjAw1tYwMFpaOTDWWlo5OVpaME5aWjBaTk4wTk5aOU5OWkNOWlrWTk5OOU5OOTlOTjlDTk7W1tZDQzk5Q0PW1tY5Q0M5Tlpa1tYwTk5O1tZOTjk5Tk5aWtYwWlpaTk4wTk5OOU5OWtbW1lpa1k5OMDlDQzDW1tbWTlowMNbWMP///////wAA//////////////8A//////////////8AAP//AP//////////AAD//////////////////wD///////////////8A/////////wD/////////AP///////wAAAP////////////8A/////wD//wD///////8AAP///////wAA////////AP//////////////////////////////////AP//////////////////AAAA////////AAAA/////////wAA/////wAA//////////8A//////////////////8AAAD//wD/////////AAAAAP////8AAP8=',
  plank: 'alOJlJSUlJSUiYmJlJRhiWphfn5+fnR0dHR+fnR0YZR+U35+iYmJiYmJiX5+flOUflNTYWFTU1NTU2FhU1NTlH5TlJSUlJSJiZSJiZSUYZR0YXR+fn50ampqdH5+fmGUamFqan6JlJSUlJSUiXRTiWpTU2FhYVNTYWFTU1NTU4lqYXR0dHR+fnR0dHR0alOUdFN+iYmUlJSUlJSUiYlhlHRTdHR+fn5+fnR0fn5+YYl+U1NTU1NTYWFhU1NTYVOJflOJlJSUlJSJiZSUlIlTlH5hfn5+dGpqanR0fn5+YZR+YX50amp0fn5+fn50alOJdFNTU1NhYWFhYWFhU1NTif////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8=',
  walnut: 'RkZOTlNTU1NTU1NTU05OTkZDQ0NDQ0NGRkNDQ0NDQ0NGTk5TU1NTU1NTU05GTk5ONzc9PUY9PUZOTkY9PTc3N05GRk5OTlNTU1NTU1NOTk5DQz09PTc3Nzc9PT1DQ0NGQ0NDQ0ZGRkZGRkNDQ0ZGRjMzMy4uMzMzLi4uLi4uLjM9PT03Nzc3Nzc9PT09PT09U1NOTkZGPUZOTlNTU1NTU0M9PT1GTj1DQ0ZGPT09PUNGRkZDQ05DQ0NDQ0NDQ0NDTk5OTk5ORk5OTk5OTk5OTj09PT09RkNDQ0NGRkY9PT1GRkNDQ0M9RkZDQ0NDQ0NDMzMzLi4uLi4uLi4zMzMzM/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8=',
  gold: 'zc21tbW1tbW1tbW1tbW1in7Nzc3Nzc3Ntc3Nzc3NtXJ+ioqbm7Wbm4qKtbWKiopycoqKipu1tZubioq1tYqKfnJ+Y2NjY2NjY2NjY3Jycn5+Y2NjY3JycnJyfn5+fn5+irW1zc3NtYqKzc21tbW1inKKm5ubiop+ipubm4qKinJyioqbm5uKfn6Km5ubm4pycmNjY3JycnJyY2NjcnJycs3NtbW1m5ubm5ubm5u1tbWKzc3Nzc3Nzc3NzbW1tbWKcoqKtbWbm4qKm5ubm4qKcnKKioq1tZubioqKm5ubinJ+Y2NjY2NjY3JycnJjY2N+Y2Nycn5+fn5+fn5+fnJjY/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8=',
  flute: 'gKurq4uLurq6uouLq6urgHWbi5uAgKuLi6uAdZuLm3V1m4ubdYCri4urdYCbi4t1dZuLm4B1q5uLq4B1m4CbdXWbi5t1gKuLm6uAgJuLm3V1m4ubdXWri4urgICbi5t1dZuLm3V1q4uLq4B1m4ubdXWbgJt1daubi6t1dZuLm3V1i4CbdXWri5urdXWbi5t1dZuAm3V1q5uLq3V1m4ubdXWLi5uAdaubm6t1gJuAi3V1i4CbdYCrm5urgHWbi5t1dZuLm4B1q5ubq3WAm4uLdXWbgJt1gKubm6uAgJuAm3Vjm4ubdXWrm5urgICbgItjY4CAi3V1i4uLi3V1i4CAY/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8=',
  lamp: 'Y3JyY2NYS0tLWGNjY3JyY2O6cliUlJRYWKeUlFhyulhjWEuUp7rSg3Knp5SUS2NYY1iUp9Lt7YOD0qenlJRYWFiUlNLS7e26utKnuqeUlFhYlKfS0tLSurq6p7q6lJRYS5S60tLSurrS0qenp6eUS0tYg4PSurrS0tK6p4ODWEtLWHJyurq60tK6p5RyclhLWJSUp7q6p6e6upSUlLqUS1inutLSuqenp6enp9LSlFhjlKfS0tK6p6enutLSp5RjY1inutLSuoNyutLSupRYY2NjS5Snp7pycrq6lJRLY2NYp3JYlJSUWFiUlJRYcqdjWHJyY2NYWEtLS1hYY3JyWP////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8=',
  glass: 'Q0NGRkZGRi4zPUM9RkZGRkP///////9DPf///////05D////////RkP///////9TPf///////1ND////////Uz3///////9TRv///////1M9////////Tkb///////9TRv///////05D////////Ri5GTk5TU1NTQ05TU1NORjczPT09RkZGRjc9PUNGRkYuPf///////0Y9////////RkP///////9ORv///////1ND////////U0b///////9TRv///////1ND////////U0b///////9TQ////////1NG////////Rj3///////9ORkZTU1NDRjcuRlNTU05GTv//////////////////////AAAAAAAA//8AAAAAAAD//wAAAAAAAP//AAAAAAAA//8AAAAAAAD//wAAAAAAAP//AAAAAAAA//8AAAAAAAD//wAAAAAAAP//AAAAAAAA//8AAAAAAAD//wAAAAAAAP////////////////////////////////////////////8AAAAAAAD//wAAAAAAAP//AAAAAAAA//8AAAAAAAD//wAAAAAAAP//AAAAAAAA//8AAAAAAAD//wAAAAAAAP//AAAAAAAA//8AAAAAAAD//wAAAAAAAP//AAAAAAAA//////////////////////8=',
  stone: 'gHV1dYCAdYCLm3WAgGx1dYCAdXWLgGyAgHV1i4tsbHV1dXWAgHVji4t1dZuLdYB1gIB1dYB1bIuAbHWAgICAdYCLdZuLbGx1bGx1i3WLgHWbi2yAi2x1gIB1dXV1i4tsgIBsgHV1dXWAdYCAdYCAY4CLbHV1dXWLi3WLgHVsY2yAi4B1gHWAi5t1i4t1gGx1dYCAdYBsgICAbICAgIBsgHVsdXV1bIubdWOLdXV1gIB1Y4CAdXWLgHVsi4tsdYCLdWyAi3WAgHWLgICAbGyAgHVsi4tsi4B1i4tsgGyAgIt1gICAbICLdXV1dYBjgJuLdYuLbGx1dXWLgHV1bICAdf////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8=',
  log: 'S0tDQ11dQ11kS1RUQ0tLOUtdXUNUVEtdXUNUVENDVENDXVRDVEtLXWRDVGRDVFRDQ1RUQ0NLS2RkS11dQ11dQ0NdXUNUZEtdXUtdXUNdXTlDVFRDZGRDXW1LVFRDXVQ5Q0NUQ1RUQ21tS1RUOVRUOUtLQ0NUVENkXUtDOTlLQzlLXVRDXV1LXV1LQ0NUXV05S2RkQ1RdS11UVENUVF1UOUNkXUNDS0tLVFRDVFRUVDlDXV1DVEtdXVRUZGRDVFQ5Q2RUQ2RtVF1LVG1kQ0s5OUNUVENtZENDQ1RdXUNDSzlDXVRDVFRDXUtLXV1DXV05Q1RUQ1RdQ2RkS11UQ0tLOf////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8=',
  smooth: 'q6ubq6ubm5ubq5urq6urq6t1dYB1gHWAgICAgJuLm6urdXV1gICbi5uLgIB1m4urq3V1gICLi5uLi4B1dXV1q6uAi4Cbm5uAgICAdXV1gKubgICAi5ubgIuAdYB1gICrq4Cbi5uAi4CAgICAgIuAm5uLi4uAgICLgIB1gHWAgJubi5uLm4CLi4CAi4uLi4Cbm4uLgICAi5uAm4ubi4CAm5uAgICAgICAgICAdXWAgJubgHWAdYCAi4CLgHWLgICbq4CAgICLi4CAgICLi4uLq6t1dYB1i4uLgJuAm4ubi5urdXWAgICAgICAgICLi4urq6urq6urm5ubm5ubq5urq/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8=',
};
