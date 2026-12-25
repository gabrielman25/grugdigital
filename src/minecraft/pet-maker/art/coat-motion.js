/* coat-motion.js: makes an animal's picture move in a plain Minecraft resource pack, and plays the same movement in a browser. Grug Digital.
   One file, no page, no other scripts. In a browser it is window.CoatMotion; in Node, require('./coat-motion.js'). ANIMATION.md beside this file explains it.

   How it works: the picture stays an ordinary picture that looks finished standing still. Three things are hidden in it:
     1. the first pixel (0,0), which no animal shows, says "this one moves" and where the block of colors is
     2. a block of 9 x 7 pixels in a corner no box uses holds up to seven tracks, one in each row: eight colors, then how long a round takes and how much it glows
     3. the two lowest bits of red, green and blue of a painted pixel say which track moves it (1 to 7, 0 for none) and where in the round it starts (0 to 7).
        That shifts a color by 3 out of 255 at most
   The pack's small shader reads them. A picture without the mark goes through it exactly as in the plain game. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.CoatMotion = make(); })(typeof globalThis !== 'undefined' ? globalThis : this, function () {
'use strict';
var MARK = [71, 82], CHECK = 107, COLS = 9, ROWS = 7, DAY = 1200;   // DAY: the game's shader clock goes round in 1200 seconds
/* When the eyes shut within a round of 16 seconds, and how long: uneven, once twice in a row. Never at 0, so a picture where nothing moves has open eyes */
var BLINKS = [[3.1, 0.2], [8.0, 0.18], [8.45, 0.18], [12.9, 0.22]], BLINK_SEC = 16;

function hex(h) { if (typeof h !== 'string') return h; var n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }
/* the nearest value whose two lowest bits are b */
function low(v, b) { var w = (v & ~3) | b; if (w - v > 2 && w >= 4) w -= 4; else if (v - w > 2 && w <= 251) w += 4; return w; }
/* Hide the movement in a picture. t: { width, height, data: RGBA }, changed in place.
   code: one number for each pixel, track * 8 + start, 0 for a pixel that stays still.
   tracks: up to seven { keys: [eight '#hex' or [r,g,b]], sec: seconds a round takes, glow: 0 to 1, blink: true }.
     A pixel is painted as it looks at the start, and moves by the difference between the keys, so its own light and shadow stay.
     blink: keys[start] is what the pixel shows while the eyes are shut. Its sec is about 16; give each design its own (13 to 20), so that a herd doesn't blink all at once.
   at: the block's left upper corner, in pixels of this picture. The 63 pixels there must be unused. [55, 0] times the scale is free on horses, foals, wolves and cats */
function pack(t, code, tracks, at) {
  var W = t.width, d = t.data, i, k, n, sec; if (at[0] + COLS > W || at[1] + ROWS > t.height || at[0] > 255 || at[1] > 255) throw new Error('no room for the colors');
  for (i = 0; i < W * t.height; i++) if (d[i * 4 + 3]) { k = code[i] || 0; for (n = 0; n < 3; n++) d[i * 4 + n] = low(d[i * 4 + n], k >> n * 2 & 3); }
  function put(x, y, r, g, b, a) { var j = ((at[1] + y) * W + at[0] + x) * 4; d[j] = r; d[j + 1] = g; d[j + 2] = b; d[j + 3] = a; }
  for (i = 0; i < ROWS; i++) { var T = tracks[i]; for (k = 0; k < 8; k++) { var c = T ? hex(T.keys[k]) : [0, 0, 0]; put(k, i, c[0], c[1], c[2], 255); } sec = T ? T.sec || BLINK_SEC : DAY; n = Math.max(1, Math.round(DAY / sec)); put(8, i, n >> 8, n & 255, T ? T.blink ? 255 : Math.min(254, Math.round((T.glow || 0) * 254)) : 0, CHECK); }
  d[0] = MARK[0]; d[1] = MARK[1]; d[2] = at[0]; d[3] = at[1]; return t;
}
/* What the shader sees: null for a picture that doesn't move, else its moving pixels and tracks */
function read(t) {
  var W = t.width, d = t.data, x = d[2], y = d[3], list = [], T = [], i, k; if (d[0] !== MARK[0] || d[1] !== MARK[1] || x + COLS > W || y + ROWS > t.height) return null;
  function at(a, b) { var j = ((y + b) * W + x + a) * 4; return [d[j], d[j + 1], d[j + 2], d[j + 3]]; }
  for (i = 0; i < ROWS; i++) { var p = at(8, i), K = []; if (p[3] !== CHECK) return null; for (k = 0; k < 8; k++) K.push(at(k, i)); T.push({ keys: K, rounds: p[0] * 256 + p[1], glow: p[2] === 255 ? 0 : p[2] / 254, blink: p[2] === 255 }); }
  for (i = 1; i < W * t.height; i++) { if (d[i * 4 + 3] < 26) continue; k = (d[i * 4] & 3) | (d[i * 4 + 1] & 3) << 2 | (d[i * 4 + 2] & 3) << 4; if (k >= 8) list.push([i * 4, (k >> 3) - 1, k & 7]); }
  return { list: list, tracks: T };
}
function shut(sec) { for (var i = 0; i < BLINKS.length; i++) if (sec >= BLINKS[i][0] && sec < BLINKS[i][0] + BLINKS[i][1]) return true; return false; }
/* The picture at a moment, as the shader shows it. still: the packed picture. plan: read(still), kept by the caller. out: a picture to fill, or a new one. from: only these tracks */
function play(still, sec, plan, out) {
  if (plan === undefined) plan = read(still); if (!out) out = { width: still.width, height: still.height, kind: still.kind, data: new Uint8ClampedArray(still.data) }; if (!plan) return out;
  var S = still.data, D = out.data, f = plan.tracks.map(function (T) { var r = sec / DAY * T.rounds; return (r - Math.floor(r)); }), closed = plan.tracks.map(function (T, i) { return T.blink && shut(f[i] * BLINK_SEC); });
  for (var i = 0; i < plan.list.length; i++) {
    var q = plan.list[i], j = q[0], T = plan.tracks[q[1]], n;
    if (T.blink) { for (n = 0; n < 3; n++) D[j + n] = closed[q[1]] ? T.keys[q[2]][n] : S[j + n]; continue; }
    var p = q[2] + f[q[1]] * 8, a = Math.floor(p), w = p - a, A = T.keys[a % 8], B = T.keys[(a + 1) % 8], O = T.keys[q[2]]; w = w * w * (3 - 2 * w);
    for (n = 0; n < 3; n++) D[j + n] = S[j + n] + A[n] + (B[n] - A[n]) * w - O[n];
  }
  return out;
}

/* ===== The shader =====
   Every version draws its animals with one fragment shader. Ours does the same sums as the game's in the same order, with one step added, so the other animals, players
   and armor come out the same to the last bit (tools/shader-check.py compares them). The step is only there for the kind of drawing that animals use. */
var STEP_GLSL = [
  'int coatByte(float v) { return int(v * 255.0 + 0.5); }',
  'vec4 coatKey(ivec2 row, int n) { return texelFetch(Sampler0, row + ivec2(n, 0), 0); }',
  '// moves one pixel of a marked picture. Gives back how much it glows; -1 leaves everything as it is',
  'float coatMove(inout vec4 color, float clock) {',
  '    ivec4 mark = ivec4(texelFetch(Sampler0, ivec2(0), 0) * 255.0 + 0.5);',
  '    if (mark.r != 71 || mark.g != 82) return -1.0;',
  '    ivec2 row = mark.ba, size = textureSize(Sampler0, 0);',
  '    if (row.x + 9 > size.x || row.y + 7 > size.y || coatByte(coatKey(row, 8).a) != 107) return -1.0;',
  '    int code = (coatByte(color.r) & 3) | (coatByte(color.g) & 3) << 2 | (coatByte(color.b) & 3) << 4;',
  '    if (code < 8) return -1.0;',
  '    int start = code & 7;',
  '    row.y += (code >> 3) - 1;',
  '    vec4 pace = coatKey(row, 8);',
  '    if (coatByte(pace.a) != 107) return -1.0;',
  '    float turn = fract(clock * float(coatByte(pace.r) * 256 + coatByte(pace.g)));',
  '    if (coatByte(pace.b) == 255) {',
  '        float s = turn * ' + BLINK_SEC.toFixed(1) + ';',
  '        if (' + BLINKS.map(function (b) { return '(s >= ' + b[0].toFixed(2) + ' && s < ' + (b[0] + b[1]).toFixed(2) + ')'; }).join(' || ') + ') color.rgb = coatKey(row, start).rgb;',
  '        return -1.0;',
  '    }',
  '    float p = float(start) + turn * 8.0;',
  '    int a = int(p);',
  '    vec3 now = mix(coatKey(row, a % 8).rgb, coatKey(row, (a + 1) % 8).rgb, smoothstep(0.0, 1.0, p - float(a)));',
  '    color.rgb = clamp(color.rgb + now - coatKey(row, start).rgb, 0.0, 1.0);',
  '    return pace.b;',
  '}'
].join('\n');
function shader(v) {   // v: which generation of the game's drawing, 1 to 7
  var L = [], add = function () { for (var i = 0; i < arguments.length; i++) if (arguments[i] !== '' && arguments[i] != null) L.push(arguments[i]); }, on = v <= 2 ? null : v === 3 ? '#ifdef COAT_MOTION' : '#if defined(ALPHA_CUTOUT) && !defined(EMISSIVE) && !defined(DISSOLVE)' + (v >= 7 ? ' && !defined(OIT)' : ''), io = v >= 7, inc = v >= 7 ? '#include' : '#moj_import', loc = function (n) { return io ? 'layout(location = ' + n + ') ' : ''; }, block = v >= 5;
  add(v >= 5.5 ? '#version 330' : '#version 150', io ? '#extension GL_ARB_separate_shader_objects : require' : '', '// Grug Digital: draws animals as the game does, and moves the coats that carry a mark', '');
  add(inc + (v <= 2 ? ' <fog.glsl>' : ' <minecraft:fog.glsl>')); if (block) add(inc + ' <minecraft:dynamictransforms.glsl>'); if (v >= 7) add(inc + ' <minecraft:oit.glsl>');
  if (block) add(v >= 7 ? on.replace(/^#if /, '#if defined(GLINT) || (') + ')' : on, inc + ' <minecraft:globals.glsl>', '#endif');
  add('uniform sampler2D Sampler0;'); if (v >= 6) add('#ifdef DISSOLVE', 'uniform sampler2D DissolveMaskSampler;', '#endif'); if (v >= 7) add('#ifdef GLINT', 'uniform sampler2D GlintSampler;', '#endif');
  if (!block) add('uniform vec4 ColorModulator;', 'uniform float FogStart;', 'uniform float FogEnd;', 'uniform vec4 FogColor;', on, 'uniform float GameTime;', on && '#endif');
  if (block) add(loc(0) + 'in float sphericalVertexDistance;', loc(1) + 'in float cylindricalVertexDistance;'); else add('in float vertexDistance;');
  if (v >= 5.5) add('#ifdef PER_FACE_LIGHTING', loc(2) + 'in vec4 vertexPerFaceColorBack;', loc(3) + 'in vec4 vertexPerFaceColorFront;', '#else', loc(2) + 'in vec4 vertexColor;', '#endif'); else add('in vec4 vertexColor;');
  add(v >= 6 ? '#ifndef EMISSIVE' : '', loc(4) + 'in vec4 lightMapColor;', v >= 6 ? '#endif' : '', v >= 6 ? '#ifndef NO_OVERLAY' : '', loc(5) + 'in vec4 overlayColor;', v >= 6 ? '#endif' : '', loc(6) + 'in vec2 texCoord0;'); if (v === 1) add('in vec4 normal;'); if (v >= 7) add('#ifdef GLINT', loc(7) + 'in vec2 texCoordGlint;', '#endif', '#ifndef OIT_ALPHA_ONLY');
  add(loc(0) + 'out vec4 fragColor;', v >= 7 ? '#endif' : '', on, STEP_GLSL, on && '#endif', 'void main() {', '    vec4 color = texture(Sampler0, texCoord0);');
  if (v >= 7) add('#ifdef OIT_ADDITIVE', '    color.a = min(0.99, color.a);', '#endif');
  add(v >= 3 ? '#ifdef ALPHA_CUTOUT' : '', '    if (color.a < ' + (v >= 3 ? 'ALPHA_CUTOUT' : '0.1') + ') discard;', v >= 3 ? '#endif' : '');
  add(on, '    float glow = coatMove(color, GameTime);', on && '#endif');
  if (v >= 5.5) add('#ifdef PER_FACE_LIGHTING', '    vec4 shade = gl_FrontFacing ? vertexPerFaceColorFront : vertexPerFaceColorBack;', '#else', '    vec4 shade = vertexColor;', '#endif'); else add('    vec4 shade = vertexColor;');
  if (v >= 6) add('#ifdef DISSOLVE', '    if (shade.a < texture(DissolveMaskSampler, texCoord0).a) discard;', '    shade.a = 1.0;', '#endif');
  add('    color *= shade * ColorModulator;'); if (v >= 7) add('#ifdef GLINT', '    color.a = max(color.a, GlintAlpha);', '#endif', '#ifdef OIT_ALPHA_ONLY', '    executeAlphaOnlyPhase(gl_FragCoord.z, color.a);', '#else');
  add(v >= 3 ? '#ifndef NO_OVERLAY' : '', '    color.rgb = mix(overlayColor.rgb, color.rgb, overlayColor.a);', v >= 3 ? '#endif' : '', v >= 3 ? '#ifndef EMISSIVE' : '');
  add(on, '    color *= glow > 0.0 ? mix(lightMapColor, vec4(1.0), glow) : lightMapColor;', on && '#else', on && '    color *= lightMapColor;', on && '#endif', v >= 3 ? '#endif' : '');
  if (v >= 7) add('#ifdef GLINT', '    vec4 glint = GlintAlpha * texture(GlintSampler, texCoordGlint);', '    color.rgb += glint.rgb * glint.rgb;', '#endif');
  var fog = function (c) { return block ? 'apply_fog(color, sphericalVertexDistance, cylindricalVertexDistance, FogEnvironmentalStart, FogEnvironmentalEnd, FogRenderDistanceStart, FogRenderDistanceEnd, ' + c + ')' : 'linear_fog(color, vertexDistance, FogStart, FogEnd, FogColor)'; };
  if (v === 7) add('#ifdef OIT_ACCUMULATE', '    color = sampleColorForAccumulation(color);', '    fragColor = ' + fog('vec4(FogColor.rgb * color.a, FogColor.a)') + ';', '#else', '    fragColor = ' + fog('FogColor') + ';', '#endif'); else add('    fragColor = ' + fog('FogColor') + ';');
  if (v === 8) add('#ifdef OIT_ACCUMULATE', '    fragColor = sampleColorForAccumulation(fragColor);', '#endif');
  if (v >= 7) add('#endif'); add('}', ''); return L.join('\n');
}
/* the list of what a program needs, for the versions up to 1.21.4. Ours adds the clock */
function program(v) {
  var I = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], u = function (name, type, count, values) { return { name: name, type: type, count: count, values: values }; }, me = v >= 3 ? 'minecraft:core/entity' : 'rendertype_entity_cutout_no_cull', o = {};
  if (v <= 2 && v !== 2.5) o.blend = { func: 'add', srcrgb: 'srcalpha', dstrgb: '1-srcalpha' }; o.vertex = me; o.fragment = me; if (v === 1) o.attributes = ['Position', 'Color', 'UV0', 'UV1', 'UV2', 'Normal']; if (v >= 3) o.defines = { values: { ALPHA_CUTOUT: '0.1' }, flags: ['COAT_MOTION'] };
  o.samplers = [{ name: 'Sampler0' }, { name: 'Sampler1' }, { name: 'Sampler2' }];
  o.uniforms = [u('ModelViewMat', 'matrix4x4', 16, I), u('ProjMat', 'matrix4x4', 16, I)].concat(v === 1 ? [u('IViewRotMat', 'matrix3x3', 9, [1, 0, 0, 0, 1, 0, 0, 0, 1])] : [], [u('ColorModulator', 'float', 4, [1, 1, 1, 1]), u('Light0_Direction', 'float', 3, [0, 0, 0]), u('Light1_Direction', 'float', 3, [0, 0, 0]), u('FogStart', 'float', 1, [0]), u('FogEnd', 'float', 1, [1]), u('FogColor', 'float', 4, [0, 0, 0, 0]), u('FogShape', 'int', 1, [0]), u('GameTime', 'float', 1, [0])]);
  return JSON.stringify(o, null, 2) + '\n';
}
/* first and last resource pack format, folder ('' is the pack itself), generation of the fragment shader, whether there is a program file */
var RANGES = [
  { from: 15, to: 31, dir: '', fsh: 1, json: 1, java: '1.20 to 1.20.4' }, { from: 32, to: 33, dir: 'motion_32', fsh: 2, json: 2, java: '1.20.5 and 1.20.6' }, { from: 34, to: 41, dir: 'motion_34', fsh: 2, json: 2.5, java: '1.21 and 1.21.1' }, { from: 42, to: 54, dir: 'motion_42', fsh: 3, json: 3, java: '1.21.2 to 1.21.4' },
  /* 1.21.5 (55 to 62) is left out on purpose: that version's clock is reported broken (MC-297955), so its coats stay still */
  { from: 63, to: 68, dir: 'motion_63', fsh: 5, java: '1.21.6 to 1.21.8' }, { from: 69, to: 83, dir: 'motion_69', fsh: 5.5, java: '1.21.9 to 1.21.11' }, { from: 84, to: 96, dir: 'motion_84', fsh: 6, java: '26.1 and 26.2' }, { from: 97, to: 103, dir: 'motion_97', fsh: 7, java: '26.3' }, { from: 104, to: 104, dir: 'motion_104', fsh: 8, java: '26.4 and 26.4.1' }];
/* The pack's files: { path: text }, and the entries for overlays in pack.mcmeta. The same for any number of animals, so a pack needs them once */
function files() {
  var F = {}, over = [], core = 'assets/minecraft/shaders/core/';
  RANGES.forEach(function (R) { var d = R.dir ? R.dir + '/' : ''; F[d + core + (R.fsh <= 2 ? 'rendertype_entity_cutout_no_cull' : 'entity') + '.fsh'] = shader(R.fsh); if (R.json) F[d + core + 'rendertype_entity_cutout_no_cull.json'] = program(R.json); if (R.dir) over.push({ directory: R.dir, formats: [R.from, R.to], min_format: R.from, max_format: R.to }); });
  return { files: F, overlays: over };
}
return { version: '1.0.0', pack: pack, read: read, play: play, files: files, shader: shader, RANGES: RANGES, BLINK_SEC: BLINK_SEC, BLINKS: BLINKS, shut: shut };
});
