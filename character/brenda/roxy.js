/* Roxy's clothes in the catalogue: the library (roxy/2d: shirts and pants as 585 x 559 templates, painted on her) and the
   3D garments (roxy/3d, drawn by roxy3d.js), one list of pieces with the same shape as the made ones, plus what wearing
   one means for what she already has on. Read NOTES.md.

   A piece: { cat: 'roxy', n: id, name, slot, line, kind, main: colour, fam: colour word, w | src }. Slots:
   shirt and pants are painted; top, jacket and bottom are 3D. A painted shirt and a 3D top take each other's place, and
   so do painted pants and a 3D bottom; a jacket goes over either. */

export const LINES = [['street', 'Street'], ['grug', 'Grug'], ['military', 'Military'], ['medieval', 'Medieval'], ['kimiland', 'KimiLAND']];
export const KIMILAND = true;      // the friend's line: false takes every KimiLAND piece out of the page

export function makeRoxy(ctx) {
  const { state, clothes, r3d, loadImg, paintAtlas, wardClear, setLegs, setShoes, getShoes, base = './roxy/' } = ctx;
  const items = [], fresh = [], byId = new Map(); let ready = null;
  const famOf = clothes.catalog.famOf, imgs = new Map();
  const rx = state.rx = { shirt: null, pants: null };      // the id of the painted Roxy piece she wears, if it is one
  const add = (it, front) => { if (it.line === 'kimiland' && !KIMILAND) return null; it.cat = 'roxy'; it.fam = clothes.catalog.swatchOf(famOf(it.main)); if (byId.has(it.n)) return byId.get(it.n); byId.set(it.n, it); if (front === 'fresh') { fresh.unshift(it); return it; } front ? items.unshift(it) : items.push(it); return it; };

  // "Cognac" is a nice name for a color, but the list has to say what it is: "Cognac leather pants"
  const lookName = (n, title) => { const t = title.toLowerCase(), w = n.toLowerCase(); return w.includes(t.split(' ').pop().replace(/s$/, '')) ? n : n[0] + w.slice(1) + ' ' + t; };

  function load() {
    if (ready) return ready;
    ready = Promise.all([r3d.load(), fetch(base + '2d/list.json').then(r => r.json()), fetch(base + '3d/looks.json').then(r => r.ok ? r.json() : []).catch(() => [])]).then(([, flat, looks]) => {
      const G = r3d.meta().garments, d3 = [], d2 = [];
      for (const [g, m] of Object.entries(G)) d3.push({ n: '3d:' + g, name: m.name, slot: m.slot, line: 'grug', kind: m.title.toLowerCase(), main: m.col, d3: true, w: { g } });
      for (const l of looks) if (G[l.g]) d3.push({ n: '3d:' + l.id, name: lookName(l.name, G[l.g].title), slot: G[l.g].slot, line: l.line || 'street', kind: G[l.g].title.toLowerCase(), main: l.color, d3: true, w: { g: l.g, look: base + '3d/looks/' + l.id + '.webp' } });
      for (const i of flat) d2.push({ n: '2d:' + i.id, name: i.name, slot: i.part, line: i.line, kind: i.kind, main: i.color, src: base + '2d/' + i.id + '.webp', mate: i.with ? '2d:' + i.with : null, footwear: !!i.footwear, together: !!i.together });
      // taking turns: tops, bottoms and jackets, 3D and painted, so a screenful shows some of each
      const deal = [d3.filter(i => i.slot === 'top'), d2.filter(i => i.slot === 'shirt'), d3.filter(i => i.slot === 'bottom'), d2.filter(i => i.slot === 'pants'), d3.filter(i => i.slot === 'jacket')];
      for (let k = 0; deal.some(a => k < a.length); k++) for (const a of deal) if (a[k]) add(a[k]);
      return items;
    });
    ready.catch(() => { ready = null; });
    return ready;
  }

  // ---------- the lists ----------
  const PARTS = { tops: ['top', 'shirt', 'jacket'], bottoms: ['bottom', 'pants'], jackets: ['jacket'] };
  function match(it, f) {
    if (f.col && it.fam !== f.col) return false;
    if (f.part && !PARTS[f.part].includes(it.slot)) return false;
    if (f.kind === '3d') return !!it.d3; if (f.kind === 'flat') return !it.d3;
    if (f.kind && LINES.some(l => l[0] === f.kind)) return it.line === f.kind;
    if (f.kind && PARTS[f.kind]) return PARTS[f.kind].includes(it.slot);
    return true;
  }
  async function find(from, count, f = {}) { await load(); const out = []; if (!from) for (const i of fresh) if (match(i, f)) out.push(i); count += out.length;     // what was made just now comes first
    let n = from; for (; n < items.length && out.length < count; n++) if (match(items[n], f)) out.push(items[n]); return { items: out, next: n }; }
  const kinds = () => [['3d', '3D'], ['flat', 'Painted'], ['tops', 'Tops'], ['jackets', 'Jackets'], ['bottoms', 'Bottoms'], ...LINES.filter(l => items.some(i => i.line === l[0]))];

  // ---------- wearing ----------
  const open = [];                                        // painted pictures in memory, the last used at the end
  function used(it) { const k = open.indexOf(it); if (k >= 0) open.splice(k, 1); open.push(it); for (let i = 0; open.length > 40 && i < open.length - 8;) { const o = open[i]; if (!o.img || o.img === state.shirt || o.img === state.pants) { i++; if (!o.img) open.splice(--i, 1); continue; } o.img = null; imgs.delete(o.n); open.splice(i, 1); } }
  const picture = it => { if (it.img) { used(it); return Promise.resolve(it.img); } if (!imgs.has(it.n)) { const p = loadImg(it.src); imgs.set(it.n, p); p.then(i => { it.img = i; ctx.fine && ctx.fine(i); used(it); }).catch(() => imgs.delete(it.n)); } return imgs.get(it.n).then(i => { it.img = i; return i; }); };
  const prepare = it => it.d3 ? r3d.prepare(it.w) : picture(it);
  // painted pants: their legs hang a little loose, unless they are cut close or end above the knee
  const TIGHT = /legging|leather|skirt|short|armor|tunic|jogger|legs/i;
  const legsOf = it => TIGHT.test(it.kind + ' ' + it.name) ? { tight: true } : { tight: false, width: 0.12, from: 0.25, loose: 0.1 };
  // a robe, a suit of armor: put on with its other half
  async function wearSet(it) { const m = it.together && it.mate && byId.get(it.mate); await wear(it); if (m && !isOn(m)) await wear(m); }
  // a suit of armour brings its own shoes; the next pants give her back the ones she had
  let shoesWere = null, shoesOurs = '';
  function shoes(it) {
    if (it && it.footwear) { const s = getShoes(); if (s.kind === 'boots' && !shoesWere) return; if (!shoesWere) shoesWere = JSON.parse(JSON.stringify(s)); setShoes({ kind: 'boots', upper: it.main, sole: '#1F1A17', platform: 0, heel: 0, bootTop: 0 }); shoesOurs = JSON.stringify(getShoes()); return; }
    if (shoesWere) { if (JSON.stringify(getShoes()) === shoesOurs) setShoes(shoesWere); shoesWere = null; }
  }
  async function wear(it) {
    if (it.d3) {
      if (it.slot === 'bottom') shoes(null);
      if (it.slot !== 'jacket') { clothes.bare(it.slot === 'top' ? 'top' : 'bottom'); rx[it.slot === 'top' ? 'shirt' : 'pants'] = null; wardClear(it.slot === 'top' ? 'shirt' : 'pants'); }
      await r3d.wear(it.slot, Object.assign({ id: it.n, name: it.name }, it.w)); return;
    }
    const img = await picture(it), k = it.slot, part = k === 'shirt' ? 'top' : 'bottom';
    clothes.keep(part); await r3d.wear(part, null);
    wardClear(k); state[k] = img; state[k + 'Data'] = null; state[part] = null; state[k === 'shirt' ? 'braOnly' : 'briefsOnly'] = false; rx[k] = it.n;
    if (k === 'pants') { setLegs(legsOf(it)); shoes(it); }
    paintAtlas();
  }
  const isOn = it => it.d3 ? (r3d.worn()[it.slot] || {}).id === it.n : rx[it.slot] === it.n && !!it.img && state[it.slot] === it.img;
  function worn() {        // for "What she has on"
    const out = [], w = r3d.worn(), F = { top: 'top', jacket: 'top', bottom: 'legs' };
    for (const s of ['jacket', 'top', 'bottom']) if (w[s]) out.push({ slot: s, name: w[s].name, kind: s === 'bottom' && /^(Shorts|SportShorts)$/.test(w[s].g) ? 'thighs' : s === 'bottom' && w[s].g === 'Skirt' ? 'skirt' : F[s], key: 'rx:' + w[s].id, off: () => r3d.wear(s, null) });
    return out;
  }
  const nameOf = k => { const it = rx[k] && byId.get(rx[k]); return it && state[k] === it.img ? it.name : null; };
  async function clear() { for (const s of ['jacket', 'top', 'bottom']) await r3d.wear(s, null); }

  // ---------- pictures: her wearing a piece ----------
  const frameOf = it => it.slot === 'pants' || it.slot === 'bottom' ? { kind: /skirt/i.test(it.kind + it.name) ? 'skirt' : /short/i.test(it.kind + it.name) ? 'thighs' : 'legs', len: 0.55 } : { kind: 'top' };
  function shootOne(it, shot) {      // everything is loaded (prepare); all in one go, nothing drawn on screen in between
    const S = { shirt: state.shirt, pants: state.pants, bra: state.braOnly, br: state.briefsOnly, tight: state.tightCalves }, shirtish = ['top', 'shirt'].includes(it.slot);
    const g3 = clothes.putAway(it.slot === 'jacket' ? ['sleeves'] : shirtish ? ['sleeves'] : ['skirt', 'belt']);
    try {
      if (it.d3) {
        const L = it.ready3; if (!L) return null;
        if (it.slot === 'top') { state.shirt = null; paintAtlas(); } else if (it.slot === 'bottom') { state.pants = null; paintAtlas(); } else if (!state.shirt && !r3d.live('top')) { /* over whatever she has on */ }
        const go = () => r3d.trying(it.slot, it.w, L[0], L[1], () => shot(frameOf(it)));
        return it.slot === 'top' ? r3d.without(['jacket'], go) : go();
      }
      const m = it.together && it.mate && byId.get(it.mate); if (m && m.img) { state.shirt = state.pants = null; state[m.slot] = m.img; state.braOnly = state.briefsOnly = false; state.tightCalves = !!legsOf(m.slot === 'pants' ? m : it).tight; }
      state[it.slot] = it.img; if (shirtish) state.braOnly = false; else { state.briefsOnly = false; state.tightCalves = !!legsOf(it).tight; } paintAtlas();
      return r3d.without(m ? ['top', 'jacket', 'bottom'] : shirtish ? ['top', 'jacket'] : ['bottom'], () => shot(m ? { kind: 'dress', len: 1 } : frameOf(it)));
    } finally {
      Object.assign(state, { shirt: S.shirt, pants: S.pants, braOnly: S.bra, briefsOnly: S.br, tightCalves: S.tight }); g3(); paintAtlas();
    }
  }
  const ensure = async it => { const x = await prepare(it); if (it.d3) it.ready3 = x; else if (it.together && byId.get(it.mate)) await picture(byId.get(it.mate)); return it; };

  // ---------- a random outfit from her pieces ----------
  // for him a skirt or a dress comes up only now and then (they stay in his catalogue)
  const WOMENS = /^(skirt|gown|gown skirt|dress|dress skirt)$/i, any = a => { if (state.him) { const b = a.filter(i => !WOMENS.test(i.kind) || Math.random() < 0.04); if (b.length) a = b; } return a[Math.floor(Math.random() * a.length)]; };
  async function randomPart(part) { await load(); const fits = i => PARTS[part].includes(i.slot), F = fresh.filter(fits), it = any(F.length && Math.random() < 0.5 ? F : items.filter(fits)); if (it) await wearSet(it); return it; }
  async function randomOutfit() {
    await load(); const of = s => { const F = fresh.filter(i => i.slot === s); return F.length > 1 && Math.random() < 0.5 ? F : items.filter(i => i.slot === s); }, r = Math.random();
    if (r < 0.35) { const t = any(of('shirt').filter(i => i.mate && byId.has(i.mate))); await r3d.wear('jacket', null); await wear(t); await wear(byId.get(t.mate)); return; }       // a painted set, as Roxy paired it
    const jacket = r < 0.65; await wear(jacket ? any(of('shirt').filter(i => /tee|sleeve|shirt/i.test(i.kind) && i.line !== 'military' && i.line !== 'medieval')) : any(of('top')));
    await (jacket ? wear(any(of('jacket'))) : r3d.wear('jacket', null)); await wear(any(of('bottom')));
  }

  // ---------- saving ----------
  const saveOf = it => it.save || { id: it.n };
  function exportLook() { const o = {}, w = r3d.worn(); for (const k of ['shirt', 'pants']) { const it = rx[k] && byId.get(rx[k]); if (it && state[k] === it.img) o[k] = saveOf(it); }
    for (const s of ['top', 'jacket', 'bottom']) if (w[s]) { const it = byId.get(w[s].id); o[s] = it ? saveOf(it) : { id: '3d:' + w[s].g }; } return Object.keys(o).length ? o : null; }
  async function importLook(o) { await load(); for (const s of ['jacket', 'top', 'bottom']) if (!o || !o[s]) await r3d.wear(s, null); rx.shirt = rx.pants = null; if (!o) return;
    for (const s of ['shirt', 'pants', 'bottom', 'top', 'jacket']) { if (!o[s]) continue; const it = (o[s].id && byId.get(o[s].id)) || (api.remake ? await api.remake(o[s]) : null); if (it) await wear(it); } }

  const api = { match, fresh, slotOf: g => r3d.meta().garments[g].slot, titleOf: g => r3d.meta().garments[g].title.toLowerCase(), load, find, kinds, wearSet, wear, isOn, worn, clear, prepare: ensure, shootOne, frameOf, randomPart, randomOutfit, exportLook, importLook, items, byId, add, nameOf, rx, remake: null, KIMILAND };
  return api;
}
