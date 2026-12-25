// The big view, straight on WebGL2, after the wand maker's: a player who wears the headpiece, and the headpiece in a slot. It puts everything where the game puts it (gen/view.js, player.js), with hard pixels and the game's two lights.
import { X, place } from '../gen/view.js'; import { mesh, SIZE } from '../../wand-maker/gen/mesh.js'; import { people, pose } from './player.js';
const VERT = `#version 300 es
layout(location=0) in vec3 at; layout(location=1) in vec3 dir; layout(location=2) in vec2 uv; layout(location=3) in vec4 box; layout(location=4) in float own; layout(location=5) in vec3 color;
uniform mat4 cam; uniform mat4 model; uniform float front; centroid out vec2 vUv; flat out vec4 vBox; flat out float s; flat out vec3 vColor;
void main() { vec3 n = normalize(mat3(model) * dir); vUv = uv; vBox = box; vColor = color;
  float day = front > .5 ? min(1., .72 + .28 * max(0., n.z) + .1 * max(0., n.y)) : min(1., .4 + .6 * (max(0., dot(vec3(.1617, .8085, -.5659), n)) + max(0., dot(vec3(-.1617, .8085, .5659), n))));
  s = max(day, own); gl_Position = cam * model * vec4(at, 1.); }`;
const FRAG = `#version 300 es
precision highp float; centroid in vec2 vUv; flat in vec4 vBox; flat in float s; flat in vec3 vColor; out vec4 o; uniform sampler2D pic; uniform float plain;
void main() { if (plain > .5) { o = vec4(vColor * s, 1.); return; } vec4 a = texture(pic, clamp(vUv, vBox.xy, vBox.zw)); if (a.a < .1) discard; o = vec4(a.rgb * s, 1.); }`;
export const BACK = { light: [120, 125, 135], dark: [36, 38, 43], slot: [198, 198, 198] };
const RAD = Math.PI / 180, wide = m => new Float32Array([m[0], m[4], m[8], 0, m[1], m[5], m[9], 0, m[2], m[6], m[10], 0, m[3], m[7], m[11], 1]), times = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
const lens = (fov, aspect, near, far) => { const f = 1 / Math.tan(fov * RAD / 2); return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, 2 * far * near / (near - far), 0]); }, flat = (high, aspect, deep) => new Float32Array([2 / (high * aspect), 0, 0, 0, 0, 2 / high, 0, 0, 0, 0, -1 / deep, 0, 0, 0, 0, 1]);
/* how far the player is turned at the start, and what the camera shows, in blocks: from the arms to just above the tallest hats. The same for every headpiece */
const START = -28, EYE = { fov: 24, up: 1.92, span: 2, wide: 1.75 };
export class Viewer {
  constructor(canvas, calm) {
    const gl = this.gl = canvas.getContext('webgl2', { antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: false }); if (!gl) throw new Error('no WebGL2'); this.canvas = canvas; this.calm = calm;
    this.view = 'player'; this.spin = this.walk = this.night = false; this.turn = START; this.pace = this.step = this.age = this.wait = 0; this.pad = this.top = this.side = 0; /* what the buttons cover: below, above, and how far the picture moves to the right */ this.fresh();
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.lost = true; }); canvas.addEventListener('webglcontextrestored', () => { this.lost = false; this.start(); if (this.last) this.show(this.last); if (this.worn) this.dress(this.worn, this.slim); }); this.start(); }
  start() { const { gl } = this, make = (t, s) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(h)); return h; }, p = gl.createProgram(); gl.attachShader(p, make(gl.VERTEX_SHADER, VERT)); gl.attachShader(p, make(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(p); gl.useProgram(p); this.at = Object.fromEntries(['cam', 'model', 'front', 'pic', 'plain'].map(k => [k, gl.getUniformLocation(p, k)])); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.uniform1i(this.at.pic, 0); this.item = null; this.man = null;
    // a slot of the game's inventory, one unit across: a sunken gray square
    const card = (x0, y0, x1, y1, z, color) => ({ p: [[x0, y1, z], [x0, y0, z], [x1, y0, z], [x1, y1, z]], color }), e = 1 / 18; this.slot = this.shape(mesh([card(-.5, -.5, .5, .5, -3, [139, 139, 139]), card(-.5, .5 - e, .5, .5, -2.9, [55, 55, 55]), card(-.5, -.5, -.5 + e, .5, -2.9, [55, 55, 55]), card(-.5 + e, -.5, .5, -.5 + e, -2.8, [255, 255, 255]), card(.5 - e, -.5, .5, .5 - e, -2.8, [255, 255, 255])])); this.dirty = true; }
  fresh() { this.tilt = 8; this.zoom = 1; this.pan = [0, 0]; this.dirty = true; }
  home() { this.turn = START; this.fresh(); }
  shape(data) { const { gl } = this, n = data.length / SIZE / 4, vao = gl.createVertexArray(), idx = new Uint32Array(n * 6); for (let i = 0; i < n; i++) idx.set([0, 1, 2, 0, 2, 3].map(k => k + i * 4), i * 6); gl.bindVertexArray(vao); const b = gl.createBuffer(), e = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, e); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW); let at = 0; [3, 3, 2, 4, 1, 3].forEach((k, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, k, gl.FLOAT, false, SIZE * 4, at * 4); at += k; }); gl.bindVertexArray(null); return { vao, n: n * 6, gone: () => { gl.deleteVertexArray(vao); gl.deleteBuffer(b); gl.deleteBuffer(e); } }; }
  picture(w, h, px) { const { gl } = this, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, px); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; }
  /* d: what the worker gives for { item } */
  show(d) { this.last = d; if (this.lost) return; for (const g of this.item || []) { g.shape.gone(); this.gl.deleteTexture(g.tex); } this.item = d.groups.map(g => ({ shape: this.shape(g.data), tex: this.picture(g.S, g.S, g.px) })); this.dirty = true; }
  /* skin: { S, px }, S pixels square. The game never lets the skin itself be see-through, only the layer over it */
  dress(skin, slim = false) { this.worn = skin; this.slim = slim; if (this.lost) return; const { gl } = this, full = skin.px.slice(); for (let i = 3; i < full.length; i += 4) full[i] = 255; if (this.man) { for (const p of this.man.parts) { p.base.gone(); p.over.gone(); } gl.deleteTexture(this.man.base); gl.deleteTexture(this.man.over); } this.man = { base: this.picture(skin.S, skin.S, full), over: this.picture(skin.S, skin.S, skin.px), parts: Object.entries(people(slim)).map(([k, [a, b]]) => ({ k, base: this.shape(mesh(a)), over: this.shape(mesh(b)) })) }; this.dirty = true; }
  resize(w, h, dpr) { this.w = w; this.h = h; const c = this.canvas, W = Math.round(w * dpr), H = Math.round(h * dpr); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } this.dirty = true; }
  look(v) { this.view = v; this.fresh(); }
  drag(dx, dy) { if (this.view === 'slot') return; this.turn += dx * .5; this.tilt = Math.max(-80, Math.min(80, this.tilt + dy * .4)); this.dirty = true; }
  slide(dx, dy) { if (this.view === 'slot') return; this.pan[0] += dx / this.h; this.pan[1] += dy / this.h; this.dirty = true; }
  near(k) { this.zoom = Math.max(.5, Math.min(8, this.zoom * k)); this.dirty = true; }
  // once a frame, dt in ms. The camera stands still, and turns once in 12 seconds while Spin is on. Every movement is slow and eased
  tick(dt, held) {
    if (this.spin && !held && this.view !== 'slot') { this.turn = (this.turn + dt * .03) % 360; this.dirty = true; }
    const to = this.walk ? 1 : 0; if (this.pace !== to) { this.pace = to ? Math.min(1, this.pace + dt / 400) : Math.max(0, this.pace - dt / 400); this.dirty = true; } if (this.pace) { this.step += dt / 240; this.dirty = true; }
    if (!this.calm && this.view !== 'slot') { this.age += dt; this.wait += dt; if (this.wait > 40) { this.wait = 0; this.dirty = true; } } if (this.dirty) this.render();
  }
  draw(shape, m, { tex, front = 0 } = {}) { const { gl, at } = this; gl.uniformMatrix4fv(at.model, false, wide(m)); gl.uniform1f(at.front, front); gl.uniform1f(at.plain, tex ? 0 : 1); if (tex) gl.bindTexture(gl.TEXTURE_2D, tex); gl.bindVertexArray(shape.vao); gl.drawElements(gl.TRIANGLES, shape.n, gl.UNSIGNED_INT, 0); }
  render() {
    const { gl, w, h, at, view, item, last } = this; if (!w || !item || this.lost || (view === 'player' && !this.man)) return; const a = w / h, back = BACK[view === 'slot' ? 'slot' : this.night ? 'dark' : 'light'], all = (m, front) => { for (const g of item) this.draw(g.shape, m, { tex: g.tex, front }); };
    gl.viewport(0, 0, this.canvas.width, this.canvas.height); gl.clearColor(...back.map(v => v / 255), 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); const see = m => gl.uniformMatrix4fv(at.cam, false, m), D = last.display;
    /* the buttons lie over the picture, so everything is kept between them. aim: the same shift for every view */
    const { pad, top, side } = this, aim = p => { const o = p.slice(); for (let c = 0; c < 4; c++) { o[c * 4] += side / w * p[c * 4 + 3]; o[c * 4 + 1] += (pad - top) / h * p[c * 4 + 3]; } return o; };
    if (view === 'player') {   // EYE, above
      const half = 2 * Math.tan(EYE.fov * RAD / 2), d = Math.max(EYE.span / half * h / Math.max(60, h - pad - top), EYE.wide / half * h / Math.max(60, w - side - 24)) / this.zoom, q = half * d; see(aim(times(lens(EYE.fov, a, Math.max(d * .02, .01), d * 4 + 40), wide(X.chain(X.move(this.pan[0] * q, -this.pan[1] * q, -d), X.rot(this.tilt, 0, 0), X.move(0, -EYE.up, 0))))));
      const J = pose({ turned: this.turn, slim: this.slim, step: this.step, pace: this.pace, age: this.age / 1000, still: this.calm, display: D.head }); for (const p of this.man.parts) { this.draw(p.base, J[p.k], { tex: this.man.base }); this.draw(p.over, J[p.k], { tex: this.man.over }); } all(J.item, 0);
    } else { const n = 1.35 * h / Math.max(60, Math.min(h - pad - top, w - side)) / this.zoom; see(aim(flat(n, a, 6))); this.draw(this.slot, X.scale(1.125, 1.125, 1), { front: 2 }); all(place(D.gui), 1); }
    this.dirty = false;
  }
}
