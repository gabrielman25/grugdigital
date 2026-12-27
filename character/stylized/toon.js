/* toon.js: the cartoony heads (toon/*.glb) beside her own ones (heads.js): Noelle's six and twenty more women from the same maker. Each file is loaded when it is picked.
   A head brings its own hair, ears, beard, face and skin color; faces, blinking, injuries, band-aids and scars are cartoony-look.js (Noelle's, unchanged).

   How the rest of the page takes it: hats.js, gear.js and head-wear.js know one head mesh whose last points are the hair. So what
   hangs on her is a stand-in like that ("Head": the skin and the beard, then the hair, drawn by nobody), and the real parts are its
   children. When one of them gives the stand-in a new shape (hair pressed under a hat or a strap), the real parts take it over.
   Saved in the character file as toon: { id, face, health, marks, was }; a file without it has none. was: her skin color before. */
import { faces } from './cartoony-look.js';
export const TOONS = [['long-fringe', 'Long fringe'], ['braids', 'Braids'], ['afro', 'Afro'],
  ['blonde-ponytail', 'Blonde ponytail'], ['blonde-bob', 'Blonde bob'], ['blonde-waves', 'Blonde waves'], ['blonde-curls', 'Blonde curls'], ['red-bun', 'Red bun'], ['red-bob', 'Red bob'], ['long-red-hair', 'Long red hair'], ['red-afro', 'Red afro'], ['silver-bun', 'Silver bun'], ['black-ponytail', 'Black ponytail'],
  ['two-buns', 'Two buns'], ['side-braid', 'Side braid'], ['long-blonde', 'Long blonde hair'], ['red-pigtails', 'Red pigtails'], ['red-curls', 'Red curls'], ['brown-half-bun', 'Brown half bun'], ['buzz-cut', 'Buzz cut'], ['brown-bob', 'Brown bob'], ['grey-curls', 'Grey curls'], ['black-bangs', 'Black bangs'],
  ['pompadour', 'Pompadour'], ['full-beard', 'Full beard'], ['orc-mohawk', 'Orc']];
const STUD = 15, MARK = { PlasterBandAid: 'Band-aid', PlasterFabric: 'Fabric band-aid', PlasterCrossed: 'Crossed band-aids', PlasterSpot: 'Round band-aid', PlasterTape: 'Tape', PlasterButterfly: 'Butterfly strips', PlasterGauze: 'Gauze', ScarSlash: 'Slash', ScarJagged: 'Jagged scar', ScarStitched: 'Stitches', ScarClaws: 'Claw marks', ScarCross: 'Cross scar', ScarBurn: 'Burn', ScarPocks: 'Pock marks' };
const FACE = { Rage: 'Rage quit', NervousLaugh: 'Nervous laugh', HappyTears: 'Happy tears', FakeSmile: 'Fake smile' }, SKIN = ['Head', 'Beard'], HAIR = ['Hair', 'HairLines'];

export function makeToon(ctx) {
  const { THREE, el, state, ramp, soft, outlineMat, renderer } = ctx;
  let cur = null, up = null, turn = 0, UI = null; const cache = {}, done = {};   // cur: what is picked, as it is saved; up: the head that hangs on her now
  const nameOf = id => (TOONS.find(t => t[0] === id) || [])[1];
  const clean = d => { if (!d || !nameOf(d.id)) return null; const o = { id: d.id }; if (typeof d.face === 'string' && d.face !== 'Neutral') o.face = d.face; const h = Math.round(+d.health); if (h >= 0 && h < 100) o.health = h; const m = Array.isArray(d.marks) ? d.marks.filter(k => MARK[k]) : []; if (m.length) o.marks = m; if (/^#[0-9a-f]{6}$/i.test(d.was || '')) o.was = d.was; return o; };

  // ---------- a head from its file ----------
  function load(id) { return cache[id] ||= (async () => { const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js'); return done[id] = dress(id, await new GLTFLoader().loadAsync(new URL(`./toon/${id}.glb`, import.meta.url).href)); })().catch(e => { delete cache[id]; throw e; }); }
  // her skin color on this head: what is painted near its own skin color takes hers, the eyes, the mouth and the blood stay
  function tinted(m, H) {
    const was = m.onBeforeCompile; m.onBeforeCompile = (sh, r) => { was.call(m, sh, r); sh.uniforms.toonBase = H.uBase; sh.uniforms.toonTone = H.uTone; sh.fragmentShader = 'uniform vec3 toonBase, toonTone;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
  { vec3 a = sqrt(diffuseColor.rgb), b = sqrt(toonBase); float l = clamp(dot(a, b) / dot(b, b), 0.35, 1.25); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * toonTone / toonBase, 1.0 - smoothstep(0.05, 0.16, length(a - b * l))); }`); }; m.customProgramCacheKey = () => 'toon-skin'; return m;
  }
  const line = () => { const w = ctx.OUTLINE / ctx.stud(), m = outlineMat(w, null), k = 'toon-line' + w.toFixed(4); m.customProgramCacheKey = () => k; return m; };
  function dress(id, gltf) {
    const root = gltf.scene.getObjectByName('Head'), X = root.userData, H = { id, root, X, base: X.skin, uBase: { value: new THREE.Color(X.skin) }, uTone: { value: new THREE.Color(X.skin) } }, part = {}; root.parent.remove(root);
    const all = []; root.traverse(o => { if (o.isMesh) { all.push(o); part[o === root ? 'Head' : o.name] = o; } });
    for (const o of all) { const s = o.material, map = s.map || null, ear = /^Ear/.test(o.name); if (map) map.colorSpace = THREE.SRGBColorSpace; const m = soft(new THREE.MeshToonMaterial({ map, color: map ? 0xffffff : s.color, gradientMap: ramp, alphaTest: s.alphaTest || 0, side: s.side })); if (o === root) tinted(m, H); if (ear) m.color = H.uTone.value; o.material = m; o.castShadow = !/^(HairLines|Tongue|Cloth|Stars)/.test(o.name);
      if (/^(Head|Ear|Hair$|Beard|Stars)/.test(o.name)) { const l = new THREE.Mesh(o.geometry, line()); l.userData.isOutline = true; o.add(l); } }
    root.name = 'ToonHead';
    // the stand-in
    const V = new THREE.Vector3(), segs = [...SKIN, ...HAIR].filter(k => part[k]).map(k => ({ m: part[k], hair: HAIR.includes(k), n: part[k].geometry.attributes.position.count, p: part[k].geometry.attributes.position.array.slice(), q: part[k].geometry.attributes.normal.array.slice() })); let n = 0; for (const s of segs) { s.at = n; n += s.n; }
    const p = new Float32Array(n * 3), q = new Float32Array(n * 3), uv = new Float32Array(n * 2), I = []; for (const s of segs) { p.set(s.p, s.at * 3); q.set(s.q, s.at * 3); if (s.hair) uv.fill(1, s.at * 2, (s.at + s.n) * 2); for (const i of s.m.geometry.index.array) I.push(i + s.at); }
    const base = new THREE.BufferGeometry(); base.setAttribute('position', new THREE.BufferAttribute(p, 3)); base.setAttribute('normal', new THREE.BufferAttribute(q, 3)); base.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); base.setIndex(I);
    const mesh = new THREE.Mesh(base, new THREE.MeshBasicMaterial({ visible: false })); let now = base; mesh.name = 'Head'; mesh.userData.toon = { id, from: segs.find(s => s.hair).at };
    Object.defineProperty(mesh, 'geometry', { configurable: true, get: () => now, set: g => { if (g === now) return; now = g; const P = g.attributes.position.array, N = g.attributes.normal.array; for (const s of segs) { const a = s.at * 3, G = s.m.geometry, to = g === base ? s.p : P.subarray(a, a + s.n * 3), A = G.attributes.position; if (!s.hair && !s.moved && to.every((v, i) => Math.abs(v - s.p[i]) < 1e-5)) continue; s.moved = g !== base; A.array.set(to); A.needsUpdate = true; if (s.hair) { G.attributes.normal.array.set(g === base ? s.q : N.subarray(a, a + s.n * 3)); G.attributes.normal.needsUpdate = true; } } } });
    mesh.add(root); for (const k of [...root.children]) if (/^Fit[A-Z]/.test(k.name)) mesh.add(k);
    const own = new Set(mesh.children), at = k => { const o = mesh.children.find(c => c.name === k); return o ? [-o.position.x, o.position.y, -o.position.z] : null; };
    const face = faces(gltf, THREE, { head: root }); return Object.assign(H, { gltfParser: gltf.parser, mesh, face, part, own, base0: base, at, eye: X.pupilDistance / 2 });
  }
  // off with everything the page hung on it, the hair as it was
  function bare(H) { for (const c of [...H.mesh.children]) if (!H.own.has(c)) H.mesh.remove(c); H.mesh.geometry = H.base0; H.mesh.updateMatrixWorld(true); }

  // ---------- what hats.js, gear.js and head-wear.js ask of a head (heads.js answers the same for the others) ----------
  const as = { worn: null, level: y => y,
    marks: () => { const a = up.at, f = a('FitHatFront'), e = a('FitEyes'), r = a('FitEarLeft'), y = e[1]; return { brow: f[1] * STUD, browZ: f[2] * STUD, ear: (r ? r[1] : y) * STUD, earZ: (r ? r[2] : 0) * STUD, top: a('FitCrown')[1] * STUD, chin: 0, eye: [up.eye * STUD, (y - 0.06) * STUD, e[2] * STUD], c: [0, (y - 0.06) * STUD, 0], tall: 1 }; },   // tall: a hood's opening goes up with the eyes
    eyes: () => ({ x: up.eye, y: up.at('FitEyes')[1], w: Math.min(0.5, up.eye * 1.4), h: 0.3 }) };

  // ---------- on and off ----------
  const same = (a, b) => !!a && !!b && a.toLowerCase() === b.toLowerCase();
  async function show(H, o, atOnce) { const m = {}; for (const k of H.face.marks) m[k] = (o.marks || []).includes(k) ? 1 : 0; H.face.setHealth((o.health ?? 100) / 100); await H.face.wear(m); await H.face.setFace(H.X.faces[o.face] ? o.face : null, atOnce); }
  async function wear(d, file) {
    const c = clean(d), t = ++turn; if (!c) return off(file); let H; try { ctx.status('Loading the head…'); H = await load(c.id); await H.face.load(); await show(H, c, true); H.face.step(0); } catch (e) { console.warn('head', e); if (t === turn) { ctx.status(''); ctx.toast('That head did not load'); } return; } if (t !== turn) return; ctx.status('');
    if (!file) c.was = cur ? cur.was : state.tone; cur = c; sync(); if (!file) ctx.setTone(H.base);   // the body takes the head's skin; the new tone brings the head along
  }
  function off(file) { turn++; if (!cur) return; const { was } = cur, H = up; cur = null; sync(); if (file) return; ctx.setTone(H && same(state.tone, H.base) && was ? was : state.tone); }
  // where a neck is wider than the jaw (his bigger bodies), its flat top would show: a round skin piece carries it on into the head
  let rim = null, rimFor = null, neckKey = '', neckAt = 0; const nape = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshToonMaterial({ gradientMap: ramp })); nape.name = 'Nape'; nape.castShadow = true; nape.frustumCulled = false;
  function neck(now) {
    const b = ctx.body; if (!up || !b) return; const t = performance.now(); if (!now && t - neckAt < 300) return; neckAt = t; const k = up.id + b.geometry.index.uuid + (b.geometry.index.array.length) + b.morphTargetInfluences.map(v => v.toFixed(2)).join() + ctx.stud().toFixed(4) + ctx.size(); if (k === neckKey) return; neckKey = k;
    const G = b.geometry, B = b.skeleton.bones, nk = B.findIndex(q => q.name === 'neck'), hd = B.findIndex(q => q.name === 'head'); if (rimFor !== G.index) { rimFor = G.index; const J = G.attributes.skinIndex, W = G.attributes.skinWeight; rim = [...new Set(G.index.array)].filter(i => { let s = 0; for (let k = 0; k < 4; k++) { const j = J.getComponent(i, k); if (j === nk || j === hd) s += W.getComponent(i, k); } return s > 0.9; }); }
    b.updateWorldMatrix(true, false); up.mesh.updateWorldMatrix(true, false); const v = new THREE.Vector3(), pts = rim.map(i => { b.getVertexPosition(i, v).applyMatrix4(b.matrixWorld); up.mesh.worldToLocal(v); return [v.x, v.y, v.z]; }), top = Math.max(...pts.map(p => p[1])), L = pts.filter(p => p[1] > top - 0.06), z = L.map(p => p[2]), cz = (Math.min(...z) + Math.max(...z)) / 2, rx = Math.max(...L.map(p => Math.abs(p[0]))), rz = (Math.max(...z) - Math.min(...z)) / 2;
    // the edge as it really runs, by its direction from the middle; the piece starts a little under it
    const at = new Map(); for (const q of L) { const k = Math.round(Math.atan2(q[0], q[2] - cz) * 20), r = Math.hypot(q[0], q[2] - cz), o = at.get(k); if (!o || r > o.r + 0.01 || (r > o.r - 0.01 && q[1] > o.y)) at.set(k, { a: Math.atan2(q[0], q[2] - cz), r, y: q[1] }); } const E = [...at.values()].sort((p, q) => p.a - q.a), edge = a => { a = Math.atan2(Math.sin(a), Math.cos(a)); let j = E.findIndex(q => q.a > a); if (j < 0) j = 0; const B = E[j], A = E[(j + E.length - 1) % E.length], w = ((B.a - A.a) + 2 * Math.PI) % (2 * Math.PI) || 1, k = (((a - A.a) + 2 * Math.PI) % (2 * Math.PI)) / w; return [A.r + (B.r - A.r) * k, A.y + (B.y - A.y) * k]; };
    const N = 32, M = 8, P = [], I = [], Q = []; for (let j = 0; j <= M; j++) for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2, f = Math.max(0, -Math.cos(a)), q = Math.max(0, j - 1) / (M - 1) * Math.PI / 2, h = rx * (0.34 - 0.26 * f), s = j ? 0.42 + 0.58 * Math.cos(q) : 0.985, [r, y] = edge(a); P.push(Math.sin(a) * r * s, j ? y - 0.004 + h * Math.sin(q) : y - 0.05, cz + Math.cos(a) * r * s); Q.push(Math.sin(a), 0.12 * Math.sin(q), Math.cos(a)); }
    for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const a = j * N + i, c = j * N + (i + 1) % N; I.push(a, c, a + N, c, c + N, a + N); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Q, 3)); g.setIndex(I); nape.geometry.dispose(); nape.geometry = g; for (const c of [...nape.children]) { c.material.dispose(); nape.remove(c); } const l = new THREE.Mesh(g, line()); l.userData.isOutline = true; l.visible = ctx.outlineOn(); nape.add(l); up.mesh.add(nape);
  }
  // called by swapPieces: the head to use instead of the studio's, or null; and once it hangs
  const ready = () => { return cur && done[cur.id] || null; };
  function hang(H) { if (up && up !== H) { bare(up); forget(H); } up = H; if (H) { bare(H); H.mesh.scale.setScalar(ctx.size()); tone(); nape.material.color = H.uTone.value; neckKey = ''; H.root.traverse(o => { if (o.userData.isOutline) o.visible = ctx.outlineOn(); }); } sync(); return H ? H.mesh : null; }
  // the last two stay loaded, an older one is let go
  const recent = []; function forget(H) { const i = recent.indexOf(up); if (i >= 0) recent.splice(i, 1); recent.push(up); for (let k = 0; k < recent.length - 1;) { const o = recent[k]; if (o === H) { k++; continue; } recent.splice(k, 1); delete done[o.id]; delete cache[o.id]; o.base0.dispose(); o.root.traverse(m => { if (m.isMesh) { m.geometry.dispose(); if (m.material.map) m.material.map.dispose(); m.material.dispose(); } }); } }
  const tone = () => { if (up) up.uTone.value.set(state.tone); };
  // the hat she wears now, of either kind: how far out it reaches in every direction from the middle of her head
  const cover = () => { const h = ctx.hats(), g = ctx.gear(), w = g && g.on && g.on.caps; return h && h.design && h.info ? h.info.cover : w && w.mesh.visible ? w.b.cover || null : null; };
  // pointed ears lean out from under a brim as far as they need to; a hood hides them
  let earFor = null, earUp = null; function lean(c) {
    if (c === earFor && up === earUp) return; earFor = c; earUp = up; const m = as.marks().c, V = new THREE.Vector3();
    for (const [k, sg] of [['EarLeft', -1], ['EarRight', 1]]) { const e = up.part[k]; if (!e) continue; e.visible = !(c && c.hood); e.position.set(0, 0, 0); e.rotation.set(0, 0, 0); if (!c || c.hood || !c.first) continue; const f = up.at('Fit' + k), o = new THREE.Vector3(-f[0] * 0.86, f[1] - 0.08, -f[2]), P = e.geometry.attributes.position; let best = 0, least = 1e9;
      for (let d = 0; d <= 60 && least; d += 6) { let n = 0; for (let i = 0; i < P.count; i += 2) { V.fromBufferAttribute(P, i).sub(o).applyAxisAngle(Z, -sg * d * Math.PI / 180).add(o); const x = -V.x * STUD - m[0], y = V.y * STUD - m[1], z = -V.z * STUD - m[2], L = Math.hypot(x, y, z), r = Math.round(Math.asin(y / L) * 90 / Math.PI + 45), q = ((Math.round(Math.atan2(x, z) * 90 / Math.PI) % 180) + 180) % 180, h = c.first[r * 180 + q]; if (h && L > h - 0.4) n++; } if (n < least - 2 || !n) { least = n; best = d; } }
      e.rotation.z = -sg * best * Math.PI / 180; e.position.copy(o).sub(V.copy(o).applyEuler(e.rotation)); } }
  const Z = new THREE.Vector3(0, 0, 1);
  function tick(dt) { if (!up) return; neck(); up.face.step(Math.min(dt || 0, 0.1)); lean(cover()); }

  // ---------- the picker and its controls ----------
  function change(o) { if (!cur || !up) return; if ('health' in o || 'marks' in o) pics.clear(); cur = clean({ ...cur, ...o }); show(up, cur); sync(); }
  const faceNames = () => { const X = up ? up.X.faces : {}, L = Object.keys(X).filter(k => k !== 'Neutral'); return [['Neutral', 'Resting'], ...L.map(k => [k, FACE[k] || X[k].label || k])]; };
  function buildUI(row, host, slider) {
    UI = { tiles: [], marks: [] }; const first = row.children[1] || null; for (const [id, name] of TOONS) { const b = el('button', { title: name, type: 'button' }); b.setAttribute('aria-label', name); b.style.backgroundImage = `url(./toon/${id}.webp)`; b.onclick = () => wear({ id }); row.insertBefore(b, first); UI.tiles.push([id, b]); }
    UI.box = host; UI.slider = slider; sync();
  }
  function fill() {
    const box = UI.box; box.innerHTML = ''; UI.of = up.id; const sel = UI.sel = el('select', { class: 'g-input g-input--pill' }); sel.setAttribute('aria-label', 'Face'); const L = faceNames(), g = ko => el('optgroup', { label: ko ? 'Knocked out' : 'Faces' }), A = g(0), B = g(1); for (const [k, t] of L) (up.X.faces[k].ko ? B : A).append(el('option', { value: k, textContent: t })); sel.append(A, B); sel.onchange = () => change({ face: sel.value });
    const go = d => { const i = (L.findIndex(q => q[0] === sel.value) + d + L.length) % L.length; change({ face: L[i][0] }); }, arrow = (t, i, d) => { const b = el('button', { class: 'g-btn g-btn--outline g-btn--sm', title: t, innerHTML: `<i data-g-icon="${i}"></i>` }); b.onclick = () => go(d); return b; };
    box.append(el('div', { class: 'wb-step' }, el('label', { textContent: 'Face' }), arrow('Previous', 'arrow_left', -1), sel, arrow('Next', 'arrow_right', 1))); UI.health = UI.slider(box, 'Health', 0, 100, 100, v => v + '%', v => { if (cur && (cur.health ?? 100) !== v) change({ health: v }); });
    UI.marks = []; for (const [t, re] of [['Band-aids', /^P/], ['Scars', /^S/]]) { const r = el('div', { class: 'wb-tiles wb-marks' }); for (const k of up.face.marks.filter(k => re.test(k))) { const b = el('button', { title: MARK[k], type: 'button' }); b.setAttribute('aria-label', MARK[k]); b.onclick = () => toggle(k); r.append(b); UI.marks.push([k, b]); draw(up, k, b); } box.append(el('span', { class: 'g-field-label', textContent: t }), r); }
    if (window.GRUG && GRUG.hydrate) GRUG.hydrate(box);
  }
  // one band-aid and one scar at a place
  function toggle(k) { const m = cur.marks || [], X = up.X.marks; change({ marks: m.includes(k) ? m.filter(q => q !== k) : [...m.filter(q => q[0] !== k[0] || X[q].place !== X[k].place), k] }); }
  async function draw(H, k, b) { const pr = H.gltfParser, d = pr.json.images[H.X.marks[k].pic[0]], im = await createImageBitmap(new Blob([await pr.getDependency('bufferView', d.bufferView)], { type: d.mimeType })), c = el('canvas', { width: 96, height: 96 }), x = c.getContext('2d'), s = 80 / Math.max(im.width, im.height); x.fillStyle = H.base; x.fillRect(0, 0, 96, 96); x.drawImage(im, 48 - im.width * s / 2, 48 - im.height * s / 2, im.width * s, im.height * s); im.close(); b.style.backgroundImage = `url(${c.toDataURL()})`; }
  function sync() {
    if (!UI) return; document.body.classList.toggle('wb-toon', !!cur); for (const [id, b] of UI.tiles) b.classList.toggle('is-on', !!cur && cur.id === id); if (ctx.changed) ctx.changed(); const on = cur && up && up.id === cur.id; UI.box.hidden = !on; if (!on) return; if (UI.of !== up.id) fill();
    UI.sel.value = cur.face || 'Neutral'; const h = cur.health ?? 100; if (+UI.health.value !== h) { UI.health.value = h; UI.health.dispatchEvent(new Event('input')); } for (const [k, b] of UI.marks) b.classList.toggle('is-on', (cur.marks || []).includes(k));
  }

  // a small picture of one of its faces: put on, drawn and taken back before the page draws again
  const pics = new Map(), TS = 176; let S3 = null;
  async function facePic(n) {
    const H = up; if (!H || !cur) return null; const k = H.id + n + state.tone; if (pics.has(k)) return pics.get(k); await H.face.load(n); if (H !== up || !cur) return null; await H.face.setFace(n, true);
    if (!S3) { const scene = new THREE.Scene(); scene.background = new THREE.Color('#ecebe7'); scene.add(new THREE.HemisphereLight('#ffffff', '#8a8a92', 1.7)); const sun = new THREE.DirectionalLight('#ffffff', 2); sun.position.set(2.5, 4, 3); scene.add(sun); const rt = new THREE.WebGLRenderTarget(TS, TS, { samples: 4 }); rt.texture.colorSpace = THREE.SRGBColorSpace; const root = new THREE.Group(); root.rotation.y = Math.PI; scene.add(root); S3 = { scene, rt, root, cam: new THREE.PerspectiveCamera(26, 1, 0.1, 40) }; }
    const home = H.mesh.parent, { scene, rt, root, cam } = S3, y = H.at('FitEyes')[1] - 0.05, far = 1.95 / 2 / Math.tan(13 * Math.PI / 180); H.face.step(0); root.add(H.mesh); cam.position.set(Math.sin(0.35) * far, y + 0.15, Math.cos(0.35) * far); cam.lookAt(0, y, 0); let u = null;
    try { const back = renderer.getRenderTarget(); renderer.setRenderTarget(rt); renderer.render(scene, cam); const px = new Uint8Array(TS * TS * 4); renderer.readRenderTargetPixels(rt, 0, 0, TS, TS, px); renderer.setRenderTarget(back); const c = el('canvas', { width: TS, height: TS }), x = c.getContext('2d'), o = x.createImageData(TS, TS), row = TS * 4; for (let r = 0; r < TS; r++) o.data.set(px.subarray((TS - 1 - r) * row, (TS - r) * row), r * row); x.putImageData(o, 0, 0); u = c.toDataURL('image/webp', 0.85); }
    finally { if (home) home.add(H.mesh); else root.remove(H.mesh); } if (cur && H === up) { await H.face.setFace(H.X.faces[cur.face] ? cur.face : null, true); H.face.step(0); } pics.set(k, u); if (pics.size > 400) pics.delete(pics.keys().next().value); return u;
  }

  const MEN = ['pompadour', 'full-beard', 'orc-mohawk'], pool = () => state.him ? TOONS.filter(t => MEN.includes(t[0])) : TOONS, some = () => { const L = pool(); return L[Math.floor(Math.random() * L.length)][0]; };
  return { facePic, wear, off, ready, hang, tick, tone, buildUI, change, faceNames, as, TOONS, get worn() { return cur; }, get up() { return up; }, load,
    // Randomize and Surprise me: one of these now and then, as often as any other head; on him one of the men's
    random: () => wear({ id: some() }), roll: () => { const n = pool().length; if (Math.random() < n / (42 + n)) wear({ id: some() }); else off(); }, exportToon: () => cur ? JSON.parse(JSON.stringify(cur)) : null, importToon: d => d ? wear(d, true) : off(true) };
}
