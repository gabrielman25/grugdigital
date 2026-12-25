// Draws effects with WebGL 1: parts as instanced shapes, ground, flat shadows and a soft glow for Neon.
// One graphics context serves every preview: draw() paints a picture that the page copies into its own canvas.
'use strict';
const FOV = 38, SHAPE = ['block', 'ball', 'cylinder', 'wedge', 'corner'], STRIDE = 14;
const LOOK = { night: { top: [0.102, 0.125, 0.212], hor: [0.227, 0.271, 0.384], base: [0.256, 0.283, 0.339], sky: [0.627, 0.637, 0.674], gnd: [0.265, 0.256, 0.281], sun: [0.764, 0.731, 0.689], glow: 1 }, day: { top: [0.498, 0.698, 0.902], hor: [0.812, 0.886, 0.949], base: [0.545, 0.565, 0.588], sky: [0.557, 0.584, 0.637], gnd: [0.352, 0.345, 0.335], sun: [0.828, 0.788, 0.717], glow: 0.6 } };
const SUN = [-14, 34, 24].map(v => v / Math.hypot(14, 34, 24));

function shapes() { // [x,y,z, nx,ny,nz] a corner
  const out = {}, face = (o, ...p) => { const [a, b, c] = p, u = b.map((v, i) => v - a[i]), w = c.map((v, i) => v - a[i]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...n), m = p.reduce((s, v) => s.map((x, i) => x + v[i] / p.length), [0, 0, 0]), k = n.reduce((s, v, i) => s + v * (m[i] - o.mid[i]), 0) < 0 ? -1 / l : 1 / l; for (let i = 1; i + 1 < p.length; i++) for (const v of [p[0], p[i], p[i + 1]]) o.v.push(...v, ...n.map(x => x * k)); };
  const solid = (mid, V, F) => { const o = { v: [], mid }; F.forEach(f => face(o, ...f.map(i => V[i]))); return o.v; }, h = 0.5;
  const box = [[-h, -h, -h], [h, -h, -h], [h, -h, h], [-h, -h, h], [-h, h, -h], [h, h, -h], [h, h, h], [-h, h, h]];
  out.block = solid([0, 0, 0], box, [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [3, 2, 6, 7], [0, 3, 7, 4], [1, 2, 6, 5]]);
  out.wedge = solid([0, -0.17, 0.17], box, [[0, 1, 2, 3], [3, 2, 6, 7], [0, 1, 6, 7], [0, 3, 7], [1, 2, 6]]); // tall at the back
  out.corner = solid([0.2, -0.25, -0.2], box, [[0, 1, 2, 3], [0, 1, 5], [1, 2, 5], [2, 3, 5], [3, 0, 5]]);
  const cyl = [], ball = [], N = 16, ring = (i, x) => { const a = i / N * Math.PI * 2; return [x, h * Math.cos(a), h * Math.sin(a)]; };
  for (let i = 0; i < N; i++) { const a = ring(i, -h), b = ring(i + 1, -h), c = ring(i + 1, h), d = ring(i, h), na = [0, a[1] * 2, a[2] * 2], nb = [0, b[1] * 2, b[2] * 2]; cyl.push(...a, ...na, ...b, ...nb, ...c, ...nb, ...a, ...na, ...c, ...nb, ...d, ...na, -h, 0, 0, -1, 0, 0, ...b, -1, 0, 0, ...a, -1, 0, 0, h, 0, 0, 1, 0, 0, ...d, 1, 0, 0, ...c, 1, 0, 0); }
  const at = (i, j) => { const a = i / N * Math.PI * 2, b = j / 10 * Math.PI; return [Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)]; };
  for (let i = 0; i < N; i++) for (let j = 0; j < 10; j++) for (const [x, y] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) { const p = at(i + x, j + y); ball.push(...p.map(v => v * h), ...p); }
  out.cylinder = cyl; out.ball = ball; return out;
}
// camera for a recipe: turned by yaw and tilt (degrees), near < 1 comes closer
function camera(rec, W, H, o) {
  const c = rec.cam || {}, a = W / H, S = Math.max(1, rec.scale || 1), sc = 1 + (S - 1) * 0.85, R = (c.r || 12) * 1.75 * sc * Math.max(1, Math.pow(1.6 / a, 0.9)) * (o.near || 1), el = Math.max(-2, Math.min(86, (c.el === undefined ? 15 : c.el) + (o.tilt || 0))) * Math.PI / 180, az = ((c.az || 0) + (o.yaw || 0)) * Math.PI / 180;
  const at = [(c.x || 0) * sc, (c.y === undefined ? 4 : c.y) * sc, (c.z || 0) * sc], back = [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)], eye = at.map((v, i) => v + back[i] * R); if (eye[1] < 0.4) eye[1] = 0.4;
  const z = eye.map((v, i) => v - at[i]), l = Math.hypot(...z); z.forEach((v, i) => { z[i] = v / l; }); const x = [z[2], 0, -z[0]], m = Math.hypot(...x) || 1; x[0] /= m; x[2] /= m; const y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]];
  return { eye, x, y, z, f: 1 / Math.tan(FOV * Math.PI / 360), a };
}
const project = c => { const n = 0.5, r = 900, d = v => -(v[0] * c.eye[0] + v[1] * c.eye[1] + v[2] * c.eye[2]), A = -(r + n) / (r - n), B = -2 * r * n / (r - n), p = (v, k) => v.map(q => q * k), X = p(c.x, c.f / c.a), Y = p(c.y, c.f), Z = c.z; return new Float32Array([X[0], Y[0], Z[0] * A, -Z[0], X[1], Y[1], Z[1] * A, -Z[1], X[2], Y[2], Z[2] * A, -Z[2], d(X), d(Y), d(Z) * A + B, -d(Z)]); };

const INST = `attribute vec3 v,n,ip,is;attribute vec4 iq,ic;uniform mat4 M;varying vec3 col;varying float mat;
vec3 rot(vec4 q,vec3 p){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}`;
const SRC = {
  part: [INST + `uniform vec3 sky,gnd,sun,L;void main(){vec3 w=ip+rot(iq,v*is);vec3 N=normalize(rot(iq,n/max(is,vec3(.001))));mat=ic.a;
vec3 lit=ic.rgb*(mix(gnd,sky,.5+.5*N.y)+sun*max(dot(N,L),0.));col=mix(min(lit,vec3(1.)),ic.rgb+(1.-ic.rgb)*.06,mat);gl_Position=M*vec4(w,1.);}`,
    'varying vec3 col;varying float mat;void main(){gl_FragColor=vec4(col,mat);}'],
  shade: [INST + `uniform vec3 L;void main(){vec3 w=ip+rot(iq,v*is);w.xz-=L.xz/L.y*max(w.y,0.);w.y=.02;col=vec3(.62);mat=1.;gl_Position=ic.a>.5?vec4(2.,2.,2.,1.):M*vec4(w,1.);}`,
    'varying vec3 col;varying float mat;void main(){gl_FragColor=vec4(col,mat);}'],
  sky: ['attribute vec2 v;varying vec2 u;void main(){u=v;gl_Position=vec4(v,.9999,1.);}',
    `varying vec2 u;uniform vec3 X,Y,Z,top,hor;void main(){vec3 d=normalize(X*u.x+Y*u.y-Z);gl_FragColor=vec4(mix(hor,top,smoothstep(-.02,.45,d.y)),0.);}`],
  ground: ['attribute vec2 v;uniform mat4 M;varying vec2 g;void main(){g=v*220.;gl_Position=M*vec4(g.x,0.,g.y,1.);}',
    `varying vec2 g;uniform vec3 base,hor,eye;uniform float px;float line(float s,float w,float d){vec2 q=abs(fract(g/s-.5)-.5)*s;vec2 m=1.-smoothstep(vec2(w),vec2(w+d),q);return max(m.x,m.y)*min(1.,(w+.35*s)/(w+d));}
void main(){float r=distance(vec3(g.x,0.,g.y),eye),d=r*r*px/max(eye.y,2.);vec3 c=base*(1.-line(4.,.03,d)*.16-line(1.,.01,d)*.05*smoothstep(.5,.1,d));gl_FragColor=vec4(mix(c,hor,smoothstep(26.,120.,length(g))),0.);}`],
  half: ['attribute vec2 v;varying vec2 u;void main(){u=v*.5+.5;gl_Position=vec4(v,0.,1.);}',
    `varying vec2 u;uniform sampler2D t;uniform vec2 d;uniform float k;vec3 g(vec2 o){vec4 c=texture2D(t,u+d*o);return c.rgb*mix(1.,c.a,k);}void main(){gl_FragColor=vec4((g(vec2(-1.,-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.,1.)))*.25,1.);}`],
  blur: ['', `varying vec2 u;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.1964;c+=(texture2D(t,u+d*1.411).rgb+texture2D(t,u-d*1.411).rgb)*.2969;c+=(texture2D(t,u+d*3.294).rgb+texture2D(t,u-d*3.294).rgb)*.0945;c+=(texture2D(t,u+d*5.176).rgb+texture2D(t,u-d*5.176).rgb)*.0104;gl_FragColor=vec4(c,1.);}`],
  last: ['', `varying vec2 u;uniform sampler2D t,a,b;uniform float k;void main(){vec3 s=texture2D(t,u).rgb;vec3 g=(texture2D(a,u).rgb*.42+texture2D(b,u).rgb*.52)*k;gl_FragColor=vec4(1.-(1.-s)*(1.-min(g,vec3(1.))),1.);}`],
};
SRC.blur[0] = SRC.last[0] = SRC.half[0];

class View {
  constructor(canvas) { this.canvas = canvas; canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.lost = true; }); canvas.addEventListener('webglcontextrestored', () => { this.lost = false; this.begin(); if (this.onback) this.onback(); }); this.begin(); }
  begin() {
    const gl = this.gl = this.canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, preserveDrawingBuffer: false }); if (!gl) throw new Error('no 3D here');
    const ext = this.ext = gl.getExtension('ANGLE_instanced_arrays'); if (!ext) throw new Error('no instancing here');
    this.sets = new Map(); this.P = {};
    for (const [k, [v, f]] of Object.entries(SRC)) { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, 'precision highp float;' + s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(k + ': ' + gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); this.P[k] = { p, u: new Proxy({}, { get: (o, n) => (n in o ? o[n] : (o[n] = gl.getUniformLocation(p, n))) }), a: n => gl.getAttribLocation(p, n) }; }
    const S = shapes(); this.G = SHAPE.map(n => { const b = gl.createBuffer(), i = gl.createBuffer(), d = new Float32Array(S[n]); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return { b, i, n: d.length / 6, d: new Float32Array(64 * STRIDE), c: 0 }; });
    this.quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  }
  // pictures to draw into, kept for the few sizes a page uses
  set(W, H) {
    const key = W + 'x' + H, was = this.sets.get(key); if (was) { this.sets.delete(key); this.sets.set(key, was); return was; }
    const gl = this.gl, made = [], tex = (w, h, deep) => { const t = gl.createTexture(), f = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); let r = null; if (deep) { r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_STENCIL, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_STENCIL_ATTACHMENT, gl.RENDERBUFFER, r); } const o = { t, f, r, w, h }; made.push(o); return o; };
    const k = W * H < 900000 ? 2 : W * H < 2000000 ? 1.5 : 1, s = { full: tex(Math.round(W * k), Math.round(H * k), true), down: [], made }; let w = s.full.w, h = s.full.h;
    while (h > 130) { w = Math.max(1, Math.ceil(w / 2)); h = Math.max(1, Math.ceil(h / 2)); s.down.push(tex(w, h)); } if (!s.down.length) s.down.push(tex(w, h));
    s.a = s.down[s.down.length - 1]; s.a2 = tex(w, h); s.b = tex(Math.ceil(w / 2), Math.ceil(h / 2)); s.b2 = tex(Math.ceil(w / 2), Math.ceil(h / 2));
    this.sets.set(key, s); if (this.sets.size > 5) { const [old, o] = this.sets.entries().next().value; this.sets.delete(old); for (const m of o.made) { gl.deleteTexture(m.t); gl.deleteFramebuffer(m.f); if (m.r) gl.deleteRenderbuffer(m.r); } } return s;
  }
  fill(prog, into, set) { const gl = this.gl, P = this.P[prog]; gl.bindFramebuffer(gl.FRAMEBUFFER, into ? into.f : null); gl.viewport(0, 0, into ? into.w : this.W, into ? into.h : this.H); gl.useProgram(P.p); set(P.u); this.flat(P); }
  flat(P) { const gl = this.gl, a = P.a('v'); this.only([a]); gl.bindBuffer(gl.ARRAY_BUFFER, this.quad); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0); this.ext.vertexAttribDivisorANGLE(a, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  only(list) { const gl = this.gl; for (let i = 0; i < 8; i++) list.includes(i) ? gl.enableVertexAttribArray(i) : gl.disableVertexAttribArray(i); }
  parts(prog, g) { // one shape, all its pieces
    const gl = this.gl, P = this.P[prog], at = ['v', 'n', 'ip', 'iq', 'is', 'ic'].map(P.a), size = [3, 3, 3, 4, 3, 4], off = [0, 12, 0, 12, 28, 40]; this.only(at);
    at.forEach((a, i) => { if (a < 0) return; const inst = i > 1; gl.bindBuffer(gl.ARRAY_BUFFER, inst ? g.i : g.b); gl.vertexAttribPointer(a, size[i], gl.FLOAT, false, inst ? STRIDE * 4 : 24, off[i]); this.ext.vertexAttribDivisorANGLE(a, inst ? 1 : 0); });
    this.ext.drawArraysInstancedANGLE(gl.TRIANGLES, 0, g.n, g.c);
  }
  // list: parts from show.js. Leaves a W by H picture in the lower left of the canvas; copy it in the same turn
  draw(rec, list, W, H, o = {}) {
    const gl = this.gl; if (this.lost || gl.isContextLost()) return false; if (this.canvas.width < W || this.canvas.height < H) { this.canvas.width = Math.max(W, this.canvas.width); this.canvas.height = Math.max(H, this.canvas.height); } this.W = W; this.H = H;
    const s = this.set(W, H), C = camera(rec, W, H, o), M = project(C), K = LOOK[o.day ? 'day' : 'night']; for (const g of this.G) g.c = 0;
    for (const p of list) { if (!p.on) continue; const g = this.G[SHAPE.indexOf(p.shape)]; if ((g.c + 1) * STRIDE > g.d.length) { const d = new Float32Array(g.d.length * 2); d.set(g.d); g.d = d; } const d = g.d, i = g.c++ * STRIDE; d[i] = p.p[0]; d[i + 1] = p.p[1]; d[i + 2] = p.p[2]; d[i + 3] = p.q[0]; d[i + 4] = p.q[1]; d[i + 5] = p.q[2]; d[i + 6] = p.q[3]; d[i + 7] = p.s[0]; d[i + 8] = p.s[1]; d[i + 9] = p.s[2]; d[i + 10] = p.c[0]; d[i + 11] = p.c[1]; d[i + 12] = p.c[2]; d[i + 13] = p.mat === 'neon' ? 1 : 0; }
    for (const g of this.G) if (g.c) { gl.bindBuffer(gl.ARRAY_BUFFER, g.i); gl.bufferData(gl.ARRAY_BUFFER, g.d.subarray(0, g.c * STRIDE), gl.DYNAMIC_DRAW); }
    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.disable(gl.STENCIL_TEST); gl.disable(gl.CULL_FACE); gl.activeTexture(gl.TEXTURE0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, s.full.f); gl.viewport(0, 0, s.full.w, s.full.h); gl.depthMask(true); gl.clearColor(0, 0, 0, 0); gl.clearDepth(1); gl.clearStencil(0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
    this.fill('sky', s.full, u => { const k = 1 / C.f; gl.uniform3fv(u.X, C.x.map(v => v * k * C.a)); gl.uniform3fv(u.Y, C.y.map(v => v * k)); gl.uniform3fv(u.Z, C.z); gl.uniform3fv(u.top, K.top); gl.uniform3fv(u.hor, K.hor); });
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    this.fill('ground', s.full, u => { gl.uniformMatrix4fv(u.M, false, M); gl.uniform3fv(u.base, K.base.map(v => v * (o.day ? 1 : 0.92))); gl.uniform3fv(u.hor, K.hor); gl.uniform3fv(u.eye, C.eye); gl.uniform1f(u.px, 1.3 / (C.f * s.full.h)); });
    // shadows: solid parts flattened onto the ground, each spot darkened once
    let P = this.P.shade; gl.useProgram(P.p); gl.uniformMatrix4fv(P.u.M, false, M); gl.uniform3fv(P.u.L, SUN); gl.enable(gl.BLEND); gl.blendFunc(gl.ZERO, gl.SRC_COLOR); gl.depthMask(false); gl.enable(gl.STENCIL_TEST); gl.stencilFunc(gl.EQUAL, 0, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.INCR); for (const g of this.G) if (g.c) this.parts('shade', g);
    gl.disable(gl.STENCIL_TEST); gl.disable(gl.BLEND); gl.depthMask(true);
    P = this.P.part; gl.useProgram(P.p); gl.uniformMatrix4fv(P.u.M, false, M); gl.uniform3fv(P.u.sky, K.sky); gl.uniform3fv(P.u.gnd, K.gnd); gl.uniform3fv(P.u.sun, K.sun); gl.uniform3fv(P.u.L, SUN); for (const g of this.G) if (g.c) this.parts('part', g);
    gl.disable(gl.DEPTH_TEST);
    // the glow: what is Neon, made small step by step, blurred twice, laid over
    const pass = (prog, from, into, d, k) => this.fill(prog, into, u => { gl.bindTexture(gl.TEXTURE_2D, from.t); gl.uniform1i(u.t, 0); gl.uniform2f(u.d, d[0] / from.w, d[1] / from.h); if (prog === 'half') gl.uniform1f(u.k, k); });
    let from = s.full; s.down.forEach((t, i) => { pass('half', from, t, [0.5, 0.5], i ? 0 : 1); from = t; });
    pass('half', s.a, s.b, [0.5, 0.5], 0); pass('blur', s.b, s.b2, [1, 0]); pass('blur', s.b2, s.b, [0, 1]); pass('blur', s.b, s.b2, [1.6, 0]); pass('blur', s.b2, s.b, [0, 1.6]); pass('blur', s.a, s.a2, [1, 0]); pass('blur', s.a2, s.a, [0, 1]);
    this.fill('last', null, u => { [[u.t, s.full], [u.a, s.a], [u.b, s.b]].forEach(([l, t], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t.t); gl.uniform1i(l, i); }); gl.uniform1f(u.k, K.glow); }); gl.activeTexture(gl.TEXTURE0);
    return true;
  }
  // the same, copied into a canvas of the page
  paint(ctx, rec, list, o) { const c = ctx.canvas, W = c.width, H = c.height; if (!this.draw(rec, list, W, H, o)) return false; ctx.drawImage(this.canvas, 0, this.canvas.height - H, W, H, 0, 0, W, H); return true; }
}

// For a device without 3D: the same picture from flat shapes, no glow
const CORNERS = [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1], [-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]].map(v => v.map(x => x / 2)), SIDES = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [3, 2, 6, 7], [0, 3, 7, 4], [1, 2, 6, 5]], OUT = [[0, -1, 0], [0, 1, 0], [0, 0, -1], [0, 0, 1], [-1, 0, 0], [1, 0, 0]];
class Flat {
  paint(ctx, rec, list, o = {}) {
    const W = ctx.canvas.width, H = ctx.canvas.height, C = camera(rec, W, H, o), K = LOOK[o.day ? 'day' : 'night'], css = c => `rgb(${c.map(v => Math.round(Math.min(1, v) * 255))})`, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], rot = (q, p) => { const x = 2 * (q[1] * p[2] - q[2] * p[1]), y = 2 * (q[2] * p[0] - q[0] * p[2]), z = 2 * (q[0] * p[1] - q[1] * p[0]); return [p[0] + q[3] * x + q[1] * z - q[2] * y, p[1] + q[3] * y + q[2] * x - q[0] * z, p[2] + q[3] * z + q[0] * y - q[1] * x]; };
    const put = w => { const d = w.map((v, i) => v - C.eye[i]), z = -dot(d, C.z); return [W / 2 + dot(d, C.x) * C.f / z * H / 2, H / 2 - dot(d, C.y) * C.f / z * H / 2, z]; }, far = put([C.eye[0] - C.z[0] * 400, 0, C.eye[2] - C.z[2] * 400])[1];
    ctx.fillStyle = css(K.hor); ctx.fillRect(0, 0, W, H); ctx.fillStyle = css(K.base); ctx.fillRect(0, Math.max(0, far), W, H); const F = [];
    for (const p of list) if (p.on) { const w = CORNERS.map(c => { const v = rot(p.q, c.map((x, i) => x * p.s[i])); return v.map((x, i) => x + p.p[i]); }), q = w.map(put); if (q.some(v => v[2] < 0.5) || p.p[1] + Math.max(...p.s) / 2 < 0) continue; SIDES.forEach((s, i) => { const n = rot(p.q, OUT[i]); if (dot(n, C.eye.map((e, k) => e - w[s[0]][k])) <= 0) return; F.push([q[s[0]][2] + q[s[2]][2], s.map(k => q[k]), p.mat === 'neon' ? p.c : p.c.map((v, k) => v * ((K.sky[k] + K.gnd[k]) / 2 + n[1] * (K.sky[k] - K.gnd[k]) / 2 + K.sun[k] * Math.max(0, dot(n, SUN))))]); }); }
    F.sort((a, b) => b[0] - a[0]); for (const [, q, c] of F) { ctx.fillStyle = css(c); ctx.beginPath(); q.forEach((v, i) => (i ? ctx.lineTo(v[0], v[1]) : ctx.moveTo(v[0], v[1]))); ctx.fill(); } return true;
  }
}
module.exports = { View, Flat, camera, LOOK };
