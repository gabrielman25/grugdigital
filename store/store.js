/* The store: every tool, a search that forgives, and a look at each one before it opens. The list and the search: /static/grug/store.mjs.
   /store/ the rows   /store/#q=gold+chain a search   /store/#all=roblox a group   A tool opens its own page, /store/cars/ (src/phone/tools.py) */
import { tools, find, GROUPS, FEATURED } from '/static/grug/store.mjs';
import APPS from '/static/grug/store/apps.mjs';
const $ = document.getElementById('store'), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, icon = n => `<i data-g-icon="${n}"></i>`, dress = n => window.GRUG?.hydrate?.(n);
while (!window.GRUG_MENU) await new Promise(r => setTimeout(r, 40));
const all = tools(GRUG_MENU.sections), by = Object.fromEntries(all.map(t => [t.id, t]));
const pages = new Set(APPS.map(a => a.id)), to = t => pages.has(t.id) ? `/store/${t.id}/` : t.href;   // a tool without a page yet opens itself
const inGroup = g => all.filter(t => g === 'experimental' ? t.experimental : !t.experimental && (t.group === g || t.group2 === g));
const pic = (t, eager) => `<img src="${esc(t.pic)}" alt="" ${eager ? '' : 'loading="lazy"'} decoding="async"${t.pos ? ` style="object-position:${t.pos}"` : ''}>`;
const row = t => `<div class="st-item"><a class="st-look" href="${esc(to(t))}">${pic(t)}<span><b>${esc(t.name)}</b><small>${esc(t.line)}</small>${t.experimental ? '<em>Experimental</em>' : ''}</span></a><a class="st-open" href="${esc(to(t))}" aria-label="${pages.has(t.id) ? "Get" : "Open"} ${esc(t.name)}">${pages.has(t.id) ? "Get" : "Open"}</a></div>`;

$.innerHTML = `
<div class="st-find"><label>${icon('magnifying_glass')}<input type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="What do you want to make?" aria-label="Search the store"></label><button type="button" aria-label="Clear" hidden>${icon('cross')}</button></div>
<div class="st-front">
  <div class="st-chips" role="group" aria-label="Kinds">${Object.keys(GROUPS).filter(g => inGroup(g).length).map(g => `<button type="button" data-g="${g}">${GROUPS[g][0]}</button>`).join('')}</div>
  <div class="st-big">${FEATURED.map(id => by[id]).filter(Boolean).map((t, i) => `<a href="${esc(to(t))}" data-g-accent="${GROUPS[t.group][1]}">${pic(t, i < 2)}<span><b>${esc(t.name)}</b><small>${esc(t.line)}</small></span></a>`).join('')}</div>
  ${Object.keys(GROUPS).map(g => { const l = inGroup(g); return l.length ? `<section><h2>${GROUPS[g][0]}${l.length > 3 ? `<button type="button" data-g="${g}">All ${l.length}</button>` : ''}</h2><div class="st-row${l.length < 4 ? ' is-few' : ''}${g === 'experimental' ? ' is-exp' : ''}">${l.map(row).join('')}</div></section>` : ''; }).join('')}
  <p class="st-small">Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft. Not sponsored or endorsed by Roblox Corporation.</p>
</div>
<div class="st-hits" role="region" aria-live="polite" aria-label="Results" hidden></div>`;
dress($);
const [box, front, hits] = ['.st-find', '.st-front', '.st-hits'].map(q => $.querySelector(q)), input = box.querySelector('input'), clear = box.querySelector('button');

/* ---------- searching ---------- */
let group = '';
function search() {
  const q = input.value.trim(); clear.hidden = !q && !group;
  if (!q && !group) { hits.hidden = true; front.hidden = false; return; }
  const l = group ? inGroup(group) : find(q, all).map(o => o.t);
  hits.innerHTML = group ? `<h2>${GROUPS[group][0]}</h2>${l.map(row).join('')}`
    : l.length ? l.slice(0, 24).map(row).join('')
      : `<div class="st-none"><b>Nothing by that name yet</b><button type="button" class="st-ask">Ask Megan</button></div><h2>Try one of these</h2>${FEATURED.map(id => by[id]).filter(Boolean).map(row).join('')}`;
  hits.hidden = false; front.hidden = true;
  if (!l.length) hits.querySelector('.st-ask').onclick = () => window.GrugPhone?.ask?.(q);
}
const keep = () => { const q = input.value.trim(); history.replaceState(history.state, '', q ? '#q=' + encodeURIComponent(q).replace(/%20/g, '+') : group ? '#all=' + group : location.pathname); };
input.addEventListener('input', () => { group = ''; search(); scrollTo(0, 0); });
input.addEventListener('change', keep);
input.addEventListener('keydown', e => { if (e.key === 'Enter') input.blur(); });
clear.addEventListener('click', () => { const typed = !!input.value; input.value = ''; group = ''; search(); keep(); if (typed) input.focus(); });
$.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b && b.tagName === 'BUTTON') { keep(); go('#all=' + b.dataset.g); scrollTo(0, 0); } });
$.addEventListener('click', e => { if (e.target.closest('.st-item,.st-big')) keep(); }, true);   // Back finds the same search again

function route() {
  const h = decodeURIComponent(location.hash.slice(1).replace(/\+/g, ' '));
  if (by[h]) return location.replace(to(by[h]));
  const q = /^q=(.*)/.exec(h)?.[1] || '', g = /^all=(\w+)/.exec(h)?.[1] || '';
  if (q !== input.value.trim() || g !== group) { input.value = q; group = GROUPS[g] ? g : ''; search(); }
}
addEventListener('hashchange', route); addEventListener('popstate', route); route();
// inside the app each step is one of its own (GRUG_STEP in phone-app.js): Back walks them, and where the page stood comes back
const here = u => { try { return history.replaceState(history.state, '', u); } catch {} };
const go = h => window.GrugPhone?.go ? GrugPhone.go(location.pathname + h) : (location.hash = h);
window.GRUG_STEP = (url, y) => {
  if (url !== location.href) here(url);
  route(); scrollTo(0, y || 0);
};
$.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a) { e.preventDefault(); go(a.getAttribute('href')); } });
