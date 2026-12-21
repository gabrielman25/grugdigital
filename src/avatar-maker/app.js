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
const icon = n => `<i data-g-icon="${n}"></i>`, hydrate = el => { try { if (window.GRUG && GRUG.hydrate) GRUG.hydrate(el); } catch (e) {} };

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

/* ---------- the top bar: the app's band (shell.js), Open, Save, Export ---------- */
const bar = $q('.topbar');
if (bar) {
  if (window.AMShell) { AMShell.fill(bar, 'app'); AMShell.offline(bar); }
  const file = document.createElement('div'); file.className = 'am-file';
  file.innerHTML = `<span class="am-name" id="amName"></span>
    <button class="am-act" type="button" id="amOpen" title="Open a .grugavatar file (Ctrl+O)">${icon('folder_open')}<span>Open</span></button>
    <button class="am-act" type="button" id="amSave" title="Save this avatar as a .grugavatar file (Ctrl+S)">${icon('floppy_disk')}<span>Save</span></button>
    <button class="am-act" type="button" id="amSaveAs" title="Save a copy as a new file (Ctrl+Shift+S)" hidden>${icon('file_plus')}<span>Save as</span></button>`;
  const fin = $q('#toFinish');
  if (fin) { file.appendChild(fin); fin.className = 'am-act main'; fin.innerHTML = `${icon('arrow_down_to_line')}<span class="am-t">Export</span>`; fin.title = 'Download for Roblox: .glb, shirt, pants, face'; }
  const cats = $q('#cats'); if (cats) cats.after(file); else bar.appendChild(file);
  hydrate(bar);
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
const input = document.createElement('input'); input.type = 'file'; input.id = 'amFile'; input.hidden = true;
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
    sk.innerHTML = `<iframe title="Grug Sketch" allow="fullscreen; clipboard-write" src="sketch.html?alone"></iframe><button class="am-close" type="button">${icon('cross')}Back to my avatar</button>`;
    document.body.appendChild(sk); hydrate(sk);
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

/* ---------- .tuber: this avatar as a 3D VTuber for GrugTuber (grugdigital.com/grugtuber/) ----------
   The R6 .glb from the Downloads card (same model, clothes, hair, pieces and clips), with four faces on the Head as
   KHR_materials_variants: neutral, blink, talk, talk_blink. They are drawn by the studio's own face (its face is
   redrawn into window.HEAD_FACE on the next frame after C.ANIM is marked dirty: the picked eyes, brows and mouth and
   the studio's own blink), with a talking mouth picked for the chosen mouth. The file also
   carries the GRUG_tuber extension and lists it in extensionsRequired, so other glTF readers refuse it and only
   Grug apps open it (src/grugtuber/TUBER.md). A head painted in Gemini (state.head) or a picked face picture keeps its one face. */
const TUBER_FACES = ['neutral', 'blink', 'talk', 'talk_blink'];
const TALK_FOR = { 1: 2, 2: 4, 4: 2, 8: 4 };   // mouth index → the mouth it talks with; any other → 2, "big open laugh"
const frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
async function faceShot(blink, mouth) {   // the studio draws the face; this copies it
  const A = C.ANIM; A.blinkDur = 1; A.blinkT = blink ? .5 : 9; C.D.mouth.i = mouth; A.browUp = 9; A.dirty = true;
  await frame();
  const f = window.HEAD_FACE, c = cnv(f.width, f.height); c.getContext('2d').drawImage(f, 0, 0); c.faceW = f.faceW; return c;
}
function glbJoin(j, bin) {
  const pad = n => (4 - n % 4) % 4; j.buffers = [{ byteLength: bin.byteLength }];
  const js = new TextEncoder().encode(JSON.stringify(j)), jl = js.length + pad(js.length), bl = bin.byteLength + pad(bin.byteLength);
  const out = new Uint8Array(28 + jl + bl), dv = new DataView(out.buffer);
  dv.setUint32(0, 0x46546C67, true); dv.setUint32(4, 2, true); dv.setUint32(8, out.length, true);
  dv.setUint32(12, jl, true); dv.setUint32(16, 0x4E4F534A, true); out.set(js, 20); out.fill(32, 20 + js.length, 20 + jl);
  dv.setUint32(20 + jl, bl, true); dv.setUint32(24 + jl, 0x004E4942, true); out.set(bin, 28 + jl); return out;
}
function glbSplit(u8) {
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength), n = dv.getUint32(12, true);
  return { j: JSON.parse(new TextDecoder().decode(u8.subarray(20, 20 + n))), bin: u8.slice(28 + n, 28 + n + dv.getUint32(20 + n, true)) };
}
async function tuberBlob() {
  if (!state.shirt) { try { build(); } catch (e) {} }
  const rgb = hexRgb(($q('#skin') || {}).value || '#f2c39a');
  const parts = !state.head && window.HEAD_FACE instanceof HTMLCanvasElement && C.ANIM && C.D && C.FACE;
  const E0 = EMOTIONS, H0 = state.head, F0 = window.HEAD_FACE, A = C.ANIM || {};
  const keep = { t: A.blinkT, d: A.blinkDur, m: C.D && C.D.mouth.i };
  let faces = ['open'], out;
  try {
    if (parts) {
      const m = C.FACE.mouth.i, talk = TALK_FOR[m] != null ? TALK_FOR[m] : (m === 2 ? 4 : 2), heads = {}, shots = {};
      shots.neutral = await faceShot(0, m); shots.blink = await faceShot(1, m); shots.talk = await faceShot(0, talk); shots.talk_blink = await faceShot(1, talk);
      A.blinkT = keep.t; A.blinkDur = keep.d; C.D.mouth.i = keep.m; A.dirty = true;
      for (const k of TUBER_FACES) { window.HEAD_FACE = shots[k]; heads[k] = headTex(rgb); }
      window.HEAD_FACE = F0;
      state.head = Object.assign({ open: heads.neutral }, heads); EMOTIONS = TUBER_FACES.slice(); faces = TUBER_FACES;
    }
    out = await window.buildCharacterGLB();
  } finally {
    EMOTIONS = E0; state.head = H0; window.HEAD_FACE = F0;
    if (C.D) { A.blinkT = keep.t; A.blinkDur = keep.d; C.D.mouth.i = keep.m; A.dirty = true; }
  }
  const u8 = out instanceof Blob ? new Uint8Array(await out.arrayBuffer()) : new Uint8Array(out.buffer || out);
  const { j, bin } = glbSplit(u8), clips = (j.animations || []).map(a => a.name), name = (look => look.name || 'My avatar')(S.get());
  j.extensions = Object.assign({}, j.extensions, { GRUG_tuber: { version: 1, kind: 'r6', app: 'Grug Avatar Maker', name, faces, head: 'Head',
    idle: clips.includes('Idle_Loop') ? 'Idle_Loop' : null, talk: clips.includes('Idle_Talking_Loop') ? 'Idle_Talking_Loop' : null,
    made: 'Grug Avatar Maker', about: 'A Grug character for GrugTuber (grugdigital.com/grugtuber/). Faces are KHR_materials_variants on the Head.' } });
  j.extensionsUsed = [...new Set([...(j.extensionsUsed || []), 'GRUG_tuber'])];
  j.extensionsRequired = [...new Set([...(j.extensionsRequired || []), 'GRUG_tuber'])];
  return new Blob([glbJoin(j, bin)], { type: 'application/vnd.grugdigital.tuber' });
}
{ const g = $q('#dlGLB');
  if (g) {
    const b = document.createElement('button'); b.id = 'dlTuber'; b.type = 'button'; b.className = 'g-btn full'; b.style.marginTop = '.6rem';
    b.innerHTML = `${icon('video_camera')}GrugTuber VTuber (.tuber)`; b.title = 'Your avatar as a 3D VTuber for GrugTuber';
    g.after(b); hydrate(b);
    b.addEventListener('click', async () => {
      if (DEMO) return demoBlock();
      b.disabled = true;
      try {
        const blob = await tuberBlob(), n = safeName().replace(/\.grugavatar$/, '.tuber');
        const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = n;
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 8000);
        toast('Saved ' + n + ': open it in GrugTuber');
      } catch (e) { console.error(e); toast("Couldn't make the .tuber"); }
      finally { b.disabled = false; }
    });
  }
}
window.GrugTuberExport = tuberBlob;   // for tests and agents: resolves to the .tuber Blob

/* ---------- words that belong to the website, said for the app ---------- */
{ const p = $q('#s3 .pg-head p'); if (p) p.textContent = 'Take it to Roblox Studio, Blender, Godot or Unity.'; }

/* ---------- start ---------- */
Promise.resolve(S.whenReady).then(() => { blocky(); still(); });
})();
