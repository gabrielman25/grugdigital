# The bed maker (Pack Shack)

The editor on `/pack-shack/home/beds/`: beds for Minecraft, in 3D from Java 1.21.4 on and painted before that. 112 finished designs in 14 themes, new ones without end, 64 frames, 36 headboards, 43 blanket designs, 1 to 6 pillows, x8 and x16,
Random, locks, and the real files behind "My pack". Everything on the site is built from here:

```
cd src/minecraft/bed-maker && npm install && node build.mjs     # writes static/pack-shack/beds/, never edit those by hand
node checks.mjs                                                 # links, names, filters, packs, pictures: ten seconds
bash tools/check.sh                                             # the generator's own: every part of every design. A minute and a half
```

| Part | What it is |
| --- | --- |
| `gen/` | The generator: settings and a seed in; a 3D bed, a painted one and the pack's files out. **An unchanged copy from the bed chat: never edit it here.** Copied December 25, 2026, from its `bed-maker-handover.zip` (sha256 `e11cd5c9...`). |
| `gen/designs.js` | The finished designs, one line each. The top of the file says what each word is. |
| `page/viewer.js`, `quads.js`, `photo.js`, `people.js`, `people/`, `kinds.webp`, `kinds.json` | Also the bed chat's, unchanged: the 3D view, beds and sleepers as faces, still pictures without a graphics card, the four sleepers, the menus' small pictures. |
| `page/items.js` | What a bed in My pack is made of, its name (`title()`: a few words that are a film's or a ballet's get others) and the links. `clean()` lets only what the maker knows through: the pack is kept in the browser, where anything can change it. |
| `page/facts.js` | What the catalog's filters know about a bed: theme, frame, colors, tags. **A new frame or cloth needs its color here** (`checks.mjs` says which has none). |
| `page/fresh.js` | The endless part of the catalog. See `../catalog/README.md`. |
| `page/packs.js`, `worker.js`, `jobs.js`, `still.js` | The files a pack gets, the bed on show and the small pictures, made off the page's thread. `../pack-files.js` finishes the pack. |
| `page/maker.js`, `maker.css` | The editor, on one still screen: the bed chat's own page, with Pack Shack's catalog, bar and My pack in place of its own. Everything starts with `bm-`. |

## How it fits into Pack Shack

- **One of the three doors on the Home page**, with paintings and shulker boxes. A pack holds up to sixteen, by the game's bed they take the place of: `beds/red`, `beds/light_blue`, each `{ t: 'bed', seed, density, name, params, pic }`.
- **"Replaces"** is the row under the bed, or a button beside Random where there is no room. One design can take the place of several beds. A picked card goes into the first one that is free in the pack, red first; until somebody has
  added it, pressing another one moves it there. "Add to my pack" puts it into all that are on, and takes it out of those that were let go. The bar says whose place it takes.
- **The visitor's own skin lies in the bed** when the skin converter left one in this browser (`../tool-maker/page/skin.js`); otherwise four of ours take turns.
- **The camera only moves when somebody drags, pinches or uses the wheel**, or turns Spin on.
- A picked card leaves `{ start: id }` in `localStorage 'grug.packshack.beds.v1'`.
- **The free pack only, no commercial license yet.** The shapes are our own, so they could get game files later (`GAME_FILES` in `data.js`).

## Links to one bed

After `/pack-shack/home/beds/`: `#fireside-bed` (a finished one by its id), `#royal-K7QX2-bed` (a new one: theme and seed), `#fireside-x8-bed` (at x8). **Keep the address and the words**: other pages may link here.

## The files people get

- **Right from Java 1.20.1** (`pack_format` 15) to format 104, and a bed never moves a pack to a later version. The painted bed is `textures/entity/bed/<color>.png`. The 3D one is in the overlay folder `bed_46/`, which only 1.21.4 (format 46) and later read:
  a blockstate, two block models and an item for each color. **No other maker may use the folder `bed_46`.** The armor's start with `armor_`, the horse armor's is `horse_75`; every folder gets its own entry in `pack.mcmeta`, and they touch no file in common.
- **With pets in the pack** the whole pack says it is for 1.20.1 to 1.21.1 (their sounds are done another way later), where the bed is the painted one. In a newer Minecraft such a pack has to be turned on in spite of the game's warning.
- No Bedrock. No Minecraft picture or model was copied.
- **Nobody has opened one in the game yet**: "results may vary" stays on the finish page. What to look at first: the 3D bed placed in all four directions, in the hand and in an item frame, someone asleep in it, a tall headboard under a ceiling, a hall full of beds.

## Why the 3D bed is built the way it is

- From 1.21.4 to 26.1 the game still draws its own bed as well. Ours **swallows** it: the game's mattress (3 to 9 over the floor) and its four legs in the corners must stay inside our bed. So no bed is lower than 9 or stands on thin legs.
- No see-through pixels anywhere, boxes from -16 to 32 in each half, angles of 22.5 or 45, `ambientocclusion` off (the shadows are painted in). `tools/check.sh` looks after all of it.
- The painted bed isn't a second design: `gen/flat.js` looks at the 3D bed from every side and puts that on the game's picture. Canopies are left out.

## Taking in a newer generator

Replace `gen/` and the unchanged files in `page/`, run `build.mjs` and both checks, then `node ../catalog/make.mjs beds` and `python3 ../pack_shack.py`. Look over new names for ones that belong to somebody. Art changes belong to the bed chat.
