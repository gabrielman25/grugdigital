# The shulker box maker (Pack Shack)

The editor on `/pack-shack/home/shulker-boxes/`: painted shulker boxes that look like crates, chests, barrels, suitcases, radios, cakes, presents and more. 113 types in 15 kinds, 800 finished designs, Random, locks, x8 and x16,
one design for all seventeen boxes or one for each, and the real files behind "My pack". Everything on the site is built from here:

```
cd src/minecraft/shulker-maker && npm install && node build.mjs     # writes static/pack-shack/shulkers/, never edit those by hand
node checks.mjs                                                     # links, names, filters, packs, pictures: a minute
node checks-gen.mjs 0 4                                             # the generator's own, a quarter of it: half a minute. Also 1 4, 2 4, 3 4
```

| Part | What it is |
| --- | --- |
| `gen/` | The generator: settings and a seed in, the game's pictures out, and a small painter that draws the box. **An unchanged copy from the shulker box chat: never edit it here.** Copied December 25, 2026, from its `shulker-maker-handover.zip` (sha256 `77218ac8...`). `make()`, `makeAll()`, `random()`, `SPEC`, `FORMS`, `STYLES`: the comments in `gen/index.js`. |
| `tools/catalog.mjs` | That chat's own way to more finished designs: `node tools/catalog.mjs 1200` fills `gen/designs.js` up to 1200, and the ones it has stay as they are. `tools/reject.txt` keeps out what somebody didn't want. `cells.mjs` and `names.py` draw them on sheets to look over. |
| `page/names.js` | What a design is called. Pairs of words that are a brand's, a game's or a film's get another word here ("Snow White" reads "Pure White"). Use `nameOf()` from `items.js`, not the generator's `title()`. |
| `page/items.js` | What the boxes in My pack are made of. `clean()` lets only what the maker knows through: the pack is kept in the browser, where anything can change it. |
| `page/packs.js`, `worker.js`, `work.js` | The files a pack gets and the small pictures, made off the page's thread. `../pack-files.js` finishes the pack. |
| `page/maker.js`, `maker.css` | The editor, on one still screen. Its own styles start with `xb-`; the rest is the sword, shield and armor makers'. |
| `page/viewer.js`, `rules.js` | The shulker box chat's 3D box with its lid (plain WebGL 2; the only change: the box stands a little closer), and which setting is on which tab and when it does nothing. |
| `page/fresh.js`, `facts.js` | The endless part of the catalog, and what the filters know. See `../catalog/README.md`. It runs in the same `worker.js`, so the generator is on the site twice and not three times. |
| `page/links.js` | Links to one exact design. See below. |

## How it fits into Pack Shack

- **One of the two doors on the Home page**, beside Paintings. The game has seventeen shulker boxes (undyed and sixteen dyes) and this maker makes all of them at once, so a pack holds one set: `shulkers/shulker_box` =
  `{ t: 'shulker', name, params: { seed, density, look, own }, pic }`. `look` is the design every box wears in its own dye. `own` holds the boxes with a design of their own: `{ red: { seed, name, look, plain } }`, `none` is the undyed one, and with `plain` it keeps its colors in place of the dye.
- **What is changed is the design of the box on show**: its own, or else the one they share. While a box with its own design is on show, "Pick another" reads "Pick one for red", and the next card goes to that box alone (`sessionStorage 'grug.packshack.shulkers.into'`).
- **Every choice shows the visitor's own box with it on.** The lid opens on a tap or on "Open it". The camera only moves when somebody drags, pinches, uses the wheel or turns Spin on.
- **Shulkers in the End wear the undyed box**, so the mob changes too. The bar, the Dyes tab and the pack's README.txt say so: keep that line.
- A picked card leaves `{ start: id }` in `localStorage 'grug.packshack.shulkers.v1'`.
- **No commercial license**: they are pictures on the game's own shape, not a shape of our own.

## Links to one design

After `/pack-shack/home/shulker-boxes/`: `#emeraldchest-shulker-box` (a finished one by its id), `#K7QX2-shulker-box` (a seed), `#K7QX2.barrel-shulker-box` (a seed, of that type or kind), `#~seed.code-shulker-box` (every setting), and `-x16` before
`-shulker-box`. They hold one design, not those of single colors. **Keep the address and the words**: other pages link here.

## The files people get

- **34 pictures, right from Java 1.20.1** (`pack_format` 15) to format 104: `textures/entity/shulker/shulker.png` and `shulker_<dye>.png`, and `textures/block/shulker_box.png` and `<dye>_shulker_box.png` for the crumbs when one breaks. No other maker writes there. No models, no overlays, no Bedrock.
- The box's shape is built into the game, so a pack can only paint it: 64 x 64 units, the lid at 0, 0, the base at 0, 28, the End shulker's head at 0, 52. Closed, lid and base share four units of height, and only one of them is painted at each spot, so nothing flickers.
- No Minecraft picture was copied. **Nobody has opened one in the game yet**: "results may vary" stays on the finish page. What to look at first: a box closed, opened and in the hand, one at x16, one with holes in its walls, a red one with a design of its own.

## Taking in a newer generator

Replace `gen/`, run `build.mjs` and both checks, then `node ../catalog/make.mjs shulkers` and `python3 ../pack_shack.py`. Look over new words for names that belong to somebody. A new type of wall needs its place in `madeOf` (`page/facts.js`). Art changes belong to the shulker box chat.
