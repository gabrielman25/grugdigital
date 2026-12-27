/* Making a piece your own (Customize, Accessories): for each thing she wears one card with a Randomize button, a row of its parts
   (kind, colours, pattern, flap, clasp, strap…) and, for the part that is picked, little pictures of her own piece with each
   choice. A lock keeps a part as it is when Randomize is pressed. Only what a model really has is shown: the kinds of part come
   from the model's list (gear-bags.js: BAG_OPT…), the colours from what its shape was painted with.
   A changed piece is the same data as before with other values, so it is saved and loaded like any other. */
const TAPS = { wide: 1 };
export function makeCustom({ THREE, el, renderer, depts, cur, redo, soon, slider, used, mini, icon, tone, SWATCH, METALS, TILES, ICONS, CHARMS, WORD, random, seam, dress, sample, ready }) {
  const locks = {}, cards = {}, lockOf = dept => locks[dept] || (locks[dept] = new Set()), clone = o => JSON.parse(JSON.stringify(o)), ic = (name, cls) => { const i = el('i', { class: cls || '' }); i.dataset.gIcon = name; return i; }, say = (b, t) => { b.setAttribute('aria-label', t); return b; };
  const DEFAULT_PATS = [null, { k: 'stripes' }, { k: 'across' }, { k: 'check' }, { k: 'dots' }, { k: 'split' }, { k: 'quilt' }];
  // ---------- the parts a piece has ----------
  function tabs(d) {
    const D = depts[d.dept], C = D.custom, L = [['model', 'Kind'], ['cols', 'Colors']]; if (C.pattern && C.pattern(d)) L.push(['pat', 'Pattern']);
    for (const [k, vals] of Object.entries(C.opts(d))) if (vals.length > 1) L.push([k, C.parts[k][0]]);
    if (C.badge && C.badge(d)) L.push(['badge', C.badgeWord || 'Badge']); if (C.charm && C.charm(d)) L.push(['charm', 'Charm']); if (C.lens && C.lens(d)) L.push(['lens', C.lensWord || 'Lens']); L.push(['size', 'Size']); return L;
  }
  const val = (d, k) => depts[d.dept].custom.now(d)[k];
  // ---------- changing it ----------
  const mine = d => { dress(d); d.name = 'My ' + depts[d.dept].models[d.model][0]; d.mine = 1; return d; };
  function change(dept, fn, quiet) { const d = cur[dept]; if (!d) return; fn(d); mine(d); redo(dept); if (!quiet) draw(dept); }
  // a part gets another value; `own` remembers which ones were picked by hand, so they stay when the kind changes
  const put = (d, k, v) => { const C = depts[d.dept].custom; C.set ? C.set(d, k, v) : (d[k] = v); }, pickOf = (d, k, v) => { put(d, k, v); if (depts[d.dept].custom.set) d.own = [...new Set([...(d.own || []), k])]; };
  // the same piece as another kind: the new kind as it comes, in her piece's colours, with its glass, pattern, charm, fit and what was picked by hand
  function asModel(d, m) {
    const D = depts[d.dept], C = D.custom; if (m === d.model) return clone(d); if (C.asModel) return C.asModel(d, m); const n = sample(d.dept, m), from = { ...n.cols }, KEEP = ['steel', 'edge', 'wood', 'straw', 'bone', 'leaf', 'dough', 'rind', 'flesh', 'pearl', 'a', 'b', 'eye', 'white', 'dark', 'cork', 'sA', 'sB', 'sC'], O = C.opts(n), now = C.now(d);
    for (const [k, v] of Object.entries(from)) { if (d.cols[k] && !KEEP.includes(k)) { n.cols[k] = d.cols[k]; continue; } for (const q of ['main', 'second', 'third', 'metal']) if (from[q] === v && d.cols[q] && k !== 'white' && k !== 'edge') { n.cols[k] = d.cols[q]; break; } }
    for (const k of d.own || []) if (O[k] && O[k].includes(now[k]) && !(C.identity || []).includes(k)) put(n, k, now[k]); n.own = (d.own || []).filter(k => O[k] && !(C.identity || []).includes(k)); n.fit = clone(d.fit || {}); n.size = d.size; for (const [k] of C.sliders(n)) if (d[k]) n[k] = d[k];
    if (C.pattern && C.pattern(n) && C.pattern(d)) n.pat = d.pat ? clone(d.pat) : null; if (d.lens && n.lens && D.models[m][1] === D.models[d.model][1]) n.lens = clone(d.lens); if (C.charm && C.charm(n) && C.charm(d) && d.charm && (!C.charms || C.charms(n).includes(d.charm))) { n.charm = d.charm; n.cols.a = d.cols.a; n.cols.b = d.cols.b; } if (C.badgeOnly && C.badge(n) && C.badge(d)) C.setBadge(n, C.badgeNow(d)); return n;
  }
  // a colour that was the same as the one that changes, or its seam, goes along
  function paint(d, k, c) { if (k === 'pat') { d.pat = Object.assign({}, d.pat, { col: c }); return; } const was = d.cols[k], s = seam(was); d.cols[k] = c; const F = depts[d.dept].custom.follow || {}; for (const q of F[k] || []) { if (d.cols[q] === was) paint(d, q, c); else if (d.cols[q] === s) paint(d, q, seam(c)); } }
  // another one of the same kind, with what is locked left as it is
  function shuffle(dept) {
    const d = cur[dept]; if (!d) return; const L = lockOf(dept), D = depts[dept], keepCol = [...L].filter(k => k.startsWith('cols.')).map(k => k.slice(5)), allCols = L.has('cols'); let n, e = 9, tone0 = tone(d.cols.main);
    for (let i = 0; i < (keepCol.includes('main') ? 60 : 1); i++) { const q = random(dept, L.has('model') || !L.free ? d.model : null), k = tone(q.cols.main) === tone0 ? 0 : 1; if (k < e) { e = k; n = q; } if (!k) break; }
    n = clone(n); n.fit = clone(d.fit || {}); const O = D.custom.opts(d), now = D.custom.now(d);
    for (const k of Object.keys(O)) if (L.has(k)) { put(n, k, now[k]); if (k === 'cap') n.cap = clone(d.cap); if (k === 'mix') n.seq = clone(d.seq); }
    if (allCols) { n.cols = clone(d.cols); if (n.pat && d.pat && d.pat.col) n.pat.col = d.pat.col; } else for (const k of keepCol) if (k === 'pat') { if (n.pat && d.pat) n.pat.col = d.pat.col; } else paint(n, k, d.cols[k]);
    if (L.has('pat')) { const col = n.pat && n.pat.col; n.pat = d.pat ? clone(d.pat) : null; if (n.pat && !allCols && !keepCol.includes('pat') && col) n.pat.col = col; n.patOn = d.patOn; } if (L.has('badge')) { if (D.custom.badgeOnly) { if (D.custom.badge(n) && D.custom.badge(d)) D.custom.setBadge(n, D.custom.badgeNow(d)); } else { n.badge = now.badge; n.icon = d.icon; } } if (L.has('charm')) { n.charm = d.charm; n.cols.a = d.cols.a; n.cols.b = d.cols.b; if (d.charms) n.charms = clone(d.charms); } if (L.has('lens')) n.lens = d.lens; if (L.has('strap')) n.pat2 = d.pat2; if (L.has('size')) for (const k of ['size', ...D.custom.sliders(d).map(q => q[0])]) n[k] = d[k];
    cur[dept] = mine(n); redo(dept); draw(dept);
  }
  // ---------- little pictures, one a frame ----------
  const pics = new Map(), queue = []; let busy = false;
  const inView = b => { const r = b.getBoundingClientRect(), q = b.closest('.wb-picks').getBoundingClientRect(); return r.right > q.left && r.left < q.right; };   // what shows comes first
  // only while they can be seen, and once her head is there
  const pump = () => {
    if (busy || !queue.length) return; busy = true;
    setTimeout(() => {
      const t = performance.now(); let idle = 0;
      while (queue.length && performance.now() - t < 14) {
        for (let i = queue.length - 1; i >= 0; i--) if (!queue[i][0].isConnected) queue.splice(i, 1); const see = queue.findIndex(q => q[0].offsetParent); if (see < 0 || !ready()) { idle = 1; break; }
        const near = queue.findIndex(q => q[0].offsetParent && inView(q[0])), [box, d, part] = queue.splice(near < 0 ? see : near, 1)[0], key = part + JSON.stringify(d); let u = pics.get(key);
        if (!u) { try { u = mini(d, part); } catch (e) { console.warn('picture', e); } if (u) { pics.set(key, u); if (pics.size > 400) pics.delete(pics.keys().next().value); } } if (u) { const im = new Image(); im.alt = ''; im.src = u; box.replaceChildren(im); }
      }
      busy = false; if (idle) setTimeout(pump, 350); else pump();
    }, 16);
  };
  const pic = (d, part) => { const b = el('i', { class: 'wb-mini' }); queue.push([b, d, part || '']); return b; };
  // ---------- the card ----------
  function choice(row, on, label, inner, pick) { const b = el('button', { class: 'wb-pick' + (on ? ' is-on' : ''), title: label }); if (label) say(b, label); if (inner) b.append(inner); if (label && !(inner && inner.dataset && inner.dataset.bare)) b.append(el('span', { textContent: label })); b.onclick = pick; row.append(b); return b; }
  const lockBtn = (dept, id) => { const L = lockOf(dept), b = el('button', { class: 'wb-lock' + (L.has(id) ? ' is-on' : ''), title: 'Keep this when you press Randomize', innerHTML: '<i data-g-icon="lock"></i>' }); say(b, 'Keep this'); b.setAttribute('aria-pressed', L.has(id)); b.onclick = () => { L.has(id) ? L.delete(id) : L.add(id); draw(dept); }; return b; };
  function draw(dept) {
    const c = cards[dept], d = cur[dept]; if (!c) return; c.box.hidden = !d; if (!d) return; const D = depts[dept], C = D.custom, L = lockOf(dept), T = tabs(d); if (!T.some(t => t[0] === c.tab)) c.tab = 'model'; const y = c.tabs.scrollLeft, was = c.panel.dataset.tab === c.tab ? [...c.panel.querySelectorAll('.wb-picks')].map(r => r.scrollLeft) : [];
    c.title.textContent = D.label; c.tabs.textContent = ''; c.panel.textContent = ''; c.panel.dataset.tab = c.tab; const row = () => { const r = el('div', { class: 'wb-picks' }); c.panel.append(r); return r; };
    for (const [id, label] of T) { const kept = L.has(id) || (id === 'cols' && [...L].some(k => k.startsWith('cols.'))), b = el('button', { class: 'wb-chip' + (id === c.tab ? ' is-on' : ''), textContent: label }); if (kept) b.append(ic('lock')); b.onclick = () => { c.tab = id; draw(dept); }; c.tabs.append(b); }
    const id = c.tab, now = C.now(d), withIt = fn => { const q = clone(d); fn(q); return q; };
    if (id === 'model') { const r = row(); for (const m of D.order) { choice(r, m === d.model, D.models[m][0], pic(asModel(d, m)), () => change(dept, x => { const n = asModel(x, m); for (const k of Object.keys(x)) delete x[k]; Object.assign(x, n); })); } }
    else if (id === 'cols') { const U = used(dept, d), P = Object.entries(C.colors).filter(([k]) => U.has(k) && (k === 'pat' ? d.pat && d.pat.col : d.cols[k])); if (!P.some(p => p[0] === c.col)) c.col = P.length ? P[0][0] : null; const r = el('div', { class: 'wb-parts' }); c.panel.append(r); const get = k => k === 'pat' ? d.pat.col : d.cols[k];
      for (const [k, label] of P) { const b = el('button', { class: 'wb-part' + (k === c.col ? ' is-on' : '') }, el('i', { style: 'background:' + get(k) }), el('span', { textContent: label })); if (L.has('cols.' + k)) b.append(ic('lock', 'k')); b.onclick = () => { c.col = k; draw(dept); }; r.append(b); }
      const dots = el('div', { class: 'wb-dots' }), cc = get(c.col), list = (c.col === 'metal' ? METALS : []).concat(SWATCH); c.panel.append(dots); for (const q of [...new Set(list.concat(list.includes(cc) ? [] : [cc]))]) { const b = el('button', { class: 'wb-dot' + (q === cc ? ' is-on' : ''), title: WORD[q] || q }); say(b, WORD[q] || q); b.style.background = q; b.onclick = () => change(dept, x => paint(x, c.col, q)); dots.append(b); }
      const any = el('label', { class: 'wb-dot any', title: 'Any color' }, el('input', { type: 'color', value: cc || '#ffffff' })); any.firstChild.onchange = e => change(dept, x => paint(x, c.col, e.target.value)); dots.append(any); }
    else if (id === 'pat') { const r = row(), sameP = (a, b) => (!a && !b) || (a && b && a.k === b.k && (a.i ?? -1) === (b.i ?? -1)), col = d.pat && d.pat.col || (d.cols.second !== d.cols.main ? d.cols.second : d.cols.third), list = (C.pats || DEFAULT_PATS).concat(TILES.map(i => ({ k: 'tile', i }))); for (const p of list) { const q = p && { ...p, col }; choice(r, sameP(p, d.pat), p ? '' : 'Plain', pic(withIt(x => { x.pat = q; if (q && C.patOn) x.patOn = d.patOn || 'all'; })), () => change(dept, x => { x.pat = q; if (q && C.patOn && !x.patOn) x.patOn = 'all'; })); }
      if (C.patOn && d.pat && C.patOn(d)) { const r2 = row(); for (const [v, l] of [['all', 'All over'], ['bag', C.colors.main], ['flap', C.colors.flap]]) choice(r2, (d.patOn || 'bag') === v, l, null, () => change(dept, x => { x.patOn = v; })); } }
    else if (id === 'badge') { const r = row(), at = C.badgeOnly ? C.badgeNow(d) : now.badge; if (!C.badgeOnly) choice(r, !now.badge, 'None', pic(withIt(x => { x.badge = null; })), () => change(dept, x => { x.badge = null; })); for (const i of ICONS) { const w = el('i', { class: 'wb-mini' }), cv = el('canvas', { width: 48, height: 48 }), x = cv.getContext('2d'); x.fillStyle = '#fff'; x.beginPath(); x.arc(24, 24, 23, 0, 7); x.fill(); icon(x, i, 24, 24, 30, '#1f1a17'); w.append(cv); w.dataset.bare = 1; choice(r, at === i, i.replace('_', ' '), w, () => change(dept, y2 => { if (C.badgeOnly) { C.setBadge(y2, i); return; } y2.badge = i; y2.icon = i; if (now.face && now.face !== 'none') y2.face = 'none'; })); } }
    else if (id === 'charm') { const many = C.many && C.many(d); if (many) { const r0 = row(); c.slot = Math.min(c.slot ?? (d.charms.length >> 1), d.charms.length - 1); d.charms.forEach((k, i) => { const p = pic({ dept: 'charm', charm: k, cols: { ...d.cols } }, 'charm'); p.dataset.bare = 1; choice(r0, i === c.slot, 'Charm ' + (i + 1), p, () => { c.slot = i; draw(dept); }); }); } const r = row(), always = many || (typeof C.charmAlways === 'function' ? C.charmAlways(d) : C.charmAlways); if (!always) choice(r, !d.charm, 'None', null, () => change(dept, x => { x.charm = null; })); for (const k of C.charms ? C.charms(d) : CHARMS) { const p = pic({ dept: 'charm', charm: k, cols: { ...d.cols } }, 'charm'); p.dataset.bare = 1; choice(r, (many ? d.charms[c.slot] : d.charm) === k, k, p, () => change(dept, x => { if (many) { x.charms[c.slot] = k; return; } x.charm = k; if (!x.cols.a) x.cols.a = x.cols.second; if (!x.cols.b || x.cols.b === x.cols.a) x.cols.b = x.cols.third === x.cols.a ? '#ffffff' : x.cols.third; })); } }
    else if (id === 'lens') C.drawLens(row, choice, d, fn => change(dept, fn));
    else if (id === 'size') { const S = C.sliders(d), f = v => v > 0 ? '+' + v : v; for (const [k, label, a, b, base = 0] of S) slider(c.panel, label, a, b, d[k] ?? now[k] ?? base, a > 0 ? v => v : f, v => { if ((d[k] ?? now[k] ?? base) === v) return; d[k] = v; mine(d); soon(dept); }); for (const [k, label, a, b] of C.fit) slider(c.panel, label, a, b, (d.fit || {})[k] || 0, f, v => { if (((d.fit || {})[k] || 0) === v) return; d.fit = Object.assign({}, d.fit, { [k]: v }); soon(dept); }); }
    else { const r = row(), words = Object.fromEntries(C.parts[id][1]); for (const v of C.opts(d)[id]) choice(r, now[id] === v, words[v], pic(withIt(x => { put(x, id, v); if (id === 'face' && v !== 'none') x.badge = null; }), C.partPic && C.partPic[id]), () => change(dept, x => { pickOf(x, id, v); if (id === 'face' && v !== 'none') x.badge = null; }));
      if (id === 'strap' && ['band', 'wide'].includes(now.strap) && C.strapPats) { const r2 = row(); for (const [v, l] of C.strapPats) choice(r2, (d.pat2 || 'plain') === v, l, null, () => change(dept, x => { x.pat2 = v; })); } }
    if (id !== 'cols' || c.col) c.keep.replaceChildren(lockBtn(dept, id === 'cols' ? 'cols.' + c.col : id)); c.keep.hidden = id === 'model';
    if (window.GRUG && GRUG.hydrate) GRUG.hydrate(c.box); c.tabs.scrollLeft = y; const on = c.tabs.querySelector('.is-on'); if (on && (on.offsetLeft < y || on.offsetLeft + on.offsetWidth > y + c.tabs.clientWidth)) c.tabs.scrollLeft = on.offsetLeft - 30; const rows = c.panel.querySelectorAll('.wb-picks'); rows.forEach((r, i) => { if (was[i] !== undefined) r.scrollLeft = was[i]; else { const q = r.querySelector('.is-on'); if (q) r.scrollLeft = q.offsetLeft - 70; } }); pump();
  }
  function card(dept, colour) { const c = { tab: 'model', col: 'main', title: el('h3'), tabs: el('div', { class: 'wb-chips wb-ptabs' }), panel: el('div', { class: 'wb-ppanel' }), keep: el('span', { class: 'wb-keep' }) }, go = el('button', { class: 'wb-qbtn is-main', textContent: '🎲 Randomize' }); go.onclick = () => shuffle(dept); c.box = el('section', { class: 'wb-card-sec wb-own', style: `--sec:var(--g-${colour})` }, el('div', { class: 'wb-ohead' }, c.title, c.keep, go), c.tabs, c.panel); c.box.dataset.gear = dept; c.box.hidden = true; cards[dept] = c; return c.box; }
  return { card, draw, shuffle, asModel, locks: lockOf, cards, tabs, seen: () => { for (const k of Object.keys(cards)) if (cards[k].last !== cur[k]) { cards[k].last = cur[k]; draw(k); } }, val, TAPS };
}
