// The horse part of the converter's way through: a horse that stands behind your character. A short version of Pack Shack's horse maker (../horse-maker), on the same generator, workers and thing in My pack
// ('horses/horse_1': one horse goes on every horse in the game). It stands still (the owner's call). coded.js does the rest.
import CAT from '../horse-maker/gen/src/horse-catalog.js'; import { KEYS, clean, finished, open, read, ready, title, write } from '../horse-maker/page/items.js'; import { TYPES, horseFacts } from '../horse-maker/page/facts.js'; import { TABS } from '../horse-maker/page/choices.js';
import { el } from './ui.js'; import { canvas, paint } from './work.js'; import { coded, tiles } from './coded.js'; import { coat, horse, painter, scene, slot } from './horses.js';
const OF = Object.fromEntries(TABS.map(t => [t.id, t])), SHOWN = ['color', 'pattern', 'mane', 'face'], VIEW = { yaw: 56, pitch: 16 };

export function horses(host) {
  // the small pictures come from the worker. Until a new one is there the last one of that choice stays, so nothing blinks
  const last = new Map(), pic = (code, view = VIEW, key = code, of = 'tab') => { const c = el('canvas', { width: 132, height: 122 }), old = last.get(key), tag = 'p'; if (old) paint(c, old.d); if (old?.code !== code) painter.ask({ tag, of, job: { what: { code, size: 16 }, view: { width: 132, height: 122, ...view } } }).then(({ r }) => { const d = { w: r.width, h: r.height, px: r.data }; if (last.size > 260) last.clear(); last.set(key, { code, d }); paint(c, d); }, () => { }); return c; };
  const big = (code, n) => painter.ask({ job: { what: { code, size: 16 }, view: { width: n, height: n, yaw: 52, pitch: 14 } } }).then(({ r }) => canvas({ w: r.width, h: r.height, px: r.data }));
  const change = (code, t, v) => { const h = open(code); t.set(h, v); return write(h); };
  let late = 0; const show = s => { const n = ++late; coat(s.code, s.size).then(c => { if (n === late) host.show(scene([c])); }, () => { }); };
  let mine = [];   // new ones for Random, of each kind in turn
  const roll = kind => { if (mine.kind !== kind || !mine.length) { const L = CAT.list('r' + Math.floor(Math.random() * 1e9), kind || 'all'); for (let i = 0; i < 16; i++) L.next(); mine = Array.from({ length: 8 }, () => write(L.next())); mine.kind = kind; } return mine.pop(); };
  /* one horse for the pack, in the first place that has one. All horses in a pack have the same size */
  function save(s) {
    const old = horse(host), key = slot(old?.key || KEYS[0]), was = clean(host.items()[key]), put = {}, extra = { foals: was ? was.params.foals : true, donkeys: was ? was.params.donkeys : true };
    for (const k of KEYS) { const c = clean(host.items()[slot(k)]); if (c && slot(k) !== key && c.params.size !== s.size) put[slot(k)] = { ...host.items()[slot(k)], params: { ...c.params, size: s.size } }; }
    const same = was && was.params.code === s.code && was.params.size === s.size; if (!same) put[key] = { t: 'horse', name: title(s.code), params: { code: s.code, size: s.size, ...extra } }; if (Object.keys(put).length) host.put(put);
    if (!same || !host.items()[key].pic) big(s.code, 96).then(c => { const now = clean(host.items()[key]); if (now && now.params.code === s.code) host.put({ [key]: { ...host.items()[key], pic: c.toDataURL('image/png') } }); }, () => { });
  }
  const tabs = T => { painter.drop(m => m.tag === 'p' && m.of === 'tab'); /* not the list's own */ return Object.fromEntries(SHOWN.map(id => { const t = OF[id]; return [t.name, () => [tiles(t.list, t.at(open(T.s.code)), v => T.act(() => { T.s.code = change(T.s.code, t, v); }), v => pic(change(T.s.code, t, v), t.view, id + v), id)]]; })); };   // the other choices (tail, legs, eyes, saddle ...) are on Pack Shack's own page
  return coded(host, { cls: 'is-horse', key: 'grug.flow.horse.v1', art: '/static/pack-shack/catalog/horses/', fresh: '/static/pack-shack/horses/fresh.js', list: 'horses', finished, kinds: TYPES, kindOf: c => horseFacts(c).g, first: ready('nebula'), title, read, roll, tabs, pic: c => pic(c, VIEW, c, 'list'), show, save,
    pull: s => { const h = horse(host); if (h) { s.code = h.code; s.size = h.size; } }, flat: s => big(s.code, 420) });
}
