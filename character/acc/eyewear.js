/* Ported from the old Grug catalog (legacy branch, avatar/index.html, <script id="grug-eyewear">) for the Character Studio's Clothing tab.
   Loaded on demand by src/character/accessories.js. Unchanged apart from this note: fix it there first if the old catalog comes back. */
/* =====================================================================================
   GRUG EYEWEAR · the engine  →  window.GrugEyewear
   Procedural glasses, shades and goggles for the Grug avatar (three.js r149 from the avatar runtime).
   A design is a plain object of numbers and choices (see DEF). build(design, head) turns it into meshes in her
   head frame (head units: 1 unit = 1.36 cm on the default avatar). Lens reflections are painted into the lens
   texture (baked), so they look the same on any renderer and in any exported file.
   Every design goes through validate() first. It keeps each one readable as glasses, shades or goggles:
   two lens openings over the eyes (or one visor across both), a bridge or nose notch, rims that leave the lens
   open, lenses that always read as glass, and temples or a strap that reach her ears.
   ===================================================================================== */
(function () {
  'use strict';
  const TAU = Math.PI * 2, D2R = Math.PI / 180;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
  const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

  /* ---------------------------------------------------------------- seeded random */
  function hash(s) { s = String(s); let h = 2166136261 >>> 0; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) {
    let a = hash(seed) || 1;
    const r = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    r.f = (lo, hi) => lo + (hi - lo) * r();
    r.i = (lo, hi) => Math.floor(r.f(lo, hi + 1));
    r.pick = arr => arr[Math.floor(r() * arr.length) % arr.length];
    r.chance = p => r() < p;
    r.w = obj => { const ks = Object.keys(obj); let t = 0; for (const k of ks) t += obj[k]; let x = r() * t; for (const k of ks) { x -= obj[k]; if (x <= 0) return k; } return ks[ks.length - 1]; };
    return r;
  }

  /* ---------------------------------------------------------------- vocabulary */
  const SHAPES = [
    ['round', 'Round'], ['oval', 'Oval'], ['rect', 'Rectangle'], ['square', 'Square'], ['cateye', 'Cat-eye'], ['aviator', 'Aviator'],
    ['trap', 'Trapezoid'], ['hex', 'Hexagon'], ['octa', 'Octagon'], ['heart', 'Heart'], ['star', 'Star'], ['cat', 'Cat'], ['visor', 'Visor']
  ];
  const SHAPE_LABEL = Object.fromEntries(SHAPES);
  const ENVS = [['sky', 'Sky'], ['studio', 'Studio'], ['sunset', 'Sunset'], ['city', 'City'], ['ocean', 'Ocean'], ['rainbow', 'Rainbow']];
  const FINISHES = [['matte', 'Matte'], ['gloss', 'Glossy'], ['metal', 'Metal'], ['crystal', 'Crystal']];
  const PATTERNS = [['solid', 'Solid'], ['tortoise', 'Tortoise'], ['fade', 'Fade'], ['two', 'Two-tone']];
  const RIMS = [['full', 'Full'], ['half', 'Half'], ['none', 'Rimless']];
  const BRIDGES = [['classic', 'Classic'], ['double', 'Double'], ['keyhole', 'Keyhole']];
  const BIFOCALS = [['none', 'None'], ['line', 'Line'], ['moon', 'Half-moon'], ['round', 'Round']];
  const GOGGLE_AT = 0.66;
  const TRI_LIMIT = 4000;   // Roblox's limit for a rigid catalog accessory   // the Build slider turns glasses into goggles here
  const SHADES_DARK = 0.55, SHADES_MIRROR = 0.5;

  const DEF = () => ({
    v: 1,
    shape: 'rect', lensW: 7.3, lensH: 5.9, round: 0.45, lift: 0, taper: 0,
    gap: 1.5, bridge: 'classic', bridgeH: 0.48, rim: 'full', rimT: 0.42, build: 0.22, pads: false,
    frame: '#1d1d22', frame2: '#8a5a2b', finish: 'gloss', pattern: 'solid', templeT: 1,
    strap: '#24242a', strap2: '#9BE338', strapPattern: 'plain', gasket: '#2a2a2e',
    tint: '#dfe8f0', tintB: '', dark: 0.06, tint2: '#3a3d48', grad: 0, bifocal: 'none', mirror: 0, env: 'sky', glare: 0.55, lensFinish: 'gloss',
    tilt: 0, size: 1, wrap: 0.35, raise: 0, fwd: 0,
    logo: 'none', logoColor: '#9be338', logoArt: 'grug', logoKeep: false
  });
  const NUM = { lensW: [4.2, 8.6], lensH: [2.8, 7.4], bridgeH: [0.3, 0.72], round: [0, 1], lift: [-1, 1], taper: [-1, 1], gap: [0.5, 4.4], rimT: [0.08, 1.4], build: [0, 1], templeT: [0.6, 1.6],
    dark: [0, 1], grad: [0, 1], mirror: [0, 1], glare: [0, 1], tilt: [0, 1], size: [0.82, 1.18], wrap: [0, 1], raise: [-1, 1], fwd: [0, 1] };
  const CHOICES = { shape: SHAPES, rim: RIMS, bridge: BRIDGES, finish: FINISHES, pattern: PATTERNS, bifocal: BIFOCALS, env: ENVS, lensFinish: [['gloss'], ['matte']], strapPattern: [['plain'], ['stripes']], logo: [['none'], ['lens'], ['side']] };
  const isHex = c => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c);

  /* ---------------------------------------------------------------- colour helpers */
  const rgbOf = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const hexOf = c => '#' + c.map(v => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => { const x = rgbOf(a), y = rgbOf(b); return hexOf(x.map((v, i) => lerp(v, y[i], t))); };
  const lum = h => { const c = rgbOf(h).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  function hsl(h) { let [r, g, b] = rgbOf(h).map(v => v / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let s = 0, hu = 0; if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); hu = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; hu *= 60; } return [hu, s, l]; }
  const rgba = (h, a) => { const c = rgbOf(h); return `rgba(${c[0]},${c[1]},${c[2]},${clamp(a, 0, 1).toFixed(3)})`; };
  const cdist = (a, b) => { const x = rgbOf(a), y = rgbOf(b); return Math.hypot((x[0] - y[0]) * 0.3, (x[1] - y[1]) * 0.59, (x[2] - y[2]) * 0.11) / 255; };

  /* ---------------------------------------------------------------- 2D outlines (lens-local, +x = toward her temple) */
  function superellipse(w, h, n, N) {
    const out = [];
    for (let i = 0; i < N; i++) { const t = i / N * TAU, c = Math.cos(t), s = Math.sin(t); out.push([Math.sign(c) * Math.pow(Math.abs(c), 2 / n) * w / 2, Math.sign(s) * Math.pow(Math.abs(s), 2 / n) * h / 2]); }
    return out;
  }
  function chaikin(pts, it) { for (let k = 0; k < it; k++) { const o = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; o.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); } pts = o; } return pts; }
  function area(p) { let a = 0; for (let i = 0; i < p.length; i++) { const q = p[i], r = p[(i + 1) % p.length]; a += q[0] * r[1] - r[0] * q[1]; } return a / 2; }
  function bbox(p) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const q of p) { x0 = Math.min(x0, q[0]); y0 = Math.min(y0, q[1]); x1 = Math.max(x1, q[0]); y1 = Math.max(y1, q[1]); } return { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 }; }
  function resample(p, N) {
    const L = [0]; for (let i = 1; i <= p.length; i++) { const a = p[i - 1], b = p[i % p.length]; L.push(L[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
    const tot = L[L.length - 1], out = []; let j = 0;
    for (let i = 0; i < N; i++) { const s = i / N * tot; while (j < p.length - 1 && L[j + 1] < s) j++; const a = p[j], b = p[(j + 1) % p.length], f = (s - L[j]) / Math.max(1e-9, L[j + 1] - L[j]); out.push([lerp(a[0], b[0], f), lerp(a[1], b[1], f)]); }
    return out;
  }
  // start the loop at its lowest point, counter-clockwise
  function normLoop(p) { if (area(p) < 0) p = p.slice().reverse(); let k = 0; for (let i = 1; i < p.length; i++) if (p[i][1] < p[k][1] - 1e-6 || (Math.abs(p[i][1] - p[k][1]) < 1e-6 && Math.abs(p[i][0]) < Math.abs(p[k][0]))) k = i; return p.slice(k).concat(p.slice(0, k)); }
  function polygon(n, rot, w, h) { const o = []; for (let i = 0; i < n; i++) { const a = rot + i / n * TAU; o.push([Math.cos(a), Math.sin(a)]); } const b = bbox(o); return o.map(q => [(q[0] - b.cx) / b.w * w, (q[1] - b.cy) / b.h * h]); }
  function fitBox(p, w, h) { const b = bbox(p); return p.map(q => [(q[0] - b.cx) / b.w * w, (q[1] - b.cy) / b.h * h]); }

  // the outline of one lens opening (or the whole visor), before the rim
  // 40 points per lens (56 for a visor): smooth enough to read round, light enough for a Roblox accessory (4,000 triangles)
  function lensOutline(d, N) {
    N = N || (d.shape === 'visor' ? 56 : 40);
    const w = d.lensW, h = d.lensH, r = d.round; let p;
    switch (d.shape) {
      case 'round': p = superellipse(w, h, 2, 160); break;
      case 'oval': p = superellipse(w, h, 2, 160); break;
      case 'square': case 'rect': p = superellipse(w, h, lerp(10, 2.5, r), 200); break;
      case 'cateye': {
        p = superellipse(w, h, lerp(6, 2.4, r), 200).map(([x, y]) => { const f = sstep(-0.05, 0.5, x / w) * Math.max(0, y / (h / 2)); return [x + 0.08 * w * f, y + 0.24 * h * f]; });
        p = fitBox(p, w, h); break;
      }
      case 'aviator': {
        p = superellipse(w, h, lerp(3.6, 2.2, r), 200).map(([x, y]) => {
          if (y > 0) return [x, y * 0.72 + 0.04 * h * (x / w)];
          const bump = Math.max(0, 1 - Math.pow((x / w + 0.06) / 0.62, 2)); return [x, y * (1 + 0.42 * bump)];
        });
        p = fitBox(p, w, h); break;
      }
      case 'trap': {
        p = superellipse(w, h, lerp(8, 3, r), 200).map(([x, y]) => [x * (1 + 0.2 * (y / (h / 2))), y + (y > 0 ? 0.08 * h * sstep(0, 0.5, x / w) : 0)]);
        p = fitBox(p, w, h); break;
      }
      case 'hex': p = chaikin(polygon(6, 0, w, h), Math.round(r * 2)); break;
      case 'octa': p = chaikin(polygon(8, TAU / 16, w, h), Math.round(r * 1.6)); break;
      case 'heart': {
        const q = []; for (let i = 0; i < 220; i++) { const t = i / 220 * TAU; q.push([16 * Math.pow(Math.sin(t), 3), 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)]); }
        p = fitBox(q, w, h); break;
      }
      case 'cat': {
        // a cat's head: a soft round face with two pointed ears on top
        const EARS = [-0.5, 0.5], EW = 0.36, EH = 0.42 * h;
        const q = superellipse(w, h * 0.8, lerp(2.2, 2.8, r), 320).map(([x, y]) => {
          if (y <= 0) return [x, y];
          const u = x / (w / 2); let b = 0; for (const e of EARS) b = Math.max(b, 1 - Math.abs(u - e) / EW);
          return [x, y + EH * Math.pow(Math.max(0, b), 1.15) * Math.sqrt(y / (h * 0.4))];
        });
        p = fitBox(q, w, h); break;
      }
      case 'star': {
        const q = [], ir = lerp(0.5, 0.62, r); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i / 10 * TAU, rr = i % 2 ? ir : 1; q.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
        p = fitBox(chaikin(q, 1 + Math.round(r * 2)), w, h); break;
      }
      case 'visor': {
        // one lens across both eyes: w is the full width here, with a notch for the nose
        const W = visorWidth(d), nw = 2.3, nd = h * 0.34;
        p = superellipse(W, h, lerp(6, 2.6, r), 260).map(([x, y]) => {
          if (y > 0) y += 0.05 * h * (1 - Math.pow(2 * x / W, 2));
          if (y < 0 && Math.abs(x) < nw) y += nd * Math.pow(Math.cos(Math.PI / 2 * x / nw), 1.6);
          return [x, y];
        });
        p = p.map(([x, y]) => { const f = sstep(0.15, 0.5, Math.abs(x) / W) * Math.max(0, y / (h / 2)); return [x, y + d.lift * 0.22 * h * f]; });
        break;
      }
    }
    // outer corner lift (cat-eye up) or droop (aviator down), on any regular shape
    if (d.shape !== 'heart' && d.shape !== 'star' && d.shape !== 'cat' && d.shape !== 'visor' && Math.abs(d.lift) > 0.01) {
      const L = d.lift; p = p.map(([x, y]) => { const out = sstep(-0.1, 0.5, x / w); return L > 0 ? [x, y + L * 0.22 * h * out * Math.max(0, y / (h / 2))] : [x, y + L * 0.22 * h * out * Math.max(0, -y / (h / 2))]; });
    }
    // top wider than bottom (or the other way)
    if (d.shape !== 'heart' && d.shape !== 'star' && d.shape !== 'cat' && Math.abs(d.taper) > 0.01) p = p.map(([x, y]) => [x * (1 + d.taper * 0.16 * (y / (h / 2))), y]);
    return normLoop(resample(p, N));
  }
  const visorWidth = d => 2 * d.lensW + d.gap * 0.6 + 0.4;

  // grow (+) or shrink (-) a closed loop along its normals
  function offset(p, dist) {
    const n = p.length, out = [];
    for (let i = 0; i < n; i++) {
      const a = p[(i - 1 + n) % n], b = p[i], c = p[(i + 1) % n];
      let e1 = [b[0] - a[0], b[1] - a[1]], e2 = [c[0] - b[0], c[1] - b[1]]; const l1 = Math.hypot(...e1) || 1, l2 = Math.hypot(...e2) || 1;
      const n1 = [e1[1] / l1, -e1[0] / l1], n2 = [e2[1] / l2, -e2[0] / l2]; let nx = n1[0] + n2[0], ny = n1[1] + n2[1]; const nl = Math.hypot(nx, ny) || 1; nx /= nl; ny /= nl;
      const cosh = nx * n1[0] + ny * n1[1], m = dist / Math.max(0.45, cosh);
      out.push([b[0] + nx * m, b[1] + ny * m]);
    }
    return out;
  }
  function selfCross(p) {
    const n = p.length, seg = (a, b, c, d) => { const o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0; };
    for (let i = 0; i < n; i += 2) for (let j = i + 2; j < n; j += 2) { if (i === 0 && j >= n - 2) continue; if (seg(p[i], p[(i + 2) % n], p[j], p[(j + 2) % n])) return true; }
    return false;
  }

  /* ---------------------------------------------------------------- classify, check, name */
  function classify(d) { if (d.build >= GOGGLE_AT) return 'goggles'; if (d.dark >= SHADES_DARK || d.mirror >= SHADES_MIRROR) return 'shades'; return 'glasses'; }
  const CLASS_LABEL = { glasses: 'Glasses', shades: 'Shades', goggles: 'Goggles' };

  // Keeps every design readable as eyewear. Returns a fixed copy and a list of what it changed.
  // The rules run until nothing changes, so validating a valid design gives back the same design.
  function validate(src) {
    let r = validateOnce(src), notes = r.notes.slice();
    for (let i = 0; i < 12; i++) { const s0 = JSON.stringify(r.d), r2 = validateOnce(r.d); for (const n of r2.notes) if (!notes.includes(n)) notes.push(n); r = r2; if (JSON.stringify(r.d) === s0) break; }
    return { d: r.d, notes, kind: classify(r.d) };
  }
  // where her eyes fall, in the same layout build() uses: both must be behind a lens when it's worn on the eyes
  function eyesBehindLenses(d) {
    const sz = d.size, base = lensOutline(Object.assign({}, d, { lensW: d.lensW * sz, lensH: d.lensH * sz, gap: d.gap * sz })), yC = 0.2 * sz, ey = yC - 0.15 - d.raise * 1.6;
    let loop; if (d.shape === 'visor') loop = base.map(q => [q[0], q[1] + yC]); else { const b = bbox(base), cx = d.gap * sz / 2 - b.x0; loop = base.map(q => [q[0] + cx, q[1] - b.cy + yC]); }
    const inside = (x, y) => { let c = false; for (let i = 0, j = loop.length - 1; i < loop.length; j = i++) { const a = loop[i], b = loop[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
    const ok = (x, y) => inside(x, y) && inside(x + 0.5, y) && inside(x - 0.5, y) && inside(x, y + 0.4) && inside(x, y - 0.4);
    return d.shape === 'visor' ? ok(EYE_X, ey) && ok(-EYE_X, ey) : ok(EYE_X, ey);
  }
  const EYE_X = 3.4;
  function validateOnce(src) {
    const d = Object.assign(DEF(), src || {}), notes = [];
    for (const [k, [lo, hi]] of Object.entries(NUM)) { let v = +d[k]; if (!isFinite(v)) v = DEF()[k]; d[k] = clamp(v, lo, hi); }
    for (const [k, list] of Object.entries(CHOICES)) if (!list.some(x => x[0] === d[k])) d[k] = DEF()[k];
    for (const k of ['frame', 'frame2', 'strap', 'strap2', 'gasket', 'tint', 'tint2', 'logoColor']) if (!isHex(d[k])) d[k] = DEF()[k];
    // a different colour on the second lens ('' = both the same); a visor is one piece of glass, so it has one colour
    if (!isHex(d.tintB) || d.shape === 'visor' || d.tintB.toLowerCase() === d.tint.toLowerCase()) d.tintB = '';
    if (typeof d.logoArt !== 'string' || !/^[\w-]{1,40}$/.test(d.logoArt)) d.logoArt = 'grug'; d.logoKeep = !!d.logoKeep;
    const goggles = d.build >= GOGGLE_AT;
    // goggles are always full-rimmed cups on a strap, in a shape a goggle can take
    if (goggles) {
      if (d.rim !== 'full') { d.rim = 'full'; notes.push('Goggles always have full rims'); }
      if (d.shape === 'heart' || d.shape === 'star' || d.shape === 'cat' || d.shape === 'cateye' || d.shape === 'trap') { d.shape = d.shape === 'trap' ? 'rect' : 'round'; notes.push('Goggles use round, oval, square, aviator, hexagon, octagon or visor lenses'); }
      d.pads = false;
      // the cups never touch: room for a nose bridge between them
      if (d.shape !== 'visor') { const g0 = d.gap; d.gap = Math.max(d.gap, d.rimT * 2.6 + 1.7); if (d.gap - g0 > 0.3) notes.push('Spread the cups apart for the nose bridge'); }
    }
    // rimless only works on thin frames
    if (d.rim === 'none' && d.build > 0.3) { d.rim = 'full'; notes.push('Rimless needs a thin build'); }
    // shape sizes: big enough to see through, small enough to sit on her face
    if (d.shape === 'round') { d.lensH = clamp(d.lensH, d.lensW * 0.86, d.lensW * 1.04); }
    if (d.shape === 'heart' || d.shape === 'star' || d.shape === 'cat') { d.lensW = Math.max(d.lensW, 5.6); d.lensH = Math.max(d.lensH, 4.6); }
    const ratio = d.lensH / d.lensW; if (ratio < 0.5) d.lensH = d.lensW * 0.5; if (ratio > 1.15) d.lensH = d.lensW * 1.15;
    if (d.shape === 'visor') { d.lensH = clamp(d.lensH, 3.6, 6.2); d.lensW = clamp(d.lensW, 6, 8); }
    if (d.shape === 'visor' && d.rim === 'half') { d.rim = 'full'; notes.push('Visors use full rims or none'); }
    // the rim must leave the lens open: at most a fifth of the lens's smaller side
    const shapeMax = (d.shape === 'heart' || d.shape === 'star' || d.shape === 'cat') ? 0.5 : 1.4;
    const rimMax = Math.min(shapeMax, 0.2 * Math.min(d.lensW, d.lensH));
    const rimMin = goggles ? 0.55 : 0.08;
    if (d.rimT > rimMax) { d.rimT = rimMax; notes.push('Rim slimmed so the lenses show'); }
    if (d.rimT < rimMin) d.rimT = rimMin;
    // the whole front stays between her cheekbones and just past her temples
    const half = () => d.shape === 'visor' ? visorWidth(d) / 2 * d.size : (d.gap / 2 + d.lensW) * d.size;
    if (half() > 12.2 + 1e-6) { d.lensW = clamp(d.shape === 'visor' ? (24.4 / d.size - d.gap * 0.6 - 0.4) / 2 : 12.2 / d.size - d.gap / 2, NUM.lensW[0], NUM.lensW[1]); notes.push('Narrowed to fit her head'); }
    if (half() < 7.9 - 1e-6) d.lensW = clamp(d.shape === 'visor' ? (15.8 / d.size - d.gap * 0.6 - 0.4) / 2 : 7.9 / d.size - d.gap / 2, NUM.lensW[0], NUM.lensW[1]);
    // the lenses always sit over her eyes (the Height dial can't slide them off)
    { const maxOff = 0.3 * d.lensH * d.size, lo = (-maxOff - 0.15) / 1.6, hi = (maxOff - 0.15) / 1.6, r0 = d.raise; d.raise = clamp(d.raise, lo, hi); if (Math.abs(r0 - d.raise) > 0.05) notes.push('Kept the lenses over her eyes'); }
    // the outline itself must be a clean loop
    let pts = lensOutline(d);
    if (selfCross(pts)) { d.lift = 0; d.taper = 0; d.round = Math.max(d.round, 0.5); notes.push('Shape smoothed'); pts = lensOutline(d); }
    // both eyes behind the lenses: centre the height, then slide the lenses, then calm the shape
    if (!eyesBehindLenses(d)) {
      notes.push('Kept the lenses over her eyes');
      d.raise = 0;
      if (!eyesBehindLenses(d) && d.shape !== 'visor') { const b = bbox(lensOutline(Object.assign({}, d, { lensW: d.lensW * d.size, lensH: d.lensH * d.size }))); d.gap = clamp(2 * (EYE_X - (b.cx - b.x0)) / d.size, NUM.gap[0], NUM.gap[1]); }
      if (!eyesBehindLenses(d)) { d.lift = 0; d.taper = 0; d.lensH = Math.max(d.lensH, 3.8); d.lensW = Math.max(d.lensW, 5.4); }
    }
    // lenses always read as glass: a minimum shine, and a glint when a dark lens matches the frame
    if (d.glare < 0.25) d.glare = 0.25;
    if (d.dark > 0.6 && d.mirror < 0.3 && cdist(d.tint, d.frame) < 0.12 && d.glare < 0.5) { d.glare = 0.5; notes.push('Extra shine so the lenses stand out from the frame'); }
    if (d.dark < 0.04) d.dark = 0.04;
    // the class matches the name: strong shades look, or clearly not
    return { d, notes, kind: classify(d) };
  }

  // name words
  const NAMED = [
    ['Black', '#16161a'], ['Charcoal', '#3a3b40'], ['Grey', '#8a8c92'], ['White', '#f4f4f2'], ['Ivory', '#efe6cf'], ['Cream', '#f3e7c9'],
    ['Red', '#d62f2f'], ['Cherry', '#b0122e'], ['Coral', '#ff7a6b'], ['Orange', '#f2801f'], ['Tangerine', '#ff9b3d'], ['Amber', '#e8a317'], ['Honey', '#c98a2b'],
    ['Yellow', '#f5d21f'], ['Lemon', '#fff36a'], ['Lime', '#9be338'], ['Mint', '#9df2c6'], ['Green', '#2e9b48'], ['Emerald', '#13865c'], ['Forest', '#24452c'], ['Olive', '#6f7a34'],
    ['Teal', '#14a3a0'], ['Aqua', '#4fd8e0'], ['Sky', '#7cc4ff'], ['Blue', '#2b62d9'], ['Cobalt', '#1f45b8'], ['Navy', '#1b2a55'], ['Indigo', '#4b3fb0'],
    ['Purple', '#7d3fc4'], ['Violet', '#9a5cf0'], ['Lavender', '#c4a8f5'], ['Lilac', '#d6b6e8'], ['Pink', '#ff8fc2'], ['Bubblegum', '#ff6fb0'], ['Rose', '#ff7aa8'], ['Magenta', '#d4247f'],
    ['Brown', '#6b4428'], ['Chocolate', '#4a2c1a'], ['Caramel', '#a8682e'], ['Tan', '#c8a27a'], ['Smoke', '#3c3f45']
  ];
  const METALS = [['Gold', '#d4af37'], ['Silver', '#c8ccd2'], ['Rose Gold', '#e0a68f'], ['Copper', '#c3743e'], ['Bronze', '#9c6b30'], ['Gunmetal', '#50555c'], ['Chrome', '#e6e9ee'], ['Black Steel', '#26272b']];
  const nearest = (hex, list) => { let best = list[0], bd = 9; for (const e of list) { const dd = cdist(hex, e[1]); if (dd < bd) { bd = dd; best = e; } } return best[0]; };
  const colourName = (hex, metal) => nearest(hex, metal ? METALS : NAMED);
  const FLAVOUR = ['Cool', 'Awesome', 'Fancy', 'Classy', 'Sleek', 'Deluxe', 'Epic', 'Retro', 'Swanky', 'Dapper', 'Fabulous', 'Super', 'Radical', 'Glam', 'Posh', 'Snazzy', 'Royal', 'Vintage', 'Turbo', 'Legendary', 'Chill', 'Stellar', 'Mega', 'Ultra', 'Grand', 'Elegant', 'Exquisite', 'Distinguished', 'Lavish', 'Rad'];
  const OF_WORDS = ['Awesomeness', 'Coolness', 'Mystery', 'Destiny', 'Swagger', 'Wisdom', 'Elegance', 'Victory', 'Chill', 'Focus', 'Sunshine', 'Speed'];

  function lensWord(d, r) {
    if (d.mirror >= 0.5) {
      if (d.env === 'rainbow') return r.pick(['Rainbow', 'Oil-Slick', 'Prism']);
      if (d.env === 'sunset') return r.pick(['Sunset Mirror', 'Sunset']);
      if (d.env === 'ocean') return r.pick(['Ocean Mirror', 'Wave']);
      if (d.env === 'city') return r.pick(['City Mirror', 'Skyline']);
      return r.pick(['Mirrored', 'Chrome', colourName(d.tint) + ' Mirror']);
    }
    if (d.tintB) return r.pick(['Odd-Eye', 'Mismatch', colourName(d.tint) + '-and-' + colourName(d.tintB), 'Two-Tone Lens', 'Split-Lens']);
    const [hu, s, l] = hsl(d.tint);
    if (d.dark < 0.55 && s > 0.35 && (hu > 315 || hu < 12) && l > 0.45) return r.pick(['Rose-Tinted', 'Rose-Coloured', 'Rosy']);
    if (d.bifocal !== 'none') return r.pick(['Bifocal', 'Reading']);
    if (d.grad >= 0.5) return r.pick(['Gradient', 'Fade', 'Dusk']);
    if (d.lensFinish === 'matte') return r.pick(['Frosted', 'Matte-Lens']);
    if (d.dark >= SHADES_DARK) return s < 0.15 ? r.pick(['Smoke', 'Shadow', 'Midnight']) : colourName(d.tint) + r.pick(['', ' Tint', '-Tinted']);
    if (d.dark > 0.2 && s > 0.2) return colourName(d.tint) + r.pick(['-Tinted', ' Tint']);
    return '';
  }
  function nounFor(d, kind, r) {
    if (kind === 'goggles') { if (d.shape === 'visor') return r.pick(['Ski Goggles', 'Snow Goggles', 'Goggles']); return r.pick(['Goggles', 'Goggles', 'Flight Goggles', 'Lab Goggles', 'Racer Goggles']); }
    if (kind === 'shades') return d.shape === 'visor' ? r.pick(['Visor', 'Shield Shades', 'Sport Shades']) : r.pick(['Shades', 'Shades', 'Sunglasses', 'Sunnies']);
    if (d.shape === 'visor') return r.pick(['Visor', 'Safety Glasses']);
    if (d.bifocal !== 'none') return r.pick(['Readers', 'Glasses', 'Specs']);
    return r.pick(['Glasses', 'Glasses', 'Specs', 'Spectacles', 'Frames']);
  }
  function shapeWord(d, kind, r) {
    if (kind === 'goggles') { if (d.finish === 'metal' && (d.shape === 'round' || d.shape === 'octa' || d.shape === 'hex') && hsl(d.frame)[0] > 20 && hsl(d.frame)[0] < 60) return 'Steampunk'; }
    if (d.rim === 'half' && kind !== 'goggles') return r.pick(['Browline', 'Half-Rim']);
    if (d.rim === 'none') return 'Rimless';
    if (d.build < 0.12 && d.finish === 'metal') return r.pick(['Wire', 'Wire-Frame', SHAPE_LABEL[d.shape]]);
    if (d.build > 0.42 && kind !== 'goggles') return r.pick(['Chunky', 'Bold', SHAPE_LABEL[d.shape]]);
    return SHAPE_LABEL[d.shape];
  }
  function nameFor(d, seed) {
    const r = rng('name:' + seed), kind = classify(d), noun = nounFor(d, kind, r);
    const metal = d.finish === 'metal', fc = d.pattern === 'tortoise' ? 'Tortoiseshell' : d.finish === 'crystal' ? r.pick(['Crystal', 'Crystal ' + colourName(d.frame), 'See-Through']) : colourName(d.frame, metal);
    const lw = lensWord(d, r), sw = shapeWord(d, kind, r); let fl = r.chance(0.62) ? r.pick(FLAVOUR) : '';
    const up = d.tilt > 0.6 ? r.pick(['Pushed-Up', 'Headband', 'Forehead']) : '';
    if (d.logo !== 'none' && d.logoArt === 'grug' && r.chance(0.4)) fl = 'Grug';
    const T = [
      () => [fl, fc, sw, noun], () => [fl, lw, noun], () => [fc, lw, sw, noun], () => [fl, up || sw, lw, noun],
      () => [lw || fc, sw, noun], () => [fl || r.pick(FLAVOUR), up, fc, noun], () => [sw, noun, 'of', r.pick(OF_WORDS)], () => [fl, sw, noun]
    ];
    let words = r.pick(T)().filter(Boolean);
    // no repeated words, no repeated colour in one name, and keep it short
    const seen = new Set(); words = words.filter(w => { const k = w.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
    let name = words.join(' ').replace(/\s+/g, ' ').trim();
    if (name.length > 34) name = [fl, sw, noun].filter(Boolean).join(' ');
    if (name.split(' ').length < 2) name = (r.pick(FLAVOUR) + ' ' + name);
    return name;
  }
  function describe(d) {
    const kind = classify(d), shape = SHAPE_LABEL[d.shape].toLowerCase(), metal = d.finish === 'metal';
    const fc = d.pattern === 'tortoise' ? 'tortoiseshell' : d.finish === 'crystal' ? 'see-through ' + colourName(d.frame).toLowerCase() : colourName(d.frame, metal).toLowerCase();
    const build = d.build < 0.12 ? 'thin' : d.build < 0.35 ? 'medium' : d.build < GOGGLE_AT ? 'chunky' : 'deep';
    const rim = d.rim === 'half' ? 'half-rim ' : d.rim === 'none' ? 'rimless ' : '';
    const lens = d.mirror >= 0.5 ? 'mirrored lenses that show a baked-in ' + ENVS.find(e => e[0] === d.env)[1].toLowerCase() + ' reflection'
      : d.tintB ? 'odd lenses, one ' + colourName(d.tint).toLowerCase() + ' and one ' + colourName(d.tintB).toLowerCase()
      : d.dark < 0.15 ? 'clear lenses' : (d.dark < SHADES_DARK ? 'lightly ' : 'dark ') + colourName(d.tint).toLowerCase() + ' lenses';
    const extras = []; if (d.grad >= 0.4) extras.push('a gradient that fades toward the bottom'); if (d.bifocal !== 'none') extras.push('a ' + (d.bifocal === 'moon' ? 'half-moon' : d.bifocal) + ' bifocal segment'); if (d.lensFinish === 'matte') extras.push('a frosted finish');
    let s = (kind === 'goggles' ? (d.shape === 'visor' ? 'Ski-style goggles with one wide visor' : 'Goggles with ' + shape + ' lenses') : (d.shape === 'visor' ? 'A wraparound visor' : CLASS_LABEL[kind] + ' with ' + shape + ' lenses'))
      + ', ' + rim + build + ' ' + fc + (metal ? ' metal' : '') + ' frames' + (kind === 'goggles' ? ' and a ' + colourName(d.strap).toLowerCase() + ' strap' : '') + ', and ' + lens + (extras.length ? ' with ' + extras.join(' and ') : '') + '.';
    if (d.logo !== 'none') s += (d.logoArt !== 'grug' ? ' A custom logo sits ' : ' The Grug Digital logo sits ') + (d.logo === 'lens' ? 'low on one lens.' : kind === 'goggles' ? 'along the strap.' : 'on the side of each temple.');
    if (d.tilt > 0.6) s += ' Worn pushed up on her head like a headband.'; else if (d.tilt > 0.3) s += ' Worn up on her forehead.';
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  function tagsFor(d) {
    const kind = classify(d), t = [CLASS_LABEL[kind]];
    t.push(d.tilt > 0.3 ? 'Pushed up' : 'On the eyes');
    if (d.mirror >= 0.5) t.push('Mirrored'); else if (d.dark < 0.15) t.push('Clear'); else t.push('Tinted');
    if (d.grad >= 0.4) t.push('Gradient'); if (d.bifocal !== 'none') t.push('Bifocal'); if (d.tintB) t.push('Odd lenses');
    const [hu, s, l] = hsl(d.tint); if (!d.tintB && d.dark < 0.55 && s > 0.35 && (hu > 315 || hu < 12) && l > 0.45 && d.mirror < 0.5) t.push('Rose-tinted');
    if (d.logo !== 'none') t.push(d.logoArt !== 'grug' ? 'Custom logo' : 'Grug logo');
    return t;
  }

  /* ---------------------------------------------------------------- random designs */
  const FRAME_COLS = ['#16161a', '#16161a', '#2b2b30', '#f4f4f2', '#d62f2f', '#1b2a55', '#2b62d9', '#ff8fc2', '#9be338', '#f5d21f', '#f2801f', '#14a3a0', '#7d3fc4', '#c4a8f5', '#9df2c6', '#6b4428', '#efe6cf', '#ff6fb0', '#4fd8e0'];
  const METAL_COLS = ['#d4af37', '#c8ccd2', '#e0a68f', '#c3743e', '#9c6b30', '#50555c', '#e6e9ee', '#26272b'];
  const TINTS = { clear: ['#e8f2ff', '#f2f6f8', '#eef5e6'], smoke: ['#2e3136', '#3a3d42', '#24262b'], brown: ['#6a4a2e', '#7a5634'], green: ['#3f5a3a', '#2f5a48'], blue: ['#2b5fae', '#1f3f8a', '#3d7fd9'],
    rose: ['#ff7aa8', '#ff8fb8', '#f06292'], amber: ['#ffb347', '#e89a2c'], yellow: ['#ffe14a', '#f7d038'], purple: ['#8e5bd6', '#a77bf0'], red: ['#e0413a', '#c62a3a'], teal: ['#2bb3a6', '#1fa0a8'], pink: ['#ff6fb0', '#ff9ccc'] };
  const STRAPS = ['#16161a', '#24242a', '#d62f2f', '#2b62d9', '#9be338', '#f5d21f', '#f2801f', '#ff6fb0', '#14a3a0', '#7d3fc4', '#6b4428', '#f4f4f2'];
  const ARCH = {
    classic: 9, wire: 6, rose: 4, readers: 3, browline: 3,
    shades: 10, aviators: 5, catshades: 4, party: 3, sport: 3,
    goggles: 6, ski: 4, steampunk: 2
  };
  function tintOf(r, ...groups) { return r.pick(TINTS[r.pick(groups)]); }
  function random(seed, opts) {
    opts = opts || {};
    const r = rng(seed), base = opts.base ? Object.assign(DEF(), opts.base) : null;
    const arch = opts.arch || r.w(ARCH), d = DEF();
    const frameCol = () => r.pick(FRAME_COLS), metalCol = () => r.pick(METAL_COLS);
    const finishFor = () => r.w({ matte: 3, gloss: 5, metal: 2, crystal: 1.5 });
    function body(shapes, b0, b1) { d.shape = r.pick(shapes); d.build = r.f(b0, b1); d.lensW = r.f(6.5, 8.1); d.lensH = d.lensW * r.f(0.74, 0.95); d.round = r.f(0.2, 0.9); d.gap = r.f(1.1, 2.2); d.rimT = lerp(0.12, 0.7, d.build / GOGGLE_AT) * r.f(0.7, 1.3); }
    function colours() {
      d.finish = finishFor(); d.frame = d.finish === 'metal' ? metalCol() : frameCol();
      d.pattern = d.finish === 'metal' ? 'solid' : r.w({ solid: 8, tortoise: 2, fade: 1.5, two: 1 });
      if (d.pattern === 'tortoise') { d.frame = r.pick(['#3a2012', '#2a160c', '#4a2a14']); d.frame2 = r.pick(['#c98a2b', '#b8742a', '#d9a04a']); }
      else d.frame2 = r.chance(0.5) ? frameCol() : mix(d.frame, '#ffffff', 0.5);
    }
    switch (arch) {
      case 'classic': body(['rect', 'rect', 'square', 'oval', 'round', 'trap', 'octa'], 0.12, 0.48); colours(); d.tint = tintOf(r, 'clear'); d.dark = r.f(0.04, 0.12); if (r.chance(0.2)) d.rim = 'half'; break;
      case 'wire': body(['round', 'oval', 'hex', 'octa', 'aviator', 'rect'], 0, 0.1); d.finish = 'metal'; d.frame = metalCol(); d.pattern = 'solid'; d.rimT = r.f(0.1, 0.2); d.pads = true; d.tint = tintOf(r, 'clear'); d.dark = r.f(0.04, 0.1); if (r.chance(0.15)) d.rim = 'none'; break;
      case 'rose': body(['round', 'oval', 'hex', 'heart', 'octa', 'cateye', 'cat'], 0.02, 0.3); colours(); if (r.chance(0.5)) { d.finish = 'metal'; d.frame = r.pick(['#d4af37', '#e0a68f', '#c8ccd2']); d.pattern = 'solid'; } d.tint = r.pick(TINTS.rose); d.dark = r.f(0.28, 0.48); d.grad = r.chance(0.3) ? r.f(0.3, 0.6) : 0; d.tint2 = '#ff4f8b'; break;
      case 'readers': body(['rect', 'oval', 'round', 'trap'], 0.08, 0.35); colours(); d.tint = tintOf(r, 'clear'); d.dark = 0.06; d.bifocal = r.pick(['line', 'moon', 'round']); d.lensH = Math.max(d.lensH, 5.4); break;
      case 'browline': body(['rect', 'oval', 'trap', 'round'], 0.2, 0.5); d.rim = 'half'; d.finish = r.pick(['gloss', 'matte']); d.frame = r.pick(['#16161a', '#3a2012', '#1b2a55', '#d62f2f']); d.pattern = r.chance(0.35) ? 'tortoise' : 'solid'; if (d.pattern === 'tortoise') { d.frame = '#3a2012'; d.frame2 = '#c98a2b'; } d.tint = tintOf(r, 'clear', 'clear', 'green'); d.dark = d.tint.startsWith('#e') || d.tint.startsWith('#f') ? 0.06 : r.f(0.6, 0.8); break;
      case 'shades': body(['trap', 'trap', 'rect', 'round', 'square', 'oval', 'octa', 'hex'], 0.2, 0.6); colours(); d.tint = tintOf(r, 'smoke', 'smoke', 'brown', 'green', 'blue', 'purple'); d.dark = r.f(0.62, 0.95); if (r.chance(0.35)) { d.mirror = r.f(0.55, 0.95); d.env = r.pick(['sky', 'studio', 'sunset', 'city', 'ocean', 'rainbow']); } if (r.chance(0.3)) { d.grad = r.f(0.4, 0.9); d.tint2 = d.tint; d.tint = mix(d.tint, '#ffffff', 0.4); } d.taper = d.shape === 'trap' ? r.f(0.2, 0.7) : 0; break;
      case 'aviators': body(['aviator'], 0.02, 0.18); d.finish = 'metal'; d.frame = metalCol(); d.pattern = 'solid'; d.rimT = r.f(0.12, 0.24); d.bridge = 'double'; d.pads = true; d.lensW = r.f(6.9, 8.1); d.lensH = d.lensW * r.f(0.8, 0.9); d.tint = tintOf(r, 'smoke', 'green', 'brown', 'blue', 'amber'); d.dark = r.f(0.6, 0.92); if (r.chance(0.5)) { d.mirror = r.f(0.55, 1); d.env = r.pick(['sky', 'sunset', 'ocean', 'rainbow', 'city']); } break;
      case 'catshades': body(['cateye'], 0.2, 0.55); colours(); d.lift = r.f(0.1, 0.8); d.tint = tintOf(r, 'smoke', 'brown', 'rose', 'purple'); d.dark = r.f(0.6, 0.88); d.grad = r.chance(0.5) ? r.f(0.4, 0.9) : 0; d.tint2 = d.tint; break;
      case 'party': body(['heart', 'star', 'cat', 'heart', 'star', 'cat', 'hex'], 0.25, 0.55); d.finish = r.pick(['gloss', 'gloss', 'crystal', 'matte']); d.frame = r.pick(['#ff6fb0', '#ff8fc2', '#f5d21f', '#9be338', '#4fd8e0', '#d62f2f', '#f4f4f2', '#9a5cf0']); d.pattern = 'solid'; d.tint = tintOf(r, 'rose', 'pink', 'purple', 'blue', 'yellow', 'red', 'teal'); d.dark = r.f(0.56, 0.8); d.lensW = r.f(6.9, 8.1); d.lensH = d.lensW * r.f(0.84, 0.96); d.rimT = r.f(0.3, 0.5); if (r.chance(0.3)) { d.mirror = r.f(0.55, 0.9); d.env = 'rainbow'; } break;
      case 'sport': d.shape = 'visor'; d.build = r.f(0.18, 0.45); d.lensW = r.f(6.6, 7.8); d.lensH = r.f(4, 5.4); d.round = r.f(0.3, 0.7); d.wrap = r.f(0.6, 1); d.lift = r.f(0, 0.8); d.rim = r.pick(['full', 'full', 'none']); d.rimT = r.f(0.3, 0.6); d.finish = r.pick(['matte', 'gloss']); d.frame = frameCol(); d.pattern = 'solid'; d.tint = tintOf(r, 'smoke', 'blue', 'amber', 'red', 'purple'); d.dark = r.f(0.6, 0.9); d.mirror = r.f(0.5, 1); d.env = r.pick(['sky', 'sunset', 'ocean', 'rainbow', 'studio']); if (d.rim === 'none') d.build = Math.min(d.build, 0.28); break;
      case 'goggles': body(['round', 'round', 'oval', 'octa', 'aviator', 'hex', 'square'], 0.7, 1); d.rimT = r.f(0.6, 1); d.lensW = r.f(6.1, 7.4); d.lensH = d.lensW * r.f(0.8, 1); d.finish = r.pick(['matte', 'gloss', 'gloss', 'metal', 'crystal']); d.frame = d.finish === 'metal' ? metalCol() : frameCol(); d.strap = r.pick(STRAPS); d.strap2 = r.pick(STRAPS); d.strapPattern = r.chance(0.35) ? 'stripes' : 'plain'; d.gasket = r.pick(['#2a2a2e', '#16161a', mix(d.strap, '#000000', 0.4)]); d.tint = tintOf(r, 'clear', 'amber', 'yellow', 'blue', 'smoke', 'green', 'teal'); d.dark = d.tint.startsWith('#e') || d.tint.startsWith('#f2') || d.tint.startsWith('#ee') ? r.f(0.05, 0.2) : r.f(0.35, 0.8); if (r.chance(0.3)) { d.mirror = r.f(0.55, 0.95); d.env = r.pick(['sky', 'sunset', 'rainbow', 'ocean']); } break;
      case 'ski': d.shape = 'visor'; d.build = r.f(0.75, 1); d.lensW = r.f(7, 8); d.lensH = r.f(4.8, 6); d.round = r.f(0.4, 0.85); d.rimT = r.f(0.7, 1.1); d.wrap = r.f(0.5, 0.9); d.finish = r.pick(['matte', 'gloss']); d.frame = frameCol(); d.strap = r.pick(STRAPS); d.strap2 = r.pick(STRAPS); d.strapPattern = r.chance(0.55) ? 'stripes' : 'plain'; d.gasket = '#1d1d22'; d.tint = tintOf(r, 'amber', 'smoke', 'blue', 'purple', 'red'); d.dark = r.f(0.55, 0.9); d.mirror = r.chance(0.7) ? r.f(0.6, 1) : 0; d.env = r.pick(['sky', 'sunset', 'rainbow', 'ocean']); break;
      case 'steampunk': body(['round', 'octa', 'hex'], 0.72, 0.95); d.finish = 'metal'; d.frame = r.pick(['#9c6b30', '#c3743e', '#d4af37']); d.rimT = r.f(0.7, 1.1); d.lensW = r.f(5.8, 6.8); d.lensH = d.lensW; d.shape = d.shape === 'round' ? 'round' : d.shape; d.strap = r.pick(['#4a2c1a', '#6b4428', '#3a2012']); d.strapPattern = 'plain'; d.gasket = '#2a160c'; d.tint = tintOf(r, 'amber', 'green', 'smoke', 'red'); d.dark = r.f(0.45, 0.85); break;
    }
    if (d.pattern === 'fade' || d.pattern === 'two') d.frame2 = r.pick(FRAME_COLS.filter(c => c !== d.frame));
    d.glare = r.f(0.35, 0.85); d.lensFinish = r.chance(0.1) ? 'matte' : 'gloss';
    if (d.dark > 0.5 && !d.grad && r.chance(0.12)) { d.grad = r.f(0.5, 0.9); d.tint2 = d.tint; d.tint = mix(d.tint, '#ffffff', 0.45); }
    if (d.bridge === 'classic' && d.build < 0.35 && r.chance(0.12)) d.bridge = r.pick(['double', 'keyhole']);
    // the bridge sits where her nose would be: about halfway down the lenses, sometimes a little lower
    d.bridgeH = r.chance(0.65) ? r.f(0.44, 0.54) : r.f(0.34, 0.44);
    d.wrap = d.shape === 'visor' ? d.wrap : r.f(0.15, 0.55);
    d.size = r.f(0.92, 1.08); d.templeT = r.f(0.8, 1.3);
    // how she wears it: mostly on the eyes, sometimes pushed up (goggles more often)
    const up = d.build >= GOGGLE_AT ? 0.38 : 0.2;
    d.tilt = r.chance(up) ? (r.chance(0.5) ? r.f(0.42, 0.62) : r.f(0.75, 1)) : 0;
    if (d.mirror > 0 && d.mirror < 0.5) d.mirror = 0;
    // about a third get odd lenses: a different colour on each eye (pink and yellow, say)
    if (d.shape !== 'visor' && r.chance(0.35)) {
      const VIVID = ['#ff6fb0', '#ffe14a', '#3d7fd9', '#8e5bd6', '#e0413a', '#2bb3a6', '#ffb347', '#4fbf5a', '#ff9ccc', '#7cc4ff', '#f2801f', '#a77bf0'];
      const far = (a, b) => { const x = hsl(a)[0], y = hsl(b)[0], dh = Math.abs(x - y) % 360; return Math.min(dh, 360 - dh) >= 70; };
      if (hsl(d.tint)[1] < 0.3 || d.mirror >= 0.5) d.tint = r.pick(VIVID);
      let b = r.pick(VIVID); for (let k = 0; k < 12 && !far(b, d.tint); k++) b = r.pick(VIVID); d.tintB = b;
      if (d.dark < 0.22) d.dark = r.f(0.24, 0.42);   // clear lenses: just enough colour to see the two apart
      if (d.mirror >= 0.5) d.mirror = 0;
      if (d.grad) { d.tint2 = mix(d.tint, '#000000', 0.25); }
    }
    // the Grug logo on about half of them: on a lens, a temple, or a goggle strap, in a colour that stands out
    if (r.chance(0.5)) {
      const gog = d.build >= GOGGLE_AT; d.logo = gog ? r.pick(['side', 'side', 'lens']) : r.pick(['lens', 'side']);
      const against = d.logo === 'lens' ? mix(d.tint, '#000000', d.dark * 0.6) : gog ? d.strap : d.frame;
      let c = r.pick(LOGO_COLS); for (let k = 0; k < 8 && cdist(c, against) < 0.28; k++) c = r.pick(LOGO_COLS); d.logoColor = c;
    }
    // keep parts of a base design (Randomize colours / shape)
    if (base && opts.keep === 'shape') { for (const k of ['shape', 'lensW', 'lensH', 'round', 'lift', 'taper', 'gap', 'bridge', 'bridgeH', 'rim', 'rimT', 'build', 'pads', 'tilt', 'size', 'wrap', 'raise', 'fwd', 'templeT']) d[k] = base[k]; }
    if (base && opts.keep === 'colours') { for (const k of ['frame', 'frame2', 'finish', 'pattern', 'strap', 'strap2', 'strapPattern', 'gasket', 'tint', 'tintB', 'dark', 'tint2', 'grad', 'bifocal', 'mirror', 'env', 'glare', 'lensFinish', 'logo', 'logoColor', 'logoArt', 'logoKeep']) d[k] = base[k]; }
    return validate(d).d;
  }

  /* ---------------------------------------------------------------- head model (her skull, sampled once) */
  // A table of the head's outer radius by direction around a centre, built from the head mesh's triangles.
  // opts.also: more meshes to count as part of her head (her long hair)
  function headModel(sandy, opts) {
    opts = opts || {};
    const hg = sandy.n3.headGroup; sandy.object3d.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(hg.matrixWorld).invert();
    const toHead = m => new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld);
    const box = (mesh) => { const b = new THREE.Box3(), v = new THREE.Vector3(), M = toHead(mesh), P = mesh.geometry.attributes.position; for (let i = 0; i < P.count; i++) b.expandByPoint(v.fromBufferAttribute(P, i).applyMatrix4(M)); return b; };
    const head = sandy.n3.headMesh, hb = box(head);
    const fb = sandy.n3.faceMesh ? box(sandy.n3.faceMesh) : hb;
    const c = new THREE.Vector3((hb.min.x + hb.max.x) / 2, (hb.min.y + hb.max.y) / 2, (hb.min.z + hb.max.z) / 2);
    const AZ = 96, EL = 64, ELmin = -80 * D2R, ELmax = 90 * D2R, R = new Float32Array(AZ * EL);
    const binOf = (x, y, z) => { const r = Math.hypot(x, y, z); const az = Math.atan2(x, z), el = Math.asin(clamp(y / r, -1, 1)); const ai = Math.round(((az + TAU) % TAU) / TAU * AZ) % AZ, ei = Math.round((el - ELmin) / (ELmax - ELmin) * (EL - 1)); return [ai, ei, r]; };
    const M = toHead(head), P = head.geometry.attributes.position, I = head.geometry.index, A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), Q = new THREE.Vector3();
    const tri = I ? I.count / 3 : P.count / 3, idx = k => I ? I.getX(k) : k;
    for (let t = 0; t < tri; t++) {
      A.fromBufferAttribute(P, idx(t * 3)).applyMatrix4(M).sub(c); B.fromBufferAttribute(P, idx(t * 3 + 1)).applyMatrix4(M).sub(c); C.fromBufferAttribute(P, idx(t * 3 + 2)).applyMatrix4(M).sub(c);
      const n = clamp(Math.ceil(Math.max(A.distanceTo(B), B.distanceTo(C), C.distanceTo(A)) / 0.35), 1, 14);
      for (let i = 0; i <= n; i++) for (let j = 0; j <= n - i; j++) { const u = i / n, v = j / n; Q.copy(A).multiplyScalar(1 - u - v).addScaledVector(B, u).addScaledVector(C, v); const [ai, ei, r] = binOf(Q.x, Q.y, Q.z); const k = ei * AZ + ai; if (r > R[k]) R[k] = r; }
    }
    // other meshes that are part of her head now (porcelain long hair)
    for (const mesh of opts.also || []) {
      const Mm = toHead(mesh), Pm = mesh.geometry.attributes.position, Im = mesh.geometry.index, nt = Im ? Im.count / 3 : Pm.count / 3, ix = k => Im ? Im.getX(k) : k;
      for (let t = 0; t < nt; t++) {
        A.fromBufferAttribute(Pm, ix(t * 3)).applyMatrix4(Mm).sub(c); B.fromBufferAttribute(Pm, ix(t * 3 + 1)).applyMatrix4(Mm).sub(c); C.fromBufferAttribute(Pm, ix(t * 3 + 2)).applyMatrix4(Mm).sub(c);
        const n = clamp(Math.ceil(Math.max(A.distanceTo(B), B.distanceTo(C), C.distanceTo(A)) / 0.35), 1, 14);
        for (let i = 0; i <= n; i++) for (let j = 0; j <= n - i; j++) { const u = i / n, v = j / n; Q.copy(A).multiplyScalar(1 - u - v).addScaledVector(B, u).addScaledVector(C, v); if (Q.y + c.y < -6) continue; const [ai, ei, r] = binOf(Q.x, Q.y, Q.z); const k = ei * AZ + ai; if (r > R[k] && R[k] > 0) R[k] = r; }
      }
    }
    // fill gaps (the neck, sparse spots) from neighbours
    for (let pass = 0; pass < 40; pass++) { let empty = 0; const S = R.slice(); for (let e = 0; e < EL; e++) for (let a = 0; a < AZ; a++) { const k = e * AZ + a; if (S[k] > 0) continue; empty++; let s = 0, n = 0; for (let de = -1; de <= 1; de++) for (let da = -1; da <= 1; da++) { const ee = e + de; if (ee < 0 || ee >= EL) continue; const v = S[ee * AZ + (a + da + AZ) % AZ]; if (v > 0) { s += v; n++; } } if (n) R[k] = s / n; } if (!empty) break; }
    // a light blur so the surface is smooth to slide along
    { const S = R.slice(); for (let e = 1; e < EL - 1; e++) for (let a = 0; a < AZ; a++) { let s = 0; for (let de = -1; de <= 1; de++) for (let da = -1; da <= 1; da++) s += Math.max(S[(e + de) * AZ + (a + da + AZ) % AZ], 0); R[e * AZ + a] = Math.max(S[e * AZ + a], s / 9); } }
    function radius(dir) { return lookup(R, dir); }
    // a puffed-out copy (each direction takes the biggest radius around it): temples and straps clear uneven hair with it
    const RW = new Float32Array(R.length), DIL = (opts.also && opts.also.length) ? 3 : 0;
    for (let e = 0; e < EL; e++) for (let a = 0; a < AZ; a++) { let m = 0; for (let de = -DIL; de <= DIL; de++) for (let da = -DIL; da <= DIL; da++) { const ee = clamp(e + de, 0, EL - 1); m = Math.max(m, R[ee * AZ + (a + da + AZ) % AZ]); } RW[e * AZ + a] = m; }
    const wideRadius = dir => lookup(RW, dir);
    function lookup(R, dir) {
      const az = (Math.atan2(dir.x, dir.z) + TAU) % TAU, el = Math.asin(clamp(dir.y, -1, 1));
      const fa = az / TAU * AZ, fe = clamp((el - ELmin) / (ELmax - ELmin) * (EL - 1), 0, EL - 1.001);
      const a0 = Math.floor(fa) % AZ, a1 = (a0 + 1) % AZ, e0 = Math.floor(fe), e1 = Math.min(EL - 1, e0 + 1), ta = fa - Math.floor(fa), te = fe - e0;
      return lerp(lerp(R[e0 * AZ + a0], R[e0 * AZ + a1], ta), lerp(R[e1 * AZ + a0], R[e1 * AZ + a1], ta), te);
    }
    const _d = new THREE.Vector3();
    const clearance = p => { _d.subVectors(p, c); const l = _d.length(); _d.multiplyScalar(1 / (l || 1)); return l - radius(_d); };
    // push a point out so it sits `off` above the skin (never pulls it in)
    const outside = (p, off) => { _d.subVectors(p, c); const l = _d.length() || 1; _d.multiplyScalar(1 / l); const need = radius(_d) + off; return l >= need ? p.clone() : c.clone().addScaledVector(_d, need); };
    const outsideWide = (p, off) => { _d.subVectors(p, c); const l = _d.length() || 1; _d.multiplyScalar(1 / l); const need = wideRadius(_d) + off; return l >= need ? p.clone() : c.clone().addScaledVector(_d, need); };
    const clearanceWide = p => { _d.subVectors(p, c); const l = _d.length(); _d.multiplyScalar(1 / (l || 1)); return l - wideRadius(_d); };
    const surfaceWide = (dir, off) => { const n = dir.clone().normalize(); return c.clone().addScaledVector(n, wideRadius(n) + off); };
    const surface = (dir, off) => c.clone().addScaledVector(dir.clone().normalize(), radius(dir.clone().normalize()) + off);
    // ears: the temples rest on top of them, the hook sits behind
    const ears = []; sandy.object3d.traverse(o => { if (o.isMesh && o.name === 'ear' && o.visible !== false) ears.push(box(o)); });
    let earTop = hb.min.y + (hb.max.y - hb.min.y) * 0.5, earZ = -1, earOut = hb.max.x;
    if (ears.length) { earTop = Math.max(...ears.map(b => b.max.y)); earZ = ears.reduce((s, b) => s + (b.min.z + b.max.z) / 2, 0) / ears.length; earOut = Math.max(...ears.map(b => Math.max(Math.abs(b.min.x), Math.abs(b.max.x)))); }
    const eyeY = fb.min.y + (fb.max.y - fb.min.y) * 0.44;
    const scale = new THREE.Vector3(); hg.getWorldScale(scale);
    return { c, radius, clearance, clearanceWide, outside, surface, outsideWide, surfaceWide, earTop, earZ, earOut, eyeY, faceZ: hb.max.z, box: hb, unitCm: scale.x, eyeX: 3.4 };
  }

  /* ---------------------------------------------------------------- geometry helpers */
  // a tube along points, with an elliptical cross-section: w across (sideways), h along `up`
  function sweep(pts, w, h, upOf, opt) {
    opt = opt || {}; const S = opt.sides || 10, n = pts.length, pos = [], nor = [], uv = [], idx = [];
    const T = new THREE.Vector3(), N = new THREE.Vector3(), Bv = new THREE.Vector3(), U = new THREE.Vector3();
    let len = 0; const L = [0]; for (let i = 1; i < n; i++) { len += pts[i].distanceTo(pts[i - 1]); L.push(len); }
    let prevN = null;
    for (let i = 0; i < n; i++) {
      T.subVectors(pts[Math.min(n - 1, i + 1)], pts[Math.max(0, i - 1)]).normalize();
      U.copy(upOf(i, pts[i]));
      N.copy(U).addScaledVector(T, -U.dot(T)); if (N.lengthSq() < 1e-6) N.copy(prevN || new THREE.Vector3(0, 1, 0)); N.normalize();
      if (prevN && N.dot(prevN) < 0) N.negate(); prevN = N.clone();
      Bv.crossVectors(T, N).normalize();
      const t = L[i] / (len || 1), ww = (typeof w === 'function' ? w(t) : w) / 2, hh = (typeof h === 'function' ? h(t) : h) / 2;
      for (let j = 0; j <= S; j++) {
        const a = j / S * TAU, ca = Math.cos(a), sa = Math.sin(a);
        pos.push(pts[i].x + Bv.x * ca * ww + N.x * sa * hh, pts[i].y + Bv.y * ca * ww + N.y * sa * hh, pts[i].z + Bv.z * ca * ww + N.z * sa * hh);
        const nx = Bv.x * ca / Math.max(ww, 1e-3) + N.x * sa / Math.max(hh, 1e-3), ny = Bv.y * ca / Math.max(ww, 1e-3) + N.y * sa / Math.max(hh, 1e-3), nz = Bv.z * ca / Math.max(ww, 1e-3) + N.z * sa / Math.max(hh, 1e-3), nl = Math.hypot(nx, ny, nz) || 1;
        nor.push(nx / nl, ny / nl, nz / nl); uv.push(opt.u ? opt.u(t) : t, opt.v ? opt.v(j / S) : j / S);
      }
    }
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < S; j++) { const a = i * (S + 1) + j, b = a + S + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    // caps
    for (const end of [0, 1]) {
      const ring = end ? n - 1 : 0, ci = pos.length / 3;
      T.subVectors(pts[end ? n - 1 : 1], pts[end ? n - 2 : 0]).normalize().multiplyScalar(end ? 1 : -1);
      pos.push(pts[ring].x, pts[ring].y, pts[ring].z); nor.push(T.x, T.y, T.z); uv.push(end, 0.5);
      for (let j = 0; j < S; j++) { const a = ring * (S + 1) + j; if (end) idx.push(ci, a, a + 1); else idx.push(ci, a + 1, a); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
    return g;
  }
  function smoothPath(points, n) { const cv = new THREE.CatmullRomCurve3(points, false, 'centripetal'); return cv.getSpacedPoints(n); }
  // an extruded ring (or solid) from 2D loops, in front space; front face at z = z0, back at z0 - depth
  function extrudeLoop(outer, holes, depth, z0, bevel) {
    const sh = new THREE.Shape(outer.map(q => new THREE.Vector2(q[0], q[1])));
    for (const h of holes || []) sh.holes.push(new THREE.Path(h.slice().reverse().map(q => new THREE.Vector2(q[0], q[1]))));
    const bt = bevel ? Math.min(bevel, depth * 0.35) : 0;
    let g = new THREE.ExtrudeGeometry(sh, { depth: Math.max(0.01, depth - 2 * bt), bevelEnabled: !!bevel, bevelThickness: bt, bevelSize: bevel ? Math.min(bevel, 0.12) : 0, bevelOffset: bevel ? -Math.min(bevel, 0.12) : 0, bevelSegments: 1, steps: 1, curveSegments: 1 });
    g.translate(0, 0, z0 - depth + bt);
    if (g.index) g = g.toNonIndexed();
    return g;
  }
  // wrap the front around her face: z drops with x², normals turn to match
  function bendGeo(g, K) {
    const P = g.attributes.position, N = g.attributes.normal, v = new THREE.Vector3();
    for (let i = 0; i < P.count; i++) {
      const x = P.getX(i); P.setZ(i, P.getZ(i) - K * x * x);
      if (N) { const a = Math.atan(2 * K * x); v.fromBufferAttribute(N, i); const cx = Math.cos(a), sx = Math.sin(a); const nx = v.x * cx - v.z * sx, nz = v.x * sx + v.z * cx; N.setXYZ(i, nx, v.y, nz); }
    }
    P.needsUpdate = true; if (N) N.needsUpdate = true; g.computeBoundingSphere(); return g;
  }
  const bendPt = (p, K) => new THREE.Vector3(p.x, p.y, p.z - K * p.x * p.x);
  function setUVs(g, fx) { const P = g.attributes.position, uv = new Float32Array(P.count * 2); for (let i = 0; i < P.count; i++) { const [u, v] = fx(P.getX(i), P.getY(i), P.getZ(i)); uv[i * 2] = u; uv[i * 2 + 1] = v; } g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return g; }
  // lens surface: rings from the middle out, gently domed
  function lensGeo(loop, z, dome) {
    const b = bbox(loop), cx = b.cx, cy = b.cy, K = 2, n = loop.length, pos = [cx, cy, z + dome], idx = [];
    for (let k = 1; k <= K; k++) { const s = k / K; for (let i = 0; i < n; i++) { const x = cx + (loop[i][0] - cx) * s, y = cy + (loop[i][1] - cy) * s; pos.push(x, y, z + dome * (1 - s * s)); } }
    for (let i = 0; i < n; i++) idx.push(0, 1 + i, 1 + (i + 1) % n);
    for (let k = 1; k < K; k++) { const a0 = 1 + (k - 1) * n, b0 = 1 + k * n; for (let i = 0; i < n; i++) { const i1 = (i + 1) % n; idx.push(a0 + i, b0 + i, b0 + i1, a0 + i, b0 + i1, a0 + i1); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  const _cache = { env: null };

  /* ---------------------------------------------------------------- the Grug Digital logo as a decal */
  // Drawn from the brand kit's own vector paths (window.GRUG_DATA.logo), in one colour: the creature mark alone, or the
  // lockup (tile with the creature knocked out, plus the wordmark). Never retyped, never recoloured two-tone.
  const LOGO_COLS = ['#9be338', '#f4f4f2', '#16161a', '#d4af37', '#ff8fc2', '#4fd8c4', '#8aa8ff', '#ffbe1a'];
  const logoData = () => { const L = window.GRUG_DATA && window.GRUG_DATA.logo; return L && L.mark && L.word ? L : null; };
  const _logos = {}, CUSTOM = {};
  // a logo of the user's own (an image or canvas), used in place of the Grug one wherever a design names it
  function addLogo(id, img) { CUSTOM[id] = img; for (const k of Object.keys(_logos)) if (k.startsWith('c:' + id + ':')) delete _logos[k]; }
  function logoImage(kind, colour, px, d) {
    px = Math.max(12, Math.round(px));
    const art = d && d.logoArt && d.logoArt !== 'grug' ? CUSTOM[d.logoArt] : null;
    if (art) {
      const key = 'c:' + d.logoArt + ':' + (d.logoKeep ? 'keep' : colour) + px; if (_logos[key]) return _logos[key];
      const aw = art.naturalWidth || art.width, ah = art.naturalHeight || art.height; if (!aw || !ah) return null;
      const cv = document.createElement('canvas'); cv.height = px; cv.width = Math.max(1, Math.round(px * aw / ah)); const x = cv.getContext('2d');
      x.drawImage(art, 0, 0, cv.width, cv.height);
      if (!d.logoKeep) { x.globalCompositeOperation = 'source-in'; x.fillStyle = colour; x.fillRect(0, 0, cv.width, cv.height); }
      return (_logos[key] = cv);
    }
    const L = logoData(); if (!L) return null; const key = kind + colour + px; if (_logos[key]) return _logos[key];
    const MW = L.markW || 79.36, WH = L.wordH || 146, cv = document.createElement('canvas'), x = cv.getContext('2d');
    if (kind === 'mark') { cv.width = Math.ceil(px * MW / 100); cv.height = px; x.scale(px / 100, px / 100); x.fillStyle = colour; x.fill(new Path2D(L.mark)); }
    else {
      const sc = px / 175; cv.width = Math.ceil(995 * sc); cv.height = px; x.scale(sc, sc); x.fillStyle = colour;
      const r = 175 * 0.285; x.beginPath(); x.moveTo(r, 0); x.lineTo(175 - r, 0); x.arcTo(175, 0, 175, r, r); x.lineTo(175, 175 - r); x.arcTo(175, 175, 175 - r, 175, r); x.lineTo(r, 175); x.arcTo(0, 175, 0, 175 - r, r); x.lineTo(0, r); x.arcTo(0, 0, r, 0, r); x.closePath(); x.fill();
      const mh = 175 * 0.674, ms = mh / 100; x.save(); x.globalCompositeOperation = 'destination-out'; x.translate(87.5 - MW * ms / 2, 87.5 - mh / 2); x.scale(ms, ms); x.fill(new Path2D(L.mark)); x.restore();
      x.save(); x.translate(225, 27); x.scale(146 / WH, 146 / WH); x.fill(new Path2D(L.word)); x.restore();
    }
    return (_logos[key] = cv);
  }
  const LOCKUP_RATIO = 995 / 175;
  // stamp a logo onto a sweep's texture: u runs along the part (length L), v around its section; the face we
  // want is centred on vC and spans `face` across. flip turns it 180° (for the left side).
  function stampAlong(x, W, H, img, kind, uC, len, vC, face, hl, flip) {
    if (!img) return; const wl = hl * img.width / img.height;
    const pw = wl / len * W, ph = Math.asin(Math.min(0.95, hl / face)) / Math.PI * H, cx = uC * W, cy = (1 - vC) * H;
    x.save(); x.translate(cx, cy); if (flip) x.rotate(Math.PI); x.drawImage(img, -pw / 2, -ph / 2, pw, ph); x.restore();
  }

  /* ---------------------------------------------------------------- baked lens and frame textures */
  // tiny, dependency-free soft blur: shrink and grow the canvas
  function softBlur(cv, k) { const w = Math.max(2, Math.round(cv.width / k)), h = Math.max(2, Math.round(cv.height / k)), t = document.createElement('canvas'); t.width = w; t.height = h; const tx = t.getContext('2d'); tx.imageSmoothingQuality = 'high'; tx.drawImage(cv, 0, 0, w, h); const x = cv.getContext('2d'); x.clearRect(0, 0, cv.width, cv.height); x.imageSmoothingQuality = 'high'; x.drawImage(t, 0, 0, cv.width, cv.height); }
  // a real Gaussian blur where the browser has canvas filters, a soft shrink-and-grow blur where it doesn't
  function gaussBlur(cv, px) {
    const t = document.createElement('canvas'); t.width = cv.width; t.height = cv.height; const tx = t.getContext('2d');
    if ('filter' in tx) { tx.filter = 'blur(' + px + 'px)'; tx.drawImage(cv, 0, 0); if (tx.filter !== 'none') { const x = cv.getContext('2d'); x.clearRect(0, 0, cv.width, cv.height); x.drawImage(t, 0, 0); return; } }
    softBlur(cv, Math.max(1.5, px / 2));
  }
  function drawEnv(x, W, H, env, r) {
    const hz = H * 0.54, g = (stops, y0, y1) => { const gr = x.createLinearGradient(0, y0, 0, y1); stops.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; };
    x.save();
    if (env === 'studio') {
      x.fillStyle = g([[0, '#5a5d66'], [1, '#17181c']], 0, H); x.fillRect(0, 0, W, H);
      x.fillStyle = 'rgba(255,255,255,.92)'; const box = (bx, by, bw, bh) => { x.beginPath(); x.roundRect ? x.roundRect(bx, by, bw, bh, 10) : x.rect(bx, by, bw, bh); x.fill(); };
      box(W * 0.12, H * 0.14, W * 0.16, H * 0.42); box(W * 0.62, H * 0.1, W * 0.22, H * 0.2); x.fillStyle = 'rgba(255,255,255,.5)'; box(W * 0.42, H * 0.66, W * 0.3, H * 0.08);
    } else if (env === 'rainbow') {
      const gr = x.createLinearGradient(0, 0, W, H); ['#ff4d6d', '#ffbe1a', '#9be338', '#4fd8c4', '#5b7cff', '#c59bff', '#ff4d9d'].forEach((c, i, a) => gr.addColorStop(i / (a.length - 1), c));
      x.fillStyle = gr; x.fillRect(0, 0, W, H);
      x.globalAlpha = 0.45; for (let i = 0; i < 6; i++) { x.strokeStyle = i % 2 ? '#ffffff' : '#30205a'; x.lineWidth = H * 0.08; x.beginPath(); x.moveTo(-W * 0.1, H * (0.1 + i * 0.18)); x.bezierCurveTo(W * 0.3, H * (i * 0.18 - 0.1), W * 0.6, H * (0.35 + i * 0.16), W * 1.1, H * (0.05 + i * 0.17)); x.stroke(); }
      x.globalAlpha = 1;
    } else {
      const SKY = { sky: [[0, '#4a8fe0'], [0.85, '#bfe0ff'], [1, '#f2f8ff']], sunset: [[0, '#3b2a6b'], [0.5, '#e0567a'], [0.85, '#ffb347'], [1, '#ffe08a']], city: [[0, '#5f86c9'], [1, '#d9e6f5']], ocean: [[0, '#3d86d6'], [1, '#d6ecff']] }[env] || [[0, '#4a8fe0'], [1, '#f2f8ff']];
      x.fillStyle = g(SKY, 0, hz); x.fillRect(0, 0, W, hz);
      if (env === 'sunset') { x.fillStyle = 'rgba(255,240,180,.95)'; x.beginPath(); x.arc(W * 0.66, hz - H * 0.05, H * 0.1, 0, TAU); x.fill(); }
      if (env === 'sky') { x.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 5; i++) { const cx = r() * W, cy = r() * hz * 0.7; for (let k = 0; k < 4; k++) { x.beginPath(); x.ellipse(cx + k * W * 0.025, cy + (k % 2) * H * 0.02, W * 0.035, H * 0.045, 0, 0, TAU); x.fill(); } } }
      if (env === 'city') {
        x.fillStyle = '#25324a'; let bx = 0; while (bx < W) { const bw = W * (0.04 + r() * 0.07), bh = H * (0.12 + r() * 0.3); x.fillRect(bx, hz - bh, bw, bh + 2); x.fillStyle = 'rgba(255,224,140,.75)'; for (let wy = hz - bh + 6; wy < hz - 6; wy += 9) for (let wx = bx + 4; wx < bx + bw - 4; wx += 8) if (r() < 0.45) x.fillRect(wx, wy, 3, 4); x.fillStyle = '#25324a'; bx += bw + 2; }
      }
      const GROUND = { sky: [[0, '#4d5a3c'], [1, '#1f2618']], sunset: [[0, '#4a2a3a'], [1, '#160d16']], city: [[0, '#3b4252'], [1, '#13161d']], ocean: [[0, '#1f6fb8'], [1, '#0b2a4f']] }[env] || [[0, '#444'], [1, '#111']];
      x.fillStyle = g(GROUND, hz, H); x.fillRect(0, hz, W, H - hz);
      if (env === 'ocean') { x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 2; for (let i = 0; i < 18; i++) { const y = hz + 6 + i * (H - hz) / 18, l = W * (0.05 + r() * 0.15), sx = r() * W; x.beginPath(); x.moveTo(sx, y); x.lineTo(sx + l, y); x.stroke(); } }
      x.fillStyle = 'rgba(255,255,255,.5)'; x.fillRect(0, hz - 1, W, 2);
    }
    x.restore();
  }
  function paintLens(d, lenses, rect, seed) {
    const W = 512, H = Math.round(512 * clamp(rect.h / rect.w, 0.3, 1)), cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const x = cv.getContext('2d'), r = rng('lens:' + seed), matte = d.lensFinish === 'matte';
    const U = (px, py) => [(px - rect.x0) / rect.w * W, (1 - (py - rect.y0) / rect.h) * H];
    const loopPath = loop => { x.beginPath(); loop.forEach((q, i) => { const [u, v] = U(q[0], q[1]); i ? x.lineTo(u, v) : x.moveTo(u, v); }); x.closePath(); };
    const a0 = lerp(0.1, 0.93, d.dark) + (matte ? 0.12 : 0);
    // odd lenses: the lens on her right (side < 0) gets tintB; each half of the texture is painted in its own colour
    const tintOf = L => d.tintB && L && L.side < 0 ? d.tintB : d.tint, midU = U(0, 0)[0];
    const halves = fn => { if (!d.tintB) { fn(d.tint); return; } for (const sd of [1, -1]) { x.save(); x.beginPath(); if (sd > 0) x.rect(midU, 0, W - midU, H); else x.rect(0, 0, midU, H); x.clip(); fn(sd > 0 ? d.tint : d.tintB); x.restore(); } };
    // 1. tint (and gradient: darker at the top)
    halves(tint => {
      if (d.grad > 0.01) {
        const top = d.tintB ? mix(tint, '#000000', 0.25) : d.tint2;
        const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, rgba(top, clamp(a0 + d.grad * 0.55, 0, 0.97))); gr.addColorStop(0.5, rgba(mix(top, tint, 0.5), a0)); gr.addColorStop(1, rgba(tint, a0 * (1 - d.grad * 0.8)));
        x.fillStyle = gr;
      } else x.fillStyle = rgba(tint, a0);
      x.fillRect(0, 0, W, H);
    });
    // 2. bifocal segments (a clearer reading window low in each lens, with a visible edge)
    if (d.bifocal !== 'none') for (const L of lenses) {
      const b = bbox(L.loop), [ul, vt] = U(b.x0, b.y1), [ur, vb] = U(b.x1, b.y0), lw = ur - ul, lh = vb - vt, inner = L.side > 0 ? ul : ur, sgn = L.side > 0 ? 1 : -1;
      x.save(); loopPath(L.loop); x.clip(); x.beginPath();
      if (d.bifocal === 'line') x.rect(ul - 4, vt + lh * 0.6, lw + 8, lh);
      else if (d.bifocal === 'moon') { const cx = inner + sgn * lw * 0.42, top = vt + lh * 0.62, rw = lw * 0.28; x.moveTo(cx - rw, top); x.lineTo(cx + rw, top); x.ellipse(cx, top, rw, lh * 0.3, 0, 0, Math.PI); x.closePath(); }
      else { x.ellipse(inner + sgn * lw * 0.42, vt + lh * 0.77, lw * 0.19, lh * 0.19, 0, 0, TAU); }
      x.globalCompositeOperation = 'destination-out'; x.fillStyle = 'rgba(0,0,0,.55)'; x.fill(); x.globalCompositeOperation = 'source-over';
      x.fillStyle = 'rgba(255,255,255,.12)'; x.fill(); x.lineWidth = 2.2; x.strokeStyle = 'rgba(255,255,255,.75)'; x.stroke(); x.lineWidth = 1; x.strokeStyle = rgba(mix(tintOf(L), '#000000', 0.6), 0.5); x.stroke();
      x.restore();
    }
    // 3. the baked reflection
    if (d.mirror > 0.02) {
      const e = document.createElement('canvas'); e.width = W; e.height = H; const ex = e.getContext('2d'); drawEnv(ex, W, H, d.env, rng('env:' + seed + d.env));
      ex.globalCompositeOperation = 'multiply'; ex.fillStyle = rgba(d.tint, 0.25 + 0.35 * d.dark); ex.fillRect(midU, 0, W - midU, H); ex.fillStyle = rgba(d.tintB || d.tint, 0.25 + 0.35 * d.dark); ex.fillRect(0, 0, midU, H); ex.globalCompositeOperation = 'source-over';
      gaussBlur(e, matte ? 14 : 5);   // soft: hides hard edges in the painted scene
      x.globalAlpha = clamp(0.12 + 0.86 * d.mirror, 0, 0.98) * (matte ? 0.7 : 1); x.drawImage(e, 0, 0); x.globalAlpha = 1;
    }
    // 4. glare streaks and a hot spot per lens (soft for matte lenses)
    {
      const gl = document.createElement('canvas'); gl.width = W; gl.height = H; const g = gl.getContext('2d');
      g.translate(W / 2, H / 2); g.rotate(-0.62);
      const band = (cx, wdt, a) => { const gr = g.createLinearGradient(cx - wdt, 0, cx + wdt, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(cx - wdt, -H * 2, wdt * 2, H * 4); };
      for (const L of lenses) {
        const b = bbox(L.loop), [cu] = U(b.cx, b.cy), off = (cu - W / 2) * Math.cos(0.62);
        band(off - W * 0.06 * (L.side || 1), W * (matte ? 0.07 : 0.035), 0.55 * d.glare); band(off + W * 0.02 * (L.side || 1), W * (matte ? 0.04 : 0.012), 0.45 * d.glare);
      }
      g.setTransform(1, 0, 0, 1, 0, 0);
      for (const L of lenses) { const b = bbox(L.loop), [hu, hv] = U(b.x0 + b.w * 0.28, b.y1 - b.h * 0.22); const rg = g.createRadialGradient(hu, hv, 0, hu, hv, W * 0.04); rg.addColorStop(0, `rgba(255,255,255,${0.8 * d.glare})`); rg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rg; g.fillRect(0, 0, W, H); }
      gaussBlur(gl, matte ? 10 : 3);
      x.drawImage(gl, 0, 0);
    }
    // everything painted so far gets a light blur; the logo and the lens edge below stay crisp
    gaussBlur(cv, 2);
    // 3b. the Grug mark, low on the outer corner of one lens
    if (d.logo === 'lens') {
      const L = lenses[0], b = bbox(L.loop), img = logoImage('mark', d.logoColor, 256, d);
      if (img) {
        // fit the decal in a small box low on the outer side of the lens, whatever its shape
        const ar = img.width / img.height, bw0 = b.w * 0.3, bh0 = b.h * 0.18, mh = Math.min(bh0, bw0 / ar), mw = mh * ar;
        const [cu, cv2] = U(b.x0 + b.w * (L.side ? 0.7 : 0.82), b.y0 + b.h * 0.25), hp = mh / rect.h * H, wp = mw / rect.w * W;
        x.save(); loopPath(L.loop); x.clip(); x.globalAlpha = 0.94; x.drawImage(img, cu - wp / 2, cv2 - hp / 2, wp, hp); x.restore();
      }
    }
    // 5. frosted: a fine grain and a soft milky veil
    if (matte) { x.fillStyle = 'rgba(255,255,255,.14)'; x.fillRect(0, 0, W, H); for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(255,255,255,${0.04 + r() * 0.08})`; x.fillRect(r() * W, r() * H, 1.5, 1.5); } }
    // 6. a darker edge so the lens reads as a piece of glass, even without a rim
    for (const L of lenses) { loopPath(L.loop); x.lineJoin = 'round'; x.lineWidth = d.rim === 'none' ? 9 : 6; x.strokeStyle = rgba(mix(tintOf(L), '#000000', 0.45), d.rim === 'none' ? 0.55 : 0.3); x.stroke(); }
    const t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4; t.userData = { canvas: cv }; return t;
  }
  function paintFrame(d, seed) {
    if (d.pattern === 'solid' || d.finish === 'metal') return null;
    const S = 256, cv = document.createElement('canvas'); cv.width = cv.height = S; const x = cv.getContext('2d'), r = rng('frame:' + seed);
    if (d.pattern === 'tortoise') {
      x.fillStyle = d.frame2; x.fillRect(0, 0, S, S);
      for (let i = 0; i < 160; i++) { x.fillStyle = rgba(d.frame, 0.35 + r() * 0.6); x.beginPath(); x.ellipse(r() * S, r() * S, 4 + r() * 22, 3 + r() * 12, r() * 3, 0, TAU); x.fill(); }
      softBlur(cv, 3); for (let i = 0; i < 70; i++) { x.fillStyle = rgba(mix(d.frame2, '#ffe0a0', 0.4), 0.25 + r() * 0.3); x.beginPath(); x.ellipse(r() * S, r() * S, 2 + r() * 8, 2 + r() * 5, r() * 3, 0, TAU); x.fill(); }
      softBlur(cv, 1.6);
    } else if (d.pattern === 'fade') { const g = x.createLinearGradient(0, 0, 0, S); g.addColorStop(0, d.frame); g.addColorStop(0.25, d.frame); g.addColorStop(1, d.frame2); x.fillStyle = g; x.fillRect(0, 0, S, S); }
    else if (d.pattern === 'two') { x.fillStyle = d.frame; x.fillRect(0, 0, S, S); x.fillStyle = d.frame2; x.fillRect(0, 0, S, S * 0.5); }
    const t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.userData = { canvas: cv }; return t;
  }
  // the strap's own texture, along its whole length: stripes and the Grug lockup above each ear and at the back
  function paintStrap(d, len, bw) {
    if (d.strapPattern !== 'stripes' && d.logo !== 'side') return null;
    const W = 1024, H = 128, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d');
    x.fillStyle = d.strap; x.fillRect(0, 0, W, H);
    if (d.strapPattern === 'stripes') { x.fillStyle = d.strap2; x.fillRect(0, H * 0.36, W, H * 0.08); x.fillRect(0, H * 0.56, W, H * 0.08); }
    if (d.logo === 'side') { const img = logoImage('lockup', d.logoColor, 128, d); if (img) { const ar = img.width / img.height, hl = Math.min(bw * 0.55, len * 0.12 / ar); for (const u of [0.22, 0.5, 0.78]) stampAlong(x, W, H, img, 'lockup', u, len, 0.5, bw, hl, false); } }
    const t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4; t.userData = { canvas: cv }; return t;
  }
  // a temple's texture: its colour, and the logo near the hinge (the lockup on wide temples, the mark on thin ones)
  function paintTemple(d, ftex, len, tw, side, start) {
    const W = 512, H = 128, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d');
    if (d.pattern === 'tortoise' && ftex) x.drawImage(ftex.userData.canvas, 0, 0, W, H); else { x.fillStyle = d.finish !== 'metal' && d.pattern === 'two' ? d.frame2 : d.frame; x.fillRect(0, 0, W, H); }
    const kind = tw >= 0.5 ? 'lockup' : 'mark', img = logoImage(kind, d.logoColor, 128, d);
    if (img) { const ar = img.width / img.height; let hl = tw * (kind === 'lockup' ? 0.58 : 0.78); if (hl * ar > len * 0.42) hl = len * 0.42 / ar; const wl = hl * ar; stampAlong(x, W, H, img, kind, Math.min(0.6, ((start || 1.2) + wl / 2) / len), len, 0.25, tw, hl, side < 0); }
    const t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4; t.userData = { canvas: cv }; return t;
  }

  /* ---------------------------------------------------------------- materials */
  function setEnv(tex) { _cache.env = tex; }
  function frameMaterial(d, map) {
    const m = new THREE.MeshStandardMaterial({ color: map ? 0xffffff : new THREE.Color(d.frame).convertSRGBToLinear(), map: map || null, envMap: _cache.env, side: THREE.DoubleSide });
    if (d.finish === 'matte') { m.roughness = 0.82; m.metalness = 0; m.envMapIntensity = 0.35; }
    else if (d.finish === 'gloss') { m.roughness = 0.22; m.metalness = 0; m.envMapIntensity = 0.9; }
    else if (d.finish === 'metal') { m.roughness = 0.26; m.metalness = 1; m.envMapIntensity = 1.25; }
    else { m.roughness = 0.12; m.metalness = 0; m.transparent = true; m.opacity = 0.55; m.envMapIntensity = 1; m.depthWrite = false; }
    m.userData.grug = { kind: 'frame', finish: d.finish };
    return m;
  }

  /* ---------------------------------------------------------------- build */
  // design → meshes in her head frame. `hm` is headModel(sandy). Returns {root, kind, dispose, info}
  function build(src, hm, opts) {
    opts = opts || {}; const { d, notes, kind } = validate(src), seed = opts.seed || JSON.stringify([d.shape, d.tint, d.frame, d.env]);
    const root = new THREE.Group(); root.name = 'grugEyewear';
    const front = new THREE.Group(); front.name = 'front'; front.matrixAutoUpdate = false; root.add(front);
    const sz = d.size, goggles = kind === 'goggles', g01 = sstep(GOGGLE_AT - 0.04, 1, d.build), visor = d.shape === 'visor';
    const owned = { geos: [], mats: [], texs: [] }, keep = o => { if (o.geometry) owned.geos.push(o.geometry); return o; };
    // sizes in head units
    const dd = Object.assign({}, d, { lensW: d.lensW * sz, lensH: d.lensH * sz, gap: d.gap * sz });
    const rimT = d.rimT * sz, depth = goggles ? lerp(1.5, 3.4, g01) * sz : lerp(0.22, 1.25, d.build / GOGGLE_AT) * sz;
    const rimFront = goggles ? Math.min(depth, 0.9 * sz) : depth, flare = goggles ? 0.22 : 0, yC = 0.2 * sz;
    // pushed up, a frame flexes around her crown
    const wrapK = lerp(0.006, 0.045, d.wrap) * (goggles ? 0.7 : 1) + Math.pow(d.tilt, 1.5) * (goggles ? 0.012 : 0.032);
    // lens loops in front space (x right on her, y up, z out of her face)
    const base = lensOutline(dd), lenses = [];
    if (visor) lenses.push({ loop: base.map(q => [q[0], q[1] + yC]), side: 0 });
    else { const b = bbox(base), cxR = dd.gap / 2 - b.x0; lenses.push({ loop: base.map(q => [q[0] + cxR, q[1] - b.cy + yC]), side: 1 }); lenses.push({ loop: base.map(q => [-(q[0] + cxR), q[1] - b.cy + yC]).reverse(), side: -1 }); }
    for (const L of lenses) { L.b = bbox(L.loop); L.outer = offset(L.loop, rimT); }
    const all = lenses.flatMap(L => L.outer), FB = bbox(all), pad = 0.4;
    const frect = { x0: FB.x0 - pad, y0: FB.y0 - pad, w: FB.w + 2 * pad, h: FB.h + 2 * pad };
    const frameUV = (px, py) => [(px - frect.x0) / frect.w, (py - frect.y0) / frect.h];
    // textures + materials
    const ftex = paintFrame(d, seed), fmat = frameMaterial(d, ftex); owned.mats.push(fmat); if (ftex) owned.texs.push(ftex);
    const lrect = { x0: FB.x0, y0: FB.y0, w: FB.w, h: FB.h };
    const ltex = paintLens(d, lenses, lrect, seed); owned.texs.push(ltex);
    const lmat = new THREE.MeshBasicMaterial({ map: ltex, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }); lmat.userData.grug = { kind: 'lens' }; owned.mats.push(lmat);
    const darkMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(d.gasket).convertSRGBToLinear(), roughness: 0.95, metalness: 0 }); owned.mats.push(darkMat);
    let stex = null; const smat = new THREE.MeshStandardMaterial({ color: new THREE.Color(d.strap).convertSRGBToLinear(), roughness: 0.92, metalness: 0, side: THREE.DoubleSide }); owned.mats.push(smat);
    const padMat = new THREE.MeshStandardMaterial({ color: 0xf2f4f6, roughness: 0.2, transparent: true, opacity: 0.75 }); owned.mats.push(padMat);
    const parts = [];   // front-space meshes, bent and placed together
    const addFront = (geo, mat, name, order) => { const m = new THREE.Mesh(geo, mat); m.name = name; if (order != null) m.renderOrder = order; parts.push(m); front.add(m); keep(m); return m; };
    const bev = Math.min(0.1, rimT * 0.3, depth * 0.3);

    // rims
    for (const L of lenses) {
      let geo = null;
      if (d.rim === 'full') geo = extrudeLoop(L.outer, [L.loop], depth, 0, bev);
      else if (d.rim === 'half') {
        // a heavier top band (browline) and a fine wire under the lens
        const cut = L.b.y0 + L.b.h * 0.5, top = L.loop.filter(q => q[1] >= cut), n = L.loop.length;
        let i0 = L.loop.findIndex(q => q[1] >= cut); while (i0 > 0 && L.loop[i0 - 1][1] >= cut) i0--;
        const arcIn = []; for (let k = 0; k < n; k++) { const q = L.loop[(i0 + k) % n]; if (q[1] < cut && arcIn.length) break; if (q[1] >= cut) arcIn.push(q); }
        const thick = offset(L.loop, rimT * 1.5), arcOut = arcIn.map(q => thick[L.loop.indexOf(q)]);
        if (arcIn.length > 3 && top.length) { const band = arcOut.concat(arcIn.slice().reverse()); if (area(band) < 0) band.reverse(); geo = extrudeLoop(band, [], depth, 0, bev); }
        const low = []; for (let k = 0; k < n; k++) { const q = L.loop[(i0 + arcIn.length - 1 + k) % n]; low.push(q); if (k > 0 && q[1] >= cut) break; }
        const wire = sweep(low.map(q => new THREE.Vector3(q[0], q[1], -depth * 0.45)), 0.09, 0.09, () => new THREE.Vector3(0, 0, 1), { sides: 5 });
        setUVs(wire, (x, y) => frameUV(x, y)); addFront(wire, fmat, 'wire');
      }
      if (geo) {
        if (goggles) {
          // cups: the back of the rim flares out toward her face
          const P = geo.attributes.position, cx = L.b.cx, cy = L.b.cy;
          for (let i = 0; i < P.count; i++) { const z = P.getZ(i); if (z < -rimFront * 0.6) { const f = clamp((-z - rimFront * 0.6) / Math.max(0.01, depth - rimFront * 0.6), 0, 1), s = 1 + flare * f; P.setXY(i, cx + (P.getX(i) - cx) * s, cy + (P.getY(i) - cy) * s); } }
          geo.computeVertexNormals();
        }
        setUVs(geo, (x, y) => frameUV(x, y)); addFront(geo, fmat, 'rim');
      }
      if (goggles) {
        // the soft gasket where the cup meets her face
        const gOut = offset(L.loop, rimT + 0.12).map(q => [L.b.cx + (q[0] - L.b.cx) * (1 + flare), L.b.cy + (q[1] - L.b.cy) * (1 + flare)]);
        const gIn = offset(L.loop, -0.05).map(q => [L.b.cx + (q[0] - L.b.cx) * (1 + flare * 0.9), L.b.cy + (q[1] - L.b.cy) * (1 + flare * 0.9)]);
        const gg = extrudeLoop(gOut, [gIn], 0.55 * sz, -depth + 0.02, 0); setUVs(gg, (x, y) => frameUV(x, y)); addFront(gg, darkMat, 'gasket');
      }
      // the lens: tucked into the rim, gently domed; rimless lenses get a visible edge
      const tuck = d.rim === 'none' ? 0 : Math.min(rimT * 0.5, 0.16), loop = offset(L.loop, tuck);
      const lz = d.rim === 'none' ? 0.02 : -Math.min(depth * 0.35, 0.5), lg = lensGeo(loop, lz, 0.12 * sz + (goggles ? 0.1 : 0));
      setUVs(lg, (x, y) => [(x - lrect.x0) / lrect.w, (y - lrect.y0) / lrect.h]); addFront(lg, lmat, 'lens', 10);
      if (d.rim === 'none') { const eg = extrudeLoop(L.loop, [offset(L.loop, -0.12)], 0.14, 0.02, 0); setUVs(eg, (x, y) => [(x - lrect.x0) / lrect.w, (y - lrect.y0) / lrect.h]); addFront(eg, lmat, 'lensEdge', 9); }
      L.lz = lz;
    }

    // bridge (two lenses) — a tube joining the inner rims, or a thick bar on goggles
    const zMid = -depth * 0.45;
    if (!visor) {
      const R = lenses[0], innerAt = (L, y) => { let best = null; for (const q of (d.rim === 'none' ? L.loop : L.outer)) if (Math.abs(q[1] - y) < L.b.h * 0.12 && (!best || Math.abs(q[0]) < Math.abs(best[0]))) best = q; return best || [L.b.x0, y]; };
      const yb = R.b.y0 + R.b.h * (goggles ? Math.min(d.bridgeH, 0.5) : d.bridgeH), pR = innerAt(R, yb), into = d.rim === 'none' ? 0.05 : rimT * 0.5;
      const rad = goggles ? Math.max(0.42, rimT * 0.55) * sz : d.rim === 'none' ? 0.11 * sz : clamp(rimT * 0.55, 0.09, 0.42) * (d.build > 0.35 ? 1.25 : 1);
      const arch = d.bridge === 'keyhole' ? 0.7 * sz : goggles ? 0.55 * sz : 0.32 * sz, x0 = Math.abs(pR[0]) + into;
      const pts = [new THREE.Vector3(x0, pR[1] - 0.05, zMid), new THREE.Vector3(x0 * 0.55, pR[1] + arch * 0.85, zMid + 0.05), new THREE.Vector3(0, pR[1] + arch, zMid + 0.08), new THREE.Vector3(-x0 * 0.55, pR[1] + arch * 0.85, zMid + 0.05), new THREE.Vector3(-x0, pR[1] - 0.05, zMid)];
      const bg = sweep(smoothPath(pts, 12), rad * 2, rad * (goggles ? 2.4 : 2), () => new THREE.Vector3(0, 0, 1), { sides: 8 }); setUVs(bg, (x, y) => frameUV(x, y)); addFront(bg, fmat, 'bridge');
      if (d.bridge === 'double' && !goggles) {
        const yt = R.b.y1 - R.b.h * 0.06, pt = innerAt(R, yt), xt = Math.abs(pt[0]) + rimT * 0.4;
        const tp = [new THREE.Vector3(xt, yt, zMid), new THREE.Vector3(0, yt + 0.12, zMid + 0.05), new THREE.Vector3(-xt, yt, zMid)];
        const tg = sweep(smoothPath(tp, 8), rad * 1.6, rad * 1.6, () => new THREE.Vector3(0, 0, 1), { sides: 6 }); setUVs(tg, (x, y) => frameUV(x, y)); addFront(tg, fmat, 'bridgeTop');
      }
      // nose pads on thin frames
      if (d.pads && !goggles) for (const L of lenses) {
        const s = L.side, b = L.b, px = s * (Math.abs(s > 0 ? b.x0 : b.x1) + 0.45 * sz), py = b.y0 + b.h * 0.32;
        const pg = new THREE.SphereGeometry(0.42 * sz, 8, 6); pg.scale(0.55, 1, 0.3); pg.rotateZ(-s * 0.35); pg.translate(px, py, -depth - 0.55 * sz); setUVs(pg, () => [0.5, 0.5]); addFront(pg, padMat, 'pad');
        const arm = sweep([new THREE.Vector3(s * Math.abs(s > 0 ? b.x0 : b.x1) - s * 0.05, py + 0.5, zMid), new THREE.Vector3(px + s * 0.05, py + 0.25, -depth - 0.3 * sz), new THREE.Vector3(px, py, -depth - 0.5 * sz)], 0.07, 0.07, () => new THREE.Vector3(0, 0, 1), { sides: 6 });
        setUVs(arm, (x, y) => frameUV(x, y)); addFront(arm, fmat, 'padArm');
      }
    }

    // hinge / strap anchors in front space (right side; the left mirrors)
    const R0 = lenses[0], src0 = d.rim === 'none' ? R0.loop : R0.outer;
    const anchorY = goggles ? R0.b.cy : R0.b.y1 - R0.b.h * 0.25;
    let hx = -1e9, hy = anchorY; for (const q of src0) if (Math.abs(q[1] - anchorY) < R0.b.h * 0.22 && q[0] > hx) { hx = q[0]; hy = q[1]; }
    if (hx < -1e8) { hx = R0.b.x1; }
    // goggles: the strap starts flush on the outside of the cup, near its back where the cup is widest
    const zStrap = -depth * 0.82, fS = clamp((-zStrap - rimFront * 0.6) / Math.max(0.01, depth - rimFront * 0.6), 0, 1);
    const hingeF = goggles ? new THREE.Vector3(R0.b.cx + (hx - R0.b.cx) * (1 + flare * fS) - 0.3 * sz, R0.b.cy, zStrap)
      : new THREE.Vector3(hx - (d.rim === 'none' ? 0.05 : rimT * 0.35), hy, zMid);

    // bend everything in the front, then find where it rests on her face
    for (const m of parts) bendGeo(m.geometry, wrapK);
    const hingeB = [bendPt(hingeF, wrapK), bendPt(new THREE.Vector3(-hingeF.x, hingeF.y, hingeF.z), wrapK)];
    const backDir = [new THREE.Vector3(-2 * wrapK * hingeF.x, 0, -1).normalize(), new THREE.Vector3(2 * wrapK * hingeF.x, 0, -1).normalize()];
    // sample points for the fit (rims, cups, pads, lenses)
    const samples = []; for (const m of parts) { const P = m.geometry.attributes.position, step = Math.max(1, Math.floor(P.count / 160)); for (let i = 0; i < P.count; i += step) samples.push(new THREE.Vector3().fromBufferAttribute(P, i)); }
    // placement: rest on her face, tip up by the tilt around her head's centre, then slide out until nothing is inside her
    // temples and straps fit her head and ears only: they ignore her hair and sit snug against her skin (hm.skin is her head without hair)
    const HS = hm.skin || hm;
    const pivot = new THREE.Vector3(0, hm.c.y, hm.c.z), margin = 0.14, tmp = new THREE.Vector3();
    const rest = new THREE.Matrix4().makeTranslation(0, hm.eyeY + d.raise * 1.6 - yC + 0.15, hm.faceZ + 0.2);
    function place(ang, extra) {
      const rot = new THREE.Matrix4().makeTranslation(pivot.x, pivot.y, pivot.z).multiply(new THREE.Matrix4().makeRotationX(-ang)).multiply(new THREE.Matrix4().makeTranslation(-pivot.x, -pivot.y, -pivot.z));
      const M0 = new THREE.Matrix4().multiplyMatrices(rot, rest), u = new THREE.Vector3(0, 0, 1).applyMatrix4(new THREE.Matrix4().extractRotation(M0)).normalize();
      const pts = samples.map(p => p.clone().applyMatrix4(M0)), wide = (extra || []).map(p => p.clone().applyMatrix4(M0));
      const ok = s => { for (const p of pts) { tmp.copy(p).addScaledVector(u, s); if (hm.clearance(tmp) < margin) return false; } for (const p of wide) { tmp.copy(p).addScaledVector(u, s); if (HS.clearance(tmp) < margin) return false; } return true; };
      let lo = -6, hi = 14; if (ok(lo)) hi = lo; else for (let it = 0; it < 26; it++) { const mid = (lo + hi) / 2; if (ok(mid)) hi = mid; else lo = mid; }
      const push = hi + d.fwd * 1.4;
      return { M: new THREE.Matrix4().makeTranslation(u.x * push, u.y * push, u.z * push).multiply(M0), push };
    }
    const side = [1, -1];
    const earDir = s => new THREE.Vector3(s * 10, hm.earTop + 0.32 - hm.c.y, hm.earZ - 0.1 - hm.c.z);
    // temples are straight, rigid bars from the hinge back past her ear. They're laid out with the pair on her eyes,
    // splayed just enough to clear her head and hair, and then move with the frame when it's pushed up.
    const tw = lerp(0.22, 0.75, sstep(0.05, 0.55, d.build)) * d.templeT * sz, tt = lerp(0.2, 0.3, d.build) * sz;
    let temples = [], extra = [];
    if (!goggles) {
      // Standard glasses, seen from above: each temple leaves the frame's outer corner in a smooth curve and then runs
      // straight back past her ear. Seen from the side it's one straight band (level, or a constant gentle slope up to
      // clear the top of her ear), so a logo on it is never bent. Laid out with the pair on her eyes, then rigid with the frame.
      const Mr = place(0).M, MrInv = Mr.clone().invert(), clear = 0.2 + tt * 0.5;
      const pathFor = (H, s, tx) => {
        const hx = Math.abs(H.x), dz = clamp(1.7 * (tx - hx) + 1.4, 1.6, 6.5), z1 = hm.earZ - 1.8 * sz, xz = [];
        for (let i = 0; i <= 14; i++) { const t = i / 14, mt = 1 - t; xz.push([s * (mt * mt * hx + 2 * mt * t * tx + t * t * tx), mt * mt * H.z + 2 * mt * t * H.z + t * t * (H.z - dz)]); }
        for (let i = 1; i <= 16; i++) xz.push([s * tx, lerp(H.z - dz, z1, i / 16)]);
        const L = [0]; for (let i = 1; i < xz.length; i++) L.push(L[i - 1] + Math.hypot(xz[i][0] - xz[i - 1][0], xz[i][1] - xz[i - 1][1]));
        let iE = xz.findIndex(q => q[1] <= hm.earZ); if (iE < 0) iE = xz.length - 1;
        const need = hm.earTop + tt * 0.5 + 0.25, slope = Math.max(0, need - H.y) / Math.max(1, L[iE]);
        return { pts: xz.map((q, i) => new THREE.Vector3(q[0], H.y + slope * L[i], q[1])), curveLen: L[14] };
      };
      temples = side.map((s, k) => {
        const H = hingeB[k].clone().applyMatrix4(Mr); let tx = Math.max(Math.abs(H.x) + 0.3, 8), lay = null;
        for (let it = 0; it < 80; it++) {
          lay = pathFor(H, s, tx); let worst = 1e9; for (let i = 3; i < lay.pts.length; i++) worst = Math.min(worst, HS.clearance(lay.pts[i]) - clear);
          if (worst >= 0) break; tx += Math.max(0.05, -worst);
        }
        return { pts: lay.pts.map(p => p.applyMatrix4(MrInv)), curveLen: lay.curveLen, s };
      });
      for (const t of temples) for (let i = 2; i < t.pts.length; i += 2) extra.push(t.pts[i]);
    }
    const { M, push } = place(d.tilt * 80 * D2R, extra);
    front.matrix.copy(M); front.matrixWorldNeedsUpdate = true;
    const R3 = new THREE.Matrix4().extractRotation(M);

    if (!goggles) {
      for (const t of temples) {
        const path = smoothPath(t.pts, 20), up = new THREE.Vector3(0, 1, 0);
        let len = 0; for (let i = 1; i < path.length; i++) len += path[i].distanceTo(path[i - 1]);
        // the band's flat face stays vertical and faces out: it turns left and right with the curve, never up or down
        const upOf = i => { const T = path[Math.min(path.length - 1, i + 1)].clone().sub(path[Math.max(0, i - 1)]).normalize(); return new THREE.Vector3().crossVectors(T, up).multiplyScalar(t.s).normalize(); };
        const logoHere = d.logo === 'side';
        const tg = sweep(path, x => tw * (x < 0.04 ? lerp(1.1, 1, x / 0.04) : lerp(1, 0.82, sstep(0.78, 1, x))), tt, upOf, logoHere ? { sides: 10, u: x => x, v: v => v } : { sides: 8, u: x => 0.05 + x * 0.9, v: () => 0.9 });
        let mat = fmat;
        if (logoHere) { const tex = paintTemple(d, ftex, len, tw, t.s, 0.5); owned.texs.push(tex); mat = frameMaterial(d, tex); owned.mats.push(mat); }
        const m = new THREE.Mesh(tg, mat); m.name = 'temple'; front.add(keep(m));
      }
    } else {
      const bw = lerp(1.5, 2.2, g01) * sz, bt = 0.26 * sz, backY = hm.earTop + 1.0 + d.tilt * 1.6;
      const A = side.map((s, k) => hingeB[k].clone().applyMatrix4(M));
      const A2 = side.map((s, k) => HS.outsideWide(A[k].clone().addScaledVector(backDir[k].clone().applyMatrix4(R3).normalize(), 1.1 * sz), 0.32));
      const Ear = side.map(s => HS.surfaceWide(new THREE.Vector3(s * 10, hm.earTop + 1.7 - hm.c.y + d.tilt * 0.8, hm.earZ - 0.5 - hm.c.z), 0.3));
      const Bk = HS.surfaceWide(new THREE.Vector3(0, backY - hm.c.y, -10), 0.3);
      const mid = (a, b, off) => HS.outsideWide(new THREE.Vector3().lerpVectors(a, b, 0.5), off);
      const ctrl = [A[0], A2[0], mid(A2[0], Ear[0], 0.32), Ear[0], mid(Ear[0], Bk, 0.3), Bk, mid(Bk, Ear[1], 0.3), Ear[1], mid(Ear[1], A2[1], 0.32), A2[1], A[1]];
      let path = smoothPath(ctrl, 44); path = path.map((p, i) => (i < 3 || i > path.length - 4) ? p : HS.outsideWide(p, 0.28));
      { let len = 0; for (let i = 1; i < path.length; i++) len += path[i].distanceTo(path[i - 1]); stex = paintStrap(d, len, bw); if (stex) { smat.map = stex; smat.color.set(0xffffff); owned.texs.push(stex); } }
      const sg = sweep(path, bt, bw, (i, p) => { const n = p.clone().sub(hm.c).normalize(); const t = path[Math.min(path.length - 1, i + 1)].clone().sub(path[Math.max(0, i - 1)]).normalize(); return new THREE.Vector3().crossVectors(t, n).normalize(); }, { sides: 6, u: t => t, v: v => v });
      // the band lies flat: its wide side runs up and down her head
      const m = new THREE.Mesh(sg, smat); m.name = 'strap'; root.add(keep(m));
    }

    // checks: both eyes behind a lens (when worn on the eyes), a way to hold it on, room to see through
    const inside = (pt, loop) => { let c = false; for (let i = 0, j = loop.length - 1; i < loop.length; j = i++) { const a = loop[i], b = loop[j]; if ((a[1] > pt[1]) !== (b[1] > pt[1]) && pt[0] < (b[0] - a[0]) * (pt[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
    const eyeYF = yC - 0.15 - d.raise * 1.6, eyes = [[hm.eyeX, eyeYF], [-hm.eyeX, eyeYF]];
    const eyesCovered = eyes.every(e => lenses.some(L => inside(e, L.loop)));
    const minOpen = Math.min(...lenses.map(L => Math.min(L.b.w, L.b.h)));
    let holders = 0; root.traverse(o => { if (o.name === 'temple' || o.name === 'strap') holders++; });
    let tris = 0; root.traverse(o => { if (o.isMesh) tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; });
    const info = { tris, kind, notes, tilt: d.tilt, push, rimT, depth, lenses: lenses.length, eyesCovered, minOpen, holders, hingeX: hingeB[0].x, fitOk: push > -5.9 && push < 13.9 };
    root.userData.eyewear = { design: d, kind, info };
    function dispose() { for (const g of owned.geos) g.dispose(); for (const m of owned.mats) m.dispose(); for (const t of owned.texs) t.dispose(); }
    return { root, kind, d, notes, info, dispose, textures: { lens: ltex, frame: ftex, strap: stex } };
  }

  /* ---------------------------------------------------------------- shape icons (SVG) for the editor */
  function shapeIcon(shape) {
    const d = Object.assign(DEF(), { shape, lensW: 6.4, lensH: shape === 'round' ? 6.2 : shape === 'heart' || shape === 'star' || shape === 'cat' ? 6 : 4.6, round: 0.5, gap: 1.6 });
    const v = validate(d).d, loop = lensOutline(v), b = bbox(loop), paths = [];
    const L = shape === 'visor' ? [loop] : [loop.map(q => [q[0] - b.x0 + v.gap / 2, q[1] - b.cy]), loop.map(q => [-(q[0] - b.x0 + v.gap / 2), q[1] - b.cy])];
    const all = bbox(L.flat()), s = 44 / Math.max(all.w, all.h * 1.6);
    for (const l of L) paths.push('M' + l.map(q => ((q[0] - all.cx) * s + 24).toFixed(1) + ' ' + (-(q[1] - all.cy) * s + 16).toFixed(1)).join('L') + 'Z');
    return `<svg viewBox="0 0 48 32" class="sec-ic" aria-hidden="true"><path d="${paths.join('')}" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>${shape === 'visor' ? '' : `<path d="M${(24 - v.gap / 2 * s).toFixed(1)} 13 Q24 10 ${(24 + v.gap / 2 * s).toFixed(1)} 13" fill="none" stroke="currentColor" stroke-width="2.2"/>`}</svg>`;
  }

  /* ---------------------------------------------------------------- GLB export (cm, her head frame) */
  async function exportGLB(root, opts) {
    opts = opts || {}; const S = opts.scale || 1;
    const json = { asset: { version: '2.0', generator: 'Grug catalog' }, scenes: [{ nodes: [] }], scene: 0, nodes: [], meshes: [], accessors: [], bufferViews: [], buffers: [], materials: [], textures: [], images: [], samplers: [{ magFilter: 9729, minFilter: 9987, wrapS: 10497, wrapT: 10497 }], extensionsUsed: [] };
    const chunks = []; let off = 0;
    const pushView = (arr, target) => { const b = new Uint8Array(arr.buffer, arr.byteOffset, arr.byteLength); const pad = (4 - (b.byteLength % 4)) % 4; json.bufferViews.push(Object.assign({ buffer: 0, byteOffset: off, byteLength: b.byteLength }, target ? { target } : {})); chunks.push(b); if (pad) chunks.push(new Uint8Array(pad)); off += b.byteLength + pad; return json.bufferViews.length - 1; };
    const acc = (arr, type, comp, count, mm, target) => { const a = { bufferView: pushView(arr, target), componentType: comp, count, type }; if (mm) Object.assign(a, mm); json.accessors.push(a); return json.accessors.length - 1; };
    const png = cv => new Promise(ok => cv.toBlob(b => b.arrayBuffer().then(a => ok(new Uint8Array(a))), 'image/png'));
    const texIdx = new Map(), matIdx = new Map();
    async function texFor(t) { if (!t || !t.userData || !t.userData.canvas) return null; if (texIdx.has(t)) return texIdx.get(t); const bytes = await png(t.userData.canvas); json.images.push({ bufferView: pushView(bytes), mimeType: 'image/png' }); json.textures.push({ sampler: 0, source: json.images.length - 1 }); texIdx.set(t, json.textures.length - 1); return json.textures.length - 1; }
    async function matFor(m) {
      if (matIdx.has(m)) return matIdx.get(m);
      const c = m.color ? m.color.clone().convertLinearToSRGB() : new THREE.Color(1, 1, 1), lens = m.userData.grug && m.userData.grug.kind === 'lens';
      const M = { name: m.name || (lens ? 'lens' : 'frame'), doubleSided: true, pbrMetallicRoughness: { baseColorFactor: [c.r, c.g, c.b, m.transparent ? (m.opacity == null ? 1 : m.opacity) : 1], metallicFactor: m.metalness || 0, roughnessFactor: m.roughness == null ? 1 : m.roughness } };
      if (lens) { M.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]; M.extensions = { KHR_materials_unlit: {} }; if (!json.extensionsUsed.includes('KHR_materials_unlit')) json.extensionsUsed.push('KHR_materials_unlit'); }
      if (m.transparent) M.alphaMode = 'BLEND'; else if (m.alphaTest > 0) { M.alphaMode = 'MASK'; M.alphaCutoff = m.alphaTest; }
      const ti = await texFor(m.map); if (ti != null) { M.pbrMetallicRoughness.baseColorTexture = { index: ti }; if (!lens) M.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, M.pbrMetallicRoughness.baseColorFactor[3]]; }
      json.materials.push(M); matIdx.set(m, json.materials.length - 1); return json.materials.length - 1;
    }
    root.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), list = [];
    root.traverse(o => { if (o.isMesh && o.visible) list.push(o); });
    for (const o of list) {
      let g = o.geometry; const Mx = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld), Nx = new THREE.Matrix3().getNormalMatrix(Mx);
      const P = g.attributes.position, N = g.attributes.normal, UV = g.attributes.uv, n = P.count;
      const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), v = new THREE.Vector3(), mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
      for (let i = 0; i < n; i++) { v.fromBufferAttribute(P, i).applyMatrix4(Mx).multiplyScalar(S); pos.set([v.x, v.y, v.z], i * 3); for (let k = 0; k < 3; k++) { mn[k] = Math.min(mn[k], pos[i * 3 + k]); mx[k] = Math.max(mx[k], pos[i * 3 + k]); } if (N) { v.fromBufferAttribute(N, i).applyMatrix3(Nx).normalize(); nor.set([v.x, v.y, v.z], i * 3); } if (UV) { uv[i * 2] = UV.getX(i); uv[i * 2 + 1] = 1 - UV.getY(i); } }
      const I = g.index ? Uint32Array.from(g.index.array) : Uint32Array.from({ length: n }, (_, i) => i);
      const prim = { attributes: { POSITION: acc(pos, 'VEC3', 5126, n, { min: mn, max: mx }, 34962), NORMAL: acc(nor, 'VEC3', 5126, n, null, 34962), TEXCOORD_0: acc(uv, 'VEC2', 5126, n, null, 34962) }, indices: acc(I, 'SCALAR', 5125, I.length, null, 34963), material: await matFor(o.material) };
      // vertex colours (the hair's tint, tips and fades live on its vertices): glTF wants them linear, as three keeps them
      if (o.material.vertexColors && g.attributes.color) { const C = g.attributes.color, col = new Float32Array(n * 3); for (let i = 0; i < n; i++) col.set([C.getX(i), C.getY(i), C.getZ(i)], i * 3); prim.attributes.COLOR_0 = acc(col, 'VEC3', 5126, n, null, 34962); }
      json.meshes.push({ name: o.name, primitives: [prim] }); json.nodes.push({ name: o.name, mesh: json.meshes.length - 1 }); json.scenes[0].nodes.push(json.nodes.length - 1);
    }
    if (!json.images.length) { delete json.images; delete json.textures; } if (!json.extensionsUsed.length) delete json.extensionsUsed;
    const bin = new Uint8Array(off); { let o = 0; for (const c of chunks) { bin.set(c, o); o += c.byteLength; } }
    json.buffers.push({ byteLength: off });
    let js = new TextEncoder().encode(JSON.stringify(json)); const jp = (4 - js.byteLength % 4) % 4; if (jp) { const t = new Uint8Array(js.byteLength + jp); t.set(js); t.fill(0x20, js.byteLength); js = t; }
    const total = 12 + 8 + js.byteLength + 8 + bin.byteLength, out = new ArrayBuffer(total), dv = new DataView(out);
    dv.setUint32(0, 0x46546C67, true); dv.setUint32(4, 2, true); dv.setUint32(8, total, true);
    dv.setUint32(12, js.byteLength, true); dv.setUint32(16, 0x4E4F534A, true); new Uint8Array(out, 20, js.byteLength).set(js);
    dv.setUint32(20 + js.byteLength, bin.byteLength, true); dv.setUint32(24 + js.byteLength, 0x004E4942, true); new Uint8Array(out, 28 + js.byteLength, bin.byteLength).set(bin);
    return new Blob([out], { type: 'model/gltf-binary' });
  }

  /* ---------------------------------------------------------------- other formats: glTF, OBJ, FBX, STL, PLY (cm, her head frame) */
  // flatten every visible mesh under root into plain arrays, with its material's look and texture
  function collect(root, S) {
    root.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), out = [];
    root.traverse(o => {
      if (!o.isMesh || !o.visible) return;
      const g = o.geometry, Mx = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld), Nx = new THREE.Matrix3().getNormalMatrix(Mx);
      const P = g.attributes.position, N = g.attributes.normal, UV = g.attributes.uv, n = P.count, v = new THREE.Vector3();
      const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2);
      for (let i = 0; i < n; i++) { v.fromBufferAttribute(P, i).applyMatrix4(Mx).multiplyScalar(S); pos.set([v.x, v.y, v.z], i * 3); if (N) { v.fromBufferAttribute(N, i).applyMatrix3(Nx).normalize(); nor.set([v.x, v.y, v.z], i * 3); } if (UV) { uv[i * 2] = UV.getX(i); uv[i * 2 + 1] = UV.getY(i); } }
      const idx = g.index ? Uint32Array.from(g.index.array) : Uint32Array.from({ length: n }, (_, i) => i);
      // vertex colours, in sRGB for the formats that keep them (OBJ, PLY, FBX)
      let col = null; if (o.material.vertexColors && g.attributes.color) { const C = g.attributes.color, cc = new THREE.Color(); col = new Float32Array(n * 3); for (let i = 0; i < n; i++) { cc.setRGB(C.getX(i), C.getY(i), C.getZ(i)).convertLinearToSRGB(); col.set([cc.r, cc.g, cc.b], i * 3); } }
      const m = o.material, c = m.color ? m.color.clone().convertLinearToSRGB() : new THREE.Color(1, 1, 1), lens = !!(m.userData.grug && m.userData.grug.kind === 'lens');
      out.push({ name: (o.name || 'part').replace(/\W+/g, '_'), pos, nor, uv, idx, col, mat: m, lens, colour: m.map ? [1, 1, 1] : [c.r, c.g, c.b], opacity: m.transparent ? (m.opacity == null ? 1 : m.opacity) : 1, metal: m.metalness || 0, rough: m.roughness == null ? 1 : m.roughness, canvas: m.map && m.map.userData && m.map.userData.canvas || null });
    });
    return out;
  }
  const pngBytes = cv => new Promise(ok => cv.toBlob(b => b.arrayBuffer().then(a => ok(new Uint8Array(a))), 'image/png'));
  const zipFiles = files => window.GRUG && GRUG.zip ? GRUG.zip(files) : Promise.reject(new Error('zip unavailable'));
  async function exportGLTF(root, opts) {
    const glb = new Uint8Array(await (await exportGLB(root, opts)).arrayBuffer()), dv = new DataView(glb.buffer);
    const jl = dv.getUint32(12, true), json = JSON.parse(new TextDecoder().decode(glb.subarray(20, 20 + jl))), bl = dv.getUint32(20 + jl, true), bin = glb.subarray(28 + jl, 28 + jl + bl);
    let b64 = ''; for (let i = 0; i < bin.length; i += 0x8000) b64 += String.fromCharCode.apply(null, bin.subarray(i, i + 0x8000));
    json.buffers[0].uri = 'data:application/octet-stream;base64,' + btoa(b64);
    return new Blob([JSON.stringify(json)], { type: 'model/gltf+json' });
  }
  // OBJ + MTL + PNG textures, zipped
  async function exportOBJ(root, opts) {
    const base = opts.base || 'eyewear', M = collect(root, opts.scale || 1), lines = ['# Grug catalog. Units: cm, Y up.', 'mtllib ' + base + '.mtl'], mtl = [], files = []; let vo = 1; const texDone = new Map();
    for (const [k, m] of M.entries()) {
      const mn = 'mat' + k + '_' + m.name; lines.push('o ' + m.name + '_' + k, 'usemtl ' + mn);
      for (let i = 0; i < m.pos.length; i += 3) lines.push('v ' + m.pos[i].toFixed(4) + ' ' + m.pos[i + 1].toFixed(4) + ' ' + m.pos[i + 2].toFixed(4) + (m.col ? ' ' + m.col[i].toFixed(4) + ' ' + m.col[i + 1].toFixed(4) + ' ' + m.col[i + 2].toFixed(4) : ''));
      for (let i = 0; i < m.uv.length; i += 2) lines.push('vt ' + m.uv[i].toFixed(5) + ' ' + m.uv[i + 1].toFixed(5));
      for (let i = 0; i < m.nor.length; i += 3) lines.push('vn ' + m.nor[i].toFixed(4) + ' ' + m.nor[i + 1].toFixed(4) + ' ' + m.nor[i + 2].toFixed(4));
      for (let t = 0; t < m.idx.length; t += 3) { const a = m.idx[t] + vo, b = m.idx[t + 1] + vo, c = m.idx[t + 2] + vo; lines.push(`f ${a}/${a}/${a} ${b}/${b}/${b} ${c}/${c}/${c}`); }
      vo += m.pos.length / 3;
      mtl.push('newmtl ' + mn, 'Kd ' + m.colour.map(x => x.toFixed(4)).join(' '), 'Ks 0.2 0.2 0.2', 'Ns ' + Math.round((1 - m.rough) * 200 + 10), 'd ' + m.opacity.toFixed(3));
      if (m.lens) mtl.push('illum 0');
      if (m.canvas) { if (!texDone.has(m.canvas)) { const fn = base + '_tex' + texDone.size + '.png'; texDone.set(m.canvas, fn); files.push({ name: fn, data: await pngBytes(m.canvas) }); } mtl.push('map_Kd ' + texDone.get(m.canvas)); if (m.lens) mtl.push('map_d ' + texDone.get(m.canvas)); }
      mtl.push('');
    }
    return zipFiles([{ name: base + '.obj', data: lines.join('\n') + '\n' }, { name: base + '.mtl', data: mtl.join('\n') }].concat(files));
  }
  function exportSTL(root, opts) {
    const M = collect(root, opts.scale || 1); let n = 0; for (const m of M) n += m.idx.length / 3;
    const buf = new ArrayBuffer(84 + n * 50), dv = new DataView(buf); new Uint8Array(buf, 0, 80).set(new TextEncoder().encode('Grug catalog (cm)'.padEnd(80, ' ')));
    dv.setUint32(80, n, true); let o = 84; const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), nn = new THREE.Vector3();
    for (const m of M) for (let t = 0; t < m.idx.length; t += 3) {
      a.fromArray(m.pos, m.idx[t] * 3); b.fromArray(m.pos, m.idx[t + 1] * 3); c.fromArray(m.pos, m.idx[t + 2] * 3); nn.subVectors(c, b).cross(new THREE.Vector3().subVectors(a, b)).normalize();
      for (const v of [nn, a, b, c]) { dv.setFloat32(o, v.x, true); dv.setFloat32(o + 4, v.y, true); dv.setFloat32(o + 8, v.z, true); o += 12; } dv.setUint16(o, 0, true); o += 2;
    }
    return new Blob([buf], { type: 'model/stl' });
  }
  function exportPLY(root, opts) {
    const M = collect(root, opts.scale || 1); let nv = 0, nf = 0; for (const m of M) { nv += m.pos.length / 3; nf += m.idx.length / 3; }
    const head = new TextEncoder().encode(['ply', 'format binary_little_endian 1.0', 'comment Grug catalog, cm', 'element vertex ' + nv, 'property float x', 'property float y', 'property float z', 'property float nx', 'property float ny', 'property float nz', 'property float s', 'property float t', 'property uchar red', 'property uchar green', 'property uchar blue', 'element face ' + nf, 'property list uchar uint vertex_indices', 'end_header', ''].join('\n'));
    const buf = new ArrayBuffer(head.length + nv * 35 + nf * 13), dv = new DataView(buf); new Uint8Array(buf).set(head); let o = head.length, vo = 0;
    for (const m of M) for (let i = 0; i < m.pos.length / 3; i++) { for (const v of [m.pos[i * 3], m.pos[i * 3 + 1], m.pos[i * 3 + 2], m.nor[i * 3], m.nor[i * 3 + 1], m.nor[i * 3 + 2], m.uv[i * 2], m.uv[i * 2 + 1]]) { dv.setFloat32(o, v, true); o += 4; } for (let k = 0; k < 3; k++) dv.setUint8(o++, Math.round(clamp(m.col ? m.col[i * 3 + k] : m.colour[k], 0, 1) * 255)); }
    for (const m of M) { for (let t = 0; t < m.idx.length; t += 3) { dv.setUint8(o++, 3); for (let k = 0; k < 3; k++) { dv.setUint32(o, m.idx[t + k] + vo, true); o += 4; } } vo += m.pos.length / 3; }
    return new Blob([buf], { type: 'application/octet-stream' });
  }
  // binary FBX 7.4 (Blender, Unity, Unreal and Maya read it), with the textures embedded
  async function exportFBX(root, opts) {
    const M = collect(root, opts.scale || 1), enc = new TextEncoder();
    const S = v => ({ t: 'S', v }), I = v => ({ t: 'I', v }), L = v => ({ t: 'L', v }), D = v => ({ t: 'D', v }), Cb = v => ({ t: 'C', v }), R = v => ({ t: 'R', v }), Da = v => ({ t: 'd', v }), Ia = v => ({ t: 'i', v });
    const Nd = (name, props, kids) => ({ name, props: props || [], kids: kids || [] });
    const P = (name, type, label, flags, ...vals) => Nd('P', [S(name), S(type), S(label), S(flags)].concat(vals));
    let nextId = 1000000; const id = () => BigInt(nextId++);
    const objs = [], conns = [], counts = { Model: 0, Geometry: 0, Material: 0, Texture: 0, Video: 0 }, texIds = new Map();
    for (const [k, m] of M.entries()) {
      const nm = m.name + '_' + k, gid = id(), mid = id(), matId = id();
      const verts = Float64Array.from(m.pos), norms = Float64Array.from(m.nor), uvs = Float64Array.from(m.uv), pvi = new Int32Array(m.idx.length), uvi = new Int32Array(m.idx.length);
      for (let t = 0; t < m.idx.length; t += 3) { pvi[t] = m.idx[t]; pvi[t + 1] = m.idx[t + 1]; pvi[t + 2] = -m.idx[t + 2] - 1; uvi[t] = m.idx[t]; uvi[t + 1] = m.idx[t + 1]; uvi[t + 2] = m.idx[t + 2]; }
      objs.push(Nd('Geometry', [L(gid), S(nm + '\x00\x01Geometry'), S('Mesh')], [
        Nd('Vertices', [Da(verts)]), Nd('PolygonVertexIndex', [Ia(pvi)]), Nd('GeometryVersion', [I(124)]),
        Nd('LayerElementNormal', [I(0)], [Nd('Version', [I(101)]), Nd('Name', [S('')]), Nd('MappingInformationType', [S('ByVertice')]), Nd('ReferenceInformationType', [S('Direct')]), Nd('Normals', [Da(norms)])]),
        Nd('LayerElementUV', [I(0)], [Nd('Version', [I(101)]), Nd('Name', [S('UVMap')]), Nd('MappingInformationType', [S('ByPolygonVertex')]), Nd('ReferenceInformationType', [S('IndexToDirect')]), Nd('UV', [Da(uvs)]), Nd('UVIndex', [Ia(uvi)])]),
        Nd('LayerElementMaterial', [I(0)], [Nd('Version', [I(101)]), Nd('Name', [S('')]), Nd('MappingInformationType', [S('AllSame')]), Nd('ReferenceInformationType', [S('IndexToDirect')]), Nd('Materials', [Ia(new Int32Array([0]))])]),
        ...(m.col ? [Nd('LayerElementColor', [I(0)], [Nd('Version', [I(101)]), Nd('Name', [S('Col')]), Nd('MappingInformationType', [S('ByPolygonVertex')]), Nd('ReferenceInformationType', [S('IndexToDirect')]),
          Nd('Colors', [Da(Float64Array.from({ length: m.col.length / 3 * 4 }, (_, j) => j % 4 === 3 ? 1 : m.col[(j >> 2) * 3 + j % 4]))]), Nd('ColorIndex', [Ia(uvi)])])] : []),
        Nd('Layer', [I(0)], [Nd('Version', [I(100)]), Nd('LayerElement', [], [Nd('Type', [S('LayerElementNormal')]), Nd('TypedIndex', [I(0)])]), Nd('LayerElement', [], [Nd('Type', [S('LayerElementUV')]), Nd('TypedIndex', [I(0)])]), Nd('LayerElement', [], [Nd('Type', [S('LayerElementMaterial')]), Nd('TypedIndex', [I(0)])])].concat(m.col ? [Nd('LayerElement', [], [Nd('Type', [S('LayerElementColor')]), Nd('TypedIndex', [I(0)])])] : []))
      ]));
      objs.push(Nd('Model', [L(mid), S(nm + '\x00\x01Model'), S('Mesh')], [Nd('Version', [I(232)]), Nd('Properties70', [], [P('DefaultAttributeIndex', 'int', 'Integer', '', I(0))]), Nd('Shading', [Cb(true)]), Nd('Culling', [S('CullingOff')])]));
      const c = m.colour;
      objs.push(Nd('Material', [L(matId), S(nm + '\x00\x01Material'), S('')], [Nd('Version', [I(102)]), Nd('ShadingModel', [S(m.lens ? 'lambert' : 'phong')]), Nd('MultiLayer', [I(0)]), Nd('Properties70', [], [
        P('DiffuseColor', 'Color', '', 'A', D(c[0]), D(c[1]), D(c[2])), P('DiffuseFactor', 'Number', '', 'A', D(1)),
        ...(m.lens ? [] : [P('SpecularColor', 'Color', '', 'A', D(0.2), D(0.2), D(0.2)), P('ShininessExponent', 'Number', '', 'A', D((1 - m.rough) * 100 + 2))]),
        P('TransparencyFactor', 'Number', '', 'A', D(1 - m.opacity)), P('Opacity', 'double', 'Number', '', D(m.opacity))])]));
      conns.push(Nd('C', [S('OO'), L(mid), L(0n)]), Nd('C', [S('OO'), L(gid), L(mid)]), Nd('C', [S('OO'), L(matId), L(mid)]));
      counts.Model++; counts.Geometry++; counts.Material++;
      if (m.canvas) {
        let tex = texIds.get(m.canvas);
        if (!tex) {
          const fn = (opts.base || 'eyewear') + '_tex' + texIds.size + '.png', tid = id(), vid = id(), bytes = await pngBytes(m.canvas);
          objs.push(Nd('Video', [L(vid), S(fn + '\x00\x01Video'), S('Clip')], [Nd('Type', [S('Clip')]), Nd('Properties70', [], [P('Path', 'KString', 'XRefUrl', '', S(fn))]), Nd('UseMipMap', [I(0)]), Nd('Filename', [S(fn)]), Nd('RelativeFilename', [S(fn)]), Nd('Content', [R(bytes)])]));
          objs.push(Nd('Texture', [L(tid), S(fn + '\x00\x01Texture'), S('')], [Nd('Type', [S('TextureVideoClip')]), Nd('Version', [I(202)]), Nd('TextureName', [S(fn + '\x00\x01Texture')]), Nd('Media', [S(fn + '\x00\x01Video')]), Nd('FileName', [S(fn)]), Nd('RelativeFilename', [S(fn)]), Nd('ModelUVTranslation', [D(0), D(0)]), Nd('ModelUVScaling', [D(1), D(1)]), Nd('Texture_Alpha_Source', [S('None')]), Nd('Cropping', [I(0), I(0), I(0), I(0)])]));
          conns.push(Nd('C', [S('OO'), L(vid), L(tid)])); counts.Texture++; counts.Video++; tex = tid; texIds.set(m.canvas, tid);
        }
        conns.push(Nd('C', [S('OP'), L(tex), L(matId), S('DiffuseColor')]));
        if (m.lens) conns.push(Nd('C', [S('OP'), L(tex), L(matId), S('TransparentColor')]));
      }
    }
    const now = new Date();
    const top = [
      Nd('FBXHeaderExtension', [], [Nd('FBXHeaderVersion', [I(1003)]), Nd('FBXVersion', [I(7400)]), Nd('EncryptionType', [I(0)]),
        Nd('CreationTimeStamp', [], [Nd('Version', [I(1000)]), Nd('Year', [I(now.getFullYear())]), Nd('Month', [I(now.getMonth() + 1)]), Nd('Day', [I(now.getDate())]), Nd('Hour', [I(now.getHours())]), Nd('Minute', [I(now.getMinutes())]), Nd('Second', [I(now.getSeconds())]), Nd('Millisecond', [I(0)])]),
        Nd('Creator', [S('Grug catalog')])]),
      Nd('FileId', [R(new Uint8Array([0x28, 0xb3, 0x2a, 0xeb, 0xb6, 0x24, 0xcc, 0xc2, 0xbf, 0xc8, 0xb0, 0x2a, 0xa9, 0x2b, 0xfc, 0xf1]))]),
      Nd('CreationTime', [S('1970-01-01 10:00:00:000')]), Nd('Creator', [S('Grug catalog')]),
      Nd('GlobalSettings', [], [Nd('Version', [I(1000)]), Nd('Properties70', [], [P('UpAxis', 'int', 'Integer', '', I(1)), P('UpAxisSign', 'int', 'Integer', '', I(1)), P('FrontAxis', 'int', 'Integer', '', I(2)), P('FrontAxisSign', 'int', 'Integer', '', I(1)), P('CoordAxis', 'int', 'Integer', '', I(0)), P('CoordAxisSign', 'int', 'Integer', '', I(1)), P('OriginalUpAxis', 'int', 'Integer', '', I(1)), P('OriginalUpAxisSign', 'int', 'Integer', '', I(1)), P('UnitScaleFactor', 'double', 'Number', '', D(1)), P('OriginalUnitScaleFactor', 'double', 'Number', '', D(1))])]),
      Nd('Documents', [], [Nd('Count', [I(1)]), Nd('Document', [L(id()), S(''), S('Scene')], [Nd('Properties70'), Nd('RootNode', [L(0n)])])]),
      Nd('References'),
      Nd('Definitions', [], [Nd('Version', [I(100)]), Nd('Count', [I(1 + counts.Model + counts.Geometry + counts.Material + counts.Texture + counts.Video)]), Nd('ObjectType', [S('GlobalSettings')], [Nd('Count', [I(1)])])].concat(Object.entries(counts).filter(([, n]) => n).map(([k, n]) => Nd('ObjectType', [S(k)], [Nd('Count', [I(n)])])))),
      Nd('Objects', [], objs), Nd('Connections', [], conns)
    ];
    // write it: FBX 7.4 binary records (32-bit offsets), each list of children closed by a 13-byte null record
    let buf = new Uint8Array(1 << 20), len = 0;
    const grow = n => { if (len + n <= buf.length) return; let s2 = buf.length * 2; while (s2 < len + n) s2 *= 2; const b = new Uint8Array(s2); b.set(buf.subarray(0, len)); buf = b; };
    const bytes = b => { grow(b.length); buf.set(b, len); len += b.length; };
    const u8 = v => bytes([v & 255]), u32 = v => { const b = new Uint8Array(4); new DataView(b.buffer).setUint32(0, v, true); bytes(b); }, i32 = v => { const b = new Uint8Array(4); new DataView(b.buffer).setInt32(0, v, true); bytes(b); };
    const f64 = v => { const b = new Uint8Array(8); new DataView(b.buffer).setFloat64(0, v, true); bytes(b); }, i64 = v => { const b = new Uint8Array(8); new DataView(b.buffer).setBigInt64(0, BigInt(v), true); bytes(b); };
    const prop = p => {
      if (p.t === 'S') { const s = enc.encode(p.v); u8(83); u32(s.length); bytes(s); }
      else if (p.t === 'I') { u8(73); i32(p.v); } else if (p.t === 'L') { u8(76); i64(p.v); } else if (p.t === 'D') { u8(68); f64(p.v); } else if (p.t === 'C') { u8(67); u8(p.v ? 1 : 0); }
      else if (p.t === 'R') { u8(82); u32(p.v.length); bytes(p.v); }
      else { u8(p.t.charCodeAt(0)); u32(p.v.length); u32(0); u32(p.v.byteLength); bytes(new Uint8Array(p.v.buffer, p.v.byteOffset, p.v.byteLength)); }
    };
    const NULL13 = new Uint8Array(13);
    function node(n, isLast) {
      const start = len; u32(0); u32(n.props.length); u32(0); const nm = enc.encode(n.name); u8(nm.length); bytes(nm);
      const ps = len; for (const p of n.props) prop(p); const plen = len - ps;
      if (n.kids.length) { n.kids.forEach((k, i) => node(k, i === n.kids.length - 1)); bytes(NULL13); }
      else if (!n.props.length && !isLast) bytes(NULL13);
      const dv = new DataView(buf.buffer); dv.setUint32(start, len, true); dv.setUint32(start + 8, plen, true);
    }
    bytes(enc.encode('Kaydara FBX Binary  ')); bytes([0, 0x1a, 0]); u32(7400);
    top.forEach((n, i) => node(n, i === top.length - 1));
    bytes(NULL13);
    bytes(new Uint8Array([0xfa, 0xbc, 0xab, 0x09, 0xd0, 0xc8, 0xd4, 0x66, 0xb1, 0x76, 0xfb, 0x83, 0x1c, 0xf7, 0x26, 0x7e])); bytes(new Uint8Array(4));
    let pad = ((len + 15) & ~15) - len; if (!pad) pad = 16; bytes(new Uint8Array(pad));
    u32(7400); bytes(new Uint8Array(120));
    bytes(new Uint8Array([0xf8, 0x5a, 0x8c, 0x6a, 0xde, 0xf5, 0xd9, 0x7e, 0xec, 0xe9, 0x0c, 0xe3, 0x75, 0x8f, 0x29, 0x0b]));
    return new Blob([buf.subarray(0, len)], { type: 'application/octet-stream' });
  }
  const FORMATS = [
    { id: 'glb', label: 'GLB', ext: 'glb', note: 'One file with the textures inside. Unity, Godot, three.js, Roblox Studio, Blender.', run: exportGLB },
    { id: 'fbx', label: 'FBX', ext: 'fbx', note: 'Unity, Unreal, Blender and Maya. Textures embedded.', run: exportFBX },
    { id: 'obj', label: 'OBJ', ext: 'zip', note: 'A zip with the .obj, its .mtl and the textures.', run: exportOBJ },
    { id: 'gltf', label: 'glTF', ext: 'gltf', note: 'A text .gltf with everything inside it.', run: exportGLTF },
    { id: 'stl', label: 'STL', ext: 'stl', note: 'Shape only, for 3D printing.', run: exportSTL },
    { id: 'ply', label: 'PLY', ext: 'ply', note: 'Shape with colours and texture coordinates.', run: exportPLY }
  ];

  /* ---------------------------------------------------------------- one texture
     Roblox takes one mesh with one texture. Whatever a piece is made of (flat colours, charm pictures, a bag's pattern,
     hair's vertex colours and fades, a lens' tint) is merged into ONE mesh and painted into ONE atlas picture (at most
     1024 x 1024), with every part's texture coordinates moved to match. Every export format goes through this. */
  function bakeSingle(root, maxSize) {
    maxSize = maxSize || 1024; root.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), parts = [];
    root.traverse(o => {
      if (!o.isMesh || !o.visible || !o.geometry.attributes.position) return;
      const g = o.geometry, Mx = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld), Nx = new THREE.Matrix3().getNormalMatrix(Mx), P = g.attributes.position, N = g.attributes.normal, UV = g.attributes.uv, n = P.count, v = new THREE.Vector3();
      const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2);
      for (let i = 0; i < n; i++) { v.fromBufferAttribute(P, i).applyMatrix4(Mx); pos.set([v.x, v.y, v.z], i * 3); if (N) { v.fromBufferAttribute(N, i).applyMatrix3(Nx).normalize(); nor.set([v.x, v.y, v.z], i * 3); } else nor.set([0, 1, 0], i * 3); if (UV) { uv[i * 2] = UV.getX(i); uv[i * 2 + 1] = UV.getY(i); } }
      const idx = g.index ? Uint32Array.from(g.index.array) : Uint32Array.from({ length: n }, (_, i) => i), m = Array.isArray(o.material) ? o.material[0] : o.material;
      parts.push({ n, pos, nor, uv, idx, m, hasUV: !!UV, vc: m.vertexColors && g.attributes.color ? g.attributes.color : null });
    });
    if (!parts.length) return root;
    // what each part needs in the atlas
    const cells = [], swatch = new Map(), srgb = c => { const k = c.clone().convertLinearToSRGB(); return [Math.round(k.r * 255), Math.round(k.g * 255), Math.round(k.b * 255)]; };
    let needMask = false, needBlend = false, metal = 0, rough = 0, wsum = 0;
    const cellFor = (w, h, draw) => { const c = { w, h, draw, x: 0, y: 0 }; cells.push(c); return c; };
    const solid = (rgb, a) => { const key = rgb.join(',') + ',' + a.toFixed(2); if (swatch.has(key)) return swatch.get(key); const c = cellFor(4, 4, (x, cv) => { x.fillStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a})`; x.clearRect(0, 0, 4, 4); x.fillRect(0, 0, 4, 4); }); c.solid = true; swatch.set(key, c); return c; };
    const canvasCells = new Map(), texSet = new Set(); for (const p of parts) { const cv0 = p.m.map && p.m.map.userData && p.m.map.userData.canvas; if (cv0 && p.hasUV) texSet.add(cv0); } const capTex = texSet.size > 1 ? 128 : 512;
    for (const p of parts) {
      const m = p.m, a = m.transparent ? (m.opacity == null ? 1 : m.opacity) : 1, cv = m.map && m.map.userData && m.map.userData.canvas;
      p.alpha = a; if (m.transparent && a < 0.99) needBlend = true; if (m.alphaTest > 0) needMask = true;
      metal += (m.metalness || 0) * p.n; rough += (m.roughness == null ? 1 : m.roughness) * p.n; wsum += p.n;
      let tiled = false; if (cv && p.hasUV) { let mx = 0, mn = 0; for (let i = 0; i < p.n * 2; i++) { mx = Math.max(mx, p.uv[i]); mn = Math.min(mn, p.uv[i]); } tiled = mx > 1.02 || mn < -0.02; }
      if (cv && p.hasUV && !tiled) {
        let c = canvasCells.get(cv); if (!c) { const s = Math.min(cv.width, cv.__big ? 512 : capTex); let c0 = null; c = c0 = cellFor(s, Math.max(1, Math.round(s * cv.height / cv.width)), (x, tcv, W, H) => { x.clearRect(0, 0, W, H); x.drawImage(cv, 0, 0, W, H); if (c.tint) { x.globalCompositeOperation = 'multiply'; x.fillStyle = `rgb(${c.tint.join(',')})`; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'destination-in'; x.drawImage(cv, 0, 0, W, H); x.globalCompositeOperation = 'source-over'; } }); c.cv = cv; canvasCells.set(cv, c); }
        p.kind = 'tex'; p.cell = c; if (!c.tint && m.color && !(m.color.r > 0.995 && m.color.g > 0.995 && m.color.b > 0.995)) c.tint = srgb(m.color);
      } else if (cv && tiled) {
        // a repeating texture (a chain's links) can't share an atlas: use its average colour
        let k = cv.__avg; if (!k) { const t = document.createElement('canvas'); t.width = t.height = 1; const x = t.getContext('2d'); x.drawImage(cv, 0, 0, 1, 1); k = x.getImageData(0, 0, 1, 1).data; cv.__avg = k; }
        const mc = m.color ? srgb(m.color) : [255, 255, 255]; p.kind = 'solid'; p.cell = solid([Math.round(k[0] * mc[0] / 255), Math.round(k[1] * mc[1] / 255), Math.round(k[2] * mc[2] / 255)], a);
      } else if (p.vc) {
        // vertex colours (hair): colours along a gradient go in a row sorted so neighbours are alike, and each vertex points at its own cell
        const bits = 5, q = new Map(), mc = m.color || new THREE.Color(1, 1, 1), tmp = new THREE.Color(); p.vcol = new Array(p.n);
        for (let i = 0; i < p.n; i++) { tmp.setRGB(p.vc.getX(i) * mc.r, p.vc.getY(i) * mc.g, p.vc.getZ(i) * mc.b); const s = srgb(tmp), k = s.map(x => Math.min(255, (x >> (8 - bits)) << (8 - bits) | (1 << (7 - bits)))), key = k.join(','); if (!q.has(key)) q.set(key, k); p.vcol[i] = key; }
        let list = Array.from(q.entries()); if (list.length > 96) { // too many: coarser
          const q2 = new Map(); for (const [key, k] of list) { const k2 = k.map(x => (x >> 6) << 6 | 32); q2.set(k2.join(','), k2); } const remap = new Map(); for (const [key, k] of list) remap.set(key, k.map(x => (x >> 6) << 6 | 32).join(',')); p.vcol = p.vcol.map(k => remap.get(k)); list = Array.from(q2.entries()); }
        // order along the main direction of the colours
        const mean = [0, 0, 0]; list.forEach(([, k]) => k.forEach((x, j) => mean[j] += x / list.length));
        let dir = [1, 1, 1]; for (let it = 0; it < 6; it++) { const nd = [0, 0, 0]; for (const [, k] of list) { const d = k.reduce((s, x, j) => s + (x - mean[j]) * dir[j], 0); k.forEach((x, j) => nd[j] += (x - mean[j]) * d); } const l = Math.hypot(...nd) || 1; dir = nd.map(x => x / l); }
        list.sort((A, B) => A[1].reduce((s, x, j) => s + (x - mean[j]) * dir[j], 0) - B[1].reduce((s, x, j) => s + (x - mean[j]) * dir[j], 0));
        const row = cellFor(list.length * 4, 4, (x) => { list.forEach(([, k], i) => { x.fillStyle = `rgb(${k[0]},${k[1]},${k[2]})`; x.fillRect(i * 4, 0, 4, 4); }); }); row.order = new Map(list.map(([key], i) => [key, i])); p.kind = 'row'; p.cell = row;
      } else { const c = m.color ? srgb(m.color) : [255, 255, 255]; p.kind = 'solid'; p.cell = solid(c, a); }
    }
    // pack the cells into a power-of-two square, shrinking pictures if it won't fit
    const PAD = 2; let scale = 1, W = 64, H = 64, placed = false;
    for (let attempt = 0; attempt < 6 && !placed; attempt++) {
      const items = cells.map(c => ({ c, w: c.solid ? 4 + 2 : (c.cv ? Math.max(4, Math.round(c.w * scale)) : c.w) + PAD * 2 + (c.cv ? 0 : 0), h: c.solid ? 4 + 2 : (c.cv ? Math.max(4, Math.round(c.h * scale)) : c.h) + PAD * 2 })).sort((a, b) => b.h - a.h || b.w - a.w);
      for (let size = 64; size <= maxSize && !placed; size *= 2) {
        let x = 0, y = 0, rowH = 0, ok = true; for (const it of items) { if (x + it.w > size) { x = 0; y += rowH; rowH = 0; } if (y + it.h > size || it.w > size) { ok = false; break; } it.x = x; it.y = y; x += it.w; rowH = Math.max(rowH, it.h); }
        if (ok) { placed = true; W = H = size; for (const it of items) { it.c.x = it.x + (it.c.solid ? 1 : PAD); it.c.y = it.y + (it.c.solid ? 1 : PAD); it.c.dw = it.w - (it.c.solid ? 2 : PAD * 2); it.c.dh = it.h - (it.c.solid ? 2 : PAD * 2); it.c.box = { x: it.x, y: it.y, w: it.w, h: it.h }; } }
      }
      if (!placed) scale *= 0.5;
    }
    const cvs = document.createElement('canvas'); cvs.width = W; cvs.height = H; const X = cvs.getContext('2d');
    for (const c of cells) {
      if (c.solid) { const b = c.box; X.save(); X.beginPath(); X.rect(b.x, b.y, b.w, b.h); X.clip(); X.translate(b.x, b.y); X.scale(b.w / 4, b.h / 4); c.draw(X); X.restore(); continue; }
      const tmp = document.createElement('canvas'); tmp.width = c.dw; tmp.height = c.dh; const T = tmp.getContext('2d'); c.draw(T, tmp, c.dw, c.dh);
      // a little edge bleed so filtering never pulls in a neighbour's colour
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-2, 0], [2, 0], [0, -2], [0, 2], [-1, -1], [1, 1], [-1, 1], [1, -1]]) X.drawImage(tmp, c.x + dx, c.y + dy);
      X.drawImage(tmp, c.x, c.y);
    }
    // a tinted picture (colour times its texture) is painted over after the fact
    const out = { pos: [], nor: [], uv: [], idx: [], col: [] }, anyVC = parts.some(p => p.kind === 'tex' && p.vc); let vo = 0;
    for (const p of parts) {
      const c = p.cell; let u, v;
      for (let i = 0; i < p.n; i++) {
        if (p.kind === 'tex') { const uu = Math.min(1, Math.max(0, p.uv[i * 2])), vv = Math.min(1, Math.max(0, p.uv[i * 2 + 1])); u = (c.x + uu * c.dw) / W; v = 1 - (c.y + (1 - vv) * c.dh) / H; }
        else if (p.kind === 'row') { const k = c.order.get(p.vcol[i]); u = (c.x + k * 4 + 2) / W; v = 1 - (c.y + 2) / H; }
        else { u = (c.x + 2) / W; v = 1 - (c.y + 2) / H; }
        out.uv.push(u, v); if (anyVC) { if (p.kind === 'tex' && p.vc) out.col.push(p.vc.getX(i), p.vc.getY(i), p.vc.getZ(i)); else out.col.push(1, 1, 1); }
      }
      for (let i = 0; i < p.pos.length; i++) { out.pos.push(p.pos[i]); out.nor.push(p.nor[i]); }
      for (let i = 0; i < p.idx.length; i++) out.idx.push(p.idx[i] + vo); vo += p.n;
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(out.pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(out.nor, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(out.uv, 2)); if (anyVC) geo.setAttribute('color', new THREE.Float32BufferAttribute(out.col, 3)); geo.setIndex(out.idx.length > 65535 ? new THREE.Uint32BufferAttribute(out.idx, 1) : new THREE.Uint32BufferAttribute(out.idx, 1));
    const tex = new THREE.CanvasTexture(cvs); tex.encoding = THREE.sRGBEncoding; tex.userData.canvas = cvs;
    const mat = new THREE.MeshStandardMaterial({ map: tex, color: 0xffffff, roughness: wsum ? Math.min(1, rough / wsum) : 0.5, metalness: wsum ? Math.min(1, metal / wsum) * 0.5 : 0, side: THREE.DoubleSide, vertexColors: anyVC });
    if (needMask) mat.alphaTest = 0.4; else if (needBlend) mat.transparent = true;
    const mesh = new THREE.Mesh(geo, mat); mesh.name = 'model'; const grp = new THREE.Group(); grp.name = 'model'; grp.add(mesh); grp.userData.baked = { w: W, h: H, cells: cells.length }; return grp;
  }

  async function exportModel(root, fmt, opts) { opts = opts || {}; const f = FORMATS.find(x => x.id === fmt) || FORMATS[0]; return { blob: await f.run(opts.single === false ? root : bakeSingle(root), opts), ext: f.ext }; }

  window.GrugEyewear = {
    DEF, NUM, SHAPES, SHAPE_LABEL, ENVS, FINISHES, PATTERNS, RIMS, BRIDGES, BIFOCALS, GOGGLE_AT, SHADES_DARK, SHADES_MIRROR, CLASS_LABEL, ARCH: Object.keys(ARCH), LOGO_COLS, TRI_LIMIT,
    addLogo, hasLogo: id => !!CUSTOM[id], FORMATS, exportModel, bakeSingle, exportFBX, exportOBJ, validate, classify, random, nameFor, describe, tagsFor, colourName, headModel, build, setEnv, shapeIcon, exportGLB, lensOutline, selfCross, offset, bbox, area,
    util: { clamp, lerp, sstep, rng, hash, mix, lum, hsl, cdist, D2R, TAU }
  };
})();
