/* What there is to buy, for every page: one list, static/grug/offers.json, read from polysw.itch.io (the owner's store).
   <div data-offers="roblox" data-n="3"></div>   fills itself with that many cards. The word is who it is for: roblox (making a Roblox game), wear (making
   clothes and accessories), engine (Unity, Godot and others), minecraft, print. "auto" is what this visitor picked on the home page or the Tools
   page (GrugOffers.making()), or data-or when nothing was picked. data-skip="slug slug" leaves some out. data-small makes the low cards, a picture beside the words.
   Rules (the owner's): only what is on the store, no price that wasn't read there, no urgency, no invented numbers. The button opens the itch.io page.
   Pictures: every pack has a still copy of its cover on this site (static/grug/packs/<slug>.webp, `pic`; src/itch/covers.py makes them), so a card never waits
   for itch.io. `itch` is the cover itch.io had when it was copied: when the owner changes a cover there, the live list says so and the new one is shown, with our
   copy behind it. On a computer a moving cover takes the still one's place once it has loaded. A picture that fails anyway becomes the pack's name (broken()).
   window.GrugOffers: ready (a promise), all, pick(who, n, skip), price(item), card(item, small), fill(box), making(), choose(who), live(feed) */
(function () {
  'use strict';
  if (window.GrugOffers) return;
  var KEY = 'grug.making.v1', WHO = ['roblox', 'wear', 'engine', 'minecraft', 'print'], data = { items: [], store: 'https://polysw.itch.io/' };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var money = function (n) { return '$' + (n % 1 ? n.toFixed(2) : n); };
  var TINT = { characters: 'yellow', accessories: 'pink', pets: 'teal', kits: 'orange', textures: 'blue', license: 'blue', apps: 'pink', craft: 'lime' };
  var api = window.GrugOffers = {
    all: [],
    /* { now, was, free }: now is null when the price isn't known. The live list from itch.io wins, then the sale while it lasts, then the usual price */
    price: function (it) {
      var sale = it.sale && Date.now() < Date.parse(data.saleEnds) ? it.sale : null, now = it.live != null ? it.live : sale != null ? sale : it.price;
      return { now: now == null ? null : now, was: now != null && it.price && it.price > now ? it.price : null, free: now === 0 };
    },
    url: function (it) { return data.store + it.slug; },
    get: function (slug) { return data.items.filter(function (x) { return x.slug === slug; })[0]; },
    pick: function (who, n, skip) { return data.items.filter(function (x) { return x['for'].indexOf(who) >= 0 && (skip || []).indexOf(x.slug) < 0; })
      .sort(function (a, b) { return a['for'].indexOf(who) - b['for'].indexOf(who); }).slice(0, n || 3); },
    making: function () { try { var v = localStorage.getItem(KEY); return WHO.indexOf(v) >= 0 ? v : ''; } catch (e) { return ''; } },
    choose: function (who) { try { if (WHO.indexOf(who) >= 0) localStorage.setItem(KEY, who); else localStorage.removeItem(KEY); } catch (e) {} },
    /* today's prices and covers from /api/itch-assets, if that list is fresh */
    live: function (feed) {
      if (!feed || !feed.items || Date.now() - Date.parse(feed.updated) > 2 * 864e5) return;
      feed.items.forEach(function (f) {
        var it = api.get(String(f.url || '').split('/').pop()), m = /^\$([\d.]+)$/.exec(f.price || ''); if (!it) return;
        if (m) it.live = +m[1]; if (/^https:\/\/img\.itch\.zone\//.test(f.cover || '') && f.cover !== it.itch) { it.alt = it.alt || it.pic; it.pic = it.itch = f.cover; }
      });
    },
    button: function (it) {
      var p = api.price(it);
      return '<span class="g-btn g-btn--ink g-btn--sm of-buy">' + (p.free ? 'Get it free' : p.now == null ? 'See it' : 'Buy ' + money(p.now)) + '</span>' + (p.was ? '<s aria-label="usually ' + money(p.was) + '">' + money(p.was) + '</s>' : '');
    },
    card: function (it, small) {
      var bits = [it.get, it.use].filter(Boolean);
      return '<a class="g-item of' + (small ? ' of-small' : '') + '" data-g-accent="' + (TINT[it.cat] || 'blue') + '" href="' + esc(api.url(it)) + '" target="_blank" rel="noopener"' + (bits.length ? ' title="' + esc(bits.join('. ')) + '"' : '') + '>' +
        '<div class="g-cover">' + (it.pic ? '<img class="s-art of-art" src="' + esc(it.pic) + '"' + (it.alt ? ' data-alt="' + esc(it.alt) + '"' : '') + (/\.gif$/.test(it.itch || '') && it.pic !== it.itch ? ' data-moves="' + esc(it.itch) + '"' : '') + ' data-name="' + esc(it.name) + '" alt="" loading="lazy" decoding="async">' : '<span class="g-cover-word">' + esc(it.name) + '</span>') + '</div>' +
        '<div class="of-words"><h3 class="of-name">' + esc(it.name) + '</h3><p class="of-what">' + esc(it.what) + '</p>' +
        (small ? '' : '<p class="of-more">' + esc([it.get, it.note].filter(Boolean).join(' · ')) + '</p>') +
        '<p class="of-go">' + api.button(it) + (it.free && !small ? '<span class="of-free">' + esc(it.free) + '</span>' : '') + '</p></div></a>';
    },
    fill: function (box) {
      var who = box.dataset.offers; if (who === 'auto') who = api.making() || box.dataset.or || 'roblox';
      var list = api.pick(who, +box.dataset.n || 3, (box.dataset.skip || '').split(' '));
      box.innerHTML = list.map(function (it) { return api.card(it, 'small' in box.dataset); }).join('');
      box.classList.add('of-row'); var out = box.closest('[data-offers-box]'); if (out) out.hidden = !list.length;
      if (window.GRUG && GRUG.hydrate) GRUG.hydrate(box);
    },
    paint: function () { [].forEach.call(document.querySelectorAll('[data-offers]'), api.fill); }
  };
  /* a picture that doesn't come: our own copy, and if that is what failed, the pack's name on its colour. Every page with this file, also cards that were in the HTML */
  function broken(i) {
    if (i.dataset.alt) { i.src = i.dataset.alt; i.removeAttribute('data-alt'); return; }
    var a = i.closest('a'), n = i.dataset.name || (a && a.querySelector('.of-name,b') || {}).textContent || (i.alt || '').split(':')[0], s = document.createElement('span'), c = getComputedStyle(i);
    s.className = 'g-cover-word'; s.textContent = n;
    if (!i.closest('.g-cover')) s.style.cssText = 'display:grid;place-items:center;box-sizing:border-box;padding:.5rem;text-align:center;font-weight:900;line-height:1.05;background:#9BE338;color:#1F1A17;width:' + c.width + ';aspect-ratio:315/250;border-radius:' + c.borderRadius;
    i.replaceWith(s);
  }
  var OURS = '.of-art,a[href*="polysw.itch.io/"] img', moves = matchMedia('(hover:hover) and (pointer:fine) and (min-width:900px)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches && !(navigator.connection && navigator.connection.saveData);
  document.addEventListener('error', function (e) { if (e.target.matches && e.target.matches('img') && e.target.matches(OURS)) broken(e.target); }, true);
  document.addEventListener('load', function (e) {   // the still one is there: a computer fetches the moving one behind it
    var i = e.target; if (!moves || !i.matches || !i.matches('img[data-moves]')) return;
    var g = new Image(), u = i.dataset.moves; i.removeAttribute('data-moves'); g.onload = function () { i.src = u; }; g.src = u;
  }, true);
  [].forEach.call(document.querySelectorAll('img'), function (i) { if (i.complete && !i.naturalWidth && i.getAttribute('src') && i.loading !== 'lazy' && i.matches(OURS)) broken(i); });
  api.ready = fetch('/static/grug/offers.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) { data = d; api.all = d.items; return d; });
  var go = function () { api.ready.then(api.paint).catch(function () { [].forEach.call(document.querySelectorAll('[data-offers-box]'), function (b) { b.hidden = true; }); }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
