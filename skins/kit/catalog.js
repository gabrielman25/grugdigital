/* The head catalog on the converter's look screen (/skins/): everything a head can have, as cards on the visitor's own head, that keep coming.

   catalog(KIT, el, o) takes the place of heads.js's panel() and answers to the same calls: start(base, head), size(r), base(base), head. Plus
     put(canvas, thin, H)   KIT.put, and what goes on the body besides a necklace: a back piece, and long hair that runs on over the shoulders. A head with
                            neither gives exactly KIT.put's pixels. Raised layer gaps for generated accessories. The original female UV cuts use their exact base and raised pixels
     by                     { part: 'hand' | 'random' | 'head' }: how each part was chosen last. A part that isn't there is the converter's own
   o: icon(name), wear(H, part): the head changed. peek(H or null): show this one for a moment. view(): the 3D view, for the camera

   Where the cards come from: source(part, want) → at(i), any i, always the same card for the same i. The designs are read from the drawing itself
   (HATS, HAIR, ...) when the page runs, so a new one shows up by itself; ART (heads/head/catalog.js) knows more about them: shelves, search words, any
   number of looks of each, with patterns and badges. Nothing here is a list of hats.
   The grid only holds the cards near the window, and draws them a few milliseconds a frame (head3d.js), so it can go on for ever on a phone too.
   The extension's panel (/skins/ext/) doesn't use any of this. */
import * as D from '../experimental/heads/head/index.js';
import { cuts, cut, dyes, style, freshFemale } from '../experimental/heads/head/female-hair.js';
import { hairOnBody } from '../experimental/heads/head/hair.js';
import { neck as drawNecks } from '../experimental/heads/head/neck.js';
import { readClothes } from '../experimental/heads/head/match.js';
import { PATTERNS } from '../experimental/heads/head/hatkit.js';
import { BADGES } from '../experimental/heads/prints.js';
import * as ART from '../experimental/heads/head/catalog.js';
import { Skin } from '../experimental/heads/core.js';
import { hex, light, chroma, hue, far, shift, rng } from '../experimental/heads/color.js';
import { pictures, SETS } from './head3d.js';

/* ---------- the parts ----------
   keys: the settings that belong to it (the first is the design). main: the color that a color button changes. off: what takes it off */
const plain = { hat: 'none', glasses: 'none' }, bare = { ...plain, hair: 'slick', length: 0, fx: 'plain' }, NONE = 'none';
export const PARTS = {
  heads: { name: 'Heads', view: { yaw: -.5, pitch: .2, zoom: .86 }, cam: 'head' },
  hair: { name: 'Hair', keys: ['hair', 'length', 'hseed', 'hairC', 'hair2', 'fx', 'tieC', 'flow'], main: ['hairC'], colors: ['hairC', 'hair2', 'tieC'], as: plain, view: { yaw: -.55, pitch: .22, zoom: .86 }, cam: 'head' },
  hat: { name: 'Hats', keys: ['hat', 'hatC', 'hatC2', 'hatC3', 'logo', 'camo', 'strapC', 'hatP', 'patC', 'patC2', 'hatN'], main: ['hatC'], colors: ['hatC', 'hatC2', 'hatC3', 'patC', 'patC2', 'strapC'], off: NONE, as: { glasses: 'none' }, view: { yaw: -.55, pitch: .28, zoom: .86 }, cam: 'head' },
  glasses: { name: 'Glasses', keys: ['glasses', 'frameC', 'lensC'], main: ['frameC'], colors: ['frameC', 'lensC'], off: NONE, as: { hat: 'none' }, view: { yaw: -.38, pitch: .1, zoom: .94 }, cam: 'face' },
  eyes: { name: 'Eyes', keys: ['eyes', 'iris', 'iris2'], main: ['iris'], colors: ['iris', 'iris2'], as: bare, view: { yaw: -.22, pitch: .06, zoom: 1.2, at: [0, 3.9, 0] }, cam: 'face' },
  brows: { name: 'Brows', keys: ['brows'], off: NONE, as: bare, view: { yaw: -.22, pitch: .06, zoom: 1.2, at: [0, 4.3, 0] }, cam: 'face' },
  nose: { name: 'Nose', keys: ['nose'], off: NONE, as: bare, view: { yaw: -.34, pitch: .06, zoom: 1.25, at: [0, 3.4, 0] }, cam: 'face' },
  mouth: { name: 'Mouth', keys: ['mouth', 'lip'], main: ['lip'], colors: ['lip'], as: bare, view: { yaw: -.22, pitch: .02, zoom: 1.3, at: [0, 2.7, 0] }, cam: 'face' },
  beard: { name: 'Beard', keys: ['beard', 'beardC'], main: ['beardC'], colors: ['beardC'], off: NONE, as: plain, view: { yaw: -.45, pitch: .06, zoom: 1.08, at: [0, 3.2, 0] }, cam: 'face' },
  mark: { name: 'Marks', keys: ['mark', 'paintC'], main: ['paintC'], colors: ['paintC'], off: NONE, as: bare, view: { yaw: -.25, pitch: .05, zoom: 1.3, at: [0, 3.6, 0] }, cam: 'face' },
  makeup: { name: 'Makeup', keys: ['makeup', 'shadowC'], main: ['shadowC'], colors: ['shadowC'], off: NONE, as: bare, view: { yaw: -.22, pitch: .06, zoom: 1.2, at: [0, 3.9, 0] }, cam: 'face' },
  ears: { name: 'Ears', keys: ['ears', 'ring', 'jewel', 'gem'], main: ['jewel', 'gem'], colors: ['jewel', 'gem'], as: { ...bare, beard: 'none' }, view: { yaw: -1.12, pitch: .08, zoom: 1.12, at: [0, 3.7, 0] }, cam: 'side' },
  neck: { name: 'Neck', keys: ['neck', 'neckC', 'neckG', 'clothC', 'clothC2'], main: ['neckC', 'clothC'], colors: ['neckC', 'neckG', 'clothC', 'clothC2'], off: NONE, as: { ...plain, flow: 0, pack: NONE }, view: { boxes: 'neck', yaw: -.32, pitch: .08, zoom: .98, at: [0, -2.3, 0] }, cam: 'chest' },
  pack: { name: 'Back', keys: ['pack', 'bagC', 'bagC2'], main: ['bagC'], colors: ['bagC', 'bagC2'], off: NONE, as: { hat: 'none', flow: 0 }, view: { boxes: 'back', yaw: Math.PI - .55, pitch: .14, zoom: .62, at: [0, -7, 0] }, cam: 'back' },
  skin: { name: 'Skin', keys: ['skin'], as: plain, view: { yaw: -.55, pitch: .14, zoom: .88 }, cam: 'head' },
};
const IDS = Object.keys(PARTS), WORN = IDS.filter(p => p !== 'heads'), MOVE = { heads: 'hair', skin: 'color', hat: 'color', glasses: 'eyes', brows: 'eyes', nose: 'mouth', beard: 'mouth', mark: 'mouth', makeup: 'eyes', ears: 'hair', neck: 'color', pack: 'none' };
const LIST = { hair: D.HAIR, hat: D.HATS, glasses: D.GLASSES, eyes: D.EYES, brows: D.BROWS, nose: D.NOSES, mouth: D.MOUTHS, beard: D.BEARDS, mark: D.MARKS, makeup: D.MAKEUP, neck: D.NECKS, pack: D.BACKS };
const label = (p, id) => { if (p === 'hair' && cut(id)) return cut(id).name; const d = LIST[p] && LIST[p][id]; return d ? d.name || d : id; };
/* 'collar' is drawn as part of a shirt, not worn on one */
const designs = p => p === 'ears' ? Object.keys(D.EARS).flatMap(e => Object.keys(D.RINGS).map(r => e + ' ' + r)) : p === 'skin' ? [...D.SKINS, ...D.ODD_SKINS] : Object.keys(LIST[p]).filter(k => k !== NONE && k !== 'bald' && k !== 'collar');

/* ---------- colors ---------- */
const FAM = {
  red: ['#c22f35', '#e0342f', '#8c2c34', '#f0503f'], orange: ['#ef5023', '#f4822b', '#ff9f45', '#c2561f'], yellow: ['#ffc833', '#f8d12f', '#f0b23a', '#ffe27a'], green: ['#2c7d46', '#2fa04c', '#1f6d48', '#5c8f3a'], lime: ['#9be338', '#7fc423', '#c4ee6a'], teal: ['#4fd8c4', '#20b2a0', '#157f7c'],
  blue: ['#2f4be0', '#2f6fe0', '#22335c', '#52a6f0'], purple: ['#6c00ff', '#5a2be0', '#9a7be6', '#4b2a72'], pink: ['#ff8fc2', '#ee3f86', '#f49ac0', '#c92f74'], brown: ['#7a4e2e', '#5a3823', '#a8703f', '#c39a68'], white: ['#f8f7f2', '#e8e4d8', '#f4e6c8'], gray: ['#8d9199', '#b7bcc6', '#5c6069'], black: ['#1f1a17', '#26262c', '#3a3c46'],
}, DOT = Object.fromEntries(Object.entries(FAM).map(([k, l]) => [k, l[0]]));
const SAY = { grey: 'gray', gold: 'yellow', golden: 'yellow', silver: 'gray', navy: 'blue', cream: 'white', tan: 'brown', violet: 'purple', turquoise: 'teal', cyan: 'teal', magenta: 'pink', blonde: 'yellow', blond: 'yellow', ginger: 'orange', maroon: 'red', dark: 'black' };
export function family(h) {
  const L = light(h), C = chroma(h), a = ((hue(h) * 180 / Math.PI) % 360 + 360) % 360; if (C < .03) return L > .84 ? 'white' : L < .38 ? 'black' : 'gray'; if (L > .9 && C < .06) return 'white'; if (L < .27 && C < .06) return 'black';
  if (a >= 20 && a < 95 && C < .125 && L < .72) return 'brown'; if (a < 8 || a >= 335) return 'pink'; if (a < 36) return L > .68 ? 'pink' : 'red'; if (a < 70) return 'orange'; if (a < 105) return 'yellow'; if (a < 130) return L > .7 ? 'lime' : 'green'; if (a < 165) return 'green'; if (a < 220) return 'teal'; if (a < 278) return 'blue'; return a < 312 ? 'purple' : 'pink';
}
const cap = s => s.charAt(0).toUpperCase() + s.slice(1), stable = o => Object.keys(o).sort().map(k => k + ':' + o[k]).join('|');

/* ---------- one design in its nth look ---------- */
const COVERS = { hair: 1, hat: 1, glasses: 1, eyes: 1, mouth: 1, beard: 1, mark: 1, neck: 1 };   // from ART. The rest is made here
const only = (H, keys) => Object.fromEntries(keys.filter(k => H[k] !== undefined).map(k => [k, H[k]])), ALL = Object.values(FAM).flat(), LOUD = ['red', 'orange', 'yellow', 'green', 'lime', 'teal', 'blue', 'purple', 'pink'].flatMap(k => FAM[k]);
const pair = (r, a, l = ALL, d = .24) => { let c = r.pick(l); for (let i = 0; i < 20 && far(c, a) < d; i++) c = r.pick(i > 12 ? ALL : l); return c; };
function look(p, id, n, me) {   // me: { H, cloth }: the head and the colors of the clothes
  const r = rng(p + '.' + id + '.' + n), H = me.H, own = me.cloth;
  if (p === 'skin') return { skin: id };
  if (p === 'brows' || p === 'nose') return { [p]: id };
  if (ART.items && COVERS[p]) { const s = { ...ART.look(p, id, n) }; if (p === 'hair') { if (n === 0) s.hairC = H.hairC; s.flow = 1; } else delete s.tieC; if (p === 'mouth' && n === 0) s.lip = H.lip; return s; }
  switch (p) {
    case 'makeup': return { makeup: id, shadowC: r.pick(LOUD) };
    case 'ears': { const [e, g] = id.split(' '); return { ears: e, ring: g, jewel: n ? r.pick([...D.JEWELS, ...LOUD]) : r.pick(D.JEWELS), gem: r.pick([...D.GEMS, ...LOUD]) }; }
    case 'pack': { const c = own.length && r.chance(.25) ? r.pick(own) : r.pick(ALL); return { pack: id, bagC: c, bagC2: pair(r, c), neckC: r.pick(D.JEWELS) }; }
  }
}
/* how many cards a design gets before it would come back the same: a freckle once, a lip color a few times, most without end */
const times = (p, id) => { if (p === 'makeup') return id === 'liner' ? 1 : Infinity; if (p === 'ears') return / none$/.test(id) ? 1 : Infinity; if (!COVERS[p]) return Infinity; const n = ART.looks(p, id); return n > 9 ? Infinity : n; };
function titled(p, id, set, n) {
  if (p === 'skin') return ''; if (p === 'ears') { const [e, g] = id.split(' '); return g === NONE ? D.EARS[e] + (e === NONE ? '' : ' ears') : e === 'round' ? D.RINGS[g] : D.EARS[e] + ', ' + D.RINGS[g].toLowerCase(); }
  if (p === 'hat' && set.hatP && PATTERNS[set.hatP] && (D.HATS[id].set || {}).hatP !== set.hatP) { const t = label(p, id); return PATTERNS[set.hatP].name + ' ' + t.charAt(0).toLowerCase() + t.slice(1); }   // the color is there to see
  return label(p, id);
}

/* ---------- ready-made heads: a kind of person each, put together from every part ---------- */
const WHO = [
  ['Skater', { hat: ['capback', 'beanie', 'cap', 'bucket'], hair: ['long', 'curtain', 'mullet', 'locs', 'wild'], mark: ['plaster', 'none'], mouth: ['smirk', 'grin'] }], ['Wizard', { hat: ['wizard'], hair: ['long', 'waves'], beard: ['long', 'full', 'none'], brows: ['thick'], eyes: ['glow', 'calm', 'tall'] }],
  ['Pop star', { hair: ['pigtails', 'buns', 'hime', 'waves', 'ponytail'], bold: 1, fx: .8, makeup: ['both', 'shadow'], ring: ['hoop', 'drop'], eyes: ['lashes', 'big'], mark: ['stars', 'blush', 'none'] }], ['Knight', { hat: ['knight', 'crown', 'helmet'], beard: ['short', 'stubble', 'none'], eyes: ['fierce', 'tall'], pack: ['cape'] }],
  ['Gamer', { hat: ['headphones', 'hood', 'cat'], glasses: ['none', 'square', 'visor'], bold: .7, fx: .5, eyes: ['big', 'tall', 'wink'] }], ['Pirate', { hat: ['pirate', 'bandana'], glasses: ['patch', 'none'], beard: ['full', 'handlebar', 'goatee', 'none'], ring: ['hoop'], hair: ['long', 'wild', 'braids', 'locs'] }],
  ['Punk', { hair: ['mohawk', 'spikes', 'wild'], bold: 1, fx: .7, makeup: ['liner', 'none'], brows: ['slit', 'angry'], ring: ['cuffs', 'stud'], mouth: ['smirk', 'teeth', 'flat'], neck: ['choker', 'thick'] }], ['Farmer', { hat: ['straw', 'cowboy'], hair: ['pigtails', 'short', 'braids', 'waves'], mark: ['freckles'], neck: ['bandana'] }],
  ['Detective', { hat: ['fedora', 'tophat'], glasses: ['round', 'none'], beard: ['moustache', 'none'], neck: ['tie', 'bowtie'], brows: ['raised', 'flat'] }], ['Explorer', { hat: ['goggles', 'helmet', 'bucket'], hair: ['short', 'crop', 'ponytail'], beard: ['stubble', 'none'], pack: ['pack'], neck: ['scarf', 'none'] }],
  ['Viking', { hat: ['viking'], hair: ['long', 'braids', 'wild'], beard: ['long', 'full', 'none'], mark: ['stripes', 'none'], natural: 1 }], ['Royal', { hat: ['crown', 'tiara'], hair: ['waves', 'long', 'bun', 'side', 'afro'], pack: ['cape', 'none'], neck: ['pendant', 'none'] }],
  ['Movie star', { glasses: ['shades', 'aviator', 'heart', 'star'], hair: ['quiff', 'waves', 'slick', 'afro'], mouth: ['smirk', 'smile', 'lips'], neck: ['chain', 'none'] }], ['Flower kid', { hat: ['flowers', 'bow'], hair: ['long', 'curls', 'braids', 'waves', 'pigtails'], mark: ['blush', 'freckles', 'both'], neck: ['lei', 'none'] }],
  ['Robot', { glasses: ['visor', 'vr'], hair: ['buzz', 'flattop', 'mohawk'], bold: 1, eyes: ['glow'], mouth: ['flat', 'small'] }], ['Ninja', { hat: ['headband', 'hood'], glasses: ['mask', 'bandit'], eyes: ['fierce', 'calm'], hair: ['spikes', 'ponytail', 'wild'] }],
  ['Artist', { hat: ['beret'], hair: ['bob', 'bowl', 'curls', 'curtain'], glasses: ['round', 'none'], neck: ['scarf', 'none'], ring: ['drop', 'none'] }], ['Winter kid', { hat: ['pompom', 'santa', 'beanie'], neck: ['scarf'], mark: ['blush'], nose: ['rosy'], mouth: ['smile', 'laugh'] }],
  ['Elf', { hat: ['tiara', 'flowers', 'none'], ears: ['pointed'], hair: ['long', 'hime', 'waves'], eyes: ['almond', 'glow'], pack: ['cape', 'none'] }], ['Builder', { hat: ['hardhat'], beard: ['short', 'stubble', 'none'], mark: ['none', 'plaster'], mouth: ['smile', 'grin'] }],
  ['Joker', { hat: ['jester'], mark: ['stars', 'paint', 'blush'], mouth: ['laugh', 'tongue', 'grin'], eyes: ['happy', 'laugh', 'wink'], bold: 1 }], ['Rapper', { hat: ['cap', 'capback', 'bandana', 'bucket'], glasses: ['shades', 'none'], neck: ['thick', 'medal'], ring: ['stud'], hair: ['locs', 'rows', 'fade', 'afro', 'braids'], mouth: ['smirk', 'flat'] }],
  ['Surfer', { hat: ['visor', 'none'], glasses: ['shades', 'none'], hair: ['long', 'curtain', 'sweep', 'waves'], mark: ['sun', 'freckles'], neck: ['beads'], mouth: ['wide', 'smile'] }], ['Student', { glasses: ['round', 'square', 'half'], hair: ['side', 'bob', 'bowl', 'short', 'curls'], pack: ['pack', 'strap'], mark: ['freckles', 'none'] }],
  ['Frog fan', { hat: ['frog', 'froggy'], mark: ['blush', 'none'], mouth: ['smile', 'blep'] }], ['Mushroom kid', { hat: ['mushroom'], hair: ['bob', 'bobshort', 'curls', 'braids'], mark: ['freckles', 'blush'], neck: ['none', 'beads'] }], ['Dinosaur', { hat: ['dino', 'dragon', 'croc'], mouth: ['teeth', 'fangs', 'grin'] }],
  ['Chef', { hat: ['chef'], beard: ['moustache', 'handlebar', 'none'], neck: ['bandana', 'none'] }], ['Astronaut', { hat: ['space'], eyes: ['big', 'round', 'startled'], pack: ['pack'] }], ['Samurai', { hat: ['samurai'], beard: ['goatee', 'none'], eyes: ['fierce', 'stern', 'calm'] }],
  ['Clown', { hat: ['clownwig', 'jester'], mark: ['clown', 'nosepaint'], mouth: ['laugh', 'beam'], neck: ['ruff'] }], ['Superhero', { hat: ['hero'], mouth: ['smirk', 'beam', 'flat'], pack: ['cape'] }], ['Unicorn', { hat: ['unicorn'], bold: 1, fx: .8, hair: ['long', 'waves', 'mermaid', 'pigtails'], mark: ['glitter', 'stars', 'hearts'] }],
  ['Snack fan', { hat: ['donut', 'burger', 'sushi', 'popcorn', 'icecream', 'cupcake', 'egg', 'pineapple'], mouth: ['tongue', 'blep', 'grin', 'gum'], glasses: ['none', 'none', 'round'] }], ['Snowboarder', { hat: ['none', 'nordic', 'pompom'], glasses: ['skigoggles'], neck: ['scarf', 'none'], mark: ['sunburn', 'none'] }], ['Pilot', { hat: ['pilot', 'jetgoggles'], glasses: ['aviator', 'none'], beard: ['moustache', 'none'], neck: ['scarf', 'tie'] }],
  ['Firefighter', { hat: ['firefighter'], beard: ['moustache', 'stubble', 'none'], mark: ['dirt', 'none'] }], ['Doctor', { hat: ['surgeon', 'nurse', 'none'], glasses: ['none', 'thin'], neck: ['stethoscope'] }], ['DJ', { hat: ['headphones', 'kittyphones', 'headset'], glasses: ['glowlines', 'visor', 'none'], bold: .8, fx: .7 }],
  ['Witch', { hat: ['witch'], hair: ['long', 'waves', 'curls', 'wild'], bold: .6, makeup: ['both', 'liner'], mark: ['mole', 'none'], neck: ['moon', 'pendant'] }], ['Mermaid', { hat: ['none', 'tiara', 'axolotl'], hair: ['mermaid', 'waves', 'long'], bold: 1, fx: .9, mark: ['glitter', 'gems'], neck: ['beads', 'pendant'], glasses: ['none', 'shell'] }], ['Birthday kid', { hat: ['partyhat', 'cakehat', 'gift'], mouth: ['laugh', 'beam', 'wide'], glasses: ['none', 'star'] }],
  ['Panda', { hat: ['panda'], eyes: ['happy', 'round'], mark: ['blush'] }], ['Fox', { hat: ['foxhood', 'foxears'], mark: ['whiskers', 'none'], mouth: ['cat', 'smirk'] }], ['Shark', { hat: ['shark'], mouth: ['teeth', 'chomp'], eyes: ['fierce', 'big'] }], ['Cat', { hat: ['cat', 'kittyhood', 'kittybeanie', 'kittycap'], eyes: ['cat'], mouth: ['cat'], mark: ['whiskers', 'none'], neck: ['bell'] }],
  ['Cowboy', { hat: ['cowboy'], neck: ['bandana'], beard: ['stubble', 'handlebar', 'none'], mouth: ['toothpick', 'smirk'] }], ['Racer', { hat: ['racer', 'cap', 'snapback'], mouth: ['smirk', 'grin'] }], ['Captain', { hat: ['captain', 'sailor'], beard: ['full', 'boxed', 'none'], mouth: ['whistle', 'smirk'] }], ['Garden kid', { hat: ['sunflower', 'sprout', 'cactus', 'flowerpot', 'sunhat'], mark: ['freckles', 'flowerpaint'] }],
  ['Penguin', { hat: ['penguin'], neck: ['scarf', 'none'], nose: ['rosy', 'small'] }], ['Pumpkin head', { hat: ['pumpkin'] }], ['Steampunk', { hat: ['steampunk', 'gambler'], glasses: ['brass', 'monocle', 'none'], beard: ['curly', 'handlebar', 'none'], neck: ['key', 'bowtie'] }], ['Bee', { hat: ['beehood'], mouth: ['smile', 'whistle'], mark: ['blush', 'none'] }],
];
const AS_IS = ['animals', 'ears', 'food', 'nature'];
function person(i, me, kind) {   // the ith head. Every kind once, in another order each time round
  const w = kind || WHO[shuffled('who', Math.floor(i / WHO.length), WHO.length)[i % WHO.length]], r = rng('who.' + i), q = w[1], from = (p, d) => { const l = (q[p] || d || []).filter(k => k === NONE || (p === 'ring' ? D.RINGS : p === 'ears' ? D.EARS : LIST[p])[k]); return l.length ? r.pick(l) : NONE; }, n = r.chance(.3) ? 0 : 1 + r.int(40), L = (p, id) => id === NONE ? { [p]: NONE } : look(p, id, p === 'hat' && AS_IS.includes(about(p).get(id)?.shelf) && r.chance(.8) ? 0 : n, me);   // a frog is green, a donut is pink
  const s = {}, any = p => r.pick(designs(p)), warm = r.chance(q.bold ?? .3);
  Object.assign(s, L('hair', q.hair ? from('hair') : any('hair')), { hairC: r.pick(!q.natural && warm ? D.HAIRS.bold : D.HAIRS.natural), fx: r.chance(q.fx ?? .2) ? r.pick(Object.keys(D.HAIR_FX)) : 'plain' }); for (let k = 0; k < 12 && far(s.hairC, me.H.skin) < .14; k++) s.hairC = r.pick(D.HAIRS.natural);
  Object.assign(s, L('hat', from('hat', [NONE])), L('glasses', from('glasses', [NONE])), { eyes: q.eyes ? from('eyes') : r.pick(['tall', 'big', 'classic', 'almond', 'round', 'calm']), iris: r.pick(D.IRISES.slice(0, 10)), iris2: '', brows: q.brows ? from('brows') : r.pick(['flat', 'soft', 'arched', 'thick']), nose: q.nose ? from('nose') : r.pick(['soft', 'button', 'small', 'straight']), mouth: q.mouth ? from('mouth') : r.pick(['smile', 'calm', 'small', 'smirk', 'wide']) });
  if (s.eyes === 'glow') s.iris = r.pick(['#35d9d0', '#97e02c', '#ee3f86', '#f5a623']);
  Object.assign(s, L('beard', from('beard', [NONE])), L('mark', from('mark', [NONE])), L('makeup', from('makeup', [NONE])), { ears: from('ears', ['round']), ring: from('ring', [NONE]), jewel: r.pick(D.JEWELS), gem: r.pick(D.GEMS) }, L('neck', from('neck', [NONE])), L('pack', from('pack', [NONE])));
  if (['full', 'long', 'short'].includes(s.beard) && ['mask', 'bandit'].includes(s.glasses)) s.beard = NONE; s.beardC = chroma(s.hairC) > .16 ? '#38241c' : s.hairC;
  return { id: 'who.' + i, key: 'who.' + i, name: w[0], set: me.female ? freshFemale(s,i) : s };
}
/* Random is one of these half the time. Otherwise it is anybody: any hat, any hair, a few extras */
function anybody(r) { const some = (p, c) => r.chance(c) ? [r.pick(designs(p))] : [NONE]; return ['', { hat: some('hat', .7), glasses: some('glasses', .22), beard: some('beard', .15), mark: some('mark', .3), makeup: some('makeup', .15), ring: r.chance(.25) ? [r.pick(Object.keys(D.RINGS))] : [NONE], neck: some('neck', .3), pack: some('pack', .15), eyes: r.chance(.5) ? [r.pick(designs('eyes'))] : undefined, mouth: r.chance(.5) ? [r.pick(designs('mouth'))] : undefined, brows: r.chance(.5) ? [r.pick(designs('brows'))] : undefined, bold: .4, fx: .3 }]; }
const orders = new Map();
const mixed = (name, round, n) => { const r = rng(name + round + '/' + n), l = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = r.int(i + 1); [l[i], l[j]] = [l[j], l[i]]; } return l; };
function shuffled(name, round, n) { const k = name + round + '/' + n; let l = orders.get(k); if (l) return l; l = mixed(name, round, n); if (round && n > 2 && mixed(name, round - 1, n)[n - 1] === l[0]) [l[0], l[1]] = [l[1], l[0]]; if (orders.size > 400) orders.clear(); orders.set(k, l); return l; }   // never the last one of the round before first

/* ---------- the endless list ---------- */
let exact = new Set();   // words of a search that some design is really called by: then "cap" doesn't bring capes
const word = t => t.toLowerCase().replace(/['’]/g, '').split(/[^a-z0-9]+/).filter(Boolean), one = w => w.length > 3 ? w.replace(/s$/, '') : w, begins = (l, w) => exact.has(w) ? l.some(x => one(x) === one(w)) : l.some(x => x.startsWith(w) || x.startsWith(one(w)));
const said = new Map(), says = (p, id) => { const k = p + '.' + id; let l = said.get(k); if (!l) { const it = COVERS[p] && about(p).get(id); said.set(k, l = word([PARTS[p].name, p, id, p === 'ears' ? titled(p, id) + ' earrings ear' : p === 'skin' ? family(id) + ' tone' : label(p, id), it ? it.words + ' ' + it.shelf : ''].join(' '))); } return l; };
/* the patterns a word names ("plaid", "spooky"), of those this hat can have */
const patted = (p, id, w) => p === 'hat' ? (about(p).get(id)?.patterns || []).filter(k => begins(word(PATTERNS[k].name + ' ' + (PATTERNS[k].words || '')), w)) : [];
const infos = new Map(); function about(p) { let m = infos.get(p); if (!m) { m = new Map(); if (COVERS[p]) for (const x of ART.items(p)) m.set(x.id, x); infos.set(p, m); } return m; }
/* what a card's color button does to a look: the main colors become one of that color, the others keep apart from it */
function tinted(p, set, color, key) {
  const r = rng(key + color), s = { ...set }, c = r.pick(FAM[color]); for (const k of PARTS[p].main) s[k] = k === 'clothC' || PARTS[p].main.length === 1 ? c : r.pick(FAM[color]);
  for (const k of PARTS[p].colors) if (!PARTS[p].main.includes(k) && s[k] && /^#/.test(s[k]) && far(s[k], c) < .2) s[k] = light(c) > .55 ? '#26262c' : '#f8f7f2'; return s;
}
// The hand-painted cuts have finite colour choices in the gallery. Once
// selected they also accept any custom colour and the usual dye effects.
const shelvesFemale = [{id:'original',name:'Originals'},{id:'short',name:'Short'},{id:'long',name:'Long'},{id:'shared',name:'Shared'}];
function femaleCards(want) {
  const rows = [], original = want.shelf === 'original';
  for (let n=0; n<(original ? 1 : dyes.length); n++) cuts.forEach((c,i) => {
    const length = c.long ? 'long' : 'short';
    if (want.shelf && !original && want.shelf !== length) return;
    const [name,color] = dyes[original ? 0 : (n + i*5)%dyes.length];
    if (want.color && family(color) !== want.color) return;
    const tags = word('hair female girl ' + length + ' ' + c.name + ' ' + name);
    if (!want.words.every(w=>begins(tags,w))) return;
    rows.push({part:'hair',id:c.id,n,key:'hair.'+c.id+'.'+color.slice(1),name:c.name,set:style(c.id,color)});
  });
  const at = i => rows[i] || null;
  at.length_ = rows.length;
  return at;
}
function source(p, want, me) {
  if (p === 'hair' && me.female) {
    if (want.shelf !== 'shared') {
      const group=femaleCards(want);
      if (!want.words.length) return group;
      const shared=source(p,{...want,shelf:'shared'},me);
      const at=i=>i<group.length_?group(i):shared(i-group.length_);
      at.length_=group.length_+shared.length_;
      return at;
    }
    want={...want,shelf:''};
  }
  if (p === 'heads') { if (!want.words.length) { const at = i => person(i, me); at.length_ = Infinity; return at; } const l = WHO.map((w, i) => i).filter(i => want.words.every(w => begins(word(WHO[i][0] + ' head ' + (WHO[i][1].hat || []).join(' ')), w))); const at = i => { for (let k = 0, n = -1; k < 5000; k++) if (l.includes(shuffled('who', Math.floor(k / WHO.length), WHO.length)[k % WHO.length]) && ++n === i) return Object.assign(person(k, me), { n: Math.floor(n / l.length) }); return null; }; at.length_ = l.length ? Infinity : 0; return at; }
  const pats = new Map(), l = first(p).filter(id => { if (p === 'hair' && me.female && id === 'pixie') return false; if (want.shelf && about(p).get(id)?.shelf !== want.shelf) return false; let k = null; for (const w of want.words) if (!begins(says(p, id), w)) { const q = patted(p, id, w); k = k ? k.filter(x => q.includes(x)) : q; if (!k.length) return false; } if (k) pats.set(id, k); return true; });
  if (pats.size) l.sort((a, b) => pats.has(a) - pats.has(b));   // what is called that comes before what only wears it
  const once = p === 'skin' || p === 'brows' || p === 'nose', more = once ? [] : l.filter(id => times(p, id) > 1), many = more.filter(id => times(p, id) === Infinity), few = Math.max(0, ...more.map(id => times(p, id)).filter(n => n < Infinity)), rounds = []; let sum = l.length;
  for (let n = 1; n < few; n++) { const q = more.filter(id => times(p, id) > n); rounds.push([n, sum, q]); sum += q.length; }   // the rounds in which some designs still have a look left
  const at = i => {
    let id, n; if (once) { if (i >= l.length) return null; id = l[i]; n = 0; } else if (i < l.length) { id = l[i]; n = 0; } else {
      const q = rounds.find(q => i < q[1] + q[2].length); let k; if (q) { n = q[0]; k = i - q[1]; id = q[2][shuffled(p, n, q[2].length)[k]]; } else { if (!many.length) return null; k = i - sum; n = Math.max(1, few) + Math.floor(k / many.length); id = many[shuffled(p, n, many.length)[k % many.length]]; } }
    const key = p + '.' + id.replace(' ', '_') + '.' + n; let set = look(p, id, n, me); if (pats.has(id)) set = patterned(id, n, pats.get(id), set); if (want.color && PARTS[p].main) set = tinted(p, set, want.color, key); return { part: p, id, n, key: key + (want.color ? '.' + want.color : ''), name: titled(p, id, set, n), set };
  };
  at.length_ = !l.length ? 0 : once ? l.length : many.length ? Infinity : sum; return at;
}
/* the same hat in one of these patterns: a look of its own that has it, or this one with the pattern on */
function patterned(id, n, l, set) { const k = l[n % l.length]; for (let i = 1 + n * 5; i < 60 + n * 5; i++) { const s = look('hat', id, i, {}); if (s.hatP === k) return s; } return { ...set, hatP: k, hatN: n + 1, logo: '', patC: light(set.hatC) > .55 ? '#26262c' : '#f8f7f2', patC2: set.hatC2 }; }
/* the first time round: the best known designs first, then neighbors from different shelves */
const firsts = new Map(); function first(p) { let l = firsts.get(p); if (l) return l; const all = designs(p); l = all; if (COVERS[p]) { const at = ART.endless(p), q = []; for (let i = 0; i < at.length; i++) { const x = at(i); if (x && all.includes(x.id) && !q.includes(x.id)) q.push(x.id); } l = [...q, ...all.filter(id => !q.includes(id))]; } else if (p !== 'skin' && p !== 'brows' && p !== 'nose') l = shuffled(p, 0, all.length).map(i => all[i]); firsts.set(p, l); return l; }
/* a search looks in every part and brings them mixed */
function search(want, me, now) {
  exact = new Set(want.words.filter(w => IDS.some(p => p !== 'heads' && designs(p).some(id => says(p, id).some(x => one(x) === one(w)))) || WHO.some(k => word(k[0]).includes(w))));
  const from = want.words.length ? IDS.filter(p => !want.color || p !== 'heads' && (PARTS[p].main || p === 'skin')).map(p => [p, source(p, { ...want, shelf: '' }, me)]).filter(q => q[1].length_) : [[now, source(now, want, me)]]; if (!from.length) { const at = () => null; at.length_ = 0; return at; }
  /* a part whose own name was typed ("hats") comes alone */
  const named = want.words.length === 1 && from.filter(([p]) => begins(word(PARTS[p].name + ' ' + p), want.words[0])), L = named && named.length ? named : from, order = []; let turn = 0;
  /* the parts take turns, but one design doesn't come back in another color before every other one has been there */
  const next = () => { let best = null, B = 0; for (let t = 0; t < L.length; t++) { const j = (turn + t) % L.length, q = L[j]; if (q[2] === undefined) q[2] = q[1].length_ > 0 ? q[1](0) : null, q[3] = 0; const it = q[2]; if (it && (!best || (it.n || 0) < (best[2].n || 0))) { best = q; B = j; } } if (!best) return null; const it = best[2]; best[3]++; best[2] = best[3] < best[1].length_ ? best[1](best[3]) : null; turn = (B + 1) % L.length; it.part = best[0]; return it; };
  const at = i => { while (order.length <= i) { const it = next(); if (!it) return null; order.push(it); } return order[i]; }; at.length_ = L.some(q => q[1].length_ === Infinity) ? Infinity : L.reduce((a, q) => a + q[1].length_, 0); return at;
}

/* ---------- the skin with everything on ---------- */
const raw = new WeakMap(), pixels = c => { let d = raw.get(c); if (!d) raw.set(c, d = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, c.width, c.width).data); return d; };
export const put = KIT => (canvas, thin, H) => {
  const out = KIT.put(canvas, thin, H), back = H.pack && H.pack !== NONE, authored = cut(H.hair); if (!back && !H.flow && !authored?.long) return out;
  const n = canvas.width, S = n / 64, f = pixels(canvas), s = new Skin(S, !!thin); D.headMats(s, H); s.mats({ neck: H.neckC || '#f0b23a', gem: H.neckG || '#27b394', cloth: H.clothC || '#c22f35', cloth2: H.clothC2 || '#f2f0ea', bag: H.bagC || '#7a4e2e', bag2: H.bagC2 || '#c39a68' });
  drawNecks(s, { neck: H.neck || NONE, pack: H.pack || NONE }); const hairStart = s.ramps.length; if (H.flow || authored?.long) hairOnBody(s, H, D.HATS[H.hat]?.hides); const t = s.rgba();
  for (let i = 16 * S * n * 4; i < t.length; i += 4) if (t[i + 3] && (!f[i + 3] || (authored && s.m[i/4] >= hairStart))) { out.rgba[i] = t[i]; out.rgba[i + 1] = t[i + 1]; out.rgba[i + 2] = t[i + 2]; out.rgba[i + 3] = 255; } return out;
};

/* ---------- the panel ---------- */
const CARD = ['#9BE338', '#FFC833', '#4FD8C4', '#FF8FC2', '#2F4BE0', '#6C00FF', '#EF5023', '#2C7D46', '#F4E6C8', '#BFD9F2'];   // the kit's, as on Pack Shack's cards
const FULL = H => D.HATS[H.hat]?.full, HIDES = { hair: ['hat', FULL], hat: null, eyes: ['glasses', H => D.GLASSES[H.glasses]?.solid || ['shades', 'goggles', 'patch', 'fun'].includes(about('glasses').get(H.glasses)?.shelf)], mouth: ['glasses', H => D.GLASSES[H.glasses]?.low], beard: ['glasses', H => D.GLASSES[H.glasses]?.low], ears: ['hat', FULL] }; HIDES.brows = HIDES.makeup = HIDES.eyes; HIDES.nose = HIDES.mark = HIDES.mouth;
export function catalog(KIT, el, o) {
  const P = pictures(), calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches, drawAll = put(KIT), mouse = matchMedia('(hover:hover)').matches;
  let bases = null, H = null, S = 2, own = '', me = { H: null, cloth: [] }, part = 'heads', want = { shelf: '', color: '', words: [], q: '' }, at = null, locks = {}, by = {}, hist = [], drawer = '', seed = 0, bid = 0;
  el.classList.add('k-cat');
  el.innerHTML = `<div class="k-rail" role="group" aria-label="Parts">${IDS.map(p => `<button type="button" data-p="${p}" aria-pressed="false"><canvas width="1" height="1"></canvas><b>${PARTS[p].name}</b><i class="k-l" hidden>${o.icon('lock')}</i></button>`).join('')}</div>
<div class="k-top"><label class="k-find">${o.icon('magnifying_glass')}<input type="text" inputmode="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="40" placeholder="Search" aria-label="Search"><button type="button" class="k-clear" aria-label="Clear" hidden>${o.icon('cross')}</button></label><button type="button" class="k-undo" aria-label="Undo" disabled>${o.icon('arrow_uturn_up_left')}</button><button type="button" class="k-dice" aria-label="Random">${o.icon('dice')}<span>Random</span></button></div>
<div class="k-want"><button type="button" class="k-hue" aria-label="Color" aria-expanded="false">${o.icon('pipette')}</button><div class="k-line"><div class="k-shelves" role="group" aria-label="Kinds"></div><button type="button" class="k-slide" aria-label="More kinds" hidden>${o.icon('arrow_right')}</button></div><div class="k-dots" role="group" aria-label="Color">${Object.keys(DOT).map(k => `<button type="button" data-c="${k}" aria-label="${cap(k)}" aria-pressed="false" style="--c:${DOT[k]}"></button>`).join('')}</div></div>
<div class="k-mid"><div class="k-grid" tabindex="-1"><div class="k-in"></div></div><p class="k-none" hidden>Nothing like that here</p></div>
<div class="k-tune" hidden><div class="k-drawer" hidden></div><div class="k-strip"><b class="k-name"></b><span class="k-wells"></span><button type="button" class="k-lock" aria-pressed="false" aria-label="Lock">${o.icon('unlock')}</button><button type="button" class="k-off" aria-label="Take it off">${o.icon('cross')}</button></div></div>`;
  /* the bar above the character: what they have on, each with an x that takes it off */
  const bar = document.createElement('div'); bar.className = 'k-on'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Wearing'); el.parentNode.insertBefore(bar, el.parentNode.firstChild);
  const $ = q => el.querySelector(q), grid = $('.k-grid'), inner = $('.k-in'), rail = $('.k-rail'), tune = $('.k-tune'), draw3 = $('.k-drawer'), find = $('.k-find input');

  /* ---- a picture ---- */
  function skinOf(p, set) {   // the head a card shows: the visitor's own, with this on and nothing in front of it
    const h = p === 'heads' ? { ...H, ...set } : { ...H, ...PARTS[p].as, ...set }; if (p === 'heads') for (const k in locks) Object.assign(h, only(H, PARTS[k].keys)); if (p === 'hat' || p === 'heads') return h; if (D.HATS[h.hat]?.full) h.hat = NONE; return h;
  }
  function picture(c, p, set, turn = 0) {
    const h = skinOf(p, set), v = { ...PARTS[p].view, yaw: PARTS[p].view.yaw + turn }; let px;
    const design = p === 'hair' && cut(h.hair);
    if (design?.long) Object.assign(v,{boxes:'neck',at:[0,-1.8,0],zoom:.54,pitch:.06});
    if (design?.back) v.yaw = Math.PI - .45 + turn;
    if (v.boxes) px = drawAll(bases[S * 64]['default'], false, h).rgba; else { const s = new Skin(S); D.drawHead(s, h); px = s.rgba(); }
    if (P && P.draw(c, px, S, v)) return; const b = (c.b = c.b || document.createElement('canvas')); slow(b, px, v); const g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); g.drawImage(b, 0, 0, c.width, c.height);
  }
  let R = null; import('../experimental/heads/render3d.js').then(m => { R = m; }); function slow(b, px, v) { if (R) R.render(b, v.boxes ? R.body(px, S).slice(0, SETS[v.boxes].length) : [R.head(px, S)], { ...v, size: 96 }); }

  /* ---- the grid: cards near the window only ---- */
  const pool = new Map(), spare = []; let cols = 4, side = 120, rowH = 150, gap = 10, dpr = 1, ends = 0, jobs = new Set(), busy = 0, gen = 0, seen = [];
  function measure() {
    const w = grid.clientWidth; if (!w) return; gap = w < 420 ? 8 : 12; const min = w < 420 ? 98 : w < 720 ? 132 : 146; cols = Math.max(3, Math.floor((w - 6 + gap) / (min + gap))); side = Math.floor((w - 6 - gap * (cols - 1)) / cols); rowH = side + (w < 420 ? 22 : 26) + gap; dpr = Math.min(2, devicePixelRatio || 1); grid.style.setProperty('--s', side + 'px');
  }
  function fresh(keep) { gen++; for (const [, b] of pool) drop(b); pool.clear(); jobs.clear(); at = search(want, me, part); seen = []; ends = at.length_; $('.k-none').hidden = ends > 0; if (!keep) grid.scrollTop = 0; measure(); lay(); }
  const drop = b => { b.style.display = 'none'; b.i = -1; spare.push(b); };
  function lay() {
    if (!H || !at || !grid.clientHeight) return; const top = grid.scrollTop, h = Math.min(grid.clientHeight, innerHeight), a = Math.max(0, Math.floor((top - h * .6) / rowH) * cols), z = Math.ceil((top + h * 1.7) / rowH) * cols;
    for (const [i, b] of pool) if (i < a || i >= z) { if (b === document.activeElement) grid.focus({ preventScroll: true }); pool.delete(i); jobs.delete(b); drop(b); }
    for (let i = a; i < z; i++) { if (pool.has(i)) continue; const it = at(i); if (!it) { ends = Math.min(ends, i); break; } card(i, it); }
    const rows = ends === Infinity ? Math.ceil(z / cols) + 60 : Math.ceil(ends / cols); if (ends !== Infinity || rows * rowH > inner.offsetHeight || inner.offsetHeight > rows * rowH * 4) inner.style.height = rows * rowH + (tune.hidden ? 0 : tune.offsetHeight) + 'px'; go();
  }
  function card(i, it) {
    let b = spare.pop(); if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'k-tile'; b.innerHTML = '<span class="k-pic"><canvas></canvas></span><b></b>'; inner.appendChild(b); b.c = b.querySelector('canvas'); b.t = b.lastElementChild; }
    const p = it.part = it.part || part, n = Math.round(side * dpr); if (b.c.width !== n) b.c.width = b.c.height = n; else b.c.getContext('2d').clearRect(0, 0, n, n);
    b.i = i; b.it = it; b.drawn = false; b.classList.remove('is-in'); b.style.cssText = `transform:translate(${3 + (i % cols) * (side + gap)}px,${3 + Math.floor(i / cols) * rowH}px)`; b.firstElementChild.style.setProperty('--c', ground(i, it, p)); b.t.textContent = it.name; b.setAttribute('aria-label', it.name || PARTS[p].name + ' ' + (i + 1)); b.setAttribute('aria-pressed', String(worn(it))); pool.set(i, b); jobs.add(b);
  }
  /* the color behind a card: one that stands apart from what is on it, and none of its neighbors' */
  function ground(i, it, p) { if (seen[i]) return CARD[seen[i] - 1]; const s = it.set, main = p === 'heads' ? s.hat !== NONE ? s.hatC : s.hairC : p === 'skin' ? s.skin : (PARTS[p].main && s[PARTS[p].main[0]]) || H.skin, r = rng(it.key), not = [seen[i - 1], seen[i - 2], seen[i - cols]]; let best = -9, k = 0; CARD.forEach((c, n) => { if (not.includes(n + 1)) return; const v = Math.min(.5, far(c, main)) + Math.min(.3, far(c, H.skin)) * .5 + r.next() * .42; if (v > best) { best = v; k = n; } }); seen[i] = k + 1; return CARD[k]; }
  function go() { if (!busy && jobs.size) { busy = 1; requestAnimationFrame(work); } }
  function work() {
    const t = performance.now(), mid = grid.scrollTop + grid.clientHeight * .35; let l = [...jobs]; if (l.length > 1) l.sort((a, b) => Math.abs(Math.floor(a.i / cols) * rowH - mid) - Math.abs(Math.floor(b.i / cols) * rowH - mid) || a.i - b.i);
    for (const b of l) { jobs.delete(b); if (b.i < 0) continue; try { picture(b.c, b.it.part, b.it.set); } catch (e) { console.error(e); } b.drawn = true; b.classList.add('is-in'); if (performance.now() - t > 9) break; }
    if (jobs.size) requestAnimationFrame(work); else { busy = 0; if (thumbs.length) thumb(); }
  }
  const worn = it => { for (const k in it.set) if (it.set[k] !== H[k] && !(it.part === 'heads' && lockedKey(k)) && !(k === 'hseed' || k === 'hatN') && (it.set[k] || H[k])) return false; return true; }, lockedKey = k => Object.keys(locks).some(p => PARTS[p].keys.includes(k));
  function mark() { for (const [, b] of pool) b.setAttribute('aria-pressed', String(worn(b.it))); }
  grid.addEventListener('scroll', () => { if (!grid.t) grid.t = requestAnimationFrame(() => { grid.t = 0; lay(); }); }, { passive: true });
  new ResizeObserver(() => { const w = cols, s = side; measure(); if (w !== cols || s !== side) { const i = Math.floor(grid.scrollTop / rowH) * w; for (const [, b] of pool) drop(b); pool.clear(); jobs.clear(); seen = []; inner.style.height = ''; grid.scrollTop = Math.floor(i / cols) * rowH; } lay(); }).observe(grid);

  /* ---- the rail: each part, as a small picture of what it does to this head ---- */
  let thumbs = []; const SHOW = { heads: 1, hat: 1, glasses: 1 };
  function rails() { thumbs = IDS.slice(); if (!busy) thumb(); }
  function thumb() {
    if (busy || !thumbs.length) return; busy = 1; requestAnimationFrame(() => { const t = performance.now(); while (thumbs.length && performance.now() - t < 8) { const p = thumbs.shift(), c = rail.querySelector(`[data-p=${p}] canvas`), q = PARTS[p]; let set = p === 'heads' ? { ...H } : only(H, q.keys); if (q.off && (!H[p] || H[p] === NONE)) set = look(p, designs(p)[{ hat: 0, glasses: 3, neck: 1, beard: 6 }[p] || 0], 0, me); if (c.width < 9) c.width = c.height = Math.round(44 * Math.min(2, devicePixelRatio || 1)); try { picture(c, p, set); } catch (e) { console.error(e); } } busy = 0; if (jobs.size) go(); else if (thumbs.length) thumb(); });
  }
  function shelves() {
    const l = part === 'hair' && me.female ? shelvesFemale : ART.SHELVES[part] || [], box = $('.k-shelves'); box.innerHTML = l.length > 1 && !want.q ? `<button type="button" data-s="" aria-pressed="${!want.shelf}">All</button>` + l.map(s => `<button type="button" data-s="${s.id}" aria-pressed="${s.id === want.shelf}">${s.name}</button>`).join('') : ''; $('.k-dots').hidden = !want.q && !PARTS[part].main; $('.k-want').hidden = $('.k-dots').hidden && !box.children.length; $('.k-line').hidden = !box.children.length; box.scrollLeft = 0; const W = $('.k-want'); W.classList.toggle('no-line', !box.children.length); W.classList.toggle('no-dots', $('.k-dots').hidden); hue(!!want.color); slid();
    dots();
  }
  function dots() { el.querySelectorAll('[data-c]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.c === want.color))); hue(!!want.color || $('.k-want').classList.contains('is-hue')); }
  /* the kinds slide: with a finger, the wheel, or the arrow, which starts over at the end. On a phone the colors take their place, behind a button */
  const line = $('.k-shelves'), slid = () => { const more = line.scrollWidth - line.clientWidth; $('.k-slide').hidden = more < 4; line.classList.toggle('is-more', more - line.scrollLeft > 4); $('.k-slide').classList.toggle('is-back', more >= 4 && more - line.scrollLeft <= 4); };
  function hue(on) { $('.k-want').classList.toggle('is-hue', on); const b = $('.k-hue'); b.setAttribute('aria-expanded', String(on)); b.style.setProperty('--c', want.color ? DOT[want.color] : 'transparent'); b.classList.toggle('is-on', !!want.color); }
  line.addEventListener('scroll', slid, { passive: true }); new ResizeObserver(slid).observe(line);
  line.addEventListener('wheel', e => { if (line.scrollWidth > line.clientWidth && !e.deltaX) { line.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
  $('.k-slide').onclick = () => line.scrollTo({ left: line.scrollWidth - line.clientWidth - line.scrollLeft <= 4 ? 0 : line.scrollLeft + line.clientWidth * .7, behavior: calm() ? 'auto' : 'smooth' });
  $('.k-hue').onclick = () => { const on = !$('.k-want').classList.contains('is-hue'); if (!on && want.color) { want.color = ''; shelves(); fresh(); } hue(on); };
  function open(p, keep) { part = p; if (!keep) { want = { shelf: '', color: PARTS[p].main ? want.color : '', words: [], q: '' }; find.value = ''; $('.k-clear').hidden = true; } rail.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.p === p && !want.words.length))); const b = rail.querySelector(`[data-p=${p}]`); if (rail.scrollWidth > rail.clientWidth) rail.scrollTo({ left: b.offsetLeft - rail.clientWidth / 2 + b.offsetWidth / 2, behavior: calm() ? 'auto' : 'smooth' }); drawer = ''; shelves(); tuned(); fresh(); camera(PARTS[p].cam); }
  rail.onclick = e => { const b = e.target.closest('button'); if (b && H) open(b.dataset.p); };
  $('.k-shelves').onclick = e => { const b = e.target.closest('button'); if (!b) return; want.shelf = b.dataset.s; if (part === 'hair' && me.female && want.shelf === 'original') { want.color = ''; dots(); } for (const x of line.children) x.setAttribute('aria-pressed', String(x === b)); const L = b.offsetLeft - line.offsetLeft; if (L < line.scrollLeft || L + b.offsetWidth > line.scrollLeft + line.clientWidth) line.scrollTo({ left: L - 40, behavior: calm() ? 'auto' : 'smooth' }); fresh(); };
  $('.k-dots').onclick = e => { const b = e.target.closest('button'); if (!b) return; want.color = want.color === b.dataset.c ? '' : b.dataset.c; if (part === 'hair' && me.female && want.shelf === 'original') { want.shelf = ''; shelves(); } dots(); fresh(); };
  function typed() { const q = find.value.trim(); picked = false; $('.k-clear').hidden = !q; const l = word(q).filter(w => !['the', 'a', 'with', 'and'].includes(w)), c = l.map(w => FAM[w] ? w : SAY[w]).filter(Boolean)[0] || ''; want = { shelf: '', color: c, words: l.filter(w => !(FAM[w] || SAY[w])), q }; if (c && !want.words.length && !PARTS[part].main) part = 'hat'; open(part, true); }
  find.oninput = () => { clearTimeout(find.t); find.t = setTimeout(typed, 160); }; find.onkeydown = e => { if (e.key === 'Escape' && find.value) { e.stopPropagation(); find.value = ''; typed(); } if (e.key === 'Enter') find.blur(); };
  $('.k-clear').onclick = () => { find.value = ''; typed(); find.focus(); };

  /* ---- wearing ---- */
  function set(n, how, p) { if (n.hairC !== H.hairC) how = { ...how, color: how.hair || Object.values(how)[0] }; hist.push([H, by]); if (hist.length > 80) hist.shift(); H = n; by = { ...by, ...how }; after(p); }
  function after(p) { me.H = H; o.peek && (peeked = null); o.wear(H, MOVE[p || 'heads'] || p);   // the small moves: with the camera this close, raised arms would hide the face
    $('.k-undo').disabled = !hist.length; mark(); tuned(); wearing(); railsSoon(); }
  const railsSoon = () => { clearTimeout(rails.t); rails.t = setTimeout(rails, 260); };
  function dressed(it) {   // the head with this card on
    const p = it.part, h = HIDES[p]; let n = { ...H }; if (p === 'heads') return skinOf('heads', it.set); if (h && !locks[h[0]] && h[1](H)) n[h[0]] = NONE; return { ...n, ...it.set };
  }
  function wear(it) { const p = it.part; if (worn(it) && PARTS[p].off) return takeOff(p); set(dressed(it), p === 'heads' ? Object.fromEntries(WORN.filter(k => !locks[k]).map(k => [k, 'head'])) : { [p]: 'hand' }, p); if (want.words.length) { part = p; picked = true; tuned(); } lockIcons(); }
  const has = p => p === 'ears' ? H.ring !== NONE || H.ears !== 'round' : !!H[p] && H[p] !== NONE;
  function takeOff(p) { if (locks[p]) { delete locks[p]; lockIcons(); } set(p === 'ears' ? { ...H, ears: 'round', ring: NONE } : { ...H, [p]: PARTS[p].off }, { [p]: 'hand' }, p); }
  const ON = ['hat', 'glasses', 'beard', 'mark', 'makeup', 'ears', 'neck', 'pack'], piece = {};   // what can come off
  const nameOf = p => titled(p, p === 'ears' ? H.ears + ' ' + H.ring : H[p], only(H, PARTS[p].keys)) || PARTS[p].name;
  function wearing() {
    const l = ON.filter(has); bar.classList.toggle('is-empty', !l.length); for (const p in piece) if (!l.includes(p)) { piece[p].remove(); delete piece[p]; }
    l.forEach((p, i) => { let e = piece[p]; if (!e) { e = piece[p] = document.createElement('span'); e.className = 'k-piece'; e.dataset.on = p; e.innerHTML = `<button type="button" class="k-see"><canvas></canvas></button><button type="button" class="k-x">${o.icon('cross')}</button>`; }
      if (bar.children[i] !== e) bar.insertBefore(e, bar.children[i] || null); const n = nameOf(p); e.firstChild.setAttribute('aria-label', n); e.lastChild.setAttribute('aria-label', 'Take off: ' + n); });
    const todo = l.slice(); cancelAnimationFrame(wearing.f); (function some() { const t = performance.now(); while (todo.length && performance.now() - t < 7) { const p = todo.shift(), e = piece[p]; if (!e) continue; const g = stable(skinOf(p, only(H, PARTS[p].keys))) + S + '|' + bid; if (e.sig === g) continue; e.sig = g; const c = e.querySelector('canvas'), n = Math.round(48 * Math.min(2, devicePixelRatio || 1)); if (c.width !== n) c.width = c.height = n; picture(c, p, only(H, PARTS[p].keys)); } if (todo.length) wearing.f = requestAnimationFrame(some); })();
  }
  bar.onclick = e => { const b = e.target.closest('button'), q = b && b.parentNode.dataset.on; if (!q || !H) return; if (b.className !== 'k-x') return open(q); const next = b.parentNode.nextElementSibling || b.parentNode.previousElementSibling, key = e.detail === 0; takeOff(q); if (key) (next && next.isConnected ? next.lastChild : $('.k-undo')).focus({ preventScroll: true }); };
  bar.addEventListener('wheel', e => { if (bar.scrollWidth > bar.clientWidth && !e.deltaX) { bar.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
  inner.onclick = e => { const b = e.target.closest('.k-tile'); if (b) { wear(b.it); if (!calm() && b.animate) b.firstElementChild.animate([{ transform: 'scale(.94)' }, { transform: 'scale(1.03)' }, { transform: 'none' }], { duration: 260, easing: 'ease-out' }); } };
  $('.k-undo').onclick = () => { const l = hist.pop(); if (!l) return; H = l[0]; by = l[1]; after(''); refresh(); };
  $('.k-dice').onclick = function () {
    if (!H) return; const i = this.querySelector('svg'); if (i.animate && !calm()) i.animate([{ transform: 'none' }, { transform: 'rotate(360deg)' }], { duration: 450, easing: 'cubic-bezier(.3,1.4,.5,1)' });
    const at = 9000 + ++seed * 7 + Math.floor(Math.random() * 1e6), dice = rng('dice' + at), it = person(at, me, dice.chance(.5) ? anybody(dice) : null), n = skinOf('heads', it.set); if (!locks.skin) n.skin = rng('tone' + seed + Math.random()).pick(D.SKINS); set(n, Object.fromEntries(WORN.filter(k => !locks[k]).map(k => [k, 'random'])), ''); refresh();
  };
  /* the cards show the visitor's own head: after a change to the rest of it, they are drawn again, the ones in sight first */
  function refresh() { for (const [, b] of pool) jobs.add(b); go(); }

  /* ---- pointing at a card: it turns, and the character tries it on ---- */
  let peeked = null, over = null, spin = 0;
  function leave() { clearTimeout(leave.t); if (over) { const b = over; over = null; cancelAnimationFrame(spin); if (b.i >= 0 && b.drawn) { jobs.add(b); go(); } } leave.t = setTimeout(() => { if (peeked && !over) { peeked = null; o.peek(null); } }, 60); }
  function point(b) { if (b === over) return; leave(); clearTimeout(leave.t); over = b; const t0 = performance.now(); clearTimeout(point.t); point.t = setTimeout(() => { if (over === b && b.i >= 0) { peeked = b; o.peek(worn(b.it) ? null : dressed(b.it)); } }, 90);
    if (calm() || !P) return; (function turn(t) { if (over !== b || b.i < 0) return; if (b.drawn) { const k = (t - t0) / 1000; picture(b.c, b.it.part, b.it.set, Math.sin(k * 1.9) * .62 * Math.min(1, k * 2)); } spin = requestAnimationFrame(turn); })(t0); }
  if (mouse) { inner.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const b = e.target.closest('.k-tile'); if (b) point(b); }); inner.addEventListener('pointerleave', leave); grid.addEventListener('pointerleave', leave); }
  inner.addEventListener('keydown', e => { const b = e.target.closest('.k-tile'), d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }[e.key]; if (!b || !d) return; e.preventDefault(); const to = b.i + d; if (to < 0) return; const y = Math.floor(to / cols) * rowH; if (y < grid.scrollTop) grid.scrollTop = y; else if (y + rowH > grid.scrollTop + grid.clientHeight - (tune.hidden ? 0 : tune.offsetHeight)) grid.scrollTop = y + rowH - grid.clientHeight + (tune.hidden ? 0 : tune.offsetHeight); lay(); const c = pool.get(to); if (c) { c.focus({ preventScroll: true }); if (o.peek) o.peek(dressed(c.it)); peeked = c; } });

  /* ---- what is worn, and what can be changed about it. Asked of the drawing: a color it doesn't show gets no button ---- */
  const bytes = h => { if (PARTS[part].view.boxes) return drawAll(bases[S * 64]['default'], false, h).rgba; const s = new Skin(S); D.drawHead(s, h); return s.rgba(); }, differs = (a, b) => { for (let i = 0; i < a.length; i += 1) if (a[i] !== b[i]) return true; return false; };
  let knobs = { sig: '' }, picked = false;   // picked: in a search, what is worn shows once a card has been pressed
  function knobsOf() {
    const q = PARTS[part], sig = part + S + (H[part] || '') + '|' + ['logo', 'hatP', 'fx', 'ring', 'ears'].map(k => H[k]).join() + bid; if (knobs.sig === sig) return knobs; const h = { ...H, ...q.as, ...only(H, q.keys) }, a = bytes(h), can = (k, v) => differs(a, bytes({ ...h, [k]: v }));
    const wells = (q.colors || []).filter(k => can(k, '#ff00fe')), picks = []; if (part === 'hat') { const L = Object.keys(BADGES); if (L.some((k, i) => i < 3 && can('logo', k === H.logo ? L[4] : k))) picks.push(['logo', 'Logo', ['', ...L]]); const Q = about('hat').get(H.hat)?.patterns || []; if (Q.length) picks.push(['hatP', 'Pattern', ['', ...Q]]); } if (part === 'hair') picks.push(['fx', 'Dye', Object.keys(D.HAIR_FX)]);
    return knobs = { sig, wells, picks, length: part === 'hair' && (can('length', (H.length || 0) > 1 ? -1 : 2)) };
  }
  const NAMES = { hatC: 'Color', hatC2: 'Second color', hatC3: 'Third color', patC: 'Pattern color', patC2: 'Second pattern color', strapC: 'Strap', hairC: 'Hair color', hair2: 'Dye color', tieC: 'Hair tie', iris: 'Eye color', iris2: 'Other eye', lip: 'Lip color', beardC: 'Beard color', paintC: 'Color', shadowC: 'Eye shadow', frameC: 'Frame', lensC: 'Lens', jewel: 'Metal', gem: 'Stone', neckC: 'Metal', neckG: 'Stone', clothC: 'Color', clothC2: 'Second color', bagC: 'Color', bagC2: 'Second color' };
  const colorOf = k => H[k] && /^#/.test(H[k]) ? H[k] : k === 'iris2' ? H.iris : k === 'beardC' ? H.hairC : k === 'tieC' ? H.hatC : D.HEAD[k] || D.NECK[k] || '#8d9199';
  function tuned() {
    const q = PARTS[part], on = H && !(want.words.length && !picked) && part !== 'heads' && (part === 'skin' || has(part)); if (!on) { drawer = ''; if (!tune.hidden) { tune.hidden = true; } return; }
    const k = knobsOf(), was = tune.hidden; tune.hidden = false; $('.k-name').textContent = titled(part, part === 'ears' ? H.ears + ' ' + H.ring : H[part], only(H, q.keys)) || 'Skin tone';
    $('.k-wells').innerHTML = k.wells.map(w => `<button type="button" class="k-well" data-w="${w}" aria-label="${NAMES[w] || 'Color'}" aria-expanded="${drawer === w}" style="--c:${colorOf(w)}"></button>`).join('') + k.picks.map(([w, n]) => `<button type="button" class="k-pill" data-w="${w}" aria-expanded="${drawer === w}">${n}</button>`).join('') + (k.length ? `<span class="k-len" role="group" aria-label="Length"><button type="button" data-len="-1" aria-label="Shorter"${(H.length || 0) <= -2 ? ' disabled' : ''}><i></i></button><b>Length</b><button type="button" data-len="1" aria-label="Longer"${(H.length || 0) >= 4 ? ' disabled' : ''}>${o.icon('plus')}</button></span>` : '');
    const L = $('.k-lock'); L.setAttribute('aria-pressed', String(!!locks[part])); L.innerHTML = o.icon(locks[part] ? 'lock' : 'unlock'); L.setAttribute('aria-label', locks[part] ? 'Unlock' : 'Lock'); $('.k-off').hidden = !q.off && part !== 'ears'; drawers(); if (was) lay();
  }
  function drawers() {
    if (!drawer) { draw3.hidden = true; draw3.textContent = ''; draw3.now = ''; return; } draw3.hidden = false; const pick = knobs.picks.find(p => p[0] === drawer), dyed = cut(H.hair) && (drawer === 'hairC' || drawer === 'hair2'), sig = drawer + part + (dyed ? '.tint' : ''); if (draw3.now !== sig) {
      draw3.now = sig; draw3.scrollLeft = 0; if (pick) { draw3.className = 'k-drawer is-pics'; draw3.innerHTML = pick[2].map(v => `<button type="button" data-v="${v}" aria-label="${v ? cap(D.HAIR_FX[v] || ((drawer === 'hatP' ? PATTERNS : BADGES)[v] || {}).name || v) : 'None'}"><canvas width="112" height="112"></canvas></button>`).join(''); }
      else if (dyed) {
        draw3.className = 'k-drawer';
        draw3.innerHTML = '<input type="color" aria-label="Custom hair tint" title="Custom hair tint" style="width:2.15rem;height:2.15rem;padding:0;margin:auto;border:0;cursor:pointer">' +
          dyes.map(([name,c])=>`<button type="button" data-v="${c}" title="${name}" aria-label="${name}" style="--c:${c}"></button>`).join('');
        draw3.firstChild.onchange = e => tweak(drawer,e.target.value);
      }
      else { const hairy = ['hairC', 'hair2', 'beardC'].includes(drawer) ? [...D.HAIRS.natural, ...D.HAIRS.bold] : drawer === 'iris' || drawer === 'iris2' ? D.IRISES : ['neckC', 'jewel'].includes(drawer) ? D.JEWELS : [], l = [...new Set([...hairy, ...me.cloth.slice(0, 6), ...ALL])]; draw3.className = 'k-drawer'; draw3.innerHTML = l.map(c => `<button type="button" data-v="${c}" aria-label="${cap(family(c))}" style="--c:${c}"></button>`).join(''); }
    }
    if (pick) { const l = [...draw3.children], mine = gen + '|' + stable(only(H, PARTS[part].keys.filter(k => k !== drawer))) + S; if (draw3.sig !== mine + drawer) { draw3.sig = mine + drawer; let i = 0; (function some() { const t = performance.now(); while (i < l.length && performance.now() - t < 8) { const b = l[i++]; if (!b.isConnected) return; picture(b.firstChild, part, { ...only(H, PARTS[part].keys), [drawer]: b.dataset.v }); } if (i < l.length) requestAnimationFrame(some); })(); } }
    for (const b of draw3.children) if (b.type === 'color') b.value = colorOf(drawer); else b.setAttribute('aria-pressed', String(b.dataset.v === (pick ? H[drawer] || '' : colorOf(drawer))));
  }
  const tweak = (k, v) => { set({ ...H, [k]: v }, { [part]: 'hand' }, null); };
  tune.onclick = e => { const b = e.target.closest('button'); if (!b || !H) return; if (b.dataset.w) { drawer = drawer === b.dataset.w ? '' : b.dataset.w; tuned(); const w = tune.querySelector(`[data-w=${b.dataset.w}]`); if (w) w.focus({ preventScroll: true }); } else if (b.dataset.len) tweak('length', Math.max(-2, Math.min(4, (H.length || 0) + +b.dataset.len))); else if (b.dataset.v !== undefined) tweak(drawer, b.dataset.v); else if (b.classList.contains('k-lock')) { if (locks[part]) delete locks[part]; else locks[part] = true; tuned(); lockIcons(); } else if (b.classList.contains('k-off')) { takeOff(part); } };
  function lockIcons() { rail.querySelectorAll('button').forEach(b => { b.querySelector('.k-l').hidden = !locks[b.dataset.p]; }); }
  el.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer) { drawer = ''; tuned(); } });

  /* ---- the camera: close to what is being changed. The page says where home is (v.home: how far, how high, from which side the character is seen from the front), since the land behind it turns along ---- */
  const CAM = { all: [0, 1, 0], head: [6.5, .6, 0], face: [9.5, .5, 0], side: [9.5, .46, -.75], chest: [7, .68, 0], back: [0, .92, Math.PI + .1] }; let cam = 0;
  function camera(k) {
    const v = o.view && o.view(); if (!v || !v.controls) return; const [y, d, yaw] = CAM[k] || CAM.all, c = v.camera, T = v.controls.target, mine = ++cam, home = v.home || { d: 4.5 + 16.5 / Math.tan(v.fov / 180 * Math.PI / 2) / v.zoom, e: .04, side: () => 0 };
    const off = c.position.clone().sub(T), from = { y: T.y, d: off.length(), a: Math.atan2(off.x, off.z), e: Math.asin(Math.max(-1, Math.min(1, off.y / off.length()))) }, at = document.querySelector('.s-look .slot'), thin = v.home && at && at.clientWidth ? Math.max(1, .6 * at.clientHeight / at.clientWidth) : 1, to = { y, d: home.d * d * thin,   /* thin: a tall, narrow place (a tablet), so that both arms stay in it */
      a: home.side() + yaw, e: k === 'all' || !CAM[k] ? home.e : .04 }; while (from.a - to.a > Math.PI) from.a -= 2 * Math.PI; while (from.a - to.a < -Math.PI) from.a += 2 * Math.PI;
    const t0 = performance.now(), ms = calm() ? 0 : 750; (function step(t) { if (mine !== cam) return; const q = ms ? Math.min(1, Math.max(0, (t - t0) / ms)) : 1, u = 1 - Math.pow(1 - q, 3), m = n => from[n] + (to[n] - from[n]) * u, r = m('d'), e = m('e'); T.set(0, m('y'), 0); c.position.set(Math.sin(m('a')) * Math.cos(e) * r, m('y') + Math.sin(e) * r, Math.cos(m('a')) * Math.cos(e) * r); c.lookAt(T); if (q < 1) requestAnimationFrame(step); })(t0);
  }
  return {
    put: drawAll,
    start(b, h) { bases = b; own = h.skin; H = h; bid++; locks = { skin: true }; by = {}; hist = []; $('.k-undo').disabled = true; try { const f = b[128]['default'], c = readClothes({ size: 128, slim: false, rgba: pixels(f) }, h.skin); me = { H, cloth: [...new Set([...c.accents, c.top, c.leg])].filter(Boolean).slice(0, 6) }; } catch (e) { me = { H, cloth: [] }; } me.female = el.ownerDocument.getElementById('arms')?.dataset.a === 'slim'; lockIcons(); open('heads'); this.look(false, true); wearing(); rails(); },
    size(r) { const n = r / 64; if (n === S) return; S = n; if (H) { bid++; refresh(); rails(); tuned(); wearing(); } },
    base(b) { bases = b; bid++; if (PARTS[part].view.boxes) refresh(); wearing(); railsSoon(); },
    look(on, now) { const v = o.view && o.view(); if (on) camera(PARTS[part].cam); else if (v && v.home) { if (now) { cam++; v.home.go(); } else camera('all'); } else { cam++; if (v && v.controls) { v.controls.target.set(0, 0, 0); if (v.resetCameraPose) v.resetCameraPose(); } } },
    get head() { return H; }, get by() { return by; }, get locks() { return locks; },
  };
}
