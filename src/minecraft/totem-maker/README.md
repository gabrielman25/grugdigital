# The totem maker (Pack Shack)

The editor on `/pack-shack/clocks/totem-maker/`: the visitor's own character as their Totem of Undying, a full 3D model. As it is or in one of 25 styles, 12 ways to hold it, 26 poses, any hold and pose by hand, x8 and x16, Random, locks,
and the real files behind "My pack". Everything on the site is built from here:

```
cd src/minecraft/totem-maker && npm install && node build.mjs     # writes static/pack-shack/totem/, never edit those by hand
for i in 1 2 3 4; do PART=$i/4 node checks.mjs & done; wait       # names, links, packs and game files: half a minute
node tools/check.mjs 40                                           # the generator's own check: every style, setting, pose and hold, and 40 random ones, as the game reads them. Two minutes
node tools/grip.mjs                                               # holds: nothing reaches into the player, the middle of the screen stays free
```

| Part | What it is |
| --- | --- |
| `gen/`, `catalog/`, `people/`, `tools/` | The generator, the names and the finished designs, the sample characters and the checks: **an unchanged copy of the totem chat's (Tilly), never edit it here.** Copied December 25, 2026, from its `totem-maker-handover.zip` (sha256 `f6551225...`). Its page is not used: `page/` is ours. |
| `page/items.js` | What a totem in My pack is made of, its short code, and the 293 finished designs. `clean()` lets only known settings through: the pack is kept in the browser, where anything can change it. |
| `page/names.js` | What a totem is called, in better words where the generator's are clumsy. No brands, games, films or people. |
| `page/skins.js`, `people.js` | A character out of a picture (64 x 32, 64, 128 and larger, wide or thin arms), and the samples. |
| `page/packs.js`, `glb.js`, `worker.js`, `pool.js` | The files a pack gets, the game file, and the workers that make them off the page's thread. `../pack-files.js` finishes the pack. |
| `page/maker.js`, `bench.js`, `viewer.js`, `grid.js`, `maker.css` | The editor, on one still screen: the page's bar and My pack, the lists of pictures, the big view on WebGL2 (without it: still pictures). |
| `page/links.js`, `facts.js` | Links to one exact totem, and what the catalog's filters know. See `../catalog/README.md`. |

## How it fits into Pack Shack

- **One door with the compasses and clocks**, "Totems and clocks", so that the front page keeps its three rows of three. The address stays `clocks/`, which was there first. The maker's old, hidden address (`held-items/totem/`) forwards here.
- **A pack holds one totem**, because the game has one: `totem/totem`, `{ t: 'totem', name, params: { who, style, seed, set, hold, own?, density }, skin?, mine?, pic }`. The bar says so when another one would take its place, and can put the old one back.
- **Whose character**: the one the skin converter keeps in `localStorage 'grug.myskin.v1'` (only ever read), one from a picture, or one of 16 made-up samples. A pack carries its own copy of the visitor's character (`skin`), so it can be made
  without that. `mine: true` means it came from the converter. **Never a real player's skin.** With a character of their own every card in the catalog is drawn again as them, in the browser; until it is, the card stays empty.
- **One camera for each view** (the totem, your eyes, others). It moves only when somebody drags. "Save me" plays the moment it saves you, slowly and with no flash (the owner's rule), and stands still for people who asked for less motion.
- **Nothing in the view may blink.** A new size empties the picture, so `viewer.js` draws it again at once.
- What was made last is in `localStorage 'grug.packshack.totem.v1'`; a picked card leaves `{ start: id }` there.
- **The commercial license covers it** (`GAME_FILES.makers` in `static/pack-shack/data.js`): the boxes are our own and nothing of the game's is in the `.glb`. It stands on its foot, up is +Y, the front +Z; see-through parts have a second material.
  The note in the zip says that a character with somebody else's clothes needs their permission before it is sold. `make()` in `shack.js` asks the tools' worker first for game files, because it joins nobody's; the shields' and the totem's join what came before.

## Links to one totem

After `/pack-shack/clocks/totem-maker/`: `#idol-1-totem` (a finished design by its id), `#globe-1-c0010-hcradle-totem` (every setting: style, seed, choices, hold, `x8`, pose, a hold by hand), `#<that>.ida-totem` (made of a sample).
Without a sample it is made of whoever opens it. The character itself is never in a link. **Keep the address and the words**: other pages link here.

## The files people get

`assets/minecraft/models/item/totem_of_undying.json` (up to 1.21.3) and `assets/minecraft/items/totem_of_undying.json` (from 1.21.4) both lead to `assets/totems/models/item/totem.json` and `assets/totems/textures/item/totem.png`.
Pack format 15 to 104, so a totem never raises a pack's version. 7 to 155 boxes, a sheet of 64 to 256 pixels, 8 to 45 KB.

| What the generator goes by | Where Tilly read it (December 24, 2026) |
| --- | --- |
| The big totem that flies up when you are saved uses the display setting `fixed`, the same as the item frame. One setting serves both. | Code search on GitHub, names only: no game code was opened or copied |
| Boxes stay from -16 to 32 on each axis; a box turns on one axis by up to 45 degrees in steps of 22.5 | minecraft.wiki, Tutorial: Models |
| Moves up to 80, sizes up to 4; `on_shelf` from 1.21.9; `light_emission` from 1.21.2 | the wiki's Model page |
| From 1.21.4 the game reads `items/<name>.json`, which names a model | NeoForge's notes on 1.21.4 |

**Not tried: Minecraft itself, a real phone, a game engine.** "Results may vary" stays on the finish page until somebody has opened a pack. Look first at the see-through styles (snow globe, ghost, frozen), also in an item frame, and at
the shoulder and cradle holds while walking.
