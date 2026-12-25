// Color grading: the last step of the picture. It changes what the screen shows, never the models or their textures.
import * as THREE from 'three';
export const GRADE = { exposure: 0, contrast: 0, shadows: 0, highlights: 0, warmth: 0, tint: 0, vibrance: 0, saturation: 0, shadowColor: '#3a4a8c', shadowAmount: 0, lightColor: '#ffc37a', lightAmount: 0, glow: 0, vignette: 0 };
// id, label, min, max. All are 0 for the picture as it is
export const SLIDERS = [['exposure', 'Exposure', -1, 1], ['contrast', 'Contrast', -.5, 1], ['shadows', 'Shadows', -1, 1], ['highlights', 'Highlights', -1, 1], ['vibrance', 'Vibrance', -1, 1], ['saturation', 'Saturation', -1, 1], ['warmth', 'Warmth', -1, 1], ['tint', 'Green to pink', -1, 1], ['glow', 'Glow', 0, 1], ['vignette', 'Dark corners', 0, 1]];
export const LOOKS = {
  Off: {},
  Vivid: { exposure: .08, contrast: .28, shadows: .1, vibrance: .55, saturation: .06, warmth: .05, shadowColor: '#2f5f8c', shadowAmount: .16, lightColor: '#ffd79a', lightAmount: .16, glow: .15, vignette: .15 },
  'Golden hour': { exposure: .06, contrast: .24, shadows: .12, vibrance: .4, warmth: .34, tint: .05, shadowColor: '#5b3f86', shadowAmount: .3, lightColor: '#ffb24d', lightAmount: .38, glow: .25, vignette: .22 },
  'Teal and orange': { contrast: .32, shadows: .08, vibrance: .42, warmth: .06, shadowColor: '#0f6f80', shadowAmount: .46, lightColor: '#ff9a4d', lightAmount: .34, glow: .12, vignette: .2 },
  Alien: { exposure: .1, contrast: .3, vibrance: .6, tint: .16, warmth: -.1, shadowColor: '#4a22a8', shadowAmount: .44, lightColor: '#7dffd8', lightAmount: .26, glow: .3, vignette: .22 },
  Frost: { exposure: .08, contrast: .3, vibrance: .4, warmth: -.12, shadowColor: '#1f56b8', shadowAmount: .34, lightColor: '#ffe0c4', lightAmount: .34, glow: .1, vignette: .15 },
  'Old film': { contrast: .12, shadows: .26, vibrance: -.1, saturation: -.24, warmth: .2, shadowColor: '#2f6a5a', shadowAmount: .34, lightColor: '#ffe3a8', lightAmount: .4, vignette: .4 },
};
// The six demo levels' own looks, so every page and tool shows the same colors
export const LEVEL_LOOKS = {
  valley: { exposure: .1, contrast: .26, shadows: .14, vibrance: .5, saturation: .06, warmth: .14, tint: .02, shadowColor: '#1f5f8a', shadowAmount: .3, lightColor: '#ffd98a', lightAmount: .44, glow: .1, vignette: .16 },
  canyon: { exposure: .2, contrast: .3, shadows: .3, highlights: -.1, vibrance: .5, saturation: .04, warmth: -.02, tint: .02, shadowColor: '#3a2fc0', shadowAmount: .85, lightColor: '#ffcf60', lightAmount: .32, glow: .1, vignette: .16 },
  frost: { exposure: .02, contrast: .48, shadows: .02, highlights: -.2, vibrance: .5, warmth: .1, tint: -.04, shadowColor: '#1550b8', shadowAmount: .46, lightColor: '#ffc896', lightAmount: .5, glow: .05, vignette: .14 },
  shore: { exposure: .02, contrast: .26, shadows: .12, vibrance: .42, saturation: 0, warmth: 0, tint: .06, shadowColor: '#12688a', shadowAmount: .34, lightColor: '#ffd9b0', lightAmount: .26, glow: .06, vignette: .14 },
  ember: { exposure: .52, contrast: .36, shadows: .24, highlights: -.14, vibrance: .5, saturation: .05, warmth: .02, tint: .04, shadowColor: '#3b2a9c', shadowAmount: .62, lightColor: '#ffa830', lightAmount: .4, glow: .6, vignette: .28 },
  dusk: { exposure: .28, contrast: .34, shadows: .1, highlights: -.1, vibrance: .48, warmth: .06, tint: -.02, shadowColor: '#1d2fb0', shadowAmount: .5, lightColor: '#ffb98a', lightAmount: .55, glow: .5, vignette: .24 },
};
export const isOff = g => !g || SLIDERS.every(([k]) => !g[k]) && !g.shadowAmount && !g.lightAmount;
const V = 'varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }';
/* All steps run on 0..1 screen colors. Steps that push a color out of range pull it back toward grey of the same brightness, so nothing clips to a flat neon patch */
export const GRADE_GLSL = `uniform vec4 gA, gB; uniform vec3 gS, gL; uniform vec2 gT; uniform vec2 gX;
float gY(vec3 c) { return dot(c, vec3(.2126, .7152, .0722)); }
vec3 gFit(vec3 c) { float l = clamp(gY(c), 0., 1.), hi = max(c.r, max(c.g, c.b)), lo = min(c.r, min(c.g, c.b)), k = 1.; if (hi > 1.) k = min(k, (1. - l) / (hi - l + 1e-5)); if (lo < 0.) k = min(k, l / (l - lo + 1e-5)); return clamp(l + (c - l) * k, 0., 1.); }
float gCurve(float x, float k) { const float p = .40; return x < p ? p * pow(max(x, 0.) / p, k) : 1. - (1. - p) * pow(max(1. - x, 0.) / (1. - p), k); }
vec3 grade(vec3 c, vec3 glow, vec2 v) {
  // light: exposure and white balance, with a soft shoulder in place of a hard cut
  vec3 n = pow(max(c, 0.), vec3(2.2)); n *= exp2(gA.x) * vec3(1. + gB.x * .22 + gB.y * .07, 1. - gB.y * .12, 1. - gB.x * .26 + gB.y * .07); float h = max(n.r, max(n.g, n.b)); vec3 o = max(n - .7, 0.), a = min(n, .7) + .3 * (1. - exp(-o / .3)); float H = min(h, .7) + .3 * (1. - exp(-max(h - .7, 0.) / .3)); c = pow(mix(a, n * H / max(h, 1e-5), .7), vec3(1. / 2.2));
  float l = gY(c); { float d = gA.z * .5 * pow(1. - l, 3.); float m = pow(max(l, 1e-4), 1. - d); c *= m / max(l, 1e-4); }
  { float k = 1. + gA.y; l = gY(c); float m = gCurve(l, k); vec3 a = c * m / max(l, 1e-4), b = vec3(gCurve(c.r, k), gCurve(c.g, k), gCurve(c.b, k)); c = gFit(mix(a, b, .55)); }
  l = gY(c); c = gFit(c * (1. + gX.y * .3 * smoothstep(.45, 1., l)));
  l = gY(c); { float s = 1. - smoothstep(.0, .55, l), h = smoothstep(.42, .95, l); vec3 S = gS - gY(gS), H = gL - gY(gL); c += S * gT.x * .55 * s * (.25 + l * 1.5) + H * gT.y * .42 * h; c = gFit(c); }
  l = gY(c); { float hi = max(c.r, max(c.g, c.b)), lo = min(c.r, min(c.g, c.b)), s = (hi - lo) / max(hi, 1e-4); float k = 1. + gA.w * (gA.w > 0. ? 1.25 * pow(1. - s, 1.2) + .1 : .9 * (1. - s * .5)) + gB.z; c = gFit(l + (c - l) * max(k, 0.)); }
  c = 1. - (1. - c) * (1. - clamp(glow * (1. - .75 * smoothstep(.35, .85, gY(c))), 0., 1.)); vec2 q = (v - .5) * vec2(1.05, 1.); c *= 1. - gX.x * smoothstep(.12, .62, dot(q, q) * 1.5) * .75; return c; }`;
export class Grade {
  constructor(r) {
    this.r = r; const u = this.u = { t: { value: null }, b: { value: null }, size: { value: new THREE.Vector2(1, 1) }, gA: { value: new THREE.Vector4() }, gB: { value: new THREE.Vector4() }, gS: { value: new THREE.Vector3() }, gL: { value: new THREE.Vector3() }, gT: { value: new THREE.Vector2() }, gX: { value: new THREE.Vector2() } };
    const mk = f => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, uniforms: u, vertexShader: V, fragmentShader: f });
    // what shines: bright and strongly colored spots, so lava and crystals do and snow hardly does
    this.pick = mk('uniform sampler2D t; varying vec2 v; void main() { vec3 c = texture2D(t, v).rgb; float hi = max(c.r, max(c.g, c.b)), lo = min(c.r, min(c.g, c.b)), s = (hi - lo) / max(hi, 1e-3); gl_FragColor = vec4(c * smoothstep(.62, 1., hi) * smoothstep(.12, .75, s), 1.); }');
    this.last = mk(`uniform sampler2D t, b; uniform vec2 size; varying vec2 v; ${GRADE_GLSL}
      vec3 soft(float k) { vec2 e = exp2(k) / size * 2.; vec3 s = vec3(0.); for (int i = 0; i < 4; i++) s += textureLod(b, v + (vec2(i & 1, i >> 1) - .5) * e, k).rgb; return s * .25; }
      void main() { vec3 c = texture2D(t, v).rgb, w = vec3(0.); if (gB.w > 0.) w = (soft(1.) * .5 + soft(2.) * .7 + soft(3.) * .9 + soft(4.) * 1. + soft(5.) * .9) * gB.w * .62; c = grade(c, w, v); float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5; gl_FragColor = vec4(c + n / 255., 1.); }`);
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.last); this.quad.frustumCulled = false; this.scene = new THREE.Scene(); this.scene.add(this.quad); this.cam = new THREE.Camera();
  }
  set(g) { g = { ...GRADE, ...g }; const u = this.u, c = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255].map(v => v / 255); }; u.gA.value.set(g.exposure, g.contrast, g.shadows, g.vibrance); u.gB.value.set(g.warmth, g.tint, g.saturation, g.glow); u.gS.value.set(...c(g.shadowColor)); u.gL.value.set(...c(g.lightColor)); u.gT.value.set(g.shadowAmount, g.lightAmount); u.gX.value.set(g.vignette, g.highlights); }
  // call right after the picture is drawn on the canvas
  apply(g) {
    if (isOff(g)) return; const r = this.r, s = r.getDrawingBufferSize(new THREE.Vector2()), u = this.u; if (!this.tex || this.tex.image.width !== s.x || this.tex.image.height !== s.y) { this.tex?.dispose(); this.rt?.dispose(); this.tex = new THREE.FramebufferTexture(s.x, s.y); this.tex.minFilter = this.tex.magFilter = THREE.LinearFilter; const w = Math.max(8, s.x >> 1), h = Math.max(8, s.y >> 1); this.rt = new THREE.WebGLRenderTarget(w, h, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter }); u.size.value.set(w, h); }
    this.set(g); const tm = r.toneMapping, cs = r.outputColorSpace, ac = r.autoClear; r.toneMapping = THREE.NoToneMapping; r.outputColorSpace = THREE.LinearSRGBColorSpace; r.copyFramebufferToTexture(this.tex); u.t.value = this.tex; u.b.value = null; if (g.glow > 0) { this.quad.material = this.pick; r.setRenderTarget(this.rt); r.render(this.scene, this.cam); r.setRenderTarget(null); } u.b.value = this.rt.texture; this.quad.material = this.last; r.autoClear = false; r.render(this.scene, this.cam); r.autoClear = ac; r.toneMapping = tm; r.outputColorSpace = cs;
  }
}
// The same grade as a .cube table, which Unity, Unreal, Godot and most video and paint programs can load. Glow and dark corners depend on place, so they stay out
export function cube(g, n = 33, title = 'Terrain look') { g = { ...GRADE, ...g }; const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), Y = c => c[0] * .2126 + c[1] * .7152 + c[2] * .0722, cl = v => Math.max(0, Math.min(1, v)), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); }, fit = c => { const l = cl(Y(c)), hi = Math.max(...c), lo = Math.min(...c); let k = 1; if (hi > 1) k = Math.min(k, (1 - l) / (hi - l + 1e-5)); if (lo < 0) k = Math.min(k, l / (l - lo + 1e-5)); return c.map(v => cl(l + (v - l) * k)); }, P = .4, cv = (x, k) => x < P ? P * (Math.max(x, 0) / P) ** k : 1 - (1 - P) * (Math.max(1 - x, 0) / (1 - P)) ** k, S = hx(g.shadowColor), H = hx(g.lightColor), yS = Y(S), yH = Y(H);
  const plain = isOff({ ...g, glow: 0, vignette: 0 }), f = c => { if (plain) return c; const W = [1 + g.warmth * .22 + g.tint * .07, 1 - g.tint * .12, 1 - g.warmth * .26 + g.tint * .07]; c = c.map((v, i) => v ** 2.2 * 2 ** g.exposure * W[i]); const so = x => Math.min(x, .7) + .3 * (1 - Math.exp(-Math.max(x - .7, 0) / .3)), top = Math.max(...c), ts = so(top) / Math.max(top, 1e-5); c = c.map(x => (so(x) * .3 + x * ts * .7) ** (1 / 2.2)); let l = Y(c), m = Math.max(l, 1e-4) ** (1 - g.shadows * .5 * (1 - l) ** 3); c = c.map(v => v * m / Math.max(l, 1e-4)); const k = 1 + g.contrast; l = Y(c); m = cv(l, k); c = fit(c.map(v => v * m / Math.max(l, 1e-4) * .45 + cv(v, k) * .55)); l = Y(c); c = fit(c.map(v => v * (1 + g.highlights * .3 * sm(.45, 1, l)))); l = Y(c); const s = 1 - sm(0, .55, l), h = sm(.42, .95, l); c = fit(c.map((v, i) => v + (S[i] - yS) * g.shadowAmount * .55 * s * (.25 + l * 1.5) + (H[i] - yH) * g.lightAmount * .42 * h)); l = Y(c); const hi = Math.max(...c), q = (hi - Math.min(...c)) / Math.max(hi, 1e-4), z = Math.max(0, 1 + g.vibrance * (g.vibrance > 0 ? 1.25 * (1 - q) ** 1.2 + .1 : .9 * (1 - q * .5)) + g.saturation); return fit(c.map(v => l + (v - l) * z)); };
  const L = [`TITLE "${title}"`, `LUT_3D_SIZE ${n}`, 'DOMAIN_MIN 0 0 0', 'DOMAIN_MAX 1 1 1']; for (let b = 0; b < n; b++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) L.push(f([x, y, b].map(v => v / (n - 1))).map(v => v.toFixed(5)).join(' ')); return L.join('\n') + '\n'; }
