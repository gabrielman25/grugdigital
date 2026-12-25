// The big view: the paper on a cutting mat, straight on WebGL. No picture is modelled: every side is a piece of the sheet's own drawing.
import { figure, between } from './motion.js';
const V = `attribute vec3 p,n;attribute vec2 t;uniform mat4 M,S;varying vec3 w,o;varying vec2 c;varying vec4 s;void main(){w=p;o=n;c=t;s=S*vec4(p,1.);gl_Position=M*vec4(p,1.);}`;
const F = `precision highp float;varying vec3 w,o;varying vec2 c;varying vec4 s;uniform sampler2D pic,dark;uniform vec3 eye,sun,back;uniform float mat,soft;uniform vec2 far;
float open(vec4 q){return dot(q,vec4(1.,1./255.,1./65025.,1./16581375.));}
void main(){vec3 N=normalize(o),E=eye-w;bool front=dot(N,E)>0.;vec3 col=front||mat>.5?texture2D(pic,c).rgb:vec3(.955,.95,.94);if(!front)N=-N;
float k=max(dot(N,sun),0.),lit=0.;vec3 q=s.xyz*.5+.5;
for(int i=0;i<4;i++)for(int j=0;j<4;j++){vec2 d=(vec2(float(i),float(j))-1.5)*soft;lit+=step(q.z-.0022-.004*(1.-k),open(texture2D(dark,q.xy+d)));}lit/=16.;
if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)lit=1.;
vec3 a=pow(col,vec3(2.2))*(mix(.40,.62,N.y*.5+.5)+.62*k*lit);a=pow(a,vec3(1./2.2));
if(mat>.5)a=mix(a,back,smoothstep(far.x,far.y,length(w.xz)));gl_FragColor=vec4(a,1.);}`;
const VS = `attribute vec3 p;uniform mat4 S;varying float z;void main(){gl_Position=S*vec4(p,1.);z=gl_Position.z*.5+.5;}`;
const FS = `precision highp float;varying float z;void main(){vec4 e=fract(z*vec4(1.,255.,65025.,16581375.));e-=e.yzww*vec4(1./255.,1./255.,1./255.,0.);gl_FragColor=e;}`;
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mixn = (a, b, t) => a + (b - a) * t;
const SUN = unit([-.5, .95, -.62]), FOV = 26 * Math.PI / 180, HOME = -.42;

export class View {
  /* canvas: where to draw. make(): a new canvas. color: the mat, [r, g, b] from 0 to 255. Throws when there is no WebGL */
  constructor(canvas, make, color, gl) {
    this.canvas = canvas; this.make = make; this.color = color; this.gl = gl || canvas.getContext('webgl', { antialias: true, alpha: false }); if (!this.gl) throw new Error('no WebGL');
    this.t = 1; this.yaw = 0; this.pitch = 0; this.zoom = 1; this.w = this.h = 1; this.pad = [0, 0]; this.dirty = true; this.setup();
    canvas.addEventListener?.('webglcontextlost', e => { e.preventDefault(); this.lost = true; }); canvas.addEventListener?.('webglcontextrestored', () => { this.lost = false; this.setup(); if (this.fig) this.show(this.fig.m, this.pics, this.pose); });
  }
  setup() {
    const g = this.gl, build = (v, f) => { const p = g.createProgram(); for (const [k, s] of [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]]) { const h = g.createShader(k); g.shaderSource(h, s); g.compileShader(h); if (!g.getShaderParameter(h, g.COMPILE_STATUS) && !g.isContextLost()) throw new Error(g.getShaderInfoLog(h)); g.attachShader(p, h); } ['p', 'n', 't'].forEach((n, i) => g.bindAttribLocation(p, i, n)); g.linkProgram(p); const u = {}; for (let i = 0; i < g.getProgramParameter(p, g.ACTIVE_UNIFORMS); i++) { const a = g.getActiveUniform(p, i); u[a.name] = g.getUniformLocation(p, a.name); } return { p, u }; };
    this.main = build(V, F); this.shade = build(VS, FS); this.buf = { pos: g.createBuffer(), nor: g.createBuffer(), uv: g.createBuffer(), mat: g.createBuffer(), up: g.createBuffer(), mt: g.createBuffer() }; this.aniso = g.getExtension('EXT_texture_filter_anisotropic');
    this.big = Math.min(2048, g.getParameter(g.MAX_TEXTURE_SIZE)); this.depth = 1024; this.shadow = g.createTexture(); g.bindTexture(g.TEXTURE_2D, this.shadow); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, this.depth, this.depth, 0, g.RGBA, g.UNSIGNED_BYTE, null); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.NEAREST], [g.TEXTURE_MAG_FILTER, g.NEAREST], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v);
    const rb = g.createRenderbuffer(); g.bindRenderbuffer(g.RENDERBUFFER, rb); g.renderbufferStorage(g.RENDERBUFFER, g.DEPTH_COMPONENT16, this.depth, this.depth); this.fbo = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, this.fbo); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, this.shadow, 0); g.framebufferRenderbuffer(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.RENDERBUFFER, rb); g.bindFramebuffer(g.FRAMEBUFFER, null);
    // the mat: lines for every cm and stronger ones for every 5, at their true size beside the paper
    const S = 512, c = this.make(S, S), x = c.getContext('2d'), [r, gg, b] = this.color, tone = k => `rgb(${[r, gg, b].map(v => Math.round(clamp(v * k, 0, 255))).join()})`; x.fillStyle = tone(1); x.fillRect(0, 0, S, S); for (let i = 0; i < 10; i++) { x.fillStyle = tone(i % 5 ? 1.16 : 1.5); const q = i * S / 10, w = i % 5 ? 1.6 : 2.6; for (const s of [0, S]) { x.fillRect(q - w / 2 + (i ? 0 : s), 0, w, S); x.fillRect(0, q - w / 2 + (i ? 0 : s), S, w); } }
    this.mat = this.texture(c, g.REPEAT); g.enable(g.DEPTH_TEST); this.pages = []; this.blank();
  }
  // the mat's green at once, so that the view is never black for a moment
  blank() { const g = this.gl; g.clearColor(...this.color.map(v => v / 255), 1); g.clear(g.COLOR_BUFFER_BIT); }
  texture(c, wrap) { const g = this.gl, t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); if (c.getContext && this.raw) { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, c.width, c.height, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(d.data.buffer)); } else g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, c); g.generateMipmap(g.TEXTURE_2D); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, wrap], [g.TEXTURE_WRAP_T, wrap]]) g.texParameteri(g.TEXTURE_2D, k, v); if (this.aniso) g.texParameterf(g.TEXTURE_2D, this.aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, g.getParameter(this.aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT))); return t; }
  /* m: from plan(). pics(n, w, h): page n drawn on a canvas of that size */
  show(m, pics, pose = m.pose) {
    const g = this.gl, was = this.grips || {}; this.goal = Object.fromEntries(m.pieces.filter(p => p.grip).map(p => [p.id, p.grip])); this.from = Object.fromEntries(Object.keys(this.goal).filter(id => was[id] && this.t === 1 && !this.calm).map(id => [id, was[id]])); this.slide = Object.keys(this.from).length ? 0 : 1; this.pics = pics; this.fig = figure(m); this.fig.m = m; this.pose = pose; this.pages.forEach(t => g.deleteTexture(t)); this.pages = m.pages.map((_, n) => this.texture(pics(n, this.big, this.big), g.CLAMP_TO_EDGE));
    const Q = this.fig.quads, tri = [0, 1, 2, 0, 2, 3]; this.n = Q.length * 6; this.tri = Q.map((q, i) => i).sort((a, b) => Q[a].page - Q[b].page); this.runs = m.pages.map((_, n) => { const L = this.tri.map((q, i) => [q, i]).filter(([q]) => Q[q].page === n); return [L[0]?.[1] * 6 || 0, L.length * 6]; });
    const uv = new Float32Array(this.n * 2); this.tri.forEach((q, i) => tri.forEach((c, j) => { uv[(i * 6 + j) * 2] = Q[q].uv[c][0] / m.size[0]; uv[(i * 6 + j) * 2 + 1] = Q[q].uv[c][1] / m.size[1]; })); g.bindBuffer(g.ARRAY_BUFFER, this.buf.uv); g.bufferData(g.ARRAY_BUFFER, uv, g.STATIC_DRAW); this.vp = new Float32Array(this.n * 3); this.vn = new Float32Array(this.n * 3); this.moved = this.dirty = true;
  }
  // what is held glides to its new place in the hand. ms: since the last picture
  pass(ms) { if (this.slide >= 1) return; this.slide = Math.min(1, this.slide + ms / 380); this.moved = this.dirty = true; }
  grip() { const k = this.slide * this.slide * (3 - 2 * this.slide); return this.grips = Object.fromEntries(Object.entries(this.goal).map(([id, b]) => { const a = this.from[id]; return [id, a && k < 1 ? { at: a.at.map((v, i) => v + (b.at[i] - v) * k), turn: between(a.turn, b.turn, k) } : b]; })); }
  set(k, v) { if (this[k] === v) return; this[k] = v; if (k === 't' || k === 'pose') this.moved = true; this.dirty = true; }
  size(w, h) { if (this.w === w && this.h === h) return; this.w = this.canvas.width = Math.max(1, w); this.h = this.canvas.height = Math.max(1, h); this.moved = this.dirty = true; this.fig ? this.draw() : this.blank(); }
  // where the eye is: over the table while the pieces lie there, at the figure's height when it stands
  camera() {
    const e = this.t, k = e * e * (3 - 2 * e), pitch = clamp(mixn(1.2, .2, k) + this.pitch, .03, 1.5), yaw = mixn(0, HOME, k) + this.yaw, basis = (y, p) => { const f = [Math.sin(y) * Math.cos(p), -Math.sin(p), Math.cos(y) * Math.cos(p)], s = unit(cross([0, 1, 0], f)); return [s, cross(f, s), f]; };
    if (this.moved) {   // far enough for everything to be seen, and in the middle
      const [s, u, f] = basis(mixn(0, HOME, k), mixn(1.2, .2, k)), P = this.fig.pos, asp = this.w / Math.max(1, this.h - this.pad[0] - this.pad[1]), th = Math.tan(FOV / 2) * (1 - (this.pad[0] + this.pad[1]) / this.h) * .9, tw = th * asp; let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; const see = []; for (let i = 0; i < P.length; i += 3) { const p = [P[i], -P[i + 1], P[i + 2]], q = [dot(p, s), dot(p, u), dot(p, f)]; see.push(q); for (let a = 0; a < 3; a++) { lo[a] = Math.min(lo[a], q[a]); hi[a] = Math.max(hi[a], q[a]); } }
      const c = lo.map((v, i) => (v + hi[i]) / 2); let d = 0; for (const q of see) d = Math.max(d, Math.abs(q[0] - c[0]) / tw - q[2] + c[2], Math.abs(q[1] - c[1]) / th - q[2] + c[2]); this.mid = [0, 1, 2].map(i => s[i] * c[0] + u[i] * c[1] + f[i] * c[2]); this.d = d; this.r = Math.max(...hi.map((v, i) => v - lo[i])) * .75;
    }
    const [s, u, f] = basis(yaw, pitch), d = this.d / this.zoom, eye = this.mid.map((v, i) => v - f[i] * d); return { s, u, f, d, eye, pitch, yaw };
  }
  draw() {
    if (!this.dirty || !this.fig || this.lost) return; this.dirty = false; const g = this.gl, { pos, nor } = this.fig, tri = [0, 1, 2, 0, 2, 3];
    if (this.moved) { this.fig.set(this.t, this.pose, this.w > (this.h - this.pad[0] - this.pad[1]) * 1.25, this.grip()); this.tri.forEach((q, i) => tri.forEach((c, j) => { const a = q * 12 + c * 3, b = (i * 6 + j) * 3; this.vp[b] = pos[a]; this.vp[b + 1] = -pos[a + 1]; this.vp[b + 2] = pos[a + 2]; this.vn[b] = nor[a]; this.vn[b + 1] = -nor[a + 1]; this.vn[b + 2] = nor[a + 2]; })); g.bindBuffer(g.ARRAY_BUFFER, this.buf.pos); g.bufferData(g.ARRAY_BUFFER, this.vp, g.DYNAMIC_DRAW); g.bindBuffer(g.ARRAY_BUFFER, this.buf.nor); g.bufferData(g.ARRAY_BUFFER, this.vn, g.DYNAMIC_DRAW); }
    const c = this.cam = this.camera(); this.moved = false; const floor = -this.fig.ground - .05, bind = (i, b, n) => { g.enableVertexAttribArray(i); g.bindBuffer(g.ARRAY_BUFFER, b); g.vertexAttribPointer(i, n, g.FLOAT, false, 0, 0); };
    // the sun's own view, for the shadows
    const sf = SUN.map(v => -v), ss = unit(cross([0, 1, 0], sf)), su = cross(sf, ss), R = this.r * 1.35, m = this.mid, row = (v, k, o) => [v[0] * k, v[1] * k, v[2] * k, o - dot(v, m) * k], A = row(ss, 1 / R, 0), B = row(su, 1 / R, 0), C = row(sf, 1 / (2 * R), 0), S = new Float32Array([A[0], B[0], C[0], 0, A[1], B[1], C[1], 0, A[2], B[2], C[2], 0, A[3], B[3], C[3], 1]);
    g.bindFramebuffer(g.FRAMEBUFFER, this.fbo); g.viewport(0, 0, this.depth, this.depth); g.clearColor(1, 1, 1, 1); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); g.useProgram(this.shade.p); g.uniformMatrix4fv(this.shade.u.S, false, S); g.disableVertexAttribArray(1); g.disableVertexAttribArray(2); bind(0, this.buf.pos, 3); g.drawArrays(g.TRIANGLES, 0, this.n); g.bindFramebuffer(g.FRAMEBUFFER, null);
    // and the visitor's
    const { s, u, f, eye } = c, h = 1 / Math.tan(FOV / 2), asp = this.w / this.h, near = Math.max(5, c.d * .08), farz = c.d * 12, off = (this.pad[1] - this.pad[0]) / this.h, e3 = [-dot(s, eye), -dot(u, eye), -dot(f, eye)], a = (farz + near) / (farz - near), b = -2 * farz * near / (farz - near), M = new Float32Array(16); for (let i = 0; i < 3; i++) { M[i * 4] = s[i] * h / asp; M[i * 4 + 1] = u[i] * h + f[i] * off; M[i * 4 + 2] = f[i] * a; M[i * 4 + 3] = f[i]; } M[12] = e3[0] * h / asp; M[13] = e3[1] * h + e3[2] * off; M[14] = e3[2] * a + b; M[15] = e3[2];
    const bg = this.color.map(v => v / 255); g.viewport(0, 0, this.w, this.h); g.clearColor(...bg, 1); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); const { p, u: U } = this.main; g.useProgram(p); g.uniformMatrix4fv(U.M, false, M); g.uniformMatrix4fv(U.S, false, S); g.uniform3fv(U.eye, eye); g.uniform3fv(U.sun, SUN); g.uniform3fv(U.back, bg); g.uniform1i(U.pic, 0); g.uniform1i(U.dark, 1); g.uniform1f(U.soft, clamp(1.1 / R, .8 / this.depth, 2.6 / this.depth)); g.uniform2f(U.far, c.d * .55, c.d * 1.5); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, this.shadow); g.activeTexture(g.TEXTURE0);
    const z = c.d * 6, Q = [[-z, -z], [z, -z], [z, z], [-z, z]], mat = tri.flatMap(i => [Q[i][0], floor, Q[i][1]]); for (const [i, k, d, n] of [[0, 'mat', mat, 3], [1, 'up', tri.flatMap(() => [0, 1, 0]), 3], [2, 'mt', tri.flatMap(i => [Q[i][0] / 100, Q[i][1] / 100]), 2]]) { g.bindBuffer(g.ARRAY_BUFFER, this.buf[k]); g.bufferData(g.ARRAY_BUFFER, new Float32Array(d), g.DYNAMIC_DRAW); bind(i, this.buf[k], n); }
    g.uniform1f(U.mat, 1); g.bindTexture(g.TEXTURE_2D, this.mat); g.drawArrays(g.TRIANGLES, 0, 6); g.uniform1f(U.mat, 0); bind(0, this.buf.pos, 3); bind(1, this.buf.nor, 3); bind(2, this.buf.uv, 2); this.runs.forEach(([a, n], i) => { if (!n) return; g.bindTexture(g.TEXTURE_2D, this.pages[i]); g.drawArrays(g.TRIANGLES, a, n); });
  }
  // which piece is under a point of the canvas (0 to 1 from the top left)
  at(x, y) {
    if (!this.cam) return null; const { s, u, f, eye } = this.cam, k = Math.tan(FOV / 2), off = (this.pad[1] - this.pad[0]) / this.h, X = (x * 2 - 1) * k * this.w / this.h, Y = (1 - y * 2 - off) * k, d = [0, 1, 2].map(i => f[i] + s[i] * X + u[i] * Y); let best = 1e9, id = null; const P = this.fig.pos;
    this.fig.quads.forEach((q, i) => { const v = c => [P[i * 12 + c * 3], -P[i * 12 + c * 3 + 1], P[i * 12 + c * 3 + 2]], a = v(0); for (const [m, n] of [[1, 2], [2, 3]]) { const e = v(m).map((w, j) => w - a[j]), g = v(n).map((w, j) => w - a[j]), h = cross(d, g), det = dot(e, h); if (Math.abs(det) < 1e-9) continue; const o = eye.map((w, j) => w - a[j]), U = dot(o, h) / det, r = cross(o, e), W = dot(d, r) / det, T = dot(g, r) / det; if (U >= 0 && W >= 0 && U + W <= 1 && T > 0 && T < best) { best = T; id = q.id; } } }); return id;
  }
}
