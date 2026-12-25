// The pets' part of a resource pack, and the whole pack when it holds nothing but pets. The pictures, the sounds and the icon
// are made by Denise's code (art/); this only decides which files a pack gets, from the things in My pack.
import { zipSync } from 'fflate'; import W from './art.js'; import { clean, coatOf, COATS, CATS, petName, armorName, wearName } from './items.js'; import { T, plain, finish, zip as zipped } from '../../pack-files.js';
/* MOVES is the switch in ../moves.mjs, written in here by build.mjs. While it is false nothing of coat-motion.js gets into the worker */
const motion = MOVES ? require('../art/coat-motion.js') : null, moving = t => { if (!MOVES) return t; const m = W.motion(t); return m.tracks.length ? motion.pack(m.still, m.code, m.tracks, m.at) : t; };   // a plain skeleton has nothing to move
const IN = W.inside, P = IN.pack, WORN = 'assets/minecraft/textures/entity/equipment/wolf_body/', WOLF = 'assets/minecraft/textures/entity/wolf/', CAT = 'assets/minecraft/textures/entity/cat/', ITEM = 'assets/minecraft/textures/item/', SOUND = 'assets/minecraft/sounds/mob/';
export const zip = F => zipped(zipSync, F);
/* list: [{ key, item }]. step(i): i things are done */
export async function part({ list }, step = () => { }) {
  const files = {}, names = [], all = Object.fromEntries(list.map(({ key, item }) => { const it = clean(item); if (!it) throw new Error('not a pet: ' + key); return [key, it.params]; })), own = {}, drawn = {};
  const wolves = Object.keys(all).filter(coatOf), say = (what, name) => names.push(`${what}: ${plain(name)}`), pet = p => drawn[p.size + p.code] ||= P.png(moving(W.make({ code: p.code, size: p.size })));
  const sing = async (from, voice, where) => { for (const n of from.FILES) files[`${SOUND}${where}/${n}.ogg`] = await P.ogg(from.make(voice, n)); };
  for (const k of wolves) own[coatOf(k)[0]] = all[k];
  let i = 0; for (const { key } of list) {
    const p = all[key];
    if (coatOf(key)) { if (key === 'wolf') for (const c of COATS) files[`${WOLF}${c[2]}.png`] = pet(own[c[0]] || p); else files[`${WOLF}${coatOf(key)[2]}.png`] = pet(p); say(key === 'wolf' ? wolves.length > 1 ? 'Every other tame wolf' : 'Tame wolves' : `Tame ${coatOf(key)[1].toLowerCase()} wolf`, petName(p.code)); }
    else if (key === 'collar') { files[WOLF + 'wolf_collar.png'] = P.png(IN.dye.layer(p.wear, p.size / 8)); say('Wolf collar', wearName(p.wear)); }
    else if (key === 'wolf_armor') {   // the armor on the wolf, the part a dye tints, three stages of cracks, and its two pictures in the inventory
      const a = W.armor({ code: p.code, size: p.size }); for (const [n, t] of [['', a.base], ['_overlay', a.overlay], ['_crackiness_low', a.cracks[0]], ['_crackiness_medium', a.cracks[1]], ['_crackiness_high', a.cracks[2]]]) files[`${WOLF}wolf_armor${n}.png`] = P.png(t);
      for (const [n, t] of [['', a.base], ['_overlay', a.overlay]]) files[`${WORN}armadillo_scute${n}.png`] = P.png(t);   // where the game looks from 1.21.2 on
      files[ITEM + 'wolf_armor.png'] = P.png(a.icon); files[ITEM + 'wolf_armor_overlay.png'] = P.png(a.iconOverlay); say('Wolf armor', armorName(p.code)); }
    else if (key === 'cats') { for (const c of CATS.coats) files[CAT + c.file] = P.png(moving(W.cat({ code: p.coats[c.id], size: p.size }))); files[CAT + 'cat_collar.png'] = P.png(W.catCollar(p.collar, { size: p.size })); say('Cats', 'eleven coats'); }
    else if (key === 'cries') { await sing(IN.sound, p.voice, 'wolf'); say('Wolf sounds', 'new cries'); }
    else if (key === 'cries_cat') { await sing(IN.sound.cat, p.voice, 'cat'); say('Cat sounds', 'new cries'); }
    else throw new Error('nothing for ' + key);
    step(++i);
  }
  // every tame wolf wears a collar: draw ours, so the pet looks the same in the game as on the page
  if (wolves.length && !all.collar) files[WOLF + 'wolf_collar.png'] = P.png(IN.dye.layer(['collar'], all[wolves[0]].size / 8));
  const first = all.wolf || all[wolves[0]]; if (first || all.cats) files['pack.png'] = P.png(P.icon(first ? { main: first.code, size: first.size } : { wolves: false, cats: { coats: all.cats.coats }, size: all.cats.size }));
  // the shader that moves them, once for any number of animals, and the folders of it that only some versions read (motion_...)
  let overlays; if (MOVES && (wolves.length || all.cats)) { const m = motion.files(); overlays = m.overlays; for (const [f, text] of Object.entries(m.files)) files[f] = T(text); }
  // 34 is 1.21.1: later versions want the sounds another way. Wolf armor alone is right up to 104, like the horse armor it may go with
  return { files, names, max: Object.keys(all).every(k => k === 'wolf_armor') ? 104 : 34, heading: 'What it changes:', ...(overlays ? { overlays } : {}) };
}
export const pack = async (o, step) => finish({ name: o.name, format: o.format || 15, version: o.version || '1.20.1', parts: [...(o.more || []), await part(o, step)] });
