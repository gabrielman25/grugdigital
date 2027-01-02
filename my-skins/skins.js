/* /my-skins/: see the note in index.html. Skins, the picture and the daily skin all come through GrugExt (static/grug/ext.js). */
import { mount } from './today/today.js';
import { render, body } from '/skins/experimental/heads/render3d.js';
const $ = q => document.querySelector(q), X = window.GrugExt, CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const feel = k => window.GrugPhone && window.GrugPhone.feel && window.GrugPhone.feel(k), esc = s => { const b = document.createElement('b'); b.textContent = s; return b.innerHTML; };
if (document.readyState === 'loading') await new Promise(ok => document.addEventListener('DOMContentLoaded', ok, { once: true }));

/* ---------- who ---------- */
async function me(change) {
  const m = await X.me().catch(() => null), has = !!m && change !== true; $('#you').classList.toggle('has', has);
  $('#face').innerHTML = GRUG.icon('person'); if (m) { const i = new Image(); i.alt = ''; i.src = m.head; $('#face').append(i); }
  $('#name').textContent = m ? m.display || m.name : 'You'; $('#form').hidden = has; $('#change').hidden = !has; $('#bad').hidden = true;
}
$('#change').onclick = async () => { await me(true); $('#form').u.focus(); };
$('#form').onsubmit = async e => {
  e.preventDefault(); const f = e.target, b = f.querySelector('button'); b.disabled = true; const r = await X.name(f.u.value.trim()).catch(() => ({ error: 'roblox' })); b.disabled = false;
  if (r.error) { $('#bad').textContent = r.error === 'name' ? 'Check the name' : r.error === 'notfound' ? 'Player not found' : 'Roblox is busy'; $('#bad').hidden = false; return; }
  feel('double'); await me(); if (!CALM) $('#face').animate([{ transform: 'scale(.5)' }, { transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.34,1.56,.64,1)' });
};

/* ---------- the skins ---------- */
const TABS = { all: 'All', daily: 'Daily', outfit: 'Outfits', shirt: 'Shirts', pants: 'Pants' }, ACCENTS = ['yellow', 'teal', 'pink', 'lime', 'orange', 'blue', 'purple'];
const WORD = { daily: 'Daily skin', outfit: 'Outfit', shirt: 'Shirt', tshirt: 'T-shirt', pants: 'Pants' };
const inTab = (s, t) => t === 'all' || (s.kind === 'tshirt' ? 'shirt' : s.kind) === t, day = n => new Date(n).toLocaleDateString(undefined, { month: 'long', day: 'numeric' });
let list = [], tab = 'all', gone = new Map(), pictures = new Map(), waiting = [], drawing = false;
/* a skin standing up in 3D: drawn when it comes into view, one at a time, then kept */
const seen = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { seen.unobserve(e.target); waiting.push(e.target); next(); } }), { rootMargin: '300px' });
function paint(s) { const id = s.key + s.at; let c = pictures.get(id); if (!c) { c = document.createElement('canvas'); c.width = c.height = 420; c.url = s.x16; pictures.set(id, c); seen.observe(c); } return c; }
async function next() {
  if (drawing || !waiting.length) return; drawing = true; const c = waiting.shift();
  try {
    const i = new Image(); i.src = c.url; await i.decode(); const w = i.width, f = document.createElement('canvas'); f.width = f.height = w; const g = f.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0);
    const a = g.getImageData(0, 0, w, w).data, k = w / 64, no = (u, v) => !a[(v * k * w + u * k) * 4 + 3]; render(c, body(a, k, no(50, 16) && no(54, 24)), { yaw: -.42, pitch: .12, at: [0, -8, 0], zoom: .375, dist: 90, size: c.width });   // two places only wide arms have
    if (!CALM) c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260 });
  } catch (e) { console.warn(e); }
  drawing = false; setTimeout(next, 0);
}
const accent = s => { if (s.kind === 'daily') { const d = GrugDays.find(d => d.name === s.name); if (d) return d.accent; } let h = 0; for (const c of s.key) h = h * 31 + c.charCodeAt(0) >>> 0; return ACCENTS[h % ACCENTS.length]; };
function card(s) {
  const d = document.createElement('article'); d.className = 'one' + (gone.has(s.key) ? ' gone' : ''); d.dataset.gAccent = accent(s); d.dataset.key = s.key;
  const p = document.createElement('button'); p.type = 'button'; p.className = 'pic'; p.dataset.haptic = 'tap'; p.setAttribute('aria-label', s.name);
  if (gone.has(s.key)) { p.disabled = true; const b = document.createElement('button'); b.type = 'button'; b.className = 'g-btn'; b.dataset.haptic = 'tap'; b.innerHTML = GRUG.icon('arrow_uturn_up_left') + 'Bring it back'; b.onclick = async () => { await X.restore(gone.get(s.key)); gone.delete(s.key); load(); }; d.append(p, b); }
  else {
    p.innerHTML = '<span class="g-pattern" data-g-pattern="' + (s.kind === 'daily' ? (GrugDays.find(d => d.name === s.name) || {}).pattern || 'mosaic' : 'mosaic') + '"></span>'; p.append(paint(s)); p.onclick = () => open(s);
    const b = document.createElement('button'); b.type = 'button'; b.className = 'g-btn bin'; b.dataset.haptic = 'leave'; b.title = 'Trash it'; b.setAttribute('aria-label', 'Trash ' + s.name); b.innerHTML = GRUG.icon('trash_can');
    b.onclick = async () => { const c = p.querySelector('canvas'); if (!CALM) await c.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(1.06)', offset: .25 }, { transform: 'translateY(40%) scale(.1) rotate(-14deg)', opacity: 0 }], { duration: 420, easing: 'cubic-bezier(.5,0,.8,.5)' }).finished.catch(() => {}); gone.set(s.key, { ...s }); await X.remove(s.key); load(); };
    d.append(p, b);
  }
  d.insertAdjacentHTML('beforeend', '<b>' + esc(s.name) + '</b><small>' + esc(s.user ? '@' + s.user : WORD[s.kind] || 'Skin') + ' · ' + day(s.at) + '</small>');
  return d;
}
function draw() {
  const live = list.filter(s => !gone.has(s.key)), all = [...list, ...[...gone.values()].filter(g => !list.some(s => s.key === g.key))].sort((a, b) => b.at - a.at), now = all.filter(s => inTab(s, tab));
  $('#tabs').hidden = !all.length;
  $('#tabs').replaceChildren(...Object.keys(TABS).filter(t => t === 'all' || t === tab || live.some(s => inTab(s, t))).map(t => { const b = document.createElement('button'); b.type = 'button'; b.dataset.haptic = 'tick'; b.setAttribute('aria-pressed', String(t === tab)); b.textContent = TABS[t] + ' ' + live.filter(s => inTab(s, t)).length; b.onclick = () => { tab = t; draw(); }; return b; }));
  $('#all').replaceChildren(...now.map(card), ...(now.length ? [] : Array.from({ length: innerWidth > 820 ? 5 : 2 }, () => { const a = document.createElement('a'); a.className = 'slot'; a.href = '/skins/'; a.setAttribute('aria-label', 'Make a skin'); a.innerHTML = GRUG.icon('shirt'); return a; })));
}
async function load() { list = await X.skins().catch(() => []); for (const k of [...gone.keys()]) if (list.some(s => s.key === k)) gone.delete(k); draw(); }

/* ---------- one skin, in the converter's own page: turn it, change its head, download it, take it to the catalog ---------- */
const sheet = $('#sheet'), frame = sheet.querySelector('iframe'); let showing = null, last = '';
function open(s) { showing = { name: s.name, sub: s.kind === 'daily' ? 'Daily skin' : s.user ? '@' + s.user : WORD[s.kind], user: s.user, kind: s.kind, ids: s.ids, x8: s.x8, x16: s.x16 }; last = s.key; frame.src = '/skins/ext/?saved=1&k=' + encodeURIComponent(s.key); document.documentElement.classList.contains('pa') ? sheet.show() : sheet.showModal(); }   // on a phone it stands between the app's own bars, which stay in use
sheet.querySelector('button').onclick = () => sheet.close(); sheet.onclick = e => { if (e.target === sheet) sheet.close(); }; sheet.onclose = () => { frame.src = 'about:blank'; };
frame.onload = () => { if (showing && frame.contentWindow.location.href !== 'about:blank') frame.contentWindow.postMessage({ type: 'grug-ext', v: 3, show: showing }, location.origin); };
addEventListener('message', async e => {
  if (e.source !== frame.contentWindow || e.origin !== location.origin || !e.data) return;
  if (e.data.type === 'grug-made') last = await X.keep(e.data.made, e.data.made && e.data.made.edit ? last : '').catch(() => last);
  if (e.data.type === 'grug-dl') { const a = document.createElement('a'); a.href = e.data.url; a.download = e.data.name; document.body.append(a); a.click(); a.remove(); }
});

X.on(what => { if (what === 'skins') load(); if (what === 'me') me(); });
me(); load();
mount($('#today'), { open: async s => { const all = await X.skins(); open(all.find(x => x.key === s.key) || s); } });
