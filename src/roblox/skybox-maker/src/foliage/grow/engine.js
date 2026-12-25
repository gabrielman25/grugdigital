// Turns species + seed + settings into meshes with baked materials.
import * as THREE from 'three';
import S from './species.js';
import { V, RNG, vary, ints, mix, clamp, smooth, hashStr } from './util.js';
import { Plant, occlusion } from './plant.js';
import { sprout } from './crops.js';
import { leafSheet, flower, fruitBody, cluster } from './shapes.js';
import { leafMaterial, solidMaterial, U } from './materials.js';

// trees stand straight in the ground with no soil of their own. How deep: enough for a slope of 55 degrees
export const depthFor = reach => reach * 1.5 + .15;
export const DEFAULTS = { litter: 0, growth: 1, fullness: 1, branching: 1, spread: 1, leafSize: 1, droop: 1, season: .4, fruit: 1, fruitSize: 1, ripe: .85, wear: .1, mutate: 0, count: 1, stage: 5 };
// how far a farm crop has come. The last one is the finished plant, the others are the same plant earlier on
export const STAGES = [
  { name: 'Sprout', growth: .1, green: 1, fruit: 0, size: .3, ripe: 0, bloom: 0 },
  { name: 'Seedling', growth: .24, leaf: .8, green: 1, fruit: 0, size: .35, ripe: 0, bloom: 0 },
  { name: 'Growing', growth: .54, green: .95, fruit: 0, size: .6, ripe: 0, bloom: 1 },
  { name: 'Unripe', growth: .8, green: .6, fruit: 1, size: .7, ripe: .04, bloom: .25 },
  { name: 'Ripe', growth: 1, green: 0, fruit: 1, size: 1, ripe: null, bloom: null }];
const clone = o => JSON.parse(JSON.stringify(o));

// A generator: yields its progress (0 to 1) often, so the page can keep drawing while a plant grows.
export function* build(baker, id, seedText, st, quality = 1) {
  const def = S[id], sg = def.farm ? { ...STAGES[clamp(Math.round(st.stage ?? 5), 1, 5) - 1], n: clamp(Math.round(st.stage ?? 5), 1, 5) } : null; if (sg && sg.n < 5) st = { ...st, season: Math.min(st.season, .4), ripe: st.ripe * sg.ripe };
  const seed = hashStr(id + ':' + seedText), rng = new RNG(seed), mut = st.mutate, start = baker.tick + 1, greener = (o, T, k) => { for (const q in T) if (o[q]) o[q] = '#' + new THREE.Color(o[q]).lerp(new THREE.Color(T[q]), k).getHexString(); };
  const genes = vary(clone(def.g), new RNG(seed + 1), mut), organs = {}, mats = {};
  for (const k in def.organs) organs[k] = ints(vary(clone(def.organs[k]), new RNG(seed + hashStr(k)), mut));
  // chosen colours: the hue moves, light and dark stay, so veins, seasons and wear still read
  const paint = (o, keys, hex, k) => { const T = new THREE.Color(hex), t = {}, h = {}, c = new THREE.Color(); T.getHSL(t, THREE.SRGBColorSpace); for (const q of keys) if (o[q]) { c.set(o[q]).getHSL(h, THREE.SRGBColorSpace); const n = c.clone().setHSL(t.h, clamp(mix(h.s, t.s, .8)), clamp(mix(h.l, t.l, .45)), THREE.SRGBColorSpace); o[q] = '#' + c.set(o[q]).lerp(n, k).getHexString(); } };
  for (const k in organs) { const o = organs[k]; if ((o.kind === 'leaf' || id === 'aloe') && st.leafHex) { paint(o, ['c1', 'c2', id === 'aloe' ? 'c3' : 'vein', 'under', 'base', 'edge'], st.leafHex, 1); paint(o, ['y', 'r'], st.leafHex, .45); } if (st.fruitHex && (def.crop ?? ['fruit']).includes(k) && o.kind !== 'leaf') paint(o, ['c1', 'c2', ...(def.crop3 ? ['c3'] : [])], st.fruitHex, 1); if (st.fruitHex && def.veins && k === 'leaf') paint(o, ['vein'], st.fruitHex, 1);
    if (st.flowerHex && (k === 'flower' || o.form === 'ear' && id === 'lavender')) paint(o, ['c1', 'c2', 'vein', 'base'], st.flowerHex, 1); }
  // a field turns from green to straw as it ripens
  if (sg && sg.n < 5) for (const k in organs) if (['root', 'bulb'].includes(organs[k].skin)) greener(organs[k], { c1: '#dfe3b0', c2: '#e6e6c0' }, .42); // roots are pale before they are ready
  if (sg?.green) { for (const k in organs) { const o = organs[k]; if (o.ripens) greener(o, { c1: '#6f9a3a', c2: '#4d782a', vein: '#a9c46c' }, sg.green); if (o.kind === 'cluster' && def.cat === 'Crops') greener(o, { c1: '#9fb456', c2: '#7c973f' }, sg.green); } }
  // Sepals and petals always meet the same fruit, so ring counts stay sane.
  const sea = def.evergreen ? Math.min(st.season, .5) : st.season, age = def.evergreen ? 0 : smooth(.5, .95, sea) * 1.05, drop = def.evergreen ? 0 : smooth(.86, 1, sea), young = sg && sg.n < 5, bloom = def.show ? [0, 0, 0, .3, 1][sg.n - 1] : young ? sg.bloom : (1 - smooth(.12, .3, st.season)) * (def.farm ? .4 : 1), fruiting = young ? sg.fruit : def.farm ? 1 : def.organs.flower && def.organs.fruit && id !== 'sunflower' ? 1 - bloom : 1;
  const base = { stage: sg ? sg.n : 5, size: 1, growth: st.growth * (sg?.growth ?? 1), fullness: st.fullness * (def.g.flowers && def.cat === 'Fruit' && !def.evergreen ? mix(.45, 1, smooth(.06, .26, st.season)) : 1), branching: st.branching, spread: st.spread, droop: st.droop, leafSize: st.leafSize * (sg?.leaf ?? 1) * mix(.7, 1, smooth(0, .25, st.season)), fruit: st.fruit * fruiting, fruitSize: st.fruitSize * (sg?.size ?? 1), bloom, drop, wear: st.wear };
  const N = Math.round(st.count), P = new Plant(rng); P.seedOf = seed + 3; if (def.tree) P.sink = depthFor; let H = 0, R = 0; const spots = [];
  for (let i = 0; i < N; i++) {
    const r = P.rng = new RNG(seed + 31 * i + 7), g = i ? vary(clone(genes), r, mut * .3) : genes; P.yaw = i ? r.f(0, 6.283) : 0; P.origin = V(); P.cur = i;
    if (i) { const sp = def.spacing ?? R * 1.55 * 1; const a = i * 2.39996 + rng.n() * .2, rr = sp * Math.sqrt(i) * 1.02; P.origin = def.cat === 'Crops' ? V((Math.round(Math.cos(a) * rr / sp / 1.3) * 1.3 + r.n() * .06) * sp, 0, (Math.round(Math.sin(a) * rr / sp)) * sp + r.n() * .1 * sp) : V(Math.cos(a) * rr, 0, Math.sin(a) * rr); if (spots.some(q => q.distanceTo(P.origin) < sp * .5)) { const b = r.f(0, 6.3); P.origin.add(V(Math.cos(b), 0, Math.sin(b)).multiplyScalar(sp * .55)); } }
    spots.push(P.origin.clone());
    const c = { ...base, size: i ? r.f(.78, 1.1) : 1, growth: clamp(base.growth * (i ? r.f(.82, 1.08) : 1), .05, 1), detail: quality / Math.pow(N, .62) };
    let o = c.stage === 1 ? sprout(P, def, c, V()) : def.grow(P, g, c, V()); if (o.next) { const gen = o; let r; while (!(r = gen.next()).done) yield .4 * i / N + .05; o = r.value; } yield .4 * (i + 1) / N; H = Math.max(H, o.H); if (!i) { for (const k in P.organs) for (const q of P.organs[k]) R = Math.max(R, Math.hypot(q.p.x, q.p.z)); R = Math.max(R, .02, o.W ?? 0); }
  }
  const leafArea = {}; for (const k in organs) leafArea[k] = organs[k].kind === 'leaf' ? (def.cover ?? .4) * (organs[k].aspect ?? .7) * (organs[k].w ?? .5) * 1.3 : 0; if (organs.flower && def.g.flowers > 5000) leafArea.flower = .22;
  const occ = occlusion(P.organs, leafArea); let shade; for (let r; ;) { r = occ.next(); if (r.done) { shade = r.value; break; } yield .45; }
  let reach = 0; for (const s of spots) reach = Math.max(reach, Math.hypot(s.x, s.z)); reach += R;
  if (age > .35 && P.organs.leaf && def.cat !== 'Crops' && (st.litter || !def.tree)) { const n = Math.min(2600, Math.round(P.organs.leaf.length * .07 * age + 1400 * drop * age)), sz = P.organs.leaf[0].s; for (let i = 0; i < n; i++) { const a = rng.f(0, 6.3), r = Math.pow(rng.r(), .6) * reach * 1.25; P.organs.leaf.push({ p: V(Math.cos(a) * r, sz * .05 + rng.r() * sz * .08, Math.sin(a) * r), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2 + rng.n() * .25, rng.n() * .25, rng.f(0, 6.3), 'YXZ')), s: sz * rng.f(.7, 1.1), r: rng.r(), tint: .85, ao: .85 }); } }

  const lo = V(1e9, 0, 1e9), hi = V(-1e9, 0, -1e9), grow1 = p => { lo.min(p); hi.max(p); }; for (const k in P.tubes) for (let T = P.tubes[k].pos, i = 0; i < T.length; i += 9) grow1(V(T[i], T[i + 1], T[i + 2])); const tip = V(); for (const k in P.organs) for (const q of P.organs[k]) if (q.tint !== .85) { if (def.farm) grow1(q.p); grow1(tip.set(0, q.s * .9, 0).applyQuaternion(q.q).add(q.p)); if (organs[k]?.kind === 'flower') { grow1(tip.copy(q.p).addScalar(q.s * .5)); grow1(tip.copy(q.p).addScalar(-q.s * .5)); } }
  const one = R; H = hi.y; const mid = V((lo.x + hi.x) / 2, 0, (lo.z + hi.z) / 2); R = Math.max(hi.x - lo.x, hi.z - lo.z) / 2;
  const group = new THREE.Group(), sets = {}, tris = { n: 0 };
  const own = (m, mat) => { m.castShadow = m.receiveShadow = true; m.customDepthMaterial = mat.userData.depth; m.frustumCulled = false; group.add(m); return m; };
  for (const k in P.tubes) {
    const T = P.tubes[k], o = ints(vary(clone(k === 'stem' ? def.stem ?? def.bark : k === 'twigBark' ? def.twigBark : k === 'stalk' ? def.stalk : k === 'post' ? def.post : k === 'silk' ? def.silk : def.bark), new RNG(seed + hashStr(k)), mut)), _ = sg?.green && k === 'stem' && def.organs.leaf?.ripens && greener(o, { c1: '#83a848', c2: '#5f8634', c3: '#83a848' }, sg.green), hex = def.paint?.[k] && st[def.paint[k]]; if (hex) paint(o, ['c1', 'c2', 'c3'], hex, 1); const t = baker.bark(o, seed + hashStr(k) % 97); sets[k] = t; if (shade) for (let i = 0; i < T.pos.length; i += 3) { if (i % 9000 === 0) yield .55; const a = .35 + .65 * shade(V(T.pos[i], T.pos[i + 1], T.pos[i + 2])); T.col[i] *= a; T.col[i + 1] *= a; T.col[i + 2] *= a; }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(T.pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(T.nor, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(T.uv, 2)); geo.setAttribute('color', new THREE.Float32BufferAttribute(T.col, 3)); geo.setIndex(T.idx);
    const mat = solidMaterial(t, { vertexColors: true, double: true }), m = own(new THREE.Mesh(geo, mat), mat); m.name = k; tris.n += T.idx.length / 3;
  }
  yield .6; let kn = 0; const kinds = Object.keys(P.organs).length, M = new THREE.Matrix4(), C = new THREE.Color(), SC = V(), raw = { organs: {}, parts: P.parts, tubes: P.tubes, spots, rests: P.rests, foot: P.foot, patch: P.patch, rise: P.rise, feet: P.feet.length ? P.feet : spots };
  for (const k in P.organs) {
    yield .6 + .38 * kn++ / kinds; const o = organs[k], list = P.organs[k]; if (!o || !list.length) continue; const vr = new RNG(seed + hashStr(k) + 5), geos = [], materials = [], s2 = seed + hashStr(k) % 991;
    if (o.kind === 'leaf') { const t = yield* baker.leafSteps(o, s2, o.evergreen || def.cat === 'Crops' && !o.ripens && age === 0 ? 0 : k === 'leaf' || k === 'husk' ? age : 0, st.wear), mat = leafMaterial(t, { under: o.under, spec: o.spec, thin: o.type === 'needles' || !!o.sub }); sets[k] = t; const n = (o.cols ?? 2) * (o.rows ?? 2); for (let i = 0; i < n; i++) { geos.push(leafSheet(o, i, { ...o.bend, droop: (o.bend.droop ?? 0) * (o.bend.droop < 0 ? 1 : st.droop) }, vr)); materials.push(mat); } }
    else if (o.kind === 'flower') { const t = yield* baker.leafSteps(o, s2, 0, st.wear * .5), mat = leafMaterial(t, { under: o.c1, spec: o.spec }); sets[k] = t; for (let i = 0; i < 3; i++) { geos.push(flower(o, vr)); materials.push(mat); } }
    else for (let i = 0; i < 3; i++) { const t = baker.fruit(o, s2 + i * 53, clamp(st.ripe + [0, -.22, .12][i] * Math.min(1, 4 * (1 - st.ripe) + .5) * (st.ripe > .98 ? 0 : 1)), st.wear * .5); yield; if (!i) sets[k] = t; geos.push(o.kind === 'cluster' ? cluster(o, vr) : fruitBody(o, vr, o.u, o.v)); materials.push(solidMaterial(t, { coat: o.coat, fuzz: o.fuzz })); }
    const bins = geos.map(() => []); for (const q of list) { q.b = Math.floor(q.r * geos.length * .9999); bins[q.b].push(q); }
    // The retro converter rebuilds the same shapes at a lower resolution by replaying the same random stream.
    raw.organs[k] = { o, list, geos, materials, low: f => { const v = new RNG(seed + hashStr(k) + 5); return geos.map((_, i) => o.kind === 'leaf' ? leafSheet({ ...o, nx: f.nx, ny: f.ny }, i, { ...o.bend, droop: (o.bend.droop ?? 0) * (o.bend.droop < 0 ? 1 : st.droop) }, v) : fruitBody(o, v, f.u, f.v)); } };
    yield; for (let i = 0; i < bins.length; i++) { const b = bins[i]; if (!b.length) continue; yield; const g = geos[i], info = new Float32Array(b.length * 4), m = own(new THREE.InstancedMesh(g, materials[i], b.length), materials[i]); b.forEach((q, j) => { m.setMatrixAt(j, M.compose(q.p, q.q, SC.setScalar(q.s))); const h = Math.sin(q.r * 9173.1) * .045, t = q.tint ?? 1; m.setColorAt(j, C.setRGB(t * (1 + h), t, t * (1 - h * 1.5))); info.set([q.ao ?? 1, q.r, 0, 0], j * 4); }); g.setAttribute('aInfo', new THREE.InstancedBufferAttribute(info, 4)); m.name = k; tris.n += g.index.count / 3 * b.length; }
  }
  U.uTall.value = Math.max(H, .05); if (!baker.hold) baker.sweep(start); // the page sweeps for itself, once the old plant is off the screen
  return { stage: sg ? sg.n : 5, mark: start, group, sets, raw, id, H, R, one, seed, mid, tris: Math.round(tris.n), leaves: P.organs.leaf?.length ?? 0, ground: def.ground, def, dispose() { group.traverse(m => { if (!m.isMesh) return; m.geometry.dispose(); m.customDepthMaterial.dispose(); m.material.dispose(); m.dispose?.(); }); } };
}

// Bakes instances into plain meshes with ordinary glTF materials.
export async function toGLB(baker, plant) {
  const { GLTFExporter } = await import('three/addons/exporters/GLTFExporter.js'), root = new THREE.Group(), texs = new Map(), out = [];
  const tex = (set, n) => { const key = set[n].uuid; if (!texs.has(key)) { const t = new THREE.CanvasTexture(baker.canvas(set, n, n === 'map')); t.wrapS = t.wrapT = THREE.RepeatWrapping; if (n === 'map') t.colorSpace = THREE.SRGBColorSpace; texs.set(key, t); } return texs.get(key); };
  const byMap = new Map(); for (const [, e] of baker.cache) byMap.set(e.v.map, e.v); const groups = new Map();
  plant.group.traverse(m => { if (m.isMesh) { const k = m.name + m.material.map.uuid; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(m); } });
  for (const ms of groups.values()) {
    const src = ms[0].material, set = byMap.get(src.map), orm = tex(set, 'orm'); let nv = 0, ni = 0; for (const m of ms) { const c = m.isInstancedMesh ? m.count : 1; nv += m.geometry.attributes.position.count * c; ni += m.geometry.index.count * c; }
    const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), col = new Float32Array(nv * 3), idx = new Uint32Array(ni); let v = 0, x = 0; const M = new THREE.Matrix4(), p = V(), n = V(), C = new THREE.Color(1, 1, 1);
    for (const m of ms) { const g = m.geometry, A = g.attributes, c = m.isInstancedMesh ? m.count : 1; for (let i = 0; i < c; i++) { let ao = 1; if (m.isInstancedMesh) { m.getMatrixAt(i, M); m.getColorAt(i, C); ao = .45 + .55 * A.aInfo.getX(i); } else M.identity(); for (let q = 0; q < g.index.count; q++) idx[x++] = g.index.getX(q) + v; for (let q = 0; q < A.position.count; q++, v++) { p.fromBufferAttribute(A.position, q).applyMatrix4(M).toArray(pos, v * 3); n.fromBufferAttribute(A.normal, q).transformDirection(M).toArray(nor, v * 3); uv[v * 2] = A.uv.getX(q); uv[v * 2 + 1] = A.uv.getY(q); const k = A.color; col[v * 3] = Math.min(1, C.r * ao * (k ? k.getX(q) : 1)); col[v * 3 + 1] = Math.min(1, C.g * ao * (k ? k.getY(q) : 1)); col[v * 3 + 2] = Math.min(1, C.b * ao * (k ? k.getZ(q) : 1)); } } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setIndex(new THREE.BufferAttribute(idx, 1));
    const cut = src.alphaTest > 0, mat = new THREE.MeshStandardMaterial({ name: ms[0].name, map: tex(set, 'map'), normalMap: tex(set, 'normal'), roughnessMap: orm, metalnessMap: orm, aoMap: orm, metalness: 0, roughness: 1, vertexColors: true, side: cut ? THREE.DoubleSide : THREE.FrontSide, alphaTest: cut ? .45 : 0 }), me = new THREE.Mesh(g, mat); me.name = ms[0].name; root.add(me); out.push(g, mat);
  }
  const buf = await new GLTFExporter().parseAsync(root, { binary: true, maxTextureSize: 2048 }); out.forEach(o => o.dispose()); texs.forEach(t => t.dispose()); return new Blob([buf], { type: 'model/gltf-binary' });
}
