/* City centre: a cute pastel city centre at golden hour, built ONLY of the Grug game kit's own blocks.
   The owner's rules (December 2026), and how this file keeps them:
   - one grid of whole 1 m blocks (and the kit's half-height slabs), axis-aligned, no rotations, no planes, no decals, no
     props: G_ID / G_COL hold a block and its colour for every cell;
   - the mesher emits only the faces between a block and air (or a see-through block: the kit's glass and leaves), merged
     greedily, so no two faces can share a place: no z-fighting by construction;
   - only the kit's own tiles (TILES at the bottom: its atlas tiles as they are), recoloured only the kit's ways: a grey
     copy tinted by the block's colour, or one of the kit's RETINT ramps, with the kit's unGrade so the colour grade lands
     on the colour. No painted pictures, words or outlines: a crossing is a row of white plaster blocks between road
     blocks, a sign is a row of the kit's glowing wool, a "screen" is a mosaic of the kit's glowing logo wool, a window is
     the kit's glass with a lamp or a wool block behind it;
   - nothing floats: every block hangs on to something that ends in the ground (stats.check() proves it);
   - the middle is one flat, empty floor at y = 0 (her play area, `play.r` metres round the origin); the city stands
     beyond it;
   - the kit's soft edges (SHINE: only open, convex edges catch the sun) and its colour grade (GRADE) on every block.
   The sky is the kit's sunset picture (city/sky-sunset.webp) as the scene background. */
export const info = { id: 'city', label: 'City centre', camera: { target: [0, 0.95, 0] } };

const SUN = [0.5, 0.66, 0.56];            // toward the sun (world); the sky picture is turned so its sun sits here
const GRADE = { sat: 1.22, vib: 0.65, con: 1.1, lift: 0.84, warm: 0.04 };   // the kit's colour grade
const FOG = '#f9dfc4';                    // the kit's sunset fog
const BS = 0.55;                          // one block, in metres: she (1.65 m) is three blocks tall, and every block is this size
const VIEW = { c: [0, 0.95 / BS, 0], r: 9.5 / BS };   // in blocks:   // where the editor's camera can be: faces that only face away from it are never made

export function build(THREE, { renderer } = {}) {
  const group = new THREE.Group(); group.name = 'city';
  const owned = [];
  const own = x => (owned.push(x), x);
  const PI = Math.PI;
  let seed = 20261221;
  const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const pick = a => a[Math.floor(rnd() * a.length)];
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;

  /* ================= the kit's colour grade, and unGrade (what to store so the grade lands on a colour) ================= */
  function gradeJS(c, o) {
    const l = c[0] * 0.299 + c[1] * 0.587 + c[2] * 0.114, s = Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]), G = GRADE;
    const k = G.con * G.sat * (1 + G.vib) - G.con * G.sat * G.vib * G.sat * s, b = l * G.con + 0.5 - 0.5 * G.con, w = [1, 0.4, -0.6];
    for (let i = 0; i < 3; i++) o[i] = Math.min(1, Math.pow(clamp((c[i] - l) * k + b, 0, 1), G.lift) * (1 + l * G.warm * w[i])); return o;
  }
  const UNG = new Map();
  function unGrade(hex) {
    let c = UNG.get(hex); if (c) return c;
    const t = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255), o = [0, 0, 0]; c = t.slice();
    for (let n = 0; n < 60; n++) { gradeJS(c, o); for (let i = 0; i < 3; i++) c[i] = clamp(c[i] + (t[i] - o[i]) * 0.5, 0, 1); }
    UNG.set(hex, c); return c;
  }

  /* ================= the kit's tiles as one array texture (one tile per face) ================= */
  function tile(name) { const s = atob(TILES[name]), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
  const LAYERS = [], L = {};
  function layer(key, pixels) {                // pixels: 16 x 16 RGBA, top row first (as in the kit's atlas); stored bottom row first
    const d = new Uint8Array(1024);
    for (let r = 0; r < 16; r++) d.set(pixels.subarray((15 - r) * 64, (16 - r) * 64), r * 64);
    L[key] = LAYERS.length; LAYERS.push(d);
  }
  const lum = (s, i) => s[i] * 0.3 + s[i + 1] * 0.59 + s[i + 2] * 0.11;
  function retint(name, how, args) {          // the kit's RETINT: 'grey' (dark, light) or 'ramp' (colours, unGraded)
    const s = tile(name), D = new Uint8Array(1024); let lo = 255, hi = 0;
    for (let i = 0; i < 1024; i += 4) if (s[i + 3] > 99) { const l = lum(s, i); lo = Math.min(lo, l); hi = Math.max(hi, l); }
    const cols = how === 'ramp' ? args.map(unGrade) : null;
    for (let i = 0; i < 1024; i += 4) {
      const k = clamp((lum(s, i) - lo) / (hi - lo || 1), 0, 0.9999); D[i + 3] = s[i + 3];
      if (cols) { const f = k * (cols.length - 1), n = Math.floor(f), t = f - n; for (let c = 0; c < 3; c++) D[i + c] = lerp(cols[n][c], cols[n + 1][c], t) * 255; }
      else D[i] = D[i + 1] = D[i + 2] = lerp(args[0], args[1], k) * 255;
    }
    return D;
  }
  // grey copies (the block's colour tints them, like the kit's tint3)
  layer('plaster', retint('plaster', 'grey', [0.925, 1])); layer('marble', retint('marble', 'grey', [0.8, 1])); layer('paving', retint('paving', 'grey', [0.7, 1]));
  layer('fabric', retint('fabric', 'grey', [0.88, 1])); layer('concrete', retint('concrete', 'grey', [0.88, 1]));
  // the kit's ramps
  const LAMP = 'lamp';
  const RAMPS = {
    cherry: ['leaf', '#d9688f', '#f391b2', '#ffbdd2', '#ffe3ec'], peony: ['leaf', '#b93a70', '#e2608f', '#f78cb0', '#ffbdd1'], lime: ['leafLime', '#2f8d36', '#4db23f', '#80cf4c', '#b4e76b'],
    woodPale: ['plank', '#c39a78', '#dcb994', '#ebcfb0', '#f5e0c8'], walnut: ['walnut', '#3f281a', '#5f3f29', '#7c5538', '#93694a'],
    nero: ['marble', '#1c1e22', '#282a2f', '#33363c', '#44474e'], chrome: ['gold', '#8794a3', '#c3cdd8', '#e9eff5', '#ffffff'],
    bulb: [LAMP, '#f6c877', '#ffe1a0', '#fff1cb', '#fffbe9'], lampPink: [LAMP, '#f7a6c1', '#ffc9da', '#ffe3ec', '#fff5f9'], lampWhite: [LAMP, '#e9e6ee', '#f6f4f8', '#ffffff', '#ffffff'],
    lampMint: [LAMP, '#8fdcb0', '#b9efcf', '#dcfaea', '#f3fff9'], lampSky: [LAMP, '#8cc4ea', '#b4dcf6', '#d9f0ff', '#f3fbff'], lampButter: [LAMP, '#f3cb62', '#ffe089', '#fff0bb', '#fffbe0'],
    lampLilac: [LAMP, '#b897ee', '#d9c4fb', '#ece0ff', '#f9f3ff'], lampNeon: [LAMP, '#86d41f', '#9be338', '#b9f25f', '#dcff9c'],
  };
  for (const k in RAMPS) layer(k, retint(RAMPS[k][0], 'ramp', RAMPS[k].slice(1)));
  // and tiles exactly as they are in the kit
  for (const k of ['glass', 'stone', 'log', 'brick']) layer(k, tile(k));
  const ARR = own(new THREE.DataArrayTexture((() => { const d = new Uint8Array(1024 * LAYERS.length); LAYERS.forEach((l, i) => d.set(l, i * 1024)); return d; })(), 16, 16, LAYERS.length));
  ARR.format = THREE.RGBAFormat; ARR.type = THREE.UnsignedByteType; ARR.colorSpace = THREE.SRGBColorSpace;
  ARR.magFilter = THREE.NearestFilter; ARR.minFilter = THREE.LinearMipmapLinearFilter; ARR.generateMipmaps = true; ARR.needsUpdate = true;

  /* ================= the voxel world ================= */
  const X0 = -100, NX = 200, Z0 = -100, NZ = 200, Y0 = -1, NY = 72, SX = 1, SZ = NX, SY = NX * NZ;
  const G_ID = new Uint8Array(NX * NY * NZ), G_COL = new Uint8Array(NX * NY * NZ);
  const idx = (x, y, z) => ((y - Y0) * NZ + (z - Z0)) * NX + (x - X0);
  const inGrid = (x, y, z) => x >= X0 && x < X0 + NX && y >= Y0 && y < Y0 + NY && z >= Z0 && z < Z0 + NZ;
  const PAL = [], PALI = new Map();
  const ci = hex => { let i = PALI.get(hex); if (i === undefined) { i = PAL.length; if (i > 255) throw new Error('city: too many colours'); PAL.push(hex); PALI.set(hex, i); } return i; };
  ci('#ffffff');
  const TYPES = [null], T = {};
  const MAT = { solid: 0, cut: 1, glow: 2 };
  function type(key, o) { T[key] = TYPES.length; const t = Object.assign({ mat: MAT.solid, full: true, see: false, slab: false, layer: 0 }, o); t.faces = t.faces || [0, 1, 2, 3, 4, 5].map(() => t.layer); TYPES.push(t); }
  const side6 = (s, top, bottom = top) => [s, s, top, bottom, s, s];
  // the blocks (the kit's names in brackets where it has them)
  type('plaster', { layer: L.plaster });   // (blush_plaster, white_plaster, ... : plaster tinted)
  type('marble', { layer: L.marble });     // (rose_marble, sky_marble, ...)
  type('paving', { layer: L.paving });     // (cream_paving, dark_paving, ...)
  type('concrete', { layer: L.concrete }); // (concrete)
  type('wool', { layer: L.fabric });       // (sky_wool, butter_wool, ink_wool)
  type('sign', { mat: MAT.glow, layer: L.fabric });   // (the kit's sign_ and logo_ blocks: its wool, bright by itself)
  type('brick', { layer: L.brick }); type('stone', { layer: L.stone }); type('log', { faces: side6(L.log, L.woodPale) });
  type('nero', { layer: L.nero }); type('chrome', { layer: L.chrome }); type('wood', { layer: L.woodPale });
  for (const k of ['bulb', 'lampPink', 'lampWhite', 'lampMint', 'lampSky', 'lampButter', 'lampLilac', 'lampNeon']) type(k, { mat: MAT.glow, layer: L[k] });
  for (const k of ['cherry', 'peony', 'lime']) type(k, { mat: MAT.cut, layer: L[k], full: false, see: true });
  type('glass', { mat: MAT.cut, layer: L.glass, full: false, see: true });
  type('slabWool', { layer: L.fabric, full: false, slab: true }); type('slabWood', { layer: L.woodPale, full: false, slab: true }); type('slabPlaster', { layer: L.plaster, full: false, slab: true });
  const SLABS = [];
  function set(x, y, z, key, hex = '#ffffff') {
    if (!inGrid(x, y, z)) return; const i = idx(x, y, z), id = T[key];
    if (id === undefined) throw new Error('city: no block ' + key);
    if (TYPES[id].slab && !(TYPES[G_ID[i]] && TYPES[G_ID[i]].slab)) SLABS.push([x, y, z]);
    G_ID[i] = id; G_COL[i] = ci(hex);
  }
  const get = (x, y, z) => inGrid(x, y, z) ? G_ID[idx(x, y, z)] : 0;
  const DIRN = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  function fill(x0, y0, z0, x1, y1, z1, key, hex) { for (let y = y0; y < y1; y++) for (let z = z0; z < z1; z++) for (let x = x0; x < x1; x++) set(x, y, z, key, hex); }

  // the kit's colours
  const C = {
    blush: '#ffd9e4', rose: '#f7a3bf', white: '#faf1ec', sage: '#c5e2b4', lilac: '#e0cdf7', peach: '#ffdcc2', sky: '#cfe6f7', butter: '#fdeebb', mint: '#cdf0dd', coral: '#ffc9b5', lightStone: '#dde1e4',
    roseMarble: '#f9aec5', whiteMarble: '#f0e3de', sageMarble: '#bfe0b0', lilacMarble: '#d9c6f5', skyMarble: '#c5e0f3', butterMarble: '#fbe7a8',
    creamPaving: '#f0dac3', sandPaving: '#f7e3b6', mintPaving: '#bfe6cf', concrete: '#b4b4b1',
    skyWool: '#9ccbea', charcoal: '#43474d', butterWool: '#fbd977', inkWool: '#2c3542', greyWool: '#83878c',
    logo: ['#ffd6e0', '#ffbccd', '#ffa3bd', '#f986a9', '#d8edff', '#b4dcfc', '#92c8f8', '#74b4ea', '#589ed6', '#ffeea0', '#ffffff'],
    signs: ['#ff8f79', '#e0a362', '#e6bf74', '#fff1dc', '#23805c'],
  };
  const ROAD = '#9a98ad';
  const WALLS = [C.blush, C.lilac, C.mint, C.sky, C.butter, C.peach, C.white, C.coral, C.sage];
  const TRIMS = [C.roseMarble, C.lilacMarble, C.sageMarble, C.skyMarble, C.butterMarble, C.whiteMarble];
  const AWN = [C.skyWool, C.butterWool, C.logo[2], C.logo[3], C.logo[6], '#c9b6f2'];
  const LAMPS = ['lampPink', 'lampSky', 'lampLilac', 'lampButter', 'lampMint', 'lampNeon'];

  /* ---------- the ground: one layer of blocks under y = 0 (all sizes from here on are in blocks: 1 block = BS m, she is 3 blocks tall) ---------- */
  const RD = 12, ARM = 82, BLN = 17;           // road half width, where the roads end, the building line (a sidewalk of four blocks and a kerb)
  const roadAt = (x, z) => { const ax = Math.abs(x + 0.5), az = Math.abs(z + 0.5); return (ax < RD && az < ARM) || (az < RD && ax < ARM); };
  for (let z = Z0; z < Z0 + NZ; z++) for (let x = X0; x < X0 + NX; x++) {
    const ax = Math.abs(x + 0.5), az = Math.abs(z + 0.5), xc = x + 0.5, zc = z + 0.5;
    if (Math.min(ax, az) > BLN + 27 || Math.max(ax, az) > ARM + 17) continue;   // only where it can be seen (the streets) and under the buildings
    if (!roadAt(x, z)) {
      const kerb = roadAt(x + 1, z) || roadAt(x - 1, z) || roadAt(x, z + 1) || roadAt(x, z - 1);
      if (kerb) set(x, -1, z, 'plaster', C.lightStone); else if (((x >> 1) + (z >> 1)) & 1) set(x, -1, z, 'paving', C.creamPaving); else set(x, -1, z, 'marble', C.whiteMarble);
      continue;
    }
    let white = false, yellow = false;
    if (ax < RD && az < RD) {                  // the scramble: two diagonal bands, checked white
      const dA = Math.abs(xc - zc) / Math.SQRT2, dB = Math.abs(xc + zc) / Math.SQRT2;
      if ((dA < 2.2 || dB < 2.2) && ((x + z) & 1) === 0) white = true;
    } else if (ax < RD && az > RD + 1 && az < RD + 6) white = (x & 1) === 0;    // a zebra across each street: stripes one block wide
    else if (az < RD && ax > RD + 1 && ax < RD + 6) white = (z & 1) === 0;
    else if (ax < RD) { if ((z === RD + 7 && x < -1) || (z === -RD - 8 && x > 0)) white = true; else if (az > RD + 7 && (x === -1 || x === 0)) yellow = true; }   // stop line where they keep left; centre line
    else { if ((x === RD + 7 && z > 0) || (x === -RD - 8 && z < -1)) white = true; else if (ax > RD + 7 && (z === -1 || z === 0)) yellow = true; }
    if (white) set(x, -1, z, 'plaster', C.white); else if (yellow) set(x, -1, z, 'marble', C.butterMarble); else set(x, -1, z, 'concrete', ROAD);
  }

  /* ---------- buildings: a ground floor of shops (doors four blocks high), then storeys six blocks high ---------- */
  function facade(x0, z0, x1, z1, side) {      // the wall of a box [x0, x1) x [z0, z1) looking out along `side`; u runs left to right seen from outside
    if (side === '-x') return { o: [x0, 0, z0], r: [0, 0, 1], n: [-1, 0, 0], W: z1 - z0 };
    if (side === '+x') return { o: [x1 - 1, 0, z1 - 1], r: [0, 0, -1], n: [1, 0, 0], W: z1 - z0 };
    if (side === '-z') return { o: [x1 - 1, 0, z0], r: [-1, 0, 0], n: [0, 0, -1], W: x1 - x0 };
    return { o: [x0, 0, z1 - 1], r: [1, 0, 0], n: [0, 0, 1], W: x1 - x0 };
  }
  const at = (F, u, y, d) => [F.o[0] + F.r[0] * u + F.n[0] * d, y, F.o[2] + F.r[2] * u + F.n[2] * d];
  const fset = (F, u, y, d, key, hex) => set(...at(F, u, y, d), key, hex);
  const uOf = (F, x, z) => (x - F.o[0]) * F.r[0] + (z - F.o[2]) * F.r[2];
  // mosaics of the kit's glowing logo wool (its way of making a logo out of blocks)
  const heart = (X, Y) => { const x = X * 1.25, y = Y * 1.3 + 0.2; return Math.pow(x * x + y * y - 1, 3) - x * x * y * y * y <= 0; };
  const star = (X, Y) => { const a = Math.atan2(Y, X) - PI / 2, r = Math.hypot(X, Y), k = Math.abs((((a / (2 * PI / 5)) % 1) + 1) % 1 - 0.5) * 2; return r < 0.42 + 0.53 * Math.pow(k, 2.2); };
  function mosaic(F, u, y, w, h, kind, fg, bg, fg2) {
    for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) {
      const X = ((i + 0.5) / w) * 2 - 1, Y = ((j + 0.5) / h) * 2 - 1;
      let c = bg;
      if (kind === 'heart') { if (heart(X * 1.05, Y * 1.05)) c = fg; }
      else if (kind === 'star') { if (star(X * 1.05, Y * 1.05)) c = fg; }
      else if (kind === 'stripes') { if (((i + j) >> 1) % 2 === 0) c = fg; }
      else if (kind === 'tower') { const top = j >= h / 2, YY = top ? ((j - h / 2 + 0.5) / (h / 2)) * 2 - 1 : ((j + 0.5) / (h / 2)) * 2 - 1; if (top ? heart(X * 1.05, YY * 1.05) : star(X * 1.05, YY * 1.05)) c = top ? fg : fg2; }
      else if (kind === 'hearts') { const cw = Math.floor(w / 3), cell = Math.min(2, Math.floor(i / cw)), ii = i - cell * cw; if (heart((((ii + 0.5) / cw) * 2 - 1) * 1.08, Y * 1.08)) c = cell === 1 ? fg2 : fg; }
      fset(F, u + i, y + j, 0, 'sign', c);
    }
    for (let uu = u - 1; uu <= u + w; uu++) for (let yy = y - 1; yy <= y + h; yy++) if (uu < u || uu >= u + w || yy < y || yy >= y + h) fset(F, uu, yy, 0, 'concrete', C.charcoal);   // a flat dark rim round it, in the wall
  }
  function blade(F, u, y, lamp) {               // a lit sign standing out of the wall: a dark arm and the kit's lamp blocks on its end, eight high
    for (let yy = y; yy < y + 8; yy++) { fset(F, u, yy, 1, 'concrete', C.charcoal); fset(F, u, yy, 2, lamp); }
  }
  function windowAt(F, u, y, lit, inside) { fset(F, u, y, 0, 'glass'); fset(F, u, y, -1, lit ? inside : 'wool', lit ? '#ffffff' : inside); }
  const SHOP = 10;                              // a shop is a column and nine blocks: a door two wide and four high, a window six wide
  function decorate(F, h, b) {
    const W = F.W, n = Math.max(1, Math.floor((W - 1) / SHOP)), u0 = Math.floor((W - SHOP * n - 1) / 2);
    for (let k = 0; k <= n; k++) for (let y = 0; y < 7; y++) fset(F, u0 + SHOP * k, y, 0, 'marble', C.whiteMarble);   // columns
    for (let k = 0; k < n; k++) {
      const c = u0 + SHOP * k + 1, ac = pick(AWN), inside = pick(['bulb', 'bulb', 'lampPink', 'lampButter']), counter = pick(AWN), sign = pick([...C.logo.slice(0, 4), C.logo[5], C.logo[9], ...C.signs.slice(0, 3)]);
      const door = k % 2 ? 1 : 6;
      for (let i = 0; i < 9; i++) {
        const isDoor = i === door || i === door + 1;
        for (let y = 0; y < 4; y++) {
          if (isDoor) { fset(F, c + i, y, 0, 'glass'); fset(F, c + i, y, -1, y < 3 ? 'wool' : inside, y < 3 ? C.greyWool : '#ffffff'); }
          else if (i === door - 1 || i === door + 2) fset(F, c + i, y, 0, 'marble', b.trim);   // the door's frame
          else { fset(F, c + i, y, 0, 'glass'); fset(F, c + i, y, -1, y === 0 ? 'wool' : inside, y === 0 ? counter : '#ffffff'); }
        }
        fset(F, c + i, 4, 0, 'marble', b.trim);
        if (b.awn) { fset(F, c + i, 4, 1, 'slabWool', i & 1 ? '#ffffff' : ac); fset(F, c + i, 4, 2, 'slabWool', i & 1 ? '#ffffff' : ac); }   // a striped awning of half blocks
        for (const y of [5, 6]) fset(F, c + i, y, 0, i === 0 || i === 8 ? 'marble' : 'sign', i === 0 || i === 8 ? b.trim : sign);   // the shop's sign: the kit's glowing wool
      }
    }
    for (let u = 0; u < W; u++) { fset(F, u, 7, 0, 'marble', b.trim); fset(F, u, 7, 1, 'marble', C.whiteMarble); }   // cornice
    for (let y = 8; y < h - 1; y++) for (let u = 0; u < W; u++) {
      const fl = (y - 8) % 6, edge = u <= 1 || u >= W - 2;
      let win = false;
      if (!edge && fl >= 2 && fl <= 4) { if (b.style === 'grid') win = u % 4 === 2 || u % 4 === 3; else if (b.style === 'curtain') win = u % 5 !== 0; else win = u >= 3 && u <= W - 4; }
      if (win) { const g = (((u >> 1) * 7 + ((y - 8) / 6 | 0) * 13 + b.seed) % 10 + 10) % 10; windowAt(F, u, y, g < 4, g < 4 ? pick(['bulb', 'bulb', 'lampButter', 'lampPink']) : (g < 8 ? C.skyWool : '#b7a6dc')); }
      else { const trim = edge || fl === 0; fset(F, u, y, 0, trim ? 'marble' : b.mat, trim ? b.trim : b.mat === 'brick' ? '#ffffff' : b.wall); }
    }
    for (let u = 0; u < W; u++) fset(F, u, h - 1, 0, b.neon && u > 1 && u < W - 2 ? b.neon : 'marble', b.neon && u > 1 && u < W - 2 ? '#ffffff' : b.trim);
    for (const m of b.boards || []) mosaic(F, m.u, m.y, m.w, m.h, m.kind, m.fg, m.bg, m.fg2);
    for (const bl of b.blades || []) blade(F, bl.u, bl.y, bl.lamp);
  }
  const span = (q, a, b) => q > 0 ? [a, b] : [-b, -a];
  let bseed = 0;
  const CW = 26, TW = 14;                       // a corner building's side, its tower's side
  // the four corner buildings, each with a taller tower on the corner carrying the biggest mosaics
  const corners = [[1, 1, 50, C.lilac, C.lilacMarble, 'grid', 'lampLilac'], [-1, 1, 44, C.blush, C.roseMarble, 'strips', 'lampPink'], [-1, -1, 56, C.sky, C.skyMarble, 'curtain', 'lampSky'], [1, -1, 44, C.butter, C.butterMarble, 'strips', 'lampButter']];
  corners.forEach(([qx, qz, h, wall, trim, style, neon], k) => {
    const [x0, x1] = span(qx, BLN, BLN + CW), [z0, z1] = span(qz, BLN, BLN + CW), [tx0, tx1] = span(qx, BLN, BLN + TW), [tz0, tz1] = span(qz, BLN, BLN + TW), th = h + 12;
    fill(x0, 0, z0, x1, h, z1, 'plaster', wall); fill(tx0, h, tz0, tx1, th, tz1, 'plaster', C.white);
    const Fx = facade(x0, z0, x1, z1, qx > 0 ? '-x' : '+x'), Fz = facade(x0, z0, x1, z1, qz > 0 ? '-z' : '+z');
    const tu = F => Math.min(uOf(F, tx0, tz0), uOf(F, tx1 - 1, tz1 - 1)), rest = F => tu(F) === 0 ? TW + 1 : 2;
    const tallX = k % 2 === 0, pal = [[C.logo[3], C.logo[0], C.logo[9]], [C.logo[7], C.logo[4], C.logo[2]], [C.logo[2], C.logo[5], C.logo[9]], [C.logo[8], C.logo[1], C.logo[3]]][k];
    for (const F of [Fx, Fz]) {
      const tall = (F === Fx) === tallX;
      decorate(F, h, { wall, trim, style, neon, mat: 'plaster', awn: true, seed: bseed++, boards: tall
        ? [{ u: tu(F) + 2, y: 11, w: 10, h: 22, kind: 'tower', fg: pal[0], bg: pal[1], fg2: pal[2] }, { u: rest(F), y: 13, w: 9, h: 9, kind: 'star', fg: pal[2], bg: pal[1] }]
        : [{ u: tu(F) + 2, y: 12, w: 10, h: 6, kind: 'stripes', fg: pal[0], bg: pal[1] }, { u: rest(F), y: 14, w: 9, h: 9, kind: 'heart', fg: pal[0], bg: pal[1] }] });
      const t = tu(F);                         // the tower above the roof: windows and a lamp band at its top
      for (let y = h; y < th; y++) for (let u = t; u < t + TW; u++) {
        const edge = u <= t + 1 || u >= t + TW - 2, fl = (y - h) % 6;
        if (y === th - 1) { fset(F, u, y, 0, edge ? 'marble' : neon, edge ? trim : '#ffffff'); continue; }
        if (!edge && fl >= 2 && fl <= 4 && (u - t) % 4 !== 0) windowAt(F, u, y, (u + y) % 3 === 0, (u + y) % 3 === 0 ? 'bulb' : C.skyWool);
        else fset(F, u, y, 0, 'marble', trim);
      }
    }
  });
  // the buildings along each street (two each side) and the one that closes the street
  const STY = ['strips', 'grid', 'curtain'];
  const KINDS = ['heart', 'star', 'stripes'];
  for (const [ax, az] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
    const s = ax !== 0 ? ax : az;
    for (const side of [-1, 1]) {
      [[BLN + CW, 62], [62, ARM]].forEach(([a, b], i) => {
        const dw = 20 + Math.floor(rnd() * 6), [c0, c1] = span(side, BLN, BLN + dw), [l0, l1] = span(s, a, b);
        const [x0, x1, z0, z1] = az !== 0 ? [c0, c1, l0, l1] : [l0, l1, c0, c1];
        const fside = az !== 0 ? (side > 0 ? '-x' : '+x') : (side > 0 ? '-z' : '+z');
        const h = i === 0 ? 44 + 6 * Math.floor(rnd() * 3) : 32 + 6 * Math.floor(rnd() * 3), wall = pick(WALLS), trim = pick(TRIMS), mat = rnd() < 0.2 ? 'brick' : 'plaster';
        fill(x0, 0, z0, x1, h, z1, mat, mat === 'brick' ? '#ffffff' : wall);
        const F = facade(x0, z0, x1, z1, fside), W = F.W, kind = pick(KINDS), bw = kind === 'stripes' ? 12 : 9, bh = kind === 'stripes' ? 6 : 9, bu = Math.floor((W - bw) / 2);
        const fg = pick(C.logo.slice(1, 9)), bg = pick([C.logo[0], C.logo[4], C.logo[9], C.logo[10]]);
        decorate(F, h, { wall, trim, style: pick(STY), neon: rnd() < 0.6 ? pick(LAMPS) : null, mat, awn: rnd() < 0.85, seed: bseed++,
          boards: [{ u: bu, y: 14 + 6 * Math.floor(rnd() * 2), w: bw, h: bh, kind, fg, bg }], blades: [{ u: rnd() < 0.5 ? 1 : W - 2, y: 9, lamp: pick(LAMPS) }] });
      });
    }
    const h = 38, [l0, l1] = span(s, ARM, ARM + 14);
    const [x0, x1, z0, z1] = az !== 0 ? [-36, 36, l0, l1] : [l0, l1, -36, 36];
    const wall = pick(WALLS); fill(x0, 0, z0, x1, h, z1, 'plaster', wall);
    const F = facade(x0, z0, x1, z1, az !== 0 ? (s > 0 ? '-z' : '+z') : (s > 0 ? '-x' : '+x'));
    decorate(F, h, { wall, trim: pick(TRIMS), style: 'strips', neon: pick(LAMPS), mat: 'plaster', awn: true, seed: bseed++,
      boards: [{ u: 18, y: 11, w: 36, h: 14, kind: 'hearts', fg: pick([C.logo[3], C.logo[7]]), fg2: pick([C.logo[2], C.logo[8]]), bg: pick([C.logo[9], C.logo[4], C.logo[10]]) }],
      blades: [{ u: 8, y: 9, lamp: pick(LAMPS) }, { u: 63, y: 9, lamp: pick(LAMPS) }] });
  }

  /* ---------- street things, sized against her (3 blocks), all well outside her play area ---------- */
  for (const [ax, az] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
    const s = ax !== 0 ? ax : az;
    for (const side of [-1, 1]) {
      const P = (along, across) => { const a = s > 0 ? along : -along - 1, c = side > 0 ? across : -across - 1; return az !== 0 ? [c, a] : [a, c]; };
      for (const d of [26, 44, 62, 78]) { const [x, z] = P(d, RD + 1); for (let y = 0; y < 5; y++) set(x, y, z, 'marble', C.whiteMarble); set(x, 5, z, 'bulb'); }   // lamps, six blocks high
      for (const d of [35, 53, 71]) {                                                                                                 // cherry trees
        const [x, z] = P(d, RD + 2); for (let y = 0; y < 5; y++) set(x, y, z, 'log');
        const leaf = rnd() < 0.7 ? 'cherry' : 'peony';
        for (let i = -2; i <= 2; i++) for (let k = -2; k <= 2; k++) for (let y = 5; y < 9; y++) {
          const r = Math.hypot(i, k, (y - 6.5) * 1.1); if (r < 2.75 && !(Math.abs(i) === 2 && Math.abs(k) === 2)) set(x + i, y, z + k, leaf);
        }
        set(x, 9, z, leaf);
      }
    }
  }
  // traffic lights where each zebra meets the kerb: a post eight high with the walkers' green on it and an arm over the road with the cars' red
  for (const qx of [-1, 1]) for (const qz of [-1, 1]) {
    const x = qx > 0 ? RD : -RD - 1, z = qz > 0 ? RD + 7 : -RD - 8;
    for (let y = 0; y < 8; y++) set(x, y, z, y === 4 ? 'lampMint' : 'chrome');
    for (let k = 1; k <= 5; k++) set(x - qx * k, 7, z, k === 5 ? 'sign' : 'concrete', k === 5 ? C.signs[0] : C.charcoal);
  }
  // a bus stop on the east street: two posts, a roof of half blocks, a glass back, a bench
  { const z0 = RD + 1;
    for (const x of [64, 70]) for (let y = 0; y < 4; y++) set(x, y, z0 + 1, 'chrome');
    for (let x = 65; x <= 69; x++) for (let y = 0; y < 4; y++) set(x, y, z0 + 2, 'glass');
    for (let x = 64; x <= 70; x++) for (let z = z0; z <= z0 + 2; z++) set(x, 4, z, 'slabPlaster', C.skyMarble);
    for (let x = 66; x <= 68; x++) set(x, 0, z0 + 1, 'slabWood'); }
  // a cafe with umbrellas on the north street: a pole four high, a canopy of wool half blocks, seats
  for (const z of [40, 50]) {
    const x = -RD - 3;
    for (let y = 0; y < 4; y++) set(x, y, z, 'chrome');
    const ac = pick(AWN); for (let i = -2; i <= 2; i++) for (let k = -2; k <= 2; k++) if (Math.abs(i) + Math.abs(k) < 4) set(x + i, 4, z + k, 'slabWool', (i + k) & 1 ? '#ffffff' : ac);
    set(x, 0, z, 'slabWood', '#ffffff'); for (const [i, k] of [[-2, 0], [2, 0]]) set(x + i, 0, z + k, 'slabWood');
  }
  // drink machines on the south street (two wide, four high, a lamp face), benches
  for (const i of [0, 2]) { const x = -RD - 3, z = -47 + i; for (let k = 0; k < 2; k++) { for (let y = 0; y < 4; y++) set(x, y, z + k, y === 2 ? (i ? 'lampSky' : 'lampPink') : 'plaster', i ? C.sky : C.blush); } }
  for (const [x, z] of [[RD + 3, -40], [RD + 3, -41], [RD + 3, -42], [-RD - 4, 60], [-RD - 4, 61], [-RD - 4, 62]]) set(x, 0, z, 'slabWood');
  // planters on the corners
  for (const qx of [-1, 1]) for (const qz of [-1, 1]) for (const [a, b] of [[RD + 3, RD + 3], [RD + 1, RD + 8], [RD + 8, RD + 1]]) {
    const x = qx > 0 ? a : -a - 2, z = qz > 0 ? b : -b - 2;
    for (let i = 0; i < 2; i++) for (let k = 0; k < 2; k++) { set(x + i, 0, z + k, 'stone'); set(x + i, 1, z + k, pick(['lime', 'cherry', 'peony'])); }
  }
  // cars waiting at the red lights (they let everyone cross), four wide, eight long, three high: dark wheels, a glass cab, lamps front and back
  function car(x0, z0, fwd, body) {            // x0, z0: the block at its back left corner (seen from behind); fwd: the way it faces
    const across = [-fwd[2], 0, fwd[0]], B = (i, j) => [x0 + across[0] * i + fwd[0] * j, z0 + across[2] * i + fwd[2] * j];
    for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) {
      const [x, z] = B(i, j), wheel = (j === 1 || j === 2 || j === 5 || j === 6) && (i === 0 || i === 3);
      set(x, 0, z, wheel ? 'concrete' : 'plaster', wheel ? C.charcoal : body);
      set(x, 1, z, j === 7 && (i === 0 || i === 3) ? 'bulb' : j === 0 && (i === 0 || i === 3) ? 'lampPink' : 'plaster', body);
      if (j >= 2 && j <= 5) set(x, 2, z, i === 0 || i === 3 || j === 2 || j === 5 ? 'glass' : 'wool', body);
    }
  }
  car(-5, RD + 16, [0, 0, -1], C.rose); car(-10, RD + 20, [0, 0, -1], C.mint);
  car(4, -RD - 17, [0, 0, 1], C.butter); car(RD + 16, 4, [-1, 0, 0], C.sky); car(-RD - 17, -5, [1, 0, 0], C.lilac);

  // her play area: the floor round the middle is flat and empty (measured, so it stays true)
  let near = 99;
  for (let z = -40; z < 40; z++) for (let x = -40; x < 40; x++) for (let y = 0; y < 6; y++) if (get(x, y, z)) near = Math.min(near, Math.hypot(Math.max(Math.abs(x + 0.5) - 0.5, 0), Math.max(Math.abs(z + 0.5) - 0.5, 0)));
  const PLAY = Math.floor(near - 1);           // in blocks

  /* ================= the mesher: only faces between a block and air (or a see-through block), merged greedily ================= */
  const NT = TYPES.length, FULL = new Uint8Array(NT), SEE = new Uint8Array(NT), SLAB = new Uint8Array(NT), MATI = new Uint8Array(NT), LAYF = new Uint8Array(NT * 6);
  TYPES.forEach((t, i) => { if (!t) return; FULL[i] = t.full ? 1 : 0; SEE[i] = t.see ? 1 : 0; SLAB[i] = t.slab ? 1 : 0; MATI[i] = t.mat; for (let f = 0; f < 6; f++) LAYF[i * 6 + f] = t.faces[f]; });
  const COLS = PAL.map(h => { const u = unGrade(h), c = new THREE.Color().setRGB(u[0], u[1], u[2], THREE.SRGBColorSpace); return [c.r, c.g, c.b]; });   // stored un-graded, like the kit
  class Geo {
    constructor() { this.P = []; this.N = []; this.C = []; this.U = []; this.LY = []; this.E = []; this.TA = []; this.BI = []; this.AN = []; this.I = []; this.n = 0; }
    v(p, n, c, u, v, ly, e, t, b, an) { this.P.push(p[0], p[1], p[2]); this.N.push(n[0], n[1], n[2]); this.C.push(c[0], c[1], c[2]); this.U.push(u, v); this.LY.push(ly); this.E.push(e[0], e[1], e[2], e[3]); this.TA.push(t[0], t[1], t[2]); this.BI.push(b[0], b[1], b[2]); this.AN.push(an[0], an[1], an[2], an[3]); this.n++; }
  }
  const GEO = [0, 1, 2].map(() => new Geo());
  const EW = 0.13, AXV = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], NOANIM = [0, 1, 0, 0];
  // per face direction: the axis it looks along, the two axes across it, which way its picture runs (su, sv) and its winding
  const FA = [{ A: 0, s: 1, a1: 2, a2: 1, su: -1, sv: 1, rev: true }, { A: 0, s: -1, a1: 2, a2: 1, su: 1, sv: 1, rev: false }, { A: 1, s: 1, a1: 0, a2: 2, su: 1, sv: -1, rev: true },
    { A: 1, s: -1, a1: 0, a2: 2, su: 1, sv: 1, rev: false }, { A: 2, s: 1, a1: 0, a2: 1, su: 1, sv: 1, rev: false }, { A: 2, s: -1, a1: 0, a2: 1, su: -1, sv: 1, rev: true }];
  // a face can be seen only if some camera place is in front of its plane
  const visible = (F, p) => F.A === 1 ? (F.s > 0 ? VIEW.c[1] + VIEW.r > p : p > 0.01) : (F.s > 0 ? VIEW.c[F.A] + VIEW.r > p : VIEW.c[F.A] - VIEW.r < p);
  let QUADS = 0;
  function emit(f, p, a1lo, a1hi, a2lo, a2hi, mat, layer, col, pic, bits) {
    const F = FA[f], g = GEO[mat], n = DIRN[f], c = COLS[col], base = g.n;
    const w1 = Math.min(EW, (a1hi - a1lo) * 0.3), w2 = Math.min(EW, (a2hi - a2lo) * 0.3);
    const corners = F.rev ? [[a1lo, a2lo], [a1lo, a2hi], [a1hi, a2hi], [a1hi, a2lo]] : [[a1lo, a2lo], [a1hi, a2lo], [a1hi, a2hi], [a1lo, a2hi]];
    for (const [q1, q2] of corners) {
      const pos = [0, 0, 0]; pos[F.A] = p * BS; pos[F.a1] = q1 * BS; pos[F.a2] = q2 * BS;
      const u = q1 * F.su, v = q2 * F.sv;
      const e = [bits & 4 ? (q2 - a2lo) / w2 : 99, bits & 2 ? (a1hi - q1) / w1 : 99, bits & 8 ? (a2hi - q2) / w2 : 99, bits & 1 ? (q1 - a1lo) / w1 : 99];
      g.v(pos, n, c, u, v, layer, e, AXV[F.a1], AXV[F.a2], NOANIM);
    }
    g.I.push(base, base + 1, base + 2, base, base + 2, base + 3); QUADS++;
  }
  {
    const lo = [X0, Y0, Z0], dim = [NX, NY, NZ], ST = [SX, SY, SZ];
    let maxM = 0; for (const F of FA) maxM = Math.max(maxM, dim[F.a1] * dim[F.a2]);
    const KEY = new Float64Array(maxM), BIT = new Uint8Array(maxM);
    for (let f = 0; f < 6; f++) {
      const F = FA[f], A = F.A, s = F.s, n1 = dim[F.a1], n2 = dim[F.a2], st1 = ST[F.a1], st2 = ST[F.a2], stA = ST[A];
      for (let c = 0; c < dim[A]; c++) {
        const p = lo[A] + c + (s > 0 ? 1 : 0);
        if (!visible(F, p)) continue;
        const edgeOut = s > 0 ? c === dim[A] - 1 : c === 0;
        let any = false;
        for (let j = 0; j < n2; j++) for (let i = 0; i < n1; i++) {
          const m = j * n1 + i; KEY[m] = -1;
          const id0 = c * stA + i * st1 + j * st2, b = G_ID[id0];
          if (!b || SLAB[b]) continue;
          const nb = edgeOut ? 0 : G_ID[id0 + s * stA];
          if (SEE[b]) { if (nb) continue; } else if (FULL[nb]) continue;   // see-through blocks show only toward air
          const mat = MATI[b], layer = LAYF[b * 6 + f], col = G_COL[id0]; let bits = 0;
          if (mat === MAT.solid) {        // an edge is soft where the surface turns a corner (the block beside it in the face's plane is not solid)
            const t1lo = i > 0 ? G_ID[id0 - st1] : 0, t1hi = i < n1 - 1 ? G_ID[id0 + st1] : 0, t2lo = j > 0 ? G_ID[id0 - st2] : 0, t2hi = j < n2 - 1 ? G_ID[id0 + st2] : 0;
            bits = (FULL[t1lo] ? 0 : 1) | (FULL[t1hi] ? 0 : 2) | (FULL[t2lo] ? 0 : 4) | (FULL[t2hi] ? 0 : 8);
          }
          KEY[m] = mat * 1e8 + layer * 1e5 + col; BIT[m] = bits; any = true;
        }
        if (!any) continue;
        for (let j = 0; j < n2; j++) for (let i = 0; i < n1;) {
          const m = j * n1 + i, k = KEY[m];
          if (k < 0) { i++; continue; }
          const b0 = BIT[m], tb = b0 & 12, left = b0 & 1;
          let w = 1; while (i + w < n1 && KEY[m + w] === k && (BIT[m + w] & 12) === tb) w++;
          const right = BIT[m + w - 1] & 2;
          let h = 1;
          grow: while (j + h < n2) {
            const r = m + h * n1, tb2 = BIT[r] & 12;
            for (let q = 0; q < w; q++) if (KEY[r + q] !== k || (BIT[r + q] & 12) !== tb2) break grow;
            if ((BIT[r] & 1) !== left || (BIT[r + w - 1] & 2) !== right) break;
            h++;
          }
          const top = BIT[m + (h - 1) * n1] & 8, bottom = b0 & 4;
          for (let hh = 0; hh < h; hh++) for (let q = 0; q < w; q++) KEY[m + hh * n1 + q] = -1;
          const mat = Math.floor(k / 1e8), rest = k - mat * 1e8;
          emit(f, p, lo[F.a1] + i, lo[F.a1] + i + w, lo[F.a2] + j, lo[F.a2] + j + h, mat, Math.floor(rest / 1e5), rest % 1e5, -1, left | right | bottom | top);
          i += w;
        }
      }
    }
    // the half-height blocks (awnings, roofs, benches): each face on its own
    for (const [x, y, z] of SLABS) {
      const i0 = idx(x, y, z), b = G_ID[i0]; if (!SLAB[b]) continue;
      const q0 = [x, y, z], q1 = [x + 1, y + 0.5, z + 1];
      for (let f = 0; f < 6; f++) {
        const F = FA[f], d = DIRN[f], nb = get(x + d[0], y + d[1], z + d[2]);
        if (f === 3 ? FULL[nb] : f !== 2 && (FULL[nb] || SLAB[nb])) continue;
        const p = F.s > 0 ? q1[F.A] : q0[F.A];
        if (!visible(F, p)) continue;
        const open = (dx, dy, dz) => { const t = get(x + dx, y + dy, z + dz); return !(FULL[t] || SLAB[t]); };
        const v1 = AXV[F.a1], v2 = AXV[F.a2];
        let bits = (open(-v1[0], -v1[1], -v1[2]) ? 1 : 0) | (open(v1[0], v1[1], v1[2]) ? 2 : 0);
        bits |= F.a2 === 1 ? (FULL[get(x, y - 1, z)] ? 0 : 4) | 8 : (open(-v2[0], 0, -v2[2]) ? 4 : 0) | (open(v2[0], 0, v2[2]) ? 8 : 0);
        emit(f, p, q0[F.a1], q1[F.a1], q0[F.a2], q1[F.a2], MATI[b], LAYF[b * 6 + f], G_COL[i0], -1, bits);
      }
    }
  }

  /* ================= materials ================= */
  const SUNV = new THREE.Vector3(...SUN).normalize();
  const GRADE_GLSL = `vec3 grade(vec3 c){
  float l = dot(c, vec3(0.299, 0.587, 0.114)), s = max(c.r, max(c.g, c.b)) - min(c.r, min(c.g, c.b));
  c = (c - l) * (${(GRADE.con * GRADE.sat * (1 + GRADE.vib)).toFixed(6)} - ${(GRADE.con * GRADE.sat * GRADE.vib * GRADE.sat).toFixed(6)} * s) + (l * ${GRADE.con.toFixed(4)} + ${(0.5 - 0.5 * GRADE.con).toFixed(4)});
  return min(pow(clamp(c, 0.0, 1.0), vec3(${GRADE.lift.toFixed(3)})) * (1.0 + l * vec3(${GRADE.warm.toFixed(4)}, ${(GRADE.warm * 0.4).toFixed(4)}, ${(-GRADE.warm * 0.6).toFixed(4)})), 1.0); }`;
  // the kit's SHINE: near an open edge the normal bends out over the edge, so the edge catches the sun (never darker), with a little sheen and glint
  const SHINE_GLSL = `vec3 shine(vec3 c){
  vec4 t = clamp(1.0 - vEdge, 0.0, 1.0); t *= t;
  float e = max(max(t.x, t.y), max(t.z, t.w));
  if (e <= 0.0) return c;
  vec3 N = normalize(vNrmW), T = normalize(vTanW), B = normalize(vBitW);
  vec3 n = normalize(N + (T * (t.y - t.w) + B * (t.z - t.x)) * 1.5);
  vec3 L = normalize(uSunW), V = normalize(cameraPosition - vPosW), H = normalize(L + V);
  float k = max(max(dot(n, L), 0.0) - max(dot(N, L), 0.0), 0.0) * 0.55;
  float spec = pow(max(dot(n, H), 0.0), 70.0) * 0.25 * e;
  float fres = pow(1.0 - max(dot(n, V), 0.0), 5.0) * 0.05 * e;
  return c * (1.0 + k + e * 0.06) + vec3(1.0, 0.9, 0.78) * spec + vec3(fres); }`;
  const SAMPLE = 'textureGrad(uArr, vec3(fract(vTUv), floor(vLayer + 0.5)), dFdx(vTUv), dFdy(vTUv))';
  const VTX_ATTR = 'attribute vec2 aUv; attribute float aLayer; attribute vec4 aEdge; attribute vec3 aTan; attribute vec3 aBit; varying vec2 vTUv; varying float vLayer; varying vec4 vEdge; varying vec3 vTanW; varying vec3 vBitW; varying vec3 vNrmW; varying vec3 vPosW;';
  const VTX_SET = 'vTUv = aUv; vLayer = aLayer; vEdge = aEdge; vTanW = mat3(modelMatrix) * aTan; vBitW = mat3(modelMatrix) * aBit; vNrmW = mat3(modelMatrix) * normal; vPosW = (modelMatrix * vec4(transformed, 1.0)).xyz;';
  const FRG_DECL = 'uniform highp sampler2DArray uArr; uniform vec3 uSunW; varying vec2 vTUv; varying float vLayer; varying vec4 vEdge; varying vec3 vTanW; varying vec3 vBitW; varying vec3 vNrmW; varying vec3 vPosW;';
  function blockMat(params, key) {
    const m = own(new THREE.MeshLambertMaterial(Object.assign({ vertexColors: true }, params)));
    m.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, { uArr: { value: ARR }, uSunW: { value: SUNV } });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + VTX_ATTR).replace('#include <fog_vertex>', '#include <fog_vertex>\n  ' + VTX_SET);
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\n' + FRG_DECL + '\n' + GRADE_GLSL + '\n' + SHINE_GLSL)
        .replace('#include <map_fragment>', 'diffuseColor *= ' + SAMPLE + ';')
        .replace('#include <opaque_fragment>', 'outgoingLight = shine(outgoingLight);\n#include <opaque_fragment>')
        .replace('#include <colorspace_fragment>', '#include <colorspace_fragment>\n  gl_FragColor.rgb = grade(gl_FragColor.rgb);');
    };
    m.customProgramCacheKey = () => 'grug-city-vox-' + key;
    return m;
  }
  const glowMat = own(new THREE.MeshBasicMaterial({ vertexColors: true }));
  glowMat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, { uArr: { value: ARR }, uSunW: { value: SUNV } });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + VTX_ATTR).replace('#include <fog_vertex>', '#include <fog_vertex>\n  ' + VTX_SET);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + FRG_DECL + '\n' + GRADE_GLSL).replace('#include <map_fragment>', 'diffuseColor *= ' + SAMPLE + ';')
      .replace('#include <colorspace_fragment>', '#include <colorspace_fragment>\n  gl_FragColor.rgb = grade(gl_FragColor.rgb);');
  };
  glowMat.customProgramCacheKey = () => 'grug-city-vox-glow';
  const MATS = [blockMat({}, 'solid'), blockMat({ alphaTest: 0.5 }, 'cut'), glowMat];
  const NAMES = ['blocks', 'glass-and-leaves', 'lamps'];
  let TRIS = 0;
  GEO.forEach((g, k) => {
    if (!g.n) return;
    const geo = own(new THREE.BufferGeometry());
    geo.setAttribute('position', new THREE.Float32BufferAttribute(g.P, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(g.N, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(g.C, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(g.U, 2)); geo.setAttribute('aUv', geo.getAttribute('uv'));
    geo.setAttribute('aLayer', new THREE.Float32BufferAttribute(g.LY, 1)); geo.setAttribute('aEdge', new THREE.Float32BufferAttribute(g.E, 4));
    geo.setAttribute('aTan', new THREE.Float32BufferAttribute(g.TA, 3)); geo.setAttribute('aBit', new THREE.Float32BufferAttribute(g.BI, 3)); geo.setAttribute('aAnim', new THREE.Float32BufferAttribute(g.AN, 4));
    geo.setIndex(g.n > 65535 ? new THREE.Uint32BufferAttribute(g.I, 1) : new THREE.Uint16BufferAttribute(g.I, 1));
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, MATS[k]); mesh.name = 'city-' + NAMES[k]; mesh.matrixAutoUpdate = false; mesh.receiveShadow = k !== 2;
    group.add(mesh); TRIS += g.I.length / 3;
  });

  /* ================= the sky: the kit's sunset picture, turned so its sun is where the light comes from ================= */
  // the picture exactly as the kit has it, only turned (its columns moved round) so its sun is where the light comes from
  const skc = document.createElement('canvas'); skc.width = 2048; skc.height = 1024; const sg = skc.getContext('2d');
  const sunU = Math.atan2(SUNV.z, SUNV.x) / (2 * PI) + 0.5, rot = ((0.915 - sunU) % 1 + 1) % 1;
  sg.fillStyle = FOG; sg.fillRect(0, 0, skc.width, skc.height);
  const sky = own(new THREE.CanvasTexture(skc)); sky.mapping = THREE.EquirectangularReflectionMapping; sky.colorSpace = THREE.SRGBColorSpace;
  const img = new Image(); let gone = false;
  img.onload = () => { if (gone) return; const W = skc.width, off = Math.round(rot * W); sg.drawImage(img, -off, 0); sg.drawImage(img, W - off, 0); sky.dispose(); sky.needsUpdate = true; };   // dispose drops the cube three made from the first picture
  img.src = new URL('./city/sky-sunset.webp', import.meta.url).href;

  const PLAY_M = Math.floor(PLAY * BS * 10) / 10;   // her play area, in metres
  /* ================= checks (for tests): nothing floats, her circle is clear ================= */
  function check() {
    const seen = new Uint8Array(G_ID.length), q = new Int32Array(G_ID.length); let qh = 0, qt = 0, total = 0;
    for (let z = Z0; z < Z0 + NZ; z++) for (let x = X0; x < X0 + NX; x++) { const i = idx(x, Y0, z); if (G_ID[i]) { seen[i] = 1; q[qt++] = i; } }
    while (qh < qt) {
      const i = q[qh++], x = i % NX, r = (i - x) / NX, z = r % NZ, y = (r - z) / NZ;
      for (const [dx, dy, dz, d] of [[1, 0, 0, SX], [-1, 0, 0, -SX], [0, 1, 0, SY], [0, -1, 0, -SY], [0, 0, 1, SZ], [0, 0, -1, -SZ]]) {
        const xx = x + dx, yy = y + dy, zz = z + dz; if (xx < 0 || xx >= NX || yy < 0 || yy >= NY || zz < 0 || zz >= NZ) continue;
        const j = i + d; if (!seen[j] && G_ID[j]) { seen[j] = 1; q[qt++] = j; }
      }
    }
    const loose = [];
    for (let i = 0; i < G_ID.length; i++) if (G_ID[i]) { total++; if (!seen[i] && loose.length < 20) { const x = i % NX, r = (i - x) / NX, z = r % NZ, y = (r - z) / NZ; loose.push([x + X0, y + Y0, z + Z0]); } }
    let inPlay = 0, floorOk = true;
    for (let z = -30; z < 30; z++) for (let x = -30; x < 30; x++) {
      const d = Math.hypot(Math.max(Math.abs(x + 0.5) - 0.5, 0), Math.max(Math.abs(z + 0.5) - 0.5, 0)); if (d >= PLAY) continue;
      if (!G_ID[idx(x, -1, z)] || !FULL[G_ID[idx(x, -1, z)]]) floorOk = false;
      for (let y = 0; y < NY + Y0; y++) if (G_ID[idx(x, y, z)]) inPlay++;
    }
    return { blocks: total, reached: qt, unsupported: total - qt, loose, playRadiusBlocks: PLAY, playRadiusMetres: PLAY_M, blocksAboveFloorInPlayArea: inPlay, floorFlatAndWhole: floorOk };
  }

  return {
    group,
    background: sky,
    fog: new THREE.Fog(FOG, 40, 230),
    light: { sun: { color: '#ffe1c2', intensity: 2.2, dir: SUN }, hemi: { sky: '#f2e4ff', ground: '#cbb8d4', intensity: 1.5 }, shadow: 3 },
    update() {},
    dispose() { gone = true; for (const o of owned) if (o && o.dispose) o.dispose(); },
    play: { r: PLAY_M },
    stats: { quads: QUADS, triangles: TRIS, check },
  };
}

/* the kit's own tiles, exactly as they are in grug-game-template.html's atlas (16 x 16 RGBA, base64): plaster 271, marble 232, paving 208,
   wool 64, concrete 278, bricks 7, leaves 168 and 164, planks 150, walnut 149, gold 55, sea lantern 251, glass 49, stone 1, log 20 */
const TILES = {
  plaster: '4NTJ/+DUyf/Yybz/2Mm8/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/9jJvP/Yybz/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/Yybz/2Mm8/+rbzv/g1Mn/4NTJ/9jJvP/Yybz/2Mm8/9HAs//RwLP/2Mm8/9jJvP/Yybz/2Mm8/9jJvP/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/2Mm8/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/2Mm8/9jJvP/q287/4NTJ/+DUyf/g1Mn/4NTJ/9jJvP/Yybz/2Mm8/9jJvP/g1Mn/4NTJ/+DUyf/g1Mn/2Mm8/9jJvP/q287/4NTJ/+DUyf/g1Mn/4NTJ/9jJvP/Yybz/2Mm8/+DUyf/q287/2Mm8/9jJvP/Yybz/2Mm8/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/+rbzv/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/2Mm8/9jJvP/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/2Mm8/9jJvP/g1Mn/4NTJ/+DUyf/g1Mn/0cCz/9jJvP/g1Mn/4NTJ/9jJvP/Yybz/2Mm8/+DUyf/g1Mn/4NTJ/+DUyf/Yybz/4NTJ/+DUyf/RwLP/0cCz/9jJvP/Yybz/4NTJ/+DUyf/Yybz/2Mm8/+rbzv/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/9jJvP/Yybz/4NTJ/9jJvP/RwLP/0cCz/+DUyf/g1Mn/4NTJ/9jJvP/Yybz/2Mm8/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/2Mm8/9jJvP/g1Mn/4NTJ/+DUyf/g1Mn/2Mm8/+DUyf/g1Mn/2Mm8/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/9jJvP/Yybz/4NTJ/9jJvP/Yybz/2Mm8/9jJvP/g1Mn/4NTJ/+DUyf/Yybz/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/2Mm8/9jJvP/Yybz/6tvO/+rbzv/Yybz/2Mm8/9jJvP/Yybz/2Mm8/+DUyf/g1Mn/4NTJ/9jJvP/g1Mn/4NTJ/+DUyf/g1Mn/6tvO/+DUyf/g1Mn/4NTJ/+rbzv/Yybz/2Mm8/+DUyf/g1Mn/2Mm8/9jJvP/Yybz/2Mm8/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/9jJvP/Yybz/2Mm8/9jJvP/Yybz/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/Yybz/2Mm8/+DUyf/Yybz/4NTJ/w==',
  marble: 'o5mU/8G4tv/BuLb/sqik/7KopP+jmZT/o5mU/6OZlP+jmZT/sqik/8G4tv/BuLb/sqik/8G4tv/BuLb/eGhi/6OZlP+jmZT/wbi2/8G4tv+yqKT/sqik/7KopP+yqKT/sqik/7KopP+yqKT/wbi2/8G4tv/BuLb/iX52/3BfWf+yqKT/o5mU/7KopP/BuLb/wbi2/7KopP+jmZT/o5mU/6OZlP+jmZT/sqik/7KopP+jmZT/komC/3BfWf9wX1n/o5mU/7KopP+jmZT/wbi2/6OZlP+SiYL/komC/5KJgv+SiYL/o5mU/7KopP+yqKT/sqik/6OZlP9wX1n/cF9Z/7KopP/BuLb/wbi2/6OZlP+SiYL/komC/5KJgv+jmZT/o5mU/6OZlP+jmZT/sqik/7KopP+jmZT/cF9Z/4Bya/+yqKT/wbi2/6OZlP+SiYL/komC/5KJgv+jmZT/o5mU/6OZlP+jmZT/o5mU/6OZlP+jmZT/o5mU/3BfWf+Jfnb/sqik/8G4tv+jmZT/o5mU/5KJgv+jmZT/komC/6OZlP+SiYL/o5mU/6OZlP+jmZT/o5mU/6OZlP94aGL/iX52/6OZlP/BuLb/o5mU/6OZlP+jmZT/o5mU/6OZlP+jmZT/o5mU/6OZlP+jmZT/o5mU/6OZlP+SiYL/eGhi/4l+dv+jmZT/wbi2/6OZlP+jmZT/o5mU/7KopP+jmZT/sqik/7KopP+yqKT/o5mU/6OZlP+SiYL/komC/3hoYv+Jfnb/o5mU/7KopP+jmZT/o5mU/6OZlP+jmZT/sqik/7KopP+yqKT/o5mU/6OZlP+jmZT/komC/6OZlP+Acmv/iX52/7KopP+yqKT/o5mU/7KopP+jmZT/sqik/6OZlP+yqKT/o5mU/6OZlP+jmZT/o5mU/6OZlP+Jfnb/gHJr/4l+dv+yqKT/wbi2/6OZlP+jmZT/o5mU/6OZlP+jmZT/o5mU/6OZlP+jmZT/o5mU/6OZlP+Jfnb/eGhi/3hoYv94aGL/wbi2/8G4tv+yqKT/sqik/7KopP+yqKT/o5mU/7KopP+yqKT/o5mU/6OZlP+SiYL/komC/5KJgv+Acmv/gHJr/8G4tv+jmZT/o5mU/7KopP+yqKT/sqik/7KopP+jmZT/sqik/7KopP+jmZT/o5mU/6OZlP+SiYL/gHJr/3hoYv+jmZT/cF9Z/3BfWf9wX1n/cF9Z/3BfWf94aGL/cF9Z/4l+dv94aGL/iX52/4Bya/+Acmv/gHJr/4Bya/94aGL/cF9Z/3BfWf9wX1n/cF9Z/3hoYv94aGL/eGhi/3hoYv94aGL/iX52/4Bya/+Jfnb/gHJr/3hoYv94aGL/eGhi/w==',
  paving: 'gHJr/4Bya/+Acmv/eGhi/4Bya/94aGL/gHJr/4Bya/+Acmv/iX52/1pPTP9KQkD/YlZS/4l+dv+Jfnb/gHJr/4l+dv+Jfnb/gHJr/4l+dv94aGL/gHJr/3hoYv+Acmv/iX52/3hoYv9KQkD/SkJA/3hoYv94aGL/iX52/4l+dv9iVlL/Wk9M/2JWUv9aT0z/YlZS/2JWUv9iVlL/YlZS/2JWUv9iVlL/SkJA/0pCQP94aGL/eGhi/2JWUv9aT0z/Wk9M/2JWUv9aT0z/YlZS/2JWUv9wX1n/YlZS/2JWUv9iVlL/cF9Z/0pCQP9aT0z/cF9Z/3hoYv9aT0z/Wk9M/2JWUv9iVlL/YlZS/2JWUv9wX1n/YlZS/2JWUv9iVlL/cF9Z/3BfWf9aT0z/SkJA/3BfWf94aGL/YlZS/1pPTP9iVlL/Wk9M/1pPTP9wX1n/YlZS/2JWUv9aT0z/cF9Z/3BfWf9wX1n/SkJA/1pPTP9wX1n/eGhi/2JWUv9iVlL/Wk9M/1pPTP9wX1n/YlZS/3BfWf9aT0z/cF9Z/3BfWf9wX1n/YlZS/1pPTP9aT0z/cF9Z/3hoYv9iVlL/YlZS/0pCQP9KQkD/SkJA/0pCQP9KQkD/SkJA/z03Nv89Nzb/PTc2/z03Nv89Nzb/PTc2/z03Nv9KQkD/SkJA/0pCQP+Acmv/eGhi/3hoYv94aGL/eGhi/2JWUv9aT0z/PTc2/4l+dv+Acmv/gHJr/4Bya/+Acmv/gHJr/4Bya/+Acmv/YlZS/1pPTP9iVlL/cF9Z/3BfWf9aT0z/Wk9M/z03Nv+Jfnb/iX52/3BfWf9iVlL/cF9Z/2JWUv9iVlL/Wk9M/2JWUv9iVlL/cF9Z/3BfWf9wX1n/Wk9M/1pPTP9KQkD/eGhi/4l+dv9iVlL/cF9Z/2JWUv9iVlL/YlZS/2JWUv9iVlL/Wk9M/3BfWf9iVlL/cF9Z/1pPTP9aT0z/SkJA/3hoYv94aGL/cF9Z/2JWUv9iVlL/YlZS/2JWUv9aT0z/YlZS/2JWUv9iVlL/cF9Z/2JWUv9aT0z/YlZS/0pCQP94aGL/eGhi/2JWUv9iVlL/YlZS/2JWUv9iVlL/YlZS/3BfWf9wX1n/cF9Z/3BfWf9wX1n/Wk9M/2JWUv9KQkD/YlZS/3hoYv9wX1n/cF9Z/3BfWf9wX1n/cF9Z/3BfWf9aT0z/Wk9M/1pPTP9aT0z/Wk9M/1pPTP9aT0z/PTc2/1pPTP9aT0z/Wk9M/1pPTP9aT0z/Wk9M/1pPTP9aT0z/SkJA/0pCQP9KQkD/SkJA/0pCQP89Nzb/PTc2/z03Nv89Nzb/PTc2/z03Nv89Nzb/PTc2/0pCQP9KQkD/SkJA/w==',
  fabric: 'zL6w/9XGtf/MvrD/3M66/8y+sP/VxrX/zL6w/9zOuv/czrr/3M66/8y+sP/VxrX/zL6w/9zOuv/VxrX/3M66/9XGtf/czrr/3M66/9XGtf/VxrX/3M66/9zOuv/czrr/5dfB/9XGtf/VxrX/3M66/9zOuv/VxrX/5dfB/8y+sP/MvrD/5dfB/+XXwf/VxrX/1ca1/9zOuv/czrr/5dfB/9XGtf/VxrX/1ca1/9zOuv/l18H/7eDM/+XXwf/Ctan/3M66/+XXwf/VxrX/1ca1/9XGtf/czrr/5dfB/9XGtf/czrr/5dfB/9zOuv/l18H/7eDM/+XXwf/VxrX/zL6w/9XGtf/czrr/3M66/+XXwf/l18H/3M66/9XGtf/czrr/7eDM/9zOuv/l18H/7eDM/9XGtf/VxrX/zL6w/8K1qf/czrr/3M66/9zOuv/l18H/1ca1/+XXwf/l18H/7eDM/+XXwf/l18H/5dfB/+XXwf/VxrX/zL6w/9zOuv/MvrD/zL6w/9zOuv/l18H/1ca1/+XXwf/VxrX/5dfB/+XXwf/czrr/3M66/+XXwf/VxrX/5dfB/+XXwf/czrr/wrWp/9zOuv/t4Mz/3M66/+XXwf/VxrX/1ca1/9zOuv/czrr/3M66/9zOuv/VxrX/3M66/9zOuv/l18H/7eDM/8y+sP/VxrX/5dfB/+XXwf/czrr/5dfB/+XXwf/czrr/3M66/+XXwf/czrr/3M66/9zOuv/l18H/7eDM/9XGtf/Ctan/3M66/9XGtf/l18H/5dfB/9zOuv/l18H/5dfB/+XXwf/czrr/5dfB/+XXwf/t4Mz/7eDM/9XGtf/VxrX/1ca1/8y+sP/czrr/3M66/9XGtf/czrr/7eDM/+3gzP/VxrX/5dfB/9zOuv/czrr/7eDM/+XXwf/VxrX/1ca1/8K1qf/VxrX/3M66/9XGtf/czrr/7eDM/+3gzP/t4Mz/5dfB/9zOuv/czrr/3M66/+XXwf/l18H/5dfB/+XXwf/MvrD/zL6w/9XGtf/czrr/7eDM/+XXwf/czrr/5dfB/+XXwf/czrr/3M66/9XGtf/VxrX/3M66/9zOuv/l18H/wrWp/9XGtf/VxrX/5dfB/+XXwf/VxrX/3M66/+XXwf/l18H/5dfB/9XGtf/VxrX/1ca1/9zOuv/czrr/3M66/9XGtf/MvrD/3M66/9zOuv/VxrX/zL6w/9zOuv/czrr/5dfB/9XGtf/VxrX/1ca1/+XXwf/czrr/3M66/+3gzP/Ctan/3M66/9XGtf/Ctan/zL6w/8K1qf/MvrD/wrWp/8y+sP/VxrX/3M66/8K1qf/MvrD/wrWp/8y+sP/czrr/zL6w/w==',
  concrete: 'gnd3/4J3d/96b2//em9v/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/3pvb/96b2//gnd3/4J3d/+Cd3f/gnd3/4J3d/96b2//em9v/4yCgv+Cd3f/gnd3/3pvb/96b2//em9v/3JnZ/9yZ2f/em9v/3pvb/96b2//em9v/3pvb/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/em9v/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/em9v/3pvb/+MgoL/gnd3/4J3d/+Cd3f/gnd3/3pvb/96b2//em9v/3pvb/+Cd3f/gnd3/4J3d/+Cd3f/em9v/3pvb/+MgoL/gnd3/4J3d/+Cd3f/gnd3/3pvb/96b2//em9v/4J3d/+MgoL/em9v/3pvb/96b2//em9v/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/4yCgv+Cd3f/gnd3/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/em9v/3pvb/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/em9v/3pvb/+Cd3f/gnd3/4J3d/+Cd3f/cmdn/3pvb/+Cd3f/gnd3/3pvb/96b2//em9v/4J3d/+Cd3f/gnd3/4J3d/96b2//gnd3/4J3d/9yZ2f/cmdn/3pvb/96b2//gnd3/4J3d/96b2//em9v/4yCgv+Cd3f/gnd3/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/3pvb/96b2//gnd3/3pvb/9yZ2f/cmdn/4J3d/+Cd3f/gnd3/3pvb/96b2//em9v/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/em9v/3pvb/+Cd3f/gnd3/4J3d/+Cd3f/em9v/4J3d/+Cd3f/em9v/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/3pvb/96b2//gnd3/3pvb/96b2//em9v/3pvb/+Cd3f/gnd3/4J3d/96b2//gnd3/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/em9v/3pvb/96b2//jIKC/4yCgv96b2//em9v/3pvb/96b2//em9v/4J3d/+Cd3f/gnd3/3pvb/+Cd3f/gnd3/4J3d/+Cd3f/jIKC/4J3d/+Cd3f/gnd3/4yCgv96b2//em9v/4J3d/+Cd3f/em9v/3pvb/96b2//em9v/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/3pvb/96b2//em9v/3pvb/96b2//gnd3/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/4J3d/96b2//em9v/4J3d/96b2//gnd3/w==',
  brick: 'kUc4/5FHOP9/PzX/hW9l/5FHOP+gTT3/oE09/5FHOP+RRzj/fz81/4VvZf9/PzX/oE09/6BNPf+gTT3/oE09/5FHOP9/PzX/fz81/4VvZf9/PzX/oE09/5FHOP+gTT3/kUc4/38/Nf+Fb2X/fz81/38/Nf+gTT3/kUc4/5FHOP9/PzX/fz81/202Mf+Fb2X/fz81/38/Nf9/PzX/bTYx/202Mf9tNjH/l4N2/38/Nf9/PzX/fz81/202Mf9tNjH/hW9l/6KPgv+ij4L/oo+C/6KPgv+Xg3b/l4N2/5eDdv+Xg3b/oo+C/6KPgv+ij4L/oo+C/4VvZf+Fb2X/hW9l/6BNPf+RRzj/kUc4/38/Nf+Fb2X/kUc4/38/Nf+Fb2X/kUc4/6BNPf+gTT3/oE09/6BNPf+RRzj/hW9l/5FHOP+RRzj/kUc4/38/Nf9tNjH/hW9l/5FHOP+RRzj/hW9l/38/Nf+RRzj/oE09/6BNPf+RRzj/bTYx/4VvZf9/PzX/fz81/38/Nf9/PzX/bTYx/5eDdv9/PzX/fz81/4VvZf9/PzX/fz81/38/Nf9/PzX/bTYx/202Mf+Xg3b/fz81/5eDdv+Xg3b/l4N2/6KPgv+ij4L/l4N2/5eDdv+Xg3b/oo+C/6KPgv+Fb2X/hW9l/4VvZf+ij4L/oo+C/6KPgv+RRzj/kUc4/4VvZf9/PzX/oE09/6BNPf+gTT3/oE09/5FHOP+RRzj/bTYx/4VvZf+RRzj/oE09/6BNPf+RRzj/kUc4/38/Nf+Fb2X/fz81/38/Nf+RRzj/oE09/6BNPf+RRzj/bTYx/202Mf+Fb2X/fz81/6BNPf+RRzj/oE09/38/Nf9/PzX/hW9l/38/Nf9/PzX/fz81/38/Nf9/PzX/fz81/202Mf9/PzX/l4N2/38/Nf9/PzX/fz81/38/Nf+ij4L/oo+C/6KPgv+ij4L/hW9l/4VvZf+Fb2X/hW9l/4VvZf+Fb2X/oo+C/6KPgv+ij4L/oo+C/4VvZf+Fb2X/kUc4/6BNPf+gTT3/kUc4/6BNPf+RRzj/bTYx/4VvZf+gTT3/kUc4/6BNPf+RRzj/kUc4/5FHOP9/PzX/hW9l/38/Nf+gTT3/kUc4/6BNPf+RRzj/bTYx/38/Nf+Fb2X/fz81/6BNPf+RRzj/kUc4/5FHOP9/PzX/fz81/4VvZf9/PzX/bTYx/202Mf9tNjH/fz81/38/Nf9/PzX/l4N2/38/Nf9/PzX/bTYx/202Mf9tNjH/fz81/38/Nf+Fb2X/oo+C/4VvZf+Fb2X/hW9l/4VvZf+ij4L/oo+C/6KPgv+ij4L/oo+C/4VvZf+Fb2X/l4N2/5eDdv+ij4L/oo+C/w==',
  leaf: 'OFw9/zhcPf8nNSz/JzUs/z1uQv89bkL/1tbWANbW1gA4XD3/OFw9/z1uQv8nNSz/OFw9/zhcPf8sQTL/LEEy/zhcPf84XD3/M044/9bW1gA9bkL/OFw9/zhcPf8sQTL/OFw9/zhcPf84XD3/M044/zhcPf84XD3/LEEy/9bW1gDW1tYAM044/zNOOP/W1tYALEEy/zhcPf84XD3/LEEy/yxBMv84XD3/PW5C/z1uQv/W1tYA1tbWADhcPf84XD3/OFw9/zhcPf8nNSz/PW5C/z1uQv8sQTL/LEEy/yxBMv8sQTL/PW5C/z1uQv8nNSz/1tbWACxBMv84XD3/OFw9/zhcPf84XD3/LEEy/z1uQv89bkL/OFw9/yxBMv84XD3/OFw9/9bW1gAnNSz/PW5C/z1uQv89bkL/LEEy/zhcPf8zTjj/1tbWACxBMv8sQTL/OFw9/zhcPf8zTjj/OFw9/zhcPf/W1tYAOFw9/zhcPf89bkL/PW5C/yxBMv8zTjj/1tbWANbW1gDW1tYAOFw9/zhcPf84XD3/M044/zNOOP8sQTL/LEEy/zhcPf84XD3/OFw9/9bW1gAsQTL/JzUs/zhcPf84XD3/1tbWADhcPf84XD3/1tbWADNOOP84XD3/LEEy/yxBMv8zTjj/M044/9bW1gDW1tYAJzUs/yc1LP84XD3/OFw9/yc1LP8nNSz/1tbWANbW1gAnNSz/JzUs/z1uQv89bkL/LEEy/yc1LP/W1tYAPW5C/z1uQv8sQTL/LEEy/z1uQv89bkL/JzUs/zhcPf89bkL/PW5C/yc1LP89bkL/OFw9/zhcPf8nNSz/OFw9/zhcPf89bkL/LEEy/zhcPf84XD3/PW5C/zNOOP84XD3/PW5C/z1uQv/W1tYAOFw9/zhcPf84XD3/LEEy/zhcPf84XD3/LEEy/yxBMv84XD3/OFw9/yxBMv8zTjj/OFw9/zhcPf/W1tYA1tbWANbW1gAzTjj/M044/yxBMv8sQTL/M044/zNOOP/W1tYA1tbWANbW1gAsQTL/M044/zNOOP8sQTL/OFw9/z1uQv89bkL/1tbWANbW1gAnNSz/OFw9/zhcPf84XD3/1tbWANbW1gA4XD3/OFw9/yxBMv8sQTL/OFw9/zhcPf89bkL/PW5C/9bW1gAnNSz/PW5C/z1uQv89bkL/OFw9/zhcPf8nNSz/OFw9/zhcPf84XD3/LEEy/zhcPf84XD3/PW5C/9bW1gDW1tYA1tbWAD1uQv89bkL/1tbWADhcPf84XD3/JzUs/yxBMv8zTjj/M044/yc1LP/W1tYA1tbWANbW1gDW1tYAOFw9/z1uQv8nNSz/JzUs/9bW1gDW1tYAJzUs/w==',
  leafLime: 'R2VS/////wD///8AVoBj/////wBWgGP/R2VS/1aAY/9WgGP/VoBj/1aAY/////8A////AFaAY/9WgGP/VoBj/1aAY/9WgGP/VoBj/////wD///8A////ADpSQ/9WgGP/////AP///wBWgGP/VoBj/1aAY/9WgGP/aJp1/1aAY/9omnX/aJp1/1aAY/9WgGP/VoBj/1aAY/9WgGP/OlJD/1aAY/9WgGP/////AFaAY/9WgGP/aJp1/2iadf////8AaJp1/2iadf////8AaJp1/1aAY/9WgGP/VoBj/0dlUv9WgGP/VoBj/2iadf9WgGP/////AGiadf86UkP/////AP///wD///8A////AGiadf////8AVoBj/0dlUv9HZVL/VoBj/////wBomnX/R2VS/////wD///8AOlJD/0dlUv9WgGP/VoBj/1aAY/////8A////AP///wBHZVL/R2VS/0dlUv////8A////ADpSQ/9WgGP/VoBj/0dlUv9HZVL/VoBj/1aAY/9WgGP/VoBj/2iadf////8AOlJD/0dlUv9WgGP/VoBj/zpSQ/9WgGP/VoBj/1aAY/9WgGP/R2VS/////wBomnX/VoBj/2iadf9omnX/VoBj/zpSQ/9WgGP/VoBj/1aAY/9HZVL/aJp1/2iadf9WgGP/VoBj/1aAY/////8AaJp1/0dlUv9omnX/////AFaAY/////8AaJp1/1aAY/9omnX/R2VS/2iadf9omnX/////AGiadf9omnX/////AP///wBHZVL/R2VS/////wD///8A////AGiadf////8AaJp1/zpSQ/86UkP/////AP///wBomnX/////AFaAY/9WgGP/R2VS/1aAY/9WgGP/VoBj/////wD///8A////AFaAY/9WgGP/VoBj/1aAY/////8A////AP///wBWgGP/VoBj/zpSQ/9WgGP/aJp1/1aAY/9WgGP/////AFaAY/9WgGP/VoBj/2iadf9WgGP/VoBj/zpSQ/86UkP/VoBj/zpSQ/86UkP/////AGiadf////8AVoBj/0dlUv9omnX/aJp1/1aAY/9omnX/aJp1/1aAY/9WgGP/VoBj/0dlUv9WgGP/VoBj/////wD///8A////AEdlUv9HZVL/aJp1/2iadf////8A////AGiadf86UkP/VoBj/1aAY/9HZVL/VoBj/2iadf9WgGP/VoBj/1aAY/86UkP/////AP///wA6UkP/VoBj/1aAY/////8AOlJD/0dlUv9WgGP/R2VS/////wBomnX/aJp1/1aAY/9omnX/OlJD/1aAY/9WgGP/VoBj/1aAY/9WgGP/////AP///wBHZVL/R2VS/w==',
  plank: 'emVW/2BPRv+gg2j/rY9u/62Pbv+tj27/rY9u/62Pbv+tj27/oINo/6CDaP+gg2j/rY9u/62Pbv9wXFD/oINo/3plVv9wXFD/k3lk/5N5ZP+TeWT/k3lk/4dvXv+Hb17/h29e/4dvXv+TeWT/k3lk/4dvXv+Hb17/cFxQ/62Pbv+TeWT/YE9G/5N5ZP+TeWT/oINo/6CDaP+gg2j/oINo/6CDaP+gg2j/oINo/5N5ZP+TeWT/k3lk/2BPRv+tj27/k3lk/2BPRv9gT0b/cFxQ/3BcUP9gT0b/YE9G/2BPRv9gT0b/YE9G/3BcUP9wXFD/YE9G/2BPRv9gT0b/rY9u/5N5ZP9gT0b/rY9u/62Pbv+tj27/rY9u/62Pbv+gg2j/oINo/62Pbv+gg2j/oINo/62Pbv+tj27/cFxQ/62Pbv+Hb17/cFxQ/4dvXv+TeWT/k3lk/5N5ZP+Hb17/emVW/3plVv96ZVb/h29e/5N5ZP+TeWT/k3lk/3BcUP+tj27/emVW/3BcUP96ZVb/emVW/5N5ZP+gg2j/rY9u/62Pbv+tj27/rY9u/62Pbv+tj27/oINo/4dvXv9gT0b/oINo/3plVv9gT0b/YE9G/3BcUP9wXFD/cFxQ/2BPRv9gT0b/cFxQ/3BcUP9gT0b/YE9G/2BPRv9gT0b/YE9G/6CDaP96ZVb/cFxQ/4dvXv+Hb17/h29e/4dvXv+TeWT/k3lk/4dvXv+Hb17/h29e/4dvXv+Hb17/emVW/2BPRv+tj27/h29e/2BPRv+TeWT/oINo/6CDaP+tj27/rY9u/62Pbv+tj27/rY9u/62Pbv+tj27/oINo/6CDaP9wXFD/rY9u/4dvXv9gT0b/h29e/4dvXv+TeWT/k3lk/5N5ZP+TeWT/k3lk/4dvXv+Hb17/k3lk/5N5ZP+TeWT/cFxQ/6CDaP+TeWT/YE9G/2BPRv9gT0b/YE9G/2BPRv9gT0b/cFxQ/3BcUP9wXFD/YE9G/2BPRv9gT0b/cFxQ/2BPRv+gg2j/k3lk/2BPRv+gg2j/rY9u/62Pbv+tj27/rY9u/62Pbv+gg2j/oINo/62Pbv+tj27/rY9u/6CDaP9gT0b/rY9u/5N5ZP9wXFD/k3lk/5N5ZP+TeWT/h29e/3plVv96ZVb/emVW/4dvXv+Hb17/k3lk/5N5ZP+TeWT/cFxQ/62Pbv+TeWT/cFxQ/5N5ZP+Hb17/emVW/3plVv+Hb17/k3lk/5N5ZP+TeWT/k3lk/5N5ZP+Hb17/emVW/2BPRv+gg2j/h29e/2BPRv9gT0b/YE9G/2BPRv9wXFD/cFxQ/3BcUP9wXFD/cFxQ/3BcUP9wXFD/YE9G/2BPRv9gT0b/oINo/w==',
  walnut: 'WUEx/1lBMf9jSDT/Y0g0/2tMNv9rTDb/a0w2/2tMNv9rTDb/a0w2/2tMNv9rTDb/a0w2/2NINP9jSDT/Y0g0/1lBMf9UPjD/VD4w/1Q+MP9UPjD/VD4w/1Q+MP9ZQTH/WUEx/1Q+MP9UPjD/VD4w/1Q+MP9UPjD/VD4w/1Q+MP9ZQTH/Y0g0/2NINP9rTDb/a0w2/2tMNv9rTDb/a0w2/2tMNv9rTDb/a0w2/2NINP9ZQTH/Y0g0/2NINP9jSDT/RDMq/0QzKv9MOC3/TDgt/1lBMf9MOC3/TDgt/1lBMf9jSDT/Y0g0/1lBMf9MOC3/TDgt/0QzKv9EMyr/RDMq/2NINP9ZQTH/WUEx/2NINP9jSDT/Y0g0/2tMNv9rTDb/a0w2/2tMNv9rTDb/a0w2/2tMNv9jSDT/Y0g0/2NINP9UPjD/VD4w/0w4Lf9MOC3/TDgt/0QzKv9EMyr/RDMq/0QzKv9MOC3/TDgt/0w4Lf9UPjD/VD4w/1Q+MP9ZQTH/VD4w/1Q+MP9UPjD/VD4w/1lBMf9ZQTH/WUEx/1lBMf9ZQTH/WUEx/1Q+MP9UPjD/VD4w/1lBMf9ZQTH/WUEx/z8vKP8/Lyj/Py8o/zgqJf84KiX/Py8o/z8vKP8/Lyj/OCol/zgqJf84KiX/OCol/zgqJf84KiX/OCol/z8vKP9MOC3/TDgt/0w4Lf9EMyr/RDMq/0QzKv9EMyr/RDMq/0QzKv9MOC3/TDgt/0w4Lf9MOC3/TDgt/0w4Lf9MOC3/a0w2/2tMNv9jSDT/Y0g0/1lBMf9ZQTH/TDgt/1lBMf9jSDT/Y0g0/2tMNv9rTDb/a0w2/2tMNv9rTDb/a0w2/1Q+MP9MOC3/TDgt/0w4Lf9ZQTH/Y0g0/0w4Lf9UPjD/VD4w/1lBMf9ZQTH/TDgt/0w4Lf9MOC3/TDgt/1Q+MP9ZQTH/WUEx/1lBMf9UPjD/VD4w/2NINP9UPjD/VD4w/1Q+MP9UPjD/VD4w/1Q+MP9UPjD/VD4w/1Q+MP9UPjD/Y0g0/2NINP9jSDT/Y0g0/2NINP9jSDT/WUEx/2NINP9jSDT/Y0g0/2NINP9jSDT/Y0g0/2NINP9jSDT/Y0g0/0w4Lf9MOC3/TDgt/0w4Lf9MOC3/WUEx/1Q+MP9UPjD/VD4w/1Q+MP9ZQTH/WUEx/1lBMf9MOC3/TDgt/0w4Lf9ZQTH/WUEx/1Q+MP9UPjD/VD4w/1Q+MP9MOC3/WUEx/1lBMf9UPjD/VD4w/1Q+MP9UPjD/VD4w/1Q+MP9UPjD/Py8o/z8vKP8/Lyj/OCol/zgqJf84KiX/OCol/zgqJf84KiX/OCol/zgqJf8/Lyj/Py8o/z8vKP8/Lyj/Py8o/w==',
  gold: '989M//fPTP/ltTD/5bUw/+W1MP/ltTD/5bUw/+W1MP/ltTD/5bUw/+W1MP/ltTD/5bUw/+W1MP/ltTD/vIIr/690K//3z0z/989M//fPTP/3z0z/989M//fPTP/3z0z/5bUw//fPTP/3z0z/989M//fPTP/3z0z/5bUw/6BnK/+vdCv/vIIr/7yCK//Olif/zpYn/+W1MP/Olif/zpYn/7yCK/+8giv/5bUw/+W1MP+8giv/vIIr/7yCK/+gZyv/oGcr/7yCK/+8giv/vIIr/86WJ//ltTD/5bUw/86WJ//Olif/vIIr/7yCK//ltTD/5bUw/7yCK/+8giv/r3Qr/6BnK/+vdCv/jlgp/45YKf+OWCn/jlgp/45YKf+OWCn/jlgp/45YKf+OWCn/jlgp/6BnK/+gZyv/oGcr/690K/+vdCv/jlgp/45YKf+OWCn/jlgp/6BnK/+gZyv/oGcr/6BnK/+gZyv/r3Qr/690K/+vdCv/r3Qr/690K/+vdCv/vIIr/+W1MP/ltTD/989M//fPTP/3z0z/5bUw/7yCK/+8giv/989M//fPTP/ltTD/5bUw/+W1MP/ltTD/vIIr/6BnK/+8giv/zpYn/86WJ//Olif/vIIr/7yCK/+vdCv/vIIr/86WJ//Olif/zpYn/7yCK/+8giv/vIIr/6BnK/+gZyv/vIIr/7yCK//Olif/zpYn/86WJ/+8giv/r3Qr/690K/+8giv/zpYn/86WJ//Olif/zpYn/7yCK/+gZyv/oGcr/45YKf+OWCn/jlgp/6BnK/+gZyv/oGcr/6BnK/+gZyv/jlgp/45YKf+OWCn/oGcr/6BnK/+gZyv/oGcr//fPTP/3z0z/5bUw/+W1MP/ltTD/zpYn/86WJ//Olif/zpYn/86WJ//Olif/zpYn/86WJ//ltTD/5bUw/+W1MP+8giv/989M//fPTP/3z0z/989M//fPTP/3z0z/989M//fPTP/3z0z/989M/+W1MP/ltTD/5bUw/+W1MP+8giv/oGcr/7yCK/+8giv/5bUw/+W1MP/Olif/zpYn/7yCK/+8giv/zpYn/86WJ//Olif/zpYn/7yCK/+8giv/oGcr/6BnK/+8giv/vIIr/7yCK//ltTD/5bUw/86WJ//Olif/vIIr/7yCK/+8giv/zpYn/86WJ//Olif/vIIr/6BnK/+vdCv/jlgp/45YKf+OWCn/jlgp/45YKf+OWCn/jlgp/6BnK/+gZyv/oGcr/6BnK/+OWCn/jlgp/45YKf+vdCv/jlgp/45YKf+gZyv/oGcr/690K/+vdCv/r3Qr/690K/+vdCv/r3Qr/690K/+vdCv/r3Qr/6BnK/+OWCn/jlgp/w==',
  lamp: 'WGdt/2F5ef9heXn/WGdt/1hnbf9RWmD/R0xU/0dMVP9HTFT/UVpg/1hnbf9YZ23/WGdt/2F5ef9heXn/WGdt/1hnbf+qwrj/YXl5/1FaYP+JmZP/iZmT/4mZk/9RWmD/UVpg/5qtpv+JmZP/iZmT/1FaYP9heXn/qsK4/1FaYP9YZ23/UVpg/0dMVP+JmZP/mq2m/6rCuP/D2tD/bI6J/2F5ef+arab/mq2m/4mZk/+JmZP/R0xU/1hnbf9RWmD/WGdt/1FaYP+JmZP/mq2m/8Pa0P/f9en/3/Xp/2yOif9sjon/w9rQ/5qtpv+arab/iZmT/4mZk/9RWmD/UVpg/1FaYP+JmZP/iZmT/8Pa0P/D2tD/3/Xp/9/16f+qwrj/qsK4/8Pa0P+arab/qsK4/5qtpv+JmZP/iZmT/1FaYP9RWmD/iZmT/5qtpv/D2tD/w9rQ/8Pa0P/D2tD/qsK4/6rCuP+qwrj/mq2m/6rCuP+qwrj/iZmT/4mZk/9RWmD/R0xU/4mZk/+qwrj/w9rQ/8Pa0P/D2tD/qsK4/6rCuP/D2tD/w9rQ/5qtpv+arab/mq2m/5qtpv+JmZP/R0xU/0dMVP9RWmD/bI6J/2yOif/D2tD/qsK4/6rCuP/D2tD/w9rQ/8Pa0P+qwrj/mq2m/2yOif9sjon/UVpg/0dMVP9HTFT/UVpg/2F5ef9heXn/qsK4/6rCuP+qwrj/w9rQ/8Pa0P+qwrj/mq2m/4mZk/9heXn/YXl5/1FaYP9HTFT/UVpg/4mZk/+JmZP/mq2m/6rCuP+qwrj/mq2m/5qtpv+qwrj/qsK4/4mZk/+JmZP/iZmT/6rCuP+JmZP/R0xU/1FaYP+arab/qsK4/8Pa0P/D2tD/qsK4/5qtpv+arab/mq2m/5qtpv+arab/mq2m/8Pa0P/D2tD/iZmT/1FaYP9YZ23/iZmT/5qtpv/D2tD/w9rQ/8Pa0P+qwrj/mq2m/5qtpv+arab/qsK4/8Pa0P/D2tD/mq2m/4mZk/9YZ23/WGdt/1FaYP+arab/qsK4/8Pa0P/D2tD/qsK4/2yOif9heXn/qsK4/8Pa0P/D2tD/qsK4/4mZk/9RWmD/WGdt/1hnbf9YZ23/R0xU/4mZk/+arab/mq2m/6rCuP9heXn/YXl5/6rCuP+qwrj/iZmT/4mZk/9HTFT/WGdt/1hnbf9RWmD/mq2m/2F5ef9RWmD/iZmT/4mZk/+JmZP/UVpg/1FaYP+JmZP/iZmT/4mZk/9RWmD/YXl5/5qtpv9YZ23/UVpg/2F5ef9heXn/WGdt/1hnbf9RWmD/UVpg/0dMVP9HTFT/R0xU/1FaYP9RWmD/WGdt/2F5ef9heXn/UVpg/w==',
  glass: 'VD4w/1Q+MP9ZQTH/WUEx/1lBMf9ZQTH/WUEx/zgqJf8/Lyj/TDgt/1Q+MP9MOC3/WUEx/1lBMf9ZQTH/WUEx/1Q+MP////8A////AP///wD///8A////AP///wBUPjD/TDgt/////wD///8A////AP///wD///8A////AGNINP9UPjD/////AP///wD///8A////AP///wD///8AWUEx/1Q+MP////8A////AP///wD///8A////AP///wBrTDb/TDgt/////wD///8A////AP///wD///8A////AGtMNv9UPjD/////AP///wD///8A////AP///wD///8Aa0w2/0w4Lf////8A////AP///wD///8A////AP///wBrTDb/WUEx/////wD///8A////AP///wD///8A////AGtMNv9MOC3/////AP///wD///8A////AP///wD///8AY0g0/1lBMf////8A////AP///wD///8A////AP///wBrTDb/WUEx/////wD///8A////AP///wD///8A////AGNINP9UPjD/////AP///wD///8A////AP///wD///8AWUEx/zgqJf9ZQTH/Y0g0/2NINP9rTDb/a0w2/2tMNv9rTDb/VD4w/2NINP9rTDb/a0w2/2tMNv9jSDT/WUEx/0QzKv8/Lyj/TDgt/0w4Lf9MOC3/WUEx/1lBMf9ZQTH/WUEx/0QzKv9MOC3/TDgt/1Q+MP9ZQTH/WUEx/1lBMf84KiX/TDgt/////wD///8A////AP///wD///8A////AFlBMf9MOC3/////AP///wD///8A////AP///wD///8AWUEx/1Q+MP////8A////AP///wD///8A////AP///wBjSDT/WUEx/////wD///8A////AP///wD///8A////AGtMNv9UPjD/////AP///wD///8A////AP///wD///8Aa0w2/1lBMf////8A////AP///wD///8A////AP///wBrTDb/WUEx/////wD///8A////AP///wD///8A////AGtMNv9UPjD/////AP///wD///8A////AP///wD///8Aa0w2/1lBMf////8A////AP///wD///8A////AP///wBrTDb/VD4w/////wD///8A////AP///wD///8A////AGtMNv9ZQTH/////AP///wD///8A////AP///wD///8AWUEx/0w4Lf////8A////AP///wD///8A////AP///wBjSDT/WUEx/1lBMf9rTDb/a0w2/2tMNv9UPjD/WUEx/0QzKv84KiX/WUEx/2tMNv9rTDb/a0w2/2NINP9ZQTH/Y0g0/w==',
  stone: 'iX52/4Bya/+Acmv/gHJr/4l+dv+Jfnb/gHJr/4l+dv+SiYL/o5mU/4Bya/+Jfnb/iX52/3hoYv+Acmv/gHJr/4l+dv+Jfnb/gHJr/4Bya/+SiYL/iX52/3hoYv+Jfnb/iX52/4Bya/+Acmv/komC/5KJgv94aGL/eGhi/4Bya/+Acmv/gHJr/4Bya/+Jfnb/iX52/4Bya/9wX1n/komC/5KJgv+Acmv/gHJr/6OZlP+SiYL/gHJr/4l+dv+Acmv/iX52/4l+dv+Acmv/gHJr/4l+dv+Acmv/eGhi/5KJgv+Jfnb/eGhi/4Bya/+Jfnb/iX52/4l+dv+Jfnb/gHJr/4l+dv+SiYL/gHJr/6OZlP+SiYL/eGhi/3hoYv+Acmv/eGhi/3hoYv+Acmv/komC/4Bya/+SiYL/iX52/4Bya/+jmZT/komC/3hoYv+Jfnb/komC/3hoYv+Acmv/iX52/4l+dv+Acmv/gHJr/4Bya/+Acmv/komC/5KJgv94aGL/iX52/4l+dv94aGL/iX52/4Bya/+Acmv/gHJr/4Bya/+Jfnb/gHJr/4l+dv+Jfnb/gHJr/4l+dv+Jfnb/cF9Z/4l+dv+SiYL/eGhi/4Bya/+Acmv/gHJr/4Bya/+SiYL/komC/4Bya/+SiYL/iX52/4Bya/94aGL/cF9Z/3hoYv+Jfnb/komC/4l+dv+Acmv/iX52/4Bya/+Jfnb/komC/6OZlP+Acmv/komC/5KJgv+Acmv/iX52/3hoYv+Acmv/gHJr/4l+dv+Jfnb/gHJr/4l+dv94aGL/iX52/4l+dv+Jfnb/eGhi/4l+dv+Jfnb/iX52/4l+dv94aGL/iX52/4Bya/94aGL/gHJr/4Bya/+Acmv/eGhi/5KJgv+jmZT/gHJr/3BfWf+SiYL/gHJr/4Bya/+Acmv/iX52/4l+dv+Acmv/cF9Z/4l+dv+Jfnb/gHJr/4Bya/+SiYL/iX52/4Bya/94aGL/komC/5KJgv94aGL/gHJr/4l+dv+SiYL/gHJr/3hoYv+Jfnb/komC/4Bya/+Jfnb/iX52/4Bya/+SiYL/iX52/4l+dv+Jfnb/eGhi/3hoYv+Jfnb/iX52/4Bya/94aGL/komC/5KJgv94aGL/komC/4l+dv+Acmv/komC/5KJgv94aGL/iX52/3hoYv+Jfnb/iX52/5KJgv+Acmv/iX52/4l+dv+Jfnb/eGhi/4l+dv+SiYL/gHJr/4Bya/+Acmv/gHJr/4l+dv9wX1n/iX52/6OZlP+SiYL/gHJr/5KJgv+SiYL/eGhi/3hoYv+Acmv/gHJr/4Bya/+SiYL/iX52/4Bya/+Acmv/eGhi/4l+dv+Jfnb/gHJr/w==',
  log: 'WUc+/1lHPv9MQDf/TEA3/3JWR/9yVkf/TEA3/3JWR/98XUn/WUc+/2ZORP9mTkT/TEA3/1lHPv9ZRz7/Pzcw/1lHPv9yVkf/clZH/0xAN/9mTkT/Zk5E/1lHPv9yVkf/clZH/0xAN/9mTkT/Zk5E/0xAN/9MQDf/Zk5E/0xAN/9MQDf/clZH/2ZORP9MQDf/Zk5E/1lHPv9ZRz7/clZH/3xdSf9MQDf/Zk5E/3xdSf9MQDf/Zk5E/2ZORP9MQDf/TEA3/2ZORP9mTkT/TEA3/0xAN/9ZRz7/WUc+/3xdSf98XUn/WUc+/3JWR/9yVkf/TEA3/3JWR/9yVkf/TEA3/0xAN/9yVkf/clZH/0xAN/9mTkT/fF1J/1lHPv9yVkf/clZH/1lHPv9yVkf/clZH/0xAN/9yVkf/clZH/z83MP9MQDf/Zk5E/2ZORP9MQDf/fF1J/3xdSf9MQDf/clZH/4llTf9ZRz7/Zk5E/2ZORP9MQDf/clZH/2ZORP8/NzD/TEA3/0xAN/9mTkT/TEA3/2ZORP9mTkT/TEA3/4llTf+JZU3/WUc+/2ZORP9mTkT/Pzcw/2ZORP9mTkT/Pzcw/1lHPv9ZRz7/TEA3/0xAN/9mTkT/Zk5E/0xAN/98XUn/clZH/1lHPv9MQDf/Pzcw/z83MP9ZRz7/TEA3/z83MP9ZRz7/clZH/2ZORP9MQDf/clZH/3JWR/9ZRz7/clZH/3JWR/9ZRz7/TEA3/0xAN/9mTkT/clZH/3JWR/8/NzD/WUc+/3xdSf98XUn/TEA3/2ZORP9yVkf/WUc+/3JWR/9mTkT/Zk5E/0xAN/9mTkT/Zk5E/3JWR/9mTkT/Pzcw/0xAN/98XUn/clZH/0xAN/9MQDf/WUc+/1lHPv9ZRz7/Zk5E/2ZORP9MQDf/Zk5E/2ZORP9mTkT/Zk5E/z83MP9MQDf/clZH/3JWR/9MQDf/Zk5E/1lHPv9yVkf/clZH/2ZORP9mTkT/fF1J/3xdSf9MQDf/Zk5E/2ZORP8/NzD/TEA3/3xdSf9mTkT/TEA3/3xdSf+JZU3/Zk5E/3JWR/9ZRz7/Zk5E/4llTf98XUn/TEA3/1lHPv8/NzD/Pzcw/0xAN/9mTkT/Zk5E/0xAN/+JZU3/fF1J/0xAN/9MQDf/TEA3/2ZORP9yVkf/clZH/0xAN/9MQDf/WUc+/z83MP9MQDf/clZH/2ZORP9MQDf/Zk5E/2ZORP9MQDf/clZH/1lHPv9ZRz7/clZH/3JWR/9MQDf/clZH/3JWR/8/NzD/TEA3/2ZORP9mTkT/TEA3/2ZORP9yVkf/TEA3/3xdSf98XUn/WUc+/3JWR/9mTkT/TEA3/1lHPv9ZRz7/Pzcw/w==',
};
