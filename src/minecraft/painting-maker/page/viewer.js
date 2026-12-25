// The painting on a wall at its real size: blocks a meter wide, and the player next to it in the visitor's own skin. Nothing here is the game's: the wall, the floor and the player's stand-in are our own.
// The player and the way things are lit come from the sword maker, so the makers look alike.
import * as THREE from 'three';
import { P, picture, material, shape } from '../../tool-maker/page/mesh.js'; import { Player } from '../../tool-maker/page/player.js'; import { SURFACES } from '../gen/frame.js'; import { ramp } from '../../shield-maker/gen/colors.js';
const half = Math.tan(14 * Math.PI / 180), WALLS = { plaster: ['smooth', 'cream', [250, 243, 228]], wood: ['planks', 'birch'], brick: ['bricks', 'granite'], dark: ['stone', 'slate'] };
export const WALL = Object.keys(WALLS);
/* one block's side, 16 x 16. The joint to the next block shows, so that people can count */
function tile(surface, color, seed, plain, k = .6) { const S = 16, px = new Uint8Array(S * S * 4), M = SURFACES[surface], C = ramp(color).C; for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const e = x === S - 1 || y === S - 1, v = Math.max(0, Math.min(1, (k < .5 ? .72 : .56) + M.at(x + .5, y + .5, seed, S)[0] * (plain ? .2 : k))); let c = plain ? plain.map(k => k * (1 + (v - .56) * .12)) : C[Math.round(v * 8)]; if (e) c = c.map(k => k * .9); px.set([...c.map(k => Math.min(255, k)), 255], (y * S + x) * 4); } return picture(px, S, S); }
const quad = (p, uv, sheet = 0) => ({ p, uv, sheet }), FULL = [[0, 0], [0, 16], [16, 16], [16, 0]];
export class Viewer {
  constructor(renderer) { this.r = renderer; renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.toneMapping = THREE.NoToneMapping; THREE.ColorManagement.enabled = false;
    this.cam = new THREE.PerspectiveCamera(28, 1, .1, 200); this.scene = new THREE.Scene(); this.player = new Player(); this.scene.add(this.player.group); this.player.group.visible = false;
    const Q = []; for (let x = -20; x < 20; x++) { for (let y = 0; y < 14; y++) Q.push(quad([[x, y + 1, 0], [x, y, 0], [x + 1, y, 0], [x + 1, y + 1, 0]], FULL, 0)); for (let z = 0; z < 16; z++) Q.push(quad([[x, 0, z], [x, 0, z + 1], [x + 1, 0, z + 1], [x + 1, 0, z]], FULL, 1)); }
    this.floor = tile('planks', 'birch', 11, null, .3); this.room = new THREE.Mesh(shape(Q), material([this.floor, this.floor], true)); this.room.frustumCulled = false; this.scene.add(this.room);
    this.mesh = new THREE.Mesh(shape(Q.slice(0, 1)), material(null, true)); this.mesh.frustumCulled = false; this.mesh.visible = false; this.scene.add(this.mesh); for (const m of [this.room, this.mesh]) { m.material.uniforms.tex.value = true; m.material.uniforms.world.value = false; }   // lit from the front: how dark a painting is in the game depends on where it hangs
    this.pad = this.top = 0; this.age = this.rest = 0; this.wall = 'plaster'; this.size = ''; this.paper('plaster'); this.home(); }
  home() { this.az = -17; this.el = 5; this.zoom = 1; this.pan = [0, 0]; this.dirty = true; }
  paper(k) { this.wall = WALLS[k] ? k : 'plaster'; const [s, c, p] = WALLS[this.wall], u = this.room.material.uniforms; if (u.t0.value !== this.floor) u.t0.value.dispose(); u.t0.value = tile(s, c, 5, p); this.dirty = true; }
  /* the painting: { w, h, px }, W x H blocks, and the picture of the backs, 16 x 16 */
  show({ w, h, px }, W, H, back) {
    const u = this.mesh.material.uniforms; for (const k of ['t0', 't1']) u[k].value.dispose(); u.t0.value = picture(new Uint8Array(px.buffer, px.byteOffset, px.length), w, h); u.t1.value = picture(new Uint8Array(back.buffer), 16, 16);
    if (this.size !== W + 'x' + H) { this.size = W + 'x' + H; this.W = W; this.H = H; const x = -W / 2, y = 1, X = x + W, Y = y + H, D = P, L = [quad([[x, Y, D], [x, y, D], [X, y, D], [X, Y, D]], FULL)];
      // the sides are one strip of the back's picture, block by block, as in the game
      for (let i = 0; i < W; i++) L.push(quad([[x + i, Y, 0], [x + i, Y, D], [x + i + 1, Y, D], [x + i + 1, Y, 0]], [[0, 0], [0, 1], [16, 1], [16, 0]], 1), quad([[x + i, y, D], [x + i, y, 0], [x + i + 1, y, 0], [x + i + 1, y, D]], [[0, 0], [0, 1], [16, 1], [16, 0]], 1));
      for (let i = 0; i < H; i++) L.push(quad([[x, y + i + 1, 0], [x, y + i, 0], [x, y + i, D], [x, y + i + 1, D]], [[0, 0], [0, 16], [1, 16], [1, 0]], 1), quad([[X, y + i + 1, D], [X, y + i, D], [X, y + i, 0], [X, y + i + 1, 0]], [[0, 0], [0, 16], [1, 16], [1, 0]], 1));
      const g = this.mesh.geometry; this.mesh.geometry = shape(L); g.dispose(); }
    this.mesh.visible = true; this.dirty = true;
  }
  wear(skin) { this.player.wear(skin); this.player.group.visible = true; this.dirty = true; }
  resize(w, h, dpr) { this.w = w; this.h = h; this.r.setPixelRatio(dpr); this.r.setSize(w, h, false); this.dirty = true; }
  drag(dx, dy) { this.az = Math.max(-62, Math.min(62, this.az + dx * .3)); this.el = Math.max(-6, Math.min(40, this.el + dy * .3)); this.dirty = true; }
  slide(dx, dy) { this.pan[0] += dx / this.h; this.pan[1] += dy / this.h; this.dirty = true; }
  near(k) { this.zoom = Math.max(.6, Math.min(7, this.zoom * k)); this.dirty = true; }
  pass(dt, still) { if (still) return; this.age += dt / 50; this.rest += dt; if (this.rest > 40) { this.rest = 0; this.dirty = true; } }
  render() { const { r, w, h, cam, player } = this; if (!w || !this.W) return; const top = this.top, H = Math.max(80, h - this.pad - top), a = -this.az * Math.PI / 180, e = this.el * Math.PI / 180;
    // the whole painting and the whole player, whatever the size and the shape of the screen
    const x0 = -this.W / 2 - .35, x1 = this.W / 2 + 1.35, y1 = Math.max(2.15, this.H + 1.25), wide = x1 - x0, asp = w / H, D = Math.max((y1 + .1) / (2 * half), wide / (2 * half * asp)) * 1.04 / this.zoom + .5, c = new THREE.Vector3((x0 + x1) / 2, y1 / 2 - .05, .2);
    r.setViewport(0, 0, w, h); r.setClearColor(0xcfc5b2, 1); r.clear(); cam.fov = 28; cam.aspect = asp; cam.setViewOffset(w, H, 0, -top, w, h); cam.near = .05; cam.far = 90;
    cam.position.copy(c).add(new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)).multiplyScalar(D)); cam.up.set(0, 1, 0); cam.lookAt(c); cam.updateMatrixWorld(); const q = 2 * D * half, E = cam.matrixWorld.elements; cam.position.addScaledVector(new THREE.Vector3(E[0], E[1], E[2]), -this.pan[0] * q).addScaledVector(new THREE.Vector3(E[4], E[5], E[6]), this.pan[1] * q); cam.position.y = Math.max(.12, cam.position.y); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
    if (player.group.visible) { player.hold(this.age, 0, -.35, false); player.group.position.set(this.W / 2 + .8, 0, .95); player.group.rotation.y = 158 * Math.PI / 180; }
    r.render(this.scene, cam); this.dirty = false; }
}
