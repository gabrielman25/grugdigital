// The horse armor part of the converter's way through, right after the horse: armor on the visitor's own horse. A short version of Pack Shack's horse armor maker (../horse-armor-maker), on the same generator,
// the same worker for new ones, and the same things in My pack ('horse-armor/iron', 'gold', 'diamond'). coded.js does the rest.
import A from '../horse-armor-maker/gen/horse-armor.js'; import { clean, finished, read, sig } from '../horse-armor-maker/page/items.js'; import { title } from '../horse-armor-maker/page/names.js'; import { O, DESIGN, TYPES } from '../horse-armor-maker/page/facts.js';
import { menu } from '../tool-maker/page/menu.js'; import { any, el } from './ui.js'; import { coded, tiles } from './coded.js'; import { under, photo, scene } from './horses.js';
const slot = k => 'horse-armor/' + k, METALS = ['iron', 'gold', 'diamond'], names = L => L.map(x => [x.id, x.name]);
// leather stays out: the game tints it, so it is brown until somebody dyes it. Pack Shack's own page explains that and has it
const SPOTS = [['iron', 'Iron horse armor'], ['gold', 'Gold horse armor'], ['diamond', 'Diamond horse armor'], ['all', 'All three']], spots = at => at === 'all' ? METALS : [at];
const layers = (code, size) => A.layers(A.make({ code, size, slot: 'iron' }), null, 'new');
/* the horse in the pack in the armor in the pack, for the other parts: a promise of what the 3D picture takes, or of null when there is neither */
export async function rider(host) { const k = METALS.find(k => clean(host.items()[slot(k)])), c = k && clean(host.items()[slot(k)]).params, h = Object.keys(host.items()).some(k => /^horses\/horse_[1-7]$/.test(k)); return c || h ? scene([await under(host), ...(c ? layers(c.code, c.size) : [])]) : null; }

export function bardings(host) {
  let base = null; const small = new Map();   // base: the horse under it
  // the small pictures are drawn one at a time between other things, the last one asked for first
  let line = []; const work = () => { const j = line.pop(); if (!j) return; j(); setTimeout(work); }, soon = f => { if (line.push(f) === 1) setTimeout(work); };
  const pic = c => { const n = el('canvas', { width: 128, height: 128 }), k = c + base?.id, put = () => n.getContext('2d').drawImage(small.get(k), 0, 0); if (small.has(k)) put(); else soon(() => { if (small.size > 80) small.clear(); if (!small.has(k)) small.set(k, photo([base, ...layers(c, 8)], 128)); put(); }); return n; }, blank = () => el("canvas", { width: 128, height: 128 });
  const parts = (code, o) => { const a = A.resolve(code); return A.resolve({ design: a.design, color: a.color, pattern: a.pattern, seed: a.seed, ...(a.emblem ? { emblem: a.emblem } : {}), ...o }).code; };
  const tabs = T => { line = []; const a = A.resolve(T.s.code), fit = DESIGN[a.design].suits, go = key => id => T.act(() => { T.s.code = parts(T.s.code, { [key]: id }); }), of = key => id => base ? pic(parts(T.s.code, { [key]: id })) : blank(); return {
    Pattern: () => [tiles(names(O.patterns.filter(p => fit.includes(p.id) || p.id === a.pattern)), a.pattern, go('pattern'), of('pattern'), 'pattern')], ...(a.pattern === 'emblem' ? { Emblem: () => [tiles(names(O.emblems), a.emblem, go('emblem'), of('emblem'), 'emblem')] } : {}),
    Color: () => [tiles(names(O.colors), a.color, go('color'), of('color'), 'color')] }; };
  const foot = T => [el('span', { 'aria-hidden': 'true' }, 'Replaces'), menu(el, 'Replaces', SPOTS.map(s => ({ label: s[1] })), SPOTS.findIndex(s => s[0] === T.s.at), i => T.act(() => { T.s.at = SPOTS[i][0]; })(), { cols: 1, key: 'at' })];
  /* one for each of the game's horse armors that it takes the place of */
  function save(s) {
    const L = spots(s.at), put = {}, now = s.code + ' ' + s.size; for (const k of s.had) if (!L.includes(k)) put[slot(k)] = null;
    for (const k of L) if (sig(host.items()[slot(k)]) !== now) put[slot(k)] = { t: 'horse-armor', name: title(s.code), params: { code: s.code, size: s.size }, ...(base ? { pic: photo([base, ...layers(s.code, s.size)], 96).toDataURL('image/png') } : {}) }; s.had = L; if (Object.keys(put).length) host.put(put);
  }
  function pull(s) { const it = k => host.items()[slot(k)], L = METALS.filter(k => clean(it(k))), k = L.includes(s.at) ? s.at : L[0]; if (!k) return; const p = clean(it(k)).params; s.code = p.code; s.size = p.size; s.at = L.length === 3 && L.every(x => sig(it(x)) === sig(it(k))) ? 'all' : k; }
  const M = coded(host, { cls: 'is-barding', key: 'grug.flow.barding.v1', art: '/static/pack-shack/catalog/horse-armor/', fresh: '/static/pack-shack/horse-armor/fresh.js', list: 'horse-armor', finished, kinds: TYPES, kindOf: c => DESIGN[A.resolve(c).design].family, first: 'plate.steel.trim.11', title, read, tabs, foot, save, pull,
    extra: { at: 'iron', had: [] }, clean: (s, o) => { if (SPOTS.some(x => x[0] === o.at)) s.at = o.at; if (Array.isArray(o.had)) s.had = o.had.filter(k => METALS.includes(k)); }, roll: kind => A.roll(1 + Math.floor(Math.random() * 999999), { design: any(O.designs.filter(d => !kind || d.family === kind)).id }).code,
    pic: c => base ? pic(c) : blank(), show: s => { if (base) host.show(scene([base, ...layers(s.code, s.size)])); }, flat: s => under(host).then(b => photo([b, ...layers(s.code, s.size)], 420)) });
  const open = M.open; M.open = () => { open(); under(host).then(b => { if (base === b) return; base = b; M.draw(); }); }; return M;
}
