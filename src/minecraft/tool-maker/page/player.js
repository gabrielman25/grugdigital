// The player: its parts, how it stands and how it swings, with the numbers of Minecraft Java 1.20.1. No picture of the game's is used:
// the skin is the visitor's own (skin.js), or ours.
import * as THREE from 'three';
import { X } from '../gen/view.js'; import { M4, P, picture, material, shape } from './mesh.js';
const { sin, cos, sqrt, PI } = Math, DEG = 180 / PI;
// a part of the game turns by x first, then y, then z
const turn = (x, y, z) => X.chain(X.rot(0, 0, z * DEG), X.rot(0, y * DEG, 0), X.rot(x * DEG, 0, 0));
export const BODY = X.chain(X.scale(.9375), X.scale(-1, -1, 1), X.move(0, -1.501, 0));   // from the game's upside-down blocks to ours: feet on the ground, looking to -Z

/* ---- the skin on the parts ----  name: [box, picture of the skin, picture of the outer layer, how far that layer stands off] */
const PARTS = slim => { const w = slim ? 3 : 4; return { head: [[-4, -8, -4, 8, 8, 8], [0, 0], [32, 0], .5], body: [[-4, 0, -2, 8, 12, 4], [16, 16], [16, 32], .25], armR: [[slim ? -2 : -3, -2, -2, w, 12, 4], [40, 16], [40, 32], .25], armL: [[-1, -2, -2, w, 12, 4], [32, 48], [48, 48], .25], legR: [[-2, 0, -2, 4, 12, 4], [0, 16], [0, 32], .25], legL: [[-2, 0, -2, 4, 12, 4], [16, 48], [0, 48], .25] }; };
// the corners of each side, from its picture's top left and round. y goes down, the front is -z, x0 is the player's right
function faces([x, y, z, w, h, d], [u, v], off = 0) {
  const [a, b, c, X1, Y1, Z1] = [x - off, y - off, z - off, x + w + off, y + h + off, z + d + off], at = (L, back) => back ? [L[0], L[3], L[2], L[1]] : L,
    side = (p, s, t, W, H, back) => ({ p: at(p, back), uv: at([[s, t], [s, t + H], [s + W, t + H], [s + W, t]].map(q => q.map(k => k / 4)), back) });   // 64 across, in sixteenths. back: the soles are seen from the other side
  return [side([[a, b, Z1], [a, b, c], [X1, b, c], [X1, b, Z1]], u + d, v, w, d), side([[a, Y1, Z1], [a, Y1, c], [X1, Y1, c], [X1, Y1, Z1]], u + d + w, v, w, d, true),
    side([[a, b, Z1], [a, Y1, Z1], [a, Y1, c], [a, b, c]], u, v + d, d, h), side([[a, b, c], [a, Y1, c], [X1, Y1, c], [X1, b, c]], u + d, v + d, w, h), side([[X1, b, c], [X1, Y1, c], [X1, Y1, Z1], [X1, b, Z1]], u + d + w, v + d, d, h), side([[X1, b, Z1], [X1, Y1, Z1], [a, Y1, Z1], [a, b, Z1]], u + 2 * d + w, v + d, w, h)];
}

/* ---- how it moves ----  age in ticks (20 a second); hit: how far into a swing, 0 to 1; guard: a shield on the left arm, from 0 at rest to 1 blocking, or null; aim: both arms, as [x, y, z] each, while something is loaded (loaded.js) */
function pose(slim, age, hit, look = 0, armed = true, guard = null, aim = null) {
  const sh = slim ? 2.5 : 2, bob = cos(age * .09) * .05 + .05, sway = sin(age * .067) * .05, by = hit ? sin(sqrt(hit) * 2 * PI) * .2 : 0; let R = { x: armed ? -PI / 10 : 0, y: by, z: 0 }, L = { x: by, y: by, z: 0 };   // the arm with an item is held 18 degrees forward
  if (hit) { const k = 1 - (1 - hit) ** 4; R.x -= sin(k * PI) * 1.2 + sin(hit * PI) * .7 * .75; R.y += by * 2; R.z += sin(hit * PI) * -.4; }
  if (guard != null) { L.x -= (18 + 36 * guard) / DEG; L.y += 30 * guard / DEG; }
  if (aim) [R, L] = aim.map(([x, y, z]) => ({ x, y, z })); else { R.z += bob; R.x += sway; L.z -= bob; L.x -= sway; }
  const at = (x, y, z, m) => X.chain(BODY, X.move(x * P, y * P, z * P), m), arm = turn(R.x, R.y, R.z), left = turn(L.x, L.y, L.z), ax = -cos(by) * 5, az = sin(by) * 5;
  return { head: at(0, 0, 0, turn(0, look, 0)), body: at(0, 0, 0, turn(0, by, 0)), armR: at(ax, sh, az, arm), armL: at(-ax, sh, -az, left), legR: at(-1.9, 12, 0, X.id()), legL: at(1.9, 12, 0, X.id()),
    // where the held item goes, before its own thirdperson_righthand. Thin arms hold it half a pixel further in
    hand: X.chain(at(ax + (slim ? .5 : 0), sh, az, arm), X.rot(-90, 0, 0), X.rot(0, 180, 0), X.move(P, .125, -.625)),
    off: X.chain(at(-ax - (slim ? .5 : 0), sh, -az, left), X.rot(-90, 0, 0), X.rot(0, 180, 0), X.move(-P, .125, -.625)) };
}
export const SWING = 300;   // milliseconds: six ticks
/* the held item in first person, before its own firstperson_righthand. f: how far into the swing. This is the swing of someone who hits a block. After a
   hit on a mob or on thin air the game also drops the item out of sight until it is ready again: left out, because then nobody would see the swing */
export function firstPerson(f) { const q = sin(f * f * PI), g = sin(sqrt(f) * PI); return X.chain(X.move(-.4 * g, .2 * sin(sqrt(f) * 2 * PI), -.2 * sin(f * PI)), X.move(.56, -.52, -.72), X.rot(0, 45 - q * 20, 0), X.rot(0, 0, -20 * g), X.rot(-80 * g, 0, 0), X.rot(0, -45, 0)); }

export class Player {
  constructor() { this.group = new THREE.Group(); this.meshes = {}; this.over = []; this.suit = null; this.slim = false; }
  // skin: { px, size, slim } from skin.js
  wear({ px, size, slim }) {
    this.group.clear(); for (const m of Object.values(this.meshes).flat()) { m.geometry.dispose(); m.material.dispose(); } this.tex?.dispose(); this.meshes = {}; this.slim = slim;
    const s = size / 64, own = new Uint8Array(px), parts = Object.entries(PARTS(slim)); this.tex = picture(own, size, size);
    // the inner layer has no see-through pixels in the game
    for (const [, [[, , , w, h, d], [u, v]]] of parts) for (let y = v * s; y < (v + d + h) * s; y++) for (let x = u * s; x < (u + 2 * (w + d)) * s; x++) own[(y * size + x) * 4 + 3] = 255;
    for (const [name, [box, inner, outer, off]] of parts) this.meshes[name] = [[inner, 0], [outer, off]].map(([uv, o], i) => { const m = new THREE.Mesh(shape(faces(box, uv, o)), material([this.tex], true)); m.material.transparent = !!i; if (i) m.material.side = THREE.DoubleSide; m.renderOrder = i + 1; m.matrixAutoUpdate = false; m.frustumCulled = false; this.group.add(m); return m; });
    this.dress(this.suit);
  }
  /* armor over the skin, from ../../flow/armor.js: a list of { shapes: { part: { outer, inner: its sides } }, outer, inner: { w, h, px } }, or null for none. Hard pixels, both sides drawn, thin arms or not */
  dress(suit) {
    for (const [, m] of this.over) { this.group.remove(m); m.geometry.dispose(); m.material.dispose(); } this.worn?.forEach(t => t.dispose()); this.over = []; this.worn = []; this.suit = suit;
    for (const L of suit || []) for (const sheet of ['inner', 'outer']) { const S = L[sheet], t = picture(S.px, S.w, S.h); this.worn.push(t);
      for (const [part, Q] of Object.entries(L.shapes)) if (Q[sheet]) { const m = new THREE.Mesh(shape(Q[sheet]), material([t], true)); m.material.transparent = false; m.material.side = THREE.DoubleSide; m.renderOrder = 1; m.matrixAutoUpdate = false; m.frustumCulled = false; this.group.add(m); this.over.push([part, m]); } }
  }
  hold(age, hit, look, armed, guard, aim) { const p = pose(this.slim, age, hit, look, armed, guard, aim); this.off = p.off; this.top = p.head; for (const [k, L] of Object.entries(this.meshes)) { const m = M4(X.mul(p[k], X.scale(P))); for (const q of L) { q.matrix.copy(m); q.matrixWorldNeedsUpdate = true; } for (const [part, q] of this.over) if (part === k) { q.matrix.copy(m); q.matrixWorldNeedsUpdate = true; } } return p.hand; }
}
