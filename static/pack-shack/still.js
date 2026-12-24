/* ---------- One screen (the owner's call, December 24, 2026) ----------
   "I want it to be like a static page that doesn't have a scroll bar": a maker's page never scrolls. The model, its choices and the pack buttons share the
   window, on a computer and on a phone. Only the catalogs scroll. The look is the sword step's in the skin converter (/skins/).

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

   st-row: a setting on one line: <b>name</b>, the control, small buttons. st-tiles: a grid of st-tile. Neither is ever cut by the end of a page, nor is anything
   with st-keep. A <select class="g-input"> becomes our own menu. PackStill.go(0) after a change of tab. How it looks: still.css. */
(function () {
  'use strict';
  var bench = document.getElementById('bench'); if (!bench) return;
  var calm = matchMedia('(prefers-reduced-motion: reduce)'), root = null, body = null, clip = null, pager = null, more = null, info = null, page = 0, pages = 1, wide = 1, seek = null;   // seek: what the next look at the pages should open on
  var $ = function (s, r) { return (r || root).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || root).querySelectorAll(s)); };
  function el(tag, cls, html, attrs) { var e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); }); return e; }
  function ic(n) { return GRUG.icon(n); }
  function button(cls, name, html, act) { var b = el('button', cls, html, { type: 'button', 'aria-label': name, title: name }); b.addEventListener('click', act); return b; }

  /* ===== the choices, in pages side by side. The browser deals them out: the choices are one set of columns, as high as the panel ===== */
  function own() { return !root.classList.contains('is-paged'); }   // false: this maker turns its own pages
  function go(i, now) {
    page = Math.max(0, Math.min(pages - 1, i)); body.style.transition = now || calm.matches ? 'none' : '';
    body.style.transform = own() && page ? 'translateX(' + -page * wide + 'px)' : ''; dots();
  }
  function measure() {
    if (!body) return; if (!own()) { body.style.transform = ''; pager.hidden = true; return; } pager.hidden = false;
    var s = getComputedStyle(body), top = parseFloat(s.paddingTop), high = body.clientHeight - top - parseFloat(s.paddingBottom), small = matchMedia('(max-width:860px),(max-height:560px)').matches; if (high < 40) return;
    wide = body.clientWidth;
    /* tiles: as many rows as fit well, then a little lower or higher, so that they fill the page */
    $$('.st-tiles', body).forEach(function (g) {
      if (!g.firstElementChild || !g.getClientRects().length) return; g.style.removeProperty('--tile'); var r = g.getClientRects()[0], b = body.getBoundingClientRect(), y = r.top - b.top - top, room = high - (r.left - b.left < wide && y > 0 && y < high - 64 ? y : 0);
      var n = Math.max(1, Math.round(room / (small ? 84 : 116))); g.style.setProperty('--tile', Math.min(168, Math.floor(room / n) - 8) + 'px');
    });
    pages = Math.max(1, Math.ceil((body.scrollWidth - 2) / wide)); if (seek) { page = pageOf(seek); seek = null; } go(page, true);
  }
  function dots() {
    var mid = $('span', pager), key = pages + (pages > 6 ? 'n' : ''), b;
    if (mid.dataset.n !== key) {
      mid.dataset.n = key; mid.textContent = ''; pager.classList.toggle('is-one', pages < 2);
      if (pages <= 6) for (var i = 0; i < pages; i++) (function (i) { b = button('', 'Page ' + (i + 1) + ' of ' + pages, '', function () { go(i); }); b.tabIndex = -1; mid.appendChild(b); })(i);
    }
    if (pages > 6) mid.textContent = page + 1 + ' / ' + pages; else [].forEach.call(mid.children, function (d, i) { d.setAttribute('aria-current', i === page); });
    pager.firstElementChild.disabled = page === 0; pager.lastElementChild.disabled = page === pages - 1;
  }
  function pageOf(e) { var r = e.getClientRects()[0]; return r ? Math.floor((r.left + 2 - body.getBoundingClientRect().left) / wide) : page; }
  function turn(by) { var had = document.activeElement; go(page + by); if (had && had.disabled) (by > 0 ? pager.firstElementChild : pager.lastElementChild).focus(); }

  /* a finger, or the wheel, turns the page too */
  function swipes() {
    var at = null, skip = false, rest = 0, sum = 0;
    clip.addEventListener('pointerdown', function (e) { at = null; if (e.pointerType === 'mouse' || !own() || pages < 2 || e.target.closest('input[type=range],textarea,input[type=text]')) return; at = { x: e.clientX, y: e.clientY, id: e.pointerId, on: false }; });
    clip.addEventListener('pointermove', function (e) {
      if (!at || e.pointerId !== at.id) return; var dx = e.clientX - at.x;
      if (!at.on) { if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(e.clientY - at.y)) return; at.on = true; try { clip.setPointerCapture(at.id); } catch (x) {} }
      if (page === 0 && dx > 0 || page === pages - 1 && dx < 0) dx /= 4; body.style.transition = 'none'; body.style.transform = 'translateX(' + (dx - page * wide) + 'px)';
    });
    ['pointerup', 'pointercancel'].forEach(function (n) { clip.addEventListener(n, function (e) { if (!at || !at.on) { at = null; return; } var dx = e.clientX - at.x; at = null; skip = true; setTimeout(function () { skip = false; }, 50); go(page + (n === 'pointerup' && Math.abs(dx) > Math.min(70, wide / 5) ? (dx < 0 ? 1 : -1) : 0)); }); });
    clip.addEventListener('click', function (e) { if (skip) { e.preventDefault(); e.stopPropagation(); } }, true);
    clip.addEventListener('wheel', function (e) { if (!own() || pages < 2 || e.ctrlKey) return; var t = e.timeStamp; if (t - rest < 380) { if (t - rest > 0) sum = 0; return; } sum += e.deltaY + e.deltaX; if (Math.abs(sum) < 30) return; go(page + (sum > 0 ? 1 : -1)); sum = 0; rest = t; }, { passive: true });
    clip.addEventListener('focusin', function (e) { if (own()) { clip.scrollLeft = 0; var i = pageOf(e.target); if (i !== page) go(i); } });   // the Tab key goes through all of them
    clip.addEventListener('scroll', function () { if (own()) clip.scrollLeft = clip.scrollTop = 0; });
  }

  /* ===== our own menu in place of the browser's list. The list stays underneath and does the work ===== */
  var open = null, METAL = { diamond: '#35c9c0', netherite: '#4b4247', iron: '#b9bdc2', golden: '#f0b92c', stone: '#85878a', wooden: '#9a6a3c' }, SHAPE = { sword: 'sword', pickaxe: 'pickaxe', axe: 'axe', shovel: 'shovel', hoe: 'sprout' };
  function face(o) {   // 'diamond_sword' gets a plain shape in the color of its material. '(Katana)' after a name: what sits there now
    var m = /^([a-z]+)_([a-z]+)$/.exec(o.value) || [], t = /^(.*?)(?: \((.*)\))?$/.exec(o.text), e = document.createElement('span'), s; e.textContent = t[1];
    if (t[2]) { s = document.createElement('small'); s.textContent = t[2]; e.appendChild(s); }
    return (METAL[m[1]] && SHAPE[m[2]] ? '<i style="color:' + METAL[m[1]] + '">' + ic(SHAPE[m[2]]) + '</i>' : '') + e.outerHTML;
  }
  function shut(back) { if (!open) return; var o = open; open = null; o.box.remove(); o.b.setAttribute('aria-expanded', 'false'); if (back) (o.b.isConnected ? o.b : $('.st-menu[data-f="' + o.b.dataset.f + '"]') || document.body).focus({ preventScroll: true }); }
  function menu(s) {
    var name = s.getAttribute('aria-label') || (s.closest('label') ? s.closest('label').firstElementChild.textContent : ''), had = document.activeElement === s;
    var b = el('button', 'st-menu', face(s.options[s.selectedIndex]) + '<b class="st-arrow"></b>', { type: 'button', 'aria-haspopup': 'listbox', 'aria-expanded': 'false', 'aria-label': name + ': ' + s.options[s.selectedIndex].text }); b.dataset.f = s.dataset.f || name;
    s.classList.add('st-under'); s.tabIndex = -1; s.setAttribute('aria-hidden', 'true'); s.after(b); if (had) b.focus({ preventScroll: true });
    b.addEventListener('click', function (e) { e.preventDefault(); if (open && open.b === b) shut(true); else show(b, s, name); });   // inside a label a click would go to the list underneath
    b.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); show(b, s, name); } });
  }
  function show(b, s, name) {
    shut(); var pics = !!$('i', b), n = s.options.length, cols = pics || n > 7 ? 2 : 1, box = el('div', 'st-box', '', { role: 'listbox', 'aria-label': name, popover: 'manual' }), all;
    box.style.setProperty('--cols', cols);
    [].forEach.call(s.options, function (o, i) { var x = el('button', 'st-one', face(o), { type: 'button', role: 'option', tabindex: '-1', 'aria-selected': i === s.selectedIndex }); x.addEventListener('click', function (e) { e.stopPropagation(); shut(true); if (i !== s.selectedIndex) { s.selectedIndex = i; s.dispatchEvent(new Event('change', { bubbles: true })); } }); box.appendChild(x); });
    root.appendChild(box); try { box.showPopover(); } catch (e) {} all = [].slice.call(box.children);
    var r = b.getBoundingClientRect(), w = Math.min(innerWidth - 16, Math.max(r.width, box.offsetWidth)); box.style.width = w + 'px'; var h = box.offsetHeight, up = innerHeight - r.bottom < h + 16 && r.top > innerHeight - r.bottom;
    box.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left)) + 'px'; box.style.top = Math.max(8, up ? r.top - h - 8 : Math.min(innerHeight - h - 8, r.bottom + 8)) + 'px';
    open = { b: b, box: box }; b.setAttribute('aria-expanded', 'true'); all[s.selectedIndex].focus({ preventScroll: true });
    var typed = '', last = 0, to = function (i) { all[Math.max(0, Math.min(n - 1, i))].focus(); };
    box.addEventListener('keydown', function (e) {
      var i = all.indexOf(document.activeElement), by = { ArrowDown: cols, ArrowUp: -cols, ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (by) to(i + by); else if (e.key === 'Home') to(0); else if (e.key === 'End') to(n); else if (e.key === 'Escape' || e.key === 'Tab') { shut(true); if (e.key === 'Tab') return; }
      else if (e.key.length === 1 && e.key !== ' ') { typed = e.timeStamp - last < 700 ? typed + e.key : e.key; last = e.timeStamp; var k = all.findIndex(function (x) { return x.textContent.toLowerCase().indexOf(typed.toLowerCase()) === 0; }); if (k >= 0) to(k); } else return;
      e.preventDefault(); e.stopPropagation();
    });
  }
  addEventListener('pointerdown', function (e) { if (open && !open.box.contains(e.target) && !open.b.contains(e.target)) shut(); }, true); addEventListener('resize', function () { shut(); });

  /* ===== after every change the maker makes: before anything is painted, so nothing jumps ===== */
  function fill(i) { i.style.setProperty('--at', (i.value - i.min) / (i.max - i.min || 1)); }
  function settle() {
    if (root.fit) root.fit();
    var box = $('.st-go'); if (box && more.parentNode !== box) box.prepend(info, more);
    $$('select.g-input:not(.st-under)').forEach(menu); $$('.g-range').forEach(fill);
  }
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
    clip = el('div', 'st-clip'); body.before(clip); clip.appendChild(body);
    pager = el('div', 'st-pager', '', { role: 'group', 'aria-label': 'Pages' }); pager.append(button('st-turn', 'Previous page', ic('arrow_left'), function () { turn(-1); }), el('span'), button('st-turn', 'Next page', ic('arrow_right'), function () { turn(1); })); clip.after(pager);
    var h = document.querySelector('.ps-maker-h'), back = document.querySelector('[data-again-pick]');
    if (h) { h.className = 'st-out'; h.setAttribute('role', 'heading'); h.setAttribute('aria-level', '1'); root.prepend(h); }
    if (back) { back.className = 'st-btn st-back'; back.setAttribute('aria-label', 'Pick another'); back.title = 'Pick another'; back.innerHTML = ic('arrow_left') + '<span>Pick another</span>'; root.appendChild(back); }
    under(); swipes(); settle(); measure();
    new MutationObserver(function () { settle(); later(); if (open && !open.b.isConnected) shut(true); }).observe(root, { childList: true, subtree: true });
    new ResizeObserver(later).observe(clip); root.addEventListener('input', function (e) { if (e.target.type === 'range') fill(e.target); }); if (document.fonts) document.fonts.ready.then(later);
  }
  window.PackStill = { go: function (i) { measure(); go(i, true); } };

  /* ===== the makers that were here first ===== */
  function mark(map) { Object.keys(map).forEach(function (s) { $$(s).forEach(function (e) { if (!e.classList.contains(map[s])) e.classList.add(map[s]); }); }); }
  function tools(r) {   // src/minecraft/tool-maker/. It draws its panel anew after every change
    root = r; var tab = '';
    r.fit = function () {
      mark({ '.tm-stage': 'st-stage', '.tm-kinds': 'st-top', '.tm-head': 'st-head', '.tm-tabs': 'st-tabs', '.tm-body': 'st-body', '.tm-slot': 'st-slot', '.tm-go': 'st-go', '.tm-row': 'st-row', '.tm-designs': 'st-tiles', '.tm-design': 'st-tile', '.tm-mix': 'st-keep' });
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
