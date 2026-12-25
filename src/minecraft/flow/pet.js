// The wolf part of the skin converter's way through (/skins/, see skins/kit/kit.js): pick an animal, and it stands beside your character. A short version of
// Pack Shack's pet maker (../pet-maker), on the same pictures and the same things in My pack, so a pet made here can be changed further over there. Its armor is the next part (plate.js).
import { petName, wearName } from '../pet-maker/page/items.js'; import { W, IN, SUIT, newSeed, read, tex, worn, armor, scene, photo, flat, sing } from './animals.js'; import { any, el, icon, on, btn, round, row, pill, hold, bench } from './ui.js';
const LIST = W.groups.flatMap(g => g.animals.map(id => W.animals().find(a => a.id === id))), GROUPS = W.accessories(), KEY = 'grug.flow.pet.v1', animal = id => LIST.find(a => a.id === id);
/* the wolf in the pack with all it has on, for the other parts, or null */
export function wolf(host) { const w = read(host, 'pets/wolf'); if (!w) return null; const c = read(host, 'pets/collar'), a = read(host, SUIT); return [tex(W.resolve(w)), worn(c ? c.wear : ['collar'], w.size), ...(a ? [armor(a.code, w.size)] : [])]; }

/* host: { items(), put({ 'pets/wolf': thing or null }), back(), next(), show(what) }. show gets { layers, poses, pose } for the 3D picture, or null: no pet */
export function pets(host) {
  let pet = W.resolve({ animal: 'tiger', color: 'orange', pattern: 'classic', seed: 21 }), wear = ['collar'], voice = 7, loud = true, sit = false, tab = 'Animal'; const last = {}, was = [];
  const now = () => ({ code: pet.code, size: pet.size, wear: [...wear], voice }), keep = () => { try { localStorage.setItem(KEY, JSON.stringify({ ...now(), sit })); } catch { } };
  function take(o) { if (o?.code) try { pet = W.resolve({ code: o.code, size: o.size === 8 ? 8 : 16 }); if (Array.isArray(o.wear)) wear = Object.values(IN.dye.worn(o.wear.filter(w => IN.dye.WEAR.includes(w)))); if (o.voice >= 1) voice = Math.floor(o.voice); sit = !!o.sit; } catch { } }
  const get = k => read(host, k);
  function pull() { const w = get('pets/wolf'); if (!w) return; const c = get('pets/collar'), v = get('pets/cries'); take({ ...w, wear: c ? c.wear : ['collar'], voice: v ? v.voice : voice, sit }); loud = !!v; }
  try { take(JSON.parse(localStorage.getItem(KEY)) || {}); } catch { } pull();

  /* ---- the pictures ---- */
  const look = () => [tex(pet), worn(wear, pet.size)], as = () => sit ? 'sit' : 'stand', saved = () => { const L = wolf(host); return L && { ...scene(L), pose: as() }; };

  /* ---- the page ---- */
  const { root, $, page, choices } = bench('', { tab: () => tab, draw: () => draw(), back: () => host.back(), next: () => { save(); host.next(); } });
  const step = () => { was.push(now()); if (was.length > 40) was.shift(); }, act = f => () => { step(); f(); draw(); };
  const set = o => { pet = W.resolve({ animal: pet.animal, size: pet.size, seed: pet.seed, color: pet.color, pattern: pet.pattern, eyes: pet.eyes, state: pet.state, element: pet.element, ...o }); last[pet.animal] = pet.code; };
  const first = (a, size = pet.size) => W.resolve(last[a.id] ? { ...W.resolve(last[a.id]), code: '', size, element: pet.element } : { animal: a.id, color: a.colors[0].id, pattern: a.patterns[0].id, seed: 21, size, element: pet.element });   // another animal keeps the element
  const seg = (L, at, pick) => el('div', { class: 'tm-seg' }, ...L.map(x => btn('', act(() => pick(x.id)), { ...on(x.id === at), 'data-f': 's' + x.id }, x.name)));
  const dots = (L, at, pick, of = '') => el('div', { class: 'tm-colors' }, ...L.map(c => btn('tm-color', act(() => pick(c.id)), { ...on(c.id === at), title: c.name, 'aria-label': c.name, 'data-f': 'c' + of + c.id, style: `background:${c.swatch.length > 1 ? `linear-gradient(90deg,${c.swatch[0]} 50%,${c.swatch[1]} 50%)` : c.swatch[0]}` })));
  const tile = (name, pressed, go, L, key) => btn('tm-design', go, { ...on(pressed), 'data-f': key }, el('i', {}, photo(L, { yaw: 38, pitch: 16, scale: 4.7, x: -4, y: 3 }, 128, 128)), el('span', {}, name));
  const PANELS = {
    Animal: () => [el('div', { class: 'tm-designs' }, ...LIST.map(a => tile(a.name, a.id === pet.animal, act(() => { pet = first(a); last[a.id] = pet.code; }), tex(a.id === pet.animal ? W.resolve({ code: pet.code, size: 16 }) : first(a, 16)), a.id)))],
    Element: () => [el('div', { class: 'tm-designs' }, ...[{ id: 'none', name: 'None' }, ...W.elements].map(e => tile(e.name, e.id === (pet.element || 'none'), act(() => set({ element: e.id })), tex(W.resolve({ animal: pet.animal, seed: pet.seed, color: pet.color, pattern: pet.pattern, eyes: pet.eyes, state: pet.state, size: 16, element: e.id })), 'e' + e.id)))],
    Colors: () => { const a = animal(pet.animal); return [row('Color', dots(a.colors, pet.color, id => set({ color: id, eyes: undefined }))), row('Pattern', seg(a.patterns, pet.pattern, id => set({ pattern: id }))), ...(pet.size === 16 && pet.state === 'living' && !pet.element ? [row('Eyes', dots(a.eyes, pet.eyes, id => set({ eyes: id }), 'eyes'))] : []), row('Kind', seg(W.states.map(s => ({ id: s, name: s[0].toUpperCase() + s.slice(1) })), pet.state, id => set({ state: id })))]; },
    // one of each kind, as in the game's one collar picture
    Clothes: () => GROUPS.map(g => row(g.name, el('div', { class: 'tm-seg' }, ...g.items.map(w => btn('', act(() => { wear = Object.values(IN.dye.worn(wear.filter(x => !g.items.some(i => i.id === x)).concat(wear.includes(w.id) ? [] : w.id))); }), { ...on(wear.includes(w.id)), 'data-f': 'w' + w.id }, w.name)))))
  };
  function draw() {
    keep(); host.show({ ...scene(look()), pose: as() }); hold(root, () => {
      $('.tm-tl').replaceChildren(pill('Pixels', '', [8, 16].map(n => btn('', act(() => set({ size: n })), { ...on(pet.size === n), 'data-f': 'x' + n }, 'x' + n))));
      $('.tm-tr').replaceChildren(round('expand', 'Reset view', () => host.home()), round('speaker', 'Hear it', () => sing(IN.sound, voice)));
      $('.tm-low').replaceChildren(pill('Pose', 'tm-views', ['Stand', 'Sit'].map((n, i) => btn('', () => { sit = !!i; draw(); }, { ...on(sit === !!i), 'data-f': n }, n))));
      $('.tm-head').replaceChildren(btn('g-btn g-btn--icon', () => { const o = was.pop(); if (o) take({ ...o, sit }); draw(); }, { 'aria-label': 'Undo', title: 'Undo', disabled: !was.length, 'data-f': 'undo' }, icon('arrow_uturn_up_left')), btn('g-btn g-btn--primary tm-random', act(random), { 'data-f': 'random' }, icon('dice'), 'Random'));
      $('.tm-tabs').replaceChildren(...Object.keys(PANELS).map(t => btn('', () => { tab = t; delete page.pages[t]; draw(); }, { role: 'tab', 'aria-selected': String(t === tab), 'data-f': 'tab' + t }, t)));
      choices(PANELS[tab]());
    });
  }
  function random() { const a = any(LIST.filter(x => x.id !== pet.animal)); pet = W.resolve({ animal: a.id, size: pet.size, seed: newSeed(), element: Math.random() < .5 ? any(W.elements).id : 'none' }); last[a.id] = pet.code; wear = Object.values(IN.dye.worn(Math.random() < .3 ? ['collar'] : GROUPS.filter(g => Math.random() < .45).map(g => any(g.items).id))); delete page.pages.Animal; delete page.pages.Element; }

  /* ---- My pack ---- */
  function save() {
    const size = pet.size, base = tex(pet), pic = L => photo(L).toDataURL('image/png'), bare = [base, worn(wear, size)], put = {};
    const thing = (t, name, params, L) => { const it = { t, name, params }; if (L) it.pic = pic(L); return it; };
    put['pets/wolf'] = thing('wolf', petName(pet.code), { code: pet.code, size }, bare); put['pets/collar'] = wear.join() === 'collar' ? null : thing('wear', wearName(wear), { wear: [...wear], size }, bare);
    put['pets/cries'] = loud ? thing('cries', 'Wolf cries', { voice }) : null;   // a new voice for the wolves, unless it was taken out on the last screen
    host.put(put);
  }

  /* the voice in the pack or not: from the last screen */
  function speak(on) { pull(); loud = on; host.put({ 'pets/cries': on ? { t: 'cries', name: 'Wolf cries', params: { voice } } : null }); }
  return { root, draw, saved, speak, flat: () => flat(look()), flatSaved: () => { const L = wolf(host); return L && flat(L); }, open() { pull(); draw(); }, get pad() { return $('.tm-low').offsetHeight + 16; } };
}
