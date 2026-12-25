// The wolf armor part of the converter's way through, right after the wolf: a coat of armor for the animal that stands beside your character. A short version of Pack Shack's wolf armor
// maker, on the same pictures and the same thing in My pack ('wolf-armor/wolf_armor').
import { armorName } from '../pet-maker/page/items.js'; import { W, SUIT, newSeed, read, tex, worn, armor, scene, photo, flat } from './animals.js'; import { any, el, icon, on, btn, round, row, pill, hold, bench } from './ui.js';
const KEY = 'grug.flow.plate.v1', ARM = W.armors(), VIEW = { yaw: 38, pitch: 16, scale: 5.5, x: -5, y: 4 };
/* host: as in pet.js. The wolf under it is the one in the pack, or, when that part was skipped, the last one that was looked at there */
export function plates(host) {
  let code = 'plate.iron.trim.7', size = 0, sit = false, tab = 'Design'; const was = [];
  const under = () => { const w = read(host, 'pets/wolf'); if (w) return { w, c: read(host, 'pets/collar')?.wear || ['collar'] }; try { const o = JSON.parse(localStorage.getItem('grug.flow.pet.v1')); return { w: W.resolve({ code: o.code, size: o.size === 8 ? 8 : 16 }), c: ['collar'] }; } catch { return { w: W.resolve({ animal: 'tiger', color: 'orange', pattern: 'classic', seed: 21 }), c: ['collar'] }; } };
  const px = () => size || under().w.size, keep = () => { try { localStorage.setItem(KEY, JSON.stringify({ code, size })); } catch { } }, take = o => { if (o?.code) try { code = W.resolveArmor(o.code).code; size = o.size === 8 || o.size === 16 ? o.size : 0; } catch { } }, pull = () => take(read(host, SUIT));
  try { take(JSON.parse(localStorage.getItem(KEY)) || {}); } catch { } pull();
  const on1 = c => { const { w } = under(), n = px(); return [tex(W.resolve({ ...w, code: w.code, size: n })), armor(c, n)]; }, look = () => { const { w, c } = under(), n = px(); return [tex(W.resolve({ ...w, code: w.code, size: n })), worn(c, n), armor(code, n)]; };

  const { root, $, page, choices } = bench('', { tab: () => tab, draw: () => draw(), back: () => host.back(), next: () => { save(); host.next(); } });
  const step = () => { was.push(JSON.stringify([code, size])); if (was.length > 40) was.shift(); }, act = f => () => { step(); f(); draw(); }, set = o => { const a = W.resolveArmor(code); code = W.resolveArmor({ design: a.design, color: a.color, pattern: a.pattern, seed: a.seed, ...o }).code; }, dyed = o => { const a = W.resolveArmor(code); return W.resolveArmor({ design: a.design, color: a.color, pattern: a.pattern, seed: a.seed, ...o }).code; };
  const tiles = (L, key) => el('div', { class: 'tm-designs' }, ...L.map(x => btn('tm-design', act(() => set({ [key]: x.id })), { ...on(W.resolveArmor(code)[key] === x.id), 'data-f': key + x.id }, el('i', {}, photo(on1(dyed({ [key]: x.id })), VIEW, 128, 128)), el('span', {}, x.name))));
  const PANELS = {
    Design: () => [tiles(ARM.designs, 'design')], Pattern: () => [tiles(ARM.patterns, 'pattern')],
    Color: () => [row('Color', el('div', { class: 'tm-colors' }, ...ARM.colors.map(c => btn('tm-color', act(() => set({ color: c.id })), { ...on(W.resolveArmor(code).color === c.id), title: c.name, 'aria-label': c.name, 'data-f': 'c' + c.id, style: `background:${c.swatch.length > 1 ? `linear-gradient(90deg,${c.swatch[0]} 50%,${c.swatch[1]} 50%)` : c.swatch[0]}` }))))]
  };
  function draw() {
    keep(); host.show({ ...scene(look()), pose: sit ? 'sit' : 'stand' }); hold(root, () => {
      $('.tm-tl').replaceChildren(pill('Pixels', '', [8, 16].map(n => btn('', act(() => { size = n; }), { ...on(px() === n), 'data-f': 'x' + n }, 'x' + n))));
      $('.tm-tr').replaceChildren(round('expand', 'Reset view', () => host.home()));
      $('.tm-low').replaceChildren(pill('Pose', 'tm-views', ['Stand', 'Sit'].map((n, i) => btn('', () => { sit = !!i; draw(); }, { ...on(sit === !!i), 'data-f': n }, n))));
      $('.tm-head').replaceChildren(btn('g-btn g-btn--icon', () => { const o = was.pop(); if (o) [code, size] = JSON.parse(o); draw(); }, { 'aria-label': 'Undo', title: 'Undo', disabled: !was.length, 'data-f': 'undo' }, icon('arrow_uturn_up_left')), btn('g-btn g-btn--primary tm-random', act(() => { code = W.resolveArmor({ design: any(ARM.designs).id, color: any(ARM.colors).id, pattern: any(ARM.patterns).id, seed: newSeed() }).code; }), { 'data-f': 'random' }, icon('dice'), 'Random'));
      $('.tm-tabs').replaceChildren(...Object.keys(PANELS).map(t => btn('', () => { tab = t; delete page.pages[t]; draw(); }, { role: 'tab', 'aria-selected': String(t === tab), 'data-f': 'tab' + t }, t)));
      choices(PANELS[tab]());
    });
  }
  function save() { host.put({ [SUIT]: { t: 'wolf-armor', name: armorName(code), params: { code, size: px() }, pic: photo(on1(code)).toDataURL('image/png') } }); }
  return { root, draw, flat: () => flat(look()), open() { pull(); draw(); }, get pad() { return $('.tm-low').offsetHeight + 16; } };
}
