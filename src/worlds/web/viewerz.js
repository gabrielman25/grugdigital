import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { world } from './zonegen.js';
const $ = s => document.querySelector(s), LIST = JSON.parse($('#list').textContent);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const r = new THREE.WebGLRenderer({ canvas: $('#gl'), antialias: true, preserveDrawingBuffer: !!window.KEEP });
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
const packs = new Map(), loader = new GLTFLoader(), THEMES = [...new Set(LIST.map(m => m.cat))];
// a theme is one file: every piece in it shares the same few sheets
const raw = async k => { const e = $('#t' + k); return e ? e.textContent : (await fetch(`p/${k}.txt`)).text(); };
function theme(k) {
  if (!packs.has(k)) packs.set(k, (async () => {
    const z = Uint8Array.from(atob(await raw(k)), c => c.charCodeAt(0)), g = await loader.parseAsync(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), ''), out = new Map(), mats = new Map();
    g.scene.traverse(o => { if (!o.isMesh) return; const m = o.material;
      if (!mats.has(m)) { for (const q of ['map', 'normalMap', 'emissiveMap']) if (m[q]) m[q].anisotropy = 8; if (m.emissiveMap) m.emissiveIntensity = .5;
        mats.set(m, { lit: m, nor: new THREE.MeshBasicMaterial({ map: m.normalMap }), tex: new THREE.MeshBasicMaterial({ map: m.map }), wire: WIRE }); }
      out.set(o.name, { geo: o.geometry, mats: mats.get(m) }); });
    out.drop = () => { out.forEach(p => p.geo.dispose()); mats.forEach(m => { for (const q of ['map', 'normalMap', 'emissiveMap']) m.lit[q]?.dispose(); m.lit.dispose(); m.nor.dispose(); m.tex.dispose(); }); };
    return out; })());
  const p = packs.get(k); packs.delete(k); packs.set(k, p); return p;   // most recent last
}
function tidy(keep) { for (const k of [...packs.keys()]) if (packs.size > Math.max(3, keep.size) && !keep.has(k)) { const p = packs.get(k); packs.delete(k); p.then(o => o.drop()); } }
const WIRE = new THREE.MeshBasicMaterial({ color: 0x17324a, wireframe: true });
let at = -1, cur = null, mode = 'lit', tok = 0, gen = false, seed = Math.floor(Math.random() * 1e6), plan = null; const C = new THREE.Vector3();
function dress() { cur && cur.traverse(o => { if (o.isMesh && o.userData.mats) o.material = o.userData.mats[mode]; }); }
const T0 = new THREE.Vector3(), PT = new THREE.Vector3(), AX = new THREE.Vector3(), AY = new THREE.Vector3(), AZ = new THREE.Vector3();
function frame(yaw = .62, pitch = gen ? (scenery ? 1.1 : 1.0) : .5, fill = 1) {
  // fit the box itself, not a ball round it, between the label at the top and the buttons at the bottom
  const box = (cur.userData.box || new THREE.Box3().setFromObject(cur)).clone(), s = box.getSize(new THREE.Vector3()), rad = s.length() / 2; box.getCenter(C); T0.copy(C);
  const a = cam.aspect, f = Math.tan(cam.fov * Math.PI / 360), H = innerHeight, K = !!window.KEEP, top = 1 - (K ? .08 : 2 * 96 / H), bot = -1 + (K ? .08 : 2 * (gen ? H - $('#make').getBoundingClientRect().top + 12 : 150) / H), side = K ? .93 : a < 1 ? (gen ? .99 : .72) : .84;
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
function show(o) { if (cur) { scene.remove(cur); cur.traverse(x => x.isInstancedMesh && x.dispose()); } cur = o; scene.add(o); dress(); frame(); }
const nice = m => m.name.slice(m.cat.length + 1).replace(/_/g, ' ');
async function go(i) {
  gen = false; if (inside) { inside = false; cam.fov = 32; cam.updateProjectionMatrix(); ctl.maxPolarAngle = Math.PI * .97; $('#in').textContent = 'Inside'; } document.body.classList.remove('gen'); i = (i + LIST.length) % LIST.length; const t = ++tok, m = LIST[i]; at = i; $('#name').textContent = m.cat + ' ' + nice(m); $('#num').textContent = `${i + 1} / ${LIST.length}`;
  const n = v => +v.toFixed(1); $('#size').textContent = `${n(m.size[0])} × ${n(m.size[1])} × ${n(m.size[2])} studs`;
  document.querySelectorAll('#grid button').forEach((b, k) => b.setAttribute('aria-current', k === i)); try { history.replaceState(null, '', '#' + m.name); } catch (e) { }
  const p = (await theme(m.k)).get(m.name); if (t !== tok) return; const o = new THREE.Mesh(p.geo, p.mats.lit); o.userData.mats = p.mats; o.castShadow = o.receiveShadow = true; show(o); tidy(new Set([m.k]));
}
const INT = JSON.parse($('#interior').textContent), SC = THEMES.map(t => { const o = { Low: [], Mid: [], High: [], Mark: [] }; for (const m of LIST) if (m.cat === t && /_Border_/.test(m.name) && m.size[1] <= 60.1) { const n = m.name.slice(t.length + 1); (m.n === 2 ? o.Mark : o[n.split('_')[1]] || []).push(n); } return o; });
const PLAN = $('#plan') && JSON.parse($('#plan').textContent);
let want = [-1], sel = 0, lo = 8, hi = 12, scenery = true, inside = false;
async function generate(step = 0) {
  if (!gen && !PLAN) showPanel(true); gen = true; ctl.autoRotate = false; document.body.classList.add('gen'); seed += step; const t = ++tok; const P = plan = PLAN || world(seed, want, lo, hi, THEMES, INT, SC, scenery); label(); try { history.replaceState(null, '', '#generate'); } catch (e) { }
  const all = [...P.out, ...P.border.map(o => ({ src: 'b', y: 0, ...o }))], need = busy(1) || [...new Set(all.map(o => (o.src === 'i' ? '' : 'b') + o.t))], got = new Map(); for (const k of need) got.set(k, await theme(k)); busy(0); if (t !== tok) return;
  const by = new Map(), g = new THREE.Group(), M = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1), box = new THREE.Box3(); for (const o of all) { const k = o.src + o.t + o.n; (by.get(k) || by.set(k, []).get(k)).push(o); }
  for (const a of by.values()) { const o0 = a[0], p = got.get((o0.src === 'i' ? '' : 'b') + o0.t).get(o0.full ? o0.n : THEMES[o0.t] + '_' + o0.n), im = new THREE.InstancedMesh(p.geo, p.mats.lit, a.length); im.userData.mats = p.mats; im.castShadow = !o0.n.startsWith('Outer_'); im.receiveShadow = true; a.forEach((o, i) => im.setMatrixAt(i, M.compose(new THREE.Vector3(o.x * 15, o.y, o.z * 15), q.setFromAxisAngle(up, o.r * Math.PI / 2), one))); im.computeBoundingBox(); im.computeBoundingSphere(); box.union(im.boundingBox); g.add(im); }
  if (scenery) box.max.y = 60; else box.max.y = 14; g.userData.box = box; show(g); if (inside) enter(); tidy(new Set(need));
}
function label() { const P = plan; $('#name').textContent = !inside && PLAN ? PLAN.title : inside || P.zones.length === 1 ? THEMES[P.zones[Math.min(sel, P.zones.length - 1)].t].replace(/_/g, ' ') : `${P.zones.length} zones`; $('#num').textContent = `${P.tiles} tiles`; $('#size').textContent = `${P.out.length + P.border.length} pieces`; }
function enter() {   // stand in the middle of the chosen zone and look across its longer side
  const q = plan.zones[Math.min(sel, plan.zones.length - 1)], next = plan.zones[q.i + 1], at = new Map(plan.cells.map(c => [c.x + ',' + c.z, c])), D = [[0, -1], [1, 0], [0, 1], [-1, 0]]; let best = -1, way = 0;
  const open = c => c && c.k !== 'room'; for (let d = 0; d < 4; d++) { let n = 0; while (n < 9 && open(at.get((q.hub.x + D[d][0] * (n + 1)) + ',' + (q.hub.z + D[d][1] * (n + 1))))) n++; const b = at.get((q.hub.x - D[d][0]) + ',' + (q.hub.z - D[d][1])), v = n + (open(b) ? 4 : 0) + (b && b.p.includes('P') ? 5 : 0) + (next && next.from.d === d ? 3 : 0); if (v > best) { best = v; way = d; } }
  const [dx, dz] = D[way], front = at.get((q.hub.x + dx) + ',' + (q.hub.z + dz)), on = q.i && front && front.p.includes('P') ? 15 : 0, x = q.hub.x * 15 + dx * on, z = q.hub.z * 15 + dz * on;
  ctl.target.set(x, 8, z); cam.position.set(x - dx * (on ? 10 : 19), 13.5, z - dz * (on ? 10 : 19)); cam.near = .5; cam.fov = 60; cam.updateProjectionMatrix(); ctl.minDistance = 4; ctl.maxPolarAngle = 1.5; ctl.update(); uF.value = 4000;
}
function look(v) { inside = v; $('#in').textContent = v ? 'Above' : 'Inside'; if (v) { showPanel(false); enter(); } else { cam.fov = 32; ctl.maxPolarAngle = Math.PI * .97; frame(); } label(); }
let wait; function busy(on) { clearTimeout(wait); if (on) wait = setTimeout(() => { $('#gen').textContent = 'Loading'; }, 200); else $('#gen').textContent = 'Generate'; }
function size() { const w = innerWidth, h = innerHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
addEventListener('resize', () => { const w = cam.aspect; size(); if (cur && Math.abs(cam.aspect - w) > .02) frame(); });
const step = d => PLAN ? (sel = (sel + d + PLAN.zones.length) % PLAN.zones.length, look(true)) : gen ? generate(d) : go(at + d); $('#prev').onclick = () => step(-1); $('#next').onclick = () => step(1);
$('#gen').onclick = () => { if (gen) seed = Math.floor(Math.random() * 1e6); generate(); };
const press = (p, f) => [...p.children].forEach((y, i) => y.setAttribute('aria-pressed', f(i)));
function chips() { const b = $('#zones'); b.textContent = ''; want.forEach((w, i) => { const x = document.createElement('button'); x.textContent = w < 0 ? `Zone ${i + 1}` : THEMES[w]; x.setAttribute('aria-pressed', i === sel); x.onclick = () => { sel = i; chips(); if (inside) { enter(); label(); } }; b.append(x); });
  const e = (t, l, f, off) => { const x = document.createElement('button'); x.className = 'pm'; x.textContent = t; x.setAttribute('aria-label', l); x.disabled = off; x.onclick = f; b.append(x); };
  e('−', 'Remove zone', () => { want.splice(sel, 1); sel = Math.max(0, sel - 1); chips(); generate(); }, want.length < 2); e('+', 'Add zone', () => { want.push(-1); sel = want.length - 1; chips(); generate(); }, want.length > 7); press($('#themes'), i => i - 1 === want[sel]); b.querySelector('[aria-pressed=true]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
['Any', ...THEMES].forEach((n, i) => { const x = document.createElement('button'); x.textContent = n; x.onclick = () => { want[sel] = i - 1; chips(); generate(); }; $('#themes').append(x); }); chips();
function showPanel(v) { $('#panel').hidden = !v; $('#set').setAttribute('aria-pressed', v); } showPanel(false);
$('#set').onclick = () => { showPanel($('#panel').hidden); if (!inside) frame(); }; $('#in').onclick = () => look(!inside); $('#bord').onclick = () => { scenery = !scenery; $('#bord').setAttribute('aria-pressed', scenery); generate(); };
{ let w; const go_ = () => { clearTimeout(w); w = setTimeout(() => generate(), 160); }, tell = () => { $('#lo').value = lo; $('#hi').value = hi; $('#lov').textContent = lo; $('#hiv').textContent = hi; }; $('#lo').oninput = e => { lo = +e.target.value; hi = Math.max(lo, hi); tell(); go_(); }; $('#hi').oninput = e => { hi = +e.target.value; lo = Math.min(lo, hi); tell(); go_(); }; tell(); }
addEventListener('keydown', e => { if (e.target.type === 'range') return; if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1); else if (e.key === 'Escape') open(false); });
document.querySelectorAll('#modes button').forEach(b => b.onclick = () => { mode = b.dataset.m; document.querySelectorAll('#modes button').forEach(x => x.setAttribute('aria-pressed', x === b)); dress(); });
const open = v => { $('#sheet').hidden = !v; $('#all').setAttribute('aria-expanded', v); }; $('#all').onclick = () => open($('#sheet').hidden); $('#sheet').onclick = e => { if (e.target.id === 'sheet') open(false); };
{ let g = $('#grid'), c = ''; LIST.forEach((m, i) => { if (m.cat !== c) { c = m.cat; const h = document.createElement('h2'); h.textContent = c; g.append(h); } const b = document.createElement('button'); if (m.s !== undefined) { const im = document.createElement('i'); im.className = 's' + m.k; im.style.backgroundPosition = `${m.s % 8 / 7 * 100}% ${(m.s >> 3) / 7 * 100}%`; b.append(im); } b.append(nice(m)); b.onclick = () => { open(false); go(i); }; g.append(b); }); }
size(); const h0 = LIST.findIndex(m => '#' + m.name === location.hash);
window.V = { go, generate, world, THEMES, INT, SC, plan: () => plan, setSeed: s => { seed = s; }, set(o) { if (o.want) { want = o.want; chips(); } lo = o.lo ?? lo; hi = o.hi ?? hi; scenery = o.scenery ?? scenery; sel = o.sel ?? sel; }, look, enter, frame, LIST, mode: m => { mode = m; dress(); }, draw() { r.render(scene, cam); }, floor, sky, scene, cam, r, size };
if (PLAN) document.body.classList.add('map');
(PLAN || location.hash === '#generate' ? generate() : go(Math.max(0, h0))).then(() => { window.READY = true; });
if (!window.KEEP) r.setAnimationLoop(() => { ctl.update(); r.render(scene, cam); });
