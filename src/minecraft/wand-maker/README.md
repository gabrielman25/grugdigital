# The fire wand maker (Pack Shack)

**People read "Flint and steel", never "fire wand"** (the owner's call, December 24, 2026: "because that's what it is"). The code, the ids, the links and the address keep the word wand.

The editor on `/pack-shack/fire-wands/wand-maker/`: modeled wands with moving fire that take the place of flint and steel. 39 heads in 5 kinds, 323 finished designs, 9 fires or any color, x8 and x16, Random, locks, and the
real files behind "My pack". Everything on the site is built from here:

```
cd src/minecraft/wand-maker && npm install && node build.mjs     # writes static/pack-shack/wands/, never edit those by hand
for i in 1 2 3; do PART=$i/3 node checks.mjs & done; wait         # every finished design, 78 random ones and the packs: about a minute
```

| Part | What it is |
| --- | --- |
| `gen/` | The generator: settings and a seed in, the game's model and pictures out. **An unchanged copy of the armor chat's `gen/`: never edit it here.** Copied December 24, 2026, from the second `wand-maker-handover.zip` (sha256 `70e64a4a...`). `gen/check.mjs` and `gen/fires.js` are the ones that watch over the fire. |
| `people/` | The eight players who hold it, from the same zip. |
| `page/items.js` | What a wand in My pack is made of. `clean()` lets only known settings through: the pack is kept in the browser, where anything can change it. |
| `page/packs.js`, `worker.js` | The files a pack gets, made off the page's thread. `../pack-files.js` finishes the pack. |
| `page/maker.js`, `maker.css`, `rules.js` | The editor, on one still screen as the shield maker's. It borrows the drop-down, the skin and the pager from `../tool-maker/page/` and `../shield-maker/page/`, and their styles: after a change to one of those, run this build too. |
| `page/viewer.js`, `views.js` | The big view, the wand chat's own, straight on WebGL2 (no three.js), and the same views as flat pictures for places without a graphics card. `bit()` draws the small pictures beside the choices (`../armor-maker/page/looks.js`). |
| `page/fresh.js`, `facts.js` | The endless part of the catalog, and what the filters know. See `../catalog/README.md`. |
| `page/links.js` | Links to one exact wand. See below. |

## How it fits into Pack Shack

- **A door of its own**, like the shields: under Held items the front page would have needed one click more for the swords.
- **A pack holds one wand**, because the game has one flint and steel: `wands/flint_and_steel`, `{ t: 'wand', name, params: { seed, density, look }, pic }`. The bar says so when another one would take its place, and can put the old one back.
- **The fire moves softly and never flashes** (the owner's rule: a visitor may be sensitive to it). A film of 3.2 seconds whose steps melt into each other; `checks.mjs` measures that its light as a whole stays within 10%. For people who asked their
  device for less motion it stands still.
- **One camera**, the same for every wand. It moves only when somebody drags, pinches or uses the wheel, or turns Spin on.
- A picked card leaves `{ start: id }` in `localStorage 'grug.packshack.wands.v1'`. `?skin=1` and `'grug.myskin.v1'`: the visitor holds it, as in the other makers.
- **No commercial license yet.** The shapes are our own, like the swords', and `models()` in `page/packs.js` already makes the `.glb` and joins the other makers' zip. To sell them (the owner's call): add `'wands'` to `GAME_FILES.makers` in
  `static/pack-shack/data.js`, see that `make()` in `shack.js` asks the tools' worker first (it joins nobody; the wands' and the shields' join what came before), and say on the license page that the fire stands still in a game file.

## Links to one wand

After `/pack-shack/fire-wands/wand-maker/`: `#embertwig-wand` (a finished design by its id), `#K7QX2-wand` (the random one of that seed), `#K7QX2.beast-wand` (of one kind), `#K7QX2.dragon-wand` (with that head), `#K7QX2-x16-wand`,
`#~seed.code-wand` (every setting). **Keep the address and the words**: other pages link here.

## The files people get

- **Right from Java 1.20.1** (`pack_format` 15) to format 104: `models/item/flint_and_steel.json` is read up to 1.21.3, `items/flint_and_steel.json` from 1.21.4 on. The rest is under `assets/wands/`. No Bedrock.
- **The fire glows in the dark from 1.21.2 on** (`light_emission`); before that it gets as dark as the rest. The page says so where it shows the dark.
- No Minecraft picture or model was copied. Nobody has opened one in the game yet: "results may vary" stays on the finish page. What to look at first is in the wand chat's own README, in its zip.

## Taking in a newer generator

Replace `gen/` whole, run `build.mjs` and `checks.mjs`, then `node ../catalog/make.mjs wands` and `python3 ../pack_shack.py`. A new setting needs its tab in `page/rules.js` (`checks.mjs` says which has none). Art changes belong to the armor chat.
