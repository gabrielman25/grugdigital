// The big view: the box in 3D with hard pixels, and its lid, which rises and turns the way the game does it. Plain WebGL 2, no library: two boxes with one picture.
import { boxQuads } from '../gen/layout.js';
const VERT = `#version 300 es
in vec3 position; in vec3 normal; in vec2 uv; in vec4 box; uniform mat4 model, view, eye; centroid out vec2 vUv; flat out vec4 vBox; out vec3 vN; out float vFace;
void main() { vUv = uv; vBox = box; vN = mat3(model) * normal; vec4 p = view * model * vec4(position, 1.); vFace = -dot(mat3(view) * vN, p.xyz); gl_Position = eye * p; }`;
// the light of gen/view.js, so the big view and the small pictures look alike
const FRAG = `#version 300 es
precision highp float; centroid in vec2 vUv; flat in vec4 vBox; in vec3 vN; in float vFace; out vec4 o; uniform sampler2D map;
void main() { vec4 t = texture(map, clamp(vUv, vBox.xy, vBox.zw)); if (t.a < .1) discard; vec3 n = normalize(vN); bool back = vFace < 0.; float s = n.y > .5 ? 1. : n.y < -.5 ? .5 : .64 + .24 * max(0., back ? -n.x : n.x); o = vec4(t.rgb * s * (back ? .72 : 1.), 1.); }`;
const SPOT = ['position', 'normal', 'uv', 'box'], BACK = { light: [120, 125, 135], dark: [36, 38, 43] };
/* one part of the box as a list of numbers, its middle at 0: place 3, normal 3, picture 2, the face's own piece of the picture 4. Two triangles each */
export function pack(part) { const Q = boxQuads(0).filter(q => q.part === part), o = new Float32Array(Q.length * 72); let i = 0; for (const { p, uv, n } of Q) { const U = uv.map(t => t[0] / 64), V = uv.map(t => t[1] / 64), E = 1e-5, R = [Math.min(...U) + E, Math.min(...V) + E, Math.max(...U) - E, Math.max(...V) - E]; for (const k of [0, 1, 2, 0, 2, 3]) { o.set([p[k][0] - 8, p[k][1] - 8, p[k][2] - 8, ...n, U[k], V[k], ...R], i); i += 12; } } return o; }
const rad = d => d * Math.PI / 180, mul = (A, B) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += A[k * 4 + r] * B[c * 4 + k]; return o; };
export const rotY = d => { const c = Math.cos(rad(d)), s = Math.sin(rad(d)); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); }, rotX = d => { const c = Math.cos(rad(d)), s = Math.sin(rad(d)); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); }, move = (x, y, z) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);
export class Viewer {
  constructor(canvas, calm) {
    const g = this.g = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' }); if (!g) throw new Error('no 3D here'); this.canvas = canvas; this.calm = calm; this.night = false; this.move = calm ? 'still' : 'sway'; this.t0 = 0; this.lid = 0; this.up = false; this.lift = 0; /* how much of the height is taken at the bottom */ this.start(); this.home();
    // a phone may take the graphics away for a while and give them back
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.lost = true; }); canvas.addEventListener('webglcontextrestored', () => { this.lost = false; this.start(); if (this.pic) this.show(this.pic); });
  }
  start() { const g = this.g, make = (t, s) => { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); return x; }, p = this.p = g.createProgram(); g.attachShader(p, make(g.VERTEX_SHADER, VERT)); g.attachShader(p, make(g.FRAGMENT_SHADER, FRAG)); SPOT.forEach((n, i) => g.bindAttribLocation(p, i, n)); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS) && !g.isContextLost()) throw new Error('no 3D here'); this.at = Object.fromEntries(['model', 'view', 'eye', 'map'].map(n => [n, g.getUniformLocation(p, n)])); this.tex = null; this.mesh = { base: this.put(pack('base')), lid: this.put(pack('lid')) }; }
  put(data) { const g = this.g, v = g.createVertexArray(), b = g.createBuffer(); g.bindVertexArray(v); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, data, g.STATIC_DRAW); [3, 3, 2, 4].reduce((at, n, i) => { g.enableVertexAttribArray(i); g.vertexAttribPointer(i, n, g.FLOAT, false, 48, at * 4); return at + n; }, 0); g.bindVertexArray(null); return { v, n: data.length / 12 }; }
  /* pic: { S, px } the game's picture, from the worker */
  show(pic) { this.pic = pic; const g = this.g, old = this.tex, t = this.tex = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.pixelStorei(g.UNPACK_ALIGNMENT, 1); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, pic.S, pic.S, 0, g.RGBA, g.UNSIGNED_BYTE, pic.px); for (const [a, b] of [[g.TEXTURE_MIN_FILTER, g.NEAREST], [g.TEXTURE_MAG_FILTER, g.NEAREST], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, a, b); if (old) g.deleteTexture(old); this.dirty = true; }
  home() { this.az = 45; this.el = 27; this.zoom = 1; this.pan = [0, 0]; this.dirty = true; }
  resize(w, h, dpr) { this.w = w; this.h = h; this.canvas.width = Math.round(w * dpr); this.canvas.height = Math.round(h * dpr); this.render(); }
  drag(dx, dy) { if (this.move === 'sway') { this.az += this.swing || 0; this.swing = 0; this.move = 'still'; } this.az += dx * .45; this.el = Math.max(-80, Math.min(88, this.el + dy * .45)); this.dirty = true; }
  slide(dx, dy) { this.pan[0] += dx / this.h; this.pan[1] += dy / this.h; this.dirty = true; }
  near(k) { this.zoom = Math.max(.5, Math.min(6, this.zoom * k)); this.dirty = true; }
  // once a frame, dt in ms. Every movement is slow and eased
  tick(dt, held) { this.swing = 0; if (this.move === 'spin' && !held) { this.az += dt * .03; this.dirty = true; } if (this.move === 'sway') { this.t0 += dt; this.swing = 16 * Math.sin(this.t0 / 2600); this.dirty = true; } const to = this.up ? 1 : 0; if (this.lid !== to) { this.lid = this.calm ? to : to ? Math.min(1, this.lid + dt / 900) : Math.max(0, this.lid - dt / 900); this.dirty = true; } if (this.dirty) this.render(); }
  /* how far the lid is, 0 to 1, slow at both ends */
  get open() { const t = this.lid; return t * t * (3 - 2 * t); }
  /* where the two parts stand, and the camera: { base, lid, view, eye } */
  places() { const o = this.open, turn = rotY(this.az + (this.swing || 0)), f = 1 / Math.tan(rad(24) / 2), wide = this.w / this.h, far = (80 + 24 * o) / this.zoom / Math.min(1 - this.lift, wide * 1.1), n = Math.max(1, far - 40), z = far + 60;
    return { base: turn, lid: mul(turn, mul(move(0, o * 8, 0), rotY(-270 * o))), view: mul(move(0, -4 * o * Math.cos(rad(this.el)), -far), rotX(this.el)), eye: new Float32Array([f / wide, 0, 0, 0, 0, f, 0, 0, -2 * this.pan[0] / wide, 2 * this.pan[1] - this.lift, (z + n) / (n - z), -1, 0, 0, 2 * z * n / (n - z), 0]) }; }
  render() { const { g, w, h, canvas: c } = this; if (!w || !h || this.lost || !this.tex) return; const B = BACK[this.night ? 'dark' : 'light'], P = this.places(); g.viewport(0, 0, c.width, c.height); g.clearColor(B[0] / 255, B[1] / 255, B[2] / 255, 1); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); g.enable(g.DEPTH_TEST); g.depthFunc(g.LEQUAL); g.disable(g.CULL_FACE); g.useProgram(this.p); g.uniformMatrix4fv(this.at.view, false, P.view); g.uniformMatrix4fv(this.at.eye, false, P.eye); g.activeTexture(g.TEXTURE0); g.uniform1i(this.at.map, 0); g.bindTexture(g.TEXTURE_2D, this.tex);
    for (const k of ['base', 'lid']) { g.uniformMatrix4fv(this.at.model, false, P[k]); g.bindVertexArray(this.mesh[k].v); g.drawArrays(g.TRIANGLES, 0, this.mesh[k].n); } g.bindVertexArray(null); this.dirty = false; }
}
