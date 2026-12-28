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
const toast = m => GRUG.toast(m);   // said in the button that was pressed, or beside it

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
  if (window.AvatarMaker?.shown) await AvatarMaker.ready();
  if (!state.shirt) { try { build(); } catch (e) {} }
  const look = S.get(); delete look.face; delete look.accessories;
  const worn = window.GrugAcc ? GrugAcc.worn() : {}, sketch = [];
  for (const k of Object.keys(worn)) { const id = worn[k] && worn[k].sketch; if (id && window.GrugAcc) { const r = await GrugAcc.sketchRecord(id); if (r) sketch.push(await enc(r)); } }
  let preview = null; try { preview = await pngOf(window.AvatarMaker?.shown ? AvatarMaker.preview() : renderThumb()); } catch (e) {}
  const data = { format: FORMAT, version: 1, app: 'Grug Avatar Maker', url: 'https://grugdigital.com/avatar-maker/', saved: new Date().toISOString(),
    name: look.name || '', look, shirt: await pngOf(state.rawShirt), pants: await pngOf(state.rawPants),
    customOutfit: !!(S.status && S.status().customOutfit), worn, sketch, preview };
  if (window.AvatarMaker?.shown) data.maker = AvatarMaker.recipe();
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
  if (window.AvatarMaker?.shown) await AvatarMaker.ready();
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
  if (window.AvatarMaker) await AvatarMaker.restore(d);
  else if (window.AvatarSource) AvatarSource.pending=d;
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
// The underlying Studio listens for images at window level. Keep project
// recovery and plain-text license paste available while editing is paused.
for (const type of ['paste','drop']) addEventListener(type, e => {
  if (window.AMAccess.canCreate()) return;
  const data = e.clipboardData || e.dataTransfer;
  if (!data || [...data.files].some(f => /\.grugavatar$/i.test(f.name))) return;
  if (![...data.items].some(item => item.type.startsWith('image/'))) return;
  e.preventDefault(); e.stopImmediatePropagation();
  $q('.am-drop')?.classList.remove('on');
  window.AMAccess.edit();
}, true);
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
  if ($q('#mkDialog[open],#amLicense[open],#amLaunch[open]') && (k==='s'||k==='o')) { e.preventDefault(); return; }
  if (k === 's') { e.preventDefault(); save(e.shiftKey); }
  else if (k === 'o') { e.preventDefault(); openPicker(); }
});

/* ---------- Grug Sketch over the editor: Clothing → Mine → Make your own ---------- */
let sk = null;
function sketch() {
  if (!window.AMAccess.edit()) return;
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
  if (!window.AMAccess.canCreate()) return;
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

/* ---------- words that belong to the website, said for the app ---------- */
{ const p = $q('#s3 .pg-head p'); if (p) p.textContent = 'Take it to Roblox Studio, Blender, Godot or Unity.'; }

/* ---------- start ---------- */
window.AvatarSource = {
  pack, restore, openFile, sketch, demoBlock, imgCanvas, pngOf, pending:null,
  installed: !!(ENV.inApp && !DEMO),
  savedClothes() { return { shirt:state.rawShirt, pants:state.rawPants }; },
  // buildCharacterGLB reads these inputs directly. Leave the editor, its large reference
  // canvases and its thumbnail renderers alone when preparing a generated pack.
  batchLook(r) {
    const name=$q('#setName'), skin=$q('#skin');
    const oldName=name.value, oldSkin=skin.value;
    const head=C.CH.head, size=C.CH.headSize;
    const keys=['rawShirt','rawPants','shirt','pants','rawHead','head','built'];
    const prior=Object.fromEntries(keys.map(k=>[k,state[k]]));
    const atlas=V3.comp, face=window.HEAD_FACE, aligned=alignedData;
    name.value=r.name;skin.value=r.skin;C.CH.head=r.head;C.CH.headSize=r.headSize;
    return ()=>{
      name.value=oldName;skin.value=oldSkin;C.CH.head=head;C.CH.headSize=size;
      Object.assign(state,prior);V3.comp=atlas;window.HEAD_FACE=face;alignedData=aligned;
    };
  },
  dress(shirt, pants, face, top, resolution=2, bottom, fittedColors) {
    state.rawShirt=state.shirt=shirt;
    state.rawPants=state.pants=pants;
    state.rawHead=state.head=null;
    state.built=true; alignedData=null;
    V3.studs='off'; V3.surf='off';
    window.HEAD_FACE=face;
    if(face?.original && face.faceW===192 && face.skin===String($q('#skin').value).toLowerCase()){
      // Use the exact illustrated General 1 head, excluding only the hair strip.
      state.head={open:face.original};
    } else if(face){
      const c=cnv(512*resolution,332*resolution),x=c.getContext('2d');
      const w=face.faceW||150,h=w*face.height/face.width;
      x.scale(resolution,resolution);x.imageSmoothingQuality='high';
      x.fillStyle=$q('#skin').value;x.fillRect(0,0,512,332);
      x.beginPath();x.rect(0,0,512,164);x.clip();
      x.drawImage(face,256-w/2,76-h/2,w,h);
      state.head={open:c};
    }
    if(fittedColors){V3.comp=fittedColors;return}
    V3.comp=composites(shirt,pants,hexRgb($q('#skin').value),{shirt:true,pants:true});
    // Only the preview atlas changes. The saved Classic templates remain intact.
    // Leave the original shoe strip under short 3D bottoms.
    function clearLimb(atlas,shoes){
      const ctx=atlas.getContext('2d');
      ctx.fillStyle=$q('#skin').value;
      for(const limb of [RLIMB,LLIMB])for(const key of FK){
        if(shoes&&key==='D')continue;
        const [x,y,w,h]=limb[key];
        ctx.fillRect(x-1,y-1,w+2,h+2-(shoes&&key!=='U'?24:0));
      }
    }
    if(top)clearLimb(V3.comp.upper,false);
    if(bottom&&['Shorts','SportShorts','Skirt'].includes(bottom.name))clearLimb(V3.comp.legs,true);
  },
  releaseAtlas(){state.head=null},
  showStudio(){ applyFX(); C.ANIM.dirty=true; C.setCat('head'); window.dispatchEvent(new Event('resize')); },
  script(){ return S.r6Script(); }
};
Promise.resolve(S.whenReady).then(() => { blocky(); still(); });
})();
