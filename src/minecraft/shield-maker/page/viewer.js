// The shield in 3D: by itself, on a player with the visitor's own skin, in first person and in a slot. The game's own model, hard pixels, the game's own places.
// The player, the bit of land and the way things are lit come from the sword maker, so both makers look alike.
import * as THREE from 'three';
import { X } from '../gen/view.js'; import { shieldQuads } from '../gen/layout.js'; import { offhand, firstPerson, inSlot } from './hold.js';
import { M4, P, picture, material, shape } from '../../tool-maker/page/mesh.js'; import { Player } from '../../tool-maker/page/player.js'; import { land, sky } from '../../tool-maker/page/world.js';
const BACK = { light: 0x787d87, dark: 0x24262b }, RAISE = 240 /* milliseconds, from rest to blocking */, half = Math.tan(14 * Math.PI / 180);
export class Viewer {
  constructor(renderer) { this.r = renderer; renderer.autoClear = false; renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.toneMapping = THREE.NoToneMapping; THREE.ColorManagement.enabled = false;
    this.cam = new THREE.PerspectiveCamera(28, 1, .1, 1000); this.flat = new THREE.OrthographicCamera(-9, 9, 9, -9, -100, 100); this.scene = new THREE.Scene(); this.player = new Player(); this.scene.add(this.player.group);
    this.mesh = new THREE.Mesh(shape(shieldQuads(null)), material(null, false)); this.mesh.matrixAutoUpdate = false; this.mesh.frustumCulled = false; this.mesh.renderOrder = 3; this.mesh.visible = false; this.scene.add(this.mesh);
    this.mode = 'free'; this.night = false; this.pad = this.top = 0; /* what the buttons cover, at the bottom and at the top */ this.age = 0; this.rest = 0; this.up = 0; this.raised = false; this.home(); }
  home() { this.az = -26; this.el = 10; this.turned = [0, 0]; this.zoom = 1; this.pan = [0, 0]; this.dirty = true; }
  /* the game's shield { S, px }, or the custom shape { faces, w, h, px }. From one to the other it turns once, and changes while it is seen from its edge */
  show(d) { const kind = d.faces ? 'shape' : 'game'; if (this.kind && kind !== this.kind && !this.calm && this.mode === 'free') { this.waiting = d; if (!(this.flip < 1)) this.flip = 0; this.dirty = true; return; } this.waiting = null; this.put(d); }
  put({ S, px, faces, w = S, h = S }) { const kind = faces ? 'shape' : 'game'; if (faces || this.kind === 'shape') { const g = this.mesh.geometry; this.mesh.geometry = shape(faces || shieldQuads(null)); g.dispose(); } this.kind = kind; this.tex?.dispose(); this.tex = picture(px, w, h); const u = this.mesh.material.uniforms; u.t0.value = this.tex; u.tex.value = true; this.mesh.visible = true; this.dirty = true; }
  wear(skin) { this.player.wear(skin); this.dirty = true; }
  resize(w, h, dpr) { this.w = w; this.h = h; this.r.setPixelRatio(dpr); this.r.setSize(w, h, false); this.dirty = true; }
  drag(dx, dy) { if (this.mode === 'slot') return; if (this.mode === 'hand') { const [a, b] = this.turned; this.turned = [a - dx * .2, Math.max(-50, Math.min(50, b - dy * .2))]; } else { this.az += dx * .45; if (this.mode === 'free') this.el = Math.max(-89, Math.min(89, this.el + dy * .45)); } this.dirty = true; }
  slide(dx, dy) { if (this.mode !== 'free') return; this.pan[0] += dx / this.h; this.pan[1] += dy / this.h; this.dirty = true; }
  near(k) { const [a, b] = this.mode === 'body' ? [.5, 3] : [.5, 9]; this.zoom = Math.max(a, Math.min(b, this.zoom * k)); this.dirty = true; }
  // time goes on: the shield goes up or down, and a player who stands still sways a little. still: for people who ask for less movement
  pass(dt, still) { this.calm = still;
    if (this.flip < 1) { this.flip = Math.min(1, this.flip + dt / 620); if (this.waiting && (this.flip >= .5 || this.mode !== 'free')) { this.put(this.waiting); this.waiting = null; } this.dirty = true; }
    const to = this.raised ? 1 : 0; if (this.up !== to) { this.up = still ? to : to ? Math.min(1, this.up + dt / RAISE) : Math.max(0, this.up - dt / RAISE); this.dirty = true; }
    if (!still && this.mode === 'body') { this.age += dt / 50; this.rest += dt; if (this.rest > 30) { this.rest = 0; this.dirty = true; } }
  }
  outside() { const L = land(); this.scape = new THREE.Scene(); this.scape.add(L.mesh); return L; }
  render() { const { r, w, h, cam, mesh, player } = this; if (!w) return; const out = this.mode === 'body' || this.mode === 'hand', top = this.top, H = Math.max(80, h - this.pad - top), at = m => { mesh.matrix.copy(M4(m)); mesh.matrixWorldNeedsUpdate = true; }; mesh.material.uniforms.world.value = out;
    r.setScissorTest(false); r.setViewport(0, 0, w, h); if (out) { this.land ||= this.outside(); this.land.look(this.night, this.mode === 'body'); const c = sky(this.night); r.setClearColor(c[0] << 16 | c[1] << 8 | c[2], 1); } else r.setClearColor(this.night ? BACK.dark : BACK.light, 1); r.clear(); player.group.visible = this.mode === 'body'; cam.clearViewOffset();
    // one camera for each view, the same for every shield. It only moves when somebody drags, pinches or uses the wheel
    const orbit = (c, dist, az, el, side = 0) => { const a = -az * Math.PI / 180, e = el * Math.PI / 180, D = dist / this.zoom; cam.fov = 28; cam.aspect = w / H; cam.setViewOffset(w, H, -side * H / 2, -top, w, h); cam.near = Math.max(.02, D * .02); cam.far = D * 10 + 200; cam.position.set(...c).add(new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)).multiplyScalar(D)); cam.up.set(0, 1, 0); cam.lookAt(...c); cam.updateMatrixWorld(); const q = 2 * D * half, E = cam.matrixWorld.elements; cam.position.addScaledVector(new THREE.Vector3(E[0], E[1], E[2]), -this.pan[0] * q).addScaledVector(new THREE.Vector3(E[4], E[5], E[6]), this.pan[1] * q); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); };
    if (this.mode === 'free') { const T = this.flip < 1 ? this.flip * this.flip * (3 - 2 * this.flip) * 180 : 0, own = this.kind === 'shape'; at(X.chain(X.rot(0, T < 90 ? T : T - 180, 0), own ? X.chain(X.scale(.5), X.move(0, 0, -4)) : X.id())); orbit([0, 0, 0], Math.max(25.5 / (2 * half), 17 / (2 * half * w / H)) + 2, this.az, this.el); r.render(this.scene, cam); }
    else if (this.mode === 'body') { const turn = this.az + 26, o = offhand(this.up, { age: this.age, slim: player.slim }); player.hold(this.age, 0); player.group.rotation.y = turn * Math.PI / 180;
      for (const k of ['armL', 'armR']) for (const q of player.meshes[k] || []) { q.matrix.copy(M4(X.mul(o[k], X.scale(P)))); q.matrixWorldNeedsUpdate = true; }
      at(X.chain(X.rot(0, turn, 0), o.shield)); orbit([.12, .99, 0], 5.1 / Math.min(1, w / H / .92), 206, 6); r.render(this.scape, cam); r.render(this.scene, cam); }
    else if (this.mode === 'hand') { const [a, b] = this.turned; cam.fov = 70; cam.near = .02; cam.far = 80; const W = Math.max(w, H * 16 / 9); cam.setViewOffset(W, H, 0, 0, w, h); cam.aspect = W / H; cam.updateProjectionMatrix(); at(firstPerson(this.up));
      cam.position.set(0, 1.62, 0); cam.rotation.set(-b * Math.PI / 180, -a * Math.PI / 180, 0, 'YXZ'); cam.updateMatrixWorld(); r.render(this.scape, cam); r.clearDepth(); cam.position.set(0, 0, 0); cam.rotation.set(0, 0, 0, 'XYZ'); cam.updateMatrixWorld(); r.render(this.scene, cam); }
    else { at(inSlot()); const big = Math.round(Math.min(w * .62, H * .58)), small = 54, x0 = Math.round((w - big) / 2), y0 = Math.round(this.pad + H * .5 - big * .4); r.setScissorTest(true); const slot = (x, y, s) => { const e = Math.max(2, Math.round(s / 18)); for (const [a, c] of [[0, 0xb8bcc4], [e, 0x3a3d44]]) { r.setScissor(x + a, y + a, s - a * 2, s - a * 2); r.setClearColor(c, 1); r.clear(); } r.setViewport(x, y, s, s); r.render(this.scene, this.flat); }; slot(x0, y0, big); if (y0 - small - 14 > this.pad) slot(Math.round((w - small) / 2), y0 - small - 14, small);   /* and at the game's own size, where there is room */ r.setScissorTest(false); }
    this.dirty = false; }
}
