/* ===== Clothing: the old catalog's accessories on the blocky avatar and the Kenney bodies (/character/) =====
   The owner's call (December 2026): the glasses, shades and goggles, earrings, necklaces, headphones, bags and swords
   of the old avatar catalog (legacy branch, avatar/index.html) are worn in the Character Studio, on a new Clothing tab.
   The old Hair department is not here: the studio makes its own hair. The old 3D clothes and the sandals are not here
   either (they were shaped for the old body).

   How: the old engines are kept as they were, in /character/acc/ (eyewear.js, jewelry.js, patterns.js, with the three.js
   they are written for), and loaded the first time they are needed. They fit every piece to a body by asking it
   questions (how far out is the head in this direction, where is the chest at this height), so this layer hands them a
   stand-in for the old avatar that answers from the studio's own shapes: the blocky head as it is now (its shape and
   hair), and the blocky torso or the Kenney body as its sliders have it (standIn). What an engine builds is baked into
   one mesh and one picture (the engine's own bakeSingle), turned into the studio's units, and drawn by the studio's own
   renderer after the character: head pieces on the head, the rest on the torso (or the Kenney chest joint).
   Seven sliders per piece (three for place, three for turn, one for size) move it about its own middle at draw time.
   The pieces are added to the .glb downloads too (the avatar's and the Kenney one). A Minecraft skin is a flat picture,
   so the tab is put away in the Minecraft maker.
   The agents' studio (body.agent) has the same pieces with no tab: agents use GrugStudio.accessories and the
   `accessories` key of GrugStudio.get() / set() (see "for agents" below, and the guide, claude.md.tmpl).
   Not inside the Grug Studio game (?embed).
   The tab is one endless catalogue (December 2026, the owner's call): All or one kind, a colour, a search; tiles are added
   as the list is scrolled and pictured only near the screen (see "the catalogue" below). Tile n of a kind is browse()'s n.
   Pieces made in Grug Sketch (/sketch/, src/sketch/build.py) are here too, on the first tab, Mine: Sketch keeps each one
   in IndexedDB ('grug-sketch', store 'pieces'), as built there in the engines' own units, so it is placed like any other
   piece (wearSketch, skBake). Glasses, earrings, necklaces, headphones and bags that aren't Blocky come with their design
   and are fitted again by the engines; Blocky pieces and hair are worn as Sketch built them. A Sketch hairstyle takes the
   place of the studio's own hair while it is worn. /character/?wear=<id> opens the studio wearing one (Sketch's Wear it).
   Blocky pieces are for the Minecraft skin's mannequin only (the owner's call, December 2026): in the Minecraft maker the
   Clothing tab has just Mine, with just the Blocky pieces, kept apart in mcWorn (the skin picture itself stays as it is;
   the pieces are in the Minecraft .glb). The other makers' Mine has every other piece. */
(() => {
'use strict';
if (/[?&]embed\b/.test(location.search)) return;
const AGENT = document.body.classList.contains('agent');
const S = window.GrugStudio, C = window.__creator; if (!S || !C || typeof GLR === 'undefined') return;
const $q = s => document.querySelector(s);
const toast = m => { try { GRUG.toast(m); } catch (e) {} };
const BASE = '/character/acc/', KEY = 'grug.studio.acc.v1';
const K = 22, KH = 16.5, Y0 = 149.4;          // centimetres to a studio unit · old head units to a studio unit · the old avatar's shoulder height
const HC = [0, 4.625, 0];                     // the middle of the blocky head, in the studio
const EYE_Y = 4.81;                           // how high its painted eyes are

/* ---------- what there is ---------- */
const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = svg('<circle cx="6.5" cy="13" r="3.8"/><circle cx="17.5" cy="13" r="3.8"/><path d="M10.3 12.4c1-.9 2.4-.9 3.4 0M2.7 12.2L2 8.5M21.3 12.2l.7-3.7"/>');
// [id, word, where it is worn, a nudge that sits it well on a blocky head or body, where the camera goes]
const DEPTS = [
  ['eyewear', 'Glasses', 'head', { y: 0, z: 0 }, { dist: 10, lookY: 4.5, yaw: -.35, pitch: .06 }],
  ['earrings', 'Earrings', 'head', {}, { dist: 10, lookY: 4.4, yaw: -.8, pitch: .06 }],
  ['necklaces', 'Necklace', 'body', {}, { dist: 11, lookY: 3.8, yaw: -.3, pitch: .12 }],
  ['sound', 'Headphones', 'head', {}, { dist: 10.5, lookY: 4.5, yaw: -.6, pitch: .08 }],
  ['purses', 'Bag', 'body', {}, { dist: 13.5, lookY: 3, yaw: .35, pitch: .1 }],
  ['back', 'Sword', 'body', { s: .78 }, { dist: 14, lookY: 3, yaw: Math.PI - .6, pitch: .12 }],
];
const DEPT = Object.fromEntries(DEPTS.map(d => [d[0], { id: d[0], word: d[1], frame: d[2], nudge: d[3], cam: d[4] }]));
DEPT.hair = { id: 'hair', word: 'Hair', frame: 'head', nudge: {}, cam: { dist: 10.5, lookY: 4.6, yaw: -.5, pitch: .08 } };   // a Sketch hairstyle (no tab of its own)
// the words a kind answers to (GrugStudio.accessories takes any of them; the Clothing tab's search narrows by them)
const ALIAS = { eyewear: 'eyewear', glasses: 'eyewear', goggles: 'eyewear', shades: 'eyewear', sunglasses: 'eyewear', earrings: 'earrings', earring: 'earrings', necklaces: 'necklaces', necklace: 'necklaces',
  sound: 'sound', headphones: 'sound', earbuds: 'sound', earmuffs: 'sound', purses: 'purses', purse: 'purses', bag: 'purses', bags: 'purses', back: 'back', sword: 'back', swords: 'back' };
// the old catalog's starter glasses, shades and goggles
const STARTERS = [
  ['Classic glasses', { shape: 'rect', build: 0.3, bridgeH: 0.48, frame: '#16161a', finish: 'gloss', tint: '#e8f2ff', dark: 0.06, lensW: 7.0, lensH: 5.4, round: 0.45 }],
  ['Aviator goggles', { shape: 'round', build: 0.85, finish: 'gloss', frame: '#2b2b30', rimT: 0.85, lensW: 6.6, lensH: 7.1, strap: '#6b4428', tint: '#ffb347', dark: 0.45, tilt: 0.5 }],
  ['Ski goggles', { shape: 'visor', build: 0.9, frame: '#f4f4f2', finish: 'gloss', rimT: 0.9, wrap: 0.7, lensW: 8.1, lensH: 6.6, strap: '#d62f2f', strapPattern: 'stripes', strap2: '#f4f4f2', tint: '#ffb347', dark: 0.8, mirror: 0.85, env: 'sunset' }],
  ['Bold shades', { shape: 'trap', build: 0.5, taper: 0.5, frame: '#16161a', finish: 'gloss', tint: '#2e3136', dark: 0.9, glare: 0.6 }],
  ['Wire rounds', { shape: 'round', build: 0.03, finish: 'metal', frame: '#d4af37', rimT: 0.14, lensW: 6.4, lensH: 6.8, pads: true, tint: '#f2f6f8', dark: 0.05 }],
  ['Steampunk', { shape: 'octa', build: 0.82, finish: 'metal', frame: '#9c6b30', rimT: 0.9, round: 0.2, lensW: 6.4, lensH: 7.1, strap: '#4a2c1a', gasket: '#2a160c', tint: '#e89a2c', dark: 0.6, tilt: 0.9 }],
  ['Swim goggles', { shape: 'oval', build: 0.7, finish: 'crystal', frame: '#4fd8e0', rimT: 0.6, lensW: 6.0, lensH: 4.9, gap: 1.2, strap: '#2b62d9', gasket: '#4fd8e0', tint: '#2b62d9', dark: 0.5, mirror: 0.7, env: 'rainbow' }],
  ['Aviator shades', { shape: 'aviator', build: 0.04, finish: 'metal', frame: '#d4af37', rimT: 0.16, bridge: 'double', pads: true, lensW: 7.6, lensH: 7.1, tint: '#3f5a3a', dark: 0.8, mirror: 0.85, env: 'sunset' }],
  ['Party hearts', { shape: 'heart', build: 0.4, frame: '#ff6fb0', finish: 'gloss', rimT: 0.42, lensW: 7.4, lensH: 7.3, tint: '#ff6fb0', dark: 0.62 }],
  ['Kitty shades', { shape: 'cat', build: 0.34, frame: '#1d1d22', finish: 'gloss', rimT: 0.42, lensW: 7.4, lensH: 6.9, tint: '#ff8fc2', dark: 0.6 }],
  ['Sport visor', { shape: 'visor', build: 0.3, wrap: 0.85, lift: 0.4, frame: '#16161a', finish: 'matte', lensW: 7.8, lensH: 5.6, tint: '#2b5fae', dark: 0.8, mirror: 0.9, env: 'ocean' }],
  ['Rose-tinted', { shape: 'hex', build: 0.06, finish: 'metal', frame: '#e0a68f', rimT: 0.16, round: 0.4, lensW: 6.8, lensH: 6.3, pads: true, tint: '#ff7aa8', dark: 0.38, grad: 0.35, tint2: '#ff4f8b' }],
  ['Cat-eye shades', { shape: 'cateye', build: 0.45, lift: 0.5, frame: '#d62f2f', finish: 'gloss', tint: '#3a3d42', dark: 0.82, grad: 0.7, tint2: '#3a3d42' }],
  ['Browline', { shape: 'rect', rim: 'half', build: 0.4, frame: '#16161a', finish: 'matte', lensW: 7.0, lensH: 5.6, tint: '#e8f2ff', dark: 0.06 }],
  ['Bifocal readers', { shape: 'rect', build: 0.22, frame: '#6b4428', pattern: 'tortoise', frame2: '#c98a2b', tint: '#eef5e6', dark: 0.05, bifocal: 'moon', lensH: 5.9 }],
];
const PER_PAGE = 15;
const FIT0 = () => ({ x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1 });
// [key, words, lowest, highest, step, how it reads]
const SLIDERS = [
  ['y', 'Up and down', -1, 1, .01, v => (v > 0 ? '+' : '') + Math.round(v*100)],
  ['z', 'Forward and back', -1, 1, .01, v => (v > 0 ? '+' : '') + Math.round(v*100)],
  ['x', 'Left and right', -1, 1, .01, v => (v > 0 ? '+' : '') + Math.round(v*100)],
  ['rx', 'Tilt', -90, 90, 1, v => Math.round(v) + '°'],
  ['ry', 'Turn', -180, 180, 1, v => Math.round(v) + '°'],
  ['rz', 'Lean', -90, 90, 1, v => Math.round(v) + '°'],
  ['s', 'Size', .5, 2, .01, v => Math.round(v*100) + '%'],
];

/* ---------- what is worn: one piece per kind, kept in this browser ---------- */
const worn = {};      // dept → { seed, d, name, fit }
const built = {};     // dept → the piece as built for the body it is on now (see build)
try { const o = JSON.parse(localStorage.getItem(KEY) || '{}');
  for (const k of Object.keys(o.worn || {})) if (DEPT[k] && o.worn[k] && (o.worn[k].d || o.worn[k].sketch)) worn[k] = { seed: String(o.worn[k].seed || k), d: o.worn[k].d || null, name: String(o.worn[k].name || ''), fit: Object.assign(FIT0(), o.worn[k].fit || {}), custom: !!o.worn[k].custom, sketch: o.worn[k].sketch ? String(o.worn[k].sketch) : '' };
} catch (e) {}
const mcWorn = {};    // dept → { sketch, name, fit }: Blocky pieces on the Minecraft mannequin
const mcBuilt = {};
try { const o = JSON.parse(localStorage.getItem(KEY) || '{}');
  for (const k of Object.keys(o.mc || {})) if (DEPT[k] && o.mc[k] && o.mc[k].sketch) mcWorn[k] = { sketch: String(o.mc[k].sketch), name: String(o.mc[k].name || ''), fit: Object.assign(FIT0(), o.mc[k].fit || {}) };
} catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ worn, mc: mcWorn })); } catch (e) {} };
const maker = () => (window.GrugMerge && GrugMerge.make ? GrugMerge.make() : 'avatar');

/* ---------- the engines, loaded once, when first needed ---------- */
let engineP = null;
const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('could not load ' + src)); document.head.appendChild(s); });
function engine() {
  if (!engineP) engineP = (async () => {
    window.GRUG_ASSETS = BASE;                                   // where the engines look for their pictures and sword parts
    if (!window.THREE) await script(BASE + 'three.min.js');
    if (THREE.ColorManagement) THREE.ColorManagement.enabled = false;   // the engines were written for three.js before it managed colours itself
    await script(BASE + 'patterns.js'); await script(BASE + 'eyewear.js'); await script(BASE + 'jewelry.js');
    await GrugJewelry.ready();
    return { GE: window.GrugEyewear, J: window.GrugJewelry };
  })().catch(e => { engineP = null; throw e; });
  return engineP;
}

/* ---------- the stand-in body the engines fit to ----------
   The old avatar's world is in centimetres, about 150 at the shoulders, and her head has its own units. The stand-in
   puts the studio's shapes there: `toCm` takes a studio point to her world, `back` takes an engine's point home again. */
const tris = (out, p, idx, keep) => { for (let k = 0; k + 2 < idx.length; k += 3) { if (keep && !keep(idx[k], idx[k + 1], idx[k + 2])) continue; for (let c = 0; c < 3; c++) { const v = idx[k + c]*3; out.push(p[v], p[v + 1], p[v + 2]); } } };
// front and back surfaces of a body over a grid (her world, cm), as the old engine measured hers: sampled, filled, softened
function field(soup, toCm) {
  const X0 = -42, X1 = 42, YA = 84, YB = 176, Sg = .5, NX = Math.round((X1 - X0)/Sg) + 1, NY = Math.round((YB - YA)/Sg) + 1;
  const zF = new Float32Array(NX*NY).fill(-1e9), zB = new Float32Array(NX*NY).fill(1e9);
  for (let t = 0; t + 8 < soup.length; t += 9) {
    const a = toCm(soup[t], soup[t + 1], soup[t + 2]), b = toCm(soup[t + 3], soup[t + 4], soup[t + 5]), c = toCm(soup[t + 6], soup[t + 7], soup[t + 8]);
    const L = Math.max(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), Math.hypot(b[0] - c[0], b[1] - c[1], b[2] - c[2]), Math.hypot(c[0] - a[0], c[1] - a[1], c[2] - a[2])), m = Math.min(220, Math.max(1, Math.ceil(L/.3)));
    for (let i = 0; i <= m; i++) for (let j = 0; j <= m - i; j++) { const s = i/m, u = j/m, w = 1 - s - u, x = a[0]*w + b[0]*s + c[0]*u, y = a[1]*w + b[1]*s + c[1]*u, z = a[2]*w + b[2]*s + c[2]*u;
      if (x < X0 || x > X1 || y < YA || y > YB) continue; const id = Math.round((y - YA)/Sg)*NX + Math.round((x - X0)/Sg); if (z > zF[id]) zF[id] = z; if (z < zB[id]) zB[id] = z; }
  }
  const has = v => Math.abs(v) < 1e8;
  for (let pass = 0; pass < 4; pass++) for (let iy = 1; iy < NY - 1; iy++) for (let ix = 1; ix < NX - 1; ix++) { const id = iy*NX + ix; if (has(zF[id])) continue; let s = 0, sb = 0, c = 0; for (const dd of [-1, 1, -NX, NX]) if (has(zF[id + dd])) { s += zF[id + dd]; sb += zB[id + dd]; c++; } if (c > 1) { zF[id] = s/c; zB[id] = sb/c; } }
  const filt = (A, hi) => { const B = new Float32Array(A.length); for (let iy = 0; iy < NY; iy++) for (let ix = 0; ix < NX; ix++) { let v = hi ? -1e9 : 1e9; for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) { const x = ix + dx, y = iy + dy; if (x < 0 || y < 0 || x >= NX || y >= NY) continue; const a = A[y*NX + x]; if (!has(a)) continue; v = hi ? Math.max(v, a) : Math.min(v, a); } B[iy*NX + ix] = v; } return B; };
  const soft = A => { for (let pass = 0; pass < 2; pass++) { const B = A.slice(); for (let iy = 1; iy < NY - 1; iy++) for (let ix = 1; ix < NX - 1; ix++) { const id = iy*NX + ix, c = [A[id], A[id - 1], A[id + 1], A[id - NX], A[id + NX]]; if (c.some(v => !has(v))) continue; B[id] = (c[0]*2 + c[1] + c[2] + c[3] + c[4])/6; } A.set(B); } return A; };
  const F1 = soft(filt(zF, true)), B1 = soft(filt(zB, false));
  // where there is no body: above its top, the top's own surface carries on up (a cord lies level there); to the sides, nothing
  let top = NY - 1; while (top > 0 && !has(F1[top*NX + (NX >> 1)])) top--;
  const at = (A, x, y, def) => { const fx = (Math.min(Math.max(x, X0), X1 - Sg) - X0)/Sg, fy = Math.min((Math.min(Math.max(y, YA), YB - Sg) - YA)/Sg, top - .001), ix = Math.floor(fx), iy = Math.max(0, Math.floor(fy)), tx = fx - ix, ty = fy - iy,
    g = (a, b) => { const v = A[Math.min(NY - 1, iy + b)*NX + ix + a]; return has(v) ? v : def; }; return (g(0, 0)*(1 - tx) + g(1, 0)*tx)*(1 - ty) + (g(0, 1)*(1 - tx) + g(1, 1)*tx)*ty; };
  const mid = y => { const f = at(F1, 0, y, 0), b = at(B1, 0, y, 0); return (f + b)/2; };
  const F = { front: (x, y) => at(F1, x, y, mid(y)), back: (x, y) => at(B1, x, y, mid(y)), topY: YA + top*Sg };
  F.halfW = y => { let w = 4; for (let x = 0; x <= X1 - 1; x += .5) if (F.front(x, y) - F.back(x, y) > 3) w = x; return w; };
  return F;
}
let stand = null;
function standKey() {
  const mk = maker(), CH = C.CH, hair = CH.hair && CH.hair.on ? CH.hairV : 'bald';
  if (mk === 'minecraft') return null;
  if (mk === 'kenney') { const k = GrugMerge.kn && GrugMerge.kn(); return k && k.rig ? ['kenney', k.body, JSON.stringify(k.shape), CH.head, hair].join('|') : null; }
  return ['avatar', V3.body, CH.head, hair].join('|');
}
function standIn(GE) {
  const key = standKey(); if (!key) return null;
  if (stand && stand.key === key) return stand;
  const mk = maker(), kn = mk === 'kenney' ? GrugMerge.kn() : null, CH = C.CH, hs = CH.headSize || 1;
  // the body: the blocky torso and legs, or the Kenney body as it stands (without its arms: a strap goes round the chest, not round them)
  const soup = []; let yRef = 4, headAt = [0, 4, 0], headK = 1, chest = -1, Kb = K;
  if (kn) {
    const g = kn.rig, G = g.G, j = kn.raw, arm = G.names.map(n => /^(Right|Left)(Arm|ForeArm|Hand)/.test(n)), aw = v => { let a = 0; for (let c = 0; c < 4; c++) if (arm[j.v.j[v*4 + c]]) a += j.v.w[v*4 + c]; return a; };
    const body = (a, b, c) => aw(a) < .5 && aw(b) < .5 && aw(c) < .5;
    for (const part of [j.upper, j.legs, j.skin]) tris(soup, g.bp, part.i, body);
    headAt = [0, g.neck, g.headZ]; headK = g.k;
    for (const n of ['UpperChest', 'Spine2', 'Chest', 'Spine1', 'Spine', 'Hips']) { chest = G.names.indexOf(n); if (chest >= 0) break; }
    if (chest < 0) chest = Math.max(0, G.parent[g.head]);
    // the top of the shoulders: the highest the body is still wide, under the neck
    let lo = Infinity, hi = -Infinity; for (let v = 1; v < soup.length; v += 3) { lo = Math.min(lo, soup[v]); hi = Math.max(hi, soup[v]); }
    const wide = y => { let w = 0; for (let v = 0; v < soup.length; v += 3) if (Math.abs(soup[v + 1] - y) < .04) w = Math.max(w, Math.abs(soup[v])); return w; };
    const wMax = Math.max(...[.5, .6, .7, .8].map(f => wide(lo + (hi - lo)*f)));
    yRef = hi; for (let y = hi; y > lo + (hi - lo)*.5; y -= .02) if (wide(y) > wMax*.6) { yRef = y; break; }
    Kb = Math.min(48, Math.max(K, 2*K/Math.max(.5, yRef - g.hipH)));   // a Kenney body is smaller than a blocky one: its shoulders-to-hips is the blocky torso's two units
  } else {
    for (const name of ['torso', 'rleg', 'lleg']) { const p = PARTS.find(q => q.name === name); let g = null; try { g = partGeo(p, V3.body); } catch (e) {} if (!g) g = partGeo(p, 'classic'); tris(soup, g.p, g.i); }
  }
  const toCm = (x, y, z) => [x*Kb, Y0 + (y - yRef)*Kb, z*Kb];
  const F = field(soup, toCm);
  if (kn) { const yN = (toCm(0, headAt[1], 0)[1] + F.topY)/2 - 1; F.neckY = Math.min(yN, toCm(0, headAt[1], 0)[1] - .6); const zf = F.front(0, F.neckY), zb = F.back(0, F.neckY); F.zc = (zf + zb)/2; F.hz = Math.max(3, (zf - zb)/2); }
  else { F.neckY = Y0 + .7; F.zc = 0; F.hz = 11.4; }   // a blocky body has no neck: the cord lies on the shoulders, round the foot of the head
  // the head: the studio's own, as it is shaped now, in her head units about its middle
  const hg = new THREE.Group(), root = new THREE.Group(); root.add(hg);
  const hc = toCm(headAt[0], headAt[1] + (HC[1] - 4)*headK*hs, headAt[2]); hg.position.set(hc[0], hc[1], hc[2]); hg.scale.setScalar(headK*hs*Kb/KH);
  const geoOf = g => { const b = new THREE.BufferGeometry(), p = new Float32Array(g.p.length); for (let i = 0; i < p.length; i += 3) { p[i] = (g.p[i] - HC[0])*KH; p[i + 1] = (g.p[i + 1] - HC[1])*KH; p[i + 2] = (g.p[i + 2] - HC[2])*KH; }
    b.setAttribute('position', new THREE.BufferAttribute(p, 3)); b.setIndex(new THREE.BufferAttribute(Uint32Array.from(g.i), 1)); return b; };
  const hgeo = roundHeadGeo(VIEW_HEAD), head = new THREE.Mesh(geoOf(hgeo), new THREE.MeshBasicMaterial()); head.name = 'head'; hg.add(head);
  // ears a blocky head doesn't have: a small ledge each side at eye height, for temples to rest on and earrings to hang from
  const hp = head.geometry.attributes.position; let sideX = 0, y0 = 1e9, y1 = -1e9; for (let i = 0; i < hp.count; i++) { y0 = Math.min(y0, hp.getY(i)); y1 = Math.max(y1, hp.getY(i)); }
  const earY = y0 + (y1 - y0)*.38; for (let i = 0; i < hp.count; i++) if (Math.abs(hp.getY(i) - earY) < 2.2 && Math.abs(hp.getZ(i) + .6) < 2.4) sideX = Math.max(sideX, Math.abs(hp.getX(i)));
  if (!sideX) sideX = .65*KH;
  // the painted eyes are above the middle of a blocky face: a face the engine can measure, with its eye line on them
  const eyeLine = (EYE_Y - HC[1])*KH, face = new THREE.Mesh(new THREE.BoxGeometry(2, 10, 1), new THREE.MeshBasicMaterial()); face.name = 'face'; face.visible = false; face.position.set(0, eyeLine + .6, 0); hg.add(face);
  for (const sx of [1, -1]) { const e = new THREE.Mesh(new THREE.BoxGeometry(1, 5, 2.4), new THREE.MeshBasicMaterial()); e.name = 'ear'; e.position.set(sx*(sideX + .1), earY, -.6); hg.add(e); }
  let hair = null; if (CH.hair && CH.hair.on) { try { const g = C.hairGeo(CH.hair); if (g && g.p.length) { hair = new THREE.Mesh(geoOf(g), new THREE.MeshBasicMaterial()); hair.name = 'hair'; hg.add(hair); } } catch (e) {} }
  root.updateMatrixWorld(true);
  const sandy = { object3d: root, n3: { headGroup: hg, headMesh: head, faceMesh: face, hairMesh: hair }, __jfield: F, __ruffle: null };
  const skin = GE.headModel(sandy), hm = hair ? GE.headModel(sandy, { also: [hair] }) : skin; hm.skin = skin;
  // headphones go over the hair, so they are fitted to the head and hair as one shape
  let over = sandy;
  if (hair) { const a = head.geometry, b = hair.geometry, pa = a.attributes.position.array, pb = b.attributes.position.array, p = new Float32Array(pa.length + pb.length), ix = new Uint32Array(a.index.count + b.index.count);
    p.set(pa); p.set(pb, pa.length); ix.set(a.index.array); for (let i = 0; i < b.index.count; i++) ix[a.index.count + i] = b.index.array[i] + pa.length/3;
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setIndex(new THREE.BufferAttribute(ix, 1));
    const both = new THREE.Mesh(g, new THREE.MeshBasicMaterial()); both.name = 'head'; both.visible = false; hg.add(both); root.updateMatrixWorld(true);
    over = { object3d: root, n3: { headGroup: hg, headMesh: both, faceMesh: face, hairMesh: null }, __jfield: F, __ruffle: null }; }
  const hairOnly = hair ? v => hm.clearance(v) < -.25 && skin.clearance(v) > -.25 : null;
  stand = { key, sandy, hm, over, kenney: !!kn, chest, hairOnly,
    // an engine's point → the studio: a head piece about the blocky head (drawn with the head), the rest in the body's own space
    head: (x, y, z) => [HC[0] + x/KH, HC[1] + y/KH, HC[2] + z/KH],
    body: (x, y, z) => [x/Kb, yRef + (y - Y0)/Kb, z/Kb] };
  return stand;
}

/* ---------- one piece, built for the body it is on ---------- */
let buildSeq = 0;
function design(E, dept, seed, d0) {
  if (dept === 'eyewear') { const d = d0 || E.GE.random(seed); return E.GE.validate(d.d || d).d; }
  const d = d0 || E.J.random(dept, seed), v = E.J.validate(dept, d.d || d, (d.d || d).brand); return v.d || v;
}
function nameOf(E, dept, seed, d) { try { return dept === 'eyewear' ? E.GE.nameFor(d, seed) : E.J.nameFor(dept, d, seed); } catch (e) { return DEPT[dept].word; } }
// the engine's piece → one mesh and one picture, in the studio's units
function bake(E, dept, seed, d, st) {
  let b;
  if (dept === 'eyewear') b = E.GE.build(d, st.hm, { seed });
  else { E.J.init({ sandy: dept === 'sound' ? st.over : st.sandy, hm: st.hm, env: null }); b = E.J.build(dept, d); }
  const frame = dept === 'eyewear' || b.frame === 'head' ? 'head' : 'body', grp = E.GE.bakeSingle(b.root, 1024), mesh = grp.getObjectByName ? grp.children.find(o => o.isMesh) : null;
  if (!mesh) { try { b.dispose && b.dispose(); } catch (e) {} return null; }
  const g = mesh.geometry, P0 = g.attributes.position.array, N0 = g.attributes.normal.array, U0 = g.attributes.uv.array, I0 = g.index.array, n = P0.length/3, to = st[frame];
  const p = new Float32Array(n*3), nr = new Float32Array(N0), t = new Float32Array(n*2), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (let i = 0; i < n; i++) { const q = to(P0[i*3], P0[i*3 + 1], P0[i*3 + 2]); p[i*3] = q[0]; p[i*3 + 1] = q[1]; p[i*3 + 2] = q[2]; t[i*2] = U0[i*2]; t[i*2 + 1] = 1 - U0[i*2 + 1];
    for (let c = 0; c < 3; c++) { if (q[c] < lo[c]) lo[c] = q[c]; if (q[c] > hi[c]) hi[c] = q[c]; } }
  const m = mesh.material, canvas = m.map.userData.canvas, out = { dept, seed, frame, p, n: nr, t, i: Uint32Array.from(I0), canvas, blend: !!m.transparent, mask: m.alphaTest > 0, c: [(lo[0] + hi[0])/2, (lo[1] + hi[1])/2, (lo[2] + hi[2])/2], lo, hi, gl: new Map() };
  try { b.dispose && b.dispose(); g.dispose(); m.map.dispose(); m.dispose(); } catch (e) {}
  return out;
}
/* ---------- Grug Sketch's pieces (IndexedDB 'grug-sketch', written by /sketch/) ---------- */
let skDbP = null;
const skDb = () => skDbP || (skDbP = new Promise((ok, no) => {
  if (!window.indexedDB) return no(new Error('no IndexedDB'));
  const r = indexedDB.open('grug-sketch', 1);
  r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains('pieces')) r.result.createObjectStore('pieces', { keyPath: 'id' }); };
  r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }));
const skReq = (fn) => skDb().then(d => new Promise((ok, no) => { const t = d.transaction('pieces', 'readonly'), q = fn(t.objectStore('pieces')); t.oncomplete = () => ok(q.result); t.onerror = () => no(t.error); }));
// only what is still in Sketch's Catalog, by its name there, newest first
const skCatalog = () => { try { const c = JSON.parse(localStorage.getItem('grugSketch.catalog') || '{}'); return new Map((c.items || []).map(x => [x.id, x])); } catch (e) { return new Map(); } };
async function skList() {
  let recs = []; try { recs = await skReq(s => s.getAll()) || []; } catch (e) { return []; }
  const cat = skCatalog();
  return recs.filter(r => cat.has(r.id) && DEPT[r.kind]).map(r => Object.assign(r, { name: cat.get(r.id).name || r.name })).sort((a, b) => (b.at || 0) - (a.at || 0));
}
const skGet = id => skReq(s => s.get(String(id))).catch(() => null);
// a Sketch piece → one mesh and one picture in the studio's units, the same way bake() places an engine's piece
async function skBake(dept, w, st) {
  const r = await skGet(w.sketch); if (!r || !(skCatalog().has(r.id) || r.imported) || !!r.pixel !== !!st.mc) return null;   // imported: came in a .grugavatar file (GrugAcc.putSketch)
  const to = st[r.frame === 'head' ? 'head' : 'body'], n = r.p.length/3, p = new Float32Array(n*3), t = new Float32Array(n*2), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (let i = 0; i < n; i++) { const q = to(r.p[i*3], r.p[i*3 + 1], r.p[i*3 + 2]); p[i*3] = q[0]; p[i*3 + 1] = q[1]; p[i*3 + 2] = q[2]; t[i*2] = r.t[i*2]; t[i*2 + 1] = 1 - r.t[i*2 + 1];
    for (let c = 0; c < 3; c++) { if (q[c] < lo[c]) lo[c] = q[c]; if (q[c] > hi[c]) hi[c] = q[c]; } }
  const bmp = await createImageBitmap(r.png), canvas = document.createElement('canvas'); canvas.width = bmp.width; canvas.height = bmp.height; canvas.getContext('2d').drawImage(bmp, 0, 0);
  return { dept, seed: w.seed, frame: r.frame === 'head' ? 'head' : 'body', p, n: new Float32Array(r.n), t, i: new Uint32Array(r.i), canvas, blend: !!r.blend, mask: !!r.mask, pixel: !!r.pixel,
    c: [(lo[0] + hi[0])/2, (lo[1] + hi[1])/2, (lo[2] + hi[2])/2], lo, hi, gl: new Map() };
}
/* ---------- Minecraft: Blocky pieces on the mannequin (src/character/merge.js draws it: 32 pixels tall, MK a pixel) ----------
   Sketch's Blocky pieces are in its pixels (1.25/8 stud) on an R6 body with a cube head 8 pixels across, so the head is
   the Minecraft head pixel for pixel; the R6 torso (12.8 x 12.8 x 6.4) is fitted onto the Minecraft one (8 x 12 x 4). */
const MK = 5.25/32, SPX = 1.25/8;
const MCST = { mc: true,
  head: (x, y, z) => { const hx = x/KH/SPX, hy = (HC[1] + y/KH - 4)/SPX, hz = z/KH/SPX; return [hx*MK, (24 + hy)*MK, hz*MK]; },
  body: (x, y, z) => { const tx = x/K/SPX, ty = (y - Y0)/K/SPX, tz = z/K/SPX; return [tx*.625*MK, (24 + ty*.9375)*MK, tz*.625*MK]; } };
const isMc = () => maker() === 'minecraft';
const W = () => isMc() ? mcWorn : worn;
let mcSeq = 0;
async function mcBuild(only) {
  const seq = ++mcSeq;
  for (const dept of only ? [only] : Object.keys(mcWorn)) { const w = mcWorn[dept]; freePiece(mcBuilt[dept]); delete mcBuilt[dept]; if (!w) continue;
    try { const it = await skBake(dept, { seed: 'sketch:' + w.sketch, sketch: w.sketch }, MCST); if (seq !== mcSeq && !only) { freePiece(it); return; } if (it) mcBuilt[dept] = it; else delete mcWorn[dept]; } catch (e) { console.error(e); } }
}
function drawMc(R, mv, P) {   // called by the Minecraft maker once the mannequin is drawn
  if (R !== V3.r || !Object.keys(mcBuilt).length) return;
  try { drawPieces(R, null, mv, P, mcBuilt, mcWorn); } catch (e) { if (!drawMc.err) { drawMc.err = 1; console.error(e); } }
}
// the Minecraft .glb (GrugMerge.mcGLB): head pieces on Head (its joint 24 pixels up), the rest on Torso (12 up)
function mcGlb(u8) {
  const adds = Object.keys(mcBuilt).filter(k => mcWorn[k]).map(k => { const it = mcBuilt[k], up = (it.frame === 'head' ? 24 : 12)*MK;
    return { it, fit: mcWorn[k].fit, node: it.frame === 'head' ? 'Head' : 'Torso', place: (x, y, z) => [x, y - up, z] }; });
  return adds.length ? glbAdd(u8, adds) : Promise.resolve(u8);
}
// a Sketch hairstyle is worn instead of the studio's own hair
function studioHair(on) { try { const H = C.CH && C.CH.hair; if (!H || H.on === on) return; H.on = on; if (C.hairTouch) C.hairTouch(); if (C.touch) C.touch(); } catch (e) {} }
async function wearSketch(r) {
  const dept = DEPT[r.kind] ? r.kind : null; if (!dept) return null;
  if (r.pixel) { mcWorn[dept] = { sketch: r.id, name: r.name, fit: mcWorn[dept] ? mcWorn[dept].fit : FIT0() }; save(); await mcBuild(dept); UI.mineDept = dept; return mcWorn[dept]; }
  const keepFit = worn[dept] ? worn[dept].fit : FIT0();
  worn[dept] = { seed: 'sketch:' + r.id, d: r.d || null, name: r.name, fit: keepFit, custom: true, sketch: r.id };
  if (dept === 'hair') studioHair(false);
  save(); await rebuild(dept); lastKey = standKey(); UI.mineDept = dept; return worn[dept];
}
function freePiece(it) { if (!it) return; for (const [R, rec] of it.gl) { try { rec.meshes.forEach(m => R.free(m)); R.gl.deleteTexture(rec.tex); } catch (e) {} } it.gl.clear(); }
// build again whatever is worn (after a change of body, head, hair or maker): one at a time, the newest request wins
async function rebuild(only) {
  const seq = ++buildSeq, list = only ? [only] : Object.keys(worn);
  for (const k of Object.keys(built)) if (!worn[k]) { freePiece(built[k]); delete built[k]; }
  if (!list.some(k => worn[k]) || maker() === 'minecraft') return;
  let E; try { E = await engine(); } catch (e) { console.error(e); toast("Couldn't load the clothing"); return; }
  for (const dept of list) {
    if (seq !== buildSeq) return; const w = worn[dept]; if (!w) continue;
    const st = standIn(E.GE); if (!st) return;
    try { const it = w.sketch && !w.d ? await skBake(dept, w, st) : bake(E, dept, w.seed, w.d, st); if (seq !== buildSeq) { freePiece(it); return; } freePiece(built[dept]); if (it) { it.key = st.key; built[dept] = it; } else delete built[dept]; }
    catch (e) { console.error('clothing', dept, e); }
    await new Promise(r => setTimeout(r, 0));
  }
}

/* ---------- drawing: after the character, with the studio's own renderer ---------- */
const scaleAbout = (c, k) => { const m = m4I(); m[0] = m[5] = m[10] = k; return m4mul(m4T(c[0], c[1], c[2]), m4mul(m, m4T(-c[0], -c[1], -c[2]))); };
function fitM(it, f) {   // the sliders: about the piece's own middle
  const n = DEPT[it.dept].nudge, c = it.c, D2 = Math.PI/180;
  let m = m4T(c[0] + f.x + (n.x || 0), c[1] + f.y + (n.y || 0), c[2] + f.z + (n.z || 0));
  if (f.ry) m = m4mul(m, m4RY(f.ry*D2)); if (f.rx) m = m4mul(m, m4RX(f.rx*D2)); if (f.rz) m = m4mul(m, m4RZ(f.rz*D2));
  const k = f.s*(n.s || 1); if (k !== 1) { const s = m4I(); s[0] = s[5] = s[10] = k; m = m4mul(m, s); }
  return m4mul(m, m4T(-c[0], -c[1], -c[2]));
}
function glOf(R, it) {
  let rec = it.gl.get(R); if (rec) return rec;
  const meshes = [], nv = it.p.length/3;
  if (nv <= 65535) meshes.push(R.mesh({ p: it.p, n: it.n, t: it.t, i: it.i }));
  else for (let a = 0; a < it.i.length; a += 60000) {   // too many corners for one buffer: in pieces, corner by corner
    const ix = it.i.subarray(a, Math.min(it.i.length, a + 60000)), p = new Float32Array(ix.length*3), n = new Float32Array(ix.length*3), t = new Float32Array(ix.length*2);
    for (let c = 0; c < ix.length; c++) { const v = ix[c]; p.set(it.p.subarray(v*3, v*3 + 3), c*3); n.set(it.n.subarray(v*3, v*3 + 3), c*3); t.set(it.t.subarray(v*2, v*2 + 2), c*2); }
    meshes.push(R.mesh({ p, n, t, i: Array.from({ length: ix.length }, (_, c) => c) })); }
  rec = { meshes, tex: R.tex(it.canvas, undefined, !!it.pixel) }; it.gl.set(R, rec); return rec;   // Sketch's Blocky pieces stay crisp
}
const draw0 = GLR.prototype.draw;
function drawPieces(R, frame, M, P, B = built, Wn = worn) {
  const gl = R.gl, keep = { spec: R.spec, wrap: R.wrap, cut: R.cut, affine: R.affine, snap: R.snap };
  R.wrap = .3; R.spec = Math.min(.35, (keep.spec || 0) + .15);
  for (const dept of Object.keys(B)) { const it = B[dept], w = Wn[dept]; if (!it || !w || (frame && it.frame !== frame)) continue;
    const rec = glOf(R, it), mv = m4mul(M, fitM(it, w.fit));
    if (it.blend) {   // what is solid first; then the see-through parts (lenses) over it, without hiding what is behind them
      R.cut = .9; rec.meshes.forEach(m => draw0.call(R, m, rec.tex, mv, P, [1, 1, 1], false));
      gl.depthMask(false); R.cut = .02; rec.meshes.forEach(m => draw0.call(R, m, rec.tex, mv, P, [1, 1, 1], false)); gl.depthMask(true);
    } else { R.cut = it.mask ? .4 : .02; rec.meshes.forEach(m => draw0.call(R, m, rec.tex, mv, P, [1, 1, 1], false)); }
  }
  R.spec = keep.spec; R.wrap = keep.wrap; R.cut = keep.cut;
}
const any = frame => Object.keys(built).some(k => worn[k] && built[k].frame === frame);
let shots = 0;   // while a saved character's picture is taken, its renderer draws the pieces too
const drawChar1 = GLR.prototype.drawChar;
GLR.prototype.drawChar = function (mv, P, tx) {
  drawChar1.call(this, mv, P, tx);
  if (this.headDims !== VIEW_HEAD || this.headCube || this.headCyl || !(this === V3.r || shots > 0)) return;
  const mk = maker(); if (mk === 'minecraft') return;
  try {
    if (any('head')) drawPieces(this, 'head', m4mul(this.partMV(mv, 'head'), scaleAbout([0, 4, 0], C.CH.headSize || 1)), P);
    if (mk !== 'kenney' && any('body')) drawPieces(this, 'body', this.partMV(mv, 'torso'), P);   // on a Kenney body this call is the head alone: see drawBody
  } catch (e) { if (!drawPieces.err) { drawPieces.err = 1; console.error(e); } }
};
// the Kenney maker calls this once the body is posed: the pieces ride on the chest joint
function drawBody(R, mv, P) {
  try { const k = GrugMerge.kn(), st = stand; if (!k || !k.rig || !k.rig.Sk || !st || !st.kenney || !any('body')) return; drawPieces(R, 'body', m4mul(mv, k.rig.Sk[st.chest]), P); }
  catch (e) { if (!drawBody.err) { drawBody.err = 1; console.error(e); } }
}
if (typeof window.renderThumb === 'function') { const t0 = window.renderThumb; window.renderThumb = function () { shots++; try { return t0.apply(this, arguments); } finally { shots--; } }; }

/* ---------- keeping up with the character: a new head, hair, body or maker means a new fit ---------- */
let lastKey = null, watchT = 0;
function watch() {
  clearTimeout(watchT);
  watchT = setTimeout(() => { const k = standKey(); if (k && k !== lastKey && Object.keys(worn).length) { lastKey = k; rebuild(); } }, 350);
}
addEventListener('grug:studio', watch);
setInterval(() => { const k = standKey(); if (k && k !== lastKey && Object.keys(worn).length) watch(); }, 700);

/* ---------- wearing and taking off ---------- */
async function wear(dept, seed, d0, name, custom) {
  const E = await engine(), d = design(E, dept, seed, d0), keepFit = worn[dept] ? worn[dept].fit : FIT0();
  worn[dept] = { seed, d, name: name || nameOf(E, dept, seed, d), fit: keepFit, custom: !!custom }; save();
  await rebuild(dept); lastKey = standKey(); return worn[dept];
}
function mcOff(dept) { delete mcWorn[dept]; freePiece(mcBuilt[dept]); delete mcBuilt[dept]; save(); }
function takeOff(dept) { const hair = dept === 'hair' && worn.hair; delete worn[dept]; freePiece(built[dept]); delete built[dept]; save(); if (hair) studioHair(true); }

/* ---------- little pictures for the tiles: each piece on its own, by the engines' three.js ----------
   Only for tiles on or near the screen (thumbIO), one at a time with a pause between, so scrolling never stalls.
   A tile that leaves the screen before its turn is dropped from the queue; the newest pictures are kept (THUMB_KEEP). */
const thumbs = new Map(), THUMB_KEEP = 500, want = new Set(); let thumbR = null, thumbBusy = false, thumbIO = null, scrolledAt = 0;
// in two steps, a frame apart, so neither is long: the piece built and baked, then its picture taken
function thumbBake(E, dept, seed, d) {
  const st = standIn(E.GE); if (!st) return null;
  let b; if (dept === 'eyewear') b = E.GE.build(d, st.hm, { seed }); else { E.J.init({ sandy: dept === 'sound' ? st.over : st.sandy, hm: st.hm, env: null }); b = E.J.build(dept, d); }
  const grp = E.GE.bakeSingle(b.root, 256), mesh = grp.children.find(o => o.isMesh); if (!mesh) { try { b.dispose && b.dispose(); } catch (e) {} return null; }
  return { b, mesh };
}
function thumbShot(dept, { b, mesh }) {
  if (!thumbR) { thumbR = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); thumbR.setSize(192, 192, false); thumbR.setClearColor(0, 0); }
  const sc = new THREE.Scene(), src = mesh.material, mat = new THREE.MeshLambertMaterial({ map: src.map, side: THREE.DoubleSide, transparent: !!src.transparent, alphaTest: src.alphaTest || 0 });
  const m = new THREE.Mesh(mesh.geometry, mat); sc.add(m); sc.add(new THREE.AmbientLight(0xffffff, 2.1)); const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(-.4, .8, 1); sc.add(sun);
  const box = new THREE.Box3().setFromObject(m);
  if (dept === 'earrings') {   // a pair is far apart: frame the near one, big
    const P = mesh.geometry.attributes.position, mx = (box.min.x + box.max.x)/2, one = new THREE.Box3(), v = new THREE.Vector3();
    for (let i = 0; i < P.count; i++) if (P.getX(i) > mx) one.expandByPoint(v.fromBufferAttribute(P, i));
    if (!one.isEmpty()) box.copy(one);
  }
  const c = box.getCenter(new THREE.Vector3()), sz = box.getSize(new THREE.Vector3());
  const yaw = dept === 'back' ? Math.PI - .5 : dept === 'earrings' ? -1.1 : dept === 'sound' ? -.7 : -.45, dir = new THREE.Vector3(Math.sin(-yaw), .22, Math.cos(yaw)).normalize();
  const r = Math.max(sz.x, sz.y, sz.z)*.62 || 1, cam = new THREE.OrthographicCamera(-r, r, r, -r, .01, r*20); cam.position.copy(c).addScaledVector(dir, r*8); cam.lookAt(c);
  thumbR.render(sc, cam); const url = thumbR.domElement.toDataURL('image/png');
  try { b.dispose && b.dispose(); mesh.geometry.dispose(); src.map.dispose(); src.dispose(); mat.dispose(); } catch (e) {}
  return url;
}
const tkey = t => t.dataset.dept + '|' + t.dataset.seed;
function picture(t, url) { if (!url || t.querySelector('img')) return; const im = new Image(); im.alt = ''; im.decoding = 'async'; im.src = url; t.appendChild(im); }
function thumbFor(t) {
  const url = thumbs.get(tkey(t)); if (url) { picture(t, url); return; }
  if (!t.dataset.nopic) { want.add(t); pumpThumbs(); }
}
const later = ms => new Promise(r => setTimeout(r, ms));
function pumpThumbs() {
  if (thumbBusy) return;
  if (performance.now() - scrolledAt < 160) { thumbBusy = true; setTimeout(() => { thumbBusy = false; pumpThumbs(); }, 180); return; }   // not while the list is moving
  let t = null;
  for (const x of want) { want.delete(x); if (x.isConnected && x._it && !x.querySelector('img')) { t = x; break; } }
  if (!t) return; thumbBusy = true;
  setTimeout(async () => {
    const key = tkey(t), it = t._it; let url = thumbs.get(key) || null;
    if (!url) try { const E = await engine(), baked = thumbBake(E, it.dept, it.seed, it.d); if (baked) { await later(0); url = thumbShot(it.dept, baked); } if (url) { thumbs.set(key, url); if (thumbs.size > THUMB_KEEP) thumbs.delete(thumbs.keys().next().value); } } catch (e) { console.error('clothing picture', it.dept, e); }
    if (url) picture(t, url); else t.dataset.nopic = '1';
    thumbBusy = false; pumpThumbs();
  }, 12);
}

/* ---------- the catalogue: every piece of every kind, endless, narrowed by kind, colour and words ----------
   Tile n of a kind is always the same piece (seedAt), so a tile, browse() and a saved look agree. "All" takes the kinds
   in turn (glasses 0, earrings 0, … glasses 1, …). A piece's main colours are worked out from its design (partsOf: the
   frame, lenses and strap of glasses; the metal, beads and charms of jewellery; the body of a bag…, each weighed by how
   much of the piece it covers), so a filter keeps only the pieces that look that colour. A filtered list is found ahead
   in idle moments (pump), a few milliseconds at a time. */
const KINDS = DEPTS.map(d => d[0]);
const SWATCH = [['red', 'Red', '#e0413a'], ['orange', 'Orange', '#f2801f'], ['yellow', 'Yellow', '#f5d21f'], ['green', 'Green', '#3aa856'], ['blue', 'Blue', '#2b62d9'],
  ['purple', 'Purple', '#7d3fc4'], ['pink', 'Pink', '#ff6fb0'], ['black', 'Black', '#16161a'], ['white', 'White', '#ffffff'], ['metal', 'Gold and silver', 'linear-gradient(135deg,#e2bd48 0 50%,#c8ccd2 50% 100%)']];
const CATW = { eyewear: 'eyewear glasses eyeglasses specs', earrings: 'earrings earring jewelry jewellery', necklaces: 'necklace necklaces jewelry jewellery',
  sound: 'headphones sound', purses: 'bag bags purse purses handbag', back: 'sword swords blade weapon' };
// words only one kind's pieces have: a search with one of them looks through that kind alone
const ONLY = { eyewear: 'goggles shades sunglasses aviators', earrings: 'studs drops danglers hoops', necklaces: 'choker chokers pendant',
  sound: 'earmuffs muffs earbuds headset cans', purses: 'tote satchel clutch pouch', back: '' };
const STOP = new Set(['a', 'an', 'and', 'the', 'with', 'of', 'in', 'on', 'some', 'for', 'to', 'me', 'i', 'want']);
const hsl = hex => { let s = String(hex || '').replace('#', ''); if (s.length === 3) s = s.replace(/./g, '$&$&'); const v = parseInt(s.slice(0, 6), 16); if (!(v >= 0) || s.length < 6) return null;
  const r = (v >> 16 & 255)/255, g = (v >> 8 & 255)/255, b = (v & 255)/255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn)/2, dd = mx - mn; let h = 0, sat = 0;
  if (dd) { sat = dd/(1 - Math.abs(2*l - 1)); h = mx === r ? ((g - b)/dd) % 6 : mx === g ? (b - r)/dd + 2 : (r - g)/dd + 4; h = (h*60 + 360) % 360; } return [h, sat, l]; };
function famOf(hex) {   // a colour → its family: the swatches' nine, and brown, grey and teal for words
  const c = hsl(hex); if (!c) return null; const [h, s, l] = c;
  if (l < .16) return 'black'; if (s < .16) return l > .82 ? 'white' : l < .3 ? 'black' : 'grey'; if (l > .92) return 'white';
  if (h < 12 || h >= 340) return l > .7 ? 'pink' : 'red'; if (h < 40) return l < .4 || s < .4 ? 'brown' : 'orange'; if (h < 66) return l < .36 ? 'brown' : 'yellow';
  if (h < 165) return 'green'; if (h < 196) return 'teal'; if (h < 255) return 'blue'; if (h < 292) return 'purple'; return 'pink';
}
function metalOf(hex) { const c = hsl(hex); if (!c) return null; const [h, s, l] = c; if (l < .2) return null; if (s < .2) return 'silver'; if (h >= 10 && h < 66 && l < .8) return 'gold'; return null; }
// what a piece is made of: [colour, how much of it, is it metal, or a charm's own families]
function partsOf(E, dept, d) {
  const P = [], add = (hex, w, metal) => { if (hex && w > 0) P.push([hex, w, !!metal]); }, fam = (f, w) => P.push([null, w, false, f]);
  const els = (list, k) => (list || []).forEach(e => { const w = k*(e.size || 1); if (e.k === 'shape') add(e.col, w, e.finish === 'metal');
    else if (e.tint) add(e.tint === 'pastel' ? '#ffc4dc' : e.tint, w); else { const c = E.J.CHARM_BY && E.J.CHARM_BY[e.id], f = (c && c.fam) || []; f.forEach(x => fam(x, w/f.length)); } });
  if (dept === 'eyewear') {
    if (d.pattern === 'tortoise') fam('brown', 3); else { add(d.frame, 3, d.finish === 'metal'); if (d.pattern === 'fade' || d.pattern === 'two') add(d.frame2, 1.5); }
    if (d.mirror < .5 && d.dark >= .15) { const w = (1 + d.dark)*(d.tintB ? .6 : 1); add(d.tint, w); if (d.tintB) add(d.tintB, w); }
    if (d.build >= .66) { add(d.strap, 2); if (d.strapPattern === 'stripes') add(d.strap2, 1); }
  } else if (dept === 'earrings') { els(d.seq || d.items, 2); add(d.metal, d.link !== 'none' || d.mount === 'hook' ? 1.5 : .5, true); }
  else if (dept === 'necklaces') { els(d.items || d.seq, .7); add(d.cordCol, 3.5, d.cord === 'chain'); if (d.alt) add(d.cord2, 1.5, d.cord === 'chain'); }
  else if (dept === 'sound') { const buds = d.kind === 'buds'; add(d.cupCol, 3); if (!buds) { add(d.padCol, 1); add(d.bandCol, 2); } if (d.top && d.top !== 'none') add(d.topCol, 1); add(d.hw, .6, true); if (d.wired) add(d.cordCol, 1); if (d.glow) add(d.glowCol, 1); els(d.charms, .8); }
  else if (dept === 'purses') { add(d.body, 4); if (d.pattern !== 'solid') add(d.body2, 2); add(d.strapCol, 1.5, d.strap === 'chain'); add(d.hw, .6, true); els(d.charms, .8); }
  else if (dept === 'back') { const m = d.finish === 'metal'; if (d.sheath) add(d.sheathCol, 3); else add(d.bladeCol, 3, m); add(d.hiltCol, 1.5, m); add(d.gripCol, 1); if (d.strap) add(d.strapCol, 1); add(d.gemCol, .3); els(d.charms, .8); }
  return P;
}
// → { main: the swatches it matches, words: the colour words it answers to }
function coloursOf(E, it) {
  if (it.cols) return it.cols;
  const w = {}; let tot = 0;
  try { for (const [hex, wt, metal, f0] of partsOf(E, it.dept, it.d)) { const m = metal ? metalOf(hex) : null, f = m ? 'metal' : f0 || famOf(hex); if (!f || f === 'multi') continue; tot += wt; w[f] = (w[f] || 0) + wt; if (m) w[m] = (w[m] || 0) + wt; } } catch (e) {}
  // a colour that covers about a quarter of it or more (and always the biggest) is one of its main colours
  const main = new Set(), words = new Set(), fams = Object.keys(w).filter(f => f !== 'gold' && f !== 'silver').sort((a, b) => w[b] - w[a]);
  fams.forEach((f, i) => { if (i === 0 || w[f]/(tot || 1) >= .28) { main.add(f === 'teal' ? 'blue' : f); words.add(f); } });
  if (main.has('metal')) for (const m of ['gold', 'silver']) if (w[m] && w[m] >= w.metal*.3) words.add(m);
  if (words.has('teal')) words.add('blue'); if (words.has('grey')) words.add('gray'); if (words.has('gold')) words.add('golden');
  return it.cols = { main, words };
}
const stem = w => w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w;
const split = s => String(s || '').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
function wordsOf(E, it) {
  if (it.words) return it.words; const s = new Set(), put = t => split(t).forEach(x => s.add(x));
  put(it.name); put(CATW[it.dept]);
  try { put((it.dept === 'eyewear' ? E.GE.tagsFor(it.d) : E.J.tagsFor(it.dept, it.d)).join(' ')); } catch (e) {}
  coloursOf(E, it).words.forEach(put);
  return it.words = [...s];
}
const wordHit = (w, t) => w.startsWith(t) || stem(w) === stem(t) || w.startsWith(stem(t));
// the kinds a search word names ("headphones", "bag", "goggles", "jewelry"): with All picked, only those are looked through
const kindsNamed = t => KINDS.filter(k => ALIAS[t] === k || ALIAS[stem(t)] === k || split(CATW[k] + ' ' + ONLY[k]).some(w => w === t || stem(w) === stem(t)));
const items = new Map();
function itemAt(E, dept, n) {
  const key = dept + '|' + n; let it = items.get(key); if (it) return it;
  const o = seedAt(dept, n); try { const d = design(E, dept, o.seed, o.d0); it = { dept, n, seed: o.seed, d, name: o.name || nameOf(E, dept, o.seed, d) }; } catch (e) { it = { dept, n, bad: true }; }
  items.set(key, it); if (items.size > 8000) items.delete(items.keys().next().value); return it;
}
const fits = (E, f, it) => (!f.col || coloursOf(E, it).main.has(f.col)) && (!f.q.length || (W0 => f.q.every(t => W0.some(w => wordHit(w, t))))(wordsOf(E, it)));
const BATCH = 12, AHEAD = 36, GIVE_UP = 2500;
let feed = null, E0 = null, pumpOn = false;
const feedKey = () => [UI.dept, UI.col, UI.q.trim().toLowerCase()].join('|');
function makeFeed() {
  const q = split(UI.q).filter(t => !STOP.has(t)); let depts = UI.dept === 'all' ? KINDS.slice() : [UI.dept];
  if (UI.dept === 'all') { const named = new Set(); q.forEach(t => kindsNamed(t).forEach(k => named.add(k))); if (named.size) depts = KINDS.filter(k => named.has(k)); }
  return { key: feedKey(), depts, col: UI.col, q, i: 0, found: [], shown: 0, miss: 0, done: false };
}
function scan(E, f, ms, ahead) {
  const t0 = performance.now(), L = f.depts.length;
  while (!f.done && f.found.length - f.shown < ahead && performance.now() - t0 < ms) {
    const i = f.i++, it = itemAt(E, L === 1 ? f.depts[0] : f.depts[i % L], L === 1 ? i : Math.floor(i/L));
    if (!it.bad && fits(E, f, it)) { f.found.push(it); f.miss = 0; } else if (++f.miss > GIVE_UP) f.done = true;
  }
}
// in idle moments: find the next pieces of the list ahead of the scroll
function pump() {
  if (pumpOn) return; pumpOn = true;
  const go = () => { pumpOn = false; const f = feed, pg = $q('#pgAcc'); if (!f || !E0 || !pg || pg.hidden || f.done || f.found.length - f.shown >= AHEAD) return;
    scan(E0, f, wait ? 12 : 6, AHEAD); maybeFill(); if (f.done) ended(); pump(); };
  // someone is looking at the end of the list: keep looking, a slice a frame; otherwise only in idle moments
  const wait = nearEnd();
  if (wait || !window.requestIdleCallback) setTimeout(go, wait ? 0 : 30); else requestIdleCallback(go, { timeout: 150 });
}
function tileOf(it) {
  const t = document.createElement('button'); t.className = 'tile acc-tile'; t.type = 'button'; t.dataset.dept = it.dept; t.dataset.seed = it.seed; t.title = it.name; t.setAttribute('aria-label', it.name); t._it = it;
  const url = thumbs.get(it.dept + '|' + it.seed); if (url) picture(t, url); else if (thumbIO) thumbIO.observe(t); else thumbFor(t);
  return t;
}
// add the next tiles while the end of the list is less than a screen or so below what is shown
function nearEnd() { const pg = $q('#pgAcc'), s = $q('#accTiles'); if (!pg || pg.hidden || !s) return false; const a = pg.getBoundingClientRect(), b = s.getBoundingClientRect(); return a.height > 0 && b.bottom - a.bottom < Math.max(500, a.height); }
let fillRaf = 0;
function maybeFill() { if (fillRaf) return; fillRaf = requestAnimationFrame(() => { fillRaf = 0; if (nearEnd() && fill()) maybeFill(); }); }
function fill() {
  const f = feed, tiles = $q('#accTiles'); if (!f || !E0 || !tiles) return false;
  if (f.found.length - f.shown < BATCH) scan(E0, f, 14, BATCH);
  const end = Math.min(f.found.length, f.shown + BATCH); if (end <= f.shown) { if (f.done) ended(); else pump(); return false; }
  const frag = document.createDocumentFragment(); for (; f.shown < end; f.shown++) frag.appendChild(tileOf(f.found[f.shown]));
  tiles.appendChild(frag); mark(); if (f.done) ended(); pump(); return true;
}
function ended() { const f = feed, s = $q('#accEnd'); if (s) s.textContent = f && f.done && !f.found.length ? 'Nothing found' : ''; }
function mark() {
  const tiles = $q('#accTiles'); if (!tiles) return;
  tiles.querySelectorAll('.acc-tile[data-seed]').forEach(t => { const w = worn[t.dataset.dept]; t.classList.toggle('on', !!w && w.seed === t.dataset.seed); });
  const none = tiles.querySelector('.tile.none'); if (none) none.classList.toggle('on', !worn[UI.dept]);
}

/* ---------- the tab and its page ---------- */
const UI = { dept: 'all', col: '', q: '', drawn: 0, mineDept: '', pick: '' };
const ALLCAM = { dist: 13, lookY: 3.8, yaw: -.45, pitch: .1 };
const cats = $q('#cats'), panel = $q('#panel');
if (!AGENT && cats && panel && !$q('#pgAcc')) {
  const b = document.createElement('button'); b.className = 'cat'; b.dataset.c = 'acc'; b.title = 'Clothing'; b.setAttribute('aria-label', 'Clothing'); b.innerHTML = ICON + '<span>Clothing</span>';
  b.onclick = () => C.setCat('acc');
  const shirt = cats.querySelector('.cat[data-c="shirt"]'); if (shirt) shirt.after(b); else cats.appendChild(b);
  const pg = document.createElement('section'); pg.className = 'page'; pg.id = 'pgAcc'; pg.hidden = true;
  pg.innerHTML = '<div class="pg-head"><h2>Clothing</h2><p>Glasses, goggles and more. Tap one to wear it.</p></div>'
    + '<div class="acc-filters" id="accFilters"><label class="acc-find"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>'
    + '<input id="accFind" type="search" placeholder="Search" aria-label="Search clothing" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"></label></div>'
    + '<div class="subtabs acc-depts" id="accDepts" role="tablist"></div>'
    + '<div class="acc-cols" id="accCols" role="group" aria-label="Colour"></div>'
    + '<details class="g-card card acc-fit" id="accFit" hidden><summary class="ttl">Make it fit<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></summary><div class="adjust" id="accSliders"></div><button id="accReset" class="g-btn g-btn--sm" type="button">Start over</button></details>'
    + '<div class="tilewrap"><div class="tiles" id="accTiles"></div><p class="acc-wait" id="accEnd" aria-live="polite"></p></div>';
  const steps = panel.querySelector('.kid-steps'); if (steps) panel.insertBefore(pg, steps); else panel.appendChild(pg);
  const depts = $q('#accDepts'), chip = (id, word) => { const t = document.createElement('button'); t.className = 'subtab'; t.type = 'button'; t.dataset.d = id; t.setAttribute('role', 'tab'); t.textContent = word; t.onclick = () => { UI.dept = id; drawPage(); aim(); }; depts.appendChild(t); };
  chip('mine', 'Mine'); chip('all', 'All'); DEPTS.forEach(([id, word]) => chip(id, word));
  const cols = $q('#accCols');
  SWATCH.forEach(([id, word, paint]) => { const s = document.createElement('button'); s.type = 'button'; s.className = 'acc-col' + (id === 'white' || id === 'yellow' || id === 'metal' ? ' light' : ''); s.dataset.col = id; s.title = word; s.setAttribute('aria-label', word); s.setAttribute('aria-pressed', 'false'); s.style.background = paint;
    s.onclick = () => { UI.col = UI.col === id ? '' : id; drawPage(); }; cols.appendChild(s); });
  const find = $q('#accFind'); let findT = 0;
  find.addEventListener('input', () => { clearTimeout(findT); findT = setTimeout(() => { UI.q = find.value; drawPage(); }, 220); });
  find.addEventListener('keydown', e => { if (e.key === 'Enter') { clearTimeout(findT); UI.q = find.value; drawPage(); find.blur(); } });
  const tiles = $q('#accTiles');
  tiles.addEventListener('click', async e => {
    const t = e.target.closest && e.target.closest('.acc-tile[data-seed]'); if (!t || !t._it) return; const it = t._it; UI.pick = it.dept;
    if (worn[it.dept] && worn[it.dept].seed === it.seed) { takeOff(it.dept); mark(); drawFit(); return; }   // tap it again to take it off
    t.classList.add('on'); aim();
    try { await wear(it.dept, it.seed, it.d, it.name); } catch (er) { console.error(er); toast("That one didn't work"); } mark(); drawFit();
  });
  thumbIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) thumbFor(e.target); else want.delete(e.target); }), { root: pg, rootMargin: '240px 0px' }) : null;
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) maybeFill(); }, { root: pg, rootMargin: '0px 0px 600px 0px' }).observe($q('#accEnd').parentNode.appendChild(Object.assign(document.createElement('i'), { className: 'acc-sentinel', ariaHidden: 'true' })));
  pg.addEventListener('scroll', () => { scrolledAt = performance.now(); maybeFill(); }, { passive: true });
  $q('#accReset').onclick = () => { const w = W()[fitDept()]; if (!w) return; w.fit = FIT0(); save(); drawFit(); };
  new MutationObserver(show).observe(document.body, { attributes: true, attributeFilter: ['data-cat', 'class'] });
  show();
}
const fitDept = () => UI.dept === 'mine' ? UI.mineDept : UI.dept === 'all' ? UI.pick : UI.dept;
function aim() { try { const d = DEPT[fitDept()]; C.SCN.t = Object.assign({}, d ? d.cam : ALLCAM); C.SCN.ease = true; } catch (e) {} }
function show() {
  const pg = $q('#pgAcc'); if (!pg) return;
  const mc = document.body.classList.contains('mc'), on = document.body.dataset.cat === 'acc';
  if (on && mc !== !!show.mc) { show.mc = mc; drawPage(); aim(); }   // another maker: the Minecraft one has just Mine
  if (pg.hidden === !on) return; pg.hidden = !on;
  if (on) { drawPage(); aim(); }
}
async function drawPage(force) {
  const tiles = $q('#accTiles'); if (!tiles) return; const mc = isMc(); if (mc) UI.dept = 'mine';
  const run = ++UI.drawn, dept = UI.dept;
  document.querySelectorAll('#accDepts .subtab').forEach(t => { t.hidden = mc && t.dataset.d !== 'mine'; });   // the Minecraft maker: Blocky pieces only
  document.querySelectorAll('#accDepts .subtab').forEach(t => { const on = t.dataset.d === dept; t.classList.toggle('on', on); t.setAttribute('aria-selected', on); });
  document.querySelectorAll('#accCols .acc-col').forEach(s => s.setAttribute('aria-pressed', s.dataset.col === UI.col));
  $q('#accFilters').hidden = $q('#accCols').hidden = dept === 'mine';
  drawFit();
  if (dept === 'mine') { feed = null; want.clear(); ended(); return drawMine(tiles, run); }
  if (!force && feed && feed.key === feedKey() && tiles.querySelector('.acc-tile[data-seed]')) { mark(); maybeFill(); return; }   // the same list: keep it, and where it is scrolled to
  feed = null; want.clear(); ended();
  if (!tiles.children.length) tiles.innerHTML = '<p class="acc-wait">One moment…</p>';
  let E; try { E = await engine(); } catch (e) { console.error(e); tiles.innerHTML = '<p class="acc-wait">Couldn\'t load. Try again in a moment.</p>'; return; }
  if (run !== UI.drawn) return;
  E0 = E; if (thumbIO) thumbIO.disconnect(); tiles.innerHTML = '';
  if (dept !== 'all') { const none = document.createElement('button'); none.className = 'tile none'; none.type = 'button'; none.title = 'None'; none.setAttribute('aria-label', 'None: take it off'); none.onclick = () => { UI.pick = dept; takeOff(dept); mark(); drawFit(); }; tiles.appendChild(none); }
  feed = makeFeed(); fill(); maybeFill();
}
function drawFit() {
  const card = $q('#accFit'), host = $q('#accSliders'); if (!card || !host) return; const w = W()[fitDept()];
  card.hidden = !w; if (!w) return; host.innerHTML = '';
  SLIDERS.forEach(([k, words, lo, hi, step, fmt], n) => {
    const d = document.createElement('label'); d.className = 'sl'; d.innerHTML = `<span>${words}<output></output></span><input id="accSl${n}" class="g-range" type="range" min="${lo}" max="${hi}" step="${step}">`;
    const inp = d.querySelector('input'), out = d.querySelector('output'); inp.value = w.fit[k]; out.textContent = fmt(+w.fit[k]);
    inp.addEventListener('input', () => { const cur = W()[fitDept()]; if (!cur) return; cur.fit[k] = +inp.value; out.textContent = fmt(+inp.value); clearTimeout(drawFit.t); drawFit.t = setTimeout(save, 250); });
    host.appendChild(d);
  });
}

// Mine: what was made in Grug Sketch, and a tile to go and draw one. Tap one to wear it, tap it again to take it off.
async function drawMine(tiles, run) {
  const mc = isMc(), list = (await skList()).filter(r => !!r.pixel === mc); if (run !== UI.drawn) return;
  if (thumbIO) thumbIO.disconnect(); tiles.innerHTML = '';
  const add = document.createElement('a'); add.className = 'tile acc-tile acc-new'; add.href = '/ugc/#accessories'; add.title = 'Draw one in Grug Sketch'; add.setAttribute('aria-label', 'Draw one in Grug Sketch');
  add.innerHTML = '<b aria-hidden="true">+</b><span>Draw</span>'; tiles.appendChild(add);
  const on = r => { const w = (mc ? mcWorn : worn)[r.kind]; return !!w && w.sketch === r.id; };
  const mark = () => tiles.querySelectorAll('.tile[data-id]').forEach(t => t.classList.toggle('on', on(list.find(r => r.id === t.dataset.id))));
  for (const r of list) {
    const t = document.createElement('button'); t.className = 'tile acc-tile'; t.type = 'button'; t.dataset.id = r.id; t.title = r.name; t.setAttribute('aria-label', r.name);
    if (r.thumb) { const im = new Image(); im.alt = ''; im.src = r.thumb; t.appendChild(im); }
    t.onclick = async () => { try { if (on(r)) { mc ? mcOff(r.kind) : takeOff(r.kind); UI.mineDept = ''; } else await wearSketch(r); } catch (e) { console.error(e); toast("That one didn't work"); } mark(); drawFit(); aim(); };
    tiles.appendChild(t);
  }
  mark();
}

/* ---------- the downloads: the pieces go into the .glb files too ---------- */
const glbParse = u8 => { const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength), n = dv.getUint32(12, true), j = JSON.parse(new TextDecoder().decode(u8.subarray(20, 20 + n))), bl = dv.getUint32(20 + n, true); return { j, bin: u8.subarray(28 + n, 28 + n + bl) }; };
function glbPack(j, chunks) {
  let len = 0; for (const c of chunks) len += c.byteLength; j.buffers = [{ byteLength: len }];
  const js = new TextEncoder().encode(JSON.stringify(j)), jp = (4 - js.length % 4) % 4, bp = (4 - len % 4) % 4, total = 28 + js.length + jp + len + bp, out = new Uint8Array(total), dv = new DataView(out.buffer);
  dv.setUint32(0, 0x46546C67, true); dv.setUint32(4, 2, true); dv.setUint32(8, total, true); dv.setUint32(12, js.length + jp, true); dv.setUint32(16, 0x4E4F534A, true); out.set(js, 20); out.fill(32, 20 + js.length, 20 + js.length + jp);
  let o = 20 + js.length + jp; dv.setUint32(o, len + bp, true); dv.setUint32(o + 4, 0x004E4942, true); o += 8; for (const c of chunks) { out.set(c, o); o += c.byteLength; } return out;
}
// add pieces to a .glb: each a node under the named node, its points given by place(piece) → (x, y, z) => [x, y, z] in that node's space
async function glbAdd(u8, adds) {
  if (!adds.length) return u8;
  const { j, bin } = glbParse(u8), chunks = [bin.slice()]; let len = bin.byteLength;
  const pad = () => { const p = (4 - len % 4) % 4; if (p) { chunks.push(new Uint8Array(p)); len += p; } };
  pad();
  const view = (arr, target) => { pad(); const b = new Uint8Array(arr.buffer, arr.byteOffset, arr.byteLength); chunks.push(b); j.bufferViews.push(Object.assign({ buffer: 0, byteOffset: len, byteLength: b.byteLength }, target ? { target } : {})); len += b.byteLength; return j.bufferViews.length - 1; };
  const acc = (arr, type, ct, target, mm) => { const k = { SCALAR: 1, VEC2: 2, VEC3: 3 }[type], a = { bufferView: view(arr, target), componentType: ct, count: arr.length/k, type };
    if (mm) { const lo = Array(k).fill(Infinity), hi = Array(k).fill(-Infinity); for (let i = 0; i < arr.length; i++) { const c = i % k; if (arr[i] < lo[c]) lo[c] = arr[i]; if (arr[i] > hi[c]) hi[c] = arr[i]; } a.min = lo; a.max = hi; } j.accessors.push(a); return j.accessors.length - 1; };
  for (const k of ['samplers', 'textures', 'images', 'materials', 'meshes']) j[k] = j[k] || [];
  for (const { it, node, place, flip, fit } of adds) {
    const host = j.nodes.findIndex(n => n.name === node); if (host < 0) continue;
    const n = it.p.length/3, P = new Float32Array(n*3), N = new Float32Array(n*3), M = fitM(it, fit || worn[it.dept].fit), nm = [M[0], M[1], M[2], M[4], M[5], M[6], M[8], M[9], M[10]];
    for (let v = 0; v < n; v++) { const x = it.p[v*3], y = it.p[v*3 + 1], z = it.p[v*3 + 2], q = place(M[0]*x + M[4]*y + M[8]*z + M[12], M[1]*x + M[5]*y + M[9]*z + M[13], M[2]*x + M[6]*y + M[10]*z + M[14]);
      const a = it.n[v*3], b = it.n[v*3 + 1], c = it.n[v*3 + 2]; let nx = nm[0]*a + nm[3]*b + nm[6]*c, ny = nm[1]*a + nm[4]*b + nm[7]*c, nz = nm[2]*a + nm[5]*b + nm[8]*c; const l = Math.hypot(nx, ny, nz) || 1;
      P[v*3] = q[0]; P[v*3 + 1] = q[1]; P[v*3 + 2] = q[2]; N[v*3] = (flip ? -1 : 1)*nx/l; N[v*3 + 1] = ny/l; N[v*3 + 2] = (flip ? -1 : 1)*nz/l; }
    const png = new Uint8Array(await (await new Promise(r => it.canvas.toBlob(r, 'image/png'))).arrayBuffer());
    j.images.push({ bufferView: view(png), mimeType: 'image/png', name: DEPT[it.dept].word }); j.samplers.push({ magFilter: it.pixel ? 9728 : 9729, minFilter: it.pixel ? 9728 : 9729, wrapS: 33071, wrapT: 33071 }); j.textures.push({ source: j.images.length - 1, sampler: j.samplers.length - 1 });
    j.materials.push(Object.assign({ name: DEPT[it.dept].word, doubleSided: true, pbrMetallicRoughness: { baseColorTexture: { index: j.textures.length - 1 }, metallicFactor: 0, roughnessFactor: .6 } }, it.blend ? { alphaMode: 'BLEND' } : it.mask ? { alphaMode: 'MASK', alphaCutoff: .4 } : {}));
    j.meshes.push({ name: DEPT[it.dept].word, primitives: [{ attributes: { POSITION: acc(P, 'VEC3', 5126, 34962, true), NORMAL: acc(N, 'VEC3', 5126, 34962), TEXCOORD_0: acc(it.t, 'VEC2', 5126, 34962) }, indices: acc(it.i, 'SCALAR', 5125, 34963), material: j.materials.length - 1 }] });
    j.nodes.push({ name: DEPT[it.dept].word, mesh: j.meshes.length - 1 }); (j.nodes[host].children = j.nodes[host].children || []).push(j.nodes.length - 1);
  }
  return glbPack(j, chunks);
}
const piecesOf = frame => Object.keys(built).filter(k => worn[k] && built[k].frame === frame).map(k => built[k]);
// the avatar's own .glb: each part's points are about its joint, turned to face the way Roblox wants (rbxV)
if (typeof window.buildCharacterGLB === 'function' && typeof rbxV === 'function') {
  const b0 = window.buildCharacterGLB;
  window.buildCharacterGLB = async function () {
    const blob = await b0.apply(this, arguments);
    try {
      if (maker() !== 'avatar' || !Object.keys(built).length || V3.headCube) return blob;   // the Kenney file adds its own (kenneyGlb)
      const hs = C.CH.headSize || 1, hj = R6_JOINT.head, flip = rbxV([1, 0, 0])[0] < 0;
      const adds = piecesOf('head').map(it => ({ it, node: R6_NAMES.head, flip, place: (x, y, z) => rbxV([x*hs - hj[0], 4 + (y - 4)*hs - hj[1], z*hs - hj[2]]) }));
      piecesOf('body').forEach(it => adds.push({ it, node: R6_NAMES.torso, flip, place: (x, y, z) => rbxV([x - R6_ROOT[0], y - R6_ROOT[1], z - R6_ROOT[2]]) }));
      if (!adds.length) return blob;
      return new Blob([await glbAdd(new Uint8Array(await blob.arrayBuffer()), adds)], { type: blob.type || 'model/gltf-binary' });
    } catch (e) { console.error(e); return blob; }
  };
}
// the Kenney .glb: head pieces ride on its blocky head (the avatar's own head, carried over point for point), the rest on the chest joint
async function kenneyGlb(u8) {
  try { const k = GrugMerge.kn(), st = stand; if (!k || !k.rig || !st || !st.kenney) return u8;
    const hs = C.CH.headSize || 1, hj = R6_JOINT.head, flip = rbxV([1, 0, 0])[0] < 0, m = k.rig.IB[st.chest];
    const adds = piecesOf('head').map(it => ({ it, node: 'BlockyHead', flip, place: (x, y, z) => rbxV([x*hs - hj[0], 4 + (y - 4)*hs - hj[1], z*hs - hj[2]]) }));
    piecesOf('body').forEach(it => adds.push({ it, node: k.rig.G.names[st.chest], place: (x, y, z) => [m[0]*x + m[4]*y + m[8]*z + m[12], m[1]*x + m[5]*y + m[9]*z + m[13], m[2]*x + m[6]*y + m[10]*z + m[14]] }));
    return adds.length ? glbAdd(u8, adds) : u8; } catch (e) { console.error(e); return u8; }
}

/* ---------- for agents: GrugStudio.accessories, and the `accessories` key of GrugStudio.get() / set() ----------
   The same on both studios. A piece is named by its kind and by which one: a number (its place in the list browse()
   gives), a name from that list, or for glasses a design of the agent's own. Every piece is fitted to the head, hair
   and body by itself; fit() is for the rest (the seven sliders), and check() says how much of a piece the hair hides. */
const slugA = v => String(v).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const kindOf = k => { const d = ALIAS[slugA(k)]; if (!d) throw new Error(`Unknown accessory kind "${k}". Kinds: ${DEPTS.map(x => x[0]).join(', ')} (also: glasses, goggles, necklace, headphones, bag, sword).`); return d; };
const LIMIT = Object.fromEntries(SLIDERS.map(x => [x[0], [x[2], x[3]]]));
const fitOf = f => { const o = {}; for (const k of Object.keys(f || {})) { if (!LIMIT[k]) throw new Error(`Unknown fit key "${k}". Keys: ${Object.keys(LIMIT).join(', ')}.`); const v = +f[k]; if (v !== v) continue; o[k] = Math.min(LIMIT[k][1], Math.max(LIMIT[k][0], v)); } return o; };
const seedAt = (dept, n) => dept === 'eyewear' && n < STARTERS.length ? { seed: 'starter-' + n, d0: STARTERS[n][1], name: STARTERS[n][0] } : { seed: dept + '-' + n };
async function browse(kind, page) {
  const dept = kindOf(kind), E = await engine(), p = Math.max(0, page | 0);
  return Array.from({ length: PER_PAGE }, (_, i) => { const n = p*PER_PAGE + i, o = seedAt(dept, n); try { const d = design(E, dept, o.seed, o.d0); return { n, name: o.name || nameOf(E, dept, o.seed, d) }; } catch (e) { return null; } }).filter(Boolean);
}
async function wearApi(kind, what, fit) {
  const dept = kindOf(kind), E = await engine(); let o = null, custom = false;
  if (what && typeof what === 'object') { if (what.fit && !fit) fit = what.fit;
    if (what.design) { if (dept !== 'eyewear') throw new Error('Only glasses take a design of your own. For the other kinds pick one from GrugStudio.accessories.browse(kind).'); o = { seed: String(what.seed || 'custom-' + JSON.stringify(what.design).length + '-' + E.GE.util.hash(JSON.stringify(what.design))), d0: what.design, name: what.name ? String(what.name).slice(0, 40) : null }; custom = true; }
    else what = what.n != null ? what.n : what.seed != null ? what.seed : what.name; }
  if (!o && typeof what === 'number') o = seedAt(dept, Math.max(0, what | 0));
  if (!o && typeof what === 'string') { const w = slugA(what), m = /^(starter|[a-z]+)-(\d+)$/.exec(what.trim());
    if (m) o = seedAt(dept, +m[2]);
    else { for (let p = 0; p < 4 && !o; p++) { const hit = (await browse(dept, p)).find(x => slugA(x.name) === w) || (await browse(dept, p)).find(x => slugA(x.name).includes(w)); if (hit) o = seedAt(dept, hit.n); }
      if (!o) throw new Error(`No ${DEPT[dept].word.toLowerCase()} called "${what}". await GrugStudio.accessories.browse('${dept}', page) lists them by name` + (dept === 'eyewear' ? ', or pass { design: {…} } to make your own.' : '.')); } }
  if (!o) throw new Error('Say which one: a number or a name from GrugStudio.accessories.browse(kind)' + (dept === 'eyewear' ? ', or { design: {…} }.' : '.'));
  await wear(dept, o.seed, o.d0, o.name, custom);
  if (fit) Object.assign(worn[dept].fit, FIT0(), fitOf(fit)); save(); ping();
  return check(dept);
}
const ping = () => { try { dispatchEvent(new CustomEvent('grug:studio', { detail: { what: 'accessories' } })); } catch (e) {} if ($q('#pgAcc') && !$q('#pgAcc').hidden) mark(); };
// what is worn, as get() gives it and set() takes it back
function summary() {
  const o = {}; for (const k of Object.keys(worn)) { const w = worn[k], m = /-(\d+)$/.exec(w.seed);
    o[k] = Object.assign(w.custom ? { name: w.name, design: w.d } : { n: m ? +m[1] : 0, name: w.name }, { fit: Object.assign({}, w.fit) }); }
  return o;
}
async function applyAll(a) {
  a = a || {}; const want = {}; for (const k of Object.keys(a)) want[kindOf(k)] = a[k];
  for (const [dept] of DEPTS) { const v = want[dept];
    if (v == null || v === false) { if (worn[dept]) takeOff(dept); continue; }
    const cur = worn[dept], same = cur && typeof v === 'object' && (v.design ? cur.custom && JSON.stringify(v.design) === JSON.stringify(cur.d) : !cur.custom && v.n != null && seedAt(dept, v.n).seed === cur.seed);
    if (same) { if (v.fit) { cur.fit = Object.assign(FIT0(), fitOf(v.fit)); save(); } } else { if (worn[dept]) worn[dept].fit = FIT0(); await wearApi(dept, v, typeof v === 'object' ? v.fit : null); } }
  ping();
}
// how a piece sits: its fit, and for a head piece how much of it the hair covers (0 to 1; for glasses, of their front)
function check(kind) {
  if (kind == null) return Object.keys(worn).map(k => check(k));
  const dept = kindOf(kind), w = worn[dept], it = built[dept]; if (!w) return null;
  const out = { kind: dept, name: w.name, on: DEPT[dept].frame, fit: Object.assign({}, w.fit) };
  try { const st = stand; if (it && it.frame === 'head' && st && st.sandy.n3.hairMesh && st.hairOnly) {
    const M = fitM(it, w.fit), v = new THREE.Vector3(); let n = 0, hid = 0;
    for (let i = 0; i < it.p.length; i += 3*Math.max(1, Math.floor(it.p.length/3/1500))) { const x = it.p[i], y = it.p[i + 1], z = it.p[i + 2], q = [M[0]*x + M[4]*y + M[8]*z + M[12], M[1]*x + M[5]*y + M[9]*z + M[13], M[2]*x + M[6]*y + M[10]*z + M[14]];
      if (dept === 'eyewear' && q[2] < HC[2] + .35) continue; n++; v.set((q[0] - HC[0])*KH, (q[1] - HC[1])*KH, (q[2] - HC[2])*KH); if (st.hairOnly(v)) hid++; }
    out.hiddenByHair = n ? +(hid/n).toFixed(2) : 0; } else if (it && it.frame === 'head') out.hiddenByHair = 0; } catch (e) {}
  return out;
}
S.accessories = {
  kinds: DEPTS.map(d => ({ kind: d[0], word: d[1], on: d[2] })), fitKeys: Object.fromEntries(SLIDERS.map(x => [x[0], { what: x[1], min: x[2], max: x[3] }])),
  glasses: STARTERS.map((x, n) => ({ n, name: x[0] })), browse, wear: wearApi, check, list: summary,
  fit: (kind, f) => { const dept = kindOf(kind), w = worn[dept]; if (!w) throw new Error(`No ${dept} is worn.`); Object.assign(w.fit, fitOf(f)); save(); if (UI.dept === dept) drawFit(); ping(); return check(dept); },
  remove: kind => { const dept = kindOf(kind); takeOff(dept); if ($q('#pgAcc') && !$q('#pgAcc').hidden) drawPage(); ping(); return summary(); },
  clear: () => { Object.keys(worn).forEach(takeOff); ping(); return {}; },
  look: kind => { UI.dept = kindOf(kind); aim(); return check(kind); },
  help: 'await GrugStudio.accessories.wear(kind, which, fit?) · browse(kind, page) · fit(kind, { y, z, x, rx, ry, rz, s }) · check(kind?) · remove(kind) · clear() · look(kind). Kinds: eyewear, earrings, necklaces, sound (headphones), purses (bags), back (swords).'
};
{ const get0 = S.get, set0 = S.set, opt0 = S.options;
  S.get = function () { return Object.assign(get0.apply(this, arguments), { accessories: summary() }); };
  S.set = async function (r) {
    const out = await set0.apply(this, arguments);
    if (r && 'accessories' in r) await applyAll(r.accessories); else if (r && r.reset) Object.keys(worn).forEach(takeOff);
    const k = standKey(); if (k && k !== lastKey && Object.keys(worn).length) { lastKey = k; await rebuild(); }   // a new head or hair: the pieces are fitted again before this returns
    return Object.assign(out, { accessories: summary() });
  };
  if (opt0) S.options = function () { return Object.assign(opt0.apply(this, arguments), { accessories: { kinds: S.accessories.kinds.map(k => k.kind), glasses: STARTERS.map(x => x[0]), fit: S.accessories.fitKeys,
    note: 'Glasses, goggles, earrings, necklaces, headphones, bags and swords. await GrugStudio.accessories.browse(kind) lists the pieces of a kind by name; wear one with set({ accessories: { eyewear: "Ski goggles" } }) or accessories.wear(kind, which). Then accessories.check() and a screenshot, and accessories.fit(kind, {…}) if it needs moving.' } }); }; }

/* ---------- for other layers and for looking around from the console ---------- */
// the catalogue for other pages (the new body's editor, character/wip/): tile n of a kind, its colours and its picture,
// the same pieces, names, colour swatches and pictures as the Clothing tab here
const catalog = {
  kinds: () => DEPTS.map(d => ({ id: d[0], word: d[1] })), swatches: () => SWATCH.map(x => x.slice()),
  async item(dept, n) { const E = await engine(), it = itemAt(E, kindOf(dept), n | 0); if (it.bad) return null; const c = coloursOf(E, it); return { dept: it.dept, n: it.n, name: it.name, colours: [...c.main], words: wordsOf(E, it) }; },
  // the next count pieces of a kind from tile `from` on that match { col, q } (a swatch id, search words): { items, next }
  async find(dept, from, count, f) { const E = await engine(), k = kindOf(dept), F = { col: f && f.col || null, q: split(f && f.q || '') }, out = []; let n = from | 0;
    for (let tries = 0; out.length < count && tries < count * 40; tries++, n++) { const it = itemAt(E, k, n); if (!it.bad && fits(E, F, it)) out.push({ dept: k, n, name: it.name, colours: [...coloursOf(E, it).main] }); }
    return { items: out, next: n }; },
  async thumb(dept, n) { const k = kindOf(dept), E = await engine(), it = itemAt(E, k, n | 0); if (it.bad) return null; const key = k + '|' + it.seed;
    let url = thumbs.get(key); if (url) return url; const baked = thumbBake(E, k, it.seed, it.d); if (!baked) return null; await later(0); url = thumbShot(k, baked);
    if (url) { thumbs.set(key, url); if (thumbs.size > THUMB_KEEP) thumbs.delete(thumbs.keys().next().value); } return url; },
};
window.GrugAcc = { catalog, DEPTS: DEPTS.map(d => d[0]), worn: () => JSON.parse(JSON.stringify(worn)), wear, takeOff: d => { takeOff(d); if ($q('#pgAcc') && !$q('#pgAcc').hidden) drawPage(); },
  // the Avatar Maker app (/avatar-maker/, src/avatar-maker/): wear a piece just made in Sketch without leaving the page,
  // and what a .grugavatar file carries: the worn list as it is, and the Sketch pieces in it (kept here as imported,
  // so they are worn but not listed in Mine, which shows only Sketch's own Catalog)
  wearSketchId: async id => { const r = await skGet(id); if (!r) return null; UI.dept = 'mine'; C.setCat('acc'); await wearSketch(r); drawPage(); aim(); return r.name; },
  sketchRecord: skGet,
  putSketch: async r => { if (!r || !r.id || await skGet(r.id)) return; const d = await skDb();
    await new Promise((ok, no) => { const t = d.transaction('pieces', 'readwrite'); t.objectStore('pieces').put(Object.assign({}, r, { imported: true })); t.oncomplete = ok; t.onerror = t.onabort = () => no(t.error); }); },
  restore: async w => { Object.keys(worn).forEach(takeOff); for (const k of Object.keys(w || {})) if (DEPT[k] && w[k] && w[k].seed) worn[k] = JSON.parse(JSON.stringify(w[k]));
    if (worn.hair) studioHair(false); save();
    // a rebuild started by the new head or hair can overtake this one (the newest wins): try again until every piece is built
    for (let i = 0; i < 6; i++) { await rebuild(); if (Object.keys(worn).every(k => built[k])) break; await new Promise(r => setTimeout(r, 350)); }
    lastKey = standKey(); if ($q('#pgAcc') && !$q('#pgAcc').hidden) drawPage(); return summary(); },
  fit: (dept, f) => { const w = worn[dept]; if (!w) return null; Object.assign(w.fit, f || {}); save(); if (UI.dept === dept) drawFit(); return Object.assign({}, w.fit); },
  shoot: fn => { shots++; try { return fn(); } finally { shots--; } },   // draw the pieces on another renderer's picture (itchpack.js)
  open: dept => { if (DEPT[dept]) UI.dept = dept; C.setCat('acc'); if (DEPT[dept]) { drawPage(); aim(); } }, drawBody, kenneyGlb, drawMc, mcGlb, mcWorn: () => JSON.parse(JSON.stringify(mcWorn)), rebuild, engine, built: () => built, ready: () => rebuild() };
if (Object.keys(mcWorn).length) setTimeout(() => mcBuild(), 700);
if (Object.keys(worn).length) setTimeout(() => { if (worn.hair) studioHair(false); rebuild().then(() => { lastKey = standKey(); }); }, 600);
{ const want = new URLSearchParams(location.search).get('wear');
  if (want && !AGENT) Promise.resolve(S.whenReady).then(async () => {
    const r = await skGet(want); try { history.replaceState(null, '', location.pathname); } catch (e) {}
    if (!r) { toast("Couldn't find that piece"); return; }
    if (r.pixel && !isMc() && window.GrugMerge) GrugMerge.setMake('minecraft');
    UI.dept = 'mine'; C.setCat('acc'); await wearSketch(r); drawPage(); aim(); toast('Wearing ' + r.name);
  }); }
})();
