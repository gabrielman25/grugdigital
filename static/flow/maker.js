/* The character maker (/studio/).
   The 3D, the hair engine, the wardrobe, the accessories and every download are the Avatar Studio's (/character/), untouched:
   it runs in the frame with its own panels hidden, and this file puts one step at a time in front of it. It is driven
   through window.GrugStudio (the same API agents use), window.__creator (the studio's own parts) and window.GrugMerge
   (the Minecraft side). Where the studio draws little 3D pictures for its tiles, mirror() copies them and passes the tap on.
   Links in: ?start=<look id | ben>  ?roblox=<username>  ?next=<game slug>  #face #hair #clothes #extras #ready */
(function () {
'use strict';

/* ---------- what to change here ---------- */
// outfits that come with Grug Gold: anyone can try them on, a member can keep them
const GOLD = new Set(['royal', 'star-captain', 'cyberpunk', 'wizard']);
// the games offered first when a character is ready
const FIRST = [['zone-royale', 'Zone Royale'], ['slide-999', 'Slide 999 KM'], ['grug-city', 'Grug City']];
const STARTS = [['skater', 'Skater'], ['snow-rider', 'Snow Rider'], ['racer', 'Racer'], ['medic', 'Medic'], ['grug', 'Grug'], ['scavenger', 'Scavenger'], ['ranger', 'Ranger'], ['flannel', 'Lumberjack']];
// Ben, the free character of Grug Characters: General 1 (people arriving from that pack's itch.io page)
const BEN = { look: { name: 'Ben', skin: '#eab892', head: 'Round', hair: 'Ponytail', hairColor: '#6b4226', eyes: 27, brows: 0, mouth: 5, browColor: '#6b4226' }, top: 'breton-stripe', bottom: 'breton-stripe' };
const STEPS = [
  { id: 'start', name: 'Start', accent: 'lime', icon: 'person' },
  { id: 'face', name: 'Face', accent: 'yellow', icon: 'smiley_face' },
  { id: 'hair', name: 'Hair', accent: 'pink', icon: 'scissors' },
  { id: 'clothes', name: 'Clothes', accent: 'blue', icon: 'shirt' },
  { id: 'extras', name: 'Extras', accent: 'teal', icon: 'glasses' },
  { id: 'ready', name: 'Ready', accent: 'lime', icon: 'play' }
];

// how close the camera stands in a step: [distance x, height +]
const CLOSE = { hair: [.72, .22], face: [.86, .05], extras: [.9, 0], start: [.92, 0], ready: [.94, .05] };

/* ---------- small helpers ---------- */
const $ = id => document.getElementById(id);
const q = new URLSearchParams(location.search);
const icon = n => GRUG.icon(n);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const wait = ms => new Promise(r => setTimeout(r, ms));
const pick = a => a[Math.floor(Math.random() * a.length)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
function h(tag, cls, html, on) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (tag === 'button') e.type = 'button'; if (on) e.addEventListener('click', on); return e; }
const member = () => { try { const P = win.GrugPearls || window.GrugPearls; return !!P.isMember(); } catch (e) { return false; } };

let win, doc, S, C, M;          // the studio in the frame: its window, document, GrugStudio, __creator, GrugMerge
let step = 'start', view = '', tidy = [];   // tidy: what to stop when the step changes
let items = [], themes = [];                // the wardrobe
const arms = { right: null, left: null };
const next = /^[a-z0-9-]+$/.test(q.get('next') || '') ? q.get('next') : '';

/* ---------- the frame ---------- */
async function boot() {
  const f = $('engine');
  for (;;) { win = f.contentWindow; try { if (win.document.readyState === 'complete' && win.GrugStudio && win.GrugMerge) break; } catch (e) {} await wait(60); }
  doc = win.document; S = win.GrugStudio; C = win.__creator; M = win.GrugMerge;
  // only the character (and the hair's dots and its speech bubble) stays on screen
  const st = doc.createElement('style');
  st.textContent = 'body>*:not(#view3d):not(#hairHandles):not(#say):not(#mcView):not(.topbar):not(#panel){display:none!important}html,body{overflow:hidden!important}#hairHandles .hh{touch-action:none}' +
    // the studio centres the character between its own top bar and panel: both stay, unseen, as tall as what this page lays over the frame
    '@media (max-height:600px){#say{display:none!important}}body>.topbar,body>#panel{display:block!important;visibility:hidden!important;pointer-events:none!important;position:fixed!important;left:0!important;right:0!important;width:auto!important;min-height:0!important;margin:0!important;padding:0!important;overflow:hidden!important;max-height:none!important;transform:none!important}body>.topbar{top:0!important;bottom:auto!important;height:4.4rem!important}body>#panel{bottom:0!important;top:auto!important;height:var(--low,1rem)!important}';
  doc.head.appendChild(st);
  // the studio aims its camera for a page of its own; here each step may stand closer (CLOSE)
  { const s = C.SCN; let t = s.t; Object.defineProperty(s, 't', { configurable: true, get: () => t, set: v => { const k = !v.near && CLOSE[step]; t = k ? Object.assign({}, v, { dist: v.dist * k[0], lookY: v.lookY + k[1], near: true }) : v; } }); }
  await S.whenReady;
  keepCustomHair();
  const wd = await fetch('/character/wardrobe/wardrobe.json').then(r => r.json()).catch(() => ({ items: [], themes: [] }));
  items = wd.items || []; themes = wd.themes || [];
  for (let i = 0; i < 50 && !S.wardrobe().length; i++) await wait(60);
  await begin();
  C.SCN.mul = 1;
  win.addEventListener('grug:studio', remember); win.addEventListener('grug:wardrobe', remember);
  $('wait').classList.add('is-off');
  if (q.get('roblox')) importUser(q.get('roblox'));
}
// hair cut by hand has no style name; keep its shape with the saved look, so it comes back the same when edited
function keepCustomHair() {
  const get = S.get, set = S.set;
  S.get = function () { const g = get.apply(S, arguments); if (g.hair === 'custom') g.hairShape = JSON.parse(JSON.stringify(C.CH.hair)); return g; };
  S.set = async function (r) {
    if (!r || r.hair !== 'custom') return set.apply(S, arguments);
    const o = Object.assign({}, r); delete o.hair; const out = await set.call(S, o);
    if (r.hairShape) { C.CH.hair = JSON.parse(JSON.stringify(r.hairShape)); C.hairTouch(true); }
    return out;
  };
}
async function begin() {
  const start = q.get('start');
  let draft = null; try { draft = JSON.parse(sessionStorage.getItem('grug.flow.draft') || 'null'); } catch (e) {}
  if (start) return start === 'ben' ? wearAll(BEN) : startFrom(STARTS.some(s => s[0] === start) ? start : 'skater');
  if (draft && draft.look) { try { return await wearAll(draft); } catch (e) {} }
  const a = win.GrugOutfits.active();
  if (a && !/^starter-/.test(a)) { try { if (await S.openActive()) return; } catch (e) {} }
  return startFrom(pick(STARTS)[0]);
}
let looks = null;
async function startFrom(id) {
  looks = looks || await fetch('/character/looks/looks.json').then(r => r.json());
  const k = looks.find(x => x.id === id); if (!k) return;
  const look = Object.assign({}, k.look); delete look.outfit; look.name = '';
  return wearAll({ look, top: 'look-' + id, bottom: 'look-' + id });
}
async function wearAll(o) {
  const look = Object.assign({}, o.look, { reset: true }); delete look.face; delete look.body;
  if (!look.accessories) S.accessories.clear();
  await S.set(look);
  arms.right = arms.left = null;
  if (o.top) await S.wearTop(o.top); if (o.bottom) await S.wearBottom(o.bottom);
}
let remT = 0;
function remember() { clearTimeout(remT); remT = setTimeout(() => { try { const w = S.worn(); sessionStorage.setItem('grug.flow.draft', JSON.stringify({ look: S.get(), top: w.top, bottom: w.bottom })); } catch (e) {} }, 400); }

/* ---------- the studio's own tiles and sliders, copied into the step ---------- */
function mirror(host, cls, opt) {
  opt = opt || {}; const box = h('div', 'mk-tiles ' + (cls || '')); let raf = 0, pairs = [];
  const sync = () => pairs.forEach(([mine, theirs]) => mine.classList.toggle('is-on', theirs.classList.contains('on')));
  const build = () => {
    raf = 0; const src = [...host.querySelectorAll('.tile')]; if (opt.none && src.length) src.push(src.shift()); box.innerHTML = '';
    pairs = src.map((t, i) => {
      const none = t.classList.contains('none') || (opt.none && t.title === 'None'), b = h('button', 'mk-tile' + (none ? ' is-none' : ''), none ? icon('cross') : '');
      b.setAttribute('aria-label', opt.names && opt.names[i] ? opt.names[i] : t.title || t.getAttribute('aria-label') || '');
      const c = t.querySelector('canvas'), im = t.querySelector('img');
      if (!none && c) { const k = document.createElement('canvas'); k.width = c.width; k.height = c.height; k.getContext('2d').drawImage(c, 0, 0); b.appendChild(k); }
      if (!none && im) { const k = new Image(); k.alt = ''; k.src = im.src; b.appendChild(k); }
      b.addEventListener('click', () => { t.click(); setTimeout(sync, 30); remember(); if (opt.after) opt.after(); });
      box.appendChild(b); return [b, t];
    });
    sync();
  };
  const ob = new win.MutationObserver(l => { if (l.some(m => m.type === 'childList')) { if (!raf) raf = requestAnimationFrame(build); } else sync(); });
  ob.observe(host, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  tidy.push(() => ob.disconnect()); build();
  setTimeout(() => { const on = box.querySelector('.is-on'), b = $('body'); if (on && on.offsetTop + on.offsetHeight > b.offsetTop + b.clientHeight) b.scrollTop = on.offsetTop - b.offsetTop - b.clientHeight / 2 + on.offsetHeight / 2; }, 60);
  return box;
}
// names: { the studio's words: ours }; only those are shown (all of them when left out)
function sliders(host, names) {
  const box = h('div', 'mk-sliders');
  host.querySelectorAll('label.sl').forEach(l => {
    const inp = l.querySelector('input'), span = l.querySelector('span'), word = [...span.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim();
    if (names && !names[word]) return;
    const s = h('label', 'mk-slider', esc(names ? names[word] : word) + '<input type="range">'), r = s.querySelector('input');
    r.min = inp.min; r.max = inp.max; r.step = inp.step; r.value = inp.value;
    r.addEventListener('input', () => { inp.value = r.value; inp.dispatchEvent(new win.Event('input', { bubbles: true })); });
    r.addEventListener('change', remember);
    box.appendChild(s);
  });
  return box;
}
function tabs(list, cur, on) {
  const t = h('div', 'mk-tabs'); t.setAttribute('role', 'tablist');
  list.forEach(([id, name]) => { const b = h('button', '', esc(name), () => { t.querySelectorAll('button').forEach(x => x.setAttribute('aria-selected', x === b)); on(id); }); b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', id === cur); t.appendChild(b); });
  return t;
}
function colours(list, cur, on, cls) {
  const box = h('div', 'mk-colors ' + (cls || ''));
  const mark = hex => box.querySelectorAll('[data-c]').forEach(b => b.classList.toggle('is-on', b.dataset.c === String(hex).toLowerCase()));
  list.forEach(([name, hex]) => { const b = h('button', 'mk-color', '', () => { mark(hex); on(hex, true); }); b.dataset.c = hex.toLowerCase(); b.style.setProperty('--c', hex); b.setAttribute('aria-label', name); box.appendChild(b); });
  const any = h('label', 'mk-color is-any', '<input type="color" aria-label="Any colour">'), inp = any.querySelector('input'); inp.value = cur;
  inp.addEventListener('input', () => { mark(''); on(inp.value, false); }); inp.addEventListener('change', () => on(inp.value, true));
  box.appendChild(any); mark(cur); return box;
}
const fill = (id, ...els) => { const e = $(id); e.replaceChildren(...els.filter(Boolean)); if (id === 'over') low(); return e; };
const low = () => { if (doc) doc.documentElement.style.setProperty('--low', (innerWidth > 820 ? ($('over').children.length ? 5 : 1) : ($('over').children.length ? 5.6 : 2)) + 'rem'); };
const round = (ic, label, on) => { const b = h('button', 'mk-round', icon(ic), on); b.setAttribute('aria-label', label); b.title = label; return b; };
const look = (yaw, o) => { C.SCN.t = Object.assign({}, C.SCN.t, { yaw }, o || {}); C.SCN.ease = true; };

/* ---------- moving between steps ---------- */
function drawSteps() {
  const at = STEPS.findIndex(s => s.id === step);
  fill('steps', ...STEPS.map((s, i) => { const b = h('button', 'mk-step' + (i < at ? ' is-done' : ''), icon(s.icon) + '<span>' + s.name + '</span>', () => go(s.id)); b.setAttribute('aria-label', s.name); if (i === at) b.setAttribute('aria-current', 'step'); return b; }));
}
function go(id) {
  const s = STEPS.find(x => x.id === id) || STEPS[0];
  tidy.splice(0).forEach(f => f()); step = s.id; view = '';
  document.body.dataset.gAccent = s.accent; document.body.dataset.step = s.id; delete document.body.dataset.tall;
  document.querySelector('meta[name=theme-color]').content = getComputedStyle(document.body).getPropertyValue('--g-accent').trim() || '#9BE338';
  $('title').textContent = s.name;
  ['acts', 'fixed', 'body', 'foot', 'over'].forEach(i => fill(i)); $('body').scrollTop = 0;
  drawSteps();
  if (location.hash.slice(1) !== s.id) history.replaceState(null, '', location.pathname + location.search + '#' + s.id);
  if (!S) return;
  if (M.make() !== 'avatar') M.setMake('avatar');
  const n = STEPS[STEPS.indexOf(s) + 1];
  if (n) fill('foot', h('button', 'g-btn g-btn--ink mk-next', (n.id === 'ready' ? 'Done' : n.name) + icon('arrow_right'), () => go(n.id)));
  SHOW[s.id]();
}
const SHOW = {};

/* ---------- Start ---------- */
SHOW.start = function () {
  C.setCat('finish'); clip('Idle_Loop');
  fill('acts', round('dice', 'Surprise me', surprise));
  const form = h('form', 'mk-rbx', '<input name="u" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60" placeholder="Roblox username" aria-label="Roblox username"><button class="g-btn g-btn--ink" type="submit">Use mine</button>');
  form.addEventListener('submit', e => { e.preventDefault(); importUser(form.u.value); });
  const note = h('p', 'mk-note'); note.id = 'rbxNote'; note.setAttribute('role', 'status');
  const box = h('div', 'mk-tiles is-four');
  const tile = (src, name, on) => { const b = h('button', 'mk-tile is-named mk-portrait', `<img src="${src}" alt="">${esc(name)}`, async () => { box.querySelectorAll('.mk-tile').forEach(x => x.classList.toggle('is-on', x === b)); await on(); C.ANIM.headPop = C.ANIM.hairPop = 0; }); return b; };
  box.append(...STARTS.map(([id, name]) => tile(`/character/looks/${id}/preview.png`, name, () => startFrom(id))));
  fill('body', form, note, box);
  win.GrugOutfits.list().then(l => {
    const mine = l.filter(o => !/^starter-/.test(o.id)); if (!mine.length || step !== 'start') return;
    const b2 = h('div', 'mk-tiles is-four'), urls = [];
    mine.slice(0, 8).forEach(o => { const u = o.preview ? URL.createObjectURL(o.preview) : ''; urls.push(u); b2.appendChild(tile(u, o.name, async () => { win.GrugOutfits.setActive(o.id); await S.openActive(); })); });
    tidy.push(() => urls.forEach(u => u && URL.revokeObjectURL(u)));
    note.after(h('h2', 'mk-sub', 'Yours'), b2, h('h2', 'mk-sub', 'New'));
  }).catch(() => {});
};
async function surprise() {
  S.accessories.clear(); await S.set({ random: true });
  const free = items.filter(i => !GOLD.has(i.id));
  arms.right = arms.left = null; await S.wearTop(pick(free).id); await S.wearBottom(pick(free).id);
  if (Math.random() < .5) S.accessories.wear(pick(['eyewear', 'sound']), Math.floor(Math.random() * 8)).catch(() => {});
  if (step === 'start') { C.setCat('finish'); clip('Dance_Loop'); document.querySelectorAll('#body .is-on').forEach(b => b.classList.remove('is-on')); }
}
// wear what a Roblox player is wearing (functions/api/roblox.js finds it; nothing about them is kept)
async function importUser(name, noteEl) {
  name = String(name || '').trim(); if (!name) return;
  const say = t => { const n = noteEl || $('rbxNote'); if (n) n.textContent = t; };
  say('Looking…');
  try {
    const r = await fetch('/api/roblox?user=' + encodeURIComponent(name)).then(x => x.json());
    if (!r || r.error) return say(r && r.error === 'notfound' ? 'No player with that name' : "Roblox isn't answering. Try again soon.");
    const get = t => (r.items || []).find(i => i.type === t && i.thumb), shirt = get('Shirt'), pants = get('Pants');
    if (r.body && r.body.head) await S.set({ skin: r.body.head });
    let worn = 0;
    for (const it of [shirt, pants]) if (it) {   // fetched first: a canvas can't read a picture straight from Roblox's server
      const u = URL.createObjectURL(await fetch(it.thumb, { mode: 'cors', credentials: 'omit' }).then(x => { if (!x.ok) throw new Error('picture ' + x.status); return x.blob(); }));
      await M.importRoblox(u, it.name); URL.revokeObjectURL(u); if (!doc.querySelector('#rbxMsg.err')) worn++; }
    if (worn) { arms.right = arms.left = null; }
    if (r.user && r.user.name) await S.set({ name: r.user.displayName || r.user.name });
    say(worn ? 'Wearing your clothes' : 'No classic shirt or pants on that avatar');
    if (worn && step === 'start') { C.setCat('finish'); clip('Dance_Loop'); }
    return worn;
  } catch (e) { console.error(e); say("Roblox isn't answering. Try again soon."); }
}

/* ---------- Face ---------- */
let facePart = 'eye';
SHOW.face = function () {
  const L = S.options(), names = { head: L.heads, eye: L.eyes, brow: L.brows, mouth: L.mouths };
  const draw = part => {
    facePart = part; tidy.splice(0).forEach(f => f()); $('body').scrollTop = 0;
    C.setCat(part === 'skin' ? 'head' : part);
    if (part === 'skin') return fill('body', colours(L.skins.map(s => [s.name, s.hex]), S.get().skin, (c, done) => done ? S.set({ skin: c }).then(remember) : S.set({ skin: c }), 'mk-skins'));
    const card = h('div', 'mk-card'), more = h('button', 'g-btn mk-more', icon('sliders') + 'Fine-tune', () => { more.remove(); card.append(sliders(doc.querySelector('#crAdjust'))); body.append(card); card.scrollIntoView({ block: 'end', behavior: calm ? 'auto' : 'smooth' }); });
    const body = fill('body', mirror(doc.querySelector('#crTiles'), '', { names: names[part], after: () => { if (card.isConnected) card.replaceChildren(sliders(doc.querySelector('#crAdjust'))); } }), more);
    if (part === 'brow') body.prepend(colours(Object.entries(L.hairColors), S.get().browColor, c => S.set({ browColor: c })));
  };
  fill('acts', round('dice', 'Surprise face', () => S.set({ head: pick(L.heads), eyes: Math.floor(Math.random() * L.eyes.length), brows: Math.floor(Math.random() * L.brows.length), mouth: Math.floor(Math.random() * L.mouths.length) })));
  fill('fixed', tabs([['eye', 'Eyes'], ['mouth', 'Mouth'], ['brow', 'Brows'], ['head', 'Head'], ['skin', 'Skin']], facePart, draw));
  draw(facePart);
};

/* ---------- Hair: the big one ----------
   Style (a wall of styles in your own colour), Cut (the comb, the scissors and the curler, on the head itself) and Add
   (pigtails, buns, spikes). The colours never leave the screen, and every change can be undone. */
let hairTab = 'style', undo = [], last = '';
const TOOL = {
  comb: ['Comb', '<rect x="2.5" y="4.5" width="19" height="5.5" rx="2"/><path d="M5.2 10v8.8M8.6 10v8.8M12 10v8.8M15.4 10v8.8M18.8 10v6.4"/>'],
  snip: ['Scissors', '<circle cx="6.2" cy="18" r="2.8"/><circle cx="17.8" cy="18" r="2.8"/><path d="M8 15.9L16.6 3.4M16 15.9L7.4 3.4"/>'],
  curl: ['Curler', '<path d="M3.5 21.5C3.5 13 7.5 6 14 6a6.5 6.5 0 0 1 0 13 4 4 0 0 1-4-4 2.6 2.6 0 0 1 2.6-2.6 1.6 1.6 0 0 1 1.6 1.6"/>']
};
const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const hairNow = () => JSON.stringify({ h: C.CH.hair, s: C.CH.hairStyle, c: C.CH.hairColor });
SHOW.hair = function () {
  const L = S.options(), back = round('arrow_counterclockwise', 'Undo', () => {
    if (!undo.length) return; const o = JSON.parse(last = undo.pop());
    const same = C.FACE.brow.color === C.CH.hairColor; C.CH.hair = o.h; C.CH.hairStyle = o.s; C.CH.hairColor = o.c; if (same) C.FACE.brow.color = o.c;
    C.hairTouch(); C.touch(); C.ANIM.hairPop = 0; C.drawPanel(); back.disabled = !undo.length; hue.replaceWith(hue = dye()); draw(hairTab);
  });
  last = hairNow(); back.disabled = !undo.length;
  const poll = setInterval(() => { if (C.HUI.drag) return; const n = hairNow(); if (n !== last) { undo.push(last); if (undo.length > 60) undo.shift(); last = n; back.disabled = false; remember(); } }, 250);
  const flip = round('mirror_horizontally', 'Flip', () => { C.flipHair(C.CH.hair); C.hairTouch(true); C.ANIM.hairPop = 0; });
  const dice = round('dice', 'Surprise hair', () => S.set({ hair: L.hair[1 + Math.floor(Math.random() * (L.hair.length - 1))], hairColor: pick(Object.values(L.hairColors)) }).then(() => { hue.replaceWith(hue = dye()); if (hairTab !== 'style') draw(hairTab); }));
  fill('acts', back, flip, dice);
  const dye = () => colours(Object.entries(L.hairColors), C.CH.hairColor, (c, done) => {
    if (done) return S.set({ hairColor: c });
    const same = C.FACE.brow.color === C.CH.hairColor; C.CH.hairColor = c; if (same) C.FACE.brow.color = c; C.touch();
  });
  let hue = dye();
  fill('fixed', tabs([['style', 'Style'], ['cut', 'Cut'], ['add', 'Add']], hairTab, t => draw(t)), hue);
  const bar = h('div', 'mk-pillbar'); [['Front', -.3], ['Side', -1.45], ['Back', Math.PI - .45]].forEach(([n, y]) => bar.appendChild(h('button', '', n, () => { look(y, { pitch: .08 }); if (hairTab === 'cut' && C.HUI.half !== (n === 'Back' ? 'back' : 'front')) { C.HUI.half = n === 'Back' ? 'back' : 'front'; C.drawPanel(); draw('cut', true); } }))); fill('over', bar);
  const ready = () => { if (C.CH.hair.on) return; S.set({ hair: 'Crop' }); };
  const tools = (which, extra) => {
    const t = h('div', 'mk-tools');
    which.forEach(id => { const b = h('button', 'mk-tool', svg(TOOL[id][1]) + TOOL[id][0], () => { C.HUI.tool = id; C.drawPanel(); t.querySelectorAll('[data-t]').forEach(x => x.setAttribute('aria-pressed', x === b)); }); b.dataset.t = id; b.setAttribute('aria-pressed', C.HUI.tool === id); t.appendChild(b); });
    if (extra) t.appendChild(extra); return t;
  };
  function draw(tab, keep) {
    const top = $('body').scrollTop; hairTab = tab; tidy.splice(0).forEach(f => f());
    document.body.toggleAttribute('data-tall', tab !== 'style'); if (!keep) $('body').scrollTop = 0;
    if (tab === 'style') { C.HUI.gear = false; C.setCat('hair'); fill('body', mirror(doc.querySelector('#crTiles'), 'is-big is-hair', { none: true })); }
    if (tab === 'cut') {
      ready(); C.HUI.gear = true; if (!keep) { C.HUI.tool = 'comb'; C.setCat('hairShape'); }
      const sym = h('button', 'mk-tool', svg('<path d="M12 3v18M8.5 7L3.5 17h5zM15.5 7l5 10h-5z"/>') + 'Both sides', () => { const b = doc.querySelector('#crHair .toggle'); if (b) b.click(); sym.setAttribute('aria-pressed', C.CH.hair.sym); }); sym.setAttribute('aria-pressed', C.CH.hair.sym);
      const card = h('div', 'mk-card'), seg = h('div', 'mk-seg');
      [['front', 'Front'], ['back', 'Back']].forEach(([id, n]) => { const b = h('button', '', n, () => { C.HUI.half = id; C.aimCamera(); C.drawPanel(); draw('cut', true); }); b.setAttribute('aria-pressed', C.HUI.half === id); seg.appendChild(b); });
      const host = doc.querySelector('#crHair'), names = { 'Length': 'Long', 'Volume (outward)': 'Puffy', 'Tips flick out': 'Flicky', 'Jagged edge': 'Choppy', 'Wavy locks': 'Wavy', 'Height on top': 'Tall' };
      const more = h('button', 'g-btn mk-more', icon('sliders') + 'Fine-tune', () => { more.remove(); card.querySelector('.mk-sliders').replaceWith(sliders(host)); });
      card.append(seg, sliders(host, names), more); fill('body', tools(['comb', 'snip', 'curl'], sym), card);
      if (keep) $('body').scrollTop = top;
    }
    if (tab === 'add') {
      ready(); C.HUI.gear = false; C.HUI.tool = 'comb'; C.setCat('hairTuft');
      const box = h('div', 'mk-tiles is-big'), NAMES = ['Pigtail', 'Ponytail', 'Bun', 'Spike', 'Lock', 'Antenna', 'Braid'];
      const paint = () => { box.replaceChildren(...[...doc.querySelectorAll('#crHair .tadd button')].map((t, i) => { const im = t.querySelector('img'), b = h('button', 'mk-tile is-named', (im ? `<img src="${im.src}" alt="">` : '') + (NAMES[i] || ''), () => { doc.querySelectorAll('#crHair .tadd button')[i].click(); paint(); }); b.disabled = t.disabled; return b; })); };
      paint(); const bar = tools(['comb', 'snip']); bar.style.gridTemplateColumns = '1fr 1fr'; bar.style.marginBottom = '.8rem'; fill('body', bar, box);
    }
  }
  draw(hairTab);
  stopHair = () => clearInterval(poll);
};
let stopHair = () => {};

/* ---------- Clothes ---------- */
let wearTab = 'top', theme = 'All';
SHOW.clothes = function () {
  C.setCat('shirt'); clip('Idle_Loop');
  const body = $('body');
  const paint = () => {
    const w = S.worn(), side = wearTab === 'right' || wearTab === 'left', part = wearTab === 'bottom' ? 'bottom' : 'top', cur = side ? arms[wearTab] || w.top : part === 'top' ? w.top : w.bottom;
    const list = items.filter(i => theme === 'All' || i.theme === theme), box = h('div', 'mk-tiles is-big');
    if (!side) box.appendChild(h('button', 'mk-tile is-named is-solid', icon('person') + 'From Roblox', robloxSheet));
    list.forEach(i => {
      const b = h('button', 'mk-tile is-named' + (cur === i.id ? ' is-on' : ''), `<img loading="lazy" alt="" src="/character/wardrobe/${i.id}/${part}.webp">${esc(i.name)}` + (GOLD.has(i.id) ? `<span class="mk-gold" title="Grug Gold">${icon('gem')}</span>` : ''), async () => {
        box.querySelectorAll('.is-on').forEach(x => x.classList.remove('is-on')); b.classList.add('is-on');
        if (part === 'bottom') await S.wearBottom(i.id);
        else if (side) { arms[wearTab] = i.id === S.worn().top ? null : i.id; await S.wearTop(S.worn().top || i.id, { rightArm: arms.right, leftArm: arms.left }); }
        else { arms.right = arms.left = null; await S.wearTop(i.id); }
        look(wearTab === 'right' ? .7 : wearTab === 'left' ? -.9 : -.4);
      });
      box.appendChild(b);
    });
    body.replaceChildren(box); body.scrollTop = 0;
  };
  const chips = h('div', 'mk-chips');
  ['All'].concat(themes).forEach(t => { const b = h('button', '', esc(t), () => { theme = t; chips.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); paint(); }); b.setAttribute('aria-pressed', t === theme); chips.appendChild(b); });
  fill('acts', round('dice', 'Surprise outfit', async () => { const free = items.filter(i => !GOLD.has(i.id)); arms.right = arms.left = null; await S.wearTop(pick(free).id); await S.wearBottom(pick(free).id); paint(); }));
  fill('fixed', tabs([['top', 'Tops'], ['bottom', 'Bottoms'], ['right', 'Right arm'], ['left', 'Left arm']], wearTab, t => { wearTab = t; paint(); }), chips);
  paint();
};
function robloxSheet() {
  const d = sheet('<h2>Your Roblox clothes</h2><p>Type a username, or pick a picture of a shirt or pants.</p>');
  const form = h('form', 'mk-rbx', '<input name="u" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60" placeholder="Roblox username" aria-label="Roblox username"><button class="g-btn g-btn--ink" type="submit">Wear</button>'), note = h('p', 'mk-note');
  form.style.padding = '0'; note.setAttribute('role', 'status');
  form.addEventListener('submit', async e => { e.preventDefault(); if (await importUser(form.u.value, note)) { d.close(); if (step === 'clothes') go('clothes'); } });
  const file = h('input'); file.type = 'file'; file.accept = 'image/*'; file.hidden = true;
  file.addEventListener('change', async () => { const f = file.files[0]; if (!f) return; note.textContent = 'One moment…'; const u = URL.createObjectURL(f); await M.importRoblox(u, f.name.replace(/\.\w+$/, '').slice(0, 24)); URL.revokeObjectURL(u);
    if (doc.querySelector('#rbxMsg.err')) { note.textContent = "Couldn't find clothes in that picture"; return; } d.close(); if (step === 'clothes') go('clothes'); });
  const col = h('div', 'mk-col'); col.append(form, note, h('button', 'g-btn', 'Pick a picture', () => file.click()), file); d.appendChild(col);
}

/* ---------- Extras ---------- */
let kind = 'eyewear';
SHOW.extras = function () {
  const draw = k => {
    kind = k; tidy.splice(0).forEach(f => f()); $('body').scrollTop = 0; C.setCat('acc');
    const t = doc.querySelector(`#accDepts [data-d="${k}"]`); if (t) t.click();
    const card = h('div', 'mk-card'), fit = h('button', 'g-btn', icon('sliders') + 'Fit', () => { const s = sliders(doc.querySelector('#accSliders')); if (!s.children.length) return; card.replaceChildren(s); body.append(card); card.scrollIntoView({ block: 'end', behavior: calm ? 'auto' : 'smooth' }); });
    const row = h('div'); row.style.cssText = 'display:flex;gap:.6rem;justify-content:center;margin-top:1rem';
    row.append(h('button', 'g-btn', 'More', () => doc.querySelector('#accMore').click()), fit);
    const body = fill('body', mirror(doc.querySelector('#accTiles'), 'is-big', { after: () => card.remove() }), row);
  };
  fill('acts', round('dice', 'Surprise extra', () => S.accessories.wear(kind, Math.floor(Math.random() * 24)).catch(() => {})));
  fill('fixed', tabs(S.accessories.kinds.map(k => [k.kind, k.word]), kind, draw));
  draw(kind);
};

/* ---------- Ready ---------- */
const clip = id => { const b = doc.querySelector(`#pgAnim .anim[data-a="${id}"]`); if (b) b.click(); };
const myName = () => S.get().name || '';
function celebrate() {
  if (calm) return; const c = ['#9BE338', '#FFC833', '#EF5023', '#6C00FF', '#4FD8C4', '#FF8FC2', '#2F4BE0'];
  $('bits').innerHTML = Array.from({ length: 46 }, () => `<i style="left:${Math.random() * 100}%;background:${pick(c)};--t:${1.6 + Math.random() * 1.6}s;--d:${Math.random() * .5}s;--x:${Math.random() * 8 - 4}rem;--r:${Math.random() * 900 - 450}deg"></i>`).join('');
  setTimeout(() => { $('bits').innerHTML = ''; }, 4200);
}
SHOW.ready = function (quiet) {
  view = ''; document.body.dataset.gAccent = 'lime'; $('title').textContent = 'Ready';
  if (M.make() !== 'avatar') M.setMake('avatar');
  C.setCat('finish'); clip('Dance_Loop'); setTimeout(() => look(-.3), 40); if (quiet !== true) celebrate();
  const bar = h('div', 'mk-pillbar'); [['Dance', 'Dance_Loop'], ['Run', 'Sprint_Loop'], ['Jump', 'Jump'], ['Swim', 'Swim_Fwd_Loop'], ['Sit', 'Sitting_Idle_Loop']].forEach(([n, a], i) => { const b = h('button', '', n, () => { clip(a); bar.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); }); b.setAttribute('aria-pressed', !i); bar.appendChild(b); });
  fill('over', bar); fill('acts');
  const name = h('input', 'mk-name'); name.maxLength = 24; name.placeholder = 'Name'; name.setAttribute('aria-label', 'Name'); name.value = myName(); name.autocomplete = 'off';
  const main = h('button', 'g-btn g-btn--play', '', () => play(next, main)); const word = () => { main.innerHTML = icon('play') + 'Play as ' + esc(name.value.trim() || 'me'); }; word();
  name.addEventListener('input', () => { S.set({ name: name.value }); C.setCat('finish'); word(); });
  fill('fixed', name);
  const games = h('div', 'mk-play'); FIRST.forEach(([id, n]) => games.appendChild(h('button', 'mk-game', `<img src="/arcade/${id}/${id}-grug-arcade.jpg" alt=""><span>${esc(n)}</span>`, e => play(id, e.currentTarget))));
  const take = h('div', 'mk-take');
  take.append(h('button', 'mk-get', icon('person') + '<b>Roblox</b><small>Model, shirt and pants</small>', () => robloxView()), h('button', 'mk-get', icon('cube') + '<b>Minecraft</b><small>Skin PNG, free</small>', () => minecraftView()),
    h('div', 'mk-get is-wide is-soon', icon('controller') + '<span><b>CHROMA</b><small>Star in a game you make</small></span><em>Soon</em>'));
  fill('body', games, h('h2', 'mk-sub', 'Take it with you'), take);
  fill('foot', main);
};
// wearing something from Grug Gold without being a member: {top, bottom, right, left} that need it
function goldWorn() { if (member()) return []; const w = S.worn(); return [w.top, w.bottom, arms.right, arms.left].filter((v, i, a) => v && GOLD.has(v) && a.indexOf(v) === i); }
function goldGate() {
  const g = goldWorn(); if (!g.length) return false;
  const n = g.map(id => (items.find(i => i.id === id) || {}).name).join(' and ');
  const d = sheet(`<h2>${esc(n)} ${g.length > 1 ? 'come' : 'comes'} with Grug Gold</h2><p>$3 a month on Gumroad.</p>`), col = h('div', 'mk-col');
  const a = h('a', 'g-btn g-btn--primary g-btn--lg', icon('gem') + 'Grug Gold'); a.dataset.gAccent = 'purple'; a.href = '/gold/';
  col.append(a, h('button', 'g-btn g-btn--lg', 'Swap it', () => { d.close(); theme = 'All'; wearTab = GOLD.has(S.worn().bottom) && !GOLD.has(S.worn().top) ? 'bottom' : 'top'; go('clothes'); }));
  d.appendChild(col); return true;
}
async function play(slug, btn) {
  if (goldGate()) return; btn.disabled = true; btn.style.opacity = .6;
  try { if (M.make() !== 'avatar') M.setMake('avatar'); if (!myName()) await S.set({ name: 'My character' }); await S.saveAndPlay(); location.href = slug ? `/arcade/${slug}/` : '/arcade/'; }
  catch (e) { console.error(e); btn.disabled = false; btn.style.opacity = ''; GRUG.toast("Couldn't save here"); }
}
const backBtn = () => { const b = h('button', 'g-btn', icon('arrow_left') + 'Back', () => { tidy.splice(0).forEach(f => f()); SHOW.ready(true); }); return b; };
const getBtn = (ic, t, s, on) => h('button', 'mk-get', icon(ic) + `<b>${t}</b><small>${s}</small>`, on);

function robloxView() {
  view = 'roblox'; document.body.dataset.gAccent = 'orange'; $('title').textContent = 'Roblox'; $('body').scrollTop = 0;
  const p = S.status().pearls || {}, take = h('div', 'mk-take is-tall');
  const fee = member() ? `${p.exportFee} Pearls` : 'With Grug Gold';
  take.append(getBtn('person', 'Model', `.glb, rigged R6. ${fee}`, modelSheet), getBtn('shirt', 'Shirt', 'PNG, free', () => grab('#dlShirt')), getBtn('shirt', 'Pants', 'PNG, free', () => grab('#dlPants')), getBtn('smiley_face', 'Face', 'PNG, free', () => grab('#dlHead')));
  fill('fixed'); fill('body', take); fill('foot', backBtn(), playBtn());
}
const playBtn = () => { const b = h('button', 'g-btn g-btn--play', icon('play') + 'Play as ' + esc(myName() || 'me'), () => play(next, b)); return b; };
const grab = sel => { if (goldGate()) return; doc.querySelector(sel).click(); GRUG.toast('Saved'); };
function modelSheet() {
  if (goldGate()) return; const p = S.status().pearls || { balance: 0, exportFee: 25 };
  if (!p.paidForThisCharacter && p.balance < p.exportFee) {
    const d = sheet('<h2>Models come with Grug Gold</h2><p>$3 a month on Gumroad. The shirt, pants and face are free.</p>'), col = h('div', 'mk-col'), a = h('a', 'g-btn g-btn--primary g-btn--lg', icon('gem') + 'Grug Gold'); a.dataset.gAccent = 'purple'; a.href = '/gold/'; col.append(a, h('button', 'g-btn g-btn--lg', 'Not now', () => d.close())); d.appendChild(col); return;
  }
  const save = async d => { try { await S.downloadR6(null, { spendPearls: true, starterOutfit: true }); if (d) d.close(); GRUG.toast('Saved'); } catch (e) { console.error(e); GRUG.toast("Couldn't save the model"); } };
  if (p.paidForThisCharacter) return save();
  const d = sheet(`<h2>Use ${p.exportFee} Pearls?</h2><p>You have ${p.balance}.</p>`), col = h('div', 'mk-col'); col.append(h('button', 'g-btn g-btn--ink g-btn--lg', 'Get the model', () => save(d)), h('button', 'g-btn g-btn--lg', 'Not now', () => d.close())); d.appendChild(col);
}

/* ---------- Minecraft: the same character as a skin ----------
   The studio's skin engine makes the clothes on a plain head. paintHead() photographs the character's own head and hair
   from six sides (square on, no perspective) and shrinks them onto the skin: the face and hair on the head, the hair again
   on the hat layer so it stands out, and long hair down the back of the body. It runs inside the frame, with the studio's
   renderer. */
function paintHead() {
  const r = V3.r, gl = r.gl, N = 128, TAU = Math.PI / 2, out = {}, CH = window.CH, rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  if (viewC.width < N || viewC.height < N) { viewC.width = 512; viewC.height = 512; }
  const keep = [r.affine, r.snap, r.fog, r.wrap, r.spec, r.nstr, r.pose, r.outline.on]; r.affine = r.snap = r.fog = r.spec = r.nstr = 0; r.pose = null; r.outline.on = false;
  const g = window.__creator.hairGeo(CH.hair), hm = g && r.mesh(g), tint = rgb(CH.hairColor);
  const VIEW = { F: [0, 0], B: [Math.PI, 0], R: [TAU, 0], L: [-TAU, 0], U: [0, TAU] };
  function shot(v, hair, hw, hh, cy) {
    const P = new Float32Array(16); P[0] = 1 / hw; P[5] = 1 / hh; P[10] = -2 / 40; P[14] = -1; P[15] = 1;
    const mv = m4mul(m4T(0, 0, -20), m4mul(m4RX(VIEW[v][1]), m4mul(m4RY(VIEW[v][0]), m4T(0, -cy, 0))));
    gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, N, N); gl.viewport(0, 0, N, N); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    if (hair) { if (hm) { gl.colorMask(false, false, false, false); r.draw(r.body.head, V3.tex.head, mv, P, [1, 1, 1]); gl.colorMask(true, true, true, true);   // the head hides the inside of the hair
      r.wrap = .38; r.draw(hm, r.white, mv, P, tint, false); } } else { r.wrap = .6; r.draw(r.body.head, V3.tex.head, mv, P, [1, 1, 1]); }
    const c = document.createElement('canvas'); c.width = c.height = N; c.getContext('2d').drawImage(viewC, 0, viewC.height - N, N, N, 0, 0, N, N); gl.disable(gl.SCISSOR_TEST); return c;
  }
  const hs = { head: [.64, .63, 4.64], hair: [.72, .67, 4.68] };
  for (const v in VIEW) { const top = v === 'U'; out[v] = { head: shot(v, false, hs.head[0], top ? .64 : hs.head[1], hs.head[2]), hair: shot(v, true, hs.hair[0], top ? .72 : hs.hair[1], hs.hair[2]) }; }
  out.back = shot('B', true, .68, .9375, 3.0625);   // below the neck: twelve pixels of body
  if (hm) r.free(hm);
  [r.affine, r.snap, r.fog, r.wrap, r.spec, r.nstr, r.pose, r.outline.on] = keep;
  out.skin = document.querySelector('#skin').value; return out;
}
let head = null, patched = false;
// one photograph → w x h skin pixels; see-through stays see-through, and the rounded corners are filled from their neighbours
function shrink(c, w, hgt, bg) {
  const s = document.createElement('canvas'); s.width = w; s.height = hgt; const x = s.getContext('2d', { willReadFrequently: true });
  const src = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, d = x.createImageData(w, hgt), o = d.data, sx = c.width / w, sy = c.height / hgt;
  for (let j = 0; j < hgt; j++) for (let i = 0; i < w; i++) {
    let r = 0, g = 0, b = 0, a = 0, n = 0, dk = 999, dr = 0, dg = 0, db = 0, dn = 0;
    for (let v = Math.floor(j * sy); v < (j + 1) * sy; v++) for (let u = Math.floor(i * sx); u < (i + 1) * sx; u++) { const k = (v * c.width + u) * 4, al = src[k + 3] / 255; n++; a += al; r += src[k]; g += src[k + 1]; b += src[k + 2];
      const lum = src[k] + src[k + 1] + src[k + 2]; if (al > .9 && lum < 210) { dn++; dr += src[k]; dg += src[k + 1]; db += src[k + 2]; } }
    const k = (j * w + i) * 4; if (a / n < .5) continue;
    // the face's dark lines (eyes, mouth) would blur away at this size: a pixel that is a third ink is ink
    if (bg && dn / n > .3) { o[k] = dr / dn; o[k + 1] = dg / dn; o[k + 2] = db / dn; } else { o[k] = r / a; o[k + 1] = g / a; o[k + 2] = b / a; }
    o[k + 3] = 255;
  }
  for (let j = 0; j < hgt; j++) { const row = i => (j * w + i) * 4, reach = Math.ceil(w / 4);
    for (const [from, dir] of [[0, 1], [w - 1, -1]]) { let f = -1; for (let t = 0; t < reach; t++) if (o[row(from + dir * t) + 3]) { f = t; break; } if (f > 0) for (let t = 0; t < f; t++) for (let e = 0; e < 4; e++) o[row(from + dir * t) + e] = o[row(from + dir * f) + e]; } }
  x.putImageData(d, 0, 0); return s;
}
const FACE_AT = { U: [8, 0], R: [0, 8], F: [8, 8], L: [16, 8], B: [24, 8] };
function withHead(c) {
  if (!head || !c) return c; const k = c.width / 64, o = document.createElement('canvas'); o.width = o.height = c.width; const x = o.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0);
  for (const v in FACE_AT) { const [u, w] = FACE_AT[v]; x.fillStyle = head.skin; x.fillRect(u * k, w * k, 8 * k, 8 * k);
    const hair = shrink(head[v].hair, 8 * k, 8 * k);
    x.drawImage(shrink(head[v].head, 8 * k, 8 * k, true), u * k, w * k); x.drawImage(hair, u * k, w * k);
    x.clearRect((u + 32) * k, w * k, 8 * k, 8 * k); x.drawImage(hair, (u + 32) * k, w * k); }
  const back = shrink(head.back, 8 * k, 12 * k); x.drawImage(back, 32 * k, 20 * k); x.drawImage(back, 32 * k, 36 * k);
  return o;
}
let mcRes = 64;
async function minecraftView() {
  view = 'minecraft'; document.body.dataset.gAccent = 'green'; $('title').textContent = 'Minecraft'; $('body').scrollTop = 0;
  const bar = h('div', 'mk-pillbar'); [['Front', -.3], ['Side', -1.45], ['Back', Math.PI - .45]].forEach(([n, y]) => bar.appendChild(h('button', '', n, () => look(y)))); fill('over', bar);
  const take = h('div', 'mk-take is-tall'); take.append(getBtn('cube', 'Classic', '64 x 64, works everywhere', () => skin(64)), getBtn('cube', 'HD', '128 x 128, for Bedrock', () => skin(128)));
  const tour = h('a', 'mk-get', icon('globe') + '<b>Try it in a world</b><small>Walk around in your browser</small>'); tour.href = '/roblox-to-minecraft/convert/'; tour.style.cssText = 'margin-top:.7rem;text-decoration:none';
  fill('fixed'); fill('body', take, tour); fill('foot', backBtn(), playBtn());
  head = win.eval('(' + paintHead + ')()');
  const E = await M.minecraft();
  if (!patched) { patched = true; const own = E.skinCanvas.bind(E); E.skinCanvas = () => withHead(own()); }
  if (view !== 'minecraft') return;
  M.setMake('minecraft'); await M.setRes(mcRes); await M.push(); C.setCat('finish'); look(-.3); clip('Idle_Loop');
}
async function skin(res) {
  if (goldGate()) return; mcRes = res; M.setRes(res); await M.push(); const E = await M.minecraft(), c = E.skinCanvas();
  const b = await new Promise(r => c.toBlob(r, 'image/png')); GRUG.download((myName() || 'my-skin').replace(/[^\w -]+/g, '').trim().replace(/ +/g, '-').toLowerCase() + (res === 128 ? '-hd' : '') + '.png', b); GRUG.toast('Saved');
}

/* ---------- sheets ---------- */
function sheet(html) { const d = $('sheet'); d.innerHTML = html; if (!d.open) d.showModal(); return d; }
$('sheet').addEventListener('click', e => { if (e.target === $('sheet')) $('sheet').close(); });

/* ---------- go ---------- */
const go0 = go; go = function (id) { stopHair(); stopHair = () => {}; go0(id); };
drawSteps();
boot().then(() => { const want = location.hash.slice(1); go(STEPS.some(s => s.id === want) ? want : 'start'); document.body.dataset.up = '1'; }).catch(e => { console.error(e); $('wait').innerHTML = '<b>That didn\'t load</b><a class="g-btn g-btn--ink" href="/studio/">Try again</a>'; });
addEventListener('resize', () => low());
addEventListener('hashchange', () => { const w = location.hash.slice(1); if (S && w !== step && STEPS.some(s => s.id === w)) go(w); });
window.GrugMaker = { go: id => go(id), surprise, importUser, engine: () => win };
})();
