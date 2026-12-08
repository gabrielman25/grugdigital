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
   head, face and hair on the neck, sized to the head it replaces: everything but the head is filtered out of the studio's
   own drawChar for that pass. */
const KBODY = [['feminine', 'Feminine'], ['large', 'Masculine'], ['medium', 'Medium'], ['small', 'Small']];
const KHEAD = [['skater-masculine', 'Skater'], ['skater-feminine', 'Skater girl'], ['adventurer', 'Adventurer'], ['criminal-masculine', 'Moustache'], ['cyborg-feminine', 'Cyborg']];
let knOn = false;
const kn = { body: 'medium', head: 'skater-masculine', mesh: null, tex: null, meshes: {}, texes: {}, shot: null };
try { const o = JSON.parse(localStorage.getItem('grug.studio.kenney') || '{}'); if (KBODY.some(b => b[0] === o.body)) kn.body = o.body; if (o.head === 'blocky' || KHEAD.some(h => h[0] === o.head)) kn.head = o.head; } catch (e) {}
const knBlocky = () => kn.head === 'blocky';
async function knLoad() {
  const R = V3.r, b = kn.body, h = kn.head;
  if (!kn.meshes[b]) kn.meshes[b] = fetch(`/character/kenney/${b}.json`).then(r => r.json()).then(j => {
    const mk = g => R.mesh({ p: g.p, n: g.n, t: g.t, i: Array.from({ length: g.p.length / 3 }, (_, i) => i) });
    return { upper: mk(j.upper), legs: mk(j.legs), skin: mk(j.skin), head: mk(j.head), neck: j.neck, headZ: j.headZ };
  });
  if (h !== 'blocky' && !kn.texes[h]) kn.texes[h] = new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(R.tex(im)); im.onerror = no; im.src = `/character/kenney/skin-${h}.png`; });
  try { const [m, t] = await Promise.all([kn.meshes[b], h === 'blocky' ? null : kn.texes[h]]); if (b === kn.body && h === kn.head) { kn.mesh = m; kn.tex = t; } }
  catch (e) { console.error(e); say("Couldn't load that character"); }
}
function drawKenney(own, mv, P, tx) {
  const M = kn.mesh, sp = this.spec, po = this.pose, w0 = this.wrap, one = [1, 1, 1];
  this.pose = null; this.spec = 0; this.wrap = .35;
  this.draw(M.upper, tx.upper, mv, P, one, false);
  this.draw(M.legs, tx.legs, mv, P, one, false);
  this.draw(M.skin, this.white, mv, P, tx.skin || tx.tint || one, false);
  if (!knBlocky()) { if (kn.tex) this.draw(M.head, kn.tex, mv, P, one, false); this.spec = sp; this.wrap = w0; }
  else {   // the studio's own head (y 4 to 5.25) on Kenney's neck, as tall as the head it replaces
    this.spec = sp; this.wrap = w0;
    const k = (5.25 - M.neck) / 1.25, Sm = m4T(0, 0, 0); Sm[0] = Sm[5] = Sm[10] = k;
    const hm = m4mul(mv, m4mul(m4T(0, M.neck, M.headZ), m4mul(Sm, m4T(0, -4, 0))));
    const B = this.body, d = this.draw, ol = this.outline.on, studs = new Set((B.studs || []).filter(x => x.part === 'head').map(x => x.mesh));
    this.outline.on = false;
    this.draw = function (m) { if (m === B.head || m === B.cube || m === B.inlet || m === this._hairM || studs.has(m)) return d.apply(this, arguments); };
    try { own.call(this, hm, P, tx); } finally { delete this.draw; this.outline.on = ol; }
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
  <div class="kn-row kn-heads" role="group" aria-label="Head">${KHEAD.map(([id, n]) => `<button data-khead="${id}" title="${n}" aria-label="${n}" style="background-image:url(/character/kenney/skin-${id}.png)"></button>`).join('')}<button data-khead="blocky">Blocky head</button></div>`;
document.body.appendChild(kb);
function knSync() {
  kb.querySelectorAll('[data-kbody]').forEach(b => b.classList.toggle('on', b.dataset.kbody === kn.body));
  kb.querySelectorAll('[data-khead]').forEach(b => b.classList.toggle('on', b.dataset.khead === kn.head));
  try { localStorage.setItem('grug.studio.kenney', JSON.stringify({ body: kn.body, head: kn.head })); } catch (e) {}
  if (knOn) { knLoad(); lite(!knBlocky()); }
}
function setKenney(o) { if (o.body && KBODY.some(b => b[0] === o.body)) kn.body = o.body; if (o.head && (o.head === 'blocky' || KHEAD.some(h => h[0] === o.head))) kn.head = o.head; knSync(); }
kb.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setKenney({ body: b.dataset.kbody, head: b.dataset.khead }); });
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
window.GrugMerge = { setMake, setRes, res: () => res, make: () => (mcOn ? 'minecraft' : knOn ? 'kenney' : 'avatar'), setKenney, kenney: () => ({ body: kn.body, head: kn.head, ready: !!kn.mesh }), push, importRoblox, minecraft: mc };
})();
