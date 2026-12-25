// The building kit for ranged weapons, on top of the tool maker's modeler. Places are in units, two to a pixel of a classic skin, the size of the pixels of our swords.
//   x the way the shot flies, y up, z to the shooter's right (the side a picture shows with the muzzle to the right)
// Every form is built again for each step of its load: o.t runs from 0 (just begun) to 1 (ready), o.mode is 'rest', 'draw' or 'loaded'
import { T, hash } from './brush.js';
import { mat, lightOf } from './palette.js';
import { poly, oval, both, minus, mirror, stroke } from './plates.js';
export const RAD = Math.PI / 180, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
// a part of the load: 0 before a, 1 after b. ease: slow at both ends
export const phase = (t, a, b) => clamp((t - a) / (b - a)), ease = t => t * t * (3 - 2 * t);
// there and back again: 0 at a, 1 from b to c, 0 at e
export const there = (t, a, b, c, e) => t < b ? phase(t, a, b) : 1 - phase(t, c, e);

/* A paint sees one pixel at a time: c = { f: face, u, v, w, h: the pixel and the size of its face, d: pixels per unit, x, y, z: the place in the box, W, H, D: the box, X, Y, Z: the place on the weapon,
   q: how far down a round thing it is (0 top, 1 bottom) for parts that lie along the barrel, rim: [up, down, left, right] for cut-outs, whose edges are not those of a box } and gives [ramp, tone, light] */
const local = (f, u, v, [W, H, D], d) => { const a = (u + .5) / d, b = (v + .5) / d; return f === 'south' ? [a, H - b, D] : f === 'north' ? [W - a, H - b, 0] : f === 'east' ? [W, H - b, D - a] : f === 'west' ? [0, H - b, a] : f === 'up' ? [a, H, b] : [a, 0, D - b]; };
const brushOn = (paint, size, at, lie, more) => (f, u, v, w, h, d) => {
  const [x, y, z] = local(f, u, v, size, d), c = { f, u, v, w, h, d, x, y, z, W: size[0], H: size[1], D: size[2], X: at[0] - size[0] / 2 + x, Y: at[1] + y, Z: at[2] - size[2] / 2 + z };
  if (lie && f !== 'up' && f !== 'down') c.q = (v + .5) / h; return paint(more ? more(c) : c); };
/* a shape turned by any angle round a point */
export const turned = (shape, a, [x0, y0]) => { const c = Math.cos(-a * RAD), s = Math.sin(-a * RAD); return (x, y) => { x -= x0; y -= y0; return shape(x0 + x * c - y * s, y0 + x * s + y * c); }; };
/* turns that a model file allows: steps of 22.5 up to 45. What is left over goes into the drawing itself */
export const split = a => { const r = clamp(Math.round(a / 22.5) * 22.5, -45, 45); return [r, a - r]; };
const whole = v => Math.max(1, Math.round(v));

export function kit(o) {
  const { M } = o;
  /* at: [middle, lower side, middle], size: whole units. set: { rot: [axis, angle, origin], skip, lie } */
  o.box = (name, at, size, paint, { lie = true, ...set } = {}) => { size = size.map(whole); M.cube(name, at, size, brushOn(paint, size, at, lie), set); return o; };
  o.slab = (name, [x0, y0, z0], [x1, y1, z1], paint, set) => o.box(name, [(x0 + x1) / 2, y0, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], paint, set);
  o.sides = f => { f(1, 'right'); f(-1, 'left'); return o; };
  /* Something round that lies along the barrel, D units thick, its middle at y, z. bore: a dark hole in the front (and back) that is so many units wide */
  o.tube = (name, x0, len, y, z, D, paint, { rot, skip = [], bore = 0, back = 0, dark = o.K } = {}) => {
    len = whole(len); D = whole(D); const p = !bore && !back ? paint : c => { const b = c.f === 'east' ? bore : c.f === 'west' ? back : 0; if (b) { const r = Math.hypot(c.Y - y, c.Z - z); if (r < b / 2 + .08) return T(dark, r > b / 2 - 1 / c.d && c.Y < y ? 1.4 : 0); } return paint(c); };
    /* the boxes stand a hair apart at their ends, so none of their ends lie in one plane */ const put = (n, h, w, s, dx = 0) => { const at = [x0 + len / 2 + dx, y - h / 2, z], size = [len, h, w]; M.cube(n, at, size, brushOn(p, size, at, true, c => { if (c.q !== undefined) c.q = (y + D / 2 - c.Y) / D; return c; }), { rot, skip: [...skip, ...s] }); };
    if (D < 4) put(name, D, D, []); else { const a = D < 6 ? D - 2 : D - 4 + (D > 8 ? 0 : 0), b = D < 6 ? D - 1 : D - 2; put(name, D, Math.max(2, a), []); put(name + ' wide', Math.max(2, a), D, [], .02); if (b > a || D < 6) put(name + ' round', b, b, [], -.02); }
    return o; };
  /* A solid cut from one outline, W thick. shape: (x, y) => inside, box: [x0, y0, x1, y1] in whole units. bevel: the rim is one unit thinner on both sides. plane 'xz': the outline lies flat, W is its height and z its lower side */
  o.ext = (name, shape, box, W, paint, { z = 0, rot, bevel = false, skip = [], plane = 'xy', group, off = [0, 0] } = {}) => {
    box = [Math.floor(box[0]), Math.floor(box[1]), Math.ceil(box[2]), Math.ceil(box[3])]; const [x0, y0, x1, y1] = box, w = x1 - x0, h = y1 - y0, grid = new Uint8Array(w * h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) grid[j * w + i] = shape(x0 + i + .5, y0 + j + .5) ? 1 : 0;
    const cut = (g, W, tag) => { const has = (x, y) => { const i = Math.floor(x - x0), j = Math.floor(y - y0); return i >= 0 && j >= 0 && i < w && j < h && g[j * w + i] === 1; }, flat = plane === 'xz';
      const more = c => { const a = c.X, b = flat ? c.Z : c.Y, e = 1 / c.d; if (flat ? c.f === 'up' || c.f === 'down' : c.f === 'south' || c.f === 'north') { const back = c.f === 'north' ? -1 : 1; c.rim = flat ? [!has(a, b - e), !has(a, b + e), !has(a - e, b), !has(a + e, b)] : [!has(a, b + e), !has(a, b - e), !has(a - e * back, b), !has(a + e * back, b)]; if (!flat) { let t = b, l = b; while (has(a, t + 1)) t++; while (has(a, l - 1)) l--; t = Math.floor(t) + 1; l = Math.floor(l); c.q = (t - b) / (t - l); c.span = t - l; } } else { c.rim = [false, false, false, false]; if (c.f === 'up' || c.f === 'down') { c.rim[0] = c.v === 0; c.rim[1] = c.v === c.h - 1; } else { c.rim[2] = c.u === 0; c.rim[3] = c.u === c.w - 1; if (flat) { c.rim[0] = c.v === 0; c.rim[1] = c.v === c.h - 1; } } } return c; };
      rects(g, w, h).forEach(([i, j, a, b], n) => { const size = flat ? [a, W, b] : [a, b, W], at = flat ? [x0 + i + a / 2, z, y0 + j + b / 2] : [x0 + i + a / 2, y0 + j, z]; at[0] += off[0]; at[1] += off[1]; M.cube(`${name}${tag}${n ? ' ' + (n + 1) : ''}`, at, size, brushOn(paint, size, at, true, more), { rot, skip, group: group || (rot ? name : undefined) }); }); };
    if (!bevel || W < 3) { cut(grid, W, ''); return o; }
    const core = grid.slice(); let left = 0; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const on = (a, b) => a >= 0 && b >= 0 && a < w && b < h && grid[b * w + a]; if (!(on(i - 1, j) || i === 0 && bevel === 'ends') || !(on(i + 1, j)) || !on(i, j - 1) || !on(i, j + 1)) core[j * w + i] = 0; left += core[j * w + i]; }
    cut(grid, W - 2, ' rim'); if (left) cut(core, W, ''); return o; };
  /* the same, turned by any angle round a point: the model takes the nearest turn the game allows, the outline the rest */
  o.swing = (name, shape, box, W, paint, a, pivot, set = {}) => { const [r, rest] = split(a), R = Math.ceil(Math.max(...[[0, 1], [2, 1], [0, 3], [2, 3]].map(([i, j]) => Math.hypot(box[i] - pivot[0], box[j] - pivot[1])))), wide = rest ? [pivot[0] - R, pivot[1] - R, pivot[0] + R, pivot[1] + R] : box; return o.ext(name, rest ? turned(shape, rest, pivot) : shape, wide, W, paint, { ...set, rot: r ? ['z', r, [pivot[0], pivot[1], set.z || 0]] : undefined }); };
  /* a flat cut-out that faces z (or y). shape or (u, v, w, h, d) => pixel */
  o.card = (name, axis, at, w, h, paint, set) => { M.card(name, axis, at, whole(w), whole(h), paint, set); return o; };
  /* A bent thing out of boxes, as in the headpieces. plane 'xy' or 'xz', turns: [[length, width in the plane, angle]], angles in steps of 22.5 from x to the plane's other axis. deep: the width across the plane.
     paint(part) => paint, part = { i, n, s(c): how far along, side(c): which side of the bend: 1 on the left of its way }. Gives back the corners: [[x, y, z, angle]] */
  o.limb = (name, start, plane, turns, paint, { deep, lap = .3 } = {}) => {
    const [A, B] = { xy: [0, 1], xz: [0, 2] }[plane], K = 3 - A - B, total = turns.reduce((s, t) => s + t[0], 0), way = [[...start, turns[0][2]]]; let p = start.slice(), done = 0;
    turns.forEach(([len, wide, ang], i) => { const dir = [0, 0, 0]; dir[A] = Math.cos(ang * RAD); dir[B] = Math.sin(ang * RAD); let q = ((ang % 360) + 360) % 360, back = false; if (q >= 180) { q -= 180; back = true; } if (q > 135) { q -= 180; back = !back; } const alongA = Math.abs(q) <= 45, rest = alongA ? q : q - 90, L = alongA ? A : B, size = [0, 0, 0], more = i ? wide * lap : 0;
      size[L] = whole(len + more); size[alongA ? B : A] = whole(wide); size[K] = whole(typeof deep === 'function' ? deep(i) : deep ?? wide); const mid = p.map((v, k) => v + dir[k] * (len - more) / 2), axis = plane === 'xy' ? 'z' : 'y', turn = plane === 'xy' ? rest : -rest, at = [mid[0], mid[1] - size[1] / 2, mid[2]], from = done;
      const part = { i, n: turns.length, L, ang, s: c => { const t = [c.x / c.W, c.y / c.H, c.z / c.D][L]; return (from + (back ? 1 - t : t) * len) / total; }, side: c => { const S = 3 - L - K, t = [c.x / c.W, c.y / c.H, c.z / c.D][S] * 2 - 1; return S === (L === A ? B : A) ? t * (back ? -1 : 1) * (L === A ? 1 : -1) : 0; } };
      M.cube(`${name} ${i + 1}`, at, size, brushOn(paint(part), size, at, L === 0), rest ? { rot: [axis, turn, mid.slice()] } : {}); p = p.map((v, k) => v + dir[k] * len); done += len; way.push([...p, ang]); });
    return way; };
  /* a thin line of single pixels between two places, for strings and cables. plane 'xy' or 'xz' */
  o.line = (name, a, b, paint, { plane = 'xy', thick = 1 } = {}) => {
    const B = plane === 'xy' ? 1 : 2, K = 3 - B; let P = a, Q = b; const L = Math.abs(b[B] - a[B]) >= Math.abs(b[0] - a[0]) ? B : 0, S = L ? 0 : B; if (P[L] > Q[L]) [P, Q] = [Q, P];
    const n = whole(Q[L] - P[L]), at = i => P[S] + Math.round(mix(0, Q[S] - P[S], n > 1 ? i / (n - 1) : 0)); let i = 0, k = 0;
    while (i < n) { let j = i; while (j + 1 < n && at(j + 1) === at(i)) j++; const len = j - i + 1, size = [thick, thick, thick], mid = [0, 0, 0]; size[L] = len; mid[L] = P[L] + i + len / 2; mid[S] = at(i); mid[K] = mix(P[K], Q[K], (i + len / 2) / n); o.box(`${name} ${++k}`, [mid[0], mid[1] - size[1] / 2, mid[2]], size, paint, { lie: false }); i = j + 1; } return o; };
  return o;
}
/* the fewest boxes that fill a drawing: the largest first */
function rects(g, w, h) { g = g.slice(); const out = []; for (; ;) { let best = [0]; const up = new Int32Array(w); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) up[i] = 0; for (let j = 0; j < h; j++) { for (let i = 0; i < w; i++) up[i] = g[j * w + i] ? up[i] + 1 : 0; for (let i = 0; i < w; i++) { let m = 1e9; for (let k = i; k < w && up[k]; k++) { m = Math.min(m, up[k]); const s = m * (k - i + 1); if (s > best[0]) best = [s, i, j - m + 1, k - i + 1, m]; } } } if (!best[0]) return out; const [, i, j, a, b] = best; out.push([i, j, a, b]); for (let y = j; y < j + b; y++) g.fill(0, y * w + i, y * w + i + a); } }
/* takes away the sides that lie wholly inside other boxes: nobody can see them, and they would fill the picture */
export function cull(M) {
  const B = M.parts.filter(e => e.kind === 'cube').map(e => { const r = e.rot; if (!r) return { e, f: v => v }; const k = 'xyz'.indexOf(r[0]), a = (k + 1) % 3, b = (k + 2) % 3, c = Math.cos(-r[1] * RAD), s = Math.sin(-r[1] * RAD); return { e, f: v => { const x = v[a] - r[2][a], y = v[b] - r[2][b], q = v.slice(); q[a] = r[2][a] + x * c - y * s; q[b] = r[2][b] + x * s + y * c; return q; } }; });
  const inside = (v, self) => B.some(({ e, f }) => { if (e === self) return false; const q = f(v); return q[0] > e.from[0] + .005 && q[0] < e.to[0] - .005 && q[1] > e.from[1] + .005 && q[1] < e.to[1] - .005 && q[2] > e.from[2] + .005 && q[2] < e.to[2] - .005; }); let n = 0, i = 0; const P = M.places();
  for (const e of M.parts) for (const f of Object.keys(e.faces)) { const q = P[i++]; if (e.kind !== 'cube') continue; const w = Math.max(2, Math.ceil(Math.hypot(...q.U) * 2)), h = Math.max(2, Math.ceil(Math.hypot(...q.V) * 2)); let hid = true; for (let y = 0; hid && y <= h; y++) for (let x = 0; x <= w; x++) { const s = Math.min(.99, Math.max(.01, x / w)), t = Math.min(.99, Math.max(.01, y / h)); if (!inside(q.o.map((v, k) => v + q.U[k] * s + q.V[k] * t + q.n[k] * .03), e)) { hid = false; break; } } if (hid) { delete e.faces[f]; n++; } }
  M.parts = M.parts.filter(e => Object.keys(e.faces).length); return n; }
/* moves everything along the barrel, so that the longest weapons still fit the space a model has */
export const shift = (M, dx) => { for (const e of [...M.parts, ...M.fx]) { e.from = [e.from[0] + dx, e.from[1], e.from[2]]; e.to = [e.to[0] + dx, e.to[1], e.to[2]]; if (e.rot) e.rot = [e.rot[0], e.rot[1], [e.rot[2][0] + dx, e.rot[2][1], e.rot[2][2]]]; } };
export { T, hash, mat, lightOf, poly, oval, both, minus, mirror, stroke };
