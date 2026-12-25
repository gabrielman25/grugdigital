// Goes through the wands and their packs: node checks.mjs [how many random ones, 78]. In parts, side by side: PART=1/3 node checks.mjs. All of it is about a minute on three cores. Read README.md first.
import assert from 'node:assert/strict'; import fs from 'node:fs'; import { registerHooks } from 'node:module'; import { unzipSync } from 'fflate';
registerHooks({ load: (u, c, next) => u.endsWith('.md') ? { shortCircuit: true, format: 'module', source: 'export default ' + JSON.stringify(fs.readFileSync(new URL(u), 'utf8')) } : next(u, c) });   // the build takes the game files' README in the same way
const { STYLES, SPEC, HEADS_OF, FAMILIES, FORMAT, TIME, packFiles, make } = await import('./gen/index.js'), { check, calm } = await import('./gen/check.mjs'), { KEY, clean, ready, rolled, fromSeed, sig, nameOf, toMake } = await import('./page/items.js'), { read: follow, link } = await import('./page/links.js');
const { TABS } = await import('./page/rules.js'), { wandFacts, TYPES, HANDLES } = await import('./page/facts.js'), { models, pack, part, picture, zip } = await import('./page/packs.js');
const N = +(process.argv[2] ?? 78), [at, of] = (process.env.PART || '1/1').split('/').map(Number), text = b => new TextDecoder().decode(b); let n = 0, moves = 0;
const back = it => { const h = link(it), l = follow(h.slice(1)); assert.ok(l, h); assert.equal(l.params.density, it.params.density); assert.deepEqual(l.params.look, it.params.look, h); return h; };
/* kept and read again it is the same wand; its link gives it back; the filters know it; and the wand chat's own check goes over the finished files, and over how calmly its fire moves */
const one = it => {
  const c = clean(JSON.parse(JSON.stringify(it))); assert.equal(sig(c), sig(it)); assert.ok(nameOf(c).length > 2); back(it); const f = wandFacts(c.params.look); assert.ok(TYPES.some(t => t[0] === f.g) && HANDLES.some(t => t[0] === f.tags[0]) && /^#[0-9a-f]{6}$/.test(f.hex), link(it));
  const r = make(toMake(c)), bad = check(packFiles(r)).bad, s = calm(r, TIME); assert.deepEqual(bad, [], link(it)); assert.ok(s.steady < .1 && s.busy < .25, 'the fire flickers: ' + link(it)); moves = Math.max(moves, s.steady); n++;
};
const jobs = [...Object.keys(STYLES).map((id, i) => { const it = ready(id); it.params.density = i % 2 ? 16 : 8; return it; }), ...Array.from({ length: N }, (_, i) => rolled('C' + i + 'X', { head: Object.keys(HEADS_OF)[i % 39] }))]; jobs.forEach((it, i) => { if (i % of === at - 1) one(it); });
if (at === 1) {
  for (const id of Object.keys(STYLES)) assert.equal(back(ready(id)), `#${id}-wand`);
  for (const k of [...Object.keys(FAMILIES), ...Object.keys(HEADS_OF)]) { const it = fromSeed('K7QX2.' + k); assert.ok(it, k); assert.ok(it.params.look.head === k || HEADS_OF[it.params.look.head].family === k, k); back(it); }
  assert.equal(link(fromSeed('K7QX2')), '#K7QX2-wand'); assert.equal(follow('embertwig-x16-wand').params.density, 16); for (const bad of ['', '~', '~x.%%%-wand', '__proto__-wand', 'a b', 'K7QX2.nothing-wand', 'K7QX2-armor']) assert.equal(follow(bad), null, bad);
  // every setting is on some tab, once
  const tabs = Object.values(TABS).flat(); for (const c of SPEC) assert.equal(tabs.filter(t => t === c.id).length, 1, c.id);
  // what the browser kept may be anything
  for (const bad of [null, {}, { t: 'sword' }, { t: 'wand' }, { t: 'wand', params: 5 }, { t: 'wand', params: { look: null } }]) assert.equal(clean(bad), null);
  const odd = clean({ t: 'wand', name: '<b>'.repeat(40), params: { seed: 9, density: 4000, look: { head: '__proto__', fire: 'javascript:', length: 1e9, leaves: 'x' } } }); assert.equal(odd.name.length, 40); assert.equal(odd.params.density, 8); one(odd);
  // the pack's own papers, alone and beside another maker's things
  const A = ready('dragonclaw'), list = [{ key: KEY, item: A }], open = o => { const z = unzipSync(zip(pack(o))); return [z, JSON.parse(text(z['pack.mcmeta'])), text(z['README.txt'])]; };
  { const [z, m, r] = open({ list, name: 'Test', format: 15, version: '1.20.1' }); assert.equal(m.pack.pack_format, 15); assert.equal(m.pack.max_format, FORMAT.max); assert.ok(z['pack.png'] && z['assets/minecraft/models/item/flint_and_steel.json'] && z['assets/minecraft/items/flint_and_steel.json']); assert.match(r, /Flint and steel: Dragon Claw/); assert.ok(Object.keys(z).every(k => /^(pack\.(mcmeta|png)|README\.txt|assets\/(minecraft\/(models\/item|items)\/flint_and_steel\.json|wands\/))/.test(k))); }
  { const [z, m] = open({ list, name: 'Two', format: 32, version: '1.20.5', more: [{ files: { 'assets/x.txt': new Uint8Array(1) }, names: ['Tame wolves: Tiger'], max: 34, heading: '' }] }); assert.deepEqual([m.pack.pack_format, m.pack.max_format], [32, 34]); assert.ok(z['assets/x.txt'] && !z['pack.png']); }
  assert.throws(() => part({ list: [] })); assert.throws(() => part({ list: [...list, ...list] })); assert.throws(() => part({ list: [{ key: 'other', item: A }] })); assert.throws(() => part({ list: [{ key: KEY, item: { t: 'shield' } }] }));
  const p = picture(A, 96); assert.equal(p.length, 96 * 96 * 4); assert.ok(p.some((v, i) => i % 4 === 3 && !v) && p.some((v, i) => i % 4 === 3 && v === 255));
  // the game files, which nobody can buy yet: alone, and joining another maker's
  const g = models({ list }); assert.equal(text(g['models/dragon-claw.glb'].subarray(0, 4)), 'glTF'); assert.match(text(g['ABOUT-THE-MODELS.txt']), /stands still/); const two = models({ list, more: [{ zip: zip(g) }] }); assert.ok(two['models/dragon-claw.glb'] && two['models/dragon-claw-2.glb']);
}
console.log(n, 'wands and their packs: fine. The light of a fire as a whole strays by', (moves * 100).toFixed(1) + '% at most'); process.exit(0);
