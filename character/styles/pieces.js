/* The style pieces (character/styles/): ears, tails, horns, wings, headbands, hair bows, hair clips, chokers and
   aprons for the new body (character/wip/), worn on /character/vtuber/. Read character/styles/README.md.

   Every piece is a DESIGN: plain data that saves in the character's file and is drawn again the same way.
     { kind, shape, col, col2, col3, pat, patIdx, <the kind's sliders>, fit: { up, fwd, side, size, tilt } }
   - shape: one of SHAPES[kind] (cat, fox, bunny… ears; devil, ram, oni… horns; …)
   - col is the main colour, col2 the second part (an ear's inside, a tail's tip piece, a wing's bones, a frill, a bow's
     knot, a choker's charm), col3 the pattern's colour
   - pat: plain, tip (the end in col3), rings (stripes), spots, or pattern (a tile of the accessory engines' pattern sheet,
     character/acc/patterns.js, number patIdx), painted into the piece's own picture
   - the kind's sliders (PARAMS): size, length, thickness, curl, droop… and fit, which moves the made piece about.
   random(kind, seed, cfg) makes one from a seed, in a style's shapes and colours (styles.json "catalog"), so tile n of a
   style's catalogue is always the same piece: the catalogue is endless.

   How they are made: in the body's rest space (metres, +Y up, she faces +Z) from measurements of her as she is now (the
   neck ring at the choker's height with her shape sliders on, her back, the skirt for the apron, and the blocky head with
   its hair read back into rest space), then put on the bone they ride (head, neck, hips, chest) the way clothes.js puts
   its belt on, so they move with every animation. Tails are a chain of bones of their own, wings turn on pivots; their
   motion is a function of time that loops every LOOP seconds (the idle clip), so the .tuber's clips carry it exactly.
   They are drawn like the rest of her: toon shading on the page's ramp, soft edges and the black outline. */

export const LOOP = 3.4;
const TAU = Math.PI * 2, W2 = TAU * 2 / LOOP;

export const KINDS = { ears: 'Ears', tail: 'Tail', horns: 'Horns', wings: 'Wings', headband: 'Headband', bow: 'Hair bow', clips: 'Hair clips', choker: 'Choker', apron: 'Apron' };
const NOUN = { ears: 'ears', tail: 'tail', horns: 'horns', wings: 'wings', headband: 'headband', bow: 'bow', clips: 'clips', choker: 'choker', apron: 'apron' };
export const SHAPES = {
  ears: [['cat', 'Cat'], ['fox', 'Fox'], ['wolf', 'Wolf'], ['bunny', 'Bunny'], ['floppy', 'Floppy'], ['bear', 'Bear'], ['mouse', 'Mouse'], ['elf', 'Elf']],
  tail: [['cat', 'Cat'], ['fox', 'Fox'], ['wolf', 'Wolf'], ['demon', 'Devil'], ['dragon', 'Dragon'], ['lion', 'Lion'], ['curly', 'Curly'], ['bunny', 'Bunny'], ['mermaid', 'Mermaid']],
  horns: [['devil', 'Devil'], ['ram', 'Ram'], ['oni', 'Oni'], ['swept', 'Swept'], ['small', 'Little'], ['unicorn', 'Unicorn'], ['antler', 'Antler']],
  wings: [['bat', 'Bat'], ['feather', 'Feather'], ['butterfly', 'Butterfly']],
  headband: [['frill', 'Frill'], ['lace', 'Lace'], ['ribbon', 'Ribbon']],
  bow: [['top', 'Top'], ['side', 'Side'], ['back', 'Back'], ['twin', 'Twin']],
  clips: [['bat', 'Bat'], ['star', 'Star'], ['heart', 'Heart'], ['skull', 'Skull'], ['moon', 'Moon'], ['cross', 'Cross'], ['flower', 'Flower'], ['shell', 'Shell'], ['clover', 'Clover'], ['snowflake', 'Snowflake'], ['bolt', 'Lightning'], ['note', 'Music note']],
  choker: [['plain', 'Plain'], ['spikes', 'Spiked'], ['studs', 'Studded'], ['ring', 'O-ring'], ['bell', 'Bell'], ['bow', 'Bow'], ['lace', 'Lace'], ['heart', 'Heart']],
  apron: [['frill', 'Frilly'], ['plain', 'Plain'], ['heart', 'Heart pocket']]
};
export const PATS = [['plain', 'Plain'], ['tip', 'Tips'], ['rings', 'Stripes'], ['spots', 'Spots'], ['pattern', 'Pattern']];
export const PAT_TILES = [87, 99, 139, 143, 85, 86, 146, 138, 144, 131, 120, 110, 158, 98, 100, 93, 15, 69, 74, 82, 46, 7, 2, 60];
// the sliders each kind has: [key, label, min, max, step]
export const PARAMS = {
  ears: [['size', 'Size', 0.6, 1.5], ['width', 'Width', 0.6, 1.5], ['tilt', 'Tilt out', 0, 1], ['lean', 'Lean back', 0, 1], ['droop', 'Floppy', 0, 1], ['spread', 'Apart', 0, 1]],
  tail: [['length', 'Length', 0.5, 1.6], ['thick', 'Thickness', 0.5, 1.8], ['curl', 'Curl', -1, 1.6], ['wave', 'Wave', 0, 1], ['fluff', 'Fluff', 0, 1], ['side', 'Lean', -1, 1], ['sway', 'Sway', 0, 1.6]],
  horns: [['length', 'Length', 0.5, 1.8], ['thick', 'Thickness', 0.5, 1.6], ['curl', 'Curl', 0, 1.6], ['spread', 'Out', 0, 1], ['sweep', 'Back', 0, 1], ['ridges', 'Ridges', 0, 1]],
  wings: [['size', 'Size', 0.5, 1.6], ['spread', 'Open', 0, 1], ['droop', 'Droop', 0, 1], ['flap', 'Flap', 0, 1.6]],
  headband: [['height', 'Frill', 0.3, 1.6], ['scallops', 'Scallops', 0, 1]],
  bow: [['size', 'Size', 0.5, 1.6], ['round', 'Round', 0, 1], ['tails', 'Tails', 0, 1]],
  clips: [['size', 'Size', 0.5, 1.6], ['count', 'How many', 1, 3, 1]],
  choker: [['width', 'Width', 0.6, 1.6], ['deco', 'Charm', 0.5, 1.8]],
  apron: [['length', 'Length', 0.5, 1], ['width', 'Width', 0.6, 1.4]]
};
export const FIT = [['up', 'Up / down', -0.1, 0.1], ['fwd', 'Forward / back', -0.1, 0.1], ['side', 'Left / right', -0.1, 0.1], ['size', 'Size', 0.5, 1.6], ['tilt', 'Tilt', -0.6, 0.6]];
const DEF = {
  ears: { shape: 'cat', size: 1, width: 1, tilt: 0.45, lean: 0.25, droop: 0, spread: 0.5, col: '#ff8fc2', col2: '#fff0f4', col3: '#16161a', pat: 'plain', patIdx: 139 },
  tail: { shape: 'cat', length: 1, thick: 1, curl: 0.8, wave: 0.25, fluff: 0, side: 0, sway: 1, col: '#ff8fc2', col2: '#fff6f2', col3: '#fff6f2', pat: 'plain', patIdx: 139 },
  horns: { shape: 'devil', length: 1, thick: 1, curl: 1, spread: 0.5, sweep: 0.4, ridges: 0, col: '#c8232c', col2: '#5a0f1a', col3: '#16161a', pat: 'plain', patIdx: 99 },
  wings: { shape: 'bat', size: 1, spread: 0.5, droop: 0.3, flap: 1, col: '#16161a', col2: '#3a2a55', col3: '#8a1c2b', pat: 'plain', patIdx: 87 },
  headband: { shape: 'frill', height: 1, scallops: 0.5, col: '#16161a', col2: '#ffffff', col3: '#ff8fc2', pat: 'plain', patIdx: 144 },
  bow: { shape: 'top', size: 1, round: 0.5, tails: 0.5, col: '#16161a', col2: '#8a1c2b', col3: '#ffffff', pat: 'plain', patIdx: 144 },
  clips: { shape: 'bat', size: 1, count: 1, col: '#16161a', col2: '#c8ccd2', col3: '#8a1c2b', pat: 'plain', patIdx: 99 },
  choker: { shape: 'plain', width: 1, deco: 1, col: '#16161a', col2: '#c8ccd2', col3: '#8a1c2b', pat: 'plain', patIdx: 144 },
  apron: { shape: 'frill', length: 0.85, width: 1, col: '#ffffff', col2: '#ffffff', col3: '#ff8fc2', pat: 'plain', patIdx: 143 }
};
const FIT0 = { up: 0, fwd: 0, side: 0, size: 1, tilt: 0 };

// ---------- designs: filled in, made from a seed, named ----------
const rngOf = seed => { let a = seed >>> 0 || 1; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
export const hashOf = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const wpick = (r, o) => { let s = 0; for (const k in o) s += o[k]; let t = r() * s; for (const k in o) { t -= o[k]; if (t <= 0) return k; } return Object.keys(o)[0]; };
const pick = (r, a) => a[Math.floor(r() * a.length)];
const hexRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const lum = h => { const [r, g, b] = hexRgb(h); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; };
export function full(d) {   // a design with every field it can have
  const k = d.kind in DEF ? d.kind : 'ears', o = Object.assign({ kind: k }, DEF[k], d);
  if (d.style && !d.shape) o.shape = d.style;                     // older files called it style
  if (!SHAPES[k].some(s => s[0] === o.shape)) o.shape = DEF[k].shape;
  o.fit = Object.assign({}, FIT0, d.fit || {});
  delete o.style;
  return o;
}
export function colourWord(hex) {
  if (hex === 'skin') return 'Skin';
  const [r, g, b] = hexRgb(hex).map(v => v / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), L = lum(hex), s = mx - mn;
  if (s < 0.08) return L > 0.85 ? 'White' : L < 0.2 ? 'Black' : L < 0.5 ? 'Charcoal' : 'Grey';
  let h = mx === r ? ((g - b) / s) % 6 : mx === g ? (b - r) / s + 2 : (r - g) / s + 4; h = (h * 60 + 360) % 360;
  if (h < 15 || h >= 340) return L > 0.68 ? 'Pink' : L < 0.3 ? 'Wine' : 'Red';
  if (h < 40) return L < 0.4 ? 'Brown' : L > 0.75 ? 'Peach' : 'Orange';
  if (h < 68) return L < 0.45 ? 'Bronze' : 'Gold';
  if (h < 160) return L > 0.7 ? 'Mint' : 'Green';
  if (h < 200) return 'Teal';
  if (h < 250) return L > 0.7 ? 'Sky' : L < 0.3 ? 'Navy' : 'Blue';
  if (h < 290) return L > 0.7 ? 'Lilac' : 'Purple';
  return L > 0.7 ? 'Pink' : 'Magenta';
}
export function nameOf(d) {
  const sh = (SHAPES[d.kind].find(s => s[0] === d.shape) || [, ''])[1];
  if (d.kind === 'bow') return `${colourWord(d.col)} ${d.shape === 'twin' ? 'twin bows' : 'hair bow'}`;
  if (d.kind === 'headband') return `${colourWord(d.col2)} ${sh.toLowerCase()} headband`;
  return `${colourWord(d.col)} ${sh.toLowerCase()} ${NOUN[d.kind]}`;
}
/* a design from a seed: shapes by the style's weights, colours from its palette, a pattern now and then, sliders
   anywhere in their range near the shape's own look */
export function random(kind, seed, cfg = {}) {
  const r = rngOf(seed), d = { kind }, cols = cfg.colors && cfg.colors.length ? cfg.colors : ['#16161a', '#ffffff', '#ff8fc2', '#c4a8f5', '#c8232c'];
  d.shape = cfg.shapes ? wpick(r, cfg.shapes) : pick(r, SHAPES[kind])[0];
  d.col = pick(r, cols); let c2 = pick(r, cols); for (let i = 0; i < 4 && c2 === d.col; i++) c2 = pick(r, cols); d.col2 = c2;
  d.col3 = pick(r, cols.filter(c => c !== d.col).concat(['#ffffff', '#16161a']));
  if (kind === 'ears') d.col2 = lum(d.col) < 0.3 && r() < 0.6 ? pick(r, ['#ff8fc2', '#ffc2d6', '#c4a8f5']) : r() < 0.6 ? '#fff0f4' : d.col2;
  d.pat = wpick(r, cfg.pats || { plain: 5, tip: 2.2, rings: 1.2, spots: 1, pattern: 1.1 }); d.patIdx = pick(r, PAT_TILES);
  for (const [k, , lo, hi, st] of PARAMS[kind]) { const base = DEF[kind][k] ?? (lo + hi) / 2, v = base + (r() - 0.5) * (hi - lo) * 0.55; d[k] = st ? Math.round(Math.max(lo, Math.min(hi, v))) : +Math.max(lo, Math.min(hi, v)).toFixed(3); }
  if (kind === 'ears' && d.shape === 'floppy') d.droop = Math.max(d.droop, 0.6);
  if (kind === 'ears' && d.shape !== 'floppy' && d.shape !== 'bunny') d.droop = Math.min(d.droop, 0.15);
  if (kind === 'tail' && d.shape === 'wolf') d.curl = Math.min(d.curl, -0.2);
  if (kind === 'clips') d.count = Math.round(1 + r() * 2);
  if (kind === 'ears' && d.shape === 'elf' && r() < 0.75) { d.col = 'skin'; d.col2 = 'skin'; }
  d.seed = seed; const o = full(d); o.name = nameOf(o);
  return o;
}

export function makePieces(H) {
  const T = H.THREE, body = H.body(), sk = body.skeleton;
  // a colour can be 'skin': her skin tone as it is now (elf ears), so the piece follows the Skin swatches
  const skin = () => (H.state && H.state.tone) || '#ffcfa8', hue = c => c === 'skin' ? skin() : c;
  const X = new T.Vector3(1, 0, 0), Y = new T.Vector3(0, 1, 0), Z = new T.Vector3(0, 0, 1);
  const boneIx = n => sk.bones.findIndex(b => b.name === n);
  const bindInv = body.bindMatrix.clone().invert();
  const restPos = n => new T.Vector3().applyMatrix4(sk.boneInverses[boneIx(n)].clone().invert().premultiply(bindInv));
  const onBone = n => sk.boneInverses[boneIx(n)].clone().multiply(body.bindMatrix);

  // ---------- the pattern sheet (the accessory engines', read from the studio) and each piece's own picture ----------
  let PAT = null;
  const ready = (async () => {
    for (let i = 0; i < 300 && !(H.studioFrame() && H.studioFrame().GRUG_PATTERNS); i++) await new Promise(r => setTimeout(r, 100));
    const P = H.studioFrame() && H.studioFrame().GRUG_PATTERNS; if (!P) return;
    const img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = P.src; });
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
    PAT = { n: P.n, cols: P.cols, T: P.tile, data: x.getImageData(0, 0, c.width, c.height), w: c.width, cache: new Map() };
  })().catch(e => console.warn('patterns', e));
  function patTile(idx, col) {
    if (!PAT) return null; const key = idx + col; if (PAT.cache.has(key)) return PAT.cache.get(key);
    const t = PAT.T, c = document.createElement('canvas'); c.width = c.height = t; const x = c.getContext('2d'), im = x.createImageData(t, t), [r, g, b] = hexRgb(col);
    const ox = (idx % PAT.cols) * t, oy = Math.floor(idx / PAT.cols) * t, D = PAT.data.data;
    for (let y = 0; y < t; y++) for (let xx = 0; xx < t; xx++) { const L = D[((oy + y) * PAT.w + ox + xx) * 4] / 255, p = (y * t + xx) * 4; im.data[p] = r; im.data[p + 1] = g; im.data[p + 2] = b; im.data[p + 3] = Math.round((1 - L) * 0.85 * 255); }
    x.putImageData(im, 0, 0); PAT.cache.set(key, c); return c;
  }
  // a piece's picture: u goes round (or across), v along it from its root (0) to its end (1)
  function paint(d, col, o = {}) {
    const W = o.w || 128, Hh = o.h || 256, c = document.createElement('canvas'); c.width = W; c.height = Hh; const x = c.getContext('2d');
    const yv = v => Hh * (1 - v), r = rngOf(hashOf(JSON.stringify([d.kind, d.shape, d.col, d.col3, d.pat, d.patIdx, d.seed || 0])));
    x.fillStyle = col; x.fillRect(0, 0, W, Hh);
    if (d.pat === 'tip') { const g = x.createLinearGradient(0, yv(o.tipFrom ?? 0.62), 0, yv(o.tipTo ?? 0.8)); g.addColorStop(0, col); g.addColorStop(1, d.col3); x.fillStyle = g; x.fillRect(0, 0, W, yv(o.tipFrom ?? 0.62)); }
    if (d.pat === 'rings') { const n = o.rings || 6; x.fillStyle = d.col3; for (let i = 0; i < n; i++) { const v0 = (i + 0.55) / (n + 0.5); x.fillRect(0, yv(v0 + 0.32 / (n + 0.5)), W, Hh * 0.32 / (n + 0.5)); } }
    if (d.pat === 'spots') { x.fillStyle = d.col3; for (let i = 0; i < 26; i++) { const sx = r() * W, sy = r() * Hh, s = 5 + r() * 9, a = r() * 3; for (const ox of [-W, 0, W]) { x.beginPath(); x.ellipse(sx + ox, sy, s, s * 0.8, a, 0, TAU); x.fill(); } } }
    if (d.pat === 'pattern') { const t = patTile(d.patIdx, d.col3); if (t) { const p = x.createPattern(t, 'repeat'), k = (o.tile || 40) / PAT.T; p.setTransform(new DOMMatrix().scale(k, k)); x.fillStyle = p; x.fillRect(0, 0, W, Hh); } }
    if (o.after) o.after(x, W, Hh, yv);
    const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace; tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.anisotropy = 4;
    return tex;
  }

  // ---------- the look: the page's toon ramp, soft edges and outline ----------
  const toon = (col, o = {}) => H.soft(new T.MeshToonMaterial(Object.assign({ color: col, gradientMap: H.ramp }, o)));
  function mesh(geo, col, o) {
    const m = new T.Mesh(geo, toon(o && o.map ? '#ffffff' : col, o)); m.castShadow = true;
    const ol = new T.Mesh(geo, H.outlineMat(H.OUTLINE, o && o.alphaTest ? o.map : null)); ol.userData.isOutline = true; ol.visible = H.outlineOn(); m.add(ol);
    return m;
  }
  function skinMesh(geo, col, skel, bind, o) {
    const m = new T.SkinnedMesh(geo, toon(o && o.map ? '#ffffff' : col, o)); m.bind(skel, bind); m.frustumCulled = false; m.castShadow = true;
    const ol = new T.SkinnedMesh(geo, H.outlineMat(H.OUTLINE, o && o.alphaTest ? o.map : null)); ol.bind(skel, bind); ol.frustumCulled = false; ol.userData.isOutline = true; ol.visible = H.outlineOn();
    return [m, ol];
  }
  // a tube along a curve: rad(u, angle) its radius, wound outward, closed at both ends; uv = (round, along)
  function tube(pts, rad, segs = 40, radial = 12, side = X) {
    const c = new T.CatmullRomCurve3(pts), pos = [], idx = [], uvs = [];
    for (let i = 0; i <= segs; i++) {
      const u = i / segs, p = c.getPointAt(u), t = c.getTangentAt(u), a = side.clone().sub(t.clone().multiplyScalar(side.dot(t))).normalize(), b = new T.Vector3().crossVectors(t, a);
      for (let k = 0; k <= radial; k++) { const an = k / radial * TAU, r = rad(u, an); pos.push(p.x + (a.x * Math.cos(an) + b.x * Math.sin(an)) * r, p.y + (a.y * Math.cos(an) + b.y * Math.sin(an)) * r, p.z + (a.z * Math.cos(an) + b.z * Math.sin(an)) * r); uvs.push(k / radial, u); }
    }
    for (let i = 0; i < segs; i++) for (let k = 0; k < radial; k++) { const a = i * (radial + 1) + k, b = a + radial + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
    const cap = (i, flip) => { const p = c.getPointAt(i), s = pos.length / 3; pos.push(p.x, p.y, p.z); uvs.push(0.5, i); const ring = (i ? segs : 0) * (radial + 1); for (let k = 0; k < radial; k++) flip ? idx.push(s, ring + k + 1, ring + k) : idx.push(s, ring + k, ring + k + 1); };
    cap(0, true); cap(1, false);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2)); g.setIndex(idx); g.computeVertexNormals();
    return { g, curve: c, segs, radial };
  }
  const flat = (shape, depth) => { const g = new T.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 10 }); g.translate(0, 0, -depth / 2); g.computeVertexNormals(); return g; };
  const poly = pts => { const s = new T.Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath(); return s; };
  // a puffy leaf (ears, feathers): half-width prof(t) along its length, a flatter front and a rounder back, bent back
  // by bend(t) radians; and, if asked, an inner leaf just over the front
  function leaf({ len, wid, th, prof, bend = () => 0, NA = 12, NB = 16, inner = 0 }) {
    const spine = [], ang = []; let y = 0, z = 0;
    for (let j = 0; j <= NB; j++) { const t = j / NB, f = bend(t); ang.push(f); spine.push([y, z]); y += Math.cos(f) * len / NB; z -= Math.sin(f) * len / NB; }
    const at = (s, t, zz) => { const j = Math.min(NB, Math.round(t * NB)), f = ang[j], [sy, sz] = spine[j]; return [s, sy + zz * Math.sin(f), sz + zz * Math.cos(f)]; };
    const build = (k, front, dz) => {
      const pos = [], uv = [], idx = [];
      for (let j = 0; j <= NB; j++) { const t = j / NB, w = wid / 2 * prof(t) * k;
        for (let i = 0; i <= NA; i++) { const s = i / NA * 2 - 1, bulge = Math.pow(Math.max(0, 1 - s * s), 0.6) * (1 - 0.6 * t) * th, zz = front ? bulge * 0.25 + dz : -bulge;
          pos.push(...at(s * w, t, zz)); uv.push(s * 0.5 + 0.5, t); } }
      for (let j = 0; j < NB; j++) for (let i = 0; i < NA; i++) { const a = j * (NA + 1) + i, b = a + NA + 1; front ? idx.push(a, a + 1, b, a + 1, b + 1, b) : idx.push(a, b, a + 1, a + 1, b, b + 1); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
    };
    return { front: build(1, true, 0), back: build(1, false, 0), inner: inner ? build(inner, true, 0.0025) : null };
  }

  // ---------- measuring her ----------
  const P0 = body.geometry.attributes.position, near = [];
  for (let i = 0; i < P0.count; i++) { const y = P0.getY(i), x = Math.abs(P0.getX(i)); if (y > 0.6 && y < 1.75 && x < 0.3) near.push(i); }
  const _v = new T.Vector3();
  function bodyPts(f) { const out = []; for (const i of near) { H.morphed(body, i, _v); if (f(_v)) out.push(_v.clone()); } return out; }
  function envelope(pts, cx, cz, NA = 40) {
    const env = new Float32Array(NA);
    for (const p of pts) { const dx = p.x - cx, dz = p.z - cz, an = (Math.atan2(dx, dz) + TAU) % TAU, j = Math.floor(an / TAU * NA) % NA, d = Math.hypot(dx, dz); for (const jj of [j - 1, j, j + 1]) { const q = (jj + NA) % NA; if (d > env[q]) env[q] = d; } }
    for (let k = 0; k < 3; k++) for (let i = 0; i < NA; i++) if (!env[i]) env[i] = Math.max(env[(i + 1) % NA], env[(i + NA - 1) % NA]);
    const c2 = env.slice(); for (let i = 0; i < NA; i++) env[i] = (c2[(i + NA - 1) % NA] + 2 * c2[i] + c2[(i + 1) % NA]) / 4;
    for (let i = 0; i < NA; i++) if (!env[i]) env[i] = 0.05;
    return env;
  }
  function headPts() {
    const head = H.headAnchor().children.find(o => o.name === 'Head'); if (!head) return null;
    const hb = H.B('head'), M = new T.Matrix4().multiplyMatrices(hb.matrixWorld, onBone('head')).invert(), out = [];
    head.updateMatrixWorld(true);
    head.traverse(m => {
      if (!m.isMesh || m.userData.isOutline) return;
      for (let o = m; o && o !== head; o = o.parent) if (/Glasses|Headphones|Earrings/i.test(o.name)) return;
      const P = m.geometry.attributes.position, st = Math.max(1, Math.floor(P.count / 2500));
      for (let i = 0; i < P.count; i += st) out.push(new T.Vector3().fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld).applyMatrix4(M));
    });
    return { pts: out, obj: head };
  }
  let fit = null;
  function measure() {
    const neckY = restPos('neck').y, headY = restPos('head').y + 0.005, hipsY = restPos('hips').y, chestY = restPos('chest').y;
    const f = { neckY, headY, hipsY, chestY };
    f.chokerY = neckY + 0.25 * (headY - neckY);
    const ring = bodyPts(p => Math.abs(p.y - f.chokerY) < 0.012 && Math.abs(p.x) < 0.11);
    f.neckZ = ring.length ? ring.reduce((s, p) => s + p.z, 0) / ring.length : 0;
    f.neckEnv = envelope(ring, 0, f.neckZ, 32);
    const back = (y, dx) => { const b = bodyPts(p => Math.abs(p.y - y) < 0.025 && Math.abs(p.x) < dx); return b.length ? Math.min(...b.map(p => p.z)) : -0.12; };
    f.tailY = hipsY + 0.01; f.tailZ = back(f.tailY, 0.04);
    f.wingY = chestY + 0.12; f.wingZ = back(f.wingY, 0.07);
    const hp = headPts();
    if (hp && hp.pts.length) {
      const b = new T.Box3().setFromPoints(hp.pts); f.hpts = hp.pts;
      f.cx = (b.min.x + b.max.x) / 2; f.cz = (b.min.z + b.max.z) / 2; f.w = b.max.x - b.min.x; f.d = b.max.z - b.min.z; f.top = b.max.y; f.bottom = headY;
      const hairBack = hp.pts.filter(p => Math.abs(p.y - f.wingY) < 0.08 && Math.abs(p.x) < 0.12); if (hairBack.length) f.wingZ = Math.min(f.wingZ, Math.min(...hairBack.map(p => p.z)) - 0.01);
    } else { f.cx = 0; f.cz = 0; f.w = 0.55; f.d = 0.5; f.top = headY + 0.45; f.bottom = headY; f.hpts = []; }
    const sk2 = H.skirt && H.skirt();
    if (sk2) { const P = sk2.geometry.attributes.position; let zmin = 0; for (let i = 0; i < P.count; i++) { if (Math.abs(P.getY(i) - f.tailY) < 0.05 && Math.abs(P.getX(i)) < 0.06) zmin = Math.min(zmin, P.getZ(i)); } if (zmin < f.tailZ) f.tailZ = zmin - 0.005; }
    return (fit = f);
  }
  function topAt(x, z, r) { let y = -1e9; for (const p of fit.hpts) if (Math.hypot(p.x - x, (p.z - z) * 0.8) < r && p.y > y) y = p.y; return y > -1e9 ? y : fit.top; }
  function sideAt(s, y, z) { let m = 0; for (const p of fit.hpts) if (Math.abs(p.y - y) < 0.05 && Math.abs(p.z - z) < 0.09 && (p.x - fit.cx) * s > m) m = (p.x - fit.cx) * s; return m || fit.w / 2; }
  function backAt(y) { let m = 1e9; for (const p of fit.hpts) if (Math.abs(p.y - y) < 0.05 && Math.abs(p.x - fit.cx) < 0.08 && p.z < m) m = p.z; return m < 1e9 ? m : fit.cz - fit.d / 2; }

  // ---------- the kinds ----------
  const B = {};
  const EAR = {
    cat: { h: 1, w: 0.74, prof: t => Math.pow(1 - t, 0.95) },
    fox: { h: 1.25, w: 0.8, prof: t => Math.pow(1 - t, 1.15) },
    wolf: { h: 1.1, w: 0.7, prof: t => Math.pow(1 - t, 0.8) },
    bunny: { h: 1.9, w: 0.42, prof: t => Math.pow(Math.sin(Math.PI * (0.12 + 0.88 * t)), 0.6) },
    floppy: { h: 1.45, w: 0.52, prof: t => Math.pow(Math.sin(Math.PI * (0.15 + 0.85 * t)), 0.55) },
    bear: { h: 0.62, w: 0.78, prof: t => Math.sqrt(Math.max(0, 1 - t * t)) },
    mouse: { h: 0.85, w: 1.05, prof: t => Math.sqrt(Math.max(0, 1 - t * t)) },
    elf: { h: 0.95, w: 0.42, prof: t => Math.pow(1 - t, 0.75) * (0.6 + 0.4 * Math.sin(Math.PI * Math.min(1, t * 2.2 + 0.2))), side: 1 }
  };
  B.ears = (d) => {
    const S = EAR[d.shape] || EAR.cat, g = new T.Group(), base = 0.3 * fit.w * d.size, len = base * S.h, wid = base * S.w * d.width, th = 0.16 * wid;
    const lf = leaf({ len, wid, th, prof: S.prof, bend: t => d.lean * 0.45 * t + d.droop * 2.1 * Math.pow(t, 1.5), inner: 0.6 });
    const outT = paint(d, d.col, { tipFrom: 0.55, tipTo: 0.75, w: 128, h: 128, tile: 24 }), inT = paint(Object.assign({}, d, { pat: d.pat === 'tip' ? 'tip' : 'plain' }), d.col2, { tipFrom: 0.7, tipTo: 0.9, w: 64, h: 64 });
    for (const s of [1, -1]) {
      if (S.side) {   // elf ears: from the sides of the head at ear height, pointing out, up and back
        const y = fit.bottom + (0.42 + 0.15 * d.spread) * (fit.top - fit.bottom) * 0.62, z = fit.cz + 0.02 * fit.d, e = new T.Group();
        e.position.set(fit.cx + s * (sideAt(s, y, z) - 0.01), y, z); e.rotation.set(0, s * (0.35 + 0.4 * d.lean), -s * (1.15 - 0.6 * d.tilt), 'YXZ'); g.add(e);
        e.add(mesh(lf.front, d.col, { map: outT }), mesh(lf.back, d.col, { map: outT }), mesh(lf.inner, d.col2, { map: inT })); continue; }
      const ex = fit.cx + s * (0.17 + 0.15 * d.spread) * fit.w, ez = fit.cz - 0.03 * fit.d, y0 = topAt(ex, ez, 0.06 * fit.w) - 0.16 * len;
      const e = new T.Group(); e.position.set(ex, y0, ez); e.rotation.set(0, s * 0.18, -s * (0.1 + 0.55 * d.tilt)); g.add(e);
      e.add(mesh(lf.front, d.col, { map: outT }), mesh(lf.back, d.col, { map: outT }), mesh(lf.inner, d.col2, { map: inT }));
    }
    return { g, bone: 'head' };
  };
  const HORN = {
    devil: { len: 0.17, r: 0.03, a0: 0.3, curl: 0.95, psi: 0.25, n: 2 }, ram: { len: 0.36, r: 0.036, a0: 0.5, curl: 4.0, psi: 1.45, n: 2, drift: 0.07 },
    oni: { len: 0.15, r: 0.032, a0: 0.1, curl: 0.12, psi: 0, n: 2 }, swept: { len: 0.32, r: 0.026, a0: 1.0, curl: 0.55, psi: 1.35, n: 2 },
    small: { len: 0.06, r: 0.028, a0: 0.25, curl: 0.2, psi: 0.2, n: 2 }, unicorn: { len: 0.26, r: 0.03, a0: -0.25, curl: 0.05, psi: 0, n: 1, twist: 1 },
    antler: { len: 0.24, r: 0.016, a0: 0.45, curl: 0.4, psi: 0.6, n: 2, tines: 3 }
  };
  B.horns = (d) => {
    const S = HORN[d.shape] || HORN.devil, g = new T.Group(), k = fit.w / 0.6, L = S.len * d.length * k, r0 = S.r * d.thick * k, M = 28;
    const tex = paint(d, d.col, { tipFrom: 0.55, tipTo: 0.85, rings: 7, tile: 28 }), mat = { map: tex };
    for (const s of S.n === 1 ? [0] : [1, -1]) {
      const hx = fit.cx + s * (S.n === 1 ? 0 : (d.shape === 'ram' ? 0.3 : 0.2) + 0.08 * (d.spread - 0.5)) * fit.w, hz = fit.cz + (d.shape === 'ram' ? 0 : S.n === 1 ? 0.22 : 0.1) * fit.d;
      const o = new T.Vector3(hx, topAt(hx, hz, 0.05 * fit.w) - 0.75 * r0, hz);
      const psi = Math.min(Math.PI / 2, S.psi * (0.5 + d.sweep)), V = S.n === 1 ? Z.clone() : new T.Vector3(s * Math.cos(psi), 0, -Math.sin(psi)).normalize();
      const pts = [o.clone()]; let p = o.clone();
      for (let i = 1; i <= M; i++) { const t = i / M, a = S.a0 + (S.n === 1 ? 0 : (d.spread - 0.5) * 0.5) + S.curl * d.curl * Math.pow(t, 1.15);
        p = p.clone().addScaledVector(Y, Math.cos(a) * L / M).addScaledVector(V, Math.sin(a) * L / M); if (S.drift) p.x += s * S.drift * k / M; pts.push(p); }
      const ridge = (u, an) => 1 + d.ridges * 0.16 * Math.max(0, Math.sin(u * TAU * 7)) + (S.twist ? 0.12 * Math.sin(an * 2 + u * 30) : 0);
      const { g: geo, curve } = tube(pts.filter((_, i) => i % 2 === 0 || i === M), (u, an) => r0 * (1 - 0.9 * u) * ridge(u, an), 40, 12, S.n === 1 ? X : Z);
      g.add(mesh(geo, d.col, mat));
      if (S.tines) for (let tI = 1; tI <= S.tines; tI++) {   // antler tines: little branches off the beam
        const b0 = curve.getPointAt(Math.min(0.95, 0.25 + tI * 0.2)), dir = new T.Vector3(s * 0.25, 1, tI % 2 ? 0.5 : -0.3).normalize();
        const { g: tg } = tube([b0, b0.clone().addScaledVector(dir, L * 0.22), b0.clone().addScaledVector(dir, L * 0.4).add(new T.Vector3(0, L * 0.05, 0))], u => r0 * 0.7 * (1 - 0.85 * u), 14, 8, Z);
        g.add(mesh(tg, d.col, mat)); }
      if (d.col2 !== d.col && S.n !== 1) { const ring = new T.TorusGeometry(r0 * 1.02, r0 * 0.25, 6, 16); ring.rotateX(Math.PI / 2); const m = mesh(ring, d.col2); m.position.copy(o).add(new T.Vector3(0, 0.75 * r0 + 0.004, 0)); g.add(m); }
    }
    return { g, bone: 'head' };
  };
  B.headband = (d) => {
    const g = new T.Group(), zb = fit.cz + 0.12 * fit.d, cy = fit.top - 0.42 * (fit.top - fit.bottom), N = 34, r = [];
    for (let i = 0; i <= N; i++) {
      const th = (-80 + 160 * i / N) * Math.PI / 180; let best = 0;
      for (const q of fit.hpts) { if (Math.abs(q.z - zb) > 0.07) continue; const dx = q.x - fit.cx, dy = q.y - cy, a = Math.atan2(dx, dy); if (Math.abs(a - th) < 0.07) best = Math.max(best, Math.hypot(dx, dy)); }
      r.push(best || 0.3 * fit.w);
    }
    const rs = r.map((v, i) => (r[Math.max(0, i - 1)] + 2 * v + r[Math.min(N, i + 1)]) / 4);
    const at = (i, out) => { const th = (-80 + 160 * i / N) * Math.PI / 180, rr = rs[i] + out; return new T.Vector3(fit.cx + Math.sin(th) * rr, cy + Math.cos(th) * rr, zb); };
    const wide = d.shape === 'ribbon' ? 1.8 : 1;
    const { g: band } = tube(Array.from({ length: N + 1 }, (_, i) => at(i, 0.01)), () => 0.011 * wide, 60, 8, Z);
    g.add(mesh(band, d.col, { map: paint(d, d.col, { tile: 20 }) }));
    if (d.shape !== 'ribbon') {   // the frill: a strip standing out from the band, its edge scalloped (lace: little holes)
      const pos = [], uv = [], idx = [], M = 90, sc = Math.round(6 + d.scallops * 10), h0 = 0.028 * d.height;
      for (let i = 0; i <= M; i++) { const f = i / M * N, i0 = Math.min(N - 1, Math.floor(f)), t = f - i0, a = at(i0, 0.016).lerp(at(i0 + 1, 0.016), t), dir = a.clone().sub(new T.Vector3(fit.cx, cy, zb)).setZ(0).normalize(),
        h = h0 + 0.012 * d.height * Math.abs(Math.sin(i / M * Math.PI * sc)), b = a.clone().addScaledVector(dir, h);
        for (const dz of [-0.005, 0.005]) { pos.push(a.x, a.y, a.z + dz, b.x, b.y, b.z + dz); uv.push(i / M, 0, i / M, 1); } }
      for (let i = 0; i < M; i++) { const a = i * 4; idx.push(a, a + 1, a + 5, a, a + 5, a + 4, a + 2, a + 6, a + 7, a + 2, a + 7, a + 3, a + 1, a + 3, a + 7, a + 1, a + 7, a + 5); }
      const fg = new T.BufferGeometry(); fg.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); fg.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); fg.setIndex(idx); fg.computeVertexNormals();
      const lace = d.shape === 'lace' ? { after: (x, W, Hh) => { x.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 24; i++) for (const v of [0.45, 0.72]) { x.beginPath(); x.arc((i + (v > 0.6 ? 0.5 : 0)) * W / 24, Hh * (1 - v), 2.6, 0, TAU); x.fill(); } x.globalCompositeOperation = 'source-over'; } } : {};
      const ft = paint(d, d.col2, Object.assign({ w: 256, h: 64, tile: 18 }, lace));
      g.add(mesh(fg, d.col2, Object.assign({ side: T.DoubleSide, map: ft }, d.shape === 'lace' ? { alphaTest: 0.5 } : {})));
    } else { const b = bow(0.1, d.col2, d.col3); b.position.copy(at(Math.round(N * 0.18), 0.02)); b.rotation.set(0, 0, 0.6); g.add(b); }
    return { g, bone: 'head' };
  };
  function bow(size, col, col2, d) {
    const g = new T.Group(), round = d ? d.round : 0.5, tails = d ? d.tails : 0.5, tex = d ? paint(d, col, { tile: 22 }) : null, mo = tex ? { map: tex } : undefined;
    for (const s of [1, -1]) {
      const lobe = new T.SphereGeometry(1, 16, 10); lobe.scale(0.5 * size, (0.22 + 0.2 * round) * size, 0.2 * size);
      const m = mesh(lobe, col, mo); m.position.set(s * 0.42 * size, 0.02 * size, 0); m.rotation.z = s * (0.15 + 0.25 * (1 - round)); g.add(m);
      if (tails > 0.05) { const tl = new T.BoxGeometry(0.14 * size, 0.5 * size * tails + 0.05 * size, 0.05 * size); tl.translate(0, -(0.25 * size * tails + 0.025 * size), 0);
        const t = mesh(tl, col, mo); t.position.set(s * 0.06 * size, -0.02 * size, -0.02 * size); t.rotation.z = s * 0.32; g.add(t); }
    }
    const knot = new T.SphereGeometry(0.15 * size, 12, 8); knot.scale(1, 1.1, 0.9); const k = mesh(knot, col2 || col); k.position.z = 0.03 * size; g.add(k);
    return g;
  }
  B.bow = (d) => {
    const g = new T.Group(), size = 0.28 * fit.w * d.size, put = (x, y, z, rx, ry, rz) => { const b = bow(size, d.col, d.col2, d); b.position.set(x, y, z); b.rotation.set(rx, ry, rz); g.add(b); };
    if (d.shape === 'top') { const bx = fit.cx + 0.22 * fit.w, bz = fit.cz - 0.06 * fit.d; put(bx, topAt(bx, bz, 0.07 * fit.w) - 0.03, bz, -0.2, 0.15, -0.42); }
    else if (d.shape === 'back') { const y = fit.top - 0.45 * (fit.top - fit.bottom); put(fit.cx, y, backAt(y) - 0.01, 0, Math.PI, 0); }
    else for (const s of d.shape === 'twin' ? [1, -1] : [1]) { const y = fit.top - 0.3 * (fit.top - fit.bottom), z = fit.cz - 0.02 * fit.d; put(fit.cx + s * (sideAt(s, y, z) + 0.01), y, z, 0, s * Math.PI / 2, s * 0.2); }
    return { g, bone: 'head' };
  };
  const CLIP = {
    bat: () => { const h = [[0, 0.22], [0.07, 0.36], [0.12, 0.18], [0.45, 0.3], [1, 0.42], [0.82, 0.05], [0.62, 0], [0.45, -0.15], [0.25, -0.05], [0.1, -0.28], [0, -0.2]]; return poly(h.concat(h.slice(1, -1).reverse().map(([x, y]) => [-x, y]))); },
    star: () => poly(Array.from({ length: 10 }, (_, i) => { const a = i / 10 * TAU, r = i % 2 ? 0.42 : 1; return [Math.sin(a) * r * 0.8, Math.cos(a) * r * 0.8]; })),
    heart: () => { const s = new T.Shape(); s.moveTo(0, -0.7); s.bezierCurveTo(-0.9, -0.1, -0.8, 0.75, 0, 0.35); s.bezierCurveTo(0.8, 0.75, 0.9, -0.1, 0, -0.7); return s; },
    moon: () => { const s = new T.Shape(); s.absarc(0, 0, 0.75, 0.5, TAU - 0.5, false); s.absarc(0.32, 0, 0.6, TAU - 0.95, 0.95, true); return s; },
    cross: () => poly([[-0.16, 0.8], [0.16, 0.8], [0.16, 0.35], [0.5, 0.35], [0.5, 0.05], [0.16, 0.05], [0.16, -0.8], [-0.16, -0.8], [-0.16, 0.05], [-0.5, 0.05], [-0.5, 0.35], [-0.16, 0.35]]),
    flower: () => poly(Array.from({ length: 60 }, (_, i) => { const a = i / 60 * TAU, r = 0.55 + 0.3 * Math.abs(Math.cos(a * 2.5)); return [Math.sin(a) * r, Math.cos(a) * r]; })),
    shell: () => poly([[0, -0.75]].concat(Array.from({ length: 41 }, (_, i) => { const a = Math.PI * (0.12 + 0.76 * i / 40), r = 0.85 + 0.07 * Math.abs(Math.sin(i / 40 * Math.PI * 7)); return [-Math.cos(a) * r, Math.sin(a) * r - 0.2]; })).concat([[0.25, -0.62], [0, -0.75]])),
    clover: () => { const s = new T.Shape(); for (const a of [Math.PI / 2, Math.PI / 2 + 2.1, Math.PI / 2 - 2.1]) { const cx = Math.cos(a) * 0.36, cy = Math.sin(a) * 0.36 + 0.1; s.moveTo(cx + 0.36, cy); s.absarc(cx, cy, 0.36, 0, Math.PI * 2, false); }
      s.moveTo(-0.05, 0.05); s.lineTo(0.05, 0.05); s.lineTo(0.12, -0.85); s.lineTo(0.02, -0.85); s.closePath(); return s; },
    snowflake: () => poly(Array.from({ length: 24 }, (_, i) => { const a = i / 24 * TAU, k = i % 4, r = k === 0 ? 1 : k === 2 ? 0.42 : 0.2 + 0.25 * (k === 1 ? 1 : 1); return [Math.sin(a) * r * 0.85, Math.cos(a) * r * 0.85]; })),
    bolt: () => poly([[0.15, 0.95], [-0.45, 0.02], [-0.02, 0.02], [-0.2, -0.95], [0.45, 0.12], [0.02, 0.12], [0.3, 0.95]]),
    note: () => { const s = new T.Shape(), n = 28; for (let i = 0; i <= n; i++) { const a = i / n * TAU; i ? s.lineTo(-0.2 + Math.cos(a) * 0.32, -0.55 + Math.sin(a) * 0.24) : s.moveTo(0.12, -0.55); }
      s.lineTo(0.12, 0.85); s.lineTo(0.55, 0.55); s.lineTo(0.55, 0.38); s.lineTo(0.2, 0.6); s.lineTo(0.2, -0.55); s.closePath(); return s; },
    skull: () => { const s = new T.Shape(); s.absarc(0, 0.15, 0.6, Math.PI * 1.2, Math.PI * 1.8 + TAU, false); s.lineTo(0.32, -0.6); s.lineTo(-0.32, -0.6); s.closePath();
      for (const [x, y, r] of [[-0.22, 0.12, 0.16], [0.22, 0.12, 0.16]]) { const h = new T.Path(); h.absarc(x, y, r, 0, TAU, true); s.holes.push(h); } return s; }
  };
  B.clips = (d) => {
    const g = new T.Group(), s0 = 0.08 * fit.w * d.size, geo = flat((CLIP[d.shape] || CLIP.bat)(), 0.24);
    geo.scale(s0, s0, s0 * (d.shape === 'bat' ? 0.5 : 0.7)); geo.computeVertexNormals();
    const n = Math.max(1, Math.min(3, Math.round(d.count))), y0 = fit.top - 0.3 * (fit.top - fit.bottom), z = fit.cz + 0.06 * fit.d;
    for (const s of [1, -1]) for (let i = 0; i < n; i++) {
      const y = y0 - i * s0 * 1.7, m = mesh(geo, i % 2 ? d.col2 : d.col); m.position.set(fit.cx + s * (sideAt(s, y, z) + 0.004), y, z - i * s0 * 0.4); m.rotation.set(0, s * Math.PI / 2, s * 0.25 - i * 0.2 * s); g.add(m); }
    return { g, bone: 'head' };
  };
  B.choker = (d) => {
    const g = new T.Group(), env = fit.neckEnv, NA = env.length, y = fit.chokerY, h = 0.016 * d.width, t = 0.0045, cz = fit.neckZ, pos = [], idx = [], uv = [], k = d.deco;
    const envAt = i => { const f = ((i % NA) + NA) % NA, a = Math.floor(f), q = f - a; return env[a] * (1 - q) + env[(a + 1) % NA] * q; };
    const R = (i, out) => { const an = i / NA * TAU, rr = envAt(i) + 0.003 + out; return [Math.sin(an) * rr, cz + Math.cos(an) * rr]; };
    const ring = (out, yy, v) => { const s = pos.length / 3; for (let i = 0; i <= NA; i++) { const [x, z] = R(i, out); pos.push(x, yy, z); uv.push(i / NA * 6, v); } return s; };
    const A = ring(0, y + h / 2, 1), Bo = ring(t, y + h / 2, 1), C = ring(t, y - h / 2, 0), D = ring(0, y - h / 2, 0);
    const quad = (a, b) => { for (let i = 0; i < NA; i++) idx.push(a + i, b + i, a + i + 1, a + i + 1, b + i, b + i + 1); };
    quad(A, Bo); quad(Bo, C); quad(C, D); quad(D, A);
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
    g.add(mesh(geo, d.col, { map: paint(Object.assign({}, d, { pat: d.pat === 'tip' ? 'plain' : d.pat }), d.col, { w: 256, h: 64, tile: 24, rings: 2 }) }));
    const front = (out = 0) => { const [x, z] = R(0, t + out); return new T.Vector3(x, y, z); };
    if (d.shape === 'spikes' || d.shape === 'studs') for (let q = -5; q <= 5; q++) { const an = q * 0.24, i = (Math.round(an / TAU * NA) + NA) % NA, [x, z] = R(i, t);
      const g2 = d.shape === 'spikes' ? new T.ConeGeometry(0.005 * k, 0.015 * k, 6) : new T.SphereGeometry(0.0042 * k, 8, 6); if (d.shape === 'spikes') { g2.rotateX(Math.PI / 2); g2.translate(0, 0, 0.007 * k); }
      const m = mesh(g2, d.col2); m.position.set(x, y, z); m.rotation.y = an; g.add(m); }
    if (d.shape === 'ring') { const m = mesh(new T.TorusGeometry(0.012 * k, 0.0028 * k, 8, 22), d.col2); m.position.copy(front(0.002)).add(new T.Vector3(0, -0.013 * k, 0)); g.add(m); }
    if (d.shape === 'bell') { const b = mesh(new T.SphereGeometry(0.012 * k, 14, 10), d.col2); b.position.copy(front(0.01 * k)).add(new T.Vector3(0, -0.014 * k, 0)); g.add(b);
      const slot = mesh(new T.BoxGeometry(0.014 * k, 0.002, 0.004), '#3a2a1a'); slot.position.copy(b.position).add(new T.Vector3(0, -0.004 * k, 0.011 * k)); g.add(slot); }
    if (d.shape === 'bow') { const b = bow(0.05 * k, d.col2, d.col3); b.position.copy(front(0.004)).add(new T.Vector3(0, -0.004, 0)); g.add(b); }
    if (d.shape === 'heart') { const hg = flat(CLIP.heart(), 0.3); hg.scale(0.018 * k, 0.018 * k, 0.018 * k); hg.computeVertexNormals(); const m = mesh(hg, d.col2); m.position.copy(front(0.006)).add(new T.Vector3(0, -0.02 * k, 0)); g.add(m); }
    if (d.shape === 'lace') {
      const lp = [], li = [], M = NA * 2;
      for (let i = 0; i <= M; i++) { const f = i / 2, [x, z] = R(f, t * 0.5), dd = 0.009 + 0.006 * Math.abs(Math.sin(i / M * Math.PI * 24)), out = 1 + 0.004 / Math.hypot(x, z - cz); lp.push(x, y - h / 2, z, x * out, y - h / 2 - dd, cz + (z - cz) * out); }
      for (let i = 0; i < M; i++) { const a = i * 2; li.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); }
      const lg = new T.BufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute(lp, 3)); lg.setIndex(li); lg.computeVertexNormals();
      g.add(new T.Mesh(lg, toon(d.col2, { side: T.DoubleSide }))); }
    return { g, bone: 'neck' };
  };
  B.wings = (d) => {
    const g = new T.Group(), k = 1.25 * d.size, anim = [], mem = paint(d, d.col, { w: 256, h: 256, tile: 30, tipFrom: 0.5, tipTo: 1 });
    mem.repeat.set(1 / (0.42 * k), 1 / (0.42 * k)); mem.offset.set(0.5, 0.45);
    for (const s of [1, -1]) {
      const piv = new T.Group(); piv.name = 'OC_wing' + (s > 0 ? 'L' : 'R'); piv.position.set(s * 0.05, fit.wingY, fit.wingZ - 0.02); g.add(piv);
      const inner = new T.Group(); inner.rotation.x = -0.18 - 0.25 * d.droop; piv.add(inner);
      if (d.shape === 'feather') {   // a fan of feathers, longest at the top, each a little puffy leaf
        for (let i = 0; i < 8; i++) { const t = i / 7, L = (0.18 + 0.24 * (1 - Math.abs(t - 0.25) * 1.2)) * k, lf = leaf({ len: L, wid: L * 0.32, th: 0.006 * k, prof: u => Math.pow(Math.sin(Math.PI * (0.08 + 0.92 * u)), 0.7), NA: 6, NB: 8 });
          const f = new T.Group(); f.rotation.z = -s * (0.5 + 1.6 * t); f.position.set(s * 0.008 * i * k, -0.01 * i * k, 0.002 * i);
          f.add(mesh(lf.front, d.col, { map: mem }), mesh(lf.back, d.col, { map: mem })); inner.add(f); }
      } else if (d.shape === 'butterfly') {
        for (const [ang, sz, yy] of [[0.55, 0.3, 0.03], [1.9, 0.2, -0.02]]) { const sh = new T.Shape(), n = 40; for (let i = 0; i <= n; i++) { const a = i / n * TAU, r = sz * k * (0.7 + 0.3 * Math.cos(a * 2)), x = Math.sin(a) * r * 0.75 + s * Math.sin(ang) * sz * k * 0.9, y = Math.cos(a) * r * 0.55 + Math.cos(ang) * sz * k * 0.9 + yy * k; i ? sh.lineTo(x, y) : sh.moveTo(x, y); }
          inner.add(mesh(flat(sh, 0.005 * k), d.col, { side: T.DoubleSide, map: mem })); }
      } else {
        const tips = [[0.36, 0.14], [0.3, -0.1], [0.18, -0.16], [0.06, -0.1]], sh = new T.Shape(), S = (x, y) => [s * x * k, y * k];
        sh.moveTo(...S(0, 0.03)); sh.quadraticCurveTo(...S(0.18, 0.22), ...S(...tips[0]));
        sh.quadraticCurveTo(...S(0.27, 0.04), ...S(...tips[1])); sh.quadraticCurveTo(...S(0.22, -0.05), ...S(...tips[2])); sh.quadraticCurveTo(...S(0.12, -0.07), ...S(...tips[3]));
        sh.quadraticCurveTo(...S(0.03, -0.04), ...S(0, -0.02)); sh.closePath();
        inner.add(mesh(flat(sh, 0.006 * k), d.col, { side: T.DoubleSide, map: mem }));
        for (const [x, y] of tips) { const { g: bone } = tube([new T.Vector3(0, 0, 0.004), new T.Vector3(s * x * k * 0.55, y * k * 0.55 + 0.02 * k, 0.005), new T.Vector3(s * x * k, y * k, 0.004)], u => 0.007 * k * (1 - 0.6 * u), 16, 6, Z); inner.add(mesh(bone, d.col2)); }
      }
      const base = s * (0.25 + 0.75 * d.spread);
      anim.push(t => { piv.rotation.y = base + s * 0.12 * d.flap * Math.sin(W2 * t); piv.rotation.z = -s * 0.05 * d.flap * Math.sin(W2 * t + 0.6); });
    }
    return { g, bone: 'chest', anim };
  };
  const TAIL = {
    cat: { r: u => 1 - 0.15 * u, th0: -0.75, tip: 'round' }, fox: { r: u => 0.55 + 1.7 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.98)), 0.7), th0: -0.6, tip: 'none', fluff: 0.5 },
    wolf: { r: u => 0.6 + 1.3 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.98)), 0.75), th0: -0.9, tip: 'none', fluff: 0.45 }, demon: { r: u => 0.55 * (1 - 0.6 * u), th0: -0.8, tip: 'spade' },
    dragon: { r: u => 1.5 * (1 - 0.85 * u) + 0.15, th0: -0.85, tip: 'none', spikes: 1 }, lion: { r: () => 0.45, th0: -0.8, tip: 'tuft' },
    curly: { r: u => 0.55 * (1 - 0.3 * u), th0: -0.5, tip: 'round', curl: 2.4 }, bunny: { pom: 1 },
    mermaid: { r: u => 1.7 * (1 - 0.72 * u) + 0.12, th0: -1.3, tip: 'fin', curl: 0.35 }
  };
  B.tail = (d) => {
    const S = TAIL[d.shape] || TAIL.cat, g = new T.Group(), o = new T.Vector3(0, fit.tailY, fit.tailZ + 0.01), R0 = 0.022 * d.thick, anim = [];
    const tex = paint(d, d.col, { tipFrom: 0.72, tipTo: 0.86, rings: 7, w: 128, h: 256, tile: 26 });
    if (S.pom) {   // a pom-pom: a lumpy ball on the hips
      const geo = new T.IcosahedronGeometry(0.06 * d.thick, 3), P = geo.attributes.position; for (let i = 0; i < P.count; i++) { const v = new T.Vector3().fromBufferAttribute(P, i), n = 1 + 0.12 * Math.sin(v.x * 140) * Math.sin(v.y * 130) * Math.sin(v.z * 150); v.multiplyScalar(n); P.setXYZ(i, v.x, v.y, v.z); } geo.computeVertexNormals();
      const piv = new T.Group(); piv.name = 'OC_tail0'; piv.position.copy(o).add(new T.Vector3(0, 0, -0.045 * d.thick)); piv.add(mesh(geo, d.col, { map: tex })); g.add(piv);
      anim.push(t => { piv.rotation.set(0.1 * Math.sin(W2 * t), 0.15 * d.sway * Math.sin(W2 * t * 0.5), 0); });
      return { g, bone: 'hips', anim };
    }
    // the path: a turtle from her lower back, back and down, then curling up by curl, waving by wave, leaning by side
    const M = 26, L = 0.58 * d.length, pts = [o.clone()]; let p = o.clone();
    for (let i = 1; i <= M; i++) { const t = i / M, th = S.th0 + (S.curl ?? 1) * d.curl * 2.3 * Math.pow(t, 1.2) + d.wave * 0.7 * Math.sin(t * TAU * 1.5);
      p = p.clone().add(new T.Vector3(d.side * 0.3 * L / M * t, Math.sin(th) * L / M, -Math.cos(th) * L / M)); pts.push(p); }
    const fl = Math.max(d.fluff, S.fluff || 0);
    const rad = (u, an) => R0 * S.r(u) * (1 + fl * (0.1 * Math.sin(an * 5 + u * 31) + 0.07 * Math.sin(u * 47)));
    const { g: geo, curve, segs, radial } = tube(pts, rad, 60, 12, X);
    const N = 7, bones = [], invs = []; let prev = null;
    for (let i = 0; i <= N; i++) { const b = new T.Bone(); b.name = 'OC_tail' + i; const at = curve.getPointAt(i / N); b.position.copy(prev ? at.clone().sub(prev) : at); (bones[i - 1] || g).add(b); bones.push(b); invs.push(new T.Matrix4().makeTranslation(-at.x, -at.y, -at.z)); prev = at; }
    const P = geo.attributes.position, si = [], sw = [];
    for (let v = 0; v < P.count; v++) { const ringN = Math.floor(v / (radial + 1)), u = v >= (segs + 1) * (radial + 1) ? (v === P.count - 2 ? 0 : 1) : ringN / segs, f = u * N, i0 = Math.min(N - 1, Math.floor(f)), w = f - i0; si.push(i0, i0 + 1, 0, 0); sw.push(1 - w, w, 0, 0); }
    geo.setAttribute('skinIndex', new T.Uint16BufferAttribute(si, 4)); geo.setAttribute('skinWeight', new T.Float32BufferAttribute(sw, 4));
    const skel = new T.Skeleton(bones, invs), [m, ol] = skinMesh(geo, d.col, skel, new T.Matrix4(), { map: tex });
    g.add(m, ol);
    const end = curve.getPointAt(1), tan = curve.getTangentAt(1), at = (obj, off = 0) => { obj.position.copy(tan).multiplyScalar(off); bones[N].add(obj); };
    // bones[N] sits at the tail's end, so a tip piece is placed about it
    if (S.tip === 'round') at(mesh(new T.SphereGeometry(rad(1, 0) * 1.1, 12, 8), d.pat === 'tip' ? d.col3 : d.col));
    if (S.tip === 'tuft') { const tg = new T.IcosahedronGeometry(0.03 * d.thick, 2); tg.scale(1, 1.4, 1); tg.applyQuaternion(new T.Quaternion().setFromUnitVectors(Y, tan)); at(mesh(tg, d.col2), 0.02); }
    if (S.tip === 'fin') {   // a mermaid's fluke: two lobes, flat across the tail's swing
      const fn = new T.Shape(); fn.moveTo(0, -0.01); fn.quadraticCurveTo(0.07, 0.02, 0.11, 0.1); fn.quadraticCurveTo(0.05, 0.06, 0, 0.035); fn.quadraticCurveTo(-0.05, 0.06, -0.11, 0.1); fn.quadraticCurveTo(-0.07, 0.02, 0, -0.01);
      const fg = flat(fn, 0.008), zA = new T.Vector3().crossVectors(X, tan).normalize(); fg.scale(d.thick, d.thick, 1); fg.applyMatrix4(new T.Matrix4().makeBasis(X, tan, zA)); at(mesh(fg, d.col2, { map: paint(d, d.col2, { tile: 18 }) }), -0.01); }
    if (S.tip === 'spade') {
      const sp = new T.Shape(); sp.moveTo(0, 0.07); sp.quadraticCurveTo(0.05, 0.025, 0.034, -0.004); sp.lineTo(0, 0.014); sp.lineTo(-0.034, -0.004); sp.quadraticCurveTo(-0.05, 0.025, 0, 0.07);
      const sg = flat(sp, 0.008), zA = new T.Vector3().crossVectors(X, tan).normalize(); sg.scale(d.thick, d.thick, 1); sg.applyMatrix4(new T.Matrix4().makeBasis(X, tan, zA)); at(mesh(sg, d.col2), -0.012); }
    if (S.spikes) for (let i = 1; i < 9; i++) {   // spines along the top of a dragon's tail, each on the bone nearest it
      const u = i / 10, pnt = curve.getPointAt(u), tn = curve.getTangentAt(u), up = new T.Vector3().crossVectors(X, tn).normalize().negate(), cg = new T.ConeGeometry(R0 * 0.5 * (1 - u), R0 * 1.6 * (1 - u * 0.7), 4);
      cg.applyQuaternion(new T.Quaternion().setFromUnitVectors(Y, up)); const bi = Math.round(u * N), bp = curve.getPointAt(bi / N);
      const c = mesh(cg, d.col2); c.position.copy(pnt).addScaledVector(up, rad(u, 0) * 0.9).sub(bp); bones[bi].add(c); }
    void end;
    anim.push(t => { for (let i = 1; i <= N; i++) { const a = W2 * t - i * 0.5; bones[i].rotation.set(0.05 * d.sway * Math.sin(a * 0.5 + 1), (0.08 + 0.02 * i) * d.sway * Math.sin(a), 0, 'YXZ'); } bones[0].rotation.set(0, 0.06 * d.sway * Math.sin(W2 * t), 0); });
    return { g, bone: 'hips', anim };
  };
  B.apron = (d) => {
    const sk2 = H.skirt && H.skirt(); if (!sk2) return null;
    const G0 = sk2.geometry, P = G0.attributes.position, SI = G0.attributes.skinIndex, SW = G0.attributes.skinWeight, NA = 56, row = NA + 1, NR = P.count / row - 1;
    if (NR % 1) return null;
    const half = Math.round(9 * d.width), i0 = NA / 2 - half, i1 = NA / 2 + half, j1 = Math.max(4, Math.round(NR * d.length)), pos = [], uv = [], si = [], sw = [], idx = [];
    for (let j = 0; j <= j1; j++) {
      let cz = 0; for (let i = 0; i < NA; i++) cz += P.getZ(j * row + i); cz /= NA;
      for (let i = i0; i <= i1; i++) { const v = j * row + i, x = P.getX(v), y = P.getY(v), z = P.getZ(v), dd = Math.hypot(x, z - cz) || 1, out = 0.007;
        pos.push(x + x / dd * out, y, z + (z - cz) / dd * out); uv.push((i - i0) / (i1 - i0), 1 - j / j1);
        si.push(SI.getX(v), SI.getY(v), SI.getZ(v), SI.getW(v)); sw.push(SW.getX(v), SW.getY(v), SW.getZ(v), SW.getW(v)); }
    }
    const n = i1 - i0 + 1; for (let j = 0; j < j1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i, b = a + n; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    geo.setAttribute('skinIndex', new T.Uint16BufferAttribute(si, 4)); geo.setAttribute('skinWeight', new T.Float32BufferAttribute(sw, 4)); geo.setIndex(idx); geo.computeVertexNormals();
    // its picture (v runs down from the waistband): the colour, a pattern, an edge, a heart pocket, scallops at the hem
    const tex = paint(Object.assign({}, d, { pat: d.pat === 'tip' || d.pat === 'rings' ? 'plain' : d.pat }), d.col, { w: 256, h: 256, tile: 34, after: (x, W, Hh) => {
      if (d.col2 !== d.col) { x.strokeStyle = d.col2; x.lineWidth = 8; x.beginPath(); x.moveTo(5, 0); x.lineTo(5, Hh - 30); x.moveTo(W - 5, 0); x.lineTo(W - 5, Hh - 30); x.stroke(); x.fillStyle = d.col2; x.fillRect(0, Hh - 44, W, 6); }
      if (d.shape === 'heart') { x.save(); x.translate(W / 2, Hh * 0.45); x.scale(34, -34); x.fillStyle = d.col3; x.fill(new Path2D('M0,-0.7 C-0.9,-0.1 -0.8,0.75 0,0.35 C0.8,0.75 0.9,-0.1 0,-0.7Z')); x.restore(); }
      if (d.shape !== 'plain') { x.globalCompositeOperation = 'destination-out'; x.fillRect(0, Hh - 22, W, 22); for (let q = 0; q < 9; q++) { x.globalCompositeOperation = 'source-over'; x.fillStyle = d.col2 !== d.col ? d.col2 : d.col; x.beginPath(); x.arc(14 + q * 28.5, Hh - 28, 15, 0, Math.PI); x.fill(); } } } });
    tex.flipY = true;
    const [m, ol] = skinMesh(geo, '#ffffff', body.skeleton, body.bindMatrix, { map: tex, alphaTest: 0.5, side: T.DoubleSide });
    const g = new T.Group(); g.add(m, ol);
    const topRing = []; for (let i = 0; i < NA; i++) topRing.push(new T.Vector3(P.getX(i), P.getY(i), P.getZ(i)));
    const backZ = Math.min(...topRing.map(v => v.z)), y = topRing[0].y;
    const tie = new T.Group(); const b = bow(0.1, d.col, d.col); b.rotation.y = Math.PI; b.position.set(0, y - 0.01, backZ - 0.012); tie.add(b);
    return { g, skinned: true, extra: { g: tie, bone: 'hips' } };
  };

  // ---------- wearing them ----------
  let worn = new Map();     // kind -> { d, made: [groups], anim: [fn] }
  let t = 0;
  function dropMade(rec) { for (const g of rec.made) { g.parent && g.parent.remove(g); g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(x => { if (x.map) x.map.dispose(); x.dispose(); }); }); } rec.made = []; rec.anim = []; }
  function place(out, rec) {
    if (!out) return;
    const f = rec.d.fit, put = (g, bone, skinned) => {
      if (skinned) { body.parent.add(g); g.position.copy(body.position); g.quaternion.copy(body.quaternion); }
      else {   // the fit moves it about its own middle
        const box = new T.Box3(); g.updateMatrixWorld(true); g.traverse(o => { if (o.isMesh && !o.userData.isOutline && o.geometry && !o.isSkinnedMesh) { o.geometry.computeBoundingBox(); box.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)); } });
        const c = box.isEmpty() ? new T.Vector3() : box.getCenter(new T.Vector3()), adj = new T.Group();
        adj.position.set(c.x + f.side, c.y + f.up, c.z + f.fwd); adj.scale.setScalar(f.size); adj.rotation.x = -f.tilt; g.position.sub(c); adj.add(g);
        adj.applyMatrix4(onBone(bone)); H.B(bone).add(adj); g = adj;
      }
      g.userData.ocPiece = rec.d.kind; rec.made.push(g);
    };
    put(out.g, out.bone, out.skinned);
    if (out.extra) put(out.extra.g, out.extra.bone, false);
    rec.anim = out.anim || [];
  }
  function build(rec) { dropMade(rec); if (!fit) measure(); const d = Object.assign({}, rec.d, { col: hue(rec.d.col), col2: hue(rec.d.col2), col3: hue(rec.d.col3) }); try { place(B[rec.d.kind](d), rec); } catch (e) { console.warn('piece', rec.d.kind, e); } poseAt(t); }
  function wear(d) { d = full(d); const old = worn.get(d.kind); if (old) dropMade(old); const rec = { d, made: [], anim: [] }; worn.set(d.kind, rec); build(rec); return d; }
  function remove(kind) { const r = worn.get(kind); if (r) { dropMade(r); worn.delete(kind); } }
  function clear() { for (const k of [...worn.keys()]) remove(k); }
  function refit() { measure(); for (const rec of worn.values()) build(rec); }
  function poseAt(time) { for (const rec of worn.values()) for (const f of rec.anim) f(time); }
  /* wear these designs for a moment (a picture), then put back what she wore: returns the undo */
  function preview(ds, keepOthers) {
    const was = worn; worn = new Map();
    for (const rec of was.values()) { if (keepOthers && !ds.some(x => x.kind === rec.d.kind)) worn.set(rec.d.kind, rec); else rec.made.forEach(g => { g.visible = false; }); }
    for (const d of ds) { const rec = { d: full(d), made: [], anim: [] }; worn.set(rec.d.kind, rec); build(rec); }
    return () => { for (const [k, rec] of worn) if (was.get(k) !== rec) dropMade(rec); worn = was; for (const rec of worn.values()) rec.made.forEach(g => { g.visible = true; }); poseAt(t); };
  }
  let sig = '', wait = 0;
  function watch(dt) {
    wait -= dt; if (wait > 0) return; wait = 0.3;
    const head = H.headAnchor().children.find(o => o.name === 'Head'), skirt = H.skirt && H.skirt();
    const s = body.morphTargetInfluences.map(v => v.toFixed(3)).join() + '|' + (head ? head.uuid : '') + '|' + (skirt ? skirt.uuid : '') + '|' + skin();
    if (s !== sig) { const first = !sig; sig = s; if (worn.size || first) refit(); }
  }
  function tick(dt) { t = (t + dt) % (LOOP * 100); watch(dt); poseAt(t); for (const rec of worn.values()) for (const g of rec.made) g.traverse(o => { if (o.userData.isOutline) o.visible = H.outlineOn(); }); }

  return {
    ready, wear, remove, clear, refit, tick, poseAt, preview, patTile: (i, c) => patTile(i, c),
    worn: () => [...worn.values()].map(r => r.d),
    get: kind => worn.get(kind) && worn.get(kind).d,
    animated: () => { const out = []; for (const rec of worn.values()) for (const g of rec.made) g.traverse(o => { if (/^OC_(tail|wing)/.test(o.name)) out.push(o); }); return out; },
    measure: () => measure(),
    get fit() { return fit; }
  };
}
