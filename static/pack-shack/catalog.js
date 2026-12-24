/* ---------- Pick one first (the owner's call, December 24, 2026) ----------
   A maker's page opens on a catalog of finished designs; the maker itself opens on the one that is picked, to change or to
   roll with Random. src/minecraft/pack_shack.py writes the catalog into the page (pictures: src/minecraft/catalog/), and
   static/pack-shack/shack.js asks making() here before it loads the maker.

   The makers know nothing about this: a pick is written where the maker keeps what is being made (its own localStorage
   key), as if the visitor had left it there. The address says which of the two is on show:
     (nothing)          the catalog.   #axe, #forest, #all-cats: the catalog with that group or list
     ?start=<a pick>    the maker, on that design. Becomes ?make at once, so a reload keeps the changes
     ?make              the maker, on what was being made last
     #diamond_sword     My pack's pencil: the maker, on that thing, if it is in the pack
   Anything else in the address (like ?skin=1) goes along from page to page. */
(function () {
  'use strict';
  var box = document.getElementById('catalog'); if (!box) return;
  var $$ = function (s, r) { return [].slice.call((r || box).querySelectorAll(s)); }, html = document.documentElement, on = false, SEEN = 'grug.packshack.picked.v1';
  var KEYS = { tools: 'grug.packshack.tools.v1', pets: 'grug.packshack.pets.v1', 'wolf-armor': 'grug.packshack.pets.v1' };
  var COATS = ['ashen', 'black', 'chestnut', 'rusty', 'snowy', 'spotted', 'striped', 'woods'];   // the wolves after the main one, in the maker's order

  function rest() { return location.search.slice(1).split('&').filter(function (p) { return p && !/^(start|make)(=|$)/.test(p); }); }   // what goes along
  function query(first) { var l = (first ? [first] : []).concat(rest()); return l.length ? '?' + l.join('&') : ''; }
  function go(first, hash) { history.replaceState(null, '', location.pathname + query(first) + (hash || '')); }
  function saved(maker) { try { var o = JSON.parse(localStorage.getItem(KEYS[maker])); return o && typeof o === 'object' ? o : null; } catch (e) { return null; } }

  /* which makers have been opened, for "Carry on": pets and armor share one key, so the key alone doesn't tell */
  function seen(maker, now) { try { var o = JSON.parse(localStorage.getItem(SEEN)) || {}; if (now && !o[maker]) { o[maker] = 1; localStorage.setItem(SEEN, JSON.stringify(o)); } return !!o[maker]; } catch (e) { return false; } }

  /* ===== a pick, as the maker would have kept it ===== */
  function tools(id, o) {
    var t = window.START_TOOLS && START_TOOLS[id]; if (!t) return null;
    o.kind = t.t; o.tools = o.tools && typeof o.tools === 'object' ? o.tools : {}; o.tools[t.t] = { seed: t.seed, made: t.made, style: t.style, params: t.params, effect: t.effect };
    o.look = o.look && o.look.density === 16 ? { density: 16 } : {}; o.at = null; o.edit = false;   // a new one: it goes on the next free item, and nothing in the pack changes
    return o;
  }
  function pets(id, o, tile, items) {
    var get = function (k) { return items['pets/' + k] && items['pets/' + k].params; };
    o.saved = o.saved || {};
    if (tile.dataset.coat) {   // one of the eleven cats. The other ten stay as they are in the pack
      var c = get('cats'); if (c) { o.fur = Object.assign({}, c.coats); o.band = c.collar; }
      o.kind = 'cat'; o.coat = tile.dataset.coat; o.fur = o.fur || {}; o.fur[o.coat] = id; o.saved.cat = false;
    } else {
      /* the new animal is the main one. Those in the pack stay in it, on the other wolf coats, as with the maker's own "Another animal" */
      var own = {}, had = ['wolf'].concat(COATS.map(function (k) { return 'wolf_' + k; })).map(get).filter(function (p) { return p && p.code !== id; });
      had.slice(0, COATS.length).forEach(function (p, i) { own[COATS[i]] = p.code; });
      o.kind = 'wolf'; o.own = own; o.saved.wolf = false;
      if (get('wolf')) { var w = get('collar'); o.wear = w ? w.wear : ['collar']; o.sounds = !!get('cries'); if (o.sounds) o.voice = get('cries').voice; }
    }
    if (!o.code || o.kind === 'wolf') o.code = o.kind === 'wolf' ? id : 'tiger.orange.classic.gold.21';
    return o;
  }
  function armor(id, o) { o.saved = o.saved || {}; o.plate = id; o.saved.armor = false; o.code = o.code || 'tiger.orange.classic.gold.21'; return o; }
  function start(maker, id, items) {
    var tile = $$('[data-pick]').filter(function (a) { return a.dataset.pick === id; })[0]; if (!tile) return false;   // only what is on the page
    var o = (maker === 'tools' ? tools : maker === 'pets' ? pets : armor)(id, saved(maker) || {}, tile, items); if (!o) return false;
    try { localStorage.setItem(KEYS[maker], JSON.stringify(o)); } catch (e) { return false; }
    return true;
  }

  /* ===== the maker, or the catalog? ===== */
  function making(maker, items) {
    if (on) return true;
    var q = new URLSearchParams(location.search), h = location.hash.slice(1), kept = !!saved(maker);
    if (q.has('start')) { if (start(maker, q.get('start'), items)) { go('make'); on = true; } else go('', location.hash); }
    else if (h && items[maker + '/' + h]) { go('make', '#' + h); on = true; }   // the maker reads what is after the #
    else if (q.has('make')) { if (kept) on = true; else go(''); }
    if (!on) show(h);
    html.classList.toggle('ps-making', on);
    if (on) { seen(maker, true); return true; }
    var last = box.querySelector('[data-resume]'); last.hidden = !kept || !seen(maker); last.href = query('make');
    $$('[data-pick]').forEach(function (a) { a.href = query('start=' + a.dataset.pick); });
    fetchAhead(maker); return false;
  }
  var ahead = false;
  function fetchAhead(maker) {   // the maker's script comes in while people look around, so a pick opens faster
    if (ahead || (navigator.connection && navigator.connection.saveData)) return; ahead = true;
    window.addEventListener('load', function () { var l = document.createElement('link'); l.rel = 'prefetch'; l.href = '/static/pack-shack/' + (maker === 'tools' ? 'tools' : 'pets') + '/maker.js'; document.head.appendChild(l); });
  }

  /* ===== the lists and their groups ===== */
  function press(l, b, pill) { l.forEach(function (x) { var is = x === b; x.setAttribute('aria-pressed', is); if (pill) { x.classList.toggle('g-pill--solid', is); x.classList.toggle('g-pill--line', !is); } }); }
  function view(name) {
    if (!box.querySelector('[data-view]')) return;
    $$('[data-list]').forEach(function (l) { l.hidden = l.dataset.list !== name; }); press($$('[data-view]'), box.querySelector('[data-view="' + name + '"]'));
  }
  function group(b) { var l = b.closest('[data-list]'), g = b.dataset.group; press($$('[data-group]', l), b, true); $$('[data-pick]', l).forEach(function (a) { a.hidden = !!g && a.dataset.g !== g; }); }
  function show(h) {   // #axe: that group. #all-cats: that list. #cats, an old address, too
    if (h === 'all-cats' || h === 'cats' || h === 'cat') return view('cats');
    var b = h && $$('[data-group]').filter(function (x) { return x.dataset.group === h; })[0]; if (b) { view(b.closest('[data-list]').dataset.list); group(b); }
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.view) { view(b.dataset.view); go('', b.dataset.view === 'cats' ? '#all-cats' : ''); }
    if ('group' in b.dataset) { group(b); go('', b.dataset.group ? '#' + b.dataset.group : ''); }
  });
  /* "Pick another", from the maker: back to the list this one came from */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-again-pick]'); if (!a) return;
    var maker = document.querySelector('main').dataset.maker, o = saved(maker) || {};
    a.href = location.pathname + query('') + (maker === 'tools' && o.kind ? '#' + o.kind : maker === 'pets' && o.kind === 'cat' ? '#all-cats' : '');
  }, true);
  window.PackCatalog = { making: making };
})();
