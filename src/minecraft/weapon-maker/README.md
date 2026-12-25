# The gun, bow and crossbow maker (Pack Shack)

The editor on `/pack-shack/guns-and-bows/weapon-maker/`: modeled guns, bows and crossbows in place of Minecraft's bow and crossbow, each with a load animation of its own. 9 kinds, 606 finished designs, x8 and x16, Random, locks,
and the real files behind "My pack". Everything on the site is built from here:

```
cd src/minecraft/weapon-maker && npm install && node build.mjs     # writes static/pack-shack/weapons/, never edit those by hand
node sheets.mjs                                                    # the small pictures in the lists and page/sheet.js: a quarter of a minute, needs Python with Pillow. After a change to gen/, then the build again
for i in 1 2 3 4; do PART=$i/4 node checks.mjs & done; wait        # every sixth finished design, one random one of every shape, names, links and packs: two minutes
```

| Part | What it is |
| --- | --- |
| `gen/` | The generator: settings and a seed in, the game's models and pictures for every step of the load out. **An unchanged copy of the weapon chat's `gen/`: never edit it here.** Copied December 25, 2026, from its second `weapon-maker-handover.zip` (sha256 `bb8795e2...`). |
| `theirs/` | From the same zip, unchanged: `gen.js` (the jobs of its worker), `viewer.js` (the big view, straight on WebGL2, no three.js), `rules.js` (which setting is on which tab) and `people/`, eight players. |
| `page/ranged.js` | What `theirs/viewer.js` and `rules.js` expect to find on the page. Import it before them. |
| `page/said.js` | **The words people read.** Every name of a shape, a choice, a finished design or a random one goes through here. See Names below. |
| `page/items.js` | What one in My pack is made of. `clean()` lets only known settings through: the pack is kept in the browser, where anything can change it. |
| `page/packs.js`, `worker.js` | The files a pack gets, made off the page's thread. `../pack-files.js` finishes the pack. |
| `page/maker.js`, `maker.css` | The editor, on one still screen. It borrows the drop-down and the skin from `../tool-maker/page/`, the pager from `../shield-maker/page/`, and their styles and the armor maker's: after a change to one of those, run this build too. |
| `page/fresh.js`, `facts.js` | The endless part of the catalog, and what the filters know. See `../catalog/README.md`. |
| `page/sheet.js`, `static/pack-shack/weapons/sheet.webp` | Written by `sheets.mjs`: a small picture beside every shape and kind, because lists with pictures are quicker to read (the owner's wish). Those of the parts are drawn in the page, on the shape at hand in its colors (`part()` in `maker.js`, the job `bits` in `theirs/gen.js`). |
| `page/links.js` | Links to one exact weapon. See below. |

## How it fits into Pack Shack

- **A pack holds two: one for the bow, one for the crossbow**, because the game has one of each. `weapons/bow` and `weapons/crossbow`: `{ t: 'weapon', name, params: { seed, density, arrow, look }, pic }`. `look.replaces` says the same as the key.
- **Both places are in the bar at all times**, with a picture and a name, or "Empty". The green one is where this one goes; a tap on the other moves it there, or opens the one that is there when this one is safe in the pack. A place that was
  overwritten gets a button to put the old one back. A gun or a crossbow fits both; a standing bow only the bow's, since the game holds a crossbow level.
- **A pick goes where its shape belongs** (guns and bows: the bow's), or to the other place when only that one is still empty. With the catalog narrowed down to "The crossbow" it goes there.
- **The load** plays by itself at the game's speed and stops at any step of the strip. For people who asked their device for less motion it stands still. Lights in the dark show as 1.21.2 and newer draw them; the page says so.
- **Arrows in flight**: the game has one picture for all plain arrows, skeletons' too, so it stays the game's own unless somebody picks "Like this one", and only one of the two weapons can have it.
- The steps are made by up to four workers side by side, the one at rest first; the last four weapons are kept, so going back costs nothing. While a slider is pulled, only the one at rest is made.
- Choices that look alike on a shape are left out (`options` and `shown` in `gen/spec.js`). Old settings and links stay valid.
- A picked card leaves `{ start: id }` in `localStorage 'grug.packshack.weapons.v1'`. `?skin=1` and `'grug.myskin.v1'`: the visitor holds it, as in the other makers.
- **No commercial license yet.** The shapes are our own, like the swords', and `gen/glb.js` can make game files of them. To sell them (the owner's call): a `models()` in `page/packs.js` as in `../headpiece-maker/`, `'weapons'` in `GAME_FILES.makers` in
  `static/pack-shack/data.js`, and their name on the license page.

## Names

No name of a real maker, model, brand, game or hero in what visitors read: `page/said.js` renames finished designs (`NEW`) and tames the names that Random makes (`WORD`, `PAIR`); the ids in `gen/` stay. `checks.mjs` goes over all finished names and
3000 random ones, and says when two designs share a name. Look new names over there when a new `gen/` comes, then write them into `catalog/catalog.json` with `node ../catalog/make.mjs weapons`.

## Links to one weapon

After `/pack-shack/guns-and-bows/weapon-maker/`: `#emberjaw-weapon` (a finished design by its id), `#K7QX2-weapon` (the random one of that seed), `#K7QX2.powder-weapon` (of one kind), `#K7QX2.musket-weapon` (of that shape),
`#K7QX2-x16-weapon`, `#K7QX2-crossbow-weapon` (in place of the crossbow), `#~seed.code-weapon` (every setting). `#bow` and `#crossbow`: the one in the pack. **Keep the address and the words**: other pages link here.

## The files people get

- **Right from Java 1.20.1** (`pack_format` 15): `models/item/bow.json` and `crossbow.json` are read up to 1.21.3, `items/bow.json` and `items/crossbow.json` from 1.21.4 on. The rest is under `assets/ranged/`. No Bedrock.
- No other maker writes any of these files. A pack with only one of the two leaves the other as the game has it.
- No Minecraft picture or model was copied. Nobody has opened one in the game yet: "results may vary" stays on the finish page.

## Taking in a newer generator

Replace `gen/` whole, and `theirs/` with the new `page/gen.js`, `viewer.js`, `rules.js` and `people/`. Run `sheets.mjs`, `build.mjs` and `checks.mjs`, then `node ../catalog/make.mjs weapons` and `python3 ../pack_shack.py`. A new shape or choice brings its own
picture and its place on a tab; a new name to change goes into `page/said.js`. Art changes belong to the weapon chat.
