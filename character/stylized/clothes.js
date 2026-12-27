/* Made clothes for the new body (character/wip): procedural shirts, pants, skirts, dresses, bell sleeves, belts and
   keychain charms. Read src/character/wip/README.md ("Made clothes").

   Nothing is listed here: the colours come from the accessory engines' themes (GrugJewelry.THEMES), the patterns from
   their pattern sheet (GRUG_PATTERNS) and the charms from their charm set (GrugJewelry.CHARMS), all read at runtime from
   character/acc/ through the hidden studio frame (GrugAcc.engine()).

   A design is plain data (DESIGN below: kinds, colours, pattern, details), so it saves in the character's JSON and is
   drawn again the same way. What it makes:
   - a shirt and a pants template (585 x 559, the Roblox layout), handed to the page as if uploaded: the atlas, the
     texture looks, the bell-bottom pants legs and the exports all work on them unchanged;
   - shapes the templates can't give: a skirt (also the bottom of a dress), bell sleeves on the forearms, a belt and a
     keychain charm. Each is fitted to her body as the sliders have it (measured from the mesh, rebuilt when they change)
     and skinned to her skeleton, so it moves with every animation. */

const TAU = Math.PI * 2;
const rngOf = seed => { let a = seed >>> 0 || 1; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const hexRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const rgbHex = c => '#' + c.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const lum = h => { const [r, g, b] = hexRgb(h); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; };
const shade = (h, k) => rgbHex(hexRgb(h).map(v => k < 0 ? v * (1 + k) : v + (255 - v) * k));
const mix = (a, b, t) => rgbHex(hexRgb(a).map((v, i) => v + (hexRgb(b)[i] - v) * t));
const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export const TOPS = [['tee', 'Tee'], ['long', 'Long sleeves'], ['bell', 'Bell sleeves'], ['tank', 'Tank'], ['crop', 'Crop'], ['none', 'None']];
export const BOTTOMS = [['pants', 'Pants'], ['shorts', 'Shorts'], ['skirt', 'Skirt'], ['dress', 'Dress'], ['none', 'None']];
const TOP_DETAILS = ['plain', 'stripes', 'band', 'placket', 'chevron', 'blocks', 'raglan', 'emblem', 'sides'];
const BOTTOM_DETAILS = ['plain', 'sidestripe', 'cuffs', 'pockets', 'patches', 'blocks', 'cargo'];
const SKIRT_SHAPES = [['aline', 'A-line'], ['pleated', 'Pleated'], ['tiered', 'Tiered'], ['pencil', 'Pencil']];

export function makeClothes(ctx) {
  const { THREE, soft, state, el, $, pills, slider, toast, body, B, root, morphed, ramp, outlineMat, OUTLINE, getFrame, setLegs, wardClear, paintAtlas, AW, CLEAR_X, onDesign } = ctx;
  let J = null, PAT = null, ready = null; const CHARM_IMG = {};
  let design = null;                  // the current design (null: none made yet)
  let myShirt = null, myPants = null; // the canvases handed to the page: when state.shirt / state.pants is something else, that part is off

  // ---------- the sources: themes, patterns and charms from the accessory engines ----------
  function load() {
    if (ready) return ready;
    ready = (async () => {
      let W = getFrame();
      for (let i = 0; i < 600 && !(W && W.GrugAcc); i++) { await new Promise(r => setTimeout(r, 100)); W = getFrame(); }   // the hidden studio is still loading
      if (!W || !W.GrugAcc) throw new Error('studio not ready');
      ({ J } = await W.GrugAcc.engine());
      const P = W.GRUG_PATTERNS, img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = P.src; });
      const c = el('canvas', { width: img.width, height: img.height }), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
      PAT = { n: P.n, cols: P.cols, T: P.tile, data: x.getImageData(0, 0, c.width, c.height), w: c.width, cache: new Map() };
      // the charms' own pictures (with their sticker outline), loaded once
      await Promise.all(J.CHARMS.filter(c => c && c.id).map(c => new Promise(ok => { const i = new Image(); i.onload = () => { CHARM_IMG[c.id] = i; ok(); }; i.onerror = () => ok(); i.src = c.outline || c.src; })));
    })().catch(e => { ready = null; throw e; });
    return ready;
  }
  const THEME_IDS = () => Object.keys(J.THEMES);
  // a pattern tile as a see-through overlay in one colour: the pattern's dark parts become the colour (at most K of the way)
  function patTile(idx, col, K = 0.55) {
    const key = idx + col + K; if (PAT.cache.has(key)) return PAT.cache.get(key);
    const T = PAT.T, c = el('canvas', { width: T, height: T }), x = c.getContext('2d'), im = x.createImageData(T, T), [r, g, b] = hexRgb(col);
    const ox = (idx % PAT.cols) * T, oy = Math.floor(idx / PAT.cols) * T, D = PAT.data.data;
    for (let y = 0; y < T; y++) for (let xx = 0; xx < T; xx++) { const L = D[((oy + y) * PAT.w + ox + xx) * 4] / 255, p = (y * T + xx) * 4; im.data[p] = r; im.data[p + 1] = g; im.data[p + 2] = b; im.data[p + 3] = Math.round((1 - L) * K * 255); }
    x.putImageData(im, 0, 0); PAT.cache.set(key, c); return c;
  }
  function patFill(x, idx, col, px, py) {   // a CanvasPattern scaled so one tile is px wide (and py tall)
    const p = x.createPattern(patTile(idx, col), 'repeat'); p.setTransform(new DOMMatrix().scale(px / PAT.T, (py || px) / PAT.T)); return p;
  }
  // a pattern going round a tube: a whole number of tiles across W, so the join where the picture wraps doesn't show
  const wrapPx = (W, px) => W / Math.max(1, Math.round(W / px));

  // ---------- a random design ----------
  function pick(r, a) { return a[Math.floor(r() * a.length)]; }
  function wpick(r, o) { let s = 0; for (const k in o) s += o[k]; let t = r() * s; for (const k in o) { t -= o[k]; if (t <= 0) return k; } return Object.keys(o)[0]; }
  // ---------- colours: harmonies (OKLCH) and the accessory themes ----------
  // An outfit gets one palette of 2 to 5 colours in roles: dom (about 60%: the biggest piece), sec (30%: the other
  // piece), acc (10%: details, belt, shoes, extras), and a light and a dark for trims, soles and underwear. Harmonies
  // are made in OKLCH, where lightness and chroma look the same at every hue, so the colours sit together evenly:
  // monochrome (one hue, light to dark), mono + pop (one hue and a splash of another), analogous (neighbours on the
  // wheel), complementary (opposites, one muted), split-complementary, triadic (muted), neutrals + one pop, pastel.
  const SCHEMES = [['mono', 'Monochrome'], ['monopop', 'Mono + pop'], ['analog', 'Analogous'], ['comp', 'Complementary'], ['split', 'Split'], ['triad', 'Triadic'], ['neutral', 'Neutral + pop'], ['pastel', 'Pastel']];
  const SCHEME_W = { mono: 1.2, monopop: 2.2, analog: 2, comp: 1.6, split: 1.2, triad: 0.8, neutral: 1.6, pastel: 1.2 };
  function oklch(L, C, h) {     // OKLCH → '#rrggbb', chroma lowered until it fits sRGB
    for (let c = C; c >= 0; c -= 0.005) {
      const a = c * Math.cos(h * Math.PI / 180), b = c * Math.sin(h * Math.PI / 180);
      const l_ = L + 0.3963377774 * a + 0.2158037573 * b, m_ = L - 0.1055613458 * a - 0.0638541728 * b, s_ = L - 0.0894841775 * a - 1.2914855480 * b;
      const l = l_ ** 3, m = m_ ** 3, q = s_ ** 3;
      const lin = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * q, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * q, -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * q];
      if (lin.every(v => v >= -0.001 && v <= 1.001)) return rgbHex(lin.map(v => 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(Math.max(0, v), 1 / 2.4) - 0.055)));
    }
    return rgbHex([L * 255, L * 255, L * 255]);
  }
  function oklab(hex) {
    const [R, G, Bc] = hexRgb(hex).map(v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * Bc), m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * Bc), q = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * Bc);
    return [0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * q, 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * q, 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * q];
  }
  const cdist = (a, b) => { const A = oklab(a), Bb = oklab(b); return Math.hypot(A[0] - Bb[0], A[1] - Bb[1], A[2] - Bb[2]); };
  const hueOf = hex => { const [, a, b] = oklab(hex); return (Math.atan2(b, a) * 180 / Math.PI + 360) % 360; };
  const chromaOf = hex => { const [, a, b] = oklab(hex); return Math.hypot(a, b); };
  function harmony(r, scheme) {
    const h = r() * 360, j = () => (r() - 0.5) * 16, NL = [0.95 + r() * 0.03, 0.22 + r() * 0.08], warm = r() < 0.5;
    const neutralL = oklch(NL[0], 0.012, warm ? 80 : 250), neutralD = oklch(NL[1], 0.02, warm ? 50 : 260);
    let dom, sec, acc, light = neutralL, dark = neutralD;
    if (scheme === 'mono') { const c = 0.09 + r() * 0.07; dom = oklch(0.5 + r() * 0.15, c, h); sec = oklch(0.8 + r() * 0.08, c * 0.6, h + j()); acc = oklch(0.32 + r() * 0.08, c, h + j()); dark = oklch(0.25, c * 0.5, h); }
    else if (scheme === 'monopop') { const c = 0.08 + r() * 0.07; dom = oklch(0.45 + r() * 0.2, c, h); sec = oklch(0.78 + r() * 0.1, c * 0.55, h + j()); acc = oklch(0.68 + r() * 0.1, 0.17, h + (r() < 0.5 ? 1 : -1) * (40 + r() * 60)); dark = oklch(0.26, c * 0.6, h); }
    else if (scheme === 'analog') { const c = 0.1 + r() * 0.06, s = r() < 0.5 ? 1 : -1; dom = oklch(0.55 + r() * 0.15, c, h); sec = oklch(0.72 + r() * 0.12, c * 0.8, h + s * 30); acc = oklch(0.6 + r() * 0.15, c * 1.2, h + s * 58); }
    else if (scheme === 'comp') { dom = oklch(0.4 + r() * 0.25, 0.05 + r() * 0.05, h); sec = oklch(0.85 + r() * 0.08, 0.03, h + 20); acc = oklch(0.65 + r() * 0.12, 0.16, h + 180 + j()); }
    else if (scheme === 'split') { dom = oklch(0.5 + r() * 0.15, 0.1, h); sec = oklch(0.75 + r() * 0.1, 0.08, h + 150); acc = oklch(0.65 + r() * 0.1, 0.15, h + 210); }
    else if (scheme === 'triad') { dom = oklch(0.55 + r() * 0.15, 0.08, h); sec = oklch(0.75 + r() * 0.1, 0.06, h + 120); acc = oklch(0.65 + r() * 0.1, 0.15, h + 240); }
    else if (scheme === 'neutral') { dom = r() < 0.5 ? oklch(0.88 + r() * 0.06, 0.02 + r() * 0.02, 70 + r() * 20) : oklch(0.3 + r() * 0.12, 0.02 + r() * 0.03, 240 + r() * 40); sec = r() < 0.5 ? oklch(0.6 + r() * 0.15, 0.03, 60 + r() * 30) : oklch(0.94, 0.01, 90); acc = oklch(0.62 + r() * 0.12, 0.17 + r() * 0.04, h); }
    else { const c = 0.06 + r() * 0.03; dom = oklch(0.86 + r() * 0.05, c, h); sec = oklch(0.88 + r() * 0.05, c, h + (r() < 0.5 ? 60 : 120)); acc = oklch(0.8, c * 1.5, h + 200 + j()); dark = oklch(0.4, 0.06, h); }
    return { scheme, dom, sec, acc, light, dark, metal: warm || hueOf(dom) < 100 ? '#d4af37' : '#c8ccd2' };
  }
  function fromTheme(r, id) {       // the accessory engines' own themes, put in the same roles
    const T = J.THEMES[id], cols = T.cols.slice().sort(() => r() - 0.5), byL = cols.slice().sort((a, b) => lum(a) - lum(b));
    let acc = cols[2]; if (Math.abs(lum(acc) - lum(cols[0])) < 0.12) acc = cols[3] || shade(acc, lum(acc) > 0.5 ? -0.4 : 0.5);
    return { scheme: id, dom: cols[0], sec: cols[1], acc, light: lum(byL[byL.length - 1]) > 0.8 ? byL[byL.length - 1] : '#f4f4f2', dark: lum(byL[0]) < 0.3 ? byL[0] : '#1f1a17', metal: T.metal && T.metal.length ? pick(r, T.metal) : '#c8ccd2' };
  }
  // Muddy yellows and olives (mustard, khaki, "puke" green: OKLCH hue 75-130, not light) read badly on clothes: a
  // yellow is lifted to a clean butter, an olive turned to a fresh green
  const lch = hex => { const [L] = oklab(hex); return [L, chromaOf(hex), hueOf(hex)]; };
  function clean(hex) {
    const [L, C, h] = lch(hex);
    if (C > 0.035 && h >= 72 && h <= 132 && L < 0.84) return h < 102 ? oklch(Math.max(L, 0.88), Math.min(0.14, C + 0.02), 95) : oklch(Math.max(0.55, L), Math.max(0.1, C), 150);
    return hex;
  }
  // a colour close to another, for the parts of one piece (its trim, its pattern, its details): the same hue lighter or
  // darker, or a neighbouring hue (purple with pink, blue with teal), never a clash
  function near(hex, r) {
    const [L, C, h] = lch(hex), up = L < 0.55;
    if (C < 0.03 || r() < 0.5) return clean(oklch(Math.min(0.95, Math.max(0.2, L + (up ? 1 : -1) * (0.16 + r() * 0.12))), C * 0.95, h));
    return clean(oklch(Math.min(0.92, Math.max(0.3, L + (r() - 0.5) * 0.16)), Math.max(0.06, C), h + (r() < 0.5 ? 1 : -1) * (24 + r() * 22)));
  }
  function makePalette(r, scheme) { const P = J.THEMES[scheme] ? fromTheme(r, scheme) : harmony(r, scheme); for (const k of ['dom', 'sec', 'acc', 'light', 'dark']) P[k] = clean(P[k]); return P; }
  const schemeLabel = k => (SCHEMES.find(x => x[0] === k) || [])[1] || (J.THEMES[k] && J.THEMES[k].label) || k;
  // the colours each piece gets from the palette (60 / 30 / 10)
  function dress(d, P, r) {
    const topBig = d.bottom.kind === 'dress' || r() < 0.45, T = d.top, Bt = d.bottom;
    const tone = (c, k) => lum(c) > 0.55 ? shade(c, -k) : shade(c, k + 0.1);
    T.main = topBig ? P.dom : P.sec; Bt.main = d.bottom.kind === 'dress' ? P.dom : topBig ? P.sec : P.dom;
    if (d.bottom.kind === 'dress') T.main = Bt.main = P.dom;
    // inside one piece the colours stay close (near): the palette's contrast is between the pieces and in the small
    // things (belt, shoes, extras)
    for (const g of [T, Bt]) {
      g.acc = near(g.main, r); g.patCol = near(g.main, r);
      g.trim = r() < 0.6 ? near(g.main, r) : (lum(g.main) > 0.7 ? P.dark : P.light); g.metal = P.metal;
    }
    d.palette = P; d.belt = Object.assign(d.belt || {}, { col: r() < 0.6 ? P.dark : P.acc, metal: P.metal });
    d.under = r() < 0.6 ? P.light : r() < 0.5 ? P.acc : P.dark;
    return d;
  }
  function charmFor(r, d) {
    const all = J.CHARMS.filter(c => c && c.id), mine = all.filter(c => c.theme === d.theme);
    if (mine.length && r() < 0.7) return pick(r, mine).id;
    const fam = famOf(d.palette ? d.palette.acc : '#ff6fa8'), match = all.filter(c => (c.fam || []).includes(fam));
    return (match.length ? pick(r, match) : pick(r, all)).id;
  }
  function famOf(hex) {          // a colour word, as the charms list their colours
    const L = lum(hex), C = chromaOf(hex), h = hueOf(hex);
    if (C < 0.03) return L > 0.75 ? 'white' : L < 0.25 ? 'black' : 'grey';
    if (h < 20 || h >= 345) return L > 0.7 ? 'pink' : 'red'; if (h < 70) return L < 0.45 ? 'brown' : 'orange'; if (h < 115) return 'yellow';
    if (h < 165) return 'green'; if (h < 215) return 'teal'; if (h < 285) return 'blue'; if (h < 320) return 'purple'; return 'pink';
  }
  function randomPart(r, which) {
    const d = { pat: r() < 0.45 ? Math.floor(r() * PAT.n) : -1, patPx: Math.round(18 + r() * 26) };
    if (which === 'top') {
      d.kind = wpick(r, { tee: 3, long: 2, bell: 1.6, tank: 1.2, crop: 1.6 });
      d.detail = pick(r, TOP_DETAILS); d.hem = r() < 0.6; d.cuffs = r() < 0.6; d.bell = 0.35 + r() * 0.5;
    } else {
      d.kind = wpick(r, { pants: 3, shorts: 1.6, skirt: 2, dress: 1.4 });
      d.detail = pick(r, BOTTOM_DETAILS); d.waist = r() < 0.7;
      d.shape = pick(r, SKIRT_SHAPES)[0]; d.len = d.kind === 'dress' ? 0.3 + r() * 0.55 : 0.15 + r() * 0.6; d.flare = d.shape === 'pencil' ? 0.05 : 0.25 + r() * 0.6; d.fit = d.shape === 'pencil' ? 0.05 : 0.15 + r() * 0.5;
      d.legs = wpick(r, { bell: 2, straight: 1.5, tight: 1 }); d.legWidth = 0.3 + r() * 0.7; d.legFrom = 0.3 + r() * 0.6; d.legLoose = r() * 0.5;
    }
    return d;
  }
  function randomDesign(seed, scheme) {
    const r = rngOf(seed); scheme = scheme || (r() < 0.2 ? pick(r, THEME_IDS()) : wpick(r, SCHEME_W));
    const d = { kind: 'grug-made-clothes', version: 2, seed, theme: scheme, top: randomPart(r, 'top'), bottom: randomPart(r, 'bottom'), belt: { on: r() < 0.45 } };
    if (state.him && r() < 0.95) { if (/skirt|dress/.test(d.bottom.kind)) d.bottom.kind = r() < 0.7 ? 'pants' : 'shorts'; if (/bell|crop/.test(d.top.kind)) d.top.kind = r() < 0.6 ? 'tee' : 'long'; if (d.bottom.legs === 'bell') d.bottom.legs = 'straight'; }     // skirts, bells and crops only now and then on him
    if (d.bottom.kind === 'dress') { d.top.kind = d.top.kind === 'crop' ? 'tee' : d.top.kind; d.belt.on = r() < 0.5; }
    dress(d, makePalette(r, scheme), r);
    if (d.top.detail === 'emblem') d.top.charm = charmFor(r, d);
    d.charm = { on: d.belt.on && r() < 0.75, id: charmFor(r, d) };
    return d;
  }
  function recolour(seed) { const r = rngOf(seed); dress(design, makePalette(r, design.theme), r); }

  // ---------- the rest of the look: shoes and extras, matched to the palette ----------
  const SHOE_W = { sandals: 3, sneakers: 2, boots: 1.4, slippers: 0.6, none: 0.4 };
  function randomShoes(r, P) {
    const kind = wpick(r, SHOE_W), upper = pick(r, [P.acc, P.acc, P.dark, P.sec, P.dom]);
    return { kind, upper, sole: lum(upper) > 0.6 ? P.dark : r() < 0.6 ? P.light : P.dark, platform: r() < 0.6 ? r() : 0, heel: r() < 0.5 ? r() : 0, bootTop: r() };
  }
  const EXTRA_P = { eyewear: 0.5, sound: 0.35, earrings: 0.55, necklaces: 0.45, purses: 0.2 }, BODY_P = { belts: 0.35, keychains: 0.25, wrists: 0.45, anklets: 0.35 };   // the second list: only as new pieces (gear-wear.js)
  function mainColOf(kind, d) {   // the colour a piece mostly shows
    if (!d) return null;
    if (kind === 'eyewear') return d.build >= 0.66 && d.strap ? d.strap : d.frame;
    if (kind === 'sound') return d.cupCol; if (kind === 'necklaces') return d.cordCol; if (kind === 'purses') return d.body;
    if (kind === 'earrings') { const it = (d.items || d.seq || []).find(e => e && e.col); return it ? it.col : d.metal; }
    return null;
  }
  const HAIR_P = { caps: 0.4, bands: 0.35, bows: 0.18, clips: 0.2, rear: 0.2 };   // fashion hats and hair pieces (head-wear.js) and back pieces (back.js), once they are in gear.js
  async function randomExtras(r, P) {
    const W = getFrame(), A = W.GrugStudio.accessories, E = await W.GrugAcc.engine(), out = {}, targets = [P.acc, P.sec, P.dom, P.light, P.dark];
    const nStart = (A.glasses || []).length;
    for (const [kind, p] of [...Object.entries(EXTRA_P), ...Object.entries(HAIR_P).concat(Object.entries(BODY_P)).filter(([k]) => ctx.gear && ctx.gear().has(k))]) {
      if (r() > p || (['sound', 'bands', 'caps'].includes(kind) && ctx.hatOn && ctx.hatOn()) || (['bands', 'caps'].includes(kind) && (out.sound || out.caps || out.eyewear && (out.eyewear.design || out.eyewear).up))) { out[kind] = null; continue; }
      if (ctx.gear && ctx.gear().has(kind)) {   // the new pieces (gear.js): the one nearest the outfit's colours
        const L = ctx.gear().find(kind, Math.floor(r() * 5000), 40).items, sc = it => Math.min(...targets.map((t, k) => cdist(it.main, t) + k * 0.015)) + r() * 0.03; out[kind] = L.map(it => [sc(it), it]).sort((a, b) => a[0] - b[0])[0][1]; continue; }
      let best = null, bs = 1e9; const base = Math.floor(r() * 150);
      for (let i = 0; i < 36; i++) {
        const n = (kind === 'eyewear' ? nStart : 0) + base + i, seed = kind + '-' + n; let d = null;
        // the piece's design, made the same way the studio's Clothing layer makes it (accessories.js design())
        try { if (kind === 'eyewear') { const g = E.GE.random(seed); d = E.GE.validate(g.d || g).d; } else { const g = E.J.random(kind, seed), v = E.J.validate(kind, g.d || g, (g.d || g).brand); d = v.d || v; } } catch (e) { continue; }
        const c = mainColOf(kind, d); if (!c || c[0] !== '#') continue;
        const sc = Math.min(...targets.map((t, k) => cdist(c, t) + k * 0.015)) + r() * 0.02;
        if (sc < bs) { bs = sc; best = n; }
      }
      out[kind] = best;
    }
    return out;
  }
  const frameWorn = k => { try { return !!getFrame().GrugAcc.worn()[k]; } catch (e) { return false; } };
  async function wearExtras(x) {
    const A = getFrame().GrugStudio.accessories;
    for (const [kind, n] of Object.entries(x)) { try { if (ctx.gear && ctx.gear().has(kind)) { if (n) await ctx.gear().wear(n); else { ctx.gear().takeOff(kind); if (frameWorn(kind)) await A.remove(kind); } } else if (n == null) await A.remove(kind); else await A.wear(kind, n); } catch (e) { console.warn('extra', kind, e); } }
    ctx.rebuildHead && ctx.rebuildHead();
  }
  async function surprise(seed) {
    if (ctx.onSurprise) await ctx.onSurprise();
    const d = randomDesign(seed), r = rngOf(seed + 7); if (ctx.gear && ctx.gear() && ctx.gear().has('belts')) { d.belt.on = d.charm.on = false; ank.L = []; ank.R = []; buildAnklets(); }   // her belt is one of the new ones
    apply(d, true); toast(describe(d));
    if (ctx.setShoes) { const s = randomShoes(r, d.palette); if (state.him) { s.platform = s.heel = 0; if (s.kind === 'none') s.kind = 'sneakers'; } ctx.setShoes(s); }
    try { await wearExtras(await randomExtras(r, d.palette)); } catch (e) { console.warn('extras', e); }
  }

  // ---------- painting the templates ----------
  const TPL = ctx.TPL;
  const SHOULDER_TOP = 1.56, LEG_LOW = 0.07;
  const hemZ = () => state.shortTop ? 1.10 : 0.875;
  const torsoV = z => (SHOULDER_TOP - z) / (SHOULDER_TOP - hemZ());     // a height on the torso panels: 0 at the shoulders' top, 1 at the top's hem
  const legV = z => (hemZ() - z) / (hemZ() - LEG_LOW);                  // on the leg panels: 0 at the hem (the waist), 1 at the ankle
  function base(d) { return { main: d.main, acc: d.acc, trim: d.trim, pat: d.pat, patCol: d.patCol, patPx: d.patPx }; }
  // fill a rect's rows v0..v1 (0..1 of its height) with the main colour and the pattern
  function cloth(x, R, v0, v1, d, col) {
    const [rx, ry, rw, rh] = R, y0 = ry + Math.round(rh * Math.max(0, v0)), y1 = ry + Math.round(rh * Math.min(1, v1)); if (y1 <= y0) return;
    x.fillStyle = col || d.main; x.fillRect(rx, y0, rw, y1 - y0);
    if (d.pat >= 0 && !col) { x.fillStyle = patFill(x, d.pat, d.patCol, d.patPx); x.fillRect(rx, y0, rw, y1 - y0); }
  }
  function band(x, R, v, px, col) { const [rx, ry, rw, rh] = R, y = ry + Math.round(rh * v); x.fillStyle = col; x.fillRect(rx, Math.max(ry, y - px / 2), rw, px); }
  const SIDES4 = ['F', 'B', 'L', 'R'];

  // underwear: a bra when there's no top, briefs under a skirt, a dress or nothing, in the underwear colour
  // her underwear's look: its colour, and a pattern if she picked one (design.underPat); off: nothing, the censor bars show
  const underOf = col => ({ main: col, pat: design && design.underPat >= 0 ? design.underPat : -1, patCol: (design && design.underPatCol) || shade(col, -0.22), patPx: 20 });
  function paintBra(col) {
    const c = el('canvas', { width: 585, height: 559 }), x = c.getContext('2d'), u = underOf(col);
    if (state.him || (design && design.underOff)) return c;   // he goes without a bra
    for (const s of SIDES4) cloth(x, TPL.torso[s], torsoV(1.43), torsoV(1.24), u);
    for (const s of ['F', 'B']) { const [rx, ry, rw, rh] = TPL.torso[s]; x.fillStyle = col; for (const sx of [0.28, 0.72]) x.fillRect(rx + rw * sx - 4, ry, 8, rh * torsoV(1.43)); }
    x.fillStyle = shade(col, -0.25); for (const s of SIDES4) band(x, TPL.torso[s], torsoV(1.24), 4, shade(col, -0.25));
    return c;
  }
  function paintBriefs(x, col) {
    if (design && design.underOff) return;
    const u = underOf(col), v0 = Math.max(0, legV(0.97)), v1 = legV(0.80);
    for (const set of ['right', 'left']) { for (const s of SIDES4) cloth(x, TPL[set][s], v0, v1, u); for (const s of SIDES4) band(x, TPL[set][s], v0 + 0.01, 4, shade(col, -0.25)); }
    if (!state.shortTop) for (const s of SIDES4) cloth(x, TPL.torso[s], torsoV(0.97), 1, u);
  }
  function paintShirt(t) {
    const c = el('canvas', { width: 585, height: 559 }), x = c.getContext('2d');
    if (!t || t.kind === 'none') return paintBra(design.under || '#f4f4f2');
    const vEnd = t.kind === 'crop' ? torsoV(1.27) : 1;
    // the torso
    for (const s of SIDES4) cloth(x, TPL.torso[s], 0, vEnd, t, t.detail === 'sides' && (s === 'L' || s === 'R') ? t.acc : null);
    cloth(x, TPL.torso.U, 0, 1, t); if (vEnd >= 1) cloth(x, TPL.torso.D, 0, 1, t);
    // the sleeves: how far down the arm (0 the shoulder, 1 the wrist)
    const sl = { tee: 0.4, long: 1, bell: 1, tank: 0, crop: t.cuffs ? 0.32 : 0 }[t.kind] ?? 0.4;
    for (const set of ['right', 'left']) {
      if (sl > 0) { for (const s of SIDES4) cloth(x, TPL[set][s], 0, sl, t, t.detail === 'raglan' ? t.acc : null); cloth(x, TPL[set].U, 0, 1, t, t.detail === 'raglan' ? t.acc : null); if (sl >= 1) cloth(x, TPL[set].D, 0, 1, t); }
      if (sl > 0 && t.cuffs && t.kind !== 'bell') for (const s of SIDES4) band(x, TPL[set][s], sl - 0.03, 7, t.trim);
      if (sl > 0 && t.detail === 'stripes') for (const s of SIDES4) for (const v of [0.18, 0.3]) if (v < sl - 0.06) band(x, TPL[set][s], v, 5, t.acc);
    }
    // details on the front (and round the body)
    const F = TPL.torso.F, [fx, fy, fw, fh] = F;
    if (t.detail === 'stripes') for (const s of SIDES4) for (const v of [0.42, 0.56, 0.7]) if (v < vEnd - 0.06) band(x, TPL.torso[s], v, 9, t.acc);
    if (t.detail === 'band') for (const s of SIDES4) band(x, TPL.torso[s], Math.min(vEnd - 0.12, torsoV(1.36)), 18, t.acc);
    if (t.detail === 'blocks') for (const s of SIDES4) cloth(x, TPL.torso[s], Math.min(vEnd, torsoV(1.24)), vEnd, t, t.acc);
    if (t.detail === 'placket') { x.fillStyle = t.acc; x.fillRect(fx + fw / 2 - 6, fy + 18, 12, fh * vEnd - 18); x.fillStyle = t.trim; for (let y = fy + 30; y < fy + fh * vEnd - 8; y += 20) { x.beginPath(); x.arc(fx + fw / 2, y, 3.2, 0, TAU); x.fill(); } }
    if (t.detail === 'chevron') { x.strokeStyle = t.acc; x.lineWidth = 12; x.beginPath(); x.moveTo(fx, fy + fh * 0.25); x.lineTo(fx + fw / 2, fy + fh * Math.min(vEnd - 0.1, 0.62)); x.lineTo(fx + fw, fy + fh * 0.25); x.stroke(); }
    if (t.detail === 'emblem' && t.charm) {
      const im = CHARM_IMG[t.charm]; if (im) { const s = 46; x.drawImage(im, fx + fw / 2 - s / 2, fy + fh * Math.min(0.48, vEnd * 0.55) - s / 2, s, s); }
    }
    if (t.hem) for (const s of SIDES4) band(x, TPL.torso[s], vEnd - 0.025, 8, t.trim);
    return c;
  }
  function paintPants(b, top) {
    const c = el('canvas', { width: 585, height: 559 }), x = c.getContext('2d');
    if (!b || b.kind === 'none' || b.kind === 'skirt' || b.kind === 'dress') { paintBriefs(x, design.under || '#f4f4f2'); return c; }
    const under = false, d = b;
    const vEnd = b.kind === 'shorts' ? legV(0.62) : 1;
    for (const s of SIDES4) cloth(x, TPL.torso[s], 0, 1, d); cloth(x, TPL.torso.D, 0, 1, d);
    for (const set of ['right', 'left']) {
      const outer = set === 'right' ? 'R' : 'L';
      for (const s of SIDES4) cloth(x, TPL[set][s], 0, vEnd, d);
      cloth(x, TPL[set].U, 0, 1, d); if (vEnd >= 1) cloth(x, TPL[set].D, 0, 1, d);
      if (under) continue;
      if (b.detail === 'blocks') for (const s of SIDES4) cloth(x, TPL[set][s], Math.max(0.05, vEnd * 0.55), vEnd, b, b.acc);
      if (b.detail === 'sidestripe') { const [rx, ry, rw, rh] = TPL[set][outer]; x.fillStyle = b.acc; x.fillRect(rx + rw / 2 - 9, ry, 6, rh * vEnd); x.fillRect(rx + rw / 2 + 3, ry, 6, rh * vEnd); }
      if (b.detail === 'cuffs' || b.kind === 'shorts') for (const s of SIDES4) band(x, TPL[set][s], vEnd - 0.03, b.kind === 'shorts' ? 7 : 12, b.trim);
      if (b.detail === 'patches') { const [rx, ry, rw, rh] = TPL[set].F, v = legV(0.48); if (v < vEnd) { x.fillStyle = b.acc; x.fillRect(rx + 12, ry + rh * v - 12, rw - 24, 24); } }
      if (b.detail === 'pockets') { const [rx, ry, rw, rh] = TPL[set].F; x.strokeStyle = b.acc; x.lineWidth = 3; x.beginPath(); x.moveTo(set === 'right' ? rx + rw - 4 : rx + 4, ry + 8); x.quadraticCurveTo(rx + rw / 2, ry + 16, set === 'right' ? rx + 6 : rx + rw - 6, ry + 28); x.stroke(); }
      if (b.detail === 'cargo') { const [rx, ry, rw, rh] = TPL[set][outer], v = legV(0.66); if (v < vEnd - 0.1) { x.fillStyle = shade(b.main, -0.18); x.fillRect(rx + 12, ry + rh * v - 16, rw - 24, 30); x.fillStyle = b.acc; x.fillRect(rx + 12, ry + rh * v - 16, rw - 24, 6); } }
      if (b.waist) { for (const s of SIDES4) band(x, TPL[set][s], 0.02, 8, b.trim); }
    }
    return c;
  }

  // ---------- measuring her: the body's skin (not the hidden outfit pieces), as the sliders have it ----------
  const G = body.geometry, NV = G.attributes.position.count, UV1 = G.attributes.uv1 || G.attributes.uv2;
  const boneOf = new Array(NV);
  { const si = G.attributes.skinIndex, sw = G.attributes.skinWeight;
    for (let i = 0; i < NV; i++) { let best = 0, bj = 0; for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (w > best) { best = w; bj = si.getComponent(i, k); } } boneOf[i] = body.skeleton.bones[bj].name; } }
  const allSkin = []; for (let i = 0; i < NV; i++) if (!UV1 || UV1.getX(i) < (CLEAR_X - 2) / AW) allSkin.push(i);
  const man = body.userData.man; let skinV = man ? allSkin.filter(i => i < man.NH) : allSkin; const herSkin = skinV, hisSkin = man && allSkin.filter(i => i >= man.NH);
  let cloud = null, cloudKey = '', bodyK = 1;
  function measure() {   // every skin vertex where the sliders put it (rest pose)
    const k = body.morphTargetInfluences.join(); if (k + hemZ() === cloudKey && cloud) return cloud; cloudKey = k + hemZ(); skinV = man && man.on ? hisSkin : herSkin;
    const v = new THREE.Vector3(), P = new Float32Array(skinV.length * 3);
    skinV.forEach((i, n) => { morphed(body, i, v); P[n * 3] = v.x; P[n * 3 + 1] = v.y; P[n * 3 + 2] = v.z; });
    // on him everything is built at her size and grows with him: his shirt's hem is always where hers is
    bodyK = 1; if (man && man.on) { let s = 0, m = 0; skinV.forEach((i, n) => { if (Math.abs(G.attributes.position.getY(i) - hemZ()) < 0.002 && notArm(boneOf[i])) { s += P[n * 3 + 1]; m++; } }); if (m) bodyK = s / m / hemZ(); for (let i = 0; i < P.length; i++) P[i] /= bodyK; }
    return (cloud = P);
  }
  // how far her surface reaches from a centre line, by angle (0 = front, +z), in a band of heights
  function envelope(y0, y1, cx, cz, NA, keep) {
    const P = measure(), r = new Float32Array(NA);
    skinV.forEach((i, n) => { const y = P[n * 3 + 1]; if (y < y0 || y > y1 || (keep && !keep(boneOf[i]))) return;
      const dx = P[n * 3] - cx, dz = P[n * 3 + 2] - cz, a = (Math.atan2(dx, dz) + TAU) % TAU, k = Math.floor(a / TAU * NA) % NA, d = Math.hypot(dx, dz);
      for (const kk of [k - 1, k, k + 1]) { const j = (kk + NA) % NA; if (d > r[j]) r[j] = d; } });
    // fill gaps from neighbours, then soften round the ring
    for (let pass = 0; pass < 2; pass++) for (let j = 0; j < NA; j++) if (!r[j]) r[j] = Math.max(r[(j + 1) % NA], r[(j + NA - 1) % NA]);
    for (let pass = 0; pass < 2; pass++) { const c = r.slice(); for (let j = 0; j < NA; j++) r[j] = (c[(j + NA - 1) % NA] + 2 * c[j] + c[(j + 1) % NA]) / 4; }
    return r;
  }
  const notArm = n => !/arm|hand|shoulder/i.test(n);
  function centreZ(y0, y1) { const P = measure(); let s = 0, n = 0; skinV.forEach((i, k) => { const y = P[k * 3 + 1]; if (y > y0 && y < y1 && notArm(boneOf[i]) && Math.abs(P[k * 3]) < 0.3) { s += P[k * 3 + 2]; n++; } }); return n ? s / n : 0; }

  // ---------- skinned pieces: built in the body's own space and bound to its skeleton ----------
  const boneIx = n => body.skeleton.bones.indexOf(B(n));
  const flatCloth = (map, back = 0.62) => { const m = new THREE.MeshToonMaterial({ map, gradientMap: ramp, side: THREE.DoubleSide });
    m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>\n  if (!gl_FrontFacing) diffuseColor.rgb *= ${back.toFixed(2)};`)
      .replace('#include <opaque_fragment>', 'outgoingLight = diffuseColor.rgb;\n#include <opaque_fragment>'); }; return m; };
  function skinned(geo, mat, outline = true) {
    if (bodyK !== 1) geo.scale(bodyK, bodyK, bodyK);
    const m = new THREE.SkinnedMesh(geo, mat); m.bind(body.skeleton, body.bindMatrix); m.frustumCulled = false; m.castShadow = true;
    body.parent.add(m); m.position.copy(body.position); m.quaternion.copy(body.quaternion);
    if (outline) { const o = new THREE.SkinnedMesh(geo, outlineMat(OUTLINE, null)); o.bind(body.skeleton, body.bindMatrix); o.frustumCulled = false; body.parent.add(o); o.position.copy(body.position); o.quaternion.copy(body.quaternion); m.userData.outline = o; }
    return m;
  }
  function drop(m) { if (!m) return; for (const o of [m, m.userData.outline]) if (o) { o.parent && o.parent.remove(o); o.geometry.dispose(); (Array.isArray(o.material) ? o.material : [o.material]).forEach(x => { x.map && x.map.dispose(); x.dispose(); }); } }
  const canvasTex = c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  function lookOf(c) {   // the page's texture look (PSX / N64 / Clean) on a piece's own picture
    if (state.texLook === 'clean') return { c, nearest: false };
    const k = state.texLook === 'psx' ? 2 : 3, s = el('canvas', { width: Math.max(8, c.width / k | 0), height: Math.max(8, c.height / k | 0) });
    s.getContext('2d').drawImage(c, 0, 0, s.width, s.height); return { c: s, nearest: state.texLook === 'psx' };
  }
  function pieceTex(c) { const L = lookOf(c), t = canvasTex(L.c); if (L.nearest) { t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestMipmapNearestFilter; } return t; }

  // the skirt (and the bottom of a dress): rings from the top's hem down, each hanging from the widest one above it
  let skirt = null;
  function buildSkirt(b, look) {
    drop(skirt); skirt = null;
    const NA = 56, NR = 22, top = hemZ() - 0.004, len = 0.22 + b.len * (top - 0.18), bot = Math.max(0.08, top - len);
    const cz = centreZ(top - 0.06, top + 0.04);
    const shape = b.shape || 'aline', flare = (shape === 'pencil' ? 0.02 : 0.05 + b.flare * 0.26) * (len / 0.6), ease = 0.004 + (b.fit ?? 0.3) * 0.05;
    const pos = [], uv = [], idx = [], si = [], sw = [], ih = boneIx('hips'), iL = boneIx('upper_leg.L'), iR = boneIx('upper_leg.R');
    let prev = null;
    for (let j = 0; j <= NR; j++) {
      const t = j / NR, y = top - (top - bot) * t;
      const env = envelope(y - 0.03, y + 0.03, 0, cz, NA, notArm);
      const r = new Float32Array(NA);
      for (let i = 0; i < NA; i++) r[i] = Math.max(env[i] + 0.008 + ease * sstep(0, 0.25, t) + 0.01 * t, prev ? prev[i] : 0);
      prev = r.slice();
      for (let i = 0; i <= NA; i++) {
        const a = Math.PI + i / NA * TAU, ii = (i + NA / 2) % NA;   // the picture's join runs down the back
        let rr = r[ii] + flare * Math.pow(t, 1.4);
        if (shape === 'pleated') rr += (0.010 + 0.02 * t) * (0.5 + 0.5 * Math.cos(a * 14)) * sstep(0.05, 0.3, t);
        if (shape === 'tiered') rr += 0.035 * (sstep(0.30, 0.36, t) + sstep(0.63, 0.69, t));
        pos.push(Math.sin(a) * rr, y, cz + Math.cos(a) * rr); uv.push(i / NA, t);
        // swings with the legs lower down: the front and back follow both thighs, the sides the nearer one
        const legs = 0.75 * sstep(0.12, 0.9, t), side = Math.sin(a), wl = legs * (0.5 + 0.5 * Math.max(-1, Math.min(1, side * 1.6))), wr = legs - wl;
        si.push(ih, iL, iR, 0); sw.push(1 - legs, wl, wr, 0);
      }
    }
    for (let j = 0; j < NR; j++) for (let i = 0; i < NA; i++) { const a = j * (NA + 1) + i, b2 = a + NA + 1; idx.push(a, b2, a + 1, a + 1, b2, b2 + 1); }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
    geo.setIndex(idx); geo.computeVertexNormals();
    // its picture: the colour and pattern going round, a hem band, the tier lines or pleat shadows
    const c = el('canvas', { width: 512, height: 256 }), x = c.getContext('2d');
    x.fillStyle = look.main; x.fillRect(0, 0, 512, 256);
    if (look.pat >= 0) {   // tiles the size they are on the top (a template's 256 px go round her torso), square on her
      let circ = 0; for (let j = 0; j <= NR; j += NR / 2) { let s2 = 0; for (let i = 0; i < NA; i++) s2 += pos[(j * (NA + 1) + i) * 3] ** 2 + (pos[(j * (NA + 1) + i) * 3 + 2] - cz) ** 2; circ += TAU * Math.sqrt(s2 / NA) / 3; }
      const tileM = look.patPx / 256 * 0.95, px = wrapPx(512, 512 * tileM / circ), py = 256 * tileM / (top - bot);
      x.fillStyle = patFill(x, look.pat, look.patCol, px, py); x.fillRect(0, 0, 512, 256); }
    if (shape === 'pleated') for (let i = 0; i < 14; i++) { const g = x.createLinearGradient(i * 512 / 14, 0, (i + 1) * 512 / 14, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.5, 'rgba(0,0,0,0.16)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(i * 512 / 14, 20, 512 / 14, 236); }
    if (shape === 'tiered') { x.fillStyle = look.acc; for (const v of [0.33, 0.66]) x.fillRect(0, v * 256 - 5, 512, 8); }
    x.fillStyle = look.trim; x.fillRect(0, 244, 512, 12);
    if (b.waist !== false) { x.fillStyle = shade(look.main, -0.25); x.fillRect(0, 0, 512, 8); }
    skirt = skinned(geo, flatCloth(pieceTex(c)));
  }

  // bell sleeves: a cone round each forearm, from just under the elbow to past the wrist
  let sleeves = [];
  function buildSleeves(t) {
    sleeves.forEach(drop); sleeves = [];
    for (const s of ['L', 'R']) {
      const sg = s === 'L' ? 1 : -1, e = B('lower_arm.' + s), h = B('hand.' + s); if (!e || !h) continue;
      // the forearm in the rest pose (arms out to the sides): its line along x
      const P = measure(), pts = []; skinV.forEach((i, n) => { if (boneOf[i] === e.name) pts.push([P[n * 3], P[n * 3 + 1], P[n * 3 + 2]]); });
      if (!pts.length) continue;
      const xs = pts.map(p => p[0] * sg), x0 = Math.min(...xs), x1 = Math.max(...xs);
      const cy = pts.reduce((a, p) => a + p[1], 0) / pts.length, cz = pts.reduce((a, p) => a + p[2], 0) / pts.length;
      // the hand starts where the forearm's points end: the hem stops 1.5 cm short of it, so the hand never comes through it
      const NA = 28, NR = 10, a0 = x0 + (x1 - x0) * 0.18, a1 = x1 - 0.015, pos = [], uv = [], idx = [], si = [], sw = [], ie = boneIx(e.name);
      let prev = null;
      for (let j = 0; j <= NR; j++) {
        const f = j / NR, xx = a0 + (a1 - a0) * f, r = new Float32Array(NA);
        for (const p of pts) { if (Math.abs(p[0] * sg - Math.min(xx, x1 - 0.01)) > 0.025) continue; const dy = p[1] - cy, dz = p[2] - cz, a = (Math.atan2(dy, dz) + TAU) % TAU, k = Math.floor(a / TAU * NA) % NA, d = Math.hypot(dy, dz); for (const kk of [k - 1, k, k + 1]) { const q = (kk + NA) % NA; if (d > r[q]) r[q] = d; } }
        for (let i = 0; i < NA; i++) { if (!r[i]) r[i] = 0.035; r[i] = Math.max(r[i] + 0.003 + 0.005 * f, prev ? prev[i] * 0.98 : 0); }   // hugs the arm at the top, so the bell grows out of the sleeve
        prev = r.slice();
        for (let i = 0; i <= NA; i++) { const a = -Math.PI / 2 + i / NA * TAU, ia = Math.floor(((a + TAU) % TAU) / TAU * NA) % NA, rr = r[ia] + (0.015 + 0.11 * (t.bell ?? 0.5)) * Math.pow(f, 1.8);   // the join runs underneath
          pos.push(sg * xx, cy + Math.sin(a) * rr, cz + Math.cos(a) * rr); uv.push(i / NA, f); si.push(ie, 0, 0, 0); sw.push(1, 0, 0, 0); }
      }
      for (let j = 0; j < NR; j++) for (let i = 0; i < NA; i++) { const a = j * (NA + 1) + i, b2 = a + NA + 1; idx.push(a, b2, a + 1, a + 1, b2, b2 + 1); }
      const olIdx = idx.slice(Math.ceil(NR * 0.4) * NA * 6);   // no outline where it hugs the arm: only once it has flared out
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
      geo.setIndex(idx); geo.computeVertexNormals();
      { const N = geo.attributes.normal; for (let j = 0; j <= NR; j++) { const a = j * (NA + 1), b2 = a + NA, v = new THREE.Vector3().fromBufferAttribute(N, a).add(new THREE.Vector3().fromBufferAttribute(N, b2)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b2, v.x, v.y, v.z); } }   // one normal on the join, so its outline doesn't split
      const c = el('canvas', { width: 256, height: 128 }), x = c.getContext('2d');
      x.fillStyle = t.main; x.fillRect(0, 0, 256, 128);
      if (t.pat >= 0) {   // the same size as on the arm: there a template's 4 x 64 px go round it and 128 px run shoulder to wrist
        const ua = []; skinV.forEach((i, n) => { if (/^upper_arm/.test(boneOf[i]) && P[n * 3] * sg > 0) ua.push(P[n * 3] * sg); });
        const armLen = x1 - (ua.length ? Math.min(...ua) : x1 - 0.6), armCirc = TAU * pts.reduce((m, q) => m + Math.hypot(q[1] - cy, q[2] - cz), 0) / pts.length;
        let coneCirc = 0; for (let i = 0; i < NA; i++) coneCirc += Math.hypot(pos[i * 3 + 1] - cy, pos[i * 3 + 2] - cz) + Math.hypot(pos[(NR * (NA + 1) + i) * 3 + 1] - cy, pos[(NR * (NA + 1) + i) * 3 + 2] - cz); coneCirc = TAU * coneCirc / (2 * NA);
        const tw = t.patPx / 256 * armCirc, th = t.patPx / 128 * armLen;
        x.fillStyle = patFill(x, t.pat, t.patCol, wrapPx(256, tw / coneCirc * 256), th / (a1 - a0) * 128); x.fillRect(0, 0, 256, 128); }
      if (t.hem) { x.fillStyle = t.trim; x.fillRect(0, 0, 256, 10); }   // the hem band, when the top has one (the texture's rows run bottom up: the top of the canvas is the open end)
      const m = skinned(geo, flatCloth(pieceTex(c)), false), og = geo.clone(); og.setIndex(olIdx);
      const o = new THREE.SkinnedMesh(og, outlineMat(OUTLINE, null)); o.bind(body.skeleton, body.bindMatrix); o.frustumCulled = false; body.parent.add(o); o.position.copy(body.position); o.quaternion.copy(body.quaternion); m.userData.outline = o;
      sleeves.push(m);
    }
  }

  // the belt: a band round her at the pants' waist, with a buckle; and a keychain charm hanging from it
  let belt = null, charm = null;
  const pend = { d: new THREE.Vector3(0, -1, 0), v: new THREE.Vector3(), last: null };
  function rigid(group, boneName) {   // put a group built in the body's rest space onto a bone (it rides with it)
    const bone = B(boneName), bi = boneIx(boneName), M = body.skeleton.boneInverses[bi].clone().multiply(body.bindMatrix);
    if (bodyK !== 1) group.applyMatrix4(new THREE.Matrix4().makeScale(bodyK, bodyK, bodyK)); group.applyMatrix4(M); bone.add(group); return group;
  }
  function buildBelt(dz) {
    if (belt) { belt.parent && belt.parent.remove(belt); belt.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); belt = null; charm = null; }
    if (!dz.belt.on) return;
    const over = ctx.beltOver ? ctx.beltOver() : 0, y = over ? 1.036 : hemZ() - 0.022, w = 0.034, cz = centreZ(y - 0.04, y + 0.04), NA = 48, env = envelope(y - w * 0.7, y + w * 0.7, 0, cz, NA, notArm).map(v => v + over);
    const pos = [], idx = [], ring = (r, yy) => { const s = pos.length / 3; for (let i = 0; i <= NA; i++) { const a = i / NA * TAU, rr = env[i % NA] + r; pos.push(Math.sin(a) * rr, yy, cz + Math.cos(a) * rr); } return s; };
    const A = ring(0.004, y + w / 2), Bo = ring(0.011, y + w / 2), C = ring(0.011, y - w / 2), D = ring(0.004, y - w / 2);
    const quad = (p, q) => { for (let i = 0; i < NA; i++) idx.push(p + i, q + i, p + i + 1, p + i + 1, q + i, q + i + 1); };
    quad(A, Bo); quad(Bo, C); quad(C, D);
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
    const g = new THREE.Group(), mat = soft(new THREE.MeshToonMaterial({ color: dz.belt.col, gradientMap: ramp, side: THREE.DoubleSide }));
    const band = new THREE.Mesh(geo, mat); band.castShadow = true; g.add(band);
    const ol = new THREE.Mesh(geo, outlineMat(OUTLINE * 0.7, null)); g.add(ol);
    const metal = soft(new THREE.MeshToonMaterial({ color: dz.belt.metal || '#d4af37', gradientMap: ramp }));
    const rf = env[0] + 0.012, buckle = new THREE.Mesh(new THREE.BoxGeometry(0.056, w + 0.014, 0.010), metal); buckle.position.set(0, y, cz + rf + 0.003); g.add(buckle);
    const hole = new THREE.Mesh(new THREE.BoxGeometry(0.034, w - 0.008, 0.012), mat); hole.position.copy(buckle.position); hole.position.z += 0.001; g.add(hole);
    const bol = new THREE.Mesh(buckle.geometry, outlineMat(OUTLINE * 0.6, null)); bol.position.copy(buckle.position); g.add(bol);
    // the keychain: a ring on the belt at the side of the front, a short chain and the charm
    if (dz.charm.on && J) {
      const a = 0.85, k = Math.round(a / TAU * NA) % NA, ra = env[k] + 0.014, pivot = new THREE.Group();
      // it rests on her hip, not in it: tilted out far enough that the charm clears the widest part below the belt
      const below = envelope(y - 0.2, y - 0.04, 0, cz, NA, notArm)[k] + over, L = 0.1, out = Math.max(0, below + 0.025 - ra);
      const rest = new THREE.Vector3(Math.sin(a) * out, -L, Math.cos(a) * out).normalize();
      pivot.position.set(Math.sin(a) * ra, y - w / 2, cz + Math.cos(a) * ra); g.add(pivot);
      const swing = new THREE.Group(); pivot.add(swing);
      const linkG = new THREE.TorusGeometry(0.007, 0.0018, 6, 12);
      for (let k = 0; k < 4; k++) { const l = new THREE.Mesh(linkG, metal); l.position.y = -0.006 - k * 0.011; l.rotation.y = k % 2 ? Math.PI / 2 : 0; swing.add(l); }
      let tex = null; const im = CHARM_IMG[dz.charm.id]; if (im) { tex = new THREE.Texture(im); tex.colorSpace = THREE.SRGBColorSpace; tex.needsUpdate = true; }
      const cm = new THREE.Mesh(new THREE.PlaneGeometry(0.075, 0.075), new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.4, side: THREE.DoubleSide, color: tex ? 0xffffff : dz.top.acc }));
      cm.position.y = -0.05 - 0.04; cm.rotation.y = a; swing.add(cm);
      // the body points near where it hangs (hip and thigh on that side), to keep it out of her as she moves
      const P0 = body.geometry.attributes.position, near = [], cx = pivot.position.x, cy = pivot.position.y - 0.1, czz = pivot.position.z;
      for (let i = 0; i < P0.count; i++) { const dx = P0.getX(i) - cx, dy = P0.getY(i) - cy, dz2 = P0.getZ(i) - czz; if (dx * dx + dy * dy + dz2 * dz2 < 0.22 * 0.22) near.push(i); }
      const step = Math.max(1, Math.ceil(near.length / 220));
      charm = { pivot, swing, rest, face: cm, yaw: a, near: near.filter((_, j) => j % step === 0) };
    }
    belt = rigid(g, 'hips');
  }
  // the charm hangs from its ring: a damped pendulum in the world, pushed by how the hips move
  const _w = new THREE.Vector3(), _q = new THREE.Quaternion(), _down = new THREE.Vector3(0, -1, 0);
  function tick(dt) {
    { const k = body.morphTargetInfluences.join(); if ((ank.L.length || ank.R.length) && k !== ankKey) { ankKey = k; buildAnklets(); } }
    if (state.footwear !== tick.fw) { tick.fw = state.footwear; ankVis(); }
    if (!design) return;
    // her shape changed (a slider, a body type, an import): the skirt, sleeves and belt are fitted again once it settles
    { const k = body.morphTargetInfluences.join() + state.shortTop + state.texLook;
      if (k !== tick.seen) { tick.seen = k; if (k !== shapeKey) dirty = performance.now() + 150; } }
    if (dirty && performance.now() > dirty) { dirty = 0; shapes(); }
    if (!charm) return;
    dt = Math.min(0.05, dt || 1 / 60); charm.pivot.getWorldPosition(_w);
    if (!pend.last) pend.last = _w.clone();
    const acc = _w.clone().sub(pend.last).divideScalar(dt); pend.last.copy(_w);
    const vel = pend.vel || new THREE.Vector3(); const a2 = acc.clone().sub(vel).divideScalar(dt); pend.vel = acc;
    charm.pivot.parent.getWorldQuaternion(_q);
    const lean = charm.rest.clone().applyQuaternion(_q); lean.y = 0;          // the hip pushes it out sideways, whatever her pose
    const target = new THREE.Vector3(0, -9.8, 0).addScaledVector(lean, 9.8 / Math.max(0.2, -charm.rest.y)).sub(a2.clampLength(0, 30).multiplyScalar(0.6)).normalize();
    pend.v.addScaledVector(target.sub(pend.d), 60 * dt).multiplyScalar(Math.exp(-5 * dt)); pend.d.addScaledVector(pend.v, dt).normalize();
    keepOut(_w);
    const local = pend.d.clone().applyQuaternion(_q.clone().invert());
    charm.swing.quaternion.setFromUnitVectors(_down, local);
  }

  // the charm never goes into her: points down the chain and the charm are pushed out of her hip and thigh (3.5 cm,
  // about half the charm's width), and the swing loses its speed into her
  const _bp = new THREE.Vector3(), _pt = new THREE.Vector3(), _n = new THREE.Vector3();
  // for a picture: the charm hung at rest, clear of her (no swinging, a few rounds of keepOut), so it shows whole
  function settleCharm() {
    if (!charm) return;
    charm.pivot.getWorldPosition(_w); charm.pivot.parent.getWorldQuaternion(_q);
    const lean = charm.rest.clone().applyQuaternion(_q); lean.y = 0;
    pend.d.set(0, -9.8, 0).addScaledVector(lean, 9.8 / Math.max(0.2, -charm.rest.y)).normalize(); pend.v.set(0, 0, 0);
    for (let i = 0; i < 4; i++) keepOut(_w);
    charm.swing.quaternion.setFromUnitVectors(_down, pend.d.clone().applyQuaternion(_q.clone().invert()));
    charm.pivot.updateMatrixWorld(true);
  }
  function keepOut(pivotW) {
    if (!charm.near || !charm.near.length) return;
    const pts = charm.near.map(i => { body.getVertexPosition(i, _bp); return body.localToWorld(_bp.clone()); });
    // her thigh on the charm's side, as a line from hip to knee: "out" is away from it
    const sides = ['L', 'R'].map(sd => [B('upper_leg.' + sd).getWorldPosition(new THREE.Vector3()), B('lower_leg.' + sd).getWorldPosition(new THREE.Vector3())]);
    const [h0, h1] = sides[0][0].distanceToSquared(pivotW) < sides[1][0].distanceToSquared(pivotW) ? sides[0] : sides[1], seg = h1.clone().sub(h0), sl = seg.lengthSq();
    const M = 0.035;
    for (let it = 0; it < 2; it++) for (const L of [0.07, 0.1, 0.13]) {
      _pt.copy(pivotW).addScaledVector(pend.d, L);
      const t = Math.max(0, Math.min(1, _pt.clone().sub(h0).dot(seg) / sl)), axis = h0.clone().addScaledVector(seg, t);
      _n.copy(_pt).sub(axis); _n.addScaledVector(seg, -_n.dot(seg) / sl); if (_n.lengthSq() < 1e-8) continue; _n.normalize();
      let best = 1e9, bi = -1; for (let k = 0; k < pts.length; k++) { const d = pts[k].distanceToSquared(_pt); if (d < best) { best = d; bi = k; } }
      const out = _pt.clone().sub(pts[bi]).dot(_n);       // how far outside her skin, along "out" (below zero: inside)
      if (out >= M) continue;
      _pt.addScaledVector(_n, M - out); pend.d.copy(_pt.sub(pivotW)).normalize();
      const into = pend.v.dot(_n); if (into < 0) pend.v.addScaledVector(_n, -into);
    }
  }

  // ---------- putting a design on ----------
  let dirty = 0, shapeKey = '';
  function shapes() {   // the 3D pieces, fitted to her as she is now
    if (!design) return;
    const topOn = state.shirt && state.shirt === myShirt, botOn = state.pants && state.pants === myPants, b = design.bottom, t = design.top;
    const skirtOn = botOn && (b.kind === 'skirt' || b.kind === 'dress'), sleevesOn = topOn && t.kind === 'bell';
    if (skirtOn) buildSkirt(b, b.kind === 'dress' ? t : b); else { drop(skirt); skirt = null; }
    if (sleevesOn) buildSleeves(t); else { sleeves.forEach(drop); sleeves = []; }
    if (state.pants) buildBelt(design); else buildBelt({ belt: { on: false } });
    shapeKey = body.morphTargetInfluences.join() + state.shortTop + state.texLook;
    vis();
  }
  let ankKey = '';
  function vis() { const ol = ctx.outlineOn(), cov = ctx.armsCovered && ctx.armsCovered(); for (const m of sleeves) { m.visible = !cov; } for (const m of [skirt, ...sleeves]) if (m && m.userData.outline) m.userData.outline.visible = ol && m.visible; if (belt) belt.traverse(o => { if (o.material && o.material.side === THREE.BackSide) o.visible = ol; }); }
  // called by the page after every atlas paint: notices the sliders, the layout and the wardrobe taking a part back
  let layoutKey = '';
  function sync() {
    if (state.braOnly && state.shirt !== myShirt) state.braOnly = false;   // the wardrobe took the top back
    if (state.briefsOnly && state.pants !== myPants) state.briefsOnly = false;   // and the bottom
    ankVis();
    if (!design) return;
    const lk = String(state.shortTop);
    if (lk !== layoutKey && (state.shirt === myShirt || state.pants === myPants)) { layoutKey = lk; apply(design, true); return; }
    layoutKey = lk;
    const k = body.morphTargetInfluences.join() + state.shortTop + state.texLook + (state.shirt === myShirt) + (state.pants === myPants) + !!state.pants;
    if (k !== shapeKey) dirty = performance.now() + 150;
  }
  function apply(d, quiet, thumb) {
    design = d; if (!thumb && onDesign) onDesign(d);
    if (!d.under) d.under = '#f4f4f2';
    const t = d.top, b = d.bottom, keepT = t.kind === 'keep', keepB = b.kind === 'keep';   // 'keep': leave that part as it is (a template)
    myShirt = keepT ? state.shirt : paintShirt(t); myPants = keepB ? state.pants : paintPants(b, t);
    if (!keepT) { state.shirt = myShirt; state.shirtData = null; state.top = null; state.braOnly = !t || t.kind === 'none'; }
    if (!keepB) { state.pants = myPants; state.pantsData = null; state.bottom = null; }
    state.underOff = !!d.underOff; state.briefsOnly = !keepB && (!b || ['none', 'skirt', 'dress'].includes(b.kind));   // the censor bars read these
    if (!keepT && !keepB && !thumb) wardClear();
    const legs = b.kind === 'pants' ? (b.legs === 'tight' ? { tight: true } : { tight: false, width: b.legs === 'straight' ? 0.05 : b.legWidth, from: b.legFrom, loose: b.legLoose })
      : (b.kind === 'skirt' || b.kind === 'dress' || b.kind === 'shorts') ? { tight: true } : null;
    if (legs && thumb) { state.tightCalves = legs.tight; if (!legs.tight) { state.flare = legs.width * 0.08; state.flareTop = 0.42 + legs.from * 0.30; state.flareLoose = legs.loose * 0.03; state.flareLen = 1; } }
    else if (legs && setLegs) setLegs(legs);
    shapeKey = ''; layoutKey = String(state.shortTop);
    paintAtlas(); shapes(); if (!thumb) drawUI();
    if (!quiet) toast(describe(d));
  }
  function describe(d) {
    const tl = Object.fromEntries(TOPS), bl = Object.fromEntries(BOTTOMS), th = schemeLabel(d.theme);
    return `${th}: ${d.bottom.kind === 'dress' ? 'dress' : (tl[d.top.kind] || 'top').toLowerCase() + ', ' + (bl[d.bottom.kind] || 'bottom').toLowerCase()}`;
  }

  // ---------- the controls (Clothing tab, Customize): big, plain choices ----------
  // One section per thing she has on, each a coloured card: pictures and colour dots to tap, no sliders. The fine
  // settings (pants legs, shoe sliders, texture look) are in "More settings" below it (index.html).
  let ui = null;
  const BASICS = ['#f4f4f2', '#16161a', '#e0413a', '#f2801f', '#f5d21f', '#3aa856', '#2b62d9', '#7d3fc4', '#ff6fb0', '#8a5a44'];
  function buildUI(host) {
    const wait = el('p', { class: 'wb-note', textContent: 'Getting the colours ready…' }), box = el('div', { class: 'wb-easy' });
    host.append(wait, box);
    ui = { wait, box };
    load().then(() => { wait.hidden = true; drawUI(); }).catch(() => { wait.textContent = 'The colours did not load: reload the page to try again.'; });
  }
  const seedNow = () => (Math.random() * 2 ** 31) | 0;
  function card(title, colour) { const c = el('section', { class: 'wb-card-sec', style: `--sec:var(--g-${colour})` }, el('h3', { textContent: title })); ui.box.append(c); return c; }
  function choices(host, items, cur, onPick, cls = '') {
    const row = el('div', { class: 'wb-choices ' + cls }); host.append(row);
    items.forEach(([v, label, paint]) => { const b = el('button', { class: 'wb-choice' + (v === cur ? ' is-on' : '') }, paint ? paint() : '', el('span', { textContent: label }));
      b.onclick = () => onPick(v); row.append(b); });
    return row;
  }
  function dots(host, cols, cur, onPick) {
    const row = el('div', { class: 'wb-dots' }); host.append(row);
    [...new Set(cols)].forEach(c => { const b = el('button', { class: 'wb-dot' + (c === cur ? ' is-on' : ''), title: c }); b.style.background = c; b.onclick = () => onPick(c); row.append(b); });
    const any = el('label', { class: 'wb-dot any', title: 'Any colour' }, el('input', { type: 'color', value: cur || '#ffffff' })); any.firstChild.onchange = e => onPick(e.target.value); row.append(any);
  }
  function patterns(host, g, onPick) {
    const row = el('div', { class: 'wb-pats' }); host.append(row);
    const none = el('button', { class: 'wb-pat none' + (g.pat < 0 ? ' is-on' : ''), textContent: 'Plain' }); none.onclick = () => onPick(-1); row.append(none);
    for (let i = 0; i < PAT.n; i++) { const b = el('button', { class: 'wb-pat' + (g.pat === i ? ' is-on' : '') }); const c = el('canvas', { width: 44, height: 44 }), x = c.getContext('2d');
      x.fillStyle = g.main; x.fillRect(0, 0, 44, 44); x.fillStyle = patFill(x, i, g.patCol, 22); x.fillRect(0, 0, 44, 44); b.append(c); b.onclick = () => onPick(i); row.append(b); }
    const on = row.querySelector('.is-on'); if (on) requestAnimationFrame(() => { row.scrollLeft = on.offsetLeft - 60; });
  }
  const strip = cols => () => { const d = el('i', { class: 'wb-strip' }); cols.forEach(c => { const b = el('b'); b.style.background = c; d.append(b); }); return d; };
  function paintPiece(g, c) { g.main = c; const r = rngOf(seedNow()); g.acc = near(c, r); g.patCol = near(c, r); g.trim = near(c, r); }
  function drawUI() {
    if (!ui || !PAT) return;
    ui.box.textContent = '';
    const quick = el('div', { class: 'wb-quick' }); ui.box.append(quick);
    const qb = (label, f, main) => { const b = el('button', { class: 'wb-qbtn' + (main ? ' is-main' : ''), textContent: label }); b.onclick = f; quick.append(b); };
    qb('🎲 Surprise me', () => surprise(seedNow()), true);
    if (!design) { ui.box.append(el('p', { class: 'wb-note', textContent: 'Pick something from the Catalog, or press Surprise me.' })); return; }
    qb('New colours', () => { recolour(seedNow()); apply(design); });
    qb('New pattern', () => { const r = rngOf(seedNow()); for (const k of ['top', 'bottom']) { if (design[k].kind === 'keep') continue; design[k].pat = Math.floor(r() * PAT.n); design[k].patPx = Math.round(18 + r() * 26); } apply(design); });
    const redo = () => apply(design, true), t = design.top, b = design.bottom, dress = b.kind === 'dress';
    // colours: whole palettes, as strips
    { const c = card('Colours', 'purple'), r = rngOf(design.seed || 1);
      choices(c, SCHEMES.concat(THEME_IDS().map(k => [k, J.THEMES[k].label])).map(([k, l]) => { const P = makePalette(rngOf((k.length * 97 + (design.seed || 1)) >>> 0), k); return [k, l, strip([P.dom, P.sec, P.acc, P.light, P.dark])]; }),
        design.theme, v => { design.theme = v; recolour(seedNow()); apply(design); }, 'wide'); }
    const P = design.palette || {}, palCols = [P.dom, P.sec, P.acc, P.light, P.dark].filter(Boolean);
    if (t.kind !== 'keep') {
      const c = card(dress ? 'Dress top' : 'Top', 'pink');
      choices(c, TOPS.map(([k, l]) => [k, l]), t.kind, v => { t.kind = v; redo(); });
      if (t.kind !== 'none') { dots(c, palCols.concat(BASICS), t.main, col => { paintPiece(t, col); if (dress) { b.main = t.main; b.acc = t.acc; b.patCol = t.patCol; } redo(); });
        patterns(c, t, i => { t.pat = i; if (dress) { b.pat = i; b.patPx = t.patPx; } redo(); });
        if (t.kind === 'bell') choices(c, [[0.25, 'Small bell'], [0.55, 'Medium bell'], [0.9, 'Big bell']], [0.25, 0.55, 0.9].reduce((a, x) => Math.abs(x - (t.bell ?? 0.5)) < Math.abs(a - (t.bell ?? 0.5)) ? x : a), v => { t.bell = v; dirty = performance.now() + 60; drawUI(); }); }
    }
    if (b.kind !== 'keep') {
      const c = card(dress ? 'Dress' : 'Bottom', 'blue');
      choices(c, BOTTOMS.map(([k, l]) => [k, l]), b.kind, v => { b.kind = v; if (v === 'dress' && t.kind === 'crop') t.kind = 'tee'; redo(); });
      if (b.kind !== 'none') { if (!dress) { dots(c, palCols.concat(BASICS), b.main, col => { paintPiece(b, col); redo(); }); patterns(c, b, i => { b.pat = i; redo(); }); }
        if (b.kind === 'skirt' || dress) {
          const near3 = (v, xs) => xs.reduce((a, x) => Math.abs(x - v) < Math.abs(a - v) ? x : a);
          choices(c, [[0.1, 'Mini'], [0.45, 'Knee'], [0.85, 'Long']], near3(b.len ?? 0.5, [0.1, 0.45, 0.85]), v => { b.len = v; dirty = performance.now() + 60; drawUI(); });
          choices(c, [['slim', 'Slim'], ['twirly', 'Twirly'], ['puffy', 'Puffy']], (b.flare ?? 0.5) < 0.25 ? 'slim' : (b.flare ?? 0.5) < 0.7 ? 'twirly' : 'puffy',
            v => { Object.assign(b, { slim: { flare: 0.1, fit: 0.1, shape: 'pencil' }, twirly: { flare: 0.5, fit: 0.3, shape: b.shape === 'pencil' ? 'aline' : b.shape }, puffy: { flare: 0.95, fit: 0.6, shape: b.shape === 'pencil' ? 'aline' : b.shape } }[v]); dirty = performance.now() + 60; drawUI(); });
          choices(c, SKIRT_SHAPES.filter(x => x[0] !== 'pencil'), b.shape, v => { b.shape = v; dirty = performance.now() + 60; drawUI(); }); }
      }
    }
    const uw = t.kind === 'none' || ['skirt', 'dress', 'none'].includes(b.kind);
    { const c = card('Underwear', 'teal');
      choices(c, [['on', 'On'], ['off', 'Off']], design.underOff ? 'off' : 'on', v => { design.underOff = v === 'off'; redo(); });
      if (!design.underOff) { dots(c, ['#f4f4f2', '#16161a', '#ff8fc2', ...palCols], design.under, col => { design.under = col; design.underPatCol = near(col, rngOf(seedNow())); redo(); });
        const u = { main: design.under || '#f4f4f2', pat: design.underPat >= 0 ? design.underPat : -1, patCol: design.underPatCol || shade(design.under || '#f4f4f2', -0.22) };
        patterns(c, u, i => { design.underPat = i; if (!design.underPatCol) design.underPatCol = shade(design.under || '#f4f4f2', -0.22); redo(); }); } }
    if (!(ctx.gear && ctx.gear() && ctx.gear().has('belts')) || design.belt.on) { const c = card('Extras', 'yellow');
      choices(c, [['belt', 'Belt'], ['charm', 'Keychain']], null, v => {
        if (v === 'belt') { design.belt.on = !design.belt.on; if (!design.belt.on) design.charm.on = false; if (!design.belt.col) design.belt.col = P.dark || '#2a1d16'; }
        if (v === 'charm') { design.charm.on = !design.charm.on; if (design.charm.on) { design.belt.on = true; if (!design.charm.id) design.charm.id = J.CHARMS[0].id; if (!design.belt.col) design.belt.col = P.dark || '#2a1d16'; } }
        shapes(); drawUI(); }).querySelectorAll('.wb-choice').forEach((x, i) => x.classList.toggle('is-on', i ? design.charm.on : design.belt.on));
      if (design.charm.on) choices(c, [['next', 'Next charm']], null, () => { const L = J.CHARMS.filter(x => x && x.id), i = L.findIndex(x => x.id === design.charm.id); design.charm.id = L[(i + 1) % L.length].id; shapes(); });
      if (design.belt.on) dots(c, palCols.concat(['#2a1d16', '#16161a', '#f4f4f2']), design.belt.col, col => { design.belt.col = col; shapes(); drawUI(); }); }
  }

  // ---------- the catalogue: endless made pieces, each from its own seed (tile n of a category is always the same) ----------
  const CAT_KINDS = { tops: TOPS.filter(x => x[0] !== 'none'), bottoms: [['pants', 'Pants'], ['shorts', 'Shorts'], ['skirt', 'Skirt']], dresses: SKIRT_SHAPES, shoes: [['sandals', 'Sandals'], ['sneakers', 'Sneakers'], ['boots', 'Boots'], ['slippers', 'Slippers']],
    belts: [['belt', 'Belt']], keychains: [['charm', 'Keychain']], anklets: [['chain', 'Chain'], ['beads', 'Beads'], ['pearls', 'Pearls'], ['cord', 'Cord'], ['charm', 'Charm'], ['bells', 'Bells']] };
  const SW_OF = f => ({ teal: 'blue', grey: null, brown: 'orange' })[f] !== undefined ? ({ teal: 'blue', grey: null, brown: 'orange' })[f] : f;
  const colourWord = hex => { try { return J.colourName(hex, false); } catch (e) { return famOf(hex); } };
  const cap = w => w ? w[0].toUpperCase() + w.slice(1) : w;
  const catCache = new Map();
  function catItem(cat, n) {
    const key = cat + n; if (catCache.has(key)) return catCache.get(key);
    const r = rngOf((cat.length * 7919 + cat.charCodeAt(0) * 131 + n * 104729 + 17) >>> 0), P = makePalette(r, r() < 0.15 ? pick(r, THEME_IDS()) : wpick(r, SCHEME_W));
    const main = clean(pick(r, [P.dom, P.dom, P.sec, P.acc])), it = { cat, n, main, P };
    const colour = (g, m) => { g.main = m; g.acc = near(m, r); g.patCol = near(m, r); g.trim = r() < 0.6 ? near(m, r) : (lum(m) > 0.7 ? P.dark : P.light); g.metal = P.metal; return g; };
    if (cat === 'tops') { it.part = colour(randomPart(r, 'top'), main); it.kind = it.part.kind; }
    else if (cat === 'bottoms') { const b = randomPart(r, 'bottom'); if (b.kind === 'dress') b.kind = 'skirt'; it.part = colour(b, main); it.kind = b.kind; }
    else if (cat === 'dresses') { const b = randomPart(r, 'bottom'); b.kind = 'dress'; const t = randomPart(r, 'top'); if (t.kind === 'crop') t.kind = 'tee'; colour(t, main); colour(b, main); t.pat = b.pat; t.patPx = b.patPx; t.patCol = b.patCol; it.top = t; it.part = b; it.kind = b.shape; }
    else if (cat === 'shoes') { it.shoes = randomShoes(r, Object.assign({}, P, { acc: main })); if (it.shoes.kind === 'none') it.shoes.kind = 'sandals'; it.kind = it.shoes.kind; it.main = it.shoes.upper; }
    else if (cat === 'belts') { it.belt = { on: true, col: main, metal: P.metal }; it.kind = 'belt'; }
    else if (cat === 'keychains') { const L = J.CHARMS.filter(c => c && c.id); const c = L[n % L.length]; it.charm = c.id; it.kind = 'charm'; it.name = (c.label || 'Charm') + ' keychain'; it.fam = (c.fam || [])[0]; }
    else if (cat === 'anklets') { it.ank = randomAnklet(r, P, main); it.kind = it.ank.style; }
    const kl = (CAT_KINDS[cat].find(x => x[0] === it.kind) || [, it.kind])[1];
    if (!it.name) it.name = cap(colourWord(it.main)) + ' ' + (cat === 'dresses' ? kl.toLowerCase() + ' dress' : kl.toLowerCase());
    it.fam = SW_OF(it.fam || famOf(it.main));
    catCache.set(key, it); if (catCache.size > 4000) catCache.delete(catCache.keys().next().value);
    return it;
  }
  // the next count pieces from tile `from` that match { kind, col } (a kind id, a colour swatch id): { items, next }
  async function catFind(cat, from, count, f = {}) {
    await load(); const out = []; let n = from;
    for (let tries = 0; out.length < count && tries < count * 30; tries++, n++) { const it = catItem(cat, n); if ((!f.kind || it.kind === f.kind) && (!f.col || it.fam === f.col)) out.push(it); }
    return { items: out, next: n };
  }
  function catWear(it, thumb) {
    if (it.cat === 'shoes') { ctx.setShoes && ctx.setShoes(it.shoes, thumb); return; }
    if (it.cat === 'anklets') { if (thumb) { ank.L = [it.ank]; ank.R = [it.ank]; buildAnklets(); } else wearAnklet(it.ank); return; }
    if (!design) design = { kind: 'grug-made-clothes', version: 2, seed: it.n, theme: 'monopop', top: { kind: 'keep' }, bottom: { kind: 'keep' }, belt: { on: false }, charm: { on: false }, under: '#f4f4f2', palette: it.P };
    const cp = o => JSON.parse(JSON.stringify(o));
    if (it.cat === 'tops') design.top = cp(it.part);
    if (it.cat === 'bottoms') design.bottom = cp(it.part);
    if (it.cat === 'dresses') { design.top = cp(it.top); design.bottom = cp(it.part); }
    if (it.cat === 'belts') { design.belt = cp(it.belt); }
    if (it.cat === 'keychains') { design.charm = { on: true, id: it.charm }; design.belt.on = true; if (!design.belt.col) design.belt.col = '#2a1d16'; }
    apply(design, true, thumb);
  }
  // Pictures of her wearing pieces: each piece put on, shot(framing) takes the picture, and everything she had on is put
  // back once at the end, all in one go (no frame is drawn in between, so the page never shows the swaps)
  function framingOf(it) {
    if (it.cat === 'tops') return { kind: 'top' };
    if (it.cat === 'dresses') return { kind: 'dress', len: it.part.len };
    if (it.cat === 'bottoms') return { kind: it.kind === 'shorts' ? 'thighs' : it.kind === 'skirt' ? 'skirt' : 'legs', len: it.part.len };
    if (it.cat === 'shoes') return { kind: 'feet' };
    if (it.cat === 'anklets') return { kind: 'ankles' };
    if (it.cat === 'keychains' && charm) return { kind: 'charm', obj: charm.face, yaw: charm.yaw, prep: settleCharm };   // close on the charm itself
    return { kind: 'waist' };
  }
  // taking one thing off ('top', 'bottom', 'shoes', 'belt', 'charm', 'anklets'): back to bare there (her underwear shows)
  function takeOff(slot) {
    const made = k => design && (k === 'top' ? state.shirt === myShirt : state.pants === myPants);
    if (slot === 'top') { if (made('top')) { design.top.kind = 'none'; apply(design); } else { state.shirt = null; state.shirtData = null; state.top = null; paintAtlas(); } }
    if (slot === 'bottom') { if (made('bottom')) { design.bottom.kind = 'none'; apply(design); } else { state.pants = null; state.pantsData = null; state.bottom = null; paintAtlas(); } }
    if (slot === 'shoes' && ctx.setShoes && ctx.getShoes) ctx.setShoes(Object.assign(ctx.getShoes(), { kind: 'none' }));
    if (slot === 'belt' && design) { design.belt.on = false; design.charm.on = false; apply(design); }
    if (slot === 'charm' && design) { design.charm.on = false; apply(design); }
    if (slot === 'anklets') { ank.L = []; ank.R = []; buildAnklets(); }
    if (slot === 'under' && design) { design.underOff = true; apply(design); }
    drawUI();
  }
  // what she has on, to put back later (catalogue: tap a piece again to go back to what she wore before it)
  function snapshot() {
    return { design: design && JSON.parse(JSON.stringify(design)), myShirt, myPants, shirt: state.shirt, pants: state.pants, braOnly: state.braOnly, briefsOnly: state.briefsOnly, top: state.top, bottom: state.bottom,
      shirtData: state.shirtData, pantsData: state.pantsData, ank: JSON.parse(JSON.stringify(ank)), legs: [state.tightCalves, state.flare, state.flareTop, state.flareLoose, state.flareLen], shoes: ctx.getShoes && ctx.getShoes() };
  }
  function restore(S, slot) {
    if (slot === 'shoes') { if (S.shoes) ctx.setShoes(S.shoes); return; }
    if (slot === 'anklets') { ank.L = S.ank.L; ank.R = S.ank.R; buildAnklets(); return; }
    design = S.design; myShirt = S.myShirt; myPants = S.myPants;
    Object.assign(state, { shirt: S.shirt, pants: S.pants, braOnly: S.braOnly, briefsOnly: S.briefsOnly, top: S.top, bottom: S.bottom, shirtData: S.shirtData, pantsData: S.pantsData });
    [state.tightCalves, state.flare, state.flareTop, state.flareLoose, state.flareLen] = S.legs;
    shapeKey = ''; paintAtlas(); if (design) shapes(); else { drop(skirt); skirt = null; sleeves.forEach(drop); sleeves = []; buildBelt({ belt: { on: false } }); }
    ctx.showFlare && ctx.showFlare(); if (design && onDesign) onDesign(design); drawUI();
  }
  function shootBatch(items, shot) {
    const S = { design: design && JSON.parse(JSON.stringify(design)), myShirt, myPants, shirt: state.shirt, pants: state.pants, braOnly: state.braOnly, briefsOnly: state.briefsOnly, top: state.top, bottom: state.bottom,
      shirtData: state.shirtData, pantsData: state.pantsData, ank: JSON.parse(JSON.stringify(ank)), legs: [state.tightCalves, state.flare, state.flareTop, state.flareLoose, state.flareLen], shoes: ctx.getShoes && ctx.getShoes(), charmPend: JSON.stringify(pend) };
    const out = [];
    try { for (const it of items) { try {
        if (it.cat === 'blank') {   // a plain grey outfit for the kind of card: a tee and pants, a dress, or shorts and bare feet
          const g = '#9a9aa2', part = kind => ({ kind, main: g, acc: g, patCol: g, trim: g, pat: -1, patPx: 24, len: 0.5, flare: 0.35, fit: 0.3, shape: 'aline', detail: 'plain', hem: false, cuffs: false });
          const d = { kind: 'grug-made-clothes', version: 2, seed: 1, theme: 'mono', top: part('tee'), bottom: part(it.kind === 'dress' ? 'dress' : it.kind === 'ankles' ? 'shorts' : 'pants'), belt: { on: false }, charm: { on: false }, under: g, palette: { dom: g, sec: g, acc: g, light: g, dark: g } };
          ank.L = []; ank.R = []; buildAnklets(); state.tightCalves = true;
          ctx.setShoes && ctx.setShoes({ kind: it.kind === 'ankles' ? 'none' : 'sneakers', upper: g, sole: g, platform: 0, heel: 0, bootTop: 0 }, true);
          apply(d, true, true); out.push(shot({ kind: it.kind, blank: true })); continue; }
        if (it.cat === 'anklets') { state.pants = null; state.tightCalves = true; ctx.setShoes && ctx.setShoes({ kind: 'none', upper: '#000', sole: S.shoes ? S.shoes.sole : '#1F1A17', platform: 0, heel: 0, bootTop: 0 }, true); paintAtlas(); }   // bare legs and feet show them
        catWear(it, true); out.push(shot(framingOf(it))); } catch (e) { console.warn('picture', e); out.push(null); } } }
    finally {
      design = S.design; myShirt = S.myShirt; myPants = S.myPants;
      Object.assign(state, { shirt: S.shirt, pants: S.pants, braOnly: S.braOnly, briefsOnly: S.briefsOnly, top: S.top, bottom: S.bottom, shirtData: S.shirtData, pantsData: S.pantsData });
      [state.tightCalves, state.flare, state.flareTop, state.flareLoose, state.flareLen] = S.legs;
      ank.L = S.ank.L; ank.R = S.ank.R; buildAnklets();
      if (items.some(it => it.cat === 'shoes' || it.cat === 'anklets' || it.cat === 'blank') && S.shoes) ctx.setShoes(S.shoes, true);
      shapeKey = ''; paintAtlas(); if (design) shapes(); else { drop(skirt); skirt = null; sleeves.forEach(drop); sleeves = []; buildBelt({ belt: { on: false } }); }
      ctx.showFlare && ctx.showFlare();
    }
    return out;
  }
  function catIsOn(it) {
    if (!design) return false;
    if (it.cat === 'tops') return state.shirt === myShirt && JSON.stringify(design.top) === JSON.stringify(it.part);
    if (it.cat === 'bottoms' || it.cat === 'dresses') return state.pants === myPants && JSON.stringify(design.bottom) === JSON.stringify(it.part);
    if (it.cat === 'keychains') return design.charm.on && design.charm.id === it.charm;
    return false;
  }
  // a flat picture of a piece, like a catalogue's: its shape in its colours and pattern on a soft card
  function catThumb(it, S = 128) {
    const c = el('canvas', { width: S, height: S }), x = c.getContext('2d'); x.scale(S / 100, S / 100); x.lineJoin = 'round'; x.lineCap = 'round';
    const ink = '#1f1a17', fillP = (g, path) => { x.save(); x.fillStyle = g.main; x.fill(path); if (g.pat >= 0) { x.clip(path); x.fillStyle = patFill(x, g.pat, g.patCol, g.patPx * 0.32); x.fillRect(0, 0, 100, 100); } x.restore(); x.lineWidth = 2.2; x.strokeStyle = ink; x.stroke(path); };
    const band = (path, y, h, col) => { x.save(); x.clip(path); x.fillStyle = col; x.fillRect(0, y, 100, h); x.restore(); };
    const P2 = pts => { const p = new Path2D(); pts.forEach(([a, b], i) => i ? p.lineTo(a, b) : p.moveTo(a, b)); p.closePath(); return p; };
    function top(g, bodyEnd) {
      const k = g.kind, end = bodyEnd || (k === 'crop' ? 58 : 86), p = new Path2D();
      const sl = { tee: [[30, 22], [13, 38], [21, 47], [31, 38]], long: [[30, 22], [12, 78], [21, 81], [32, 40]], bell: [[30, 22], [14, 66], [6, 84], [24, 84], [33, 40]], crop: [[30, 22], [15, 36], [22, 44], [31, 37]], tank: [[36, 20], [33, 30]] }[k] || [[30, 22], [13, 38], [21, 47], [31, 38]];
      p.moveTo(42, 16); p.quadraticCurveTo(50, 24, 58, 16); sl.slice().map(([a, b]) => [100 - a, b]).forEach(q => p.lineTo(...q)); p.lineTo(k === 'tank' ? 66 : 69, 44); p.lineTo(70, end); p.lineTo(30, end); p.lineTo(k === 'tank' ? 34 : 31, 44);
      sl.slice().reverse().forEach(q => p.lineTo(...q)); p.closePath();
      fillP(g, p);
      if (g.detail === 'stripes') for (const y of [46, 56, 66]) if (y < end - 4) band(p, y, 4, g.acc);
      if (g.detail === 'band') band(p, 40, 8, g.acc);
      if (g.detail === 'blocks') band(p, (end + 40) / 2, 60, g.acc);
      if (g.detail === 'placket') { x.fillStyle = g.acc; x.fillRect(48, 22, 4, end - 24); }
      if (g.hem) band(p, end - 3, 3, g.trim);
      x.lineWidth = 2.2; x.strokeStyle = ink; x.stroke(p);
    }
    function skirt(g, y0, y1) {
      const fl = g.shape === 'pencil' ? 2 : 10 + 16 * (g.flare ?? 0.5), p = P2([[33, y0], [67, y0], [67 + fl, y1], [33 - fl, y1]]);
      fillP(g, p);
      if (g.shape === 'pleated') { x.strokeStyle = 'rgba(0,0,0,.25)'; x.lineWidth = 1.2; for (let i = 1; i < 7; i++) { const t = i / 7; x.beginPath(); x.moveTo(33 + 34 * t, y0 + 3); x.lineTo(33 - fl + (34 + 2 * fl) * t, y1 - 1); x.stroke(); } }
      if (g.shape === 'tiered') for (const t of [0.36, 0.69]) band(p, y0 + (y1 - y0) * t, 3, g.acc);
      band(p, y1 - 3, 3, g.trim); x.lineWidth = 2.2; x.strokeStyle = ink; x.stroke(p);
    }
    x.fillStyle = '#f3f1ec'; x.fillRect(0, 0, 100, 100);
    if (it.cat === 'tops') top(it.part);
    else if (it.cat === 'dresses') { skirt(it.part, 50, 92); top(it.top, 54); }
    else if (it.cat === 'bottoms') {
      const g = it.part;
      if (g.kind === 'skirt') skirt(g, 18, 18 + 30 + 40 * (g.len ?? 0.5));
      else { const end = g.kind === 'shorts' ? 52 : 92, fl = g.kind === 'pants' && g.legs === 'bell' ? 7 : 0, p = P2([[30, 14], [70, 14], [72, end], [52 + fl * 0, end], [50, 34], [48, end], [28, end]]);
        const q = new Path2D(); q.moveTo(30, 14); q.lineTo(70, 14); q.lineTo(72 + fl, end); q.lineTo(53 - fl * 0.3, end); q.lineTo(50, 36); q.lineTo(47 + fl * 0.3, end); q.lineTo(28 - fl, end); q.closePath();
        fillP(g, fl ? q : p); band(fl ? q : p, 14, 5, g.trim);
        if (g.detail === 'sidestripe') { x.fillStyle = g.acc; x.fillRect(29, 20, 3, end - 22); x.fillRect(68, 20, 3, end - 22); }
        if (g.detail === 'cuffs' || g.kind === 'shorts') band(fl ? q : p, end - 4, 4, g.trim);
        x.lineWidth = 2.2; x.strokeStyle = ink; x.stroke(fl ? q : p); }
    }
    else if (it.cat === 'shoes') {
      const s = it.shoes, k = s.kind, plat = 4 + 10 * (s.platform || 0), y = 74;
      x.lineWidth = 2.2; x.strokeStyle = ink;
      const sole = P2([[14, y], [88, y], [88, y + plat], [14, y + plat]]); x.fillStyle = s.sole; x.fill(sole); x.stroke(sole);
      const up = new Path2D();
      if (k === 'sandals') { up.moveTo(30, y); up.quadraticCurveTo(48, y - 22, 66, y); up.lineTo(60, y); up.quadraticCurveTo(48, y - 12, 36, y); up.closePath(); x.fillStyle = '#ffcf9e'; x.fillRect(18, y - 7, 66, 7); }
      else if (k === 'boots') { up.moveTo(18, y); up.lineTo(22, y - 52 - 10 * (s.bootTop || 0)); up.lineTo(46, y - 52 - 10 * (s.bootTop || 0)); up.lineTo(48, y - 18); up.quadraticCurveTo(86, y - 16, 88, y); up.closePath(); }
      else if (k === 'slippers') { up.moveTo(16, y); up.quadraticCurveTo(20, y - 16, 50, y - 16); up.quadraticCurveTo(84, y - 18, 88, y); up.closePath(); }
      else { up.moveTo(16, y); up.lineTo(20, y - 26); up.lineTo(46, y - 28); up.quadraticCurveTo(84, y - 20, 88, y); up.closePath(); }
      x.fillStyle = s.upper; x.fill(up); x.stroke(up);
      if (k === 'sneakers') { x.strokeStyle = lum(s.upper) > 0.6 ? ink : '#fff'; x.lineWidth = 1.6; for (const a of [32, 40, 48]) { x.beginPath(); x.moveTo(a, y - 25); x.lineTo(a + 6, y - 18); x.stroke(); } }
    }
    else if (it.cat === 'belts') { const p = P2([[8, 44], [92, 44], [92, 58], [8, 58]]); x.fillStyle = it.belt.col; x.fill(p); x.lineWidth = 2.2; x.strokeStyle = ink; x.stroke(p); x.fillStyle = it.belt.metal; x.fillRect(40, 39, 20, 24); x.fillStyle = it.belt.col; x.fillRect(45, 44, 10, 14); x.strokeRect(40, 39, 20, 24); }
    else if (it.cat === 'keychains') { x.strokeStyle = '#c8a640'; x.lineWidth = 2; for (let k = 0; k < 4; k++) { x.beginPath(); x.ellipse(50, 12 + k * 7, 3, 4, 0, 0, TAU); x.stroke(); } const im = CHARM_IMG[it.charm]; if (im) x.drawImage(im, 22, 36, 56, 56); }
    else if (it.cat === 'anklets') drawAnkletThumb(x, it.ank);
    return c;
  }

  // ---------- anklets: rings round the ankles (chain, beads, pearls, cord, charm, bells), any number on either ----------
  const ank = { L: [], R: [] }, ankMeshes = { L: [], R: [] };
  let ankSide = 'both';
  function randomAnklet(r, P, main) {
    const style = pick(r, CAT_KINDS.anklets)[0], metal = P.metal, cols = [main, near(main, r), P.acc, P.light].map(clean);
    return { style, metal, cols, charm: style === 'charm' ? pick(r, J.CHARMS.filter(c => c && c.id)).id : null, bead: 0.0045 + r() * 0.003 };
  }
  function drawAnkletThumb(x, a) {
    x.save(); x.translate(50, 50);
    const N = a.style === 'chain' || a.style === 'bells' ? 22 : a.style === 'cord' ? 0 : 16;
    if (a.style === 'cord' || a.style === 'charm') { x.strokeStyle = a.style === 'cord' ? a.cols[0] : a.metal; x.lineWidth = a.style === 'cord' ? 4 : 2.5; x.beginPath(); x.ellipse(0, 0, 34, 18, 0, 0, TAU); x.stroke(); }
    for (let i = 0; i < N; i++) { const t = i / N * TAU, px = Math.cos(t) * 34, py = Math.sin(t) * 18;
      if (a.style === 'chain' || a.style === 'bells') { x.strokeStyle = a.metal; x.lineWidth = 1.8; x.beginPath(); x.ellipse(px, py, 3.2, 2.2, t, 0, TAU); x.stroke(); }
      else { x.fillStyle = a.style === 'pearls' ? '#f6f1e7' : a.cols[i % 2]; x.strokeStyle = '#1f1a17'; x.lineWidth = 1; x.beginPath(); x.arc(px, py, a.style === 'pearls' ? 4 : 4.6, 0, TAU); x.fill(); x.stroke(); } }
    if (a.style === 'bells') { x.fillStyle = '#d4af37'; for (const t of [0.35, 0.5, 0.65]) { x.beginPath(); x.arc(Math.cos(t * TAU + 1.2) * 30, 22, 4.5, 0, TAU); x.fill(); } }
    if (a.style === 'charm' && CHARM_IMG[a.charm]) x.drawImage(CHARM_IMG[a.charm], -14, 10, 28, 28);
    x.restore();
  }
  function wearAnklet(a) {
    const sides = ankSide === 'both' ? ['L', 'R'] : [ankSide];
    for (const s of sides) { if (ank[s].length >= 3) ank[s].shift(); ank[s].push(JSON.parse(JSON.stringify(a))); }
    buildAnklets();
  }
  function buildAnklets() {
    for (const s of ['L', 'R']) { ankMeshes[s].forEach(g => { g.parent && g.parent.remove(g); g.traverse(o => { o.geometry && o.geometry.dispose(); o.material && o.material.dispose(); }); }); ankMeshes[s] = []; }
    for (const s of ['L', 'R']) ank[s].forEach((a, k) => { const g = ankletMesh(s, a, k); if (g) ankMeshes[s].push(g); });
    ankVis();
  }
  function ankVis() { const on = state.footwear === 'none' || state.footwear === 'sandals'; for (const s of ['L', 'R']) ankMeshes[s].forEach(g => { g.visible = on; }); }
  function ankletMesh(side, a, k) {
    const bone = 'lower_leg.' + side; if (!B(bone)) return null;
    const P = measure(), y = 0.1 + 0.02 * k, pts = []; let cx = 0, cz = 0;
    skinV.forEach((i, n) => { if ((boneOf[i] === B(bone).name || boneOf[i] === (B('foot.' + side) || {}).name) && Math.abs(P[n * 3 + 1] - y) < 0.02) { pts.push(n); cx += P[n * 3]; cz += P[n * 3 + 2]; } });
    if (!pts.length) return null; cx /= pts.length; cz /= pts.length;
    const NA = 40, env = new Float32Array(NA);
    for (const n of pts) { const dx = P[n * 3] - cx, dz = P[n * 3 + 2] - cz, an = (Math.atan2(dx, dz) + TAU) % TAU, j = Math.floor(an / TAU * NA) % NA, d = Math.hypot(dx, dz); for (const jj of [j - 1, j, j + 1]) { const q = (jj + NA) % NA; if (d > env[q]) env[q] = d; } }
    for (let i = 0; i < NA; i++) if (!env[i]) env[i] = Math.max(env[(i + 1) % NA], env[(i + NA - 1) % NA], 0.04);
    const c2 = env.slice(); for (let i = 0; i < NA; i++) env[i] = (c2[(i + NA - 1) % NA] + 2 * c2[i] + c2[(i + 1) % NA]) / 4;
    const at = (t, out = 0) => { const an = t * TAU, j = Math.floor(t * NA) % NA, rr = env[j] + 0.006 + out; return new THREE.Vector3(cx + Math.sin(an) * rr, y - 0.006 * Math.max(0, Math.cos(an)), cz + Math.cos(an) * rr); };   // dips a little at the front
    const g = new THREE.Group(), metal = soft(new THREE.MeshToonMaterial({ color: a.metal, gradientMap: ramp }));
    if (a.style === 'chain' || a.style === 'bells' || a.style === 'charm') {
      const N = 30, geo = new THREE.TorusGeometry(0.0042, 0.0011, 5, 10), m = new THREE.InstancedMesh(geo, metal, N), M = new THREE.Matrix4(), q = new THREE.Quaternion();
      for (let i = 0; i < N; i++) { const p = at(i / N), p2 = at((i + 0.5) / N), dir = p2.clone().sub(p).normalize(); q.setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir); if (i % 2) q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2)); M.compose(p, q, new THREE.Vector3(1, 1, 1)); m.setMatrixAt(i, M); }
      g.add(m);
    }
    if (a.style === 'beads' || a.style === 'pearls') {
      const N = 26, geo = new THREE.SphereGeometry(a.style === 'pearls' ? 0.0045 : a.bead, 8, 6);
      for (let ci = 0; ci < 2; ci++) { const mat = soft(new THREE.MeshToonMaterial({ color: a.style === 'pearls' ? '#f6f1e7' : a.cols[ci], gradientMap: ramp })), m = new THREE.InstancedMesh(geo, mat, N / 2), M = new THREE.Matrix4();
        for (let i = 0; i < N / 2; i++) { M.makeTranslation(at((i * 2 + ci) / N)); m.setMatrixAt(i, M); } g.add(m); }
    }
    if (a.style === 'cord') { const curve = new THREE.CatmullRomCurve3(Array.from({ length: 24 }, (_, i) => at(i / 24)), true); g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 0.0022, 6, true), soft(new THREE.MeshToonMaterial({ color: a.cols[0], gradientMap: ramp })))); }
    // a dangle at the outer front: bells, a charm, or a bead on the cord
    const out = (side === 'L' ? 1 : -1) * 0.55, pf = at(((out / TAU) + 1) % 1);
    if (a.style === 'bells') for (const d of [-0.05, 0, 0.05]) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.0048, 8, 6), metal); b.position.copy(at(((out / TAU) + d + 1) % 1, 0.003)).add(new THREE.Vector3(0, -0.007, 0)); g.add(b); }
    if (a.style === 'charm' && CHARM_IMG[a.charm]) { const t = new THREE.Texture(CHARM_IMG[a.charm]); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.028, 0.028), new THREE.MeshBasicMaterial({ map: t, alphaTest: 0.4, side: THREE.DoubleSide })); pl.position.copy(pf).add(new THREE.Vector3(Math.sin(out) * 0.006, -0.016, Math.cos(out) * 0.006)); pl.rotation.y = out; g.add(pl); }
    if (a.style === 'cord') { const b = new THREE.Mesh(new THREE.SphereGeometry(0.0055, 8, 6), soft(new THREE.MeshToonMaterial({ color: a.cols[2], gradientMap: ramp }))); b.position.copy(pf); g.add(b); }
    g.traverse(o => { if (o.isMesh) o.castShadow = true; });
    return rigid(g, bone);
  }

  return {
    // for the pieces that aren't made here (Roxy's): leave a part as it is, or bare (her underwear), or put her 3D bits away for a picture
    keep(k) { if (!design) return; if (k === 'top' && design.bottom.kind === 'dress') design.bottom.kind = 'skirt'; design[k] = { kind: 'keep' }; shapeKey = ''; shapes(); drawUI(); },
    bare(k) { if (!design) design = { kind: 'grug-made-clothes', version: 2, seed: 1, theme: 'monopop', top: { kind: 'keep' }, bottom: { kind: 'keep' }, belt: { on: false }, charm: { on: false }, under: '#f4f4f2', palette: null };
      if (k === 'top' && design.bottom.kind === 'dress') design.bottom.kind = 'skirt'; design[k] = { kind: 'none', main: design.under || '#f4f4f2', pat: -1 }; apply(design, true); },
    putAway(list) { const M = [...(list.includes('sleeves') ? sleeves : []), ...(list.includes('skirt') && skirt ? [skirt] : []), ...(list.includes('belt') && belt ? [belt] : [])], was = []; for (const m of M) for (const o of [m, m.userData && m.userData.outline].filter(Boolean)) { was.push([o, o.visible]); o.visible = false; }
      return () => { for (const [o, v] of was) o.visible = v; }; },
    catalog: { famOf, kinds: CAT_KINDS, item: catItem, find: catFind, wear: it => catWear(it), isOn: catIsOn, thumb: catThumb, swatchOf: SW_OF, shootBatch },
    snapshot, restore, takeOff, isMine: k => k === 'top' ? state.shirt === myShirt : state.pants === myPants,
    anklets: { get: () => JSON.parse(JSON.stringify(ank)), set: o => { ank.L = (o && o.L || []).slice(0, 3); ank.R = (o && o.R || []).slice(0, 3); buildAnklets(); },
      side: v => { if (v) ankSide = v; return ankSide; }, clear: s => { if (s === 'both' || !s) { ank.L = []; ank.R = []; } else ank[s] = []; buildAnklets(); }, vis: ankVis, rebuild: buildAnklets },
    buildUI, sync, tick, vis, reshape: () => { shapeKey = ''; if (design) dirty = performance.now() + 60; },
    // how much further out the arms hang over a skirt or dress (radians), so the hands clear it
    armsOut: () => skirt && design ? 0.05 + 0.14 * (design.bottom.flare || 0) + 0.06 * (design.bottom.fit || 0) : 0,
    exportDesign: () => design && (state.shirt === myShirt || state.pants === myPants) ? JSON.parse(JSON.stringify(design)) : null,
    async importDesign(d) { if (!d || d.kind !== 'grug-made-clothes') return; await load(); apply(JSON.parse(JSON.stringify(d)), true); },
    random: async (seed, scheme) => { await load(); apply(randomDesign(seed ?? ((Math.random() * 2 ** 31) | 0), scheme), true); return design; },
    surprise: async seed => { await load(); await surprise(seed ?? ((Math.random() * 2 ** 31) | 0)); return design; },
    reapply: () => { if (design) apply(design, true); },
    // new accessories in the outfit's palette (or a fresh palette when there's no made outfit)
    async surpriseExtras(seed) { await load(); const r = rngOf(seed || 1), P = design && design.palette || makePalette(r, wpick(r, SCHEME_W)); await wearExtras(await randomExtras(r, P)); },
    get design() { return design; }
  };
}
