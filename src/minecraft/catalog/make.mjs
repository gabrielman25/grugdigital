// The finished designs people pick from before a maker opens: their pictures, and the settings the maker starts with. Read README.md first.
//   node make.mjs [list]  writes catalog.json here, and static/pack-shack/catalog/. A list's name (tools, pets, cats, wolf-armor, shields, armor, trims, wands, headpieces, horses, horse-armor, weapons, shulkers, totem): only that one. Needs Python with Pillow, and nothing to install.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { registerHooks } from 'node:module'; import { Worker, isMainThread, parentPort } from 'node:worker_threads'; import { fileURLToPath } from 'node:url';
// the makers' own code, run as it is: their one library here is an unzipper, and Node has one
registerHooks({ resolve: (s, c, next) => s === 'fflate' ? { shortCircuit: true, url: 'data:text/javascript,import z from "node:zlib"; export const unzlibSync = b => new Uint8Array(z.inflateSync(b)), zlibSync = (b, o) => new Uint8Array(z.deflateSync(b, o))' } : next(s, c), load: (u, c, next) => next(u, u.endsWith('.json') ? { ...c, importAttributes: { type: 'json' } } : c) });
const only = process.argv[2], N = 320 /* the plain picture a tool's colors come from */, here = path.dirname(fileURLToPath(import.meta.url)), slug = s => s.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-');

// a second look for each animal, next to its first one. [color, pattern]
const SECOND = { tiger: ['white', 'classic'], lion: ['white', 'full-mane'], hyena: ['rust', 'striped'], bear: ['polar', 'plain'], redpanda: ['honey', 'pale-face'], raccoon: ['blond', 'classic'], snowleopard: ['slate', 'clouds'], cow: ['red', 'belted'], pig: ['black', 'saddle'], goat: ['black', 'two-tone'], panda: ['brown', 'classic'], capybara: ['golden', 'spotted'], fox: ['arctic', 'classic'], zebra: ['golden', 'classic'], skunk: ['cream', 'swirled'], badger: ['sandy', 'honey'], leopard: ['black', 'rosettes'], cheetah: ['snow', 'king'], sheep: ['black', 'dark-face'], deer: ['brown', 'reindeer'], giraffe: ['white', 'patches'], elephant: ['brown', 'painted'], koala: ['brown', 'white-chest'], crocodile: ['white', 'banded'], axolotl: ['blue', 'plain'], frog: ['blue', 'dart'] };
// the pets in an element, five of each: 'animal color pattern element', and a state for the few that aren't living. They take turns with the plain ones above, group by group, so the first rows show both
const ELEMENTAL = {
  cats: ['tiger orange classic magma', 'snowleopard snow rosettes frost', 'lion tawny full-mane flame', 'cheetah golden spotted galaxy', 'leopard golden big-rosettes crystal', 'tiger white classic galaxy', 'lion white wild-mane sky', 'cheetah pale king storm', 'tiger dark broken shadow', 'leopard golden rosettes flame', 'snowleopard slate clouds galaxy', 'cheetah snow fine-spots blossom'],
  forest: ['fox red classic frost', 'redpanda russet classic blossom', 'bear black plain magma', 'panda black classic toxic', 'skunk black swirled storm', 'raccoon grey classic ocean', 'deer cream reindeer frost', 'badger grey classic shadow', 'koala silver white-chest sky', 'fox chestnut cross flame', 'panda black wide-band magma', 'redpanda honey pale-face sky', 'skunk black two-stripes toxic', 'bear polar chest-mark crystal', 'deer tawny spotted forest', 'raccoon brown wide-mask forest', 'badger silver broad-mask stone', 'fox arctic frosted shadow', 'skunk cream spotted flame', 'panda grey dappled ocean', 'redpanda crimson bold-tail storm', 'deer red spotted blossom', 'badger grey white-line frost', 'koala grey grizzled stone'],
  farm: ['cow black patches sky', 'pig pink spotted crystal', 'sheep white woolly forest', 'goat grey two-tone storm', 'cow brown belted frost', 'sheep white dark-face sky', 'pig black saddle shadow', 'cow black white-face toxic zombie', 'goat white patches stone', 'sheep grey patched toxic'],
  savanna: ['zebra black classic galaxy', 'giraffe tan patches magma', 'elephant grey painted crystal', 'hyena sand spotted storm', 'giraffe white leafy blossom', 'zebra golden broad flame', 'elephant dark plain stone', 'hyena dark striped shadow skeleton', 'giraffe dark small-patches stone'],
  water: ['axolotl blue plain ocean', 'frog green dart toxic', 'crocodile dark banded magma', 'capybara brown spotted blossom', 'axolotl pink speckled galaxy', 'frog green plain forest', 'capybara golden pale-belly ocean', 'crocodile green spotted ocean', 'axolotl white two-tone crystal', 'capybara brown plain forest']
};
const SUITS = { plate: ['iron.trim', 'gold.emblem', 'crimson.stripe'], scale: ['jade.trim', 'copper.bands', 'obsidian.trim'], chain: ['steel.trim', 'gold.half', 'frost.checks'], leather: ['copper.trim', 'leaf.stripe', 'bone.bands'], samurai: ['crimson.trim', 'obsidian.emblem', 'jade.half'], barding: ['gold.trim', 'frost.emblem', 'crimson.checks'], tech: ['frost.bands', 'obsidian.stripe', 'copper.trim'], bone: ['bone.trim', 'crimson.flames', 'leaf.trim'] };

/* the colors of a picture, by the names of the color filter: every name that covers a good part of it, the biggest first, and the middle
   color of that part, which picks the card's background (the asset studio's rule, in pack_shack.py and catalog.js) */
const hsl = (r, g, b) => { const x = Math.max(r, g, b) / 255, n = Math.min(r, g, b) / 255, l = x - n, a = (x + n) / 2, h = !l ? 0 : x === r / 255 ? ((g - b) / 255 / l + 6) % 6 : x === g / 255 ? (b - r) / 255 / l + 2 : (r - g) / 255 / l + 4; return [h * 60, l ? l / (1 - Math.abs(2 * a - 1)) * 100 : 0, a * 100]; };
const called = (r, g, b, gilt) => {   // gilt: dark yellow is gold in the shade, not green
  const [h, s, l] = hsl(r, g, b), c = Math.max(r, g, b) - Math.min(r, g, b);   // c: how much color there is, which s overstates in near-black and near-white
  if (l < 17 || (l < 24 && c < 26)) return 'black'; if (c < 26 || (s < 22 && l < 75) || (h > 190 && h < 260 && s < 22)) return l > 70 ? 'white' : 'gray';
  if (l > 72 && h > 20 && h < 75 && s < 60) return 'white';
  if (h < 12 || h >= 345) return l > 66 ? 'pink' : 'red'; if (h < 20) return s > 55 && l > 40 ? 'orange' : 'brown'; if (h < 38) return s > 72 && l > 45 ? 'orange' : 'brown';
  if (h < 66) return s > 45 && l > (gilt ? 24 : 40) ? 'yellow' : l > 34 && s < 45 ? 'brown' : 'green'; return h < 160 ? 'green' : h < 196 ? 'teal' : h < 248 ? 'blue' : h < 292 ? 'purple' : 'pink';
};
const colors = (px, gilt) => {
  const by = {}; let all = 0;   // strong colors count for more than greys, and the lit side for more than the shade, as they do to the eye
  for (let i = 0; i < px.length; i += 4) if (px[i + 3] > 200) {
    const q = [px[i], px[i + 1], px[i + 2]], hi = Math.max(...q), w = (1 + (hi - Math.min(...q)) / 100) * (.3 + hi / 255), o = by[called(...q, gilt)] ??= [0, 0, 0, 0]; o[0] += w; for (const j of [0, 1, 2]) o[j + 1] += q[j] * w; all += w;
  }
  const l = Object.entries(by).sort((a, b) => b[1][0] - a[1][0]), m = l[0][1];
  return { hex: '#' + [1, 2, 3].map(j => Math.round(m[j] / m[0]).toString(16).padStart(2, '0')).join(''), colors: l.filter(([, o], i) => !i || o[0] / all > .17).map(x => x[0]) };
};
/* an animal's coat goes by the name it already has: COAT and the rest are in ../pet-maker/page/facts.js. A suit too */
const ARMOR = { iron: 'gray', steel: 'gray', gold: 'yellow', copper: 'orange', obsidian: 'black', jade: 'green', crimson: 'red', frost: 'blue', bone: 'white', leaf: 'green' };   // the armor's colors, by the filter's names

// a shield's three kinds, as the shield maker calls them, and holds of its own: { design: [number in shield-poses.js, on the other arm] }
const SHIELD_KINDS = [['classic', 'Classic'], ['modern', 'Modern'], ['scrap', 'Scrap']], SHIELD_HOLD = {};
// tools that look best in one pose: [type, number in poses.js, turned the other way]
const HOLD = {}, HELD = ['tools', 'shields'];   // HELD: the lists whose things somebody holds, a picture of its own in the card's color

if (!isMainThread) {
  const { picture } = await import('../tool-maker/page/picture.js'), { LOOK, clean } = await import('../tool-maker/page/items.js');
  const P = await import('./pose.js'), { POSES } = await import('./poses.js'), A = await import('./armor-pose.js'), G = await import('../armor-maker/gen/index.js'), F = await import('./wand-pose.js'), D = await import('./head-pose.js'), Z = await import('./weapon-pose.js'), R = await import('./horse-pose.js'), { shootLayers } = await import('./horse-figure.js'), { paint } = await import('../horse-maker/page/work.js'), B = await import('./shulker-pose.js');
  const O = await import('./totem-pose.js'), { build: totem } = await import('../totem-maker/gen/index.js'), { ready: design, toMake } = await import('../totem-maker/page/items.js'), { readPng } = await import('../totem-maker/gen/readpng.js'), { totemFacts } = await import('../totem-maker/page/facts.js'), who = k => ({ ...readPng(fs.readFileSync(path.join(here, `../totem-maker/people/${k}.png`))), slim: false });
  parentPort.on('message', ({ id, t, start, pose: [role, n, mirror], armor, trim, color, wand, head, horse, coat, gun, shulker, totem: tt }) => {
    if (tt) { const d = design(tt), px = O.card(totem({ skin: who(d.who), ...toMake(d) }), O.W, O.H, 3); return parentPort.postMessage({ id, tool: px, facts: totemFacts(d, px) }); }   // its colors are only known from the picture
    if (shulker) return parentPort.postMessage({ id, tool: B.shoot(shulker, n, mirror) });
    if (gun) return parentPort.postMessage({ id, tool: Z.shoot(gun, n, mirror) });
    if (coat) return parentPort.postMessage({ id, tool: shootLayers([paint(coat)], n, mirror, .25) });
    if (horse) return parentPort.postMessage({ id, tool: R.shoot(horse, n, mirror) });
    if (head) return parentPort.postMessage({ id, tool: D.shoot(D.headpiece(head), n, mirror) });
    if (wand) return parentPort.postMessage({ id, tool: F.shoot(F.wand(wand), n, mirror) });
    if (armor) { const on = G.make(armor); return parentPort.postMessage({ id, tool: A.shoot(trim ? A.over(on, G.paintTrim(G.makeTrim(trim), color)) : on, n, mirror) }); }   // the plain picture is only for its colors, the one on the card is the figure that holds it
    const it = clean({ t, name: '', ...start, look: { ...LOOK } }), tool = P.tool(it), s = P.stage({ ...POSES[role][n], mirror }, tool), r = P.shoot(s);
    parentPort.postMessage({ id, px: picture(it, N), ...r });
  }); parentPort.postMessage(null);
} else {
  const out = path.join(here, '../../../static/pack-shack/catalog'), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'catalog-')), COLORS = {}, put = (f, px) => fs.writeFileSync(path.join(tmp, f + '.rgba'), Buffer.from(px.buffer, px.byteOffset, px.byteLength));
  const LIST = {}, START = {}, TAGS = JSON.parse(fs.readFileSync(path.join(here, 'tags.json'), 'utf8')), P = await import('./pose.js'), { POSES, WOLVES, CATS, ARMORED } = await import('./poses.js');

  // swords and tools: every design, just as the maker's Design tab makes it
  const { KINDS } = await import('../tool-maker/page/kinds.js'), { designs, full } = await import('../tool-maker/page/designs.js'), { defaults } = await import('../tool-maker/gen/index.js'), jobs = [], turn = {};
  LIST.tools = { groups: KINDS.map(k => [k.id, k.name + 's']), items: [] };
  for (const k of KINDS) for (const [style, d] of Object.entries(designs(k.id))) {
    const id = `${k.id}.${slug(d.name)}`, base = defaults(k.id), all = full(k.id, style), start = { seed: d.name, made: 'A1', style, params: Object.fromEntries(Object.entries(all).filter(([q, v]) => JSON.stringify(v) !== JSON.stringify(base[q]))), effect: { strength: 1, time: 2, color: null, ...d.effect } };
    LIST.tools.items.push({ id, name: d.name, g: k.id }); START[id] = { t: k.id, ...start }; 
    // a pose of its type, the next one each time, and turned the other way now and then, so neighbors differ. HOLD: the ones that ask for a certain pose
    const tags = TAGS.tools.items[id.split('.')[1]] || [], role = ['hammer', 'spear', 'scythe'].find(r => tags.includes(r) && ['axe', 'shovel', 'hoe'].includes(k.id)) || k.id, n = turn[role] = (turn[role] ?? -1) + 1, m = POSES[role].length;
    jobs.push({ id: 'tools/' + id, t: k.id, start, pose: HOLD[id] || [role, n % m, (n + (n / m | 0)) % 2 === 1] });
  }
  // armor: every finished set and every finished trim of the armor maker, worn in turn as armor-pose.js says. What the filters go by comes out of their settings, as for the new ones that a visitor's browser makes
  const { ready, toMake } = await import('../armor-maker/page/items.js'), { showTrim, STYLES: SETS, TRIM_STYLES: TRIMS } = await import('../armor-maker/gen/index.js'), facts = await import('../armor-maker/page/facts.js'), worn = (list, i, m) => { if (!only || only === list) jobs.push({ ...m, pose: ['', i % 8, (i + (i / 8 | 0)) % 2 === 1] }); };
  LIST.armor = { groups: facts.TYPES.filter(([k]) => Object.values(SETS).some(s => s.theme === k)), styles: facts.MATERIALS, suggest: ['horns', 'crown', 'hood', 'visor', 'camo', 'glowing-cracks', 'sparkles', 'emblem'], items: Object.keys(SETS).map((id, i) => { const it = ready('armor', id); worn('armor', i, { id: 'armor/' + id, armor: toMake(it) }); return { id, name: it.name, ...facts.armorFacts(it.params.look, SETS[id].theme) }; }) };
  LIST.trims = { groups: facts.TRIM_TYPES, styles: facts.TRIM_STYLES, suggest: ['star', 'tree', 'wings', 'eye', 'drop', 'thick', 'thin'], items: Object.keys(TRIMS).map((id, i) => { const it = ready('trim', id), s = showTrim(i); worn('trims', i, { id: 'trims/' + id, armor: s.item, trim: toMake(it), color: s.color }); return { id, name: it.name, ...facts.trimFacts(it.params.look, s.item.params) }; }) };
  // fire wands: every finished design of the wand maker, held up in turn as wand-pose.js says
  const M = await import('../wand-maker/page/items.js'), { STYLES: WANDS } = await import('../wand-maker/gen/index.js'), about = await import('../wand-maker/page/facts.js'), { POSES: LIT } = await import('./wand-pose.js'), nthOf = {};
  LIST.wands = { groups: about.TYPES, styles: about.HANDLES, suggest: about.SUGGEST, items: Object.keys(WANDS).map(id => { const it = M.ready(id), f = about.wandFacts(it.params.look), i = nthOf[f.g] = (nthOf[f.g] ?? about.TYPES.findIndex(t => t[0] === f.g) - 1) + 1; if (!only || only === 'wands') jobs.push({ id: 'wands/' + id, wand: M.toMake(it), pose: ['', i % LIT.length, (i + (i / LIT.length | 0)) % 2 === 1] }); return { id, name: it.name, ...f }; }) };
  // headpieces: every finished design of the headpiece maker, worn as head-pose.js says
  const E = await import('../headpiece-maker/page/items.js'), { STYLES: HEADS } = await import('../headpiece-maker/gen/index.js'), hf = await import('../headpiece-maker/page/facts.js'), { POSES: WORN } = await import('./head-pose.js'), nthH = {};
  LIST.headpieces = { groups: hf.TYPES, styles: hf.MADE, suggest: hf.SUGGEST, items: Object.keys(HEADS).map(id => { const it = E.ready(id), f = hf.headFacts(it.params.look), i = nthH[f.g] = (nthH[f.g] ?? hf.TYPES.findIndex(t => t[0] === f.g) - 1) + 1; if (!only || only === 'headpieces') jobs.push({ id: 'headpieces/' + id, head: E.toMake(it), pose: ['', i % WORN.length, (i + (i / WORN.length | 0)) % 2 === 1] }); return { id, name: it.name, ...f }; }) };
  // horses: every finished one of the horse maker, standing as horse-figure.js says
  const V = await import('../horse-maker/page/items.js'), vf = await import('../horse-maker/page/facts.js'), { POSES: STANDS } = await import('./horse-figure.js'), nthV = {};
  LIST.horses = { groups: vf.TYPES, styles: vf.PATTERNS, suggest: vf.SUGGEST, items: V.finished.map(({ id, code, name }) => { const f = vf.horseFacts(code), i = nthV[f.g] = (nthV[f.g] ?? vf.TYPES.findIndex(t => t[0] === f.g) - 1) + 1; if (!only || only === 'horses') jobs.push({ id: 'horses/' + id, coat: code, pose: ['', i % STANDS.length, (i + (i / STANDS.length | 0)) % 2 === 1] }); return { id, name, ...f }; }) };
  // horse armor: every finished design of the horse armor maker, on the same horse in light gray
  const Q = await import('../horse-armor-maker/page/items.js'), qf = await import('../horse-armor-maker/page/facts.js'), nthQ = {};
  LIST['horse-armor'] = { groups: qf.TYPES, styles: qf.PATTERNS, suggest: qf.SUGGEST, items: Q.finished.map(({ id, code, name }) => { const f = qf.horseFacts(code), i = nthQ[f.g] = (nthQ[f.g] ?? qf.TYPES.findIndex(t => t[0] === f.g) - 1) + 1; if (!only || only === 'horse-armor') jobs.push({ id: 'horse-armor/' + id, horse: code, pose: ['', i % STANDS.length, (i + (i / STANDS.length | 0)) % 2 === 1] }); return { id, name, ...f }; }) };
  // guns, bows and crossbows: every finished design of the weapon maker, aimed, drawn or carried in turn as weapon-pose.js says. One of each shape in turn, so neighbors differ
  const U = await import('../weapon-maker/page/items.js'), { STYLES: GUNS } = await import('../weapon-maker/gen/index.js'), wf = await import('../weapon-maker/page/facts.js'), { nth: aimed, kindOf } = await import('./weapon-pose.js'), nthW = {}, shapes = {};
  for (const id of Object.keys(GUNS)) (shapes[U.ready(id).params.look.form] ??= []).push(id);
  LIST.weapons = { groups: wf.TYPES, styles: wf.PLACES, suggest: wf.SUGGEST, items: Array.from({ length: Math.max(...Object.values(shapes).map(l => l.length)) }, (_, i) => Object.values(shapes).map(l => l[i])).flat().filter(Boolean).map(id => { const it = U.ready(id), form = it.params.look.form, k = kindOf(form), a = aimed(form, nthW[k] = (nthW[k] ?? -1) + 1); if (!only || only === 'weapons') jobs.push({ id: 'weapons/' + id, gun: U.toMake(it), pose: ['', a.pose, a.mirror] }); return { id, name: it.name, ...wf.weaponFacts(it.params.look) }; }) };
  // shulker boxes: every finished design of the shulker box maker. The types of a kind take turns, so neighbors differ
  const K = await import('../shulker-maker/page/items.js'), kf = await import('../shulker-maker/page/facts.js'), { STYLES: BOXES } = await import('../shulker-maker/gen/index.js'), { POSES: ANGLES } = await import('./shulker-pose.js'), nthK = {}, byType = Object.values(Object.keys(BOXES).reduce((o, id) => { (o[BOXES[id].params.form] ??= []).push(id); return o; }, {})), turns = Array.from({ length: Math.max(...byType.map(l => l.length)) }, (_, i) => byType.map(l => l[i])).flat().filter(Boolean);
  LIST.shulkers = { groups: kf.TYPES, styles: kf.MADE, suggest: kf.SUGGEST, items: turns.map(id => { const d = K.ready(id), f = kf.boxFacts(d.look), i = nthK[f.g] = (nthK[f.g] ?? kf.TYPES.findIndex(t => t[0] === f.g) - 1) + 1; if (!only || only === 'shulkers') jobs.push({ id: 'shulkers/' + id, shulker: K.toMake(d), pose: ['', i % ANGLES.length, (i + (i / ANGLES.length | 0)) % 2 === 1] }); return { id, name: d.name, ...f }; }) };
  // totems: every finished design of the totem maker, each made of one of the samples. What the filters know of it comes back with its picture
  const TT = await import('../totem-maker/page/items.js'), uf = await import('../totem-maker/page/facts.js'), FACTS = {};
  LIST.totem = { groups: uf.TYPES, styles: uf.THEMES, suggest: uf.SUGGEST, items: TT.finished().map(d => { if (!only || only === 'totem') jobs.push({ id: 'totem/' + d.id, totem: d.id, pose: ['', 0, false] }); return { id: d.id, name: d.name, g: d.style }; }) };
  if (only && only !== 'tools') jobs.splice(0, jobs.length, ...jobs.filter(j => j.armor || j.wand || j.head || j.gun || j.horse || j.coat || j.shulker || j.totem));
  const left = jobs.slice(); let n = jobs.length;
  if (n) await new Promise((ok, no) => { for (let i = 0; i < os.cpus().length; i++) { const w = new Worker(fileURLToPath(import.meta.url)); w.on('error', no); w.on('message', m => { if (m) { const f = m.id.replace('/', '__'); if (m.px) COLORS[f] = colors(m.px); if (m.facts) FACTS[m.id.slice(6)] = m.facts; put(f, m.tool); if (m.figure) put(f + '__figure', m.figure); if (!--n) ok(); } left.length ? w.postMessage(left.shift()) : w.terminate(); }); } });

  for (const it of LIST.totem.items) Object.assign(it, FACTS[it.id]);

  // animals, cats and wolf armor
  const { default: W } = await import('../pet-maker/page/art.js'), { petName, armorName } = await import('../pet-maker/page/items.js'), { petFacts, ELEMENTS, COAT, ALSO, PAINT } = await import('../pet-maker/page/facts.js'), A = W.animals(), size = 16;
  const shot = (maker, id, layers, pose) => put(`${maker}__${id}`, P.shootAnimal(P.animal(layers, maker === 'cats', pose)));
  const pets = [0, 1].flatMap(i => W.groups.flatMap(g => g.animals.map(a => ({ a, g }))).map(({ a, g }, n) => { const q = A.find(x => x.id === a), [color, pattern] = i ? SECOND[a] : [q.colors[0].id, q.patterns[0].id], p = W.resolve({ animal: a, color, pattern, seed: 21, size }); shot('pets', p.code, [W.make(p)], WOLVES[(n + i * 5) % WOLVES.length]); return { id: p.code, name: petName(p.code), g: g.id }; }));
  const plain = pets.splice(0); W.groups.forEach((g, i) => { const l = [plain.filter(p => p.g === g.id), ELEMENTAL[g.id].map((s, n) => { const [animal, color, pattern, element, state] = s.split(' '), p = W.resolve({ animal, color, pattern, element, state, seed: 21, size }); shot('pets', p.code, [W.make(p)], WOLVES[(n * 3 + i * 2 + 1) % WOLVES.length]); return { id: p.code, name: petName(p.code), ...petFacts(p) }; })]; if (i % 2) l.reverse(); for (let n = 0; n < Math.max(l[0].length, l[1].length); n++) for (const x of l) if (x[n]) pets.push(x[n]); });
  LIST.pets = { groups: W.groups.map(g => [g.id, g.name]), elements: ELEMENTS, items: pets };
  LIST.cats = { groups: [], items: W.cats().coats.map((c, n) => { shot('cats', c.code, [W.cat(W.resolveCat({ code: c.code, size }))], CATS[n % CATS.length]); return { id: c.code, name: c.name, coat: c.id }; }) };
  const model = W.make(W.resolve({ animal: 'tiger', color: 'orange', pattern: 'classic', seed: 21, size }));   // the pet the maker shows too
  LIST['wolf-armor'] = { groups: [], items: [0, 1, 2].flatMap(i => Object.entries(SUITS).map(([design, l], n) => { const [color, pattern] = l[i].split('.'), a = W.resolveArmor({ design, color, pattern, seed: 7 }); shot('wolf-armor', a.code, [model, W.armor({ code: a.code, size }).base], ARMORED[(n + i * 8) % ARMORED.length]); return { id: a.code, name: armorName(a.code) }; })) };

  // shields: every finished design of the shield maker, held in turn as shield-poses.js says. Its colors are those of its front
  const { STYLES, make, picture: front } = await import('../shield-maker/gen/index.js'), { stage: carry } = await import('./shield-pose.js'), { HOLDS, SOLID } = await import('./shield-poses.js'), nth = {};
  LIST.shields = { groups: SHIELD_KINDS, items: Object.entries(STYLES).map(([id, d]) => { const g = d.params.family || 'classic', i = SHIELD_KINDS.findIndex(k => k[0] === g), t = (nth[g] = (nth[g] ?? -1) + 1), [hold, mirror] = SHIELD_HOLD[id] || [(t + i * 2) % HOLDS.length, (t + i) % 2 === 1], q = { id, style: id, seed: id, density: 8 }, r = P.shoot(carry({ ...HOLDS[hold], mirror }, make(q).plain)); for (let j = 3; j < r.figure.length; j += 4) r.figure[j] *= SOLID; COLORS['shields__' + id] = colors(front(q).px, true); put('shields__' + id, r.tool); put(`shields__${id}__figure`, r.figure); return { id, name: d.name, g }; }) };

  // what the filters go by: the tags (tags.json, by hand) and the colors. A suit's are its own, not those of the tiger that wears it
  const SUIT = Object.fromEntries(W.armors().colors.map(c => [c.id, c.swatch[0]]));
  for (const [k, l] of Object.entries(LIST)) for (const it of l.items) {
    if (['armor', 'trims', 'wands', 'headpieces', 'weapons', 'horses', 'horse-armor', 'shulkers', 'totem'].includes(k) || k === 'tools' && !COLORS[`${k}__${it.id}`]) continue;   // it has them, or it was not made this time
    if (k === 'pets' && it.tags?.includes('elements')) continue;   // the same: facts.js in the pet maker
    const p = it.id.split('.'); Object.assign(it, k === 'wolf-armor' ? { g: p[0], hex: SUIT[p[1]].toLowerCase(), tags: [p[2], p[1]] } : COLORS[`${k}__${it.id}`], HELD.includes(k) ? {} : k === 'wolf-armor' ? { colors: [ARMOR[p[1]]] } : (c => ({ hex: PAINT[c[0]], colors: c }))([COAT[p[1]], ALSO[p[1] + '.' + p[2]]].join(' ').trim().split(' ')));
    const t = TAGS[k]?.items[k === 'tools' ? p[1] : k === 'shields' ? it.id : k === 'pets' ? p[0] + '.' + p[2] : it.coat]; if (t) it.tags = t; else if (!it.tags) console.log('no tags:', k, it.id);
  }
  LIST['wolf-armor'].groups = W.armors().designs.map(d => [d.id, d.name]);
  for (const [k, l] of Object.entries(LIST)) { if (l.styles) continue; l.styles = TAGS[k]?.styles ?? W.armors().patterns.map(p => [p.id, p.name]); l.suggest = TAGS[k]?.suggest ?? ['gold', 'iron', 'copper', 'frost', 'jade', 'crimson', 'obsidian']; }

  if (only) { const old = JSON.parse(fs.readFileSync(path.join(here, 'catalog.json'), 'utf8')), made = LIST[only]; if (!made) throw new Error('no such list: ' + only); for (const k of Object.keys(LIST)) delete LIST[k]; Object.assign(LIST, old, { [only]: made }); }
  const mine = only ? [only] : Object.keys(LIST);   // lists that are made elsewhere stay, and so do their pictures (paintings: ../painting-maker/cards.mjs)
  { const old = JSON.parse(fs.readFileSync(path.join(here, 'catalog.json'), 'utf8')); for (const k in old) LIST[k] ??= old[k]; }
  fs.writeFileSync(path.join(here, 'catalog.json'), JSON.stringify(LIST, null, 1) + '\n');
  for (const k of mine) { fs.rmSync(path.join(out, k), { recursive: true, force: true }); fs.mkdirSync(path.join(out, k), { recursive: true }); }
  if (!only || only === 'tools') fs.writeFileSync(path.join(out, 'tools.js'), '/* Written by src/minecraft/catalog/make.mjs: do not edit by hand. The settings each finished tool starts with. */\nvar START_TOOLS = ' + JSON.stringify(START) + ';\n');
  // <id>.webp: the tool, or the animal and its shadow. The shulker boxes are saved smaller: there are 800 of them, full of hard edges, which weigh a lot. figure/<id>.webp: the one that holds the tool, as a mask that shack.css fills with one color
  if (only) for (const f of fs.readdirSync(tmp)) if (f.split('__')[0] !== only) fs.rmSync(path.join(tmp, f));
  for (const k of HELD) fs.mkdirSync(path.join(out, k, 'figure'), { recursive: true }); execFileSync('python3', ['-c', `import sys,os\nfrom PIL import Image\ns,o=sys.argv[1:]\nfor f in sorted(os.listdir(s)):\n  k,i,*g=f[:-5].split('__');m=Image.frombytes('RGBA',(${P.W},${P.H}),open(os.path.join(s,f),'rb').read())\n  if g: m.save(os.path.join(o,k,'figure',i+'.webp'),lossless=True,method=6,exact=False)\n  elif k=='shulkers': m.convert('RGBa').resize((320,256),Image.LANCZOS).convert('RGBA').save(os.path.join(o,k,i+'.webp'),quality=55,method=6,alpha_quality=60)\n  else: m.save(os.path.join(o,k,i+'.webp'),quality=80,method=6,alpha_quality=85)`, tmp, out]);
  fs.rmSync(tmp, { recursive: true }); for (const [k, l] of Object.entries(LIST)) console.log(k, l.items.length, Math.round(fs.readdirSync(path.join(out, k), { recursive: true }).reduce((s, f) => s + fs.statSync(path.join(out, k, f)).size, 0) / 1024) + ' KB');
}
