/* ---------- Pick one first (the owner's call, December 24, 2026) ----------
   A maker's page opens on a catalog of finished designs; the maker itself opens on the one that is picked, to change or to
   roll with Random. src/minecraft/pack_shack.py writes the catalog into the page (pictures: src/minecraft/catalog/), and
   static/pack-shack/shack.js asks making() here before it loads the maker.

   The makers know nothing about this: a pick is written where the maker keeps what is being made (its own localStorage
   key), as if the visitor had left it there. The address says which of the two is on show:
     (nothing)          the catalog.   #axe, #forest, #all-cats: the catalog with that group or list
     ?start=<a pick>    the maker, on that design. Becomes ?make at once, so a reload keeps the changes
     ?make              the maker, on what was being made last
     ?q= &tag= &element= &style= &color= &sort=   what the catalog is narrowed down to. It goes along to the maker, so Back and "Pick another" find it again
     #diamond_sword     My pack's pencil: the maker, on that thing, if it is in the pack
     #K7QX2-armor       a link to one exact gun, bow, shield, armor, trim, wand, headpiece, compass, clock, horse, horse armor, shulker box, bed or pet: the maker, on that one
   Anything else in the address (like ?skin=1) goes along from page to page. */
(function () {
  'use strict';
  var box = document.getElementById('catalog'); if (!box) return;
  var $$ = function (s, r) { return [].slice.call((r || box).querySelectorAll(s)); }, html = document.documentElement, on = false, SEEN = 'grug.packshack.picked.v1';
  var KEYS = { tools: 'grug.packshack.tools.v1', shields: 'grug.packshack.shields.v1', armor: 'grug.packshack.armor.v1', wands: 'grug.packshack.wands.v1', compasses: 'grug.packshack.compasses.v1', headpieces: 'grug.packshack.headpieces.v1', totem: 'grug.packshack.totem.v1', weapons: 'grug.packshack.weapons.v1', paintings: 'grug.packshack.paintings.v1', 'horse-armor': 'grug.packshack.horse-armor.v1', shulkers: 'grug.packshack.shulkers.v1', horses: 'grug.packshack.horses.v1', beds: 'grug.packshack.beds.v1', pets: 'grug.packshack.pets.v1', 'wolf-armor': 'grug.packshack.pets.v1' };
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
  var NONE = 'cat.white.patched.blue.1';   // the cat the maker makes out of nothing
  function pets(id, o, tile, items) {
    var get = function (k) { return items['pets/' + k] && items['pets/' + k].params; };
    o.saved = o.saved || {};
    if (tile.dataset.coat) {   // one of the eleven cats. The other ten stay as they are in the pack
      var c = get('cats'); if (c) { o.fur = Object.assign({}, c.coats); o.band = c.collar; }
      o.kind = 'cat'; o.coat = tile.dataset.coat; o.fur = o.fur || {}; o.saved.cat = false;
      /* a coat with nothing kept wears what its own card shows: the maker makes a missing one white. A visit before this was fixed may have kept that white on several coats, so two or more of it count as missing too */
      var gone = function (k) { return !o.fur[k] || o.fur[k] === NONE; }, many = Object.keys(o.fur).filter(gone).length > 1;
      $$('[data-coat][data-pick]').forEach(function (a) { var k = a.dataset.coat; if (many ? gone(k) : !o.fur[k]) o.fur[k] = a.dataset.pick; });
      o.fur[o.coat] = id;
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
  function shields(id, o) { o.start = id; o.item = null; return o; }   // the maker has the finished designs itself. The guns', the wands', the headpieces', the horses', the compasses', the horse armor's and the totems' too
  function shulkers(id, o) { o.start = id; return o; }   // and the shulker boxes, which stay with it: the pick may be for one of the seventeen alone (src/minecraft/shulker-maker/page/maker.js)
  function worn(id, o, tile) { o.start = id; o.as = tile.closest('[data-list]').dataset.list === 'trims' ? 'trim' : 'armor'; return o; }   // the same: an armor, or a trim
  function myself() { try { return !!localStorage.getItem('grug.myavatar.v1'); } catch (e) { return false; } }   // the skin converter kept the visitor's Roblox character (src/minecraft/painting-maker/page/me.js)
  function paintings(id, o) { return { start: id, density: o.density, back: o.back, view: 'wall', wall: o.wall, locks: o.locks }; }   // and the paintings
  function start(maker, id, items) {
    var tile = $$('[data-pick]').filter(function (a) { return a.dataset.pick === id; })[0]; if (!tile && !(maker === 'paintings' && /^me(-pet)?$/.test(id) && myself())) return false;   // only what is on the page
    var o = (maker === 'tools' ? tools : /^(shields|weapons|wands|headpieces|horses|horse-armor|beds|compasses|totem)$/.test(maker) ? shields : maker === 'armor' ? worn : maker === 'shulkers' ? shulkers : maker === 'paintings' ? paintings : maker === 'pets' ? pets : armor)(id, saved(maker) || {}, tile, items); if (!o) return false;
    try { localStorage.setItem(KEYS[maker], JSON.stringify(o)); } catch (e) { return false; }
    return true;
  }

  function pet(id, items) { try { localStorage.setItem(KEYS.pets, JSON.stringify(pets(id, saved('pets') || {}, { dataset: {} }, items))); } catch (e) {} }   // one that isn't among the finished ones

  /* ===== the maker, or the catalog? ===== */
  function making(maker, items) {
    if (on) return true;
    var q = new URLSearchParams(location.search), h = location.hash.slice(1), kept = !!saved(maker);
    if (q.has('start')) { if (start(maker, q.get('start'), items)) { go('make'); on = true; } else if (items[maker + '/' + q.get('start')]) { h = q.get('start'); go('make', '#' + h); on = true; } else go('', location.hash); }   // or a thing in the pack: the store's way (toStore in shack.js)
    else if (h && items[maker + '/' + h]) { go('make', '#' + h); on = true; }   // the maker reads what is after the #
    else if (maker === 'shields' && (/-(minecraft|shape)$/.test(h) || $$('[data-pick]').some(function (a) { return a.dataset.pick === h; }))) { go('make', '#' + h); on = true; }   // a link to one exact shield (src/minecraft/shield-maker/page/links.js)
    else if (maker === 'armor' && /-(armor|trim)$/.test(h)) { go('make', '#' + h); on = true; }   // the same, for armor (src/minecraft/armor-maker/page/links.js)
    else if (maker === 'wands' && /-wand$/.test(h)) { go('make', '#' + h); on = true; }   // and for wands (src/minecraft/wand-maker/page/links.js)
    else if (maker === 'headpieces' && /-headpiece$/.test(h)) { go('make', '#' + h); on = true; }   // and for headpieces (src/minecraft/headpiece-maker/page/links.js)
    else if (maker === 'weapons' && /-weapon$/.test(h)) { go('make', '#' + h); on = true; }   // and for guns, bows and crossbows (src/minecraft/weapon-maker/page/links.js)
    else if (maker === 'compasses' && /-(compass|clock)$/.test(h)) { go('make', '#' + h); on = true; }   // and for compasses and clocks (src/minecraft/compass-maker/page/links.js)
    else if (maker === 'horses' && /-horse$/.test(h)) { go('make', '#' + h); on = true; }   // and for horses (src/minecraft/horse-maker/page/links.js)
    else if (maker === 'horse-armor' && /-horse-armor$/.test(h)) { go('make', '#' + h); on = true; }   // and for horse armor (src/minecraft/horse-armor-maker/page/links.js)
    else if (maker === 'beds' && /-bed$/.test(h)) { go('make', '#' + h); on = true; }   // and for beds (src/minecraft/bed-maker/page/items.js)
    else if (maker === 'totem' && /-totem$/.test(h)) { go('make', '#' + h); on = true; }   // and for totems (src/minecraft/totem-maker/page/links.js)
    else if (maker === 'pets' && /^[a-z]+\.[a-z-]+\.[a-z-]+\.[a-z]+\.\d{1,9}(\.[a-z]+){0,2}-pet$/.test(h)) { pet(h.slice(0, -4), items); go('make'); on = true; }   // and for pets: the code itself. One the maker doesn't know leaves it on its own first pet
    else if (maker === 'shulkers' && /-shulker-box$/.test(h)) { go('make', '#' + h); on = true; }   // and for shulker boxes (src/minecraft/shulker-maker/page/links.js)
    else if (q.has('make')) { if (kept) on = true; else go(''); }
    if (!on) show(h);
    html.classList.toggle('ps-making', on);
    if (on) { seen(maker, true); return true; }
    $$('[data-resume]').forEach(function (a) { a.hidden = !kept || !seen(maker); a.href = query('make'); });
    fetchAhead(maker); return false;
  }
  var ahead = false;
  function fetchAhead(maker) {   // the maker's script comes in while people look around, so a pick opens faster
    if (ahead || (navigator.connection && navigator.connection.saveData)) return; ahead = true;
    window.addEventListener('load', function () { var l = document.createElement('link'); l.rel = 'prefetch'; l.href = '/static/pack-shack/' + (/^(tools|shields|weapons|armor|wands|headpieces|paintings|horses|horse-armor|shulkers|beds|compasses|totem)$/.test(maker) ? maker : 'pets') + '/maker.js'; document.head.appendChild(l); });
  }

  /* ===== the store: filters, tags, search and sorting. Laid out like the asset studio's ===== */
  var CARDS = ['#9BE338', '#FFC833', '#4FD8C4', '#FF8FC2', '#2F4BE0', '#6C00FF', '#EF5023', '#2C7D46', '#F4E6C8', '#BFD9F2'];
  var WHO = ['#3FA02A', '#F28A1C', '#1B94A6', '#D8408E', '#8CA0FF', '#B388FF', '#FFB04D', '#86C95B', '#DDA668', '#6D9EE0'];   // whoever holds the tool, on each of them
  var SAME = { grey: 'gray', gold: 'yellow', golden: 'yellow', silver: 'gray', stripe: 'stripes', striped: 'stripes', spotted: 'spots', spot: 'spots', bone: 'bones', skull: 'bones', axes: 'axe', medieval: 'knights', knight: 'knights', magical: 'magic', scary: 'spooky', maul: 'hammer', staff: 'sceptre', wand: 'sceptre', trident: 'spear', two: 'half' };   // what people may type, and what it is here
  var KEEP = ['q', 'tag', 'element', 'style', 'color', 'sort'], want = { q: '', tag: [], element: '', style: '', color: '', sort: '', type: '' }, list = null;
  function hsl(x) {
    var n = parseInt(x.slice(1), 16), r = (n >> 16) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255, hi = Math.max(r, g, b), lo = Math.min(r, g, b), l = (hi + lo) / 2, d = hi - lo, h = 0;
    if (d) h = hi === r ? ((g - b) / d + 6) % 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [h * 60, d ? d / (1 - Math.abs(2 * l - 1)) * 100 : 0, l * 100];
  }
  function scatter(t) { var e = 2166136261; for (var i = 0; i < t.length; i++) e = Math.imul(e ^ t.charCodeAt(i), 16777619); e = Math.imul(e ^ e >>> 16, 2246822507); e = Math.imul(e ^ e >>> 13, 3266489909); return (e ^ e >>> 16) >>> 0; }
  var CARD = CARDS.map(hsl);
  /* whoever holds a tool is a mask, which the browser can't put off by itself: fetched when the card comes near the screen */
  var near = window.IntersectionObserver && new IntersectionObserver(function (l) { l.forEach(function (e) { if (e.isIntersecting) { near.unobserve(e.target); hold(e.target); } }); }, { rootMargin: '500px' });
  function hold(p) { p.style.setProperty('--f', 'url(/static/pack-shack/catalog/' + p.closest('[data-list]').dataset.list + '/figure/' + p.parentNode.dataset.pick + '.webp?' + p.lastElementChild.src.split('?')[1] + ')'); }
  $$('.is-tools .ps-pic').forEach(function (p) { if (!p.style.getPropertyValue('--f')) near ? near.observe(p) : hold(p); });
  function tone(hex, key, last) {   // the asset studio's rule: the color that stands out from the item, and none of the last three (card_colors in pack_shack.py is the same)
    var i = hsl(hex), best = -9, at = 0;
    CARD.forEach(function (q, n) {
      if (last.indexOf(n) >= 0) return;
      var v = Math.min(1, Math.abs((q[0] - i[0] + 540) % 360 - 180) / 90) * Math.min(1, i[1] / 40) + Math.abs(q[2] - i[2]) / 70 + scatter(key + n) % 100 / 95;
      if (v > best) { best = v; at = n; }
    });
    return at;
  }
  function paint(l) {
    var last = [];
    l.forEach(function (a) {
      if (a.querySelector('.ps-land')) return;   // it stands in a landscape
      var at = tone(a.dataset.hex, list.dataset.list + a.dataset.pick, last);
      last = last.concat(at).slice(-3); var s = a.firstElementChild.style; s.setProperty('--c', CARDS[at]); if (s.getPropertyValue('--m')) s.setProperty('--m', WHO[at]);
    });
  }
  function words(t) { return t.toLowerCase().replace(/['\u2019]/g, '').split(/[^a-z0-9]+/).filter(Boolean); }
  /* the words a search looks through. What a gun replaces isn't one of them: "bow" finds the bows */
  function says(a) { return a._says || (a._says = words([].map.call(a.children, function (x) { return /^Replaces /.test(x.textContent) ? '' : x.textContent; }).concat([(a.dataset.tags || '').replace(/\bfor-\S+/g, ''), a.dataset.colors, a.dataset.pick.split('.')[0], list.dataset.list]).join(' '))); }
  function found(a, q) { return words(q).every(function (w) { var l = [w, SAME[w], w.length > 3 && w.replace(/s$/, '')].filter(Boolean); return says(a).some(function (x) { return l.some(function (y) { return x.indexOf(y) === 0; }); }); }); }
  function has(a, key, v) { return !v || (' ' + (a.dataset[key] || '') + ' ').indexOf(' ' + v + ' ') >= 0; }
  function fits(a, w) { return has(a, 'g', w.type) && has(a, 'tags', w.style) && has(a, 'tags', w.element) && has(a, 'colors', w.color) && w.tag.every(function (t) { return has(a, 'tags', t); }) && (!w.q || found(a, w.q)); }
  function instead(k, v) { var w = {}; for (var x in want) w[x] = want[x]; w[k] = k === 'tag' ? want.tag.concat(v) : v; return w; }
  var find = document.querySelector('.ps-search input'), types = function () { return list.querySelector('.ps-types'); }, tagbox = function () { return list.querySelector('.ps-tagpick input'); };
  function label(b) { return b.getAttribute('aria-label') || b.textContent; }

  /* ===== the totems, as the visitor =====
     A totem is made of a character. Whoever has made one in the skin converter ('grug.myskin.v1', only read here) sees every totem in the catalog made of it: the maker's worker draws a card
     when it comes near the screen, and until then the card shows only its color, so nobody else is seen first. Without one they stay as they are, made of our samples */
  function visitor() { try { var o = JSON.parse(localStorage.getItem('grug.myskin.v1')); return o && typeof o.png === 'string' && /^data:image\/png;base64,/.test(o.png) ? { png: o.png, slim: o.slim } : null; } catch (e) { return null; } }
  (function () {
    var l = box.querySelector('[data-list=totem]'), skin = l && visitor(); if (!skin || !window.Worker || !window.IntersectionObserver) return;
    var crew = [], wait = [], close = {}, all = $$('[data-pick]', l), plain = function (a) { a.classList.add('is-in'); };
    var give = function (h) { if (h.job) return; var a = null; while (wait.length && !a) { a = wait.shift(); if (!close[a.dataset.pick]) { a._asked = false; a = null; } } if (a) { h.job = a; h.w.postMessage({ n: 1, list: 'totem', card: a.dataset.pick, skin: skin }); } };
    var fail = function () { crew.forEach(function (h) { h.w.terminate(); }); crew = []; eye.disconnect(); all.forEach(plain); };   // then they are the samples
    var hire = function () { var h = { w: new Worker(l.dataset.fresh), job: null }; h.w.onerror = function (e) { e.preventDefault(); fail(); }; h.w.onmessage = function (e) {
      var a = h.job, d = e.data; h.job = null; give(h); if (!a) return; if (!d.px) return plain(a);
      var c = document.createElement('canvas'), i = a.querySelector('img'); c.width = d.w; c.height = d.h; c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(d.px.buffer), d.w, d.h), 0, 0);
      c.toBlob(function (b) { i.onload = function () { i.onload = null; plain(a); }; i.src = URL.createObjectURL(b); }, 'image/webp', .9);
    }; crew.push(h); };
    var eye = new IntersectionObserver(function (es) { es.forEach(function (e) { var a = e.target; close[a.dataset.pick] = e.isIntersecting; if (e.isIntersecting && !a._asked) { a._asked = true; wait.push(a); } }); if (!on) crew.forEach(give); }, { rootMargin: '700px 0px' });
    l.classList.add('is-you'); try { for (var i = Math.max(1, Math.min(3, (navigator.hardwareConcurrency || 2) - 1)); i--;) hire(); } catch (e) { return fail(); } all.forEach(function (a) { eye.observe(a); });
  })();

  /* ===== a list without an end (the owner's wish, December 24, 2026) =====
     After the finished ones, the maker's own workers make new ones that fit the filters, for as long as somebody scrolls. A search by words shows only the finished ones. Each new card is a
     link to that exact one, and it goes away when the filters change */
  var endless = (function () {
    var crew = [], end = null, eye = null, round = 0, turn = 0, last = [], AHEAD = 1600;
    function hire() { var h = { w: new Worker(list.dataset.fresh), busy: false }; h.w.onmessage = function (e) { got(h, e.data); }; h.w.onerror = function (e) { e.preventDefault(); h.dead = true; got(h, { n: round, none: true }); }; crew.push(h); }
    function ask() {   // every worker makes one, as long as the end of the list is close
      if (!end || on || end.getBoundingClientRect().top > innerHeight + AHEAD) return;
      try { while (crew.length < Math.max(1, Math.min(3, (navigator.hardwareConcurrency || 2) - 1))) hire(); } catch (e) { return; }
      crew.forEach(function (h) { if (h.busy || h.dead) return; h.busy = true; h.w.postMessage({ n: round, list: list.dataset.list, want: { type: want.type, element: want.element, style: want.style, color: want.color, tag: want.tag }, turn: turn++, skin: list.dataset.list === 'totem' ? visitor() : null }); });
    }
    function got(h, d) {
      h.busy = false; if (d.n !== round || !end) return ask(); if (d.none) { stop(true); if (!list.querySelector('.ps-pick:not([hidden])')) list.querySelector('.ps-none').hidden = false; return; }   // nothing new fits these filters
      picture(d, function (t) { if (d.n !== round || !end) return; card(d, t); ask(); }); ask();
    }
    function picture(d, then) { var c = document.createElement('canvas'); c.width = d.w; c.height = d.h; c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(d.px.buffer), d.w, d.h), 0, 0); c.toBlob(function (b) { then(URL.createObjectURL(b)); }, 'image/webp', .9); }
    function card(d, pic) {
      var a = document.createElement('a'), name = function (f, v) { var b = v && list.querySelector('[data-filter="' + f + '"][data-value="' + v + '"]'); return b ? label(b) : ''; }, at = tone(d.hex, d.id, last); last = last.concat(at).slice(-3);
      a.className = 'ps-pick is-new'; a.href = query('make') + '#' + d.id + ({ trims: '-trim', wands: '-wand', headpieces: '-headpiece', weapons: '-weapon', horses: '-horse', compasses: '-compass', clocks: '-clock', 'horse-armor': '-horse-armor', totem: '-totem', shulkers: '-shulker-box', beds: '-bed', pets: '-pet' }[list.dataset.list] || '-armor'); a._pic = pic;
      a.innerHTML = '<span class="ps-pic"><img alt="" width="400" height="320"></span><b></b><small></small><small></small>'; a.children[1].textContent = d.name; a.children[2].textContent = d.by || [name('element', d.tags[0]), name('style', d.tags[name('element', d.tags[0]) ? 1 : 0])].filter(Boolean).join(', '); a.children[3].textContent = name('type', d.g);
      var s = a.firstElementChild.style; s.setProperty('--c', CARDS[at]); a.querySelector('img').src = pic; end.parentNode.insertBefore(a, end);
    }
    function stop(stay) { if (eye) eye.disconnect(); eye = null; round++; if (end) end.parentNode.removeChild(end); end = null; if (!stay) $$('.is-new').forEach(function (a) { URL.revokeObjectURL(a._pic); a.parentNode.removeChild(a); }); }
    function start(count) {
      if (!list.dataset.fresh || want.q || !window.IntersectionObserver || !window.Worker) return false; turn = count; last = [];
      end = document.createElement('i'); end.className = 'ps-end'; list.querySelector('.ps-picks').appendChild(end);
      eye = new IntersectionObserver(function (l) { if (l[l.length - 1].isIntersecting) ask(); }, { rootMargin: AHEAD + 'px' }); eye.observe(end); return true;
    }
    return { start: start, stop: function () { stop(); } };
  })();
  function draw(sorted) {
    endless.stop();
    var all = $$('[data-pick]', list), box2 = list.querySelector('.ps-picks');
    all.forEach(function (a, i) { if (a._at === undefined) a._at = i; });
    if (sorted) {
      var by = { az: function (a, b) { return a.children[1].textContent < b.children[1].textContent ? -1 : 1; }, color: function (a, b) { return hue(a) - hue(b); }, mix: function (a, b) { return a._mix - b._mix; } }[want.sort] || function (a, b) { return a._at - b._at; };
      if (want.sort === 'mix') all.forEach(function (a) { a._mix = Math.random(); });
      all.sort(by).forEach(function (a) { box2.appendChild(a); });
    }
    var on = all.filter(function (a) { var is = fits(a, want); a.hidden = !is; return is; }); paint(on);
    $$('[data-count]', list).forEach(function (x) { x.textContent = on.length; }); list.querySelector('[data-word]').textContent = on.length === 1 ? 'result' : 'results';
    /* what is on, and what would leave nothing. every: any animal can have any element, so the new ones fill those that no finished one does */
    var every = !want.q && list.dataset.fresh && window.Worker && list.querySelector('[data-filter=element]');
    var chosen = [], tags = list.querySelector('.ps-tags');
    $$('.is-extra', tags).forEach(function (x) { x.remove(); });
    want.tag.forEach(function (t) { if (tags.querySelector('[data-value="' + t + '"]')) return; var c = list.querySelector('.ps-taglist [data-value="' + t + '"]').cloneNode(true); c.hidden = false; c.className = 'is-extra'; tags.insertBefore(c, tags.firstChild); });
    $$('[data-filter]', list).forEach(function (b) {
      var k = b.dataset.filter, v = b.dataset.value, is = k === 'tag' ? want.tag.indexOf(v) >= 0 : want[k] === v;
      b.setAttribute('aria-pressed', is); b.disabled = !is && !(every && /^(type|element)$/.test(k)) && !all.some(function (a) { return fits(a, instead(k, v)); }); if (is && k !== 'tag') chosen.push([k, v, label(b)]);
    });
    $$('[data-sort]', list).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.sort === want.sort); });
    var row = list.querySelector('.ps-on'); row.textContent = ''; row.hidden = !chosen.length;
    chosen.forEach(function (c) { var b = document.createElement('button'); b.type = 'button'; b.dataset.off = c[0]; b.setAttribute('aria-label', 'Remove ' + c[2]); b.textContent = c[2]; row.appendChild(b); });
    list.querySelector('[data-on]').textContent = chosen.length ? ' (' + chosen.length + ')' : '';
    if (document.activeElement !== find) find.value = want.q;
    all.forEach(function (a) { a.href = query('start=' + a.dataset.pick); });
    var more = endless.start(on.length); list.querySelector('.ps-none').hidden = !!on.length || more; list.querySelector('.ps-count').hidden = !on.length && more;   // none that is finished: the new ones come right away
  }
  function hue(a) { var h = hsl(a.dataset.hex); return h[1] < 14 ? 1000 - h[2] : h[0]; }
  function view(name) {
    $$('[data-list]').forEach(function (l) { l.hidden = l.dataset.list !== name; if (!l.hidden) list = l; });
  }
  function keep() {   // into the address, so a reload, Back and a shared link show the same things
    var p = rest().filter(function (x) { return KEEP.indexOf(x.split('=')[0]) < 0; });
    KEEP.forEach(function (k) { var v = k === 'tag' ? want.tag.join('.') : want[k]; if (v) p.push(k + '=' + encodeURIComponent(v)); });
    history.replaceState(null, '', location.pathname + (p.length ? '?' + p.join('&') : '') + (want.type ? '#' + (want.type === 'cats' ? 'big-cats' : want.type) : list !== $$('[data-list]')[0] ? '#all-' + list.dataset.list : ''));
  }
  function show(h) {   // #axe: that type. #big-cats: that type. #all-cats: that list. #cats, an old address, too
    var q = new URLSearchParams(location.search), of = function (k, v) { return v && list.querySelector('[data-filter="' + k + '"][data-value="' + v.replace(/[^a-z-]/g, '') + '"]') ? v : ''; };
    var b = $$('[data-filter=type]').filter(function (x) { return h && x.dataset.value === (h === 'big-cats' ? 'cats' : h); })[0]; if (h === 'cats') b = null;
    view($$('[data-list]').some(function (l) { return 'all-' + l.dataset.list === h; }) ? h.slice(4) : h === 'cat' || h === 'cats' ? 'cats' : b ? b.closest('[data-list]').dataset.list : $$('[data-list]')[0].dataset.list);
    want = { q: (q.get('q') || '').slice(0, 60), tag: (q.get('tag') || '').split('.').filter(function (t) { return of('tag', t); }), element: of('element', q.get('element')), style: of('style', q.get('style')), color: of('color', q.get('color')), sort: /^(az|color|mix)$/.test(q.get('sort')) ? q.get('sort') : '', type: b ? b.dataset.value : '' };
    draw(true);
  }
  function fold(open) { var b = list.querySelector('.ps-fold'); list.classList.toggle('is-filtering', open); b.setAttribute('aria-expanded', open); }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var d = b.dataset, order = false;
    if (d.filter === 'tag') { var i = want.tag.indexOf(d.value); i < 0 ? want.tag.push(d.value) : want.tag.splice(i, 1); tagbox().value = ''; taglist(false); }
    else if (d.filter) want[d.filter] = want[d.filter] === d.value ? '' : d.value;
    else if (d.off) want[d.off] = '';
    else if ('sort' in d) { want.sort = d.sort; order = true; }
    else if ('clear' in d) want = { q: '', tag: [], element: '', style: '', color: '', sort: want.sort, type: '' };
    else if ('allTags' in d) { if (list.querySelector('.ps-taglist').hidden) { taglist(true); tagbox().focus(); } else taglist(false); return; }
    else if ('fold' in d) { var open = !list.classList.contains('is-filtering'); fold(open); if (!open) list.querySelector('.ps-results').scrollIntoView({ block: 'start' }); return; }
    else return;
    if ('clear' in d) find.value = '';
    keep(); draw(order);
  });
  var soon = 0;
  find.addEventListener('input', function () { want.q = find.value.trim().slice(0, 60); draw(); clearTimeout(soon); soon = setTimeout(function () { if (!on) keep(); }, 400); });
  find.form.addEventListener('submit', function (e) { e.preventDefault(); find.blur(); window.scrollTo(0, 0); });
  /* the tag box: type a part of a tag, or anything else to search for */
  function taglist(open) {
    var q = words(tagbox().value).join(' '), n = 0; $$('.ps-taglist button', list).forEach(function (b) { b.hidden = !!q && words(b.textContent).join(' ').indexOf(q) < 0; if (!b.hidden) n++; });
    list.querySelector('.ps-taglist').hidden = !open || !n;
  }
  box.addEventListener('focusin', function (e) { if (e.target.closest('.ps-tagpick') && e.target.matches('input')) taglist(true); });
  box.addEventListener('input', function (e) { if (e.target.closest('.ps-tagpick')) taglist(true); });
  box.addEventListener('keydown', function (e) {
    if (!e.target.matches('.ps-tagpick input') || e.key !== 'Enter') return; var v = e.target.value.trim(), b = v && $$('.ps-taglist button', list).filter(function (x) { return !x.hidden && !x.disabled; })[0];
    if (b) { if (b.getAttribute('aria-pressed') === 'false') b.click(); } else if (v) { want.q = v.slice(0, 60); e.target.value = ''; keep(); draw(); } taglist(false);
  });
  /* the title's menu: the other list on this page changes in place, the others are pages */
  document.addEventListener('click', function (e) {
    if (!list || on) return;
    if (types().open && !types().contains(e.target)) types().open = false;
    if (!e.target.closest('.ps-tagpick,[data-all-tags]')) taglist(false);
    var a = e.target.closest('.ps-types [data-view],.ps-top>[data-view]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); types().open = false;
    view(a.dataset.view); want = { q: '', tag: [], element: '', style: '', color: '', sort: '', type: '' }; keep(); draw(true); types().firstElementChild.focus();
  });
  document.addEventListener('keydown', function (e) { if (e.key !== 'Escape' || !list || on) return; if (types().open) { types().open = false; types().firstElementChild.focus(); } taglist(false); });
  /* "Pick another", from the maker: back to the list this one came from */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-again-pick]'); if (!a) return;
    var maker = document.querySelector('main').dataset.maker, o = saved(maker) || {}, l = from(maker);
    a.href = location.pathname + query('') + (maker === 'tools' && o.kind ? '#' + o.kind : l !== maker ? '#all-' + l : '');
  }, true);
  /* paintings: a picture of the visitor's own, picked, dropped or pasted. The file goes to the maker on this same page (window.PAINT_FILE) and nowhere else; the maker checks it */
  var yours = box.querySelector('[data-yours]');
  if (yours) {
    var take = function (f) { if (!f || on) return; window.PAINT_FILE = f; if (!saved('paintings')) try { localStorage.setItem(KEYS.paintings, '{}'); } catch (e) {} go('make'); on = !saved('paintings'); window.dispatchEvent(new Event('hashchange')); window.scrollTo(0, 0); };
    var file = document.createElement('input'); file.type = 'file'; file.accept = 'image/*'; file.hidden = true; file.setAttribute('aria-label', 'Your own picture'); box.appendChild(file);
    yours.addEventListener('click', function () { file.click(); }); file.addEventListener('change', function () { take(file.files[0]); file.value = ''; });
    document.addEventListener('dragover', function (e) { if (!on && [].indexOf.call(e.dataTransfer.types, 'Files') >= 0) e.preventDefault(); });
    document.addEventListener('drop', function (e) { if (!on && e.dataTransfer.files.length) { e.preventDefault(); take(e.dataTransfer.files[0]); } });
    document.addEventListener('paste', function (e) { if (!on && e.clipboardData && e.clipboardData.files.length) { e.preventDefault(); take(e.clipboardData.files[0]); } });
  }
  /* and before that one, their Roblox character from the skin converter, on a canvas already: with the pet in My pack, if there is one, and close up. Drawn here, in this browser */
  if (yours && myself()) {
    var both = false; try { both = Object.keys(JSON.parse(localStorage.getItem('grug.packshack.v1')).items).some(function (k) { return /^pets\/(wolf|cats)/.test(k); }); } catch (e) {}
    var mine = [].concat(both ? [['me-pet', 'Me and my pet', '#FFC833']] : [], [['me', 'My Roblox character', '#4FD8C4']]).map(function (x) {
      var a = document.createElement('a'); a.className = 'ps-pick ps-me'; a.href = '?start=' + x[0]; a.innerHTML = '<span class="ps-pic" style="--c:' + x[2] + '"></span><b>' + x[1] + '</b><small>From the skin converter</small>';
      yours.parentNode.insertBefore(a, yours); a.addEventListener('click', function () { a.href = query('start=' + x[0]); }); return [x[0], a];
    });
    var js = document.createElement('script'), no = function (a) { a.hidden = true; }; js.src = '/static/pack-shack/paintings/me.js'; js.onerror = function () { mine.forEach(function (m) { no(m[1]); }); }; document.head.appendChild(js);
    js.onload = function () { mine.forEach(function (m) { GrugMe.card(m[0]).then(function (c) { if (!c) return no(m[1]); var i = new Image(400, 320); i.alt = ''; i.src = c.toDataURL('image/webp', .92); m[1].firstChild.appendChild(i); }).catch(function () { no(m[1]); }); }); };
  }
  function from(maker) { var o = saved(maker) || {}; return maker === 'pets' && o.kind === 'cat' ? 'cats' : maker === 'armor' && o.t === 'trim' ? 'trims' : maker === 'compasses' && o.t === 'clock' ? 'clocks' : maker; }   // the list that what is being made came from
  window.PackCatalog = { making: making, list: from };
})();
