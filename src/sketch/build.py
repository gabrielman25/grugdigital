"""Build grugdigital.com/sketch/ (Grug Sketch) from the owner's file.

    python3 src/sketch/build.py                      the kept copy, src/sketch/Grug-Sketch.html
    python3 src/sketch/build.py path/to/new.html     a new version from the owner (it is copied over the kept one first)

The owner's Grug Sketch (v4, December 2026) is one self-contained page: the brand kit, three.js, Grug Digital's accessory
engines and the app, inlined. On the site:
- the kit comes from static/grug/ and the engines from character/acc/. They are the same files as the ones inlined; the
  build checks that and stops if they aren't;
- it runs INSIDE the Wizard Arcade (the owner's call, December 2026). The arcade opens /sketch/?in in a see-through frame
  over its picture (SHOPS in src/wizard-arcade/wizard-arcade.html). HOST is the arcade: the street is the arcade's own, the two
  rooms' walls, floors and shelves are left out because the arcade's shops are behind them, and after each frame the
  camera is handed over (HOST.view) so both pictures move as one. What is made, the tools, the cutscenes and the files
  are exactly the owner's;
- opened by itself /sketch/ goes on to /ugc/, which is this in the world. /sketch/?alone is the owner's version with its
  own three rooms: what people get where the world can't run;
- no "go full screen" gate (that was for itch.io's small frame);
- each piece saved also goes to the Character Studio (IndexedDB 'grug-sketch', read by src/character/accessories.js),
  with a "Wear it" in the piece's menu and viewer.
Writes sketch/index.html, sketch/sketch.css and sketch/sketch.js. Never edit those by hand: change this file and run it."""
import pathlib, re, shutil, sys

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent.parent
KEPT = HERE / 'Grug-Sketch.html'
if len(sys.argv) > 1:
    shutil.copyfile(pathlib.Path(sys.argv[1]).resolve(), KEPT)
src = KEPT.read_text(encoding='utf-8')
OUT = ROOT / 'sketch'
OUT.mkdir(exist_ok=True)


def rep(s, a, b, n=1):
    c = s.count(a)
    if c != n:
        sys.exit(f'build.py: expected {n} of {a[:90]!r}, found {c}. The owner\'s file changed: update this patch.')
    return s.replace(a, b)


def part(s, a, b, f):
    """s with f() applied to what is between a and b"""
    i = s.index(a); j = s.index(b, i)
    return s[:i] + f(s[i:j]) + s[j:]


# ---------- the parts of the owner's file ----------
kit_css, css = re.findall(r'<style>(.*?)</style>', src, re.S)
body = re.search(r'</head>\s*<body>(.*?)<!-- Grug Digital\'s accessory engines', src, re.S).group(1)
scripts = re.findall(r'<script>(.*?)</script>', src, re.S)
if len(scripts) != 7:
    sys.exit(f'build.py: expected 7 scripts in the owner\'s file, found {len(scripts)}')
same = [(kit_css, 'static/grug/grug.css'), (scripts[6], 'static/grug/grug.js')] + [(js, 'character/acc/' + n) for js, n in zip(scripts[1:5], ['three.min.js', 'patterns.js', 'eyewear.js', 'jewelry.js'])]
for text, name in same:
    if text.strip() != (ROOT / name).read_text(encoding='utf-8').strip():
        sys.exit(f'build.py: what the owner\'s file inlines is no longer {name}. Decide which one is right first.')
app = scripts[5]

# no message floats over the page (the owner's call, December 2026): the button that was pressed says it, or plain text beside it
app = rep(app, "let toastT = 0; function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('in'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('in'), 1800); }", "function toast(t, at) { GRUG.said(t, { at }); }")
app = rep(app, "closeModal(); toast('Exported! Look in your downloads');", "closeModal(); toast('Exported', '#exportBtn');")
body = rep(body, '<div id="toast" role="status"></div>', '')
css = re.sub(r'(?m)^#toast[^\n]*\n', '', css)

# ---------- inside the world ----------
app = rep(app, "(() => {\n'use strict';\n", """(() => {
'use strict';
/* grugdigital.com: the Wizard Arcade this page is shown over (window.GrugWorld there), or null when it stands alone */
const HOST = (() => { try { return /[?&]in\\b/.test(location.search) && parent !== window && parent.GrugWorld ? parent.GrugWorld.host : null; } catch (e) { return null; } })();
if (HOST) document.documentElement.classList.add('in');
""")
app = rep(app, "R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });", "R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: !!HOST, powerPreference: 'high-performance' }); if (HOST) R.setClearColor(0, 0);")
app = rep(app, "    try { R.render(place.S, cam); } catch (e) { console.error(e); }\n    for (const f of after) f();", """    try { R.render(place.S, cam); } catch (e) { console.error(e); }
    if (HOST && place.room) HOST.view(place.room, cam.matrixWorld.elements, cam.projectionMatrix.elements);   // the world behind moves with it, in this same frame
    for (const f of after) f();""")
app = rep(app, "{ street: buildStreet, barber: buildBarber, studio: buildStudio }[name]()", "{ street: HOST ? theirStreet : buildStreet, barber: buildBarber, studio: buildStudio }[name]()")
app = rep(app, "place = get(name); if (places.barber) places.barber.T.hand = null;", "place = get(name); if (HOST && place.room) HOST.room(place.room); if (places.barber) places.barber.T.hand = null;")
app = rep(app, "  /* ================================================================ the street: two shops, and someone asking what you'd like */", """  /* the street, when it is the world's own: nothing to draw here, only where things are */
  function theirStreet() { const T = HOST.street; return { S: new THREE.Scene(), doors: {}, home: () => T.home(), headAt: () => T.head(), shopRect: k => T.rect(k), lean: k => T.lean(k), enter: k => T.enter(k) }; }
  // a floor that only shows the shadows on it: the real one is the world's
  function shadows(S, y) { const m = plane(S, 40, 40, new THREE.ShadowMaterial({ opacity: 0.22 }), 0, y, 0, { r: [-Math.PI/2, 0, 0] }); m.renderOrder = -4; }
  /* ================================================================ the street: two shops, and someone asking what you'd like */""")

# the barbershop: its shell is the world's; the chair, the mirror's frame and what is in it, the desk and the tools are ours
app = rep(app, "const S = new THREE.Scene(), P = { S, yaw: 0 }; S.background = lin('#173a22'); S.fog = new THREE.Fog(lin('#1d4a2b'), 13, 44);", "const S = new THREE.Scene(), P = { S, yaw: 0, room: 'hair' }; if (!HOST) { S.background = lin('#173a22'); S.fog = new THREE.Fog(lin('#1d4a2b'), 13, 44); }")
app = rep(app, "const room = new THREE.Group(); S.add(room); P.room = room;", "const room = new THREE.Group(), shell = HOST ? new THREE.Group() : room; S.add(room); if (HOST) shadows(S, -0.6);   // shell: what the world has instead")
app = part(app, "    plane(room, 22, 20, picMat(tiled(pic(256, 256", "    // the mirror's wall: a hole in it", lambda s: s.replace('(room,', '(shell,'))
app = rep(app, "const MW = 8.2, MB = 3.75, MT = 8.7, front = new THREE.Group(); S.add(front); const ow = { noCast: 1 };", "const MW = HOST ? 8.75 : 8.2, MB = HOST ? 3.6 : 3.75, MT = HOST ? 9.8 : 8.7, front = new THREE.Group(); S.add(front); const ow = { noCast: 1 }, wallM = HOST ? new THREE.MeshBasicMaterial({ colorWrite: false }) : green;   // the wall only hides what is behind it: the world draws it")
app = part(app, "    box(front, (22 - MW)/2, 12, 0.2, green", "    for (const [w, h, x, y] of [[MW + 0.8", lambda s: s.replace('0.2, green,', '0.2, wallM,') + "    if (HOST) for (const m of front.children) m.renderOrder = -5;\n")
app = rep(app, "P.fill = () => { const names = ['Bowl',", "P.fill = () => { if (HOST) return []; const names = ['Bowl',")

# the fashion room: the same
app = rep(app, "const S = new THREE.Scene(), P = { S, stands: [] }; S.background = lin('#1b2a78'); S.fog = new THREE.Fog(lin('#26389c'), 18, 60);", "const S = new THREE.Scene(), P = { S, stands: [], room: 'draw' }, shell = HOST ? new THREE.Group() : S; if (HOST) shadows(S, 0); else { S.background = lin('#1b2a78'); S.fog = new THREE.Fog(lin('#26389c'), 18, 60); }")
app = part(app, "    const floor = wood('#c79a6b', '#b58656', 8); plane(S,", "    // the table and what's on it", lambda s: s.replace('plane(S,', 'plane(shell,').replace('box(S,', 'box(shell,'))

# a skin on the mannequin in its own colours (its picture is sRGB like every other one here; without saying so it came out pale)
app = rep(app, "tex.magFilter = tex.minFilter = THREE.NearestFilter; tex.generateMipmaps = false;\n    skinMat", "tex.magFilter = tex.minFilter = THREE.NearestFilter; tex.generateMipmaps = false; tex.colorSpace = THREE.SRGBColorSpace;\n    skinMat")
app = rep(app, "color: n ? new THREE.Color(r/n/255, gg/n/255, b/n/255) : 0xf2f2f5", "color: n ? new THREE.Color(r/n/255, gg/n/255, b/n/255).convertSRGBToLinear() : 0xf2f2f5")

# no gate, and who opens it
app = rep(app, "  function full() {\n", "  function full() {\n    return true;   // grugdigital.com: the page is the whole window already\n")
app = rep(app, "  async lobby() { if (App.wiping) return;", """  /* the world opens this: k is the shop to go straight into, or null for the street. From a shop's keeper, Home goes back to the game */
  async hosted(k) { $('#wipe').className = ''; App.tok = null; $('#catPage').hidden = true; closeModal(); if (!k) { App.at = 'lobby'; World.show('street'); App.go('lobby'); return; }
    App.at = 'lobby'; App.step = 'in'; document.body.dataset.step = 'in'; document.body.dataset.at = 'boot'; let start; await App.wipe(async () => { mode = k === 'hair' ? 'hair' : 'body'; document.body.dataset.at = k; App.at = k; start = k === 'hair' ? await App.hairIn() : await App.drawIn(); }); start(); },
  leave() { if (App.wiping) return; Tut.stop(); Helper.stop(); Dot.hide(); HV.show(false); Result.close(); App.gear(false); $('#offer').hidden = true; App.tok = null; World.skip(); App.at = 'boot'; App.step = ''; document.body.dataset.at = 'boot'; document.body.dataset.step = ''; HOST.leave(); },
  async lobby() { if (App.wiping) return; if (HOST && HOST.from === 'game') return App.leave();""")
app = rep(app, "World.show('street'); setColor(penColor); App.go('lobby'); Gate.check(); await frame(); await frame(); $('#wipe').className = 'out';", "if (HOST) { setColor(penColor); $('#wipe').className = ''; World.fill('studio'); World.fill('barber'); setTimeout(() => Studio.sync(), 4000); return; }\n  World.show('street'); setColor(penColor); App.go('lobby'); Gate.check(); setTimeout(() => Studio.sync(), 4000); await frame(); await frame(); $('#wipe').className = 'out';")
app = rep(app, "$('#lobbyStuff').onclick = openCat; $('#homeBtn').onclick = () => App.lobby();", "$('#lobbyStuff').onclick = openCat; $('#homeBtn').onclick = () => App.lobby(); if (HOST && HOST.page) { $('#streetBack').hidden = false; $('#street>.logo').hidden = true; } $('#streetBack').onclick = () => App.leave();")
app = rep(app, "Export, Formats, Design, Engine, cat, started,", "Export, Formats, Design, Engine, cat, started, openCat, Studio,")

# no Minecraft in here (the owner's call, December 2026): the name is "Blocky", and it opens in the smooth Roblox look. The blocky
# accessories themselves stay: headphones, glasses, bags made of cubes
app = rep(app, "blocky: ['Minecraft', 'Made of little cubes, with a square head.']", "blocky: ['Blocky', 'Made of little cubes, with a square head.']")
app = rep(app, '<i class="hd"></i>Minecraft</button>', '<i class="hd"></i>Blocky</button>')
app = rep(app, "const t = sx < 0 ? 'Roblox' : 'Minecraft';", "const t = sx < 0 ? 'Roblox' : 'Blocky';")
app = rep(app, "h.say('Roblox is smooth. Minecraft is made of cubes');", "h.say('Roblox is smooth. Blocky is made of cubes');")

# everyone is the plain grey mannequin (the owner's call, December 16, 2026): in the chair too (no green cape), and nobody's own
# skin comes in from the Skins page
app = rep(app, "const who = person({ sit: true, body: LIME });", "const who = person({ sit: true });")
app = rep(app, "P.lap = box(spin, 2.5, 1.02, 2.2, M(LIME),", "P.lap = box(spin, 2.5, 1.02, 2.2, M('#f2f2f5'),")
app = part(app, "/* ================================================================ grugdigital.com: your Minecraft skin on the mannequin", "/* ================================================================ start */", lambda s: '')
app = part(app, "  { const q = new URLSearchParams(location.search); let s = null;", "  World.busy =", lambda s: """  try { await World.start(); } catch (e) { console.error(e); $('#wipe').innerHTML = '<p>This browser can’t show 3D. Try Chrome, Edge or Safari.</p>'; return; }
""")

# Save model (the owner's call, December 16, 2026): the same piece Export model would take, into My stuff, with its own button above it
app = rep(app, "const saveCat = () => { if (!store.set(CAT_KEY, cat)) toast('Catalog is full');", "const saveCat = () => { const ok = store.set(CAT_KEY, cat); if (!ok) toast('My stuff is full');")
app = rep(app, "if (!$('#catPage').hidden) drawCatalog(); };\nconst folderName", "if (!$('#catPage').hidden) drawCatalog(); return ok; };\nconst folderName")
app = rep(app, "  cat.items.unshift(item); saveCat(); return item;", "  cat.items.unshift(item); if (!saveCat()) { cat.items.shift(); saveCat(); return null; } return item;")
app = rep(app, "const b = $('#exportBtn'); let busy = false;", "const b = $('#exportBtn'), sv = $('#saveBtn'); let busy = false, savedT = 0;")
app = rep(app, "b.classList.toggle('ready', on); b.setAttribute('aria-disabled', !on);", "for (const x of [b, sv]) { x.classList.toggle('ready', on); x.setAttribute('aria-disabled', !on); }")
app = rep(app, "  const sent = new Set();\n", """  const sent = new Map(), stowed = m => !!m.key && cat.items.some(x => x.id === sent.get(m.key));   // what is in My stuff already: the piece → its item
  function stow(m) { const item = addToCatalog(m.it, m.tone, picOf(m.it)); if (item && m.key) sent.set(m.key, item.id); return item; }
  function nope() { toast(App.at === 'draw' && App.step === 'edit' ? (ink().length ? 'Tap Make it first' : 'Draw something first') : App.step === 'takes' ? 'Pick one first' : 'Make something first'); }
  sv.onclick = async () => {
    if (!ready()) return nope(); if (busy || App.demo) return; busy = true; let m = null;
    try { await Engine.ready; m = await now(); if (stowed(m)) toast('Already in My stuff'); else if (stow(m)) { toast('Saved to My stuff'); sv.classList.add('saved'); clearTimeout(savedT); savedT = setTimeout(() => sv.classList.remove('saved'), 2200); } }
    catch (err) { console.error(err); toast('Couldn’t save that'); } finally { busy = false; if (m) m.done(); const P = World.place, w = P && (P.hero || P.who); if (w) w.again(); } };
""")
app = rep(app, "if (m.key && !sent.has(m.key)) { sent.add(m.key); addToCatalog(m.it, m.tone, picOf(m.it)); }", "if (m.key && !stowed(m)) stow(m);")
app = rep(app, "return choose(now); toast(App.at === 'draw' && App.step === 'edit' ? (ink().length ? 'Tap Make it first' : 'Draw something first') : App.step === 'takes' ? 'Pick one first' : 'Make something first'); };", "return choose(now); nope(); };")
app = rep(app, "export: ['Export model', 'Save it as a real 3D model file.'],", "export: ['Export model', 'Save it as a real 3D model file.'], save: ['Save model', 'Keep it in My stuff.'],")
app = rep(app, "for (const id of ['ui', 'exportBtn',", "for (const id of ['ui', 'saveBtn', 'exportBtn',")

# "Wear it", and the bridge to the Character Studio
app = rep(app, "saveCat(); return null; } return item;", "saveCat(); return null; } Studio.put(item, it).catch(e => console.error('sketch \u2192 studio', e)); return item;")
app = rep(app, "{ text: 'Export model', icon: ICON.dl, run: () => exportItem(item) },", "{ text: 'Export model', icon: ICON.dl, run: () => exportItem(item) }, { text: 'Wear it', icon: ICON.check, run: () => Studio.wear(item) },")
app = rep(app, '<button class="dl" data-dl>${ICON.dl}Export model</button></div></div>`', '<button class="dl" data-wear>Wear it</button><button class="dl" data-dl>${ICON.dl}Export model</button></div></div>`')
app = rep(app, "  d.querySelector('[data-dl]').onclick = () => exportItem(item);", "  d.querySelector('[data-dl]').onclick = () => exportItem(item); d.querySelector('[data-wear]').onclick = () => Studio.wear(item);")
app = rep(app, "/* ================================================================ start */", r'''/* ================================================================ grugdigital.com: into the Character Studio
   Each Catalog item is also kept where the Character Studio (/character/, src/character/accessories.js) can wear it:
   IndexedDB 'grug-sketch', store 'pieces', keyed by the item's id. A record is the piece as built here, in the engines'
   own units (centimetres; a head piece about the head's middle, the rest about the shoulders at 149.4), so the studio
   places it on whatever head and body it shows, as it does its own: p, n, t (three.js uv), i, the picture (png), frame,
   blend, mask; and d, the engine design, for glasses, earrings, necklaces, headphones and bags that aren't Blocky (the
   studio fits those again to its head and hair). The studio lists only what is still in the Catalog
   (localStorage 'grugSketch.catalog'), so renaming or deleting here shows there. Pieces made before this was added are
   built once on the next visit (sync). */
const Studio = (() => {
  const K = 22, KH = 16.5, Y0 = 149.4, HC = [0, 4.625, 0], DESIGNS = ['eyewear', 'earrings', 'necklaces', 'sound', 'purses', 'back'];
  let dbP = null;
  const db = () => dbP || (dbP = new Promise((ok, no) => {
    if (!window.indexedDB) return no(new Error('no IndexedDB'));
    const r = indexedDB.open('grug-sketch', 1);
    r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains('pieces')) r.result.createObjectStore('pieces', { keyPath: 'id' }); };
    r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }));
  const req = (mode, fn) => db().then(d => new Promise((ok, no) => { const t = d.transaction('pieces', mode), q = fn(t.objectStore('pieces')); t.oncomplete = () => ok(q && 'result' in q ? q.result : undefined); t.onerror = t.onabort = () => no(t.error); }));
  async function put(item, it) {
    const g = it.mesh.geometry, P0 = g.attributes.position.array, n = P0.length/3, head = it.frame === 'head', p = new Float32Array(n*3);
    for (let i = 0; i < n; i++) { const x = P0[i*3], y = P0[i*3 + 1], z = P0[i*3 + 2];
      if (head) { p[i*3] = (x - HC[0])*KH; p[i*3 + 1] = (y - HC[1])*KH; p[i*3 + 2] = (z - HC[2])*KH; }
      else { p[i*3] = x*K; p[i*3 + 1] = (y - 4)*K + Y0; p[i*3 + 2] = z*K; } }
    const idx = g.index ? new Uint32Array(g.index.array) : Uint32Array.from({ length: n }, (_, k) => k);
    const png = await new Promise(r => it.canvas.toBlob(r, 'image/png'));
    const d = item.d && !item.d.blocky && DESIGNS.includes(item.kind) ? JSON.parse(JSON.stringify(item.d)) : null;
    await req('readwrite', s => s.put({ id: item.id, v: 1, name: item.name, kind: item.kind, frame: it.frame, pixel: !!it.pixel, d, seed: String(item.seed),
      p, n: new Float32Array(g.attributes.normal.array), t: new Float32Array(g.attributes.uv.array), i: idx, png, blend: !!it.blend, mask: !!it.mask, thumb: item.thumb || '', at: item.at || Date.now() }));
  }
  async function sync() {
    try {
      const keys = await req('readonly', s => s.getAllKeys()), ids = new Set(cat.items.map(x => x.id));
      for (const k of keys) if (!ids.has(k)) await req('readwrite', s => s.delete(k));
      await Engine.ready;
      for (const item of cat.items.slice()) { if (keys.includes(item.id)) continue; let it = null;
        try { it = rebuild(item); await put(item, it); } catch (e) { console.error('sketch → studio', e); } finally { if (it) Engine.drop(it); }
        await sleep(40); }
    } catch (e) { console.error(e); }
  }
  async function wear(item, it) {
    const w = window.open('', '_blank');   // opened while the tap still counts, then sent on its way
    try { if (it) await put(item, it); else { await Engine.ready; const live = rebuild(item); try { await put(item, live); } finally { Engine.drop(live); } } } catch (e) { console.error(e); toast('Couldn’t save that one'); }
    const url = '/character/?' + (item.d && item.d.blocky ? 'make=minecraft&' : '') + 'wear=' + encodeURIComponent(item.id);   // Blocky pieces are for the Minecraft skin
    if (w) { w.location.href = url; } else location.href = url;
  }
  return { put, sync, wear };
})();

/* ================================================================ start */''')
(OUT / 'sketch.js').write_text('/* Generated by src/sketch/build.py from the owner\'s Grug Sketch (src/sketch/Grug-Sketch.html). Don\'t edit: change the build. */\n' + app, encoding='utf-8')

# ---------- the look: the owner's, with nothing of its own behind it in the world ----------
css += '''
/* a narrow phone, over the map: the two choices under your thumbs, the question between the shops */
@media (max-width:560px) and (max-aspect-ratio:1/1){
  .in .shop span{position:fixed;bottom:calc(env(safe-area-inset-bottom) + 18px);width:calc(50vw - 18px);padding:14px 4px 16px;font-size:min(17px,4.5vw);text-align:center;white-space:nowrap}
  .in #go-hair span{left:12px}.in #go-draw span{right:12px}
  .in #ask{width:39vw;padding:10px 8px 12px;border-radius:20px;font-size:4.6vw}
}
/* ---------- in the Wizard Arcade: the world is what is behind ---------- */
html.in,html.in body{background:none}
[data-at=boot] :is(#saveBtn,#exportBtn,#ui){visibility:hidden}
html.in [data-at=lobby] :is(#saveBtn,#exportBtn){display:none}
/* ---------- Save model over Export model, the two in the corner ---------- */
#exportBtn,#saveBtn{height:3.6rem}
#saveBtn{position:fixed;left:1.2rem;bottom:5.3rem;z-index:25;display:inline-flex;align-items:center;justify-content:center;gap:.6rem;width:15.2rem;border-radius:999px;background:#e3e2dc;color:#8a867e;font-weight:900;font-size:1.4rem;letter-spacing:-.02em;white-space:nowrap;cursor:default;box-shadow:0 .3rem 1rem rgba(31,26,23,.22);transition:background .2s,color .2s,transform .12s var(--g-ease)}
#saveBtn svg{width:1.35em;height:1.35em;flex:none}#saveBtn .y{display:none}
#saveBtn.ready{background:var(--g-lime);color:var(--g-ink);cursor:pointer}#saveBtn.ready:hover{transform:translateY(-2px)}#saveBtn.ready:active{transform:translateY(.15rem)}
#saveBtn.saved{background:var(--g-ink);color:#fff}#saveBtn.saved .n{display:none}#saveBtn.saved .y{display:contents}#saveBtn .n{display:contents}
#bl{bottom:9.5rem}#gearBox{bottom:14rem;max-height:calc(100vh - 20.2rem)}.hWear{bottom:14.4rem}#inkBox{max-height:calc(100vh - 20rem)}
@media (min-width:821px) and (max-width:1180px){#result{width:calc(100vw - 35.5rem)}.take{width:min(10.5rem,calc((100vw - 38.5rem)/4))}}
@media (min-width:821px) and (max-height:820px){#inkBox{gap:.6rem;padding:.9rem}.lookSw button{flex-direction:row;justify-content:center;gap:.4rem;padding:.5rem .2rem}.hd{width:1.4rem;height:1.4rem;box-shadow:inset 0 0 0 .14rem var(--g-ink)}.hd::before{width:.17rem;height:.26rem;box-shadow:.4rem 0 0 var(--g-ink)}.hd::after{height:.1rem}}
@media (max-width:820px){
  #exportBtn,#saveBtn{height:3rem}#saveBtn{left:.5rem;bottom:3.9rem;width:10.6rem;font-size:1.08rem;gap:.4rem}#bl{bottom:.5rem}
  .hPanel,#inkBox{padding-bottom:7.4rem}.hPanel{height:50vh}#inkBox{max-height:60vh}#gearBox{bottom:7.4rem;max-height:56vh}.hWear{bottom:auto}#result{bottom:7.6rem}
}
'''
(OUT / 'sketch.css').write_text('/* Generated by src/sketch/build.py. Don\'t edit: change the build. */' + css, encoding='utf-8')

# ---------- the page ----------
body = part(body, '<div class="skinChip"', '</div>', lambda s: '<div hidden>').replace('<div hidden></div>', '')
_ic = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="%s"/></svg>'
body = rep(body, '<button type="button" id="exportBtn"', '<button type="button" id="saveBtn" data-tip="save" aria-disabled="true"><span class="n">' + _ic % 'M6 4h12v16l-6-4.500L6 20z' + 'Save model</span><span class="y">' + _ic % 'M5 12.500l4.500 4.500L19 7.500' + 'Saved</span></button>\n<button type="button" id="exportBtn"')
body = rep(body, '<a class="logo" href="https://grugdigital.com/" target="_blank" rel="noopener" aria-label="Grug Digital">', '<button type="button" class="pillBtn" id="streetBack" style="position:absolute;left:1.5rem;top:1.4rem" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>Back</button><a class="logo" href="/" target="_top" aria-label="Grug Digital">')
page = '''<!DOCTYPE html>
<html lang="en" data-theme="grug">
<head>
<!-- Generated by src/sketch/build.py from the owner's Grug Sketch (src/sketch/Grug-Sketch.html). Don't edit: change the build. -->
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Grug Sketch: make hair and accessories in 3D · Grug Digital</title>
<meta name="description" content="Make hair in a barbershop or draw accessories in a fashion studio, for Roblox-style characters. Save it as a 3D model.">
<link rel="canonical" href="https://grugdigital.com/ugc/">
<link rel="icon" href="/favicon.png">
<script>
/* by itself this goes on to /ugc/, the same thing inside the Wizard Arcade; ?alone stays here (the world can't run on this device) */
(function(){var q=location.search;if(window.top===window.self&&!/[?&](alone|in)\\b/.test(q))location.replace('/ugc/'+(/^#catalog/.test(location.hash)?'#stuff':''));})();
</script>
<link rel="stylesheet" href="/static/grug/grug.css">
<link rel="stylesheet" href="/sketch/sketch.css">
</head>
<body>
{body.strip()}

<!-- Grug Digital's accessory engines, the same files the Character Studio loads (/character/acc/) -->
<script>window.GRUG_ASSETS = undefined;</script>
<script src="/character/acc/three.min.js"></script>
<script src="/character/acc/patterns.js"></script>
<script src="/character/acc/eyewear.js"></script>
<script src="/character/acc/jewelry.js"></script>
<script src="/static/grug/grug.js"></script>
<script src="/sketch/sketch.js"></script>
</body>
</html>
'''.replace('{body.strip()}', body.strip())
(OUT / 'index.html').write_text(page, encoding='utf-8')
print('sketch/: index.html', len(page), 'sketch.css', len(css), 'sketch.js', len(app))
