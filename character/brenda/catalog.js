/* The new body's catalogue (Clothing and Accessories tabs) and its Randomize tab, laid out like a game's avatar shop:
   categories, then the kinds in a category, then colours; an endless grid of pictured tiles (more load as you scroll);
   what she wears marked in lime and listed at the top of Accessories with a cross to take it off.

   Nothing is listed here. Made clothes, shoes, belts, keychains and anklets come from clothes.js (clothes.catalog: tile n
   of a category is always the same piece, drawn as a flat picture); the studio's accessories (glasses, headphones,
   earrings, necklaces, bags, swords) from the studio's own Clothing layer through the hidden frame (GrugAcc.catalog:
   its pieces, names, colour swatches and pictures). The Roblox shirt and pants templates are the Templates category. */

export function makeCatalog(ctx) {
  const { el, $, clothes, toast, getFrame, rebuild, setSlider, sliders, shootBatch, roxy } = ctx;
  const PAGE = 18;
  const cc = clothes.catalog;
  const frame = () => getFrame();
  const accApi = () => { const W = frame(); return W && W.GrugAcc && W.GrugAcc.catalog ? W.GrugAcc.catalog : null; };
  const studioAcc = () => { const W = frame(); return W && W.GrugStudio && W.GrugStudio.accessories; };
  let SWATCH = [['red', 'Red', '#e0413a'], ['orange', 'Orange', '#f2801f'], ['yellow', 'Yellow', '#f5d21f'], ['green', 'Green', '#3aa856'], ['blue', 'Blue', '#2b62d9'], ['purple', 'Purple', '#7d3fc4'], ['pink', 'Pink', '#ff6fb0'], ['black', 'Black', '#16161a'], ['white', 'White', '#ffffff']];
  const refreshSwatches = () => { const A = accApi(); if (A && A.swatches) SWATCH = A.swatches(); };   // the studio's own list, when it's there

  // ---------- chips: one row of choices, one picked ----------
  function chips(host, items, cur, onPick, cls = 'wb-chip') {
    host.textContent = '';
    const bs = items.map(([v, l]) => { const b = el('button', { class: cls + (v === cur ? ' is-on' : ''), textContent: l }); b.onclick = () => { bs.forEach(x => x.classList.toggle('is-on', x === b)); onPick(v); }; host.append(b); return b; });
    return bs;
  }
  function colourRow(host, cur, onPick) {
    host.textContent = '';
    const all = el('button', { class: 'wb-colour all' + (cur ? '' : ' is-on'), title: 'Any colour', textContent: 'Any' });
    const bs = [all]; all.onclick = () => { bs.forEach(x => x.classList.toggle('is-on', x === all)); onPick(null); }; host.append(all);
    for (const [id, word, paint] of SWATCH) { const b = el('button', { class: 'wb-colour' + (id === cur ? ' is-on' : ''), title: word, 'aria-label': word }); b.style.background = paint;
      b.onclick = () => { bs.forEach(x => x.classList.toggle('is-on', x === b)); onPick(id); }; host.append(b); bs.push(b); }
  }

  // ---------- the endless grid ----------
  // src: { next(count) → Promise<items>, pic(item, box), pick(item), on(item) }
  const thumbQ = []; let thumbBusy = false;
  // an accessory's picture cropped to the piece, so a small thing (earrings, headphones) fills the card
  function fill(url) {
    return new Promise(res => { const im = new Image(); im.onload = () => {
      try { const w = im.width, h = im.height, c = el('canvas', { width: w, height: h }), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
        const d = x.getImageData(0, 0, w, h).data, bg = [d[0], d[1], d[2], d[3]]; let x0 = w, y0 = h, x1 = -1, y1 = -1;
        for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) { const k = (y * w + i) * 4;
          const diff = bg[3] < 20 ? d[k + 3] > 20 : Math.abs(d[k] - bg[0]) + Math.abs(d[k + 1] - bg[1]) + Math.abs(d[k + 2] - bg[2]) > 30;
          if (diff) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
        if (x1 < 0) return res(url);
        const side = Math.max(x1 - x0, y1 - y0) * 1.18 + 4, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, o = el('canvas', { width: 176, height: 176 }), ox = o.getContext('2d');
        ox.fillStyle = bg[3] < 20 ? '#ecebe7' : `rgb(${bg[0]},${bg[1]},${bg[2]})`; ox.fillRect(0, 0, 176, 176);
        ox.drawImage(im, cx - side / 2, cy - side / 2, side, side, 0, 0, 176, 176); res(o.toDataURL('image/webp', 0.85));
      } catch (e) { res(url); } }; im.onerror = () => res(url); im.src = url; });
  }
  const sewing = () => !!ctx.maker && ctx.maker.working() === 2;
  let quietUntil = 0;   // just after a tab or section opens nothing is pictured, so the cards can arrive smoothly first
  const ready = () => document.body.classList.contains('wb-ready') && performance.now() > quietUntil;
  const settle = ms => { quietUntil = performance.now() + ms; setTimeout(() => { pumpRx(); pumpShots(); pumpThumbs(); pumpAnims(); }, ms + 20); };   // nothing is pictured until the loading screen has gone
  window.addEventListener('wip:ready', () => { setTimeout(drawWearing, 900); setTimeout(pumpShots, 600); setTimeout(pumpThumbs, 900); setTimeout(pumpAnims, 900); });
  function pumpThumbs() {
    if (!ready() || sewing() || thumbBusy || !thumbQ.length) return; thumbBusy = true;
    const pane = document.querySelector('.wb-pane.is-on'), pr = pane && pane.getBoundingClientRect();
    for (let i = thumbQ.length - 1; i >= 0; i--) if (!thumbQ[i][1].isConnected) thumbQ.splice(i, 1);
    const k = thumbQ.findIndex(q => onScreen(q[1], pr)); if (k < 0) { thumbBusy = false; return; }   // only what is on screen; the rest when it scrolls in
    const [fn, box] = thumbQ.splice(k, 1)[0];
    (ctx.schedule || (f => Promise.resolve(f())))(fn).then(fill).then(url => { if (url && box.isConnected) show(box, url); })
      .catch(() => {}).finally(() => { thumbBusy = false; setTimeout(pumpThumbs, 110); });
  }
  // made pieces are pictured on her: a few at a time, put on and shot off screen (shootBatch), tiles on screen first
  const shotQ = [], shotCache = new Map(); let shotBusy = false;
  const newOne = it => String(it.n).startsWith('new:');
  const his = () => ctx.him && ctx.him.on() ? 'm|' : '';     // each body has its own pictures
  const keyOf = it => his() + it.cat + (it.cat === 'gear' ? ':' + it.dept : '') + '|' + it.n;
  function pumpShots() {
    if (!ready() || sewing()) return;      // somebody waits for new clothes: the pictures wait their turn
    if (shotBusy) return;
    for (let i = shotQ.length - 1; i >= 0; i--) { const [it, box] = shotQ[i], u = shotCache.get(keyOf(it)); if (!box.isConnected) shotQ.splice(i, 1); else if (u) { shotQ.splice(i, 1); show(box, u); } }
    if (!shotQ.length) return;
    const pane = document.querySelector('.wb-pane.is-on'), pr = pane && pane.getBoundingClientRect();
    shotQ.sort((a, b) => onScreen(b[1], pr) - onScreen(a[1], pr) || newOne(b[0]) - newOne(a[0]));       // new clothes first
    if (!onScreen(shotQ[0][1], pr)) return;                     // nothing on screen waits: the rest come when they scroll into view
    const batch = shotQ.splice(0, 1).filter(b => onScreen(b[1], pr)); shotBusy = true;
    (ctx.schedule || (f => Promise.resolve(f())))(() => shootBatch(batch.map(b => b[0]))).then(got => {
      const urls = got || [];
      batch.forEach(([it, box], i) => { const u = urls[i]; if (u) { shotCache.set(keyOf(it), u); if (shotCache.size > 600) shotCache.delete(shotCache.keys().next().value); show(box, u); } else box.append(cc.thumb(it)); });
      shotBusy = false; setTimeout(pumpShots, 40);
    });
  }
  const onScreen = (box, pr) => { if (!pr) return 0; const r = box.getBoundingClientRect(); return r.bottom > pr.top - 200 && r.top < pr.bottom + 200 ? 1 : 0; };
  const show = (box, url) => { if (box.querySelector('img:not(.wb-skel)')) return; box.textContent = ''; const im = new Image(); im.alt = ''; im.src = url; box.append(im); };
  // until a card's own picture comes, it shows her body in plain grey, framed the way the picture will be
  // (feet for shoes and anklets, the torso for tops…): rendered once, a little after the editor starts
  // the small picture in the corner of each card: what kind of thing it is (the brand kit's icons)
  const ICON_OF = { shirt: 'shirt', top: 'shirt', jacket: 'shirt', pants: 'pants', bottom: 'pants', hair: 'face', face: 'face', tops: 'shirt', bottoms: 'pants', dresses: 'shirt', shoes: 'boots', anklets: 'ring', belts: 'key', keychains: 'key', eyewear: 'glasses', sound: 'headphones', earrings: 'ring_with_gem', necklaces: 'gem', purses: 'shopping_bag', back: 'sword', rear: 'backpack', hats: 'star' };
  const KIND_OF = { tops: 'top', bottoms: 'legs', dresses: 'dress', shoes: 'feet', anklets: 'ankles', belts: 'waist', keychains: 'waist', eyewear: 'head', sound: 'head', earrings: 'head', necklaces: 'top', purses: 'full', back: 'full', rear: 'full', anim: 'full' };
  const BLANK = {}, BLANK_KINDS = ['top', 'legs', 'dress', 'feet', 'ankles', 'waist', 'head', 'full'];
  function makeBlanks() {
    if (!ctx.shootBlanks || !ready() || $('#status').textContent) return setTimeout(makeBlanks, 500);   // after the loading screen, with her head on
    let urls = null; try { urls = ctx.shootBlanks(BLANK_KINDS); } catch (e) { console.warn(e); }
    if (!urls || urls.some(u => !u)) { if ((makeBlanks.tries = (makeBlanks.tries || 0) + 1) < 12) return setTimeout(makeBlanks, 1500); if (!urls) return; }   // the clothes' colours may not have loaded yet
    BLANK_KINDS.forEach((k, i) => { if (urls[i]) BLANK[k] = urls[i]; });
    document.querySelectorAll('img.wb-skel[data-kind]').forEach(im => { if (BLANK[im.dataset.kind]) im.src = BLANK[im.dataset.kind]; });
  }
  setTimeout(makeBlanks, 300);
  function skeleton(kind = 'full') {
    const im = new Image(); im.className = 'wb-skel'; im.alt = ''; im.dataset.kind = kind;
    im.src = BLANK[kind] || 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='; return im;
  }
  document.addEventListener('scroll', () => { clearTimeout(pumpShots._t); pumpShots._t = setTimeout(() => { pumpShots(); pumpThumbs(); pumpRx(); }, 160); }, true);
  function grid(host, src) {
    settle(300);
    host.textContent = ''; const token = {}; host._token = token;
    const sentinel = el('div', { class: 'wb-sentinel' }); host.append(sentinel);
    let busy = false, done = false; const cards = [];
    const mark = () => cards.forEach(([b, it]) => b.classList.toggle('is-on', !!src.on(it)));
    async function more() {
      if (busy || done || host._token !== token) return; busy = true;
      let items = []; try { items = await src.next(PAGE); } catch (e) { console.warn('catalogue', e); }
      if (host._token !== token) return;
      if (!items.length && src.later && src.later()) { busy = false; setTimeout(() => { if (host._token === token && host.offsetParent && sentinel.getBoundingClientRect().top < innerHeight + 400) more(); }, 3000); return; }      // too slow just now: the list goes on in a moment
      if (!items.length) { done = true; sentinel.textContent = cards.length ? '' : 'Nothing here yet'; }
      for (let n = 0; n < items.length; n++) {
        if (n && n % 6 === 0) { await new Promise(r => requestAnimationFrame(r)); if (host._token !== token) return; }   // six cards a frame: no stutter
        place(items[n], sentinel);
      }
      mark(); busy = false; if (window.GRUG && GRUG.hydrate) GRUG.hydrate(host);
      const pane = host.closest('.wb-pane'), r = sentinel.getBoundingClientRect(), pr = pane.getBoundingClientRect();
      if (!done && host.offsetParent && r.height !== undefined && r.top < pr.bottom + 400 && cards.length < 600) more();   // only while the grid shows
    }
    function place(it, before) {
        const pic = el('div', { class: 'wb-pic' }), ic = ICON_OF[it.cat === 'roxy' ? it.slot : it.cat === 'gear' ? it.dept : it.cat || it.dept], wrap = el('div', { class: 'wb-picwrap' }, pic);
        if (ic) wrap.append(el('span', { class: 'wb-badge', innerHTML: `<i data-g-icon="${ic}"></i>` }));
        const b = el('button', { class: 'wb-card', title: it.name }, wrap, el('span', { class: 'wb-name', textContent: it.name }), el('span', { class: 'wb-sub', textContent: src.sub ? src.sub(it) : '' }));
        b.onclick = async () => { b.classList.add('is-busy'); try { await src.pick(it); } catch (e) { toast(String(e.message || e).slice(0, 100)); } b.classList.remove('is-busy'); refreshAll(); };
        host.insertBefore(b, before); cards.push([b, it]); src.pic(it, pic); return b;
    }
    // a new piece on top of the list (roxymake.js), if this list takes it
    host._fresh = it => { if (!src.fresh || !src.fresh(it) || cards.some(c => c[1] === it)) return false; const b = place(it, host.firstChild); b.classList.add('is-new'); mark(); if (window.GRUG && GRUG.hydrate) GRUG.hydrate(host); return true; };
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting) && host.offsetParent) more(); }, { root: host.closest('.wb-pane'), rootMargin: '400px 0px' });
    io.observe(sentinel); host._mark = mark; host._io && host._io.disconnect(); host._io = io;
    more();
  }
  const grids = new Set();
  function refreshAll() { for (const g of grids) g._mark && g._mark(); drawWearing(); }

  // ---------- sources ----------
  // tapping a piece she has on puts back what she had on before it (pink headphones -> white -> tap white again -> pink)
  const SLOT_OF = { tops: 'top', bottoms: 'bottom', dresses: 'bottom', shoes: 'shoes', anklets: 'anklets', belts: 'belt', keychains: 'belt' };
  const before = {};
  async function madePick(it) {
    const slot = SLOT_OF[it.cat] || it.cat, key = it.cat + ':' + it.n, b = before[slot];
    if (cc.isOn(it) && b && b.key === key) { delete before[slot]; await ctx.unsnap(b.snap, slot); return; }
    before[slot] = { key, snap: ctx.snap() };
    if (it.cat === 'dresses') before.top = before[slot];
    return cc.wear(it);
  }
  // made pieces from clothes.js
  function madeSource(cat, f) {
    let n = 0;
    return { async next(k) { const r = await cc.find(cat, n, k, f); n = r.next; return r.items; },
      pic(it, box) { box.append(skeleton(KIND_OF[it.cat])); shotQ.push([it, box]); pumpShots(); }, pick: madePick, on: it => cc.isOn(it), sub: it => SUB_OF[it.cat] || '' };
  }
  const SUB_OF = { tops: 'Top', bottoms: 'Bottom', dresses: 'Dress', shoes: 'Shoes', belts: 'Belt', keychains: 'Keychain', anklets: 'Anklet', eyewear: 'Glasses', sound: 'Headphones', earrings: 'Earrings', necklaces: 'Necklace', purses: 'Bag', back: 'Sword' };
  // the studio's accessories
  function accSource(dept, f) {
    let n = 0;
    return { async next(k) { const A = accApi(); if (!A) throw new Error('The accessories are still loading'); const r = await A.find(dept, n, k, f); n = r.next; return r.items; },
      pic(it, box) { box.append(skeleton(KIND_OF[it.dept])); thumbQ.push([() => accApi().thumb(it.dept, it.n), box]); pumpThumbs(); },
      async pick(it) { const S = studioAcc(), w = frame().GrugAcc.worn(), cur = w[it.dept] && w[it.dept].name, b = before['acc:' + it.dept];
        if (cur === it.name) { delete before['acc:' + it.dept]; if (b && b.name) await S.wear(it.dept, b.name); else await S.remove(it.dept); }
        else { before['acc:' + it.dept] = { name: cur || null }; await S.wear(it.dept, it.n); if (it.dept === 'sound' || ctx.hats().covers(it.dept)) ctx.hats().takeOff(); }   // headphones and a hat don't go together: the last one picked stays
        rebuild(); },
      on(it) { const W = frame(); const w = W && W.GrugAcc ? W.GrugAcc.worn() : {}; return w[it.dept] && w[it.dept].name === it.name; }, sub: it => SUB_OF[it.dept] || '' };
  }
  // Roxy's clothes (roxy.js): her library and the 3D garments
  const RX_LABEL = { shirt: 'Painted top', pants: 'Painted bottom', top: '3D top', jacket: '3D jacket', bottom: '3D bottom' };
  function roxySource(f = {}, endless) {
    let n = 0, late = 0;
    return { later: () => late > 0 && late < 4, fresh: it => roxy.match(it, f),
      async next(k) { const r = await roxy.find(n, k, f), out = r.items; n = r.next;
        for (let i = 3; i <= out.length && out.length; i += 5) { const j = waiting.findIndex(it => roxy.match(it, f)); if (j < 0) break; out.splice(i, 0, waiting.splice(j, 1)[0]); }     // new ones in between, as they are ready
        if (!out.length && endless && maker && !maker.off) { const j = waiting.findIndex(it => roxy.match(it, f)); try { out.push(j >= 0 ? waiting.splice(j, 1)[0] : await maker.make(f)); late = 0; } catch (e) { late++; console.warn('new clothes', e); } }     // past the end of her library: made while you scroll
        return out; },
      pic(it, box) { box.append(skeleton(['pants', 'bottom'].includes(it.slot) ? 'legs' : 'top')); if (shotCache.has(keyOf(it))) return show(box, shotCache.get(keyOf(it)));
        rxWait[newOne(it) ? 'unshift' : 'push']([it, box]); pumpRx(); },
      async pick(it) { const slot = ['pants', 'bottom'].includes(it.slot) ? 'bottom' : it.slot === 'jacket' ? 'jacket' : 'top', b = before[slot];
        if (roxy.isOn(it) && b && b.key === it.n) { delete before[slot]; await ctx.unsnap(b.snap, slot); return; }
        if (!roxy.isOn(it)) before[slot] = { key: it.n, snap: ctx.snap() }; await roxy.wearSet(it); },
      on: it => roxy.isOn(it), sub: it => RX_LABEL[it.slot] };
  }
  // Roxy's random clothes maker (roxymake.js): pieces it has ready, waiting for a place in a list
  const maker = ctx.maker, waiting = []; let wanted = 0, touched = 0;
  for (const e of ['pointermove', 'pointerdown', 'wheel', 'keydown']) document.addEventListener(e, () => { touched = performance.now(); }, { capture: true, passive: true });
  const openGrid = () => [...grids].find(g => g.offsetParent && g._fresh);
  const clothesUp = () => { const g = openGrid(); return !!g && ['clothGrid', 'allGrid'].includes(g.id) && !$('#clothGrid').hidden && ready(); };
  if (maker) maker.watch({ up: clothesUp, on: () => clothesUp() && !shotBusy && !shotQ.length && !wanted, waiting: () => waiting.length,
    // on top while nobody is busy with the list and it is at its start; otherwise it waits for the next page
    show(it) { const g = openGrid(), p = g && g.closest('.wb-pane'); if (g && p.scrollTop < 40 && performance.now() - touched > 1500 && g._fresh(it)) return; waiting.push(it); } });
  async function newClothes() {
    const b = $('#freshBtn'), g = openGrid(); if (!g || wanted) return; const f = g.id === 'clothGrid' ? { kind: cl.cat === 'roxy' ? cl.kind : null, col: cl.col, part: { tops: 'tops', bottoms: 'bottoms' }[cl.cat] } : { col: al.col }, token = g._token;
    wanted = 4; b.classList.add('is-busy'); g.closest('.wb-pane').scrollTo({ top: 0, behavior: 'smooth' });
    try { while (wanted > 0 && g._token === token && g.offsetParent) {
      const j = waiting.findIndex(it => roxy.match(it, f)), it = j >= 0 ? waiting.splice(j, 1)[0] : await maker.make(f); wanted--;      // one that is ready already comes first
      if (g._token !== token || !g._fresh(it)) { waiting.push(it); continue; }
      pumpShots(); pumpRx(); for (let i = 0; i < 60 && !shotCache.has(keyOf(it)) && g._token === token && g.offsetParent; i++) await new Promise(r => setTimeout(r, 100));      // its picture, before the next one is made
    } } catch (e) { toast(e.name === 'TimeoutError' ? 'Too slow right now. Try again' : 'No new clothes right now'); console.warn('new clothes', e); }
    wanted = 0; b.classList.remove('is-busy'); pumpShots(); pumpThumbs();
  }
  if ($('#freshBtn')) $('#freshBtn').onclick = newClothes;
  const freshBtn = on => { const b = $('#freshBtn'); if (b) b.hidden = !on || !maker || maker.off; };
  // a piece's file is fetched only when its card is on screen, two at a time; then it is pictured on her like the others
  const rxWait = []; let rxBusy = 0;
  function pumpRx() {
    if (rxBusy >= 2) return; for (let i = rxWait.length - 1; i >= 0; i--) if (!rxWait[i][1].isConnected) rxWait.splice(i, 1);
    const pane = document.querySelector('.wb-pane.is-on'), pr = pane && pane.getBoundingClientRect(), k = rxWait.findIndex(q => onScreen(q[1], pr)); if (k < 0) return;
    const [it, box] = rxWait.splice(k, 1)[0]; rxBusy++;
    roxy.prepare(it).then(() => { shotQ.push([it, box]); pumpShots(); }).catch(e => console.warn('Roxy piece', it.n, e)).finally(() => { rxBusy--; pumpRx(); });
    pumpRx();
  }
  // hats (hats.js): hat n is always the same hat, pictured on her
  function hatSource(f) {
    let n = 0; const H = ctx.hats();
    return { async next(k) { const r = H.find(n, k, f); n = r.next; return r.items; },
      pic(it, box) { box.append(skeleton('head')); shotQ.push([it, box]); pumpShots(); },
      async pick(it) { const b = before.hat; if (H.isOn(it)) { delete before.hat; if (b) await H.wear(b); else H.takeOff(); } else { before.hat = H.design; await H.wear(it); } },
      on: it => H.isOn(it), sub: () => 'Hat' };
  }
  // her new accessories (gear.js): piece n of a kind is always the same piece, pictured on her
  function gearSource(dept, f) {
    let n = 0; const G = ctx.gear();
    return { async next(k) { const r = G.find(dept, n, k, f); n = r.next; return r.items; },
      pic(it, box) { box.append(skeleton(KIND_OF[it.dept] || G.frame(it.dept))); shotQ.push([it, box]); pumpShots(); },
      async pick(it) { const key = 'gear:' + dept, b = before[key]; if (G.isOn(it)) { delete before[key]; if (b) await G.wear(b); else G.takeOff(dept); } else { before[key] = G.worn[dept]; await G.wear(it); } },
      on: it => G.isOn(it), sub: it => G.sub(it) };
  }
  // several sources taking turns
  function mixed(list) {
    return { async next(k) { const per = Math.max(2, Math.ceil(k / list.length)), got = await Promise.all(list.map(s => s.next(per).catch(() => []))), out = [];   // a source still loading just sits a turn out
        for (let i = 0; i < per; i++) for (const g of got) if (g[i]) out.push(Object.assign(g[i], { _src: list[got.indexOf(g)] }));
        return out; },
      fresh: it => { const s = list.find(q => q.fresh && q.fresh(it)); if (s) it._src = s; return !!s; },
      pic: (it, box) => it._src.pic(it, box), pick: it => it._src.pick(it), on: it => it._src.on(it), sub: it => it._src.sub ? it._src.sub(it) : '' };
  }

  // ---------- Clothing ----------
  const CLOTH_CATS = [['all', 'All'], ['roxy', 'Roxy'], ['tops', 'Tops'], ['bottoms', 'Bottoms'], ['dresses', 'Dresses'], ['shoes', 'Shoes'], ['templates', 'Templates']];
  const cl = { cat: 'all', kind: null, col: null };
  function drawClothing() {
    chips($('#subtabs'), CLOTH_CATS, cl.cat, v => { cl.cat = v; cl.kind = null; drawClothing(); }, '');
    const tpl = cl.cat === 'templates';
    $('#tplPane').hidden = !tpl; $('#clothGrid').hidden = tpl; $('#filterBtn').hidden = tpl;
    const kinds = cl.cat === 'roxy' ? roxy.kinds() : cc.kinds[cl.cat];
    $('#kindRow').hidden = !kinds;
    if (kinds) chips($('#kindRow'), [[null, 'All'], ...kinds], cl.kind, v => { cl.kind = v; drawClothGrid(); });
    colourRow($('#colourRow'), cl.col, v => { cl.col = v; drawClothGrid(); });
    freshBtn(['all', 'roxy', 'tops', 'bottoms'].includes(cl.cat)); if (!tpl) drawClothGrid();
  }
  function drawClothGrid() {
    const f = { kind: cl.kind, col: cl.col }, g = $('#clothGrid'); grids.add(g);
    const rxPart = { tops: 'tops', bottoms: 'bottoms' }[cl.cat];
    grid(g, cl.cat === 'roxy' ? roxySource(f, true) : cl.cat === 'all' ? mixed([roxySource({ col: cl.col, part: 'tops' }), madeSource('tops', { col: cl.col }), roxySource({ col: cl.col, part: 'bottoms' }), ...['bottoms', 'dresses', 'shoes'].map(c => madeSource(c, { col: cl.col }))])
      : rxPart && !cl.kind ? mixed([roxySource({ col: cl.col, part: rxPart }), madeSource(cl.cat, f)]) : madeSource(cl.cat, f));
  }

  // ---------- All: clothes and accessories in one endless grid ----------
  const al = { cat: 'all', col: null };
  const ALL_CATS = [['all', 'Everything'], ['clothing', 'Clothing'], ['accessories', 'Accessories']];
  function drawAll() {
    chips($('#subtabs'), ALL_CATS, al.cat, v => { al.cat = v; drawAll(); }, '');
    $('#filterBtn').hidden = false; $('#kindRow').hidden = true;
    colourRow($('#colourRow'), al.col, v => { al.col = v; drawAllGrid(); });
    freshBtn(al.cat !== 'accessories'); drawAllGrid();
  }
  function drawAllGrid() {
    const g = $('#allGrid'); grids.add(g); const f = { col: al.col };
    const clothesL = ['tops', 'bottoms', 'dresses', 'shoes'].map(c => madeSource(c, f)), accL = ['hats', 'eyewear', 'necklaces', 'purses', 'sound', 'earrings', 'belts', 'keychains', 'anklets', ...ctx.gear().added().map(x => x[0])].map(id => srcOf(id, f));
    const rxT = roxySource({ col: al.col, part: 'tops' }), rxB = roxySource({ col: al.col, part: 'bottoms' });
    grid(g, mixed(al.cat === 'clothing' ? [rxT, clothesL[0], rxB, ...clothesL.slice(1)] : al.cat === 'accessories' ? accL : [rxT, clothesL[0], accL[0], rxB, clothesL[1], accL[1], clothesL[2], accL[2], clothesL[3], accL[3], accL[4], accL[5], accL[6], accL[7], accL[8], ...accL.slice(9)]));
  }

  // ---------- Head: hair styles and faces, from the hidden studio (its own lists, its own pictures) ----------
  const hd = { cat: 'hair' }; let hairPics = null;
  const HEAD_CATS = [['hair', 'Hair'], ['heads', 'Heads'], ['faces', 'Faces']];
  function drawHead() {   // a cartoony head (toon.js) has its own hair, and its own faces to pick
    const own = ctx.toon().worn; if (own && hd.cat === 'hair') hd.cat = 'heads'; hd.of = own && own.id;
    chips($('#subtabs'), own ? HEAD_CATS.slice(1) : HEAD_CATS, hd.cat, v => { hd.cat = v; drawHead(); }, '');
    $('#filterBtn').hidden = true; freshBtn(false);
    hairPics = null;   // pictured again each time: her hair colour may have changed
    const g = $('#headGrid'); grids.add(g); grid(g, hd.cat === 'hair' ? hairSource() : hd.cat === 'heads' ? headSource() : own ? toonFaces() : faceSource());
  }
  // hair: the studio's styles, pictured by the studio itself (glThumbs: its head with each style, in her hair colour)
  function hairSource() {
    let n = 0;
    return { async next(k) { const o = ctx.studioOpts(); if (!o) throw new Error('The head is still loading'); const L = o.hair.slice(n, n + k).map((name, i) => ({ name, n: n + i, cat: 'hair' })); n += L.length; return L; },
      pic(it, box) { box.append(skeleton('head'));
        const W = frame(), C = W && W.__creator;
        if (!hairPics && C && C.setCat) { hairPics = {};   // the studio draws its own hair tiles when its Hair styles tab opens: borrow those pictures
          try { const prev = C.UI.tab; C.setCat('hair'); if (C.drawPanel) C.drawPanel();
            W.document.querySelectorAll('.tile').forEach(t => { const cv = t.querySelector('canvas'), n = t.getAttribute('aria-label') || t.title; if (cv && n && !(n in hairPics)) hairPics[n] = cv.toDataURL(); });
            C.setCat(prev); } catch (e) { console.warn('hair pictures', e); } }
        if (hairPics && hairPics[it.name]) fill(hairPics[it.name]).then(u => box.isConnected && show(box, u)); },
      pick: it => { const cur = ctx.studioGet(), b = before.hair; if (cur && cur.hair === it.name && b) { delete before.hair; ctx.studioSet({ hair: b }); } else { before.hair = cur && cur.hair; ctx.studioSet({ hair: it.name }); } },
      on: it => { const g = ctx.studioGet(); return g && g.hair === it.name; }, sub: () => 'Hair' };
  }
  // heads: the list, then mixes of two of them, each pictured with the hair, face and skin she has (heads.js)
  function headSource() {
    let n = 0; const H = ctx.heads();
    return { async next(k) { if (!ctx.studioOpts()) throw new Error('The head is still loading'); const L = []; for (let i = 0; i < k; i++, n++) L.push(Object.assign({ n, cat: 'head' }, H.nth(n))); return L; },
      pic(it, box) { box.append(skeleton('head')); thumbQ.push([async () => { for (let i = 0; i < 40; i++) { const u = H.picture(it.d); if (u) return u; await new Promise(r => setTimeout(r, 150)); } return null; }, box]); pumpThumbs(); },
      pick: it => { if (H.isOn(it.d) && before.head !== undefined) { const b = before.head; delete before.head; H.wear(b); } else { before.head = H.exportHead(); H.wear(it.d); } },
      on: it => H.isOn(it.d), sub: () => 'Head' };
  }
  function toonFaces() {
    const T = ctx.toon(); let n = 0;
    return { async next(k) { for (let i = 0; i < 100 && !(T.up && T.worn && T.up.id === T.worn.id); i++) await new Promise(r => setTimeout(r, 100)); const L = T.faceNames().slice(n, n + k).map(([id, name]) => ({ id, name, n: n++, cat: 'face' })); return L; },
      pic(it, box) { box.append(skeleton('head')); thumbQ.push([() => T.facePic(it.id), box]); pumpThumbs(); }, pick: it => T.change({ face: T.worn && T.worn.face === it.id ? 'Neutral' : it.id }),
      on: it => !!T.worn && (T.worn.face || 'Neutral') === it.id, sub: it => it.id.startsWith('Ko') || it.id === 'KnockedOut' ? 'Knocked out' : 'Face' };
  }
  // a head of the other kind came on: other tabs, other faces
  function headOn() { const o = ctx.toon().worn; if (tab === 'head' && (o && o.id || null) !== (hd.of || null) && (hd.cat !== 'heads' || !o !== !hd.of)) { const g = $('#headGrid'), y = g.closest('.wb-pane').scrollTop; if (hd.cat === 'heads') { hd.of = o && o.id; chips($('#subtabs'), o ? HEAD_CATS.slice(1) : HEAD_CATS, hd.cat, v => { hd.cat = v; drawHead(); }, ''); } else drawHead(); void y; } }
  // faces: endless mixes of the studio's eyes, brows and mouths (face n is always the same mix), drawn the way the
  // studio composes them (compose() in the studio: brows, eyes in pairs, the mouth) on her skin colour
  function faceOf(n) { let s = (n * 2654435761 + 7) >>> 0; const r = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; const o = ctx.studioOpts(); return { eyes: Math.floor(r() * o.eyes.length), brows: Math.floor(r() * o.brows.length), mouth: Math.floor(r() * o.mouths.length) }; }
  function faceSource() {
    let n = 0;
    return { async next(k) { if (!ctx.studioOpts()) throw new Error('The face is still loading'); const L = []; for (let i = 0; i < k; i++, n++) L.push(Object.assign({ name: 'Face ' + (n + 1), n, cat: 'face' }, faceOf(n))); return L; },
      pic(it, box) { const u = drawFace(it); if (u) show(box, u); else box.append(skeleton('head')); },
      pick: it => { const g = ctx.studioGet(), on = g && g.eyes === it.eyes && g.brows === it.brows && g.mouth === it.mouth, b = before.face;
        if (on && b) { delete before.face; ctx.studioSet(b); } else { if (g) before.face = { eyes: g.eyes, brows: g.brows, mouth: g.mouth }; ctx.studioSet({ eyes: it.eyes, brows: it.brows, mouth: it.mouth }); } },
      on: it => { const g = ctx.studioGet(); return g && g.eyes === it.eyes && g.brows === it.brows && g.mouth === it.mouth; }, sub: () => 'Face' };
  }
  function drawFace(it) {
    const W = frame(), C = W && W.__creator, PT = C && C.PT; if (!PT || !PT.eye || !PT.eye.length) return null;
    const c = el('canvas', { width: 176, height: 176 }), x = c.getContext('2d'), g = ctx.studioGet() || {};
    x.fillStyle = '#ecebe7'; x.fillRect(0, 0, 176, 176);
    x.fillStyle = (W.document.querySelector('#skin') || {}).value || '#ffaa60';
    x.beginPath(); x.roundRect(14, 14, 148, 148, 34); x.fill();
    x.save(); x.translate(88, 92); x.scale(0.42, 0.42); x.translate(-300, -250);   // the studio's face canvas is 600 wide, the face at its middle
    const FB = { brow: { y: 58, gap: 80, d: 176, pair: 1 }, eye: { y: 106, gap: 78, d: 184, pair: 1 }, mouth: { y: 192, d: 200 } };   // compose()'s layout
    const tint = el('canvas', { width: 160, height: 160 }), tx = tint.getContext('2d');
    for (const [part, idx] of [['mouth', it.mouth], ['eye', it.eyes], ['brow', it.brows]]) {
      const T = PT[part][idx], B = FB[part]; if (!T) continue; let src = T.c, sx = T.sx, sy = T.sy;
      if (part === 'brow') { tx.globalCompositeOperation = 'source-over'; tx.clearRect(0, 0, 160, 160); tx.drawImage(T.c, T.sx, T.sy, 160, 160, 0, 0, 160, 160); tx.globalCompositeOperation = 'source-in'; tx.fillStyle = (C.FACE.brow && C.FACE.brow.color) || '#2a1d18'; tx.fillRect(0, 0, 160, 160); src = tint; sx = sy = 0; }
      const one = (cx, flip) => { x.save(); x.translate(cx, B.y + 122); x.scale(flip ? -1 : 1, 1); x.drawImage(src, sx, sy, 160, 160, -B.d / 2, -B.d / 2, B.d, B.d); x.restore(); };
      if (!B.pair) one(300, false); else { one(300 + B.gap, false); one(300 - B.gap, true); }
    }
    x.restore(); return c.toDataURL('image/webp', 0.85);
  }

  // ---------- Accessories ----------
  const ACC_CATS = [['all', 'All'], ['hats', 'Hats'], ['head', 'Head'], ['face', 'Face'], ['neck', 'Neck'], ['front', 'Front'], ['back', 'Back'], ['wrists', 'Wrists'], ['waist', 'Waist'], ['ankles', 'Ankles']];
  const kindsOf = (id, l) => ctx.gear().has(id) && ctx.gear().kinds(id) ? ctx.gear().kinds(id).map(([k, n]) => [id + ':' + k, n]) : [[id, l]];   // a new accessory's kinds, each with its own button
  const ACC_SUB = { hats: ctx.hats().kinds, head: [['sound', 'Headphones'], ...kindsOf('earrings', 'Earrings')], face: ctx.gear().kinds('eyewear').map(([k, l]) => ['eyewear:' + k, l]), neck: kindsOf('necklaces', 'Necklaces'), front: kindsOf('purses', 'Bags'), waist: [['belts', 'Belts'], ['keychains', 'Keychains']], ankles: [['anklets', 'Anklets']], wrists: [], back: kindsOf('back', 'Swords') };
  for (const c of Object.keys(ACC_SUB)) if (c !== 'hats') ACC_SUB[c] = ACC_SUB[c].filter(x => !ctx.gear().added(c).some(y => y[0].split(':')[0] === x[0])).concat(ctx.gear().added(c));   /* a new kind takes the old one's place */ else ACC_SUB.hats = [...ctx.gear().added('hats'), ...ACC_SUB.hats];
  const MADE = new Set(['belts', 'keychains', 'anklets']);
  const ac = { cat: 'all', sub: null, col: null };
  const srcOf = (id, f) => ctx.gear().has(id.split(':')[0]) ? gearSource(id.split(':')[0], { ...f, kind: id.split(':')[1] || null }) : id === 'hats' ? hatSource(f) : MADE.has(id) ? madeSource(id, f) : accSource(id, f);
  function drawAccessories() {
    refreshSwatches();
    freshBtn(false);
    chips($('#subtabs'), ACC_CATS, ac.cat, v => { ac.cat = v; ac.sub = null; drawAccessories(); }, '');
    $('#filterBtn').hidden = false;
    const subs = ACC_SUB[ac.cat];
    $('#kindRow').hidden = !subs || subs.length < 2;
    if (subs && subs.length > 1) chips($('#kindRow'), [[null, 'All'], ...subs], ac.sub, v => { ac.sub = v; drawAccGrid(); });
    $('#ankSideRow').hidden = ac.cat !== 'ankles' || ctx.gear().has('anklets');   // the new ones have it on their card
    if (ac.cat === 'ankles' && !ctx.gear().has('anklets')) { const host = $('#ankSideRow'); host.textContent = '';
      const row = el('div', { class: 'wb-chips' }); host.append(row);
      chips(row, [['L', 'Left ankle'], ['both', 'Both ankles'], ['R', 'Right ankle']], clothes.anklets.side(), v => clothes.anklets.side(v)); }
    colourRow($('#colourRow'), ac.col, v => { ac.col = v; drawAccGrid(); });
    drawAccGrid(); drawWearing();
  }
  function drawAccGrid() {
    const g = $('#accGrid'); grids.add(g);
    const ids = ac.sub ? [ac.sub] : ac.cat === 'all' ? ['hats', 'eyewear', 'sound', 'earrings', 'necklaces', 'purses', ...['belts', 'keychains', 'anklets'].filter(k => !ctx.gear().has(k)), ...ctx.gear().added().map(x => x[0])] : ACC_SUB[ac.cat].map(x => x[0]);
    const f = { col: ac.col };
    if (ac.cat === 'hats') { const more = ctx.gear().added('hats').map(x => x[0]); if (!ac.sub && more.length) return grid(g, mixed([...more.map(id => srcOf(id, f)), hatSource(f)])); if (!more.includes(ac.sub)) return grid(g, hatSource({ kind: ac.sub, col: ac.col })); }
    grid(g, ids.length === 1 ? srcOf(ids[0], f) : mixed(ids.map(id => srcOf(id, f))));
  }
  // what she has on: one chip each, with a cross to take it off
  // ---------- What she has on: a small picture of each thing, with a cross at its corner (the only way to take it off,
  // and it asks first). Clothing rows show her clothes, accessory rows her accessories, All both ----------
  const ACC_FRAME = { eyewear: 'head', earrings: 'head', sound: 'head', necklaces: 'top', purses: 'full', back: 'full' };
  function wornList() {
    const W = frame(), worn = W && W.GrugAcc ? W.GrugAcc.worn() : {}, d = clothes.design, ank = clothes.anklets.get(), st = ctx.state ? ctx.state() : {}, out = [];
    const madeTop = d && st.shirt && clothes.isMine && clothes.isMine('top');
    if (st.shirt && !st.braOnly) out.push({ grp: 'cloth', label: roxy.nameOf('shirt') || 'Top', name: 'top', kind: 'top', off: () => roxy.nameOf('shirt') ? clothes.bare('top') : clothes.takeOff('top'), key: 'top' + (roxy.nameOf('shirt') || '') });
    for (const w of roxy.worn()) out.push({ grp: 'cloth', label: w.name, name: w.name, kind: w.kind, off: async () => { await w.off(); }, key: w.key });
    if (st.pants && !(st.briefsOnly && d && d.bottom.kind === 'none')) { const dress = d && d.bottom && d.bottom.kind === 'dress'; out.push({ grp: 'cloth', label: roxy.nameOf('pants') || (dress ? 'Dress' : d && d.bottom && d.bottom.kind === 'skirt' ? 'Skirt' : d && d.bottom && d.bottom.kind === 'shorts' ? 'Shorts' : 'Pants'), name: 'bottom', kind: dress ? 'dress' : 'legs', off: () => roxy.nameOf('pants') ? clothes.bare('bottom') : clothes.takeOff('bottom'), key: 'bottom' + (roxy.nameOf('pants') || '') }); }
    const underShows = d && !d.underOff && clothes.isMine && ((st.braOnly && clothes.isMine('top') && !roxy.worn().some(w => w.slot === 'top')) || (st.briefsOnly && clothes.isMine('bottom') && !roxy.worn().some(w => w.slot === 'bottom')));
    if (underShows) out.push({ grp: 'cloth', label: 'Underwear', name: 'underwear', kind: st.braOnly ? 'top' : 'legs', off: () => clothes.takeOff('under'), key: 'under' });
    if (st.footwear && st.footwear !== 'none') out.push({ grp: 'cloth', label: st.footwear[0].toUpperCase() + st.footwear.slice(1), name: 'shoes', kind: 'feet', off: () => clothes.takeOff('shoes'), key: 'shoes' });
    for (const [k, v] of Object.entries(worn)) if (v && v.name && k !== 'hair' && !ctx.hats().covers(k)) out.push({ grp: 'acc', label: v.name, name: v.name, kind: ACC_FRAME[k] || 'full', off: async () => { await studioAcc().remove(k); rebuild(); }, key: 'acc:' + k + ':' + v.name + ':' + ctx.gear().rev });
    for (const [k, d] of Object.entries(ctx.gear().worn)) if (!ctx.hats().covers(k)) out.push({ grp: 'acc', label: d.name, name: d.name, gear: k, kind: { necklaces: 'top', purses: 'full', back: 'full' }[k] || ctx.gear().frame(k), off: () => ctx.gear().takeOff(k), key: 'gear:' + JSON.stringify(d) + ctx.gear().rev });
    const hat = ctx.hats().design; if (hat) out.push({ grp: 'acc', label: hat.name || 'Hat', name: 'hat', gear: hat.helm ? 'helmet' : null, kind: hat.helm ? 'crown' : 'head', off: () => ctx.hats().takeOff(), key: 'hat:' + hat.type + hat.seed });
    if (d && d.belt && d.belt.on && st.pants) out.push({ grp: 'acc', label: 'Belt', name: 'belt', kind: 'waist', off: () => clothes.takeOff('belt'), key: 'belt' });
    if (d && d.charm && d.charm.on && st.pants) out.push({ grp: 'acc', label: 'Keychain', name: 'keychain', kind: 'waist', off: () => clothes.takeOff('charm'), key: 'charm' });
    if (ank.L.length || ank.R.length) out.push({ grp: 'acc', label: 'Anklets', name: 'anklets', kind: 'ankles', off: () => clothes.takeOff('anklets'), key: 'anklets' });
    return out;
  }
  const wornPics = new Map();
  function wornPic(it) {   // her as she is now, framed on that part; made again when what she wears changes
    const sig = his() + it.key + '|' + JSON.stringify(clothes.design || null).length + '|' + (ctx.state ? ctx.state().footwear : '') + '|' + JSON.stringify(clothes.anklets.get()) + roxy.worn().map(w => w.key).join();
    if (!wornPics.has(sig)) { let u = null; try { u = ctx.shootNow && ctx.shootNow(it.kind); } catch (e) {} if (u) wornPics.set(sig, u); if (wornPics.size > 60) wornPics.delete(wornPics.keys().next().value); }
    return wornPics.get(sig);
  }
  let wornTimer = 0;
  function drawWearing() { clearTimeout(wornTimer); wornTimer = setTimeout(() => ctx.him && ctx.him.busy() ? drawWearing() : drawWearingNow(), 350); }   // after things settle
  function drawWearingNow() {
    const all = wornList(); if (window.__wipWorn && window.__wipWorn(all)) return;      // ui.js shows them
    for (const [id, grp] of [['wornAll', null], ['wornCloth', 'cloth'], ['accWearing', 'acc'], ['accWearing2', 'acc']]) {
      const host = $('#' + id); if (!host) continue; host.textContent = '';
      const list = grp ? all.filter(x => x.grp === grp) : all;
      host.append(el('span', { class: 'wb-worn-title', textContent: his() ? 'What he has on' : 'What she has on' }));
      if (!list.length) { host.append(el('span', { class: 'wb-none-worn', textContent: 'Nothing yet: tap something below to try it on' })); continue; }
      const row = el('div', { class: 'wb-worn-list' }); host.append(row);
      for (const it of list) {
        const pic = el('div', { class: 'wb-worn-pic' }), x = el('button', { class: 'wb-worn-x', title: 'Take it off', 'aria-label': 'Take off ' + it.label, innerHTML: '<i data-g-icon="cross"></i>' });
        const u = wornPic(it); if (u) { const im = new Image(); im.alt = ''; im.src = u; pic.append(im); } else pic.append(skeleton(it.kind));
        x.onclick = async e => { e.stopPropagation(); if (!(await ask(`Do you really want to take off the ${it.label.toLowerCase()}?`))) return;
          try { await it.off(); } catch (er) { console.warn(er); } setTimeout(refreshAll, 300); };
        if (it.gear && ctx.gear().open) { pic.style.cursor = 'pointer'; pic.onclick = () => { const b = document.querySelector('.wb-tabs [data-tab=extras]'), m = document.querySelector('#modeSeg [data-mode=custom]'); if (tab !== 'extras' && b) b.click(); if (document.body.dataset.mode !== 'custom' && m) m.click(); setTimeout(() => ctx.gear().open(it.gear), 60); }; }   // a tap on it opens its card in Fine-tune
        row.append(el('div', { class: 'wb-worn-card', title: it.label }, pic, x, el('span', { textContent: it.label })));
        if (it.gear === 'helmet' && pic.onclick) { const go = pic.onclick; pic.onclick = () => { go(); setTimeout(() => ctx.hats().helms.open(), 60); }; }   // a helmet's own card
      }
    }
    if (window.GRUG && GRUG.hydrate) document.querySelectorAll('.wb-worn-row').forEach(h => GRUG.hydrate(h));
  }
  // a small question in the middle of the screen: Yes / No (Escape or a tap outside is No)
  function ask(text, yes = 'Yes', no = 'No') {
    return new Promise(res => {
      const box = el('div', { class: 'wb-ask', role: 'dialog', 'aria-modal': 'true' }), card = el('div', { class: 'wb-ask-card' }, el('p', { textContent: text }));
      const y = el('button', { class: 'g-btn g-btn--primary', textContent: yes }), n = el('button', { class: 'g-btn g-btn--outline', textContent: no });
      card.append(el('div', { class: 'wb-ask-btns' }, n, y)); box.append(card); document.body.append(box); requestAnimationFrame(() => box.classList.add('is-on')); y.focus();
      const done = v => { box.classList.remove('is-on'); setTimeout(() => box.remove(), 200); removeEventListener('keydown', key, true); res(v); };
      const key = e => { if (e.key === 'Escape') { e.preventDefault(); done(false); } };
      addEventListener('keydown', key, true); y.onclick = () => done(true); n.onclick = () => done(false); box.onclick = e => { if (e.target === box) done(false); };
    });
  }
  // Start fresh (Character, Body): everything off, back to her underwear
  { const b = $('#startFresh'); if (b) b.onclick = async () => {
      if (!(await ask('Take off all ' + (his() ? 'his' : 'her') + ' clothes and accessories and start fresh?', 'Yes, start fresh', 'No'))) return;
      await roxy.clear();
      for (const k of ['anklets', 'belt', 'shoes', 'bottom', 'top']) try { clothes.takeOff(k); } catch (e) {}
      try { const A = studioAcc(); if (A && A.clear) { await A.clear(); rebuild(); } ctx.hats().takeOff(); ctx.gear().takeOff(); } catch (e) {}
      setTimeout(refreshAll, 400); }; }

  // ---------- Body: one tab, a few groups ----------
  const BODY = [['skin', 'Skin'], ['shape', 'Shape'], ['legs', 'Legs and feet'], ['nails', 'Nails and toes']];
  let bodyCur = 'skin';
  function drawBody(cur = bodyCur) {
    bodyCur = cur; chips($('#subtabs'), BODY, cur, v => drawBody(v), '');
    document.querySelectorAll('[data-body]').forEach(g => { g.hidden = g.dataset.body !== cur; });
  }

  // body types: one tap sets the shape sliders (they stay under "Fine tune")
  const BODY_TYPES = [['petite', 'Petite', { Hips: -100, Waist: 60, Bust: -25, Belly: -26, Thigh: -60, Calf: -55 }], ['average', 'Average', { Hips: -52, Waist: 47, Bust: 7, Belly: -26, Thigh: -35, Calf: -39 }],
    ['curvy', 'Curvy', { Hips: 0, Waist: 55, Bust: 30, Belly: -26, Thigh: -10, Calf: -25 }], ['extra', 'Extra curvy', { Hips: 60, Waist: 40, Bust: 60, Belly: -10, Thigh: 30, Calf: -5 }]];
  const LEG_TYPES = [['small', 'Small feet', { FootSize: 50, FootLength: 90 }], ['medium', 'Medium feet', { FootSize: 100, FootLength: 145 }], ['big', 'Big feet', { FootSize: 150, FootLength: 200 }]];
  function presets(host, list) { host.textContent = ''; const row = el('div', { class: 'wb-choices' }); host.append(row);
    for (const [, label, vals] of list) { const b = el('button', { class: 'wb-choice', textContent: label }); b.onclick = () => { if (typeof vals === 'function') vals(); else for (const [k, v] of Object.entries(vals)) setSlider(k, v); row.querySelectorAll('.wb-choice').forEach(x => x.classList.toggle('is-on', x === b)); }; row.append(b); } }
  presets($('#bodyPresets'), BODY_TYPES); if (ctx.him) ctx.him.shapeUI(presets); presets($('#legPresets'), LEG_TYPES);

  // ---------- Animations: a card for each, with her in its key pose ----------
  const KEY_P = { idle: 0.25, walk: 0.25, jog: 0.3, run: 0.04, jump: 0.45, wave: 0.3, slap: 0.42, kick: 0.36, death: 1 };
  function drawAnims() {
    const host = $('#animGrid'); if (!host) return; host.textContent = ''; grids.add(host);
    const C = ctx.clips(), cards = [];
    for (const [id, c] of [['none', null], ...Object.entries(C).filter(([, c]) => !c.hidden && (!c.sword || (ctx.swordHeld && ctx.swordHeld())))]) {
      const pic = el('div', { class: 'wb-pic' }), label = id === 'none' ? 'Still' : (c.label || id[0].toUpperCase() + id.slice(1));
      const b = el('button', { class: 'wb-card' }, pic, el('span', { class: 'wb-name', textContent: label }), el('span', { class: 'wb-sub', textContent: !c ? 'Stand still' : c.loop ? 'Loops' : 'Once' }));
      pic.append(skeleton('full'));
      b.onclick = () => { ctx.pickClip(id); mark(); }; host.append(b); cards.push([b, id]);
      animQ.push([id, c ? (c.key ?? KEY_P[id] ?? 0.3) : 0, pic]);
    }
    const mark = () => cards.forEach(([b, id]) => b.classList.toggle('is-on', ctx.currentClip() === id)); host._mark = mark; mark();
    pumpAnims();
  }
  const animQ = [], animCache = new Map(); let animBusy = false;
  function pumpAnims() {
    if (!ready()) return;
    if (animBusy || !animQ.length) return; animBusy = true;
    if ($('#status').textContent && (pumpAnims.n = (pumpAnims.n || 0) + 1) < 20) { setTimeout(() => { animBusy = false; pumpAnims(); }, 400); return; }   // wait a little while her head is being rebuilt
    setTimeout(() => { const [id, p, box] = animQ.shift(); const at = his() + id; let u = animCache.get(at);
      const done = v => { if (v) { animCache.set(at, v); show(box, v); } animBusy = false; pumpAnims(); };
      if (u) done(u); else if (!box.isConnected) done(null); else (ctx.schedule || (f => Promise.resolve(f())))(() => ctx.shootPose(id === 'none' ? 'idle' : id, p)).then(done); }, 60);
  }

  // ---------- Randomize ----------
  const seed = () => (Math.random() * 2 ** 31) | 0, rnd = a => a[Math.floor(Math.random() * a.length)];
  const BODY_KEYS = ['Hips', 'Waist', 'Bust', 'Belly', 'Thigh', 'Calf', 'Ankle'];
  function randomBody() {
    if (his()) return ctx.him.randomBody();
    const S = sliders();
    for (const k of BODY_KEYS) { const r = S[k]; if (!r) continue; const lo = +r.min, hi = +r.max, a = lo + (hi - lo) * 0.2, b = hi - (hi - lo) * 0.2; setSlider(k, Math.round(a + Math.random() * (b - a))); }
  }
  function randomSkin() { const bs = [...document.querySelectorAll('#swatches button')].slice(0, 11); if (bs.length) rnd(bs).click(); }
  function randomHead() { if (his()) return ctx.him.randomHead(); const b = $('#randomHead'); if (b) b.click(); }
  const pickRandom = async (cat) => { const L = (await cc.find(cat, Math.floor(Math.random() * 5000), his() ? 8 : 1, {})).items, it = (his() && cat !== 'dresses' && Math.random() < 0.95 && L.find(i => !/skirt|dress|bell|crop/.test(i.kind))) || L[0]; if (it) await cc.wear(it); };
  const oneOf = k => async () => { await ctx.gear().wear(ctx.gear().roll(k, null)); };
  async function randomAnklets() { clothes.anklets.clear('both'); if (ctx.gear().has('anklets')) return oneOf('anklets')(); const keep = clothes.anklets.side();
    for (const s of ['L', 'R']) { const k = Math.floor(Math.random() * 3); clothes.anklets.side(s); for (let i = 0; i < k; i++) await pickRandom('anklets'); }
    clothes.anklets.side(keep); }
  const ACTIONS = {
    outfit: async () => { await clothes.surprise(seed()); if (Math.random() < 0.6) await roxy.randomOutfit(); },
    character: async () => { randomSkin(); randomBody(); randomHead(); },
    all: async () => { await ACTIONS.character(); await ACTIONS.outfit(); },
    top: () => Math.random() < 0.6 ? roxy.randomPart('tops') : pickRandom('tops'), bottom: () => Math.random() < 0.6 ? roxy.randomPart('bottoms') : pickRandom('bottoms'), dress: () => pickRandom('dresses'), shoes: () => pickRandom('shoes'),
    extras: async () => { ctx.hats().takeOff(); if (Math.random() < 0.5) await ctx.hats().random(); await clothes.surpriseExtras(seed()); }, hat: () => ctx.hats().random(), anklets: randomAnklets, belts: oneOf('belts'), wrists: oneOf('wrists'), keychains: oneOf('keychains'), skin: randomSkin, body: randomBody, head: randomHead,
  };
  function drawRandom() {
    const big = $('#randBig'), parts = $('#randParts'); big.textContent = ''; parts.textContent = '';
    const go = (k, b) => async () => { b.classList.add('is-busy'); try { await ACTIONS[k](); } catch (e) { console.warn(e); toast('That did not work this time: try again'); } b.classList.remove('is-busy'); setTimeout(refreshAll, 400); };
    for (const [k, label, sub] of [['outfit', 'Outfit', 'Clothes, shoes and accessories'], ['character', 'Character', 'Skin, body, head, face and hair'], ['all', 'Everything', 'All of it at once']]) {
      const b = el('button', { class: 'wb-rand' + (k === 'all' ? ' is-main' : '') }, el('b', { textContent: label }), el('span', { textContent: sub })); b.onclick = go(k, b); big.append(b); }
    for (const [k, label] of [['top', 'Top'], ['bottom', 'Bottom'], ['dress', 'Dress'], ['shoes', 'Shoes'], ['hat', 'Hat'], ['extras', 'Accessories'], ...(ctx.gear().has('belts') ? [['belts', 'Belt'], ['keychains', 'Keychain'], ['wrists', 'Bracelet']] : []), ['anklets', 'Anklets'], ['skin', 'Skin'], ['body', 'Body shape'], ['head', 'Head, face and hair']]) {
      const b = el('button', { class: 'wb-chip', textContent: label }); b.onclick = go(k, b); parts.append(b); }
  }

  // the tab decides what the grey bar holds; Catalog / Customize decides which half of a tab shows
  window.__wipKit = { al, cl, ac, hd, grid, grids, mixed, srcOf, madeSource, roxySource, hairSource, faceSource, drawFace, drawAllGrid, drawClothGrid, drawAccGrid, refreshAll, wornList, wornPic, drawWearing, ask, ACTIONS, CLOTH_CATS, ACC_CATS, ACC_SUB, clothKinds: c => c === 'roxy' ? roxy.kinds() : cc.kinds[c], swatches: () => SWATCH, body: c => drawBody(c), tab: () => tab, sewing, ICON_OF };      // for ui.js
  let tab = 'all';
  function onTab(t) {
    tab = t; settle(380); $('#filterBtn').hidden = true; $('#filters').hidden = true; $('#filterBtn').classList.remove('is-on'); $('#subtabs').textContent = '';
    const both = !!document.querySelector(`.wb-pane[data-pane="${t}"].wb-both`);
    $('#modeSeg').style.visibility = both ? 'hidden' : '';
    const shop = document.body.dataset.mode === 'shop'; $('#subtabs').style.visibility = shop || both ? '' : 'hidden'; $('#filterBtn').style.visibility = shop ? '' : 'hidden';
    if (t === 'all') drawAll();
    else if (t === 'head') drawHead();
    else if (t === 'clothes') drawClothing();
    else if (t === 'extras') drawAccessories();
    else if (t === 'body') drawBody();
    else if (t === 'anim') drawAnims();
    else if (t === 'random') drawRandom();
    document.querySelector('.wb-subbar').hidden = !$('#subtabs').childElementCount && $('#filterBtn').hidden;
    refreshAll();
  }
  document.body.dataset.mode = 'shop';
  document.querySelectorAll('#modeSeg button').forEach(b => b.onclick = () => {
    document.querySelectorAll('#modeSeg button').forEach(x => x.classList.toggle('is-on', x === b)); document.body.dataset.mode = b.dataset.mode; drawWearing();
    const sub = document.body.dataset.mode === 'shop'; $('#subtabs').style.visibility = sub || tab === 'body' ? '' : 'hidden'; $('#filterBtn').style.visibility = sub ? '' : 'hidden'; if (!sub) $('#filters').hidden = true;
  });
  $('#filterBtn').onclick = () => { const f = $('#filters'); f.hidden = !f.hidden; $('#filterBtn').classList.toggle('is-on', !f.hidden); };
  // the other body is up: its own grey stand-ins and pictures
  const blanks = {}; let blankOf = '';
  function swapped() { blanks[blankOf] = { ...BLANK }; blankOf = his(); if (blanks[blankOf]) { Object.assign(BLANK, blanks[blankOf]); document.querySelectorAll('img.wb-skel[data-kind]').forEach(im => { if (BLANK[im.dataset.kind]) im.src = BLANK[im.dataset.kind]; }); } else setTimeout(makeBlanks, 300);
    onTab(tab); refreshAll(); drawWearing(); }
  return { onTab, headOn, refreshAll, drawWearing, drawAccessories, drawClothing, swapped, hold: on => settle(on ? 20000 : 150) };
}
