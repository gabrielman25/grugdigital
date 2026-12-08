/* ===== One Character Studio: the blocky avatar and the Minecraft skin in the same panel (/character/) =====
   The owner's call (December 2026): one editor, one panel on the right, and whatever you are wearing follows you when you
   switch between "Blocky avatar" and "Minecraft skin". The Roblox to Minecraft converter is the wardrobe's first tile,
   "Import from Roblox", and what it converts is worn by both.

   How: the Minecraft engine (agents/minecraft/studio.js) runs out of sight in a same-origin iframe, /minecraft/view/,
   and only makes the skin picture. The mannequin itself is drawn by the studio's own renderer, in the studio's own
   scene (the same sky and grey studded baseplate, the same camera: the owner's rule is one scene for both), wearing
   that picture: see "the mannequin" below. This layer drives the engine through window.GrugMinecraft in the frame:
     - a wardrobe top or bottom is the same id in both, so it is set by id (the Minecraft copy was made by
       src/minecraft/convert.py, which cleans bare skin and shading properly);
     - anything else the avatar wears (the starting outfit, a painted one, mixed sleeves) is resized face by face from
       the 585 x 559 shirt / pants templates into a skin layer (toLayer) and handed over with GrugMinecraft.wearLayer;
     - a Roblox catalog picture goes to GrugMinecraft.importRoblox, and the layer it makes comes back the other way
       (toTemplate) for the avatar to wear with GrugStudio.wearTemplates.
   A Roblox box and a Minecraft box unfold the same way, so each face maps onto the face of the same name.
   A third maker, "Kenney", puts the same clothes on Kenney's CC0 characters: see "the Kenney maker" below.
   Not in the agents' studio (body.agent) and not inside the Grug Studio game (?embed). */
(() => {
'use strict';
if (document.body.classList.contains('agent') || /[?&]embed\b/.test(location.search)) return;
const S = window.GrugStudio, C = window.__creator; if (!S || !C || !S.worn) return;
const $q = s => document.querySelector(s);
const say = m => { try { GRUG.toast(m); } catch (e) {} };
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- the two layouts ---------- */
const box = (u, v, w, h, d) => ({ U: [u + d, v, w, d], D: [u + d + w, v, w, d], R: [u, v + d, d, h], F: [u + d, v + d, w, h], L: [u + d + w, v + d, d, h], B: [u + 2 * d + w, v + d, w, h] });
const MCB = { body: box(16, 16, 8, 12, 4), rarm: box(40, 16, 4, 12, 4), larm: box(32, 48, 4, 12, 4), rleg: box(0, 16, 4, 12, 4), lleg: box(16, 48, 4, 12, 4) };
const SHIRT = [['body', TORSO], ['rarm', RLIMB], ['larm', LLIMB]], PANTS = [['rleg', RLIMB], ['lleg', LLIMB]];
const FACES = ['F', 'B', 'L', 'R', 'U', 'D'];
// a shirt or pants template → a Minecraft clothing layer (res 64 or 128), bare (see-through) parts left clear
function toLayer(tpl, parts, res) {
  const k = res / 64, c = cnv(res, res), x = c.getContext('2d'); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
  for (const [p, T] of parts) for (const f of FACES) { const [tx, ty, tw, th] = T[f], [u, v, w, h] = MCB[p][f]; x.drawImage(tpl, tx + 2, ty + 2, tw - 4, th - 4, u * k, v * k, w * k, h * k); }
  const d = x.getImageData(0, 0, res, res), a = d.data; for (let i = 3; i < a.length; i += 4) a[i] = a[i] > 127 ? 255 : 0; x.putImageData(d, 0, 0);
  return c;
}
// a Minecraft clothing layer → a shirt or pants template
function toTemplate(layer, parts) {
  const k = layer.width / 64, c = cnv(TW, TH), x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  for (const [p, T] of parts) for (const f of FACES) { const [tx, ty, tw, th] = T[f], [u, v, w, h] = MCB[p][f]; x.drawImage(layer, u * k, v * k, w * k, h * k, tx, ty, tw, th); }
  return c;
}

/* ---------- the mannequin: a Minecraft character in the studio's own scene ----------
   Six boxes in Minecraft's proportions (32 pixels tall, scaled to the avatar's height, feet on the same floor), mapped to
   the skin layout, built with the studio renderer's own mesh() and drawn with its draw() in place of the avatar
   (V3.r.drawChar is wrapped: with the Minecraft maker off it is the studio's own). The character's right is -x and its
   front +z, as in the studio. */
const K = 5.25 / 32;
function mannequinGeo() {
  const g = { p: [], n: [], t: [], i: [] }, E = 0.02;
  const face = (P, N, r) => { const o = g.p.length / 3; P.forEach(q => g.p.push(q[0] * K, q[1] * K, q[2] * K)); for (let k = 0; k < 4; k++) g.n.push(N[0], N[1], N[2]);
    const u0 = (r[0] + E) / 64, v0 = (r[1] + E) / 64, u1 = (r[0] + r[2] - E) / 64, v1 = (r[1] + r[3] - E) / 64;
    g.t.push(u0, v0, u1, v0, u1, v1, u0, v1); g.i.push(o, o + 3, o + 2, o, o + 2, o + 1); };   // corners: top-left, top-right, bottom-right, bottom-left, seen from outside
  const part = (cx, cy, w, h, d, u, v) => { const x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2, z0 = -d / 2, z1 = d / 2;
    face([[x0, y1, z1], [x1, y1, z1], [x1, y0, z1], [x0, y0, z1]], [0, 0, 1], [u + d, v + d, w, h]);            // front
    face([[x1, y1, z0], [x0, y1, z0], [x0, y0, z0], [x1, y0, z0]], [0, 0, -1], [u + 2 * d + w, v + d, w, h]);   // back
    face([[x0, y1, z0], [x0, y1, z1], [x0, y0, z1], [x0, y0, z0]], [-1, 0, 0], [u, v + d, d, h]);               // the character's right
    face([[x1, y1, z1], [x1, y1, z0], [x1, y0, z0], [x1, y0, z1]], [1, 0, 0], [u + d + w, v + d, d, h]);        // left
    face([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0], [u + d, v, w, d]);                // top
    face([[x0, y0, z1], [x1, y0, z1], [x1, y0, z0], [x0, y0, z0]], [0, -1, 0], [u + d + w, v, w, d]); };        // bottom
  part(0, 28, 8, 8, 8, 0, 0); part(0, 18, 8, 12, 4, 16, 16); part(-6, 18, 4, 12, 4, 40, 16); part(6, 18, 4, 12, 4, 32, 48); part(-2, 6, 4, 12, 4, 0, 16); part(2, 6, 4, 12, 4, 16, 48);
  return g;
}
let manMesh = null, manTex = null;
function skinTexture(M) {   // the engine's finished skin → a texture with hard pixels
  const R = V3.r, gl = R.gl, c = M.skinCanvas(); if (!c) return;
  if (!manMesh) manMesh = R.mesh(mannequinGeo());
  if (manTex) gl.deleteTexture(manTex);
  manTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, manTex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
  [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(k => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE));
  [gl.TEXTURE_MAG_FILTER, gl.TEXTURE_MIN_FILTER].forEach(k => gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST));
}
{ const R = V3.r, own = R.drawChar;
  R.drawChar = function (mv, P, tx) {
    if (knOn && kn.mesh) return drawKenney.call(this, own, mv, P, tx);
    if (!mcOn || !manMesh || !manTex) return own.call(this, mv, P, tx);
    const sp = this.spec, po = this.pose; this.spec = 0; this.pose = null;
    this.draw(manMesh, manTex, mv, P, [1, 1, 1], false);
    this.spec = sp; this.pose = po;
  }; }

/* ---------- the Kenney maker: Kenney's characters (CC0, www.kenney.nl) in the same scene, in the same clothes ----------
   src/character/kenney/bake.py cuts each of the pack's four bodies into four meshes (character/kenney/<body>.json):
   `upper` and `legs` are mapped onto the shirt and pants templates, so they are drawn with the very textures the blocky
   avatar is wearing (nothing to convert, and whatever the studio does to the clothes shows here too); `skin` (hands,
   neck) is drawn in the skin colour; `head` is Kenney's own head, drawn with one of the pack's five skins. The head is
   never given clothes, so nothing can cover the face, and the feet are part of the pants (the shoe rows at the bottom of
   the legs), so the pants cover them. With the blocky head chosen, Kenney's head is left out and the studio draws its own
   head and face on the neck, sized to the head it replaces: everything but the head is filtered out of the studio's
   own drawChar for that pass. The hair is drawn here instead, from the studio's own hair (window.hairExport), with
   whatever hangs below the head laid over this body's back and chest in place of the blocky torso it was shaped for
   (knHair). Five sliders change the body's proportions (knPoint moves each corner by how much of it is arm, leg or
   head, which the bake records); the meshes and the hair are rebuilt when one moves. */
const KBODY = [['feminine', 'Feminine'], ['large', 'Masculine'], ['medium', 'Medium'], ['small', 'Small']];
const KHEAD = [['skater-masculine', 'Skater'], ['skater-feminine', 'Skater girl'], ['adventurer', 'Adventurer'], ['criminal-masculine', 'Moustache'], ['cyborg-feminine', 'Cyborg']];
let knOn = false;
const SHAPE = [['sw', 'Shoulders', .8, 1.35, 1], ['sh', 'Shoulder height', -.25, .3, 0], ['arm', 'Arms', .8, 1.3, 1], ['leg', 'Legs', .75, 1.35, 1], ['head', 'Head', .8, 1.3, 1]];
const shape0 = () => Object.fromEntries(SHAPE.map(x => [x[0], x[4]]));
const kn = { body: 'medium', head: 'skater-masculine', shape: shape0(), raw: null, mesh: null, tex: null, raws: {}, texes: {}, shot: null, hairM: null, hairK: '' };
try { const o = JSON.parse(localStorage.getItem('grug.studio.kenney') || '{}'); if (KBODY.some(b => b[0] === o.body)) kn.body = o.body; if (o.head === 'blocky' || KHEAD.some(h => h[0] === o.head)) kn.head = o.head;
  SHAPE.forEach(([k, , lo, hi]) => { const v = o.shape && +o.shape[k]; if (v === v && v >= lo && v <= hi) kn.shape[k] = v; }); } catch (e) {}
const knBlocky = () => kn.head === 'blocky';
const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
// one corner of the body, moved by the sliders. a: how much of it is arm (negative on the character's right), l: leg, h: head
function knPoint(J, x, y, z, a, l, h) {
  const s = kn.shape, aw = Math.abs(a), side = a < 0 ? -1 : 1, body = Math.max(0, 1 - aw - h), S = side < 0 ? J.shR : J.shL, sy = J.shL[1], x0 = x, y0 = y;
  if (h > 0) { const q = 1 + h*(s.head - 1); x *= q; y = J.neck + (y - J.neck)*q; z = J.headZ + (z - J.headZ)*q; }
  if (aw > 0) { const ax = -side*J.armDir[0], ay = J.armDir[1], t = (x - S[0])*ax + (y - S[1])*ay, g = aw*(s.arm - 1)*t; x += g*ax; y += g*ay; }   // longer along the arm, no thicker
  x += body*x0*(s.sw - 1)*sm(J.hip + .35*(sy - J.hip), sy, y0) + aw*side*(s.sw - 1)*Math.abs(S[0]);
  y += s.sh*(aw + body*sm(J.hip + .5*(sy - J.hip), sy, y0)*clamp01(Math.abs(x0)/Math.abs(S[0])));
  y = l*y*s.leg + (1 - l)*(y + J.hip*(s.leg - 1));
  return [x, y, z];
}
function knBuild() {   // the four meshes, with the sliders applied
  const R = V3.r, j = kn.raw; if (!j) return;
  const J = Object.assign({ neck: j.neck, headZ: j.headZ }, j.joints), old = kn.mesh, geo = {};
  const mk = (name, g) => { const n = g.p.length/3, p = new Float32Array(n*3);
    for (let i = 0; i < n; i++) { const q = knPoint(J, g.p[i*3], g.p[i*3 + 1], g.p[i*3 + 2], g.a[i], g.l[i], g.h[i]); p[i*3] = q[0]; p[i*3 + 1] = q[1]; p[i*3 + 2] = q[2]; }
    geo[name] = p; return R.mesh({ p, n: g.n, t: g.t, i: Array.from({ length: n }, (_, i) => i) }); };
  kn.mesh = { upper: mk('upper', j.upper), legs: mk('legs', j.legs), skin: mk('skin', j.skin), head: mk('head', j.head), geo,
    neck: j.neck + J.hip*(kn.shape.leg - 1), headZ: j.headZ, k: (5.25 - j.neck)/1.25*kn.shape.head };
  if (old) ['upper', 'legs', 'skin', 'head'].forEach(k => R.free(old[k]));
  kn.hairK = '';
}
async function knLoad() {
  const R = V3.r, b = kn.body, h = kn.head;
  if (!kn.raws[b]) kn.raws[b] = fetch(`/character/kenney/${b}.json`).then(r => r.json());
  if (h !== 'blocky' && !kn.texes[h]) kn.texes[h] = new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(R.tex(im)); im.onerror = no; im.src = `/character/kenney/skin-${h}.png`; });
  try { const [j, t] = await Promise.all([kn.raws[b], h === 'blocky' ? null : kn.texes[h]]); if (b === kn.body && h === kn.head) { if (kn.raw !== j) { kn.raw = j; knBuild(); } kn.tex = t; } }
  catch (e) { console.error(e); say("Couldn't load that character"); }
}
/* the hair for the blocky head on this body. The studio shapes hair for a head on a slab of a torso (front and back at
   z = +-0.5): here every point below the head keeps its distance from that slab, but measured from this body's own back
   or chest at that spot (a depth picture of the body, front and back, filled out sideways past its edges). */
function knHair(R) {
  const M = kn.mesh, hs = (window.CH && CH.headSize) || 1, key = [window.CH && CH.hairV, window.CH && CH.head, kn.body, hs, JSON.stringify(kn.shape)].join('|');
  if (kn.hairK === key) return kn.hairM;
  if (kn.hairM) R.free(kn.hairM); kn.hairM = null; kn.hairK = key;
  const h = window.hairExport && window.hairExport(); if (!h) return null;
  const NX = 96, NY = 120, X0 = -2.4, XW = 4.8, YH = 6, F = new Float32Array(NX*NY).fill(-9), B = new Float32Array(NX*NY).fill(9);
  for (const name of ['upper', 'legs', 'skin']) { const p = M.geo[name];
    for (let t = 0; t < p.length; t += 9) {
      const ax = p[t], ay = p[t + 1], az = p[t + 2], bx = p[t + 3], by = p[t + 4], bz = p[t + 5], cx = p[t + 6], cy = p[t + 7], cz = p[t + 8], d = (by - cy)*(ax - cx) + (cx - bx)*(ay - cy);
      const i0 = Math.max(0, Math.floor((Math.min(ax, bx, cx) - X0)/XW*NX)), i1 = Math.min(NX - 1, Math.floor((Math.max(ax, bx, cx) - X0)/XW*NX)), j0 = Math.max(0, Math.floor(Math.min(ay, by, cy)/YH*NY)), j1 = Math.min(NY - 1, Math.floor(Math.max(ay, by, cy)/YH*NY));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        let z; const x = X0 + (i + .5)/NX*XW, y = (j + .5)/NY*YH;
        if (Math.abs(d) < 1e-9) z = (az + bz + cz)/3;
        else { const u = ((by - cy)*(x - cx) + (cx - bx)*(y - cy))/d, v = ((cy - ay)*(x - cx) + (ax - cx)*(y - cy))/d, w = 1 - u - v; if (u < -.25 || v < -.25 || w < -.25) continue; z = clamp01(u)*az + clamp01(v)*bz + clamp01(w)*cz; }
        const k = j*NX + i; if (z > F[k]) F[k] = z; if (z < B[k]) B[k] = z;
      } } }
  for (let j = 0; j < NY; j++) {   // past the body's edge, carry the edge's depth outwards
    let a = -1, b = -1; for (let i = 0; i < NX; i++) if (F[j*NX + i] > -8) { if (a < 0) a = i; b = i; }
    if (a < 0) continue;
    for (let i = 0; i < a; i++) { F[j*NX + i] = F[j*NX + a]; B[j*NX + i] = B[j*NX + a]; }
    for (let i = b + 1; i < NX; i++) { F[j*NX + i] = F[j*NX + b]; B[j*NX + i] = B[j*NX + b]; }
    for (let i = a; i <= b; i++) if (F[j*NX + i] < -8) { F[j*NX + i] = F[j*NX + i - 1]; B[j*NX + i] = B[j*NX + i - 1]; }
  }
  for (let j = 1; j < NY; j++) if (F[j*NX] < -8) for (let i = 0; i < NX; i++) { F[j*NX + i] = F[(j - 1)*NX + i]; B[j*NX + i] = B[(j - 1)*NX + i]; }   // above the shoulders: as the row below
  for (const G of [F, B]) for (let n = 0; n < 3; n++) {   // soften it, so the hair does not crease at every edge of the body
    const T = G.slice(); for (let j = 1; j < NY - 1; j++) for (let i = 1; i < NX - 1; i++) { const k = j*NX + i; if (Math.abs(T[k]) > 8) continue; let q = 0, c = 0;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const v = T[k + dj*NX + di]; if (Math.abs(v) < 8) { q += v; c++; } } G[k] = q/c; } }
  const at = (G, x, y, none) => { const fx = clamp01((x - X0)/XW)*NX - .5, fy = clamp01(y/YH)*NY - .5, i = Math.max(0, Math.min(NX - 2, Math.floor(fx))), j = Math.max(0, Math.min(NY - 2, Math.floor(fy))), u = clamp01(fx - i), v = clamp01(fy - j);
    const g = (ii, jj) => { const q = G[jj*NX + ii]; return Math.abs(q) > 8 ? none : q; };
    return (g(i, j)*(1 - u) + g(i + 1, j)*u)*(1 - v) + (g(i, j + 1)*(1 - u) + g(i + 1, j + 1)*u)*v; };
  const K = M.k*hs, n = h.pos.length/3, p = new Float32Array(n*3), nr = new Float32Array(n*3);
  for (let i = 0; i < n; i++) {
    const x = h.pos[i*3], y = h.pos[i*3 + 1], z = h.pos[i*3 + 2], X = K*x, Y = M.neck + K*y; let Z = M.headZ + K*z;
    const t = sm(.1, -.7, y);   // eased in over the length of the hang: no shelf under the head
    if (t > 0) { const d = Math.max(.05*K, (Math.abs(z) - .5)*K), Zn = z > .15 ? at(F, X, Y, Z - d) + d : at(B, X, Y, Z + d) - d; Z += (Zn - Z)*t; }
    p[i*3] = X; p[i*3 + 1] = Y; p[i*3 + 2] = Z;
  }
  for (let t = 0; t < h.idx.length; t += 3) {   // the hang has moved: fresh normals
    const a = h.idx[t]*3, b = h.idx[t + 1]*3, c = h.idx[t + 2]*3, ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2];
    const nx = uy*vz - uz*vy, ny = uz*vx - ux*vz, nz = ux*vy - uy*vx; for (const q of [a, b, c]) { nr[q] += nx; nr[q + 1] += ny; nr[q + 2] += nz; }
  }
  for (let i = 0; i < n; i++) { const l = Math.hypot(nr[i*3], nr[i*3 + 1], nr[i*3 + 2]); if (l > 1e-9) { nr[i*3] /= l; nr[i*3 + 1] /= l; nr[i*3 + 2] /= l; } else { nr[i*3] = h.nor[i*3]; nr[i*3 + 1] = h.nor[i*3 + 1]; nr[i*3 + 2] = h.nor[i*3 + 2]; } }
  return kn.hairM = R.mesh({ p, n: nr, t: new Float32Array(n*2), i: h.idx });
}
function drawKenney(own, mv, P, tx) {
  const M = kn.mesh, sp = this.spec, po = this.pose, w0 = this.wrap, one = [1, 1, 1];
  this.pose = null; this.spec = 0; this.wrap = .35;
  this.draw(M.upper, tx.upper, mv, P, one, false);
  this.draw(M.legs, tx.legs, mv, P, one, false);
  this.draw(M.skin, this.white, mv, P, tx.skin || tx.tint || one, false);
  if (!knBlocky()) { if (kn.tex) this.draw(M.head, kn.tex, mv, P, one, false); this.spec = sp; this.wrap = w0; }
  else {   // the studio's own head (y 4 to 5.25) on Kenney's neck, as tall as the head it replaces; then the hair, fitted to this body
    this.spec = sp; this.wrap = w0;
    const Sm = m4T(0, 0, 0); Sm[0] = Sm[5] = Sm[10] = M.k;
    const hm = m4mul(mv, m4mul(m4T(0, M.neck, M.headZ), m4mul(Sm, m4T(0, -4, 0))));
    const B = this.body, d = this.draw, ol = this.outline.on, studs = new Set((B.studs || []).filter(x => x.part === 'head').map(x => x.mesh));
    this.outline.on = false;
    this.draw = function (m) { if (m === B.head || m === B.cube || m === B.inlet || studs.has(m)) return d.apply(this, arguments); };
    try { own.call(this, hm, P, tx); } finally { delete this.draw; this.outline.on = ol; }
    let hair = null; try { hair = knHair(this); } catch (e) { console.error(e); }
    if (hair) { const n0 = this.nstr, c = /^#[0-9a-f]{6}$/i.test(CH.hairColor || '') ? [1, 3, 5].map(i => parseInt(CH.hairColor.slice(i, i + 2), 16)/255) : one;
      this.wrap = .38; this.spec = 0; this.nstr = 0; this.draw(hair, this.white, mv, P, c, false); this.wrap = w0; this.spec = sp; this.nstr = n0; }
  }
  this.pose = po;
  if (kn.shot) { const f = kn.shot; kn.shot = null; try { f(this.gl.canvas.toDataURL('image/png')); } catch (e) { f(null); } }
}

/* ---------- the Minecraft engine (made the first time it is needed, never shown) ---------- */
let frame = null, mcReady = null, mcOn = false;
let res = 128; try { res = +localStorage.getItem('grug.studio.mcres') === 64 ? 64 : 128; } catch (e) {}
const given = { shirt: null, pants: null };   // the template canvases the Minecraft side already wears a layer for
function mc() {
  if (!mcReady) {
    frame = document.createElement('iframe'); frame.id = 'mcView'; frame.title = 'Minecraft skin maker'; frame.setAttribute('aria-hidden', 'true'); frame.tabIndex = -1; frame.src = '/minecraft/view/';
    document.body.appendChild(frame);
    mcReady = new Promise((ok, rej) => frame.addEventListener('load', async () => {
      try { const M = frame.contentWindow.GrugMinecraft; await M.whenReady;
        frame.contentWindow.addEventListener('grug:minecraft', e => { if (e.detail && e.detail.type === 'skin') skinTexture(M); });
        skinTexture(M); ok(M); } catch (e) { rej(e); }
    }));
  }
  return mcReady;
}
// make the Minecraft mannequin wear what the avatar wears
let pushN = 0;
async function push() {
  if (!mcOn) return;
  const n = ++pushN, M = await mc(); if (n !== pushN) return;
  const w = S.worn(), g = S.get(), o = { skin: g.skin, name: g.name || '', res }, top = w.top && !w.mixed;
  if (top) o.top = w.top;
  if (w.bottom) o.bottom = w.bottom;
  try {
    await M.set(o);
    if (!top && given.shirt !== state.rawShirt) { await M.wearLayer('shirt', { 64: toLayer(state.rawShirt, SHIRT, 64), 128: toLayer(state.rawShirt, SHIRT, 128) }, 'Your shirt'); given.shirt = state.rawShirt; }
    else if (!top) await M.set({ top: 'rbx-shirt' });
    if (!w.bottom && given.pants !== state.rawPants) { await M.wearLayer('pants', { 64: toLayer(state.rawPants, PANTS, 64), 128: toLayer(state.rawPants, PANTS, 128) }, 'Your pants'); given.pants = state.rawPants; }
    else if (!w.bottom) await M.set({ bottom: 'rbx-pants' });
  } catch (e) { console.error(e); }
}
let pushT = 0; const pushSoon = () => { clearTimeout(pushT); pushT = setTimeout(push, 120); };
addEventListener('grug:wardrobe', pushSoon);
addEventListener('grug:studio', pushSoon);
// not every control announces itself (the skin swatches, the name box): anything touched in the panel is checked too
['click', 'input', 'change'].forEach(t => $q('#panel').addEventListener(t, () => { if (mcOn) setTimeout(pushSoon, 60); }));

/* ---------- the switch ---------- */
const sw = document.createElement('div'); sw.id = 'makeSwitch'; sw.setAttribute('role', 'tablist'); sw.setAttribute('aria-label', 'What to make');
sw.innerHTML = '<button role="tab" data-make="avatar" class="on" aria-selected="true">Blocky avatar</button><button role="tab" data-make="minecraft" aria-selected="false">Minecraft skin</button><button role="tab" data-make="kenney" aria-selected="false">Kenney</button>';
document.body.appendChild(sw);
// x16 or x8: how many pixels across the head (HD 128 x 128 for Bedrock, or the classic 64 x 64 that every Minecraft takes)
const rs = document.createElement('div'); rs.id = 'mcRes'; rs.setAttribute('role', 'group'); rs.setAttribute('aria-label', 'Skin size');
rs.innerHTML = '<button data-res="128" title="HD: a 16 x 16 head, for Minecraft Bedrock">x16</button><button data-res="64" title="Classic: an 8 x 8 head, for every Minecraft">x8</button>';
document.body.appendChild(rs);
function setRes(r) {
  res = r === 64 ? 64 : 128; try { localStorage.setItem('grug.studio.mcres', String(res)); } catch (e) {}
  document.querySelectorAll('#mcRes [data-res], #mcDone [data-res]').forEach(b => b.classList.toggle('on', +b.dataset.res === res));
  if (mcOn) push();
}
rs.addEventListener('click', e => { const b = e.target.closest('[data-res]'); if (b) setRes(+b.dataset.res); });
// the Kenney maker's two choices: which body, and which head (one of Kenney's, or the blocky head with its faces and hair)
const kb = document.createElement('div'); kb.id = 'knBar';
kb.innerHTML = `<div class="kn-row" role="group" aria-label="Body">${KBODY.map(([id, n]) => `<button data-kbody="${id}">${n}</button>`).join('')}</div>
  <div class="kn-row kn-heads" role="group" aria-label="Head">${KHEAD.map(([id, n]) => `<button data-khead="${id}" title="${n}" aria-label="${n}" style="background-image:url(/character/kenney/skin-${id}.png)"></button>`).join('')}<button data-khead="blocky">Blocky head</button></div>
  <div class="kn-row"><button id="knShapeBtn" aria-expanded="false" aria-controls="knShape">Shape</button></div>
  <div id="knShape" hidden>${SHAPE.map(([k, n, lo, hi]) => `<label>${n}<input type="range" data-shape="${k}" min="${lo}" max="${hi}" step="0.01"></label>`).join('')}<button id="knReset" type="button">Reset</button></div>`;
document.body.appendChild(kb);
function knSync() {
  kb.querySelectorAll('[data-kbody]').forEach(b => b.classList.toggle('on', b.dataset.kbody === kn.body));
  kb.querySelectorAll('[data-khead]').forEach(b => b.classList.toggle('on', b.dataset.khead === kn.head));
  kb.querySelectorAll('[data-shape]').forEach(i => { i.value = kn.shape[i.dataset.shape]; });
  try { localStorage.setItem('grug.studio.kenney', JSON.stringify({ body: kn.body, head: kn.head, shape: kn.shape })); } catch (e) {}
  if (knOn) { knLoad(); lite(!knBlocky()); }
}
function setKenney(o) {
  if (o.body && KBODY.some(b => b[0] === o.body)) kn.body = o.body;
  if (o.head && (o.head === 'blocky' || KHEAD.some(h => h[0] === o.head))) kn.head = o.head;
  if (o.shape) { SHAPE.forEach(([k, , lo, hi]) => { const v = +o.shape[k]; if (o.shape[k] != null && v === v) kn.shape[k] = Math.max(lo, Math.min(hi, v)); }); knBuild(); }
  knSync();
}
const shapeOpen = on => { $q('#knShape').hidden = !on; $q('#knShapeBtn').setAttribute('aria-expanded', on); $q('#knShapeBtn').classList.toggle('on', on); };
kb.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'knShapeBtn') return shapeOpen($q('#knShape').hidden);
  if (b.id === 'knReset') return setKenney({ shape: shape0() });
  setKenney({ body: b.dataset.kbody, head: b.dataset.khead });
});
kb.addEventListener('input', e => { const i = e.target.closest('[data-shape]'); if (i) setKenney({ shape: { [i.dataset.shape]: +i.value } }); });
if (innerWidth > 820) shapeOpen(true);
const headWord = $q('#cats .cat[data-c="head"] span');
// "lite": a maker with no hair or face of its own (the Minecraft skin, a Kenney head): the Head page is just the skin colour
let isLite = false;
function lite(on) {
  isLite = on; document.body.classList.toggle('lite', on);
  if (headWord) headWord.textContent = on ? 'Skin' : 'Head';
  if (on) { const v = S.status().view; if (v !== 'head' && v !== 'shirt' && v !== 'finish') C.setCat('shirt'); skinTab(); }
  else { const t = document.querySelectorAll('#subtabs .subtab').item(0); if (t && document.body.dataset.cat === 'head' && !t.classList.contains('on')) t.click(); }
}
function skinTab() {
  if (!isLite || document.body.dataset.cat !== 'head') return;
  const t = document.querySelectorAll('#subtabs .subtab').item(1); if (t && !t.classList.contains('on')) t.click();
  // a skin colour is the whole body: stand back as far as the Outfit page does, instead of closing in on the head
  setTimeout(() => { if (isLite && document.body.dataset.cat === 'head') { C.SCN.t = { dist: 14.5, lookY: 2.75, yaw: -0.5, pitch: 0.13 }; C.SCN.ease = true; } }, 30);
}
function setMake(m) {
  if (m !== 'minecraft' && m !== 'kenney') m = 'avatar';
  mcOn = m === 'minecraft'; knOn = m === 'kenney';
  document.body.classList.toggle('mc', mcOn); document.body.classList.toggle('kn', knOn);
  sw.querySelectorAll('button').forEach(b => { const on = b.dataset.make === m; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
  if (mcOn) { mc(); push(); }
  if (knOn) knSync(); else lite(mcOn);
  if (knOn && S.status().view === 'anim') C.setCat('shirt');
  try { history.replaceState(null, '', m === 'avatar' ? location.pathname : '?make=' + m); } catch (e) {}
}
sw.addEventListener('click', e => { const b = e.target.closest('[data-make]'); if (b) setMake(b.dataset.make); });
new MutationObserver(skinTab).observe(document.body, { attributes: true, attributeFilter: ['data-cat'] });

/* ---------- the Minecraft download, on the Done page ---------- */
const s3 = $q('#s3');
if (s3) {
  const d = document.createElement('div'); d.id = 'mcDone'; d.className = 'g-card card';
  d.innerHTML = `<h2 class="ttl">Your Minecraft skin</h2>
    <div class="mc-res" role="group" aria-label="Skin size"><button data-res="128">x16<small>HD, for Bedrock</small></button><button data-res="64">x8<small>Classic, every Minecraft</small></button></div>
    <button id="mcDl" class="g-btn g-btn--primary full" type="button">Download my skin</button>
    <details><summary>How do I put it in Minecraft?</summary>
      <h3>Phone, tablet or Windows (Bedrock)</h3><ol><li>Open Minecraft and tap <b>Dressing Room</b>.</li><li>Go to <b>Classic Skins</b>, then <b>Owned</b>, and tap <b>Import</b>.</li><li>Tap <b>Choose New Skin</b> and pick the file.</li></ol>
      <h3>Java on a computer</h3><ol><li>Download the <b>Classic</b> skin.</li><li>Open the Launcher, go to <b>Skins</b>, then <b>New skin</b>.</li><li>Pick the file and click <b>Save &amp; Use</b>.</li></ol>
    </details>`;
  s3.prepend(d);
  d.addEventListener('click', async e => {
    const r = e.target.closest('[data-res]');
    if (r) return setRes(+r.dataset.res);
    if (e.target.closest('#mcDl')) { try { const M = await mc(); await push(); await M.set({ name: S.get().name || '' }); const out = await M.download(); say('Saved ' + ((out && out.file) || 'your skin')); } catch (x) { console.error(x); say("Couldn't save the skin"); } }
  });
}

/* ---------- the Kenney maker's Done page: a picture ---------- */
if (s3) {
  const d = document.createElement('div'); d.id = 'knDone'; d.className = 'g-card card';
  d.innerHTML = '<h2 class="ttl">Your Kenney character</h2><button id="knPic" class="g-btn g-btn--primary full" type="button">Save a picture</button><p class="kn-cc">Characters by <a href="https://www.kenney.nl" target="_blank" rel="noopener">Kenney</a> (CC0)</p>';
  s3.prepend(d);
  $q('#knPic').addEventListener('click', () => { kn.shot = u => { if (!u) return say("Couldn't save the picture"); const a = document.createElement('a'); a.href = u; a.download = ((S.get().name || 'kenney-character').replace(/[^\w -]+/g, '').trim() || 'kenney-character') + '.png'; document.body.appendChild(a); a.click(); a.remove(); say('Saved'); }; });
}

/* ---------- Import from Roblox ---------- */
const EX = [['suit-jacket', 'Suit jacket'], ['blue-jacket', 'Blue jacket'], ['jeans', 'Jeans'], ['cami-and-shorts', 'Cami and shorts']];
const exSrc = id => `/agents/minecraft/roblox-examples/${id}.png`;
const sheet = document.createElement('div'); sheet.id = 'rbxSheet'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-labelledby', 'rbxTitle');
sheet.innerHTML = `<div class="rbx-box">
  <button class="rbx-x" type="button" aria-label="Close">×</button>
  <h2 id="rbxTitle">Import from Roblox</h2>
  <div class="rbx-demo" aria-hidden="true">
    <div class="d-drop"></div>
    <div class="d-out" style="background-image:url(/static/grug/tools/roblox-import-demo-result.webp)"></div>
    <div class="d-pic" style="background-image:url(${exSrc('blue-jacket')})"></div>
    <svg class="d-hand" viewBox="0 0 24 24"><path d="M5 3l14 8-6 1.5L10 19z" fill="#1F1A17" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>
  </div>
  <div class="rbx-zone" id="rbxZone" role="button" tabindex="0"><b>Drop a Roblox shirt or pants picture here</b><span>or paste it, or click to choose</span></div>
  <input type="file" id="rbxFile" accept="image/*" hidden>
  <div class="rbx-ex">${EX.map(([id, n]) => `<button type="button" data-ex="${id}"><img src="${exSrc(id)}" alt="" loading="lazy">${esc(n)}</button>`).join('')}</div>
  <p class="rbx-msg" id="rbxMsg" role="status"></p></div>`;
document.body.appendChild(sheet);
const msg = (t, err) => { const m = $q('#rbxMsg'); m.textContent = t || ''; m.className = 'rbx-msg' + (err ? ' err' : ''); };
const open = () => { msg(''); sheet.classList.add('open'); mc(); $q('#rbxZone').focus(); };
const close = () => sheet.classList.remove('open');
let busy = false;
async function importRoblox(src, name) {
  if (busy) return; busy = true; msg('Converting…');
  try {
    const M = await mc(), r = await M.importRoblox(src, { name, keepTop: true }), o = {};
    if (r.kind === 'shirt' || r.kind === 'outfit') o.shirt = toTemplate(M.layerOf('shirt')[128], SHIRT);
    if (r.kind === 'pants' || r.kind === 'outfit') o.pants = toTemplate(M.layerOf('pants')[128], PANTS);
    await S.wearTemplates(o);
    if (o.shirt) given.shirt = state.rawShirt;      // the Minecraft side already has these, straight from the picture
    if (o.pants) given.pants = state.rawPants;
    close(); say(r.kind === 'pants' ? 'Wearing the pants' : r.kind === 'shirt' ? 'Wearing the shirt' : 'Wearing the outfit');
  } catch (e) { console.error(e); msg(/bare mannequin/.test(e.message || '') ? "That picture has no shirt or pants on it." : "Couldn't read that picture. Use the item's picture from the Roblox catalog.", true); }
  finally { busy = false; }
}
const fromFile = f => { if (!f || !/^image\//.test(f.type)) return msg('That is not a picture.', true); const u = URL.createObjectURL(f); importRoblox(u, (f.name || '').replace(/\.[a-z0-9]+$/i, '').slice(0, 24)).finally(() => URL.revokeObjectURL(u)); };
addEventListener('grug:import-roblox', open);
sheet.addEventListener('click', e => {
  if (e.target === sheet || e.target.closest('.rbx-x')) return close();
  const ex = e.target.closest('[data-ex]'); if (ex) return importRoblox(exSrc(ex.dataset.ex), (EX.find(x => x[0] === ex.dataset.ex) || [])[1]);
  if (e.target.closest('#rbxZone')) $q('#rbxFile').click();
});
$q('#rbxFile').addEventListener('change', e => { fromFile(e.target.files[0]); e.target.value = ''; });
const zone = $q('#rbxZone');
zone.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $q('#rbxFile').click(); } });
['dragenter', 'dragover'].forEach(t => sheet.addEventListener(t, e => { e.preventDefault(); zone.classList.add('over'); }));
['dragleave', 'drop'].forEach(t => sheet.addEventListener(t, e => { e.preventDefault(); zone.classList.remove('over'); }));
sheet.addEventListener('drop', e => fromFile(e.dataTransfer && e.dataTransfer.files[0]));
addEventListener('paste', e => { if (!sheet.classList.contains('open')) return; const f = [...(e.clipboardData ? e.clipboardData.files : [])][0]; if (f) { e.preventDefault(); fromFile(f); } });
addEventListener('keydown', e => { if (e.key === 'Escape' && sheet.classList.contains('open')) close(); });

/* ---------- start: /character/?make=minecraft opens the Minecraft maker, &import=roblox the import sheet ---------- */
setRes(res);
const q = new URLSearchParams(location.search);
S.whenReady.then(() => {
  if (q.get('make') === 'minecraft' || q.get('make') === 'kenney') setMake(q.get('make'));
  if (q.get('import') === 'roblox') { C.setCat('shirt'); open(); }
});
window.GrugMerge = { setMake, setRes, res: () => res, make: () => (mcOn ? 'minecraft' : knOn ? 'kenney' : 'avatar'), setKenney, kenney: () => ({ body: kn.body, head: kn.head, shape: Object.assign({}, kn.shape), ready: !!kn.mesh }), push, importRoblox, minecraft: mc };
})();
