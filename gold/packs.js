/* Free with Grug Gold (December 2026, the owner's call): a Grug Gold member claims PER_MONTH (2) of our itch.io asset packs
   each calendar month and downloads them straight from the site (/static/gold-packs/<slug>.zip). The list is
   gold/packs.json; only packs whose file is there ("file": true) are offered, and with none the section stays hidden.
   Membership is the Pearls wallet's Gumroad check (GrugPearls.isMember()). Claims are kept in this browser, in the same
   wallet (localStorage 'grug.pearls.v1' → goldPacks: { month: 'YYYY-MM', ids: [...this month], all: [...ever] }); every other
   field of the wallet is left as it is. A claimed pack can be downloaded again any time. The owner accepts that the files
   are plain static files that anyone could fetch: they hold no personal data. */
(() => {
'use strict';
const KEY = 'grug.pearls.v1';
const sec = document.getElementById('packs'); if (!sec) return;
const month = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); };
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null') || {}; } catch (e) { return {}; } };
const claims = () => { const g = read().goldPacks || {}; return { month: g.month === month() ? g.month : month(), ids: g.month === month() ? (g.ids || []) : [], all: g.all || [] }; };
const save = c => { const w = read(); w.goldPacks = c; try { localStorage.setItem(KEY, JSON.stringify(w)); } catch (e) {} };
const member = () => !!(window.GrugPearls && GrugPearls.isMember());
let PACKS = [], PER = 2;

function download(p){ const a = document.createElement('a'); a.href = '/static/gold-packs/' + encodeURIComponent(p.slug) + '.zip'; a.download = p.slug + '.zip'; document.body.appendChild(a); a.click(); a.remove(); }
function draw(){
  const c = claims(), m = member(), left = Math.max(0, PER - c.ids.length);
  sec.querySelector('[data-left]').textContent = m ? (left ? left + ' left this month' : 'All claimed this month') : PER + ' every month';
  sec.querySelector('.s-packs').innerHTML = PACKS.map(p => {
    const mine = c.all.includes(p.slug);
    const btn = !m ? '<a class="g-btn g-btn--sm" href="#key"><i data-g-icon="gem"></i>Join Gold</a>'
      : mine ? `<button class="g-btn g-btn--sm g-btn--primary" data-dl="${esc(p.slug)}"><i data-g-icon="arrow_down_to_bracket"></i>Download</button>`
      : left ? `<button class="g-btn g-btn--sm g-btn--ink" data-claim="${esc(p.slug)}"><i data-g-icon="gift"></i>Claim free</button>`
      : '<span class="g-small">Next month</span>';
    return `<div class="g-item"><div class="g-sticker g-sticker--fun" data-g-accent="lime"><span>Free</span><b>with Gold</b></div><div class="g-cover"><img class="s-art" src="${esc(p.cover)}" alt="${esc(p.title)}" loading="lazy"></div>` +
      `<p class="g-title"><b>${esc(p.title)}</b></p><div class="s-row">${btn}</div></div>`;
  }).join('');
  if (window.GRUG) GRUG.hydrate(sec);
}
sec.addEventListener('click', e => {
  const d = e.target.closest('[data-dl]'), k = e.target.closest('[data-claim]');
  if (d) { const p = PACKS.find(x => x.slug === d.dataset.dl); if (p) download(p); return; }
  if (!k || !member()) return;
  const c = claims(), p = PACKS.find(x => x.slug === k.dataset.claim);
  if (!p || c.ids.length >= PER || c.all.includes(p.slug)) return draw();
  c.ids.push(p.slug); c.all.push(p.slug); save(c); draw(); download(p);
  if (window.GRUG) GRUG.toast('Claimed');
});
fetch('/gold/packs.json').then(r => r.json()).then(j => {
  PER = j.perMonth || 2; PACKS = (j.packs || []).filter(p => p.file);
  if (!PACKS.length) return;   // no files yet: nothing to offer
  sec.hidden = false; const row = document.getElementById('packsRow'); if (row) row.hidden = false; draw();
  addEventListener('grug:pearls', draw); addEventListener('storage', draw); addEventListener('focus', draw);
}).catch(() => {});
})();
