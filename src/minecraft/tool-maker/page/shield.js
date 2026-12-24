// A shield on the player's left arm. Its shape, its picture and where the game puts it come from outside (src/minecraft/flow/shield.js), the drawing is the player's own.
import * as THREE from 'three';
import { M4, picture, material, shape } from './mesh.js';
export class Shield {
  constructor() { this.group = new THREE.Group(); this.on = false; this.raised = false; this.up = 0; }
  /* quads: the game's shield. S, px: its picture. third(k), first(k): where it goes in the hand and in first person, k from 0 at rest to 1 blocking */
  wear({ quads, S, px, third, first }) {
    this.tex?.dispose(); this.tex = picture(px, S, S); this.third = third; this.first = first;
    if (!this.mesh) { this.mesh = new THREE.Mesh(shape(quads), material([this.tex], true)); this.mesh.matrixAutoUpdate = false; this.mesh.frustumCulled = false; this.mesh.renderOrder = 2; this.group.add(this.mesh); }
    this.mesh.material.uniforms.t0.value = this.tex; this.on = true;
  }
  get guard() { return this.on ? this.up * this.up * (3 - 2 * this.up) : null; }
  // up or down, in a quarter of a second. true: it moved
  pass(dt, still) { const to = this.raised ? 1 : 0; if (!this.on || this.up === to) return false; this.up = still ? to : to ? Math.min(1, this.up + dt / 240) : Math.max(0, this.up - dt / 240); return true; }
  at(m) { this.mesh.matrix.copy(M4(m)); this.mesh.matrixWorldNeedsUpdate = true; }
}
