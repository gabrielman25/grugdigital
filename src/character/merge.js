/* ===== One Character Studio: the blocky avatar and the Minecraft skin in the same panel (/character/) =====
   The owner's call (December 2026): one editor, one panel on the right, and whatever you are wearing follows you when you
   switch between "Blocky avatar" and "Minecraft skin". The Roblox to Minecraft converter is the wardrobe's first tile,
   "Import from Roblox", and what it converts is worn by both.

   How: the Minecraft engine (agents/minecraft/studio.js) runs in a same-origin iframe, /minecraft/view/, that shows only
   its 3D mannequin over the studio's own canvas. This layer drives it through window.GrugMinecraft in that frame:
     - a wardrobe top or bottom is the same id in both, so it is set by id (the Minecraft copy was made by
       src/minecraft/convert.py, which cleans bare skin and shading properly);
     - anything else the avatar wears (the starting outfit, a painted one, mixed sleeves) is resized face by face from
       the 585 x 559 shirt / pants templates into a skin layer (toLayer) and handed over with GrugMinecraft.wearLayer;
     - a Roblox catalog picture goes to GrugMinecraft.importRoblox, and the layer it makes comes back the other way
       (toTemplate) for the avatar to wear with GrugStudio.wearTemplates.
   A Roblox box and a Minecraft box unfold the same way, so each face maps onto the face of the same name.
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

/* ---------- the Minecraft view (made the first time it is needed) ---------- */
let frame = null, mcReady = null, mcOn = false;
const given = { shirt: null, pants: null };   // the template canvases the Minecraft side already wears a layer for
function fit() {   // keep the mannequin clear of the top bar and the panel
  if (!frame || !frame.contentDocument) return;
  const p = $q('#panel').getBoundingClientRect(), st = frame.contentDocument.documentElement.style, side = p.left > innerWidth * 0.3;
  st.setProperty('--pad-t', '5.5rem'); st.setProperty('--pad-r', side ? Math.round(innerWidth - p.left) + 'px' : '0px'); st.setProperty('--pad-b', side ? '0px' : Math.round(innerHeight - p.top) + 'px');
  try { frame.contentWindow.dispatchEvent(new Event('resize')); } catch (e) {}
}
function mc() {
  if (!mcReady) {
    frame = document.createElement('iframe'); frame.id = 'mcView'; frame.title = 'Your Minecraft skin in 3D'; frame.src = '/minecraft/view/';
    $q('#view3d').after(frame);
    mcReady = new Promise((res, rej) => frame.addEventListener('load', async () => {
      try { const M = frame.contentWindow.GrugMinecraft; await M.whenReady; fit(); res(M); } catch (e) { rej(e); }
    }));
    addEventListener('resize', fit);
  }
  return mcReady;
}
// make the Minecraft mannequin wear what the avatar wears
let pushN = 0;
async function push() {
  if (!mcOn) return;
  const n = ++pushN, M = await mc(); if (n !== pushN) return;
  const w = S.worn(), g = S.get(), o = { skin: g.skin, name: g.name || '' }, top = w.top && !w.mixed;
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
sw.innerHTML = '<button role="tab" data-make="avatar" class="on" aria-selected="true">Blocky avatar</button><button role="tab" data-make="minecraft" aria-selected="false">Minecraft skin</button>';
document.body.appendChild(sw);
const headWord = $q('#cats .cat[data-c="head"] span');
function skinTab() {   // the Head page is the skin colour in the Minecraft maker
  if (!mcOn || document.body.dataset.cat !== 'head') return;
  const t = document.querySelectorAll('#subtabs .subtab').item(1); if (t && !t.classList.contains('on')) t.click();
}
function setMake(m) {
  mcOn = m === 'minecraft';
  document.body.classList.toggle('mc', mcOn);
  sw.querySelectorAll('button').forEach(b => { const on = b.dataset.make === m; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
  if (headWord) headWord.textContent = mcOn ? 'Skin' : 'Head';
  const done = $q('#doneTitle');
  if (mcOn) {
    mc().then(fit); push();
    const v = S.status().view; if (v !== 'head' && v !== 'shirt' && v !== 'finish') C.setCat('shirt');
    skinTab();
  } else {
    const t = document.querySelectorAll('#subtabs .subtab').item(0); if (t && document.body.dataset.cat === 'head' && !t.classList.contains('on')) t.click();
  }
  try { history.replaceState(null, '', mcOn ? '?make=minecraft' : location.pathname); } catch (e) {}
}
sw.addEventListener('click', e => { const b = e.target.closest('[data-make]'); if (b) setMake(b.dataset.make); });
new MutationObserver(skinTab).observe(document.body, { attributes: true, attributeFilter: ['data-cat'] });

/* ---------- the Minecraft download, on the Done page ---------- */
const s3 = $q('#s3');
if (s3) {
  const d = document.createElement('div'); d.id = 'mcDone'; d.className = 'g-card card';
  d.innerHTML = `<h2 class="ttl">Your Minecraft skin</h2>
    <div class="mc-res" role="group" aria-label="How sharp"><button data-res="128" class="on">Super sharp<small>HD, for Bedrock</small></button><button data-res="64">Classic<small>Every Minecraft</small></button></div>
    <button id="mcDl" class="g-btn g-btn--primary full" type="button">Download my skin</button>
    <details><summary>How do I put it in Minecraft?</summary>
      <h3>Phone, tablet or Windows (Bedrock)</h3><ol><li>Open Minecraft and tap <b>Dressing Room</b>.</li><li>Go to <b>Classic Skins</b>, then <b>Owned</b>, and tap <b>Import</b>.</li><li>Tap <b>Choose New Skin</b> and pick the file.</li></ol>
      <h3>Java on a computer</h3><ol><li>Download the <b>Classic</b> skin.</li><li>Open the Launcher, go to <b>Skins</b>, then <b>New skin</b>.</li><li>Pick the file and click <b>Save &amp; Use</b>.</li></ol>
    </details>`;
  s3.prepend(d);
  d.addEventListener('click', async e => {
    const r = e.target.closest('[data-res]');
    if (r) { d.querySelectorAll('[data-res]').forEach(b => b.classList.toggle('on', b === r)); (await mc()).set({ res: +r.dataset.res }); return; }
    if (e.target.closest('#mcDl')) { try { const M = await mc(); await push(); await M.set({ name: S.get().name || '' }); const out = await M.download(); say('Saved ' + ((out && out.file) || 'your skin')); } catch (x) { console.error(x); say("Couldn't save the skin"); } }
  });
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
const q = new URLSearchParams(location.search);
S.whenReady.then(() => {
  if (q.get('make') === 'minecraft') setMake('minecraft');
  if (q.get('import') === 'roblox') { C.setCat('shirt'); open(); }
});
window.GrugMerge = { setMake, make: () => (mcOn ? 'minecraft' : 'avatar'), push, importRoblox, minecraft: mc };
})();
