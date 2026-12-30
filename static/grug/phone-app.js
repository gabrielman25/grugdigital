/* The site as an app, on phones only (the owner's call, December 2026).
   functions/_middleware.js puts a few lines first in every page's <body> (PHONE there): a phone loads this file and
   phone-app.css, a computer or a tablet loads neither. What it does:

   1. THE BOX. A phone that isn't in full screen sees one box in the middle, with the page blurred behind it, until it is
      tapped. A phone whose browser can't do full screen (iPhone) never sees it, nor does the installed app. If full
      screen ends later the box comes back; it only covers the page, nothing is reloaded or lost. A field being typed in
      and an open file picker are left alone.
   2. ONE WINDOW. A browser drops full screen on every page load, so from the first tap on, links open in a frame that
      fills the screen while this window stays: the pages slide, and the address, the title and Back stay right. The page
      left behind is really gone (its 3D, timers and workers are stopped). Other sites open in a new tab. A phone
      without full screen opens pages the usual way, with a soft fade (@view-transition in the CSS).
   3. THE LOOK. The page's own top bar becomes an app bar (Back, the name), and pages that scroll get the tabs at the
      bottom. A maker's page has no tabs: Back is in its bar. TABS lists the pages with tabs, NAMES the short names.

   4. THE INSTALL BAR, at the very bottom of every page (the owner's call), under the tabs, until the site is installed. It
      belongs to the window that stays, so it holds still while pages slide. Under it is a safe zone (--pa-zone) in the bar's own colour:
      Android writes its "to exit full screen" message over the bottom edge for a few seconds, and would cover the bar. It opens the browser's own install dialog
      (static/grug/app.webmanifest; no service worker, Chrome doesn't need one, so nothing old is ever served). Chrome
      only offers that dialog after a tap and half a minute on the site; before that, and on iPhone, the bar shows how to
      add it by hand. Games fill the screen and have no bar. The Avatar Maker and the skin converter are apps of their own
      (OWN): they open outside the frame, with their own manifests and no bar.

   5. HAPTICS (the owner's call): the phone answers a finger with a very short vibration. FEEL has the few feels, kind() picks one
      for whatever is touched, so a page needs no code. data-haptic="roll" (or any other name) on an element picks its feel,
      data-haptic="off" keeps it still, and a script may call GrugPhone.feel('edge'). Android only: iPhone has none for websites.
      At the end of the menu people pick Off, Light, Medium or Strong; Strong is the default.

   window.GrugPhone: go(url), back(), full(), feel(name) */
(function () {
  if (window.GrugPhone) return;
  var W = window, D = document, H = D.documentElement, framed = W.top !== W, path = location.pathname;
  var shell = framed ? W.parent.GrugPhone : null;
  var calm = matchMedia('(prefers-reduced-motion:reduce)');
  var raf = W.requestAnimationFrame.bind(W);

  var ICON = {   // the brand kit's own icons
    house: 'M7.316 1.14a1 1 0 0 1 1.368 0l6.394 5.995a.5.5 0 0 1-.342.865H13v7h-3v-3a2 2 0 0 0-4 0v3H3V8H1.264a.5.5 0 0 1-.341-.865z',
    magic_wand: 'M11.647 6.354 3 15l-2-2 8.646-8.646zM13.269 10.308 15 11l-1.731.691L12.5 14l-.77-2.309L10 11l1.73-.692L12.5 8zM4 5h1v1H4v1H3V6H2V5h1V4h1zM15 3l-2.646 2.646-2-2L13 1zM7 2h1v1H7v1H6V3H5V2h1V1h1z',
    heart: 'M11.623 2A3.377 3.377 0 0 1 15 5.377v.258c0 .88-.32 1.73-.9 2.392L8 15 1.9 8.027A3.63 3.63 0 0 1 1 5.635v-.258a3.377 3.377 0 0 1 6.014-2.11L8 4.5l.986-1.232A3.38 3.38 0 0 1 11.623 2',
    box: 'M11 5v9.817c-.258.118-.54.183-.828.183H3a2 2 0 0 1-2-2V5.828c0-.289.065-.57.183-.828zM14.72 1.985c.177.298.28.644.28 1.015v7.172a2 2 0 0 1-.586 1.414L12 14V4.707zM13 1c.37 0 .716.103 1.014.278L11.293 4H2l2.414-2.414A2 2 0 0 1 5.828 1z',
    grid_fine: 'M13 1a2 2 0 0 1 2 2v10a2 2 0 0 1-1.796 1.99L13 15H3l-.204-.01a2 2 0 0 1-1.785-1.786L1 13V3a2 2 0 0 1 2-2zM3 11v2h2v-2zm4 0v2h2v-2zm4 0v2h2v-2zM3 9h2V7H3zm4 0h2V7H7zm4 0h2V7h-2zM3 5h2V3H3zm4 0h2V3H7zm4 0h2V3h-2z',
    arrow_left: 'M7.293 1.293a1 1 0 1 1 1.414 1.414L4.414 7H14a1 1 0 0 1 0 2H4.414l4.293 4.293a1 1 0 0 1-1.414 1.414l-6-6a1 1 0 0 1 0-1.414z',
    cross: 'M12.293 2.293a1 1 0 0 1 1.414 1.414L9.414 8l4.293 4.293a1 1 0 1 1-1.414 1.414L8 9.414l-4.293 4.293a1 1 0 1 1-1.414-1.414L6.586 8 2.293 3.707a1 1 0 1 1 1.414-1.414L8 6.586z',
    share: 'M14 11a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1v-2a1 1 0 1 1 2 0v1h10v-1a1 1 0 0 1 1-1 M7.37 1.225a1 1 0 0 1 1.337.068l4 4a1 1 0 0 1-1.414 1.414L9 4.414V10a1 1 0 0 1-2 0V4.414L4.707 6.707a1 1 0 0 1-1.414-1.414l4-4z',
    add: 'M13 1a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zM8.005 3.005a1 1 0 0 0-1 1V7H4a1 1 0 0 0 0 2h3.005v3.005a1 1 0 0 0 2 0V9H12a1 1 0 0 0 0-2H9.005V4.005a1 1 0 0 0-1-1',
    expand: 'M5.293 9.293a1 1 0 1 1 1.414 1.414L4.414 13H5a1 1 0 1 1 0 2H2a1 1 0 0 1-1-1v-3a1 1 0 1 1 2 0v.586zM9.293 9.293a1 1 0 0 1 1.414 0L13 11.586V11a1 1 0 1 1 2 0v3a1 1 0 0 1-1 1h-3a1 1 0 1 1 0-2h.586l-2.293-2.293a1 1 0 0 1 0-1.414M5 1a1 1 0 0 1 0 2h-.586l2.293 2.293a1 1 0 1 1-1.414 1.414L3 4.414V5a1 1 0 0 1-2 0V2a1 1 0 0 1 1-1zM14 1a1 1 0 0 1 1 1v3a1 1 0 1 1-2 0v-.586l-2.293 2.293a1 1 0 1 1-1.414-1.414L11.586 3H11a1 1 0 1 1 0-2z'
  };
  function icon(n) { return '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="' + ICON[n] + '"/></svg>'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var OWN = /^\/(avatar-maker|roblox-to-minecraft\/convert)\//;               // apps with their own manifest
  var BARE = /^\/(arcade\/.|living-wallpaper\/play\/|sketch\/)/;             // full-screen games: no install bar
  function store(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---------- haptics ---------- */
  // milliseconds: on, off, on… A browser has no strength setting, only time: a motor needs about 50 to reach full speed, so a longer
  // hit is a harder one. 5 to 22 could not be felt at all on the owner's phone, 16 to 48 was too weak ("same length, but stronger").
  // Three strengths, light, medium, strong: people pick one at the end of the menu. Over about 90 in one go it is a buzz, not a hit
  var FEEL = {
    notch: [[12], [18], [26]],     // a slider passing a step
    tick: [[25], [36], [48]],      // a tab, a chip, a colour, a tile
    tap: [[32], [45], [60]],       // a button, a link to another page
    edge: [[40], [55], [70]],      // a swiped card is far enough to count
    leave: [[28], [40], [52]],     // a card is skipped
    firm: [[48], [64], [84]],      // the round buttons
    roll: [[20, 32, 24, 30, 28, 28, 45], [30, 32, 36, 30, 42, 28, 64], [40, 34, 48, 32, 56, 30, 84]],   // Shuffle, Random
    double: [[28, 60, 50], [40, 58, 66], [54, 56, 86]]   // Like, a download that is ready, installed
  };
  var RANK = { notch: 0, tick: 1, leave: 1, tap: 1, edge: 2, firm: 2, roll: 3, double: 3 }, HKEY = 'grug.phone.haptics', LEVELS = ['off', 'light', 'medium', 'strong'];
  var motor = 'vibrate' in navigator && !/iPhone|iPod/.test(navigator.userAgent), until = 0, strong = 0, refused = '';
  function haptics(v) {   // 0 off, 1 light, 2 medium, 3 strong; with a value, sets it. Strong unless picked: a phone set to less motion still answers a finger
    var n = -1; try { if (v !== undefined) localStorage.setItem(HKEY, LEVELS[v]); n = LEVELS.indexOf(localStorage.getItem(HKEY)); } catch (e) {}
    return motor ? n < 0 ? 3 : n : 0;
  }
  // this window makes every vibration, also for the page in the frame: it is the one that was tapped first.
  // true only means the browser took it: a phone on silent, in battery saver or with touch feedback off stays still and says nothing
  function feel(n) {
    var at = haptics(), f = FEEL[n] && at && FEEL[n][at - 1], now = performance.now(), ok = false; if (!f) return false;
    if (now < until && RANK[n] <= strong) return true;   // one press, one feel; nothing cuts a longer one short
    try { ok = navigator.vibrate(f); } catch (e) {}
    refused = ok ? '' : n;   // before the first finger has lifted a browser says no: again() asks once more when it has
    if (ok) { strong = RANK[n]; until = now + Math.max(n === 'notch' ? 62 : 80, f.reduce(function (a, b) { return a + b; }, 0) + (n === 'notch' ? 34 : 0)); }
    return ok;
  }
  function again() { if (refused) { var n = refused; refused = ''; feel(n); refused = ''; } }

  /* ---------- the window that stays: the box, full screen, the frames ---------- */
  function Shell() {
    var ask = H.requestFullscreen || H.webkitRequestFullscreen;
    var can = !!ask && !!(D.fullscreenEnabled || D.webkitFullscreenEnabled) && store('pa.nofs') !== '1';
    var installed = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches ||
      (matchMedia('(display-mode: fullscreen)').matches && !D.fullscreenElement);
    var idx = 0, on = false, view = null, seq = 0, gate = null, timer = 0, picking = 0, warm = { gl: [], work: [], audio: [] };
    var BLOCK = ['resize', 'scroll', 'keydown', 'keyup', 'pointerdown', 'pointermove', 'pointerup', 'mousemove', 'touchstart', 'touchmove', 'touchend', 'wheel', 'click', 'message', 'hashchange', 'storage', 'blur', 'focus', 'visibilitychange', 'beforeunload', 'error', 'unhandledrejection'];

    function full() { return installed || !!(D.fullscreenElement || D.webkitFullscreenElement); }

    // what the first page starts is noted, so it can be stopped when that page is left
    if (can && !installed) {
      try {
        var get = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (t) { var c = get.apply(this, arguments); if (c && /webgl/.test(t) && warm.gl.indexOf(c) < 0) warm.gl.push(c); return c; };
        [['Worker', warm.work], ['AudioContext', warm.audio]].forEach(function (p) {
          var K = W[p[0]]; if (!K || !W.Proxy) return;
          W[p[0]] = new Proxy(K, { construct: function (T, a, n) { var o = Reflect.construct(T, a, n === W[p[0]] ? T : n); p[1].push(o); return o; } });
        });
      } catch (e) {}
    }

    /* the box */
    function box() {
      if (gate) return;
      gate = D.createElement('div'); gate.id = 'pa-gate';
      var r = gate.attachShadow({ mode: 'open' });
      r.innerHTML = '<style>:host{all:initial;position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;' +
        'background:rgba(239,239,239,.22);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px)}' +
        'button{all:unset;box-sizing:border-box;width:15.5rem;padding:1.75rem 1.25rem 1.5rem;border-radius:1.75rem;background:#fff;color:#1F1A17;display:grid;justify-items:center;gap:1.1rem;cursor:pointer;' +
        "font:900 1.3rem/1.1 'Schibsted Grotesk','Helvetica Neue',Arial,sans-serif;letter-spacing:-.03em;text-align:center;box-shadow:0 18px 50px rgba(31,26,23,.2)}" +
        'button:focus-visible{outline:3px solid #1F1A17;outline-offset:4px}' +
        'span{display:grid;place-items:center;width:5.25rem;height:5.25rem;border-radius:1.5rem;background:#9BE338}svg{width:2.6rem;height:2.6rem}' +
        ':host(:active) button{transform:scale(.97)}button{transition:transform .15s}' +
        '@media (prefers-reduced-motion:no-preference){svg{animation:b 2.6s ease-in-out infinite}@keyframes b{50%{transform:scale(1.14)}}}</style>' +
        '<button type="button">' + '<span>' + icon('expand') + '</span>Tap for full screen</button>';
      gate.setAttribute('role', 'dialog'); gate.setAttribute('aria-modal', 'true'); gate.setAttribute('aria-label', 'Full screen');
      var wide = innerWidth / Math.min(screen.width, screen.height, innerWidth);   // a page drawn 1000 wide is shown small
      if (wide > 1.3) r.querySelector('button').style.zoom = wide;
      gate.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); feel('firm'); enter(); });
      gate.addEventListener('touchmove', function (e) { e.preventDefault(); }, { passive: false });
      H.appendChild(gate); hush(true);
      gate.tabIndex = -1; try { gate.focus({ preventScroll: true }); } catch (e) {}
      if (gate.animate && !calm.matches) gate.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' });
    }
    function unbox() {
      if (!gate) return;
      var g = gate; gate = null; hush(false); g.style.pointerEvents = 'none';
      if (!g.animate || calm.matches) return g.remove();
      g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease-out', fill: 'forwards' }).onfinish = function () { g.remove(); };
    }
    // nothing behind the box can be reached by the keyboard or a screen reader. A page's own <dialog> is on the browser's
    // top layer, over everything: the box joins it there
    function hush(v) {
      if (D.body) D.body.inert = v;
      if (view) view.box.inert = v;
      if (strip) strip.inert = v;
      if (v && gate && gate.showPopover) try { gate.popover = 'manual'; gate.style.cssText = 'margin:0;border:0;padding:0;width:100%;height:100%'; gate.showPopover(); } catch (e) {}
    }
    function enter() {
      var p, left = function () { can = false; store('pa.nofs', '1'); unbox(); };   // it said no: never lock anyone out
      try { p = ask.call(H, { navigationUI: 'hide' }); } catch (e) { return left(); }
      if (p && p.then) p.then(unbox, left);
      setTimeout(function () { if (gate && !full()) left(); }, 1800);
    }
    function typing() {
      try {
        for (var a = D.activeElement; a;) {
          if (a.tagName === 'IFRAME') { a = a.contentDocument && a.contentDocument.activeElement; continue; }
          if (a.shadowRoot && a.shadowRoot.activeElement) { a = a.shadowRoot.activeElement; continue; }
          return a.isContentEditable || a.tagName === 'TEXTAREA' || (a.tagName === 'INPUT' && !/^(button|submit|reset|checkbox|radio|range|color|file|image)$/.test(a.type));
        }
      } catch (e) {}
      return false;
    }
    function check() {
      clearTimeout(timer);
      if (full() || !can) return full() && unbox();
      if (gate) return;
      if (D.hidden || typing() || picking > Date.now() || (strip && strip.busy())) { timer = setTimeout(check, 700); return; }
      box();
    }
    function changed() { clearTimeout(timer); if (full()) unbox(); else timer = setTimeout(check, 900); }
    D.addEventListener('fullscreenchange', changed); D.addEventListener('webkitfullscreenchange', changed);

    // a file picker is another screen: it can end full screen for a moment
    function pickers(w) {
      var P = w.HTMLInputElement.prototype, c = P.click, note = function () { picking = Date.now() + 120000; };
      var over = function () { if (picking) picking = Date.now() + 1200; };
      P.click = function () { if (this.type === 'file') note(); return c.apply(this, arguments); };
      if (P.showPicker) { var s = P.showPicker; P.showPicker = function () { if (this.type === 'file') note(); return s.apply(this, arguments); }; }
      w.addEventListener('click', function (e) { var t = e.composedPath ? e.composedPath()[0] : e.target; if (t && t.tagName === 'INPUT' && t.type === 'file') note(); }, true);
      ['change', 'cancel'].forEach(function (n) { w.addEventListener(n, over, true); });
      w.addEventListener('focus', function (e) { if (e.target === w) over(); });
    }

    /* pages in the frame */
    var quiet = false, active = function () { return !quiet && can && !installed && (on || full()); };
    function sameSite(u) { return u.origin === location.origin; }
    function follow(u, w, replace) {   // true: this window takes it from here
      if (!/^https?:$/.test(u.protocol)) return false;
      if (!sameSite(u)) { W.open(u.href, '_blank', 'noopener'); return true; }
      if (OWN.test(u.pathname) && !OWN.test(path)) { setTimeout(function () { stop = {}; quiet = true; W.location.href = u.href; }, 0); return true; }
      if (/\.(?!html?$)[a-z0-9]{2,5}$/i.test(u.pathname)) return false;   // a file
      go(u.href, { replace: replace }); return true;
    }
    // every page that shows, wherever it came from, hands its links over
    function adopt(w) {
      try { if (w.__pa || !w.document) return; w.__pa = 1; } catch (e) { return; }
      pickers(w);
      if (w.navigation && w.navigation.addEventListener) {
        w.navigation.addEventListener('navigate', function (e) {
          if (!active() || !e.cancelable || e.hashChange || e.downloadRequest != null || e.formData || e.navigationType === 'traverse') return;
          if (e.destination.sameDocument) return;
          if (e.navigationType === 'reload' && w !== W) return;
          if (follow(new URL(e.destination.url), w, e.navigationType !== 'push')) e.preventDefault();
        });
      }
      w.addEventListener('click', function (e) {
        if (!active() || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey) return;
        var a = e.composedPath ? e.composedPath().find(function (n) { return n.tagName === 'A' && n.href; }) : e.target.closest('a[href]');
        if (!a || a.hasAttribute('download')) return;
        var u = new URL(a.href), blank = /^_blank$/i.test(a.target);
        if (blank ? !sameSite(u) : !!w.navigation) return;
        if (!blank && u.hash && u.href.split('#')[0] === w.location.href.split('#')[0]) return;
        if (follow(u, w)) e.preventDefault();
      });
      if (w !== W) {
        ['hashchange', 'popstate'].forEach(function (n) { w.addEventListener(n, function () { sync(w); }); });
        ['pushState', 'replaceState'].forEach(function (n) { var f = w.history[n]; w.history[n] = function () { var r = f.apply(w.history, arguments); sync(w); return r; }; });
      }
    }
    function sync(w) {
      if (!view || view.win() !== w) return;
      try {
        if (w.location.href !== location.href && /^http/.test(w.location.href)) history.replaceState(Object.assign({}, history.state, { pa: idx }), '', w.location.href);
        if (w.document.title) D.title = w.document.title;
      } catch (e) {}
    }
    function go(url, o) {
      o = o || {};
      var u = new URL(url, location.href);
      if (!active()) { if (o.replace) location.replace(u.href); else location.href = u.href; return; }
      try { history.replaceState(Object.assign({}, history.state, { pa: idx, y: (view ? view.win() : W).scrollY }), ''); } catch (e) {}
      if (o.replace) history.replaceState({ pa: idx }, '', u.href);
      else history.pushState({ pa: ++idx }, '', u.href);
      show(u.href, o.how || 'push');
    }
    W.addEventListener('popstate', function (e) {
      if (!on) return;
      e.stopImmediatePropagation();
      var s = e.state || {}, n = s.pa || 0, how = n < idx ? 'back' : 'push';
      idx = n; show(location.href, how, s.y);
    });

    function show(url, how, y) {
      var my = ++seq, old = view, box = D.createElement('div'), f = D.createElement('iframe'), done = false;
      box.className = 'pa-view'; f.id = 'pa-frame'; f.title = 'Grug Digital';
      f.setAttribute('allow', 'fullscreen; autoplay; clipboard-read; clipboard-write; camera; microphone; gamepad; accelerometer; gyroscope; screen-wake-lock; web-share');
      f.setAttribute('allowfullscreen', '');
      box.appendChild(f); box.style.visibility = 'hidden';
      var me = { box: box, f: f, win: function () { return f.contentWindow; }, y: y };
      if (old) old.f.id = 'pa-old';
      if (!on) { on = true; setTimeout(leave, 0); }
      view = me; f.src = url; H.appendChild(box);
      function fit() {   // a page made for a fixed width (the 90s pages) is shown whole
        var m, n = 0;
        try { m = f.contentDocument.querySelector('meta[name=viewport]'); n = m && +(/width\s*=\s*(\d+)/.exec(m.content) || [])[1]; } catch (e) {}
        var s = n > innerWidth ? innerWidth / n : 1;
        f.style.width = 100 / s + '%'; f.style.height = 100 / s + '%'; f.style.transform = s < 1 ? 'scale(' + s + ')' : '';
      }
      me.fit = fit;
      me.ready = function () {
        if (done || my !== seq) return; done = true;
        adopt(f.contentWindow); if (strip) strip.close(); try { bottom(f.contentWindow.location.pathname); } catch (e) {} fit(); sync(f.contentWindow);
        if (y) { var t0 = Date.now(), again = function () { try { var w = f.contentWindow; if (Math.abs(w.scrollY - y) > 2) w.scrollTo(0, y); if (w.scrollY < y - 2 && Date.now() - t0 < 2500) setTimeout(again, 120); } catch (e) {} }; again(); }
        box.style.visibility = '';
        if (gate) box.inert = true;
        var end = function () {
          box.style.zIndex = '';
          [].forEach.call(D.querySelectorAll('.pa-view'), function (b) { if (b !== box && (!view || b !== view.box)) b.remove(); });
          if (D.body) D.body.style.display = 'none';
          try { f.contentWindow.focus(); } catch (e) {}
        };
        if (!box.animate || calm.matches) return end();
        var ease = { duration: 300, easing: 'cubic-bezier(.22,.8,.26,1)', fill: 'both' }, a;
        if (how === 'back') {
          if (old) { old.box.style.zIndex = 2; old.box.animate([{ transform: 'none' }, { transform: 'translate3d(100%,0,0)' }], ease); }
          a = box.animate([{ transform: 'translate3d(-24%,0,0)' }, { transform: 'none' }], ease);
        } else if (how === 'tab') {
          box.style.zIndex = 2; a = box.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'ease-out', fill: 'both' });
        } else {
          box.style.zIndex = 2;
          if (old) old.box.animate([{ transform: 'none' }, { transform: 'translate3d(-24%,0,0)' }], ease);
          a = box.animate([{ transform: 'translate3d(100%,0,0)' }, { transform: 'none' }], ease);
        }
        a.onfinish = function () { a.cancel(); end(); };
      };
      f.addEventListener('load', function () {
        try { if (f.contentWindow.location.href === 'about:blank') return; } catch (e) {}
        if (view === me) { me.ready(); adopt(f.contentWindow); fit(); sync(f.contentWindow); }
      });
      setTimeout(me.ready, 1600);
    }
    // the first page is left for good: it saves what it saves when a page closes, then everything it runs is stopped
    function leave() {
      try { W.dispatchEvent(new PageTransitionEvent('pagehide', { persisted: false })); } catch (e) {}
      BLOCK.forEach(function (n) { stop[n] = 1; });
      var was = D.querySelector('link[href*="phone-app.css"]'), look = D.createElement('link'); look.rel = 'stylesheet'; look.href = was ? was.href : '/static/grug/phone-app.css'; D.head.appendChild(look);   // the first one goes with the page
      W.requestAnimationFrame = function () { return 0; };
      var last = setTimeout(function () {}, 0), i; for (i = 1; i < last && i < 200000; i++) if (!keep[i]) { clearTimeout(i); clearInterval(i); }
      warm.work.forEach(function (w) { try { w.terminate(); } catch (e) {} });
      warm.audio.forEach(function (a) { try { a.close(); } catch (e) {} });
      warm.gl.forEach(function (c) { try { var x = c.getExtension('WEBGL_lose_context'); x && setTimeout(function () { x.loseContext(); }, 1900); } catch (e) {} });
      warm = { gl: [], work: [], audio: [] };
      setTimeout(function () {
        D.querySelectorAll('video,audio').forEach(function (m) { try { m.pause(); } catch (e) {} });
        if (D.body) { D.body.replaceChildren(); D.body.style.display = 'none'; }
        var v = D.querySelector('meta[name=viewport]'); if (v) v.content = 'width=device-width,initial-scale=1';
        H.className = 'pa pa-shell' + (strip && !strip.hidden ? ' pa-strip' : '') + (can && !installed ? ' pa-full' : ''); H.removeAttribute('style'); dispatchFit();
      }, 1950);
    }
    var keep = {}, stop = {}, realTimeout = W.setTimeout;
    var setTimeout = function (f, ms) { var id = realTimeout.call(W, function () { delete keep[id]; f(); }, ms || 0); keep[id] = 1; return id; };
    var clearTimeout = function (id) { W.clearTimeout(id); delete keep[id]; };
    BLOCK.forEach(function (n) { W.addEventListener(n, function (e) { if (stop[n]) { if (n === 'resize') dispatchFit(); if (e.composedPath && (e.composedPath().indexOf(gate || D) >= 0 && gate || e.composedPath().indexOf(strip || D) >= 0 && strip)) return; e.stopImmediatePropagation(); if (/error|reject/.test(n)) e.preventDefault(); } }, true); });
    function dispatchFit() { if (view) try { view.fit(); } catch (e) {} }

    /* the install bar */
    var strip = null, offer = null, own = OWN.test(path);
    function kept(v) { try { if (v === undefined) return localStorage.getItem('pa.installed') === '1'; if (v) localStorage.setItem('pa.installed', '1'); else localStorage.removeItem('pa.installed'); } catch (e) { return false; } }
    if (!own) {
      W.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); offer = e; kept(false); bottom(path); });
      W.addEventListener('appinstalled', function () { offer = null; kept(true); bottom(); feel('double'); });
      if (navigator.getInstalledRelatedApps) navigator.getInstalledRelatedApps().then(function (a) { if (a.length) { kept(true); bottom(); } }, function () {});
    }
    // p: the page on show
    function bottom(p) {
      var want = !own && !installed && !kept() && !(p && BARE.test(p));
      if (p === undefined && !strip) want = false;
      H.classList.toggle('pa-strip', want);
      if (!strip && want) make();
      if (strip) strip.hidden = !want;
      dispatchFit();
    }
    function make() {
      strip = D.createElement('div'); strip.id = 'pa-install';
      var r = strip.attachShadow({ mode: 'open' }), ios = /iPhone|iPod/.test(navigator.userAgent);
      r.innerHTML = '<style>:host{all:initial;position:fixed;z-index:2147483100;left:0;right:0;bottom:0;color:#1F1A17;' + "font:800 .95rem/1.2 'Schibsted Grotesk','Helvetica Neue',Arial,sans-serif;letter-spacing:-.025em;-webkit-user-select:none;user-select:none}:host([hidden]){display:none}" +
        '*{box-sizing:border-box}button{all:unset;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}' +
        '.bar{display:flex;align-items:center;gap:.65rem;width:100%;height:calc(var(--pa-in) + env(safe-area-inset-bottom,0px));padding:0 .5rem calc(var(--pa-zone,0px) + env(safe-area-inset-bottom,0px)) .75rem;background:#1F1A17;color:#fff}' +
        '.bar img{width:1.75rem;height:1.75rem;border-radius:.45rem}.bar b{flex:1;font-weight:800}.bar i{font-style:normal;padding:.5rem 1.05rem;border-radius:2rem;background:#9BE338;color:#1F1A17;transition:transform .15s}.bar:active i{transform:scale(.95)}' +
        'button:focus-visible{outline:3px solid #9BE338;outline-offset:-3px}' +
        '.how{position:absolute;left:0;right:0;bottom:100%;padding:1.35rem 1.25rem;border-radius:1.5rem 1.5rem 0 0;background:#fff;box-shadow:0 -14px 40px rgba(31,26,23,.2)}.how[hidden]{display:none}' +
        'p{display:flex;align-items:center;gap:.9rem;margin:0;font-size:1.1rem}p+p{margin-top:.85rem}p span{flex:none;display:grid;place-items:center;width:2.75rem;height:2.75rem;border-radius:.9rem;background:#EFEFEF;font-size:1.5rem;font-weight:900}p svg{width:1.35rem;height:1.35rem}</style>' +
        '<div class="how" role="status" hidden><p><span>' + (ios ? icon('share') : '\u22ee') + '</span>' + (ios ? 'Tap Share' : 'Open your browser\u2019s menu') + '</p><p><span>' + icon('add') + '</span>' + (ios ? 'Add to Home Screen' : 'Add to Home screen') + '</p></div>' +
        '<button class="bar" type="button" aria-label="Install Grug Store"><img src="/static/grug/app/grug-192.png" alt="" width="28" height="28"><b>Grug Store</b><i>Install</i></button>';
      var how = r.querySelector('.how');
      r.querySelector('.bar').addEventListener('click', function () {
        if (!offer) {   // by hand, from the browser's own menu: that needs the browser back, so the box waits
          how.hidden = !how.hidden;
          if (!how.hidden && full()) try { (D.exitFullscreen || D.webkitExitFullscreen).call(D); } catch (e) {}
          if (how.hidden) check();
          return;
        }
        how.hidden = true; var o = offer; offer = null;
        o.prompt(); if (o.userChoice) o.userChoice.then(function (c) { if (c.outcome === 'accepted') { kept(true); bottom(); } }, function () {});
      });
      strip.close = function () { how.hidden = true; };
      strip.busy = function () { return !how.hidden; };
      H.appendChild(strip);
    }
    // the Avatar Maker opens only inside an app: this one counts (its pwa-guard.js reads the note)
    if (installed) store('pwa-app', '1');

    if (can && !installed) H.classList.add('pa-full');
    adopt(W);
    bottom(path);
    if (can && !installed && !full()) box();
    return {
      feel: feel, again: again, haptics: haptics, go: go, full: full, adopt: adopt, sync: sync, active: active, installed: installed,
      ready: function (w) { if (view && view.win() === w) view.ready(); },
      back: function () {
        if (idx > 0) history.back();
        else if (!on && D.referrer.indexOf(location.origin + '/') === 0 && history.length > 1) history.back();
        else go('/', { how: 'back' });
      }
    };
  }

  var app = W.GrugPhone = framed && shell ? shell : framed ? { go: function (u) { location.href = u; }, back: function () { history.back(); }, full: function () { return true; }, feel: function () {}, again: function () {}, haptics: function () { return 0; }, ready: function () {}, sync: function () {}, adopt: function () {} } : Shell();
  if (framed) app.adopt(W);

  /* ---------- what is touched, and how it feels ---------- */
  var PRESS = 'button,a[href],summary,select,label,input[type=checkbox],input[type=radio],input[type=color],input[type=file],[role=button],[role=tab],[role=switch],[role=option],[role=radio],[data-haptic]';
  function kind(b) {
    var h = b.closest('[data-haptic]'); if (h) return h.dataset.haptic;
    if (b.disabled || b.getAttribute('aria-disabled') === 'true') return 'off';
    var words = (b.getAttribute('aria-label') || b.dataset.name || b.textContent || '').trim();
    if (/^(shuffle|random|surprise)/i.test(words) || b.matches('.mk-act.hot')) return 'roll';
    if (b.matches('.gc-deck-like')) return 'double';
    if (b.matches('.mk-act,.gc-act') || /^(download|get my|install|export|save)\b/i.test(words)) return 'firm';
    if (b.matches('label') && !b.querySelector('input:not([type=range]):not([type=text]):not([type=number]):not([type=search])') && !(b.control && /^(checkbox|radio|file|color)$/.test(b.control.type))) return 'off';
    if (b.matches('[role=tab],[role=option],[role=radio],[aria-pressed],[aria-selected],summary,select,input,label,.tile,[data-t]')) return 'tick';
    return 'tap';
  }
  // in something that scrolls a finger may be about to scroll: wait until it lifts
  function scrolls(path) {
    return path.some(function (n) {
      if (n === D.documentElement) return n.scrollHeight > innerHeight + 2 && !/hidden|clip/.test(getComputedStyle(n).overflowY + getComputedStyle(D.body).overflowY);
      if (n.nodeType !== 1 || n === D.body) return false;
      var c = getComputedStyle(n); if (c.position === 'fixed') fixed = true;
      return !fixed && (/auto|scroll/.test(c.overflowY) && n.scrollHeight > n.clientHeight + 2 || /auto|scroll/.test(c.overflowX) && n.scrollWidth > n.clientWidth + 2);
    }) && !fixed;
  }
  var fixed = false, wait = null, slide = null;
  W.addEventListener('pointerdown', function (e) {
    wait = slide = null; if (e.pointerType === 'mouse' || !e.isPrimary || !app.haptics()) return;
    var path = e.composedPath(), t = path[0]; if (!t.closest) return;
    if (t.matches('input[type=range]')) { slide = { el: t, at: null }; return; }
    var b = path.find(function (n) { return n.matches && n.matches(PRESS); }); if (!b) return;
    var k = kind(b); if (!FEEL[k] || path.some(function (n) { return n.id === 'pa-gate'; })) return;
    fixed = false;
    if (scrolls(path)) wait = { k: k, x: e.clientX, y: e.clientY }; else app.feel(k);
  }, true);
  W.addEventListener('pointerup', function (e) { if (wait && Math.hypot(e.clientX - wait.x, e.clientY - wait.y) < 12) app.feel(wait.k); else app.again(); wait = slide = null; }, true);
  W.addEventListener('pointercancel', function () { wait = null; }, true);
  W.addEventListener('input', function (e) {
    var t = e.composedPath()[0]; if (!slide || slide.el !== t || !e.isTrusted) return;
    var lo = +t.min || 0, hi = t.max === '' ? 100 : +t.max, steps = (hi - lo) / (+t.step || 1), n = steps > 20 || !(steps > 0) ? 20 : steps, at = Math.round((t.value - lo) / (hi - lo) * n);
    if (at === slide.at) return;
    var first = slide.at === null; slide.at = at; app.feel(!first && (+t.value === lo || +t.value === hi) ? 'tick' : 'notch');
  }, true);
  // a download that is ready says so
  (function () {
    var c = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function () { if (this.hasAttribute('download')) W.setTimeout(function () { app.feel('double'); }, 180); return c.apply(this, arguments); };
  })();

  /* ---------- the look ---------- */
  var TABS = /^\/($|index\.html|agents\/asset-studio\/|grug-flatpack\/|packs\/|asset-studio\/(index\.html)?$|pack-shack\/|toolbox\/|gold\/|wallet\/|mcskins\/|research\/|studio\/$|minecraft-skins\/|roblox-classic-clothing\/|roblox-skyboxes\/|roblox-to-minecraft\/$)/;
  var ROOTS = { '/': 'home', '/packs/': 'packs', '/roblox-classic-clothing/': 'swipe', '/minecraft-skins/': 'swipe' };
  var NAMES = {
    '/agents/asset-studio/': 'AI agents',
    '/grug-flatpack/': 'Flatpack',
    '/': '', '/packs/': 'Packs', '/pack-shack/': 'Pack Shack', '/toolbox/': 'Tools', '/gold/': 'Grug Gold', '/wallet/': 'Wallet', '/mcskins/': 'Minecraft', '/skins/': 'Roblox to Minecraft',
    '/minecraft-skins/': 'Minecraft skins', '/roblox-classic-clothing/': 'Roblox wearables', '/roblox-skyboxes/': 'Skyboxes', '/roblox-faces/': 'Face Maker', '/research/': 'Research', '/roblox-to-minecraft/': 'Skin converter',
    '/roblox-pet-maker/': 'Pet Maker', '/living-wallpaper/': 'Living wallpaper', '/aquarium-studio/': 'Aquarium', '/avatar-maker/': 'Avatar Maker', '/miniature-horse-tack/': 'Horse tack', '/grug-glass-kit/': 'Glass Kit',
    '/pack-shack/animals/': 'Animals', '/pack-shack/clocks/': 'Totems and clocks', '/pack-shack/home/': 'Home', '/pack-shack/finish/': 'Finish', '/pack-shack/done/': 'Your pack',
    '/packs/grug-characters-general-1/': 'Characters'
  };
  var tabs = TABS.test(path), root = ROOTS[path.replace(/index\.html$/, '')];
  H.classList.add('pa'); if (tabs) H.classList.add('pa-tabs'); if (root) H.classList.add('pa-root', 'pa-' + root);

  function name() {
    var p = path.replace(/index\.html$/, ''); if (p in NAMES) return NAMES[p];
    var m = W.GRUG_MENU && find(p); if (m) return m[0].replace(/^Roblox (Custom )?/, '').replace(/ · WIP$/, '');
    return (D.title || '').split(/ [·|:–—-] |[:|]/)[0].trim();
  }
  function find(p) { var r; W.GRUG_MENU.sections.some(function (s) { return (s.links || []).some(function (l) { if (l[1] === p) { r = l; return true; } }); }); return r; }

  function button(cls, label, ic) { var b = D.createElement('button'); b.type = 'button'; b.className = cls; b.setAttribute('aria-label', label); b.innerHTML = icon(ic); return b; }
  function bar() {
    var mark = [].filter.call(D.querySelectorAll('a[href="/"]'), function (a) { return a.querySelector('[data-g-logo],.g-logo,svg') && !a.closest('footer,#pa-tabs,.gm') && !/^Back/.test(a.getAttribute('aria-label') || ''); })[0];
    var nav = D.querySelector('.mk-bar') || D.querySelector('.g-nav') || (mark && mark.closest('header,nav')); if (!nav || nav.querySelector('.pa-back')) return;
    var logo = mark && nav.contains(mark) ? mark : nav.querySelector(':scope > .g-logo');
    nav.classList.add('pa-bar');
    if (root !== 'home') {
      if (logo) logo.classList.add('pa-logo');
      if (!root) {
        var b = button('pa-back', 'Back', 'arrow_left'); b.addEventListener('click', function () { app.back(); });
        if (logo) logo.before(b); else nav.prepend(b);
      }
      if (nav.matches('.g-nav') && ![].some.call(nav.querySelectorAll('h1,h2,[class*=title],[class*=name],form'), function (n) { return n.offsetWidth > 1; })) {
        var t = D.createElement('span'); t.className = 'pa-name'; t.textContent = name();
        if (logo) logo.after(t); else nav.prepend(t);
        var here = nav.querySelector('.ps-here'); if (here) here.classList.add('pa-logo');
      }
    }
  }

  /* the tabs, and the sheet of makers */
  var ui = null;
  function css() {
    return ':host{all:initial}*{box-sizing:border-box}a,button{all:unset;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}' +
      ".tabs{position:fixed;z-index:2147483000;left:0;right:0;bottom:var(--pa-low,0px);display:flex;height:calc(var(--pa-tab) + var(--pa-safe,0px));padding:0 .25rem var(--pa-safe,0px);background:var(--g-surface,#fff);color:var(--g-muted,#5F5B55);box-shadow:0 -6px 20px rgba(31,26,23,.07);font:750 .72rem/1 'Schibsted Grotesk','Helvetica Neue',Arial,sans-serif;letter-spacing:-.01em;-webkit-user-select:none;user-select:none}" +
      '.tabs>*{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.3rem;transition:color .2s}' +
      '.tabs i{display:grid;place-items:center;width:3.4rem;height:1.95rem;border-radius:1rem;transition:background-color .25s,transform .2s cubic-bezier(.3,1.6,.5,1)}svg{width:1.35rem;height:1.35rem;display:block}' +
      '.tabs .on{color:var(--g-text,#1F1A17)}.tabs .on i{background:#9BE338;color:#1F1A17}.tabs>*:active i{transform:scale(.88)}:focus-visible{outline:3px solid var(--g-text,#1F1A17);outline-offset:-3px;border-radius:.8rem}' +
      ".sheet{position:fixed;z-index:2147482000;inset:0 0 var(--pa-low,0px);overflow-y:auto;overscroll-behavior:contain;background:var(--g-bg,#EFEFEF);color:var(--g-text,#1F1A17);padding:0 1rem calc(var(--pa-tab) + 1.5rem + env(safe-area-inset-bottom,0px));font:800 .82rem/1.12 'Schibsted Grotesk','Helvetica Neue',Arial,sans-serif;letter-spacing:-.02em;scrollbar-width:none;-webkit-user-select:none;user-select:none}" +
      '.sheet[hidden]{display:none}.head{position:sticky;top:0;z-index:1;display:flex;align-items:center;justify-content:space-between;height:3.75rem;margin:0 -1rem;padding:0 .75rem 0 1rem;background:var(--g-bg,#EFEFEF);font-weight:900;font-size:1.4rem;letter-spacing:-.045em}.head button{display:grid;place-items:center;width:2.75rem;height:2.75rem;border-radius:50%;background:var(--g-surface,#fff)}.head svg{width:1rem;height:1rem}' +
      'h2{margin:1.35rem 0 .7rem;font:900 1.1rem/1 inherit;font-size:1.1rem;font-weight:900;letter-spacing:-.035em}.head+h2{margin-top:.25rem}' +
      '.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.9rem .7rem}.grid a{display:flex;flex-direction:column;gap:.45rem;text-align:center;transition:transform .15s}.grid a:active{transform:scale(.95)}' +
      '.grid img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:1.15rem;background:var(--g-surface-3,#E9E9E5)}' +
      '@media (prefers-reduced-motion:reduce){*{transition:none!important}}';
  }
  function build() {
    if (!tabs || !D.body || ui) return;
    var host = D.createElement('div'); host.id = 'pa-tabs'; D.body.appendChild(host);
    ui = host.attachShadow({ mode: 'open' });
    var T = [['Home', '/', 'house', 'home'], ['Make', '', 'magic_wand', 'make'], ['Swipe', '/roblox-classic-clothing/', 'heart', 'swipe'], ['Packs', '/packs/', 'box', 'packs'], ['Menu', '', 'grid_fine', 'menu']];
    var here = root || (/^\/(pack-shack|toolbox|studio|roblox-skyboxes)\//.test(path) ? 'make' : '');
    ui.innerHTML = '<style>' + css() + '</style><nav class="tabs" aria-label="App">' + T.map(function (t) {
      var at = ' data-t="' + t[3] + '"' + (t[3] === here ? ' class="on" aria-current="page"' : '');
      return t[1] ? '<a href="' + t[1] + '"' + at + '><i>' + icon(t[2]) + '</i>' + t[0] + '</a>' : '<button type="button" aria-haspopup="dialog"' + at + '><i>' + icon(t[2]) + '</i>' + t[0] + '</button>';
    }).join('') + '</nav><div class="sheet" role="dialog" aria-modal="true" aria-label="Make" hidden></div>';
    var all = ui.querySelectorAll('.tabs>*'), sheet = ui.querySelector('.sheet'), up = '', watch = null;
    function mark(k) { [].forEach.call(all, function (a) { a.classList.toggle('on', a.dataset.t === (k || here)); }); }
    function close(quiet) {
      var was = up; up = ''; if (watch) { try { watch.destroy(); } catch (e) {} watch = null; }
      if (was === 'make') { sheet.hidden = true; H.classList.remove('pa-lock'); }
      if (was === 'menu' && !quiet) { var x = D.querySelector('.gm:not([hidden]) .gm-close'); if (x) x.click(); }
      mark();
    }
    function open(k) {
      if (up === k) return close();
      if (up) close();
      need(function () {
        up = k; mark(k);
        if (k === 'menu') {
          W.GRUG_MENU.open(ui.querySelector('[data-t=menu]'));
          var end = D.querySelector('.gm .gm-body');   // what the footer has on a computer
          if (end) end.insertAdjacentHTML('beforeend', '<div class="pa-about">' + [['Help', '/support.html'], ['Privacy', '/privacy.html'], ['Terms', '/terms.html'], ['All pages', '/directory/'], ['Site history', '/history/']].map(function (l) { return '<a href="' + l[1] + '">' + l[0] + '</a>'; }).join('') + (motor ? '<div class="pa-buzz" role="radiogroup" aria-label="Vibration"><i data-g-icon="mobile_phone"></i>Vibration<span>' + ['Off', 'Light', 'Medium', 'Strong'].map(function (n, i) { return '<button type="button" role="radio" data-haptic="off" data-n="' + i + '">' + n + '</button>'; }).join('') + '</span></div>' : '') + '</div>');
          var buzz = D.querySelector('.gm .pa-buzz');
          if (buzz) {
            if (W.GRUG && GRUG.hydrate) GRUG.hydrate(buzz);
            var paint = function () { [].forEach.call(buzz.querySelectorAll('button'), function (n) { n.setAttribute('aria-checked', String(+n.dataset.n === app.haptics())); }); }; paint();
            buzz.addEventListener('click', function (e) { var n = e.target.closest('button'); if (!n) return; app.haptics(+n.dataset.n); paint(); app.feel('firm'); });   // each one plays itself
          }
        }
        else { makers(sheet); sheet.hidden = false; sheet.scrollTop = 0; H.classList.add('pa-lock'); sheet.querySelector('.head button').onclick = function () { close(); }; }
        if (sheet.animate && !calm.matches && k === 'make') sheet.animate([{ transform: 'translate3d(0,2.5rem,0)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.22,.8,.26,1)' });
        if (W.CloseWatcher) try { watch = new CloseWatcher(); watch.onclose = function () { watch = null; close(); }; } catch (e) {}   // the phone's own Back closes it
      });
    }
    ui.addEventListener('click', function (e) {
      var b = e.target.closest('[data-t]'), a = e.target.closest('.sheet a');
      if (a) return void setTimeout(function () { close(); }, 400);
      if (!b) return;
      if (b.dataset.t === 'make' || b.dataset.t === 'menu') return open(b.dataset.t);
      if (up) close();
      e.preventDefault(); e.stopPropagation();
      if (b.getAttribute('href') === path) { W.scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' }); return; }
      app.go(b.getAttribute('href'), { how: 'tab' });
    });
    D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && up === 'make') close(); });
    new MutationObserver(function () { if (up === 'menu' && !H.classList.contains('gm-lock')) close(true); }).observe(H, { attributes: true, attributeFilter: ['class'] });
  }
  // a page without the storefront's menu gets it when it is first asked for
  function need(f) {
    if (W.GRUG_MENU) return f();
    ['/static/grug/grug.css', '/static/grug/menu.css'].forEach(function (h) { if (!D.querySelector('link[href^="' + h + '"]')) { var l = D.createElement('link'); l.rel = 'stylesheet'; l.href = h; D.head.appendChild(l); } });
    var add = function (s, g) { var e = D.createElement('script'); e.src = s; e.onload = g; D.head.appendChild(e); };
    var menu = function () { add('/static/grug/menu.js?app', f); };
    if (W.GRUG) menu(); else add('/static/grug/grug.js', menu);
  }
  function makers(sheet) {
    var g = { Characters: [], Minecraft: [], Roblox: [], More: [] };
    W.GRUG_MENU.sections.forEach(function (s) {
      var skip = /^(Asset studio|Asset packs|Grug Research|More|Games|Legacy|Archive)$/.test(s.name); if (skip || !s.links) return;
      if (s.name === 'Pack Shack') g.Minecraft.push(['Roblox to Minecraft', '/skins/', '/static/grug/tools/roblox-import-demo-result.webp']);
      s.links.forEach(function (l) {
        if (l[1] === '/minecraft-skins/') return;
        g[s.name === 'Characters' ? 'Characters' : s.name === 'Pack Shack' ? 'Minecraft' : /roblox|^Hair|^Accessory/i.test(l[0]) ? 'Roblox' : 'More'].push(l);
      });
    });
    sheet.innerHTML = '<div class="head">Make<button type="button" aria-label="Close">' + icon('cross') + '</button></div>' + Object.keys(g).filter(function (k) { return g[k].length; }).map(function (k) {
      return '<h2>' + k + '</h2><div class="grid">' + g[k].map(function (l) {
        return '<a href="' + esc(l[1]) + '"><img loading="lazy" decoding="async" src="' + esc(l[2]) + '"' + (l[1] === '/character/stylized/' ? ' style="object-position:14% 50%"' : '') + ' alt="">' + esc(l[0].replace(/^Roblox (?=.*(Maker|faces|skyboxes))/i, '').replace(/ · WIP$/, '').replace(/^./, function (c) { return c.toUpperCase(); })) + '</a>';
      }).join('') + '</div>';
    }).join('');
  }

  /* the home page: its own cards, laid out like an app's first screen */
  function home() {
    if (root !== 'home') return;
    var col = D.querySelector('main .s-col.s-top'); if (!col) return;
    var wide = [].slice.call(col.querySelectorAll(':scope > .g-grid > a.is-wide:not(.s-gold)'));
    if (!wide.length) return;
    var f = D.createElement('div'); f.className = 'pa-feature';
    var swipe = D.createElement('a'); swipe.className = 'g-item is-wide pa-swipe'; swipe.href = '/roblox-classic-clothing/'; swipe.dataset.gAccent = 'pink';
    swipe.innerHTML = '<div class="g-cover"><div class="pa-pic"><img src="/static/grug/app/swipe.webp" alt="" decoding="async"></div><span class="g-cover-word">Swipe clothes</span></div>';
    var rank = function (a) { var h = a.getAttribute('href'); return h === '/asset-studio/' ? 0 : h === '/pack-shack/' ? 1 : h === '/asset-studio/characters/' ? 2 : 3; };
    wide.sort(function (a, b) { return rank(a) - rank(b); });
    wide.forEach(function (a) { [].forEach.call(a.querySelectorAll('source'), function (s) { s.remove(); }); if (/itch\.io\/roblox-to-minecraft/.test(a.href)) a.href = '/skins/'; });
    f.append(wide[0], swipe); wide.slice(1).forEach(function (a) { f.appendChild(a); });
    var g = D.createElement('nav'); g.className = 'pa-apps'; g.setAttribute('aria-label', 'Apps');
    g.innerHTML = [
      ['Avatar Maker', '/avatar-maker/', '/avatar-maker/icons/icon-192.png'], ['Skins', '/minecraft-skins/', '/static/grug/menu-previews/skins.webp'], ['Skin converter', '/skins/', '/static/grug/tools/roblox-import-demo-result.webp'],
      ['Faces', '/roblox-classic-clothing/?kind=faces&view=browse', '/static/grug/experimental/roblox-faces.webp'], ['People', '/asset-studio/characters/', '/static/grug/menu-previews/grugsapiens.webp'], ['Chains', '/roblox-custom-chain-maker/', '/roblox-custom-chain-maker/menu-preview.webp'],
      ['Skies', '/roblox-skyboxes/', '/static/grug/experimental/roblox-skyboxes.webp'], ['Cars', '/roblox-car-maker/', '/roblox-car-maker/menu-preview.webp']
    ].map(function (l) { return '<a href="' + l[1] + '"><img src="' + l[2] + '" alt="" width="192" height="192" decoding="async">' + l[0] + '</a>'; }).join('');
    col.prepend(f, g);
    [].forEach.call(col.querySelectorAll(':scope > .g-grid'), function (x) { if (!x.children.length) x.remove(); });
    var m = col.querySelector('.s-makers'); if (m) m.insertAdjacentHTML('beforebegin', '<h2 class="g-h2 pa-h">Minecraft</h2>');
    H.classList.add('pa-home-ready');
  }

  function start() {
    if (start.done || !D.body) return; start.done = 1;
    try { home(); } catch (e) { console.error(e); }
    try { bar(); build(); } catch (e) { console.error(e); }
    [500, 1500, 4000].forEach(function (ms) { W.setTimeout(function () { if (!D.querySelector('.pa-bar')) try { bar(); } catch (e) {} }, ms); });   // a page that draws its own bar
    if (!framed) { var short = function () { if (H.classList.contains('pa-strip') && !H.classList.contains('pa-shell') && !D.body.classList.contains('pa-short') && Math.abs(D.body.offsetHeight - innerHeight) < 2 && !tabs) D.body.classList.add('pa-short'); }; short(); setTimeout(short, 600); }
    if (framed) {
      var t = D.querySelector('title'); if (t) new MutationObserver(function () { app.sync(W); }).observe(t, { childList: true });
      raf(function () { raf(function () { app.ready(W); }); });
    }
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
