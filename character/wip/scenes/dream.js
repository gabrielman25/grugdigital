/* Dream: an otherworldly place (December 2026, the owner's ask: something ethereal, in the spirit of the old console-RPG
   battle and character-setup backgrounds, then "a 3D scene to go through", on floating platforms). All drawn here,
   nothing borrowed:
   - the sky is the psychedelic part: two layers of a simple pattern (stripes, rings, diamonds, checks, ripples) wrapped
     round the sky, slid sideways by a sine per scanline and up and down by another, their colours cycling through a
     palette, one seen through the other;
   - she stands on a floating island (a glowing-rimmed top over a crystal underside), and more islands drift and bob all
     round at every height, some with crystals, glowing orbs, rings and arches on them; stepping stones lead away;
   - soft motes rise everywhere, a glow breathes behind her.
   Every pick rolls a new dream (seed): pattern, palette, speeds, wobble and the islands.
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
        vec2 uv = vec2(u * 3.0, v);
        float line = floor(gl_FragCoord.y / 2.0);
        float shA = wA.x * sin(uv.y * wA.y + t * wA.z) * (interlace > 0.5 && mod(line, 2.0) < 1.0 ? -1.0 : 1.0);
        float shB = wB.x * sin(uv.y * wB.y - t * wB.z);
        vec2 pa = (uv + vec2(shA, vA.x * sin(uv.y * 9.0 + t * vA.y)) + drift.xy * t) * scA;
        vec2 pb = (uv + vec2(shB, 0.0) + drift.zw * t) * scB;
        vec3 col = mix(ramp(pat(patA, pa) * 0.5 + t * cyc), ramp(pat(patB, pb) * 0.5 - t * cyc * 0.7 + 0.5), mixB);
        col = mix(col, mix(pal[0], pal[1], 0.35), 0.3 + 0.25 * smoothstep(0.2, -0.6, d.y));   // softer, and darker below the islands
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(180, 48, 32), skyMat); sky.frustumCulled = false; sky.renderOrder = -10; group.add(sky);

  // ---- shared looks ----
  const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const steps = (() => { const d = new Uint8Array([90, 170, 255]); const t = new THREE.DataTexture(d, 3, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
  const toon = (c, emissive = 0) => new THREE.MeshToonMaterial({ color: c, gradientMap: steps, emissive: c, emissiveIntensity: emissive });
  const topMat = toon(pal[2].clone().lerp(pal[1], 0.3)), rockMat = toon(pal[1].clone().lerp(pal[0], 0.45), 0.08), rimMat = new THREE.MeshBasicMaterial({ color: pal[4] });
  const crystalMat = toon(pal[3], 0.35), orbMat = new THREE.MeshBasicMaterial({ color: pal[4] });
  const bob = [];   // things that drift: [object, base y, amount, speed, phase, spin]

  // an island: a flat top with a glowing rim over a crystal underside (a few stacked cones, turned to look rough)
  function island(x, y, z, rad, main) {
    const g = new THREE.Group(); g.position.set(x, y, z);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad * 0.96, 0.35, 40), topMat); top.position.y = -0.175; top.receiveShadow = true; top.castShadow = !main; g.add(top);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.05, 6, 64), rimMat); rim.rotation.x = Math.PI / 2; g.add(rim);
    const n = 3 + Math.floor(r() * 3);
    for (let i = 0; i < n; i++) { const cr = rad * (1 - i / (n + 0.5)), h = rad * rr(0.5, 1.0);
      const c = new THREE.Mesh(new THREE.ConeGeometry(cr, h, 7 + Math.floor(r() * 4)), rockMat); c.rotation.x = Math.PI; c.rotation.y = r() * 6;
      c.position.set((r() - 0.5) * rad * 0.2, -0.35 - h / 2 - i * rad * 0.25, (r() - 0.5) * rad * 0.2); g.add(c); }
    group.add(g); return g;
  }
  // her island: wide, flat and clear in the middle
  island(0, 0, 0, 4.2, true);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(1.8, 48), new THREE.MeshBasicMaterial({ map: glowTex, color: pal[3], transparent: true, opacity: 0.5, depthWrite: false }));
  disc.rotation.x = -Math.PI / 2; disc.position.y = 0.004; group.add(disc);
  const aura = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: pal[3], transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending }));
  aura.scale.set(2.6, 3.4, 1); aura.position.set(0, 1.0, -0.6); group.add(aura);

  // the other islands, all round and at every height, with things on them
  const deco = (g, rad) => {
    const k = r();
    if (k < 0.35) for (let i = 0, n = 2 + Math.floor(r() * 4); i < n; i++) {   // crystals
      const h = rr(0.6, 2.2) * Math.min(1.5, rad / 2), c = new THREE.Mesh(new THREE.OctahedronGeometry(h * 0.35, 0), crystalMat);
      c.scale.set(1, 2.2, 1); const a = r() * 6.28, d = r() * rad * 0.6; c.position.set(Math.cos(a) * d, h * 0.7, Math.sin(a) * d); c.rotation.set((r() - 0.5) * 0.5, r() * 3, (r() - 0.5) * 0.5); g.add(c); }
    else if (k < 0.55) { const o = new THREE.Mesh(new THREE.SphereGeometry(rr(0.3, 0.7), 20, 14), orbMat); o.position.y = rr(1.2, 2.4); g.add(o);   // a glowing orb hovering over it
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: pal[3], transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending })); halo.scale.setScalar(3); halo.position.copy(o.position); g.add(halo);
      bob.push([o, o.position.y, 0.25, rr(0.6, 1.2), r() * 6, 0]); }
    else if (k < 0.75) { const ring = new THREE.Mesh(new THREE.TorusGeometry(rr(0.9, 1.6), 0.08, 8, 48), rimMat); ring.position.y = rr(1.6, 2.6); ring.rotation.y = r() * 3; g.add(ring);   // a standing ring
      bob.push([ring, ring.position.y, 0.15, rr(0.4, 0.8), r() * 6, rr(0.2, 0.6)]); }
    else { const w = rad * 0.7, h = rad * 0.9, side = new THREE.BoxGeometry(0.35, h, 0.35);   // an arch
      for (const sx of [-1, 1]) { const p = new THREE.Mesh(side, topMat); p.position.set(sx * w / 2, h / 2, 0); p.castShadow = true; g.add(p); }
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(w + 0.35, 0.35, 0.35), topMat); lintel.position.y = h; g.add(lintel); g.rotation.y = r() * 3; }
  };
  const N = 16;
  for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2 + rr(-0.15, 0.15), d = rr(14, 60), y = rr(-10, 20), rad = rr(1.2, 5);
    const g = island(Math.cos(a) * d, y, Math.sin(a) * d, rad, false); deco(g, rad);
    bob.push([g, y, rr(0.3, 1.2), rr(0.15, 0.4), r() * 6, rr(-0.05, 0.05)]);
  }
  // stepping stones leading away from her island, rising a little
  const dir = r() * Math.PI * 2;
  for (let i = 0; i < 6; i++) { const d = 6.2 + i * 2.1, g = island(Math.cos(dir) * d, 0.25 * i, Math.sin(dir) * d, rr(0.7, 1.0), false);
    bob.push([g, 0.25 * i, 0.12, rr(0.5, 0.9), i * 0.9, 0]); }

  // ---- motes: soft points rising slowly everywhere, thicker near her ----
  const M = 420, pos = new Float32Array(M * 3), seeds = new Float32Array(M);
  for (let i = 0; i < M; i++) { const a = r() * Math.PI * 2, d = i < 160 ? 0.8 + r() * 5 : 6 + r() * 50; pos[i * 3] = Math.cos(a) * d; pos[i * 3 + 1] = rr(-6, i < 160 ? 4 : 22); pos[i * 3 + 2] = Math.sin(a) * d; seeds[i] = r() * 100; }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const motes = new THREE.Points(pg, new THREE.PointsMaterial({ map: glowTex, color: pal[4], size: 0.12, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, fog: false }));
  motes.frustumCulled = false; group.add(motes);
  const base = pos.slice();

  const fog = new THREE.FogExp2(pal[0].clone().lerp(pal[1], 0.4), 0.011);
  return {
    group, background: null, fog,
    light: { sun: { color: '#' + pal[4].getHexString(), intensity: 2.4, dir: [2, 4, 3] }, hemi: { sky: '#' + pal[4].getHexString(), ground: '#' + pal[1].getHexString(), intensity: 1.2 }, shadow: 6 },
    play: { r: 3.8 },
    update(dt, t) {
      U.t.value = t;
      for (const [o, y, amt, sp, ph, spin] of bob) { o.position.y = y + Math.sin(t * sp + ph) * amt; if (spin) o.rotation.y += spin * dt; }
      for (let i = 0; i < M; i++) { const k = seeds[i], lo = -6, span = i < 160 ? 10 : 28; let y = base[i * 3 + 1] - lo + t * (0.15 + (k % 1) * 0.2); y = lo + (y % span);
        pos[i * 3] = base[i * 3] + Math.sin(t * 0.6 + k) * 0.2; pos[i * 3 + 1] = y; pos[i * 3 + 2] = base[i * 3 + 2] + Math.cos(t * 0.5 + k) * 0.2; }
      pg.attributes.position.needsUpdate = true;
      const br = 0.5 + 0.5 * Math.sin(t * 0.9);
      aura.material.opacity = 0.2 + 0.18 * br; aura.scale.set(2.4 + 0.4 * br, 3.2 + 0.4 * br, 1);
      disc.material.opacity = 0.35 + 0.25 * br;
    },
    dispose() { group.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); steps.dispose(); },
  };
}
