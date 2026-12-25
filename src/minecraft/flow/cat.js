// The cat part of the converter's way through: one cat beside your character. A short version of the cats in Pack Shack's pet maker, on the same pictures and the same things in My pack
// ('pets/cats', 'pets/cries_cat'). The game has eleven cat coats, and a thing in the pack holds all of them: the cat made here is every one of them, or only the one that is picked under "Replaces".
import { W, IN, newSeed, read, tex, band, scene, photo, flat, sing } from './animals.js'; import { menu } from '../tool-maker/page/menu.js'; import { any, el, icon, on, btn, round, row, pill, hold, bench } from './ui.js';
const KEY = 'grug.flow.cat.v1', C = W.cats(), VIEW = { yaw: 36, pitch: 16, scale: 5.6, x: 0, y: 0 }, SPOTS = [['all', 'Every cat'], ...C.coats.map(c => [c.id, c.name])], SMALL = { yaw: 36, pitch: 16, scale: 3.3, x: 0, y: 0 };
/* the cat in the pack, for the other parts, or null */
export function kitty(host, at) { const c = read(host, 'pets/cats'); return c ? [tex(W.resolveCat({ code: c.coats[at] || c.coats.tabby, size: c.size })), band(c.collar, c.size)] : null; }
export function cats(host) {
  let code = 'cat.orange.swirl.gold.7', size = 16, collar = 'collar', at = 'all', voice = 11, loud = true, sit = false, tab = 'Cat'; const was = [];
  const now = () => ({ code, size, collar, at, voice }), keep = () => { try { localStorage.setItem(KEY, JSON.stringify(now())); } catch { } }, cat = () => W.resolveCat({ code, size }), as = () => sit ? 'sit' : 'stand';
  function take(o) { if (o?.code) try { code = W.resolveCat(o.code).code; size = o.size === 8 ? 8 : 16; if (C.collars.some(c => c.id === o.collar)) collar = o.collar; if (SPOTS.some(s => s[0] === o.at)) at = o.at; if (o.voice >= 1) voice = Math.floor(o.voice); } catch { } }
  function pull() { const c = read(host, 'pets/cats'), v = read(host, 'pets/cries_cat'); if (!c) return; const L = Object.values(c.coats), same = L.every(k => k === L[0]); if (same) at = 'all'; else if (at === 'all') at = 'tabby'; take({ code: at === 'all' ? L[0] : c.coats[at], size: c.size, collar: c.collar, voice: v ? v.voice : voice }); loud = !!v; }
  try { take(JSON.parse(localStorage.getItem(KEY)) || {}); } catch { } pull();
  const look = () => [tex(cat()), band(collar, size)], like = o => { const c = cat(); return W.resolveCat({ size, color: c.color, pattern: c.pattern, eyes: c.eyes, seed: c.seed, ...o }); };

  const { root, $, page, choices } = bench('is-cat', { tab: () => tab, draw: () => draw(), back: () => host.back(), next: () => { save(); host.next(); } }); $('.tm-foot').prepend(el('div', { class: 'tm-slot' }));
  const step = () => { was.push(now()); if (was.length > 40) was.shift(); }, act = f => () => { step(); f(); draw(); }, set = o => { code = like(o).code; };
  const dots = (L, v, pick, of) => el('div', { class: 'tm-colors' }, ...L.map(c => btn('tm-color', act(() => pick(c.id)), { ...on(c.id === v), title: c.name, 'aria-label': c.name, 'data-f': of + c.id, style: `background:${c.swatch[0]}` })));
  const tile = (name, pressed, go, L, key) => btn('tm-design', act(go), { ...on(pressed), 'data-f': key }, el('i', {}, photo(L, VIEW, 128, 128)), el('span', {}, name));
  const PANELS = {
    Cat: () => [el('div', { class: 'tm-designs' }, ...C.patterns.map(p => tile(p.name, cat().pattern === p.id, () => set({ pattern: p.id }), [tex(like({ pattern: p.id }))], 'p' + p.id)))],
    Colors: () => [row('Color', dots(C.colors, cat().color, id => set({ color: id }), 'c')), row('Eyes', dots(C.eyes, cat().eyes, id => set({ eyes: id }), 'e'))],
    Collar: () => [el('div', { class: 'tm-designs' }, ...C.collars.map(b => tile(b.name, collar === b.id, () => { collar = b.id; }, [tex(cat()), band(b.id, size)], 'b' + b.id)))]
  };
  function draw() {
    keep(); host.show({ ...scene(look(), true), pose: as() }); hold(root, () => {
      $('.tm-tl').replaceChildren(pill('Pixels', '', [8, 16].map(n => btn('', act(() => { size = n; }), { ...on(size === n), 'data-f': 'x' + n }, 'x' + n))));
      $('.tm-tr').replaceChildren(round('expand', 'Reset view', () => host.home()), round('speaker', 'Hear it', () => sing(IN.sound.cat, voice)));
      $('.tm-low').replaceChildren(pill('Pose', 'tm-views', ['Stand', 'Sit'].map((n, i) => btn('', () => { sit = !!i; draw(); }, { ...on(sit === !!i), 'data-f': n }, n))));
      $('.tm-head').replaceChildren(btn('g-btn g-btn--icon', () => { const o = was.pop(); if (o) take(o); draw(); }, { 'aria-label': 'Undo', title: 'Undo', disabled: !was.length, 'data-f': 'undo' }, icon('arrow_uturn_up_left')), btn('g-btn g-btn--primary tm-random', act(() => { code = W.resolveCat({ seed: newSeed() }).code; if (Math.random() < .5) collar = any(C.collars).id; }), { 'data-f': 'random' }, icon('dice'), 'Random'));
      $('.tm-tabs').replaceChildren(...Object.keys(PANELS).map(t => btn('', () => { tab = t; delete page.pages[t]; draw(); }, { role: 'tab', 'aria-selected': String(t === tab), 'data-f': 'tab' + t }, t)));
      $('.tm-slot').replaceChildren(el('span', { 'aria-hidden': 'true' }, 'Replaces'), menu(el, 'Replaces', SPOTS.map(s => ({ label: s[1] })), SPOTS.findIndex(s => s[0] === at), i => act(() => { at = SPOTS[i][0]; })(), { cols: 2, key: 'at' }));
      choices(PANELS[tab]());
    });
  }
  /* ---- My pack: every coat this cat, or only one, and the others as they are in the pack already, or else Pack Shack's own ---- */
  function save() {
    const old = read(host, 'pets/cats')?.coats || {}, coats = Object.fromEntries(C.coats.map(c => [c.id, at === 'all' || at === c.id ? code : old[c.id] || c.code])), it = { t: 'cat', name: 'Cats', params: { coats, collar, size }, pic: photo(look(), SMALL).toDataURL('image/png') };
    host.put({ 'pets/cats': it, 'pets/cries_cat': loud ? { t: 'cries', name: 'Cat cries', params: { voice } } : null });
  }
  function speak(y) { pull(); loud = y; host.put({ 'pets/cries_cat': y ? { t: 'cries', name: 'Cat cries', params: { voice } } : null }); }
  const mine = () => kitty(host, at);
  return { root, draw, speak, saved: () => { const L = mine(); return L && { ...scene(L, true), pose: as() }; }, flat: () => flat(look(), true), flatSaved: () => { const L = mine(); return L && flat(L, true); }, open() { pull(); draw(); }, get pad() { return $('.tm-low').offsetHeight + 16; } };
}
