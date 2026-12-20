// pwa-guard.js: Chrome-only gate + "only show content inside the installed app",
// plus an optional demo mode that lets the app run in any browser tab with limits.
// Loaded in <head> of every page. data-role="install" on the install page,
// data-role="content" (default) everywhere else.
(function () {
  var START = 'characters.html';                    // page the installed app opens to
  var DEMO = true;                        // "Try the demo" allowed (from store.json demo.enabled)
  var DEMO_BLOCK = true;            // demo can't download files (store.json demo.block_downloads)
  var ACCENT = '#9BE338', ON_ACCENT = '#1F1A17';

  var me = document.currentScript;
  var role = (me && me.getAttribute('data-role')) || 'content';
  var base = me && me.src ? new URL('.', me.src).href : new URL('.', location.href).href;

  var ua = navigator.userAgent;
  var isIOS = /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/.test(ua);
  var brands = ((navigator.userAgentData && navigator.userAgentData.brands) || [])
    .map(function (b) { return b.brand; });

  var isChrome;
  if (isIOS) {
    isChrome = /CriOS/.test(ua) || typeof window.__gCrWeb !== 'undefined';
  } else if (brands.length) {
    isChrome = brands.indexOf('Google Chrome') !== -1;
  } else {
    isChrome = /Chrome\/\d/.test(ua) &&
      !/Edg|OPR|SamsungBrowser|YaBrowser|Vivaldi|Brave|UCBrowser|Whale|DuckDuckGo/.test(ua);
  }

  // The app's display modes. "fullscreen" only when the manifest asks for it: a normal browser window in full screen
  // (F11) reports display-mode: fullscreen too, and must not count as the app. Once a window has been the app, it
  // stays the app for its session (so F11 inside the installed app doesn't lock it out).
  var MODES = ['standalone', 'minimal-ui', 'window-controls-overlay'].concat('standalone' === 'fullscreen' ? ['fullscreen'] : []);
  var standalone = MODES.some(function (m) { return matchMedia('(display-mode: ' + m + ')').matches; }) ||
    navigator.standalone === true;
  try { if (standalone) sessionStorage.setItem('pwa-app', '1'); else if (sessionStorage.getItem('pwa-app') === '1' && !matchMedia('(display-mode: browser)').matches) standalone = true; } catch (e) {}

  // On iPhone the installed app runs outside Chrome, so standalone on iOS is trusted.
  var inApp = standalone && (isChrome || isIOS);

  function session(k, v) {
    try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; }
  }
  // The demo flag lasts for this tab: set by the install page's demo button (and ?pwa-demo=1).
  var demo = DEMO && !inApp && (session('pwa-demo') === '1' || /[?&]pwa-demo=1\b/.test(location.search));
  if (demo) session('pwa-demo', '1');

  window.PWA_ENV = {
    isIOS: isIOS, isAndroid: isAndroid, isChrome: isChrome,
    standalone: standalone, inApp: inApp, demo: demo, demoEnabled: DEMO,
    allowed: isChrome || inApp, base: base, start: START,
    startDemo: function () { session('pwa-demo', '1'); location.href = base + START + (START.indexOf('?') < 0 ? '?' : '&') + 'pwa-demo=1'; }
  };

  if (role === 'content') {
    if (!inApp && !demo) {
      // Opened in a normal browser tab: send them to the install page.
      // The page stays hidden (see #pwa-lock) while it leaves.
      location.replace(base + 'index.html');
      return;
    }
    var lock = document.getElementById('pwa-lock');
    if (lock) lock.parentNode.removeChild(lock);
    if (demo) startDemo();
  } else if (role === 'install' && inApp) {
    location.replace(base + START);
    return;
  } else if (role === 'install') {
    // Installing from this page, desktop Chrome moves this very tab into the new app window: the page is already
    // loaded, so watch for it turning into the app (display-mode changes) and go to the start page then.
    var toApp = function () { if (isChrome || isIOS) location.replace(base + START); };
    MODES.forEach(function (m) {
      var mq = matchMedia('(display-mode: ' + m + ')');
      var on = function (e) { if (e.matches) toApp(); };
      if (mq.addEventListener) mq.addEventListener('change', on); else if (mq.addListener) mq.addListener(on);
    });
    window.addEventListener('appinstalled', function () {
      setTimeout(function () {
        if (MODES.some(function (m) { return matchMedia('(display-mode: ' + m + ')').matches; })) toApp();
      }, 400);
    });
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register(base + 'sw.js', { scope: base }).catch(function () {});
    });
  }

  // ---------------------------------------------------------------------------
  // Demo mode: the app runs in this browser tab. A notice stays stuck on screen,
  // and (for apps that make files) every usual way of saving a file is switched off.
  // It keeps honest people in the demo; it can't stop someone who takes a screenshot.
  // ---------------------------------------------------------------------------
  function startDemo() {
    document.documentElement.setAttribute('data-pwa-demo', '');
    var text = {
      banner: DEMO_BLOCK ? 'Install the app for unlimited downloads' : 'You\u2019re trying the demo',
      button: 'Install',
      blocked: 'Downloads are in the app',
      position: 'bottom'
    };
    var bar, msgEl, btnEl, flashT;

    function blocked() {
      if (!bar) return;
      msgEl.textContent = text.blocked;
      bar.classList.remove('wiggle'); void bar.offsetWidth; bar.classList.add('wiggle');
      clearTimeout(flashT);
      flashT = setTimeout(function () { msgEl.textContent = text.banner; }, 2600);
    }

    if (DEMO_BLOCK) {
      var isFileLink = function (a) {
        if (!a || !a.getAttribute) return false;
        var href = a.getAttribute('href') || '';
        return a.hasAttribute('download') || /^\s*(blob|data):/i.test(href);
      };
      // links on the page, clicked by a person or by script
      document.addEventListener('click', function (e) {
        var a = e.target && e.target.closest ? e.target.closest('a') : null;
        if (isFileLink(a)) { e.preventDefault(); e.stopImmediatePropagation(); blocked(); }
      }, true);
      // links made in script and clicked without being added to the page
      var aClick = HTMLAnchorElement.prototype.click;
      HTMLAnchorElement.prototype.click = function () {
        if (isFileLink(this)) { blocked(); return; }
        return aClick.apply(this, arguments);
      };
      var dispatch = EventTarget.prototype.dispatchEvent;
      EventTarget.prototype.dispatchEvent = function (ev) {
        if (ev && ev.type === 'click' && this instanceof HTMLAnchorElement && isFileLink(this)) { blocked(); return false; }
        return dispatch.apply(this, arguments);
      };
      // opening a made-up file in a new tab
      var wOpen = window.open;
      window.open = function (url) {
        if (typeof url === 'string' && /^\s*(blob|data):/i.test(url)) { blocked(); return null; }
        return wOpen.apply(window, arguments);
      };
      // "Save as" pickers
      ['showSaveFilePicker', 'showDirectoryPicker'].forEach(function (k) {
        if (window[k]) window[k] = function () { blocked(); return Promise.reject(new DOMException(text.blocked, 'AbortError')); };
      });
      // sharing files out (the phone's share sheet can save them)
      if (navigator.share) {
        var share = navigator.share.bind(navigator);
        navigator.share = function (data) {
          if (data && data.files && data.files.length) { blocked(); return Promise.reject(new DOMException(text.blocked, 'NotAllowedError')); }
          return share(data);
        };
      }
      // copying a picture to paste somewhere else
      if (navigator.clipboard && navigator.clipboard.write) {
        var cw = navigator.clipboard.write.bind(navigator.clipboard);
        navigator.clipboard.write = function (items) {
          var hasFile = (items || []).some(function (it) { return (it.types || []).some(function (t) { return !/^text\//.test(t); }); });
          if (hasFile) { blocked(); return Promise.reject(new DOMException(text.blocked, 'NotAllowedError')); }
          return cw(items);
        };
      }
      // right-click / long-press "Save image"
      document.addEventListener('contextmenu', function (e) {
        var t = e.target;
        if (t && (t.tagName === 'IMG' || t.tagName === 'CANVAS' || t.tagName === 'VIDEO' || t.tagName === 'svg')) { e.preventDefault(); blocked(); }
      }, true);
      var noSave = document.createElement('style');
      noSave.textContent = 'html[data-pwa-demo] img,html[data-pwa-demo] canvas{-webkit-touch-callout:none;-webkit-user-drag:none;user-drag:none}';
      document.head.appendChild(noSave);
      document.addEventListener('dragstart', function (e) {
        var t = e.target;
        if (t && (t.tagName === 'IMG' || t.tagName === 'CANVAS')) e.preventDefault();
      }, true);
    }

    // The notice: a sticker stuck to the screen, in its own shadow root so the
    // app's CSS can't change it (and it can't change the app).
    var font = document.createElement('style');
    font.textContent = "@font-face{font-family:'PWA Grotesk';font-weight:400 900;font-display:swap;src:url(" + base + "pwa-assets/fonts/SchibstedGrotesk.woff2) format('woff2')}";
    document.head.appendChild(font);

    function mount() {
      if (bar) return;
      var host = document.createElement('pwa-demo-notice');
      var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
      root.innerHTML =
        '<style>' +
        ':host{all:initial}' +
        '.bar{position:fixed;z-index:2147483646;left:0;right:0;margin:0 auto;width:max-content;max-width:calc(100vw - 1.5rem);box-sizing:border-box;' +
        'display:flex;align-items:center;gap:.75rem;padding:.55rem .55rem .55rem 1rem;border-radius:.375rem;' +
        'background:#fff;color:#1F1A17;font:800 15px/1.2 "PWA Grotesk","Schibsted Grotesk",system-ui,sans-serif;letter-spacing:-.01em;' +
        'box-shadow:0 .2rem .55rem rgba(0,0,0,.28);transform:rotate(-2deg)}' +
        '.bar.bottom{bottom:calc(env(safe-area-inset-bottom) + .9rem)}' +
        '.bar.top{top:calc(env(safe-area-inset-top) + .9rem)}' +
        '.msg{min-width:0}' +
        'a{flex:none;display:inline-flex;align-items:center;min-height:2.3rem;padding:0 1rem;border-radius:999px;text-decoration:none;' +
        'background:' + ACCENT + ';color:' + ON_ACCENT + ';font-weight:800;font-size:14px;line-height:1;font-family:inherit}' +
        'a:focus-visible{outline:3px solid #1F1A17;outline-offset:2px}' +
        '@keyframes w{0%,100%{transform:rotate(-2deg)}25%{transform:rotate(-5deg)}50%{transform:rotate(1deg)}75%{transform:rotate(-4deg)}}' +
        '.wiggle{animation:w .45s cubic-bezier(.34,1.56,.64,1)}' +
        '@media (prefers-reduced-motion:reduce){.wiggle{animation:none}}' +
        '</style>' +
        '<div class="bar bottom" role="status" aria-live="polite"><span class="msg"></span><a href="' + base + 'index.html"></a></div>';
      bar = root.querySelector('.bar'); msgEl = root.querySelector('.msg'); btnEl = root.querySelector('a');
      render();
      (document.body || document.documentElement).appendChild(host);
    }
    function render() {
      if (!bar) return;
      msgEl.textContent = text.banner; btnEl.textContent = text.button;
      bar.className = 'bar ' + (text.position === 'top' ? 'top' : 'bottom');
    }
    // the words come from store.json, so they stay editable without touching code
    fetch(base + 'store.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
      var c = d.demo || {};
      if (c.banner) text.banner = c.banner;
      if (c.banner_button) text.button = c.banner_button;
      if (c.blocked) text.blocked = c.blocked;
      if (c.position) text.position = c.position;
      render();
    }).catch(function () {});
    if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
  }
})();
