/* Made clothes for the new body (character/wip): procedural shirts, pants, skirts, dresses, bell sleeves, belts and
   keychain charms. Read src/character/wip/README.md ("Made clothes").

   Nothing is listed here: the colours come from the accessory engines' themes (GrugJewelry.THEMES), the patterns from
   their pattern sheet (GRUG_PATTERNS) and the charms from their charm set (GrugJewelry.CHARMS), all read at runtime from
   character/acc/ through the hidden studio frame (GrugAcc.engine()).

   A design is plain data (DESIGN below: kinds, colours, pattern, details), so it saves in the character's JSON and is
   drawn again the same way. What it makes:
   - a shirt and a pants template (585 x 559, the Roblox layout), handed to the page as if uploaded: the atlas, the
     texture looks, the bell-bottom pants legs and the exports all work on them unchanged;
   - shapes the templates can't give: a skirt (also the bottom of a dress), bell sleeves on the forearms, a belt and a
     keychain charm. Each is fitted to her body as the sliders have it (measured from the mesh, rebuilt when they change)
     and skinned to her skeleton, so it moves with every animation. */

const TAU = Math.PI * 2;
const rngOf = seed => { let a = seed >>> 0 || 1; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const hexRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const rgbHex = c => '#' + c.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const lum = h => { const [r, g, b] = hexRgb(h); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; };
const shade = (h, k) => rgbHex(hexRgb(h).map(v => k < 0 ? v * (1 + k) : v + (255 - v) * k));
const mix = (a, b, t) => rgbHex(hexRgb(a).map((v, i) => v + (hexRgb(b)[i] - v) * t));
const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export const TOPS = [['tee', 'Tee'], ['long', 'Long sleeves'], ['bell', 'Bell sleeves'], ['tank', 'Tank'], ['crop', 'Crop'], ['none', 'None']];
export const BOTTOMS = [['pants', 'Pants'], ['shorts', 'Shorts'], ['skirt', 'Skirt'], ['dress', 'Dress'], ['none', 'None']];
const TOP_DETAILS = ['plain', 'stripes', 'band', 'placket', 'chevron', 'blocks', 'raglan', 'emblem', 'sides'];
const BOTTOM_DETAILS = ['plain', 'sidestripe', 'cuffs', 'pockets', 'patches', 'blocks', 'cargo'];
const SKIRT_SHAPES = [['aline', 'A-line'], ['pleated', 'Pleated'], ['tiered', 'Tiered'], ['pencil', 'Pencil']];

export function makeClothes(ctx) {
  const { THREE, soft, state, el, $, pills, slider, toast, body, B, root, morphed, ramp, outlineMat, OUTLINE, getFrame, setLegs, wardClear, paintAtlas, AW, CLEAR_X, onDesign } = ctx;
  let J = null, PAT = null, ready = null; const CHARM_IMG = {};
  let design = null;                  // the current design (null: none made yet)
  let myShirt = null, myPants = null; // the canvases handed to the page: when state.shirt / state.pants is something else, that part is off

  // ---------- the sources: themes, patterns and charms from the accessory engines ----------
  function load() {
    if (ready) return ready;
    ready = (async () => {
      let W = getFrame();
      for (let i = 0; i < 600 && !(W && W.GrugAcc); i++) { await new Promise(r => setTimeout(r, 100)); W = getFrame(); }   // the hidden studio is still loading
      if (!W || !W.GrugAcc) throw new Error('studio not ready');
      ({ J } = await W.GrugAcc.engine());
      const P = W.GRUG_PATTERNS, img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = P.src; });
      const c = el('canvas', { width: img.width, height: img.height }), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
      PAT = { n: P.n, cols: P.cols, T: P.tile, data: x.getImageData(0, 0, c.width, c.height), w: c.width, cache: new Map() };
      // the charms' own pictures (with their sticker outline), loaded once
      await Promise.all(J.CHARMS.filter(c => c && c.id).map(c => new Promise(ok => { const i = new Image(); i.onload = () => { CHARM_IMG[c.id] = i; ok(); }; i.onerror = () => ok(); i.src = c.outline || c.src; })));
    })().catch(e => { ready = null; throw e; });
    return ready;
  }
  const THEME_IDS = () => Object.keys(J.THEMES);
  // a pattern tile as a see-through overlay in one colour: the pattern's dark parts become the colour (at most K of the way)
  function patTile(idx, col, K = 0.55) {
    const key = idx + col + K; if (PAT.cache.has(key)) return PAT.cache.get(key);
    const T = PAT.T, c = el('canvas', { width: T, height: T }), x = c.getContext('2d'), im = x.createImageData(T, T), [r, g, b] = hexRgb(col);
    const ox = (idx % PAT.cols) * T, oy = Math.floor(idx / PAT.cols) * T, D = PAT.data.data;
    for (let y = 0; y < T; y++) for (let xx = 0; xx < T; xx++) { const L = D[((oy + y) * PAT.w + ox + xx) * 4] / 255, p = (y * T + xx) * 4; im.data[p] = r; im.data[p + 1] = g; im.data[p + 2] = b; im.data[p + 3] = Math.round((1 - L) * K * 255); }
    x.putImageData(im, 0, 0); PAT.cache.set(key, c); return c;
  }
  function patFill(x, idx, col, px) {   // a CanvasPattern scaled so one tile is px wide
    const p = x.createPattern(patTile(idx, col), 'repeat'); p.setTransform(new DOMMatrix().scale(px / PAT.T)); return p;
  }

  // ---------- a random design ----------
  function pick(r, a) { return a[Math.floor(r() * a.length)]; }
  function wpick(r, o) { let s = 0; for (const k in o) s += o[k]; let t = r() * s; for (const k in o) { t -= o[k]; if (t <= 0) return k; } return Object.keys(o)[0]; }
  function palette(r, themeId) {
    const T = J.THEMES[themeId], cols = T.cols.slice(), metal = T.metal && T.metal.length ? pick(r, T.metal) : '#c8ccd2';
    const main = pick(r, cols); let acc = pick(r, cols.filter(c => c !== main)) || shade(main, -0.4);
    if (Math.abs(lum(acc) - lum(main)) < 0.15) acc = lum(main) > 0.5 ? shade(acc, -0.45) : shade(acc, 0.55);
    let trim = pick(r, cols.filter(c => c !== main && c !== acc)) || '#f4f4f2';
    const patCol = r() < 0.5 ? (lum(main) > 0.55 ? shade(main, -0.45) : shade(main, 0.6)) : acc;
    return { main, acc, trim, patCol, metal };
  }
  function charmFor(r, themeId) {
    const all = J.CHARMS.filter(c => c && c.id), mine = all.filter(c => c.theme === themeId);
    return (mine.length && r() < 0.7 ? pick(r, mine) : pick(r, all)).id;
  }
  function randomPart(r, themeId, which) {
    const p = palette(r, themeId), d = Object.assign({}, p, { pat: r() < 0.45 ? Math.floor(r() * PAT.n) : -1, patPx: Math.round(18 + r() * 26) });
    if (which === 'top') {
      d.kind = wpick(r, { tee: 3, long: 2, bell: 1.6, tank: 1.2, crop: 1.6 });
      d.detail = pick(r, TOP_DETAILS); d.hem = r() < 0.6; d.cuffs = r() < 0.6; d.bell = 0.35 + r() * 0.5;
      if (d.detail === 'emblem') d.charm = charmFor(r, themeId);
    } else {
      d.kind = wpick(r, { pants: 3, shorts: 1.6, skirt: 2, dress: 1.4 });
      d.detail = pick(r, BOTTOM_DETAILS); d.waist = r() < 0.7;
      d.shape = pick(r, SKIRT_SHAPES)[0]; d.len = d.kind === 'dress' ? 0.3 + r() * 0.55 : 0.15 + r() * 0.6; d.flare = d.shape === 'pencil' ? 0.05 : 0.25 + r() * 0.6; d.fit = d.shape === 'pencil' ? 0.05 : 0.15 + r() * 0.5;
      d.legs = wpick(r, { bell: 2, straight: 1.5, tight: 1 }); d.legWidth = 0.3 + r() * 0.7; d.legFrom = 0.3 + r() * 0.6; d.legLoose = r() * 0.5;
    }
    return d;
  }
  function randomDesign(seed, keep) {
    const r = rngOf(seed), theme = pick(r, THEME_IDS());
    const d = { kind: 'grug-made-clothes', version: 1, seed, theme, top: randomPart(r, theme, 'top'), bottom: randomPart(r, theme, 'bottom') };
    d.belt = { on: r() < 0.45, col: r() < 0.5 ? '#2a1d16' : shade(d.bottom.acc, -0.3), metal: d.top.metal };
    d.charm = { on: d.belt.on && r() < 0.75, id: charmFor(r, theme) };
    if (d.bottom.kind === 'dress') { d.top.kind = d.top.kind === 'crop' ? 'tee' : d.top.kind; d.belt.on = r() < 0.5; }
    if (keep) for (const k of keep) d[k] = JSON.parse(JSON.stringify(design[k]));
    return d;
  }

  // ---------- painting the templates ----------
  const TPL = ctx.TPL;
  const SHOULDER_TOP = 1.56, LEG_LOW = 0.07;
  const hemZ = () => state.shortTop ? 1.10 : 0.875;
  const torsoV = z => (SHOULDER_TOP - z) / (SHOULDER_TOP - hemZ());     // a height on the torso panels: 0 at the shoulders' top, 1 at the top's hem
  const legV = z => (hemZ() - z) / (hemZ() - LEG_LOW);                  // on the leg panels: 0 at the hem (the waist), 1 at the ankle
  function base(d) { return { main: d.main, acc: d.acc, trim: d.trim, pat: d.pat, patCol: d.patCol, patPx: d.patPx }; }
  // fill a rect's rows v0..v1 (0..1 of its height) with the main colour and the pattern
  function cloth(x, R, v0, v1, d, col) {
    const [rx, ry, rw, rh] = R, y0 = ry + Math.round(rh * Math.max(0, v0)), y1 = ry + Math.round(rh * Math.min(1, v1)); if (y1 <= y0) return;
    x.fillStyle = col || d.main; x.fillRect(rx, y0, rw, y1 - y0);
    if (d.pat >= 0 && !col) { x.fillStyle = patFill(x, d.pat, d.patCol, d.patPx); x.fillRect(rx, y0, rw, y1 - y0); }
  }
  function band(x, R, v, px, col) { const [rx, ry, rw, rh] = R, y = ry + Math.round(rh * v); x.fillStyle = col; x.fillRect(rx, Math.max(ry, y - px / 2), rw, px); }
  const SIDES4 = ['F', 'B', 'L', 'R'];

  // underwear: a bra when there's no top, briefs under a skirt, a dress or nothing, in the underwear colour
  function paintBra(col) {
    const c = el('canvas', { width: 585, height: 559 }), x = c.getContext('2d'), u = { main: col, pat: -1 };
    for (const s of SIDES4) cloth(x, TPL.torso[s], torsoV(1.43), torsoV(1.24), u);
    for (const s of ['F', 'B']) { const [rx, ry, rw, rh] = TPL.torso[s]; x.fillStyle = col; for (const sx of [0.28, 0.72]) x.fillRect(rx + rw * sx - 4, ry, 8, rh * torsoV(1.43)); }
    x.fillStyle = shade(col, -0.25); for (const s of SIDES4) band(x, TPL.torso[s], torsoV(1.24), 4, shade(col, -0.25));
    return c;
  }
  function paintBriefs(x, col) {
    const u = { main: col, pat: -1 }, v0 = Math.max(0, legV(0.97)), v1 = legV(0.80);
    for (const set of ['right', 'left']) { for (const s of SIDES4) cloth(x, TPL[set][s], v0, v1, u); for (const s of SIDES4) band(x, TPL[set][s], v0 + 0.01, 4, shade(col, -0.25)); }
    if (!state.shortTop) for (const s of SIDES4) cloth(x, TPL.torso[s], torsoV(0.97), 1, u);
  }
  function paintShirt(t) {
    const c = el('canvas', { width: 585, height: 559 }), x = c.getContext('2d');
    if (!t || t.kind === 'none') return paintBra(design.under || '#f4f4f2');
    const vEnd = t.kind === 'crop' ? torsoV(1.27) : 1;
    // the torso
    for (const s of SIDES4) cloth(x, TPL.torso[s], 0, vEnd, t, t.detail === 'sides' && (s === 'L' || s === 'R') ? t.acc : null);
    cloth(x, TPL.torso.U, 0, 1, t); if (vEnd >= 1) cloth(x, TPL.torso.D, 0, 1, t);
    // the sleeves: how far down the arm (0 the shoulder, 1 the wrist)
    const sl = { tee: 0.4, long: 1, bell: 1, tank: 0, crop: t.cuffs ? 0.32 : 0 }[t.kind] ?? 0.4;
    for (const set of ['right', 'left']) {
      if (sl > 0) { for (const s of SIDES4) cloth(x, TPL[set][s], 0, sl, t, t.detail === 'raglan' ? t.acc : null); cloth(x, TPL[set].U, 0, 1, t, t.detail === 'raglan' ? t.acc : null); if (sl >= 1) cloth(x, TPL[set].D, 0, 1, t); }
      if (sl > 0 && t.cuffs) for (const s of SIDES4) band(x, TPL[set][s], sl - 0.03, 7, t.trim);
      if (sl > 0 && t.detail === 'stripes') for (const s of SIDES4) for (const v of [0.18, 0.3]) if (v < sl - 0.06) band(x, TPL[set][s], v, 5, t.acc);
    }
    // details on the front (and round the body)
    const F = TPL.torso.F, [fx, fy, fw, fh] = F;
    if (t.detail === 'stripes') for (const s of SIDES4) for (const v of [0.42, 0.56, 0.7]) if (v < vEnd - 0.06) band(x, TPL.torso[s], v, 9, t.acc);
    if (t.detail === 'band') for (const s of SIDES4) band(x, TPL.torso[s], Math.min(vEnd - 0.12, torsoV(1.36)), 18, t.acc);
    if (t.detail === 'blocks') for (const s of SIDES4) cloth(x, TPL.torso[s], Math.min(vEnd, torsoV(1.24)), vEnd, t, t.acc);
    if (t.detail === 'placket') { x.fillStyle = t.acc; x.fillRect(fx + fw / 2 - 6, fy + 18, 12, fh * vEnd - 18); x.fillStyle = t.trim; for (let y = fy + 30; y < fy + fh * vEnd - 8; y += 20) { x.beginPath(); x.arc(fx + fw / 2, y, 3.2, 0, TAU); x.fill(); } }
    if (t.detail === 'chevron') { x.strokeStyle = t.acc; x.lineWidth = 12; x.beginPath(); x.moveTo(fx, fy + fh * 0.25); x.lineTo(fx + fw / 2, fy + fh * Math.min(vEnd - 0.1, 0.62)); x.lineTo(fx + fw, fy + fh * 0.25); x.stroke(); }
    if (t.detail === 'emblem' && t.charm) {
      const im = CHARM_IMG[t.charm]; if (im) { const s = 46; x.drawImage(im, fx + fw / 2 - s / 2, fy + fh * Math.min(0.48, vEnd * 0.55) - s / 2, s, s); }
    }
    if (t.hem) for (const s of SIDES4) band(x, TPL.torso[s], vEnd - 0.025, 8, t.trim);
    return c;
  }
  function paintPants(b, top) {
    const c = el('canvas', { width: 585, height: 559 }), x = c.getContext('2d');
    if (!b || b.kind === 'none' || b.kind === 'skirt' || b.kind === 'dress') { paintBriefs(x, design.under || '#f4f4f2'); return c; }
    const under = false, d = b;
    const vEnd = b.kind === 'shorts' ? legV(0.62) : 1;
    for (const s of SIDES4) cloth(x, TPL.torso[s], 0, 1, d); cloth(x, TPL.torso.D, 0, 1, d);
    for (const set of ['right', 'left']) {
      const outer = set === 'right' ? 'R' : 'L';
      for (const s of SIDES4) cloth(x, TPL[set][s], 0, vEnd, d);
      cloth(x, TPL[set].U, 0, 1, d); if (vEnd >= 1) cloth(x, TPL[set].D, 0, 1, d);
      if (under) continue;
      if (b.detail === 'blocks') for (const s of SIDES4) cloth(x, TPL[set][s], Math.max(0.05, vEnd * 0.55), vEnd, b, b.acc);
      if (b.detail === 'sidestripe') { const [rx, ry, rw, rh] = TPL[set][outer]; x.fillStyle = b.acc; x.fillRect(rx + rw / 2 - 9, ry, 6, rh * vEnd); x.fillRect(rx + rw / 2 + 3, ry, 6, rh * vEnd); }
      if (b.detail === 'cuffs' || b.kind === 'shorts') for (const s of SIDES4) band(x, TPL[set][s], vEnd - 0.03, b.kind === 'shorts' ? 7 : 12, b.trim);
      if (b.detail === 'patches') { const [rx, ry, rw, rh] = TPL[set].F, v = legV(0.48); if (v < vEnd) { x.fillStyle = b.acc; x.fillRect(rx + 12, ry + rh * v - 12, rw - 24, 24); } }
      if (b.detail === 'pockets') { const [rx, ry, rw, rh] = TPL[set].F; x.strokeStyle = b.acc; x.lineWidth = 3; x.beginPath(); x.moveTo(set === 'right' ? rx + rw - 4 : rx + 4, ry + 8); x.quadraticCurveTo(rx + rw / 2, ry + 16, set === 'right' ? rx + 6 : rx + rw - 6, ry + 28); x.stroke(); }
      if (b.detail === 'cargo') { const [rx, ry, rw, rh] = TPL[set][outer], v = legV(0.66); if (v < vEnd - 0.1) { x.fillStyle = shade(b.main, -0.18); x.fillRect(rx + 12, ry + rh * v - 16, rw - 24, 30); x.fillStyle = b.acc; x.fillRect(rx + 12, ry + rh * v - 16, rw - 24, 6); } }
      if (b.waist) { for (const s of SIDES4) band(x, TPL[set][s], 0.02, 8, b.trim); }
    }
    return c;
  }

  // ---------- measuring her: the body's skin (not the hidden outfit pieces), as the sliders have it ----------
  const G = body.geometry, NV = G.attributes.position.count, UV1 = G.attributes.uv1 || G.attributes.uv2;
  const boneOf = new Array(NV);
  { const si = G.attributes.skinIndex, sw = G.attributes.skinWeight;
    for (let i = 0; i < NV; i++) { let best = 0, bj = 0; for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (w > best) { best = w; bj = si.getComponent(i, k); } } boneOf[i] = body.skeleton.bones[bj].name; } }
  const skinV = []; for (let i = 0; i < NV; i++) if (!UV1 || UV1.getX(i) < (CLEAR_X - 2) / AW) skinV.push(i);
  let cloud = null, cloudKey = '';
  function measure() {   // every skin vertex where the sliders put it (rest pose)
    const k = body.morphTargetInfluences.join(); if (k === cloudKey && cloud) return cloud; cloudKey = k;
    const v = new THREE.Vector3(), P = new Float32Array(skinV.length * 3);
    skinV.forEach((i, n) => { morphed(body, i, v); P[n * 3] = v.x; P[n * 3 + 1] = v.y; P[n * 3 + 2] = v.z; });
    return (cloud = P);
  }
  // how far her surface reaches from a centre line, by angle (0 = front, +z), in a band of heights
  function envelope(y0, y1, cx, cz, NA, keep) {
    const P = measure(), r = new Float32Array(NA);
    skinV.forEach((i, n) => { const y = P[n * 3 + 1]; if (y < y0 || y > y1 || (keep && !keep(boneOf[i]))) return;
      const dx = P[n * 3] - cx, dz = P[n * 3 + 2] - cz, a = (Math.atan2(dx, dz) + TAU) % TAU, k = Math.floor(a / TAU * NA) % NA, d = Math.hypot(dx, dz);
      for (const kk of [k - 1, k, k + 1]) { const j = (kk + NA) % NA; if (d > r[j]) r[j] = d; } });
    // fill gaps from neighbours, then soften round the ring
    for (let pass = 0; pass < 2; pass++) for (let j = 0; j < NA; j++) if (!r[j]) r[j] = Math.max(r[(j + 1) % NA], r[(j + NA - 1) % NA]);
    for (let pass = 0; pass < 2; pass++) { const c = r.slice(); for (let j = 0; j < NA; j++) r[j] = (c[(j + NA - 1) % NA] + 2 * c[j] + c[(j + 1) % NA]) / 4; }
    return r;
  }
  const notArm = n => !/arm|hand|shoulder/i.test(n);
  function centreZ(y0, y1) { const P = measure(); let s = 0, n = 0; skinV.forEach((i, k) => { const y = P[k * 3 + 1]; if (y > y0 && y < y1 && notArm(boneOf[i]) && Math.abs(P[k * 3]) < 0.3) { s += P[k * 3 + 2]; n++; } }); return n ? s / n : 0; }

  // ---------- skinned pieces: built in the body's own space and bound to its skeleton ----------
  const boneIx = n => body.skeleton.bones.indexOf(B(n));
  const flatCloth = (map, back = 0.62) => { const m = new THREE.MeshToonMaterial({ map, gradientMap: ramp, side: THREE.DoubleSide });
    m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>\n  if (!gl_FrontFacing) diffuseColor.rgb *= ${back.toFixed(2)};`)
      .replace('#include <opaque_fragment>', 'outgoingLight = diffuseColor.rgb;\n#include <opaque_fragment>'); }; return m; };
  function skinned(geo, mat, outline = true) {
    const m = new THREE.SkinnedMesh(geo, mat); m.bind(body.skeleton, body.bindMatrix); m.frustumCulled = false; m.castShadow = true;
    body.parent.add(m); m.position.copy(body.position); m.quaternion.copy(body.quaternion);
    if (outline) { const o = new THREE.SkinnedMesh(geo, outlineMat(OUTLINE, null)); o.bind(body.skeleton, body.bindMatrix); o.frustumCulled = false; body.parent.add(o); o.position.copy(body.position); o.quaternion.copy(body.quaternion); m.userData.outline = o; }
    return m;
  }
  function drop(m) { if (!m) return; for (const o of [m, m.userData.outline]) if (o) { o.parent && o.parent.remove(o); o.geometry.dispose(); (Array.isArray(o.material) ? o.material : [o.material]).forEach(x => { x.map && x.map.dispose(); x.dispose(); }); } }
  const canvasTex = c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  function lookOf(c) {   // the page's texture look (PSX / N64 / Clean) on a piece's own picture
    if (state.texLook === 'clean') return { c, nearest: false };
    const k = state.texLook === 'psx' ? 2 : 3, s = el('canvas', { width: Math.max(8, c.width / k | 0), height: Math.max(8, c.height / k | 0) });
    s.getContext('2d').drawImage(c, 0, 0, s.width, s.height); return { c: s, nearest: state.texLook === 'psx' };
  }
  function pieceTex(c) { const L = lookOf(c), t = canvasTex(L.c); if (L.nearest) { t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestMipmapNearestFilter; } return t; }

  // the skirt (and the bottom of a dress): rings from the top's hem down, each hanging from the widest one above it
  let skirt = null;
  function buildSkirt(b, look) {
    drop(skirt); skirt = null;
    const NA = 56, NR = 22, top = hemZ() - 0.004, len = 0.22 + b.len * (top - 0.18), bot = Math.max(0.08, top - len);
    const cz = centreZ(top - 0.06, top + 0.04);
    const shape = b.shape || 'aline', flare = (shape === 'pencil' ? 0.02 : 0.05 + b.flare * 0.26) * (len / 0.6), ease = 0.004 + (b.fit ?? 0.3) * 0.05;
    const pos = [], uv = [], idx = [], si = [], sw = [], ih = boneIx('hips'), iL = boneIx('upper_leg.L'), iR = boneIx('upper_leg.R');
    let prev = null;
    for (let j = 0; j <= NR; j++) {
      const t = j / NR, y = top - (top - bot) * t;
      const env = envelope(y - 0.03, y + 0.03, 0, cz, NA, notArm);
      const r = new Float32Array(NA);
      for (let i = 0; i < NA; i++) r[i] = Math.max(env[i] + 0.008 + ease * sstep(0, 0.25, t) + 0.01 * t, prev ? prev[i] : 0);
      prev = r.slice();
      for (let i = 0; i <= NA; i++) {
        const a = i / NA * TAU, ii = i % NA;
        let rr = r[ii] + flare * Math.pow(t, 1.4);
        if (shape === 'pleated') rr += (0.010 + 0.02 * t) * (0.5 + 0.5 * Math.cos(a * 14)) * sstep(0.05, 0.3, t);
        if (shape === 'tiered') rr += 0.035 * (sstep(0.30, 0.36, t) + sstep(0.63, 0.69, t));
        pos.push(Math.sin(a) * rr, y, cz + Math.cos(a) * rr); uv.push(i / NA, t);
        // swings with the legs lower down: the front and back follow both thighs, the sides the nearer one
        const legs = 0.75 * sstep(0.12, 0.9, t), side = Math.sin(a), wl = legs * (0.5 + 0.5 * Math.max(-1, Math.min(1, side * 1.6))), wr = legs - wl;
        si.push(ih, iL, iR, 0); sw.push(1 - legs, wl, wr, 0);
      }
    }
    for (let j = 0; j < NR; j++) for (let i = 0; i < NA; i++) { const a = j * (NA + 1) + i, b2 = a + NA + 1; idx.push(a, b2, a + 1, a + 1, b2, b2 + 1); }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
    geo.setIndex(idx); geo.computeVertexNormals();
    // its picture: the colour and pattern going round, a hem band, the tier lines or pleat shadows
    const c = el('canvas', { width: 512, height: 256 }), x = c.getContext('2d');
    x.fillStyle = look.main; x.fillRect(0, 0, 512, 256);
    if (look.pat >= 0) { x.fillStyle = patFill(x, look.pat, look.patCol, look.patPx * 1.3); x.fillRect(0, 0, 512, 256); }
    if (shape === 'pleated') for (let i = 0; i < 14; i++) { const g = x.createLinearGradient(i * 512 / 14, 0, (i + 1) * 512 / 14, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.5, 'rgba(0,0,0,0.16)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(i * 512 / 14, 20, 512 / 14, 236); }
    if (shape === 'tiered') { x.fillStyle = look.acc; for (const v of [0.33, 0.66]) x.fillRect(0, v * 256 - 5, 512, 8); }
    x.fillStyle = look.trim; x.fillRect(0, 244, 512, 12);
    if (b.waist !== false) { x.fillStyle = shade(look.main, -0.25); x.fillRect(0, 0, 512, 8); }
    skirt = skinned(geo, flatCloth(pieceTex(c)));
  }

  // bell sleeves: a cone round each forearm, from just under the elbow to past the wrist
  let sleeves = [];
  function buildSleeves(t) {
    sleeves.forEach(drop); sleeves = [];
    for (const s of ['L', 'R']) {
      const sg = s === 'L' ? 1 : -1, e = B('lower_arm.' + s), h = B('hand.' + s); if (!e || !h) continue;
      // the forearm in the rest pose (arms out to the sides): its line along x
      const P = measure(), pts = []; skinV.forEach((i, n) => { if (boneOf[i] === e.name) pts.push([P[n * 3], P[n * 3 + 1], P[n * 3 + 2]]); });
      if (!pts.length) continue;
      const xs = pts.map(p => p[0] * sg), x0 = Math.min(...xs), x1 = Math.max(...xs);
      const cy = pts.reduce((a, p) => a + p[1], 0) / pts.length, cz = pts.reduce((a, p) => a + p[2], 0) / pts.length;
      // the hand starts where the forearm's points end: the hem stops 1.5 cm short of it, so the hand never comes through it
      const NA = 28, NR = 10, a0 = x0 + (x1 - x0) * 0.18, a1 = x1 - 0.015, pos = [], uv = [], idx = [], si = [], sw = [], ie = boneIx(e.name);
      let prev = null;
      for (let j = 0; j <= NR; j++) {
        const f = j / NR, xx = a0 + (a1 - a0) * f, r = new Float32Array(NA);
        for (const p of pts) { if (Math.abs(p[0] * sg - Math.min(xx, x1 - 0.01)) > 0.025) continue; const dy = p[1] - cy, dz = p[2] - cz, a = (Math.atan2(dy, dz) + TAU) % TAU, k = Math.floor(a / TAU * NA) % NA, d = Math.hypot(dy, dz); for (const kk of [k - 1, k, k + 1]) { const q = (kk + NA) % NA; if (d > r[q]) r[q] = d; } }
        for (let i = 0; i < NA; i++) { if (!r[i]) r[i] = 0.035; r[i] = Math.max(r[i] + 0.008, prev ? prev[i] * 0.98 : 0); }
        prev = r.slice();
        for (let i = 0; i <= NA; i++) { const a = i / NA * TAU, rr = r[i % NA] + (0.015 + 0.11 * (t.bell ?? 0.5)) * Math.pow(f, 1.8);
          pos.push(sg * xx, cy + Math.sin(a) * rr, cz + Math.cos(a) * rr); uv.push(i / NA, f); si.push(ie, 0, 0, 0); sw.push(1, 0, 0, 0); }
      }
      for (let j = 0; j < NR; j++) for (let i = 0; i < NA; i++) { const a = j * (NA + 1) + i, b2 = a + NA + 1; idx.push(a, b2, a + 1, a + 1, b2, b2 + 1); }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
      geo.setIndex(idx); geo.computeVertexNormals();
      const c = el('canvas', { width: 256, height: 128 }), x = c.getContext('2d');
      x.fillStyle = t.main; x.fillRect(0, 0, 256, 128);
      if (t.pat >= 0) { x.fillStyle = patFill(x, t.pat, t.patCol, t.patPx); x.fillRect(0, 0, 256, 128); }
      x.fillStyle = t.trim; x.fillRect(0, 116, 256, 12);
      sleeves.push(skinned(geo, flatCloth(pieceTex(c))));
    }
  }

  // the belt: a band round her at the pants' waist, with a buckle; and a keychain charm hanging from it
  let belt = null, charm = null;
  const pend = { d: new THREE.Vector3(0, -1, 0), v: new THREE.Vector3(), last: null };
  function rigid(group, boneName) {   // put a group built in the body's rest space onto a bone (it rides with it)
    const bone = B(boneName), bi = boneIx(boneName), M = body.skeleton.boneInverses[bi].clone().multiply(body.bindMatrix);
    group.applyMatrix4(M); bone.add(group); return group;
  }
  function buildBelt(dz) {
    if (belt) { belt.parent && belt.parent.remove(belt); belt.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); belt = null; charm = null; }
    if (!dz.belt.on) return;
    const y = hemZ() - 0.022, w = 0.034, cz = centreZ(y - 0.04, y + 0.04), NA = 48, env = envelope(y - w * 0.7, y + w * 0.7, 0, cz, NA, notArm);
    const pos = [], idx = [], ring = (r, yy) => { const s = pos.length / 3; for (let i = 0; i <= NA; i++) { const a = i / NA * TAU, rr = env[i % NA] + r; pos.push(Math.sin(a) * rr, yy, cz + Math.cos(a) * rr); } return s; };
    const A = ring(0.004, y + w / 2), Bo = ring(0.011, y + w / 2), C = ring(0.011, y - w / 2), D = ring(0.004, y - w / 2);
    const quad = (p, q) => { for (let i = 0; i < NA; i++) idx.push(p + i, q + i, p + i + 1, p + i + 1, q + i, q + i + 1); };
    quad(A, Bo); quad(Bo, C); quad(C, D);
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
    const g = new THREE.Group(), mat = soft(new THREE.MeshToonMaterial({ color: dz.belt.col, gradientMap: ramp, side: THREE.DoubleSide }));
    const band = new THREE.Mesh(geo, mat); band.castShadow = true; g.add(band);
    const ol = new THREE.Mesh(geo, outlineMat(OUTLINE * 0.7, null)); g.add(ol);
    const metal = soft(new THREE.MeshToonMaterial({ color: dz.belt.metal || '#d4af37', gradientMap: ramp }));
    const rf = env[0] + 0.012, buckle = new THREE.Mesh(new THREE.BoxGeometry(0.056, w + 0.014, 0.010), metal); buckle.position.set(0, y, cz + rf + 0.003); g.add(buckle);
    const hole = new THREE.Mesh(new THREE.BoxGeometry(0.034, w - 0.008, 0.012), mat); hole.position.copy(buckle.position); hole.position.z += 0.001; g.add(hole);
    const bol = new THREE.Mesh(buckle.geometry, outlineMat(OUTLINE * 0.6, null)); bol.position.copy(buckle.position); g.add(bol);
    // the keychain: a ring on the belt at the side of the front, a short chain and the charm
    if (dz.charm.on && J) {
      const a = 0.85, k = Math.round(a / TAU * NA) % NA, ra = env[k] + 0.014, pivot = new THREE.Group();
      // it rests on her hip, not in it: tilted out far enough that the charm clears the widest part below the belt
      const below = envelope(y - 0.2, y - 0.04, 0, cz, NA, notArm)[k], L = 0.1, out = Math.max(0, below + 0.025 - ra);
      const rest = new THREE.Vector3(Math.sin(a) * out, -L, Math.cos(a) * out).normalize();
      pivot.position.set(Math.sin(a) * ra, y - w / 2, cz + Math.cos(a) * ra); g.add(pivot);
      const swing = new THREE.Group(); pivot.add(swing);
      const linkG = new THREE.TorusGeometry(0.007, 0.0018, 6, 12);
      for (let k = 0; k < 4; k++) { const l = new THREE.Mesh(linkG, metal); l.position.y = -0.006 - k * 0.011; l.rotation.y = k % 2 ? Math.PI / 2 : 0; swing.add(l); }
      let tex = null; const im = CHARM_IMG[dz.charm.id]; if (im) { tex = new THREE.Texture(im); tex.colorSpace = THREE.SRGBColorSpace; tex.needsUpdate = true; }
      const cm = new THREE.Mesh(new THREE.PlaneGeometry(0.075, 0.075), new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.4, side: THREE.DoubleSide, color: tex ? 0xffffff : dz.top.acc }));
      cm.position.y = -0.05 - 0.04; cm.rotation.y = a; swing.add(cm);
      charm = { pivot, swing, rest };
    }
    belt = rigid(g, 'hips');
  }
  // the charm hangs from its ring: a damped pendulum in the world, pushed by how the hips move
  const _w = new THREE.Vector3(), _q = new THREE.Quaternion(), _down = new THREE.Vector3(0, -1, 0);
  function tick(dt) {
    if (!design) return;
    if (dirty && performance.now() > dirty) { dirty = 0; shapes(); }
    if (!charm) return;
    dt = Math.min(0.05, dt || 1 / 60); charm.pivot.getWorldPosition(_w);
    if (!pend.last) pend.last = _w.clone();
    const acc = _w.clone().sub(pend.last).divideScalar(dt); pend.last.copy(_w);
    const vel = pend.vel || new THREE.Vector3(); const a2 = acc.clone().sub(vel).divideScalar(dt); pend.vel = acc;
    charm.pivot.parent.getWorldQuaternion(_q);
    const lean = charm.rest.clone().applyQuaternion(_q); lean.y = 0;          // the hip pushes it out sideways, whatever her pose
    const target = new THREE.Vector3(0, -9.8, 0).addScaledVector(lean, 9.8 / Math.max(0.2, -charm.rest.y)).sub(a2.clampLength(0, 30).multiplyScalar(0.6)).normalize();
    pend.v.addScaledVector(target.sub(pend.d), 60 * dt).multiplyScalar(Math.exp(-5 * dt)); pend.d.addScaledVector(pend.v, dt).normalize();
    const local = pend.d.clone().applyQuaternion(_q.clone().invert());
    charm.swing.quaternion.setFromUnitVectors(_down, local);
  }

  // ---------- putting a design on ----------
  let dirty = 0, shapeKey = '';
  function shapes() {   // the 3D pieces, fitted to her as she is now
    if (!design) return;
    const topOn = state.shirt && state.shirt === myShirt, botOn = state.pants && state.pants === myPants, b = design.bottom, t = design.top;
    const skirtOn = botOn && (b.kind === 'skirt' || b.kind === 'dress'), sleevesOn = topOn && t.kind === 'bell';
    if (skirtOn) buildSkirt(b, b.kind === 'dress' ? t : b); else { drop(skirt); skirt = null; }
    if (sleevesOn) buildSleeves(t); else { sleeves.forEach(drop); sleeves = []; }
    if (state.pants) buildBelt(design); else buildBelt({ belt: { on: false } });
    shapeKey = body.morphTargetInfluences.join() + state.shortTop + state.texLook;
    vis();
  }
  function vis() { const ol = ctx.outlineOn(); for (const m of [skirt, ...sleeves]) if (m && m.userData.outline) m.userData.outline.visible = ol; if (belt) belt.traverse(o => { if (o.material && o.material.side === THREE.BackSide) o.visible = ol; }); }
  // called by the page after every atlas paint: notices the sliders, the layout and the wardrobe taking a part back
  let layoutKey = '';
  function sync() {
    if (state.braOnly && state.shirt !== myShirt) state.braOnly = false;   // the wardrobe took the top back
    if (!design) return;
    const lk = String(state.shortTop);
    if (lk !== layoutKey && (state.shirt === myShirt || state.pants === myPants)) { layoutKey = lk; apply(design, true); return; }
    layoutKey = lk;
    const k = body.morphTargetInfluences.join() + state.shortTop + state.texLook + (state.shirt === myShirt) + (state.pants === myPants) + !!state.pants;
    if (k !== shapeKey) dirty = performance.now() + 150;
  }
  function apply(d, quiet) {
    design = d; onDesign && onDesign(d);
    if (!d.under) d.under = J.THEMES[d.theme] ? pick(rngOf(d.seed || 1), ['#f4f4f2', '#f4f4f2', '#16161a', shade(d.top.trim || '#f4f4f2', 0.3)]) : '#f4f4f2';
    const t = d.top, b = d.bottom;
    myShirt = paintShirt(t); myPants = paintPants(b, t);
    state.shirt = myShirt; state.pants = myPants; state.braOnly = !t || t.kind === 'none'; state.shirtData = state.pantsData = null; state.top = state.bottom = null; wardClear();
    if (b.kind === 'pants' && setLegs) setLegs(b.legs === 'tight' ? { tight: true } : { tight: false, width: b.legs === 'straight' ? 0.05 : b.legWidth, from: b.legFrom, loose: b.legLoose });
    if ((b.kind === 'skirt' || b.kind === 'dress' || b.kind === 'shorts') && setLegs) setLegs({ tight: true });
    shapeKey = ''; layoutKey = String(state.shortTop);
    paintAtlas(); shapes(); drawUI();
    if (!quiet) toast(describe(d));
  }
  function describe(d) {
    const tl = Object.fromEntries(TOPS), bl = Object.fromEntries(BOTTOMS), th = J.THEMES[d.theme] && J.THEMES[d.theme].label || d.theme;
    return `${th}: ${d.bottom.kind === 'dress' ? 'dress' : tl[d.top.kind].toLowerCase() + ', ' + bl[d.bottom.kind].toLowerCase()}`;
  }

  // ---------- the controls (Clothes tab, "Make clothes") ----------
  let ui = null;
  function buildUI(host) {
    const row = el('div', { class: 'wb-pills' }), wait = el('p', { class: 'wb-note', textContent: 'Loading the colours and patterns…' });
    host.append(wait, row);
    const btn = (label, f, primary) => { const b = el('button', { class: 'g-btn g-btn--sm ' + (primary ? 'g-btn--primary' : 'g-btn--outline'), textContent: label }); b.onclick = f; row.append(b); return b; };
    const go = async f => { try { await load(); wait.hidden = true; f(); } catch (e) { console.error(e); toast('The colours did not load yet: try again in a moment'); } };
    const seed = () => (Math.random() * 2 ** 31) | 0;
    btn('Surprise me', () => go(() => apply(randomDesign(seed()))), true);
    btn('New colours', () => go(() => { if (!design) return apply(randomDesign(seed())); const r = rngOf(seed()), th = design.theme; for (const k of ['top', 'bottom']) Object.assign(design[k], palette(r, th)); apply(design); }));
    btn('New pattern', () => go(() => { if (!design) return apply(randomDesign(seed())); const r = rngOf(seed()); for (const k of ['top', 'bottom']) { design[k].pat = r() < 0.15 ? -1 : Math.floor(r() * PAT.n); design[k].patPx = Math.round(18 + r() * 26); } apply(design); }));
    const more = el('div'); host.append(more);
    const sub = (label) => { const g = el('div', { class: 'wb-sub' }, el('span', { class: 'g-field-label', textContent: label })); more.append(g); return g; };
    const themeRow = el('div', { class: 'wb-pills' }), topRow = el('div', { class: 'wb-pills' }), botRow = el('div', { class: 'wb-pills' }), shapeRow = el('div', { class: 'wb-pills' }), skirtSl = el('div'), extraRow = el('div', { class: 'wb-pills' }), sleeveSl = el('div');
    const underRow = el('div', { class: 'wb-sw' });
    sub('Colours').append(themeRow); sub('Top').append(topRow, sleeveSl); sub('Bottom').append(botRow, shapeRow, skirtSl); sub('Underwear').append(underRow); sub('Extras').append(extraRow);
    more.hidden = true;
    ui = { wait, more, themeRow, topRow, botRow, shapeRow, skirtSl, extraRow, sleeveSl, underRow, built: false };
    load().then(() => { wait.hidden = true; }).catch(() => { wait.textContent = 'The colours did not load: reload the page to try again.'; });   // waits for the hidden studio
  }
  function drawUI() {
    if (!ui || !design) return;
    ui.more.hidden = false;
    const re = (host, items, cur, f) => { host.textContent = ''; return pills(host, items, cur, f); };
    re(ui.themeRow, THEME_IDS().map(k => [k, J.THEMES[k].label]), design.theme, v => { design.theme = v; const r = rngOf((Math.random() * 2 ** 31) | 0); for (const k of ['top', 'bottom']) Object.assign(design[k], palette(r, v)); design.belt.metal = design.top.metal; apply(design); });
    re(ui.topRow, TOPS, design.top.kind, v => { design.top.kind = v; apply(design, true); });
    re(ui.botRow, BOTTOMS, design.bottom.kind, v => { design.bottom.kind = v; apply(design, true); });
    const sk = design.bottom.kind === 'skirt' || design.bottom.kind === 'dress';
    ui.shapeRow.style.display = ui.skirtSl.style.display = sk ? '' : 'none';
    if (sk) { re(ui.shapeRow, SKIRT_SHAPES, design.bottom.shape, v => { design.bottom.shape = v; shapes(); });
      ui.skirtSl.textContent = '';
      const again = () => { dirty = performance.now() + 120; };
      slider(ui.skirtSl, 'Length', 0, 100, Math.round(design.bottom.len * 100), v => v === 0 ? 'Mini' : v === 100 ? 'Floor' : v, v => { design.bottom.len = v / 100; again(); });
      slider(ui.skirtSl, 'Fit', 0, 100, Math.round((design.bottom.fit ?? 0.3) * 100), v => v === 0 ? 'Tight' : v === 100 ? 'Loose' : v, v => { design.bottom.fit = v / 100; again(); });
      slider(ui.skirtSl, 'Poof', 0, 100, Math.round(design.bottom.flare * 100), v => v === 0 ? 'Straight' : v, v => { design.bottom.flare = v / 100; again(); }); }
    ui.sleeveSl.textContent = ''; ui.sleeveSl.hidden = design.top.kind !== 'bell';
    if (design.top.kind === 'bell') slider(ui.sleeveSl, 'Sleeve bell', 0, 100, Math.round((design.top.bell ?? 0.5) * 100), v => v, v => { design.top.bell = v / 100; dirty = performance.now() + 120; });
    const uw = !design.top || design.top.kind === 'none' || ['skirt', 'dress', 'none'].includes(design.bottom.kind);
    ui.underRow.parentElement.style.display = uw ? '' : 'none'; ui.underRow.textContent = '';
    if (uw) { const T = J.THEMES[design.theme], cols = [...new Set(['#f4f4f2', '#16161a', '#ff8fc2', ...(T ? T.cols : [])])];
      for (const c of cols) { const b = el('button', { title: c, class: c === design.under ? 'is-on' : '' }); b.style.background = c; b.onclick = () => { design.under = c; apply(design, true); }; ui.underRow.append(b); }
      const pk = el('input', { type: 'color', value: design.under, title: 'Any colour', class: 'wb-color' }); pk.onchange = () => { design.under = pk.value; apply(design, true); }; ui.underRow.append(pk); }
    ui.extraRow.textContent = '';
    pills(ui.extraRow, [['belt', 'Belt'], ['charm', 'Keychain']], null, (v, on) => {
      if (v === 'belt') { design.belt.on = on; if (!on) design.charm.on = false; }
      if (v === 'charm') { design.charm.on = on; if (on) design.belt.on = true; if (on && !design.charm.id) design.charm.id = J.CHARMS[0].id; }
      drawUI(); shapes(); }, true).forEach(b => b.classList.toggle('is-on', b.textContent === 'Belt' ? design.belt.on : design.charm.on));
    if (design.charm.on) { const nb = el('button', { class: 'g-btn g-btn--outline g-btn--sm', textContent: 'Next charm' });
      nb.onclick = () => { const L = J.CHARMS.filter(c => c && c.id), i = L.findIndex(c => c.id === design.charm.id); design.charm.id = L[(i + 1) % L.length].id; shapes(); toast(L[(i + 1) % L.length].label || 'Charm'); };
      ui.extraRow.append(nb); }
  }

  return {
    buildUI, sync, tick, vis,
    exportDesign: () => design && (state.shirt === myShirt || state.pants === myPants) ? JSON.parse(JSON.stringify(design)) : null,
    async importDesign(d) { if (!d || d.kind !== 'grug-made-clothes') return; await load(); apply(JSON.parse(JSON.stringify(d)), true); },
    random: async seed => { await load(); apply(randomDesign(seed ?? ((Math.random() * 2 ** 31) | 0)), true); return design; },
    get design() { return design; }
  };
}
