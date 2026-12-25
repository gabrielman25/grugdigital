export const SUN = { u: .9165, v: .2215 };
export const SKIES = {
  day: { sun: [3.0, 2.78, 2.42], up: [.60, .74, 1.02], down: [.40, .40, .34], fog: [90, 1100], most: .93, gain: 1 },
  sunset: { sun: [3.15, 2.12, 1.42], up: [.92, .70, .68], down: [.50, .36, .32], fog: [70, 900], most: .95, gain: 1 },
  night: { sun: [.86, 1.02, 1.62], up: [.24, .31, .60], down: [.13, .15, .27], fog: [55, 700], most: .94, gain: 1 } };
export const sunAt = turn => { const a = (SUN.u - .5) * 2 * Math.PI + turn, e = (.5 - SUN.v) * Math.PI * .74; return [Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)]; };
export const TURN = -Math.PI * .75 - (SUN.u - .5) * 2 * Math.PI;
export const LIT = `
uniform vec3 sunDir, sunCol, upCol, downCol, eye, ember; uniform float turn, fogA, fogB, fogMost, gain; uniform sampler2D sky, wideMap, nearMap; uniform mat4 nearM; uniform float nearOn; uniform vec4 spots[2]; uniform mat4 wideM; uniform vec4 shadeK;
vec2 skyUv(vec3 d) { return vec2(fract((atan(d.x, -d.z) - turn) / 6.2831853 + .5), .5 - asin(clamp(d.y, -1., 1.)) / 3.14159265); }
vec3 lin(vec3 c) { return c * (c * (c * .305306011 + .682171111) + .012522878); }
vec3 srgb(vec3 c) { return mix(12.92 * c, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
vec3 skyAt(vec3 d) { return lin(textureLod(sky, skyUv(d), 0.).rgb); }
uniform vec4 airCol;
vec3 haze(vec3 d) { vec3 q = normalize(vec3(d.x, 0., d.z) + 1e-5); q.y = .045; return mix(lin(textureLod(sky, skyUv(normalize(q)), 5.).rgb), airCol.rgb, airCol.a); }
float tap(sampler2D m, vec3 p, float r, float bias) { float s = 0.; vec2 t = r / vec2(textureSize(m, 0)); float a = fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453) * 6.2831853; mat2 R = mat2(cos(a), sin(a), -sin(a), cos(a)); for (int i = 0; i < 12; i++) { float f = (float(i) + .5) / 12.; vec2 o = R * vec2(cos(float(i) * 2.39996), sin(float(i) * 2.39996)) * sqrt(f) * t; s += step(p.z - bias, texture(m, p.xy + o).r); } return s / 12.; }
float under(vec3 w) { float k = 1.; for (int i = 0; i < 2; i++) { vec2 d = w.xz - spots[i].xy; k *= 1. - spots[i].w * nearOn * exp(-dot(d, d) / (spots[i].z * spots[i].z)) * exp(-w.y * w.y / .12); } return k; }   // darker right under who stands there
float shadowNear(vec3 w, vec3 n) { if (nearOn < .01) return 1.; vec4 b = nearM * vec4(w + n * .012, 1.); vec3 q = b.xyz / b.w * .5 + .5; float e = max(abs(q.x - .5), abs(q.y - .5)); return e < .5 ? mix(1., mix(tap(nearMap, q, 3.2, .0009), 1., smoothstep(.4, .5, e)), nearOn) : 1.; }
float shadowWide(vec3 w, vec3 n) { vec4 b = wideM * vec4(w + n * .12, 1.); vec3 q = b.xyz / b.w * .5 + .5; float e = max(abs(q.x - .5), abs(q.y - .5)); return e < .5 ? mix(tap(wideMap, q, shadeK.y, shadeK.w), 1., smoothstep(.44, .5, e)) : 1.; }
float shadow(vec3 w, vec3 n) { return min(shadowWide(w, n), shadowNear(w, n)); }
vec3 around(vec3 n) { return mix(downCol, upCol, n.y * .5 + .5) + ember * max(0., .35 - n.y * .65); }
vec3 air(vec3 c, vec3 w) { vec3 v = w - eye; float d = length(v), f = (1. - exp(-max(0., d - fogA * .25) / fogB * 1.7)) * fogMost; return mix(c, haze(v), f); }
vec3 film(vec3 c) { c *= gain; vec3 x = max(c - .62, 0.); return srgb(min(c, .62) + .38 * (1. - exp(-x / .38))); }
`;
export const HARD = `vec4 hard(sampler2D m, vec2 t) { vec2 S = vec2(textureSize(m, 0)), p = t * S, a = dFdx(p), b = dFdy(p), w = max(abs(a) + abs(b), vec2(1e-5)), s = floor(p + .5); vec2 q = max(w.x, w.y) < 1. ? s + clamp((p - s) / w, -.5, .5) : p; return textureGrad(m, q / S, a / S, b / S); }`;
