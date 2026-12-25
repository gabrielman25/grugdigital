// A whole thing that another maker built, on the head or in the hand: a headpiece, a flint and steel. Its triangles, its pictures and where the game puts it come from that maker's worker
// (../../wand-maker/gen/mesh.js: 16 numbers to a corner), the light and the hard pixels are the player's own.
import * as THREE from 'three';
import { M4, picture } from './mesh.js';
const VERT = `centroid out vec2 vUv; flat out vec4 vBox; out float s; in vec4 box; in float own; uniform float glow; void main() { vUv = uv; vBox = box; vec3 n = normalize(mat3(modelMatrix) * normal);
float day = min(1., .4 + .6 * (max(0., dot(vec3(.1617, .8085, -.5659), n)) + max(0., dot(vec3(-.1617, .8085, .5659), n)))); s = max(day, own * glow); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
// film: the two pictures that are shown, and how far one has turned into the other: a fire melts from one to the next, it never jumps
const FRAG = `precision highp float; precision highp sampler2DArray; centroid in vec2 vUv; flat in vec4 vBox; in float s; out vec4 o; uniform sampler2DArray pic; uniform vec3 film;
void main() { vec2 u = clamp(vUv, vBox.xy, vBox.zw); vec4 a = texture(pic, vec3(u, film.x)); if (a.a < .1) discard; if (film.z > 0.) a = mix(a, texture(pic, vec3(u, film.y)), film.z); o = vec4(a.rgb * s, 1.); }`;
const reel = (f, n, tick) => { if (!f) return [0, 0, 0]; const F = f.frames, m = F ? F.length : n, t = tick / f.frametime, i = Math.floor(t), at = k => F ? F[k % m] : k % m; return [at(i), at(i + 1), f.interpolate ? t - i : 0]; };
export class Prop {
  // glow: how much of it shines by its own light, by day too: fire and lamps do in the game from 1.21.2 on
  constructor(glow = 0, both = false) { this.both = both; /* sides seen from behind too */ this.group = new THREE.Group(); this.group.visible = false; this.on = false; this.glow = glow; this.parts = []; this.tick = 0; }
  /* d: { groups: [{ data, S, px, steps, film }], display }, as the worker gives it */
  wear(d) {
    this.on = true; if (this.last === d) return; this.last = d; this.group.clear(); for (const { m, t } of this.parts) { m.geometry.dispose(); m.material.dispose(); t.dispose(); } this.display = d.display;
    this.parts = d.groups.filter(g => g.data.length).map(g => {
      const n = g.data.length / 64, b = new THREE.InterleavedBuffer(g.data, 16), geo = new THREE.BufferGeometry(), idx = new Uint32Array(n * 6), steps = g.steps || 1, t = picture(g.px, g.S, g.S, steps); let at = 0;
      for (const [k, z] of [['position', 3], ['normal', 3], ['uv', 2], ['box', 4], ['own', 1]]) { geo.setAttribute(k, new THREE.InterleavedBufferAttribute(b, z, at)); at += z; } for (let i = 0; i < n; i++) idx.set([0, 1, 2, 0, 2, 3].map(k => k + i * 4), i * 6); geo.setIndex(new THREE.BufferAttribute(idx, 1));
      const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VERT, fragmentShader: FRAG, side: this.both ? THREE.DoubleSide : THREE.FrontSide, uniforms: { pic: { value: t }, film: { value: new THREE.Vector3() }, glow: { value: this.glow } } })); m.matrixAutoUpdate = false; m.frustumCulled = false; m.renderOrder = 1; this.group.add(m); return { m, t, film: g.film, steps }; });
    this.moving = this.parts.some(p => p.film); this.film();
  }
  film() { for (const p of this.parts) p.m.material.uniforms.film.value.set(...reel(p.film, p.steps, this.tick)); }
  // true: the fire moved. It stands still for people who asked for less motion
  pass(dt, still) { if (!this.on || !this.moving || still) return false; const k = Math.floor(this.tick * 2); this.tick = (this.tick + dt / 50) % 9600; if (Math.floor(this.tick * 2) === k) return false; this.film(); return true; }
  at(m) { const M = M4(m); for (const p of this.parts) { p.m.matrix.copy(M); p.m.matrixWorldNeedsUpdate = true; } }
}
