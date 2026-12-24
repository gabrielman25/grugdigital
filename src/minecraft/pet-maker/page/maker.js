// The pets and wolf armor editor inside Pack Shack: Denise's page (the one the owner approved), fitted to the site and to My pack.
// static/pack-shack/shack.js loads it into #bench on /pack-shack/animals/pets/ and /animals/wolf-armor/ and keeps the pack (window.PackShack).
import W from './art.js'; import { clean, keyOf, coatOf, petName, armorName, wearName } from './items.js';
const IN = W.inside, COATS = IN.pack.COATS, LIST = W.animals(), GROUPS = W.accessories(), ARM = W.armors(), CATS = W.cats(), KEY = 'grug.packshack.pets.v1';
const PACK = window.PackShack, bench = document.querySelector('#bench'), root = document.createElement('div'), ONLY = PACK.maker === 'wolf-armor';   // ONLY: the wolf armor page
const ic = n => window.GRUG.icon(n), $ = s => root.querySelector(s), newSeed = () => 1 + Math.floor(Math.random() * 99999), animal = id => LIST.find(a => a.id === id), ARMOR = 'wolf-armor/wolf_armor';

const phone = matchMedia('(max-width:820px)');

/* what is chosen */
let pet = W.resolve({ animal: 'tiger', color: 'orange', pattern: 'classic', seed: 21 }), pose = 'stand', yaw = 38, pitch = 18;
let on = 'main', main = pet.code, own = {}, wear = ['collar'], kin = 'cats', dye = 5, sounds = true, voice = 7, armor = null, plate = 'plate.iron.trim.7', dyed = false, crack = 0;
let kind = 'wolf', coat = 'tabby', fur = {}, band = 'collar', purr = true, tone = 11, saved = {};   // saved: the kinds that are in My pack just as they are here
CATS.coats.forEach(c => { fur[c.id] = c.code; });
const cat = () => W.resolveCat({ code: fur[coat], size: pet.size });   // armor: its code while it is on, plate: the last one worn. kin: the animals on show. on: the wolf coat being changed. own: coats with a pet of their own
const last = {};   // the pet each animal had when it was left
const keep = () => ({ code: main, own, size: pet.size, pose, wear, dye, sounds, voice, plate, dyed, kind, coat, fur, band, purr, tone, saved });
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
  if (o.saved) saved = { wolf: !!o.saved.wolf, cat: !!o.saved.cat, armor: !!o.saved.armor };
}
function set(p) { pet = p; kin = animal(p.animal).group; last[p.animal] = p.code; if (on === 'main') main = p.code; else own[on] = p.code; draw(); }
const change = o => set(W.resolve(Object.assign({ animal: pet.animal, size: pet.size, seed: pet.seed, color: pet.color, pattern: pet.pattern, eyes: pet.eyes, state: pet.state }, o)));
const first = (id, o) => W.resolve(last[id] ? Object.assign(W.resolve(last[id]), { code: '', state: pet.state }, o) : Object.assign({ state: pet.state, animal: id, color: animal(id).colors[0].id, pattern: animal(id).patterns[0].id, seed: 21 }, o));
const others = () => COATS.slice(1).map(c => c[0]).filter(c => own[c] && own[c] !== main);   // the coats that look different from the main pet
const smith = o => { const a = W.resolveArmor(plate); plate = W.resolveArmor(Object.assign({ design: a.design, color: a.color, pattern: a.pattern, seed: a.seed }, o)).code; if (armor) armor = plate; draw(); };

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
function tex(p) { const k = p.size + p.code; if (!kept.has(k)) { if (kept.size > 90) kept.clear(); kept.set(k, p.code.startsWith('cat.') ? W.cat(p) : W.make(p)); } return kept.get(k); }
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
let wait = 0, grab = null, sharp = 0;
function stage() {   // drawn a little softer while it turns, sharp when it stands still
  if (!wait) wait = requestAnimationFrame(() => {
    wait = 0; const cv = $('.pm-stage canvas'), r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1, q = Math.min(dpr, 2, Math.sqrt((grab ? 3.5e5 : 1.6e6) / Math.max(1, r.width * r.height))), w = Math.max(1, Math.round(r.width * q)), h = Math.max(1, Math.round(r.height * q)), cats = !ONLY && kind === 'cat';
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    put(cv, dressed(), { yaw, pitch, pose, scale: cats ? Math.min(w / 33, h / 27) : Math.min(w / 30, h / (phone.matches ? 30 : 27)), y: cats ? 0 : h * (phone.matches ? -0.01 : 0.045) });
  });
}

/* the page */
const press = (attr, on, inner, cls, label) => `<button type="button" ${attr}${cls ? ` class="${cls}"` : ''} aria-pressed="${!!on}"${label ? ` aria-label="${label}" title="${label}"` : ''}>${inner}</button>`;
const paint = s => `style="background:${s.length > 1 ? `linear-gradient(90deg,${s[0]} 50%,${s[1]} 50%)` : s[0]}"`, pill = (attr, on, name) => press(attr, on, name, 'g-pill' + (on ? ' g-pill--solid' : ' g-pill--line'));
const group = (name, inner) => `<div class="ps-group"><h2 class="g-field-label">${name}</h2>${inner}</div>`, tiles = (list, attr) => list.map(([id, name]) => press(`${attr}="${id}"`, false, `<canvas width="168" height="150"></canvas>${name}`, 'pm-tile')).join('');
const dyes = () => `<div class="ps-swatches">${IN.dye.DYES.map((d, i) => press(`data-dye="${i}" style="background:${d[1]}"`, i === dye, '', 'ps-swatch', d[0])).join('')}</div>`;
root.className = 'pm'; root.innerHTML = `${ONLY ? '' : '<div class="g-seg pm-kinds" data-box="kind"></div>'}
  <div class="ps-bench"><div class="ps-stage pm-stage"><canvas tabindex="0" role="img" aria-label="${ONLY ? 'The armor' : 'The pet'} in 3D. Drag it, or use the arrow keys, to turn it."></canvas><div class="g-seg" data-box="pose"></div><div class="g-seg" data-box="size"></div><button type="button" class="g-btn g-btn--lg" data-random>${ic('dice')}Random</button></div>
  <div class="ps-panel g-card"><div data-box="choices" class="ps-panel"></div>
    <div class="ps-group"><label class="g-field-label" for="code">${ONLY ? 'Armor' : 'Pet'} code</label><div class="pm-code"><textarea class="g-input" id="code" rows="2" autocomplete="off" autocapitalize="none" spellcheck="false"></textarea><button type="button" class="g-btn" data-copy>Copy</button></div>${ONLY ? '' : '<button type="button" class="g-btn g-btn--sm pm-save" data-save>Save this texture</button>'}</div>
    <div class="ps-do" data-box="do"></div></div></div>` + (ONLY ? '' : `
  <section class="g-card pm-animals" data-for="wolf"><div class="pm-row"><h2 class="g-field-label">Animal</h2><div class="ps-chips" data-box="kin"></div></div><div class="pm-grid" data-box="animals">${tiles(W.groups.flatMap(g => g.animals.map(animal)).map(a => [a.id, a.name]), 'data-animal')}</div></section>
  <div class="pm-two" data-for="wolf"><section class="g-card pm-dye"><h2 class="g-field-label">Accessories, dyed in the game</h2><div class="pm-wear" data-box="wear"></div><h2 class="g-field-label">Try a dye</h2><div data-box="dye"></div></section>
  <div class="pm-side"><section class="g-card pm-armor" data-box="armor"></section><section class="g-card" data-box="cries"></section></div></div>
  <section class="g-card pm-animals" data-for="wolf"><div class="pm-row"><h2 class="g-field-label">Nine wolf coats, from 1.20.5</h2><div class="ps-chips"><button type="button" class="g-btn g-btn--sm" data-same>Same as main</button><button type="button" class="g-btn g-btn--sm" data-mix>${ic('dice')}Mix them</button></div></div><div class="pm-grid pm-nine" data-box="nine">${tiles(COATS.map(c => [c[0], c[0] === 'main' ? 'Main' : c[1]]), 'data-coat')}</div></section>
  <section class="g-card pm-animals" data-for="cat"><div class="pm-row"><h2 class="g-field-label">Eleven cat coats</h2><button type="button" class="g-btn g-btn--sm" data-litter>${ic('dice')}New cats</button></div><div class="pm-grid" data-box="coats">${tiles(CATS.coats.map(c => [c.id, c.name]), 'data-fur')}</div></section>
  <div class="pm-two" data-for="cat"><section class="g-card pm-dye" data-box="band"></section><section class="g-card" data-box="purr"></section></div>`);
function thumb(b, p, view = { yaw: 38, pitch: 16, scale: 6.2, x: -5, y: 4 }) { if (b.dataset.was !== p.size + p.code) { b.dataset.was = p.size + p.code; put(b.querySelector('canvas'), tex(p), view); } }

const chips = (k, list, now) => `<div class="ps-chips">${list.map(i => pill(`data-${k}="${i.id}"`, i.id === now, i.name)).join('')}</div>`, metals = A => `<div class="pm-swatches">${ARM.colors.map(c => press(`data-metal="${c.id}" ${paint(c.swatch)}`, c.id === A.color, '', 'ps-swatch', c.name)).join('')}</div>`;
const worn = () => `<div class="pm-row"><div class="g-seg">${['New', 'Worn', 'Cracked', 'Broken'].map((n, i) => press(`data-crack="${i}"`, i === crack, n)).join('')}</div>${pill('data-dyed="1"', dyed, 'Dyed')}</div>`;
const cries = (id, name, onn, random, play, list, note) => `<label class="ps-switch pm-row"><span class="g-field-label">New cries</span><input class="g-switch" type="checkbox" id="${id}" data-${name}="1"${onn ? ' checked' : ''}></label>` +
  (onn ? `<div class="ps-chips"><button type="button" class="g-btn g-btn--sm" ${random}>${ic('dice')}Random</button>${list.map((g, i) => `<button type="button" class="g-btn g-btn--sm" ${play}="${i}">${ic('play')}${g[0]}</button>`).join('')}</div><p class="g-small pm-note">${note}</p>` : '');
function draw() {
  const isCat = !ONLY && kind === 'cat', now = isCat ? cat() : pet, a = isCat ? CATS : animal(pet.animal), A = W.resolveArmor(plate), f = document.activeElement, back = f && root.contains(f) && Object.keys(f.dataset)[0], val = back && f.dataset[back], box = (n, html) => { $(`[data-box=${n}]`).innerHTML = html; };
  root.dataset.kind = at();
  box('pose', press('data-pose="stand"', pose === 'stand', 'Stand') + press('data-pose="sit"', pose === 'sit', 'Sit')); box('size', press('data-size="8"', pet.size === 8, '8x') + press('data-size="16"', pet.size === 16, '16x'));
  $('#code').value = shown(); $('#code').removeAttribute('aria-invalid');
  if (ONLY) box('choices', group('Design', chips('design', ARM.designs, A.design)) + group('Color', metals(A)) + group('Pattern', chips('mark', ARM.patterns, A.pattern)) + group('See it', worn()) + (dyed ? group('Try a dye', dyes()) : ''));
  else {
    box('kind', press('data-kind="wolf"', kind === 'wolf', 'Wolf pets') + press('data-kind="cat"', kind === 'cat', 'Cats'));
    box('choices', group('Color', `<div class="pm-swatches">${a.colors.map(c => press(`data-color="${c.id}" ${paint(c.swatch)}`, c.id === now.color, '', 'ps-swatch', c.name)).join('')}</div>`) + group('Pattern', chips('pattern', a.patterns, now.pattern)) +
      (isCat ? '' : group('State', chips('state', W.states.map(s => ({ id: s, name: s[0].toUpperCase() + s.slice(1) })), pet.state))) +
      (isCat || pet.size === 16 && pet.state === 'living' ? group('Eyes', `<div class="pm-swatches">${a.eyes.map(e => press(`data-eyes="${e.id}" ${paint(e.swatch)}`, e.id === now.eyes, '', 'ps-swatch', e.name)).join('')}</div>`) : ''));
    if (isCat) {
      root.querySelectorAll('[data-fur]').forEach(b => { b.setAttribute('aria-pressed', b.dataset.fur === coat); thumb(b, W.resolveCat({ code: fur[b.dataset.fur], size: pet.size }), { yaw: 36, pitch: 16, scale: 5.9, x: 0, y: 0 }); });
      box('band', `<h2 class="g-field-label">Collar, dyed in the game</h2>${chips('band', CATS.collars, band)}<h2 class="g-field-label">Try a dye</h2>${dyes()}`);
      box('purr', cries('purrs', 'purrs', purr, 'data-tone', 'data-mew', IN.sound.cat.GROUPS, 'Strays and ocelots make these too.'));
    } else {
      box('kin', W.groups.map(g => pill(`data-kin="${g.id}"`, g.id === kin, g.name)).join(''));
      root.querySelectorAll('[data-animal]').forEach(b => { const id = b.dataset.animal, is = id === pet.animal; b.hidden = animal(id).group !== kin; if (b.hidden) return; b.setAttribute('aria-pressed', is); thumb(b, is ? pet : first(id, { size: pet.size })); });   // the hidden ones are drawn when their group opens
      root.querySelectorAll('[data-coat]').forEach(b => { const id = b.dataset.coat; b.setAttribute('aria-pressed', id === on); thumb(b, W.resolve({ code: own[id] || main, size: pet.size })); }); $('[data-same]').hidden = !own[on];
      box('wear', GROUPS.map(g => `<h3 class="g-small">${g.name}</h3><div class="ps-chips">${g.items.map(w => pill(`data-wear="${w.id}"`, wear.includes(w.id), w.name)).join('')}</div>`).join('')); box('dye', dyes());
      box('armor', `<label class="ps-switch pm-row"><span class="g-field-label">Wolf armor</span><input class="g-switch" type="checkbox" id="armor" data-suit="1"${armor ? ' checked' : ''}></label>` + (armor ? `<button type="button" class="g-btn g-btn--sm" data-forge>${ic('dice')}Random</button>${chips('design', ARM.designs, A.design)}${metals(A)}${chips('mark', ARM.patterns, A.pattern)}${worn()}` : ''));
      box('cries', cries('cries', 'sounds', sounds, 'data-voice', 'data-play', IN.sound.GROUPS, 'Wild wolves make these too.'));
    }
  }
  const k = at(), is = same(k), has = inPack(k); saved[k] = is;
  box('do', `${is ? `<button type="button" class="g-btn g-btn--ink g-btn--lg" data-mine>${ic('checkmark')}In my pack</button>` : `<button type="button" class="g-btn g-btn--ink g-btn--lg" data-keep>${ic(has ? 'checkmark' : 'backpack')}${has ? 'Save changes' : 'Add to my pack'}</button>`}` +
    (k === 'wolf' && is && others().length < 8 ? `<button type="button" class="g-btn g-btn--ghost" data-another>${ic('plus')}Another animal</button>` : '') + (k === 'armor' || k === 'wolf' && (armor || others().length) ? '<p class="g-small pm-note">Needs Java 1.20.5</p>' : ''));
  try { localStorage.setItem(KEY, JSON.stringify(keep())); } catch (e) {}
  stage();
  if (back && !f.isConnected) { const el = root.querySelector(`[data-${back}="${val}"]`) || (/^(keep|mine|another)$/.test(back) && $('.ps-do .g-btn')); if (el) el.focus({ preventScroll: true }); }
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
const stranger = () => { const used = COATS.map(c => W.resolve(own[c[0]] || main).animal), ids = LIST.map(a => a.id).filter(id => !used.includes(id)); return W.resolve({ animal: ids[Math.floor(Math.random() * ids.length)], seed: newSeed() }).code; };
const hammer = () => { let n = plate; while (n === plate) n = W.resolveArmor({ seed: newSeed() }).code; plate = n; if (armor) armor = n; draw(); };
root.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if ('keep' in d) add();
  else if ('mine' in d) PACK.open();
  else if ('another' in d) { on = COATS.find(c => c[0] !== 'main' && !others().includes(c[0]))[0]; own[on] = stranger(); pet = W.resolve({ code: own[on], size: pet.size }); kin = animal(pet.animal).group; last[pet.animal] = pet.code; draw(); }
  else if (d.pose) { pose = d.pose; draw(); }
  else if (d.size) { if (ONLY || kind === 'cat') { pet = W.resolve({ code: pet.code, size: +d.size }); draw(); } else change({ size: +d.size }); }
  else if (ONLY && 'random' in d) hammer();
  else if (d.animal) { if (d.animal !== pet.animal) set(first(d.animal, { size: pet.size })); }
  else if (d.coat) { on = d.coat; pet = W.resolve({ code: own[on] || main, size: pet.size }); kin = animal(pet.animal).group; draw(); }
  else if ('same' in d) { delete own[on]; pet = W.resolve({ code: main, size: pet.size }); draw(); }
  else if ('mix' in d) { const ids = LIST.map(a => a.id).filter(id => id !== W.resolve(main).animal); COATS.slice(1).forEach(c => { own[c[0]] = W.resolve({ animal: ids.splice(Math.floor(Math.random() * ids.length), 1)[0], seed: newSeed() }).code; }); pet = W.resolve({ code: own[on] || main, size: pet.size }); kin = animal(pet.animal).group; draw(); }
  else if (d.wear) { const g = GROUPS.find(q => q.items.some(i => i.id === d.wear)); wear = Object.values(IN.dye.worn(wear.filter(w => !g.items.some(i => i.id === w)).concat(wear.includes(d.wear) ? [] : d.wear))); draw(); }   // one of each kind
  else if (d.kind) { kind = d.kind; draw(); }
  else if (d.fur) { coat = d.fur; draw(); }
  else if ('litter' in d) { CATS.coats.forEach(c => { fur[c.id] = W.resolveCat({ seed: newSeed() }).code; }); draw(); }
  else if (d.band) { band = d.band; draw(); }
  else if ('tone' in d) { tone = newSeed(); turn = {}; draw(); play(0, IN.sound.cat, tone); }
  else if (d.mew) play(+d.mew, IN.sound.cat, tone);
  else if (kind === 'cat' && !ONLY && ('random' in d || d.color || d.pattern || d.eyes)) { const c = cat(); fur[coat] = W.resolveCat('random' in d ? { seed: newSeed() } : { color: d.color || c.color, pattern: d.pattern || c.pattern, eyes: d.eyes || c.eyes, seed: c.seed }).code; draw(); }
  else if (d.kin) { kin = d.kin; draw(); }
  else if (d.design) smith({ design: d.design }); else if (d.metal) smith({ color: d.metal }); else if (d.mark) smith({ pattern: d.mark });
  else if ('forge' in d) hammer();
  else if (d.crack) { crack = +d.crack; draw(); }
  else if (d.dyed) { dyed = !dyed; draw(); }
  else if (d.dye) { dye = +d.dye; draw(); }
  else if ('voice' in d) { voice = newSeed(); turn = {}; draw(); play(0); }
  else if (d.play) play(+d.play);
  else if ('random' in d) { let n = pet; while (n.code === pet.code) n = W.resolve({ animal: pet.animal, size: pet.size, seed: newSeed(), state: pet.state }); set(n); }
  else if (d.color) change({ color: d.color, eyes: undefined });
  else if (d.pattern) change({ pattern: d.pattern });
  else if (d.state) change({ state: d.state });
  else if (d.eyes) change({ eyes: d.eyes });
  else if ('copy' in d) { const c = $('#code'); (navigator.clipboard ? navigator.clipboard.writeText(shown()) : Promise.reject()).then(() => PACK.say('Copied'), () => { c.focus(); c.select(); PACK.say('Press copy on your keyboard'); }); }
  else if ('save' in d) save();
});
root.addEventListener('change', e => { const v = e.target.checked; if (e.target.id === 'cries') { sounds = v; draw(); } if (e.target.id === 'purrs') { purr = v; draw(); } if (e.target.id === 'armor') { armor = v ? plate : null; crack = 0; draw(); } });
$('#code').addEventListener('change', e => {
  const v = e.target.value.trim().toLowerCase();
  try { if (ONLY) { plate = W.resolveArmor(v).code; draw(); } else if (v.startsWith('cat.')) { fur[coat] = W.resolveCat(v).code; kind = 'cat'; draw(); } else { const p = W.resolve({ code: v, size: pet.size }); kind = 'wolf'; set(p); } }
  catch (x) { e.target.setAttribute('aria-invalid', 'true'); PACK.say(ONLY ? 'No armor has that code' : 'No pet has that code'); }
});
$('#code').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.target.blur(); } });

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
// on a phone the pet and the Add button stay in sight while the choices scroll between them
const dock = () => { (phone.matches ? root : $('.ps-bench>.ps-panel')).append($('[data-box=do]')); };
dock(); phone.addEventListener('change', dock); bench.replaceChildren(root); draw(); new ResizeObserver(stage).observe(S); PACK.change = changed; window.addEventListener('hashchange', () => { if (hash()) { draw(); PACK.close(); } });
window.PackShackMaker = { state: keep, get idle() { return !wait; } };   // for tests
