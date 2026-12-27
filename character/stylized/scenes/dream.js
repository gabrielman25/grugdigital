/* Dream: an otherworldly place (December 2026, the owner's ask: something ethereal, in the spirit of the old console-RPG
   battle and character-setup backgrounds, then "a 3D scene to go through", on floating platforms). All drawn here,
   nothing borrowed:
   - the sky is the psychedelic part: two layers of a simple pattern (stripes, rings, diamonds, checks, ripples) wrapped
     round the sky, slid sideways by a sine per scanline and up and down by another, their colours cycling through a
     palette, one seen through the other;
   - she stands on one cube floating in it (the owner's call: few polygons, so it can be the default backdrop).
   Every pick rolls a new dream (seed): pattern, palette, speeds and wobble.
   Same contract as the other scenes: build(THREE, { renderer, seed }) -> { group, background, fog, light, play, update, dispose }. */
export function build(THREE, opts = {}) {
  let s = (opts.seed ?? (Math.random() * 2 ** 31)) >>> 0;
  const r = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296, pick = a => a[Math.floor(r() * a.length)], rr = (a, b) => a + r() * (b - a);
  // palettes from the brand kit's hues (lime, yellow, orange, purple, green, teal, pink, blue) and their glows, deep to light
  const PALS = [
    ['#1a0b3d', '#6C00FF', '#B48CFF', '#FF8FC2', '#fff0f8'],   // purple dusk
    ['#071a3a', '#2F4BE0', '#8AA8FF', '#5FD38A', '#e8fff4'],   // blue and green sea
    ['#2a0a1e', '#EF5023', '#FF7A4F', '#FFD23F', '#fff6d6'],   // ember
    ['#0b2422', '#1FB5A6', '#7DE8D9', '#B48CFF', '#f3edff'],   // teal mist
    ['#26092e', '#FF8FC2', '#FFD23F', '#8AA8FF', '#ffffff'],   // candy
    ['#0d1f06', '#2C7D46', '#9BE564', '#FFD23F', '#fbffe8'],   // lime glade
  ];
  const pal = pick(PALS).map(h => new THREE.Color(h));
  const group = new THREE.Group();

  // ---- the sky: the pattern wrapped round a big sphere, seen from inside ----
  const U = {
    t: { value: 0 }, pal: { value: pal }, patA: { value: Math.floor(r() * 5) }, patB: { value: Math.floor(r() * 5) },
    scA: { value: 6 + r() * 10 }, scB: { value: 3 + r() * 7 },
    wA: { value: new THREE.Vector3(0.02 + r() * 0.06, 6 + r() * 18, 0.4 + r() * 1.2) },   // sideways wobble: amount, waves up the sky, speed
    wB: { value: new THREE.Vector3(0.01 + r() * 0.05, 3 + r() * 12, 0.3 + r() * 1.0) },
    vA: { value: new THREE.Vector2(r() * 0.04, 0.2 + r() * 0.8) },
    drift: { value: new THREE.Vector4((r() - 0.5) * 0.06, (r() - 0.5) * 0.06, (r() - 0.5) * 0.04, (r() - 0.5) * 0.04) },
    cyc: { value: 0.05 + r() * 0.12 }, interlace: { value: r() < 0.5 ? 1 : 0 }, mixB: { value: 0.35 + r() * 0.3 },
  };
  const skyMat = new THREE.ShaderMaterial({
    uniforms: U, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      precision highp float; varying vec3 vDir;
      uniform float t, scA, scB, cyc, interlace, mixB; uniform int patA, patB; uniform vec3 wA, wB; uniform vec2 vA; uniform vec4 drift; uniform vec3 pal[5];
      float pat(int k, vec2 p){
        if (k == 0) return fract(p.y);
        if (k == 1) return fract(length(p) * 0.5);
        if (k == 2) return fract(abs(fract(p.x) - 0.5) + abs(fract(p.y) - 0.5) + p.y * 0.25);
        if (k == 3) return mod(floor(p.x) + floor(p.y), 2.0) * 0.5 + fract(p.x + p.y) * 0.5;
        return fract(sin(p.x * 1.3) + cos(p.y * 1.1) + p.y * 0.2);
      }
      vec3 ramp(float v){ v = fract(v) * 4.0; int i = int(floor(v)); float f = smoothstep(0.0, 1.0, fract(v));
        vec3 a = pal[0], b = pal[1];
        if (i == 1){ a = pal[1]; b = pal[2]; } else if (i == 2){ a = pal[2]; b = pal[3]; } else if (i == 3){ a = pal[3]; b = pal[0]; }
        return mix(a, b, f); }
      void main(){
        vec3 d = normalize(vDir); float u = atan(d.x, d.z) / 6.2831853 + 0.5, v = d.y * 0.5 + 0.5;
        vec2 uv = vec2(u * 12.0, v * 4.0);   // about as many repeats across the view as a flat screen-sized pattern
        float line = floor(gl_FragCoord.y / 2.0);
        float shA = wA.x * sin(uv.y * wA.y + t * wA.z) * (interlace > 0.5 && mod(line, 2.0) < 1.0 ? -1.0 : 1.0);
        float shB = wB.x * sin(uv.y * wB.y - t * wB.z);
        vec2 pa = (uv + vec2(shA, vA.x * sin(uv.y * 9.0 + t * vA.y)) + drift.xy * t) * scA;
        vec2 pb = (uv + vec2(shB, 0.0) + drift.zw * t) * scB;
        vec3 col = mix(ramp(pat(patA, pa) * 0.5 + t * cyc), ramp(pat(patB, pb) * 0.5 - t * cyc * 0.7 + 0.5), mixB);
        col = mix(col, pal[0] * 0.55, 0.5 + 0.25 * smoothstep(0.2, -0.6, d.y));   // dark and soft, darker still below her
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(180, 48, 32), skyMat); sky.frustumCulled = false; sky.renderOrder = -10; group.add(sky);

  // ---- her platform: one cube floating in it, its top the floor (the owner's call: the sky does the work, and it stays light
  // enough to be the default backdrop) ----
  const steps = (() => { const d = new Uint8Array([90, 170, 255]); const t = new THREE.DataTexture(d, 3, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
  const SIZE = 6, cube = new THREE.Mesh(new THREE.BoxGeometry(SIZE, SIZE, SIZE), new THREE.MeshToonMaterial({ color: '#2b2a31', gradientMap: steps }));
  cube.position.y = -SIZE / 2; cube.receiveShadow = true; group.add(cube);
  const fog = null;
  return {
    group, background: null, fog,
    light: { sun: { color: '#' + pal[4].getHexString(), intensity: 2.4, dir: [2, 4, 3] }, hemi: { sky: '#' + pal[4].getHexString(), ground: '#' + pal[1].getHexString(), intensity: 1.2 }, shadow: 4 },
    play: { box: [-SIZE / 2 + 0.4, SIZE / 2 - 0.4, -SIZE / 2 + 0.4, SIZE / 2 - 0.4] },
    update(dt, t) { U.t.value = t; },
    dispose() { group.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); steps.dispose(); },
  };
}
