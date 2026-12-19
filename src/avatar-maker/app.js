/* ===== Grug Avatar Maker: the studio as an app (body.app, avatar-maker/app.html) =====
   Built in by src/avatar-maker/build.py. Uses the studio's own pieces: window.GrugStudio (get / set), the page's
   state (rawShirt, rawPants), window.GrugAcc (the Clothing tab, src/character/accessories.js) and window.PWA_ENV
   (pwa-guard.js: in the installed app, or the browser demo, whose downloads are switched off).

   - Blocky avatar only, and still: no idle pose, no turntable, no bubbles, no blinks or pops.
   - The top bar: Avatar | Characters (the app's two pages), Open, Save, Export (the studio's Done page).
   - .grugavatar files: a JSON file with the look, the painted shirt and pants, what is worn and the Sketch pieces in it.
     Save writes back to the file that was opened when the browser allows it (desktop Chrome), otherwise downloads a new
     one; Open takes a file from the picker, a drop on the page, or the computer itself (the installed app is the
     .grugavatar handler: manifest file_handlers + launchQueue).
   - Clothing → Mine → Make your own opens Grug Sketch over the editor; its "Wear it" puts the piece on here. */
(() => {
'use strict';
const S = window.GrugStudio, C = window.__creator, $q = s => document.querySelector(s);
if (!S || !C || !document.body.classList.contains('app')) return;
const ENV = window.PWA_ENV || {}, DEMO = !!ENV.demo;
const TYPE = 'application/vnd.grugdigital.avatar+json', EXT = '.grugavatar', FORMAT = 'grugavatar';
const PICK = [{ description: 'Grug avatar', accept: { [TYPE]: [EXT] } }];
const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  open: svg('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v1"/><path d="M3 7v11a1 1 0 0 0 1 1h14.5a1 1 0 0 0 1-.8L21.5 11a1 1 0 0 0-1-1.2H7a1 1 0 0 0-1 .8L3.5 19"/>'),
  save: svg('<path d="M5 3h11l3 3v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M7 3v5h8V3M7 21v-7h10v7"/>'),
  saveAs: svg('<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M7 21v-7h8M17 3v6M14 6h6"/>'),
  export: svg('<path d="M12 4v11M7 10l5 5 5-5M4 20h16"/>'),
  close: svg('<path d="M6 6l12 12M18 6L6 18"/>')
};

/* ---------- a short message ---------- */
const toastEl = document.createElement('div'); toastEl.className = 'am-toast'; toastEl.hidden = true; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl);
let toastT = 0;
const toast = m => { toastEl.textContent = m; toastEl.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { toastEl.hidden = true; }, 3200); };

/* ---------- still: nothing moves unless the person moves it ---------- */
function still() {
  try {
    if (typeof V3 !== 'undefined') { V3.anim = 'still'; V3.spin = false; }
    if (C.SCN && C.SCN.bubs && C.SCN.bubs.length) C.SCN.bubs.length = 0;
    const A = C.ANIM;
    if (A) { A.nextBlink = 1e9; if (A.pop) for (const k in A.pop) A.pop[k] = 99; A.browUp = A.headPop = A.hairPop = A.nod = 99; }
  } catch (e) {}
}
(function loop() { still(); requestAnimationFrame(loop); })();
{ const sp = $q('#spin'); if (sp) sp.hidden = true; }

/* ---------- Blocky only ---------- */
function blocky() { try { if (window.GrugMerge && GrugMerge.make() !== 'avatar') GrugMerge.setMake('avatar'); } catch (e) {} }

/* ---------- the top bar ---------- */
const bar = $q('.topbar');
if (bar) {
  const tabs = document.createElement('nav'); tabs.className = 'am-tabs'; tabs.setAttribute('aria-label', 'App');
  tabs.innerHTML = '<a class="on" aria-current="page" href="app.html">Avatar</a><a href="characters.html">Characters</a>';
  bar.prepend(tabs);
  const file = document.createElement('div'); file.className = 'am-file';
  file.innerHTML = `<span class="am-name" id="amName"></span>
    <button class="g-btn" type="button" id="amOpen" title="Open a .grugavatar file (Ctrl+O)">${I.open}<span>Open</span></button>
    <button class="g-btn" type="button" id="amSave" title="Save this avatar as a .grugavatar file (Ctrl+S)">${I.save}<span>Save</span></button>
    <button class="g-btn" type="button" id="amSaveAs" title="Save a copy as a new file (Ctrl+Shift+S)" hidden>${I.saveAs}<span>Save as</span></button>`;
  const fin = $q('#toFinish');
  if (fin) { fin.before(file); fin.innerHTML = `${I.export}<span class="am-t">Export</span>`; fin.title = 'Download for Roblox: .glb, shirt, pants, face'; fin.classList.add('am-export'); }
  else bar.appendChild(file);
}

/* ---------- .grugavatar: write ---------- */
const b64 = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.onerror = () => no(r.error); r.readAsDataURL(blob); });
const pngOf = c => c ? new Promise(r => c.toBlob(r, 'image/png')).then(b => b ? b64(b) : null) : Promise.resolve(null);
const TA = { Float32Array, Uint32Array, Uint16Array, Uint8Array, Int32Array, Int16Array, Float64Array };
async function enc(v) {   // a Sketch record → JSON: typed arrays and pictures as base64
  if (v instanceof Blob) return { $blob: v.type || 'application/octet-stream', data: await b64(v) };
  if (ArrayBuffer.isView(v)) { const k = v.constructor.name; return { $ta: k, data: await b64(new Blob([v.buffer.slice(v.byteOffset, v.byteOffset + v.byteLength)])) }; }
  if (Array.isArray(v)) { const o = []; for (const x of v) o.push(await enc(x)); return o; }
  if (v && typeof v === 'object') { const o = {}; for (const k of Object.keys(v)) o[k] = await enc(v[k]); return o; }
  return v;
}
async function dec(v) {
  if (v && typeof v === 'object' && !Array.isArray(v)) {
    if (v.$blob) return (await fetch(v.data)).blob();
    if (v.$ta && TA[v.$ta]) return new TA[v.$ta](await (await fetch(v.data)).arrayBuffer());
    const o = {}; for (const k of Object.keys(v)) o[k] = await dec(v[k]); return o;
  }
  if (Array.isArray(v)) { const o = []; for (const x of v) o.push(await dec(x)); return o; }
  return v;
}
async function pack() {
  if (!state.shirt) { try { build(); } catch (e) {} }
  const look = S.get(); delete look.face; delete look.accessories;
  const worn = window.GrugAcc ? GrugAcc.worn() : {}, sketch = [];
  for (const k of Object.keys(worn)) { const id = worn[k] && worn[k].sketch; if (id && window.GrugAcc) { const r = await GrugAcc.sketchRecord(id); if (r) sketch.push(await enc(r)); } }
  let preview = null; try { preview = await pngOf(renderThumb()); } catch (e) {}
  const data = { format: FORMAT, version: 1, app: 'Grug Avatar Maker', url: 'https://grugdigital.com/avatar-maker/', saved: new Date().toISOString(),
    name: look.name || '', look, shirt: await pngOf(state.rawShirt), pants: await pngOf(state.rawPants),
    customOutfit: !!(S.status && S.status().customOutfit), worn, sketch, preview };
  return new Blob([JSON.stringify(data)], { type: TYPE });
}
const safeName = () => (String(($q('#setName') || {}).value || '').replace(/[^\p{L}\p{N} _.-]+/gu, '').replace(/\s+/g, ' ').trim().slice(0, 40) || 'My avatar') + EXT;
let handle = null;   // the file that was opened (or saved), so Save can write back to it
const showName = () => { const n = $q('#amName'); if (n) n.textContent = handle ? handle.name : ''; const a = $q('#amSaveAs'); if (a) a.hidden = !handle || DEMO; };
async function writeTo(h, blob) { const w = await h.createWritable(); await w.write(blob); await w.close(); }
function demoBlock() {   // in the browser demo the guard stops this "download" and shows its notice
  const a = document.createElement('a'); a.download = 'x' + EXT; a.href = 'blob:demo'; a.click();
}
async function save(asNew) {
  if (DEMO) return demoBlock();
  const btn = $q('#amSave'); if (btn) btn.disabled = true;
  try {
    const blob = await pack();
    if (handle && !asNew && handle.createWritable) {
      try { await writeTo(handle, blob); toast('Saved ' + handle.name); return; }
      catch (e) { if (e && e.name === 'AbortError') return; }   // no permission to write there: pick a place instead
    }
    if (window.showSaveFilePicker) {
      try { const h = await showSaveFilePicker({ suggestedName: safeName(), types: PICK }); await writeTo(h, blob); handle = h; showName(); toast('Saved ' + h.name); return; }
      catch (e) { if (e && e.name === 'AbortError') return; }
    }
    const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = safeName();
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 8000);
    toast('Saved ' + a.download + ' to your downloads');
  } catch (e) { console.error(e); toast("Couldn't save this avatar"); }
  finally { if (btn) btn.disabled = false; }
}

/* ---------- .grugavatar: read ---------- */
const imgCanvas = async src => { const bm = await createImageBitmap(await (await fetch(src)).blob()), c = cnv(TW, TH); c.getContext('2d').drawImage(bm, 0, 0, TW, TH); return c; };
async function restore(d) {
  if (!d || d.format !== FORMAT) throw new Error('This isn\u2019t a Grug avatar file.');
  await S.whenReady; blocky();
  const look = Object.assign({}, d.look || {}); delete look.face; delete look.accessories;
  if (look.hair === 'custom') delete look.hair;
  try { await S.set(Object.assign(look, { reset: true })); }
  catch (e) { console.warn('look', e); delete look.hair; delete look.head; await S.set(look).catch(() => {}); }
  if (d.shirt && d.pants) {
    state.rawShirt = await imgCanvas(d.shirt); state.rawPants = await imgCanvas(d.pants);
    alignedData = null; state.built = true; applyFX();
    if (S._outfitWorn) S._outfitWorn(!!d.customOutfit);
  }
  if (window.GrugAcc) {
    for (const r of d.sketch || []) { try { await GrugAcc.putSketch(await dec(r)); } catch (e) { console.warn('sketch piece', e); } }
    try { await GrugAcc.restore(d.worn || {}); } catch (e) { console.warn('accessories', e); }
  }
}
async function openFile(f, h) {
  try {
    const text = await f.text(); let d;
    try { d = JSON.parse(text); } catch (e) { throw new Error('This isn\u2019t a Grug avatar file.'); }
    await restore(d);
    handle = h && h.createWritable ? h : null; showName();
    toast('Opened ' + (d.name || f.name));
  } catch (e) { console.error(e); toast(e.message || "Couldn't open that file"); }
}
const input = document.createElement('input'); input.type = 'file'; input.hidden = true;
// phones grey out files whose type they don't know, so the filter is only for computers
if (!ENV.isAndroid && !ENV.isIOS) input.accept = EXT + ',' + TYPE + ',application/json';
input.addEventListener('change', () => { const f = input.files && input.files[0]; input.value = ''; if (f) openFile(f, null); });
document.body.appendChild(input);
async function openPicker() {
  if (window.showOpenFilePicker) {
    try { const [h] = await showOpenFilePicker({ types: PICK, multiple: false }); if (h) return openFile(await h.getFile(), h); return; }
    catch (e) { if (e && e.name === 'AbortError') return; }
  }
  input.click();
}
// the installed app opened with a file from the computer (double-click, Open with)
if ('launchQueue' in window) launchQueue.setConsumer(async p => { if (p.files && p.files.length) { const h = p.files[0]; await S.whenReady; openFile(await h.getFile(), h); } });
// dropped on the page
{ const drop = document.createElement('div'); drop.className = 'am-drop'; drop.textContent = 'Drop your .grugavatar here'; document.body.appendChild(drop);
  let n = 0; const files = e => e.dataTransfer && [...(e.dataTransfer.types || [])].includes('Files');
  addEventListener('dragenter', e => { if (!files(e)) return; n++; drop.classList.add('on'); });
  addEventListener('dragleave', () => { if (--n <= 0) { n = 0; drop.classList.remove('on'); } });
  addEventListener('dragover', e => { if (files(e)) e.preventDefault(); });
  addEventListener('drop', async e => { n = 0; drop.classList.remove('on'); const it = e.dataTransfer && e.dataTransfer.items && e.dataTransfer.items[0], f = e.dataTransfer && e.dataTransfer.files[0];
    if (!f || !/\.grugavatar$/i.test(f.name)) return;   // pictures dropped on the page are still the studio's own (paste a painted outfit)
    e.preventDefault(); e.stopImmediatePropagation();
    let h = null; try { if (it && it.getAsFileSystemHandle) h = await it.getAsFileSystemHandle(); } catch (er) {}
    openFile(f, h && h.kind === 'file' ? h : null); }, true); }

/* ---------- buttons and keys ---------- */
const on = (sel, fn) => { const b = $q(sel); if (b) b.addEventListener('click', fn); };
on('#amOpen', openPicker); on('#amSave', () => save(false)); on('#amSaveAs', () => save(true));
addEventListener('keydown', e => {
  if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
  const k = e.key.toLowerCase();
  if (k === 's') { e.preventDefault(); save(e.shiftKey); }
  else if (k === 'o') { e.preventDefault(); openPicker(); }
});

/* ---------- Grug Sketch over the editor: Clothing → Mine → Make your own ---------- */
let sk = null;
function sketch() {
  if (!sk) {
    sk = document.createElement('div'); sk.className = 'am-sketch'; sk.setAttribute('role', 'dialog'); sk.setAttribute('aria-label', 'Make your own accessory');
    sk.innerHTML = `<iframe title="Grug Sketch" allow="fullscreen; clipboard-write" src="/sketch/?alone"></iframe><button class="am-close" type="button">${I.close}Back to my avatar</button>`;
    document.body.appendChild(sk);
    sk.querySelector('.am-close').addEventListener('click', closeSketch);
    const f = sk.querySelector('iframe');
    f.addEventListener('load', () => { try { patchSketch(f.contentWindow); } catch (e) { console.warn('sketch', e); } });
  }
  sk.classList.add('on');
}
function closeSketch() {
  if (!sk) return; sk.classList.remove('on');
  try { C.setCat('acc'); const mine = [...document.querySelectorAll('#pgAcc button, #accDepts button')].find(b => b.textContent.trim() === 'Mine'); if (mine) mine.click(); } catch (e) {}
}
function patchSketch(w) {
  // Sketch's "Wear it" opens /character/?wear=<id> in a new tab: here it is worn on this page instead
  const realOpen = w.open.bind(w);
  w.open = function (url, target) {
    if (url) return realOpen(url, target);
    return { closed: false, close() {}, location: { set href(u) { wearFrom(u); }, assign(u) { wearFrom(u); }, replace(u) { wearFrom(u); } } };
  };
  if (DEMO) {   // the demo's downloads stay off inside Sketch too
    const block = e => { if (e) { e.preventDefault(); e.stopImmediatePropagation(); } demoBlock(); };
    w.document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a'); if (a && (a.hasAttribute('download') || /^\s*(blob|data):/i.test(a.getAttribute('href') || ''))) block(e); }, true);
    const ac = w.HTMLAnchorElement.prototype.click;
    w.HTMLAnchorElement.prototype.click = function () { if (this.hasAttribute('download') || /^\s*(blob|data):/i.test(this.getAttribute('href') || '')) return block(); return ac.apply(this, arguments); };
    if (w.showSaveFilePicker) w.showSaveFilePicker = () => { block(); return Promise.reject(new w.DOMException('Downloads are in the app', 'AbortError')); };
  }
  // straight into the drawing studio (accessories), not the street
  let tries = 0; const go = () => { const b = w.document.querySelector('#go-draw'); if (b && b.offsetParent && w.document.body.dataset.at === 'lobby') { b.click(); return; } if (++tries < 80) setTimeout(go, 150); };
  go();
}
function wearFrom(u) {
  let id = null; try { id = new URL(u, location.href).searchParams.get('wear'); } catch (e) {}
  if (sk) sk.classList.remove('on');
  if (!id || !window.GrugAcc) return toast("Couldn't wear that one");
  if (/make=minecraft/.test(u)) return toast('That one is a Blocky piece, for Minecraft skins');
  GrugAcc.wearSketchId(id).then(n => toast(n ? 'Wearing ' + n : "Couldn't find that piece")).catch(() => toast("Couldn't wear that one"));
}
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a.acc-new, a[href^="/ugc/"], a[href^="/sketch/"]');
  if (!a) return; e.preventDefault(); e.stopImmediatePropagation(); sketch();
}, true);

/* ---------- start ---------- */
Promise.resolve(S.whenReady).then(() => { blocky(); still(); });
})();
