/* What there is to buy, for every page: one list, static/grug/offers.json, read from polysw.itch.io (the owner's store).
   <div data-offers="roblox" data-n="3"></div>   fills itself with that many cards. The word is who it is for: roblox (making a Roblox game), wear (making
   clothes and accessories), engine (Unity, Godot and others), minecraft, print. "auto" is what this visitor picked on the home page or the Tools
   page (GrugOffers.making()), or data-or when nothing was picked. data-skip="slug slug" leaves some out. data-small makes the low cards, a picture beside the words.
   Rules (the owner's): only what is on the store, no price that wasn't read there, no urgency, no invented numbers. The button opens the itch.io page.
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
        if (m) it.live = +m[1]; if (/^https:\/\/img\.itch\.zone\//.test(f.cover || '')) it.pic = f.cover;
      });
    },
    button: function (it) {
      var p = api.price(it);
      return '<span class="g-btn g-btn--ink g-btn--sm of-buy">' + (p.free ? 'Get it free' : p.now == null ? 'See it' : 'Buy ' + money(p.now)) + '</span>' + (p.was ? '<s aria-label="usually ' + money(p.was) + '">' + money(p.was) + '</s>' : '');
    },
    card: function (it, small) {
      var bits = [it.get, it.use].filter(Boolean);
      return '<a class="g-item of' + (small ? ' of-small' : '') + '" data-g-accent="' + (TINT[it.cat] || 'blue') + '" href="' + esc(api.url(it)) + '" target="_blank" rel="noopener"' + (bits.length ? ' title="' + esc(bits.join('. ')) + '"' : '') + '>' +
        '<div class="g-cover">' + (it.pic ? '<img class="s-art of-art" src="' + esc(it.pic) + '" alt="" loading="lazy" decoding="async">' : '<span class="g-cover-word">' + esc(it.name) + '</span>') + '</div>' +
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
  api.ready = fetch('/static/grug/offers.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) { data = d; api.all = d.items; return d; });
  var go = function () { api.ready.then(api.paint).catch(function () { [].forEach.call(document.querySelectorAll('[data-offers-box]'), function (b) { b.hidden = true; }); }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
