/* Clothes from parts. A recipe (which sleeves, which neck, how long, how wide, what is added) becomes one closed mesh on the square avatar, small enough for
   Roblox (4,000 triangles), skinned to the R15 joints, with its own texture map. No DOM: the page, the painter's worker and the checks in Node all use it.

   Every piece is a shell: a grid of cloth, the same grid again as lining, sewn along the edges. The body is a torso 2 x 2 x 1 with arms and legs 1 x 2 x 1, in
   studs, front +Z, the wearer's left +X. Each grid also keeps, for every point, where it is on the cloth; cloth.js paints from that. */
const { min, max, abs, sin, cos, PI, hypot, round, floor, sqrt, sign } = Math;
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a + (b - a) * t, ease = t => (t = clamp(t), t * t * (3 - 2 * t)), bump = (x, w) => Math.exp(-(x * x) / (w * w));
export const BONES = ['LowerTorso', 'UpperTorso', 'Head', ...['Left', 'Right'].flatMap(s => ['UpperArm', 'LowerArm', 'Hand', 'UpperLeg', 'LowerLeg', 'Foot'].map(k => s + k))];
const B = Object.fromEntries(BONES.map((b, i) => [b, i]));
let Q = 1; const cut = (n, least = 2) => max(least, round(n * Q));   // how finely everything is cut; build() goes coarser until a design fits Roblox's limit

/* ---- rings: a rounded box seen from above, first point in the middle of the front, then round over the wearer's left ---- */
// f: points on half the front, c: points on a corner, s: points on a side
function ring(f = 5, c = 3, s = 3) { const q = []; for (let i = 0; i <= f; i++) q.push(['f', i / f]); for (let i = 1; i <= c; i++) q.push(['c', i / (c + 1)]); for (let i = 0; i <= s; i++) q.push(['s', 1 - 2 * i / s]); for (let i = 1; i <= c; i++) q.push(['d', i / (c + 1)]); for (let i = 0; i < f; i++) q.push(['b', 1 - i / f]); const half = q.length; for (let i = 0; i < half; i++) { const [k, t] = q[(half - i) % half]; if (i === 0) q.push(['b', 0]); else q.push([k, t, -1]); } return q; }
function onRing([k, t, m = 1], hx, hz, r) { r = min(r, hx, hz); const X = hx - r, Z = hz - r; let x, z, nx, nz; if (k === 'f') { x = X * t; z = hz; nx = 0; nz = 1; } else if (k === 'b') { x = X * t; z = -hz; nx = 0; nz = -1; } else if (k === 's') { x = hx; z = Z * t; nx = 1; nz = 0; } else { const a = k === 'c' ? PI / 2 * (1 - t) : -PI / 2 * t; nx = cos(a); nz = sin(a); x = X + r * nx; z = (k === 'c' ? Z : -Z) + r * nz; } return [x * m, z, nx * m, nz]; }

// where each column is along the cloth, at one height: measured round the ring there and brought back to the length at the waist, so a pattern widens evenly
function along(K, hx, hz, r, whole) { const N = K.length, o = [0]; for (let i = 1; i <= N; i++) { const a = onRing(K[i - 1], hx, hz, r), b = onRing(K[i % N], hx, hz, r); o.push(o[i - 1] + hypot(a[0] - b[0], a[1] - b[1])); } const all = o[N]; whole ??= all; for (let i = 0; i <= N; i++) { o[i] *= whole / all; if (o[i] > whole / 2 + 1e-6) o[i] -= whole; } o[N] = 0; o.whole = whole; return o; }

/* ---- the mesh being made ---- */
class Mesh {
  constructor() { this.p = []; this.n = []; this.w = []; this.lin = []; this.tri = []; this.charts = []; }
  // rows of points -> one sheet of cloth. at(i, j) gives { p, w, a, b, h, t }: place, weights, across and up the cloth, distance to the lower and the upper edge
  sheet(cols, rows, at, { flip = false, lining = false, role = 'main', closed = false, name = '', scale = 1, mat } = {}) {
    const base = this.p.length / 3, W = cols + 1, H = rows + 1, g = []; for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) g.push(at(i, j));
    const P = g.map(q => q.p), N = P.map(() => [0, 0, 0]), id = (i, j) => j * W + i, tri = [], key = P.map(p => p.map(v => round(v * 2e4)).join()), one = new Map(); key.forEach((k, i) => { if (!one.has(k)) one.set(k, i); }); const w = key.map(k => one.get(k));
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const a = id(i, j), b = id(i + 1, j), c = id(i + 1, j + 1), d = id(i, j + 1), ac = hypot(...P[a].map((v, k) => v - P[c][k])), bd = hypot(...P[b].map((v, k) => v - P[d][k])); const nook = !closed && (i === 0 || i === cols - 1) && (j === 0 || j === rows - 1), way = nook ? (i === 0) === (j === 0) : ac <= bd;   // a corner is cut through the corner, so cloth and lining never share an inner edge
      for (const t of way ? [[a, b, c], [a, c, d]] : [[a, b, d], [b, c, d]]) { if (w[t[0]] === w[t[1]] || w[t[1]] === w[t[2]] || w[t[0]] === w[t[2]]) continue; const [A, Bb, C] = t.map(v => P[v]), u = [0, 1, 2].map(k => Bb[k] - A[k]), v = [0, 1, 2].map(k => C[k] - A[k]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (const q of t) for (let k = 0; k < 3; k++) N[w[q]][k] += n[k]; tri.push(flip ? [t[0], t[2], t[1]] : t); } }
    P.forEach((p, i) => { const n = N[w[i]], l = (hypot(...n) || 1) * (flip ? -1 : 1); this.p.push(...p); this.n.push(n[0] / l, n[1] / l, n[2] / l); this.w.push(g[i].w); this.lin.push(lining ? 1 : 0); }); for (const t of tri) this.tri.push(t[0] + base, t[1] + base, t[2] + base);
    const D = (a, b) => hypot(P[a][0] - P[b][0], P[a][1] - P[b][1], P[a][2] - P[b][2]), cu = [0], cv = [0]; for (let i = 1; i < W; i++) { let m = 0; for (let j = 0; j < H; j++) m = max(m, D(id(i, j), id(i - 1, j)) * .5) , m = m; let s = 0; for (let j = 0; j < H; j++) s += D(id(i, j), id(i - 1, j)); cu.push(cu[i - 1] + max(s / H, 1e-4)); void m; } for (let j = 1; j < H; j++) { let s = 0; for (let i = 0; i < W; i++) s += D(id(i, j), id(i, j - 1)); cv.push(cv[j - 1] + max(s / W, 1e-4)); }
    this.charts.push({ name, role, lining, mat, base, cols, rows, cu, cv, flip, scale: lining ? .3 : scale, a: Float32Array.from(g, q => q.a ?? 0), b: Float32Array.from(g, q => q.b ?? 0), h: Float32Array.from(g, q => q.h ?? 9), t: Float32Array.from(g, q => q.t ?? 9), x: Float32Array.from(P, p => p[0]), y: Float32Array.from(P, p => p[1]), z: Float32Array.from(P, p => p[2]), f: Float32Array.from(g, q => q.f ?? 9) });
  }
  // outside and lining, sewn together along the edges that are open. top/side: whether that edge is an opening
  shell(cols, rows, at, inn, o = {}) {
    this.sheet(cols, rows, at, o); const edge = (i, j) => j === 0 || (o.top !== false && j === rows) || (!o.closed && (i === 0 || i === cols));
    const step = o.inrows && o.closed ? o.inrows : null, J = step ? [0, ...step.filter(j => j > 0 && j < rows), rows] : null; this.sheet(cols, J ? J.length - 1 : rows, (i, j) => { j = J ? J[j] : j; const q = at(i, j); return edge(i, j) ? q : { ...q, p: inn(i, j) }; }, { ...o, flip: !o.flip, lining: true, role: o.inside || 'lining', name: o.name + ' lining' });
  }
}
const W1 = (...k) => { const o = {}; let s = 0; for (const [b, v] of k) if (v > .004) { o[b] = (o[b] || 0) + v; s += v; } for (const b in o) o[b] /= s; return o; };

/* ---- what bends with what ---- */
function bodyWeight(x, y) {
  const up = ease((y + .72) / .3), leg = ease((-.92 - y) / .5) * .92, l = ease((x + .4) / .8), low = ease((-1.85 - y) / .45);
  return W1(['UpperTorso', up], ['LowerTorso', (1 - up) * (1 - leg)], ['LeftUpperLeg', leg * l * (1 - low)], ['LeftLowerLeg', leg * l * low], ['RightUpperLeg', leg * (1 - l) * (1 - low)], ['RightLowerLeg', leg * (1 - l) * low]);
}
const armWeight = (s, y, inn, top = 0) => { const n = s > 0 ? 'Left' : 'Right', low = ease((.16 - y) / .34), t = .5 * inn * ease((y - .55) / .45) * (1 - top); return W1(['UpperTorso', t], [n + 'UpperArm', (1 - t) * (1 - low)], [n + 'LowerArm', (1 - t) * low]); };
const legWeight = (s, y, hip = 1) => { const n = s > 0 ? 'Left' : 'Right', low = ease((-1.85 - y) / .4), t = ease((y + 1.12) / .3) * hip; return W1(['LowerTorso', t], [n + 'UpperLeg', (1 - t) * (1 - low)], [n + 'LowerLeg', (1 - t) * low]); };

/* ---- a little life in the cloth: slow waves, never enough to touch the skin ---- */
const wob = (a, b, s) => sin(a * 2.3 + s) * .4 + sin(a * 4.1 - b * 2.2 + s * 1.7) * .33 + sin(b * 5.3 + a * 1.4 + s * 2.3) * .27;

/* ---- the choices ---- */
export const TOP = {
  sleeve: ['none', 'cap', 'short', 'elbow', 'long', 'rolled', 'puff', 'balloon', 'bell', 'kimono', 'plate'],
  neck: ['crew', 'scoop', 'v', 'square', 'boat', 'sweetheart', 'halter'],
  collar: ['none', 'shirt', 'stand', 'turtle', 'hood', 'hoodup', 'lapel', 'shawl', 'ruffle', 'gorget', 'scarf'],
  front: ['closed', 'buttons', 'zip', 'open', 'double', 'laces'],
  skirt: ['none', 'straight', 'aline', 'full', 'tiered', 'pleated', 'mermaid', 'tutu', 'lames'],
  chest: ['plain', 'plate', 'muscle', 'corset', 'puffer'],
  extra: ['belt', 'straps', 'pauldrons', 'spikes', 'epaulettes', 'cape', 'bow', 'sash', 'pouches', 'tie'],
};
export const BOTTOM = {
  leg: ['skinny', 'straight', 'wide', 'flare', 'jogger', 'balloon', 'plate', 'skirt'],
  waist: ['low', 'mid', 'high', 'paper'],
  skirt: TOP.skirt.filter(k => k !== 'none'),
  extra: ['belt', 'cargo', 'knees', 'braces', 'apron', 'overskirt', 'tassets', 'bow', 'chain', 'cuffs'],
};
// every recipe is filled up from here, so an old saved one still works when something new comes
export const PLAIN = { top: { kind: 'top', sleeve: 'short', neck: 'crew', collar: 'none', front: 'closed', skirt: 'none', chest: 'plain', mat: 'cotton', pocket: 'none', extra: [], long: .58, wide: .35, arm: 0, armwide: .35, flare: .5, seed: 1 },
  bottom: { kind: 'bottom', leg: 'straight', waist: 'mid', skirt: 'aline', mat: 'cotton', pocket: 'jeans', extra: [], long: .9, wide: .35, flare: .5, seed: 1 } };
export const fill = m => { const o = { ...PLAIN[m.kind === 'bottom' ? 'bottom' : 'top'], ...m }; o.extra = [...new Set(o.extra || [])]; if (o.extra.includes('sash')) o.extra = o.extra.filter(e => e !== 'belt'); return o; };   // a sash sits where a belt would

const SHOULDER = .92, ARC = .08, HEAD = .64;
// c: up the cloth. Below .86 it is the height, from .86 to 1 it goes over the edge, from 1 to 2 in to the neck.
function wall(k, c, off, hx, hz, r, wide = 0, deep = 0) {
  if (c <= SHOULDER) { const [x, z, nx, nz] = onRing(k, hx + wide, hz + deep, wide > .02 ? min(r + min(wide, deep) * .9 + off * .6, (hz + deep) * .86) : r + off * .6); return [x + nx * off, c, z + nz * off]; }
  if (c <= 1) { const t = (c - SHOULDER) / ARC * PI / 2, [x, z, nx, nz] = onRing(k, hx - ARC, hz - ARC, max(r - ARC, .03)); const d = (ARC + off) * cos(t); return [x + nx * d, SHOULDER + (ARC + off) * sin(t), z + nz * d]; }
  return null;
}
function torso(k, c, off, wide, deep) {
  if (c <= 1) return wall(k, c, off, 1, .5, .15, wide, deep); const a = wall(k, 1, off, 1, .5, .15), t = c - 1, [x, z] = onRing(k, .5, .42, .4); return [mix(a[0], x, t), a[1] + .05 * t, mix(a[2], z, t)];
}

/* ---- shirts, dresses, coats and chest armour ---- */
const NECK = {                                             // how far up the cloth goes: front (z > 0) and back
  crew: (x, f) => f ? mix(1.6, 1.9, clamp(abs(x) / .5)) : 1.92, scoop: (x, f) => f ? mix(.52, 1.86, ease((abs(x) - .16) / .5)) : 1.8, v: (x, f, d) => f ? mix(mix(.62, .1, d), 1.86, clamp(abs(x) / .6)) : 1.86, square: (x, f) => f ? (abs(x) < .5 ? .5 : 1.7) : 1.8,
  boat: (x, f) => f ? 1.22 : 1.3, sweetheart: (x, f) => f ? .5 + .13 * bump(abs(x) - .42, .28) : .42, halter: (x, f) => f ? mix(1.95, .3, ease((abs(x) - .3) / .5)) : -.05,
};
export function top(m) {
  const M = new Mesh(), S = m.seed * 7.3, armor = m.chest === 'plate' || m.chest === 'muscle', puffer = m.chest === 'puffer', open = m.front === 'open', skirt = m.skirt !== 'none', fancy = skirt && m.skirt !== 'lames', bare = m.neck === 'sweetheart' || m.neck === 'halter';
  const round0 = skirt && !['straight', 'lames'].includes(m.skirt), K = round0 ? ring(cut(4, 3), cut(6), 2) : ring(cut(5, 3), cut(3), cut(3)), N = K.length, loose = mix(.035, .2, m.wide) * (armor ? .75 : 1);
  const waist = fancy ? -.55 : -.9, hem = skirt ? mix(-1.35, -2.9, m.long) : mix(-.05, -1.62, m.long), end = NECK[m.neck], deep = m.collar === 'lapel' || m.collar === 'shawl' ? .85 : .35;
  const lip = K.map(k => { const [x, z] = onRing(k, 1, .5, .15), f = z > 0; let e = end(x, f, deep); if (['turtle', 'stand', 'shirt', 'hood', 'hoodup', 'ruffle', 'gorget', 'scarf'].includes(m.collar) && !bare && m.neck !== 'v') e = max(e, 1.9); return e; });
  const low = min(.3, min(...lip) - .16), lv = [0, .16, .32, .42, .47, .54, .72, 1], up = lv.length - 1, trunk = max(2, round((low - max(waist, hem)) / .3 * Q)), down = skirt ? max(3, min(9, round((waist - hem) / .26 * Q))) : 0, rows = up + trunk + (hem < waist ? max(down, 2) : 0), below = rows - up - trunk;
  // how the skirt grows out from the waist
  const grow = t => { const f = m.flare; switch (m.skirt) { case 'straight': return [.02 * t, .03 * t]; case 'aline': return [f * .75 * t, f * .75 * t]; case 'full': return [f * 1.35 * t ** .62, f * 1.4 * t ** .62]; case 'tiered': { const n = 3, u = t * n, q = u - floor(min(u, n - .001)), s = floor(min(u, n - .001)) / n; return [f * (.95 * s + .42 * q ** .5), f * (1 * s + .42 * q ** .5)]; } case 'pleated': return [f * .8 * t, f * .85 * t]; case 'mermaid': { const u = max(0, (t - .55) / .45); return [f * 1.1 * u ** 1.3, f * 1.1 * u ** 1.3]; } case 'tutu': return [f * 1.5 * t ** .45, f * 1.6 * t ** .45]; case 'lames': return [f * .42 * t, f * .42 * t]; default: { const u = clamp((-.95 - (waist + (hem - waist) * t)) / .6); return [.05 * u, .06 * u]; } } };
  const waves = { aline: [6, .05], full: [10, .085], tiered: [12, .06], mermaid: [10, .07], tutu: [16, .06], pleated: [N / 2, .085] }[m.skirt] || [0, 0];
  const level = j => j <= below ? mix(hem, waist, j / max(below, 1)) : j <= below + trunk ? mix(hem < waist ? waist : hem, low, (j - below) / trunk) : null;
  const slit = open ? .13 : 0;
  const at = inner => (i, j) => {
    const q = i % N, k = K[q]; let c = level(j); if (c == null) c = mix(low, lip[q], lv[j - below - trunk]);
    const bx = onRing(k, 1, .5, .15), front = bx[1] > .3, th = Math.atan2(bx[0], bx[1]), t = hem < waist ? clamp((waist - c) / (waist - hem)) : 0, [gx, gz] = grow(t); let off = loose * (bare ? .55 : 1) * mix(1, .55, ease((c - .8) / .3));
    if (fancy) off *= mix(1, .3, bump(c - waist, .22)); if (!armor) off += .018 * wob(bx[0] * 1.6 + bx[1], c, S) * (1 - ease((c - .7) / .3)) * (.4 + m.wide);
    if (puffer) off += .07 * abs(sin((c + .95) * PI / .33)) * (c < .85 ? 1 : .4); if (armor && front) off += (m.chest === 'plate' ? .1 : .06) * bump(c - .34, .42) * (1 - .55 * abs(bx[0])) + (m.chest === 'plate' ? .05 * bump(bx[0], .12) * bump(c - .3, .5) : .05 * bump(abs(bx[0]) - .45, .3) * bump(c - .45, .22)); if (armor) off += .03;
    if (m.skirt === 'lames' && t > 0) { const n = max(2, round(t ? (waist - hem) / .3 : 1)), u = t * n; off += .07 * (u - floor(min(u, n - .001))); }
    if (waves[1] && t > .02) off += waves[1] * (m.skirt === 'pleated' ? (q % 2 ? 1 : -.6) : sin(q / N * 2 * PI * round(N / 4) + S)) * t ** .8 * (.5 + m.flare); if (!skirt && c < -.7) off += .02;
    if (j === 0 && !inner) off += -.008; off = max(off, .046); if (inner) off = clamp(off - .05, .012, .07) * (c > .8 ? .6 : 1);
    let p = c < SHOULDER ? wall(k, c, off, 1, .5, mix(.15, (.5 + gz) * .84, clamp(gx * 1.7)), gx, gz) : torso(k, c, off);
    if (slit) { const e = q === 0 || i === N ? (i === N ? -1 : 1) : 0; if (e) { p = [e * (slit + .05 * t + .03 * (1 - ease((c + 1) / 1.6))), p[1], p[2] + .012]; } }
    const near = i === N ? 0 : min(q, N - q);
    const A = t > 0 && gx > .02 ? rowArc[j] ??= along(K, 1 + gx, .5 + gz, mix(.15, (.5 + gz) * .84, clamp(gx * 1.7)), round1) : arc; return { p, w: bodyWeight(p[0], c < SHOULDER ? c : 1), a: A[i], b: c > 1 ? 1 + (c - 1) * .5 : c, h: c - hem, t: (lip[q] > 1 ? 1 + (lip[q] - 1) * .55 : lip[q]) - (c > 1 ? 1 + (c - 1) * .55 : c), f: open ? near * .2 : 9 };
  };
  const arc = along(K, 1, .5, .15), round1 = arc.whole, rowArc = {};
  const inner = at(true), lining = []; for (let j = 0; j <= rows; j++) if (j < below ? (skirt ? j % 2 === 0 : true) : (j - below) % 2 === 0 || j > rows - 2) lining.push(j);
  M.shell(N, rows, at(false), (i, j) => inner(i, j).p, { closed: !open, inrows: lining, name: 'body', role: armor ? 'plate' : 'main', lip: true }); M.charts[0].wrap = round1;
  sleeves(M, m, S, loose); collars(M, m, { K, N, lip, loose, open, at: at(false), arc }); extras(M, m, { hem, waist, loose, skirt, armor, open, grow });
  return done(M, m);
}

/* ---- sleeves ---- */
function sleeves(M, m, S, loose) {
  const kind = m.sleeve; if (kind === 'none') return;
  const reach = { cap: .5, short: .28, elbow: -.12, long: -.74, rolled: .02, puff: .2, balloon: -.7, bell: -.62, kimono: -.55, plate: -.72 }[kind], end = clamp(reach - m.arm * .62, -.8, .62), fat = mix(.02, .2, m.armwide), K = ring(2, cut(2, 1), 2), N = K.length;
  const len = SHOULDER - end, mid = max(2, round(len / (kind === 'plate' ? .16 : .27) * Q)), rows = mid + 4, over = [SHOULDER + ARC * .55, 1, 1.45, 2];
  for (const s of [1, -1]) {
    const start = s > 0 ? N * 3 / 4 : N / 4, turn = i => (((i + start) % N) + N) % N, arc = [0]; for (let i = 1; i <= N; i++) { const a = onRing(K[turn(i - 1)], .5, .5, .13), b = onRing(K[turn(i)], .5, .5, .13); arc.push(arc[i - 1] + hypot(a[0] - b[0], a[1] - b[1])); }
    const at = inner => (i, j) => {
      const k = K[turn(i)], c = j <= mid ? mix(end, SHOULDER, j / mid) : over[j - mid - 1], u = clamp((SHOULDER - c) / len), [rx, rz, nx, nz] = onRing(k, .5, .5, .13), inn = clamp(-nx * s); let off = .02 + fat * .75;
      switch (kind) {
        case 'puff': off = .03 + .2 * (.35 + m.armwide) * sin(PI * clamp(u * .92 + .06)) ** .7; break; case 'balloon': off = .03 + .3 * (.3 + m.armwide) * sin(PI * clamp((u - .1) / .86)) ** .8; break;
        case 'bell': off = .025 + .5 * (.25 + m.armwide) * max(0, (u - .32) / .68) ** 1.5; break; case 'kimono': off = .04 + .3 * (.4 + m.armwide) * u ** .8; break; case 'rolled': if (j <= 1) off += .05; break;
        case 'plate': { const n = max(2, round(len / .36)), q = clamp(u) * n, f = q - floor(min(q, n - .001)); off = .05 + fat * .3 + .055 * f; break; }
      }
      if (m.chest === 'puffer' && kind !== 'plate') off += .055 * abs(sin(u * len * PI / .33)); if (kind !== 'plate') off += .014 * wob(rx * 2 + rz * 1.3, c, S + s) * (.4 + m.armwide); off = max(off, .045); if (inner) off = max(.012, off - (kind === 'bell' || kind === 'kimono' ? .025 : .04));
      if (kind === 'kimono' && !inner) off *= 1; let o = off * (1 - .86 * inn); if (inn > .5) o = min(o, .035); let x, y, z;
      if (c <= SHOULDER) { x = rx + nx * o; y = c; z = rz + nz * off; } else if (c <= 1) { const t = (c - SHOULDER) / ARC * PI / 2, q = onRing(k, .5 - ARC, .5 - ARC, .03), d = (ARC + o) * cos(t), dz = (ARC + off) * cos(t); x = q[0] + nx * mix(d, ARC + o, inn); z = q[1] + nz * dz; y = SHOULDER + (ARC + min(off, .1)) * sin(t) + (inner ? 0 : .004); } else { const t = c - 1, q = onRing(k, .5 - ARC, .5 - ARC, .03); x = (q[0] + nx * inn * ARC) * (1 - t); z = q[1] * (1 - t); y = 1 + mix(min(off, .1), .06, t) + (inner ? 0 : .004); }
      if (kind === 'kimono' && c < .2) y -= .5 * m.armwide * ease((.2 - c) / (.2 - end)) * (nz < -.3 ? 1 : nz > .3 ? .15 : .55) * .6;
      return { p: [s * 1.5 + x, y, z], w: armWeight(s, c, inn, c > 1.4 ? .6 : 0), a: arc[i] - arc[N] / 2, b: c > 1 ? 1 + (c - 1) * .4 : c, h: c - end, t: c > 1 ? (2 - c) * .4 : 2 - c };
    }, inner = at(true), lin = []; for (let j = 0; j < rows; j++) if (j % 2 === 0 || j === rows - 1) lin.push(j);
    M.shell(N, rows, at(false), (i, j) => inner(i, j).p, { closed: true, top: false, inrows: lin, name: s > 0 ? 'left sleeve' : 'right sleeve', role: kind === 'plate' ? 'plate' : 'sleeve' });
  }
}

/* ---- collars, hoods and lapels ---- */
// a band of cloth with two faces; at(u, v) with u along and v across it, 0 to 1
function band(M, cols, rows, at, thick, o) { if (!o.fixed) { cols = cut(cols); rows = cut(rows); }
  const F = (i, j) => at(i / cols, j / rows); const P = []; for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) P.push(F(i, j).p); const g = (i, j) => P[clamp(j, 0, rows) * (cols + 1) + (o.closed ? (i + cols) % cols : clamp(i, 0, cols))];
  const inn = (i, j) => { const a = g(i + 1, j), b = g(i - 1, j), c = g(i, j + 1), d = g(i, j - 1), u = a.map((v, k) => v - b[k]), v = c.map((q, k) => q - d[k]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = (hypot(...n) || 1) * (o.flip ? -1 : 1), t = typeof thick === 'function' ? thick(i / cols, j / rows) : thick; return g(i, j).map((q, k) => q - n[k] / l * t); };
  M.shell(cols, rows, (i, j) => { const q = F(i, j); return { ...q, p: g(i, j), h: q.h ?? j / rows * .3, t: q.t ?? (1 - j / rows) * .3 }; }, inn, o);
}
const chestW = () => ({ UpperTorso: 1 });
// a closed ring of rope or roll: at(u) gives the middle, r(u) its two radii
function roll(M, cols, sides, mid, rad, w, o) { cols = cut(cols, 8); sides = cut(sides, 4);
  M.sheet(cols, sides, (i, j) => { const u = i / cols % 1, a = j / sides * 2 * PI, c = mid(u), e = .002, d = mid((u + e) % 1), t = [d[0] - c[0], d[1] - c[1], d[2] - c[2]], l = hypot(...t) || 1, q = [t[2] / l, 0, -t[0] / l], ql = hypot(...q) || 1, out = q.map(v => v / ql), [r1, r2] = rad(u), ca = cos(-a), sa = sin(-a); const p = [c[0] + out[0] * r1 * ca, c[1] + r2 * sa, c[2] + out[2] * r1 * ca]; return { p, w: w(p), a: u * 5, b: j / sides * .9, h: 9, t: 9 }; }, { closed: true, flip: true, ...o });
}
function collars(M, m, { K, N, lip, loose, open, at, arc }) {
  const c = m.collar; if (c === 'none') return; const gap = open || ['shirt', 'lapel', 'shawl'].includes(c) ? .3 : 0, R = (th, r, y) => [sin(th) * r * 1.02, y, cos(th) * r * .94], turn = u => mix(gap, 2 * PI - gap, u);
  const flat = (r, h) => (th, k) => R(th, r, h);
  if (c === 'turtle' || c === 'stand') { const h = c === 'turtle' ? .34 : .2; band(M, 20, 3, (u, v) => { const th = gap && c === 'stand' ? turn(u) : u * 2 * PI, r = HEAD + .05 + (c === 'turtle' ? .035 * sin(v * PI) : .02 * v); return { p: R(th, r, 1 + loose * .5 + v * h), w: { UpperTorso: 1 }, a: th * .7, b: v * h, h: v * h, t: (1 - v) * h }; }, .035, { closed: !(gap && c === 'stand'), role: 'trim', name: 'collar', rib: c === 'turtle' }); }
  if (c === 'shirt') band(M, 18, 4, (u, v) => { const th = turn(u), e = abs(u - .5) * 2, tip = e ** 6, r = v < .5 ? mix(HEAD + .03, HEAD + .06, v * 2) : mix(HEAD + .06, HEAD + .2 + .1 * tip, (v - .5) * 2), y = v < .5 ? mix(1.02, 1.17 - .04 * e, v * 2) : mix(1.17 - .04 * e, 1.03 - .1 * tip, (v - .5) * 2) + loose * .5; const p = R(th, r, y); return { p, w: { UpperTorso: 1 }, a: th * .7, b: v * .4, h: 9, t: (1 - v) * .4 }; }, .03, { role: 'trim', name: 'collar', flip: true });
  if (c === 'ruffle') for (const [y, r0, q] of [[1.05, .2, 0], [1.13, .14, 1]]) band(M, 36, 2, (u, v) => { const th = u * 2 * PI, r = HEAD + .02 + v * r0; return { p: R(th, r, y + loose * .5 + .05 * v * sin(th * 9 + q * 3)), w: chestW(), a: th * .7, b: v * .3, t: (1 - v) * .3 }; }, .02, { closed: true, flip: true, role: 'trim', name: 'ruffle', fixed: true });
  if (c === 'gorget') { for (const [y0, y1, r0, r1] of [[.98, 1.12, HEAD + .2, HEAD + .1], [1.08, 1.26, HEAD + .12, HEAD + .07]]) band(M, 22, 2, (u, v) => { const th = u * 2 * PI; return { p: R(th, mix(r0, r1, v), mix(y0, y1, v) + loose * .4 - .06 * bump(sin(th / 2), .5) * (1 - v)), w: chestW(), a: th * .7, b: v * .2, h: v * .2, t: (1 - v) * .2 }; }, .04, { closed: true, role: 'plate', name: 'gorget' }); }
  if (c === 'hood') { roll(M, 24, 8, u => { const th = u * 2 * PI, back = (1 - cos(th)) / 2; return R(th, HEAD + .1 + .07 * back, 1.06 + loose * .5 + .06 * back - .07 * bump(sin(th / 2), .35)); }, u => { const back = (1 - cos(u * 2 * PI)) / 2; return [.085 + .06 * back, .085 + .07 * back]; }, chestW, { role: 'sleeve', name: 'hood' });
    band(M, 10, 6, (u, v) => { const x = (u - .5) * 2, w = .72 * sqrt(1 - .75 * v * v), y = 1.12 - v * .85, z = -(.56 + loose + .17 * sin(clamp(v * 1.05) * PI) ** .7 * (1 - .6 * x * x)); return { p: [-x * w, y + .05 * x * x, z], w: chestW(), a: x * .7, b: -v * .9, h: 9, t: 9 }; }, .05, { role: 'sleeve', name: 'hood back', flip: true });
    if (m.front !== 'open') for (const s of [1, -1]) cord(M, [[s * .2, 1.03, HEAD * .94 + .17 + loose], [s * .23, .72, .53 + loose * 1.1], [s * .25, .42, .54 + loose * 1.1]], .022, 'trim'); }
  if (c === 'hoodup') band(M, 16, 12, (u, v) => { const a = v * 1.1 * PI / 1.1, th = mix(.62, 2 * PI - .62, u), y = 1 + loose * .5 + .02 + 1.42 * sin(v * PI / 2), r = (.8 + .02 * sin(v * 9)) * sqrt(max(0, 1 - (v ** 2.6) * .93)), back = max(0, -cos(th)); void a; return { p: [sin(th) * r * (1 - .1 * v), y, cos(th) * r * .95 - .1 * back * sin(v * PI) - .02], w: v < .12 ? W1(['UpperTorso', 1 - v / .12 * .5], ['Head', v / .12 * .5]) : { Head: 1 }, a: (u - .5) * 4, b: 1 + v * 1.8, h: 9, t: min(u, 1 - u) * 4, f: min(u, 1 - u) * 4 }; }, .055, { role: 'sleeve', name: 'hood' });
  if (c === 'scarf') { roll(M, 24, 8, u => { const th = u * 2 * PI; return R(th, HEAD + .12 + .02 * sin(th * 3), 1.1 + loose * .5 + .025 * sin(th * 2 + 1)); }, u => [.12, .11 + .02 * sin(u * 14)], chestW, { role: 'trim', name: 'scarf' }); band(M, 3, 6, (u, v) => ({ p: [.34 + (u - .5) * .34 + .04 * sin(v * 4), 1.02 - v * 1.1, .6 + loose + .06 * sin(v * 3) + (u - .5) * .02], w: bodyWeight(.3, 1.02 - v * 1.1), a: u * .34, b: -v * 1.1, h: (1 - v) * 1.1, t: 9 }), .05, { role: 'trim', name: 'scarf end', flip: true }); }
  if (c === 'lapel' || c === 'shawl') { // lies along the V of the neck and round the back
    const at0 = (th, wv) => { const x = sin(th) * .6; void wv; return x; }; void at0;
    for (const s of [1, -1]) band(M, 12, 3, (u, v) => { const tip = c === 'lapel' ? 1 + .55 * bump(u - .62, .1) : 1 + .25 * sin(u * PI), w0 = (c === 'lapel' ? .3 : .24) * tip * min(1, u * 4 + .06) * mix(1, .7, ease((u - .75) / .25)), y0 = mix(-.05, 1.02, clamp(u / .72)), x0 = mix(open ? .12 : .02, .52, clamp(u / .72) ** 1.05), z0 = .53 + loose; let p; if (u <= .72) p = [s * (x0 + v * w0), y0 - v * w0 * .12, z0 + .035 - (y0 > .86 ? (y0 - .86) * .9 : 0) - max(0, x0 + v * w0 - .85) * .8]; else { const th = mix(.72, PI - .03, (u - .72) / .28); p = R(s * th, HEAD - .02 + v * w0 * .9, 1.12 + loose * .5 - v * .1); } return { p, w: chestW(), a: u * 2, b: v * w0, h: v * .3, t: (1 - v) * w0 }; }, .035, { role: 'trim', name: 'lapel', flip: s < 0 });
  }
}

/* ---- small solid things ---- */
function box(M, c, h, w, role, name, o = {}) { // rounded only by its shading; c middle, h half sizes, turn about y
  const t = o.turn || 0, ct = cos(t), st = sin(t), K = [[1, 1], [1, -1], [-1, -1], [-1, 1], [1, 1]], P = (x, y, z) => { x *= h[0]; y *= h[1]; z *= h[2]; return [c[0] + x * ct + z * st, c[1] + y, c[2] - x * st + z * ct]; }, taper = o.taper ?? .82;
  M.sheet(4, 5, (i, j) => { const [x, z] = K[i], y = [-1, -1, -.8, .8, 1, 1][j], k = [0, taper, 1, 1, taper, 0][j]; const p = P(x * k, y, z * k); return { p, w: w(p), a: [0, h[2] * 2, h[2] * 2 + h[0] * 2, h[2] * 4 + h[0] * 2, 4 * (h[0] + h[2])][i], b: y * h[1], h: (y + 1) * h[1], t: (1 - y) * h[1] }; }, { closed: true, role, name, flip: false });
}
function cord(M, pts, r, role, w = p => bodyWeight(p[0], p[1])) { const n = pts.length + 1; M.sheet(3, n, (i, j) => { const q = pts[clamp(j - 1, 0, pts.length - 1)], a = i / 3 * 2 * PI, k = j === 0 || j === n ? 0 : 1; return { p: [q[0] + sin(a) * r * k, q[1], q[2] + cos(a) * r * k], w: w(q), a: i * .05, b: q[1] }; }, { closed: true, flip: pts[0][1] > pts.at(-1)[1], role, name: 'cord' }); }
function dome(M, c, r, w, role, name, { cols = 10, rows = 4, squash = 1, lip = .03, tilt = 0, from = 0, thick = .04, face = false, boxy = 1 } = {}) { // an open bowl, upside down
  cols = cut(cols, 6); rows = cut(rows); const at = (i, j, k = 1) => { const a = i / cols * 2 * PI, v = j / rows, e = mix(from, PI / 2, v), R = cos(e) * k + (j === 0 ? lip : 0), y = sin(e) * r[1] * k; const sq = v => sign(v) * abs(v) ** boxy; let x = sq(sin(a)) * R * r[0], z = sq(cos(a)) * R * r[2]; const q = [x * cos(tilt) - y * sin(tilt), x * sin(tilt) + y * cos(tilt), z * squash]; return face ? [c[0] + q[0], c[1] - q[2], c[2] + q[1]] : [c[0] + q[0], c[1] + q[1], c[2] + q[2]]; };
  M.shell(cols, rows, (i, j) => { const p = at(i, j); return { p, w: w(p), a: (i / cols - .5) * r[0] * 6, b: j / rows * r[1], h: j / rows * r[1], t: 9 }; }, (i, j) => at(i, j, 1 - thick / r[1]), { closed: true, top: false, role, name });
}
function cone(M, c, d, r, len, w, role) { const n = hypot(...d), z = d.map(v => v / n), q = abs(z[1]) > .9 ? [1, 0, 0] : [0, 1, 0], x = [q[1] * z[2] - q[2] * z[1], q[2] * z[0] - q[0] * z[2], q[0] * z[1] - q[1] * z[0]], xl = hypot(...x), X = x.map(v => v / xl), Y = [z[1] * X[2] - z[2] * X[1], z[2] * X[0] - z[0] * X[2], z[0] * X[1] - z[1] * X[0]]; M.sheet(6, 3, (i, j) => { const a = i / 6 * 2 * PI, k = [0, 1, .5, 0][j] * r, s = [0, 0, .5, 1][j] * len, p = [0, 1, 2].map(e => c[e] + X[e] * cos(a) * k + Y[e] * sin(a) * k + z[e] * s); return { p, w: w(p), a: i * .05, b: s }; }, { closed: true, role, name: 'spike' }); }
// a belt round the body at height y
function hoop(M, y, tall, off, hx, hz, role, name, r = .16, { drop = 0, w = null } = {}) { const K = ring(3, cut(2, 1), 2), N = K.length; M.shell(N, 2, (i, j) => { const [x, z, nx, nz] = onRing(K[i % N], hx, hz, r), o = off + .018 * (j === 1), p = [x + nx * o, y + (j / 2 - .5) * tall + drop * x, z + nz * o]; return { p, w: w ? w(p) : bodyWeight(p[0], p[1]), a: i / N * 6 > 3 ? i / N * 6 - 6 : i / N * 6, b: j / 2 * tall, h: j / 2 * tall, t: (1 - j / 2) * tall }; }, (i, j) => { const [x, z, nx, nz] = onRing(K[i % N], hx, hz, r); return [x + nx * (off - .03), y + (j / 2 - .5) * tall + drop * x, z + nz * (off - .03)]; }, { closed: true, role, name }); }
function buckle(M, y, z, role = 'metal', s = 1) { box(M, [0, y, z], [.13 * s, .11 * s, .03], p => bodyWeight(0, y), role, 'buckle'); }
function blob(M, c, r, w, role, name, shape = p => p, cols = 8, rows = 6) { cols = cut(cols, 6); rows = cut(rows, 4); M.sheet(cols, rows, (i, j) => { const a = i / cols * 2 * PI, e = (j / rows - .5) * PI, q = shape([cos(e) * sin(a), sin(e), cos(e) * cos(a)]), p = q.map((v, k) => c[k] + v * r[k]); return { p, w: w(p), a: (i / cols - .5) * r[0] * 4, b: j / rows * r[1] * 2, h: 9, t: 9 }; }, { closed: true, role, name }); }
function bow(M, c, s, role, back) { const f = back ? -1 : 1, w = () => bodyWeight(c[0], c[1]); for (const q of [1, -1]) blob(M, [c[0] + q * .27 * s, c[1] + .02 * s, c[2] + f * .03], [.25 * s, .19 * s, .11 * s], w, role, 'bow', ([x, y, z]) => { const k = .3 + .7 * ease((x * q + 1) / 1.5); return [x, y * k, z * k]; }); blob(M, [c[0], c[1], c[2] + f * .06], [.08 * s, .09 * s, .09 * s], w, role, 'bow', p => p, 8, 5);
  for (const q of [1, -1]) band(M, 2, 5, (u, v) => ({ p: [c[0] + (q * (.05 + .2 * v) + (u - .5) * f * (.11 + .1 * v)) * s, c[1] - (.04 + .62 * v - .05 * v * abs(u - .5) * 2) * s, c[2] + f * (.05 + .05 * v + .02 * sin(v * 5))], w: bodyWeight(c[0], c[1] - .6 * v * s), a: u * .2, b: -v * .6, h: (1 - v) * .5, t: 9 }), .025, { role, name: 'ribbon', flip: true }); }

function extras(M, m, { hem, waist, loose, skirt, armor, open, grow }) {
  const has = k => m.extra.includes(k), y = skirt && !armor ? waist : -.72, out = loose * (skirt && !armor ? .45 : 1) + (armor ? .05 : .03);
  if (has('belt')) { hoop(M, y, .17, out + .02, 1, .5, 'leather', 'belt'); buckle(M, y, .5 + out + .07); }
  if (has('sash')) { hoop(M, y, .3, out + .02, 1, .5, 'trim', 'sash'); band(M, 2, 5, (u, v) => ({ p: [-.45 + (u - .5) * .24, y - v * 1, .5 + out + .06 + grow(clamp(v * .6))[1] * .9 + .02 * sin(v * 4)], w: bodyWeight(-.45, y - v), a: u * .24, b: -v, h: 1 - v, t: 9 }), .025, { role: 'trim', name: 'sash end', flip: true }); }
  if (has('pouches')) for (const [x, s] of [[.62, 1], [-.62, 1]]) box(M, [x, y - .16, .5 + out + .1], [.15 * s, .17 * s, .08], p => bodyWeight(x, y), 'leather', 'pouch');
  if (has('straps')) for (const s of [1, -1]) band(M, 2, 12, (u, v) => { const t = v, x = s * (.5 + (u - .5) * .15), q = t < .4 ? [x, mix(.35, .95, t / .4), .53 + loose * .6] : t < .6 ? [x, 1.045, mix(.42, -.42, (t - .4) / .2)] : [x, mix(.95, .3, (t - .6) / .4), -.53 - loose * .6]; return { p: q, w: chestW(), a: u * .15, b: v * 2, h: 9, t: min(u, 1 - u) * .15 }; }, .03, { role: 'trim', name: 'strap', flip: s < 0 });
  if (has('pauldrons') || has('spikes')) for (const s of [1, -1]) { const w = p => armWeight(s, p[1], clamp(-(p[0] - s * 1.5) * s * 2), .2), n = m.sleeve === 'plate' ? 2 : 2; if (has('pauldrons')) for (let i = 0; i < n; i++) dome(M, [s * 1.53, .74 - i * .3, 0], [.69 + .04 * i, .44 + .02 * i, .69 + .04 * i], w, 'plate', 'pauldron', { cols: 16, rows: 4 - i, lip: .04, from: .05, boxy: .62 }); if (has('spikes')) for (const [x, z] of [[0, 0], [.32, .22], [.32, -.22]]) cone(M, [s * (1.5 + x), has('pauldrons') ? 1.14 - x * .3 : 1 - x * .2, z], [s * x * 1.4, 1, z * 1.1], .1, .34, w, 'metal'); }
  if (has('epaulettes')) for (const s of [1, -1]) { box(M, [s * 1.42, 1.1 + loose * .4, 0], [.42, .045, .26], p => armWeight(s, 1, .6), 'trim', 'epaulette'); for (let i = 0; i < 5; i++) cord(M, [[s * 1.86, 1.08, (i - 2) * .11], [s * 1.95, .86, (i - 2) * .12]], .04, 'gold', () => armWeight(s, .8, 0)); }
  if (has('cape')) { const L = mix(1.6, 3.6, .55), n = 14; band(M, n, 10, (u, v) => { const x = (u - .5) * 2, W = mix(.92, 1.28, v ** .8), yy = 1.02 - v * L, z = -(.55 + loose + .08 + max(v * .42, skirt || hem < waist ? (grow(clamp((waist - yy) / max(waist - hem, .1)))[1] + .16) * ease((waist + .35 - yy) / .35) : 0) + .05 * sin(x * 7 + 1) * v + (v < .06 ? -.1 : 0)); return { p: [-x * W, yy + .03 * x * x * (1 - v), z + .1 * x * x * (1 - v)], w: bodyWeight(-x * .25, yy), a: x * W, b: yy, h: (1 - v) * L, t: v * L, f: min(u, 1 - u) * 2 }; }, .04, { role: 'cape', name: 'cape', flip: true, inside: 'lining' }); for (const s of [1, -1]) box(M, [s * .72, .98 + loose * .3, .5 + loose + .02], [.1, .1, .04], chestW, 'metal', 'clasp'); hoop(M, 1.06 + loose * .5, .1, .02, .86, .62, 'cape', 'cape neck', .5, { w: chestW }); }
  if (has('bow')) bow(M, [0, skirt ? waist : .72, skirt ? -(.56 + out) : .55 + loose], 1.35, 'trim', skirt);
  if (has('tie')) { box(M, [0, .9, .58 + loose], [.085, .075, .05], chestW, 'trim', 'knot'); band(M, 2, 5, (u, v) => ({ p: [(u - .5) * (v < .85 ? mix(.12, .27, v / .85) : .27 * (1 - (v - .85) / .15 * .92)), .86 - v * 1.05, .575 + loose + .02 * sin(v * 3)], w: bodyWeight(0, .86 - v), a: u * .2, b: -v, h: 9, t: 9 }), .025, { role: 'trim', name: 'tie', flip: true }); }
}

/* ---- trousers, shorts, leg armour and skirts ---- */
export function bottom(m) {
  const M = new Mesh(), S = m.seed * 5.1, T = { low: -.78, mid: -.6, high: -.3, paper: -.42 }[m.waist], loose = mix(.03, .17, m.wide), has = k => m.extra.includes(k), armor = m.leg === 'plate';
  if (m.leg === 'skirt') {
    const s = fill({ kind: 'top', skirt: m.skirt, long: m.long, flare: m.flare, wide: m.wide, seed: m.seed }), K = ['straight', 'lames'].includes(s.skirt) ? ring(cut(5, 3), cut(4), cut(4)) : ring(cut(5, 3), cut(9), 3), N = K.length, hem = mix(-1.45, -2.9, m.long), rows = max(4, min(14, round((T - hem) / .17 * Q)));
    const grow = skirtGrow(s), waves = { aline: [6, .05], full: [10, .085], tiered: [12, .06], mermaid: [10, .07], tutu: [16, .06], pleated: [N / 2, .085] }[s.skirt] || [0, 0], arc = along(K, 1, .5, .15), all = arc.whole, rowArc = {};
    const at = inner => (i, j) => { const q = i % N, k = K[q], c = mix(hem, T, j / rows), t = clamp((T - .12 - c) / (T - .12 - hem)), [gx, gz] = grow(t), bx = onRing(k, 1, .5, .15), th = Math.atan2(bx[0], bx[1]); let off = .03 + loose * .4 * t; if (s.skirt === 'lames' && t > 0) { const n = max(2, round((T - hem) / .3)), u = t * n; off += .08 * (u - floor(min(u, n - .001))); } if (waves[1] && t > .02) off += waves[1] * (s.skirt === 'pleated' ? (q % 2 ? 1 : -.6) : sin(q / N * 2 * PI * round(N / 4) + S)) * t ** .8 * (.5 + m.flare); if (m.waist === 'paper' && j === rows) off += .05 + .012 * (q % 2); off = max(off, .046); if (inner) off = max(.012, off - .04); const p = wall(k, c, off, 1, .5, mix(.15, (.5 + gz) * .84, clamp(gx * 1.7)), gx, gz); const A = gx > .02 ? rowArc[j] ??= along(K, 1 + gx, .5 + gz, mix(.15, (.5 + gz) * .84, clamp(gx * 1.7)), all) : arc; return { p, w: bodyWeight(p[0], c), a: A[i], b: c, h: c - hem, t: T - c }; }, inner = at(true), lin = []; for (let j = 0; j <= rows; j++) if (j % 2 === 0) lin.push(j);
    M.shell(N, rows, at(false), (i, j) => inner(i, j).p, { closed: true, inrows: lin, name: 'body', role: s.skirt === 'lames' ? 'plate' : 'main' }); M.charts[0].wrap = all; bottomExtras(M, m, { T, loose: loose * .4, hem, grow, armor: s.skirt === 'lames', skirt: true }); return done(M, m);
  }
  const hem = mix(-1.32, -2.98, m.long), K = ring(5, 3, 3), N = K.length, half = N / 2, cr = -1.04, hip = 3, legs = max(2, min(9, round((cr - hem) / (armor ? .17 : .22)))), inside = 3;
  const flare = (c, u) => { const f = m.flare; switch (m.leg) { case 'skinny': return -loose * .4; case 'wide': return .02 + .2 * (.4 + f) * min(1, u * 1.6); case 'flare': return .34 * (.3 + f) * max(0, (u - .45) / .55) ** 1.3; case 'jogger': return .05 * sin(PI * u) + (u > .94 ? -.03 : 0); case 'balloon': return .24 * (.35 + f) * sin(PI * clamp(u * .95)) ** .8; case 'plate': { const n = max(2, round((cr - hem) / .42)), q = clamp(u) * n; return .02 + .055 * (q - floor(min(q, n - .001))) + (abs(c + 2) < .16 ? .05 : 0); } default: return 0; } };
  const point = (q, c, u, inner) => { const [x, z, nx, nz] = onRing(K[q], 1, .5, .13); let off = loose + flare(c, u); if (!armor) off += .016 * wob(x * 2 + z, c, S) * (.4 + m.wide); if (c > T - .16) off = mix(off, .028, ease((c - T + .16) / .12)); if (m.waist === 'paper' && c > T - .02) off += .06 + .012 * (q % 2); off = max(off, .04); if (inner) off = clamp(off - .035, .006, .05); return [x + nx * off, c, z + nz * off]; };
  // the seat: one ring round both legs, from the waist down to the crotch
  const gap = .012, legArc = q => { let a = 0; for (let i = 0; i < q; i++) { const u = onRing(K[i], 1, .5, .13), v = onRing(K[i + 1], 1, .5, .13); a += hypot(u[0] - v[0], u[1] - v[1]); } return a; }, whole = legArc(half) * 2, A = i => { const a = i <= half ? legArc(i) : whole - legArc(N - i); return a > whole / 2 + 1e-6 ? a - whole : a; };
  const seat = inner => (i, j) => { const q = i % N, c = mix(cr, T, j / hip), p = point(q, c, 0, inner); return { p, w: legsW(p[0], c), a: i === N ? 0 : A(i), b: c, h: c - hem, t: T - c }; };
  const legsW = (x, c) => { const l = ease((x + .12) / .24), a = legWeight(1, c), b = legWeight(-1, c), o = {}; for (const k in a) o[k] = (o[k] || 0) + a[k] * l; for (const k in b) o[k] = (o[k] || 0) + b[k] * (1 - l); return o; };
  const si = seat(true), so = seat(false); M.sheet(N, hip, so, { closed: true, name: 'body', role: armor ? 'cloth2' : 'main' }); M.charts[0].wrap = whole; M.sheet(N, 2, (i, j) => { const q = [0, 1, hip][j], v = so(i, q); return j === 2 ? v : { ...v, p: si(i, q).p }; }, { closed: true, flip: true, lining: true, role: 'lining', name: 'seat lining' });
  // the legs: the outer half of the ring, closed along the middle
  for (const s of [1, -1]) {
    const idx = []; for (let i = 0; i <= half; i++) idx.push(s > 0 ? i : half + i); const n = half + inside + 1, F = [0, .5], leg = inner => (i, j) => {
      const u = 1 - j / legs, c = mix(hem, cr, j / legs); let p; const cross = (q, c, u) => { const v = point(q % N, c, u, inner); if (abs(v[0]) < 1e-6 && u > 0) v[0] = s * gap; return v; };
      if (i <= half) p = cross(idx[i], c, u); else { const t = (i - half) / (inside + 1), a = cross(idx[half], c, u), b = cross(idx[0], c, u), k = min(1, u * 6), drop = u === 0 ? 0 : 0; p = [u === 0 ? 0 : s * (gap + (inner ? .012 : 0) * k), c - drop, mix(a[2], b[2], t)]; } if (i === n) p = cross(idx[0], c, u);
      return { p, w: legWeight(s, c, u === 0 ? 1 : 1), a: i <= half ? (s > 0 ? A(i) : A(i + half === N ? N : i + half) || (i === half ? 0 : -whole / 2)) : s * .02 + (i - half) * .001, b: c, h: c - hem, t: T - c, f: i > half ? 0 : 9 };
    }, lo = leg(false), li = leg(true); void F; const rowsIn = []; for (let j = 0; j <= legs; j += 2) rowsIn.push(j); if (rowsIn.at(-1) !== legs) rowsIn.push(legs);
    M.sheet(n, legs, lo, { closed: true, name: s > 0 ? 'left leg' : 'right leg', role: armor ? 'plate' : 'main' }); M.charts.at(-1).leg = s; M.charts.at(-1).wrap = whole;
    M.sheet(n, rowsIn.length - 1, (i, j) => { const q = lo(i, rowsIn[j]); return j === 0 ? q : { ...q, p: li(i, rowsIn[j]).p }; }, { closed: true, flip: true, lining: true, role: 'lining', name: 'leg lining' });
  }
  bottomExtras(M, m, { T, loose, hem, armor, skirt: false, flare }); return done(M, m);
}
const skirtGrow = s => { const f = s.flare; return t => ({ straight: [.03 * t, .04 * t], aline: [f * .75 * t, f * .75 * t], full: [f * 1.35 * t ** .62, f * 1.4 * t ** .62], tiered: (() => { const n = 3, u = t * n, k = floor(min(u, n - .001)), q = u - k; return [f * (.95 * k / n + .42 * q ** .5), f * (k / n + .42 * q ** .5)]; })(), pleated: [f * .8 * t, f * .85 * t], mermaid: (() => { const u = max(0, (t - .55) / .45); return [f * 1.1 * u ** 1.3, f * 1.1 * u ** 1.3]; })(), tutu: [f * 1.5 * t ** .45, f * 1.6 * t ** .45], lames: [f * .42 * t, f * .42 * t] })[s.skirt] || [0, 0]; };
function bottomExtras(M, m, { T, loose, hem, armor, skirt, grow, flare }) {
  const has = k => m.extra.includes(k), y = T - .1; if (has('belt')) { hoop(M, y, .16, .06, 1, .5, 'leather', 'belt'); buckle(M, y, .62); }
  const lw = s => p => legWeight(s, p[1]), side = (s, c) => 1 + loose + (flare ? flare(c, clamp((-1.04 - c) / (-1.04 - hem))) : 0);
  if (has('cargo') && !skirt) for (const s of [1, -1]) if (hem < -1.7) box(M, [s * (side(s, -1.65) + .05), -1.62, 0], [.08, .24, .3], lw(s), 'pocket', 'pocket');
  if (has('knees') && !skirt && hem < -2.1) for (const s of [1, -1]) dome(M, [s * .53, -2, .5 + loose], [.36, .2, .3], lw(s), 'plate', 'knee', { cols: 12, rows: 3, lip: .03, face: true });
  if (has('braces')) for (const s of [1, -1]) band(M, 2, 14, (u, v) => { const x = s * (.5 + (u - .5) * .13), t = v, q = t < .42 ? [x, mix(T, .95, t / .42), .545] : t < .58 ? [x, 1.05, mix(.42, -.42, (t - .42) / .16)] : [x * mix(1, .5, (t - .58) / .42), mix(.95, T, (t - .58) / .42), -.545]; return { p: q, w: bodyWeight(0, q[1]), a: u * .13, b: v * 3, h: 9, t: min(u, 1 - u) * .13 }; }, .025, { role: 'trim', name: 'brace', flip: s < 0 });
  const drop = L => max(L, hem + .1); if (has('apron')) band(M, 6, 6, (u, v) => { const x = (u - .5) * 2, c = mix(T - .06, drop(-2.2), v), g = grow ? grow(clamp((T - c) / (T - hem)))[1] : loose + (flare ? .12 : 0) + .05; return { p: [x * mix(.62, .8, v), c, .5 + g * 1.05 + .07 + (m.leg === 'skirt' && m.skirt !== 'straight' ? .13 * ease(v * 3) : 0) + .02 * sin(x * 5) * v], w: bodyWeight(x * .8, c), a: x * .8, b: c, h: (1 - v) * 1.4, t: v * 1.4, f: min(u, 1 - u) * 1.4 }; }, .03, { role: 'trim', name: 'apron', flip: true });
  if (has('overskirt')) { const K = ring(6, 3, 3), N = K.length, lo = drop(-2.3), at = o => (i, j) => { const q = 3 + i, k = K[q % N], v = j / 5, c = mix(lo, T - .04, v), t = 1 - v, g = (grow ? grow(clamp((T - c) / (T - hem)))[0] : loose + .06 + max(0, flare(c, clamp((-1.04 - c) / (-1.04 - hem))))) + t * .22 * (.4 + m.flare), p = wall(k, c, .07 + o, 1, .5, mix(.15, .5, t), g, g); return { p, w: bodyWeight(p[0], c), a: i / N * 6, b: c, h: c - lo, t: 9, f: min(i, N - 6 - i) * .25 }; }, a = at(0), b = at(-.04); M.shell(N - 6, 5, a, (i, j) => b(i, j).p, { name: 'overskirt', role: 'trim' }); }
  if (has('tassets')) for (const s of [1, -1]) for (let r = 0; r < 3; r++) band(M, 6, 2, (u, v) => { const x = s * mix(.08, .98, s > 0 ? u : 1 - u) , c = T - .1 - r * .24 - v * .3, z = .53 + loose + .05 + .05 * v + .03 * r - max(0, abs(x) - .8) * 1.1 + (grow ? grow(clamp((T - c) / (T - hem)))[1] : 0); return { p: [x * (1 + .06 * v), c, z], w: legWeight(s, c - .1, .8), a: x, b: c, h: (1 - v) * .3, t: v * .3, f: min(u, 1 - u) * .9 }; }, .035, { role: 'plate', name: 'tasset', flip: true });
  if (has('bow')) bow(M, [0, T - .1, -(.6)], 1.3, 'trim', true);
  if (has('chain') && !skirt) roll(M, 14, 5, u => { const a = u * 2 * PI, t = (1 - cos(a)) / 2; return [1.09 + loose + .02 * cos(a), T - .12 - t * .55, .42 * sin(a) * (1 - .1 * t)]; }, () => [.028, .028], p => legWeight(1, -1.1, .8), { role: 'metal', name: 'chain' });
  if (has('cuffs') && !skirt) for (const s of [1, -1]) { const K = ring(2, 2, 2), N = K.length, f = flare ? flare(hem, 1) : 0, o = max(loose + f, .02) + .035, at = q => (i, j) => { const [x, z, nx, nz] = onRing(K[i % N], .5, .5, .13), inn = clamp(-nx * s), k = (o + q) * (1 - .97 * inn), c = hem - .01 + j * .1; return { p: [s * .5 + x + nx * (inn > .5 ? min(k, .004) + (q < 0 ? .008 : 0) : k), c, z + nz * (o + q)], w: legWeight(s, c), a: i / N * 4 - 2, b: c, h: j * .1, t: (2 - j) * .1 }; }, a = at(0), b = at(-.05); M.shell(N, 2, a, (i, j) => b(i, j).p, { closed: true, name: 'cuff', role: 'trim' }); }
  void armor;
}

/* ---- put together: joints, texture map ---- */
function done(M, m) {
  const n = M.p.length / 3, joints = new Uint8Array(n * 4), weights = new Float32Array(n * 4), at = new Map(), key = i => round(M.p[i * 3] * 2e4) + ',' + round(M.p[i * 3 + 1] * 2e4) + ',' + round(M.p[i * 3 + 2] * 2e4);
  // points sewn together bend together
  M.w.forEach((w, i) => { const k = key(i), o = at.get(k); if (!o) at.set(k, { ...w }); else for (const b in w) o[b] = (o[b] || 0) + w[b]; }); M.w = M.w.map((w, i) => at.get(key(i)));
  M.w.forEach((w, i) => { const e = Object.entries(w).sort((a, b) => b[1] - a[1]).slice(0, 4), s = e.reduce((a, q) => a + q[1], 0); e.forEach(([b, v], h) => { joints[i * 4 + h] = B[b]; weights[i * 4 + h] = v / s; }); });
  // shelves: the tallest first, all at one size, as big as fits
  const C = M.charts, size = c => [c.cu.at(-1) * c.scale, c.cv.at(-1) * c.scale], gut = .008, order = [...C].sort((a, b) => size(b)[1] - size(a)[1]), pack = (k, put) => { let x = gut, y = gut, h = 0; for (const c of order) { const [w, t] = size(c).map(v => max(v * k, .006)); if (w > 1 - 2 * gut) return false; if (x + w + gut > 1) { x = gut; y += h + gut * 1.5; h = 0; } if (y + t + gut > 1) return false; if (put) c.box = [x, y, w, t]; x += w + gut * 1.5; h = max(h, t); } return true; };
  let lo = .001, hi = 2; for (let i = 0; i < 30; i++) { const k = (lo + hi) / 2; pack(k) ? lo = k : hi = k; } pack(lo, true); const uv = new Float32Array(n * 2);
  for (const c of C) { const [x, y, w, h] = c.box, W = c.cols + 1, U = c.cu.at(-1), V = c.cv.at(-1); for (let j = 0; j <= c.rows; j++) for (let i = 0; i <= c.cols; i++) { const v = (c.base + j * W + i) * 2; uv[v] = x + w * (c.flip ? 1 - c.cu[i] / U : c.cu[i] / U); uv[v + 1] = y + h * (1 - c.cv[j] / V); } }
  return { p: Float32Array.from(M.p), n: Float32Array.from(M.n), uv, idx: Uint16Array.from(M.tri), joints, weights, lining: Uint8Array.from(M.lin), bones: BONES, charts: C, density: lo, skirt: m.kind === 'bottom' ? m.leg === 'skirt' : m.skirt !== 'none' || m.long > .6 };
}
export const MOST = 3960;
export function build(m) { m = fill(m); let g; for (Q = 1.12; Q > .35; Q *= .9) { g = m.kind === 'bottom' ? bottom(m) : top(m); if (g.idx.length / 3 <= MOST) break; } g.fine = Q; return g; }
