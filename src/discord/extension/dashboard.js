/* Grug Dashboard · runs on discord.com, and only does anything on the staff's notes channel (CHANNEL below).
   It reads every note Discord shows (parse.js), keeps them in the extension's own storage, and draws the dashboard
   over the channel. Built to run for years:
   - notes are kept one day per storage key ("grugDay:2026-12-14"), so a save writes only the days that changed;
   - it remembers how far back it has read with no gap (grugMeta.upto, a message id), so catching up walks back only
     to there; the first time, back to the channel's first message;
   - a message it has already read is skipped, so Discord's constant page changes cost almost nothing;
   - each skin made is kept as its own small picture (background.js fetches it once), because Discord's picture links
     stop working after about a day. Nothing leaves this browser. */
(function () {
  'use strict';
  var CHANNEL = '/channels/1425296734963109992/1508495535970189433';
  var P = window.GrugParse;
  var ext = typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local;
  var disk = ext ? {
    all: function (cb) { chrome.storage.local.get(null, function (o) { cb(o || {}); }); },
    set: function (o) { chrome.storage.local.set(o); },
    del: function (keys) { chrome.storage.local.remove(keys); }
  } : {   // outside the extension (testing in a page): this tab's own storage
    all: function (cb) { var o = {}; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (/^grug/.test(k)) o[k] = JSON.parse(localStorage.getItem(k)); } } catch (e) {} cb(o); },
    set: function (o) { try { Object.keys(o).forEach(function (k) { localStorage.setItem(k, JSON.stringify(o[k])); }); } catch (e) {} },
    del: function (keys) { try { [].concat(keys).forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {} }
  };

  var notes = {}, days = {}, dirty = {}, meta = {}, ready = false, saveT = 0, drawT = 0;
  var view = { range: '7', page: 'all' };
  var dayOf = function (ts) { return new Date(ts).toISOString().slice(0, 10); };
  function keep(r) {   // a note into memory, and its day marked for the next save
    var d = dayOf(r.ts);
    notes[r.mid] = r; (days[d] = days[d] || {})[r.mid] = r; dirty[d] = 1;
    clearTimeout(saveT); saveT = setTimeout(save, 1200);
  }
  function save() {
    var o = {};
    Object.keys(dirty).forEach(function (d) { o['grugDay:' + d] = days[d]; });
    dirty = {};
    if (Object.keys(o).length) disk.set(o);
  }
  function load(cb) {
    disk.all(function (all) {
      Object.keys(all).forEach(function (k) {
        if (k.indexOf('grugDay:') === 0) { var d = all[k] || {}; days[k.slice(8)] = d; Object.keys(d).forEach(function (m) { notes[m] = d[m]; }); }
      });
      meta = all.grugMeta || {};
      if (all.grugNotes) {   // the first version kept everything under one key: move it into days
        Object.keys(all.grugNotes).forEach(function (m) { var r = all.grugNotes[m]; if (r && r.ts && !notes[m]) keep(r); });
        save(); disk.del('grugNotes');
      }
      cb();
    });
  }

  // ---------- reading the channel ----------
  function here() { return location.pathname.indexOf(CHANNEL) === 0; }
  var msgs = function () { return document.querySelectorAll('li[id^="chat-messages-"]'); };
  var midOf = function (li) { return (li.id || '').split('-').pop(); };
  function collect() {
    if (!ready || !here()) return 0;
    var added = 0;
    msgs().forEach(function (li) {
      var old = notes[midOf(li)];
      if (old && (old.k !== 'skin' || old.png)) return;   // read before: nothing to do
      var r = null; try { r = P.read(li); } catch (e) {}
      if (!r) return;
      delete r.pic;
      if (old) { if (r.img && r.img !== old.img) { old.img = r.img; keep(old); } picture(old); return; }
      keep(r); picture(r); added++;
    });
    if (added) redraw();
    return added;
  }
  var mo = new MutationObserver(function () { if (!here()) return; clearTimeout(collect.t); collect.t = setTimeout(collect, 500); });
  mo.observe(document.documentElement, { childList: true, subtree: true });

  // a skin's picture, kept as a small PNG of its own (one at a time, through background.js)
  var pq = [], pbusy = false;
  function picture(r) {
    if (r.k !== 'skin' || r.png || !r.img || !(ext && chrome.runtime && chrome.runtime.sendMessage) || pq.indexOf(r) > -1) return;
    pq.push(r); pump();
  }
  function pump() {
    if (pbusy || !pq.length) return;
    var r = pq.shift(); pbusy = true;
    try {
      chrome.runtime.sendMessage({ t: 'png', url: r.img }, function (png) {
        void chrome.runtime.lastError;
        if (typeof png === 'string' && /^data:image\/png;base64,/.test(png) && png.length < 120000) { r.png = png; keep(r); redraw(); }
        pbusy = false; pump();
      });
    } catch (e) { pbusy = false; }
  }

  /* catching up: from the newest message back to where it read up to last time (the first time, back to the
     channel's first message). Discord keeps only a window of messages in the page, so it scrolls up step by step.
     all = true (shift-click) reads back to the start whatever the mark says. A walk that is stopped part way leaves
     the mark where it was, so the next one covers the gap. */
  var walking = false;
  var idOf = function (li) { try { return BigInt(midOf(li)); } catch (e) { return 0n; } };
  async function walk(all) {
    if (walking) { walking = false; return; }
    walking = true; drawStatus();
    var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
    var jump = [].slice.call(document.querySelectorAll('button')).find(function (b) { return /Jump To Present/i.test(b.textContent); });
    if (jump) { jump.click(); await wait(2000); }
    var m0 = msgs(), newest = m0.length ? idOf(m0[m0.length - 1]) : 0n;
    var upto = !all && meta.upto ? BigInt(meta.upto) : 0n;
    var still = 0, before = Object.keys(notes).length, done = false;
    while (walking) {
      var sc = document.querySelector('[class*="messagesWrapper"] [class*="scroller"]');
      if (!sc) break;
      collect();
      var first = msgs()[0];
      if (upto && first && idOf(first) <= upto) { done = true; break; }   // met what it read last time
      sc.scrollTop = Math.max(0, sc.scrollTop - 1500);
      await wait(800);
      var first2 = msgs()[0];
      still = (sc.scrollTop === 0 && first2 === first) ? still + 1 : 0;
      var atStart = /This is the start of the/.test((document.querySelector('[class*="messagesWrapper"]') || {}).textContent || '');
      if ((atStart && sc.scrollTop === 0) || still >= 12) { done = true; break; }   // the channel's first message (about 10 quiet seconds at the top)
      drawStatus(Object.keys(notes).length - before);
    }
    collect();
    if (done && newest && (!meta.upto || newest > BigInt(meta.upto))) { meta.upto = String(newest); meta.at = Date.now(); disk.set({ grugMeta: meta }); }
    walking = false; drawStatus(); redraw();
  }

  // ---------- the numbers ----------
  function visible() {
    var now = Date.now(), from = view.range === 'all' ? 0 : now - (+view.range) * 864e5;
    var all = Object.keys(notes).map(function (k) { return notes[k]; }).filter(function (r) { return r.ts >= from; });
    // a visit's updates carry everything so far: keep the last note of each visit
    var visits = {}, skins = [], picks = {};
    all.forEach(function (r) {
      if (r.k === 'skin') { if (view.page !== 'converter') skins.push(r); return; }
      if (r.k === 'picks') { if (view.page !== 'converter' && (!picks[r.id] || picks[r.id].part < r.part)) picks[r.id] = r; return; }   // the same: the last note of a page view has everything
      if (view.page !== 'all' && r.page !== view.page) return;
      var key = r.tag && r.n ? r.page + '|' + r.tag + '|' + r.n : r.mid;
      if (!visits[key] || visits[key].ts < r.ts) visits[key] = r;
    });
    var v = Object.keys(visits).map(function (k) { return visits[k]; }).sort(function (a, b) { return b.ts - a.ts; });
    skins.sort(function (a, b) { return b.ts - a.ts; });
    return { visits: v, skins: skins, picks: Object.keys(picks).map(function (k) { return picks[k]; }), from: from };
  }
  var count = function (arr, fn) { var m = {}; arr.forEach(function (x) { [].concat(fn(x) || []).forEach(function (k) { if (k !== '' && k != null) m[k] = (m[k] || 0) + 1; }); }); return Object.keys(m).map(function (k) { return [k, m[k]]; }).sort(function (a, b) { return b[1] - a[1] || (a[0] < b[0] ? -1 : 1); }); };
  var median = function (a) { if (!a.length) return 0; var s = a.slice().sort(function (x, y) { return x - y; }), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  var plural = function (n, one) { return n + ' ' + one + (n === 1 ? '' : 's'); };
  var pct = function (a, b) { return b ? Math.round(a / b * 100) + '%' : '—'; };

  // ---------- drawing ----------
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var host = null, root = null, open = false, firstShow = true;

  var CSS = `
:host{all:initial}
*{box-sizing:border-box}
.wrap{--surface:#191919;--card:#222226;--card2:#2a2a2f;--line:#34343a;--text:#efefef;--text2:#9c9c9c;--s1:#338ced;--s2:#e76624;
  position:fixed;inset:0;z-index:2147483000;background:var(--surface);color:var(--text);font:14px/1.45 "gg sans","Noto Sans","Segoe UI",system-ui,sans-serif;overflow-y:auto}
.wrap[hidden]{display:none}
a{color:#7cb7f7;text-decoration:none}a:hover{text-decoration:underline}
.top{position:sticky;top:0;z-index:2;display:flex;flex-wrap:wrap;align-items:center;gap:.6rem 1rem;padding:.8rem 1.4rem;background:var(--surface);border-bottom:1px solid var(--line)}
.top h1{margin:0 auto 0 0;font-size:1.15rem;font-weight:800;display:flex;align-items:center;gap:.55rem}
.logo{display:grid;place-items:center;width:1.9rem;height:1.9rem;border-radius:.5rem;background:#9be338;color:#1f1a17;font-weight:900}
.seg{display:inline-flex;background:var(--card);border-radius:999px;padding:3px}
.seg button{border:0;background:none;color:var(--text2);font:inherit;font-weight:700;padding:.35rem .8rem;border-radius:999px;cursor:pointer}
.seg button[aria-pressed=true]{background:var(--card2);color:var(--text)}
.btn{border:0;border-radius:999px;padding:.5rem .95rem;font:inherit;font-weight:800;cursor:pointer;background:var(--card2);color:var(--text)}
.btn.go{background:var(--s1);color:#fff}
.btn.x{width:2.3rem;height:2.3rem;padding:0;font-size:1.1rem;background:#dc3c3d;color:#fff}
.status{color:var(--text2);font-size:.85rem;min-width:9rem}
.body{max-width:1240px;margin:0 auto;padding:1.2rem 1.4rem 3rem;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:1rem}
.card{grid-column:span 4;background:var(--card);border-radius:14px;padding:1rem 1.1rem;min-width:0}
.card.w6{grid-column:span 6}.card.w8{grid-column:span 8}.card.w12{grid-column:span 12}
.card h2{margin:0 0 .75rem;font-size:.95rem;font-weight:800}
.card h2 span{color:var(--text2);font-weight:600;margin-left:.35rem}
.kpis{grid-column:span 12;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:1rem}
.kpi{background:var(--card);border-radius:14px;padding:.9rem 1.05rem}
.kpi b{display:block;font-size:1.9rem;font-weight:800;line-height:1.1;font-variant-numeric:tabular-nums}
.kpi span{color:var(--text2);font-size:.85rem;font-weight:600}
.bars{display:flex;flex-direction:column;gap:.45rem}
.bar{display:grid;grid-template-columns:minmax(0,11rem) minmax(0,1fr) auto;align-items:center;gap:.6rem;cursor:default}
.bar .l{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text)}
.bar .t{height:10px;border-radius:0 4px 4px 0;background:var(--s1);min-width:3px}
.bar .n{text-align:right;color:var(--text2);font-variant-numeric:tabular-nums;white-space:nowrap;min-width:2rem}
.bar:hover .t{filter:brightness(1.2)}
.empty{color:var(--text2);padding:.4rem 0}
.legend{display:flex;gap:1rem;margin:-.3rem 0 .6rem;color:var(--text2);font-size:.85rem}
.legend i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:.35rem;vertical-align:-1px}
svg text{fill:var(--text2);font:11px "gg sans",system-ui,sans-serif}
.grid line{stroke:var(--line);stroke-width:1}
.gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:.7rem}
.gal figure{margin:0;background:var(--card2);border-radius:10px;padding:.5rem;text-align:center;min-width:0}
.gal canvas{width:48px;height:96px;image-rendering:pixelated;display:block;margin:0 auto .35rem}
.gal figcaption{font-size:.78rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text2)}
table{width:100%;border-collapse:collapse;font-size:.85rem}
th{text-align:left;color:var(--text2);font-weight:700;padding:.4rem .5rem;border-bottom:1px solid var(--line);white-space:nowrap}
td{padding:.45rem .5rem;border-bottom:1px solid var(--line);vertical-align:top}
td.num{text-align:right;font-variant-numeric:tabular-nums}
.tag{font-weight:700;white-space:nowrap}
.pill{display:inline-block;padding:.05rem .45rem;border-radius:999px;background:var(--card2);color:var(--text2);font-size:.75rem;font-weight:700;margin:0 .2rem .2rem 0}
.tip{position:fixed;z-index:3;pointer-events:none;background:#0b0b0c;color:var(--text);border:1px solid var(--line);border-radius:8px;padding:.4rem .6rem;font-size:.8rem;white-space:pre;box-shadow:0 6px 18px rgba(0,0,0,.4)}
.tip[hidden]{display:none}
.launch{position:fixed;right:18px;bottom:84px;z-index:2147482999;border:0;border-radius:999px;padding:.6rem 1rem;background:#9be338;color:#1f1a17;font:800 14px "gg sans",system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.35)}
.launch[hidden]{display:none}
@media (max-width:900px){.card,.card.w6,.card.w8{grid-column:span 12}.kpis{grid-template-columns:repeat(2,minmax(0,1fr))}}
`;

  function mount() {
    if (host) return;
    host = document.createElement('div'); host.id = 'grug-dashboard';
    document.documentElement.appendChild(host);
    root = host.attachShadow({ mode: 'open' });
    root.innerHTML = '<style>' + CSS + '</style><button class="launch" hidden>\u{1F4CA} Dashboard</button><div class="wrap" hidden></div><div class="tip" hidden></div>';
    root.querySelector('.launch').onclick = function () { show(true); };
    var tip = root.querySelector('.tip');
    root.addEventListener('mousemove', function (e) {
      var t = e.composedPath().find(function (n) { return n.dataset && n.dataset.tip; });
      if (!t) { tip.hidden = true; return; }
      tip.textContent = t.dataset.tip; tip.hidden = false;
      var x = Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 8), y = Math.min(e.clientY + 14, innerHeight - tip.offsetHeight - 8);
      tip.style.left = x + 'px'; tip.style.top = y + 'px';
    });
    root.addEventListener('keydown', function (e) { e.stopPropagation(); }, true);   // Discord's shortcuts stay out of the dashboard
  }
  function show(on) {
    open = on; mount();
    root.querySelector('.wrap').hidden = !on;
    root.querySelector('.launch').hidden = on || !here();
    if (on) redraw();
  }
  function redraw() { if (!open || !root) return; clearTimeout(drawT); drawT = setTimeout(draw, 60); }
  function drawStatus(n) {
    if (!root) return;
    var s = root.querySelector('.status'), b = root.querySelector('[data-act=walk]');
    if (s) s.textContent = walking ? 'Catching up\u2026 ' + (n ? '+' + n + ' notes' : '') : Object.keys(notes).length + ' notes' + (meta.at ? ' \u00b7 caught up ' + new Date(meta.at).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '');
    if (b) b.textContent = walking ? 'Stop' : 'Catch up';
  }

  // a list of bars: [[label, value, link?]] · one series, so no legend; the label is the name, the number is the value
  function bars(rows, opt) {
    opt = opt || {};
    if (!rows.length) return '<div class="empty">Nothing yet</div>';
    var max = Math.max.apply(null, rows.map(function (r) { return r[1]; })) || 1, total = opt.total || 0;
    return '<div class="bars' + (opt.cls ? ' ' + opt.cls : '') + '">' + rows.slice(0, opt.max || 10).map(function (r, i) {
      var label = r[2] ? '<a href="' + esc(r[2]) + '" target="_blank" rel="noopener">' + esc(r[0]) + '</a>' : esc(r[0]);
      var colour = opt.ramp ? ' data-c="' + opt.ramp[Math.min(i, opt.ramp.length - 1)] + '"' : '';
      return '<div class="bar" data-tip="' + esc(r[0] + ': ' + r[1] + (total ? ' (' + pct(r[1], total) + ')' : '')) + '"><span class="l">' + label + '</span>' +
        '<span><span class="t" style="display:block;width:' + Math.max(1, r[1] / max * 100) + '%"' + colour + '></span></span>' +
        '<span class="n">' + r[1] + (opt.showPct && total ? ' · ' + pct(r[1], total) : '') + '</span></div>';
    }).join('') + '</div>';
  }
  // visits over time: columns stacked by page (Skins, Converter), hover for the numbers
  function columns(visits, from) {
    var hours = view.range === '1', step = 36e5;
    var start = from || (visits.length ? Math.min.apply(null, visits.map(function (v) { return v.ts; })) : Date.now());
    var d0 = new Date(start); if (hours) d0.setMinutes(0, 0, 0); else d0.setHours(0, 0, 0, 0);
    var buckets = [], end = Date.now();
    for (var i = 0; buckets.length < 400; i++) {   // calendar days (or hours), so a change of clocks doesn't shift them
      var t = hours ? d0.getTime() + i * step : new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + i).getTime();
      if (t > end) break;
      buckets.push({ t: t, skins: 0, converter: 0 });
    }
    visits.forEach(function (v) { for (var i = buckets.length - 1; i >= 0; i--) if (v.ts >= buckets[i].t) { buckets[i][v.page]++; break; } });
    if (!buckets.length) return '<div class="empty">Nothing yet</div>';
    var W = 1100, H = 220, padL = 30, padB = 24, n = buckets.length, gw = (W - padL) / n, bw = Math.max(2, Math.min(28, gw - 2));
    var max = Math.max(1, Math.max.apply(null, buckets.map(function (b) { return b.skins + b.converter; })));
    var nice = max <= 4 ? max : Math.ceil(max / 4) * 4, y = function (v) { return (H - padB) - v / nice * (H - padB - 8); };
    var g = '<g class="grid">' + [0, .5, 1].map(function (f) { var v = Math.round(nice * f); return '<line x1="' + padL + '" x2="' + W + '" y1="' + y(v) + '" y2="' + y(v) + '"/><text x="' + (padL - 6) + '" y="' + (y(v) + 4) + '" text-anchor="end">' + v + '</text>'; }).join('') + '</g>';
    var fmt = function (ts) { var d = new Date(ts); return hours ? d.toLocaleTimeString([], { hour: 'numeric' }) : d.toLocaleDateString([], { month: 'short', day: 'numeric' }); };
    var every = Math.ceil(n / 10), cols = buckets.map(function (b, i) {
      var x = padL + i * gw + (gw - bw) / 2, h1 = (H - padB) - y(b.skins), h2 = (H - padB) - y(b.converter), out = '';
      var tipText = fmt(b.t) + '\nSkins: ' + b.skins + '\nConverter: ' + b.converter;
      out += '<rect x="' + (padL + i * gw) + '" y="0" width="' + gw + '" height="' + (H - padB) + '" fill="transparent" data-tip="' + esc(tipText) + '"/>';
      if (b.skins) out += '<rect x="' + x + '" y="' + y(b.skins) + '" width="' + bw + '" height="' + h1 + '" rx="2" fill="var(--s1)" data-tip="' + esc(tipText) + '"/>';
      if (b.converter) out += '<rect x="' + x + '" y="' + (y(b.skins) - h2 - (b.skins ? 2 : 0)) + '" width="' + bw + '" height="' + h2 + '" rx="2" fill="var(--s2)" data-tip="' + esc(tipText) + '"/>';
      if (i % every === 0) out += '<text x="' + (padL + i * gw + gw / 2) + '" y="' + (H - 6) + '" text-anchor="middle">' + esc(fmt(b.t)) + '</text>';
      return out;
    }).join('');
    return '<div class="legend"><span><i style="background:var(--s1)"></i>Skins</span><span><i style="background:var(--s2)"></i>Converter</span></div>' +
      '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="Visits over time">' + g + cols + '</svg>';
  }

  // a skin file drawn from the front: head, body and arms with their outer layer, legs (the classic 64 x 64 layout)
  function front(c) {
    var im = new Image();
    im.onload = function () {
      var g = c.getContext('2d'), k = im.width / 64; g.imageSmoothingEnabled = false;   // the right arm and leg are the picture's left
      var put = function (sx, sy, w, h, dx, dy) { g.drawImage(im, sx * k, sy * k, w * k, h * k, dx, dy, w, h); };
      put(8, 8, 8, 8, 4, 0); put(20, 20, 8, 12, 4, 8); put(44, 20, 4, 12, 0, 8); put(36, 52, 4, 12, 12, 8); put(4, 20, 4, 12, 4, 20); put(20, 52, 4, 12, 8, 20);
      put(40, 8, 8, 8, 4, 0); put(20, 36, 8, 12, 4, 8); put(44, 36, 4, 12, 0, 8); put(52, 52, 4, 12, 12, 8); put(4, 36, 4, 12, 4, 20); put(4, 52, 4, 12, 8, 20);
    };
    im.onerror = function () { c.style.visibility = 'hidden'; };
    im.src = c.dataset.skin;
  }
  var SITE = 'https://grugdigital.com';
  var profile = function (u, id) { return /^\d+$/.test(id || '') ? 'https://www.roblox.com/users/' + id + '/profile' : 'https://www.roblox.com/users/profile?username=' + encodeURIComponent(u); };
  var when = function (ts) { var d = new Date(ts); return d.toLocaleDateString([], { month: 'short', day: 'numeric' }) + ' ' + d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); };
  var PATHW = { skins: 'Skins', editor: 'Editor', servers: 'Servers', capes: 'Capes', faq: 'FAQ', skin: 'a skin' };

  /* what people picked in the converter (/skins/): how many reached each step and stopped there, then a list for each choice */
  function picked(K) {
    var n = K.length, w = function (v) { v = String(v).replace(/-/g, ' '); return v.charAt(0).toUpperCase() + v.slice(1); };
    var has = function (s) { return K.filter(function (p) { return p.steps.indexOf(s) >= 0; }).length; };
    var card = function (title, note, body, cls) { return '<div class="card' + (cls || '') + '"><h2>' + title + (note ? ' <span>' + note + '</span>' : '') + '</h2>' + body + '</div>'; };
    var top = function (L, f) { return bars(count(L, f).map(function (r) { return [w(r[0]), r[1]]; }), { total: L.length, showPct: true, max: 12 }); };
    var sub = function (t) { return '<h2 style="margin-top:1rem">' + t + '</h2>'; };
    if (!n) return card('What people pick', 'skin converter', '<div class="empty">Nothing yet</div>', ' w12');
    var NAMES = [['skin', 'Made a skin'], ['pet', 'Wolf'], ['wolf-armor', 'Wolf armor'], ['cat', 'Cat'], ['horse', 'Horse'], ['horse-armor', 'Horse armor'], ['sword', 'Sword or tool'], ['shield', 'Shield'], ['armor', 'Armor'], ['headpiece', 'Headpiece'], ['flint-and-steel', 'Flint and steel'], ['guns-and-bows', 'Guns and bows'], ['bed', 'Bed'], ['shulker-box', 'Shulker box'], ['finish', 'Finish']];
    var stops = NAMES.slice(0, -1).map(function (s) { return [s[1], K.filter(function (p) { return p.steps[p.steps.length - 1] === s[0]; }).length]; });
    var made = function (k) { return K.filter(function (p) { return p[k] && p[k] !== 'skip'; }); }, skipped = function (k) { return K.filter(function (p) { return p[k] === 'skip'; }).length; };
    var heads = K.filter(function (p) { return p.head; }), pet = made('pet'), sword = made('sword'), shield = made('shield'), armor = made('armor'), plate = made('wolf-armor'), cat = made('cat'), horse = made('horse'), bard = made('horse-armor'), headpiece = made('headpiece'), flint = made('flint-and-steel'), guns = made('guns-and-bows'), beds = made('bed'), boxes = made('shulker-box'), of = function (L, k) { return plural(L.length, 'made').replace('mades', 'made') + ', ' + skipped(k) + ' skipped'; };
    var g = function (k, f) { return function (p) { return p[k][f]; }; }, hd = function (f) { return function (p) { return (p.head[f] || [])[0]; }; };
    var how = { hand: 'By hand', random: 'Random', mixed: 'Random, then changed', came: 'Left as it came' }, byHow = function (L, f) { return bars(count(L, f).map(function (r) { return [how[r[0]] || r[0], r[1]]; }), { total: L.length, showPct: true }); };
    // the parts of the head, one card a list; the smaller ones share a card. A note from before a part existed doesn't count for it
    var FACE = [['hair'], ['color'], ['hat'], ['glasses'], ['eyes'], ['brows', 'nose'], ['mouth'], ['beard', 'mark'], ['makeup', 'ears'], ['neck', 'pack']];
    var FN = { hair: 'Hair', color: 'Hair color', eyes: 'Eyes', brows: 'Eyebrows', nose: 'Nose', mouth: 'Mouth', beard: 'Beard', mark: 'Marks', makeup: 'Makeup', ears: 'Ears', hat: 'Hat', glasses: 'Glasses', neck: 'Necklace', pack: 'On the back' };
    var any = function (h) { return heads.filter(function (p) { return Object.keys(p.head).some(function (f) { return p.head[f][1] === h && Array.isArray(p.head[f]); }); }).length; };
    var ways = [['A part by hand', any('hand')], ['A ready-made head', any('head')], ['Random', any('random')]].filter(function (r) { return r[1]; });
    var touched = Object.keys(FN).map(function (f) { return [FN[f], heads.filter(function (p) { return p.head[f] && p.head[f][1] === 'hand'; }).length]; }).concat([['Skin tone', heads.filter(function (p) { return p.head.tone === 'changed'; }).length]]).filter(function (r) { return r[1]; }).sort(function (a, b) { return b[1] - a[1]; });
    var got = [['Skin, 8x', 'skin8'], ['Skin, 16x', 'skin16'], ['Pack', 'pack']].map(function (d) { return [d[0], K.filter(function (p) { return p.dl[d[1]]; }).length]; });
    var asked = K.filter(function (p) { return p.want; }), yes = ['wolf', 'cat', 'horse', 'sword', 'shield', 'armor', 'headpiece', 'wand', 'bow', 'bed', 'shulker'].map(function (id) { return [id === 'wand' ? 'Flint and steel' : id === 'bow' ? 'Guns and bows' : id === 'bed' ? 'Beds' : id === 'shulker' ? 'Shulker boxes' : id === 'sword' ? 'Sword and tools' : w(id), asked.filter(function (p) { return Object.keys(p.want).some(function (q) { return p.want[q].indexOf(id) >= 0; }); }).length]; });
    return card('What they said yes to', 'when the character asked', bars(yes, { total: asked.length, showPct: true, max: 30 })) + card('How far they got', 'skin converter, ' + plural(n, 'person').replace('persons', 'people'), bars(NAMES.map(function (s) { return [s[1], has(s[0])]; }), { total: n, showPct: true, max: 30, ramp: ['#84b9f3', '#6aabf0', '#519ced', '#4294ed', '#338ced', '#2b7edd', '#2370cd', '#1d64bd', '#1757ac', '#124a96'] }) + sub('Downloaded') + bars(got, { total: n, showPct: true })) +
      card('Where they stopped', '', bars(stops, { total: n, showPct: true, max: 30 }) + sub('Came from itch.io') + bars(count(K, function (p) { return p.from; }).map(function (r) { return [r[0] === 'itch' ? 'itch.io' : 'Somewhere else', r[1]]; }), { total: n, showPct: true })) +
      card('Arms', '', top(K.filter(function (p) { return p.arms; }), function (p) { return p.arms; }) + sub('Size') + bars(count(K.filter(function (p) { return p.res; }), function (p) { return p.res === 128 ? '16x' : '8x'; }), { total: heads.length, showPct: true }) + sub('How they made the head') + bars(ways, { total: heads.length, showPct: true })) +
      card('Changed by hand', 'on the head', bars(touched, { total: heads.length, showPct: true, max: 15 })) +
      FACE.map(function (l) { return card(FN[l[0]], '', l.map(function (f, i) { return (i ? sub(FN[f]) : '') + top(heads.filter(hd(f)), hd(f)); }).join('')); }).join('') +
      card('Pets', of(pet, 'pet'), top(pet, g('pet', 'animal')) + sub('Color') + top(pet, g('pet', 'color')) + sub('Pattern') + top(pet, g('pet', 'pattern'))) +
      card('Pet clothes', '', top(pet, g('pet', 'wear')) + sub('How') + byHow(pet, g('pet', 'how'))) +
      card('Wolf armor', of(plate, 'wolf-armor'), top(plate, g('wolf-armor', 'design')) + sub('Color') + top(plate, g('wolf-armor', 'color')) + sub('How') + byHow(plate, g('wolf-armor', 'how'))) +
      card('Cats', of(cat, 'cat'), top(cat, g('cat', 'pattern')) + sub('Color') + top(cat, g('cat', 'color')) + sub('Collar') + top(cat, g('cat', 'collar'))) +
      card('Horses', of(horse, 'horse'), top(horse, g('horse', 'color')) + sub('Pattern') + top(horse, g('horse', 'pattern')) + sub('How') + byHow(horse, g('horse', 'how'))) +
      card('Horse armor', of(bard, 'horse-armor'), top(bard, g('horse-armor', 'design')) + sub('Color') + top(bard, g('horse-armor', 'color')) + sub('How') + byHow(bard, g('horse-armor', 'how'))) +
      card('Swords and tools', of(sword, 'sword'), top(sword, g('sword', 'design')) + sub('Kind') + top(sword, g('sword', 'kind')) + sub('How') + byHow(sword, g('sword', 'how'))) +
      card('Blade', '', top(sword, g('sword', 'blade')) + sub('Metal') + top(sword, g('sword', 'metal')) + sub('Effect') + top(sword, g('sword', 'effect'))) +
      card('Shields', of(shield, 'shield'), top(shield, g('shield', 'design')) + sub('Kind') + top(shield, g('shield', 'family')) + sub('How') + byHow(shield, g('shield', 'how'))) +
      card('Shield emblem', '', top(shield, g('shield', 'emblem')) + sub('Frame') + top(shield, g('shield', 'frame')) + sub('Color') + top(shield, g('shield', 'color'))) +
      card('Armor', of(armor, 'armor'), top(armor, g('armor', 'design')) + sub('Helmet') + top(armor, g('armor', 'helmet')) + sub('How') + byHow(armor, g('armor', 'how'))) +
      card('Armor colors', '', top(armor, g('armor', 'color')) + sub('Material') + top(armor, g('armor', 'material')) + sub('Trim') + top(armor, function (p) { return p.armor.trim || 'none'; })) +
      card('Headpieces', of(headpiece, 'headpiece'), top(headpiece, g('headpiece', 'design')) + sub('Shape') + top(headpiece, g('headpiece', 'shape')) + sub('How') + byHow(headpiece, g('headpiece', 'how'))) +
      card('Flint and steel', of(flint, 'flint-and-steel'), top(flint, g('flint-and-steel', 'design')) + sub('Shape') + top(flint, g('flint-and-steel', 'shape')) + sub('Fire') + top(flint, g('flint-and-steel', 'fire'))) +
      card('Guns and bows', of(guns, 'guns-and-bows'), top(guns, g('guns-and-bows', 'design')) + sub('Shape') + top(guns, g('guns-and-bows', 'shape')) + sub('How') + byHow(guns, g('guns-and-bows', 'how'))) +
      card('Beds', of(beds, 'bed'), top(beds, g('bed', 'design')) + sub('Frame') + top(beds, g('bed', 'frame')) + sub('How') + byHow(beds, g('bed', 'how'))) +
      card('Shulker boxes', of(boxes, 'shulker-box'), top(boxes, g('shulker-box', 'design')) + sub('Inside') + top(boxes, g('shulker-box', 'inside')) + sub('How') + byHow(boxes, g('shulker-box', 'how')));
  }

  function draw() {
    var d = visible(), V = d.visits, S = d.skins, n = V.length;
    var made = V.filter(function (v) { return v.pick; }).length, dl = V.reduce(function (a, v) { return a + v.dl; }, 0);
    var dlers = V.filter(function (v) { return v.dl > 0; }).length, game = V.filter(function (v) { return v.game; }).length;
    var tags = {}; V.forEach(function (v) { if (v.tag) tags[v.tag] = 1; });
    var mins = V.map(function (v) { return v.min; }), med = median(mins);
    var seg = function (name, opts) { return '<div class="seg" data-seg="' + name + '">' + opts.map(function (o) { return '<button data-v="' + o[0] + '" aria-pressed="' + (view[name] === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div>'; };
    var w = root.querySelector('.wrap'), y = w.scrollTop;
    var skinNames = {}; V.forEach(function (v) { v.skins.forEach(function (s) { if (s[0]) skinNames[s[1]] = s[0]; }); });
    var plays = { roblox: 'Roblox', minecraft: 'Minecraft', both: 'Both' }, survey = { convert: 'Convert their Roblox avatar', skin: 'Looking for a Minecraft skin', play: 'Play a game', assets: 'Looking for game assets', curious: 'Just curious' };
    var fromW = { itch: 'itch.io', youtube: 'YouTube', google: 'Google', bing: 'Bing', discord: 'Discord', roblox: 'Roblox', tiktok: 'TikTok', reddit: 'Reddit', grug: 'grugdigital.com', app: 'The app', direct: 'Direct', other: 'Another site' };
    var pickW = { username: 'Typed a username', example: 'Picked an example', item: 'Catalog pieces' }, howW = { site: 'website', discord: 'Discord', ip: 'copied IP' };
    var users = {}; V.forEach(function (v) { v.users.forEach(function (u) { users[u] = (users[u] || 0) + 1; }); }); S.forEach(function (s) { if (s.user) users[s.user] = (users[s.user] || 0) + 0; });
    var userRows = Object.keys(users).map(function (u) { var s = S.find(function (x) { return x.user === u && x.id; }); return [u, users[u], profile(u, s && s.id)]; }).sort(function (a, b) { return b[1] - a[1]; });
    var next = count(V, function (v) { return v.path.filter(function (t) { return t.indexOf('go:') === 0; }).map(function (t) { return t.slice(3); }); });
    var adTotal = V.reduce(function (a, v) { return a + v.ads; }, 0), adRows = count(V, function (v) { return v.adHits; }).map(function (r) { return [r[0], r[1], 'https://polysw.itch.io/' + r[0]]; });
    var funnel = [['Visited', n], ['Made or tried a skin', made], ['Downloaded', dlers], ['Went to the game', game]].map(function (r) { return [r[0], r[1]]; });
    w.innerHTML =
      '<div class="top"><h1><span class="logo">G</span>Grug Dashboard</h1>' +
        seg('range', [['1', '24 hours'], ['7', '7 days'], ['30', '30 days'], ['all', 'All']]) +
        seg('page', [['all', 'Both pages'], ['skins', 'Skins'], ['converter', 'Converter']]) +
        '<span class="status"></span><button class="btn go" data-act="walk" data-tip="Reads back to where it left off.\nShift-click to read the whole channel again.">Catch up</button><button class="btn x" data-act="close" aria-label="Back to Discord" data-tip="Back to Discord">✕</button></div>' +
      '<div class="body">' +
        '<div class="kpis">' +
          [['Visits', n], ['Devices', Object.keys(tags).length], ['Skins made', S.length], ['Skin downloads', dl], ['Went to the game', pct(game, n)], ['Median time', med ? med + ' min' : '<1 min']]
            .map(function (k) { return '<div class="kpi"><b>' + esc(k[1]) + '</b><span>' + k[0] + '</span></div>'; }).join('') + '</div>' +
        '<div class="card w12"><h2>Visits <span>' + (view.range === '1' ? 'by hour' : 'by day') + '</span></h2>' + columns(V, d.from) + '</div>' +
        (view.page === 'converter' ? '' : picked(d.picks)) +
        '<div class="card"><h2>Where they came from</h2>' + bars(count(V, function (v) { return v.from; }).map(function (r) { return [fromW[r[0]] || r[0], r[1]]; }), { total: n, showPct: true }) + '</div>' +
        '<div class="card"><h2>Why they came <span>itch.io survey</span></h2>' + bars(count(V, function (v) { return v.survey; }).map(function (r) { return [survey[r[0]], r[1]]; }), { total: V.filter(function (v) { return v.survey.length; }).length, showPct: true }) + '</div>' +
        '<div class="card"><h2>What they play</h2>' + bars(count(V, function (v) { return v.plays; }).map(function (r) { return [plays[r[0]], r[1]]; }), { total: V.filter(function (v) { return v.plays; }).length, showPct: true }) +
          '<h2 style="margin-top:1rem">Device</h2>' + bars(count(V, function (v) { return v.device; }).map(function (r) { return [r[0] === 'phone' ? 'Phone' : 'Desktop', r[1]]; }), { total: n, showPct: true }) + '</div>' +
        '<div class="card w6"><h2>How far they got</h2>' + bars(funnel, { cls: 'funnel', total: n, showPct: true, ramp: ['#84b9f3', '#519ced', '#2370cd', '#1757ac'] }) +
          '<h2 style="margin-top:1rem">How they made a skin</h2>' + bars(count(V, function (v) { return v.pick; }).map(function (r) { return [pickW[r[0]], r[1]]; }), { total: made, showPct: true }) + '</div>' +
        '<div class="card w6"><h2>itch.io ads clicked <span>' + plural(adTotal, 'click') + '</span></h2>' + (adRows.length || !adTotal ? bars(adRows, { max: 12 }) : '<div class="empty">' + plural(adTotal, 'click') + ' from before the notes named the ad</div>') + '</div>' +
        '<div class="card"><h2>Skins they opened</h2>' + bars(count(V, function (v) { return v.skins.map(function (s) { return s[1]; }); }).map(function (r) { return [r[0], r[1], skinNames[r[0]] ? SITE + '/skins/#/skin/' + skinNames[r[0]] : '']; })) + '</div>' +
        '<div class="card"><h2>Servers they reached for</h2>' + bars(count(V, function (v) { return v.servers.map(function (s) { return s[0] + ' (' + howW[s[1]] + ')'; }); })) + '</div>' +
        '<div class="card"><h2>Where they went next</h2>' + bars(next) +
          '<h2 style="margin-top:1rem">Parts of Skins they used</h2>' + bars(count(V.filter(function (v) { return v.page === 'skins'; }), function (v) { var seen = {}; v.path.forEach(function (t) { var k = t.split(':')[0]; if (PATHW[k]) seen[PATHW[k]] = 1; }); return Object.keys(seen); }), { total: V.filter(function (v) { return v.page === 'skins'; }).length, showPct: true }) + '</div>' +
        '<div class="card w8"><h2>Skins made <span>' + S.length + '</span></h2>' + (S.filter(function (s) { return s.png || s.img; }).length ? '<div class="gal">' + S.filter(function (s) { return s.png || s.img; }).slice(0, 36).map(function (s) {
            return '<figure data-tip="' + esc((s.user || (s.from === 'item' ? 'Catalog pieces' : 'No name')) + '\n' + when(s.ts) + '\n' + (s.res === 128 ? 'x16' : 'x8')) + '"><canvas width="16" height="32" data-skin="' + esc(s.png || s.img) + '"></canvas><figcaption>' +
              (s.user ? '<a href="' + esc(profile(s.user, s.id)) + '" target="_blank" rel="noopener">' + esc(s.user) + '</a>' : (s.from === 'item' ? 'Catalog pieces' : '—')) + '</figcaption></figure>'; }).join('') + '</div>' : '<div class="empty">No skin pictures in view yet: they appear as the channel is read</div>') + '</div>' +
        '<div class="card"><h2>Roblox usernames <span>' + userRows.length + '</span></h2>' + bars(userRows.map(function (r) { return [r[0], r[1], r[2]]; }), { max: 15 }) + '</div>' +
        '<div class="card w12"><h2>Recent visits <span>' + n + '</span></h2><div style="overflow-x:auto"><table><thead><tr><th>When</th><th>Device tag</th><th>Page</th><th>From</th><th>Survey</th><th>Plays</th><th>Made</th><th>Downloads</th><th>Game</th><th>Ads</th><th>Minutes</th></tr></thead><tbody>' +
          V.slice(0, 60).map(function (v) {
            return '<tr><td>' + esc(when(v.ts)) + '</td><td class="tag">' + esc(v.tag || '—') + (v.n ? ' <span class="pill">#' + v.n + '</span>' : '') + '</td><td>' + (v.page === 'skins' ? 'Skins' : 'Converter') + '</td><td>' + esc(fromW[v.from] || '—') + '</td>' +
              '<td>' + (v.survey.map(function (k) { return '<span class="pill">' + esc(survey[k]) + '</span>'; }).join('') || '—') + '</td><td>' + esc(plays[v.plays] || '—') + '</td>' +
              '<td>' + esc(pickW[v.pick] || '—') + (v.users.length ? '<br>' + v.users.map(function (u) { return '<a href="' + esc(profile(u)) + '" target="_blank" rel="noopener">' + esc(u) + '</a>'; }).join(', ') : '') + '</td>' +
              '<td class="num">' + (v.dl || '') + '</td><td>' + (v.game ? 'Yes' : '') + '</td><td>' + (v.adHits.map(function (a) { return '<a href="https://polysw.itch.io/' + esc(a) + '" target="_blank" rel="noopener">' + esc(a) + '</a>'; }).join(', ') || (v.ads || '')) + '</td><td class="num">' + (v.min || '<1') + '</td></tr>';
          }).join('') + '</tbody></table></div></div>' +
      '</div>';
    w.querySelectorAll('.t[data-c]').forEach(function (t) { t.style.background = t.dataset.c; });
    w.querySelectorAll('canvas[data-skin]').forEach(front);
    w.querySelectorAll('[data-seg] button').forEach(function (b) { b.onclick = function () { view[b.parentNode.dataset.seg] = b.dataset.v; draw(); }; });
    w.querySelector('[data-act=close]').onclick = function () { show(false); };
    w.querySelector('[data-act=walk]').onclick = function (e) { walk(e.shiftKey); };
    w.scrollTop = y;
    drawStatus();
  }

  // the saved notes first, then whatever the channel shows
  load(function () { ready = true; collect(); redraw(); });

  // the channel opens with the dashboard; anywhere else on Discord, nothing shows
  var was = false;
  setInterval(function () {
    var on = here();
    if (on && !was) {
      mount(); collect();
      if (firstShow) {
        firstShow = false; show(true);
        setTimeout(function () { if (!walking && ready && here()) walk(); }, 2500);   // catch up on what came in since last time (the first time: the whole channel)
      } else root.querySelector('.launch').hidden = open;
    }
    if (!on && was && root) { root.querySelector('.wrap').hidden = true; root.querySelector('.launch').hidden = true; open = false; }
    was = on;
  }, 700);
  window.GrugDashboard = { show: show, walk: walk, notes: function () { return notes; } };
})();
