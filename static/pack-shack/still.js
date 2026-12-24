/* ---------- One screen (the owner's call, December 24, 2026) ----------
   "I want it to be like a static page that doesn't have a scroll bar": a maker's page never scrolls. The model, its choices and the pack buttons share the
   window, on a computer and on a phone. Only the catalogs scroll. The look is the shield maker's (src/minecraft/shield-maker/page/screen.css):
   the model, the choices and the bar are three rounded boxes. Change the measures in both.

   This lays out a maker that is there already, so the makers' own code knows nothing about it: src/minecraft/tool-maker/ and pet-maker/ are fitted at the end of
   this file. A new maker can write the parts itself and gets the same page:

     <div class="st">                      goes into #bench
       <div class="st-stage">              the model
       <div class="st-top">    optional    which kind of thing (a row of buttons)
       <div class="st-head">   optional    undo and Random. On a phone they lie over the model
       <div class="st-tabs" role="tablist">  optional
       <div class="st-body">               the choices. What doesn't fit goes on a next page, by itself
       <div class="st-slot">   optional    what it replaces in the game
       <div class="st-go">                 Add to my pack (class g-btn). "Add more to your pack" and the i button join it

   st-tiles: a grid of st-tile, which are made as high as fits. st-row, st-tile and st-keep are never cut in two by the end of a page. PackStill.go(0) after a
   change of tab. For a drop-down, sliders and a color picker in this look: menu.js, color.js and .g-range in src/minecraft/tool-maker/page/. How it looks: still.css. */
(function () {
  'use strict';
  var bench = document.getElementById('bench'); if (!bench) return;
  var calm = matchMedia('(prefers-reduced-motion: reduce)'), root = null, body = null, cols = null, clip = null, pager = null, more = null, info = null, page = 0, pages = 1, wide = 1, seek = null, told = null, drawn = false;   // seek: what the next look at the pages should open on
  var $ = function (s, r) { return (r || root).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || root).querySelectorAll(s)); };
  function el(tag, cls, html, attrs) { var e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); }); return e; }
  function ic(n) { return GRUG.icon(n); }
  function button(cls, name, html, act) { var b = el('button', cls, html, { type: 'button', 'aria-label': name, title: name }); b.addEventListener('click', act); return b; }

  /* ===== the choices, in pages side by side. The browser deals them out: the choices are one set of columns, as high as the panel ===== */
  function go(i, now) {
    page = Math.max(0, Math.min(pages - 1, i)); cols.style.transition = now || calm.matches ? 'none' : '';
    cols.style.transform = page ? 'translateX(' + -page * wide + 'px)' : ''; dots();
  }
  function measure() {
    if (!cols) return; drawn = false; var s = getComputedStyle(cols), top = parseFloat(s.paddingTop), high = cols.clientHeight - top - parseFloat(s.paddingBottom), small = matchMedia('(max-width:860px),(max-height:560px)').matches; if (high < 40) return;
    wide = cols.clientWidth;
    /* tiles: as many rows as fit well, then a little lower or higher, so that they fill the page */
    $$('.st-tiles', body).forEach(function (g) {
      if (!g.firstElementChild || !g.getClientRects().length) return; g.style.setProperty('--tile', '4.5rem'); var r = g.getClientRects()[0], b = cols.getBoundingClientRect(), y = r.top - b.top - top, room = high - (r.left - b.left < wide && y > 0 && y < high - 80 ? y : 0);
      var n = Math.max(1, Math.round(room / (small ? 84 : 116))); g.style.setProperty('--tile', Math.min(168, Math.floor(room / n) - 8) + 'px');
    });
    pages = Math.max(1, Math.ceil((cols.scrollWidth - 2) / wide)); if (seek) { page = pageOf(seek); seek = null; } go(page, true);
  }
  function dots() {
    var mid = $('span', pager), max = $('.st-slot') && matchMedia('(max-width:860px) and (max-aspect-ratio:1/1)').matches ? 3 : 6, key = pages + (pages > max ? 'n' : ''), b;   // on a phone it shares its line with what the tool replaces
    if (mid.dataset.n !== key) {
      mid.dataset.n = key; mid.textContent = ''; pager.classList.toggle('is-one', pages < 2);
      if (pages <= max) for (var i = 0; i < pages; i++) (function (i) { b = button('', 'Page ' + (i + 1) + ' of ' + pages, '', function () { go(i); }); b.tabIndex = -1; mid.appendChild(b); })(i);
    }
    if (pages > max) mid.textContent = page + 1 + ' / ' + pages; else [].forEach.call(mid.children, function (d, i) { d.setAttribute('aria-current', i === page); });
    pager.firstElementChild.disabled = page === 0; pager.lastElementChild.disabled = page === pages - 1;
  }
  function pageOf(e) { var r = e.getClientRects()[0]; return r ? Math.floor((r.left + 2 - cols.getBoundingClientRect().left) / wide) : page; }
  function turn(by) { var had = document.activeElement; go(page + by); if (had && had.disabled) (by > 0 ? pager.firstElementChild : pager.lastElementChild).focus(); }

  /* a finger, or the wheel, turns the page too */
  function swipes() {
    var at = null, skip = false, rest = 0, sum = 0;
    clip.addEventListener('pointerdown', function (e) { at = null; if (e.pointerType === 'mouse' || pages < 2 || e.target.closest('input[type=range],textarea,input[type=text]')) return; at = { x: e.clientX, y: e.clientY, id: e.pointerId, on: false }; });
    clip.addEventListener('pointermove', function (e) {
      if (!at || e.pointerId !== at.id) return; var dx = e.clientX - at.x;
      if (!at.on) { if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(e.clientY - at.y)) return; at.on = true; try { clip.setPointerCapture(at.id); } catch (x) {} }
      if (page === 0 && dx > 0 || page === pages - 1 && dx < 0) dx /= 4; cols.style.transition = 'none'; cols.style.transform = 'translateX(' + (dx - page * wide) + 'px)';
    });
    ['pointerup', 'pointercancel'].forEach(function (n) { clip.addEventListener(n, function (e) { if (!at || !at.on) { at = null; return; } var dx = e.clientX - at.x; at = null; skip = true; setTimeout(function () { skip = false; }, 50); go(page + (n === 'pointerup' && Math.abs(dx) > Math.min(70, wide / 5) ? (dx < 0 ? 1 : -1) : 0)); }); });
    clip.addEventListener('click', function (e) { if (skip) { e.preventDefault(); e.stopPropagation(); } }, true);
    clip.addEventListener('wheel', function (e) { if (pages < 2 || e.ctrlKey) return; var t = e.timeStamp; if (t - rest < 380) { if (t - rest > 0) sum = 0; return; } sum += e.deltaY + e.deltaX; if (Math.abs(sum) < 30) return; go(page + (sum > 0 ? 1 : -1)); sum = 0; rest = t; }, { passive: true });
    /* the Tab key goes through all of them. A maker that has just drawn its choices anew puts the focus back before they are dealt out: deal them out first, then look */
    clip.addEventListener('focusin', function (e) { clip.scrollLeft = 0; Promise.resolve().then(function () { if (!clip.contains(e.target)) return; if (drawn) measure(); var i = pageOf(e.target); if (i !== page) go(i); }); });
    clip.addEventListener('scroll', function () { clip.scrollLeft = clip.scrollTop = 0; });
  }

  /* ===== after every change the maker makes: before anything is painted, so nothing jumps ===== */
  function settle() {
    if (root.fit) root.fit();
    var box = $('.st-go'), said = $('.g-said'); if (box && more.parentNode !== box) box.prepend(info, more);
    /* GRUG.said puts Undo, or what went wrong, after the bar's button: into the bar, then. And beside a choice: turn to its page */
    if (box && said && said.parentNode === root) box.prepend(said); else if (said && said !== told && body.contains(said)) seek = said; told = said;
  }
  /* "Added" is said by the button that was pressed (GRUG.said), which finds it by its place: the maker has just drawn the bar anew, so put that right first */
  var says = GRUG.said; if (says) GRUG.said = Object.assign(function () { if (root && body) settle(); return says.apply(this, arguments); }, says);
  function later() { cancelAnimationFrame(later.n); later.n = requestAnimationFrame(measure); }

  /* ===== what used to be under the maker: Add more to your pack, and everything else behind the i ===== */
  function sheet(b, title, parts) {
    var shade = el('div', 'ps-shade'), box = el('aside', 'ps-drawer st-sheet', '<div class="ps-drawer-top"><h2 class="g-h3">' + title + '</h2></div><div class="ps-drawer-body"></div>', { role: 'dialog', 'aria-modal': 'true', 'aria-label': title });
    var x = button('gm-close', 'Close', '<span></span><span></span>', close); box.firstElementChild.appendChild(x); parts.forEach(function (p) { if (p) box.lastElementChild.appendChild(p); });
    shade.hidden = box.hidden = true; shade.addEventListener('click', close); document.body.appendChild(shade); document.body.appendChild(box); b.setAttribute('aria-haspopup', 'dialog');
    function close() { shade.hidden = box.hidden = true; document.documentElement.classList.remove('gm-lock'); b.focus(); }
    b.addEventListener('click', function () { shade.hidden = box.hidden = false; document.documentElement.classList.add('gm-lock'); x.focus(); });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') return close(); if (e.key !== 'Tab') return;
      var f = $$('a[href],button', box).filter(function (y) { return y.getClientRects().length; }), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    });
  }
  function under() {
    var s = document.querySelector('.ps-more'), foot = document.querySelector('.g-footer'), name = 'Add more to your pack', about = 'About Pack Shack';
    more = button('st-btn st-more', name, ic('plus') + '<span>Add more<span> to your pack</span></span>', function () {}); info = button('st-btn st-info', about, INFO, function () {});
    sheet(more, name, [s && $('.ps-small', s), el('a', 'g-btn st-all', 'All of Pack Shack', { href: '/pack-shack/' })]); if (s) s.remove();
    /* the owner's note, until somebody has opened a pack in the game. It is on the finish page too: untried() in shack.js. Take both out together */
    sheet(info, about, [el('p', 'ps-version is-up', ic('eye') + '<span><b>These packs haven\'t been opened in Minecraft yet</b>Results may vary.</span>'), document.querySelector('.ps-jub'), foot]);
  }
  var INFO = '<svg class="g-icon" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1M6 6a1 1 0 0 0 0 2h1v3H6a1 1 0 1 0 0 2h4a1 1 0 1 0 0-2H9V7a1 1 0 0 0-1-1zm2-3a1 1 0 1 0 0 2 1 1 0 0 0 0-2"></path></svg>';   // the brand kit's: only used here, so it is not in grug.js

  function frame(r) {
    root = r; root.classList.add('st'); body = $('.st-body'); if (!body) return;
    clip = el('div', 'st-clip'); cols = el('div', 'st-cols'); body.before(clip); clip.appendChild(cols); cols.appendChild(body);
    pager = el('div', 'st-pager', '', { role: 'group', 'aria-label': 'Pages' }); pager.append(button('st-turn', 'Previous page', ic('arrow_left'), function () { turn(-1); }), el('span'), button('st-turn', 'Next page', ic('arrow_right'), function () { turn(1); })); clip.after(pager);
    var h = document.querySelector('.ps-maker-h'), back = document.querySelector('[data-again-pick]');
    if (h) { h.className = 'st-out'; h.setAttribute('role', 'heading'); h.setAttribute('aria-level', '1'); root.prepend(h); }
    if (back) { back.className = 'st-btn st-back'; back.setAttribute('aria-label', 'Pick another'); back.title = 'Pick another'; back.innerHTML = ic('arrow_left') + '<span>Pick another</span>'; root.appendChild(back); }
    under(); swipes(); settle(); measure();
    new MutationObserver(function () { drawn = true; settle(); later(); }).observe(root, { childList: true, subtree: true });
    new ResizeObserver(later).observe(clip); if (document.fonts) document.fonts.ready.then(later);
  }
  window.PackStill = { go: function (i) { measure(); go(i, true); } };

  /* ===== the makers that were here first ===== */
  function mark(map) { Object.keys(map).forEach(function (s) { $$(s).forEach(function (e) { if (!e.classList.contains(map[s])) e.classList.add(map[s]); }); }); }
  function tools(r) {   // src/minecraft/tool-maker/. It draws its panel anew after every change. It could deal its choices out over pages itself, but
                          // finds its box without a height here (display:contents in still.css) and leaves that to us
    root = r; var tab = '';
    r.fit = function () {
      mark({ '.tm-stage': 'st-stage', '.tm-kinds': 'st-top', '.tm-head': 'st-head', '.tm-tabs': 'st-tabs', '.tm-body': 'st-body', '.tm-slot': 'st-slot', '.tm-go': 'st-go', '.tm-row': 'st-row', '.tm-dots': 'st-out', '.tm-designs': 'st-tiles', '.tm-design': 'st-tile', '.tm-mix': 'st-keep' });
      $$('.tm-row').forEach(function (x) {
        if (x.fitted) return; x.fitted = true; if ($('.tm-colors,.tm-runes,.tm-seg>:nth-child(4),[data-f=seed]', x)) { x.classList.add('is-two'); return; }
        $$('.tm-name .g-switch,.tm-name .tm-ic', x).forEach(function (b) { x.appendChild(b); });   // on one line: the name, the control, then its small buttons
      });
      var on = $('.tm-tabs [aria-selected=true]'), now = on ? $('.tm-kinds [aria-pressed=true]').textContent + on.textContent : ''; if (now !== tab) { tab = now; page = 0; seek = $('.tm-design[aria-pressed=true]'); }
    };
    r.fit(); frame(r);
  }
  function pets(r) {   // src/minecraft/pet-maker/. Its cards that used to stand under each other are tabs now
    root = r; var cards = $$('.pm-animals'), take = function (s) { return $('[data-box=' + s + ']'); }, code = $('.pm-code'), kind = r.dataset.kind;
    var T = kind === 'armor' ? [['armor', '', [take('choices'), code.parentNode]]] : [['wolf', 'Animal', [cards[0]]], ['both', 'Look', [take('choices'), code.parentNode]], ['wolf', 'Wear', [$('.pm-dye')]], ['wolf', 'Armor', [take('armor')]], ['wolf', 'Cries', [take('cries')]], ['wolf', 'Coats', [cards[1]]], ['cat', 'Collar', [take('band')]], ['cat', 'Cries', [take('purr')]]];
    if (kind !== 'armor') T.splice(1, 0, ['cat', 'Coats', [cards[2]]]);
    var box = el('div', 'st-body'), tabs = el('div', 'st-tabs', '', { role: 'tablist' }), at = {};
    T.forEach(function (t, i) {
      var p = el('div', 'st-tab', '', { role: 'tabpanel', id: 'st-tab' + i }); t[2].forEach(function (x) { x.classList.remove('g-card'); x.removeAttribute('data-for'); p.appendChild(x); }); box.appendChild(p); t.p = p;
      if (!t[1]) { p.removeAttribute('role'); return; } var b = t.b = el('button', '', t[1], { type: 'button', role: 'tab', 'aria-controls': 'st-tab' + i }); b.addEventListener('click', function () { at[r.dataset.kind] = t; page = 0; choose(); }); tabs.appendChild(b); p.setAttribute('aria-label', t[1]);
    });
    tabs.addEventListener('keydown', function (e) { var by = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!by) return; var l = $$('button:not([hidden])', tabs), n = l[(l.indexOf(document.activeElement) + by + l.length) % l.length]; e.preventDefault(); n.click(); n.focus(); });
    function choose() {
      var k = r.dataset.kind, l = T.filter(function (t) { return t[0] === k || t[0] === 'both'; }), now = at[k] || (at[k] = l[0]);
      T.forEach(function (t) { t.p.hidden = t !== now; if (t.b) { t.b.hidden = l.indexOf(t) < 0; t.b.setAttribute('aria-selected', t === now); t.b.tabIndex = t === now ? 0 : -1; } }); measure();
    }
    r.append(tabs, box); if (T.length < 2) tabs.remove(); $$('.pm-two,.pm-side').forEach(function (x) { x.remove(); });
    r.fit = function () { mark({ '.pm-stage': 'st-stage', '.pm-kinds': 'st-top', '[data-box=do]': 'st-go', '.pm-grid': 'st-tiles', '.pm-tile': 'st-tile', '.ps-group,.ps-chips,.pm-row,.ps-swatches,.pm-swatches': 'st-keep' }); };
    r.fit(); frame(r); choose(); var was = kind; new MutationObserver(function () { if (r.dataset.kind !== was) { was = r.dataset.kind; page = 0; choose(); } }).observe(r, { attributes: true, attributeFilter: ['data-kind'] });
  }
  function look() { var r = bench.firstElementChild; if (!r || root) return; if (r.matches('.tm')) tools(r); else if (r.matches('.pm')) pets(r); else if (r.matches('.st')) { root = r; frame(r); } }
  new MutationObserver(look).observe(bench, { childList: true }); look();
})();
