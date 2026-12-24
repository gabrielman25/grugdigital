/* GRUG.said for pages without the kit: window.GRUG_SAID('Saved'). Written by src/brand/build.py: do not edit by hand. */
(function(){
  'use strict';
  var said = (function(){
    var OK = 'M13.293 3.293a1 1 0 1 1 1.414 1.414l-8 8a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L6 10.586z';
    var BTN = 'button,[role=button],a[class*=btn],input[type=button],input[type=submit]', ANY = BTN + ',a,summary,label,select,input,textarea,[tabindex]';
    var BAD = /n[’']t\b|\b(no|not|nothing|wrong|busy|only|missing|locked|full|first|last)\b|\bagain$|^(check|paste|press|save the|drop the) |too (old|big|long)/i;
    var SHORT = /\b(added|saved|copied|removed|moved|deleted|exported|swapped|unlocked|claimed|created|opened|done)\b/i;
    var CSS = '[data-g-said]{color:transparent!important;-webkit-text-fill-color:transparent;transition:color .1s,background-color .18s!important}' +
      '[data-g-said]>*,[data-g-said] svg{opacity:0!important;transition:opacity .1s!important}' +
      '[data-g-said]::after,[data-g-said]::before{all:unset!important;position:absolute!important;top:50%!important;transform:translateY(-50%)!important;color:var(--g-said-ink)!important;-webkit-text-fill-color:var(--g-said-ink)!important;pointer-events:none!important;opacity:1;animation:g-said .14s .08s both!important}' +
      '[data-g-said]::after{content:attr(data-g-said)!important;left:var(--g-said-x)!important;font:inherit!important;font-size:var(--g-said-fs)!important;letter-spacing:inherit!important;line-height:1.2!important;white-space:nowrap!important}' +
      '[data-g-said]::before{content:""!important;font-size:max(var(--g-said-fs),16px)!important;left:var(--g-said-i)!important;width:1.1em!important;height:1.1em!important;background:var(--g-said-ink)!important;-webkit-mask:var(--g-said-ok) center/contain no-repeat!important;mask:var(--g-said-ok) center/contain no-repeat!important}' +
      '[data-g-said][data-g-said-plain]::before{display:none!important}' +
      '[data-g-said][data-g-said-kept]::after,[data-g-said][data-g-said-kept]::before{animation:none!important}' +
      '[data-g-said][data-g-said-off]{color:var(--g-said-ink)!important;-webkit-text-fill-color:currentColor}[data-g-said][data-g-said-off]>*,[data-g-said][data-g-said-off] svg{opacity:1!important}[data-g-said][data-g-said-off],[data-g-said][data-g-said-off]>*,[data-g-said][data-g-said-off] svg{transition-delay:.1s!important}' +
      '[data-g-said][data-g-said-off]::after,[data-g-said][data-g-said-off]::before{animation:g-said-off .1s both!important}' +
      '.g-said{display:block;flex:0 0 auto;box-sizing:border-box;max-width:100%;margin:.5rem 0 0;padding:0;background:none;color:inherit;font:700 .95rem/1.35 var(--g-font,inherit);text-align:inherit;white-space:normal;overflow-wrap:anywhere;animation:g-said .18s both}' +
      '@keyframes g-said{from{opacity:0}to{opacity:1}}@keyframes g-said-off{from{opacity:1}to{opacity:0}}' +
      '@media (prefers-reduced-motion:reduce){[data-g-said],[data-g-said]>*,[data-g-said] svg,[data-g-said]::after,[data-g-said]::before,.g-said{transition:none!important;animation:none!important}[data-g-said][data-g-said-off]::after,[data-g-said][data-g-said-off]::before{visibility:hidden!important}}';
    var live, liveT, eye, press = null, on = null, note = null;   // on: the button that is saying something. note: the text beside something

    function seen(el){ if (!el || !el.isConnected) return false; var r = el.getBoundingClientRect(); return r.width > 1 && r.height > 1 && getComputedStyle(el).visibility !== 'hidden'; }
    function isBtn(el, named){   // a real button with words (or only an icon), not a tile with a picture: a tile shows its own state
      if (!el || !el.matches(BTN) || el.tagName === 'INPUT' || el.querySelector('video,input')) return false;
      var r = el.getBoundingClientRect(); return r.height < 90 && (named || !el.querySelector('img,canvas') || r.width > r.height * 1.8 && el.innerText.trim().length > 1);
    }
    /* a page may redraw the button that was pressed: remember its place, to find the new one there */
    function place(el){ var p = [], e = el; while (e && e !== document.body && e.parentElement){ if (e.id){ p.unshift('#' + e.id); break; } p.unshift([].indexOf.call(e.parentElement.children, e)); e = e.parentElement; } return p; }
    function find(p, near){ var e = document.body, i = 0, was = null; if (typeof p[0] === 'string'){ e = document.getElementById(p[0].slice(1)); i = 1; } for (; e && i < p.length; i++){ was = e; e = e.children[p[i]]; } return e || near && was !== document.body && was || null; }   // near: or the box it was in
    function hold(el){ press = el ? {el:el, at:place(el)} : null; }
    function now(p){ if (!p) return null; if (p.el.isConnected) return p.el; var e = find(p.at); return e && (e.tagName === p.el.tagName || isBtn(e)) ? e : null; }

    function css(){ if (document.getElementById('g-said-css')) return; var s = document.createElement('style'); s.id = 'g-said-css'; s.textContent = CSS; document.head.appendChild(s); }
    function speak(words, at){   // for screen readers: a dialog keeps them inside, so the words go in there too
      if (!live){ live = document.createElement('div'); live.setAttribute('role', 'status'); live.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none'; }
      var home = at && at.closest('[aria-modal=true],dialog[open]') || document.body; if (live.parentNode !== home) home.appendChild(live);
      live.textContent = ''; clearTimeout(liveT); liveT = setTimeout(function(){ live.textContent = words; }, 80);
    }
    function watch(){
      if (!on && !note){ if (eye) eye.disconnect(); eye = null; return; }
      if (eye || !window.MutationObserver) return;
      eye = new MutationObserver(function(){
        if (on && !on.el.isConnected){ var b = now(on); if (b && isBtn(b, on.named) && seen(b)) dress(b, on.words, true, on.named); else { on = null; } }
        if (note && !note.p.isConnected){ var a = now(note); if (a && a.tagName === note.tag) set(a); else note = null; }
        watch();
      });
      eye.observe(document.body, {childList:true, subtree:true});
    }

    /* the button says it. Its own words stay in it, out of sight, so nothing changes size */
    function fit(el, words, plain){   // plain: no tick, and the words may go smaller to fit
      var s = getComputedStyle(el), g = document.createElement('canvas').getContext('2d'), em = parseFloat(s.fontSize), room = el.clientWidth - 14, tick = plain ? 0 : em * 1.5, i, w, icon = {words:'', w:-6.4, em:16, tick:24, fs:16, all:true};
      if (em < 8) return plain ? null : icon;   // a button that hides its words shows the tick
      var wide = function(t, fs){ g.font = s.fontWeight + ' ' + fs + 'px ' + s.fontFamily; return g.measureText(t).width * 1.02; };
      if (plain){ var w0 = wide(words, em), k = Math.min(1, room / w0); return k * em < 11 && k < 1 ? null : {words:words, w:w0 * k, em:em, tick:0, fs:em * k, all:true, plain:true}; }
      var m = SHORT.exec(words), tries = [words, words.split(/[.!?] /)[0]]; if (m) tries.push(m[1].charAt(0).toUpperCase() + m[1].slice(1).toLowerCase());
      for (i = 0; i < tries.length; i++) if ((w = wide(tries[i], em)) + tick <= room) return {words:tries[i], w:w, em:em, tick:tick, fs:em, all:!i};
      for (i = 0; i < tries.length; i++) if ((w = wide(tries[i], em)) * .85 <= room + 6){ var z = Math.min(1, (room + 6) / w); return {words:tries[i], w:w * z, em:em, tick:0, fs:em * z, all:!i, plain:true}; }   // a small button: the word alone
      return room < em * 4 && el.innerText.trim().length < 3 ? icon : null;   // and so does one that is only an icon
    }
    function dress(el, f, kept, named){
      strip(true);
      var s = getComputedStyle(el), set = {'--g-said-ink':s.color, '--g-said-fs':f.fs.toFixed(1) + 'px', '--g-said-i':'calc(50% - ' + ((f.w + f.tick) / 2).toFixed(1) + 'px)', '--g-said-x':'calc(50% - ' + ((f.w - f.tick) / 2).toFixed(1) + 'px)', '--g-said-ok':'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="' + OK + '"/></svg>') + '")'};
      if (s.position === 'static') set.position = 'relative';
      Object.keys(set).forEach(function(k){ el.style.setProperty(k, set[k]); });
      if (kept) el.setAttribute('data-g-said-kept', ''); if (f.plain) el.setAttribute('data-g-said-plain', ''); el.setAttribute('data-g-said', f.words);
      on = {el:el, at:place(el), words:f, named:named, set:Object.keys(set), t:on && on.t};
    }
    function strip(quick){
      if (!on) return; var o = on, end = function(){ ['', '-off', '-kept', '-plain'].forEach(function(x){ o.el.removeAttribute('data-g-said' + x); }); o.set.forEach(function(k){ o.el.style.removeProperty(k); }); };
      if (quick) return end();
      o.el.setAttribute('data-g-said-off', ''); on = null; setTimeout(function(){ if (!on || on.el !== o.el) end(); }, 240); watch();
    }

    /* plain text beside it: on a line of its own under the row it is in, so nothing in the row moves */
    function row(at){   // what it goes after, or null when there is no room to flow into (a button pinned to the screen)
      for (var a = at, p = a.parentElement, line = false; p; a = p, p = p.parentElement){
        if (/fixed|absolute/.test(getComputedStyle(a).position) || p === document.body && a === at) return null;
        var s = getComputedStyle(p), d = s.display;
        if (p === document.body) break;
        if (/^(button|label|a|summary|table|thead|tbody|tr|ul|ol|p|h\d|span)$/i.test(p.tagName) || d === 'inline' || d === 'contents') continue;
        if (line = /flex/.test(d) && s.flexDirection.indexOf('column') < 0 || /grid/.test(d) && s.gridTemplateColumns.split(' ').length > 1){ if (/flex/.test(d) && s.flexWrap === 'nowrap') continue; }
        break;
      }
      var b = a.getBoundingClientRect(), n; while ((n = a.nextElementSibling) && n !== note.p && seen(n) && n.getBoundingClientRect().top < b.bottom - 4 && !/fixed|absolute/.test(getComputedStyle(n).position)) a = n;
      note.p.style.cssText = line ? 'grid-column:1/-1;flex:1 0 100%;margin:0' : '';
      return a;
    }
    function set(at){
      var home = at, a, from = null; while (home && !seen(home)){ from = home; home = home.parentElement; }
      if (at && home === at){
        if (at.matches('[data-g-said-here]')) at.appendChild(note.p); else if ((a = row(at))) a.after(note.p);
        else { var box = at; while (box && box !== document.body && (box === at || !/fixed|absolute/.test(getComputedStyle(box).position))) box = box.parentElement; (box || document.body).appendChild(note.p); }
      } else {   // the page has moved on to its next step: there, where that step says messages go, under its heading, or at its end
        home = at && home || document.querySelector('main') || document.body;
        if (from && from.parentElement === home) home = [].filter.call(home.children, function(c){ return c !== from && c.tagName === from.tagName && seen(c); })[0] || home;
        var here = home.querySelector('[data-g-said-here]'), h = [].filter.call(home.querySelectorAll('h1,h2,h3'), seen)[0]; if (at && at.isConnected === false) at = null;
        if (here && seen(here)) here.appendChild(note.p); else if (h) (row(h) || h).after(note.p); else { note.p.style.textAlign = 'center'; home.appendChild(note.p); }
      }
      note.el = at = at || home; note.at = place(at); note.tag = at.tagName;
    }
    function clear(){ if (!note) return; var n = note; note = null; n.p.remove(); watch(); }
    function near(el){ var box = note && note.p.isConnected && (note.p.closest('form,section,article,dialog,[role=dialog],main') || note.p.parentElement); return !!box && box.contains(el); }

    function say(words, o){
      if (typeof o === 'number') o = {ms:o}; o = o || {}; words = String(words == null ? '' : words); if (!words || !document.body) return;
      var at = typeof o.at === 'string' ? document.querySelector(o.at) : o.at, bad = o.bad == null ? BAD.test(words) : !!o.bad, f = null;
      if (!at) at = now(press) || press && press.el;
      if (at && !bad && !isBtn(at) && at.form) at = at.form.querySelector('[type=submit],button:not([type])') || at;
      css(); clear(); speak(words, at && at.isConnected ? at : null); if (o.hush) return;
      if (!bad){
        var can = at && seen(at) && isBtn(at, !!o.at), more = words.split(/[.!?] /).slice(1).join('. ');
        if (!can && !o.undo) return;   // the page itself shows it
        if (can && (f = fit(at, words))){
          if (on) clearTimeout(on.t); dress(at, f, false, !!o.at); on.t = setTimeout(strip, o.ms || 1800); watch();
          if (f.all) more = ''; if (!more && !o.undo) return; words = more;
        }
      }
      note = {p:document.createElement('p')}; note.p.className = 'g-said'; note.p.textContent = words;
      if (o.undo){
        var u = document.createElement('button'); u.type = 'button'; u.className = 'g-btn g-btn--sm'; u.textContent = 'Undo'; u.onclick = function(){ clear(); o.undo(); };
        if (words) note.p.append(' '); note.p.appendChild(u);
      }
      if (at && !at.isConnected) at = now(press) || press && find(press.at, true);
      if (!o.undo && at && isBtn(at) && seen(at) && !row(at) && (f = fit(at, words, true))){   // pinned to the screen, with nothing to flow into: the button says this too
        note = null; if (on) clearTimeout(on.t); dress(at, f); on.t = setTimeout(strip, o.ms > 4000 ? o.ms : 4000); return watch();
      }
      set(at); watch();
      var r = note.p.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) note.p.scrollIntoView({block:'nearest', behavior:matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'});
    }

    /* the last thing pressed, and an error goes once it is being dealt with */
    document.addEventListener('click', function(e){
      var el = e.target.closest && e.target.closest(ANY); if (!el || el.hasAttribute('download') || !seen(el)) return;
      hold(el); if (near(el) && !el.matches('input:not([type=checkbox]):not([type=radio]),textarea')) clear();
    }, true);
    document.addEventListener('submit', function(e){ hold(e.submitter && seen(e.submitter) ? e.submitter : e.target.querySelector('[type=submit],button:not([type])') || document.activeElement); if (near(e.target)) clear(); }, true);
    document.addEventListener('input', function(e){ if (near(e.target)) clear(); }, true);
    document.addEventListener('change', function(e){ if (seen(e.target)) hold(e.target); }, true);
    ['drop', 'paste'].forEach(function(n){ document.addEventListener(n, function(e){ var t = e.target.nodeType === 1 ? e.target : e.target.parentElement; if (t && t !== document.body) hold(t.closest(ANY) || t); }, true); });
    say.clear = clear; say.at = function(){ return now(press); };   // at(): what was pressed last, for work that takes a while
    return say;
  })();
  window.GRUG_SAID = said;
})();
