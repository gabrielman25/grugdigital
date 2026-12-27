/* Glasses, shades and goggles, built on the head they are for (gear-fit.js) with the shapes of gear-kit.js.
   build(d, H) → { kit, lens, press, up }: kit is the solid piece, lens the see-through part, press what lies on her hair.
   Everything is in the head's space: studs at head size 1.
   Few triangles (December 2026): a rim keeps the points that bend it, and its stones, rivets, inner line, vents and notches
   are drawn on it (canvas() in gear-lite.js). */
import { TAU, PI, cl, mix, ss, add, sub, mul, dot, cross, len, norm, lerp, circle, superE, rrect, poly, star, heart, flower, ccw, soften, offset2, normals2, scale2, loft, frames, sweep, tube, plate, slab, box, ball, cyl, ringOf, cone, gem, xf, place, move, mirror, lay, flip, aim, curve, Kit, full as F0, canvas, mainPoints, skin, thin, only } from './gear-lite.js';
import { FRONT, taut, around } from './gear-fit.js';

/* ---------- the models ----------
   lens: the outline of her left lens around its own middle (the nose is at -x), in studs on a head 1.2 wide */
const topOf = (o, f) => o.map(([x, y]) => [x, f(x, y)]);
const LENS = {
  round: () => circle(0.215, 32),
  biground: () => circle(0.25, 34, 0.24),
  panto: () => superE(0.225, 0.2, 2.5, 32).map(([x, y]) => [x * (1 + 0.12 * y / 0.2), y > 0 ? y * 0.92 : y]),
  square: () => superE(0.235, 0.175, 5, 32).map(([x, y]) => [x * (1 + 0.06 * y / 0.17), y]),
  soft: () => superE(0.24, 0.19, 3.4, 32).map(([x, y]) => [x * (1 + 0.07 * y / 0.17), y + 0.03 * x]),
  cat: () => superE(0.225, 0.155, 2.5, 40).map(([x, y]) => { const t = Math.atan2(y / 0.155, x / 0.225), g = Math.exp(-(((t - 0.72) / 0.42) ** 2)); return [x + 0.07 * g, (y > 0 ? y * 0.9 : y) + 0.1 * g + 0.06 * x]; }),
  aviator: () => superE(0.24, 0.2, 2.7, 36).map(([x, y]) => [x + (y < 0 ? 0.05 * -y / 0.2 : 0) + (x < 0 && y < 0 ? 0.07 * y / -0.2 * -x / 0.24 : 0), y > 0 ? y * 0.72 + 0.02 * x : y * 1.08]),
  hex: () => poly([0, 1, 2, 3, 4, 5].map(i => [0.245 * Math.cos(i * TAU / 6), 0.22 * Math.sin(i * TAU / 6)]), 0.06),
  oval: () => circle(0.2, 30, 0.105),
  slim: () => superE(0.24, 0.1, 3.2, 32).map(([x, y]) => [x, y + 0.12 * x]),
  heart: () => heart(0.255, 40).map(([x, y]) => [x, y * 0.98]),
  star: () => poly(soften(star(0.3, 0.165, 5), 1, 0.08), 0.06).map(([x, y]) => [x, y - 0.01]),
  flower: () => flower(0.255, 5, 0.22, 40),
  butterfly: () => superE(0.255, 0.21, 2.6, 36).map(([x, y]) => [x + 0.03 * y / 0.2, y * (0.8 + 0.32 * ss(-0.2, 0.22, x)) + 0.03 * ss(0, 0.25, x)]),
  pixel: () => { const s = 0.058, q = (a, b) => [a * s, b * s]; return poly([q(4, 2), q(-4, 2), q(-4, 0), q(-3, 0), q(-3, -1), q(-2, -1), q(-2, -2), q(2, -2), q(2, -1), q(3, -1), q(3, 0), q(4, 0)], 0.06); },
  slot: () => superE(0.245, 0.185, 4.5, 32),
  half: () => superE(0.225, 0.165, 2.8, 32).map(([x, y]) => [x * (1 + 0.08 * y / 0.17), y]),
};
// the outlines any plain pair of glasses can wear
export const LENS_NAMES = ['round', 'panto', 'square', 'soft', 'cat', 'hex', 'half', 'oval', 'aviator', 'heart', 'star', 'flower', 'butterfly', 'biground'];
// name, kind, lens outline, and how the frame is made
export const EYE_MODELS = {
  thick:    ['chunky glasses', 'clear', { o: 'square', t: 0.058, d: 0.085, bridge: 'saddle', rivet: 1 }],
  round:    ['round glasses', 'clear', { o: 'round', t: 0.04, d: 0.05, bridge: 'arch', wire: 1, metal: 1 }],
  cat:      ['cat-eye glasses', 'clear', { o: 'cat', t: 0.05, d: 0.075, bridge: 'saddle', gems: 1 }],
  browline: ['browline glasses', 'clear', { o: 'half', t: 0.03, d: 0.045, bridge: 'arch', brow: 1, metal: 1 }],
  hex:      ['hexagon glasses', 'clear', { o: 'hex', t: 0.042, d: 0.055, bridge: 'arch', metal: 1 }],
  big:      ['big round glasses', 'clear', { o: 'biground', t: 0.052, d: 0.075, bridge: 'saddle' }],
  shade:    ['shades', 'shades', { o: 'soft', t: 0.058, d: 0.085, bridge: 'saddle', rivet: 1 }],
  aviator:  ['aviators', 'shades', { o: 'aviator', t: 0.03, d: 0.045, bridge: 'double', metal: 1 }],
  heart:    ['heart shades', 'shades', { o: 'heart', t: 0.056, d: 0.08, bridge: 'saddle' }],
  star:     ['star shades', 'shades', { o: 'star', t: 0.05, d: 0.08, bridge: 'saddle' }],
  flower:   ['flower shades', 'shades', { o: 'flower', t: 0.056, d: 0.08, bridge: 'saddle' }],
  catshade: ['cat-eye shades', 'shades', { o: 'cat', t: 0.056, d: 0.08, bridge: 'saddle', gems: 1 }],
  butterfly:['butterfly shades', 'shades', { o: 'butterfly', t: 0.052, d: 0.08, bridge: 'saddle' }],
  oval:     ['tiny oval shades', 'shades', { o: 'oval', t: 0.034, d: 0.05, bridge: 'arch', metal: 1, low: 0.05 }],
  shutter:  ['shutter shades', 'shades', { o: 'slot', t: 0.05, d: 0.075, bridge: 'saddle', slats: 4 }],
  pixel:    ['pixel shades', 'shades', { o: 'pixel', t: 0.03, d: 0.075, bridge: 'bar', flatlens: 1 }],
  visor:    ['sport visor', 'shades', { shield: 1, t: 0.04, d: 0.06 }],
  ski:      ['ski goggles', 'goggles', { goggle: 'ski' }],
  moto:     ['dirt bike goggles', 'goggles', { goggle: 'moto' }],
  pilot:    ['pilot goggles', 'goggles', { goggle: 'pilot' }],
  steam:    ['steampunk goggles', 'goggles', { goggle: 'steam' }],
  swim:     ['swim goggles', 'goggles', { goggle: 'swim' }],
  weld:     ['welding goggles', 'goggles', { goggle: 'weld' }],
};

const chamfer = (a0, a1, b0, b1) => [[a1, b0], [a1, b1], [a0, b1], [a0, b0]], soft5 = (a0, a1, b0, b1, r) => { const q = Math.min(r, (a1 - a0) / 2.05, (b1 - b0) / 2.05); return [[a1, b0], [a1, b1 - q], [a1 - q, b1], [a0, b1], [a0, b0]]; };
// which points of an outline matter once it bends with her face (z(x, y): how far forward it is there)
const bends = (o, z, tol) => mainPoints(o.map(([x, y]) => [x, y, z(x, y)]), tol, true);
const short = P => { const c = curve(P, 6); return [0, 2, 4, 6].map(i => c[i]); };
const inked = (x, L) => { x.fillStyle = '#1f1a17'; for (const q of L) x.fillRect(...q); };
// a rim: the section (outward, forward) carried round an outline
const rim = (o, sec, I = o.map((_, i) => i), L = skin, lim = 1.5) => { const n = normals2(o, lim); return L(I.map(i => [o[i], i]).map(([q, i]) => sec.map(([a, b]) => [q[0] + n[i][0] * a, q[1] + n[i][1] * a, b])), { loop: true }); };
// the glass: rings from the edge to the middle, a little domed, flat on the picture `at`
function glass(o, z, dome, R = 2) {
  const p = [], uv = [], f = [], n = o.length, xs = o.map(q => q[0]), ys = o.map(q => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const put = (x, y, k) => { p.push([x, y, z + dome * (1 - k * k)]); uv.push([(x - x0) / (x1 - x0), 1 - (y - y0) / (y1 - y0)]); };
  for (let r = 0; r < R; r++) for (const q of o) { const k = 1 - r / R; put(cx + (q[0] - cx) * k, cy + (q[1] - cy) * k, k); } put(cx, cy, 0);
  for (let r = 0; r < R - 1; r++) for (let i = 0; i < n; i++) { const a = r * n + i, b = r * n + (i + 1) % n, c = a + n, d = b + n; f.push(a, b, d, a, d, c); } const m = p.length - 1; for (let i = 0; i < n; i++) f.push((R - 1) * n + i, (R - 1) * n + (i + 1) % n, m);
  return { p, uv, f };
}

export function buildEyewear(d, H) {
  const K = new Kit(), G = new Kit(), S = EYE_MODELS[d.model][2], out = { kit: K, lens: G, press: [], up: !!d.up };
  if (S.goggle) return goggles(d, H, S, out);
  const u = cl(H.half / 0.6, 0.8, 1.35), front = H.map(FRONT, false), E = H.eye, yE = E.y - (S.low || 0), k = u * (d.size || 1);
  // how far forward the frame sits: a shallow curve that clears her face everywhere behind the rims
  const c = 0.42 / u, lean = 0.05, ZF = (x, y) => Z0 - c * x * x + lean * (y - E.y); let Z0 = 0;
  const seat = (pts, gap) => { let z = -9; for (const [x, y] of pts) { const s = front.at(x, y, -9); if (s > -5) z = Math.max(z, s + gap + c * x * x - lean * (y - E.y)); } Z0 = z; };
  const wrap = s => xf(s, p => [p[0], p[1], p[2] + ZF(p[0], p[1])]);
  if (S.shield) shield(); else pair();
  return out;

  function pair() {
    const so = d.shape || S.o, mt = !!(d.metalFrame || S.brow), kx = k * (1 + (d.lw || 0) / 100), ky = k * (1 + (d.lh || 0) / 100), o = ccw(LENS[so]()).map(q => [q[0] * kx, q[1] * ky]), lo = Math.min(...o.map(q => q[0])), hi = Math.max(...o.map(q => q[0]));
    const own = !S.metal || S.brow || d.metalFrame, t = (own ? (d.metalFrame && !S.metal ? Math.min(S.t, 0.036) : S.t) : Math.max(S.t, 0.046)) * mix(1, u, 0.6) * (1 + (d.thick || 0) / 100), dp = own ? (d.metalFrame && !S.metal ? 0.05 : S.d) : Math.max(S.d, 0.07), gapN = d.gap || 0.07, cx = Math.max(E.x + (so === 'aviator' ? 0.01 : 0), -lo + t + gapN / 2), O = o.map(q => [q[0] + cx, q[1] + yE]);
    seat([...O, ...offset2(O, t)], 0.045 + dp / 2);
    const f = d.metalFrame ? 'metal' : 'main', gl = d.metalFrame ? 2 : 1;
    // the front of the frame: one picture for left and right, with all that lies on it
    const top0 = Math.max(...O.map(q => q[1])) + t, bot0 = Math.min(...O.map(q => q[1])) - t, wF = hi - lo + 2 * t + 0.06, hF = top0 - bot0 + 0.03, cyF = (top0 + bot0) / 2, FR = S.brow ? null : canvas({ w: wF, h: hF, cx: cx + (lo + hi) / 2 + 0.01, cy: cyF, px: Math.min(270, 175 / wF), back: 0, base: d.half && !d.metalFrame ? (x, w, h, dd, T, col) => { x.fillStyle = col('main'); x.fillRect(0, 0, w, h); x.fillStyle = col('second'); const y = (cyF + hF / 2 - yE + 0.02 * k) / hF * h; x.fillRect(0, y, w, h); } : f, names: d.half && !d.metalFrame ? ['rim'] : [f] });
    const IO = bends(O, x => -c * x * x, 0.0055 * k), onF = (q, cell, e) => { if (FR) FR.print(q, cell, e); else K.both(wrap(q), cell, e); };
    // the rim: rounded outside, a step inside that holds the glass
    if (S.brow) {   // a heavy brow over a thin wire
      K.both(wrap(rim(O, chamfer(-0.006, t * 0.8, -dp / 2, dp / 2, 0.012), IO)), 'metal', { g: 2, l: 0.7 });
      const nn = normals2(O), idx = O.map((q, i) => i).filter(i => nn[i][1] > 0.12).sort((a, b) => O[a][0] - O[b][0]), path = idx.map(i => O[i]);
      const w = path.map((q, i) => { const e = i / (path.length - 1); return 0.016 + 0.05 * ss(0, 0.2, e) * (0.7 + 0.3 * ss(0.4, 1, e)); });
      const s = skin(mainPoints(path.map((q, i) => [q[0] + nn[idx[i]][0] * w[i], q[1] + nn[idx[i]][1] * w[i], -c * q[0] * q[0]]), 0.007).map(i => { const q = path[i], n = nn[idx[i]], h = w[i] * k; return soft5(-0.012, h, -dp * 0.75, dp * 0.85, 0.02).map(([a, b]) => [q[0] + n[0] * a, q[1] + n[1] * a, b]); }));
      K.both(wrap(s), 'main', { g: 1 });
    } else K.both(wrap(FR.lay(rim(O, d.metalFrame ? [[t * 0.5, -dp * 0.52], [t * 1.03, 0], [t * 0.5, dp * 0.52], [-0.006, 0]] : soft5(-0.006, t, -dp / 2, dp / 2, 0.02), IO))), FR.cell, { g: gl, c: 34 });
    // the front edge of a thick frame carries a thin inner ring in a second colour
    if (d.inlay && !S.brow && !d.metalFrame) FR.print(rim(O, [[0.014, dp * 0.55], [0.014, dp * 0.6], [-0.02, dp * 0.6], [-0.02, dp * 0.55]], undefined, F0.loft && ((R, o) => F0.loft(R, o))), 'second', { g: 0, l: 0.35, flat: 1 });
    // slats instead of glass
    const inner0 = offset2(O, -0.004), inner = S.slats ? inner0 : IO.map(i => inner0[i]);
    if (S.slats) { const y0 = Math.min(...inner.map(q => q[1])), y1 = Math.max(...inner.map(q => q[1])); for (let i = 0; i < S.slats; i++) { const y = mix(y0, y1, (i + 1) / (S.slats + 1)), at = inner.map((q, j) => [q, inner[(j + 1) % inner.length]]).filter(([a, b]) => (a[1] - y) * (b[1] - y) <= 0 && a[1] !== b[1]).map(([a, b]) => mix(a[0], b[0], (y - a[1]) / (b[1] - a[1]))), xa = Math.min(...at) - 0.01, xb = Math.max(...at) + 0.01;
        K.both(wrap(sweep(frames(Array.from({ length: 3 }, (_, j) => [mix(xa, xb, j / 2), y, 0]), [0, 1, 0]), chamfer(-0.02, 0.02, -0.022, 0.022, 0.007))), 'main', { g: 1, l: 0.45 }); } }
    else { const L = glass(inner, dp * 0.02, S.flatlens ? 0 : 0.022); for (const s of [L, xf(L, p => [p[0] - 2 * cx, p[1], p[2]])]) {   // both show the glint on the same side
        const r = s === L ? s : { p: mirror({ ...L, f: L.f }).p, uv: L.uv.map(([a, b]) => [1 - a, b]), f: flip(L).f }; G.add(wrap(r), { at: 'lens' }); } }
    // the bridge
    const xi = Math.min(...O.map(q => q[0])) - t * 0.6, yb = (so === 'pixel' ? 0.075 : { cat: 0.035, aviator: 0.06, heart: 0.06, star: 0.05, oval: 0.015 }[so] ?? 0.045) * ky + yE, seg = (y, h, up, fwd, w, cell, g) => { const X = xAt(y) - t * 0.45, P = Array.from({ length: h > 0.05 ? 5 : 5 }, (_, i) => { const e = i / 4 * 2 - 1; return [e * X, y + up * (1 - e * e), fwd * (1 - e * e)]; }); K.add(wrap(sweep(frames(P, [0, 1, 0]), chamfer(-h / 2, h / 2, -w / 2, w / 2, Math.min(h, w) * 0.36))), cell, { g }); };
    function xAt(y) { let b = 1e9; O.forEach((q, i) => { const r = O[(i + 1) % O.length]; if ((q[1] - y) * (r[1] - y) <= 0 && q[1] !== r[1]) b = Math.min(b, mix(q[0], r[0], (y - q[1]) / (r[1] - q[1]))); }); return b > 1e8 ? xi + t : b; }
    const met = mt ? ['metal', 2] : ['main', 1];
    if (S.bridge === 'saddle') seg(yb, t * 1.35, 0.022, 0.012, dp * 0.92, ...met); else if (S.bridge === 'arch') seg(yb, 0.034, 0.045, 0.02, 0.036, 'metal', 2); else if (S.bridge === 'bar') seg(yb, 0.06, 0, 0, dp * 0.9, ...met);
    else { seg(yb + 0.075 * k, 0.03, 0.006, 0.012, 0.034, 'metal', 2); seg(yb - 0.02 * k, 0.026, 0.03, 0.01, 0.03, 'metal', 2); if (d.browpad) K.add(wrap(sweep(frames(Array.from({ length: 3 }, (_, i) => [mix(-0.13, 0.13, i / 2) * k, yb + 0.082 * k, 0.004]), [0, 1, 0]), chamfer(-0.026, 0.026, -0.03, 0.03, 0.02))), 'second', { g: 1, l: 0.8 }); }
    // nose pads on their little arms
    { const y = yE - 0.045 * k, x = Math.max(0.045, xAt(y) - t * 0.55), zf = ZF(x, y), zs = front.at(x * 0.8, y, zf - 0.06), z = Math.min(zf - dp * 0.55, zs + 0.028); K.both(aim(ball(0.021, 0.036, 0.014, 10, 6), [x * 0.88, y - 0.01, z], [-0.75, 0.1, 0.66]), 'pad', { l: 0.5 }); if (mt) K.both(tube(curve([[xAt(y) - t * 0.4, y + 0.045, zf - dp * 0.3], [x * 0.95, y + 0.035, (zf + z) / 2 - 0.012], [x * 0.9, y, z + 0.008]], 5), 0.008, 5), 'metal', { g: 2, l: 0.4 }); }
    // ends, hinges and arms
    const yh = yE + ({ aviator: 0.09, cat: 0.17, catshade: 0.17, heart: 0.09, star: 0.08, oval: 0.03, hex: 0.02, flower: 0.06, pixel: 0.085, butterfly: 0.13, slot: 0.1, half: 0.12, slim: 0.05 }[so] ?? 0.085) * ky;
    let xo = -9; O.forEach((q, i) => { const r = O[(i + 1) % O.length]; if ((q[1] - yh) * (r[1] - yh) <= 0 && q[1] !== r[1]) xo = Math.max(xo, mix(q[0], r[0], (yh - q[1]) / (r[1] - q[1]))); }); if (xo < 0) xo = Math.max(...O.map(q => q[0]));
    arms(xo + t * 0.4, yh, dp, mt);
    // trims
    if (S.rivet && d.rivets && !d.metalFrame) for (const y of [0.022, -0.022]) onF(move((FR ? F0 : { ball }).ball(0.015, 0.015, 0.009, 14, 8), [xo + t * 0.6, yh + y, dp * 0.5]), 'metal', { g: 2, l: 0.45 });
    if (d.gems && (S.gems || d.deco === 'gems')) { const top = O.map((q, i) => [q, i]).filter(([q]) => q[0] > cx + 0.06 * k && q[1] > yE + 0.02).sort((a, b) => b[0][0] + b[0][1] * 0.3 - a[0][0] - a[0][1] * 0.3).slice(0, 7).filter((_, i) => i % 2 === 0), nn = normals2(O); top.forEach(([q, i], j) => onF((move((FR ? F0 : { gem }).gem(circle(0.024 - j * 0.002, 8), 0.03), [q[0] + nn[i][0] * t * 0.5, q[1] + nn[i][1] * t * 0.5, dp * 0.5 + 0.004])), j % 2 ? 'gemB' : 'gemA', { g: 3, l: 0.4, c: 10 })); }
    out.box = [cx, yE, hi - lo];
  }

  // the arms: round the corner of the frame, through a hinge, back along the side of her head and down behind the ear
  function arms(xo, yh, dp, metal) {
    const thin = metal && !d.thickArms, h0 = thin ? 0.036 : 0.075, h1 = thin ? 0.03 : 0.05, w = thin ? 0.028 : 0.04;
    for (const sg of [1, -1]) {
      const side = H.side(sg, false), E1 = sg > 0 ? H.ear.L : H.ear.R, zE = E1[2] - 0.02, yT = H.hasEars ? Math.max(yh, E1[1] + 0.14) : yh, zf = ZF(xo, yh), at = (y, z) => side.at(-sg * z, y, H.half - 0.1);
      const xh = Math.max(xo + 0.05, Math.min(at(yh, 0.1) + 0.05, xo + 0.1)), P = [[xo - 0.012, yh, zf], [xh - 0.03, yh, zf - 0.004], [xh - 0.006, yh, zf - 0.03], [xh, yh, zf - 0.075]], zs = zf - 0.075;
      let grow = xh; for (let i = 1; i <= 8; i++) { const e = i / 8, z = mix(zs, zE, e), y = mix(yh, yT, e); grow = Math.max(mix(xh, grow, 0.9), at(y, z) + 0.034 + w / 2); P.push([mix(grow, Math.max(grow, at(y, z) + 0.034 + w / 2), e), y, z]); }
      const last = P[P.length - 1]; for (const [dy, dz] of [[-0.02, -0.07], [-0.07, -0.125], [-0.14, -0.155]]) { const y = last[1] + dy, z = last[2] + dz; P.push([Math.min(last[0], Math.max(at(y, z), at(y, z + 0.03)) + 0.03 + w / 2), y, z]); }
      const path = curve(P, 30), F = frames(path, [0, 1, 0]), n = F.length, cut = F.findIndex(q => q.o[2] < zf - 0.1), tip = F.findIndex(q => q.o[2] < zE + 0.09);
      const sec = i => { const e = i / (n - 1), h = mix(h0, h1, ss(0, 0.5, e)) * (i > n - 3 ? 0.8 : 1); return chamfer(-h / 2, h / 2, -w / 2, w / 2, Math.min(0.012, w * 0.36)); }, S1 = q => sg > 0 ? q : { ...q, p: q.p.map(p => [-p[0], p[1], p[2]]), f: flip(q).f };
      const pick = (a, b, grow = 0) => { const I = [...new Set([0, ...mainPoints(F.slice(a, b).map(q => q.o), 0.006), Math.min(b - a - 1, Math.max(1, n - 3 - a))])].sort((x, y) => x - y); return S1(lay(sweep(I.map(i => F[i + a]), k => sec(I[k] + a).map(([x, y]) => [x + Math.sign(x) * grow, y + Math.sign(y) * grow])), (p, uv, j) => [I[Math.floor(j / 4)] / (b - a - 1), (j % 4) / 4])); };
      const arm = thin ? ['metal', 2] : ['arm', 1];
      K.add(pick(0, cut + 1), thin ? 'metal' : d.metalFrame ? 'metal' : 'main', { g: thin || d.metalFrame ? 2 : 1 }); K.add(pick(cut, tip + 1, -0.002), !thin && d.stripe ? { at: 'arm' } : arm[0], { g: arm[1] }); K.add(pick(tip, n, thin ? 0.008 : -0.001), 'tip', { g: 1 });
      // the hinge: a barrel with a screw on the inside, and its band on the outside
      const q = F[cut], Q = p => sg > 0 ? p : [-p[0], p[1], p[2]], b = place(tube([[0, 0, -h0 * 0.46], [0, 0, h0 * 0.46]], 0.017, 3), add(q.o, q.b, (dot(q.b, [1, 0, 0]) > 0 ? -1 : 1) * (w / 2 + 0.006)), q.b, q.t, q.a); K.add(S1(b), 'metal', { g: 2, l: 0.5 }); void Q;
      K.add(S1(sweep([F[cut], F[cut]].map((r, i) => ({ ...r, o: add(q.o, q.t, (i - 0.5) * 0.028) })), chamfer(-h0 / 2 - 0.006, h0 / 2 + 0.006, -w / 2 - 0.006, w / 2 + 0.006, 0.01))), 'metal', { g: 2, l: 0.6 });
      if (!thin && d.plaque) { const i = Math.min(tip - 3, cut + 4), r = F[i], sx = dot(r.b, [1, 0, 0]) > 0 ? 1 : -1; K.add(S1(place(plate(d.plaque === 'bar' ? rrect(0.09, 0.03, 0.012, 1) : circle(0.025, 8), [[1, 0], [0.9, 0.012]], { back: false, tol: 0.001 }), add(r.o, r.b, sx * (w / 2 - 0.002)), r.t, r.a, mul(r.b, sx))), 'metal', { g: 2, l: 0.5 }); }
    }
  }

  // one curved glass over both eyes
  function shield() {
    const A = 0.55 * u, B = 0.17 * k, n = 44, o = superE(A, B, 3.6, n).map(([x, y]) => [x, y + yE + 0.03 + (y < 0 ? 0.11 * k * Math.exp(-((x / (0.1 * u)) ** 2)) : 0) + (y < 0 ? 0.05 * (x / A) ** 2 : 0)]);
    const c2 = 0.66 / u; let z0 = -9; for (const [x, y] of o) { const s = front.at(x, y, -9); if (s > -5) z0 = Math.max(z0, s + 0.075 + c2 * x * x); } const W = s => xf(s, p => [p[0], p[1], p[2] + z0 - c2 * p[0] * p[0] + 0.03 * (p[1] - yE)]); Z0 = z0;
    const N = normals2(o), top = o.map((q, i) => i).filter(i => N[i][1] > 0.25).sort((a, b) => o[a][0] - o[b][0]);
    // the glass bends with her face: rows across, fine enough to curve
    G.add(W(shell(o, 0, 10, 1)), { at: 'lens' }); const Io = bends(o, x => -c2 * x * x, 0.007); K.add(W(rim(o, chamfer(-0.004, 0.012, -0.016, 0.016), Io)), 'dark', { g: 1, l: 0.5 });
    const yT = Math.max(...o.map(q => q[1])), BR = canvas({ w: 2 * A + 0.1, h: 0.3, cy: yT - 0.05, px: 150, base: 'main', back: 0 });
    K.add(W(BR.lay(skin(mainPoints(top.map(i => [o[i][0], o[i][1], -c2 * o[i][0] * o[i][0]]), 0.007).map(j => { const i = top[j], e = j / (top.length - 1), h = 0.03 + 0.035 * Math.sin(PI * cl(e, 0.02, 0.98)); return soft5(-0.014, h, -0.034, 0.034, 0.014).map(([a, b]) => [o[i][0] + N[i][0] * a, o[i][1] + N[i][1] * a, b]); })))), BR.cell, { g: 1, c: 34 });
    for (const x of [-0.3, 0, 0.3]) BR.print(place(F0.box(0.1, 0.018, 0.02, 0.004), [x * u, yT + 0.026, 0.03]), 'second', { l: 0.3, flat: 1 });
    K.both(W(aim(ball(0.022, 0.045, 0.016, 10, 6), [0.052, yE - 0.03, -0.035], [-0.7, 0, 0.7])), 'pad', { l: 0.5 });
    const save = ZF(0, 0); void save; const xo = A - 0.02, yh = yE + 0.05 * k; const zc = z0 - c2 * xo * xo; Z0 = zc + c * (xo) ** 2; d.thickArms = 1; arms(xo, yh, 0.06, false); out.box = [0, yE, A * 2];
  }
}
// a glass filled in rows, so it can bend
export function shell(o, z, M = 10, R = 2) {
  const ys = o.map(q => q[1]), xs = o.map(q => q[0]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), p = [], uv = [], f = [];
  for (let i = 0; i <= M; i++) { const x = mix(x0 + 1e-4, x1 - 1e-4, 0.5 - Math.cos(i / M * PI) * 0.42 - (i / M < 0.5 ? 1 : -1) * 0.08 * Math.abs(1 - 2 * i / M)), at = []; o.forEach((a, j) => { const b = o[(j + 1) % o.length]; if ((a[0] - x) * (b[0] - x) <= 0 && a[0] !== b[0]) at.push(mix(a[1], b[1], (x - a[0]) / (b[0] - a[0]))); }); const lo = Math.min(...at), hi = Math.max(...at); for (let j = 0; j <= R; j++) { const y = mix(lo, hi, j / R); p.push([x, y, z]); uv.push([(x - x0) / (x1 - x0), 1 - (y - y0) / (y1 - y0)]); } }
  for (let i = 0; i < M; i++) for (let j = 0; j < R; j++) { const a = i * (R + 1) + j, b = a + R + 1; f.push(a, b, b + 1, a, b + 1, a + 1); } return { p, uv, f };
}

// ---------- goggles: padded to her face (or pushed up onto her hair), with a strap all the way round ----------
function goggles(d, H, S, out) {
  const K = out.kit, G = out.lens, E = H.eye, u = cl(H.half / 0.6, 0.8, 1.35), kind = S.goggle, up = out.up;
  // the frame they are built in: straight ahead at her eyes, or tipped back over the hair
  const phi = up ? 0.98 : 0, cy = up ? E.y - 0.02 : 0, F = up ? { o: [0, cy, 0], x: [1, 0, 0], y: [0, Math.cos(phi), -Math.sin(phi)], z: [0, Math.sin(phi), Math.cos(phi)] } : FRONT, yE = up ? 0 : E.y + 0.01;
  const map = up ? { at: (x, y, q) => { const a = H.map(F, true).at(x, y, q), b = H.map(F, false).at(x, y, -9); return b > -5 ? Math.min(a, b + 0.17) : a; } } : H.map(F, false), put = s => up ? place(s, F.o, F.x, F.y, F.z) : s, toHead = p => add(add(add(F.o, F.x, p[0]), F.y, p[1]), F.z, p[2]);
  const surf = (x, y, r = 0.05) => { let z = -9; for (const [a, b] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) z = Math.max(z, map.at(x + a, y + b, -9)); return z; };
  const strapW = (d.strapW || 0.17) * mix(1, u, 0.5) * (1 + (d.sb || 0) / 100); let anchor;   // where the strap starts on her left: [x, y, z] in the frame
  // pads follow the head, but never deeper than a curve that a face mask could bend to
  const bend = 0.78 / u, zc = map.at(0, yE, 0.6), back = (x, y) => Math.max(surf(x, y) - 0.012, zc - 1.25 * bend * x * x - 0.12);
  if (kind === 'ski' || kind === 'moto') {
    const A = 0.555 * u, B = (kind === 'ski' ? 0.245 : 0.225) * u, n = 52, notch = up ? 0.08 : 0.12, o = superE(A, B, kind === 'ski' ? 2.9 : 3.4, n).map(([x, y]) => [x, y + yE + 0.015 + (y < 0 ? notch * u * Math.exp(-((x / (0.13 * u)) ** 2)) : 0)]), N = normals2(o);
    let z0 = -9; for (const [x, y] of offset2(o, -0.02)) z0 = Math.max(z0, back(x, y) + bend * x * x); const base = x => z0 - bend * x * x, I = bends(o, x => -bend * x * x, 0.009), all = (off, f) => o.map((q, i) => { const x = q[0] + N[i][0] * off, y = q[1] + N[i][1] * off; return [x, y, f(x, y)]; }), ring = (off, f) => { const A = all(off, f); return I.map(i => A[i]); };
    const pad = (off, e) => ring(off, (x, y) => { const b = Math.min(back(x, y), base(x) + 0.01); return mix(b, base(x) + 0.075, e); }), at = (off, z) => ring(off, x => base(x) + z);
    // soft foam, then the shell, then the glass sunk in it
    K.add(put(loft([pad(-0.07, 0.02), pad(0.004, 0), pad(0.014, 0.5), pad(0.006, 1)], { loop: true })), 'pad', { c: 70 });
    const D = kind === 'ski' ? 0.17 : 0.15, FR = canvas({ w: 2 * A + 0.1, h: 2 * B + 0.14, cy: yE + 0.015, px: 165, back: 0, base: d.half ? (x, w, h, dd, T, col) => { x.fillStyle = col('main'); x.fillRect(0, 0, w, h); x.fillStyle = col('second'); x.fillRect(0, h * 0.52, w, h); } : 'main', names: [d.half ? 'rim' : 'main'] }), all2 = (off, z) => all(off, x => base(x) + z);
    FR.print(F0.loft([all2(-0.038, D - 0.012), all2(-0.038, D + 0.006), all2(-0.07, D + 0.006), all2(-0.07, D - 0.012)], { loop: true }), 'second', { l: 0.4, flat: 1 });
    K.add(put(FR.lay(loft([at(0.012, 0.066), at(0.026, 0.085), at(0.026, D - 0.026), at(0.0, D + 0.002), at(-0.056, D + 0.002), at(-0.056, 0.09)], { loop: true }))), FR.cell, { g: 1, c: 60 });
    const oi = offset2(o, -0.054); G.add(put(xf(shell(oi, 0), p => [p[0], p[1], p[2] + base(p[0]) + D - 0.012 + 0.018 * (1 - ((p[1] - yE) / B) ** 2)])), { at: 'lens' });
    // vents along the top and bottom of the shell
    const vent = { p: [[-0.036, 0, -0.018], [0.036, 0, -0.018], [0.036, 0, 0.018], [-0.036, 0, 0.018]], uv: [[0, 0], [1, 0], [1, 1], [0, 1]], f: [0, 2, 1, 0, 3, 2, 0, 1, 2, 0, 2, 3] };   // flat dark slits on it, seen from both sides
    for (const yy of [1, -1]) for (const x of [-0.27, -0.16, 0.16, 0.27]) { let y = yE; o.forEach((q, i) => { if (Math.abs(q[0] - x * u) < 0.05 && q[1] * yy > (y - 1e-6) * yy) y = q[1]; }); K.add(put(move(vent, [x * u, y + yy * 0.0295, base(x * u) + D * 0.62])), 'dark', { l: 0.4 }); }
    if (kind === 'moto') { // a nose guard and tear-off posts
      const y0 = yE - B + notch * u; K.add(put(loft([[-0.12, 0.05], [-0.05, 0.02], [0, 0.0], [0.05, 0.02], [0.12, 0.05]].map(([x]) => [[x * 1.0, y0 + 0.03, base(x) + D - 0.03], [x, y0 + 0.012, base(x) + D + 0.03], [x * 0.75, y0 - 0.1, base(x) + D + 0.012], [x * 0.75, y0 - 0.1, base(x) + D - 0.012]].map(p => [p[0] * u, p[1], p[2]])))), 'second', { g: 1 });
      K.both(put(move(cyl(0.022, 0.03, 10, 0.006), [A - 0.075, yE + 0.02, base(A - 0.075) + D + 0.012])), 'metal', { g: 2, l: 0.5 }); }
    // outriggers: where the strap hooks on
    const xa = A + 0.012, za = base(A) + 0.075, y = yE + 0.01; K.both(put(sweep(frames(short([[xa - 0.06, y, za + 0.03], [xa + 0.012, y, za + 0.012], [xa + 0.05, y, za - 0.07]]), [0, 1, 0]), i => chamfer(-0.085 + i * 0.002, 0.085 - i * 0.002, -0.022, 0.022, 0.012))), 'second', { g: 1 }); anchor = [xa + 0.045, y, za - 0.06];
    out.box = [0, yE, A * 2];
  } else {
    // two cups, each padded to its own patch of face
    const steam = kind === 'steam', weld = kind === 'weld', swim = kind === 'swim', R = (swim ? 0.185 : weld ? 0.205 : 0.2) * u, cx = Math.max(E.x, R + (swim ? 0.035 : 0.055)), n = 28, o = (swim ? superE(R * 1.12, R * 0.8, 2.6, n).map(([x, y]) => [x + 0.02 * y, y + 0.1 * x]) : kind === 'pilot' ? superE(R * 1.12, R * 0.94, 2.5, n).map(([x, y]) => [x + (x < 0 && y < 0 ? 0.05 * (y / R) * (x / R) : 0), y]) : circle(R, n)).map(q => [q[0] + cx, q[1] + yE]), N = normals2(o);
    const slope = 0.52, zb = Math.max(...offset2(o, -0.03).map(([x, y]) => back(x, y) + slope * (x - cx))), base = x => zb - slope * (x - cx), I = mainPoints(o, 0.0085 * u, true), all = (off, f) => o.map((q, i) => { const x = q[0] + N[i][0] * off, y = q[1] + N[i][1] * off; return [x, y, f(x, y)]; }), ring = (off, f) => { const A = all(off, f); return I.map(i => A[i]); }, at = (off, z) => ring(off, x => base(x) + z), face = off => ring(off, (x, y) => Math.min(back(x, y), base(x)));
    const m2 = s => K.both(put(s[0]), s[1], s[2]);
    if (swim) { K.both(put(loft([face(-0.03), face(0.032), at(0.034, 0.024), at(0.0, 0.045)], { loop: true })), 'pad', { g: 1, c: 70 });
      K.both(put(loft([at(0.014, 0.03), at(0.016, 0.078), at(-0.004, 0.095), at(-0.03, 0.095), at(-0.03, 0.05)], { loop: true })), 'main', { g: 1, c: 60 }); lens(0.082, -0.02); }
    else {
      // a rolled leather cushion with stitches, a turned metal cup, a screwed ring
      K.both(put(loft([face(-0.045), face(0.034), ring(0.052, (x, y) => mix(Math.min(back(x, y), base(x)), base(x) + 0.05, 0.5)), at(0.004, 0.066)], { loop: true })), 'pad', { c: 75 });
      // the turned metal cup; the notches of a welder's are drawn round it
      const PR = (() => { let L = 0; const q = o.map((p, i) => { const l = L; L += Math.hypot(o[(i + 1) % n][0] - p[0], o[(i + 1) % n][1] - p[1]); return l; }); return q.map(v => v / L); })(), wall = canvas({ w: TAU * R, h: 0.05, px: 75, base: 'cup', back: 0 }), side = weld ? wall.cell : 'cup'; if (weld) wall.draw((x, col, dd, T) => { const W = TAU * R, c = col('cup'), m = n / 2; for (let i = 0; i < m; i++) { inked(x, [[(i + 0.08) / m * W, 0.004, W / m * 0.44, 0.042]]); x.fillStyle = T.tint(c, 0.3); x.fillRect((i + 0.16) / m * W, 0.009, W / m * 0.28, 0.032); } });
      const strip = (L, cell, e) => { const q = skin(L.map(([a, z]) => at(a, z)), { a: false, b: false }), m = I.length, p = [], uv = [], f = []; L.forEach(([a, z], j) => { const A = at(a, z); for (let i = 0; i <= m; i++) { p.push(A[i % m]); uv.push([i === m ? 1 : PR[I[i]], j / (L.length - 1), 0]); } }); void q; for (let j = 0; j < L.length - 1; j++) for (let i = 0; i < m; i++) { const a = j * (m + 1) + i, b = a + 1, g = a + m + 1; f.push(a, b, g + 1, a, g + 1, g); } K.both(put({ p, uv, f }), cell, e); };
      strip([[0.004, 0.055], [0.012, 0.118]], 'cup', { g: d.cupMetal ? 2 : 1, c: 60 }); strip([[0.031, 0.124], [weld ? 0.036 : 0.031, 0.17]], side, { g: d.cupMetal ? 2 : 1, c: 60 }); K.both(put(only(loft([[0.012, 0.118], [0.031, 0.124], [0.031, 0.17], [-0.028, 0.18]].map(([a, z]) => at(a, z)), { loop: true }), nn => nn[2] < -0.8 || nn[2] > 0.5)), 'cup', { g: d.cupMetal ? 2 : 1, c: 60 });
      // the screwed ring that holds the glass, its screws drawn
      const RG = canvas({ w: 2 * R * 1.12 + 0.1, h: 2 * R + 0.08, cx, cy: yE, px: 175, base: 'metal', back: 0 }); if (!weld) for (let i = 0; i < n; i += 4) RG.print(move(F0.ball(0.015, 0.015, 0.009, 12, 8), [o[i][0] + N[i][0] * -0.001, o[i][1] + N[i][1] * -0.001, 0.2]), 'second', { g: 0, l: 0.25, flat: 1 });
      K.both(put(RG.lay(loft([[0.02, 0.174], [0.014, 0.198], [-0.017, 0.198], [-0.024, 0.174]].map(([a, z]) => at(a, z)), { loop: true }))), RG.cell, { g: 2, l: 0.6, c: 40 }); lens(0.172, -0.012);
      if (steam) { // a side pipe with a cap, and a second glass on an arm over one eye
        K.both(put(aim(cyl(0.034, 0.07, 12, 0.008), [cx + R * 0.55, yE + R + 0.03, base(cx + R * 0.5) + 0.095], [0.5, 0.85, 0])), 'metal', { g: 2, l: 0.7 }); K.both(put(aim(cyl(0.024, 0.05, 10, 0.006), [cx + R * 0.72, yE + R + 0.068, base(cx + R * 0.5) + 0.095], [0.5, 0.85, 0])), 'second', { g: 1, l: 0.6 });
        const s2 = d.side || 1, rx = R * 0.55, c2 = [cx + R * 0.34, yE + R * 0.42, base(cx) + 0.25], flipS = q => s2 > 0 ? q : mirror(q); K.add(put(flipS(place(ringOf(rx, 0.019, 12, 4), c2, [1, 0, -0.35], [0, 1, 0], [0.33, 0, 1]))), 'metal', { g: 2, l: 0.7 }); K.add(put(flipS(tube(curve([[c2[0] + rx * 0.9, c2[1] + 0.01, c2[2] - 0.04], [cx + R + 0.05, yE + R * 0.35, base(cx + R) + 0.17], [cx + R + 0.035, yE + 0.1, base(cx + R) + 0.1]], 6), 0.012, 6))), 'metal', { g: 2, l: 0.5 });
        const L2 = glass(circle(rx - 0.008, 12), 0, 0.02, 1); G.add(put(flipS(place(L2, c2, norm([1, 0, -0.35]), [0, 1, 0], norm([0.33, 0, 1])))), { at: 'lens2' }); }
      if (weld) K.both(put(aim(cyl(0.05, 0.03, 12, 0.008), [cx + R + 0.016, yE, base(cx + R) + 0.09], [1, 0, 0.1])), 'dark', { l: 0.6 });
    }
    // the bridge between the cups
    { const x = cx - R - (swim ? -0.01 : 0.012), z = base(cx - R) + (swim ? 0.06 : 0.095), P = Array.from({ length: 3 }, (_, i) => { const e = i - 1; return [e * (x + 0.035), yE + 0.012 * (1 - e * e) + (swim ? 0.01 : 0.02), z + 0.012 * (1 - e * e)]; }); K.add(put(sweep(frames(P, [0, 1, 0]), chamfer(swim ? -0.017 : -0.034, swim ? 0.017 : 0.034, -0.016, 0.016, 0.01))), swim ? 'main' : 'strapC', { g: swim ? 1 : 0 }); if (!swim) for (const s of [1, -1]) K.add(put(move(ball(0.016, 0.016, 0.01, 8, 4), [s * (x - 0.012), yE + 0.02, z + 0.024])), 'metal', { g: 2, l: 0.4 }); }
    const xa = cx + R + (swim ? 0.015 : 0.02), za = base(cx + R) + (swim ? 0.045 : 0.07); K.both(put(sweep(frames(short([[xa - 0.04, yE, za + 0.01], [xa + 0.02, yE, za - 0.005], [xa + 0.05, yE, za - 0.06]]), [0, 1, 0]), chamfer(-0.055, 0.055, -0.017, 0.017, 0.01))), swim ? 'main' : 'metal', { g: swim ? 1 : 2, l: 0.8 }); anchor = [xa + 0.045, yE, za - 0.05]; out.box = [cx, yE, R * 2]; void m2;
    function lens(z, off) { const oi0 = offset2(o, off), oi = I.map(i => oi0[i]), L = glass(oi, 0, swim ? 0.03 : 0.028, 2), W = s => xf(s, p => [p[0], p[1], p[2] + base(p[0]) + z]); const A = W(L); G.add(put(A), { at: 'lens' }); const M = mirror(A); G.add(put({ p: M.p, uv: L.uv.map(([a, b]) => [1 - a, b]), f: M.f }), { at: 'lens' }); }
  }
  if (up) out.press.push({ kind: 'under', F, a: 0.36 * u, b: 0.25 * u, at: (x, y) => map.at(x, y, 9) });   // spikes and buns give way
  strap(H, K, out, toHead(anchor), d, strapW, up); return out;
}
// a strap from her left side round the back to her right, lying on her hair
export function strap(H, K, out, A, d, w, up) {
  const yb = up ? H.eye.y - 0.06 : A[1] + 0.03, M = [0, A[1], A[2]], B = [0, yb, H.back - 0.1], e2 = norm(sub(M, B)), c = lerp(B, M, 0.5), th = 0.03, n = [0, e2[2], -e2[1]];
  // measured at three heights across its width, so it lies flat on whatever slope her head has there
  const lay3 = [-1, 0, 1].map(k => { const o = add(c, n, k * w / 3), a = taut(H.loop(o, e2, w / 6, true)), b = taut(H.loop(o, e2, w / 6, false)); return a.map((r, i) => Math.min(r, b[i] + 0.17) + 0.002); }), slope = lay3[0].map((r, i) => cl((lay3[2][i] - r) / (w * 2 / 3), -0.8, 0.8)), R = lay3[1].map((r, i) => Math.max(r, (lay3[0][i] + lay3[2][i]) / 2));
  const da = sub(A, c), a0 = Math.atan2(da[0], dot(da, e2)), r0 = Math.hypot(da[0], dot(da, e2)), P = [], N = 40, ease = i => ss(0, 0.13, Math.min(i, N - i) / N);
  for (let i = 0; i <= N; i++) { const a = mix(a0, TAU - a0, i / N), k = ease(i), r = mix(r0, around(R, a) + th / 2, k), rad = add(mul([1, 0, 0], Math.sin(a)), e2, Math.cos(a)); P.push({ a, r, k: around(slope, a) * k, rad, o: add(c, rad, r) }); }
  const F = P.map((q, i) => { const t = norm(sub(P[Math.min(N, i + 1)].o, P[Math.max(0, i - 1)].o)), b0 = norm(add(n, q.rad, q.k)), a1 = norm(cross(b0, t)), a = dot(a1, q.rad) < 0 ? mul(a1, -1) : a1; return { o: q.o, t, a, b: b0 }; });
  const twin = d.model === 'swim';
  for (const s of twin ? [1, -1] : [0]) { const hw = twin ? w * 0.17 : w / 2, FF = F.map((q, i) => { const e = Math.min(i, N - i) / N, sp = twin ? s * w * 0.62 * ss(0.05, 0.45, e) + s * w * 0.18 : 0, ex = twin ? 0 : 0; return { ...q, o: add(add(q.o, q.b, sp), q.a, ex) }; }); const I = [...new Set([...mainPoints(FF.map(q => add(q.o, q.b, hw)), 0.008), ...mainPoints(FF.map(q => add(q.o, q.b, -hw)), 0.008)])].sort((a, b) => a - b); K.add(lay(sweep(I.map(i => FF[i]), [[th / 2, hw], [-th / 2, hw], [-th / 2, -hw], [th / 2, -hw]]), (p, uv, j) => [I[Math.floor(j / 4)] / N, [0, 0, 1, 1][j % 4]]), twin ? 'strapC' : { at: 'strap' }, { c: 30 }); }
  if (!twin) { // the slider that makes it longer: a frame with a bar, on both sides
    for (const i of [6, N - 6]) { const q = F[i], o = add(q.o, q.a, th / 2 + 0.01), hx = 0.045, hy = w / 2 + 0.018; K.add(place(tube([...rrect(hx * 2, hy * 2, 0.018, 1)].map(p => [p[0], p[1], 0]), 0.014, 3, { loop: true, up: [0, 0, 1] }), o, q.t, q.b, q.a), 'metal', { g: 2, l: 0.6 }); K.add(place(box(0.02, hy * 2, 0.022, 0.006), add(o, q.a, 0.004), q.t, q.b, q.a), 'metal', { g: 2, l: 0.5 }); } }
  const bare = taut(H.loop(c, e2, w / 2, false));
  // her hair gives way to the strap as it really runs
  const at = (k, f) => { const a = k / R.length * TAU, q = cl((a - a0) / (TAU - 2 * a0)) * N, i = Math.min(N - 1, Math.floor(q)); return mix(P[i][f], P[i + 1][f], q - i); };
  out.press.push({ kind: 'loop', c, e2, n, half: w / 2, R: Array.from(R, (_, k) => Math.max(at(k, 'r') - th / 2, bare[k] + 0.05)), S: Array.from(R, (_, k) => at(k, 'k')), from: a0, to: TAU - a0 });
}
