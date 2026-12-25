// An animal beside the player: boxes, joints and pictures come from outside (skins/kit/pet), the drawing is the player's own.
import * as THREE from 'three';
import { X } from '../gen/view.js'; import { M4, P, picture, material, shape } from './mesh.js';
const DEG = 180 / Math.PI, BASE = X.chain(X.scale(-1, -1, 1), X.move(0, -1.5, 0)), SMALL = X.chain(X.scale(.8), BASE), BIG = X.chain(X.scale(1.1), BASE);   // from the game's upside-down blocks to ours: feet on the ground, looking to -Z
export class Pet {
  // cat: the game's cats are smaller, and their heads and tails turn round other places. horse: larger, and it stands still
  constructor(kind) { this.cat = kind === 'cat'; this.horse = kind === 'horse'; this.group = new THREE.Group(); this.parts = []; this.on = false; }
  /* boxes: [{ at, faces: [{ p, u, v, r }] }] in sixteenths of a block, r: x y w h on a picture 64 wide, 32 high (a horse's: 64). layers: [{ width, height, data, boxes }], drawn over each other. poses: { stand: { joint: [x, y, z, turn] } } */
  wear({ layers, poses }) {
    this.group.clear(); for (const p of this.parts) { p.m.geometry.dispose(); p.m.material.dispose(); } this.pics?.forEach(t => t.dispose()); this.parts = []; this.poses = poses;
    this.pics = layers.map((L, i) => { const t = picture(new Uint8Array(L.data), L.width, L.height); for (const b of L.boxes) {
      const Q = b.faces.map(({ p, u, v, r }) => { const at = (i, j) => [0, 1, 2].map(k => (p[k] + u[k] * i + v[k] * j) * P), s = (i, j) => [(r[0] + r[2] * i) / 4, (r[1] + r[3] * j) / (4 * L.height / L.width)]; return { p: [at(0, 0), at(0, 1), at(1, 1), at(1, 0)], uv: [s(0, 0), s(0, 1), s(1, 1), s(1, 0)] }; });
      const m = new THREE.Mesh(shape(Q), material([t], true)); m.material.side = THREE.DoubleSide; m.renderOrder = 1 + i; m.matrixAutoUpdate = false; m.frustumCulled = false; this.group.add(m); this.parts.push({ m, at: b.at }); } return t; });
    this.on = true;
  }
  // it breathes, looks about and wags. age in ticks, spot: where it stands, as a matrix
  stand(age, pose, spot) {
    const J = this.poses[pose] || this.poses.stand; if (this.cat) return this.prowl(age, J, spot); if (this.horse) return this.still(J, spot); const root = X.chain(spot, BASE), wag = Math.sin(age * .55) * 16 * (.55 + .45 * Math.sin(age * .037)), nod = Math.sin(age * .05) * 2.5, look = Math.sin(age * .021) * 9;
    for (const { m, at } of this.parts) { const j = J[at], M = X.chain(root, X.move(j[0] * P, j[1] * P, j[2] * P), at === 'tail' ? X.rot(0, wag, 0) : at === 'head' ? X.chain(X.move(P, 0, 0), X.rot(0, look, 0), X.rot(nod, 0, 0), X.move(-P, 0, 0)) : X.id(), X.rot(j[3] * DEG, 0, 0)); m.matrix.copy(M4(M)); m.matrixWorldNeedsUpdate = true; }
  }
  // a horse doesn't move (the owner's call)
  still(J, spot) { const root = X.chain(spot, BIG); for (const { m, at } of this.parts) { const j = J[at]; m.matrix.copy(M4(X.chain(root, X.move(j[0] * P, j[1] * P, j[2] * P), X.rot(j[3] * DEG, 0, 0)))); m.matrixWorldNeedsUpdate = true; } }
  // a cat looks round slowly, and its tail swings from side to side: the tip after the rest
  prowl(age, J, spot) {
    const root = X.chain(spot, SMALL), sway = Math.sin(age * .06) * 12, late = Math.sin(age * .06 - .9) * 16, look = Math.sin(age * .019) * 11, nod = Math.sin(age * .043) * 3, T = J.tail, by = ([x, y, z], m) => X.chain(X.move(x * P, y * P, z * P), m, X.move(-x * P, -y * P, -z * P)), tail = by(T, X.rot(0, sway, 0));
    for (const { m, at } of this.parts) { const j = J[at], own = X.chain(X.move(j[0] * P, j[1] * P, j[2] * P), at === 'head' ? X.chain(X.rot(0, look, 0), X.rot(nod, 0, 0)) : X.id(), X.rot(j[3] * DEG, 0, 0)), M = X.chain(root, at === 'tail' ? tail : at === 'tip' ? X.chain(tail, by(j, X.rot(0, late, 0))) : X.id(), own); m.matrix.copy(M4(M)); m.matrixWorldNeedsUpdate = true; }
  }
}
