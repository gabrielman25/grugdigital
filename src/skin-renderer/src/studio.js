/* STUDIO: everything the page drives: the skin, the pose, the scene, the time of day, the camera, and a picture of it. No page code in here. */
SR.WATER = [.118, .655, .886];   // the template's water colour, as its tiles hold it
SR.Studio = class {
  /* a: { blocks, atlas (rgba of the tiles), skies: { day, sunset, night } (pictures), skyPix: { name: { w, h, d } } small copies to read } */
  constructor(gl, a, phone, started) {
    this.gl = gl; this.a = a; SR.world.init(a.blocks, a.atlas); this.live = new SR.Live(gl, a.atlas, phone, started); for (const k in a.skies) this.live.sky(k, a.skies[k]);
    this.pose = SR.pose.make('stand'); this.hide = 0; this.yaw = 0; this.solid = 0; this.bg = [0, 177, 64]; this.time = 'day'; this.sun = 0; this.scene = null; this.W = null; this.hot = null; this.at = [0, 0, 0];
    this.cam = { yaw: 0, pitch: .1, dist: 4, fov: 40, x: 0, y: 1, z: 0 }; this.blur = 0; this.worlds = new Map(); this.boxes = SR.skin.boxes(false); this.fit(); }
  setSkin(sk, slim) { this.sk = sk; this.slim = slim === undefined ? sk.slim : slim; const sh = SR.skin.shape(sk, this.slim); this.boxes = sh.boxes; this.live.skin(sh); this.skinV = (this.skinV || 0) + 1; this.fit(); }
  setPose(p) { this.pose = p; this.fit(); }
  fit() { this.M = SR.pose.fit(this.pose, this.boxes, this.at, this.yaw); }
  /* a scene and its light are worked out in short pieces: sceneG and lightG are called with next() until they are done. setScene and setTime do it in one go. name: a scene's, or null for a plain colour */
  *sceneG(name, keepTime) { const S = SR.scenes[name], time = keepTime ? this.time : S.time || 'day', sun = keepTime ? this.sun : 0; let w = this.worlds.get(name); if (!w) { w = S.build(); yield; w.finish(); yield; w.meshed = yield* w.meshG(); w.meshed.data = w.meshed.data.slice(); if (this.worlds.size > 3) this.worlds.delete(this.worlds.keys().next().value); this.worlds.set(name, w); }
    const b = yield* this.bakeG(w, name, time, sun); this.scene = name; this.solid = 0; this.W = w; this.live.world(w, w.meshed); this.at = S.at || [0, 0, 0]; this.time = time; this.sun = sun; this.fit(); this.live.light(w, b); }
  *lightG() { if (this.W) { const w = this.W, b = yield* this.bakeG(w, this.scene, this.time, this.sun); if (w === this.W) this.live.light(w, b); } }
  setScene(name, keepTime) { if (!name) { this.solid = this.solid || 1; return; } const g = this.sceneG(name, keepTime); while (!g.next().done); }
  setTime(t, sun) { this.time = t; if (sun !== undefined) this.sun = sun; const g = this.lightG(); while (!g.next().done); }
  /* the light: the sun's side and colour, the sky as light, how bright the picture is taken */
  lightOf(name, time, turn) { const plain = name ? 0 : this.solid, t = time || this.time, S = SR.scenes[name || this.scene] || {}, T = SR.TIMES[t], o = (S.light && S.light[t]) || {}, az = (plain ? -50 : (o.az !== undefined ? o.az : S.az !== undefined ? S.az : 130)) * Math.PI / 180 + (turn === undefined ? this.sun : turn), el = (plain ? 42 : o.el || T.el) * Math.PI / 180;
    // az: where the sun stands seen from above, from +z (the camera's side) turning to +x
    const d = [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)], k = plain ? [1, .97, .92] : T.sun.map(v => v * (o.k || 1)), pic = Math.atan2(d[2], d[0]) / 6.2831853 + .5;
    return { dir: d, sun: k, skyK: (o.sky || 1) * T.skyK, skyV: T.skyV, exp: plain ? .98 : (o.exp || S.exp || 1) * T.exp, rot: .92 - pic, haze: S.haze || .006, lamp: (S.lamp || 1) * T.lamp * (o.lamp || 1) }; }
  skyAt(x, y, z, o, L, time) { const p = this.a.skyPix[time], u = ((Math.atan2(z, x) / 6.2831853 + .5 + L.rot) % 1 + 1) % 1, v = Math.acos(Math.max(-1, Math.min(1, y))) / Math.PI, i = (Math.min(p.h - 1, v * p.h | 0) * p.w + Math.min(p.w - 1, u * p.w | 0)) * 4; const l = SR.world.lin; o[0] = l(p.d[i] / 255) * L.skyK; o[1] = l(p.d[i + 1] / 255) * L.skyK; o[2] = l(p.d[i + 2] / 255) * L.skyK; return true; }
  *bakeG(w, name, time, sun) { const L = this.lightOf(name, time, sun), o = [0, 0, 0]; let avg = 0; for (let k = 0; k < 24; k++) { const u = (k + .5) / 24, a = k * 2.4, r = Math.sqrt(1 - u * u); this.skyAt(r * Math.cos(a), u, r * Math.sin(a), o, L, time); avg += (o[0] + o[1] + o[2]) / 72; } return yield* w.bakeG({ dir: L.dir, sun: L.sun, lamp: L.lamp, skyAvg: avg, rays: this.live.phone ? 14 : 22, sky: (x, y, z, q) => this.skyAt(x, y, z, q, L, time) }); }
  /* the camera: it goes round a spot (x, y, z), dist away. aspect, and how much of the height the picture's frame takes (1: all) */
  view(w, h, frame) { const c = this.cam, cy = Math.cos(c.yaw), sy = Math.sin(c.yaw), cp = Math.cos(c.pitch), sp = Math.sin(c.pitch), F = [-sy * cp, -sp, -cy * cp], R = [cy, 0, -sy], U = [-sy * sp, cp, -cy * sp]; let d = c.dist;
    if (this.W && !this.solid) { const t = this.clear(c, F, d); d = t; } const ty = Math.tan(c.fov * Math.PI / 360) / (frame || 1); return { eye: [c.x - F[0] * d, c.y - F[1] * d, c.z - F[2] * d], R, U, F, ty, tx: ty * w / h, dist: d }; }
  clear(c, F, d) {   // never inside a block: come in front of whatever is in the way
    const w = this.W; for (let t = .4; t < d; t += .1) { const x = c.x - F[0] * t, y = c.y - F[1] * t, z = c.z - F[2] * t, s = w.at(Math.floor(x), Math.floor(y), Math.floor(z)); if (s && (s.opaque || s.kind === SR.world.K.OCT)) return Math.max(.5, t - .25); if (w.plane && y < w.plane.y + .15) return Math.max(.5, t - .1); } return d; }
  frameHome() { const S = SR.scenes[this.scene] || {}, c = S.cam || {}; Object.assign(this.cam, { yaw: 0, pitch: .06, dist: 4.4, fov: 46, x: this.at[0], y: this.at[1] + 1, z: this.at[2] }, c); }
  ray(cam, nx, ny) { const d = [0, 1, 2].map(k => cam.F[k] + cam.R[k] * nx * cam.tx + cam.U[k] * ny * cam.ty), l = Math.hypot(...d); return d.map(v => v / l); }   // nx, ny: -1 to 1 over the picture
  args(w, h, frame, o) { const L = this.lightOf(), S = SR.scenes[this.scene] || {}, cam = this.view(w, h, frame); return Object.assign({ w, h, cam, M: this.M, hide: this.hide, hot: this.hot, sunD: L.dir, sunC: L.sun, exp: L.exp, fill: this.solid ? [0, 0, 0] : [1.02, 1, .97].map(k => k * (S.fill === undefined ? .22 : S.fill) / L.exp), fillD: (c => { const d = [0, 1, 2].map(k => -c.F[k] - c.R[k] * .55 + c.U[k] * .6), l = Math.hypot(...d); return d.map(x => x / l); })(cam), sky: this.time, skyRot: L.rot, skyK: L.skyK, skyV: L.skyV, haze: L.haze, solid: this.solid, bg: this.bg, lamp: L.lamp }, o); }
  draw(w, h, frame, o) { this.live.draw(this.args(w, h, frame, o)); }
};
SR.TIMES = {
  day:    { el: 50, sun: [1.08, 1.04, .97], skyK: 1.15, skyV: 1.25, exp: .92, lamp: 1.1 },
  sunset: { el: 20, sun: [1.35, .74, .40], skyK: .5, skyV: 1.0, exp: 1.05, lamp: 1.6 },
  night:  { el: 46, sun: [.16, .2, .34], skyK: .55, skyV: 1.1, exp: 1.5, lamp: 1.6 },
};
