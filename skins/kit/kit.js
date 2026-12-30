/* The parts after the skin, inside the converter (/skins/). The owner's idea, December 24, 2026: one character made part by part, on one page, in the same landscape. The character asks
   three things (ASK): which animals, which weapons and gear, what for the home. Only what is picked becomes a part, and the end is where everything is picked up. Loaded when the
   skin is ready, never before.

   The sword maker is Pack Shack's own (src/minecraft/tool-maker/, built into static/pack-shack/tools/). It talks to a pack through window.PackShack; on Pack
   Shack's pages that is static/pack-shack/shack.js, here it is the small one below, on the same pack in this browser ('grug.packshack.v1'). So what is made
   here is in My pack over there too. PackShack.flow tells the maker that it is here: see-through, one screen high, Back and Next at its foot.

   One 3D picture (#k-view, the sword maker's own canvas) lies under all the parts. So the character stands still while a part slides away and the next one
   comes, and it has everything on that was made: the animals beside it, the tool and the shield in its hands, the armor on. A part keeps an empty .tm-stage where the picture should be
   (seat()), and set() says what is in it. others() puts on what the other parts made.

   The parts are in src/minecraft/flow/, built into this folder (the painting's is src/minecraft/painting-maker/page/step.js). Any part can be skipped, so nothing here may need a part
   before it. Another part: its line in WAY in index.html without `off`, and here a line in ASK (what is picked, the parts it brings, its things in the pack), in TEAMS (who makes the
   files) and in PART: load() puts it in $('#p-NAME') once, ahead of time, and open() is called when it is about to show. A line in ASK whose parts aren't there yet shows nowhere. */
window.GrugKit = (function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); }, TOOLS = '/static/pack-shack/tools/', KEY = 'grug.packshack.v1', host = null, game = null;
  var el = function (t, a) { var e = document.createElement(t); Object.keys(a || {}).forEach(function (k) { k === 'class' ? e.className = a[k] || '' : k.slice(0, 2) === 'on' ? e.addEventListener(k.slice(2), a[k]) : a[k] !== false && a[k] != null && e.setAttribute(k, a[k] === true ? '' : a[k]); }); [].slice.call(arguments, 2).forEach(function (c) { if (c) e.append(c); }); return e; };
  var icon = function (n) { var t = document.createElement('template'); t.innerHTML = GRUG.icon(n); return t.content.firstChild; };
  var script = function (src) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function () { s.remove(); no(new Error(src)); }; document.body.appendChild(s); }); };

  /* ---- the pack in this browser. Things of other makers in it are left alone ---- */
  function pick() { try { (window.GrugPicks = window.GrugPicks || []).push([].slice.call(arguments)); } catch (e) {} }   // for /skins/picks.js: what they choose, counted without names
  function kept(p) { var m = mem(), re = keysOf(p); delete m.skip[p]; if (p === 'sword') return again(p); Object.keys(m.aside).forEach(function (k) { if (re && re.test(k)) delete m.aside[k]; }); remember(); }   // it was made, not skipped: the other tools that were skipped before come back too
  function on(p) { pick('next', line(p)[2]); kept(p); if (leaving) return; left = p; beside(1); }   // a part's own Next
  function skip(p) { mem().skip[p] = 1; away(p); left = p; beside(1); }
  /* Somebody who leaves a part another way (the bar at the top, Finish now, Back, the browser's own buttons) keeps what they see, as with Next: the page calls this just before. It presses the part's Next, without going on.
     Not after Skip, and not in a part that was skipped before, as long as they only look */
  var leaving = false, left = '', touched = {};
  function leave(p) {
    var go = $('#p-' + p + ' [data-f=go]'), done = left === p; left = ''; if (done || !go || !keysOf(p) || mem().skip[p] && !touched[p]) { touched[p] = 0; return; }
    leaving = true; try { go.click(); } catch (e) { console.error(e); } leaving = false; touched[p] = 0;
  }
  function touch(e) { var s = e.target.closest && e.target.closest('.part'), p = s && s.id.slice(2); if (p && e.target.closest('.tm-body,.tm-tl .tm-pill,.tm-random,.tm-slot,.tm-m-one,.ar-kind')) touched[p] = 1; }
  document.addEventListener('click', touch, true); document.addEventListener('input', touch, true);   // first of all: a part draws its buttons anew after a click
  var held = null;   // no storage: at least until the page is closed
  function state() { var o = null; try { o = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} o = o && typeof o === 'object' ? o : held || {}; ['items', 'buy'].forEach(function (k) { if (!o[k] || typeof o[k] !== 'object') o[k] = {}; }); return o; }
  function keep(o) { held = o; try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  /* What is picked, kept in this browser: { want: { wolf: true }, skip: { shield: 1 }, aside: { a thing's place in the pack: the thing } }. What the pack has already when somebody comes is picked.
     What isn't picked or gets skipped is out of the pack (the owner's rule), wherever it was made, and there again, the same one, when it is picked again: it waits in `aside`, so nobody loses anything */
  var OWN = 'grug.flow.picks.v1', own = null;
  function mem() {
    if (own) return own; try { own = JSON.parse(localStorage.getItem(OWN)); } catch (e) {} if (!own || typeof own !== 'object') own = {}; ['want', 'skip', 'aside'].forEach(function (k) { if (!own[k] || typeof own[k] !== 'object') own[k] = {}; });
    var all = Object.keys(state().items); things().forEach(function (a) { if (all.some(function (k) { return a.steps.some(function (p) { return a.keys[p].test(k); }); })) own.want[a.id] = true; }); return own;
  }
  function remember() { try { localStorage.setItem(OWN, JSON.stringify(own)); } catch (e) {} }
  function mark(k) { delete mem().aside[k]; }   // a new one takes the place of the one that waits
  function keysOf(p) { var a = owner(p); return a ? a.keys[p] : null; }
  function away(p) { var m = mem(), re = keysOf(p), n = 0; if (!re) return; change(function (all) { Object.keys(all).forEach(function (k) { if (re.test(k) && all[k]) { m.aside[k] = all[k]; delete all[k]; n++; } }); }); remember(); return n; }
  function again(p) { var m = mem(), re = keysOf(p); if (!re) return; change(function (all) { Object.keys(m.aside).forEach(function (k) { if (!re.test(k)) return; if (!all[k]) all[k] = m.aside[k]; delete m.aside[k]; }); }); remember(); }
  function things() { return Object.keys(ASK).reduce(function (L, q) { return L.concat(ASK[q].list); }, []); }
  function choose(a, y) { mem().want[a.id] = y; a.steps.forEach(function (p) { if (!y) away(p); else if (!own.skip[p]) again(p); }); remember(); }
  function items() { return state().items; }
  function some(like) { var all = items(), o = {}; Object.keys(all).forEach(function (k) { if (like.test(k) && all[k] && all[k].params) o[k] = all[k]; }); return o; }
  function tools() { var all = some(/^tools\/[a-z]+_[a-z]+$/), o = {}; Object.keys(all).forEach(function (k) { o[k.slice(6)] = all[k]; }); return o; }
  // who makes the files, and of what. The tools go last: they put the pack together (static/pack-shack/shack.js does the same)
  var TEAMS = [[/^(pets|wolf-armor)\/[a-z_]+$/, '/static/pack-shack/pets/worker.js'], [/^horses\/horse_[1-7]$/, '/static/pack-shack/horses/worker.js'], [/^horse-armor\/(leather|iron|gold|diamond)$/, '/static/pack-shack/horse-armor/worker.js'], [/^shields\/shield$/, '/static/pack-shack/shields/worker.js'], [/^armor\/[a-z0-9_]+$/, '/static/pack-shack/armor/worker.js'], [/^headpieces\/carved_pumpkin$/, '/static/pack-shack/headpieces/worker.js'], [/^wands\/flint_and_steel$/, '/static/pack-shack/wands/worker.js'], [/^weapons\/(bow|crossbow)$/, '/static/pack-shack/weapons/worker.js'], [/^beds\/[a-z_]+$/, '/static/pack-shack/beds/worker.js'], [/^shulkers\/shulker_box$/, '/static/pack-shack/shulkers/worker.js'],
    [/^paintings\/[a-z0-9_]+$/, '/static/pack-shack/paintings/worker.js'], [/^tools\/[a-z]+_[a-z]+$/, TOOLS + 'worker.js']];
  function mine() { return TEAMS.reduce(function (n, t) { return n.concat(Object.keys(some(t[0]))); }, []); }
  function put(next) { Object.keys(next).forEach(mark); remember(); change(function (all) { Object.keys(next).forEach(function (k) { if (next[k]) all[k] = next[k]; else delete all[k]; }); }); }
  function change(f) { var o = state(); f(o.items); keep(o); faces(document); if (window.PackShack && PackShack.change) PackShack.change(); if (document.body.dataset.part === 'kit') end(); }
  function pack() {
    window.PackShack = window.PackShack || {
      maker: 'tools', items: tools, item: function (k) { return state().items[k] || null; }, change: null,
      put: function (next) { Object.keys(next).forEach(function (k) { mark('tools/' + k); }); remember(); change(function (all) { Object.keys(next).forEach(function (k) { if (next[k]) all['tools/' + k] = next[k]; else delete all['tools/' + k]; }); }); Object.keys(next).forEach(function (k) { if (next[k]) pick('tool', 'tools/' + k); }); },
      picture: function (k, url) { var o = state(), it = o.items['tools/' + k]; if (it) { it.pic = url; keep(o); if (document.body.dataset.part === 'kit') pics(); } },
      remove: function (k) { mark('tools/' + k); remember(); change(function (all) { delete all['tools/' + k]; }); }, open: function () { host.go('kit'); }, close: function () {}, say: say,
      flow: { back: function () { beside(-1); }, next: function () { on('sword'); }, view: view, here: function () { return document.body.dataset.part === 'sword'; } }
    };
  }

  // the maker's few words when something went wrong: plain text over the land, never a pop-up (the owner's call)
  function say(w) { var p = $('#k-say'); if (p && !p.closest('.is-on')) { p.remove(); p = null; } if (!p) $('#p-' + document.body.dataset.part).append(p = el('p', { id: 'k-say', class: 'k-say', role: 'status' })); p.textContent = w; clearTimeout(say.t); say.t = setTimeout(function () { p.textContent = ''; }, 3500); }

  /* ---- where they are: the parts, Skip, and Finish now ---- */
  var ids = function () { return host.way.map(function (w) { return w[0]; }); }, line = function (p) { return host.way[ids().indexOf(p)]; }, owner = function (p) { return things().filter(function (a) { return a.steps.indexOf(p) >= 0; })[0]; };
  // a part is on the way when what brings it was picked. The character, the questions, the end and a part that no question brings always are
  function wanted(p) { if (ASK[p]) return list(p).length > 0; var a = owner(p); return !a || !!mem().want[a.id]; }
  function beside(d) { var W = ids(), i = W.indexOf(now()) + d; while (W[i] && !wanted(W[i])) i += d; host.go(W[i]); }
  /* the bar: the character, the three questions and the end. Beside the one somebody is in stand its parts, each as a small picture of what was made in it (or its icon), and the one on show with its name. So it has room for
     every part there is, and nothing slides or is cut off. On phones the pictures have a line of their own. A question's word leads to it: more can be picked there, or taken off */
  function group(at) { var g = 'skin'; host.way.some(function (w) { if (ASK[w[0]]) g = w[0]; return w[0] === at; }); return at === 'kit' ? '' : g; }
  function way(at) {
    var on = group(at), to = function (p) { return function () { if (p !== at) host.go(p); }; }, now = function (p) { return p === at ? 'step' : false; };
    var word = function (w) { return el('button', { type: 'button', class: w[0] === on ? 'is-in' : false, 'aria-current': now(w[0]), title: w[1], 'aria-label': w[1], onclick: to(w[0]) }, icon(w[3]), el('span', {}, w[1])); };
    var row = el('div', {}); host.way.forEach(function (w) {
      if (w[0] === 'skin' || ASK[w[0]] && list(w[0]).length) row.append(word(w)); if (w[0] !== on || at === on) return; var L = host.way.filter(function (x) { return x[0] !== on && x[0] !== 'kit' && group(x[0]) === on && wanted(x[0]); });
      row.append(el.apply(null, ['span', { class: 'w-steps', role: 'group', 'aria-label': w[1] }].concat(L.map(function (x) { return el('button', { type: 'button', 'aria-current': now(x[0]), title: x[1], 'aria-label': x[1], onclick: to(x[0]) }, el('i', { class: 'w-pic', 'data-p': x[0] }), el('span', {}, x[1])); }))));
    });
    var nav = el('nav', { class: 'way', 'aria-label': 'Your character' }, row, at === 'kit' ? word(line('kit')) : el('button', { type: 'button', class: 'k-end', onclick: function () { host.go('kit'); } }, 'Finish now', icon('arrow_right')));
    faces(nav); return el('div', { class: 'top' + (at !== on && at !== 'kit' ? ' has-steps' : '') }, nav, at !== 'kit' && !ASK[at] ? el('button', { type: 'button', class: 'k-skip', onclick: function () { skip(at); } }, 'Skip', icon('arrow_right')) : null);
  }
  // the small pictures: of the thing in the pack
  function face(p) { var all = items(), re = keysOf(p), K = re ? Object.keys(all).filter(function (k) { return re.test(k) && !/^paintings\/back/.test(k) && all[k] && /^data:image\/png;base64,[A-Za-z0-9+/=]{1,60000}$/.test(all[k].pic || ''); }) : [], k = p === 'sword' ? K[K.length - 1] : K.filter(function (k) { return /chestplate$/.test(k); })[0] || K[0]; return k ? all[k].pic : ''; }
  function faces(box) { [].forEach.call(box.querySelectorAll('.w-pic'), function (i) { var p = i.dataset.p, src = face(p); if (i.src === src) return; i.src = src; i.textContent = ''; i.append(src ? el('img', { src: src, alt: '' }) : icon(line(p)[3])); }); }
  function bar(p) { var old = $('#p-' + p + ' > .top'); if (old) old.replaceWith(way(p)); }

  /* ---- the 3D picture under the parts ---- */
  var view = el('div', { id: 'k-view' }), V = function () { return window.PackShackMaker && PackShackMaker.V; }, now = function () { return document.body.dataset.part; };
  function seat(glide) {   // where the part on show has room for it
    var part = $('#p-' + now()), s = part && $('.tm-stage', part), x = 0, y = 0, e = s; if (!s || !s.offsetWidth) return; for (; e && e !== part; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; }
    view.classList.toggle('glide', !!glide); view.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + s.offsetWidth + 'px;height:' + s.offsetHeight + 'px';
  }
  var seats = new ResizeObserver(function () { if (now() !== 'skin') seat(); });
  function set(o) {   // what the picture shows: { pet, cat: what flow/animals.js gives, or null, horse: what flow/horses.js gives, or null, shield: what flow/shield.js gives, or null, wand: what flow/wand.js gives, or null, gun: what flow/weapon.js gives, or null, stand: what flow/shulker.js or bed.js gives, or null, raised, armed: a tool in the hand, left: first person looks at the shield, pad: buttons along the bottom }
    var v = V(); if (!v) return flat(); if (o.pet !== undefined) { if (o.pet) { v.pet.wear(o.pet); v.pose = o.pet.pose; } else v.pet.on = false; } if (o.cat !== undefined) { if (o.cat) { v.cat.wear(o.cat); v.sits = o.cat.pose; } else v.cat.on = false; } if (o.horse !== undefined) { if (o.horse) v.horse.wear(o.horse); else v.horse.on = false; }
    if (o.shield !== undefined) { if (o.shield) v.shield.wear(o.shield); else v.shield.on = false; } if (o.wand !== undefined) { if (o.wand) v.wand.wear(o.wand); else v.wand.on = false; } if (o.gun !== undefined) { if (o.gun) v.gun.wear(o.gun); else v.gun.on = false; } if (o.stand !== undefined) { if (o.stand) v.stand.wear(o.stand); else v.stand.on = false; } if (o.raised != null) v.shield.raised = o.raised; if (o.left != null) v.left = o.left; if (o.armed != null) v.armed = o.armed; if (o.pad != null) { v.pad = o.pad; v.mode = 'body'; } v.dirty = true;
  }
  // without a graphics card: the maker's own picture of the tool, and here one of what is being made. The questions and the end show the character
  function flat() {
    var p = now(), M = MADE, a = M.armor, talk = !!ASK[p] || p === 'kit', me = p === 'armor' ? a && (bare ? a.flatBare() : a.flat()) : M[p] ? M[p].flat() : !talk ? null : suit && a ? (bare ? a.flatBare() : a.flatSaved()) : crown && M.headpiece && !bare ? M.headpiece.flatSaved() : p === 'kit' && armed() ? null : armorpart().then(function () { return MADE.armor.flatBare(); });
    Promise.resolve(me || null).then(function (c) { if (now() !== p) return; var old = $('#k-flat'); if (old) old.remove(); view.classList.toggle('is-flat', !!c || p !== 'sword' && !(p === 'kit' && armed())); if (c) { c.id = 'k-flat'; view.append(c); } }, function () {});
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

  /* ---- the parts that were made for this page. MADE: what each gives back: { root, draw, open, saved, flat, flatSaved, pad } ---- */
  var MADE = {}, files = {}, file = function (src) { return files[src] = files[src] || script(src).catch(function (e) { files[src] = null; throw e; }); };
  function part(p, src, make) {   // make(what every part gets from here) -> the part
    return function () { return maker().then(function () { return fetched(p, line(p)[3], function (room) { return file(src).then(function () {
      var m = make({ items: items, put: put, back: function () { beside(-1); }, next: function () { on(p); }, home: function () { if (V()) V().home(); } }); MADE[p] = m; room.replaceChildren(m.root); m.draw();
    }); }); }); };
  }
  var give = function (h, o) { return Object.assign(h, o); }, if3 = function (p, f) { return function (a) { var v = V(); if (now() !== p) return; if (!v) return flat(); f(v, a); }; };   // only for the part on show, and only in 3D
  var eyes = function (p) { return function (m) { var v = V(); if (now() !== p) return; if (!v) return flat(); if (v.mode !== m) { v.mode = m; v.home(); } view.classList.remove('is-hand'); v.pad = MADE[p].pad; v.dirty = true; }; };   // from the player's own eyes, or the player
  var KIT = '/skins/kit/', PAINT = '/static/pack-shack/paintings/', turn = function (p) { return if3(p, function (v, y) { v.behind = y; v.home(); }); };
  var petpart = part('pet', KIT + 'pet.js', function (h) { return GrugFlowPet.pets(give(h, { show: function (L) { if (now() === 'pet') set({ pet: L }); } })); });
  var platepart = part('plate', KIT + 'pet.js', function (h) { return GrugFlowPet.plates(give(h, { show: function (L) { if (now() === 'plate') set({ pet: L }); } })); });
  var catpart = part('cat', KIT + 'pet.js', function (h) { return GrugFlowPet.cats(give(h, { show: function (L) { if (now() === 'cat') set({ cat: L }); } })); });
  var horsepart = part('horse', KIT + 'horse.js', function (h) { var m = GrugFlowHorse.horses(give(h, { show: function (L) { if (now() === 'horse') set({ horse: L }); } })); m.saved = function () { return GrugFlowHorse.rider(h); }; return m; });
  var bardpart = part('barding', KIT + 'horse.js', function (h) { var m = GrugFlowHorse.bardings(give(h, { show: function (L) { if (now() === 'barding') set({ horse: L }); } })); m.saved = function () { return GrugFlowHorse.rider(h); }; return m; });
  var shieldpart = part('shield', KIT + 'shield.js', function (h) { return GrugFlowShield.shields(give(h, { show: function (L) { if (now() === 'shield') set({ shield: L, left: true }); }, hold: function (o) { if (V() && now() === 'shield') V().shield.raised = o.raised; eyes('shield')(o.view); } })); });
  var armorpart = part('armor', KIT + 'armor.js', function (h) { return GrugFlowArmor.armors(give(h, { show: function (L, name) { if (now() !== 'armor') return; if (seen && seen !== name) bare = false; seen = name; suit = L; wear(); }, turn: turn('armor') })); });
  var headpart = part('headpiece', KIT + 'headpiece.js', function (h) { return GrugFlowHeadpiece.headpieces(give(h, { show: function (d, name) { if (now() !== 'headpiece') return; if (seen && seen !== name) bare = false; seen = name; crown = d; wear(); }, turn: turn('headpiece') })); });
  var wandpart = part('wand', KIT + 'wand.js', function (h) { return GrugFlowWand.wands(give(h, { show: function (d) { if (now() === 'wand') set({ wand: d }); }, hold: eyes('wand'), swing: function () { if (V()) V().swing(performance.now()); } })); });
  var gunpart = part('bow', KIT + 'weapon.js', function (h) { var give2 = function (L, at) { return L && { steps: L, kind: at || 'bow', arms: GrugFlowWeapon.arms, eyes: GrugFlowWeapon.eyes }; }, m = GrugFlowWeapon.weapons(give(h, { show: function (L, at) { if (now() === 'bow') set({ gun: give2(L, at) }); }, hold: eyes('bow'), load: function () { if (V()) V().gun.load(); } })), was = m.saved, last = [null, null]; m.saved = function () { return was().then(function (d) { if (last[0] !== d) last = [d, d && give2([{ groups: d.groups, display: d.display, use: 'rest', t: 0, at: 0 }])]; return last[1]; }); }; return m; });
  var onland = function (p, make) { return part(p, KIT + p + '.js', function (h) { return make(give(h, { show: function (d) { if (now() === p) set({ stand: d }); }, open: function (y) { if (V()) { V().stand.open(y); V().dirty = true; } } })); }); };   // things that stand on the ground
  var shulkerpart = onland('shulker', function (h) { return GrugFlowShulker.shulkers(h); }), bedpart = onland('bed', function (h) { return GrugFlowBed.beds(h); });
  // the painting lies over the picture, so nothing goes into it. Its Next isn't counted
  var paintpart = part('painting', PAINT + 'step.js', function (h) { document.head.append(el('link', { rel: 'stylesheet', href: PAINT + 'step.css' })); return GrugFlowPainting.paintings(give(h, { next: function () { kept('painting'); if (leaving) return; left = 'painting'; beside(1); } })); });

  /* what the character has on: the armor (suit) and the headpiece (crown), and the button that hides all of it for a look at the skin (the owner's wish, December 24, 2026). It only changes the picture: the pack
     keeps both. The same button in the same place in every part, as long as something is worn. Another one picked while they are hidden shows itself. In the skin's own screens the character never wears any.
     A headpiece goes where the helmet goes, as in the game: the painted helmet is off while it is on, but not in the armor's own part, where the helmet is being made */
  var suit = null, crown = null, bare = false, seen = '';
  function wear() {
    var v = V(), C = now() !== 'armor' && crown; if (v) { v.player.dress(bare || !suit ? null : C ? suit.map(function (L) { var s = Object.assign({}, L.shapes); delete s.head; return Object.assign({}, L, { shapes: s }); }) : suit); if (C && !bare) v.crown.wear(C); else v.crown.on = false; v.dirty = true; } else if (now() === 'armor' || now() === 'headpiece' || now() === 'kit' || ASK[now()]) flat();
    document.body.classList.toggle('is-tall', !!C && !bare); eye(!!suit || !!C, suit ? 'Armor' : 'Headpiece');
  }
  function eye(any, name) {
    var s = $('#p-' + now() + ' .tm-stage'), b = $('#k-wear'); if (!s || !any || now() === 'painting') { if (b) b.remove(); return; }
    if (!b) b = el('button', { type: 'button', id: 'k-wear', class: 'tm-fx', 'data-f': 'wear', onclick: function () { bare = !bare; wear(); } }, icon('eye'), el('span', {}));
    $('span', b).textContent = name; b.setAttribute('aria-pressed', String(!bare)); b.title = (bare ? 'Show ' : 'Hide ') + name.toLowerCase(); var c = $('.k-wear', s); if (!c) s.append(c = el('div', { class: 'k-wear' })); if (b.parentNode !== c) c.append(b);
  }
  /* what the other parts made, on the character in this one. The shield, the armor, the headpiece and the flint and steel are drawn in workers, so they come a moment later. One hand holds the tool or, without one, the gun or bow, or the flint and steel */
  function others(p) {
    if (V()) V().lead = p === 'horse' || p === 'barding';   // the horse comes to the front where it is made
    var M = MADE, late = function (k, f) { if (k === p) return; if (!M[k]) return f(null); M[k].saved().then(function (L) { if (now() === p) f(L); }); }, o = { armed: p === 'sword' || p !== 'wand' && p !== 'bow' && armed() };
    if (p !== 'bed' && p !== 'shulker') o.stand = null; if (p !== 'pet' && p !== 'plate') o.pet = p !== 'horse' && p !== 'barding' && p !== 'bed' && p !== 'shulker' && M.pet && M.pet.saved() || null; /* it would stand in front of the horse, or in the bed's place there */ if (p !== 'cat') o.cat = M.cat && M.cat.saved() || null; if (p === 'sword' || p === 'bow') o.wand = null; if (p === 'sword' || p === 'wand') o.gun = null; set(o);
    if (p !== 'horse' && p !== 'barding') late(M.horse ? 'horse' : 'barding', function (L) { set({ horse: L }); }); if (p === 'bow') set({ shield: null }); /* both hands are needed there */ else late('shield', function (L) { set({ shield: L, raised: false }); }); late('armor', function (L) { suit = L; wear(); }); late('headpiece', function (L) { crown = L; wear(); }); if (p !== 'sword' && p !== 'bow') late('wand', function (L) { set({ wand: armed() ? null : L }); }); if (p !== 'sword' && p !== 'wand') late('bow', function (L) { set({ gun: armed() ? null : L }); });
  }

  /* ---- what the character asks: which animals, which gear, what for the home. Only what is picked becomes a part ----
     A thing: its name, its color, its picture in static/pack-shack/pics/, its pattern, its icon, and the parts it brings, each with its things in the pack. It is there as soon as its first part is in WAY (index.html) and in PART:
     the ones to come wait here with what they need, and nobody meets them before (the owner's call: never a choice that does nothing) */
  var T = function (id, name, accent, pic, pattern, ic, parts) { return { id: id, name: name, accent: accent, pic: pic, pattern: pattern, icon: ic, steps: Object.keys(parts), keys: parts }; };
  var ASK = {
    animals: { say: function (L) { return 'Want to customize your ' + L.map(function (a) { return a.name.toLowerCase(); }).join(', ').replace(/, ([^,]*)$/, ' or $1') + '?'; }, list: [
      T('wolf', 'Wolf', 'teal', 'pets', 'voronoi', 'dog', { pet: /^pets\/(wolf\w*|collar|cries)$/, plate: /^wolf-armor\/\w+$/ }), T('cat', 'Cat', 'orange', 'cats', 'diamond', 'cat', { cat: /^pets\/(cats|cries_cat)$/ }), T('horse', 'Horse', 'yellow', 'horses', 'voronoi', 'chess_knight', { horse: /^horses\/horse_[1-7]$/, barding: /^horse-armor\/(leather|iron|gold|diamond)$/ })] },
    gear: { say: function () { return 'Want to customize your weapons and gear?'; }, list: [
      T('sword', 'Sword and tools', 'blue', 'tools', 'weapon', 'sword', { sword: /^tools\// }), T('shield', 'Shield', 'yellow', 'shields', 'metal', 'shield', { shield: /^shields\// }), T('armor', 'Armor', 'lime', 'armor', 'metal', 'armor_chestplate', { armor: /^armor\// }),
      T('headpiece', 'Headpiece', 'orange', 'headpieces', 'diamond', 'armor_helmet', { headpiece: /^headpieces\// }), T('wand', 'Flint and steel', 'purple', 'wands', 'flame', 'fire', { wand: /^wands\// }), T('bow', 'Guns and bows', 'green', 'weapons', 'spark', 'bow_and_arrow', { bow: /^weapons\/(bow|crossbow)$/ })] },
    home: { say: function () { return 'Want to customize your home?'; }, list: [
      T('painting', 'Paintings', 'pink', 'paintings', 'voronoi', 'image', { painting: /^paintings\// }), T('bed', 'Beds', 'blue', 'beds', 'diamond', 'moon', { bed: /^beds\// }), T('shulker', 'Shulker boxes', 'purple', 'shulkers', 'metal', 'box', { shulker: /^shulkers\// })] }
  }, asks = {}, list = function (q) { return ASK[q].list; };
  function settle() { Object.keys(ASK).forEach(function (q) { ASK[q].list = ASK[q].list.filter(function (a) { a.steps = a.steps.filter(function (s) { return PART[s] && line(s); }); return a.steps.length > 0; }); }); }
  function askpart(p) { return maker().then(function () { if (asks[p]) return; var q = ASK[p], sec = $('#p-' + p), next = el('span', {}), L = list(p);
    var tiles = L.map(function (a) { return el('button', { type: 'button', class: 'q-one', 'data-g-accent': a.accent, 'aria-pressed': 'false', 'data-f': a.id, onclick: function () { choose(a, !mem().want[a.id]); tell(); bar(p); others(p); ahead(); } }, el('span', { class: 'g-pattern', 'data-g-pattern': a.pattern }), el('img', { src: '/static/pack-shack/pics/' + a.pic + '.webp', alt: '' }), el('b', {}, a.name), el('i', { class: 'q-tick' }, icon('checkmark'))); });
    function tell() { var n = 0; tiles.forEach(function (b, i) { var y = !!mem().want[L[i].id]; n += y; b.setAttribute('aria-pressed', String(y)); }); next.textContent = n ? 'Next' : 'No thanks'; }
    sec.append(way(p), el('div', { class: 'k-room' }, el('div', { class: 'tm is-flow is-ask' }, el('div', { class: 'tm-stage' }, el('p', { class: 'q-say', id: 'q-' + p }, q.say(L))), el('div', { class: 'tm-side g-card' }, el.apply(null, ['div', { class: 'q-all', role: 'group', 'aria-labelledby': 'q-' + p, 'data-n': L.length }].concat(tiles)), el('div', { class: 'tm-foot' }, el('div', { class: 'tm-go' }, el('button', { type: 'button', class: 'g-btn g-btn--icon g-btn--lg', title: 'Back', 'aria-label': 'Back', onclick: function () { beside(-1); } }, icon('arrow_left')), el('button', { type: 'button', class: 'g-btn g-btn--primary g-btn--lg', 'data-f': 'go', onclick: function () { pick('want', p, L.filter(function (a) { return mem().want[a.id]; }).map(function (a) { return a.id; })); beside(1); } }, next)))))));
    asks[p] = tell; tell(); if (window.GRUG && GRUG.patterns) GRUG.patterns(sec); seats.observe($('.tm-stage', sec));
  }); }

  /* ---- fetching ahead: what the character has on already, then what was picked, from here on. One after the other, and nothing that nobody asked for ---- */
  var loading = false, done = {};
  function made(a) { return Object.keys(items()).some(function (k) { return a.steps.some(function (p) { return a.keys[p].test(k); }); }); }
  function ahead() {
    if (loading || !host) return; var W = ids(), at = W.indexOf(now()), has = things().filter(made).reduce(function (n, a) { return n.concat(a.steps); }, []), next = W.slice(at).concat(W.slice(1, Math.max(1, at))).filter(function (p) { return p !== 'skin' && wanted(p); });
    var p = has.concat(next).filter(function (p) { return PART[p] && !done[p]; })[0]; if (!p) return; loading = true; done[p] = 1;
    PART[p].load().then(function () { if (has.indexOf(p) >= 0 && now() !== 'skin' && now() !== p) others(now()); }, function () { done[p] = 0; }).then(function () { loading = false; if (done[p]) ahead(); });
  }

  function asking(p) { return { load: function () { return askpart(p); }, open: function (g) { return askpart(p).then(function () { if (now() !== p) return; seat(g); asks[p](); return dressed(p, { pad: 16, left: false, glide: g }); }, function (e) { console.error(e); }); } }; }

  /* ---- the end: the skin, the pack, and what it may be used for ---- */
  var HOW = 'In Minecraft: Options, Resource Packs, Open Pack Folder. Drop it in there.', paid = false, size = 64, busy = false, got = {};
  function dl(name, blob) { var a = el('a', { href: URL.createObjectURL(blob), download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000); }
  function gameFor() { var g = { v: '1.20.1', format: 15 }; if (game) { g = GAME.java; NEEDS.forEach(function (n) { if (n.when(items())) g = n.java; }); } return g; }
  function fetchPack(b) {
    var all = items(), teams = TEAMS.map(function (t) { return { src: t[1], list: Object.keys(some(t[0])) }; }).filter(function (t) { return t.list.length; }); if (busy || !teams.length) return;
    busy = true; var words = $('span', b), was = words.textContent, w = null, more = [], g = gameFor(), n = state().name, name = typeof n === 'string' ? n.trim().slice(0, 32) : '';
    var done = function (ok) { busy = false; if (w) w.terminate(); words.textContent = was; b.removeAttribute('aria-busy'); var how = $('#k-how'); how.hidden = false; how.classList.toggle('is-bad', !ok); how.textContent = ok ? HOW : 'That didn\'t work. Try again.'; if (!ok) return; got.pack = 1; b.classList.add('is-done'); };
    var next = function () {   // all but the last hand over their part, and the last puts the pack together
      var t = teams.shift(); try { w = new Worker(t.src); } catch (e) { return done(false); } w.onerror = function () { done(false); };
      w.onmessage = function (e) { var d = e.data; if (d.part) { more.push(d.part); w.terminate(); return next(); } if (d.zip) { pick('dl', 'pack'); dl((name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'my-pack') + '.zip', new Blob([d.zip], { type: 'application/zip' })); return done(true); } if (d.err) { console.error(d.err); done(false); } };
      w.postMessage({ n: 1, job: teams.length ? 'part' : 'pack', list: t.list.map(function (k) { return { key: k.split('/')[1], item: all[k] }; }), name: name, format: g.format, version: g.v, more: more });
    };
    b.setAttribute('aria-busy', 'true'); words.textContent = 'Making it'; next();
  }
  function pics() {   // what is in the pack, each a way back to it
    var T = tools(), all = items(), box = $('#k-tools'); if (!box) return; box.textContent = '';
    var tile = function (it, name, ic, go) { var pic = /^data:image\/png;base64,[A-Za-z0-9+/=]{1,60000}$/.test(it.pic || '') ? it.pic : '', w = 'Change ' + String(it.name || name).slice(0, 40); box.append(el('button', { type: 'button', class: 'k-tool', title: w, 'aria-label': w, onclick: go }, pic ? el('img', { src: pic, alt: '', width: 96, height: 96 }) : icon(ic))); };
    var to = function (p) { return function () { host.go(p); }; }, W = all['pets/wolf'], C = all['pets/cats'], names = Object.keys(T);
    if (W) tile(W, 'wolf', 'dog', to('pet')); if (all['wolf-armor/wolf_armor']) tile(all['wolf-armor/wolf_armor'], 'wolf armor', 'bone', to('plate')); if (C) tile(C, 'cat', 'cat', to('cat'));
    if (W || C) {   // the animals' new voices come with them: one press takes them out, another puts them back
      var loud = !!(all['pets/cries'] || all['pets/cries_cat']); box.append(el('button', { type: 'button', class: 'k-tool k-loud', title: loud ? 'New animal sounds' : 'No new animal sounds', 'aria-label': 'New animal sounds', 'aria-pressed': String(loud), 'data-k': 'loud', onclick: function () { (W ? petpart().then(function () { MADE.pet.speak(!loud); }) : Promise.resolve()).then(function () { return C && catpart().then(function () { MADE.cat.speak(!loud); }); }); } }, icon('speaker')));
    }
    var H = Object.keys(some(/^horses\/horse_[1-7]$/)).sort()[0], B = Object.keys(some(/^horse-armor\/\w+$/)).sort()[0]; if (H) tile(all[H], 'horse', 'chess_knight', to('horse')); if (B) tile(all[B], 'horse armor', 'armor_chestplate', to('barding'));
    names.slice(0, names.length > 5 ? 4 : 5).forEach(function (k) { tile(T[k], k, 'sword', function () { if (window.PackShackMaker) PackShackMaker.open(k); host.go('sword'); }); });
    if (names.length > 5) box.append(el('a', { class: 'k-tool k-plus', href: '/pack-shack/finish/', title: 'All ' + names.length + ' tools', 'aria-label': 'All ' + names.length + ' tools' }, '+' + (names.length - 4)));
    if (all['shields/shield']) tile(all['shields/shield'], 'shield', 'shield', to('shield'));
    var worn = Object.keys(some(/^armor\/[a-z]+_(helmet|chestplate|leggings|boots)$/)), trim = Object.keys(some(/^armor\/trim_\d+$/))[0], chest = worn.filter(function (k) { return /chestplate$/.test(k); })[0] || worn[0], paint = Object.keys(some(/^paintings\/(?!back)/))[0];
    if (chest) tile(all[chest], 'armor', 'armor_chestplate', to('armor')); if (trim) tile(all[trim], 'trim', 'magic_wand', to('armor'));
    [['weapons/bow', 'bow', 'bow_and_arrow', 'bow'], ['weapons/crossbow', 'crossbow', 'bow_and_arrow', 'bow'], ['headpieces/carved_pumpkin', 'headpiece', 'armor_helmet', 'headpiece'], ['wands/flint_and_steel', 'flint and steel', 'fire', 'wand'], [Object.keys(some(/^beds\//))[0], 'bed', 'moon', 'bed'], ['shulkers/shulker_box', 'shulker box', 'box', 'shulker']].forEach(function (x) { if (all[x[0]]) tile(all[x[0]], x[1], x[2], to(x[3])); }); if (paint) tile(all[paint], 'painting', 'image', to('painting'));
    box.append(el('button', { type: 'button', class: 'k-tool k-more', title: 'Add more', 'aria-label': 'Add more', onclick: to('gear') }, icon('plus')));
  }
  function end() {
    var box = $('#p-kit'), skin = host.skin(), T = Object.keys(tools()).concat(Object.keys(some(/^shields\/shield$/))), all = mine().length, more = Object.keys(items()).length - all, ver = gameFor().v, focus = document.activeElement && document.activeElement.dataset.k; if (skin && skin.sizes.indexOf(size) < 0) size = skin.sizes[0];
    var res = skin && skin.sizes.length > 1 ? el('div', { class: 'res k-res', 'data-r': size, role: 'group', 'aria-label': 'Skin size' }, sz(64, '8x'), sz(128, '16x')) : null;
    function sz(n, w) { return el('button', { type: 'button', 'aria-pressed': String(size === n), 'data-k': 'r' + n, onclick: function () { size = n; end(); } }, w); }
    var lic = function (p, name, by) { return el('button', { type: 'button', class: 'k-lic', role: 'radio', 'aria-checked': String(paid === p), 'data-k': 'l' + p, onclick: function () { paid = p; end(); } }, el('b', {}, name), el('small', {}, by)); };
    var card = el('div', { class: 'card k-card' }, el('h2', { id: 'h-kit' }, 'Your character is ready'),
      el('div', { class: 'k-row' }, el('div', { class: 'k-what' }, el('b', {}, 'Skin'), el('small', {}, !skin ? 'Make one first' : size === 128 ? 'Only for Bedrock' : 'For Java and Bedrock' + (skin.sizes.length > 1 ? '. 16x is only for Bedrock' : ''))), res, skin ? el('button', { type: 'button', class: 'g-btn g-btn--primary' + (got.skin ? ' is-done' : ''), 'data-k': 'skin', 'aria-label': 'Watch ad and download the skin', onclick: function () { skin.download(size); got.skin = 1; this.classList.add('is-done'); } }, icon('arrow_down_to_line'), el('span', {}, 'Watch ad and download')) : el('button', { type: 'button', class: 'g-btn g-btn--primary', onclick: function () { host.go('skin'); } }, 'Make a skin')),
      el('div', { class: 'k-row' }, el('div', { class: 'k-what' }, el('b', {}, 'Resource pack'), el('small', {}, 'Java ' + ver)), all ? el('button', { type: 'button', class: 'g-btn g-btn--primary' + (got.pack ? ' is-done' : ''), 'data-k': 'pack', 'aria-label': 'Download pack', onclick: function () { fetchPack(this); } }, icon('arrow_down_to_line'), el('span', {}, 'Download')) : el('button', { type: 'button', class: 'g-btn g-btn--primary', onclick: function () { host.go('animals'); } }, 'Make something'), all ? el('div', { id: 'k-tools', class: 'k-tools' }) : null,
        el('p', { id: 'k-how', class: 'k-how', role: 'status', hidden: !got.pack }, HOW)),
      T.length ? el('div', { class: 'k-lics', role: 'radiogroup', 'aria-label': 'License' }, lic(false, 'Personal', 'Free. For playing and videos.'), lic(true, 'Commercial', 'For games you make.')) : null,
      T.length && paid ? el('p', { class: 'k-note' }, icon('cube'), el('span', {}, 'Game files for Unity, Unreal and Godot. ' + (game ? '$' + GAME_FILES.price + ' once, everything you make later included. ' : '') + 'Credit required. ', el('a', { href: '/pack-shack/finish/', target: '_blank', rel: 'noopener', 'data-k': 'buy', onclick: function () { var o = state(); o.lic = true; Object.keys(o.items).forEach(function (k) { if (/^(tools|shields)\//.test(k)) o.buy[k] = 1; }); if (!o.edition) o.edition = 'java'; keep(o); } }, 'Get the license'))) : null,
      all ? el('p', { class: 'k-note' }, icon('eye'), el('span', {}, 'These packs haven\'t been opened in Minecraft yet. Results may vary.')) : null,
      more > 0 ? el('p', { class: 'k-note' }, icon('backpack'), el('span', {}, 'There\'s more in your pack. ', el('a', { href: '/pack-shack/finish/' }, 'Get all of it'))) : null);
    if (!$('.side', box)) { box.textContent = ''; box.append(way('kit'), el('div', { class: 'k-room' }, el('div', { class: 'tm is-flow is-end' }, el('div', { class: 'tm-stage' }), el('div', { class: 'side' })))); seats.observe($('.tm-stage', box)); }
    $('.side', box).replaceChildren(card); pics(); if (focus) { var f = $('[data-k="' + focus + '"]', box); if (f) f.focus({ preventScroll: true }); }
  }
  var facts = null; function data() { return facts = facts || script('/static/pack-shack/data.js').then(function () { game = true; }, function () { facts = null; }); }   // the version and the license's price, from Pack Shack's own list

  /* a part shows: its bar anew, its room for the picture, what is on the character, and the camera at home. near: how close it stands. o: what set() takes */
  function dressed(p, o, near) { seat(o.glide); others(p); return Promise.resolve(window.PackShackMaker && PackShackMaker.dress()).then(function () { var v = V(); if (now() !== p) return; if (v) { v.close = near || 1; v.behind = false; } set(o); if (v) v.home(); }); }
  function opens(p, load, near, left) { return function (g) { return load().then(function () { if (now() !== p) return; var m = MADE[p]; seat(g); m.open(); return dressed(p, { pad: p === 'painting' ? 30 : m.pad, left: !!left, glide: g }, near); }, function () {}); }; }
  var PART = {
    animals: asking('animals'), gear: asking('gear'), home: asking('home'),
    pet: { load: petpart, open: opens('pet', petpart) }, plate: { load: platepart, open: opens('plate', platepart) }, cat: { load: catpart, open: opens('cat', catpart) }, horse: { load: horsepart, open: opens('horse', horsepart) }, barding: { load: bardpart, open: opens('barding', bardpart) },
    sword: { load: maker, open: function (g) { return maker().then(function () { if (now() !== 'sword') return; var v = V(); if (v) { v.close = 1; v.behind = v.left = false; } seat(g); others('sword'); if (window.PackShackMaker) return PackShackMaker.view(); }, function () {}); } },
    shield: { load: shieldpart, open: opens('shield', shieldpart, 1, true) }, armor: { load: armorpart, open: opens('armor', armorpart) }, headpiece: { load: headpart, open: opens('headpiece', headpart, 1.35) }, wand: { load: wandpart, open: opens('wand', wandpart) }, bow: { load: gunpart, open: opens('bow', gunpart) }, painting: { load: paintpart, open: opens('painting', paintpart) }, bed: { load: bedpart, open: opens('bed', bedpart) }, shulker: { load: shulkerpart, open: opens('shulker', shulkerpart) },
    kit: { load: data, open: function (g) { got.skin = 0; size = 64; end(); seat(g); return Promise.all([data(), maker().catch(function () {})]).then(function () { if (now() !== 'kit') return; end(); return dressed('kit', { pad: 30, left: false, glide: g }); }); } }
  };
  function open(p, g) { var a = owner(p); if (a && !mem().want[a.id]) choose(a, true); bar(p); return PART[p].open(g).then(function () { ahead(); }); }   // come here another way than through the questions: picked too
  return {
    /* h: { go(part), way: [[part, word]], skin() }  skin(): null, or { sizes: [64, 128], download(size) } */
    start: function (h) { host = h; settle(); pick('things', items); }, open: open, leave: leave,   // glide: from another part, not from the skin
    load: function () { return askpart('animals').then(ahead); }   // the first question, then one after the other what is needed
  };
})();
