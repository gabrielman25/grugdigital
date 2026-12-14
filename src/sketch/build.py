"""Build grugdigital.com/sketch/ (Grug Sketch) from the owner's file.

    python3 src/sketch/build.py                      the kept copy, src/sketch/Grug-Sketch.html
    python3 src/sketch/build.py path/to/new.html     a new version from the owner (it is copied over the kept one first)

The owner's Grug Sketch is one self-contained page (three.js and Grug Digital's accessory engines inlined). On the site:
- the engines come from /character/acc/ (the same files the Character Studio loads; the build checks they still match
  what the owner's file inlines, and stops if they don't);
- it wears the brand kit (static/grug/grug.css): one theme mapped onto the kit's tokens, lime for what is picked, the
  kit's fonts; the theme and accent pickers are gone (the names and pictures stay); the storefront's top bar on top;
- each piece made also goes to the Character Studio (IndexedDB 'grug-sketch', read by src/character/accessories.js):
  a "Wear it" button on the piece, in its viewer and in the Catalog's menu opens /character/?wear=<id>;
- the mannequin can wear the visitor's own Minecraft skin (localStorage 'grug.sketch.skin', written by the Skins
  page's "Generate Roblox and Minecraft UGC" button, which opens /sketch/?from=skins in Blocky mode).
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


def rep(s, a, b, n=1, what=''):
    c = s.count(a)
    if c != n:
        sys.exit(f'build.py: expected {n} of {what or a[:70]!r}, found {c}. The owner\'s file changed: update this patch.')
    return s.replace(a, b)


# ---------- the parts of the owner's file ----------
css = re.search(r'<style>(.*?)</style>', src, re.S).group(1)
body = re.search(r'<body>(.*?)<!-- Grug Digital\'s accessory engines', src, re.S).group(1)
scripts = re.findall(r'<script>(.*?)</script>', src, re.S)
if len(scripts) != 6:
    sys.exit(f'build.py: expected 6 scripts in the owner\'s file, found {len(scripts)}')
for js, name in zip(scripts[1:5], ['three.min.js', 'patterns.js', 'eyewear.js', 'jewelry.js']):
    if js.strip() != (ROOT / 'character' / 'acc' / name).read_text(encoding='utf-8').strip():
        sys.exit(f'build.py: the owner\'s inlined {name} no longer matches character/acc/{name}. Decide which one is right first.')
app = scripts[5]

# ---------- the look: the brand kit ----------
css = re.sub(r'@font-face\{font-family:"Nunito".*?\}\n', '', css, count=1, flags=re.S)
css = rep(css, ':root{--accent:#e0528f;--accent2:#c5437a;--accentInk:#fff;', ':root{--accent:var(--g-lime);--accent2:var(--g-lime-500);--accentInk:var(--g-lime-on);')
css = re.sub(r'--sans:"Nunito"[^;]*;', '--sans:var(--g-font);', css, count=1)
css = re.sub(r'--serif:"Iowan Old Style"[^}]*\}', '--serif:var(--g-font)}', css, count=1)
a, b = css.index('[data-theme=dark]{'), css.index('[data-theme=blush] .selbar .lbl{color:#a27d8f}\n')
css = css[:a] + '''/* Grug Digital's look (static/grug/grug.css): the kit's tokens, lime for what is picked */
[data-theme=grug]{--bg:var(--g-bg);--side:var(--g-surface-2);--panel:var(--g-surface);--panel2:var(--g-surface-2);--bubble:var(--g-surface-3);--paper:#ffffff;--paperLine:rgba(31,26,23,.1);
  --ink:var(--g-text);--ink2:var(--g-text-2);--mute:var(--g-muted);--line:var(--g-line-soft);--line2:rgba(31,26,23,.16);--hover:var(--g-hover);--sel:rgba(155,227,56,.32);
  --shadow:0 6px 22px rgba(0,0,0,.07);--popShadow:0 16px 44px rgba(0,0,0,.16);--scrim:rgba(31,26,23,.32);color-scheme:light}
[data-theme=grug] #hero h1,[data-theme=grug] .catHead h2{font-weight:900;letter-spacing:-.02em}
[data-theme=grug] .brand,[data-theme=grug] .dialog h3{font-weight:800}
[data-theme=grug] .composer{border-radius:var(--g-r-2xl)}
[data-theme=grug] .padWrap{border-radius:var(--g-r-xl)}
[data-theme=grug] .send,[data-theme=grug] .btn,[data-theme=grug] .dl,[data-theme=grug] .folder{border-radius:999px}
[data-theme=grug] .modeSw{background:rgba(31,26,23,.07);border-radius:999px}
[data-theme=grug] .modeSw button{border-radius:999px}
[data-theme=grug] .modeSw button.on{background:var(--g-lime);color:var(--g-lime-on);box-shadow:none}
[data-theme=grug] .selbar button.on{background:var(--g-ink)}
''' + css[b + len('[data-theme=blush] .selbar .lbl{color:#a27d8f}\n'):]
css += '''
/* ---------- on grugdigital.com: the storefront's top bar over the tool ---------- */
html,body{height:100%}
body{display:flex;flex-direction:column}
body>.g-nav{flex:none}
#app{flex:1;min-height:0;height:auto}
.g-nav-links{flex-wrap:nowrap}
.navItem.on,#recents button.on{font-weight:700}
.dl.wear{background:var(--g-lime);color:var(--g-lime-on);border-color:transparent;font-weight:700}
.dl.wear:hover{filter:brightness(.96);background:var(--g-lime)}
.gmk{display:block;width:100%;height:100%;border-radius:30%;background:var(--g-lime);position:relative}
.gmk::after{content:"";position:absolute;inset:16% 20%;background:var(--g-ink);-webkit-mask:var(--g-mark-url) center/contain no-repeat;mask:var(--g-mark-url) center/contain no-repeat}
.spin .gmk{animation:bob 1.2s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.spin .gmk,.spin img{animation:none}}
@media (max-width:820px){#app.closed #side{box-shadow:none}}
.skinChip{display:inline-flex;align-items:center;gap:.45rem;height:2rem;padding:0 .35rem 0 .3rem;margin-left:auto;border-radius:999px;background:var(--g-surface);box-shadow:inset 0 0 0 1px var(--line2);font-size:.82rem;font-weight:700;color:var(--ink);white-space:nowrap;max-width:60%}
.skinChip[hidden]{display:none}
.skinChip img{width:1.5rem;height:1.5rem;border-radius:50%;image-rendering:pixelated;background:var(--g-surface-3);object-fit:cover}
.skinChip span{overflow:hidden;text-overflow:ellipsis}
.skinChip button{width:1.5rem;height:1.5rem;border-radius:50%;display:grid;place-items:center;color:var(--mute)}
.skinChip button:hover{background:var(--hover);color:var(--ink)}
.skinChip svg{width:14px;height:14px}
'''
(OUT / 'sketch.css').write_text(css, encoding='utf-8')

# ---------- the app ----------
app = rep(app, "if (settings.v !== 2) { settings.theme = 'blush'; settings.accent = '#e0528f'; settings.v = 2; store.set(SET_KEY, settings); }",
          """if (settings.v !== 2) { settings.theme = 'blush'; settings.accent = '#e0528f'; settings.v = 2; store.set(SET_KEY, settings); }
// grugdigital.com: one look (the brand kit's), lime for what is picked; the name starts as the wallet's (/wallet/)
const ACCENT = '#9BE338'; settings.theme = 'grug'; settings.accent = ACCENT;
if (!settings.userName) try { const p = JSON.parse(localStorage.getItem('grug.profile.v1') || '{}'); if (p && typeof p.name === 'string') settings.userName = p.name.trim().slice(0, 40); } catch (e) {}""")
app = rep(app, "const t = settings.theme === 'system' ? (sysDark.matches ? 'dark' : 'light') : settings.theme;", "const t = 'grug';")
app = rep(app, "r.setProperty('--accentInk', lum(a) > 0.68 ? '#1f1e1d' : '#ffffff');", "r.setProperty('--accentInk', '#1F1A17');")
app = rep(app, "const mark = settings.agentPic ? `<img alt=\"\" src=\"${settings.agentPic}\">` : '';", "const mark = settings.agentPic ? `<img alt=\"\" src=\"${settings.agentPic}\">` : '<i class=\"gmk\"></i>';")
app = rep(app, "s.innerHTML = settings.agentPic ? `<img alt=\"\" src=\"${settings.agentPic}\">` : ''; return s; };", "s.innerHTML = settings.agentPic ? `<img alt=\"\" src=\"${settings.agentPic}\">` : '<i class=\"gmk\"></i>'; return s; };")
app = rep(app, "document.title = (settings.agentName || 'Grug') + ' Sketch';", "document.title = (settings.agentName || 'Grug') + ' Sketch \\u00b7 Grug Digital';")
app = rep(app, "const underTint = () => document.documentElement.dataset.theme === 'blush' ? '#e8c4d2' : '#cfc9bc';", "const underTint = () => '#d2d2d6';")
# the settings window: no theme or accent (kept in the page, hidden, so its code runs as it was)
app = rep(app, "    <h4>Appearance</h4>", "    <div hidden><h4>Appearance</h4>")
app = rep(app, '<label title="Custom"><input type="color" id="accCustom"></label></div>\n', '<label title="Custom"><input type="color" id="accCustom"></label></div></div>\n')
app = rep(app, "  d.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { settings.theme = b.dataset.m; saveSettings(); draw(); });\n", "")
app = rep(app, "  d.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { settings.accent = b.dataset.a; saveSettings(); draw(); });\n", "")
app = rep(app, "  d.querySelector('#accCustom').oninput = e => { settings.accent = e.target.value; saveSettings(); draw(); };\n", "")

# the mannequin can wear a Minecraft skin
app = rep(app, "  let headGeo;\n", "  let headGeo; const bodyParts = [];\n")
app = rep(app, "m.position.set((x0 + x1)/2, (y0 + y1)/2, (z0 + z1)/2); dummy.add(m);", "m.position.set((x0 + x1)/2, (y0 + y1)/2, (z0 + z1)/2); dummy.add(m); bodyParts.push(m);")
app = rep(app, "    buildDummy(); buildStand();\n  })();", "    buildDummy(); buildStand();\n    const r0 = R.render.bind(R); R.render = (s, c) => { syncSkin(); r0(s, c); };\n  })();")
app = rep(app, "  function field() {", r'''  /* grugdigital.com: the visitor's own Minecraft skin on the mannequin (the Skins page's "Generate Roblox and Minecraft
     UGC"). Each box takes its faces from the skin's 64 x 64 layout, the outer layer painted over the base; the cube head
     (Blocky) wears the skin's head, the round head takes the face's colour. setSkin(null) gives the white mannequin back. */
  let skinMat = null, headMat = null, keepGeo = null;
  const MC = { head: [0, 0, 8, 8, 8], body: [16, 16, 8, 12, 4], rarm: [40, 16, 4, 12, 4], larm: [32, 48, 4, 12, 4], rleg: [0, 16, 4, 12, 4], lleg: [16, 48, 4, 12, 4] };
  const OVER = { head: [32, 0], body: [16, 32], rarm: [40, 32], larm: [48, 48], rleg: [0, 32], lleg: [0, 48] };
  function skinBox(w, h, d, part) {
    const g = new THREE.BoxGeometry(w, h, d), P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, [ox, oy, pw, ph, pd] = MC[part];
    for (let i = 0; i < P.count; i++) {
      const x = (P.getX(i) + w/2)/w, y = (P.getY(i) + h/2)/h, z = (P.getZ(i) + d/2)/d, nx = N.getX(i), ny = N.getY(i), nz = N.getZ(i);
      let rx, ry, rw, rh, u, v;   // the face's rectangle in the skin, and where this corner is on it (v from its top)
      if (nz > .5) { rx = ox + pd; ry = oy + pd; rw = pw; rh = ph; u = x; v = 1 - y; }                  // front
      else if (nz < -.5) { rx = ox + 2*pd + pw; ry = oy + pd; rw = pw; rh = ph; u = 1 - x; v = 1 - y; } // back
      else if (nx < -.5) { rx = ox; ry = oy + pd; rw = pd; rh = ph; u = z; v = 1 - y; }                  // her right side
      else if (nx > .5) { rx = ox + pd + pw; ry = oy + pd; rw = pd; rh = ph; u = 1 - z; v = 1 - y; }     // her left side
      else if (ny > .5) { rx = ox + pd; ry = oy; rw = pw; rh = pd; u = x; v = z; }                       // top
      else { rx = ox + pd + pw; ry = oy; rw = pw; rh = pd; u = x; v = 1 - z; }                           // bottom
      U.setXY(i, (rx + u*rw)/64, 1 - (ry + v*rh)/64);
    }
    return g;
  }
  function setSkin(img) {
    if (!keepGeo) keepGeo = { parts: bodyParts.map(m => m.geometry), cube: cubeHead.geometry };
    if (skinMat) { skinMat.map.dispose(); skinMat.dispose(); } if (headMat) headMat.dispose(); skinMat = headMat = null;
    if (!img) { bodyParts.forEach((m, k) => { m.geometry = keepGeo.parts[k]; m.material = dummyMat; }); cubeHead.geometry = keepGeo.cube; cubeHead.material = dummyMat; roundHead.material = dummyMat; return; }
    const cv = document.createElement('canvas'); cv.width = cv.height = 64; const x = cv.getContext('2d'), s = img.width/64; x.imageSmoothingEnabled = false;
    x.drawImage(img, 0, 0, 64, 64);
    for (const k of Object.keys(MC)) { const [ox, oy, w, h, d] = MC[k], [qx, qy] = OVER[k]; x.drawImage(img, qx*s, qy*s, (2*d + 2*w)*s, (d + h)*s, ox, oy, 2*d + 2*w, d + h); }
    const tex = new THREE.CanvasTexture(cv); tex.magFilter = tex.minFilter = THREE.NearestFilter; tex.generateMipmaps = false;
    skinMat = new THREE.MeshLambertMaterial({ map: tex });
    const names = ['body', 'larm', 'rarm', 'rleg', 'lleg'];   // PARTS: the torso, her left arm (+x), her right arm, her right leg (-x), her left leg
    bodyParts.forEach((m, k) => { const [x0, y0, z0, x1, y1, z1] = PARTS[k]; m.geometry = skinBox(x1 - x0 - .02, y1 - y0 - .02, z1 - z0, names[k]); m.material = skinMat; });
    cubeHead.geometry = skinBox(1.25, 1.25, 1.25, 'head'); cubeHead.material = skinMat;
    const px = x.getImageData(9, 9, 6, 6).data; let r = 0, gg = 0, b = 0, n = 0; for (let i = 0; i < px.length; i += 4) if (px[i + 3] > 200) { r += px[i]; gg += px[i + 1]; b += px[i + 2]; n++; }
    headMat = new THREE.MeshLambertMaterial({ color: n ? new THREE.Color(r/n/255, gg/n/255, b/n/255) : 0xf2f2f5 }); roundHead.material = headMat;
  }
  function syncSkin() { for (const m of [skinMat, headMat]) if (m) { m.transparent = dummyMat.transparent; m.opacity = dummyMat.opacity; m.colorWrite = dummyMat.colorWrite; } }
  function field() {''')
app = rep(app, "  return { ready, roll, make, hairItem, drop, render, renderFree, wornCam, productCam, glb, validate, nameOf, get J() { return J; }, get GE() { return GE; } };",
          "  return { ready, roll, make, hairItem, drop, render, renderFree, wornCam, productCam, glb, validate, nameOf, setSkin: img => ready.then(() => setSkin(img)), get J() { return J; }, get GE() { return GE; } };")

# "Wear it": on the piece, in its viewer, in the Catalog's menu
app = rep(app, "<small>R6 accessory</small></div><button class=\"ib\" data-f", "<small>R6 accessory</small></div><button class=\"dl wear\" data-wear title=\"Wear it in the Character Studio\">Wear it</button><button class=\"ib\" data-f")
app = rep(app, "  V.el.querySelector('[data-dl]').onclick = () => V.item && downloadItem(V.item, V.it);",
          "  V.el.querySelector('[data-dl]').onclick = () => V.item && downloadItem(V.item, V.it);\n  V.el.querySelector('[data-wear]').onclick = () => V.item && Studio.wear(V.item, V.it);")
app = rep(app, "<div class=\"vrow\"><div><b></b><small></small></div><button class=\"ib\" data-f", "<div class=\"vrow\"><div><b></b><small></small></div><button class=\"dl wear\" data-wear>Wear it</button><button class=\"ib\" data-f")
app = rep(app, "  d.querySelector('[data-dl]').onclick = () => downloadItem(item, it);", "  d.querySelector('[data-dl]').onclick = () => downloadItem(item, it);\n  d.querySelector('[data-wear]').onclick = () => Studio.wear(item, it);")
app = rep(app, "  menu(anchor, [{ text: 'Open', icon: ICON.open, run: () => openItem(item) }, ", "  menu(anchor, [{ text: 'Open', icon: ICON.open, run: () => openItem(item) }, { text: 'Wear it', icon: ICON.check, run: () => Studio.wear(item) }, ")
app = rep(app, "  V.item = addToCatalog(it, tk.shot.tone, thumb);", "  V.item = addToCatalog(it, tk.shot.tone, thumb);\n  Studio.put(V.item, it).catch(e => console.error('sketch \\u2192 studio', e));")

# the bridge to the Character Studio, the skin, and the start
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

/* ================================================================ grugdigital.com: your Minecraft skin on the mannequin
   The Skins page's "Generate Roblox and Minecraft UGC" keeps the skin it made in localStorage 'grug.sketch.skin'
   ({ url: a 64 x 64 PNG, name }) and opens /sketch/?from=skins: the mannequin wears it, in Blocky mode. The chip in the
   header takes it off. */
const SKIN_KEY = 'grug.sketch.skin';
function skinChip(s) {
  let c = $('#skinChip');
  if (!c) { c = document.createElement('div'); c.className = 'skinChip'; c.id = 'skinChip'; c.innerHTML = '<img alt=""><span></span><button type="button" title="Take the skin off" aria-label="Take the skin off">' + ICON.x + '</button>';
    $('main > header').appendChild(c);
    c.querySelector('button').onclick = () => { try { localStorage.removeItem(SKIN_KEY); } catch (e) {} wearSkin(null); toast('Back to the plain mannequin'); }; }
  c.hidden = !s; if (!s) return;
  c.querySelector('img').src = s.url; c.querySelector('span').textContent = (s.name ? s.name + '’s' : 'Your') + ' skin';
}
function wearSkin(s) {
  skinChip(s);
  const redraw = () => { try { for (const k in underFull) delete underFull[k]; drawUnder(); drawPad(); } catch (e) {} };
  if (!s) { Engine.setSkin(null).then(redraw); return; }
  const im = new Image(); im.onload = () => Engine.setSkin(im).then(redraw); im.src = s.url;
}

/* ================================================================ start */''')
app = rep(app, "setBlocky(store.get('grugSketch.blocky', false));", """setBlocky(store.get('grugSketch.blocky', false));
{ const q = new URLSearchParams(location.search); let s = null; try { s = JSON.parse(localStorage.getItem(SKIN_KEY) || 'null'); } catch (e) {}
  if (s && typeof s.url === 'string' && /^data:image\\/png;base64,/.test(s.url)) { s.name = String(s.name || '').slice(0, 40); wearSkin(s); if (q.get('from') === 'skins') { setBlocky(true); toast('Wearing your skin'); } }
  if (q.has('from')) try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {}
  if (/^#catalog/.test(location.hash)) page('catalog'); }
setTimeout(() => Studio.sync(), 1500);""")
if 'setBlocky' not in app:
    sys.exit('build.py: setBlocky is gone')
(OUT / 'sketch.js').write_text('/* Generated by src/sketch/build.py from the owner\'s Grug Sketch (src/sketch/Grug-Sketch.html). Don\'t edit: change the build. */\n' + app, encoding='utf-8')

# ---------- the page ----------
nav = re.search(r'<nav class="g-nav".*?</nav>', (ROOT / 'toolbox' / 'index.html').read_text(encoding='utf-8'), re.S).group(0)
body = body.replace('<div class="fine"><span class="agentName">Grug</span> reads doodles and can get them wrong.</div>', '<div class="fine"><span class="agentName">Grug</span> reads doodles and can get them wrong.</div>')
page = f'''<!DOCTYPE html>
<html lang="en" data-theme="grug">
<head>
<!-- Generated by src/sketch/build.py from the owner's Grug Sketch (src/sketch/Grug-Sketch.html). Don't edit: change the build. -->
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Grug Sketch: draw an accessory, get it in 3D · Grug Digital</title>
<meta name="description" content="Draw glasses, headphones, a bag, a necklace, earrings or hair, pick from four takes, and get a 3D accessory for Roblox-style characters. Wear it in the Character Studio.">
<link rel="canonical" href="https://grugdigital.com/sketch/">
<link rel="icon" href="/favicon.png">
<meta property="og:type" content="website">
<meta property="og:title" content="Grug Sketch: draw an accessory, get it in 3D">
<meta property="og:description" content="Draw it, pick a take, wear it. Free, in your browser.">
<meta property="og:url" content="https://grugdigital.com/sketch/">
<link rel="stylesheet" href="/static/grug/grug.css">
<link rel="stylesheet" href="/static/grug/menu.css">
<link rel="stylesheet" href="/sketch/sketch.css">
<script src="/static/grug/grug.js" defer></script>
<script src="/static/grug/menu.js" defer></script>
</head>
<body>
{nav}
{body.strip()}

<!-- Grug Digital's accessory engines, the same files the Character Studio loads (/character/acc/) -->
<script>window.GRUG_ASSETS = undefined;</script>
<script src="/character/acc/three.min.js"></script>
<script src="/character/acc/patterns.js"></script>
<script src="/character/acc/eyewear.js"></script>
<script src="/character/acc/jewelry.js"></script>
<script src="/sketch/sketch.js"></script>
</body>
</html>
'''
(OUT / 'index.html').write_text(page, encoding='utf-8')
print('sketch/: index.html', len(page), 'sketch.css', len(css), 'sketch.js', len(app))
