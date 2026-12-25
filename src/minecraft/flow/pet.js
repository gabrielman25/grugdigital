// The pet part of the skin converter's way through (/skins/, see skins/kit/kit.js): pick an animal, and it stands beside your character. A short version of
// Pack Shack's pet maker (../pet-maker), on the same pictures and the same things in My pack, so a pet made here can be changed further over there.
import W from '../pet-maker/page/art.js'; import { clean, petName, armorName, wearName } from '../pet-maker/page/items.js'; import { any, el, icon, on, btn, round, row, pill, hold, bench } from './ui.js';
const IN = W.inside, M = IN.model, LIST = W.groups.flatMap(g => g.animals.map(id => W.animals().find(a => a.id === id))), GROUPS = W.accessories(), ARM = W.armors(), SUIT = 'wolf-armor/wolf_armor', KEY = 'grug.flow.pet.v1';
const newSeed = () => 1 + Math.floor(Math.random() * 99999), animal = id => LIST.find(a => a.id === id);

/* host: { items(), put({ 'pets/wolf': thing or null }), back(), next(), show(what) }. show gets { layers, poses, pose } for the 3D picture, or null: no pet */
export function pets(host) {
  let pet = W.resolve({ animal: 'tiger', color: 'orange', pattern: 'classic', seed: 21 }), wear = ['collar'], plate = 'plate.iron.trim.7', suit = false, voice = 7, loud = true, sit = false, tab = 'Animal'; const last = {}, was = [];
  const now = () => ({ code: pet.code, size: pet.size, wear: [...wear], plate, suit, voice }), keep = () => { try { localStorage.setItem(KEY, JSON.stringify({ ...now(), sit })); } catch { } };
  function take(o) { try { pet = W.resolve({ code: o.code, size: o.size === 8 ? 8 : 16 }); if (Array.isArray(o.wear)) wear = Object.values(IN.dye.worn(o.wear.filter(w => IN.dye.WEAR.includes(w)))); if (o.plate) plate = W.resolveArmor(o.plate).code; suit = !!o.suit; if (o.voice >= 1) voice = Math.floor(o.voice); sit = !!o.sit; } catch { } }
  const get = k => { const it = host.items()[k]; return it && clean(it)?.params; }, had = () => !!get('pets/wolf');
  function pull() { const w = get('pets/wolf'); if (!w) return; const c = get('pets/collar'), a = get(SUIT), v = get('pets/cries'); take({ ...w, wear: c ? c.wear : ['collar'], plate: a ? a.code : plate, suit: !!a, voice: v ? v.voice : voice, sit }); loud = !!v; }
  try { take(JSON.parse(localStorage.getItem(KEY)) || {}); } catch { } pull();

  /* ---- the pictures ---- */
  const kept = new Map(), tex = p => { const k = p.size + p.code; if (!kept.has(k)) { if (kept.size > 90) kept.clear(); kept.set(k, W.make(p)); } return kept.get(k); }, red = IN.paint.hex(IN.dye.DYES[5][1]);
  const worn = (list, size) => { const t = IN.dye.layer(list, size / 8); return { width: t.w, height: t.h, data: t.px, tint: red }; }, armor = (code, size) => W.armor({ code, size }).base;
  const boxes = grow => M.BOXES.map(b => ({ at: b.at, faces: M.faces(b, grow) })), dyed = t => { if (!t.tint) return t.data; const d = new Uint8Array(t.data); for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) d[i + k] = d[i + k] * t.tint[k] / 255; return d; };
  const scene = (p, list, plates) => [tex(p), worn(list, p.size), ...(plates ? [armor(plates, p.size)] : [])].map((t, i) => ({ width: t.width, height: t.height, data: dyed(t), boxes: boxes(t.grow || i * .01) }));
  const picture = () => ({ layers: scene(pet, wear, suit && plate), poses: M.POSES, pose: sit ? 'sit' : 'stand' });
  function saved() { const w = get('pets/wolf'); if (!w) return null; const c = get('pets/collar'), a = get(SUIT); return { layers: scene(W.resolve(w), c ? c.wear : ['collar'], a && a.code), poses: M.POSES, pose: sit ? 'sit' : 'stand' }; }
  function photo(L, view = { yaw: 38, pitch: 16, scale: 3.5, x: -3, y: 2 }, w = 96, h = 96) { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').putImageData(new ImageData(W.render(L, { width: w, height: h, ...view }).data, w, h), 0, 0); return c; }

  /* ---- the page ---- */
  const { root, $, page, choices } = bench('', { tab: () => tab, draw: () => draw(), back: () => host.back(), next: () => { save(); host.next(); } });
  const step = () => { was.push(now()); if (was.length > 40) was.shift(); }, act = f => () => { step(); f(); draw(); };
  const set = o => { pet = W.resolve({ animal: pet.animal, size: pet.size, seed: pet.seed, color: pet.color, pattern: pet.pattern, eyes: pet.eyes, state: pet.state, element: pet.element, ...o }); last[pet.animal] = pet.code; };
  const first = (a, size = pet.size) => W.resolve(last[a.id] ? { ...W.resolve(last[a.id]), code: '', size } : { animal: a.id, color: a.colors[0].id, pattern: a.patterns[0].id, seed: 21, size });
  const smith = o => { const a = W.resolveArmor(plate); plate = W.resolveArmor({ design: a.design, color: a.color, pattern: a.pattern, seed: a.seed, ...o }).code; suit = true; };
  const seg = (L, at, pick) => el('div', { class: 'tm-seg' }, ...L.map(x => btn('', act(() => pick(x.id)), { ...on(x.id === at), 'data-f': 's' + x.id }, x.name)));
  const dots = (L, at, pick, of = '') => el('div', { class: 'tm-colors' }, ...L.map(c => btn('tm-color', act(() => pick(c.id)), { ...on(c.id === at), title: c.name, 'aria-label': c.name, 'data-f': 'c' + of + c.id, style: `background:${c.swatch.length > 1 ? `linear-gradient(90deg,${c.swatch[0]} 50%,${c.swatch[1]} 50%)` : c.swatch[0]}` })));
  const tile = (name, pressed, go, L, key) => btn('tm-design', go, { ...on(pressed), 'data-f': key }, el('i', {}, photo(L, { yaw: 38, pitch: 16, scale: 4.7, x: -4, y: 3 }, 128, 128)), el('span', {}, name));
  const PANELS = {
    Animal: () => [el('div', { class: 'tm-designs' }, ...LIST.map(a => tile(a.name, a.id === pet.animal, act(() => { pet = first(a); last[a.id] = pet.code; }), tex(a.id === pet.animal ? W.resolve({ code: pet.code, size: 16 }) : first(a, 16)), a.id)))],
    Colors: () => { const a = animal(pet.animal); return [row('Color', dots(a.colors, pet.color, id => set({ color: id, eyes: undefined }))), row('Pattern', seg(a.patterns, pet.pattern, id => set({ pattern: id }))), ...(pet.size === 16 && pet.state === 'living' ? [row('Eyes', dots(a.eyes, pet.eyes, id => set({ eyes: id }), 'eyes'))] : []), row('Kind', seg(W.states.map(s => ({ id: s, name: s[0].toUpperCase() + s.slice(1) })), pet.state, id => set({ state: id })))]; },
    // one of each kind, as in the game's one collar picture
    Clothes: () => GROUPS.map(g => row(g.name, el('div', { class: 'tm-seg' }, ...g.items.map(w => btn('', act(() => { wear = Object.values(IN.dye.worn(wear.filter(x => !g.items.some(i => i.id === x)).concat(wear.includes(w.id) ? [] : w.id))); }), { ...on(wear.includes(w.id)), 'data-f': 'w' + w.id }, w.name))))),
    Armor: () => { const a = W.resolveArmor(plate), at = suit ? a : {}; return [row('Armor', seg([{ id: '', name: 'None' }, ...ARM.designs], suit ? a.design : '', id => id ? smith({ design: id }) : suit = false)), ...(suit ? [row('Color', dots(ARM.colors, at.color, id => smith({ color: id }))), row('Pattern', seg(ARM.patterns, at.pattern, id => smith({ pattern: id })))] : [])]; }
  };
  function draw() {
    keep(); host.show(picture()); hold(root, () => {
      $('.tm-tl').replaceChildren(pill('Pixels', '', [8, 16].map(n => btn('', act(() => set({ size: n })), { ...on(pet.size === n), 'data-f': 'x' + n }, 'x' + n))));
      $('.tm-tr').replaceChildren(round('expand', 'Reset view', () => host.home()), round('speaker', 'Hear it', () => sing()));
      $('.tm-low').replaceChildren(pill('Pose', 'tm-views', ['Stand', 'Sit'].map((n, i) => btn('', () => { sit = !!i; draw(); }, { ...on(sit === !!i), 'data-f': n }, n))));
      $('.tm-head').replaceChildren(btn('g-btn g-btn--icon', () => { const o = was.pop(); if (o) take({ ...o, sit }); draw(); }, { 'aria-label': 'Undo', title: 'Undo', disabled: !was.length, 'data-f': 'undo' }, icon('arrow_uturn_up_left')), btn('g-btn g-btn--primary tm-random', act(random), { 'data-f': 'random' }, icon('dice'), 'Random'));
      $('.tm-tabs').replaceChildren(...Object.keys(PANELS).map(t => btn('', () => { tab = t; delete page.pages[t]; draw(); }, { role: 'tab', 'aria-selected': String(t === tab), 'data-f': 'tab' + t }, t)));
      choices(PANELS[tab]());
    });
  }
  function random() { const a = any(LIST.filter(x => x.id !== pet.animal)); pet = W.resolve({ animal: a.id, size: pet.size, seed: newSeed() }); last[a.id] = pet.code; wear = Object.values(IN.dye.worn(Math.random() < .3 ? ['collar'] : GROUPS.filter(g => Math.random() < .45).map(g => any(g.items).id))); delete page.pages.Animal; }

  /* ---- My pack ---- */
  const look = () => [tex(pet), worn(wear, pet.size), ...(suit ? [armor(plate, pet.size)] : [])];
  function save() {
    const size = pet.size, base = tex(pet), pic = L => photo(L).toDataURL('image/png'), bare = [base, worn(wear, size)], suited = suit ? armor(plate, size) : null, put = {};
    const thing = (t, name, params, L) => { const it = { t, name, params }; if (L) it.pic = pic(L); return it; };
    put['pets/wolf'] = thing('wolf', petName(pet.code), { code: pet.code, size }, bare); put['pets/collar'] = wear.join() === 'collar' ? null : thing('wear', wearName(wear), { wear: [...wear], size }, bare);
    put['pets/cries'] = loud ? thing('cries', 'Wolf cries', { voice }) : null;   // a new voice for the wolves, unless it was taken out on the last screen
    put[SUIT] = suited ? thing('wolf-armor', armorName(plate), { code: plate, size }, [base, suited]) : null; host.put(put);
  }

  /* ---- its voice, made here too ---- */
  let ac = null, at = 0, singing = null; function sing() { const g = IN.sound.GROUPS[at++ % IN.sound.GROUPS.length][1]; ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); const d = IN.sound.make(voice, g[0]), b = ac.createBuffer(1, d.length, IN.sound.RATE), s = ac.createBufferSource(), v = ac.createGain(); b.getChannelData(0).set(d); s.buffer = b; v.gain.value = .3; s.connect(v); v.connect(ac.destination); try { singing?.stop(); } catch { } singing = s; s.start(); }

  /* the voice in the pack or not: from the last screen */
  function speak(on) { pull(); loud = on; host.put({ 'pets/cries': on ? { t: 'cries', name: 'Wolf cries', params: { voice } } : null }); }
  const flat = L => photo(L.map(l => ({ ...l })), { yaw: 38, pitch: 16, scale: 14, x: -12, y: 8 }, 384, 384);   // without a graphics card: a picture of it
  return { root, draw, saved, speak, flat: () => flat(look()), flatSaved: () => { const w = get('pets/wolf'), c = get('pets/collar'), a = get(SUIT); return w ? flat([tex(W.resolve(w)), worn(c ? c.wear : ['collar'], w.size), ...(a ? [armor(a.code, w.size)] : [])]) : null; }, had, open() { pull(); draw(); }, get pad() { return $('.tm-low').offsetHeight + 16; } };
}
