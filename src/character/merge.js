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
   src/character/kenney/bake.py writes each of the pack's four bodies as a rigged model in its bind pose
   (character/kenney/<body>.json) and the pack's ten clips (anims.json). Torso and arms are mapped onto the shirt template
   and legs and feet onto the pants template, so they are drawn with the very textures the blocky avatar is wearing;
   hands are drawn in the skin colour and the neck wears the top of the shirt; the head is Kenney's own, with one of the pack's five skins. The head is
   never given clothes, so nothing can cover the face, and the feet are part of the pants, so the pants cover them.
   With the blocky head chosen, Kenney's head is left out and the studio draws its own head, face and hair on the head
   joint (everything but the head is filtered out of the studio's own drawChar for that pass). The hair hangs straight
   down from the head, and the head is stiff on the chest in every clip (the bake leaves the neck and head out), so the
   two never fight.
   Five sliders change the proportions: knPoint moves each vertex and each joint of the bind pose by how much of it is
   arm, leg or head, and the rig is rebuilt around the moved joints (knBuild). The model is skinned here, on the
   processor, every frame (knPose): the studio's renderer has no skinning of its own.
   The download (knGLB) is a .glb with the same rig, the clothes as textures and all ten clips. */
const KBODY = [['feminine', 'Feminine'], ['large', 'Masculine'], ['medium', 'Medium'], ['small', 'Small']];
const KHEAD = [['skater-masculine', 'Skater'], ['skater-feminine', 'Skater girl'], ['adventurer', 'Adventurer'], ['criminal-masculine', 'Moustache'], ['cyborg-feminine', 'Cyborg']];
let knOn = false;
const SHAPE = [['sw', 'Shoulders', .8, 1.35, 1], ['sh', 'Shoulder height', -.25, .3, 0], ['arm', 'Arms', .8, 1.3, 1], ['leg', 'Legs', .75, 1.35, 1], ['head', 'Head', .8, 1.3, 1]];
const shape0 = () => Object.fromEntries(SHAPE.map(x => [x[0], x[4]]));
const kn = { body: 'medium', head: 'skater-masculine', shape: shape0(), clip: 'idle', t0: 0, raw: null, rig: null, mesh: null, tex: null, raws: {}, texes: {}, anims: null, shot: null };
try { const o = JSON.parse(localStorage.getItem('grug.studio.kenney') || '{}'); if (KBODY.some(b => b[0] === o.body)) kn.body = o.body; if (o.head === 'blocky' || KHEAD.some(h => h[0] === o.head)) kn.head = o.head;
  SHAPE.forEach(([k, , lo, hi]) => { const v = o.shape && +o.shape[k]; if (v === v && v >= lo && v <= hi) kn.shape[k] = v; }); } catch (e) {}
const knBlocky = () => kn.head === 'blocky';
const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
/* 4 x 4 matrices, column by column, as the studio's own */
const mMul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c*4 + r] = a[r]*b[c*4] + a[4 + r]*b[c*4 + 1] + a[8 + r]*b[c*4 + 2] + a[12 + r]*b[c*4 + 3]; return o; };
const mTRS = (t, q, sc) => { const [x, y, z, w] = q, o = new Float32Array(16);
  o[0] = (1 - 2*(y*y + z*z))*sc[0]; o[1] = 2*(x*y + z*w)*sc[0]; o[2] = 2*(x*z - y*w)*sc[0];
  o[4] = 2*(x*y - z*w)*sc[1]; o[5] = (1 - 2*(x*x + z*z))*sc[1]; o[6] = 2*(y*z + x*w)*sc[1];
  o[8] = 2*(x*z + y*w)*sc[2]; o[9] = 2*(y*z - x*w)*sc[2]; o[10] = (1 - 2*(x*x + y*y))*sc[2];
  o[12] = t[0]; o[13] = t[1]; o[14] = t[2]; o[15] = 1; return o; };
const mInv = m => { const a = m[0], b = m[1], c = m[2], d = m[4], e = m[5], f = m[6], g = m[8], h = m[9], i = m[10], A = e*i - f*h, B = -(b*i - c*h), Cc = b*f - c*e, det = a*A + d*B + g*Cc || 1e-12, o = new Float32Array(16);
  o[0] = A/det; o[1] = B/det; o[2] = Cc/det; o[4] = -(d*i - f*g)/det; o[5] = (a*i - c*g)/det; o[6] = -(a*f - c*d)/det; o[8] = (d*h - e*g)/det; o[9] = -(a*h - b*g)/det; o[10] = (a*e - b*d)/det;
  o[12] = -(o[0]*m[12] + o[4]*m[13] + o[8]*m[14]); o[13] = -(o[1]*m[12] + o[5]*m[13] + o[9]*m[14]); o[14] = -(o[2]*m[12] + o[6]*m[13] + o[10]*m[14]); o[15] = 1; return o; };
const mPt = (m, x, y, z) => [m[0]*x + m[4]*y + m[8]*z + m[12], m[1]*x + m[5]*y + m[9]*z + m[13], m[2]*x + m[6]*y + m[10]*z + m[14]];
// what a joint is, for the sliders: [arm (negative on the character's right), leg, head]
const knClass = n => { const side = /^Right/.test(n) ? -1 : /^Left/.test(n) ? 1 : 0, r = n.replace(/^(Right|Left)/, '');
  return n === 'Head' ? [0, 0, 1] : side && /^(Arm|ForeArm|Hand)/.test(r) ? [side, 0, 0] : side && /^(UpLeg|Leg|Foot|Toe|Heel|Knee)/.test(r) ? [0, 1, 0] : [0, 0, 0]; };
// one point of the bind pose (the T-pose), moved by the sliders
function knPoint(J, x, y, z, a, l, h) {
  const s = kn.shape, aw = Math.abs(a), side = a < 0 ? -1 : 1, body = Math.max(0, 1 - aw - h), S = side < 0 ? J.shR : J.shL, sy = J.shL[1], x0 = x, y0 = y;
  if (h > 0) { const q = 1 + h*(s.head - 1); x *= q; y = J.neck + (y - J.neck)*q; z = J.headZ + (z - J.headZ)*q; }
  if (aw > 0) x += aw*(s.arm - 1)*(x - S[0]);                                                      // longer along the arm, no thicker
  x += body*x0*(s.sw - 1)*sm(J.hip + .35*(sy - J.hip), sy, y0) + aw*side*(s.sw - 1)*Math.abs(S[0]);
  y += s.sh*(aw + body*sm(J.hip + .5*(sy - J.hip), sy, y0)*clamp01(Math.abs(x0)/Math.abs(S[0])));
  y = l*y*s.leg + (1 - l)*(y + J.hip*(s.leg - 1));
  return [x, y, z];
}
function knBuild() {   // the rig and the bind pose with the sliders applied, and the four meshes
  const R = V3.r, j = kn.raw; if (!j) return;
  const G = j.joints, nj = G.names.length, nv = j.v.p.length/3, cls = G.names.map(knClass);
  const W0 = []; for (let i = 0; i < nj; i++) { const m = mTRS(G.t[i], G.r[i], G.s[i]); W0[i] = G.parent[i] >= 0 ? mMul(W0[G.parent[i]], m) : m; }
  const at = n => { const m = W0[G.names.indexOf(n)]; return [m[12], m[13], m[14]]; };
  const J = { shR: at('RightArm'), shL: at('LeftArm'), hip: j.hip, neck: j.neck, headZ: j.headZ };
  // the joints, moved: same turn, new place; and each joint's place relative to its parent
  const W1 = W0.map((m, i) => { const o = new Float32Array(m), q = knPoint(J, m[12], m[13], m[14], cls[i][0], cls[i][1], cls[i][2]); o[12] = q[0]; o[13] = q[1]; o[14] = q[2]; return o; });
  const IB = W1.map(mInv), t1 = W1.map((m, i) => G.parent[i] >= 0 ? mPt(IB[G.parent[i]], m[12], m[13], m[14]) : [m[12], m[13], m[14]]);
  const bp = new Float32Array(nv*3);
  for (let v = 0; v < nv; v++) { let a = 0, l = 0, h = 0; for (let c = 0; c < 4; c++) { const w = j.v.w[v*4 + c]; if (w > 0) { const k = cls[j.v.j[v*4 + c]]; a += w*k[0]; l += w*k[1]; h += w*k[2]; } }
    const q = knPoint(J, j.v.p[v*3], j.v.p[v*3 + 1], j.v.p[v*3 + 2], a, l, h); bp[v*3] = q[0]; bp[v*3 + 1] = q[1]; bp[v*3 + 2] = q[2]; }
  const old = kn.mesh, mk = g => { const n = g.i.length, t = new Float32Array(n*2); if (g.t) t.set(g.t); else for (let c = 0; c < n; c++) { t[c*2] = j.v.t[g.i[c]*2]; t[c*2 + 1] = j.v.t[g.i[c]*2 + 1]; }
    const m = R.mesh({ p: new Float32Array(n*3), n: new Float32Array(n*3), t, i: Array.from({ length: n }, (_, c) => c) }); m.idx = g.i; m.P = new Float32Array(n*3); m.N = new Float32Array(n*3); return m; };
  kn.mesh = { upper: mk(j.upper), legs: mk(j.legs), skin: mk(j.skin), head: mk(j.head), collar: mk(j.collar) };
  if (old) ['upper', 'legs', 'skin', 'head', 'collar'].forEach(k => R.free(old[k]));
  kn.rig = { G, nj, nv, W1, IB, t1, bp, head: G.names.indexOf('Head'), hipH: j.hip*kn.shape.leg, neck: j.neck + j.hip*(kn.shape.leg - 1), headZ: j.headZ, k: (5.25 - j.neck)/1.25*kn.shape.head,
    sp: new Float32Array(nv*3), sn: new Float32Array(nv*3), headM: null };
}
async function knLoad() {
  const R = V3.r, b = kn.body, h = kn.head;
  if (!kn.raws[b]) kn.raws[b] = fetch(`/character/kenney/${b}.json`).then(r => r.json());
  if (!kn.animsP) kn.animsP = fetch('/character/kenney/anims.json').then(r => r.json()).then(a => { kn.anims = a; knMoves(); return a; });
  // (a head's texture also carries `tone`: its own skin colour, read under the chin, for the bit of neck under it)
  if (h !== 'blocky' && !kn.texes[h]) kn.texes[h] = new Promise((ok, no) => { const im = new Image(); im.onload = () => { const t = R.tex(im); try { const c = cnv(8, 8), x = c.getContext('2d'); x.drawImage(im, 180, 410, 40, 40, 0, 0, 8, 8); const d = x.getImageData(4, 4, 1, 1).data; t.tone = [d[0]/255, d[1]/255, d[2]/255]; } catch (e) {} ok(t); }; im.onerror = no; im.src = `/character/kenney/skin-${h}.png`; });
  try { const [j, t] = await Promise.all([kn.raws[b], h === 'blocky' ? null : kn.texes[h], kn.animsP]); if (b === kn.body && h === kn.head) { if (kn.raw !== j) { kn.raw = j; knBuild(); } kn.tex = t; } }
  catch (e) { console.error(e); say("Couldn't load that character"); }
}
// every joint's rotation (and the hips' place) at a moment of a clip; 'still' is the first frame of Idle
function knLocal(clip, sec) {
  const g = kn.rig, G = g.G, A = kn.anims, c = A && A.clips[clip === 'still' ? 'idle' : clip], out = { r: G.r, hips: null, hj: -1 };
  if (!c) return out;
  const n = c.frames, dur = (n - 1)/c.fps; let u = clip === 'still' ? 0 : c.loop ? (sec % dur)/dur*(n - 1) : Math.min(n - 1, (sec % (dur + .7))*c.fps);   // a one-shot holds its last frame a moment, then plays again
  const f0 = Math.floor(u), f1 = c.loop ? (f0 + 1) % (n - 1 || 1) : Math.min(n - 1, f0 + 1), k = u - f0;
  out.r = G.names.map((nm, i) => { const q = c.rot[nm]; if (!q) return G.r[i]; const a = f0*4, b = f1*4, d = q[a]*q[b] + q[a + 1]*q[b + 1] + q[a + 2]*q[b + 2] + q[a + 3]*q[b + 3] < 0 ? -1 : 1;
    const o = [0, 1, 2, 3].map(e => q[a + e] + (d*q[b + e] - q[a + e])*k), l = Math.hypot(o[0], o[1], o[2], o[3]) || 1; return o.map(v => v/l); });
  if (c.hips) { out.hj = G.names.indexOf(c.hipsJoint); out.hips = [0, 1, 2].map(e => (c.hips[f0*3 + e] + (c.hips[f1*3 + e] - c.hips[f0*3 + e])*k)*g.hipH); }
  return out;
}
function knPose(R, sec) {   // skin the model for this moment and hand the new places to the renderer
  const g = kn.rig, G = g.G, L = knLocal(kn.clip, sec), Wm = [], Sk = [];
  for (let i = 0; i < g.nj; i++) { const t = i === L.hj ? [g.t1[i][0] + L.hips[0], g.t1[i][1] + L.hips[1], g.t1[i][2] + L.hips[2]] : g.t1[i], m = mTRS(t, L.r[i], G.s[i]); Wm[i] = G.parent[i] >= 0 ? mMul(Wm[G.parent[i]], m) : m; Sk[i] = mMul(Wm[i], g.IB[i]); }
  const j = kn.raw.v, sp = g.sp, sn = g.sn;
  for (let v = 0; v < g.nv; v++) { const x = g.bp[v*3], y = g.bp[v*3 + 1], z = g.bp[v*3 + 2], nx = j.n[v*3], ny = j.n[v*3 + 1], nz = j.n[v*3 + 2]; let px = 0, py = 0, pz = 0, qx = 0, qy = 0, qz = 0;
    for (let c = 0; c < 4; c++) { const w = j.w[v*4 + c]; if (!(w > 0)) continue; const m = Sk[j.j[v*4 + c]];
      px += w*(m[0]*x + m[4]*y + m[8]*z + m[12]); py += w*(m[1]*x + m[5]*y + m[9]*z + m[13]); pz += w*(m[2]*x + m[6]*y + m[10]*z + m[14]);
      qx += w*(m[0]*nx + m[4]*ny + m[8]*nz); qy += w*(m[1]*nx + m[5]*ny + m[9]*nz); qz += w*(m[2]*nx + m[6]*ny + m[10]*nz); }
    sp[v*3] = px; sp[v*3 + 1] = py; sp[v*3 + 2] = pz; sn[v*3] = qx; sn[v*3 + 1] = qy; sn[v*3 + 2] = qz; }
  const gl = R.gl;
  for (const k of ['upper', 'legs', 'skin', 'head', 'collar']) { const m = kn.mesh[k], ix = m.idx; if (!ix.length || ((k === 'head' || k === 'collar') && knBlocky())) continue;
    for (let c = 0; c < ix.length; c++) { const v = ix[c]*3; m.P[c*3] = sp[v]; m.P[c*3 + 1] = sp[v + 1]; m.P[c*3 + 2] = sp[v + 2]; m.N[c*3] = sn[v]; m.N[c*3 + 1] = sn[v + 1]; m.N[c*3 + 2] = sn[v + 2]; }
    gl.bindBuffer(gl.ARRAY_BUFFER, m.p); gl.bufferData(gl.ARRAY_BUFFER, m.P, gl.DYNAMIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, m.n); gl.bufferData(gl.ARRAY_BUFFER, m.N, gl.DYNAMIC_DRAW); }
  g.headM = mMul(Sk[g.head], knHeadRest());   // where the blocky head sits: carried rigidly by the head joint
}
// the blocky head's own place in the bind pose: its base (y = 4 in the studio) on the neck, as tall as the head it replaces
function knHeadRest() { const g = kn.rig, m = new Float32Array(16); m[0] = m[5] = m[10] = g.k; m[15] = 1; m[12] = 0; m[13] = g.neck - 4*g.k; m[14] = g.headZ; return m; }
function drawKenney(own, mv, P, tx) {
  const M = kn.mesh, sp = this.spec, po = this.pose, w0 = this.wrap, one = [1, 1, 1];
  if (!kn.t0) kn.t0 = performance.now();
  try { knPose(this, (performance.now() - kn.t0)/1000); } catch (e) { console.error(e); return own.call(this, mv, P, tx); }
  this.pose = null; this.spec = 0; this.wrap = .35;
  this.draw(M.upper, tx.upper, mv, P, one, false);
  this.draw(M.legs, tx.legs, mv, P, one, false);
  this.draw(M.skin, this.white, mv, P, tx.skin || tx.tint || one, false);
  if (!knBlocky()) { if (M.collar.idx.length) this.draw(M.collar, this.white, mv, P, (kn.tex && kn.tex.tone) || tx.skin || one, false); if (kn.tex) this.draw(M.head, kn.tex, mv, P, one, false); this.spec = sp; this.wrap = w0; }
  else {   // the studio's own head, face and hair, on the head joint
    this.spec = sp; this.wrap = w0;
    const hm = m4mul(mv, kn.rig.headM), B = this.body, d = this.draw, ol = this.outline.on, studs = new Set((B.studs || []).filter(x => x.part === 'head').map(x => x.mesh));
    this.outline.on = false;
    this.draw = function (m) { if (m === B.head || m === B.cube || m === B.inlet || m === this._hairM || studs.has(m)) return d.apply(this, arguments); };
    try { own.call(this, hm, P, tx); } finally { delete this.draw; this.outline.on = ol; }
  }
  this.pose = po;
  if (kn.shot) { const f = kn.shot; kn.shot = null; try { f(this.gl.canvas.toDataURL('image/png')); } catch (e) { f(null); } }
}
// the Moves page lists Kenney's clips while the Kenney maker is open
function knMoves() {
  const pg = $q('#pgAnim'); if (!pg || !kn.anims || $q('#knMoves')) return;
  const d = document.createElement('div'); d.className = 'ansec'; d.id = 'knMoves';
  d.innerHTML = '<div class="anims">' + [['still', 'Still']].concat(kn.anims.order.map(id => [id, kn.anims.clips[id].label])).map(([id, n]) => `<button type="button" class="anim${id === kn.clip ? ' on' : ''}" data-kclip="${id}">${n}</button>`).join('') + '</div>';
  pg.appendChild(d);
  d.addEventListener('click', e => { const b = e.target.closest('[data-kclip]'); if (b) setClip(b.dataset.kclip); });
}
function setClip(id) { if (id !== 'still' && !(kn.anims && kn.anims.clips[id])) return; kn.clip = id; kn.t0 = performance.now(); document.querySelectorAll('#knMoves [data-kclip]').forEach(b => b.classList.toggle('on', b.dataset.kclip === id)); }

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
  if (on) { const v = S.status().view; if (v !== 'head' && v !== 'shirt' && v !== 'finish' && !(knOn && v === 'anim')) C.setCat('shirt'); skinTab(); }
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
    <button id="mcGlb" class="g-btn full" type="button" style="margin-top:.6rem">Download the model (.glb)</button>
    <details><summary>How do I put it in Minecraft?</summary>
      <h3>Phone, tablet or Windows (Bedrock)</h3><ol><li>Open Minecraft and tap <b>Dressing Room</b>.</li><li>Go to <b>Classic Skins</b>, then <b>Owned</b>, and tap <b>Import</b>.</li><li>Tap <b>Choose New Skin</b> and pick the file.</li></ol>
      <h3>Java on a computer</h3><ol><li>Download the <b>Classic</b> skin.</li><li>Open the Launcher, go to <b>Skins</b>, then <b>New skin</b>.</li><li>Pick the file and click <b>Save &amp; Use</b>.</li></ol>
    </details>`;
  s3.prepend(d);
  d.addEventListener('click', async e => {
    const r = e.target.closest('[data-res]');
    if (r) return setRes(+r.dataset.res);
    if (e.target.closest('#mcGlb')) { try { const M = await mc(); await push(); if (!(await paidModel())) return; saveGLB(await mcGLB(M), fileBase('minecraft-character')); } catch (x) { console.error(x); say("Couldn't save the model"); } return; }
    if (e.target.closest('#mcDl')) { try { const M = await mc(); await push(); await M.set({ name: S.get().name || '' }); const out = await M.download(); say('Saved ' + ((out && out.file) || 'your skin')); } catch (x) { console.error(x); say("Couldn't save the skin"); } }
  });
}

/* ---------- model downloads (.glb) for the Minecraft skin and the Kenney character ----------
   The blocky avatar already has one (the studio's own R6 .glb, behind the Pearls price sheet). These two go through the
   same sheet: paidModel() presses the studio's own button with the download caught, so the price, the "already paid for
   this character" memory and the wording are the studio's, and what it would have saved (the avatar's .glb) comes back
   here: the Kenney model takes its blocky head and hair from it. */
async function paidModel() {
  const btn = $q('#dlGLB'), keep = GRUG.download; let got = null;
  if (!btn || !btn.onclick) return null;
  GRUG.download = (f, b) => { got = b; };
  try { await btn.onclick.call(btn, {}); for (let i = 0; i < 30 && !got; i++) await new Promise(r => setTimeout(r, 100)); } finally { GRUG.download = keep; }
  return got ? new Uint8Array(await got.arrayBuffer()) : null;
}
/* a small .glb writer: bytes are added as buffer views, the rest is the glTF description */
function glbWriter() {
  const chunks = [], g = { asset: { version: '2.0', generator: 'Grug Character Studio' }, scene: 0, scenes: [{ nodes: [] }], nodes: [], meshes: [], materials: [], textures: [], images: [], samplers: [], accessors: [], bufferViews: [], buffers: [{}] };
  let len = 0;
  const view = (bytes, target) => { const pad = (4 - len % 4) % 4; if (pad) { chunks.push(new Uint8Array(pad)); len += pad; } const b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    chunks.push(b); g.bufferViews.push(Object.assign({ buffer: 0, byteOffset: len, byteLength: b.byteLength }, target ? { target } : {})); len += b.byteLength; return g.bufferViews.length - 1; };
  const acc = (arr, type, o) => { const n = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 }[type], ct = arr instanceof Float32Array ? 5126 : arr instanceof Uint16Array ? 5123 : arr instanceof Uint8Array ? 5121 : 5125;
    const a = Object.assign({ bufferView: view(arr, o && o.target), componentType: ct, count: arr.length/n, type }, (o && o.extra) || {});
    if (o && o.minmax) { const lo = Array(n).fill(Infinity), hi = Array(n).fill(-Infinity); for (let i = 0; i < arr.length; i++) { const k = i % n; if (arr[i] < lo[k]) lo[k] = arr[i]; if (arr[i] > hi[k]) hi[k] = arr[i]; } a.min = lo; a.max = hi; }
    g.accessors.push(a); return g.accessors.length - 1; };
  const png = async (canvasOrBytes, name) => { const bytes = canvasOrBytes instanceof Uint8Array ? canvasOrBytes : new Uint8Array(await (await new Promise(r => canvasOrBytes.toBlob(r, 'image/png'))).arrayBuffer());
    g.images.push({ bufferView: view(bytes), mimeType: 'image/png', name }); return g.images.length - 1; };
  const finish = () => { g.buffers[0].byteLength = len; ['textures', 'images', 'samplers', 'animations', 'skins'].forEach(k => { if (g[k] && !g[k].length) delete g[k]; });
    let js = new TextEncoder().encode(JSON.stringify(g)); const jp = (4 - js.length % 4) % 4, bp = (4 - len % 4) % 4, total = 12 + 8 + js.length + jp + 8 + len + bp, out = new Uint8Array(total), dv = new DataView(out.buffer);
    dv.setUint32(0, 0x46546C67, true); dv.setUint32(4, 2, true); dv.setUint32(8, total, true); dv.setUint32(12, js.length + jp, true); dv.setUint32(16, 0x4E4F534A, true); out.set(js, 20); out.fill(32, 20 + js.length, 20 + js.length + jp);
    let o = 20 + js.length + jp; dv.setUint32(o, len + bp, true); dv.setUint32(o + 4, 0x004E4942, true); o += 8; for (const c of chunks) { out.set(c, o); o += c.byteLength; } return out; };
  return { g, view, acc, png, finish };
}
// read a .glb: its description and a way to copy an accessor out
function glbRead(u8) {
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength), n = dv.getUint32(12, true), j = JSON.parse(new TextDecoder().decode(u8.subarray(20, 20 + n))), bin = u8.subarray(20 + n + 8);
  const acc = i => { const a = j.accessors[i], v = j.bufferViews[a.bufferView], k = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 }[a.type], T = { 5126: Float32Array, 5123: Uint16Array, 5125: Uint32Array, 5121: Uint8Array }[a.componentType], sz = T.BYTES_PER_ELEMENT*k, st = v.byteStride || sz, off = (v.byteOffset || 0) + (a.byteOffset || 0);
    const out = new T(a.count*k), d = new DataView(bin.buffer, bin.byteOffset + off, st*(a.count - 1) + sz), get = { 5126: 'getFloat32', 5123: 'getUint16', 5125: 'getUint32', 5121: 'getUint8' }[a.componentType];
    for (let e = 0; e < a.count; e++) for (let c = 0; c < k; c++) out[e*k + c] = d[get](e*st + c*T.BYTES_PER_ELEMENT, true); return out; };
  const image = i => { const v = j.bufferViews[j.images[i].bufferView]; return bin.slice(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength); };
  return { j, acc, image };
}
const lin = c => c.map(v => Math.pow(v, 2.2));
const fileBase = d => (S.get().name || d).replace(/[^\w -]+/g, '').trim() || d;
/* the Kenney character: the rig as it stands (sliders included), clothes as textures, all ten clips */
async function knGLB(avatar) {
  const g = kn.rig, G = g.G, j = kn.raw, W = glbWriter(), o = W.g, LIN = 9729, CLAMP = 33071;
  o.asset.extras = { units: 'The studio\'s units: about 5.25 tall, feet at the origin, facing +Z.', rig: 'Kenney Animated Characters (CC0, www.kenney.nl)', clips: kn.anims.order.map(id => kn.anims.clips[id].label),
    note: 'One skinned mesh: Shirt (torso and arms), Pants (legs and feet), Skin (hands and neck) and the head. The head and neck are not animated: the head stays stiff on the chest.' };
  o.samplers.push({ magFilter: LIN, minFilter: LIN, wrapS: CLAMP, wrapT: CLAMP });
  const tex = async (c, name) => { o.textures.push({ source: await W.png(c, name), sampler: 0 }); return o.textures.length - 1; };
  const mat = (name, t, col) => { o.materials.push({ name, pbrMetallicRoughness: Object.assign({ metallicFactor: 0, roughnessFactor: 1 }, t != null ? { baseColorTexture: { index: t } } : {}, col ? { baseColorFactor: col.concat(1) } : {}) }); return o.materials.length - 1; };
  const skinHex = ($q('#skin') && $q('#skin').value) || '#f2c39a', skinRgb = [1, 3, 5].map(i => parseInt(skinHex.slice(i, i + 2), 16)/255);
  const prim = (grp, material, uv) => { const ix = grp.i, n = ix.length, P = new Float32Array(n*3), N = new Float32Array(n*3), T = new Float32Array(n*2), Jn = new Uint8Array(n*4), Wt = new Float32Array(n*4);
    for (let c = 0; c < n; c++) { const v = ix[c]; for (let e = 0; e < 3; e++) { P[c*3 + e] = g.bp[v*3 + e]; N[c*3 + e] = j.v.n[v*3 + e]; } T[c*2] = grp.t ? grp.t[c*2] : j.v.t[v*2]; T[c*2 + 1] = grp.t ? grp.t[c*2 + 1] : j.v.t[v*2 + 1];
      let sum = 0; for (let e = 0; e < 4; e++) sum += j.v.w[v*4 + e]; for (let e = 0; e < 4; e++) { Jn[c*4 + e] = j.v.w[v*4 + e] > 0 ? j.v.j[v*4 + e] : 0; Wt[c*4 + e] = j.v.w[v*4 + e]/(sum || 1); } }
    const at = { POSITION: W.acc(P, 'VEC3', { target: 34962, minmax: true }), NORMAL: W.acc(N, 'VEC3', { target: 34962 }), JOINTS_0: W.acc(Jn, 'VEC4', { target: 34962 }), WEIGHTS_0: W.acc(Wt, 'VEC4', { target: 34962 }) };
    if (uv) at.TEXCOORD_0 = W.acc(T, 'VEC2', { target: 34962 }); return { attributes: at, material }; };
  const shirtM = mat('Shirt', await tex(V3.comp.upper, 'Shirt')), prims = [prim(j.upper, shirtM, true), prim(j.legs, mat('Pants', await tex(V3.comp.legs, 'Pants')), true), prim(j.skin, mat('Skin', null, lin(skinRgb)), false)];
  if (!knBlocky() && j.collar.i.length) prims.push(prim(j.collar, mat('Neck', null, lin((kn.tex && kn.tex.tone) || skinRgb)), false));
  if (!knBlocky()) prims.push(prim(j.head, mat('Head', await tex(new Uint8Array(await (await fetch(`/character/kenney/skin-${kn.head}.png`)).arrayBuffer()), 'Head')), true));
  // the joints, then the mesh
  G.names.forEach((nm, i) => o.nodes.push({ name: nm, translation: Array.from(g.t1[i]), rotation: G.r[i], scale: G.s[i] }));
  G.parent.forEach((p, i) => { if (p >= 0) (o.nodes[p].children = o.nodes[p].children || []).push(i); });
  const ibm = new Float32Array(g.nj*16); g.IB.forEach((m, i) => ibm.set(m, i*16));
  o.skins = [{ name: 'Rig', joints: G.names.map((_, i) => i), inverseBindMatrices: W.acc(ibm, 'MAT4') }];
  o.meshes.push({ name: 'Character', primitives: prims });
  o.nodes.push({ name: 'Character', mesh: 0, skin: 0 }); const meshNode = o.nodes.length - 1;
  o.scenes[0].nodes = G.parent.map((p, i) => p < 0 ? i : -1).filter(i => i >= 0).concat(meshNode);
  if (knBlocky() && avatar) {   // the blocky head and its hair, from the avatar's own .glb, carried by the head joint
    const A = glbRead(avatar), hn = A.j.nodes.find(n => n.name === 'Head'), hm = A.j.meshes[hn.mesh], hp = [];
    for (const p of hm.primitives) { const am = A.j.materials[p.material], bt = am.pbrMetallicRoughness.baseColorTexture, at = { POSITION: W.acc(A.acc(p.attributes.POSITION), 'VEC3', { target: 34962, minmax: true }), NORMAL: W.acc(A.acc(p.attributes.NORMAL), 'VEC3', { target: 34962 }) };
      let ti = null; if (bt) { const t = A.j.textures[bt.index], sm0 = A.j.samplers[t.sampler]; o.samplers.push(sm0); o.textures.push({ source: await W.png(A.image(t.source), 'Face'), sampler: o.samplers.length - 1 }); ti = o.textures.length - 1; at.TEXCOORD_0 = W.acc(A.acc(p.attributes.TEXCOORD_0), 'VEC2', { target: 34962 }); }
      const ia = A.acc(p.indices); hp.push({ attributes: at, indices: W.acc(ia instanceof Uint8Array ? Uint16Array.from(ia) : ia, 'SCALAR', { target: 34963 }), material: mat('Face', ti) }); }
    o.meshes.push({ name: 'BlockyHead', primitives: hp });
    // the avatar's file faces -Z with its head's base at the node: turn it round, then to its place under the head joint
    const turn = new Float32Array(16); turn[0] = -g.k; turn[5] = g.k; turn[10] = -g.k; turn[15] = 1; turn[13] = g.neck; turn[14] = g.headZ;
    o.nodes.push({ name: 'BlockyHead', mesh: o.meshes.length - 1, matrix: Array.from(mMul(g.IB[g.head], turn)) });
    (o.nodes[g.head].children = o.nodes[g.head].children || []).push(o.nodes.length - 1);
  }
  o.animations = kn.anims.order.map(id => { const c = kn.anims.clips[id], times = Float32Array.from({ length: c.frames }, (_, f) => f/c.fps), ti = W.acc(times, 'SCALAR', { minmax: true }), a = { name: c.label, channels: [], samplers: [] };
    const add = (node, path, arr, type) => { a.samplers.push({ input: ti, output: W.acc(arr, type), interpolation: 'LINEAR' }); a.channels.push({ sampler: a.samplers.length - 1, target: { node, path } }); };
    G.names.forEach((nm, i) => { if (c.rot[nm]) add(i, 'rotation', Float32Array.from(c.rot[nm]), 'VEC4'); });
    if (c.hips) { const hj = G.names.indexOf(c.hipsJoint); add(hj, 'translation', Float32Array.from(c.hips, (v, e) => g.t1[hj][e % 3] + v*g.hipH), 'VEC3'); }
    return a; });
  return W.finish();
}
/* the Minecraft character: six boxes on their joints, wearing the skin */
async function mcGLB(M) {
  const W = glbWriter(), o = W.g, skin = M.skinCanvas();
  o.asset.extras = { units: 'About 5.25 tall (32 Minecraft pixels), feet at the origin, facing +Z.', note: 'Head, Body, RightArm, LeftArm, RightLeg, LeftLeg: each part turns about its own joint. The texture is the Minecraft skin itself.' };
  o.samplers.push({ magFilter: 9728, minFilter: 9728, wrapS: 33071, wrapT: 33071 });
  o.textures.push({ source: await W.png(skin, 'Skin'), sampler: 0 });
  o.materials.push({ name: 'Skin', pbrMetallicRoughness: { baseColorTexture: { index: 0 }, metallicFactor: 0, roughnessFactor: 1 }, alphaMode: 'MASK', alphaCutoff: .5 });
  const part = (name, cx, cy, w, h, d, u, v, py) => {   // py: the joint's height, in pixels
    const P = [], N = [], T = [], I = [], E = .02;
    const face = (pts, nr, r) => { const b = P.length/3; pts.forEach(q => P.push(q[0]*K, (q[1] - py)*K, q[2]*K)); for (let k = 0; k < 4; k++) N.push(nr[0], nr[1], nr[2]);
      const u0 = (r[0] + E)/64, v0 = (r[1] + E)/64, u1 = (r[0] + r[2] - E)/64, v1 = (r[1] + r[3] - E)/64; T.push(u0, v0, u1, v0, u1, v1, u0, v1); I.push(b, b + 3, b + 2, b, b + 2, b + 1); };
    const x0 = cx - w/2, x1 = cx + w/2, y0 = cy - h/2, y1 = cy + h/2, z0 = -d/2, z1 = d/2;
    face([[x0, y1, z1], [x1, y1, z1], [x1, y0, z1], [x0, y0, z1]], [0, 0, 1], [u + d, v + d, w, h]); face([[x1, y1, z0], [x0, y1, z0], [x0, y0, z0], [x1, y0, z0]], [0, 0, -1], [u + 2*d + w, v + d, w, h]);
    face([[x0, y1, z0], [x0, y1, z1], [x0, y0, z1], [x0, y0, z0]], [-1, 0, 0], [u, v + d, d, h]); face([[x1, y1, z1], [x1, y1, z0], [x1, y0, z0], [x1, y0, z1]], [1, 0, 0], [u + d + w, v + d, d, h]);
    face([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0], [u + d, v, w, d]); face([[x0, y0, z1], [x1, y0, z1], [x1, y0, z0], [x0, y0, z0]], [0, -1, 0], [u + d + w, v, w, d]);
    o.meshes.push({ name, primitives: [{ attributes: { POSITION: W.acc(new Float32Array(P), 'VEC3', { target: 34962, minmax: true }), NORMAL: W.acc(new Float32Array(N), 'VEC3', { target: 34962 }), TEXCOORD_0: W.acc(new Float32Array(T), 'VEC2', { target: 34962 }) }, indices: W.acc(new Uint16Array(I), 'SCALAR', { target: 34963 }), material: 0 }] });
    o.nodes.push({ name, mesh: o.meshes.length - 1, translation: [0, (py - 12)*K, 0] }); return o.nodes.length - 1; };
  o.nodes.push({ name: 'Body', translation: [0, 12*K, 0], children: [] });   // the root: at the hips; its own box hangs from it
  const kids = [part('Torso', 0, 18, 8, 12, 4, 16, 16, 12), part('Head', 0, 28, 8, 8, 8, 0, 0, 24), part('RightArm', -6, 18, 4, 12, 4, 40, 16, 22), part('LeftArm', 6, 18, 4, 12, 4, 32, 48, 22), part('RightLeg', -2, 6, 4, 12, 4, 0, 16, 12), part('LeftLeg', 2, 6, 4, 12, 4, 16, 48, 12)];
  o.nodes[0].children = kids; o.scenes[0].nodes = [0];
  return W.finish();
}
const saveGLB = (u8, name) => { GRUG.download(name + '.glb', new Blob([u8], { type: 'model/gltf-binary' })); say('Saved ' + name + '.glb'); };

/* ---------- the Kenney maker's Done page: the model, and a picture ---------- */
if (s3) {
  const d = document.createElement('div'); d.id = 'knDone'; d.className = 'g-card card';
  d.innerHTML = '<h2 class="ttl">Your Kenney character</h2><button id="knDl" class="g-btn g-btn--primary full" type="button">Download the model (.glb)</button><button id="knPic" class="g-btn full" type="button" style="margin-top:.6rem">Save a picture</button><p class="kn-cc">Characters by <a href="https://www.kenney.nl" target="_blank" rel="noopener">Kenney</a> (CC0)</p>';
  s3.prepend(d);
  $q('#knDl').addEventListener('click', async () => { try { if (!kn.rig || !kn.anims) return; const av = await paidModel(); if (!av) return; say('Making the model…'); saveGLB(await knGLB(av), fileBase('kenney-character')); } catch (e) { console.error(e); say("Couldn't save the model"); } });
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
window.GrugMerge = { knGLB, mcGLB, paidModel, setMake, setRes, res: () => res, make: () => (mcOn ? 'minecraft' : knOn ? 'kenney' : 'avatar'), setKenney, kenney: () => ({ body: kn.body, head: kn.head, shape: Object.assign({}, kn.shape), clip: kn.clip, ready: !!kn.mesh }), setClip, push, importRoblox, minecraft: mc };
})();
