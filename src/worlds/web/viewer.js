import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { world } from './worldgen.js'; import { player } from './play.js'; import { crowd } from './crowd.js'; import { board } from './board.js'; import { start } from './start.js'; import { editor } from './edit.js';
const $ = s => document.querySelector(s), ALL = JSON.parse($('#list').textContent), BY = new Map(ALL.map(m => [m.name, m])), turns = new Map(); for (const m of ALL) { const b = m.name.replace(/_(90|180|270)$/, ''); turns.set(b, (turns.get(b) || 0) + 1); }
const LIST = ALL.filter(m => !/_(90|180|270)$/.test(m.name)), META = $('#meta0') ? JSON.parse($('#meta0').textContent) : null, EDIT = !!$('#tb');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const r = new THREE.WebGLRenderer({ canvas: $('#gl'), antialias: true, preserveDrawingBuffer: !!window.KEEP, alpha: !!window.CUT });
r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NoToneMapping;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, .1, 12000);
// the kit's sky: blue overhead, pale at the horizon
const skyMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, toneMapped: false,
  vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: 'varying vec3 d; uniform float uEnv; void main(){ float y = normalize(d).y; vec3 c = mix(vec3(.80,.91,1.), vec3(.36,.62,.95), smoothstep(0., .75, y)); c = mix(c, mix(vec3(.80,.91,1.), vec3(.62,.66,.66), uEnv), smoothstep(0., -.12, y)); gl_FragColor = vec4(uEnv > .5 ? c * c : c, 1.); }', uniforms: { uEnv: { value: 0 } } });
const sky = new THREE.Mesh(new THREE.SphereGeometry(6000, 32, 24), skyMat); scene.add(sky);
{ const e = new THREE.Scene(), m = skyMat.clone(); m.uniforms.uEnv.value = 1; e.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 24), m));
  const p = new THREE.Mesh(new THREE.SphereGeometry(7, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(9, 8.4, 7.4) })); p.position.set(-15, 33, 26); e.add(p);
  const g = new THREE.PMREMGenerator(r); scene.environment = g.fromScene(e, .02).texture; scene.environmentIntensity = .7; }
const sun = new THREE.DirectionalLight(0xfff1dc, 2.7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0003; sun.shadow.normalBias = .012; sun.shadow.radius = 3; scene.add(sun, sun.target);
// the flat floor, melting into the horizon
const floorMat = new THREE.MeshStandardMaterial({ color: 0xc9d3da, roughness: .95, envMapIntensity: .9 });
const uF = { value: 12 }; floorMat.onBeforeCompile = s => { s.uniforms.uF = uF; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 wP;').replace('#include <project_vertex>', '#include <project_vertex>\nwP = (modelMatrix * vec4(transformed, 1.)).xyz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 wP; uniform float uF;').replace('#include <dithering_fragment>', 'gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(.80,.91,1.), smoothstep(uF * 1.6, uF * 6., length(wP.xz)));'); };
const floor = new THREE.Mesh(new THREE.CircleGeometry(5500, 96).rotateX(-Math.PI / 2), floorMat); floor.receiveShadow = true; scene.add(floor);
const ctl = new OrbitControls(cam, r.domElement); Object.assign(ctl, { enableDamping: true, dampingFactor: .09, minDistance: 1.2, maxDistance: 5000, maxPolarAngle: Math.PI * .97, autoRotate: !still && !window.KEEP, autoRotateSpeed: 1.1, zoomToCursor: true, screenSpacePanning: true });
ctl.addEventListener('start', () => { ctl.autoRotate = false; });
const packs = new Map(), loader = new GLTFLoader(), THEMES = [...new Set(LIST.map(m => m.cat))].filter(t => t !== 'Props'), PROPS = 'x';
// a theme is one file: every piece in it shares the same few sheets
const raw = async k => { const e = $('#t' + k); return e ? e.textContent : (await fetch(`p/${k}.txt`)).text(); };
// while editing, the scenery and walls that stand between the camera and you (or what you have picked) go thin enough to see and click through
const uSee = { value: [new THREE.Vector4(), new THREE.Vector4()] }; const seeThrough = m => { m.onBeforeCompile = s => { s.uniforms.uSee = uSee; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSee;').replace('#include <project_vertex>', '#include <project_vertex>\nvec4 wSee = vec4(transformed, 1.);\n#ifdef USE_INSTANCING\nwSee = instanceMatrix * wSee;\n#endif\nvSee = (modelMatrix * wSee).xyz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vSee; uniform vec4 uSee[2];').replace('#include <map_fragment>', 'for (int i = 0; i < 2; i++) if (uSee[i].w > 0. && vSee.y > 4.) { vec3 a = uSee[i].xyz - cameraPosition; float L = length(a), t = dot(vSee - cameraPosition, a / L); if (t < L - uSee[i].w && length(vSee - cameraPosition - a / L * t) < 9. + uSee[i].w && (mod(floor(gl_FragCoord.x), 4.) > .5 || mod(floor(gl_FragCoord.y), 4.) > .5)) discard; }\n#include <map_fragment>'); }; };
const thin = p => uSee.value.some(v => { if (v.w <= 0 || p.y <= 4) return false; const a = new THREE.Vector3(v.x, v.y, v.z).sub(cam.position), L = a.length(); a.divideScalar(L); const q = p.clone().sub(cam.position), t = q.dot(a); return t < L - v.w && q.addScaledVector(a, -t).length() < 9 + v.w; });
function theme(k) {
  if (!packs.has(k)) packs.set(k, (async () => {
    const z = Uint8Array.from(atob(await raw(k)), c => c.charCodeAt(0)), g = await loader.parseAsync(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), ''), out = new Map(), mats = new Map();
    g.scene.traverse(o => { if (!o.isMesh) return; const m = o.material;
      if (!mats.has(m)) { for (const q of ['map', 'normalMap', 'emissiveMap']) if (m[q]) m[q].anisotropy = 8; if (m.emissiveMap) m.emissiveIntensity = .5;
        const back = EDIT && m.clone(); if (back) seeThrough(back); mats.set(m, { lit: m, back, nor: new THREE.MeshBasicMaterial({ map: m.normalMap }), tex: new THREE.MeshBasicMaterial({ map: m.map }), wire: WIRE }); }
      out.set(o.name, { geo: o.geometry, mats: mats.get(m) }); });
    out.drop = () => { out.forEach(p => p.geo.dispose()); mats.forEach(m => { for (const q of ['map', 'normalMap', 'emissiveMap']) m.lit[q]?.dispose(); m.lit.dispose(); m.back && m.back.dispose(); m.nor.dispose(); m.tex.dispose(); }); };
    return out; })());
  const p = packs.get(k); packs.delete(k); packs.set(k, p); return p;   // most recent last
}
function tidy(keep) { for (const k of [...packs.keys()]) if (packs.size > Math.max(3, keep.size) && k !== PROPS && !keep.has(k)) { const p = packs.get(k); packs.delete(k); p.then(o => o.drop()); } }
const WIRE = new THREE.MeshBasicMaterial({ color: 0x17324a, wireframe: true });
let at = -1, cur = null, mode = 'lit', tok = 0, gen = false, seed = Math.floor(Math.random() * 1e6), plan = null; const C = new THREE.Vector3();
function dress() { cur && cur.traverse(o => { if (o.isMesh && o.userData.mats) o.material = o.userData.mats[mode]; }); }
/* ---- moving pieces ---- */
const live = []; let play = !still, clock = 0, last = 0; const ease = x => .5 - .5 * Math.cos(Math.PI * 2 * x), V3 = new THREE.Vector3(), XA = new THREE.Vector3(1, 0, 0), ZA = new THREE.Vector3(0, 0, 1), YA = new THREE.Vector3(0, 1, 0);
function mover(p, s) {   // a piece, where it starts and how it moves
  const o = new THREE.Mesh(p.geo, p.mats.lit), g = new THREE.Group(); o.userData.mats = p.mats; o.castShadow = o.receiveShadow = true; g.position.set(...s.at); g.rotation.y = s.turn * Math.PI / 2; g.add(o);
  p.geo.boundingBox || p.geo.computeBoundingBox(); live.push({ o, name: s.name, m: s.motion, h: p.geo.boundingBox.max.y }); return g;
}
function pose(t) {
  for (const { o, m, h, held } of live) { if (held) continue; const x = ((t / m.T + m.ph) % 1 + 1) % 1;
    if (m.k === 'slide') { const e = ease(x); o.position.set(m.d[0] * 3 * e, m.d[1] * 3 * e, m.d[2] * 3 * e); if (m.sp) { const a = -t / m.sp * Math.PI * 2; o.rotation.z = a; V3.set(0, h / 2, 0).applyAxisAngle(ZA, a); o.position.x -= V3.x; o.position.y += h / 2 - V3.y; } }
    else if (m.k === 'crush') { const e = x < .12 ? 1 - (x / .12) ** 2 : x < .34 ? 0 : x < .85 ? (x - .34) / .51 : 1; o.position.y = m.d[1] * 3 * e; }
    else if (m.k === 'spin') o.rotation.y = x * Math.PI * 2;
    else if (m.k === 'swing') { const a = Math.sin(x * Math.PI * 2) * m.a * Math.PI / 180; o.rotation.z = a; V3.set(0, h, 0).applyAxisAngle(ZA, a); o.position.set(-V3.x, h - V3.y, 0); }
    else if (m.k === 'roll') { const z = m.d[2] * 3 * ease(x), c = h / 2, a = z / c, u = m.sq ? Math.abs(Math.sin(a)) + Math.abs(Math.cos(a)) : 1; o.rotation.x = a; V3.set(0, c, 0).applyAxisAngle(XA, a); o.position.set(0, c * u - V3.y, z - V3.z); }   // a square thing rolls over its corners
    else if (m.k === 'loop') { const P = m.p, n = P.length; let L = 0; for (let i = 0; i < n; i++) L += Math.hypot(P[(i + 1) % n][0] - P[i][0], P[(i + 1) % n][1] - P[i][1]); let s = x * L; for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (s <= l || i === n - 1) { o.position.set((a[0] + (b[0] - a[0]) * s / l) * 3, 0, (a[1] + (b[1] - a[1]) * s / l) * 3); break; } s -= l; } }
    else if (m.k === 'orbit') { const a = x * Math.PI * 2; o.position.set(Math.cos(a) * m.r * 3, 0, Math.sin(a) * m.r * 3); }
    else if (m.k === 'fall') { const d = x < .55 ? 0 : x < .65 ? 0 : x < .85 ? ((x - .65) / .2) ** 2 : 0; o.position.set(x > .55 && x < .65 ? Math.sin(t * 60) * .12 : 0, -d * 16, 0); o.visible = !(x > .84 && x < .9); }
  }
}
const T0 = new THREE.Vector3(), PT = new THREE.Vector3(), AX = new THREE.Vector3(), AY = new THREE.Vector3(), AZ = new THREE.Vector3();
function frame(yaw = .62, pitch = gen ? (scenery ? 1.1 : 1.0) : .5, fill = 1) {
  // fit the box itself, not a ball round it, between the label at the top and the buttons at the bottom
  const box = (cur.userData.box || new THREE.Box3().setFromObject(cur)).clone(), s = box.getSize(new THREE.Vector3()), rad = s.length() / 2; box.getCenter(C); T0.copy(C);
  const a = cam.aspect, f = Math.tan(cam.fov * Math.PI / 360), H = innerHeight, K = !!window.KEEP, top = 1 - (K ? .08 : 2 * 96 / H), bot = -1 + (K ? .08 : 2 * (gen ? H - $(EDIT ? '#made' : '#make').getBoundingClientRect().top + 12 : 150) / H), side = K ? .93 : a < 1 ? (gen ? .99 : .72) : .84;
  let d = rad / f * 1.5; const dir = new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
  for (let it = 0; it < 14; it++) {
    cam.position.copy(T0).addScaledVector(dir, d); cam.near = Math.max(.1, d * .01); cam.lookAt(T0); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); cam.matrix.extractBasis(AX, AY, AZ);
    let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (let i = 0; i < 8; i++) { PT.set(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z).project(cam); x0 = Math.min(x0, PT.x); x1 = Math.max(x1, PT.x); y0 = Math.min(y0, PT.y); y1 = Math.max(y1, PT.y); }
    const u = d * f; T0.addScaledVector(AX, (x0 + x1) / 2 * u * a).addScaledVector(AY, ((y0 + y1) / 2 - (top + bot) / 2) * u); d *= Math.max((x1 - x0) / (2 * side), (y1 - y0) / (top - bot)) / fill;
    if (it === 12) fill = 1;
  }
  cam.position.copy(T0).addScaledVector(dir, d); ctl.target.copy(T0); ctl.minDistance = Math.max(.6, gen ? 12 : rad * .25); ctl.update();
  sun.target.position.copy(C); sun.position.copy(C).add(new THREE.Vector3(-.30, .80, .62).normalize().multiplyScalar(rad * 4 + 10)); uF.value = Math.max(9, rad * 1.6); const q = rad * 1.1 + .5; Object.assign(sun.shadow.camera, { left: -q, right: q, top: q, bottom: -q, near: 1, far: rad * 8 + 30 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.normalBias = gen ? .08 : .012;
}
function show(o) { if (cur && cur !== o) { scene.remove(cur); cur.traverse(x => x.isInstancedMesh && x.dispose()); } cur = o; scene.add(o); dress(); frame(); }
const nice = m => m.name.slice(m.cat.length + 1).replace(/_/g, ' ');
async function go(i) {
  gen = false; if (inside) { inside = false; document.body.classList.remove('play'); leave(); cam.updateProjectionMatrix(); $('#in').textContent = 'Play'; } document.body.classList.remove('gen'); i = (i + LIST.length) % LIST.length; const t = ++tok, m = LIST[i]; at = i; $('#name').textContent = m.cat + ' ' + nice(m); $('#num').textContent = `${i + 1} / ${LIST.length}`;
  const n = v => +v.toFixed(1); $('#size').textContent = `${n(m.size[0])} × ${n(m.size[1])} × ${n(m.size[2])} studs${turns.get(m.name) > 1 ? ` · ${turns.get(m.name)} ways` : ''}`;
  document.querySelectorAll('#grid button').forEach((b, k) => b.setAttribute('aria-current', k === i)); try { history.replaceState(null, '', '#' + m.name); } catch (e) { }
  const p = (await theme(m.k)).get(m.name); if (t !== tok) return; live.length = 0; const o = new THREE.Mesh(p.geo, p.mats.lit); o.userData.mats = p.mats; o.castShadow = o.receiveShadow = true; show(o); tidy(new Set([m.k]));
}
const PLAN = $('#plan') && JSON.parse($('#plan').textContent); if (PLAN) PLAN.cells = PLAN.cells.map(([x, z, k, e, i]) => ({ x, z, k, e: e ? [...e] : undefined, q: { i } }));
let drawn = null, draft = null, named = ''; let want = [0, 1, 2].map(() => ({ t: -1, kind: 'mixed' })), sel = 0, lo = 8, hi = 10, scenery = true, inside = false;
async function generate(step = 0) {
  if (!gen && !PLAN) showPanel(true); gen = true; ctl.autoRotate = false; document.body.classList.add('gen'); seed += step; const t = ++tok, P = plan = PLAN || (drawn && drawn.P) || world(seed, want, lo, hi, META, { scenery, ...(drawn ? { map: drawn.map, kind: drawn.kind } : {}) }); label(); try { history.replaceState(null, '', '#generate'); } catch (e) { }
  if (EDIT) { busy(1); if (!(await lay(P, null, t))) return; ED.newDoc(P, named || [...new Set(P.zones.map(z => THEMES[z.t]))].slice(0, 3).join(', ').replace(/, ([^,]*)$/, ' and $1'), draft); label(); return; }
  const all = [...P.out, ...P.border], key = o => o.full && o.n.startsWith('Props_') ? PROPS : BY.get(THEMES[o.t] + '_' + o.n).k, need = busy(1) || [...new Set(all.map(key))], got = new Map(); if (P.moving.length && !need.includes(PROPS)) need.push(PROPS); for (const k of need) got.set(k, await theme(k)); busy(0); if (t !== tok) return; live.length = 0;
  const by = new Map(), g = new THREE.Group(), M = new THREE.Matrix4(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1), box = new THREE.Box3(); for (const o of all) { const k = o.full ? o.n : o.t + o.n; (by.get(k) || by.set(k, []).get(k)).push(o); }
  for (const a of by.values()) { const o0 = a[0], p = got.get(key(o0)).get(o0.full ? o0.n : THEMES[o0.t] + '_' + o0.n), im = new THREE.InstancedMesh(p.geo, p.mats.lit, a.length); im.userData.mats = p.mats; im.castShadow = !o0.n.startsWith('Outer_'); im.receiveShadow = true; a.forEach((o, i) => im.setMatrixAt(i, M.compose(new THREE.Vector3(o.x * 15, o.y || 0, o.z * 15), q.setFromAxisAngle(YA, o.r * Math.PI / 2), one))); im.computeBoundingBox(); im.computeBoundingSphere(); box.union(im.boundingBox); g.add(im); }
  for (const m of P.moving) g.add(mover(got.get(m.name.startsWith('Props_') ? PROPS : BY.get(m.name).k).get(m.name), m)); pose(clock); folk = null; if (people && P.cells) g.add(dressed(folk = crowd(P, Math.min(48, 20 + 7 * (P.zones.length - 1)))));
  if (scenery) box.max.y = 60; else box.max.y = 14; g.userData.box = box; show(g); if (inside) await enter(); tidy(new Set(need));
}
function label() { const P = plan, z = P.zones[Math.min(sel, P.zones.length - 1)], one = inside || P.zones.length === 1; $('#name').textContent = EDIT && ED.doc() ? ED.doc().title : !inside && PLAN ? PLAN.title : one ? THEMES[z.t].replace(/_/g, ' ') : `${P.zones.length} zones`; $('#num').textContent = one ? `${z.w * 15} × ${z.h * 15} studs` : ''; $('#size').textContent = `${EDIT && B.items.size ? B.items.size + B.base.length : P.out.length + P.border.length + P.moving.length} pieces`; }
// a map on the board: from the generator, or one that was saved
async function lay(P, saved, t = ++tok) { B.packs().size > 8 && B.forget(); if (saved) B.restore(saved); else B.open(P); await B.load([...B.names(), ...(P.moving.length ? P.moving.map(m => m.name) : [])]); busy(0); if (t !== tok) return false; live.length = 0; B.draw(); const z = P.zones, box = new THREE.Box3(new THREE.Vector3(Math.min(...z.map(o => o.x)) * 15 - 22, 0, Math.min(...z.map(o => o.z)) * 15 - 22), new THREE.Vector3(Math.max(...z.map(o => o.x + o.w)) * 15 + 7, scenery ? 60 : 14, Math.max(...z.map(o => o.z + o.h)) * 15 + 7)); B.group.userData.box = box; folks(P, people); pose(clock); show(B.group); tidy(B.packs()); return true; }
function folks(P, on) { if (folk) { folk.mesh.parent?.remove(folk.mesh); folk.mesh.dispose(); folk = null; } if (on && P.cells) B.group.add(dressed(folk = crowd(P, Math.min(48, 20 + 7 * (P.zones.length - 1))))); }
/* ---- everyone else on the server ---- */
let folk = null, people = true; const SKIN = [0xf6d7b8, 0xe3b48c, 0xc68a5e, 0x8f5a3a, 0x5c3a28, 0xffd23a], SHIRT = [0xe5484d, 0x3a86ff, 0x2fb66d, 0xffb224, 0x8e5cf0, 0xff6fa5, 0x22b8cf, 0xf1f3f5, 0x2b3445, 0xff7a3a], TROUSERS = [0x2b3445, 0x3b5bdb, 0x6b4a2f, 0x495057, 0x1f7a4d, 0x862e9c], HAIR = [0x2a1c14, 0x6b3f1d, 0xe8c25a, 0x1a1a1f, 0xb5402a, 0x8e5cf0, 0xf1f3f5, 0x22b8cf];
const BOX = new THREE.BoxGeometry(1, 1, 1), BODY = new THREE.MeshStandardMaterial({ roughness: .75 }), m0 = new THREE.Matrix4(), m1 = new THREE.Matrix4(), m2 = new THREE.Matrix4(), tint = new THREE.Color();
// torso, head, arms, legs, hair: size, where it hangs from, and how far below that its middle is
const LIMBS = [[1.96, 2, .95, 0, 3, 0, 0], [1.15, 1.15, 1.15, 0, 4.6, 0, 0], [.94, 2, .92, -1.47, 4, 0, -1], [.94, 2, .92, 1.47, 4, 0, -1], [.94, 2, .92, -.49, 2, 0, -1], [.94, 2, .92, .49, 2, 0, -1], [1.3, .5, 1.3, 0, 5.1, 0, 0], [1.3, 1, .42, 0, 4.75, -.45, 0]];
function dressed(F) { const n = F.list.length, im = F.mesh = new THREE.InstancedMesh(BOX, BODY, n * 8), pick = (a, i, k) => a[Math.floor(F.list[i].hue * 997 * k) % a.length]; im.castShadow = im.receiveShadow = true; im.frustumCulled = false; F.list.forEach((o, i) => { const c = [pick(SHIRT, i, 1), pick(SKIN, i, 3), pick(SKIN, i, 3), pick(SKIN, i, 3), pick(TROUSERS, i, 7), pick(TROUSERS, i, 7), pick(HAIR, i, 5), pick(HAIR, i, 5)]; c.forEach((v, k) => im.setColorAt(i * 8 + k, tint.setHex(v))); o.long = o.hue * 31 % 1 < .5; }); place(F); return im; }
function place(F) { F.list.forEach((o, i) => { const gone = o.dead > 0, a = Math.sin(o.leg) * (o.move && !o.air ? .85 : 0); m0.makeRotationY(o.yaw).setPosition(o.x, o.y, o.z); LIMBS.forEach(([w, h, d, x, y, z, drop], k) => { if (gone || (k === 7 && !o.long)) { F.mesh.setMatrixAt(i * 8 + k, m1.makeScale(0, 0, 0)); return; } const r = k === 2 ? (o.air ? Math.PI * .92 : a) : k === 3 ? (o.air ? Math.PI * .92 : -a) : k === 4 ? -a : k === 5 ? a : 0; m1.makeRotationX(r).setPosition(x, y, z); m2.makeScale(w, h, d).setPosition(0, drop, 0); F.mesh.setMatrixAt(i * 8 + k, m1.multiply(m2).premultiply(m0)); }); }); F.mesh.instanceMatrix.needsUpdate = true; }
/* ---- play: run around in it ---- */
const G = player(r.domElement, cam, scene), you = G.you; let solid = null;
const shapes = async () => solid ||= JSON.parse(await new Response(new Blob([Uint8Array.from(atob(await raw('solid')), c => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
function shade() { const p = you.position, q = 170; sun.target.position.copy(p); sun.position.copy(p).add(new THREE.Vector3(-.30, .80, .62).normalize().multiplyScalar(400)); Object.assign(sun.shadow.camera, { left: -q, right: q, top: q, bottom: -q, near: 1, far: 900 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.normalBias = .05; G.lit = p.clone(); }
function stand(x, y, z, d) { ctl.enabled = false; cam.fov = cam.aspect < 1 ? 75 : 65; cam.updateProjectionMatrix(); uF.value = 4000; G.start(x, y, z, d); shade(); }
async function enter() { const v = plan.zones[Math.min(sel, plan.zones.length - 1)].view, t = tok; const S = await shapes(); if (t !== tok || !inside) return; G.load(plan, S, o => o.full ? o.n : THEMES[o.t] + '_' + o.n, live); stand(v.x * 15, 3, v.z * 15, v.d); }
function leave() { G.stop(); ctl.enabled = true; cam.fov = 32; ctl.maxPolarAngle = Math.PI * .97; }
async function look(v) { if (EDIT) { if (v) await ED.enter(); else ED.close(); return; } inside = v; document.body.classList.toggle('play', v); $('#in').textContent = v ? 'Exit' : 'Play'; if (v) { showPanel(false); await enter(); } else { leave(); frame(); } label(); }
let wait; function busy(on) { clearTimeout(wait); if (on) wait = setTimeout(() => { $('#gen').textContent = 'Loading'; }, 200); else $('#gen').textContent = 'Generate'; }
function size() { const b = r.domElement.getBoundingClientRect(), w = b.width || innerWidth, h = b.height || innerHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
addEventListener('resize', () => { const w = cam.aspect; size(); if (cur && !G.on && Math.abs(cam.aspect - w) > .02) frame(); });
const B = board({ BY, THEMES, theme, PROPS, mover, live, thin });
const slim = P => ({ zones: P.zones, gates: P.gates, moving: P.moving, tiles: P.tiles, out: P.out.filter(o => o.y).map(o => ({ n: o.n, x: o.x, z: o.z, y: o.y })), border: [], cells: P.cells.map(c => [c.x, c.z, c.k, c.e ? c.e.join('') : 0, c.q.i]) });
const ED = EDIT && editor({ home: () => { ED.close(); UI.go('start'); }, sheetOf: d => UI.sheetOf(d), opened: d => UI.opened(d), svg: n => UI.svg(n), B, G, BY, LIST: ALL, THEMES, cam, gl: r.domElement, live, shapes, stand, size, pictures: document.body.dataset.pictures || '/static/worlds/', plan: () => plan, slim, see: uSee.value, people: on => folks(plan, on && people), openPlan: async (d, saved) => { plan = { ...d, cells: d.cells.map(([x, z, k, e, i]) => ({ x, z, k, e: e ? [...e] : undefined, q: { i } })) }; gen = true; document.body.classList.add('gen'); want = plan.zones.map(z => ({ t: Math.max(-1, THEMES.indexOf(typeof z.t === 'number' ? THEMES[z.t] : z.theme ?? z.t)), kind: z.kind || 'mixed' })); sel = 0; chips(); label(); await lay(plan, saved); label(); },
  overview: () => { leave(); folks(plan, people); pose(clock); label(); frame(); }, picture: async (w, h, type = 'image/jpeg') => { const b = r.domElement, a = [b.width, b.height, r.getPixelRatio()], keep = [cam.aspect, cam.fov, cam.position.clone(), cam.quaternion.clone()], z = B.group.userData.box, shut = document.querySelectorAll('.none'); r.setPixelRatio(1); r.setSize(w, h, false); cam.aspect = w / h; cam.fov = 32; const c = z.getCenter(new THREE.Vector3()), s = z.getSize(new THREE.Vector3()), f = Math.tan(16 * Math.PI / 180), D = Math.max(s.z * .9 / 2 / f, s.x / 2 / f / cam.aspect) * 1.12; cam.position.set(c.x, D * .86, c.z + D * .52); cam.lookAt(c.x, 0, c.z); cam.near = D * .05; cam.updateProjectionMatrix(); sky.position.copy(cam.position); const was = you.visible; you.visible = false; r.render(scene, cam); const u = b.toDataURL(type, .82); you.visible = was; r.setPixelRatio(a[2]); size(); cam.aspect = keep[0]; cam.fov = keep[1]; cam.position.copy(keep[2]); cam.quaternion.copy(keep[3]); cam.updateProjectionMatrix(); draw1(); return u; } });
const draw1 = () => { depth(); r.render(scene, cam); };
const step = d => PLAN ? (sel = (sel + d + PLAN.zones.length) % PLAN.zones.length, label()) : gen ? generate(d) : go(at + d); $('#prev').onclick = () => step(-1); $('#next').onclick = () => step(1);
$('#gen').onclick = () => { if (gen) seed = Math.floor(Math.random() * 1e6); generate(); };
const KIND = ['mixed', 'open', 'rooms', 'obstacles'];
const press = (p, f) => [...p.children].forEach((y, i) => y.setAttribute('aria-pressed', f(i)));
function chips() { const b = $('#zones'); b.textContent = ''; want.forEach((w, i) => { const x = document.createElement('button'); x.textContent = w.t < 0 ? `Zone ${i + 1}` : THEMES[w.t]; x.setAttribute('aria-pressed', i === sel); x.onclick = () => { sel = i; chips(); if (inside) { enter(); label(); } }; b.append(x); });
  const e = (t, l, f, off) => { const x = document.createElement('button'); x.className = 'pm'; x.textContent = t; x.setAttribute('aria-label', l); x.disabled = off; x.onclick = f; b.append(x); };
  e('−', 'Remove zone', () => { want.splice(sel, 1); sel = Math.max(0, sel - 1); chips(); generate(); }, want.length < 2); e('+', 'Add zone', () => { want.push({ t: -1, kind: 'mixed' }); sel = want.length - 1; chips(); generate(); }, want.length > 11); press($('#themes'), i => i - 1 === want[sel].t); press($('#kinds'), i => KIND[i] === want[sel].kind); b.querySelector('[aria-pressed=true]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
['Any', ...THEMES].forEach((n, i) => { const x = document.createElement('button'); x.textContent = n; x.onclick = () => { want[sel].t = i - 1; chips(); generate(); }; $('#themes').append(x); });
KIND.forEach(k => { const x = document.createElement('button'); x.textContent = k[0].toUpperCase() + k.slice(1); x.onclick = () => { want[sel].kind = k; chips(); generate(); }; $('#kinds').append(x); }); chips();
function showPanel(v) { $('#panel').hidden = !v; $('#set').setAttribute('aria-pressed', v); } showPanel(false);
$('#set').onclick = () => { showPanel($('#panel').hidden); if (!inside) frame(); }; $('#in').onclick = () => look(!inside); $('#folk').onclick = () => { people = !people; $('#folk').setAttribute('aria-pressed', people); generate(); }; $('#bord').onclick = () => { scenery = !scenery; $('#bord').setAttribute('aria-pressed', scenery); generate(); };
{ let w; const go_ = () => { clearTimeout(w); w = setTimeout(() => generate(), 160); }, tell = () => { $('#lo').value = lo; $('#hi').value = hi; $('#lov').textContent = lo * 45; $('#hiv').textContent = hi * 45; }; $('#lo').oninput = e => { lo = +e.target.value; hi = Math.max(lo, hi); tell(); go_(); }; $('#hi').oninput = e => { hi = +e.target.value; lo = Math.min(lo, hi); tell(); go_(); }; tell(); }
addEventListener('keydown', e => { if (e.target.type === 'range' || (EDIT && ED.on)) return; if (inside) { if (e.key === 'Escape') look(false); return; } if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1); else if (e.key === 'Escape') open(false); });
document.querySelectorAll('#modes button').forEach(b => b.onclick = () => { mode = b.dataset.m; document.querySelectorAll('#modes button').forEach(x => x.setAttribute('aria-pressed', x === b)); dress(); });
const open = v => { $('#sheet').hidden = !v; $('#all').setAttribute('aria-expanded', v); }; $('#all').onclick = () => open($('#sheet').hidden); $('#sheet').onclick = e => { if (e.target.id === 'sheet') open(false); };
{ let g = $('#grid'), c = ''; LIST.forEach((m, i) => { if (m.cat !== c) { c = m.cat; const h = document.createElement('h2'); h.textContent = c; g.append(h); } const b = document.createElement('button'); if (m.s !== undefined) { const im = document.createElement('i'); im.className = 's' + m.k; im.style.backgroundPosition = `${m.s % 9 / 8 * 100}% ${Math.floor(m.s / 9) / 8 * 100}%`; b.append(im); } b.append(nice(m)); b.onclick = () => { open(false); go(i); }; g.append(b); }); }
size(); const h0 = LIST.findIndex(m => '#' + m.name === location.hash);
let quiet = false; const UI = EDIT && start({ $, THEMES, ED, pictures: document.body.dataset.pictures || '/static/worlds/', show: () => { size(); if (gen && cur && !ED.on) { label(); frame(); } }, quiet: v => { quiet = v; }, piece: () => go(Math.max(0, LIST.findIndex(m => m.name === 'House_Oak_Tree'))), make: { plan: o => world(o.seed, [0], 8, 8, META, { map: o.map, kind: o.kind }), world: async (o, title, d) => { seed = o.seed; drawn = o.map ? o : null; draft = d; named = title; scenery = true; if (o.want) { want = o.want; lo = 8; hi = 10; } sel = 0; chips(); await generate(); } } });
window.V = { UI, go, generate, world, THEMES, META, pose, you, stand, G, solid: shapes, live: () => live, folk: () => folk, people(s) { for (let i = 0; i < s * 30; i++) { clock += 1 / 30; folk.step(1 / 30, clock); } pose(clock); place(folk); }, time: t => { clock = t; pose(t); }, plan: () => plan, setSeed: s => { seed = s; }, plain() { sky.visible = floor.visible = false; sun.castShadow = false; }, set(o) { if (o.want) { want = o.want.map(w => typeof w === 'number' ? { t: w, kind: 'mixed' } : w); sel = 0; chips(); } lo = o.lo ?? lo; hi = o.hi ?? hi; scenery = o.scenery ?? scenery; sel = o.sel ?? sel; }, look, enter, frame, LIST, mode: m => { mode = m; dress(); }, ED, B, draw() { ED && ED.tick(); depth(); r.render(scene, cam); }, floor, sky, scene, cam, ctl, r, size };
// the near plane follows the camera out, so thin things far away keep their place in front of what they lie on
function depth() { const d = G.on ? Math.max(14, G.zoom()) : cam.position.distanceTo(ctl.target), n = Math.min(60, Math.max(.3, d * .03)); if (Math.abs(n / cam.near - 1) > .08) { cam.near = n; cam.updateProjectionMatrix(); } sky.position.copy(cam.position); }
if (PLAN) document.body.classList.add('map');
(EDIT ? Promise.resolve(UI.go('start')) : PLAN || h0 < 0 ? generate() : go(h0)).then(() => { window.READY = true; });
if (!window.KEEP) r.setAnimationLoop(now => { if (quiet) { last = now; return; } const dt = Math.min(.1, (now - last) / 1000); last = now; if (play || G.on) { clock += dt; if (live.length) pose(clock); if (gen && folk) { folk.step(dt, clock); place(folk); } } if (G.on) { G.step(dt); ED && ED.tick(); if (G.lit.distanceTo(you.position) > 45) shade(); } else if (!inside) ctl.update(); depth(); r.render(scene, cam); });
