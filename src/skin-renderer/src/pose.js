/* POSE: how the character stands. The head, the arms and the legs turn at their Minecraft joints, and the elbows, the knees and the waist bend.
   A pose: { q: seven turns [root, head, body, right arm, left arm, right leg, left leg] as quaternions [x, y, z, w],
             b: five bends [body, right arm, left arm, right leg, left leg], each [about x, about z] in radians,
             p: where the hips are, in skin pixels from the spot on the floor under them }. Nothing but p decides the height: a part that moves never lifts or drops the rest.
   A limb that bends is cut in the middle into two halves that meet on a slant, like a mitre joint, so there is never a gap: the squares near the bend stretch on the outside and squeeze on the inside. */
SR.pose = (() => {
'use strict';
const PX = .9375 / 16, D = Math.PI / 180, HALF = 6;   // a skin pixel in blocks, as the game draws players; half a limb
const qm = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const qa = (x, y, z, a) => { const s = Math.sin(a / 2), l = Math.hypot(x, y, z) || 1; return [x / l * s, y / l * s, z / l * s, Math.cos(a / 2)]; }, qc = q => [-q[0], -q[1], -q[2], q[3]], qn = q => { const l = Math.hypot(...q) || 1; return q.map(v => v / l); };
const euler = (x, y, z) => qm(qm(qa(0, 1, 0, y * D), qa(1, 0, 0, x * D)), qa(0, 0, 1, z * D));   // degrees: turn, then lean, then tilt
const qr = (q, v) => { const [x, y, z, w] = q, tx = 2 * (y * v[2] - z * v[1]), ty = 2 * (z * v[0] - x * v[2]), tz = 2 * (x * v[1] - y * v[0]); return [v[0] + w * tx + y * tz - z * ty, v[1] + w * ty + z * tx - x * tz, v[2] + w * tz + x * ty - y * tx]; };
const between = (a, b) => { const la = Math.hypot(...a) || 1, lb = Math.hypot(...b) || 1, d = (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / (la * lb); if (d < -.9999) { const ax = Math.abs(a[0]) < Math.abs(a[1]) ? [0, -a[2], a[1]] : [-a[2], 0, a[0]]; return qa(ax[0], ax[1], ax[2], Math.PI); } return qn([(a[1] * b[2] - a[2] * b[1]) / (la * lb), (a[2] * b[0] - a[0] * b[2]) / (la * lb), (a[0] * b[1] - a[1] * b[0]) / (la * lb), 1 + d]); };
const slerp = (a, b, t) => { let d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3]; const s = d < 0 ? -1 : 1; d = Math.abs(d); let p = 1 - t, q = t; if (d < .9995) { const o = Math.acos(d), z = Math.sin(o); p = Math.sin((1 - t) * o) / z; q = Math.sin(t * o) / z; } return qn(a.map((v, i) => v * p + b[i] * q * s)); };
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
/* the turn of a part as three numbers, in degrees, each the way people think of it: forward, turn, out (or tilt). A turn can be told in two ways: the one nearest to was is taken */
const SIGN = [[1, 1, 1], [1, 1, 1], [1, 1, 1], [-1, 1, -1], [-1, 1, 1], [-1, 1, -1], [-1, 1, 1]], BSIGN = [[1, 1], [-1, -1], [-1, 1], [1, -1], [1, 1]];   // for the bends: in the natural way, then outwards
const wrap = a => ((a + 180) % 360 + 360) % 360 - 180;
function angles(k, q, was) { const [x, y, z, w] = q, a = [Math.asin(Math.max(-1, Math.min(1, -2 * (y * z - w * x)))) / D, Math.atan2(2 * (x * z + w * y), 1 - 2 * (x * x + y * y)) / D, Math.atan2(2 * (x * y + w * z), 1 - 2 * (x * x + z * z)) / D], b = [180 - a[0], a[1] + 180, a[2] + 180].map(wrap), s = SIGN[k], o = was ? was.map((v, i) => v * s[i]) : [0, 0, 0], far = c => c.reduce((n, v, i) => n + Math.abs(wrap(v - o[i])), 0); return (far(a) <= far(b) + .01 ? a : b).map((v, i) => v * s[i] || 0); }
const turned = (k, a) => euler(a[0] * SIGN[k][0], a[1] * SIGN[k][1], a[2] * SIGN[k][2]);
/* the ready poses, in degrees, as in SIGN: root, head and body [forward, turn, tilt], a limb [forward, turn, out, bend, bend outwards], body also [.., bend, bend sideways].
   y: lifted off the floor, in pixels */
const POSES = {
  stand:  { h: [0, -6, 0], ra: [-3, 0, 5, 6], la: [3, 0, 5, 8], rl: [0, 0, 2], ll: [0, 0, 2] },
  wave:   { h: [-4, -8, 7], b: [0, 0, 2, 0, -3], ra: [6, 0, 104, 0, 52], la: [-6, 0, 10, 14], rl: [0, 0, 4], ll: [3, 0, 5, 6] },
  walk:   { r: [0, 24, 0], h: [2, -16, 0], b: [3, 0, 0], ra: [-32, 0, 3, 16], la: [30, 0, 3, 34], rl: [30, 0, 0, 12], ll: [-20, 0, 0, 30] },
  run:    { r: [0, 30, 0], h: [-16, -20, 0], b: [14, 8, 0, 8], ra: [-48, 0, 8, 82], la: [52, 0, 6, 86], rl: [72, 0, 0, 72], ll: [-34, 0, 0, 62], y: 2 },
  sit:    { r: [0, 30, 0], h: [4, -18, 0], b: [-12, 0, 0, 14], ra: [-28, 0, 14, 10], la: [58, -14, 4, 38], rl: [112, 8, 4, 96], ll: [84, -8, 6, 22] },
  hero:   { h: [-9, 18, 0], b: [-4, 8, 0, -6], ra: [-18, 0, 44, 20, -62], la: [-18, 0, 44, 20, -62], rl: [0, -8, 14], ll: [0, 8, 14] },
  point:  { h: [-3, 26, 0], b: [0, 14, 0], ra: [-20, 0, 30, 30, -58], la: [90, 14, 0], rl: [-9, 0, 5], ll: [12, 0, 5, 10] },
  back:   { r: [0, 150, 0], h: [-6, 66, 0], b: [0, 14, 0, -4], ra: [-14, 0, 10, 20], la: [8, 0, 8, 20], rl: [-7, 0, 3], ll: [12, 0, 4, 16] },
  cheer:  { h: [-18, 0, 0], b: [-5, 0, 0, -6], ra: [6, 0, 128, 0, 30], la: [6, 0, 128, 0, 30], rl: [0, 0, 11], ll: [0, 0, 11] },
  jump:   { h: [-14, 10, 0], b: [-4, 0, 3, -8], ra: [20, 0, 132, 0, 24], la: [14, 0, 112, 0, 28], rl: [88, 0, 6, 92], ll: [-22, 0, 8, 48], y: 13 },
  fight:  { h: [2, 26, 0], b: [8, -28, 0, 8], ra: [34, 0, 10, 104], la: [88, -6, 4, 12], rl: [-28, 0, 8, 22], ll: [38, 0, 6, 36] },
  zombie: { h: [10, 0, 9], b: [4, 0, -2, 10], ra: [92, 4, 0, 6], la: [70, -6, 0, 22], rl: [20, 0, 0, 14], ll: [-18, 0, 0, 20] },
  sneak:  { h: [-24, 16, 0], b: [14, 0, 0, 26], ra: [8, 0, 10, 54], la: [24, 0, 10, 62], rl: [58, 0, 4, 86], ll: [14, 0, 4, 70] },
  think:  { h: [13, -12, 5], b: [0, 0, 0, 7], ra: [36, 34, 0, 124], la: [22, -62, 2, 84], rl: [0, 0, 3], ll: [10, 0, 5, 12] },
  bow:    { h: [12, 0, 0], b: [26, 0, 0, 36], ra: [34, 34, 0, 62], la: [-26, 0, 44, 10], rl: [0, 0, 0], ll: [16, 0, 3, 4] },
  kick:   { r: [0, 36, 0], h: [6, -20, 0], b: [-18, -10, 0, 8], ra: [34, 0, 30, 54], la: [-20, 0, 42, 58], rl: [98, 0, 4, 6], ll: [-8, 0, 4, 14], y: 0 },
  dance:  { h: [-6, 12, -12], b: [0, -10, 5, 0, 12], ra: [10, 0, 116, 0, 50], la: [30, 0, 46, 70], rl: [26, 0, 24, 40], ll: [-4, 0, 12, 6] },
  lie:    { r: [-90, 62, 0], h: [26, -10, 0], ra: [158, 0, 30, 104, 0], la: [158, 0, 30, 104, 0], rl: [44, 0, 4, 84], ll: [4, 0, 8, 6] },
  fly:    { r: [64, 34, 0], h: [-48, -12, 0], b: [0, 0, 0, -12], ra: [172, 0, 4], la: [-10, 0, 14, 26], rl: [-8, 0, 3, 10], ll: [26, 0, 3, 64], y: 20 },
  tpose:  { ra: [0, 0, 90], la: [0, 0, 90] },
};
const KEYS = ['r', 'h', 'b', 'ra', 'la', 'rl', 'll'];   // root first; a part's number in the skin is its place here less one
const copy = p => ({ q: p.q.map(a => a.slice()), b: p.b.map(a => a.slice()), p: p.p.slice() });
let BOX = null; const boxes0 = () => BOX || (BOX = SR.skin.boxes(false));
/* make(name, lift): a ready pose, standing on the floor (or lifted off it) */
const make = name => { const o = POSES[name] || {}, p = { q: KEYS.map((k, i) => turned(i, o[k] || [0, 0, 0])), b: [2, 3, 4, 5, 6].map((i, n) => { const a = o[KEYS[i]] || []; return bendOf(n + 1, [(a[3] || 0) * D * BSIGN[n][0], (a[4] || 0) * D * BSIGN[n][1]]); }), p: [0, 12, 0] }; return ground(p, o.y || 0); };
// how far a bend may go before the squares on the inside would turn over. part: 1 to 5
function bendOf(part, v) { const b = boxes0()[part], th = Math.hypot(v[0], v[1]); if (th < 1e-5) return [0, 0]; const ext = (Math.abs(v[1]) * b.s[0] + Math.abs(v[0]) * b.s[2]) / th / 2 + SR.skin.OUT[part], top = Math.min(2 * Math.atan(5.55 / ext), part === 1 ? 1.75 : 2.4), k = Math.min(1, top / th); return [v[0] * k, v[1] * k]; }
const bendQ = v => { const a = Math.hypot(v[0], v[1]); return a < 1e-6 ? [0, 0, 0, 1] : qa(v[0], 0, v[1], a); };
// the bend that brings a half from its straight way (up or down) towards v, with no twist in it
const bendTo = (part, v) => { const u = part === 1 ? 1 : -1, q = between([0, u, 0], v), s = Math.hypot(q[0], q[2]), a = 2 * Math.atan2(s, q[3]); return bendOf(part, s < 1e-6 ? [0, 0] : [q[0] / s * a, q[2] / s * a]); };
const mix = (a, b, t) => ({ q: a.q.map((q, i) => slerp(q, b.q[i], t)), b: a.b.map((v, i) => v.map((x, k) => x + (b.b[i][k] - x) * t)), p: a.p.map((v, i) => v + (b.p[i] - v) * t) });
// left and right change places
const flipQ = q => [q[0], -q[1], -q[2], q[3]], flipB = v => [v[0], -v[1]], mirror = p => { const q = p.q.map(flipQ), b = p.b.map(flipB); return { q: [q[0], q[1], q[2], q[4], q[3], q[6], q[5]], b: [b[0], b[2], b[1], b[4], b[3]], p: [-p.p[0], p.p[1], p.p[2]] }; };
const other = [0, 1, 3, 2, 5, 4], across = (p, i) => { const o = copy(p), j = other[i]; o.q[j + 1] = flipQ(p.q[i + 1]); if (i) o.b[j - 1] = flipB(p.b[i - 1]); return o; };   // a limb copied to the other side
/* where every part is: M[part] = { q, t } with world = turn(q, p * PX) + t, p in skin pixels; and for one that bends, m: the same for the half that moves, e (towards the inside of the bend, x and z), k (the slant),
   s (which half moves: 1 the upper, -1 the lower), c (the middle of the limb). at: a place in the scene [x, y, z] that the pose's p is counted from; yaw: a further turn of the whole */
function fit(pose, boxes, at, yaw) {
  const root = qm(qa(0, 1, 0, yaw || 0), pose.q[0]), out = [], joint = (q, t, j, r) => { const Q = qm(q, r); return { q: Q, t: sub(add(t, qr(q, j)), qr(Q, j)) }; }, R = { q: root, t: sub(pose.p, qr(root, [0, 12, 0])) };   // in pixels first
  const bend = (o, i) => { const b = boxes[i], v = i ? pose.b[i - 1] : [0, 0], a = Math.hypot(v[0], v[1]); o.s = i === 1 ? 1 : -1; o.c = [b.p[0] + b.s[0] / 2, b.p[1] + HALF, b.p[2] + b.s[2] / 2]; o.k = 0; o.e = [0, 0]; if (i && a > 1e-4) { const r = bendQ(v); o.m = joint(o.q, o.t, o.c, r); o.k = Math.tan(a / 2); o.e = [-v[1] / a * o.s, v[0] / a * o.s]; } else o.m = { q: o.q, t: o.t }; return o; };
  const body = out[1] = bend(joint(R.q, R.t, boxes[1].j, pose.q[2]), 1), up = body.m; out[0] = bend(joint(up.q, up.t, boxes[0].j, pose.q[1]), 0);
  for (const i of [2, 3]) out[i] = bend(joint(up.q, up.t, boxes[i].j, pose.q[i + 1]), i); for (const i of [4, 5]) out[i] = bend(joint(R.q, R.t, boxes[i].j, pose.q[i + 1]), i);
  const w = o => { o.t = o.t.map((v, k) => v * PX + at[k]); }; for (const o of out) { if (o.m.t !== o.t) w(o.m); w(o); if (!o.k) o.m = { q: o.q, t: o.t }; } out.root = R.q; out.hip = pose.p.map((v, k) => v * PX + at[k]); return out; }
// a part's own spot → where it is drawn before its turn (the slant of the bend), and which half it is on
const slant = (m, p, up) => { if (!m.k) return p; const sd = up === undefined ? (p[1] > m.c[1] ? 1 : -1) : up, a = (p[1] - m.c[1]) * sd, f = Math.max(0, Math.min(1, 1 - a / HALF)); return [p[0], m.c[1] + sd * (a + ((p[0] - m.c[0]) * m.e[0] + (p[2] - m.c[2]) * m.e[1]) * m.k * f), p[2]]; };
const put = (f, p) => { const v = qr(f.q, [p[0] * PX, p[1] * PX, p[2] * PX]); return [v[0] + f.t[0], v[1] + f.t[1], v[2] + f.t[2]]; }, back = (f, p) => mul(qr(qc(f.q), sub(p, f.t)), 1 / PX), side = (m, p) => p[1] > m.c[1] ? 1 : -1;
const toWorld = (m, p) => { const s = side(m, p); return put(m.k && s === m.s ? m.m : m, slant(m, p, s)); };
/* the corners of a part as it is drawn, in the world: eight for a stiff one, and the ring at the bend too */
function corners(m, b) { const r = []; for (const y of m.k ? [0, 1, 2, 3] : [0, 3]) for (let k = 0; k < 4; k++) { const p = [b.p[0] + (k & 1 ? b.s[0] : 0), b.p[1] + (y === 0 ? 0 : y === 3 ? b.s[1] : HALF), b.p[2] + (k & 2 ? b.s[2] : 0)], s = y < 2 ? -1 : 1; r.push(put(m.k && s === m.s ? m.m : m, m.k ? slant(m, p, s) : p)); } return r; }
// the same pose set down so that its lowest corner is on the floor, or lift pixels over it
function ground(pose, lift, boxes) { const B = boxes || boxes0(), M = fit(pose, B, [0, 0, 0], 0); let low = 1e9; for (let i = 0; i < 6; i++) for (const c of corners(M[i], B[i])) low = Math.min(low, c[1]); pose.p = [pose.p[0], pose.p[1] - low / PX + (lift || 0), pose.p[2]]; return pose; }
/* ---- what can be taken hold of. Twelve pieces: 0 head, 1 the body at the hips, 2 3 upper arms, 4 5 upper legs; 6 the chest (bends at the waist), 7 8 lower arms, 9 10 lower legs; 11 the whole character ---- */
const partOf = s => s === 6 ? 1 : s > 6 && s < 11 ? s - 5 : s, bends = s => s > 5 && s < 11;
/* what a ray from the page meets: { seg, part, p (in that half's own pixels), w (in the world), d } or null */
function pick(M, boxes, o, d) { let best = null; for (let i = 0; i < 6; i++) { const b = boxes[i], m = M[i]; for (const sd of m.k || i ? [-1, 1] : [0]) { const f = sd === m.s ? m.m : m, a = back(f, o), v = mul(qr(qc(f.q), d), 1 / PX), pl = []; for (let k = 0; k < 3; k++) { if (k === 1 && sd) continue; pl.push([k, 1, b.p[k] + b.s[k] + .5], [k, -1, -(b.p[k] - .5)]); } let t0 = 0, t1 = 1e9, ok = true; const cut = (na, nv, c) => { if (Math.abs(nv) < 1e-12) { if (na > c) ok = false; return; } const t = (c - na) / nv; if (nv > 0) t1 = Math.min(t1, t); else t0 = Math.max(t0, t); };   // inside is n.p <= c
      for (const [k, s, c] of pl) cut(a[k] * s, v[k] * s, c); if (sd) { cut((a[1] - m.c[1]) * sd, v[1] * sd, HALF + .5); const n = p => -(p[1]) * sd + (p[0] * m.e[0] + p[2] * m.e[1]) * m.k; cut(n(sub(a, m.c)), n(v), .02); } if (ok && t0 < t1 && (!best || t0 < best.d)) best = { seg: !i ? 0 : sd === m.s ? i === 1 ? 6 : i + 5 : i, part: i, d: t0, p: add(a, mul(v, t0)), w: add(o, mul(d, t0)) }; } } return best; }
const frameOf = (M, s) => bends(s) ? M[partOf(s)].m : M[s], pivot = (M, boxes, s) => s === 11 ? M.hip : bends(s) ? put(M[partOf(s)], M[partOf(s)].c) : put(M[s], boxes[s].j), parentQ = (M, i) => i === 1 || i > 3 ? M.root : M[1].m.q;
// where a ray comes nearest to the spot a on a ball of its size round J (both counted from J)
function onBall(a, J, o, d, least) { const r = Math.max(Math.hypot(...a), least), oj = sub(o, J), B = dot(oj, d), C = dot(oj, oj) - r * r, k = B * B - C; if (k <= 0) return sub(oj, mul(d, B)); const s = Math.sqrt(k), P = t => add(oj, mul(d, t)), n = P(-B - s), f = P(-B + s), dn = Math.hypot(...sub(n, a)), df = Math.hypot(...sub(f, a)); return dn <= df * 1.15 ? n : f; }
/* swing: turn a piece at its joint, so that the spot that was grabbed goes where the ray points. Changes the pose */
function swing(pose, M, boxes, g, o, d) { const s = g.seg, i = partOf(s), F = frameOf(M, s), J = pivot(M, boxes, s), a = sub(put(F, g.p), J), turn = between(a, onBall(a, J, o, d, i === 0 ? .3 : .2)), whole = qm(turn, F.q);
  if (bends(s)) pose.b[i - 1] = bendTo(i, qr(qm(qc(M[i].q), whole), [0, i === 1 ? 1 : -1, 0])); else pose.q[i + 1] = qn(qm(qc(parentQ(M, i)), whole)); }
/* reach: a hand or a foot goes to a spot in the world; the elbow or the knee bends as it must, the way it already bends */
function reach(pose, M, boxes, i, to) { const b = boxes[i], m = M[i], J = put(m, b.j), v = sub(to, J), far = Math.hypot(...v) / PX, now = pose.b[i - 1], a = Math.hypot(...now), ax = a > .05 ? [now[0] / a, now[1] / a] : [i < 4 ? -1 : 1, 0], end = [m.c[0], b.p[1], m.c[2]];
  const hand = th => add(qr(bendQ([ax[0] * th, ax[1] * th]), sub(end, m.c)), sub(m.c, b.j)); let lo = 0, hi = Math.hypot(...bendOf(i, [ax[0] * 3, ax[1] * 3])); if (far >= Math.hypot(...hand(0))) hi = 0; else for (let n = 0; n < 22; n++) { const t = (lo + hi) / 2; if (Math.hypot(...hand(t)) > far) lo = t; else hi = t; }
  pose.b[i - 1] = [ax[0] * hi, ax[1] * hi]; pose.q[i + 1] = qn(qm(qc(parentQ(M, i)), qm(between(qr(m.q, hand(hi)), v), m.q))); }
/* elbow: an elbow or a knee goes to a spot, and the hand or the foot stays as near as it can to where it was */
function elbow(pose, M, boxes, i, to) { const b = boxes[i], m = M[i], J = put(m, b.j), end = put(m.m, [m.c[0], b.p[1], m.c[2]]), q = qm(between(sub(put(m, m.c), J), sub(to, J)), m.q), c = add(J, mul(qr(q, sub(m.c, b.j)), PX)); pose.q[i + 1] = qn(qm(qc(parentQ(M, i)), q)); pose.b[i - 1] = bendTo(i, qr(qc(q), sub(end, c))); }
/* turn a piece by an angle about one of its own three ways (0 x, 1 y, 2 z). A bend has no way 1 */
function spin(pose, s, axis, a) { const i = partOf(s); if (bends(s)) { const v = pose.b[i - 1].slice(); v[axis ? 1 : 0] += a; pose.b[i - 1] = bendOf(i, v); } else { const k = s === 11 ? 0 : i + 1; pose.q[k] = qn(qm(pose.q[k], qa(axis === 0 ? 1 : 0, axis === 1 ? 1 : 0, axis === 2 ? 1 : 0, a))); } }
/* the dots: what each pulls, and where it is */
const DOTS = [['head', 0, [0, 32, 0]], ['chest', 6, [0, 22, 2]], ['hips', 11, [0, 12, 0]], ['rhand', 7], ['lhand', 8], ['relbow', 7], ['lelbow', 8], ['rfoot', 9], ['lfoot', 10], ['rknee', 9], ['lknee', 10]];
const dots = (M, boxes) => DOTS.map(([n, s, p]) => { const i = partOf(s), end = /hand|foot/.test(n), m = M[i]; return { n, seg: s, part: i, kind: n === 'hips' ? 'move' : end ? 'reach' : p ? 'swing' : 'elbow', w: n === 'hips' ? M.hip : p ? put(frameOf(M, s), p) : end ? put(m.m, [m.c[0], boxes[i].p[1], m.c[2]]) : put(m, m.c), p }; });
/* an older saved pose ({ q, y } and a turn apart) still opens */
const load = (o, yaw) => { if (!o || !Array.isArray(o.q) || o.q.length !== 7) return null; if (o.p && o.b) return copy(o); const p = { q: o.q.map(a => a.slice()), b: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0]], p: [0, 12, 0] }; p.q[0] = qm(qa(0, 1, 0, yaw || 0), p.q[0]); return ground(p, o.y || 0); };
return { PX, HALF, D, POSES, KEYS, SIGN, BSIGN, make, copy, mix, mirror, across, fit, pick, swing, reach, elbow, spin, bendOf, bendTo, dots, ground, corners, angles, turned, partOf, bends, frameOf, pivot, parentQ, put, back, slant, load, qm, qa, qc, qn, qr, between, euler, toWorld, sub, add, mul, dot, wrap };
})();
