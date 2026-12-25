// The compass and clock chat's own view, with the page's buttons in mind (pad, top, left, right). It never sways: the camera only moves when somebody drags.
// The big view, straight on WebGL2: the compass or clock by itself, in the hand of a player, as you see it yourself, and in a slot. Every step is a small model of its own; the one nearest to what is asked for is shown.
// It puts everything where the game puts it (gen/view.js, gen/person.js), with hard pixels and the game's two lights.
import { X, block, place } from '../gen/view.js'; import { body, firstPerson, pose, solid } from '../gen/person.js'; import { SIZE, mesh } from '../gen/mesh.js'; import { BODY as GRAY } from '../gen/player.js'; import { LAND } from './views.js';
const VERT = `#version 300 es
layout(location=0) in vec3 at; layout(location=1) in vec3 dir; layout(location=2) in vec2 uv; layout(location=3) in vec4 box; layout(location=4) in float own; layout(location=5) in vec3 color;
uniform mat4 cam; uniform mat4 model; uniform float front, night; centroid out vec2 vUv; flat out vec4 vBox; flat out float s; flat out vec3 vColor;
void main() { vec3 n = normalize(mat3(model) * dir); vUv = uv; vBox = box; vColor = color;
  float day = front > .5 ? min(1., .72 + .28 * max(0., n.z) + .1 * max(0., n.y)) : min(1., .4 + .6 * (max(0., dot(vec3(.1617, .8085, -.5659), n)) + max(0., dot(vec3(-.1617, .8085, .5659), n))));
  s = day * mix(1., mix(.36, 1., own), night); gl_Position = cam * model * vec4(at, 1.); }`;
const FRAG = `#version 300 es
precision highp float; centroid in vec2 vUv; flat in vec4 vBox; flat in float s; flat in vec3 vColor; out vec4 o; uniform sampler2D pic; uniform float plain;
void main() { if (plain > .5) { o = vec4(vColor * s, 1.); return; } vec4 a = texture(pic, clamp(vUv, vBox.xy, vBox.zw)); if (a.a < .1) discard; o = vec4(a.rgb * s, 1.); }`;
export const BACK = { light: [120, 125, 135], dark: [36, 38, 43], sky: [112, 142, 176], evening: [15, 19, 34], slot: [198, 198, 198] };
const RAD = Math.PI / 180, wide = m => new Float32Array([m[0], m[4], m[8], 0, m[1], m[5], m[9], 0, m[2], m[6], m[10], 0, m[3], m[7], m[11], 1]), times = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
const lens = (fov, aspect, near, far) => { const f = 1 / Math.tan(fov * RAD / 2); return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, 2 * far * near / (near - far), 0]); }, flat = (high, aspect, deep) => new Float32Array([2 / (high * aspect), 0, 0, 0, 0, 2 / high, 0, 0, 0, 0, -1 / deep, 0, 0, 0, 0, 1]);
export class Viewer {
  constructor(canvas, calm) {
    const gl = this.gl = canvas.getContext('webgl2', { antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: false }); if (!gl) throw new Error('no WebGL2'); this.canvas = canvas; this.calm = calm;
    this.view = 'item'; this.night = false; this.step = 0; this.hit = 0; this.age = 0; this.turn = { item: -18, player: 34 }; this.pad = this.top = this.left = this.right = 0; /* what the buttons cover */ this.fresh();
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.lost = true; }); canvas.addEventListener('webglcontextrestored', () => { this.lost = false; this.start(); if (this.item) { const f = [...this.old.values()]; this.frames = new Map(); for (const x of f) this.frame(x.d); } this.dress(this.worn, this.slim); }); this.start(); this.dress(null); }
  start() { const { gl } = this, make = (t, s) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(h)); return h; }, p = gl.createProgram(); gl.attachShader(p, make(gl.VERTEX_SHADER, VERT)); gl.attachShader(p, make(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(p); gl.useProgram(p); this.at = Object.fromEntries(['cam', 'model', 'front', 'night', 'pic', 'plain'].map(k => [k, gl.getUniformLocation(p, k)])); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.uniform1i(this.at.pic, 0); this.item ||= null; this.old = this.frames || new Map(); this.frames = new Map(); this.man = null; this.land = [this.shape(mesh(LAND.flatMap(b => block(...b))))];
    // a slot of the game's inventory, one unit across: a sunken gray square
    const card = (x0, y0, x1, y1, z, color) => ({ p: [[x0, y1, z], [x0, y0, z], [x1, y0, z], [x1, y1, z]], color }), e = 1 / 18; this.slot = this.shape(mesh([card(-.5, -.5, .5, .5, -3, [139, 139, 139]), card(-.5, .5 - e, .5, .5, -2.9, [55, 55, 55]), card(-.5, -.5, -.5 + e, .5, -2.9, [55, 55, 55]), card(-.5 + e, -.5, .5, -.5 + e, -2.8, [255, 255, 255]), card(.5 - e, -.5, .5, .5 - e, -2.8, [255, 255, 255])])); this.dirty = true; }
  fresh() { this.tilt = this.view === 'item' ? 16 : 10; this.zoom = 1; this.pan = [0, 0]; this.dirty = true; }
  home() { this.turn = { item: -18, player: 34 }; this.fresh(); }
  shape(data) { const { gl } = this, n = data.length / SIZE / 4, vao = gl.createVertexArray(), idx = new Uint32Array(n * 6); for (let i = 0; i < n; i++) idx.set([0, 1, 2, 0, 2, 3].map(k => k + i * 4), i * 6); gl.bindVertexArray(vao); const b = gl.createBuffer(), e = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, e); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW); let at = 0; [3, 3, 2, 4, 1, 3].forEach((k, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, k, gl.FLOAT, false, SIZE * 4, at * 4); at += k; }); gl.bindVertexArray(null); return { vao, n: n * 6, gone: () => { gl.deleteVertexArray(vao); gl.deleteBuffer(b); gl.deleteBuffer(e); } }; }
  picture(w, h, px) { const { gl } = this, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, px); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; }
  /* a new thing: what the worker gives for 'open'. The old one stays on show until the first step of the new one is here */
  show(d) { this.next = d; }
  /* one step of it: { step, data, S, px } */
  frame(d) { if (this.lost) return; if (this.next) { for (const f of this.frames.values()) this.gone(f); this.frames = new Map(); this.item = this.next; this.next = null; } const was = this.frames.get(d.step); if (was) this.gone(was); this.frames.set(d.step, { d, shape: this.shape(d.data), tex: this.picture(d.S, d.S, d.px) }); this.dirty = true; }
  gone(f) { f.shape.gone(); this.gl.deleteTexture(f.tex); }
  has(i) { return !this.next && this.frames.has(i); }
  at_(i) { const N = this.item?.N || 1; let best = null, far = 1e9; for (const [k, f] of this.frames) { const q = Math.abs(((k - i) % N + N * 1.5) % N - N / 2); if (q < far) { far = q; best = f; } } return best; }
  set(i) { if (i !== this.step) { this.step = i; this.dirty = true; } }
  /* skin: { S, px }, S pixels square, or null for our own light gray player */
  dress(skin, slim = false) { this.worn = skin; this.slim = slim; if (this.lost) return; const { gl } = this; if (this.man) { for (const p of this.man.parts) p.shape.gone(); for (const t of this.man.pics) gl.deleteTexture(t); }
    const parts = [], pics = new Map(), pic = t => { if (!pics.has(t)) pics.set(t, this.picture(t.S, t.S, t.px)); return pics.get(t); };
    if (skin) { const base = solid(skin); for (const [k, f] of Object.entries(body(slim))) parts.push({ k, shape: this.shape(mesh(f.base)), tex: pic(base) }, { k, shape: this.shape(mesh(f.over)), tex: pic(skin) }); } else for (const [k, Q] of Object.entries(GRAY)) for (const t of new Set(Q.map(q => q.tex))) parts.push({ k, shape: this.shape(mesh(Q.filter(q => q.tex === t))), tex: pic(t) });
    this.man = { parts, pics: [...pics.values()] }; this.dirty = true; }
  resize(w, h, dpr) { this.w = w; this.h = h; const c = this.canvas, W = Math.round(w * dpr), H = Math.round(h * dpr); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } this.dirty = true; }
  look(v) { this.view = v; this.fresh(); }
  drag(dx, dy) { const v = this.view; if (v === 'item' || v === 'player') { this.turn[v] += dx * .5; this.tilt = Math.max(-80, Math.min(80, this.tilt + dy * .4)); } else return; this.dirty = true; }
  slide(dx, dy) { if (this.view === 'first' || this.view === 'slot') return; this.pan[0] += dx / this.h; this.pan[1] += dy / this.h; this.dirty = true; }
  near(k) { if (this.view === 'first') return; this.zoom = Math.max(.6, Math.min(8, this.zoom * k)); this.dirty = true; }
  strike() { this.hit = .001; this.dirty = true; }
  // once a frame, dt in ms
  tick(dt) { if (!this.calm && this.view === 'player') { this.age += dt / 50; this.dirty = true; } if (this.hit) { this.hit += dt / 300; if (this.hit >= 1) this.hit = 0; this.dirty = true; } if (this.dirty) this.render(); }
  draw(shape, m, { tex, front = 0 } = {}) { const { gl, at } = this; gl.uniformMatrix4fv(at.model, false, wide(m)); gl.uniform1f(at.front, front); gl.uniform1f(at.plain, tex ? 0 : 1); if (tex) gl.bindTexture(gl.TEXTURE_2D, tex); gl.bindVertexArray(shape.vao); gl.drawElements(gl.TRIANGLES, shape.n, gl.UNSIGNED_INT, 0); }
  render() {
    const { gl, w, h, at, view, item: s } = this, now = this.at_(this.step); if (!w || !s || !now || this.lost) return; const a = w / h, held = this.night && view !== 'slot' ? 1 : 0, back = BACK[view === 'slot' ? 'slot' : view === 'first' ? held ? 'evening' : 'sky' : held ? 'dark' : 'light'], all = (m, front) => this.draw(now.shape, m, { tex: now.tex, front });
    gl.viewport(0, 0, this.canvas.width, this.canvas.height); gl.clearColor(...back.map(v => v / 255), 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniform1f(at.night, held); const see = m => gl.uniformMatrix4fv(at.cam, false, m), D = s.display, id = X.id();
    /* the buttons lie over the picture, so everything is kept between them. aim: the same shift for every view */
    const { pad, top, left, right } = this, room = Math.max(60, h - pad - top), broad = Math.max(60, w - left - right), aim = p => { const o = p.slice(); for (let c = 0; c < 4; c++) { o[c * 4] += (left - right) / w * p[c * 4 + 3]; o[c * 4 + 1] += (pad - top) / h * p[c * 4 + 3]; } return o; };
    const eye = (fov, high, across, mid) => { const half = 2 * Math.tan(fov * RAD / 2), d = Math.max(high / half * h / room, across / half * h / broad) / this.zoom, q = half * d; see(aim(times(lens(fov, a, Math.max(d * .02, .01), d * 4 + 40), wide(X.chain(X.move(this.pan[0] * q, -this.pan[1] * q, -d), mid))))); };
    if (view === 'item') { const size = s.hi.map((v, k) => v - s.lo[k]), wideOf = Math.hypot(size[0], size[2] * .6), high = size[1] * .97 + size[2] * .3; eye(24, high * 1.12, wideOf * 1.06, X.id()); all(X.chain(X.rot(this.tilt, 0, 0), X.rot(0, this.turn.item, 0), X.move(...s.mid.map(v => -v))), 1); }
    else if (view === 'player') { eye(30, 1.74, 1.2, X.chain(X.rot(this.tilt, 0, 0), X.rot(0, this.turn.player - 40, 0), X.move(.06, -1.14, 0))); const J = pose(this.hit, this.worn && this.slim, this.age), W = X.rot(0, 220, 0); for (const p of this.man.parts) this.draw(p.shape, X.chain(W, J[p.k], X.scale(1 / 16)), { tex: p.tex }); all(X.chain(W, J.hand, place(D.thirdperson_righthand)), 0); }
    else if (view === 'first') { see(aim(lens(a < .8 ? 84 : 70, a, .02, 80))); for (const l of this.land) this.draw(l, id); /* the hand is always in front of the land */ gl.clear(gl.DEPTH_BUFFER_BIT); all(X.chain(X.move(a < 1 ? -.56 + .5 * a : 0, 0, 0), firstPerson(this.hit), place(D.firstperson_righthand)), 0); }
    else { const n = 1.4 * h / Math.min(room, broad) / this.zoom; see(aim(flat(n, a, 6))); this.draw(this.slot, X.scale(1.125, 1.125, 1), { front: 2 }); all(place(D.gui), 1); }
    this.dirty = false; }
}
