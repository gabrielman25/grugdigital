// Ores and natural gemstones: a rock with a mineral running through it. The mineral shows twice, as a zone painted and cut into the rock itself
// (seams, veins, bands, patches) and as grains with exact flat faces (blocks, cubes, nuggets, crystals) that stand rooted in that zone.
import { Rng } from '../core/rng.js';
import { clamp, fbm, gnoise, smooth, facet, F } from './noise.js';
import { meshes, bank, inside } from './gems.js';
import { MINERALS } from './minerals.js';
import { grid, slab, nets, clean } from './mesher.js';
const { max, min, sin, cos, abs, sqrt, hypot: hyp, PI, round: rnd } = Math;
const unit = v => { const l = hyp(...v) || 1; return v.map(x => x / l); }, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const mad = (o, d, t) => [o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t], frame = d => { const u = unit(cross(d, abs(d[1]) > .95 ? [1, 0, 0] : [0, 1, 0])); return [u, cross(d, u)]; };
const ball = r => { const y = r.range(-1, 1), a = r.range(0, 2 * PI), q = sqrt(1 - y * y); return [cos(a) * q, y, sin(a) * q]; };
export const ORE_FORMS = ['boulder', 'outcrop', 'split', 'slab', 'steps'];

/* The rock. Unlike the crystal beds it is as tall as the piece, because here the rock is the main thing */
const HOST = {
  boulder(r, W, D, H) { const L = [{ r: [W * .78, H * .74, D * .78], at: [r.range(-.12, .12) * W, H * .27, r.range(-.1, .1) * D], turn: r.range(0, 3), tilt: r.range(-.16, .16) }]; for (let i = 0, n = r.int(2, 3), a0 = r.range(0, 6); i < n; i++) { const a = a0 + i * 2.2 + r.range(-.3, .3), k = r.range(.3, .5); L.push({ r: [W * k, H * k * r.range(.8, 1.15), D * k], at: [cos(a) * W * .6, H * k * .22, sin(a) * D * .6], turn: r.range(0, 3), tilt: r.range(-.3, .3) }); } return L; },
  outcrop(r, W, D, H) { const L = [], m = r.int(3, 4), tl = r.range(.16, .4) * (r.chance(.5) ? 1 : -1), tn = r.range(-.4, .4); for (let i = 0; i < m; i++) { const u = i / (m - 1) * 2 - 1, k = i === (m >> 1) ? 1 : r.range(.55, .85), rx = W / m * 1.8 * r.range(.9, 1.1); L.push({ r: [rx, H * k * .84, D * r.range(.62, .86)], at: [u * (W - rx), H * k * .17, r.range(-.12, .12) * D], turn: tn + r.range(-.25, .25), tilt: tl + r.range(-.08, .08) }); } return L; },
  split(r, W, D, H) { const a = r.range(-.4, .4), c = cos(a), s = sin(a), L = [-1, 1].map((q, i) => ({ r: [W * .44, H * (i ? r.range(.62, .74) : .8), D * r.range(.74, .9)], at: [q * W * .47 * c, H * .2, -q * W * .47 * s], turn: a + r.range(-.12, .12), tilt: -q * r.range(.12, .26) })); L.push({ r: [W * .5, H * .4, D * .72], at: [0, 0, 0], turn: a, tilt: 0 }); return L; },
  slab(r, W, D, H) { const t = r.range(0, 6), L = [{ r: [W * .74, H * .8, D * .6], at: [0, H * .19, -D * .08], turn: r.range(-.35, .35), tilt: r.range(-.18, .18) }]; for (let i = 0; i < 4; i++) { const a = t + i * 1.7, k = r.range(.26, .46); L.push({ r: [W * k, H * k * .9, D * k * 1.1], at: [cos(a) * W * .56, H * .03, sin(a) * D * .52], turn: r.range(0, 3), tilt: r.range(-.35, .35) }); } return L; },
  // one round boulder, for a hollow to be opened in
  egg(r, W, D, H) { const L = [{ r: [W * .8, H * .62, D * .8], at: [0, H * .36, 0], turn: 0, tilt: 0 }]; for (let i = 0; i < 3; i++) { const a = r.range(0, 6), k = r.range(.24, .4); L.push({ r: [W * k, H * k * .8, D * k], at: [cos(a) * W * .64, H * .02, sin(a) * D * .64], turn: r.range(0, 3), tilt: r.range(-.3, .3) }); } return L; },
  steps(r, W, D, H) { const b = r.range(0, 6), c = cos(b), s = sin(b), L = []; for (let i = 0; i < 3; i++) { const k = 1 - i * .24; L.push({ r: [W * .88 * k, H * .27, D * .86 * k], at: [-c * i * .12 * W, H * (.1 + i * .3), -s * i * .12 * D], turn: r.range(-.35, .35), tilt: r.range(-.07, .07), flat: 1 }); } return L; },
};

/* Where the mineral lies. Every field gives metres to the zone's edge, below 0 inside, and cross: which way it runs */
const FIELD = {
  // flat beds, one thick and one or two thin, all leaning the same way
  seam(r, H, k, o) { const a = r.range(0, 6), t = r.range(...(o.lean || [.16, .42])), n = [cos(a) * sin(t), cos(t), sin(a) * sin(t)], sd = r.u32() & 0xffff, L = [[H * r.range(.36, .46), H * (.085 + .075 * k)], [H * r.range(.74, .84), H * (.03 + .05 * k)]]; if (k > .35) L.push([H * r.range(.08, .14), H * (.02 + .05 * k)]);
    const f = (x, y, z) => { const q = x * n[0] + y * n[1] + z * n[2] + fbm(x, y, z, .8, 2, sd) * .12; let d = 9; for (const [c, w] of L) d = min(d, abs(q - c) - w * (1 + .5 * gnoise(x * 1.3, c, z * 1.3, sd + 1))); return d; }; f.n = n; return f; },
  // steep cracks that filled up, pinching and swelling, with thin side branches
  vein(r, H, k, o) { const sd = r.u32() & 0xffff, a0 = r.range(0, PI), V = [], m = k > .6 ? 3 : 2; for (let i = 0; i < m; i++) { const a = a0 + i * PI / m + r.range(-.25, .25), t = r.range(.25, .75) * (r.chance(.5) ? 1 : -1); V.push([unit([cos(a), t, sin(a)]), r.range(-.1, .1) + H * .4 * t, (.05 + .075 * k) * (i ? .8 : 1.15) * (o.wide || 1)]); }
    const f = (x, y, z) => { const u = fbm(x, y, z, 1.1, 3, sd) * .34, b = 1 + .85 * gnoise(x * 1.7, y * 1.7, z * 1.7, sd + 3); let d = 9; for (const [n, c, w] of V) d = min(d, abs(x * n[0] + y * n[1] + z * n[2] - c + u) - w * b); const e = abs(gnoise(x * 1.5 + 9, y * 1.5, z * 1.5, sd + 7)) * .5; return min(d, max(e - .018 - .012 * k, d - .3)); }; f.n = V[0][0]; return f; },
  // round patches spread over the rock
  patch(r, H, k, o, W, D, spots) { const sd = r.u32() & 0xffff, P = spots(rnd(4 + 5 * k)).map((q, i) => [...q, H * (.12 + .11 * k) * (i ? r.range(.6, 1) : 1.25) * (o.wide || 1)]); const f = (x, y, z) => { const b = fbm(x, y, z, 3.4, 3, sd) * .22; let d = 9; for (const [a, c, e, w] of P) d = min(d, hyp(x - a, y - c, z - e) - w); return d + b; }; f.n = [0, 1, 0]; return f; },
};
FIELD.scatter = FIELD.patch;
// a hollow with an open side. Metres to its wall, below 0 inside
function hollow(r, b, k) { const a = r.range(-.5, .9), t = r.range(.25, .6), d = [sin(a) * cos(t), sin(t), cos(a) * cos(t)], q = .6 + .1 * k, R = b.r.map(v => v * q), c = b.at.map((v, i) => v + d[i] * b.r[i] * .52 + (i === 1 ? b.r[1] * .14 : 0)), m = min(...R), sd = r.u32() & 255, f = (x, y, z) => (hyp((x - c[0]) / R[0], (y - c[1]) / R[1], (z - c[2]) / R[2]) - 1 + fbm(x, y, z, 2.2, 2, sd) * .16) * m; f.c = c; f.d = d; return f; }
FIELD.geode = (r, H, k, o, W, D, spots, egg) => { const f = (x, y, z) => abs(egg(x, y, z) - .07) - .075; f.n = [0, 1, 0]; return f; };

/* Grains as flat faces round their middle: [normal, distance]. d points out of the rock, s is half their size. few: a plainer one for PlayStation 1 */
const ring = (n, u, v, d, t, lift, R, r, j = 0) => Array.from({ length: n }, (_, i) => { const a = t + (i + (j ? r.range(-j, j) : 0)) / n * 2 * PI, m = unit([0, 1, 2].map(k => u[k] * cos(a) + v[k] * sin(a) + d[k] * lift)); return [m, R]; });
const random3 = r => { const d = ball(r), [u, v] = frame(d), a = r.range(0, 6), c = cos(a), s = sin(a), x = u.map((q, k) => q * c + v[k] * s); return [x, cross(d, x), d]; };
const box = (A, h) => A.flatMap((n, i) => [[n, h[i]], [n.map(q => -q), h[i]]]);
export const GRAINS = {
  // broken coal: a slab along its bed with corners knocked off
  block(r, d, s, bed) { const [u, v] = frame(bed), a = r.range(0, 6), x = unit([0, 1, 2].map(k => u[k] * cos(a) + v[k] * sin(a) + bed[k] * r.range(-.16, .16))), z = unit(cross(x, bed)), P = box([x, unit(cross(z, x)), z], [s * r.range(.85, 1.3), s * r.range(.55, .85), s * r.range(.85, 1.3)]); for (let i = 0; i < 4; i++) { const q = unit(ball(r).map((t, k) => t + d[k] * .7)); P.push([q, s * r.range(.82, 1.05)]); } return P; },
  cube(r, d, s) { const [x, y, z] = random3(r); return box([x, y, z], [s * .8, s * r.range(.72, .84), s * .8]); },
  octa(r, d, s) { const A = random3(r), P = []; for (let i = 0; i < 8; i++) { const n = unit([0, 1, 2].map(k => A[0][k] * (i & 1 ? 1 : -1) + A[1][k] * (i & 2 ? 1 : -1) + A[2][k] * (i & 4 ? 1 : -1))); P.push([n, s * .62 * r.range(.96, 1.05)]); } return P; },
  dodeca(r, d, s) { const A = random3(r), P = []; for (const [i, j] of [[0, 1], [1, 2], [2, 0]]) for (const a of [1, -1]) for (const b of [1, -1]) P.push([unit([0, 1, 2].map(k => A[i][k] * a + A[j][k] * b)), s * .84 * r.range(.97, 1.04)]); return P; },
  // a rounded lump. few faces in PlayStation 1, many up close
  lump(r, d, s, bed, few, o) { const n = few ? 11 : 34, P = [], t = r.range(0, 6), A = random3(r), k = [1, r.range(.7, .92), r.range(.85, 1)], b = o.knob || .06; for (let i = 0; i < n; i++) { const y = 1 - (i + .5) / n * 2, q = sqrt(1 - y * y), a = t + i * 2.39996, m = [cos(a) * q, y, sin(a) * q], w = hyp(m[0] * k[0], m[1] * k[1], m[2] * k[2]), N = [0, 1, 2].map(j => A[0][j] * m[0] + A[1][j] * m[1] + A[2][j] * m[2]); P.push([N, s * w * (few ? .93 : .97) * (1 + b * gnoise(m[0] * 2.2, m[1] * 2.2 + t, m[2] * 2.2, 5))]); } return P; },
  // ruby: a stout six-sided crystal with a flat top, three corners cut
  stub(r, d, s) { const [u, v] = frame(d), t = r.range(0, 6), h = s * r.range(.75, 1.1); return [...ring(6, u, v, d, t, 0, s * .8, r, .08).map(([n, w]) => [n, w * r.range(.88, 1.08)]), [d, h], ...ring(3, u, v, d, t + PI / 6 * (r.chance(.5) ? 1 : 3), 1.25, (h * 1.25 + s * .8) / hyp(1.25, 1) * .93, r)]; },
  // emerald: a long six-sided column with a flat end and a thin bevel
  column(r, d, s) { const [u, v] = frame(d), t = r.range(0, 6), h = s * r.range(1.75, 2.7), R = s * .72, a = ring(6, u, v, d, t, 0, R, r, .03).map(([n, w]) => [n, w * r.range(.92, 1.06)]); return [...a, [d, h], ...ring(6, u, v, d, t, .9, (h * .9 + R) / hyp(.9, 1) * .955, r).filter((_, i) => i % 2 === 0)]; },
  // sapphire: a barrel that narrows to both ends
  barrel(r, d, s) { const [u, v] = frame(d), t = r.range(0, 6), h = s * r.range(1.4, 1.9); return [...ring(6, u, v, d, t, .3, s * .84, r, .04), ...ring(6, u, v, d, t, -.12, s * .84, r, .04), [d, h]]; },
  point(r, d, s, bed, few) { const [u, v] = frame(d), t = r.range(0, 6), h = s * r.range(1.7, 2.6), R = s * .7; return [...ring(6, u, v, d, t, 0, R, r, .05).map(([n, w]) => [n, w * r.range(.9, 1.06)]), ...ring(6, u, v, d, t, .75, h * .75 / hyp(.75, 1), r).map(([n, w], i) => [n, w * (few ? 1 : i % 2 ? 1.05 : .97)])]; },
  // topaz: a four-sided column with a roof for a tip
  wedge(r, d, s) { const [u, v] = frame(d), a = r.range(0, 3), c = cos(a), q = sin(a), x = u.map((e, k) => e * c + v[k] * q), y = cross(d, x), h = s * r.range(1.4, 2.1), P = []; for (const i of [1, -1]) for (const j of [1, -1]) P.push([unit([0, 1, 2].map(k => x[k] * i + y[k] * j * .62)), s * .62]); for (const i of [1, -1]) P.push([unit([0, 1, 2].map(k => y[k] * i * .9 + d[k])), h / hyp(.9, 1)], [unit([0, 1, 2].map(k => x[k] * i * 1.1 + d[k])), h * 1.12 / hyp(1.1, 1)]); return P; },
  // sulfur: two steep four-sided pyramids foot to foot, points cut
  pyramid(r, d, s) { const [u, v] = frame(d), t = r.range(0, 6), w = r.range(.62, .8); return [...ring(4, u, v, d, t, w, s * .72, r, .05), ...ring(4, u, v, d, t, -w, s * .72, r), [d, s * r.range(.8, 1.05)]]; },
  plate(r, d, s) { const [u, v] = frame(d), a = r.range(0, 6), x = unit([0, 1, 2].map(k => u[k] * cos(a) + v[k] * sin(a) + d[k] * r.range(-.2, .2))), y = unit(cross(d, x)), z = cross(x, y); return box([x, y, z], [s * .2, s * .95, s * .95]); },
  spike(r, d, s) { const [u, v] = frame(d), h = s * r.range(1.4, 2.2); return [...ring(4, u, v, d, r.range(0, 6), .16, s * .42, r, .1), [d, h * .8]]; },
};
const ROUND = { lump: 1 };

/* p: settings, r: random numbers, S: how the rock is cut, stones: turns a list of blocks into a rock */
export function ores(p, r, S, stones) {
  { const o = S; S = { ...o, reach: o.reach * .7 + .02, cut: (x, y, z) => o.cut(x, y, z) * .62 }; } // rocks this small would be eaten away by cliff-sized cuts
  const M = MINERALS[p.mineral] || MINERALS.coal, k = p.rich ?? .5, way = S.turn?.n[0] < 0 ? -1 : 1, spot = () => way * r.range(5, 40), W = p.width / 2, D = p.depth / 2, H = p.height, form = M.habit === 'geode' ? 'egg' : HOST[p.form] ? p.form : r.pick(M.forms || ORE_FORMS);
  const list = [...HOST[form](r, W * .95, D * .95, H), { r: [W * .86, H * .3, D * .86], at: [0, -H * .06, 0], turn: 0, tilt: 0 }].map(s => ({ ...s, seed: spot() })), egg = M.habit === 'geode' ? hollow(r, list[0], k) : null, full = stones(list, S), base = egg ? { ...full, f: (x, y, z) => max(full.f(x, y, z), -egg(x, y, z)), bound: (x, y, z) => max(full.bound(x, y, z), -egg(x, y, z)) } : full, f0 = base.f, mined = !!p.mined;
  // where a line from inside the rock comes out for good
  const leave = (f, a, d, far = max(W, D, H) * 1.7) => { let t = far; for (; t > 0; t -= .06) if (f(...mad(a, d, t)) < 0) break; if (t <= 0) return -1; for (let s = .06; s > .004; s /= 2) if (f(...mad(a, d, t + s)) < 0) t += s; return t; };
  // the way the big shape faces, whatever small faces it has
  const facing = q => { const e = .09, b = base.bound; return unit([0, 1, 2].map(i => { const a = q.slice(), c = q.slice(); a[i] += e; c[i] -= e; return b(...a) - b(...c); })); };
  const out = (lo = .12) => { for (let i = 0; i < 30; i++) { const a = [r.range(-.45, .45) * W, H * r.range(.12, .5), r.range(-.45, .45) * D]; if (f0(...a) > -.05) continue; const d = ball(r); d[1] = d[1] * .75 + .12; const t = leave(f0, a, unit(d)); if (t < 0) continue; const q = mad(a, unit(d), t); if (q[1] > H * lo) return q; } return [0, H * .5, 0]; };
  const spots = n => { const L = []; for (let i = 0; i < n * 12 && L.length < n; i++) { const q = out(.18), g = H * .42 * (1 - i / n / 14); if (L.every(b => hyp(q[0] - b[0], q[1] - b[1], q[2] - b[2]) > g)) L.push(q); } return L; };
  const zone = FIELD[M.habit](r, H, k, M, W, D, spots, egg), cut = M.cut || (() => 0), sd = r.u32() & 0xffff;
  const f1 = (x, y, z) => { const v = f0(x, y, z); if (v > .5 || v < -.5) return v; const q = zone(x, y, z); return q > .06 ? v : v + smooth(.03, -.03, q) * cut(x, y, z, sd, q); };

  // grains: a few big ones well apart, then smaller ones crowding round each
  const G = [], few = [], size = H * .135 * (p.grain ?? 1) * (M.size || 1), kinds = Array.isArray(M.grain) ? M.grain : [M.grain], soil0 = .15 + H * .03;
  const make = (E, n, s, kind, tilt, aim) => {
    const free = M.free ?? .45, d = unit((aim || n.map((v, i) => v + (i === 1 ? (M.up ?? .3) : 0))).map(v => v + r.range(-tilt, tilt))), sink = s * (M.sink ?? .35), mid = mad(E, d, -sink), foot = s * free + .07, o = mad(mid, d, -foot); if (dot(d, n) < .3) return null;
    const rs = r.u32(), P = [0, 1].map(q => GRAINS[kind](new Rng(rs), d, s, zone.n, q, M).map(([m, w]) => [m, w + dot(m, d) * foot])), end = [d.map(v => -v), 0]; for (const q of P) q.push(end);
    let len = 0; for (const [m, w] of P[0]) if (dot(m, d) > .3) len = max(len, w); const c = { o, d, len: max(.05, len - foot - sink), sink: foot + sink, foot, mid, R: s, id: rs, kind, crisp: !ROUND[kind], P: P[0] };
    // its root lies in the rock and what shows is off the floor
    const [u, v] = frame(d), wide = s * (M.waist ?? .8); if (f1(...o) > -.05) return null; for (let j = 0; j < 6; j++) { const a = j * PI / 3, w = [0, 1, 2].map(i => (u[i] * cos(a) + v[i] * sin(a)) * wide); if (f1(...o.map((x, i) => x + w[i] * .85)) > -.02) return null; for (const t of [.35, .7, 1]) if (mad(o, d, (c.len + c.sink) * t)[1] + w[1] < soil0) return null; }
    return [c, { ...c, P: P[1] }];
  };
  const near = (q, s, g) => G.every(b => hyp(...q.map((v, i) => v - b.E[i])) > (b.R + s) * g), put = (E, s, kind, tilt, g, aim) => { if (E[1] < soil0 + s * .5 || !near(E, s, g)) return null; const c = make(E, egg ? unit(egg.c.map((v, i) => v - E[i])) : facing(E), s, kind, tilt, aim); if (!c) return null; c[0].E = E; G.push(c[0]); few.push(c[1]); return c[0]; };
  if (egg) { for (let i = 0; i < 900 && G.length < M.big; i++) { let d = ball(r); if (dot(d, egg.d) > .35) continue; let t = 0; while (t < 3 && f0(...mad(egg.c, d, t)) > 0) t += .02; const E = mad(egg.c, d, t); if (t >= 3 || full.f(...E) > -.07) continue; put(E, size * (i < 120 ? r.range(.85, 1.2) : i < 400 ? r.range(.6, .85) : r.range(.4, .6)), kinds[0], .16, .5, unit(d.map((v, j) => -v * .8 + egg.d[j] * .45))); } }
  else { const big = rnd((M.big || 5) * (.55 + .9 * k)), want = M.inZone ?? .01, gap = M.gap || .95, bigs = []; for (let i = 0; i < 260 && bigs.length < big; i++) { const E = out(.16); if (zone(...E) > want) continue; if (i < 170 && bigs.some(b => { const q = abs(Math.atan2(E[2], E[0]) - Math.atan2(b.E[2], b.E[0])) % (2 * PI); return min(q, 2 * PI - q) < 3.8 / big; })) continue; const c = put(E, size * (bigs.length ? r.range(.7, 1) : 1.25), kinds[0], M.tilt ?? .3, i < 160 ? (M.apart || 1.9) : 1.2); if (c) bigs.push(c); }
    for (const b of bigs) { const n = rnd((M.crowd ?? 3) * r.range(.7, 1.3) * (.5 + k)); for (let i = 0, got = 0; i < n * 14 && got < n; i++) { const N = facing(b.E), [u, v] = frame(N), a = r.range(0, 6), s = size * r.range(...(M.small || [.42, .8])), w = (b.R + s) * r.range(gap, gap + .4), at = [0, 1, 2].map(j => b.E[j] - N[j] * .25 + (u[j] * cos(a) + v[j] * sin(a)) * w), t = leave(f0, at, N, .8); if (t < 0) continue; const E = mad(at, N, t); if (zone(...E) > want + .08) continue; const aim = M.spray ? unit([0, 1, 2].map(j => b.d[j] + (u[j] * cos(a) + v[j] * sin(a)) * M.spray * w / (b.R * 2))) : null; if (put(E, s, r.pick(kinds), (M.tilt ?? .3) * (aim ? .5 : 1.3), gap * .92, aim)) got++; } } }
  // no more grains than the PlayStation 1 version can carry, so every one shows in every version
  { const cost = few.map(c => meshes([c], 9).low.i.length / 3), order = G.map((c, i) => i).sort((a, b) => G[b].R - G[a].R); let sum = 0; const keep = new Set(order.filter(i => (sum += cost[i]) <= 372)); for (let i = G.length - 1; i >= 0; i--) if (!keep.has(i)) { G.splice(i, 1); few.splice(i, 1); } }
  // mined out: the same rock with every grain gone and the hole it sat in left behind, so a game can swap one for the other
  const gone = mined ? G.splice(0) : [], socket = (x, y, z) => { let d = 9; for (const c of gone) { if (hyp(x - c.mid[0], y - c.mid[1], z - c.mid[2]) > c.len + c.sink + .4) continue; d = min(d, inside(c, x, y, z)); } return d; }; if (mined) few.length = 0;
  const f2 = mined ? (x, y, z) => { const v = f1(x, y, z); return v > .4 ? v : max(v, -.012 - socket(x, y, z)); } : f1;
  const rock = { ...base, reach: base.reach + (mined ? .45 : .12), bound: base.bound, f: f2 }, soil = bank(rock, H, r.u32() & 0xffff), A = meshes(G, .12), B = meshes(few, 9);
  /* The rock for PlayStation 1 is modelled again from its big blocks with its cuts eased, because thinning out the detailed one leaves blades where small overhangs were */
  const coarse = () => { const b = base.bound; let c = 0, n = 0; for (let i = 0; i < 400; i++) { const q = [r.range(rock.lo[0], rock.hi[0]), r.range(.1, H), r.range(rock.lo[2], rock.hi[2])], e = b(...q); if (abs(e) < .12) { c += max(-.05, min(.35, f0(...q) - e)); n++; } } c = n ? c / n : .1; const half = { lo: rock.lo, hi: rock.hi, reach: mined ? .7 : .4, bound: b, f: (x, y, z) => { const e = b(x, y, z); const v = (e + c * .3) * .25 + max(-.3, min(.4 + max(0, e), f0(x, y, z))) * .75; return mined ? max(v, -.02 - socket(x, y, z)) : v; } }, g = grid(half, clamp(H * .055, .06, .16)); return clean(nets(slab(half, g, 0, g.n[2]), g)); };
  let nb = null; const nearest = (x, y, z) => { let d = 1e9; for (const c of G) { if (abs(x - c.E[0]) > c.len + c.sink + 1) continue; const v = inside(c, x, y, z); if (v < d) { d = v; nb = c; } } return d; };
  /* the spot on a grain: which one, which face, how far to the face's nearest edge, how high up */
  const hit = { c: null, face: 0, edge: 0, t: 0 }, spotOn = (x, y, z) => { nearest(x, y, z); const c = nb; if (!c) return hit; const a = x - c.o[0], b = y - c.o[1], e = z - c.o[2]; let m = -9, j = 0; for (let i = 0; i < c.P.length - 1; i++) { const [n, w] = c.P[i], v = a * n[0] + b * n[1] + e * n[2] - w; if (v > m) { m = v; j = i; } } let g = 9; const N = c.P[j][0]; for (let i = 0; i < c.P.length - 1; i++) if (i !== j) { const [n, w] = c.P[i], q = n[0] * N[0] + n[1] * N[1] + n[2] * N[2]; if (q > .995) continue; const v = (w - a * n[0] - b * n[1] - e * n[2]) / sqrt(1 - q * q); if (v < g) g = v; } hit.c = c; hit.face = j; hit.n = N; hit.edge = max(0, g); hit.t = (a * c.d[0] + b * c.d[1] + e * c.d[2] - c.sink) / c.len; return hit; };
  return { ore: true, form, pocket: egg, rock, soil, list: G, big: G.length, near: nearest, socket: mined && socket, zone, spotOn, fine: A.fine, low: A.low, ps: B.low, coarse, mineral: M, mined, shape: { scale: 1 } };
}
