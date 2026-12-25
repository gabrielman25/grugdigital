# The headpiece maker (Pack Shack)

The editor on `/pack-shack/headpieces/headpiece-maker/`: modeled headpieces that people wear as the carved pumpkin. 62 shapes in 8 kinds, 360 finished designs, emblems or a drawing of one's own on 28 shapes, x8 and x16, Random, locks,
and the real files behind "My pack". Everything on the site is built from here:

```
cd src/minecraft/headpiece-maker && npm install && node build.mjs     # writes static/pack-shack/headpieces/, never edit those by hand
node shapes.mjs                                                       # the small pictures in the list of shapes: half a minute, needs Python with Pillow. After a change to gen/
for i in $(seq 12); do PART=$i/12 node checks.mjs; done               # every finished design, one random one of every shape and the packs: about ten minutes, four side by side in three
```

| Part | What it is |
| --- | --- |
| `gen/` | The generator: settings and a seed in, the game's model and pictures out. **An unchanged copy of the armor chat's `gen/`: never edit it here.** Copied December 24, 2026, from the second `headpiece-maker-handover.zip` (sha256 `255f35f1...`). |
| `people/` | The eight players who wear it, from the same zip. |
| `page/names.js`, `player.js` | From the same zip, unchanged: what a random one is called, and the player with the game's own place for something on a head. |
| `page/items.js` | What a headpiece in My pack is made of. `clean()` lets only known settings through: the pack is kept in the browser, where anything can change it. |
| `page/packs.js`, `worker.js` | The files a pack gets, made off the page's thread. `../pack-files.js` finishes the pack. |
| `page/maker.js`, `maker.css`, `rules.js` | The editor, on one still screen. It borrows the drop-down and the skin from `../tool-maker/page/`, the pager and the drawing pad from `../shield-maker/page/`, and their styles and the armor maker's: after a change to one of those, run this build too. |
| `page/viewer.js`, `views.js` | The big view, after the wand maker's, straight on WebGL2 (no three.js), and the same views as flat pictures for places without a graphics card. `options()` draws the small pictures beside the choices (`../armor-maker/page/looks.js`). |
| `page/fresh.js`, `facts.js` | The endless part of the catalog, and what the filters know. See `../catalog/README.md`. |
| `page/links.js` | Links to one exact headpiece. See below. |

## How it fits into Pack Shack

- **A door of its own beside Armor.** Painted armor (`../armor-maker/`) is pictures on the game's own shapes; this is shapes of our own, and only the carved pumpkin can carry those in every version since 1.20.
- **A pack holds one headpiece**, because the game has one carved pumpkin: `headpieces/carved_pumpkin`, `{ t: 'headpiece', name, params: { seed, density, look }, pic }`. The bar says so when another one would take its place, and can put the old one back.
- **It takes the helmet's place on the head.** A painted helmet in the same pack is fine, both files are there, but a player wears one or the other. The bar says so when the pack has both, and so does the pack's README. A carved pumpkin gives no armor points.
- **A drawing of one's own** is the shield and the armor maker's: 16 x 16 squares in 64 hex digits (`look.drawing`, with `emblem: 'own'`). Random leaves it alone.
- **One camera**, the same for every headpiece. It moves only when somebody drags, pinches or uses the wheel, or turns Spin on. The player breathes a little and stands still for people who asked their device for less motion.
- At x16 a large one takes some seconds: its shape and colors come first, the shadows follow.
- A picked card leaves `{ start: id }` in `localStorage 'grug.packshack.headpieces.v1'`. `?skin=1` and `'grug.myskin.v1'`: the visitor wears it, as in the other makers.
- **No commercial license yet.** The shapes are our own, like the swords', and `models()` in `page/packs.js` already makes the `.glb` and joins the other makers' zip. To sell them (the owner's call): add `'headpieces'` to `GAME_FILES.makers` in
  `static/pack-shack/data.js`, see that `make()` in `shack.js` asks the tools' worker first, and name them on the license page.

## Names

Words that are somebody's trademark, or the name of a film, a game or a hero, are changed in `page/spec.js` ("Space marines" reads "Space soldiers"); the ids in `gen/` stay. Look new names over there when Ada sends a new `gen/`, then write the names into `catalog/catalog.json` with `node ../catalog/make.mjs headpieces`.

## Links to one headpiece

After `/pack-shack/headpieces/headpiece-maker/`: `#emeralddragon-headpiece` (a finished design by its id), `#K7QX2-headpiece` (the random one of that seed), `#K7QX2.beast-headpiece` (of one kind), `#K7QX2.crown-headpiece` (of that shape),
`#K7QX2-x16-headpiece`, `#~seed.code-headpiece` (every setting). **Keep the address and the words**: other pages link here.

## The files people get

- **Right from Java 1.20.1** (`pack_format` 15) to format 104: `models/item/carved_pumpkin.json` is read up to 1.21.3, `items/carved_pumpkin.json` from 1.21.4 on. The rest is under `assets/headpieces/`. No Bedrock.
- `textures/misc/pumpkinblur.png` is a clear picture, so the pumpkin's view doesn't cover the screen. A "Carved pumpkin view" maker (hidden in `data.js`) would write the same file: decide which one wins before making it.
- The placed block, a jack o'lantern and pumpkins stay as they are. The carved pumpkin in the hand and the inventory shows the headpiece.
- No Minecraft picture or model was copied. Nobody has opened one in the game yet: "results may vary" stays on the finish page. What to look at first is in the armor chat's own README, in its zip.

## Taking in a newer generator

Replace `gen/` whole, run `build.mjs`, `shapes.mjs` and `checks.mjs`, then `node ../catalog/make.mjs headpieces` and `python3 ../pack_shack.py`. A new shape needs nothing else; a new setting needs its tab in `page/rules.js` (`checks.mjs` says which has none).
Art changes belong to the armor chat.
