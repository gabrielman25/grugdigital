/* The parts after the skin, inside the converter (/skins/): the sword, and the end where everything is picked up. The owner's idea, December 24, 2026:
   one character made part by part, on one page, with the same fog behind it. Loaded when the skin is ready, never before.

   The sword maker is Pack Shack's own (src/minecraft/tool-maker/, built into static/pack-shack/tools/). It talks to a pack through window.PackShack; on Pack
   Shack's pages that is static/pack-shack/shack.js, here it is the small one below, on the same pack in this browser ('grug.packshack.v1'). So what is made
   here is in My pack over there too. PackShack.flow tells the maker that it is here: see-through, one screen high, Back and Next at its foot.

   Every part between the skin and the end can be skipped, so nothing here may need a part before it. Another part (a pet, a shield): a line in WAY in
   index.html, and in PART here load() (put it in $('#p-NAME') once, ahead of time) and open() (it is about to show). */
window.GrugKit = (function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); }, TOOLS = '/static/pack-shack/tools/', KEY = 'grug.packshack.v1', host = null, loading = null, game = null;
  var el = function (t, a) { var e = document.createElement(t); Object.keys(a || {}).forEach(function (k) { k === 'class' ? e.className = a[k] : k.slice(0, 2) === 'on' ? e.addEventListener(k.slice(2), a[k]) : a[k] !== false && a[k] != null && e.setAttribute(k, a[k] === true ? '' : a[k]); }); [].slice.call(arguments, 2).forEach(function (c) { if (c) e.append(c); }); return e; };
  var icon = function (n) { var t = document.createElement('template'); t.innerHTML = GRUG.icon(n); return t.content.firstChild; };
  var script = function (src) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function () { s.remove(); no(new Error(src)); }; document.body.appendChild(s); }); };

  /* ---- the pack in this browser. Things of other makers in it are left alone ---- */
  var held = null;   // no storage: at least until the page is closed
  function state() { var o = null; try { o = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} o = o && typeof o === 'object' ? o : held || {}; ['items', 'buy'].forEach(function (k) { if (!o[k] || typeof o[k] !== 'object') o[k] = {}; }); return o; }
  function keep(o) { held = o; try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function tools() { var all = state().items, o = {}; Object.keys(all).forEach(function (k) { if (/^tools\/[a-z]+_[a-z]+$/.test(k) && all[k] && all[k].params) o[k.slice(6)] = all[k]; }); return o; }
  function change(f) { var o = state(); f(o.items); keep(o); if (window.PackShack && PackShack.change) PackShack.change(); if (document.body.dataset.part === 'kit') end(); }
  function pack() {
    window.PackShack = window.PackShack || {
      maker: 'tools', items: tools, item: function (k) { return state().items[k] || null; }, change: null,
      put: function (next) { change(function (all) { Object.keys(next).forEach(function (k) { if (next[k]) all['tools/' + k] = next[k]; else delete all['tools/' + k]; }); }); },
      picture: function (k, url) { var o = state(), it = o.items['tools/' + k]; if (it) { it.pic = url; keep(o); if (document.body.dataset.part === 'kit') pics(); } },
      remove: function (k) { change(function (all) { delete all['tools/' + k]; }); }, open: function () { host.go('kit'); }, close: function () {}, say: say,
      flow: { back: function () { beside(-1); }, next: function () { beside(1); } }
    };
  }

  // the maker's few words when something went wrong: plain text over the fog, never a pop-up (the owner's call)
  function say(w) { var p = $('#k-say'); if (!p) $('#p-sword').append(p = el('p', { id: 'k-say', class: 'k-say', role: 'status' })); p.textContent = w; clearTimeout(say.t); say.t = setTimeout(function () { p.textContent = ''; }, 3500); }

  /* ---- where they are: Skin, Sword, Finish, and Skip ---- */
  function beside(d) { var W = host.way.map(function (w) { return w[0]; }); host.go(W[W.indexOf(document.body.dataset.part) + d]); }
  function way(at) {
    var nav = el.apply(null, ['nav', { class: 'way', 'aria-label': 'Your character' }].concat(host.way.map(function (w) { return el('button', { type: 'button', 'aria-current': w[0] === at ? 'step' : false, onclick: function () { if (w[0] !== at) host.go(w[0]); } }, w[1]); })));
    return el('div', { class: 'top' }, nav, at !== 'kit' ? el('button', { type: 'button', class: 'k-skip', onclick: function () { beside(1); } }, 'Skip', icon('arrow_right')) : null);
  }

  /* ---- the sword ---- */
  function load() {   // once, ahead of time
    if (loading) return loading; pack(); var box = $('#p-sword'); box.append(way('sword'), el('div', { id: 'bench' }, el('div', { class: 'k-wait' }, icon('sword'))));
    loading = new Promise(function (ok) { var c = el('link', { rel: 'stylesheet', href: TOOLS + 'maker.css' }); c.onload = c.onerror = ok; document.head.insertBefore(c, $('#kit-css')); }).then(function () { return script(TOOLS + 'maker.js'); }).then(function () { $('.tm-stage').append(el('div', { class: 'k-glow', id: 'glow-sword' })); });
    loading.catch(function () { loading = null; box.textContent = ''; box.append(way('sword'), el('p', { class: 'k-sorry' }, 'This didn\'t load. ', el('button', { type: 'button', class: 'g-btn', onclick: load }, 'Try again'))); });
    return loading;
  }

  /* ---- the end: the skin, the pack, and what it may be used for ---- */
  var HOW = 'In Minecraft: Options, Resource Packs, Open Pack Folder. Drop it in there.', paid = false, size = 64, busy = false, got = {};
  function dl(name, blob) { var a = el('a', { href: URL.createObjectURL(blob), download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000); }
  function fetchPack(b) {
    var T = tools(), list = Object.keys(T).map(function (k) { return { key: k, item: T[k] }; }); if (busy || !list.length) return; busy = true; var words = $('span', b), was = words.textContent, w, o = state(), name = typeof o.name === 'string' ? o.name.trim().slice(0, 32) : '';
    var end1 = function (ok) { busy = false; w.terminate(); words.textContent = was; b.removeAttribute('aria-busy'); var how = $('#k-how'); how.hidden = false; how.classList.toggle('is-bad', !ok); how.textContent = ok ? HOW : 'That didn\'t work. Try again.'; if (!ok) return; got.pack = 1; b.classList.add('is-done'); };
    w = new Worker(TOOLS + 'worker.js'); w.onerror = function () { end1(false); }; b.setAttribute('aria-busy', 'true'); words.textContent = 'Making it';
    w.onmessage = function (e) { var d = e.data; if (d.step != null && !d.zip) return; if (!d.zip) { console.error(d.err); return end1(false); } dl((name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'my-pack') + '.zip', new Blob([d.zip], { type: 'application/zip' })); end1(true); };
    w.postMessage({ n: 1, job: 'pack', list: list, name: name, format: game ? GAME.java.format : 15, version: game ? GAME.java.v : '1.20.1' });
  }
  function pics() { var T = tools(), box = $('#k-tools'); if (!box) return; box.textContent = ''; Object.keys(T).slice(0, 6).forEach(function (k) { var pic = /^data:image\/png;base64,[A-Za-z0-9+/=]{1,60000}$/.test(T[k].pic || '') ? T[k].pic : ''; box.append(el('button', { type: 'button', class: 'k-tool', title: 'Change ' + String(T[k].name || k).slice(0, 40), 'aria-label': 'Change ' + String(T[k].name || k).slice(0, 40), onclick: function () { if (window.PackShackMaker) PackShackMaker.open(k); host.go('sword'); } }, pic ? el('img', { src: pic, alt: '', width: 96, height: 96 }) : icon('sword'))); }); box.append(el('button', { type: 'button', class: 'k-tool k-more', title: 'Make another', 'aria-label': 'Make another', onclick: function () { if (window.PackShackMaker) PackShackMaker.again(); host.go('sword'); } }, icon('plus'))); }
  // the picture without its empty edges. The character is always as big; only a tool that reaches further takes more room
  function crop(url, im) { var i = new Image(); i.onload = function () { var w = i.width, h = i.height, c = document.createElement('canvas'), g; c.width = w; c.height = h; g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0); var a = g.getImageData(0, 0, w, h).data, x0 = w, x1 = 0, y0 = h, y1 = 0, x, y; for (y = 0; y < h; y += 2) for (x = 0; x < w; x += 2) if (a[(y * w + x) * 4 + 3] > 20) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } if (x1 <= x0) return; im.dataset.box = [x0, y0, x1, y1].join(); var W = x1 - x0 + 12, H = y1 - y0 + 12; c.width = W; c.height = H; g.drawImage(i, 6 - x0, 6 - y0); im.src = c.toDataURL('image/png'); im.hidden = false; }; i.src = url; }
  function end() {
    var box = $('#p-kit'), skin = host.skin(), T = Object.keys(tools()), others = Object.keys(state().items).length - T.length, V = game ? GAME.java.v : '1.20.1', focus = document.activeElement && document.activeElement.dataset.k; if (skin && skin.sizes.indexOf(size) < 0) size = skin.sizes[0];
    var res = skin && skin.sizes.length > 1 ? el('div', { class: 'res k-res', 'data-r': size, role: 'group', 'aria-label': 'Skin size' }, sz(64, '8x'), sz(128, '16x')) : null;
    function sz(n, w) { return el('button', { type: 'button', 'aria-pressed': String(size === n), 'data-k': 'r' + n, onclick: function () { size = n; end(); } }, w); }
    var lic = function (p, name, by) { return el('button', { type: 'button', class: 'k-lic', role: 'radio', 'aria-checked': String(paid === p), 'data-k': 'l' + p, onclick: function () { paid = p; end(); } }, el('b', {}, name), el('small', {}, by)); };
    var fig = $('.k-fig', box), ready = window.PackShackMaker && PackShackMaker.shown;
    var card = el('div', { class: 'card k-card' }, el('h2', { id: 'h-kit' }, 'Your character is ready'),
      el('div', { class: 'k-row' }, el('div', { class: 'k-what' }, el('b', {}, 'Skin'), el('small', {}, !skin ? 'Make one first' : size === 128 ? 'Only for Bedrock' : 'For Java and Bedrock' + (skin.sizes.length > 1 ? '. 16x is only for Bedrock' : ''))), res, skin ? el('button', { type: 'button', class: 'g-btn g-btn--primary' + (got.skin ? ' is-done' : ''), 'data-k': 'skin', 'aria-label': 'Download skin', onclick: function () { skin.download(size); got.skin = 1; this.classList.add('is-done'); } }, icon('arrow_down_to_line'), el('span', {}, 'Download')) : el('button', { type: 'button', class: 'g-btn g-btn--primary', onclick: function () { host.go('skin'); } }, 'Make a skin')),
      el('div', { class: 'k-row' }, el('div', { class: 'k-what' }, el('b', {}, 'Resource pack'), el('small', {}, 'Java ' + V)), T.length ? el('button', { type: 'button', class: 'g-btn g-btn--primary' + (got.pack ? ' is-done' : ''), 'data-k': 'pack', 'aria-label': 'Download pack', onclick: function () { fetchPack(this); } }, icon('arrow_down_to_line'), el('span', {}, 'Download')) : el('button', { type: 'button', class: 'g-btn g-btn--primary', onclick: function () { host.go('sword'); } }, 'Make a sword'), T.length ? el('div', { id: 'k-tools', class: 'k-tools' }) : null,
        el('p', { id: 'k-how', class: 'k-how', role: 'status', hidden: !got.pack }, HOW)),
      T.length ? el('div', { class: 'k-lics', role: 'radiogroup', 'aria-label': 'License' }, lic(false, 'Personal', 'Free. For playing and videos.'), lic(true, 'Commercial', 'For games you make.')) : null,
      T.length && paid ? el('p', { class: 'k-note' }, icon('cube'), el('span', {}, 'Game files for Unity, Unreal and Godot. ' + (game ? '$' + GAME_FILES.price + ' once, everything you make later included. ' : '') + 'Credit required. ', el('a', { href: '/pack-shack/finish/', target: '_blank', rel: 'noopener', 'data-k': 'buy', onclick: function () { var o = state(); o.lic = true; Object.keys(o.items).forEach(function (k) { if (/^tools\//.test(k)) o.buy[k] = 1; }); if (!o.edition) o.edition = 'java'; keep(o); } }, 'Get the license'))) : null,
      T.length ? el('p', { class: 'k-note' }, icon('eye'), el('span', {}, 'These packs haven\'t been opened in Minecraft yet. Results may vary.')) : null,
      others > 0 ? el('p', { class: 'k-note' }, icon('backpack'), el('span', {}, 'There\'s more in your pack. ', el('a', { href: '/pack-shack/finish/' }, 'Get all of it'))) : null);
    if (!fig) { box.textContent = ''; box.append(way('kit'), el('div', { class: 'pair k-pair' }, el('div', { class: 'k-fig' }, el('div', { class: 'k-glow', id: 'glow-kit' }), el('img', { alt: '' })), el('div', { class: 'side' }))); }
    var im = $('.k-fig img', box); im.hidden = !ready && !im.src; if (ready) crop(PackShackMaker.shot(1100, 1000, !T.length), im); im.alt = 'Your character' + (T.length ? ' with its tool' : ''); $('.side', box).replaceChildren(card); pics(); if (focus) { var f = $('[data-k="' + focus + '"]', box); if (f) f.focus({ preventScroll: true }); }
  }
  var facts = null; function data() { return facts = facts || script('/static/pack-shack/data.js').then(function () { game = true; }, function () { facts = null; }); }   // the version and the license's price, from Pack Shack's own list

  var PART = {
    sword: { load: load, open: function () { return load().then(function () { if (window.PackShackMaker) return PackShackMaker.dress(); }, function () {}); } },
    kit: { load: data, open: function () { got.skin = 0; size = 64; end(); return Promise.all([data(), PART.sword.open()]).then(function () { var n = 0; (function look() { if (document.body.dataset.part !== 'kit') return; if (window.PackShackMaker && !PackShackMaker.shown && n++ < 60) return setTimeout(look, 150); end(); })(); }); } }
  };
  return {
    /* h: { go(part), way: [[part, word]], skin() }  skin(): null, or { sizes: [64, 128], download(size) } */
    start: function (h) { host = h; }, open: function (p) { return PART[p].open(); },
    load: function () { return Object.keys(PART).reduce(function (q, p) { return q.then(PART[p].load); }, Promise.resolve()); }   // one after the other
  };
})();
