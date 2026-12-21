/* The new body's catalogue (Clothing and Accessories tabs) and its Randomize tab, laid out like a game's avatar shop:
   categories, then the kinds in a category, then colours; an endless grid of pictured tiles (more load as you scroll);
   what she wears marked in lime and listed at the top of Accessories with a cross to take it off.

   Nothing is listed here. Made clothes, shoes, belts, keychains and anklets come from clothes.js (clothes.catalog: tile n
   of a category is always the same piece, drawn as a flat picture); the studio's accessories (glasses, headphones,
   earrings, necklaces, bags, swords) from the studio's own Clothing layer through the hidden frame (GrugAcc.catalog:
   its pieces, names, colour swatches and pictures). The Roblox shirt and pants templates are the Templates category. */

export function makeCatalog(ctx) {
  const { el, $, clothes, toast, getFrame, rebuild, setSlider, sliders, shootBatch } = ctx;
  const PAGE = 18;
  const cc = clothes.catalog;
  const frame = () => getFrame();
  const accApi = () => { const W = frame(); return W && W.GrugAcc && W.GrugAcc.catalog ? W.GrugAcc.catalog : null; };
  const studioAcc = () => { const W = frame(); return W && W.GrugStudio && W.GrugStudio.accessories; };
  let SWATCH = [['red', 'Red', '#e0413a'], ['orange', 'Orange', '#f2801f'], ['yellow', 'Yellow', '#f5d21f'], ['green', 'Green', '#3aa856'], ['blue', 'Blue', '#2b62d9'], ['purple', 'Purple', '#7d3fc4'], ['pink', 'Pink', '#ff6fb0'], ['black', 'Black', '#16161a'], ['white', 'White', '#ffffff']];
  const refreshSwatches = () => { const A = accApi(); if (A && A.swatches) SWATCH = A.swatches(); };   // the studio's own list, when it's there

  // ---------- chips: one row of choices, one picked ----------
  function chips(host, items, cur, onPick) {
    host.textContent = '';
    const bs = items.map(([v, l]) => { const b = el('button', { class: 'wb-chip' + (v === cur ? ' is-on' : ''), textContent: l }); b.onclick = () => { bs.forEach(x => x.classList.toggle('is-on', x === b)); onPick(v); }; host.append(b); return b; });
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
  function pumpThumbs() {
    if (thumbBusy || !thumbQ.length) return; thumbBusy = true;
    const [fn, box] = thumbQ.shift();
    if (!box.isConnected) { thumbBusy = false; return pumpThumbs(); }
    Promise.resolve(fn()).then(url => { if (url && box.isConnected && !box.firstChild) { const im = new Image(); im.alt = ''; im.src = url; box.append(im); } })
      .catch(() => {}).finally(() => { thumbBusy = false; setTimeout(pumpThumbs, 8); });
  }
  // made pieces are pictured on her: a few at a time, put on and shot off screen (shootBatch), tiles on screen first
  const shotQ = [], shotCache = new Map(); let shotBusy = false;
  const keyOf = it => it.cat + '|' + it.n;
  function pumpShots() {
    if (shotBusy) return;
    for (let i = shotQ.length - 1; i >= 0; i--) { const [it, box] = shotQ[i], u = shotCache.get(keyOf(it)); if (!box.isConnected) shotQ.splice(i, 1); else if (u) { shotQ.splice(i, 1); show(box, u); } }
    if (!shotQ.length) return;
    const pane = document.querySelector('.wb-pane.is-on'), pr = pane && pane.getBoundingClientRect();
    shotQ.sort((a, b) => onScreen(b[1], pr) - onScreen(a[1], pr));
    const batch = shotQ.splice(0, 4); shotBusy = true;
    setTimeout(() => {
      let urls = []; try { urls = shootBatch(batch.map(b => b[0])); } catch (e) { console.warn('pictures', e); }
      batch.forEach(([it, box], i) => { const u = urls[i]; if (u) { shotCache.set(keyOf(it), u); if (shotCache.size > 600) shotCache.delete(shotCache.keys().next().value); show(box, u); } else box.append(cc.thumb(it)); });
      shotBusy = false; setTimeout(pumpShots, 30);
    }, 16);
  }
  const onScreen = (box, pr) => { if (!pr) return 0; const r = box.getBoundingClientRect(); return r.bottom > pr.top - 200 && r.top < pr.bottom + 200 ? 1 : 0; };
  const show = (box, url) => { if (box.querySelector('img')) return; box.textContent = ''; const im = new Image(); im.alt = ''; im.src = url; box.append(im); };
  function grid(host, src) {
    host.textContent = ''; const token = {}; host._token = token;
    const sentinel = el('div', { class: 'wb-sentinel' }); host.append(sentinel);
    let busy = false, done = false; const cards = [];
    const mark = () => cards.forEach(([b, it]) => b.classList.toggle('is-on', !!src.on(it)));
    async function more() {
      if (busy || done || host._token !== token) return; busy = true;
      let items = []; try { items = await src.next(PAGE); } catch (e) { console.warn('catalogue', e); }
      if (host._token !== token) return;
      if (!items.length) { done = true; sentinel.textContent = cards.length ? '' : 'Nothing here yet'; }
      for (const it of items) {
        const pic = el('div', { class: 'wb-pic' }), b = el('button', { class: 'wb-card', title: it.name }, pic, el('span', { class: 'wb-name', textContent: it.name }));
        b.onclick = async () => { b.classList.add('is-busy'); try { await src.pick(it); } catch (e) { toast(String(e.message || e).slice(0, 100)); } b.classList.remove('is-busy'); refreshAll(); };
        host.insertBefore(b, sentinel); cards.push([b, it]); src.pic(it, pic);
      }
      mark(); busy = false;
      const pane = host.closest('.wb-pane'), r = sentinel.getBoundingClientRect(), pr = pane.getBoundingClientRect();
      if (!done && r.top < pr.bottom + 400) more();
    }
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) more(); }, { root: host.closest('.wb-pane'), rootMargin: '400px 0px' });
    io.observe(sentinel); host._mark = mark; host._io && host._io.disconnect(); host._io = io;
    more();
  }
  const grids = new Set();
  function refreshAll() { for (const g of grids) g._mark && g._mark(); drawWearing(); }

  // ---------- sources ----------
  // made pieces from clothes.js
  function madeSource(cat, f) {
    let n = 0;
    return { async next(k) { const r = await cc.find(cat, n, k, f); n = r.next; return r.items; },
      pic(it, box) { shotQ.push([it, box]); pumpShots(); }, pick: it => cc.wear(it), on: it => cc.isOn(it) };
  }
  // the studio's accessories
  function accSource(dept, f) {
    let n = 0;
    return { async next(k) { const A = accApi(); if (!A) throw new Error('The accessories are still loading'); const r = await A.find(dept, n, k, f); n = r.next; return r.items; },
      pic(it, box) { thumbQ.push([() => accApi().thumb(it.dept, it.n), box]); pumpThumbs(); },
      async pick(it) { const S = studioAcc(); const w = frame().GrugAcc.worn(); if (w[it.dept] && w[it.dept].name === it.name) await S.remove(it.dept); else await S.wear(it.dept, it.n); rebuild(); },
      on(it) { const W = frame(); const w = W && W.GrugAcc ? W.GrugAcc.worn() : {}; return w[it.dept] && w[it.dept].name === it.name; } };
  }
  // several sources taking turns
  function mixed(list) {
    return { async next(k) { const per = Math.max(2, Math.ceil(k / list.length)), got = await Promise.all(list.map(s => s.next(per))), out = [];
        for (let i = 0; i < per; i++) for (const g of got) if (g[i]) out.push(Object.assign(g[i], { _src: list[got.indexOf(g)] }));
        return out; },
      pic: (it, box) => it._src.pic(it, box), pick: it => it._src.pick(it), on: it => it._src.on(it) };
  }

  // ---------- Clothing ----------
  const CLOTH_CATS = [['all', 'All'], ['tops', 'Tops'], ['bottoms', 'Bottoms'], ['dresses', 'Dresses'], ['shoes', 'Shoes'], ['templates', 'Templates']];
  const cl = { cat: 'all', kind: null, col: null };
  function drawClothing() {
    chips($('#clothCats'), CLOTH_CATS, cl.cat, v => { cl.cat = v; cl.kind = null; drawClothing(); });
    const tpl = cl.cat === 'templates';
    $('#tplPane').hidden = !tpl; $('#clothGrid').hidden = tpl; $('#clothCols').hidden = tpl;
    const kinds = cc.kinds[cl.cat];
    $('#clothKinds').hidden = !kinds || tpl;
    if (kinds) chips($('#clothKinds'), [[null, 'All'], ...kinds], cl.kind, v => { cl.kind = v; drawClothGrid(); });
    if (!tpl) { colourRow($('#clothCols'), cl.col, v => { cl.col = v; drawClothGrid(); }); drawClothGrid(); }
  }
  function drawClothGrid() {
    const f = { kind: cl.kind, col: cl.col }, g = $('#clothGrid'); grids.add(g);
    grid(g, cl.cat === 'all' ? mixed(['tops', 'bottoms', 'dresses', 'shoes'].map(c => madeSource(c, { col: cl.col }))) : madeSource(cl.cat, f));
  }

  // ---------- Accessories ----------
  const ACC_CATS = [['all', 'All'], ['head', 'Head'], ['neck', 'Neck'], ['waist', 'Waist'], ['bags', 'Bags'], ['ankles', 'Ankles'], ['back', 'Back']];
  const ACC_SUB = { head: [['eyewear', 'Glasses'], ['sound', 'Headphones'], ['earrings', 'Earrings']], neck: [['necklaces', 'Necklaces']], waist: [['belts', 'Belts'], ['keychains', 'Keychains']], bags: [['purses', 'Bags']], ankles: [['anklets', 'Anklets']], back: [['back', 'Swords']] };
  const MADE = new Set(['belts', 'keychains', 'anklets']);
  const ac = { cat: 'all', sub: null, col: null };
  const srcOf = (id, f) => MADE.has(id) ? madeSource(id, f) : accSource(id, f);
  function drawAccessories() {
    refreshSwatches();
    chips($('#accCats'), ACC_CATS, ac.cat, v => { ac.cat = v; ac.sub = null; drawAccessories(); });
    const subs = ACC_SUB[ac.cat];
    $('#accSub').hidden = !subs || subs.length < 2;
    if (subs && subs.length > 1) chips($('#accSub'), [[null, 'All ' + ACC_CATS.find(c => c[0] === ac.cat)[1].toLowerCase()], ...subs], ac.sub, v => { ac.sub = v; drawAccGrid(); });
    $('#ankSideRow').hidden = ac.cat !== 'ankles';
    if (ac.cat === 'ankles') { const host = $('#ankSideRow'); host.textContent = '';
      host.append(el('span', { class: 'g-field-label', textContent: 'Put on' }));
      const row = el('div', { class: 'wb-chips' }); host.append(row);
      chips(row, [['L', 'Left ankle'], ['both', 'Both'], ['R', 'Right ankle']], clothes.anklets.side(), v => clothes.anklets.side(v)); }
    colourRow($('#accCols'), ac.col, v => { ac.col = v; drawAccGrid(); });
    drawAccGrid(); drawWearing();
  }
  function drawAccGrid() {
    const g = $('#accGrid'); grids.add(g);
    const ids = ac.sub ? [ac.sub] : ac.cat === 'all' ? ['eyewear', 'sound', 'earrings', 'necklaces', 'purses', 'belts', 'keychains', 'anklets'] : ACC_SUB[ac.cat].map(x => x[0]);
    const f = { col: ac.col };
    grid(g, ids.length === 1 ? srcOf(ids[0], f) : mixed(ids.map(id => srcOf(id, f))));
  }
  // what she has on: one chip each, with a cross to take it off
  function drawWearing() {
    const host = $('#accWearing'); if (!host) return; host.textContent = '';
    const W = frame(), worn = W && W.GrugAcc ? W.GrugAcc.worn() : {}, d = clothes.design, ank = clothes.anklets.get(), list = [];
    for (const [k, v] of Object.entries(worn)) if (v && v.name && k !== 'hair') list.push([v.name, async () => { await studioAcc().remove(k); rebuild(); }]);
    if (d && d.belt && d.belt.on) list.push(['Belt', () => { d.belt.on = false; d.charm.on = false; clothes.reapply(); }]);
    if (d && d.charm && d.charm.on) list.push(['Keychain', () => { d.charm.on = false; clothes.reapply(); }]);
    for (const s of ['L', 'R']) if (ank[s].length) list.push([`${ank[s].length} anklet${ank[s].length > 1 ? 's' : ''} (${s === 'L' ? 'left' : 'right'})`, () => clothes.anklets.clear(s)]);
    if (!list.length) { host.append(el('span', { class: 'wb-none-worn', textContent: 'Nothing on yet: pick from below' })); return; }
    for (const [name, off] of list) { const b = el('button', { class: 'wb-worn', title: 'Take it off' }, el('span', { textContent: name }), el('b', { textContent: '✕' }));
      b.onclick = async () => { try { await off(); } catch (e) {} setTimeout(refreshAll, 300); }; host.append(b); }
  }

  // ---------- Body: one tab, a few groups ----------
  const BODY = [['skin', 'Skin'], ['shape', 'Shape'], ['legs', 'Legs and feet'], ['nails', 'Nails and toes']];
  function drawBody(cur = 'skin') {
    chips($('#bodyCats'), BODY, cur, v => drawBody(v));
    document.querySelectorAll('[data-body]').forEach(g => { g.hidden = g.dataset.body !== cur; });
  }

  // ---------- Randomize ----------
  const seed = () => (Math.random() * 2 ** 31) | 0, rnd = a => a[Math.floor(Math.random() * a.length)];
  const BODY_KEYS = ['Hips', 'Waist', 'Bust', 'Belly', 'Thigh', 'Calf', 'Ankle'];
  function randomBody() {
    const S = sliders();
    for (const k of BODY_KEYS) { const r = S[k]; if (!r) continue; const lo = +r.min, hi = +r.max, a = lo + (hi - lo) * 0.2, b = hi - (hi - lo) * 0.2; setSlider(k, Math.round(a + Math.random() * (b - a))); }
  }
  function randomSkin() { const bs = [...document.querySelectorAll('#swatches button')].slice(0, 11); if (bs.length) rnd(bs).click(); }
  function randomHead() { const b = $('#randomHead'); if (b) b.click(); }
  const pickRandom = async (cat) => { const it = (await cc.find(cat, Math.floor(Math.random() * 5000), 1, {})).items[0]; if (it) await cc.wear(it); };
  async function randomAnklets() { clothes.anklets.clear('both'); const keep = clothes.anklets.side();
    for (const s of ['L', 'R']) { const k = Math.floor(Math.random() * 3); clothes.anklets.side(s); for (let i = 0; i < k; i++) await pickRandom('anklets'); }
    clothes.anklets.side(keep); }
  const ACTIONS = {
    outfit: async () => { await clothes.surprise(seed()); },
    character: async () => { randomSkin(); randomBody(); randomHead(); },
    all: async () => { await ACTIONS.character(); await ACTIONS.outfit(); },
    top: () => pickRandom('tops'), bottom: () => pickRandom('bottoms'), dress: () => pickRandom('dresses'), shoes: () => pickRandom('shoes'),
    extras: () => clothes.surpriseExtras(seed()), anklets: randomAnklets, skin: randomSkin, body: randomBody, head: randomHead,
  };
  function drawRandom() {
    const big = $('#randBig'), parts = $('#randParts'); big.textContent = ''; parts.textContent = '';
    const go = (k, b) => async () => { b.classList.add('is-busy'); try { await ACTIONS[k](); } catch (e) { console.warn(e); toast('That did not work this time: try again'); } b.classList.remove('is-busy'); setTimeout(refreshAll, 400); };
    for (const [k, label, sub] of [['outfit', 'Outfit', 'Clothes, shoes and accessories'], ['character', 'Character', 'Skin, body, head, face and hair'], ['all', 'Everything', 'All of it at once']]) {
      const b = el('button', { class: 'wb-rand' + (k === 'all' ? ' is-main' : '') }, el('b', { textContent: label }), el('span', { textContent: sub })); b.onclick = go(k, b); big.append(b); }
    for (const [k, label] of [['top', 'Top'], ['bottom', 'Bottom'], ['dress', 'Dress'], ['shoes', 'Shoes'], ['extras', 'Accessories'], ['anklets', 'Anklets'], ['skin', 'Skin'], ['body', 'Body shape'], ['head', 'Head, face and hair']]) {
      const b = el('button', { class: 'wb-chip', textContent: label }); b.onclick = go(k, b); parts.append(b); }
  }

  // tabs open their grids the first time they are shown, and refresh what's marked each time
  let shown = new Set();
  function onTab(t) {
    if (t === 'clothes' && !shown.has(t)) { shown.add(t); drawClothing(); }
    else if (t === 'extras' && !shown.has(t)) { shown.add(t); drawAccessories(); }
    refreshAll();
  }
  drawBody(); drawRandom();
  return { onTab, refreshAll, drawAccessories, drawClothing };
}
