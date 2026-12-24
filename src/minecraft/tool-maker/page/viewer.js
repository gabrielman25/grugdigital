// Draws a finished item the way the game does: pack files only, hard pixels, see-through planes in file order, animation 20 times a second.
import * as THREE from 'three';
import { quads, X } from '../gen/view.js'; import { frameAt } from './pack.js'; import { M4, P, picture, material, shape } from './mesh.js'; import { Player, SWING, firstPerson } from './player.js'; import { Pet } from './pet.js'; import { Shield } from './shield.js'; import { land, sky } from './world.js';
export const BACK = { light: 0x787d87, dark: 0x24262b };
export const CAMERA = { D: 7.8, AIM: 1.58, UP: 5, SIDE: w => w < 480 ? .18 : .1 };
// The Tool view has one size for all too: every tool as big as it is in the hand (long blades are built from smaller units), so a hammer looks small next to a claymore. In those units the
// longest of the 76 is 36 at first and 44 with everything at its longest
const TOOL = 40;
// open: nothing behind it, for the fog of the skin converter. Then the land is only a patch that ends in the fog: [starts to fade, gone] in blocks, and in first person it lies ahead, at the third number
const ISLE = [.45, 1.8];
// in first person it lies in the middle of what shows: the view is the right part of a wide screen (see below), so the middle is further to the right
const ahead = (w, H) => [.7, Math.min(2.5, 3 * w / H), Math.max(0, 16 / 9 - w / H) * 3.29, -4.7];
// where the pet stands, to the player's left and a little to the front: x, z, turned by. With one the land is wider, its middle between the two
// (with a shield on that arm it steps back and aside, so both can be seen)
const BESIDE = [-1.02, -.02, -14], ASIDE = [-1.2, .3, 12], BOTH = [.95, 2.1, -.42, .2];
export class Viewer {
  constructor(renderer) { this.r = renderer; renderer.autoClear = false; renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.toneMapping = THREE.NoToneMapping; THREE.ColorManagement.enabled = false;
    this.cam = new THREE.PerspectiveCamera(28, 1, .1, 1000); this.flat = new THREE.OrthographicCamera(-8, 8, 8, -8, -100, 100); this.scene = new THREE.Scene(); this.spot = new THREE.Group(); this.spot.matrixAutoUpdate = false; this.scene.add(this.spot);
    this.player = new Player(); this.scene.add(this.player.group); this.pet = new Pet(); this.scene.add(this.pet.group); this.shield = new Shield(); this.by = BESIDE; this.scene.add(this.shield.group); this.left = false; /* first person looks at the left hand, not at the tool */ this.armed = true; this.age = 0; this.rest = 0; this.lag = [0, 0]; this.pad = 0;   // pad: the buttons along the bottom, in pixels. Everything is placed above them
    this.mode = 'free'; this.night = false; this.play = true; this.tick = 0; this.home(); this.swung = -1e4; this.dirty = true; }
  home() { this.az = -32; this.el = 14; this.turned = [0, 0]; this.zoom = 1; this.pan = [0, 0]; this.dirty = true; }
  /* it: one entry of readPack() */
  show(it) { if (this.mesh) { this.spot.remove(this.mesh); this.mesh.geometry.dispose(); this.pics.forEach(t => t.dispose()); this.mesh.material.dispose(); } const keys = Object.keys(it.tex).filter(k => k !== '#particle').slice(0, 4), Q = it.model.elements.flatMap(e => Object.entries(e.faces).map(([f, d]) => ({ ...quads({ elements: [{ ...e, faces: { [f]: d } }] }, { px: 1 })[0], name: e.name, sheet: Math.max(0, keys.indexOf(d.texture)) })));
    this.strips = keys.map(k => it.tex[k]); this.pics = this.strips.map(s => picture(s.px.subarray(0, s.w * s.h * 4 * s.n), s.w, s.h, s.n));
    const g = shape(Q); this.mids = Q.map(q => new THREE.Vector3(...[0, 1, 2].map(i => (q.p[0][i] + q.p[2][i]) / 2))); this.mesh = new THREE.Mesh(g, material(this.pics, false)); this.mesh.frustumCulled = false; this.mesh.renderOrder = 3; this.spot.add(this.mesh); this.it = it; this.moving = this.strips.some(s => s.order.length > 1);
    const solid = new THREE.Box3(); Q.forEach(q => { if (!/^effect/.test(q.name || '')) q.p.forEach(v => solid.expandByPoint(new THREE.Vector3(...v))); }); this.mid = solid.getCenter(new THREE.Vector3()).toArray(); this.big = TOOL / (it.model.display?.thirdperson_righthand?.scale?.[0] || 1); this.dirty = true; }
  // the game sorts an item's faces far to near by their middle before it draws them
  sort(cam) { cam.updateMatrixWorld(); this.spot.updateMatrixWorld(true); const E = new THREE.Matrix4().copy(cam.matrixWorld).invert().multiply(this.spot.matrixWorld).elements, L = this.mids, n = L.length, I = this.mesh.geometry.index, A = I.array; if (this.far?.length !== n) { this.far = new Float64Array(n); this.line = Array.from(L, (_, i) => i); }
    const far = this.far; for (let i = 0; i < n; i++) { const p = L[i], x = E[0] * p.x + E[4] * p.y + E[8] * p.z + E[12], y = E[1] * p.x + E[5] * p.y + E[9] * p.z + E[13], z = E[2] * p.x + E[6] * p.y + E[10] * p.z + E[14]; far[i] = cam.isPerspectiveCamera ? Math.hypot(x, y, z) : -z; }
    this.line.sort((a, b) => far[b] - far[a] || a - b); for (let i = 0; i < n; i++) { const q = this.line[i] * 4, o = i * 6; A[o] = A[o + 3] = q; A[o + 1] = q + 1; A[o + 2] = A[o + 4] = q + 2; A[o + 5] = q + 3; } I.needsUpdate = true; }
  draw(cam) { this.sort(cam); this.r.render(this.scene, cam); }
  resize(w, h, dpr) { this.w = w; this.h = h; this.r.setPixelRatio(dpr); this.r.setSize(w, h, false); this.dirty = true; }
  size() { const t = Math.tan(14 * Math.PI / 180); return this.big * 1.18 / (2 * t * Math.min(1, this.w / (this.h - this.pad) * 1.02)); }
  drag(dx, dy) { if (this.mode === 'slot') return; if (this.mode === 'hand') { const [a, b] = this.turned; this.turned = [a - dx * .2, Math.max(-50, Math.min(50, b - dy * .2))]; } else { this.az += dx * .45; if (this.mode === 'free') this.el = Math.max(-89, Math.min(89, this.el + dy * .45)); } this.dirty = true; }
  slide(dx, dy) { if (this.mode !== 'free') return; this.pan[0] += dx / this.h; this.pan[1] += dy / this.h; this.dirty = true; }
  near(k) { const [a, b] = this.mode === 'body' ? [.5, 3] : [.5, 9]; this.zoom = Math.max(a, Math.min(b, this.zoom * k)); this.dirty = true; }
  // the visitor's skin, or ours: from skin.js
  wear(skin) { this.player.wear(skin); this.dirty = true; }
  swing(t) { if (t - this.swung < SWING) return; this.swung = t; this.dirty = true; }
  busy(t) { return t - this.swung < SWING + 60; }
  // time goes on: moving pictures, the light sway of a player who stands still, and in first person a hand that follows the eyes a little late
  pass(dt, still) {
    if (this.shield.pass(dt, still)) this.dirty = true;
    const to = this.shield.on ? ASIDE : BESIDE; if (this.by !== to) { const k = still ? 0 : .5 ** (dt / 90), by = to.map((v, i) => v + (this.by[i] - v) * k); this.by = Math.abs(by[2] - to[2]) < .1 ? to : by; this.dirty = true; }
    if (this.play && this.moving) { const k = Math.floor(this.tick); this.tick += dt / 50; if (Math.floor(this.tick) !== k) this.dirty = true; }
    if (this.play && !still && this.mode === 'body') { this.age += dt / 50; this.rest += dt; if (this.rest > 30) { this.rest = 0; this.dirty = true; } }
    if (this.mode === 'hand') this.lag.forEach((v, i) => { const to = this.turned[i]; if (v === to) return; this.lag[i] = Math.abs(to - v) < .05 ? to : to + (v - to) * .5 ** (dt / 50); this.dirty = true; });
  }
  light(world) { this.mesh.material.uniforms.world.value = world; }
  frames() { const u = this.mesh.material.uniforms; this.strips.forEach((s, i) => u['f' + i].value.set(...frameAt(s, Math.floor(this.tick)))); }
  outside() { const L = land(); this.scape = new THREE.Scene(); this.scape.add(L.mesh); return L; }
  render(t) { const { r, w, h, cam, spot } = this; if (!this.mesh) return; this.frames(); const d = this.it.model.display, out = this.mode === 'body' || this.mode === 'hand'; r.setScissorTest(false); r.setViewport(0, 0, w, h); if (out) { this.land ||= this.outside(); this.land.look(this.night, this.mode === 'body', this.open && (this.mode === 'body' ? this.pet.on ? BOTH : ISLE : ahead(w, Math.max(80, h - this.pad)).map((v, i) => i === 2 && this.left ? -v : v)), this.mode === 'body' && this.pet.on ? this.by : null); const c = sky(this.night); r.setClearColor(c[0] << 16 | c[1] << 8 | c[2], 1); } else r.setClearColor(this.night ? BACK.dark : BACK.light, 1); if (this.open) r.setClearColor(0, 0); r.clear(); this.player.group.visible = this.mode === 'body'; this.pet.group.visible = this.pet.on && this.mode === 'body'; spot.visible = this.armed || (this.mode !== 'body' && !this.left); const S = this.shield; S.group.visible = S.on && out; cam.clearViewOffset(); cam.aspect = w / h; const at = m => { spot.matrix.copy(M4(m)); spot.matrixWorldNeedsUpdate = true; }, put = p => { const q = d?.[p] || {}, T = q.translation || [0, 0, 0], R = q.rotation || [0, 0, 0], S = q.scale || [1, 1, 1]; return X.chain(X.move(T[0] / 16, T[1] / 16, T[2] / 16), X.rot(...R), X.scale(...S), X.move(-.5, -.5, -.5), X.scale(P)); }, k = Math.max(0, (t - this.swung) / SWING), hit = k >= 1 ? 0 : k, H = Math.max(80, h - this.pad);
    const orbit = (c, dist) => { const a = -this.az * Math.PI / 180, e = this.el * Math.PI / 180, D = dist / this.zoom; cam.fov = 28; cam.aspect = w / H; cam.setViewOffset(w, H, 0, 0, w, h); cam.near = Math.max(.02, D * .02); cam.far = D * 10 + 200; const o = new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)).multiplyScalar(D); cam.position.set(...c).add(o); cam.up.set(0, 1, 0); cam.lookAt(...c); cam.updateMatrixWorld(); const k = 2 * D * Math.tan(14 * Math.PI / 180), E = cam.matrixWorld.elements; cam.position.addScaledVector(new THREE.Vector3(E[0], E[1], E[2]), -this.pan[0] * k).addScaledVector(new THREE.Vector3(E[4], E[5], E[6]), this.pan[1] * k); cam.updateProjectionMatrix(); };
    if (this.mode === 'free') { this.light(false); at(X.id()); orbit(this.mid, this.size()); this.draw(cam); }
    /* One camera for every kind, design and size (the owner's call, December 24, 2026): it never moves by itself. Dragging turns the player on the spot. As near as the
       longest of the 76 designs allow in a swing, with the player a little to the right, where the buttons leave room for the tool. Change the numbers only after trying every design at its longest, all the way round */
    else if (this.mode === 'body') { this.light(true); const turn = this.az + 32, { D, AIM, UP, SIDE } = CAMERA, dist = D / Math.min(1, w / H / 1.1), keep = [this.az, this.el]; if (this.pet.on) this.pet.stand(this.age, this.pose || 'stand', X.chain(X.move(this.by[0], 0, this.by[1]), X.rot(0, this.by[2] + turn, 0))); at(X.chain(X.rot(0, turn, 0), this.player.hold(this.age, hit, 0, this.armed, S.guard), put('thirdperson_righthand'))); if (S.on) S.at(X.chain(X.rot(0, turn, 0), this.player.off, S.third(S.guard))); this.player.group.rotation.y = turn * Math.PI / 180;
      [this.az, this.el] = [148, UP]; orbit([0, AIM, 0], dist); [this.az, this.el] = keep; cam.setViewOffset(w, H, -SIDE(w) * H / 2, 0, w, h); cam.updateMatrixWorld(); if (this.open) this.land.fit(cam); r.render(this.scape, cam); this.draw(cam); }
    else if (this.mode === 'hand') { this.light(true); const [a, b] = this.turned, [c, e] = this.lag; at(X.chain(X.rot((b - e) * .1, 0, 0), X.rot(0, (a - c) * .1, 0), firstPerson(hit), put('firstperson_righthand'))); if (S.on) S.at(X.chain(X.rot((b - e) * .1, 0, 0), X.rot(0, (a - c) * .1, 0), S.first(S.guard))); cam.fov = 70; cam.near = .02; cam.far = 80; const W = Math.max(w, H * 16 / 9); cam.setViewOffset(W, H, this.left ? 0 : W - w, 0, w, h); cam.aspect = W / H; cam.updateProjectionMatrix();
      cam.position.set(0, 1.62, 0); cam.rotation.set(-b * Math.PI / 180, -a * Math.PI / 180, 0, 'YXZ'); cam.updateMatrixWorld(); r.render(this.scape, cam); r.clearDepth(); cam.position.set(0, 0, 0); cam.rotation.set(0, 0, 0, 'XYZ'); cam.updateMatrixWorld(); this.draw(cam); }
    else { this.light(false); at(X.chain(X.scale(16), put('gui'))); const L = 8 * 1.12, F = this.flat; F.left = F.bottom = -L; F.right = F.top = L; F.updateProjectionMatrix(); const big = Math.round(Math.min(w * .62, H * .58)), small = 54, x0 = Math.round((w - big) / 2), y0 = Math.round(h - H * .5 - big * .4); r.setScissorTest(true); const slot = (x, y, s) => { const e = Math.max(2, Math.round(s / 18)); for (const [a, c] of [[0, 0xb8bcc4], [e, 0x3a3d44]]) { r.setScissor(x + a, y + a, s - a * 2, s - a * 2); r.setClearColor(c, 1); r.clear(); } r.setViewport(x, y, s, s); this.draw(F); }; slot(x0, y0, big); slot(Math.round((w - small) / 2), Math.max(this.pad + 4, y0 - small - 18), small); r.setScissorTest(false); }
    this.dirty = false; }
}
