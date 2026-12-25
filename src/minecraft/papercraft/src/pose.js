// Arm poses that work in paper. Legs and head stay straight. An arm is glued on in one of two ways:
//   swing: by its flat inner side, turned round the shoulder. 0 hangs down, 90 points forward, 180 straight up, below 0 backwards. Two flat sides on each other, so every angle works.
//   'out': by its top, so it points sideways.
// All of this is seen from the character's side: y down from the top of the body, z to the back, in u.
export const POSES = {
  stand: { name: 'Stand', R: 0, L: 0 }, walk: { name: 'Walk', R: 38, L: -38 }, point: { name: 'Point', R: 90, L: 0 }, zombie: { name: 'Zombie', R: 90, L: 90 },
  wave: { name: 'Wave', R: 0, L: 170 }, cheer: { name: 'Cheer', R: 170, L: 170 }, wings: { name: 'Wings', R: 'out', L: 'out' }, dance: { name: 'Dance', R: 135, L: -55 },
};
export const RANGE = [-90, 180];
const angle = v => v === 'out' ? 'out' : Number.isFinite(v) ? Math.max(RANGE[0], Math.min(RANGE[1], v)) : 0;
// a pose by its name, or { R, L } with any angles
export const readPose = p => { const q = typeof p === 'string' && Object.hasOwn(POSES, p) ? POSES[p] : p || {}; return { R: angle(q.R), L: angle(q.L) }; };

/* The shoulder: how far under the top of the body (y) an arm turns. Up to 90 degrees it sinks just enough that its corner never stands above the body, where long hair hangs */
export const shoulder = a => { const r = Math.min(90, Math.abs(a)) * Math.PI / 180; return 2 * Math.cos(r) + 2 * Math.sin(r); };
// where a point of the arm, y down from its top and z from its middle, ends up beside the body
export function swing(a, [y, z]) { const r = a * Math.PI / 180, c = Math.cos(r), s = Math.sin(r), p = shoulder(a); return [p + (y - 2) * c + z * s, z * c - (y - 2) * s]; }
export const back = (a, [y, z]) => { const r = a * Math.PI / 180, c = Math.cos(r), s = Math.sin(r), q = y - shoulder(a); return [2 + q * c - z * s, z * c + q * s]; };
// the arm seen from the side, as a shape
export const armShape = a => [[0, -2], [12, -2], [12, 2], [0, 2]].map(q => swing(a, q));

// the part of a shape that lies inside another one. Both without dents
export function common(A, B) {
  const turn = B.reduce((s, p, i) => { const q = B[(i + 1) % B.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) > 0 ? 1 : -1; let P = A;
  B.forEach((a, i) => { const b = B[(i + 1) % B.length], side = p => turn * ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])), out = []; P.forEach((p, j) => { const q = P[(j + 1) % P.length], s = side(p), t = side(q); if (s >= 0) out.push(p); if (s > 0 && t < 0 || s < 0 && t > 0) { const k = s / (s - t); out.push([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]); } }); P = out; });
  return P.filter((p, i) => { const q = P[(i + 1) % P.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-6; });
}
export const area = P => Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
export const middle = P => { let a = 0, x = 0, y = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length], c = p[0] * q[1] - q[0] * p[1]; a += c; x += (p[0] + q[0]) * c; y += (p[1] + q[1]) * c; }); return [x / 3 / a, y / 3 / a]; };
// a little smaller all round, so that a drawn line stays hidden
export const inset = (P, d) => { const m = middle(P), s = Math.sign(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)), L = P.map((a, i) => { const b = P[(i + 1) % P.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / l * s, (b[0] - a[0]) / l * s]; return { n, c: n[0] * a[0] + n[1] * a[1] + d }; });
  return L.map((e, i) => { const f = L[(i + L.length - 1) % L.length], D = e.n[0] * f.n[1] - e.n[1] * f.n[0]; return Math.abs(D) < 1e-6 ? m : [(e.c * f.n[1] - f.c * e.n[1]) / D, (e.n[0] * f.c - f.n[0] * e.c) / D]; }); };

const BODY = [[0, -2], [12, -2], [12, 2], [0, 2]];   // the side of the body
/* Where an arm and the body are glued: the shape on the body's side, [y, z] in u from its top. w: how wide the arm is */
export const glued = (a, w) => a === 'out' ? [[0, -2], [w, -2], [w, 2], [0, 2]] : common(armShape(a), BODY);
// does an arm run into the raised hair beside the head? rows: [z, first, last]: half a u of the head's side, and where its paper begins and ends, down from the top of the head in u
export const hits = (a, rows) => a !== 'out' && rows.some(([z, y0, y1]) => y1 > y0 && area(common(armShape(a), [[y0 - 8, z - .45], [y1 - 8, z - .45], [y1 - 8, z + .95], [y0 - 8, z + .95]])) > 1e-4);
