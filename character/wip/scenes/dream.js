/* Dream: a surreal, ever-moving backdrop (December 2026, the owner's ask: something ethereal, in the spirit of the
   old console-RPG battle and character-setup backgrounds). All drawn in a shader, nothing borrowed: two layers of a
   simple pattern (stripes, rings, diamonds, checks, ripples) slid sideways by a sine per scanline and up and down by
   another, their colours cycling through a palette, one layer seen through the other. Soft motes drift up round her,
   a glow breathes behind her, and she stands on a faint glowing disc. Every pick rolls a new dream (seed): pattern,
   palette, speeds and wobble.
   Same contract as the other scenes: build(THREE, { renderer, seed }) -> { group, background, light, play, update, dispose }. */
export function build(THREE, opts = {}) {
  let s = (opts.seed ?? (Math.random() * 2 ** 31)) >>> 0;
  const r = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296, pick = a => a[Math.floor(r() * a.length)];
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
  const U = {
    t: { value: 0 }, res: { value: new THREE.Vector2(1, 1) },
    pal: { value: pal }, patA: { value: Math.floor(r() * 5) }, patB: { value: Math.floor(r() * 5) },
    scA: { value: 6 + r() * 10 }, scB: { value: 3 + r() * 7 },
    wA: { value: new THREE.Vector3(0.02 + r() * 0.06, 6 + r() * 18, 0.4 + r() * 1.2) },   // sideways wobble: amount, waves up the screen, speed
    wB: { value: new THREE.Vector3(0.01 + r() * 0.05, 3 + r() * 12, 0.3 + r() * 1.0) },
    vA: { value: new THREE.Vector2(r() * 0.04, 0.2 + r() * 0.8) },                       // up-and-down squash: amount, speed
    drift: { value: new THREE.Vector4((r() - 0.5) * 0.06, (r() - 0.5) * 0.06, (r() - 0.5) * 0.04, (r() - 0.5) * 0.04) },
    cyc: { value: 0.05 + r() * 0.12 }, interlace: { value: r() < 0.5 ? 1 : 0 }, mixB: { value: 0.35 + r() * 0.3 },
  };
  const bgMat = new THREE.ShaderMaterial({
    uniforms: U, depthWrite: false, depthTest: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }',
    fragmentShader: `
      precision highp float; varying vec2 vUv;
      uniform float t, scA, scB, cyc, interlace, mixB; uniform int patA, patB; uniform vec3 wA, wB; uniform vec2 vA, res; uniform vec4 drift; uniform vec3 pal[5];
      float pat(int k, vec2 p){
        if (k == 0) return fract(p.y);                                   // stripes
        if (k == 1) return fract(length(p - 0.5 * vec2(scA)) * 0.5);    // rings
        if (k == 2) return fract(abs(fract(p.x) - 0.5) + abs(fract(p.y) - 0.5) + p.y * 0.25);   // diamonds
        if (k == 3) return mod(floor(p.x) + floor(p.y), 2.0) * 0.5 + fract(p.x + p.y) * 0.5;      // soft checks
        return fract(sin(p.x * 1.3) + cos(p.y * 1.1) + p.y * 0.2);       // ripples
      }
      vec3 ramp(float v){ v = fract(v) * 4.0; int i = int(floor(v)); float f = smoothstep(0.0, 1.0, fract(v));
        vec3 a = pal[0], b = pal[1];
        if (i == 1){ a = pal[1]; b = pal[2]; } else if (i == 2){ a = pal[2]; b = pal[3]; } else if (i == 3){ a = pal[3]; b = pal[0]; }
        return mix(a, b, f); }
      void main(){
        vec2 uv = vUv; float asp = res.x / max(1.0, res.y); vec2 q = vec2((uv.x - 0.5) * asp, uv.y - 0.5);
        float line = floor(uv.y * res.y / 2.0);
        float shA = wA.x * sin(uv.y * wA.y + t * wA.z) * (interlace > 0.5 && mod(line, 2.0) < 1.0 ? -1.0 : 1.0);
        float shB = wB.x * sin(uv.y * wB.y - t * wB.z);
        vec2 pa = (q + vec2(shA, vA.x * sin(uv.y * 9.0 + t * vA.y)) + drift.xy * t) * scA;
        vec2 pb = (q + vec2(shB, 0.0) + drift.zw * t) * scB;
        float a = pat(patA, pa), b = pat(patB, pb);
        vec3 col = mix(ramp(a * 0.5 + t * cyc), ramp(b * 0.5 - t * cyc * 0.7 + 0.5), mixB);
        float v = 1.0 - smoothstep(0.35, 0.95, length(q * vec2(0.8, 1.0)));     // a soft dark edge, bright round her
        col = mix(pal[0] * 0.6, col, 0.45 + 0.55 * v);
        col = mix(col, mix(pal[0], pal[1], 0.35), 0.32);                  // softened: a dream, not a strobe
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bgMat); bg.frustumCulled = false; bg.renderOrder = -10;
  const group = new THREE.Group(); group.add(bg);

  // the glowing disc she stands on, and the glow that breathes behind her
  const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const disc = new THREE.Mesh(new THREE.CircleGeometry(1.6, 64), new THREE.MeshBasicMaterial({ map: glowTex, color: pal[2], transparent: true, opacity: 0.55, depthWrite: false }));
  disc.rotation.x = -Math.PI / 2; disc.position.y = 0.002; group.add(disc);
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.25, 1.3, 96), new THREE.MeshBasicMaterial({ color: pal[4], transparent: true, opacity: 0.5, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.003; group.add(ring);
  // the floor itself: an invisible catcher of her shadow, so she isn't floating
  const shadowFloor = new THREE.Mesh(new THREE.CircleGeometry(3, 48), new THREE.ShadowMaterial({ opacity: 0.28 }));
  shadowFloor.rotation.x = -Math.PI / 2; shadowFloor.receiveShadow = true; group.add(shadowFloor);
  const aura = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: pal[3], transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending }));
  aura.scale.set(2.4, 3.2, 1); aura.position.set(0, 1.0, -0.45); group.add(aura);

  // motes: soft points rising slowly round her, each with its own sway
  const N = 160, pos = new Float32Array(N * 3), seeds = new Float32Array(N);
  for (let i = 0; i < N; i++) { const a = r() * Math.PI * 2, d = 0.6 + r() * 3.2; pos[i * 3] = Math.cos(a) * d; pos[i * 3 + 1] = r() * 3.2; pos[i * 3 + 2] = Math.sin(a) * d - 0.6; seeds[i] = r() * 100; }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const motes = new THREE.Points(pg, new THREE.PointsMaterial({ map: glowTex, color: pal[4], size: 0.07, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true }));
  motes.frustumCulled = false; group.add(motes);
  const base = pos.slice();

  const renderer = opts.renderer, sz = new THREE.Vector2();
  return {
    group, background: null, fog: null,
    light: { sun: { color: '#ffffff', intensity: 2.2, dir: [2, 4, 3] }, hemi: { sky: '#' + pal[4].getHexString(), ground: '#' + pal[1].getHexString(), intensity: 1.15 }, shadow: 3 },
    play: { r: 1.25 },
    update(dt, t) {
      U.t.value = t; if (renderer) { renderer.getDrawingBufferSize(sz); U.res.value.copy(sz); }
      for (let i = 0; i < N; i++) { const k = seeds[i]; let y = base[i * 3 + 1] + t * (0.12 + (k % 1) * 0.15); y %= 3.4;
        pos[i * 3] = base[i * 3] + Math.sin(t * 0.6 + k) * 0.12; pos[i * 3 + 1] = y; pos[i * 3 + 2] = base[i * 3 + 2] + Math.cos(t * 0.5 + k) * 0.12; }
      pg.attributes.position.needsUpdate = true;
      const br = 0.5 + 0.5 * Math.sin(t * 0.9);
      aura.material.opacity = 0.22 + 0.2 * br; aura.scale.set(2.2 + 0.4 * br, 3.0 + 0.4 * br, 1);
      ring.scale.setScalar(1 + 0.04 * Math.sin(t * 1.3)); ring.material.opacity = 0.3 + 0.25 * br;
      motes.material.opacity = 0.55 + 0.3 * Math.sin(t * 0.7);
    },
    dispose() { group.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); },
  };
}
