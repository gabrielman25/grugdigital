/* The Styles tab of the VTuber / OC Maker (/character/vtuber/). Read character/vtuber/README.md.

   Catalog: the four styles (Goth, Catgirl, Demon, Maid) as big cards; under them a chip for the style's Looks and one for
   each kind of piece it offers. Looks are whole outfits (made clothes, shoes and pieces) in one tap. A kind's grid is
   endless: the style's named pieces first, then piece n made from a seed in the style's shapes and colours
   (character/styles/pieces.js random(), recipes in styles.json "catalog"), so card n is always the same piece.
   Every card's picture is her wearing it, shot off screen by the editor's own camera (wip.js shoot(), the way the
   Clothing and Accessories cards are made), queued so she stays smooth.
   Fine-tune selection: each piece she wears, with its shape, three colours, pattern and pattern tile, its own sliders
   and Fit; changes are drawn as you go.

   The clothes are made-clothes designs handed to the new body's own clothes (character/wip/clothes.js, importDesign), so
   they paint, fit, animate and export like any other outfit. The pieces are saved in the character's JSON under "oc"
   (window.__wipLayers), and taken off by Start fresh. */
import { makePieces, random, full, nameOf, hashOf, KINDS, SHAPES, PATS, PAT_TILES, PARAMS, FIT } from '/character/styles/pieces.js';
import { paintRange } from '/character/wip/feel.js';

const sleep = ms => new Promise(r => setTimeout(r, ms));
const el = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) { if (k === 'class') e.className = v; else if (k in e) e[k] = v; else e.setAttribute(k, v); } e.append(...kids.filter(x => x != null)); return e; };
const toast = (m, ms) => { try { window.GRUG && GRUG.toast ? GRUG.toast(m, ms || 2200) : console.log(m); } catch (e) {} };
const PAGE = 12;
// where the camera looks for each kind's card (wip.js shoot: a bone, an offset, a size in metres, the view's turn)
const FRAME = {
  ears: { at: 'head', dy: 0.42, size: 0.6, yaw: 0.5, pitch: 0.18 }, horns: { at: 'head', dy: 0.4, size: 0.62, yaw: 0.5, pitch: 0.18 },
  headband: { at: 'head', dy: 0.36, size: 0.58, yaw: 0.4, pitch: 0.22 }, bow: { at: 'head', dy: 0.34, size: 0.64, yaw: 0.9, pitch: 0.18 },
  clips: { at: 'head', dy: 0.28, size: 0.56, yaw: 1.2, pitch: 0.1 }, choker: { at: 'neck', dy: 0.025, dz: 0.03, size: 0.27, yaw: 0.3, pitch: 0.1 },
  tail: { at: 'hips', dy: -0.16, dz: -0.3, size: 1.25, yaw: 2.0, pitch: 0.15 }, wings: { at: 'chest', dy: 0.08, dz: -0.2, size: 1.25, yaw: 2.75, pitch: 0.12 },
  apron: { at: 'hips', dy: -0.18, size: 0.78, yaw: 0.3, pitch: 0.08 }
};

export async function startStyles() {
  while (!(window.__wip && window.__wip.clothes && window.__wip.clothes())) await sleep(100);
  while (!document.body.classList.contains('wb-ready')) await sleep(150);
  const Wp = window.__wip, C = () => Wp.clothes();
  const H = Object.assign({}, Wp, { skirt: () => { try { return C().skirtMesh(); } catch (e) { return null; } } });
  const DATA = await (await fetch('/character/styles/styles.json', { cache: 'no-cache' })).json();
  const STYLES = DATA.styles, PIECE = {};
  for (const st of STYLES) for (const p of st.pieces) PIECE[p.id] = full(Object.assign({}, p, { styleId: st.id }));

  const pieces = makePieces(H);
  await pieces.ready;
  const oc = window.__oc = { pieces, STYLES, PIECE, lastLook: null, wearLook: (L, st, quiet) => wearLook(L, st, quiet) };   // wearLook: for scripts (src/grugtuber/maker_samples.py)
  let last = performance.now();
  const loop = now => { const dt = Math.min(0.1, (now - last) / 1000); last = now; try { pieces.tick(dt); } catch (e) {} requestAnimationFrame(loop); };
  requestAnimationFrame(loop);

  // ---------- a look: made clothes, shoes and pieces ----------
  function designOf(L, st) {
    const P = st.colors;
    const top = Object.assign({ kind: 'tee', detail: 'plain', hem: false, cuffs: false, bell: 0.5, main: P.dom, acc: P.acc, trim: P.light, patCol: P.sec, metal: P.metal, pat: -1, patPx: 30 }, L.top);
    const bottom = Object.assign({ kind: 'skirt', detail: 'plain', waist: true, shape: 'aline', len: 0.4, flare: 0.5, fit: 0.3, legs: 'straight', legWidth: 0.5, legFrom: 0.5, legLoose: 0.2,
      main: P.sec, acc: P.acc, trim: P.light, patCol: P.dom, metal: P.metal, pat: -1, patPx: 30 }, L.bottom);
    // a dress is one piece: its skirt is drawn from the top (clothes.js buildSkirt), so the top wears the dress's colours
    if (bottom.kind === 'dress') for (const k of ['main', 'pat', 'patCol', 'patPx']) top[k] = bottom[k];
    return { kind: 'grug-made-clothes', version: 2, seed: hashOf(L.id), theme: 'mono', top, bottom, belt: { on: false, col: P.dark, metal: P.metal }, charm: { on: false, id: 'heart' },
      under: L.under || P.light, palette: Object.assign({ scheme: 'mono' }, P) };
  }
  let busy = false;
  async function wearLook(L, st, quiet) {
    if (busy) return; busy = true;
    try {
      await C().catalog.find('tops', 0, 1);           // the clothes' sources (patterns, themes) are loaded
      await C().importDesign(designOf(L, st));
      if (L.shoes) Wp.setShoes(L.shoes);
      // the studio's glasses and headphones come off: a style's own pieces sit on the head
      // the studio's glasses and headphones come off (a style's own pieces sit on the head), and the look's own go on:
      // "accessories" names them as the studio's catalogue does ({ eyewear: 'Retro Chunky Sunnies', earrings: … })
      try { const A = Wp.studio().accessories; if (A && A.clear) { await A.clear();
        for (const [k, name] of Object.entries(L.accessories || {})) { try { await A.wear(k, name); } catch (e) { console.warn('accessory', k, name, e.message); } }
        Wp.rebuild(); } } catch (e) {}
      pieces.clear(); for (const id of L.pieces || []) if (PIECE[id]) pieces.wear(PIECE[id]);
      oc.lastLook = L.name;
      if (!quiet) toast(L.name);
    } catch (e) { console.warn('look', e); toast('That look did not load: try again'); }
    busy = false; mark(); tune();
  }
  const bare = d => JSON.stringify(Object.assign({}, full(d), { name: 0, seed: 0, id: 0, styleId: 0, fit: 0 }));
  const same = (a, b) => !!(a && b) && bare(a) === bare(b);
  function togglePiece(d) { if (same(pieces.get(d.kind), d)) pieces.remove(d.kind); else pieces.wear(d); mark(); tune(); }

  // ---------- saved with the character (Export / Import), and taken off by Start fresh ----------
  window.__wipLayers = window.__wipLayers || {};
  window.__wipLayers.oc = {
    save: () => { const w = pieces.worn(); return w.length ? { v: 2, pieces: w } : null; },
    load: v => { pieces.clear(); for (const p of (v && v.pieces) || []) { const d = typeof p === 'string' ? PIECE[p] : full(Object.assign({}, PIECE[p.id] || {}, p)); if (d && d.kind) pieces.wear(d); } mark(); tune(); }
  };
  addEventListener('wip:fresh', () => { pieces.clear(); mark(); tune(); });

  // ---------- pictures: her wearing it, shot off screen through the editor's queue ----------
  const shots = new Map(); let gen = 0;
  function shotWith(o) {
    return Wp.schedule(async () => {
      if (o.gen != null && o.gen !== gen) return null;          // the grid changed before its turn came
      const snap = o.design ? C().snapshot() : null, shoes0 = o.shoes ? Wp.getShoes() : null, hid = [];
      try {
        if (o.design) await C().importDesign(o.design);
        if (o.shoes) Wp.setShoes(o.shoes);
        if (o.bare) { const head = Wp.headAnchor().children.find(x => x.name === 'Head'); if (head) head.traverse(x => { if (/Glasses|Headphones|Earrings/.test(x.name) && x.visible) { x.visible = false; hid.push(x); } }); }
        const undo = pieces.preview(o.pieces || [], !!o.keep);
        try { return Wp.shoot(o.frame); } finally { undo(); }
      } catch (e) { console.warn('shot', e); return null; }
      finally { hid.forEach(x => { x.visible = true; }); if (shoes0) Wp.setShoes(shoes0); if (snap) C().restore(snap); }
    });
  }
  function picFor(key, make, host) {
    const img = el('img', { alt: '' }); img.hidden = true; host.append(img);
    const show = u => { if (u) { img.src = u; img.hidden = false; } };
    const v = shots.get(key);
    if (typeof v === 'string') return show(v);
    if (v) return v.then(show);
    const p = make().then(u => { if (u) shots.set(key, u); else shots.delete(key); return u; }); shots.set(key, p); p.then(show);
  }
  const skirtLook = () => { const st = STYLES.find(s => s.id === 'maid'); return designOf(st.looks[0], st); };
  const pieceShot = (d, g) => shotWith({ gen: g, pieces: [d], frame: FRAME[d.kind], bare: true, design: d.kind === 'apron' && !H.skirt() ? skirtLook() : null });
  const lookShot = (L, st, g) => shotWith({ gen: g, design: designOf(L, st), shoes: L.shoes, pieces: (L.pieces || []).map(id => PIECE[id]).filter(Boolean), bare: true, frame: { at: 'hips', dy: 0.5, size: 1.75, yaw: 0.45, pitch: 0.08 } });

  // ---------- the catalogue ----------
  const host = document.getElementById('ocStyles'), tuneHost = document.getElementById('ocTune');
  let cur = 'catgirl'; try { cur = localStorage.getItem('grug.vtuber.style') || cur; } catch (e) {} if (!STYLES.some(s => s.id === cur)) cur = 'catgirl';
  let sec = 'looks', shown = 0, grid = null, sentinel = null, io = null;
  const styleOf = () => STYLES.find(s => s.id === cur);
  function itemOf(st, kind, n) {   // the style's named pieces of this kind first, then the endless made ones
    const named = st.pieces.filter(p => p.kind === kind).map(p => PIECE[p.id]);
    return n < named.length ? named[n] : random(kind, hashOf(st.id + '|' + kind + '|' + (n - named.length)), { shapes: st.catalog.shapes[kind], colors: st.catalog.colors, pats: st.catalog.pats });
  }
  function subtabs() {
    if (document.body.dataset.tab !== 'styles') return;
    const st = styleOf(), bar = document.getElementById('subtabs'); bar.textContent = '';
    for (const [v, l] of [['looks', 'Looks']].concat(st.catalog.kinds.map(k => [k, KINDS[k]]))) {
      const b = el('button', { class: v === sec ? 'is-on' : '', textContent: l }); b.onclick = () => { sec = v; subtabs(); drawGrid(); }; bar.append(b); }
    const sb = document.querySelector('.wb-subbar'); if (sb) sb.hidden = false;
  }
  function draw() {
    host.textContent = '';
    const row = el('div', { class: 'oc-styles' });
    for (const s of STYLES) {
      const b = el('button', { class: 'oc-style' + (s.id === cur ? ' is-on' : ''), title: s.name }, el('span', { class: 'oc-pic' }), el('b', { textContent: s.name }));
      b.querySelector('.oc-pic').style.background = s.card[0];   // one flat colour (the brand kit has no gradients)
      const L = s.looks[0]; picFor('style:' + s.id, () => lookShot(L, s, null), b.querySelector('.oc-pic'));
      b.onclick = () => { if (cur === s.id) return; cur = s.id; try { localStorage.setItem('grug.vtuber.style', cur); } catch (e) {} if (sec !== 'looks' && !styleOf().catalog.kinds.includes(sec)) sec = 'looks'; draw(); subtabs(); };
      row.append(b);
    }
    host.append(row);
    grid = el('div', { class: 'wb-grid oc-grid' }); host.append(grid);
    sentinel = el('div', { class: 'oc-more' }); host.append(sentinel);
    drawGrid();
  }
  function card(label, sub, on) { return el('button', { class: 'wb-card' + (on ? ' is-on' : ''), title: label }, el('span', { class: 'wb-pic' }), el('span', { class: 'wb-name', textContent: label }), el('span', { class: 'wb-sub', textContent: sub })); }
  function drawGrid() {
    gen++; grid.textContent = ''; shown = 0; if (io) io.disconnect();
    const st = styleOf();
    if (sec === 'looks') {
      for (const L of st.looks) {
        const b = card(L.name, st.name, oc.lastLook === L.name); b.dataset.look = L.name;
        picFor('look:' + L.id, () => lookShot(L, st, gen), b.querySelector('.wb-pic'));
        b.onclick = () => wearLook(L, st); grid.append(b); }
      return;
    }
    more();
    io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) more(); }, { rootMargin: '300px' }); io.observe(sentinel);
  }
  function more() {
    const st = styleOf(), kind = sec; if (kind === 'looks') return;
    for (let i = 0; i < PAGE; i++, shown++) {
      const d = itemOf(st, kind, shown), b = card(d.name || nameOf(d), KINDS[kind], same(pieces.get(kind), d)); b._d = d;
      picFor('p:' + bare(d), () => pieceShot(d, gen), b.querySelector('.wb-pic'));
      b.onclick = () => togglePiece(d); grid.append(b);
    }
  }
  function mark() { if (!grid) return; for (const b of grid.children) { if (b._d) b.classList.toggle('is-on', same(pieces.get(b._d.kind), b._d)); if (b.dataset.look) b.classList.toggle('is-on', oc.lastLook === b.dataset.look); } }

  // ---------- Fine-tune selection: every piece she wears ----------
  const NEUTRALS = ['#16161a', '#3a3b40', '#8a8a92', '#f4f4f2', '#ffffff', '#d4af37', '#c8ccd2'];
  let raf = 0, pend = null;
  function change(d) { pend = d; if (!raf) raf = requestAnimationFrame(() => { raf = 0; const x = JSON.parse(JSON.stringify(pend)); pend = null; x.name = nameOf(x); pieces.wear(x); const h = tuneHost.querySelector(`[data-kind="${x.kind}"] .oc-tname`); if (h) h.textContent = x.name; mark(); }); }
  function tune() {
    tuneHost.textContent = '';
    const worn = pieces.worn();
    if (!worn.length) { tuneHost.append(el('p', { class: 'wb-note', textContent: 'Pick a piece in Catalog, then shape it here.' })); return; }
    const st = styleOf(), palette = [...new Set(['skin'].concat(st.catalog.colors, NEUTRALS))], tone = c => c === 'skin' ? ((Wp.state && Wp.state.tone) || '#ffcfa8') : c;
    for (const d0 of worn) {
      const d = JSON.parse(JSON.stringify(d0)), box = el('div', { class: 'oc-tune', 'data-kind': d.kind });
      const off = el('button', { class: 'g-btn g-btn--outline g-btn--sm', textContent: 'Take off' }); off.onclick = () => { pieces.remove(d.kind); mark(); tune(); };
      box.append(el('div', { class: 'oc-thead' }, el('b', { class: 'oc-tname', textContent: d.name || nameOf(d) }), el('span', { class: 'wb-sub', textContent: KINDS[d.kind] }), off));
      const group = (label, ...kids) => box.append(el('div', { class: 'wb-group' }, el('span', { class: 'g-field-label', textContent: label }), ...kids));
      const pills = (items, curV, on) => { const h = el('div', { class: 'wb-pills' }); const bs = items.map(([v, l]) => { const b = el('button', { class: 'g-pill g-pill--line' + (v === curV ? ' is-on' : ''), textContent: l }); b.onclick = () => { bs.forEach(x => x.classList.toggle('is-on', x === b)); on(v); }; h.append(b); return b; }); return h; };
      group('Shape', pills(SHAPES[d.kind], d.shape, v => { d.shape = v; change(d); }));
      for (const [k, label] of [['col', 'Colour'], ['col2', d.kind === 'ears' ? 'Inside' : 'Second colour'], ['col3', 'Pattern colour']]) {
        const sw = el('div', { class: 'wb-sw' }), any = el('input', { type: 'color', value: tone(d[k]) });
        const bs = palette.map(c => { const b = el('button', { title: c === 'skin' ? 'Her skin' : c, class: c === d[k] ? 'is-on' : '' }); b.style.background = tone(c); b.onclick = () => { bs.forEach(x => x.classList.toggle('is-on', x === b)); d[k] = c; any.value = tone(c); change(d); }; sw.append(b); return b; });
        any.oninput = () => { bs.forEach(x => x.classList.remove('is-on')); d[k] = any.value; change(d); };
        group(label, sw, el('label', { class: 'wb-custom-col' }, any, ' Any colour'));
      }
      const tiles = el('div', { class: 'oc-tiles' });
      const drawTiles = () => { tiles.textContent = ''; tiles.hidden = d.pat !== 'pattern'; if (tiles.hidden) return;
        for (const i of PAT_TILES) { const c = el('canvas', { width: 48, height: 48 }), x = c.getContext('2d'); x.fillStyle = tone(d.col); x.fillRect(0, 0, 48, 48); const t = pieces.patTile(i, tone(d.col3)); if (t) x.drawImage(t, 0, 0, 48, 48);
          const b = el('button', { class: 'oc-tile' + (i === d.patIdx ? ' is-on' : ''), title: 'Pattern ' + i }, c); b.onclick = () => { d.patIdx = i; tiles.querySelectorAll('.oc-tile').forEach(x => x.classList.toggle('is-on', x === b)); change(d); }; tiles.append(b); } };
      group('Pattern', pills(PATS, d.pat, v => { d.pat = v; drawTiles(); change(d); }), tiles); drawTiles();
      const sliders = (list, obj) => { const h = el('div'); for (const [k, label, lo, hi, step] of list) {
        const r = el('input', { type: 'range', min: lo, max: hi, step: step || (hi - lo) / 100, value: obj[k], class: 'g-range' }), out = el('output', { textContent: (+obj[k]).toFixed(step ? 0 : 2) });
        r.oninput = () => { obj[k] = +r.value; out.textContent = (+r.value).toFixed(step ? 0 : 2); paintRange(r); change(d); }; paintRange(r);
        h.append(el('div', { class: 'wb-row' }, el('label', { textContent: label }), r, out)); } return h; };
      group('Shape it', sliders(PARAMS[d.kind], d));
      if (d.kind !== 'apron') box.append(el('details', { class: 'wb-adv' }, el('summary', { textContent: 'Fit' }), sliders(FIT, d.fit)));
      tuneHost.append(box);
    }
  }

  // the tab: open on Styles, with its chips in the grey bar
  const tabBtn = document.querySelector('#tabs button[data-tab="styles"]');
  if (tabBtn) tabBtn.addEventListener('click', () => setTimeout(subtabs, 0));
  document.querySelectorAll('#modeSeg button').forEach(b => b.addEventListener('click', () => { if (document.body.dataset.tab === 'styles') { tune(); setTimeout(subtabs, 0); } }));
  draw(); tune();
  if (tabBtn) tabBtn.click();
  const st0 = styleOf();
  if (!new URLSearchParams(location.search).has('keep')) await wearLook(st0.looks[0], st0, true);
  return { pieces, wearLook, STYLES, PIECE };
}
