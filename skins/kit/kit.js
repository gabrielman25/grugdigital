/* The parts after the skin, inside the converter (/skins/): the pet, the sword, the shield, the armor, and the end where everything is picked up. The owner's idea, December 24, 2026:
   one character made part by part, on one page, in the same landscape. Loaded when the skin is ready, never before.

   The sword maker is Pack Shack's own (src/minecraft/tool-maker/, built into static/pack-shack/tools/). It talks to a pack through window.PackShack; on Pack
   Shack's pages that is static/pack-shack/shack.js, here it is the small one below, on the same pack in this browser ('grug.packshack.v1'). So what is made
   here is in My pack over there too. PackShack.flow tells the maker that it is here: see-through, one screen high, Back and Next at its foot.

   One 3D picture (#k-view, the sword maker's own canvas) lies under all the parts. So the character stands still while a part slides away and the next one
   comes, and it has everything on that was made: the pet beside it, the tool and the shield in its hands, the armor on. A part keeps an empty .tm-stage where the picture should be (seat()),
   and set() says what is in it.

   The pet, shield and armor parts are src/minecraft/flow/pet.js, shield.js and armor.js, built into this folder. The order is the owner's: skin, pet, sword, shield, armor, and any
   part after the skin can be skipped, so nothing here may need a part before it. Another part: a line in WAY in index.html, and in PART here load() (put it in
   $('#p-NAME') once, ahead of time) and open() (it is about to show). */
window.GrugKit = (function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); }, TOOLS = '/static/pack-shack/tools/', KEY = 'grug.packshack.v1', host = null, game = null;
  var el = function (t, a) { var e = document.createElement(t); Object.keys(a || {}).forEach(function (k) { k === 'class' ? e.className = a[k] : k.slice(0, 2) === 'on' ? e.addEventListener(k.slice(2), a[k]) : a[k] !== false && a[k] != null && e.setAttribute(k, a[k] === true ? '' : a[k]); }); [].slice.call(arguments, 2).forEach(function (c) { if (c) e.append(c); }); return e; };
  var icon = function (n) { var t = document.createElement('template'); t.innerHTML = GRUG.icon(n); return t.content.firstChild; };
  var script = function (src) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function () { s.remove(); no(new Error(src)); }; document.body.appendChild(s); }); };

  /* ---- the pack in this browser. Things of other makers in it are left alone ---- */
  function pick() { try { (window.GrugPicks = window.GrugPicks || []).push([].slice.call(arguments)); } catch (e) {} }   // for /skins/picks.js: what they choose, counted without names
  function on(p) { pick('next', p); beside(1); }   // a part's own Next, not Skip
  var held = null;   // no storage: at least until the page is closed
  function state() { var o = null; try { o = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} o = o && typeof o === 'object' ? o : held || {}; ['items', 'buy'].forEach(function (k) { if (!o[k] || typeof o[k] !== 'object') o[k] = {}; }); return o; }
  function keep(o) { held = o; try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function some(like) { var all = state().items, o = {}; Object.keys(all).forEach(function (k) { if (like.test(k) && all[k] && all[k].params) o[k] = all[k]; }); return o; }
  function tools() { var all = some(/^tools\/[a-z]+_[a-z]+$/), o = {}; Object.keys(all).forEach(function (k) { o[k.slice(6)] = all[k]; }); return o; }
  // who makes the files, and of what. The tools go last: they put the pack together (static/pack-shack/shack.js does the same)
  var TEAMS = [[/^(pets|wolf-armor)\/[a-z_]+$/, '/static/pack-shack/pets/worker.js'], [/^shields\/shield$/, '/static/pack-shack/shields/worker.js'], [/^armor\/[a-z0-9_]+$/, '/static/pack-shack/armor/worker.js'], [/^tools\/[a-z]+_[a-z]+$/, TOOLS + 'worker.js']];
  function mine() { return TEAMS.reduce(function (n, t) { return n.concat(Object.keys(some(t[0]))); }, []); }
  function put(next) { change(function (all) { Object.keys(next).forEach(function (k) { if (next[k]) all[k] = next[k]; else delete all[k]; }); }); }
  function change(f) { var o = state(); f(o.items); keep(o); if (window.PackShack && PackShack.change) PackShack.change(); if (document.body.dataset.part === 'kit') end(); }
  function pack() {
    window.PackShack = window.PackShack || {
      maker: 'tools', items: tools, item: function (k) { return state().items[k] || null; }, change: null,
      put: function (next) { change(function (all) { Object.keys(next).forEach(function (k) { if (next[k]) all['tools/' + k] = next[k]; else delete all['tools/' + k]; }); }); Object.keys(next).forEach(function (k) { if (next[k]) pick('tool', 'tools/' + k); }); },
      picture: function (k, url) { var o = state(), it = o.items['tools/' + k]; if (it) { it.pic = url; keep(o); if (document.body.dataset.part === 'kit') pics(); } },
      remove: function (k) { change(function (all) { delete all['tools/' + k]; }); }, open: function () { host.go('kit'); }, close: function () {}, say: say,
      flow: { back: function () { beside(-1); }, next: function () { on('sword'); }, view: view, here: function () { return document.body.dataset.part === 'sword'; } }
    };
  }

  // the maker's few words when something went wrong: plain text over the land, never a pop-up (the owner's call)
  function say(w) { var p = $('#k-say'); if (p && !p.closest('.is-on')) { p.remove(); p = null; } if (!p) $('#p-' + document.body.dataset.part).append(p = el('p', { id: 'k-say', class: 'k-say', role: 'status' })); p.textContent = w; clearTimeout(say.t); say.t = setTimeout(function () { p.textContent = ''; }, 3500); }

  /* ---- where they are: the parts, and Skip ---- */
  function beside(d) { var W = host.way.map(function (w) { return w[0]; }); host.go(W[W.indexOf(document.body.dataset.part) + d]); }
  function way(at) {
    var nav = el.apply(null, ['nav', { class: 'way', 'aria-label': 'Your character' }].concat(host.way.map(function (w) { return el('button', { type: 'button', 'aria-current': w[0] === at ? 'step' : false, title: w[1], 'aria-label': w[1], onclick: function () { if (w[0] !== at) host.go(w[0]); } }, icon(w[3]), el('span', {}, w[1])); })));
    return el('div', { class: 'top' }, nav, at !== 'kit' ? el('button', { type: 'button', class: 'k-skip', onclick: function () { beside(1); } }, 'Skip', icon('arrow_right')) : null);
  }

  /* ---- the 3D picture under the parts ---- */
  var view = el('div', { id: 'k-view' }), V = function () { return window.PackShackMaker && PackShackMaker.V; }, now = function () { return document.body.dataset.part; };
  function seat(glide) {   // where the part on show has room for it
    var part = $('#p-' + now()), s = part && $('.tm-stage', part), x = 0, y = 0, e = s; if (!s || !s.offsetWidth) return; for (; e && e !== part; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; }
    view.classList.toggle('glide', !!glide); view.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + s.offsetWidth + 'px;height:' + s.offsetHeight + 'px';
  }
  var seats = new ResizeObserver(function () { if (now() !== 'skin') seat(); });
  function set(o) {   // what the picture shows in a part: { pet: what flow/pet.js gives or null, shield: what flow/shield.js gives or null, raised, armed: a tool in the hand, left: first person looks at the shield, pad: buttons along the bottom }
    var v = V(); if (!v) return flat(); if (o.pet !== undefined) { if (o.pet) { v.pet.wear(o.pet); v.pose = o.pet.pose; } else v.pet.on = false; } if (o.shield !== undefined) { if (o.shield) v.shield.wear(o.shield); else v.shield.on = false; } if (o.raised != null) v.shield.raised = o.raised; v.left = !!o.left; if (v.behind && now() !== 'armor') v.behind = false; if (o.armed != null) v.armed = o.armed; if (o.pad != null) { v.pad = o.pad; v.mode = 'body'; } v.dirty = true;
  }
  // without a graphics card: the maker's own picture of the tool, and here one of the pet or the shield
  function flat() {
    var p = now(), me = p === 'pet' ? pet && pet.flat() : p === 'shield' ? shield && shield.flat() : p === 'armor' ? armor && (bare ? armor.flatBare() : armor.flat()) : p === 'kit' ? (armor && worn && (bare ? armor.flatBare() : armor.flatSaved())) || (pet && pet.flatSaved()) || (!armed() && shield && shield.flatSaved()) : null;
    Promise.resolve(me || null).then(function (c) { if (now() !== p) return; var old = $('#k-flat'); if (old) old.remove(); view.classList.toggle('is-flat', !!c || (p === 'kit' && !armed())); if (c) { c.id = 'k-flat'; view.append(c); } });
  }
  var armed = function () { return Object.keys(tools()).length > 0; };

  /* ---- a part that has to be fetched ---- */
  var once = {};
  function fetched(p, name, make) {   // make(box) puts it in and returns a promise
    if (once[p]) return once[p]; var sec = $('#p-' + p), room = el('div', { class: 'k-room', id: p === 'sword' ? 'bench' : false }, el('div', { class: 'k-wait' }, icon(name))); sec.textContent = ''; sec.append(way(p), room);
    once[p] = make(room).then(function () { seats.observe($('.tm-stage', sec)); });
    once[p].catch(function (e) { console.error(e); once[p] = null; sec.textContent = ''; sec.append(way(p), el('p', { class: 'k-sorry' }, 'This didn\'t load. ', el('button', { type: 'button', class: 'g-btn', onclick: function () { PART[p].open(); } }, 'Try again'))); });
    return once[p];
  }
  var maker = function () { return fetched('sword', 'sword', function () {
    pack(); $('.deck').insertBefore(view, $('.part'));
    return new Promise(function (ok) { var c = el('link', { rel: 'stylesheet', href: TOOLS + 'maker.css' }); c.onload = c.onerror = ok; document.head.insertBefore(c, $('#kit-css')); }).then(function () { return script(TOOLS + 'maker.js'); });
  }); };

  /* ---- the pet ---- */
  var pet = null;
  var petpart = function () { return maker().then(function () { return fetched('pet', 'dog', function (room) { return script('/skins/kit/pet.js').then(function () {
    pet = GrugFlowPet.pets({ items: function () { return state().items; }, put: put, back: function () { beside(-1); }, next: function () { on('pet'); }, home: function () { if (V()) V().home(); }, show: function (L) { if (now() === 'pet') set({ pet: L }); } });
    room.replaceChildren(pet.root); pet.draw();
  }); }); }); };

  /* ---- the shield ---- */
  var shield = null;
  var shieldpart = function () { return maker().then(function () { return fetched('shield', 'shield', function (room) { return script('/skins/kit/shield.js').then(function () {
    shield = GrugFlowShield.shields({ items: function () { return state().items; }, put: put, back: function () { beside(-1); }, next: function () { on('shield'); }, home: function () { if (V()) V().home(); },
      show: function (L) { if (now() === 'shield') set({ shield: L, left: true }); },
      hold: function (o) { var v = V(); if (now() !== 'shield') return; if (!v) return flat(); v.shield.raised = o.raised; if (v.mode !== o.view) { v.mode = o.view; v.home(); } view.classList.remove('is-hand'); v.pad = shield.pad; v.dirty = true; } });
    room.replaceChildren(shield.root); shield.draw();
  }); }); }); };
  // the one in the pack, on the character in another part. It is drawn in a worker, so it comes a moment later
  function guard(p, o) { if (!shield) return; shield.saved().then(function (L) { if (now() === p) { o.shield = L; set(o); } }); }

  /* ---- the armor ---- */
  var armor = null;
  var armorpart = function () { return maker().then(function () { return fetched('armor', 'armor_chestplate', function (room) { return script('/skins/kit/armor.js').then(function () {
    armor = GrugFlowArmor.armors({ items: function () { return state().items; }, put: put, back: function () { beside(-1); }, next: function () { on('armor'); }, home: function () { if (V()) V().home(); },
      show: function (L, name) { if (now() !== 'armor') return; if (seen && seen !== name) bare = false; seen = name; wear(L); }, turn: function (y) { var v = V(); if (now() !== 'armor') return; if (!v) return flat(); v.behind = y; v.home(); } });
    room.replaceChildren(armor.root); armor.draw(); suit();
  }); }); }); };
  /* what the character has on (worn), and the button that hides all of it for a look at the skin (the owner's wish, December 24, 2026). It only changes the picture: the pack keeps the armor.
     The same button in the same place in every part, as long as something is worn. Another armor picked while it is hidden shows itself. In the skin's own screens the character never wears any.
     A headpiece goes the same way: into worn, and off together with the armor */
  var worn = null, bare = false, seen = '';
  function wear(L) { worn = L; var v = V(); if (v) { v.player.dress(bare ? null : L); v.dirty = true; } else if (now() === 'armor' || now() === 'kit') flat(); eye(); }
  function eye() {
    var s = $('#p-' + now() + ' .tm-stage'), b = $('#k-wear'); if (!s || !worn) { if (b) b.remove(); return; }
    if (!b) b = el('button', { type: 'button', id: 'k-wear', class: 'tm-fx', 'data-f': 'wear', onclick: function () { bare = !bare; wear(worn); } }, icon('eye'), el('span', {}, 'Armor'));
    b.setAttribute('aria-pressed', String(!bare)); b.title = bare ? 'Show armor' : 'Hide armor'; var c = $('.k-wear', s); if (!c) s.append(c = el('div', { class: 'k-wear' })); if (b.parentNode !== c) c.append(b);
  }
  // the armor in the pack, on the character in every other part. Drawn in a worker, so it comes a moment later
  function suit() { var p = now(); if (armor && p !== 'armor') armor.saved().then(function (L) { if (now() !== 'armor') wear(L); }); }

  /* ---- the end: the skin, the pack, and what it may be used for ---- */
  var HOW = 'In Minecraft: Options, Resource Packs, Open Pack Folder. Drop it in there.', paid = false, size = 64, busy = false, got = {};
  function dl(name, blob) { var a = el('a', { href: URL.createObjectURL(blob), download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000); }
  function gameFor() { var g = { v: '1.20.1', format: 15 }; if (game) { g = GAME.java; NEEDS.forEach(function (n) { if (n.when(state().items)) g = n.java; }); } return g; }
  function fetchPack(b) {
    var items = state().items, teams = TEAMS.map(function (t) { return { src: t[1], list: Object.keys(some(t[0])) }; }).filter(function (t) { return t.list.length; }); if (busy || !teams.length) return;
    busy = true; var words = $('span', b), was = words.textContent, w = null, more = [], g = gameFor(), n = state().name, name = typeof n === 'string' ? n.trim().slice(0, 32) : '';
    var done = function (ok) { busy = false; if (w) w.terminate(); words.textContent = was; b.removeAttribute('aria-busy'); var how = $('#k-how'); how.hidden = false; how.classList.toggle('is-bad', !ok); how.textContent = ok ? HOW : 'That didn\'t work. Try again.'; if (!ok) return; got.pack = 1; b.classList.add('is-done'); };
    var next = function () {   // all but the last hand over their part, and the last puts the pack together
      var t = teams.shift(); try { w = new Worker(t.src); } catch (e) { return done(false); } w.onerror = function () { done(false); };
      w.onmessage = function (e) { var d = e.data; if (d.part) { more.push(d.part); w.terminate(); return next(); } if (d.zip) { pick('dl', 'pack'); dl((name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'my-pack') + '.zip', new Blob([d.zip], { type: 'application/zip' })); return done(true); } if (d.err) { console.error(d.err); done(false); } };
      w.postMessage({ n: 1, job: teams.length ? 'part' : 'pack', list: t.list.map(function (k) { return { key: k.split('/')[1], item: items[k] }; }), name: name, format: g.format, version: g.v, more: more });
    };
    b.setAttribute('aria-busy', 'true'); words.textContent = 'Making it'; next();
  }
  function pics() {   // what is in the pack, each a way back to it
    var T = tools(), items = state().items, box = $('#k-tools'); if (!box) return; box.textContent = '';
    var tile = function (it, name, ic, go) { var pic = /^data:image\/png;base64,[A-Za-z0-9+/=]{1,60000}$/.test(it.pic || '') ? it.pic : '', w = 'Change ' + String(it.name || name).slice(0, 40); box.append(el('button', { type: 'button', class: 'k-tool', title: w, 'aria-label': w, onclick: go }, pic ? el('img', { src: pic, alt: '', width: 96, height: 96 }) : icon(ic))); };
    if (items['pets/wolf']) tile(items['pets/wolf'], 'pet', 'dog', function () { host.go('pet'); });
    if (items['pets/wolf']) {   // the wolves' new voice comes with the pet: one press takes it out, another puts it back
      var loud = !!items['pets/cries']; box.append(el('button', { type: 'button', class: 'k-tool k-loud', title: loud ? 'New wolf sounds' : 'No new wolf sounds', 'aria-label': 'New wolf sounds', 'aria-pressed': String(loud), 'data-k': 'loud', onclick: function () { petpart().then(function () { pet.speak(!loud); }); } }, icon('speaker')));
    }
    Object.keys(T).slice(0, 6).forEach(function (k) { tile(T[k], k, 'sword', function () { if (window.PackShackMaker) PackShackMaker.open(k); host.go('sword'); }); });
    if (items['shields/shield']) tile(items['shields/shield'], 'shield', 'shield', function () { host.go('shield'); });
    var worn = Object.keys(items).filter(function (k) { return /^armor\/[a-z]+_(helmet|chestplate|leggings|boots)$/.test(k) && items[k].params; }), trim = Object.keys(items).filter(function (k) { return /^armor\/trim_\d+$/.test(k) && items[k].params; })[0], chest = worn.filter(function (k) { return /chestplate$/.test(k); })[0] || worn[0], dress = function () { host.go('armor'); };
    if (chest) tile(items[chest], 'armor', 'armor_chestplate', dress); if (trim) tile(items[trim], 'trim', 'magic_wand', dress);
    box.append(el('button', { type: 'button', class: 'k-tool k-more', title: 'Make another', 'aria-label': 'Make another tool', onclick: function () { if (window.PackShackMaker) PackShackMaker.again(); host.go('sword'); } }, icon('plus')));
  }
  function end() {
    var box = $('#p-kit'), skin = host.skin(), T = Object.keys(tools()).concat(Object.keys(some(/^shields\/shield$/))), all = mine().length, others = Object.keys(state().items).length - all, ver = gameFor().v, focus = document.activeElement && document.activeElement.dataset.k; if (skin && skin.sizes.indexOf(size) < 0) size = skin.sizes[0];
    var res = skin && skin.sizes.length > 1 ? el('div', { class: 'res k-res', 'data-r': size, role: 'group', 'aria-label': 'Skin size' }, sz(64, '8x'), sz(128, '16x')) : null;
    function sz(n, w) { return el('button', { type: 'button', 'aria-pressed': String(size === n), 'data-k': 'r' + n, onclick: function () { size = n; end(); } }, w); }
    var lic = function (p, name, by) { return el('button', { type: 'button', class: 'k-lic', role: 'radio', 'aria-checked': String(paid === p), 'data-k': 'l' + p, onclick: function () { paid = p; end(); } }, el('b', {}, name), el('small', {}, by)); };
    var card = el('div', { class: 'card k-card' }, el('h2', { id: 'h-kit' }, 'Your character is ready'),
      el('div', { class: 'k-row' }, el('div', { class: 'k-what' }, el('b', {}, 'Skin'), el('small', {}, !skin ? 'Make one first' : size === 128 ? 'Only for Bedrock' : 'For Java and Bedrock' + (skin.sizes.length > 1 ? '. 16x is only for Bedrock' : ''))), res, skin ? el('button', { type: 'button', class: 'g-btn g-btn--primary' + (got.skin ? ' is-done' : ''), 'data-k': 'skin', 'aria-label': 'Download skin', onclick: function () { skin.download(size); got.skin = 1; this.classList.add('is-done'); } }, icon('arrow_down_to_line'), el('span', {}, 'Download')) : el('button', { type: 'button', class: 'g-btn g-btn--primary', onclick: function () { host.go('skin'); } }, 'Make a skin')),
      el('div', { class: 'k-row' }, el('div', { class: 'k-what' }, el('b', {}, 'Resource pack'), el('small', {}, 'Java ' + ver)), all ? el('button', { type: 'button', class: 'g-btn g-btn--primary' + (got.pack ? ' is-done' : ''), 'data-k': 'pack', 'aria-label': 'Download pack', onclick: function () { fetchPack(this); } }, icon('arrow_down_to_line'), el('span', {}, 'Download')) : el('button', { type: 'button', class: 'g-btn g-btn--primary', onclick: function () { host.go('sword'); } }, 'Make a sword'), all ? el('div', { id: 'k-tools', class: 'k-tools' }) : null,
        el('p', { id: 'k-how', class: 'k-how', role: 'status', hidden: !got.pack }, HOW)),
      T.length ? el('div', { class: 'k-lics', role: 'radiogroup', 'aria-label': 'License' }, lic(false, 'Personal', 'Free. For playing and videos.'), lic(true, 'Commercial', 'For games you make.')) : null,
      T.length && paid ? el('p', { class: 'k-note' }, icon('cube'), el('span', {}, 'Game files for Unity, Unreal and Godot. ' + (game ? '$' + GAME_FILES.price + ' once, everything you make later included. ' : '') + 'Credit required. ', el('a', { href: '/pack-shack/finish/', target: '_blank', rel: 'noopener', 'data-k': 'buy', onclick: function () { var o = state(); o.lic = true; Object.keys(o.items).forEach(function (k) { if (/^(tools|shields)\//.test(k)) o.buy[k] = 1; }); if (!o.edition) o.edition = 'java'; keep(o); } }, 'Get the license'))) : null,
      all ? el('p', { class: 'k-note' }, icon('eye'), el('span', {}, 'These packs haven\'t been opened in Minecraft yet. Results may vary.')) : null,
      others > 0 ? el('p', { class: 'k-note' }, icon('backpack'), el('span', {}, 'There\'s more in your pack. ', el('a', { href: '/pack-shack/finish/' }, 'Get all of it'))) : null);
    if (!$('.side', box)) { box.textContent = ''; box.append(way('kit'), el('div', { class: 'k-room' }, el('div', { class: 'tm is-flow is-end' }, el('div', { class: 'tm-stage' }), el('div', { class: 'side' })))); seats.observe($('.tm-stage', box)); }
    $('.side', box).replaceChildren(card); pics(); if (focus) { var f = $('[data-k="' + focus + '"]', box); if (f) f.focus({ preventScroll: true }); }
  }
  var facts = null; function data() { return facts = facts || script('/static/pack-shack/data.js').then(function () { game = true; }, function () { facts = null; }); }   // the version and the license's price, from Pack Shack's own list

  // the skin again (it may be another one), then what the part shows
  function dressed(p, o) { seat(o.glide); suit(); return Promise.resolve(window.PackShackMaker && PackShackMaker.dress()).then(function () { if (now() === p) { set(o); if (V()) V().home(); } }); }
  var PART = {
    pet: { load: petpart, open: function (g) { return petpart().then(function () { if (now() !== 'pet') return; seat(g); pet.open(); return dressed('pet', { armed: armed(), pad: pet.pad, glide: g }); }, function () {}); } },
    sword: { load: maker, open: function (g) { return maker().then(function () { if (now() !== 'sword') return; seat(g); suit(); set({ pet: pet && pet.saved(), armed: true }); guard('sword', { raised: false }); if (window.PackShackMaker) return PackShackMaker.view(); }, function () {}); } },
    shield: { load: shieldpart, open: function (g) { return shieldpart().then(function () { if (now() !== 'shield') return; seat(g); shield.open(); return dressed('shield', { pet: pet && pet.saved(), armed: armed(), left: true, pad: shield.pad, glide: g }); }, function () {}); } },
    armor: { load: armorpart, open: function (g) { return armorpart().then(function () { if (now() !== 'armor') return; seat(g); armor.open(); guard('armor', { raised: false }); return dressed('armor', { pet: pet && pet.saved(), armed: armed(), pad: armor.pad, glide: g }); }, function () {}); } },
    kit: { load: data, open: function (g) { got.skin = 0; size = 64; end(); seat(g); return Promise.all([data(), petpart().catch(function () {}).then(shieldpart).catch(function () {}).then(armorpart).catch(function () {})]).then(function () { if (now() !== 'kit') return; end(); guard('kit', { raised: false }); return dressed('kit', { pet: pet && pet.saved(), armed: armed(), pad: 30, glide: g }); }); } }
  };
  return {
    /* h: { go(part), way: [[part, word]], skin() }  skin(): null, or { sizes: [64, 128], download(size) } */
    start: function (h) { host = h; pick('things', function () { return state().items; }); }, open: function (p, glide) { return PART[p].open(glide); },   // glide: from another part, not from the skin
    load: function () { return Object.keys(PART).reduce(function (q, p) { return q.then(PART[p].load); }, Promise.resolve()); }   // one after the other
  };
})();
