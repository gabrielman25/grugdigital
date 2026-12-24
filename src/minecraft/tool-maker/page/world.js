// A small stretch of blocky land under the player: plain colors made here, no picture of the game's. One mesh, drawn once a frame.
import * as THREE from 'three';
const LAND = { day: { sky: [168, 208, 236], grass: [126, 178, 92], tree: [122, 92, 66], leaf: [84, 140, 74] }, night: { sky: [27, 32, 50], grass: [52, 78, 62], tree: [58, 48, 48], leaf: [38, 62, 54] }, fog: { sky: [0, 0, 0], grass: [92, 138, 84], tree: [92, 74, 66], leaf: [66, 112, 74] } };
const R = 26, noise = (x, z) => { let h = Math.imul(x + 97, 374761393) ^ Math.imul(z + 41, 668265263); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
// flat where the player stands, low hills further out
// and all the way behind the camera of the Player view, which stands to the front left
const high = (x, z) => { const d = Math.hypot(x, z), lane = Math.abs(-.848 * x + .53 * z), up = Math.max(0, Math.min(1, (d - 7) / 9)) * (-.53 * x - .848 * z > 0 ? Math.max(0, Math.min(1, (lane - 3) / 5)) : 1); return Math.round(up * (2.1 * Math.sin(x * .27 + 1) + 1.9 * Math.cos(z * .23 - .6) + 1.2)); };
const TREES = [[-3, -20], [7, -17], [-19, -5], [16, -9], [-13, 13], [10, 16], [18, 6], [-19, 4], [1, 20]];
export const sky = night => LAND[night ? 'night' : 'day'].sky;
export function land() {
  const pos = [], tone = [], kind = [], idx = [];
  const quad = (p, light, k) => { const i = pos.length / 3; p.forEach(v => { pos.push(...v); tone.push(light); kind.push(k); }); idx.push(i, i + 1, i + 2, i, i + 2, i + 3); };
  const box = (x, y, z, X, Y, Z, k, t = 1) => { quad([[x, Y, z], [x, Y, Z], [X, Y, Z], [X, Y, z]], t, k); quad([[x, Y, Z], [x, y, Z], [X, y, Z], [X, Y, Z]], .82 * t, k); quad([[X, Y, z], [X, y, z], [x, y, z], [x, Y, z]], .82 * t, k); quad([[X, Y, Z], [X, y, Z], [X, y, z], [X, Y, z]], .66 * t, k); quad([[x, Y, z], [x, y, z], [x, y, Z], [x, Y, Z]], .66 * t, k); quad([[x, y, Z], [x, y, z], [X, y, z], [X, y, Z]], .55 * t, k); };
  for (let x = -R; x < R; x++) for (let z = -R; z < R; z++) {
    if (Math.hypot(x + .5, z + .5) > R) continue; const h = high(x, z), t = .955 + .045 * noise(x, z), a = x - .5, b = z - .5; quad([[a, h, b], [a, h, b + 1], [a + 1, h, b + 1], [a + 1, h, b]], t, 0);
    for (const [dx, dz, l, p] of [[0, 1, .82, y => [[a, h, b + 1], [a, y, b + 1], [a + 1, y, b + 1], [a + 1, h, b + 1]]], [0, -1, .82, y => [[a + 1, h, b], [a + 1, y, b], [a, y, b], [a, h, b]]], [1, 0, .66, y => [[a + 1, h, b + 1], [a + 1, y, b + 1], [a + 1, y, b], [a + 1, h, b]]], [-1, 0, .66, y => [[a, h, b], [a, y, b], [a, y, b + 1], [a, h, b + 1]]]]) { const y = high(x + dx, z + dz); if (y < h) quad(p(y), l * t, 0); }
  }
  for (const [x, z] of TREES) { const h = high(x, z), a = x - .5, b = z - .5; box(a, h, b, a + 1, h + 4, b + 1, 1); box(a - 1, h + 3, b - 2, a + 2, h + 5, b + 3, 2); box(a - 2, h + 3, b - 1, a + 3, h + 5, b + 2, 2, .985); box(a - 1, h + 5, b, a + 2, h + 6, b + 1, 2); box(a, h + 5, b - 1, a + 1, h + 6, b + 2, 2, .985); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('tone', new THREE.Float32BufferAttribute(tone, 1)); g.setAttribute('kind', new THREE.Float32BufferAttribute(kind, 1)); g.setIndex(idx);
  const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { sky: { value: new THREE.Vector3() }, c: { value: [0, 1, 2].map(() => new THREE.Vector3()) }, feet: { value: 0 }, fade: { value: new THREE.Vector4() }, pet: { value: new THREE.Vector3() }, open: { value: false } }, transparent: false,
    vertexShader: 'in float tone; in float kind; out vec3 at; out float l; flat out int k; void main() { at = position; l = tone; k = int(kind); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    // it fades into the sky before it ends, and a soft shadow lies under the player
    fragmentShader: `precision highp float; in vec3 at; in float l; flat in int k; out vec4 o; uniform vec3 sky, c[3]; uniform float feet; uniform vec4 fade; uniform vec3 pet; uniform bool open; void main() { float d = length(at.xz), s = max(feet * (1. - smoothstep(.18, .62, d)), pet.z * (1. - smoothstep(.2, .66, length(at.xz - pet.xy)))) * step(abs(at.y), .01); vec3 c1 = (k == 0 ? c[0] : k == 1 ? c[1] : c[2]) * l * (1. - .38 * s); float f = smoothstep(fade.x, fade.y, length(at.xz - fade.zw)); if (open && f >= 1.) discard; o = open ? vec4(c1 * (1. - f), 1. - f) : vec4(mix(c1, sky, f), 1.); }` });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 0;
  return { mesh, look(night, feet, mist, pet) { m.uniforms.open.value = !!mist; { const [a, b, x = 0, z = 0] = mist || [9, R - 2]; m.uniforms.fade.value.set(a, b, x, z); m.uniforms.pet.value.set(...(pet ? [pet[0], pet[1], 1] : [0, 0, 0])); } const L = LAND[mist ? 'fog' : night ? 'night' : 'day'], v = (u, a) => u.set(...a.map(n => n / 255)); v(m.uniforms.sky.value, L.sky); [L.grass, L.tree, L.leaf].forEach((a, i) => v(m.uniforms.c.value[i], a)); m.uniforms.feet.value = feet ? 1 : 0; } };
}
