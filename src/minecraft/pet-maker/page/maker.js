// The pets and wolf armor editor inside Pack Shack: Denise's page (the one the owner approved), fitted to the site and to My pack.
// static/pack-shack/shack.js loads it into #bench on /pack-shack/animals/pets/ and /animals/wolf-armor/ and keeps the pack (window.PackShack).
// One still screen: it writes the parts that static/pack-shack/still.js lays out (st-stage, st-tabs, st-body, st-go). MOVES: ../moves.mjs.
import W from './art.js'; import { clean, keyOf, coatOf, petName, armorName, wearName } from './items.js';
const IN = W.inside, COATS = IN.pack.COATS, LIST = W.animals(), GROUPS = W.accessories(), ARM = W.armors(), CATS = W.cats(), ELEMENTS = [{ id: 'none', name: 'None' }].concat(W.elements), KEY = 'grug.packshack.pets.v1';
const PACK = window.PackShack, bench = document.querySelector('#bench'), root = document.createElement('div'), ONLY = PACK.maker === 'wolf-armor';   // ONLY: the wolf armor page
const ic = n => window.GRUG.icon(n), $ = s => root.querySelector(s), newSeed = () => 1 + Math.floor(Math.random() * 99999), animal = id => LIST.find(a => a.id === id), ARMOR = 'wolf-armor/wolf_armor';

const TABS = { wolf: [['animal', 'Animal'], ['look', 'Look'], ['element', 'Element'], ['wear', 'Wear'], ['armor', 'Armor'], ['cries', 'Cries'], ['nine', 'Coats']], cat: [['coat', 'Coats'], ['look', 'Look'], ['wear', 'Collar'], ['cries', 'Cries']], armor: [['design', 'Design'], ['metal', 'Look'], ['test', 'Wear']] };

/* what is chosen */
let pet = W.resolve({ animal: 'tiger', color: 'orange', pattern: 'classic', seed: 21 }), pose = 'stand', yaw = 38, pitch = 18;
let on = 'main', main = pet.code, own = {}, wear = ['collar'], kin = 'cats', dye = 5, sounds = true, voice = 7, armor = null, plate = 'plate.iron.trim.7', dyed = false, crack = 0;
let kind = 'wolf', coat = 'tabby', fur = {}, band = 'collar', purr = true, tone = 11, tab = { wolf: 'animal', cat: 'coat', armor: 'design' }, shelfOf = 'head', roll = true, saved = {};   // tab: the choices on show. shelfOf: the accessories on show. roll: Random may pick an element. saved: the kinds that are in My pack just as they are here
CATS.coats.forEach(c => { fur[c.id] = c.code; });
const cat = () => W.resolveCat({ code: fur[coat], size: pet.size });   // armor: its code while it is on, plate: the last one worn. kin: the animals on show. on: the wolf coat being changed. own: coats with a pet of their own
const last = {};   // the pet each animal had when it was left
const keep = () => ({ code: main, own, size: pet.size, pose, wear, dye, sounds, voice, plate, dyed, kind, coat, fur, band, purr, tone, tab, roll, saved });
function take(o) {   // stored things go back into the page: keep only what this page writes
  if (!o || typeof o !== 'object') return;
  try { pet = W.resolve({ code: o.code, size: o.size }); main = pet.code; on = 'main'; } catch (e) { return; }
  kin = animal(pet.animal).group; pose = o.pose === 'sit' ? 'sit' : 'stand'; own = {};
  COATS.slice(1).forEach(c => { try { if (o.own && o.own[c[0]]) own[c[0]] = W.resolve(o.own[c[0]]).code; } catch (e) {} });
  if (Array.isArray(o.wear)) wear = Object.values(IN.dye.worn(o.wear.filter(w => IN.dye.WEAR.includes(w))));
  if (IN.dye.DYES[o.dye]) dye = o.dye; if (o.sounds === false) sounds = false; if (o.voice >= 1) voice = Math.floor(o.voice);
  try { if (o.plate) plate = W.resolveArmor(o.plate).code; dyed = !!o.dyed; } catch (e) {}
  if (o.kind === 'cat') kind = 'cat'; if (fur[o.coat]) coat = o.coat; if (CATS.collars.some(c => c.id === o.band)) band = o.band; if (o.purr === false) purr = false; if (o.tone >= 1) tone = Math.floor(o.tone);
  if (o.fur) CATS.coats.forEach(c => { try { fur[c.id] = W.resolveCat(o.fur[c.id]).code; } catch (e) {} });
  if (o.roll === false) roll = false; if (o.tab) for (const k in TABS) if (TABS[k].some(t => t[0] === o.tab[k])) tab[k] = o.tab[k];
  if (o.saved) saved = { wolf: !!o.saved.wolf, cat: !!o.saved.cat, armor: !!o.saved.armor };
}
function set(p) { pet = p; kin = animal(p.animal).group; last[p.animal] = p.code; if (on === 'main') main = p.code; else own[on] = p.code; draw(); }
const change = o => set(W.resolve(Object.assign({ animal: pet.animal, size: pet.size, seed: pet.seed, color: pet.color, pattern: pet.pattern, eyes: pet.eyes, state: pet.state, element: pet.element }, o)));
const first = (id, o) => W.resolve(last[id] ? Object.assign(W.resolve(last[id]), { code: '', state: pet.state, element: pet.element }, o) : Object.assign({ state: pet.state, element: pet.element, animal: id, color: animal(id).colors[0].id, pattern: animal(id).patterns[0].id, seed: 21 }, o));
const others = () => COATS.slice(1).map(c => c[0]).filter(c => own[c] && own[c] !== main);   // the coats that look different from the main pet
const chance = () => roll ? (Math.random() < 0.4 ? 'none' : W.elements[Math.floor(Math.random() * W.elements.length)].id) : null;   // an element for Random
const smith = o => { const a = W.resolveArmor(plate); plate = W.resolveArmor(Object.assign({ design: a.design, color: a.color, pattern: a.pattern, seed: a.seed }, o)).code; if (!ONLY) armor = plate; draw(); };

/* ---- My pack. One kind (the wolves, the cats, the armor) is added, saved and read back as a whole ---- */
const KINDS = ONLY ? ['armor'] : ['wolf', 'cat'], at = () => ONLY ? 'armor' : kind, inPack = k => k === 'armor' ? !!PACK.item(ARMOR) : k === 'cat' ? !!PACK.item('pets/cats') : COATS.some(c => PACK.item('pets/' + keyOf(c[0])));
function wanted(k) {   // { where it is kept: the thing, or null when it isn't wanted }
  const size = pet.size, suit = code => ({ t: 'wolf-armor', name: armorName(code), params: { code, size } });
  if (k === 'armor') return { [ARMOR]: suit(plate) };
  if (k === 'cat') return { 'pets/cats': { t: 'cat', name: 'Cats', params: { coats: { ...fur }, collar: band, size } }, 'pets/cries_cat': purr ? { t: 'cries', name: 'Cat cries', params: { voice: tone } } : null };
  const o = {}, look = others(); COATS.forEach(([c]) => { const code = c === 'main' ? main : look.includes(c) && own[c]; o['pets/' + keyOf(c)] = code ? { t: 'wolf', name: petName(code), params: { code, size } } : null; });
  o['pets/collar'] = wear.join() === 'collar' ? null : { t: 'wear', name: wearName(wear), params: { wear: wear.slice(), size } };   // the plain collar comes with every pet
  o['pets/cries'] = sounds ? { t: 'cries', name: 'Wolf cries', params: { voice } } : null; o[ARMOR] = armor ? suit(armor) : null; return o;
}
const sig = it => { const c = it && clean(it); return c ? JSON.stringify([c.t, c.params]) : ''; }, same = k => inPack(k) && Object.entries(wanted(k)).every(([key, it]) => sig(it) === sig(PACK.item(key)));
function photo(it) {   // the small picture in My pack
  const p = it.params, size = p.size, base = W.resolve({ code: main, size }), L = it.t === 'cat' ? [tex(W.resolveCat({ code: p.coats.tabby, size })), collar(p.collar, size)] : it.t === 'wolf' ? [tex(W.resolve({ code: p.code, size })), layer(wear, size)] : it.t === 'wear' ? [tex(base), layer(p.wear, size)] : it.t === 'wolf-armor' ? [tex(base), W.armor({ code: p.code, size }).base] : null;
  if (!L) return; const cv = document.createElement('canvas'); cv.width = cv.height = 96; put(cv, L, it.t === 'cat' ? { yaw: 36, pitch: 16, scale: 3.3 } : { yaw: 38, pitch: 16, scale: 3.5, x: -3, y: 2 }); it.pic = cv.toDataURL('image/png');
}
function add() {
  const k = at(), next = wanted(k), had = inPack(k); for (const [key, it] of Object.entries(next)) { const was = PACK.item(key); if (it && sig(it) === sig(was) && (was.pic || it.t === 'cries')) next[key] = was; else if (it) photo(it); }
  saved[k] = true; PACK.put(next, had ? 'Saved' : 'Added');
}
function pull(k) {   // from My pack into the page. Nothing there: the page stays as it is
  if (!inPack(k)) return; const get = key => { const it = PACK.item(key); return it && clean(it)?.params; };
  const suit = get(ARMOR); if (suit) plate = suit.code; if (k !== 'cat') armor = suit ? suit.code : null;
  if (k === 'armor') pet = W.resolve({ code: pet.code, size: suit.size });
  if (k === 'cat') { const c = get('pets/cats'), v = get('pets/cries_cat'); fur = { ...c.coats }; band = c.collar; purr = !!v; if (v) tone = v.voice; pet = W.resolve({ code: pet.code, size: c.size }); }
  if (k === 'wolf') {
    const have = COATS.map(c => [c[0], get('pets/' + keyOf(c[0]))]).filter(c => c[1]), m = have[0][1], c = get('pets/collar'), v = get('pets/cries');
    main = m.code; own = {}; have.slice(1).forEach(([id, p]) => { own[id] = p.code; }); wear = c ? c.wear : ['collar']; sounds = !!v; if (v) voice = v.voice; if (!own[on]) on = 'main'; pet = W.resolve({ code: own[on] || main, size: m.size }); kin = animal(pet.animal).group;
  }
}
function changed() { KINDS.forEach(k => { if (saved[k]) pull(k); }); draw(); }   // taken out or put back in My pack: follow, unless something here waits to be saved

/* pictures */
const kept = new Map();
function tex(p) { const k = p.size + p.code; if (!kept.has(k)) { if (kept.size > 240) kept.clear(); kept.set(k, p.code.startsWith('cat.') ? W.cat(p) : W.make(p)); } return kept.get(k); }
function put(cv, t, view) { const v = Object.assign({ width: cv.width, height: cv.height }, view); cv.getContext('2d').putImageData(new ImageData(W.render(t, v).data, v.width, v.height), 0, 0); }
const tint = () => IN.paint.hex(IN.dye.DYES[dye][1]), collar = (id, size) => Object.assign(W.catCollar(id, { size }), { tint: tint() }), layers = new Map();
function layer(list, size) { const k = JSON.stringify([list, size]); if (!layers.has(k)) { if (layers.size > 20) layers.clear(); const t = IN.dye.layer(list, size / 8); layers.set(k, { width: t.w, height: t.h, data: t.px }); } return { ...layers.get(k), tint: tint() }; }
let suit = null, suitKey = '';
function dressed() {   // the pet, what a dye colors, then the armor over both
  if (!ONLY && kind === 'cat') return [tex(cat()), collar(band, pet.size)];
  const L = [tex(pet), layer(wear, pet.size)], code = ONLY ? plate : armor; if (!code) return L;
  if (suitKey !== code + pet.size) { suit = W.armor({ code, size: pet.size }); suitKey = code + pet.size; }
  L.push(suit.base); if (dyed) L.push(Object.assign({ tint: tint() }, suit.overlay)); if (crack) L.push(suit.cracks[crack - 1]); return L;
}
let wait = 0, grab = null; const narrow = matchMedia('(max-width:860px)');
function stage() {   // drawn a little softer while it turns, sharp when it stands still
  if (!wait) wait = requestAnimationFrame(() => {
    wait = 0; const cv = $('.pm-stage canvas'), r = cv.getBoundingClientRect(); if (!r.width) return;
    const dpr = window.devicePixelRatio || 1, q = Math.min(dpr, 2, Math.sqrt((grab ? 3.5e5 : 1.6e6) / Math.max(1, r.width * r.height))), w = Math.max(1, Math.round(r.width * q)), h = Math.max(1, Math.round(r.height * q));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    /* the pet fits between the buttons, whichever way it is turned: how wide and high it gets, and where its middle is */
    let over = 0, under = 0; root.querySelectorAll('.pm-stage>.g-seg,.pm-stage>.g-btn').forEach(b => { const q = b.getBoundingClientRect(), top = q.top - r.top; if (top < r.height / 2) over = Math.max(over, top + q.height); else under = Math.max(under, r.height - top); });
    const near = narrow.matches ? 0.7 : 1; over = (over + 4) * near * h / r.height; under = (under + 4) * near * h / r.height;   // on a phone they stand in the corners, so the pet may come a little closer
    const isCat = !ONLY && kind === 'cat', [wide, high, mid] = isCat ? pose === 'sit' ? [32, 23, 1.5] : [41, 17.5, 0] : [32, 21.4, pose === 'sit' ? -0.5 : -1.25], s = Math.max(1, Math.min(w / wide, (h - over - under) / high));
    const L = dressed(), view = { yaw, pitch, pose, scale: s, y: (over - under) / 2 - mid * s }; if (MOVES) return life.show(cv, L, view, w, h);
    put(cv, L, view);
  });
}
/* While MOVES is on, the pet is alive: it blinks now and then, and its element glows slowly. Only the spots that change are drawn again, about 20 times a second.
   Nothing flashes: a glow takes 3 to 6 seconds to come and go. With reduced motion asked for, it all stays still. */
const life = MOVES ? (() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), LOOP = 6000, BLINK = [170, 90, 230], me = { of: null, shut: null, now: null, map: null, img: null, spots: null, lids: null }; let blinkAt = 0, was = 0;   // BLINK: closing, closed, opening
  function wake(t) { Object.assign(me, { of: t, shut: null, now: null, spots: null, lids: null, moves: !!(t.pet && t.pet.element && W.elements.find(e => e.id === t.pet.element).moves) }); blinkAt = performance.now() + 1800 + Math.random() * 2500; }
  function lid(now) { const t = now - blinkAt, soft = v => v * v * (3 - 2 * v); return t < 0 ? 0 : t < BLINK[0] ? soft(t / BLINK[0]) : t < BLINK[0] + BLINK[1] ? 1 : t < BLINK[0] + BLINK[1] + BLINK[2] ? 1 - soft((t - BLINK[0] - BLINK[1]) / BLINK[2]) : -1; }
  function live(now) {
    requestAnimationFrame(live); if (now - was < 45 || document.hidden || !me.map || wait) return;
    const T = me.of; if (calm.matches) { if (me.now) { me.now = null; stage(); } return; }
    let v = lid(now); const end = v < 0; if (end) { v = 0; blinkAt = now + 2600 + Math.random() * 4200; } if (!me.moves && !v && !end) return; was = now;
    if (!me.shut) me.shut = (T.pet ? W.make(Object.assign({}, T.pet, { blink: true })) : W.cat(Object.assign({}, T.cat, { blink: true }))).data;
    const A = T.data, S = me.shut, d = me.now || (me.now = new Uint8ClampedArray(A)), n = A.length / 4; if (me.moves) W.alive(T, now % LOOP / LOOP, d); else d.set(A);
    if (!me.lids) { me.lids = []; for (let i = 0; i < n * 4; i += 4) if (A[i] !== S[i] || A[i + 1] !== S[i + 1] || A[i + 2] !== S[i + 2]) me.lids.push(i); }
    if (v) for (const i of me.lids) for (let c = 0; c < 3; c++) d[i + c] += (S[i + c] - d[i + c]) * v;
    const at = me.map.at, lit = me.map.lit, px = me.img.data;
    if (!me.spots) { const may = new Uint8Array(n); for (const i of me.lids) may[i / 4] = 1; if (me.moves) may.fill(1); me.spots = []; for (let i = 0; i < at.length; i++) if (at[i] && may[at[i] - 1]) me.spots.push(i); }
    for (const i of me.spots) { const k = (at[i] - 1) * 4, o = i * 4, l = lit[i]; px[o] = d[k] * l; px[o + 1] = d[k + 1] * l; px[o + 2] = d[k + 2] * l; }
    if (me.spots.length) $('.pm-stage canvas').getContext('2d').putImageData(me.img, 0, 0);
  }
  me.show = (cv, L, view, w, h) => { if (me.of !== L[0]) wake(L[0]); if (me.now) L[0] = Object.assign({}, L[0], { data: me.now }); const out = W.render(L, { width: w, height: h, map: true, ...view }); me.img = new ImageData(out.data, w, h); me.map = out.map; me.spots = null; cv.getContext('2d').putImageData(me.img, 0, 0); };
  requestAnimationFrame(live); return me;
})() : null;

/* the page */
const press = (attr, on, inner, cls, label) => `<button type="button" ${attr}${cls ? ` class="${cls}"` : ''} aria-pressed="${!!on}"${label ? ` aria-label="${label}" title="${label}"` : ''}>${inner}</button>`;
const paint = s => `style="background:${s.length > 1 ? `linear-gradient(90deg,${s[0]} 50%,${s[1]} 50%)` : s[0]}"`, pill = (attr, on, name) => press(attr, on, name, 'g-pill' + (on ? ' g-pill--solid' : ' g-pill--line'));
root.className = 'pm st'; root.innerHTML = `<div class="pm-stage st-stage"><canvas tabindex="0" role="img" aria-label="${ONLY ? 'The armor' : 'The pet'} in 3D. Drag it, or use the arrow keys, to turn it."></canvas><div class="g-seg" data-box="pose"></div><div class="g-seg" data-box="size"></div><button type="button" class="g-btn g-btn--lg" data-random>${ic('dice')}Random</button></div>
  ${ONLY ? '' : '<div class="g-seg st-top" data-box="kind"></div>'}<div class="st-tabs" role="tablist" aria-label="What to change" data-box="tabs"></div><div class="st-body" data-box="choices"></div><div class="st-go" data-box="do"></div>`;
const body = $('.st-body');   // still.js moves it into its pages

/* Pictured choices. The buttons stay while the list is the same, so a picture is only swapped for its next one, a few at a time, and nothing blinks out */
const jobs = new Map(); let jobbing = 0;
function work() { jobbing = 0; const t = performance.now(); for (const [b, f] of jobs) { jobs.delete(b); if (b.isConnected) f(); if (performance.now() - t > 14) break; } if (jobs.size) jobbing = requestAnimationFrame(work); }
const FULL = { yaw: 38, pitch: 16, scale: 6.2, x: -5, y: 4 }, HEAD = { yaw: 20, pitch: 14, scale: 11, x: 32, y: 27 }, NECK = { yaw: 56, pitch: 24, scale: 8.6, x: 36, y: 14 }, CATV = { yaw: 36, pitch: 16, scale: 5.9, x: 0, y: 0 }, SIDE = { yaw: 52, pitch: 16, scale: 6.2, x: -3, y: 4 };
const tileBox = id => `<div class="pm-grid st-tiles" data-tiles="${id}"></div>`;
function tiles(id, attr, list) {   // list: { id, name, on, key: what the picture shows, pic: () => [what to draw, how] }
  const box = body.querySelector(`[data-tiles="${id}"]`), ids = attr + list.map(i => i.id).join(); if (box.dataset.ids !== ids) { box.dataset.ids = ids; box.innerHTML = list.map(i => press(`data-${attr}="${i.id}"`, false, `<canvas width="168" height="150"></canvas><span>${i.name}</span>`, 'pm-tile st-tile')).join(''); }
  list.forEach((i, n) => { const b = box.children[n]; b.setAttribute('aria-pressed', !!i.on); if (b.dataset.was === i.key) return; b.dataset.was = i.key; jobs.set(b, () => { const [t, v] = i.pic(); put(b.firstChild, t, v); }); });
  if (jobs.size && !jobbing) jobbing = requestAnimationFrame(work);
}
const petTile = (p, id, name, on, v) => ({ id, name, on, key: p.size + p.code, pic: () => [tex(p), v || FULL] }), ask = o => W.resolve(Object.assign({ animal: pet.animal, color: pet.color, pattern: pet.pattern, eyes: pet.eyes, seed: pet.seed, state: pet.state, element: pet.element, size: pet.size }, o));
const group = (name, inner, more) => `<div class="ps-group st-keep"><div class="pm-row"><h2 class="g-field-label">${name}</h2>${more || ''}</div>${inner}</div>`, long = (...a) => group(...a).replace(' st-keep', '');   // long: with pictures, which may go on on the next page
const pills = (k, list, now) => `<div class="ps-chips st-keep">${list.map(i => pill(`data-${k}="${i.id}"`, i.id === now, i.name)).join('')}</div>`, dots = (k, list, now) => `<div class="pm-swatches st-keep">${list.map(c => press(`data-${k}="${c.id}" ${paint(c.swatch)}`, c.id === now, '', 'ps-swatch', c.name)).join('')}</div>`;
const dyes = () => group('Try a dye', dots('dye', IN.dye.DYES.map((d, i) => ({ id: i, name: d[0], swatch: [d[1]] })), dye)), small = (attr, icon, word) => `<button type="button" class="g-btn g-btn--sm" ${attr}>${icon ? ic(icon) : ''}${word}</button>`;
const onoff = (id, name, is) => `<label class="ps-switch pm-row st-keep"><span class="g-field-label">${name}</span><input class="g-switch" type="checkbox" id="${id}" data-on="${id}"${is ? ' checked' : ''}></label>`;
const code = () => group(ONLY ? 'Armor code' : 'Pet code', `<div class="pm-code"><input class="g-input" id="code" aria-label="${ONLY ? 'Armor' : 'Pet'} code" autocomplete="off" autocapitalize="none" spellcheck="false"><button type="button" class="g-btn" data-copy>Copy</button></div>`, ONLY ? '' : small('data-save', '', 'Save texture'));
const metals = A => group('Metal', dots('metal', ARM.colors, A.color)) + group('Marks', pills('mark', ARM.patterns, A.pattern)), worn = () => group('Wear', `<div class="g-seg">${['New', 'Worn', 'Cracked', 'Broken'].map((n, i) => press(`data-crack="${i}"`, i === crack, n)).join('')}</div>`, pill('data-dyed="1"', dyed, 'Dyed')) + (dyed ? dyes() : '');
const designs = A => tiles('designs', 'design', ARM.designs.map(d => ({ id: d.id, name: d.name, on: (ONLY || armor) && d.id === A.design, key: [pet.size, pet.code, A.color, A.pattern, A.seed, dyed && dye].join(), pic: () => { const s = W.armor({ design: d.id, color: A.color, pattern: A.pattern, seed: A.seed, size: pet.size }); return [[tex(pet), s.base].concat(dyed ? Object.assign({ tint: tint() }, s.overlay) : []), SIDE]; } })));

/* Each tab: its frame, then its pictures. The frame is only written again when it changes */
const VIEW = {
  animal: () => [pills('kin', W.groups, kin) + tileBox('animals') + long('State', tileBox('states')), () => {
    tiles('animals', 'animal', W.groups.find(g => g.id === kin).animals.map(animal).map(a => petTile(a.id === pet.animal ? pet : first(a.id, { size: pet.size }), a.id, a.name, a.id === pet.animal)));
    tiles('states', 'state', W.states.map(s => petTile(ask({ state: s }), s, s[0].toUpperCase() + s.slice(1), s === pet.state))); }],
  look: () => { const isCat = kind === 'cat', a = isCat ? CATS : animal(pet.animal), now = isCat ? cat() : pet;
    return [group('Color', dots('color', a.colors, now.color)) + (isCat || pet.size === 16 && pet.state === 'living' && !pet.element ? group('Eyes', dots('eyes', a.eyes, now.eyes)) : '') + long('Pattern', tileBox('patterns')) + code(), () =>
      tiles('patterns', 'pattern', a.patterns.map(p => isCat ? petTile(W.resolveCat({ color: now.color, eyes: now.eyes, seed: now.seed, size: pet.size, pattern: p.id }), p.id, p.name, p.id === now.pattern, CATV) : petTile(ask({ pattern: p.id }), p.id, p.name, p.id === pet.pattern)))]; },
  element: () => [onoff('roll', 'Random picks an element too', roll) + tileBox('elements'), () => tiles('elements', 'element', ELEMENTS.map(e => petTile(ask({ element: e.id }), e.id, e.name, e.id === (pet.element || 'none'))))],
  wear: () => kind === 'cat' ? [tileBox('bands') + dyes(), () => tiles('bands', 'band', CATS.collars.map(c => ({ id: c.id, name: c.name, on: c.id === band, key: pet.size + cat().code + dye, pic: () => [[tex(cat()), collar(c.id, pet.size)], CATV] })))] :
    [pills('shelf', GROUPS, shelfOf) + tileBox('wear') + dyes(), () => tiles('wear', 'wear', GROUPS.find(g => g.id === shelfOf).items.map(w => ({ id: w.id, name: w.name, on: wear.includes(w.id), key: pet.size + pet.code + dye, pic: () => [[tex(pet), layer([w.id], pet.size)], shelfOf === 'head' || shelfOf === 'face' ? HEAD : shelfOf === 'neck' ? NECK : FULL] })))],
  armor: () => { const A = W.resolveArmor(plate); return [onoff('armor', 'Wolf armor', armor) + long('Design', tileBox('designs'), small('data-forge', 'dice', 'Random')) + (armor ? metals(A) + worn() : ''), () => designs(A)]; },
  cries: () => { const c = kind === 'cat', set = c ? IN.sound.cat : IN.sound, is = c ? purr : sounds; return [onoff(c ? 'purrs' : 'cries', 'New cries', is) + (is ? `<div class="ps-chips st-keep">${small(c ? 'data-tone' : 'data-voice', 'dice', 'Random')}${set.GROUPS.map((g, i) => small(`data-${c ? 'mew' : 'play'}="${i}"`, 'play', g[0])).join('')}</div><p class="g-small pm-note">${c ? 'Strays and ocelots' : 'Wild wolves'} make these too.</p>` : ''), () => {}]; },
  coat: () => [long('Eleven cat coats', tileBox('coats'), small('data-litter', 'dice', 'New cats')), () => tiles('coats', 'fur', CATS.coats.map(c => petTile(W.resolveCat({ code: fur[c.id], size: pet.size }), c.id, c.name, c.id === coat, CATV)))],
  nine: () => [long('Nine wolf coats, from 1.20.5', tileBox('nine'), `<div class="ps-chips">${own[on] ? small('data-same', '', 'Same as main') : ''}${small('data-mix', 'dice', 'Mix them')}</div>`), () => tiles('nine', 'coat', COATS.map(c => petTile(W.resolve({ code: own[c[0]] || main, size: pet.size }), c[0], c[0] === 'main' ? 'Main' : c[1], c[0] === on)))],
  design: () => [tileBox('designs'), () => designs(W.resolveArmor(plate))], metal: () => [metals(W.resolveArmor(plate)) + code(), () => {}], test: () => [worn(), () => {}]
};
/* Write new HTML around the pictures that are already there */
let framed = '', shownTab = '';
function frame(html, name) {
  if (framed !== html) { const old = {}; body.querySelectorAll('[data-tiles]').forEach(t => { old[t.dataset.tiles] = t; }); body.innerHTML = framed = html; body.querySelectorAll('[data-tiles]').forEach(t => { if (old[t.dataset.tiles]) t.replaceWith(old[t.dataset.tiles]); }); }
  const fresh = shownTab !== name; shownTab = name; return fresh;
}
const open = () => { if (window.PackStill) PackStill.go(tab[at()] !== 'look' && body.querySelector('.st-tile[aria-pressed=true]') || 0); };   // a new tab opens on the page with what is picked
function draw() {
  const k = at(), t = tab[k], f = document.activeElement, back = f && root.contains(f) && Object.keys(f.dataset)[0], val = back && f.dataset[back], box = (n, html) => { $(`[data-box=${n}]`).innerHTML = html; };
  root.dataset.kind = k; if (!ONLY) box('kind', press('data-kind="wolf"', kind === 'wolf', 'Wolf pets') + press('data-kind="cat"', kind === 'cat', 'Cats'));
  box('pose', press('data-pose="stand"', pose === 'stand', 'Stand') + press('data-pose="sit"', pose === 'sit', 'Sit')); box('size', press('data-size="8"', pet.size === 8, '8x') + press('data-size="16"', pet.size === 16, '16x'));
  box('tabs', TABS[k].map(q => `<button type="button" role="tab" data-tab="${q[0]}" aria-selected="${q[0] === t}" tabindex="${q[0] === t ? 0 : -1}">${q[1]}</button>`).join(''));
  const [html, fill] = VIEW[t](), fresh = frame(html, k + t); fill(); if ($('#code')) { $('#code').value = shown(); $('#code').removeAttribute('aria-invalid'); }
  const is = same(k), has = inPack(k); saved[k] = is;
  box('do', `${is ? `<button type="button" class="g-btn g-btn--ink g-btn--lg" data-mine>${ic('checkmark')}In my pack</button>` : `<button type="button" class="g-btn g-btn--ink g-btn--lg" data-keep>${ic(has ? 'checkmark' : 'backpack')}${has ? 'Save changes' : 'Add to my pack'}</button>`}` +
    (k === 'wolf' && is && others().length < 8 ? `<button type="button" class="g-btn g-btn--ghost" data-another>${ic('plus')}Another animal</button>` : '') + (k === 'armor' || k === 'wolf' && (armor || others().length) ? '<p class="g-small pm-note">Needs Java 1.20.5</p>' : ''));
  try { localStorage.setItem(KEY, JSON.stringify(keep())); } catch (e) {}
  if (fresh) open(); stage();
  if (back && !f.isConnected) { const el = root.querySelector(`[data-${back}="${val}"]`) || (/^(keep|mine|another)$/.test(back) && $('.st-go .g-btn--ink')); if (el) el.focus({ preventScroll: true }); }
}

const shown = () => ONLY ? plate : kind === 'cat' ? cat().code : pet.code;
function save() {   // the picture on its own
  const p = kind === 'cat' ? cat() : pet, a = document.createElement('a'), u = URL.createObjectURL(new Blob([W.png(tex(p))], { type: 'image/png' }));
  a.href = u; a.download = p.code.replace(/\./g, '-') + `-${p.size}x.png`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); PACK.say('Saved');
}

/* cries */
let ac = null, singing = null, turn = {};
function play(i, set = IN.sound, v0 = voice) {
  const g = set.GROUPS[i][1], n = turn[i] = turn[i] == null ? 0 : (turn[i] + 1) % g.length;
  ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
  const d = set.make(v0, g[n]), b = ac.createBuffer(1, d.length, IN.sound.RATE), s = ac.createBufferSource(), v = ac.createGain();
  b.getChannelData(0).set(d); s.buffer = b; v.gain.value = 0.3; s.connect(v); v.connect(ac.destination); if (singing) try { singing.stop(); } catch (e) {} singing = s; s.start();
}

/* every tap */
const stranger = () => { const used = COATS.map(c => W.resolve(own[c[0]] || main).animal), ids = LIST.map(a => a.id).filter(id => !used.includes(id)); return W.resolve({ animal: ids[Math.floor(Math.random() * ids.length)], seed: newSeed(), element: chance() }).code; };
const hammer = () => { let n = plate; while (n === plate) n = W.resolveArmor({ seed: newSeed() }).code; plate = n; if (!ONLY) armor = n; draw(); };
root.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if ('keep' in d) add();
  else if ('mine' in d) PACK.open();
  else if ('another' in d) { on = COATS.find(c => c[0] !== 'main' && !others().includes(c[0]))[0]; own[on] = stranger(); pet = W.resolve({ code: own[on], size: pet.size }); kin = animal(pet.animal).group; last[pet.animal] = pet.code; draw(); }
  else if (d.tab) { tab[at()] = d.tab; draw(); }
  else if (d.element) { roll = false; change({ element: d.element }); }   // picked by hand: Random keeps it
  else if (d.shelf) { shelfOf = d.shelf; draw(); if (window.PackStill) PackStill.go(0); }
  else if (d.pose) { pose = d.pose; draw(); }
  else if (d.size) { if (ONLY || kind === 'cat') { pet = W.resolve({ code: pet.code, size: +d.size }); draw(); } else change({ size: +d.size }); }
  else if (ONLY && 'random' in d) hammer();
  else if (d.animal) { if (d.animal !== pet.animal) set(first(d.animal, { size: pet.size })); }
  else if (d.coat) { on = d.coat; pet = W.resolve({ code: own[on] || main, size: pet.size }); kin = animal(pet.animal).group; draw(); }
  else if ('same' in d) { delete own[on]; pet = W.resolve({ code: main, size: pet.size }); draw(); }
  else if ('mix' in d) { const ids = LIST.map(a => a.id).filter(id => id !== W.resolve(main).animal); COATS.slice(1).forEach(c => { own[c[0]] = W.resolve({ animal: ids.splice(Math.floor(Math.random() * ids.length), 1)[0], seed: newSeed(), element: chance() }).code; }); pet = W.resolve({ code: own[on] || main, size: pet.size }); kin = animal(pet.animal).group; draw(); }
  else if (d.wear) { const g = GROUPS.find(q => q.items.some(i => i.id === d.wear)); wear = Object.values(IN.dye.worn(wear.filter(w => !g.items.some(i => i.id === w)).concat(wear.includes(d.wear) ? [] : d.wear))); draw(); }   // one of each kind
  else if (d.kind) { kind = d.kind; draw(); }
  else if (d.fur) { coat = d.fur; draw(); }
  else if ('litter' in d) { CATS.coats.forEach(c => { fur[c.id] = W.resolveCat({ seed: newSeed() }).code; }); draw(); }
  else if (d.band) { band = d.band; draw(); }
  else if ('tone' in d) { tone = newSeed(); turn = {}; draw(); play(0, IN.sound.cat, tone); }
  else if (d.mew) play(+d.mew, IN.sound.cat, tone);
  else if (kind === 'cat' && !ONLY && ('random' in d || d.color || d.pattern || d.eyes)) { const c = cat(); fur[coat] = W.resolveCat('random' in d ? { seed: newSeed() } : { color: d.color || c.color, pattern: d.pattern || c.pattern, eyes: d.eyes || c.eyes, seed: c.seed }).code; draw(); }
  else if (d.kin) { kin = d.kin; draw(); if (window.PackStill) PackStill.go(0); }
  else if (d.design) smith({ design: d.design }); else if (d.metal) smith({ color: d.metal }); else if (d.mark) smith({ pattern: d.mark });
  else if ('forge' in d) hammer();
  else if (d.crack) { crack = +d.crack; draw(); }
  else if (d.dyed) { dyed = !dyed; draw(); }
  else if (d.dye) { dye = +d.dye; draw(); }
  else if ('voice' in d) { voice = newSeed(); turn = {}; draw(); play(0); }
  else if (d.play) play(+d.play);
  else if ('random' in d) { let n = pet; while (n.code === pet.code) n = W.resolve({ animal: pet.animal, size: pet.size, seed: newSeed(), state: pet.state, element: roll ? chance() : pet.element }); set(n); }
  else if (d.color) change({ color: d.color, eyes: undefined });
  else if (d.pattern) change({ pattern: d.pattern });
  else if (d.state) change({ state: d.state });
  else if (d.eyes) change({ eyes: d.eyes });
  else if ('copy' in d) { const c = $('#code'); (navigator.clipboard ? navigator.clipboard.writeText(shown()) : Promise.reject()).then(() => PACK.say('Copied'), () => { c.focus(); c.select(); PACK.say('Selected'); }); }
  else if ('save' in d) save();
});
$('.st-tabs').addEventListener('keydown', e => { const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!by) return; const l = TABS[at()], n = (l.findIndex(t => t[0] === tab[at()]) + by + l.length) % l.length; e.preventDefault(); tab[at()] = l[n][0]; draw(); $('.st-tabs [aria-selected=true]').focus(); });
root.addEventListener('change', e => { const v = e.target.checked; if (e.target.id === 'code') return typed(e.target); if (e.target.id === 'roll') { roll = v; draw(); } if (e.target.id === 'cries') { sounds = v; draw(); } if (e.target.id === 'purrs') { purr = v; draw(); } if (e.target.id === 'armor') { armor = v ? plate : null; crack = 0; draw(); } });
function typed(box) {
  const v = box.value.trim().toLowerCase();
  try { if (ONLY) { plate = W.resolveArmor(v).code; draw(); } else if (v.startsWith('cat.')) { fur[coat] = W.resolveCat(v).code; kind = 'cat'; tab.cat = 'look'; draw(); } else { const p = W.resolve({ code: v, size: pet.size }); if (kind === 'cat') { kind = 'wolf'; tab.wolf = 'look'; } set(p); } }
  catch (x) { box.setAttribute('aria-invalid', 'true'); PACK.say(ONLY ? 'No armor has that code' : 'No pet has that code'); }
}
root.addEventListener('keydown', e => { if (e.target.id === 'code' && e.key === 'Enter') { e.preventDefault(); e.target.blur(); } });

const S = $('.pm-stage'), C = $('.pm-stage canvas');
S.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; grab = [e.clientX, e.clientY]; S.setPointerCapture(e.pointerId); });
S.addEventListener('pointermove', e => { if (!grab) return; yaw -= (e.clientX - grab[0]) * 0.6; if (e.pointerType !== 'touch') pitch = Math.max(-25, Math.min(75, pitch + (e.clientY - grab[1]) * 0.4)); grab = [e.clientX, e.clientY]; stage(); });
['pointerup', 'pointercancel'].forEach(n => S.addEventListener(n, () => { if (grab) { grab = null; stage(); } }));
C.addEventListener('keydown', e => { const k = { ArrowLeft: [8, 0], ArrowRight: [-8, 0], ArrowUp: [0, 6], ArrowDown: [0, -6] }[e.key]; if (!k) return; e.preventDefault(); yaw += k[0]; pitch = Math.max(-25, Math.min(75, pitch + k[1])); stage(); });

/* ---- start. My pack comes first, unless something here waits to be saved ---- */
function hash() {   // the pencil in My pack: #wolf_ashen, #collar, #cats, #wolf_armor
  const h = location.hash.slice(1); if (!h) return false; history.replaceState(null, '', location.pathname + location.search); if (ONLY) { pull('armor'); return true; }
  const c = coatOf(h), k = /^(cats?|cries_cat)$/.test(h) ? 'cat' : c || /^(collar|cries)$/.test(h) ? 'wolf' : ''; if (!k) return false;
  kind = k; if (c) on = c[0]; pull(k); return true;
}
try { take(JSON.parse(localStorage.getItem(KEY))); } catch (e) {}
{ const it = PACK.item(ARMOR), c = it && clean(it); armor = c ? c.params.code : null; }
KINDS.forEach(k => { if (saved[k]) pull(k); }); hash(); last[pet.animal] = pet.code;
bench.replaceChildren(root); draw(); requestAnimationFrame(open); new ResizeObserver(stage).observe(S); PACK.change = changed; window.addEventListener('hashchange', () => { if (hash()) { draw(); PACK.close(); } });
window.PackShackMaker = { state: keep, get idle() { return !wait; } };   // for tests
