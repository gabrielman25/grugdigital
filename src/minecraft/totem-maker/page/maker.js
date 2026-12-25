// The totem maker, on one still screen: the totem chat's own maker (bench.js), with Pack Shack's bar and My pack in place of its download.
/* What is kept in localStorage 'grug.packshack.totem.v1': { s: the totem (items.js), name: what somebody called it, linked: it is the one in the pack, file: a skin they picked, thin: arms they changed on their own character }.
   A picked card leaves { start: id } there (static/pack-shack/catalog.js). 'grug.myskin.v1', the visitor's character from the skin converter, is only read */
import { pool } from './pool.js'; import { maker } from './bench.js'; import { Viewer } from './viewer.js'; import { KEY, SAMPLES, clean, nameOf, ready, settle, toMake } from './items.js'; import { read as follow, link } from './links.js'; import { MINE, asSkin, decode, encode, kept } from './skins.js'; import { title } from './names.js'; import { el, icon, hydrate } from './bits.js';
const PACK = window.PackShack, STORE = 'grug.packshack.totem.v1', bench = document.getElementById('bench'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, NAMES = { ash: 'Ash', bea: 'Bea', cy: 'Cy', dee: 'Dee', eli: 'Eli', fay: 'Fay', gus: 'Gus', ida: 'Ida', 'outfit-0': 'Kai', 'outfit-1': 'Lou', 'outfit-2': 'Max', 'outfit-3': 'Nia', 'outfit-4': 'Oz', 'outfit-5': 'Pip', 'outfit-6': 'Rae', 'outfit-7': 'Sol' };
const root = el('div', { class: 'tt' }); root.innerHTML = `
<div class="tt-stage" data-stage><canvas class="tt-gl" data-gl role="img" aria-label="Your totem in 3D. Drag to turn it."></canvas><canvas class="tt-slotpic tt-corner" data-slot width="96" height="96" aria-hidden="true"></canvas>
  <div class="tt-tools"><button type="button" class="tt-ic" data-spin data-i="rotate" aria-label="Turn slowly" title="Turn slowly"></button><button type="button" class="tt-ic" data-left data-i="arrows_clockwise" aria-label="Other hand" title="Other hand" aria-pressed="false"></button><button type="button" class="tt-ic" data-walk data-i="footsteps" aria-label="Walk" title="Walk" aria-pressed="false"></button></div>
  <div class="tt-low"><div class="tt-views" data-views role="group" aria-label="Look at it"></div><button type="button" class="g-btn g-btn--primary tt-save" data-save data-i="shield"><span>Save me</span></button></div><i class="tt-busy"></i></div>
<div class="tt-side"><div class="tt-tabs" data-tabs role="tablist"></div><div class="tt-head" data-head></div><div class="tt-body" data-body></div><div class="tt-dots" data-dots></div>
  <div class="tt-foot"><button type="button" class="tt-ic" data-undo data-i="arrow_uturn_up_left" aria-label="Undo" title="Undo"></button><button type="button" class="tt-ic tt-redo" data-redo data-i="arrow_uturn_up_left" aria-label="Redo" title="Redo"></button><button type="button" class="g-btn g-btn--primary tt-random" data-random data-i="dice"><span>Random</span></button><div class="tt-seg tt-size" role="group" aria-label="Pixels"><button type="button" data-size="8">x8</button><button type="button" data-size="16">x16</button></div></div></div>
<div class="tt-bar" data-bar></div>
<input type="file" accept="image/png" hidden data-file aria-label="A skin, as a PNG">`; hydrate(root); const q = s => root.querySelector(s);

/* ---- helpers off the page's thread ---- */
const P = pool(() => new Worker('/static/pack-shack/totem/worker.js'), Math.min(4, Math.max(2, (navigator.hardwareConcurrency || 4) - 1)));
let V = null; try { V = new Viewer(q('[data-gl]'), calm); } catch { /* no WebGL2: still pictures */ }

/* ---- the characters ---- */
const skins = new Map(), stamps = {}, pngs = new Map(), people = [], T = { name: '', linked: false, was: null, file: null, thin: null }; let S = null, M = null;
const put = (key, s) => { skins.set(key, s); stamps[key] = (stamps[key] || 0) + 1; pngs.delete(key); return P.tell({ job: 'skin', key, skin: s }); }, png = key => { if (!pngs.has(key)) pngs.set(key, encode(skins.get(key))); return pngs.get(key); };
const own = () => skins.has('me') ? 'me' : skins.has('file') ? 'file' : '', line = () => { people.length = 0; for (const [k, n] of [['me', 'You'], ['file', 'Your skin']]) if (skins.has(k)) people.push({ key: k, name: n, own: true }); people.push(...SAMPLES.map(k => ({ key: k, name: NAMES[k], own: false }))); }, there = s => skins.has(s.who) ? s : { ...s, who: own() || SAMPLES[0] };
let seenMe = ''; async function lookFor() { const o = read(MINE), k = o && kept(o) ? o.png + o.slim : ''; if (k === seenMe) return false; seenMe = k; const s = k && decode(o); if (!s) return false; if (typeof T.thin === 'boolean') s.slim = T.thin; await put('me', s); line(); return true; }

/* ---- kept in this browser ---- */
const keep = () => { try { localStorage.setItem(STORE, JSON.stringify({ s: S, name: T.name, linked: T.linked, ...(T.file ? { file: T.file } : {}), ...(typeof T.thin === 'boolean' ? { thin: T.thin } : {}) })); } catch { /* no room, or not allowed: the page works on without it */ } };
const held = () => clean(PACK.items()[KEY]), called = () => T.name || title(S);
/* is the one in the pack the one on show? The converter writes its character's picture in its own way, so the pictures are compared by what is on them */
let last = ['', '']; const looks = s => s ? s.S + ':' + s.slim + ':' + s.px.reduce((h, v) => Math.imul(h ^ v, 16777619) >>> 0, 2166136261) : '', heldLooks = i => { const k = i.skin ? i.skin.png + i.skin.slim : ''; if (last[0] !== k) last = [k, looks(k && decode(i.skin))]; return last[1]; };
const mineLooks = { k: '', v: '' }, nowLooks = () => { const k = S.who + stamps[S.who]; if (mineLooks.k !== k) { mineLooks.k = k; mineLooks.v = looks(skins.get(S.who)); } return mineLooks.v; }, text = p => { const { who, ...o } = settle(p); return JSON.stringify(o); };
const same = () => { const h = held(); return !!h && T.linked && text(h.params) === text(S) && nameOf(h) === called() && (h.skin ? own1(S.who) && heldLooks(h) === nowLooks() : h.params.who === S.who); }, own1 = k => k === 'me' || k === 'file';

/* ---- My pack: the game has one totem, so a pack holds one ---- */
function item() { return { t: 'totem', name: called(), params: S, ...(own1(S.who) ? { skin: png(S.who), mine: S.who === 'me' } : {}) }; }
async function save() { const old = PACK.items()[KEY]; T.was = old && !T.linked ? old : null; const i = item(), mark = JSON.stringify([i.name, i.params]); T.linked = true; PACK.put({ [KEY]: i }, '' /* the bar says it */); keep(); bar();
  const shown = q('.tt-corner'); if (shown._of === JSON.stringify([S, stamps[S.who]])) return PACK.picture(KEY, shown.toDataURL('image/png'));   // it is drawn already: whoever leaves at once has it too
  try { const r = await P.ask({ job: 'picture', view: 'slot', who: i.params.who, o: toMake(i.params), w: 96, h: 96, small: false }, { rank: 1 }), c = el('canvas', { width: 96, height: 96 }); c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(r.px.buffer), 96, 96), 0, 0); const n = PACK.items()[KEY]; if (n && JSON.stringify([n.name, n.params]) === mark) PACK.picture(KEY, c.toDataURL('image/png')); } catch { /* the row shows its icon */ } }
function back() { const w = T.was; if (!w) return; T.was = null; PACK.put({ [KEY]: w }, ''); T.linked = false; keep(); bar(); }
/* "Add more to your pack": the page's own picture cards, over the bar */
function more(b) {
  const old = q('.tt-more'); if (old) return old.shut(); const cards = document.querySelector('.ps-more .ps-small'); if (!cards) return;
  const box = el('div', { class: 'tt-more', role: 'dialog', 'aria-label': 'Add more to your pack' }), away = e => { if (!box.contains(e.target) && !e.target.closest('[data-more]')) box.shut(); }; box.append(...[...cards.children].map(c => { const k = c.cloneNode(true); k.querySelectorAll('img').forEach(i => i.removeAttribute('loading')); return k; }));
  box.shut = () => { box.remove(); document.removeEventListener('pointerdown', away, true); const m = q('[data-more]'); m.setAttribute('aria-expanded', 'false'); m.focus({ preventScroll: true }); };
  box.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); box.shut(); } }); root.append(box); b.setAttribute('aria-expanded', 'true'); document.addEventListener('pointerdown', away, true); box.querySelector('a')?.focus({ preventScroll: true });
}
const btn = (cls, i, words, act, at = {}) => { const b = el('button', { type: 'button', class: cls, ...at }); b.innerHTML = icon(i); const s = el('span'); s.append(...[words].flat()); b.append(s); b.onclick = () => act(b); return b; }, long = t => el('span', { class: 'tt-long' }, t);
const nameBox = el('input', { class: 'g-input tt-name', 'aria-label': 'Name', title: 'Name', maxlength: 40, autocomplete: 'off', spellcheck: 'false' }); nameBox.addEventListener('keydown', e => { if (e.key === 'Enter') nameBox.blur(); }); nameBox.addEventListener('change', () => { const v = nameBox.value.trim(); T.name = v && v !== title(S) ? v : ''; keep(); bar(); });
const note = el('p', { class: 'tt-note' }), go = el('span', { class: 'tt-go' });
q('[data-bar]').append(btn('g-btn tt-back', 'arrow_left', 'Pick another', () => document.querySelector('[data-again-pick]')?.click(), { 'aria-label': 'Pick another', title: 'Pick another' }), nameBox, note, btn('g-btn tt-add', 'plus', ['Add more', long(' to your pack')], more, { 'data-more': true, 'aria-haspopup': 'dialog', 'aria-expanded': 'false' }), go);
let shown = ''; function bar() {
  if (!S) return; const h = held(); if (!h) { T.linked = false; T.was = null; } if (document.activeElement !== nameBox) nameBox.value = called(); const is = same(), another = h && !T.linked;
  const main = is ? ['checkmark', 'In my pack', () => PACK.open()] : T.linked ? ['checkmark', 'Save changes', save] : another ? ['arrows_clockwise', 'Replace it', save] : ['backpack', 'Add to my pack', save], say = another ? ['A pack holds one totem. Yours has ', nameOf(h)] : T.was && is ? ['It took the place of ', nameOf(clean(T.was) || { name: 'the other one' })] : null, k = JSON.stringify([main.slice(0, 2), say]);
  if (k === shown) return; shown = k; note.textContent = ''; if (say) { note.append(say[0], el('b', {}, say[1]), '. '); if (T.was && is) { const b = el('button', { type: 'button' }, 'Put it back'); b.onclick = back; note.append(b); } }
  const had = go.contains(document.activeElement); go.replaceChildren(btn('g-btn g-btn--ink tt-get', main[0], main[1], main[2])); if (had) go.firstChild.focus({ preventScroll: true });
}

/* ---- a skin from a file: read here, and it never leaves the browser ---- */
const picker = q('[data-file]'), trouble = t => { const at = q('[data-id=load]') || q('[data-tab=who]'); window.GRUG.said ? window.GRUG.said(t, { bad: 1, at }) : PACK.say(t); };
picker.onchange = async () => { const f = picker.files[0]; picker.value = ''; if (!f) return; try { if (f.size > 3e6) throw new Error('size'); const i = await createImageBitmap(f), w = i.width, h = i.height; if (w > 1024 || h > 1024) throw new Error('size'); const c = el('canvas', { width: w, height: h }), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0); await put('file', asSkin(w, h, g.getImageData(0, 0, w, h).data)); T.file = png('file'); line(); M.who('file'); } catch (e) { trouble(e.message === 'size' || e.message === 'empty' ? 'That isn’t a skin. A skin is 64 by 64 or 128 by 128.' : 'That file can’t be read. Try a PNG.'); } };

/* ---- start ---- */
/* #totem: the one in the pack, from My pack's pencil. #idol-1-totem and the like: a link to one exact totem (links.js) */
async function open(i) { let p = i.params; if (i.skin && !(p.who === 'me' && skins.has('me'))) { const s = decode(i.skin); if (s) { await put('file', s); T.file = png('file'); line(); p = { ...p, who: 'file' }; } } T.name = i.name && i.name !== title(p) ? i.name : ''; T.linked = true; T.was = null; S = there(settle(p)); }
async function hash() { const h = location.hash.slice(1); if (!h) return false; history.replaceState(null, '', location.pathname + location.search); if (h === KEY) { const i = held(); if (!i) return false; await open(i); return true; } const d = follow(h, own()); if (!d) return false; S = there(settle(d)); T.name = ''; T.linked = false; T.was = null; return true; }
(async () => {
  const { people: L } = await P.ask({ job: 'people' }); for (const k in L) { skins.set(k, L[k]); stamps[k] = 1; }
  const o = read(STORE) || {}; if (typeof o.thin === 'boolean') T.thin = o.thin; const f = kept(o.file) && decode(o.file); if (f) { await put('file', f); T.file = o.file; } await lookFor(); line();
  if (!await hash()) { const d = typeof o.start === 'string' && ready(o.start); if (d) S = { ...settle(d), who: own() || d.who }; else if (o.s) { S = there(settle(o.s)); T.name = typeof o.name === 'string' ? o.name.slice(0, 40) : ''; T.linked = !!o.linked; } else if (held()) await open(held()); else S = settle({ who: own() || SAMPLES[0], style: 'plain', set: { pose: 'stand' } }); }
  bench.replaceChildren(root);
  M = maker({ root, ask: P.ask, drop: P.drop, viewer: V, calm, people: () => people, skin: k => skins.get(k), stamp: k => stamps[k], loadSkin: () => picker.click(), anew: () => { T.name = ''; }, store: s => { S = s; keep(); bar(); }, arms: async (k, slim) => { await put(k, { ...skins.get(k), slim }); if (k === 'file') T.file = png('file'); else T.thin = slim; keep(); M.again(); bar(); } });
  M.open(S); S = M.state; keep(); bar(); let t0 = performance.now(); const frame = t => { if (root.isConnected) M.tick(Math.min(100, t - t0)); t0 = t; requestAnimationFrame(frame); }; requestAnimationFrame(frame);
  addEventListener('hashchange', async () => { if (await hash()) { M.open(S); S = M.state; keep(); bar(); PACK.close(); } }); PACK.change = bar; addEventListener('pageshow', async e => { if (e.persisted && await lookFor()) M.again(); }); addEventListener('storage', async () => { if (await lookFor()) M.again(); });
  window.PackShackMaker = { M, P, V, T, skins, people, held, link: () => link(S), get S() { return S; } };   // for tests
})().catch(() => { bench.innerHTML = '<p class="ps-notice">This didn’t load. Reload the page.</p>'; });
