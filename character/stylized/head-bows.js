/* Bows, ribbons and scrunchies. Each is made round its own middle (x across, y up, z out of her hair) at every spot it is worn,
   and its tails find their own way down over her hair. buildBow(d, HH) → { kit }; without a head it is the piece by itself. */
import { TAU, PI, cl, mix, ss, add, sub, mul, dot, cross, len, norm, circle, superE, rrect, star, heart, flower, soften, loft, frames, sweep, tube, plate, slab, box, ball, cyl, ringOf, cone, gem, xf, place, move, aim, curve, Kit, charm, tasselOf, full as F0, canvas } from './gear-lite.js';
import { cloth, bowLoop, knotOf, tailOf, plumb, ruffleRing, petal, bloom, spinZ, tiltX, hairBun } from './head-cloth-lite.js';
// a cushion of an outline, light
const puff = (o, d, k = 0.7) => plate(o, [[k, -d], [1, 0], [k, d]]);

const words = o => Object.entries(o);
export const BOW_MODELS = {
  ribbon:   ['ribbon bow', 'bow', { L: 0.27, W: 0.17, spot: 'left' }],
  satin:    ['long-tail bow', 'bow', { L: 0.23, W: 0.135, tw: 0.06, spot: 'back' }],
  jumbo:    ['jumbo bow', 'bow', { L: 0.44, W: 0.27, spot: 'back' }],
  scrunch:  ['scrunchie', 'scrunchie', { spot: 'back', L: 0.26 }],
  sailor:   ['sailor bow', 'bow', { L: 0.35, W: 0.15, spot: 'back' }],
  pinwheel: ['pinwheel bow', 'bow', { L: 0.25, W: 0.09, spot: 'left' }],
  velvet:   ['droopy bow', 'bow', { L: 0.33, W: 0.15, spot: 'left' }],
  rosette:  ['ribbon rosette', 'bow', { spot: 'left' }],
  scarf:    ['scarf tie', 'scrunchie', { spot: 'left' }],
  butterfly: ['butterfly bow', 'bow', { L: 0.26, W: 0.16, spot: 'left' }],
  curls:    ['curly ribbon bow', 'bow', { L: 0.23, W: 0.062, spot: 'left' }],
  bunny:    ['bunny-ear scrunchie', 'scrunchie', { spot: 'top', L: 0.26 }],
};
export const BOW_PARTS = {
  loops: ['Loops', words({ round: 'Round', point: 'Pointed', square: 'Square', heart: 'Heart', droop: 'Droopy' })],
  stack: ['Layers', words({ one: 'One', two: 'Two', three: 'Three' })],
  knot: ['Middle', words({ plain: 'Knot', wide: 'Wide', gem: 'Gem', pearl: 'Pearl', heart: 'Heart', star: 'Star', flower: 'Flower', button: 'Button', ring: 'Buckle' })],
  tails: ['Tails', words({ none: 'None', short: 'Short', long: 'Long', extra: 'Extra long', double: 'Four' })],
  cut: ['Ends', words({ notch: 'Notch', slant: 'Slant', point: 'Point', round: 'Round', flat: 'Flat' })],
  edge: ['Edge', words({ none: 'Plain', line: 'Border', double: 'Two lines', stitch: 'Stitches', mid: 'Middle line' })],
  petals: ['Loops', words({ six: 'Six', eight: 'Eight', ten: 'Ten' })],
  ruffle: ['Ruffles', words({ soft: 'Soft', full: 'Full', tight: 'Tight' })],
  fin: ['Finish', words({ satin: 'Satin', matt: 'Matt' })],
  spot: ['Spot', words({ auto: 'Best spot', tail: 'Ponytail', left: 'Left', right: 'Right', pair: 'Both', top: 'Top', back: 'Back', low: 'Low back' })],
};
const SP = 'auto tail left right pair top back low', KN = 'plain wide gem pearl heart star flower button ring', B = { loops: 'round point square heart droop', stack: 'one two three', knot: KN, tails: 'short long extra double none', cut: 'notch slant point round flat', edge: 'none line double stitch mid', fin: 'satin matt', spot: SP };
const OPT = {
  ribbon: B, satin: { ...B, tails: 'extra long double short' }, jumbo: { ...B, loops: 'round point heart square' }, sailor: { ...B, loops: 'square point round', stack: 'one two' }, velvet: { ...B, loops: 'droop round heart', stack: 'one two' },
  butterfly: { knot: KN, tails: 'short long none extra', cut: B.cut, edge: B.edge, fin: B.fin, spot: SP }, pinwheel: { petals: 'six eight ten', stack: 'one two', knot: KN, tails: 'none short long', cut: B.cut, edge: B.edge, fin: B.fin, spot: SP },
  rosette: { ruffle: 'soft full tight', stack: 'two one three', knot: KN, tails: 'long short none extra double', cut: B.cut, edge: 'line none double', fin: B.fin, spot: SP }, curls: { petals: 'eight six ten', knot: 'plain gem pearl star heart', tails: 'long extra short none', fin: B.fin, spot: SP },
  scrunch: { ruffle: 'full soft tight', stack: 'one two', knot: 'none plain gem pearl heart star flower', tails: 'none short long', fin: B.fin, spot: 'auto tail pair back top low' }, bunny: { ruffle: 'full soft tight', cut: 'point round slant', edge: B.edge, fin: B.fin, spot: 'auto tail pair back top low' },
  scarf: { tails: 'long extra short', cut: 'point slant round notch', knot: 'plain wide ring', edge: B.edge, fin: B.fin, spot: SP },
};
for (const m of Object.keys(OPT)) OPT[m] = Object.fromEntries(Object.entries(OPT[m]).map(([k, v]) => [k, v.split(' ')]));
BOW_PARTS.knot[1].unshift(['none', 'None']);
export const BOW_OPT = OPT;
export const bowNow = d => { const o = {}; for (const [k, v] of Object.entries(OPT[d.model])) o[k] = d[k] !== undefined && v.includes(d[k]) ? d[k] : v[0]; return o; };
export const bowSliders = m => [...(['scrunch', 'bunny', 'rosette'].includes(m) ? [['sw', m === 'rosette' ? 'Width' : 'Fluff', -30, 40]] : [['sw', 'Loops', -30, 40], ['sh', 'Ribbon width', -35, 45]]), ['tl', 'Tail length', -40, 50]];

// what sits in the middle of a bow
export function centre(P, k, o, r, z, col = 'second', g = 1) {
  if (k === 'none') return; if (k === 'plain' || k === 'wide' || !k) { const w = k === 'wide' ? 1.7 : 1; P(move(knotOf(r * 1.5 * w, r * 2.1, r * 1.5, k === 'wide' ? 4 : 2), [0, 0, z]), col, { g, c: 60 }); return; }
  P(move(knotOf(r * 1.4, r * 2, r * 1.3, 2), [0, 0, z - r * 0.2]), 'main', { g, c: 60 }); const Z = z + r * 0.5, m = q => move(q, [0, 0, Z]);
  if (k === 'gem') { const c = superE(r * 0.95, r * 1.05, 2, 10); P(m(plate(c, [[1.12, -0.03], [1.2, 0], [1.05, 0.028]])), 'metal', { g: 2, l: 0.8 }); P(m(plate(c, [[1, 0.01], [0.98, 0.035], [0.55, 0.08]])), 'gemA', { g: 3, c: 6, l: 0.5 }); }
  if (k === 'pearl') { P(m(plate(circle(r * 0.95, 18), [[1, -0.03], [1.08, 0], [0.92, 0.024]])), 'metal', { g: 2, l: 0.8 }); P(m(move(ball(r * 0.82, r * 0.82, r * 0.75, 16, 10), [0, 0, r * 0.35])), 'pearl', { g: 1, l: 0.8 }); }
  if (k === 'heart') P(m(puff(soften(heart(r * 1.25, 30), 1, 0.2), r * 0.5)), 'metal', { g: 2 }); if (k === 'star') P(m(plate(soften(star(r * 1.55, r * 0.8, 5), 1, 0.05), [[1, -0.03], [1, 0.01], [0.08, r * 0.7]])), 'metal', { g: 2, c: 20 });
  if (k === 'flower') bloom((q, c, e) => P(m(q), c, e), 'blossom', r * 1.75, { a: 'third', b: 'second', c: 'eye', g, lo: true }); if (k === 'button') { P(m(plate(circle(r * 1.05, 22), [[0.94, -0.03], [1, 0], [1, 0.025], [0.88, 0.042], [0.8, 0.028], [0.3, 0.026]])), col, { g: 1 }); for (const [x, y] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) P(m(move(ball(r * 0.13, r * 0.13, 0.012, 7, 4), [x * r * 0.27, y * r * 0.27, 0.03])), 'dark', { l: 0 }); }
  if (k === 'ring') { P(m(tube(rrect(r * 2, r * 2.3, r * 0.4, 3).map(p => [p[0], p[1], 0.02]), 0.022, 8, { loop: true, up: [0, 0, 1] })), 'metal', { g: 2, l: 0.8 }); P(m(move(box(r * 2, 0.026, 0.02, 0.006), [0, 0, 0.034])), 'metal', { g: 2, l: 0.4 }); }
}

export function buildBow(d, HH) {
  const A = HH && HH.lobes, K = new Kit(), S = BOW_MODELS[d.model][2], o = bowNow(d), m = d.model, pc = k => 1 + (d[k] || 0) / 100, base = (d.size || 1) * (A ? A.u : 1), g = o.fin === 'satin' ? 1 : 0, sites = A ? A.sites : [{ F: null, side: 1 }];
  sites.forEach((site, si) => {
    const F = site.F, s = base * (site.k || 1), side = site.side || 1, turn = ((d.fit && d.fit.turn) || 0) * PI / 180 * side, ring = site.ring, lift = 0;
    const T = F ? p => { const c = Math.cos(turn), q = Math.sin(turn), x = (p[0] * c - p[1] * q) * s, y = (p[0] * q + p[1] * c) * s; return add(add(add(F.o, F.x, x), F.y, y), F.n, p[2] * s + F.bend(x, y) * 0.5); } : p => p;
    const put = (q, c, e = {}) => K.add({ ...q, p: q.p }, c, { ...e, ...(q.w ? { group: v => q.w[v] } : {}) }), P = (q, c, e = {}) => put(xf(q, T), c, e), rib = (L, W, u0 = 0) => { const k = Math.min(1 / Math.max(L, 1e-3) * (1 - u0), 100 / (2 * W) / 512); return (u, v) => [u0 + u * L * k, 1 - (v + 1) / 2]; };
    const loop = (q, L, W, at = 'rib', u0 = 0, e = {}) => P({ ...q, uv: (f => q.uv.map(([u, v]) => f(u, v * 2 - 1)))(rib(L * 2, W, u0)) }, { at }, { g, c: 48, ...e });
    // tails: from under the knot, down over her hair
    const tail = (dx, L, W, { at = 'rib2', cut = o.cut, seed = 0, lean = 0.12, z = 0.03, y = -0.02, spread = 0.55, start = 0.32, ripple = 0.022, taper = 0, widen, sw = 1 } = {}) => { L *= pc('tl') * s; W *= s; let way; if (F) { const dir = add(mul(F.y, -1), F.x, dx * spread); way = A.crown.drape(T([dx * 0.03, y, z]), dir, L, { clear: 0.035 + 0.02 * Math.abs(si), lean: dx * lean * (F.flip || 1) }); } else way = plumb([dx * 0.05, y, z], L, dx * (lean + spread * 0.35));
      const q = tailOf(way, { W, cut, seed: seed + d.seed, ripple: ripple * s, start, taper, widen, swing: sw }), f = rib(L, W, 0.02); put({ ...q, uv: q.uv.map(([u, v]) => f(u, v * 2 - 1)) }, { at }, { g, c: 48 }); };
    const tails = (W, { L0 = 0.42, at, y, lean, spread } = {}) => { const k = o.tails; if (!k || k === 'none') return; const L = L0 * { short: 0.8, long: 1.45, extra: 2.3, double: 1.25 }[k]; for (const q of [1, -1]) tail(q, L * (q > 0 ? 1 : 0.93), W, { at, y, lean, spread, seed: q }); if (k === 'double') for (const q of [1, -1]) tail(q, L * 0.72, W * 0.9, { at, y, lean: 0.4, spread: (spread || 0.55) * 1.9, seed: q * 3, z: 0.02 }); };
    const L = (S.L || 0) * pc('sw'), W = (S.W || 0) * pc('sh'), r = 0.052 + W * 0.14;
    // the loops of an ordinary bow, one or more layers
    const bow = ({ l = L, w = W, kind = o.loops, z = 0, ang = 0, at = 'rib', dp = 0.12 + l * 0.12, lift: up = 0.13, sag = kind === 'droop' ? 0.75 : 0, folds = 1, u0 = 0, pf = 0.45 } = {}) => { for (const q of [1, -1]) loop(move(bowLoop(q, { L: l, W: w, D: dp, lift: up, sag, k: kind === 'droop' ? 'round' : kind, folds, knot: r * 0.62, z0: 0.0, turn: ang, puff: pf, seed: d.seed + q }), [0, 0, z + dp * 0.62]), l, w, at, u0); return z + dp; };
    const layers = (one, n = o.stack) => { if (n === 'two' || n === 'three') one(1.24, 0, 'rib2', 0.02); if (n === 'three') one(1.0, 0.5, 'rib3', 0.03); one(1, n === 'three' ? -0.0 : 0, 'rib', n === 'one' ? 0 : 0.05); };
    if (['ribbon', 'satin', 'jumbo', 'velvet', 'sailor'].includes(m)) {
      const flat = m === 'sailor', dp = m === 'jumbo' ? 0.2 : flat ? 0.085 : 0.12 + L * 0.1, sg = m === 'velvet' ? { droop: 0.95, round: 0.55, heart: 0.5 }[o.loops] : undefined;
      tails(S.tw || W * (flat ? 0.62 : 0.55), { L0: m === 'jumbo' ? 0.6 : 0.42, spread: flat ? 0.8 : 0.55, at: o.stack === 'one' ? 'rib' : 'rib2' });
      layers((k, a, at, z) => { for (const q of a ? [1, -1] : [1]) bow({ l: L * k, w: W * (k > 1 ? 1.06 : 1) * (a ? 0.8 : 1), ang: a * q, z: z + (a ? 0.005 : 0), at, dp: dp * (k > 1 ? 0.8 : 1), ...(sg !== undefined ? { sag: sg } : {}), folds: flat ? 0.55 : 1, lift: m === 'velvet' ? 0 : flat ? 0.03 : 0.14, pf: flat ? 0.2 : 0.45 }); }); const Z = dp * 0.9 + (o.stack === 'one' ? 0 : 0.05); centre(P, o.knot, o, r * (m === 'jumbo' ? 1.05 : 1), Z, 'second', g);
    } else if (m === 'butterfly') {
      tails(W * 0.45, { at: 'rib' }); for (const q of [1, -1]) { loop(move(bowLoop(q, { L, W: W * 0.95, D: 0.13, lift: 0.0, turn: 0.42, k: 'heart', knot: r * 0.6, puff: 0.45, seed: 1 }), [0, 0, 0.1]), L, W, 'rib'); loop(move(bowLoop(q, { L: L * 0.74, W: W * 0.72, D: 0.1, lift: 0.0, turn: -0.62, k: 'round', knot: r * 0.6, puff: 0.45, seed: 2 }), [0, 0, 0.06]), L * 0.74, W, 'rib2'); } centre(P, o.knot, o, r, 0.13, 'second', g);
    } else if (m === 'pinwheel' || m === 'curls') {
      const n = { six: 6, eight: 8, ten: 10 }[o.petals], cu = m === 'curls'; if (!cu) tails(W * 0.8, { at: 'rib2' }); const w = W * (cu ? 1 : 1.18) * Math.sqrt(6 / n), lay = (k, off, z, at) => { for (let i = 0; i < n; i++) loop(move(bowLoop(1, { L: L * k, W: w, D: cu ? 0.075 : 0.085, nu: cu ? 14 : 16, nv: cu ? 4 : 8, lift: 0, turn: i / n * TAU + off, k: cu ? 'round' : o.stack === 'one' ? 'point' : 'round', folds: cu ? 0 : 0.6, tol: cu ? 0.02 : 0.018, knot: 0.03, puff: 0.25 }), [0, 0, z]), L * k, w, at); };
      if (cu) { lay(1.05, 0, 0.04, 'rib'); lay(0.82, PI / n, 0.1, 'rib2'); lay(0.55, 0.2, 0.16, 'rib'); const k = o.tails, len0 = { short: 0.45, long: 0.8, extra: 1.25, none: 0 }[k]; if (len0) for (let i = 0; i < 5; i++) { const q = (i - 2) / 2, LL = len0 * (1 - 0.13 * Math.abs(q)) * pc('tl') * s, way = F ? A.crown.drape(T([q * 0.05, -0.02, 0.04]), add(mul(F.y, -1), F.x, q * 0.9), LL, { clear: 0.07, lean: q * 0.2 }) : plumb([q * 0.05, -0.02, 0.04], LL, q * 0.5);
          const N = way.length - 1, turns = LL / s * 6.5, M = Math.round(turns * 5) + 3, c = cloth(M, 1, (u, v) => { const f = u * N, a = Math.min(N - 1, Math.floor(f)), t = f - a, W0 = way[a], W1 = way[a + 1], p = add(mul(W0.o, 1 - t), W1.o, t), nn = norm(add(mul(W0.n, 1 - t), W1.n, t)), tt = W0.t, bb = cross(nn, tt), an = u * turns * TAU + i, R = 0.036 * s * (0.35 + 0.65 * ss(0, 0.15, u)); return add(add(add(p, nn, Math.cos(an) * R), bb, Math.sin(an) * R), tt, v * 0.021 * s); }, 0.011, { w: u => ({ k: ss(0.05, 1, u) ** 1.4 * LL * 1.3, n: way[Math.min(N, Math.round(u * N))].n }) }); put(c, i % 2 ? 'second' : 'main', { g, c: 60, l: 0.6 }); } }
      else { if (o.stack === 'two') lay(1.12, PI / n, 0.05, 'rib2'); lay(1, 0, o.stack === 'two' ? 0.09 : 0.06, 'rib'); } centre(P, o.knot, o, 0.06, cu ? 0.22 : 0.12, 'second', g);
    } else if (m === 'rosette') {
      const R = 0.24 * pc('sw'), n = { soft: 11, full: 16, tight: 22 }[o.ruffle], disc = (R0, z, at, off) => { const N = n * 6; P(cloth(N, 4, (u, v) => { const a = u * TAU, t = (v + 1) / 2, w = Math.sin(a * n + off) * 0.045 * t ** 0.8, q = mix(R0 * 0.18, R0, t); return [Math.cos(a) * q, Math.sin(a) * q, z + w + 0.035 * t]; }, 0.018, { loop: true, uv: (u, v) => [(u * n * 1.0) % 1 * 0.2 + 0.02, 1 - (v + 1) / 2] }), { at }, { g, c: 40, l: 0.8 }); };
      const kk = o.stack === 'one' ? 1 : o.stack === 'two' ? 2 : 3; tails(0.075, { L0: 0.5, at: 'rib2', spread: 0.35, lean: 0.08 }); for (let i = 0; i < kk; i++) disc(R * (1 - i * 0.27), 0.05 + i * 0.055, ['rib', 'rib2', 'rib3'][i], i); if (o.knot === 'plain' || o.knot === 'wide') P(move(plate(circle(R * 0.3, 24), [[1, 0], [1, 0.03], [0.88, 0.05], [0.5, 0.055]]), [0, 0, 0.05 + kk * 0.052]), 'second', { g }); else centre(P, o.knot, o, 0.062, 0.05 + kk * 0.05, 'second', g);
    } else if (m === 'scrunch' || m === 'bunny') {
      const n = { soft: 11, full: 15, tight: 21 }[o.ruffle], deep = { soft: 0.28, full: 0.36, tight: 0.26 }[o.ruffle], fl = pc('sw'), rr = 0.092 * fl * (m === 'bunny' ? 0.85 : 1), R = ring ? ring.r / s : F ? 0.15 : 0.115, Q = ring ? q => xf(q, p => add(add(add(ring.o, ring.x, p[0] * s), ring.y, p[1] * s), ring.t, p[2] * s)) : F ? q => xf(q, p => T(add(p, [0, 0, 0.075]))) : q => tiltX(q, -0.5);
      if (F && !ring) hairBun((q, c, e) => P(q, c, e), 0.2, 0.05);
      const S1 = (RR, r2, c, z, sd) => put(Q(move(ruffleRing(RR + r2 * 0.55, r2, 1.2, n, d.seed + sd, deep), [0, 0, z])), c, { g, c: 52, l: 0.9 }); S1(R, rr, 'main', 0, 0); if (o.stack === 'two') { if (F && !ring) S1(R + rr * 1.15, rr * 0.8, 'second', -0.035, 2); else S1(R, rr * 0.86, 'second', rr * 1.75, 2); }
      if (m === 'bunny') { const up = F ? T : p => add(p, [0, R + rr * 1.35, 0.05]); for (const q of [1, -1]) { const len0 = 0.42 * pc('tl'), w = 0.082, ear = cloth(14, 8, (u, v) => { const y = 0.02 + len0 * u * (o.cut === 'point' ? 1 - 0.0 * v : 1 - 0.1 * v * v), h = w * (0.3 + 0.95 * Math.sin(PI * cl(u * (o.cut === 'point' ? 0.93 : 0.74) + 0.08)) ** 0.9) * (o.cut === 'slant' && u > 0.8 ? 1 - 0.2 * v : 1); return [q * (0.03 + 0.17 * u + 0.05 * u * u) + v * h, y - 0.02 * Math.abs(v), 0.035 + 0.05 * Math.sin(u * 3) + 0.05 * v * v * u]; }, 0.024, { uv: (u, v) => [0.02 + u * 0.55, (v + 1) / 2] }); put({ ...ear, p: ear.p.map(up) }, { at: 'rib' }, { g, c: 48 }); } put({ ...move(knotOf(0.1, 0.11, 0.12, 2), [0, 0.01, 0.04]), p: move(knotOf(0.1, 0.11, 0.12, 2), [0, 0.01, 0.04]).p.map(up) }, 'second', { g, c: 60 }); }
      else { if (F && o.tails !== 'none') tails(0.055, { L0: 0.45, at: 'rib2', lean: 0.3 }); if (o.knot !== 'none') { const PP = F ? P : (q, c, e) => put(move(q, [0, -(R + rr * 0.6), rr + 0.05]), c, e); if (o.knot === 'plain') { for (const q of [1, -1]) { const b = bowLoop(q, { L: 0.17, W: 0.085, D: 0.09, lift: 0.1, knot: 0.03, puff: 0.45 }); PP(move(b, [0, 0, 0.05]), 'second', { g, c: 48 }); } PP(move(knotOf(0.07, 0.09, 0.09, 2), [0, 0, 0.08]), 'second', { g, c: 60 }); } else centre(PP, o.knot, o, 0.07, 0.03, 'second', g); } }
    } else if (m === 'scarf') {
      // a scarf round the tail (or knotted in her hair): a wrapped knot, two short ears and two wide ends
      if (ring) { const N = 40; put(loft(Array.from({ length: N }, (_, i) => { const a = i / N * TAU; return circle(1, 12).map(([x, z]) => { const q = ring.r + s * (0.03 + 0.035 * x * (1 + 0.16 * Math.sin(z * 5 + a * 2))); return add(add(add(ring.o, ring.x, Math.cos(a) * q), ring.y, Math.sin(a) * q), ring.t, z * s * (0.085 + 0.015 * Math.sin(a * 3))); }); }), { loop: true }), 'main', { g, c: 50 }); }
      const LL = { short: 0.5, long: 0.8, extra: 1.25 }[o.tails]; for (const q of [1, -1]) tail(q, LL * (q > 0 ? 1 : 0.86), 0.17 * pc('sh'), { at: 'rib', seed: q, start: 0.22, widen: 0.75, spread: 0.7, lean: 0.16, ripple: 0.034 }); for (const q of [1, -1]) { const w = 0.1 * pc('sh'), l = 0.21 * pc('sw'); P(cloth(10, 8, (u, v) => { const h = w * (0.3 + 1.0 * Math.sin(PI * cl(u * 0.9 + 0.06)) ** 0.8); return [q * (0.02 + l * u), 0.02 + 0.15 * u + v * h, 0.05 + 0.05 * Math.sin(u * 3.1) + 0.03 * Math.cos(v * 6) * (1 - u)]; }, 0.024, { uv: (u, v) => [0.05 + u * 0.28, (v + 1) / 2] }), { at: 'rib' }, { g, c: 48 }); } centre(P, o.knot, o, 0.068, 0.06, 'main', g);
    }
    if (d.charm && F !== undefined) charm({ add: (q, c, e) => P(q, c, e) }, d.charm, q => move(q, [0, -0.05, 0.16]), 0.22, { l: 0.8 });
  });
  return { kit: K };
}
