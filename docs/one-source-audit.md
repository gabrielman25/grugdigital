# One source for clothes and accessories: audit (December 19, 2026)

The owner asked: "I need there to be just one source that all of them get the shirts, the pants and all those different
accessories and generators from, if that's possible." This page lists every copy of the clothing data, the accessory
engines and the things they run on, says which copy is the real one, and what each page should read.

How it was checked: `git ls-files` + `md5sum` over the whole of `main` (byte-identical files), the build scripts (what
writes what), `git grep` for every address, and the Wizard Arcade's asset pak unpacked and hashed against the repo.
The `legacy` and `history-*` branches were not looked at or touched.

**Short answer: mostly yes, already.** Shirts and pants have one source (`character/wardrobe/` + `character/looks/`), and
the accessories have one source (the engines in `character/acc/`). What makes it look "all over the place" is (1) files
*made from* those sources for other engines (Minecraft layers, baked meshes, `.glb` outfits), which is fine as long as
they are rebuilt from the source, (2) **lists of the wardrobe typed by hand** into the converter and its lobby instead of
read from `wardrobe.json`, (3) **two forks of the Minecraft engine**, and (4) the Wizard Arcade, which carries its own
packed copy of nearly everything. Only about 2 MB of the repo is byte-for-byte duplicate files.

## 1. The data sets and every place they exist

Legend: **source** = the one to edit; **generated** = written by a script from the source (never edit by hand);
**copy** = the same data kept a second time; **typed list** = ids or names copied into code by hand; **fork** = a copy
of code that has since changed.

### Shirts and pants (Roblox 585 x 559 templates)

| Where | What | Kind | Size | Read by |
| --- | --- | --- | --- | --- |
| `character/wardrobe/` (`wardrobe.json` + `<id>/shirt.webp, pants.webp, top.webp, bottom.webp`) | the Wardrobe: 39 outfits in 11 themes (31 of its own + the 8 looks, as `look-<id>`) | **source** (made once by `src/character/wardrobe.py` from Gemini pictures) | 2.0 MB, 142 files | the three studio pages (`src/character/wardrobe.js` fetches `wardrobe.json`), `arcade/grug-city/` (fetches `wardrobe.json`), the converter and its lobby (by address, from typed lists, below), `src/minecraft/convert.py` |
| `character/looks/` (`looks.json` + `<id>/shirt.png, pants.png, preview.png`) | the 8 starter looks (Grug, Skater...) | **source** | 4.2 MB, 25 files | `static/outfits.js` (seeds My outfits), `src/character/outfits.js`, `arcade/arcade.js`, the converter and lobby (as `look-<id>`), `convert.py` |
| `agents/minecraft/skins/` (`<id>-64.png`, `<id>-128.png`, `outfits.json`) | the Wardrobe and the looks as Minecraft clothing layers | **generated** by `src/minecraft/convert.py` | 0.5 MB, 79 files | `agents/minecraft/studio.js` (agents' page, `/minecraft/view/` inside the Character Studio), the lobby's other players, the Wizard Arcade |
| `arcade/outfits/*.glb` | the 8 looks as R6 models for the games | **generated** from `character/looks/` in the studio (`buildCharacterGLB`) | 4.6 MB, 8 files | every Arcade game through `static/outfit-rig.js`, the N64 kit (`mkoutfit.cjs`) |
| `roblox-to-minecraft/convert/index.html` `WARDROBE` | 39 `[id, name]` pairs | **now read from `wardrobe.json`** (was a typed list) | | the converter's Clothing tab |
| `roblox-to-minecraft/convert/play/lobby.js` `OUTFITS` | 39 ids (wardrobe + `look-*`) | **now read from `wardrobe.json`** (was a typed list) | | the lobby's other players |
| `src/wizard-arcade/wizard-arcade.html` `OUTFITS` | 15 ids, a fantasy subset | typed list, chosen on purpose | | the Wizard Arcade's players |
| Wizard Arcade pak (`arcade/wizard-arcade/pak-*.bin`) | 18 wardrobe + 6 looks pictures | **now generated from the site's files** at build time (`src/wizard-arcade/build.py`) | ~0.95 MB | the Wizard Arcade only |
| `packs/grug-characters-general-1/files/` | the itch.io pack's 47 characters (own shirts and pants) | separate product, its own paintings | 54 MB | the pack page and its downloads |

### Accessories (glasses, earrings, headphones, necklaces, bags, swords)

| Where | What | Kind | Size | Read by |
| --- | --- | --- | --- | --- |
| `character/acc/` (`eyewear.js`, `jewelry.js`, `patterns.js`, `three.min.js`, charms, swords) | the accessory engines | **source** | 2.0 MB, 72 files | the studio's Clothing tab (`src/character/accessories.js`, all three studio pages), `agents/accessories/` (`gen.js`, `BASE = '/character/acc/'`), `/sketch/` (script tags) |
| `src/sketch/Grug-Sketch.html` | the owner's Sketch file with the four engine scripts inlined | owner's original, kept as sent | 1.8 MB | only `src/sketch/build.py`, which **checks** they equal `character/acc/` and loads the site copy instead |
| `roblox-to-minecraft/convert/play/acc/` | every piece baked to a mesh (`.bin`) + picture (`.webp`), head pieces once, body pieces once per body (blocky + 4 Kenney) | **generated** by `src/minecraft/lobby/bake_acc.py` (runs the real studio) | 10.3 MB, 392 files | the converter's lobby (Blocky and Kenney characters) and its tiles |
| ... of which | the 26 body pieces' pictures were the same file 5 times (one per body) | **fixed**: one picture per piece now | 0.49 MB, 104 files saved | |
| Wizard Arcade pak | 227 baked accessory files | **now generated from `play/acc/`** at build time | ~3 MB | the Wizard Arcade only |
| `agents/accessories/gen.js` stand-in body | a copy of the studio's stand-in body, changed to the Roblox cylinder head | **fork**, on purpose (CLAUDE.md: "change them together") | | the Accessory Generator |
| piece counts `{ eyewear: 15, earrings: 10, sound: 10, necklaces: 10, purses: 8, back: 8 }` | how many of each piece exist | **typed list** in `bake_acc.py` (`HOW_MANY`), `lobby.js` and `wizard-arcade.html` (`ACC_N`) | | |

### Style pieces (ears, tails, horns, wings, headbands, hair bows, hair clips, chokers, aprons)

| Where | What | Kind | Read by |
| --- | --- | --- | --- |
| `character/styles/styles.json` | the four styles (Goth, Catgirl, Demon, Maid): colours, catalogue recipes (kinds, shape weights, colours), named pieces, full looks | **source** (December 2026) | `character/vtuber/styles.js` |
| `character/styles/pieces.js` | the engine that makes every piece from a design (shapes, three colours, pattern, sliders, fit); patterns from `character/acc/patterns.js` through the studio | **source** | `character/vtuber/styles.js`, `character/vtuber/tuber.js` (the .glb and .tuber) |
| the endless catalogue | piece n of a style is `random(kind, seed)` from the recipe: nothing is stored | **generated** at runtime | the Styles tab |

### Hats

| Where | What | Kind | Read by |
| --- | --- | --- | --- |
| `roblox-to-minecraft/convert/play/hats/` | 89 Blockwear pieces (69 hats, 20 hairstyles) for the classic 8 x 8 head: quads + PNG | **generated** by `src/minecraft/lobby/blockwear_hats.py` from `allumeria-skin-creator/hats.json` on the `blockwear-mall-hats` branch | the converter's Hats tab and lobby (0.5 MB) |
| Wizard Arcade pak | 90 hat entries | **copy** | the Wizard Arcade |
| `src/packs/items.json` | names and stats of the itch.io hat and accessory packs' models (no models) | **source** for the pack pages | `src/packs/build.py` |

### Character bodies, heads, hair and faces

| Where | What | Kind | Read by |
| --- | --- | --- | --- |
| the owner's studio file, built into `character/index.html` | head shapes, hair, faces, the R6 body | **source** (via `src/character/build.py`) | |
| `character/index.html`, `agents/studio/index.html`, `avatar-maker/app.html` | the same studio three times, 1.7 MB each | **generated** (`build.py`, `agent_studio.py`, `src/avatar-maker/build.py`) | their pages |
| `roblox-to-minecraft/convert/headmaker.js` | runs the real studio in a hidden frame (`/character/?embed`) | reads the **source** live (good) | the converter |
| `roblox-to-minecraft/convert/play/studio/` | the studio's head, hair and face tile pictures, 384 px | **generated** by `src/minecraft/lobby/studio_tiles.py` | the converter's tabs (0.6 MB) |
| `character/kenney/` | the four Kenney bodies and their clips | **generated** by `src/character/kenney/bake.py` (pack not in repo) | `src/character/merge.js`, `lobby.js` (both by `/character/kenney/`); a byte copy of 5 files in the Wizard Arcade pak |

### Minecraft skins and the Minecraft engine

| Where | What | Kind | Read by |
| --- | --- | --- | --- |
| `agents/minecraft/studio.js` (79 KB) | the Minecraft engine (`window.GrugMinecraft`) | **source** | `/agents/minecraft/`, `/minecraft/view/` (the Character Studio's Minecraft maker) |
| `roblox-to-minecraft/convert/studio.js` (84 KB) | the same engine plus per-part body colours, `data-own-input`, a showcase spin | **fork** (134 changed lines) | `/roblox-to-minecraft/convert/`, `/skins/engine/` (and `/skins/` through it) |
| `agents/minecraft/roblox-mannequin.png` | the bare R6 reference for the Roblox import | **source** | both engines, `src/minecraft/daily/find.py` |
| `roblox-to-minecraft/convert/roblox-mannequin.png` | the same file | **copy**, byte-identical, 18 KB | **removed in this branch** (below) |
| `skins/data.js` + `skins/tex/` | the `/skins/` Minecraft skin gallery (whole skins, not the Wardrobe) | **source** for that gallery | `/skins/`, `/mcskins/`, the converter's Skins tab, the lobby's players; the Wizard Arcade pak keeps 78 re-encoded copies |

### The libraries they run on

| Where | What | Read by |
| --- | --- | --- |
| `character/acc/three.min.js` | three.js **r159** (668 KB) | the accessory engines, `/sketch/`, `agents/accessories/` |
| `static/vendor/three-r128.min.js` + `three-r128-GLTFLoader.js` | three.js **r128** (603 + 97 KB) | every Arcade game (cdnjs first, this as the fallback), `static/outfit-rig.js` |
| `agents/worlds/preview/index.html` | a third three.js, inlined | the worlds preview (not clothing) |
| `static/vendor/skinview3d-3.4.2.bundle.js` | skinview3d (bundles its own three.js) | `/skins/`, `/mcskins/` |
| `static/itch-media.js` | the itch.io kit maker | `agents/accessories/` and `GrugStudio.pack` in the three studio pages: **one source already** |

The two three.js copies are **different versions** (r159 and r128), not duplicates: the old engines were written for the
newer one and every game for r128. Moving either to the other is a code port, not a clean-up.

### Other byte-identical files found (not clothing)

| Files | Size | Note |
| --- | --- | --- |
| `packs/grug-characters-general-1/files/`: bonus characters reuse another character's `shirt.png`/`pants.png` (10 pairs) and 47 identical `R6-setup.lua` | ~1.4 MB | inside the pack's downloads: each character folder is meant to stand alone. Not touched (off limits). |
| `character/claude.md` = `agents/studio/claude.md` | 30 KB | both written by `build.py` on purpose (older prompts fetch the first) |
| `src/minecraft/itch/fonts.css` = `static/grug/fonts.css` | 102 KB | the itch.io zip's own copy (`pack.py` zips the folder as it is) |
| `agents/worlds/claude.md` = `src/worlds/GUIDE.md`; two `/nightlight/gif/` GIFs = `static/retro/` GIFs | 24 KB | |

## 2. The plan: one source each

| Data | The one source | What each consumer should do |
| --- | --- | --- |
| Shirts and pants | `character/wardrobe/wardrobe.json` + `character/looks/looks.json` and their folders | Everything reads those two lists at run time. The converter's `WARDROBE` and the lobby's `OUTFITS` now `fetch()` them (done, below; the Wizard Arcade's 15 are a chosen theme and stay). After a Wardrobe change: run `src/minecraft/convert.py` (Minecraft layers) and rebuild the looks' `.glb` if a look changed. |
| Accessories | `character/acc/` (engines) | Already true for the studio, the Accessory Generator and Sketch. The lobby's `play/acc/` is a bake of it: re-run `bake_acc.py` after an engine change, which now writes each piece's picture once (`<kind>-<n>.webp`; done, below). The piece counts should come from `play/acc/index.json` (the lobby already loads it) instead of `ACC_N`. |
| Hats | not decided (see questions) | |
| Heads, hair, faces | the studio (`character/index.html` via `build.py`) | Already true: the converter runs the real studio in a frame. |
| Minecraft engine | `agents/minecraft/studio.js` | Fold the converter's additions (per-part colours, `data-own-input`, `spin`) into it, then point `/roblox-to-minecraft/convert/` and `/skins/engine/` at it and delete the fork. Both engines would then load the same `skins/` and the same mannequin. |
| Minecraft skins gallery | `skins/data.js` + `skins/tex/` | Already one source on the site. |
| three.js | one per version: `character/acc/three.min.js` (r159), `static/vendor/` (r128) | Keep both until the games move to a newer three.js; then move `character/acc/three.min.js` to `static/vendor/three-r159.min.js` beside it. |
| The Wizard Arcade | the site's files | Its pak is generated from them at build time (done, below); only its own avatar files live with it, in `arcade/wizard-arcade/assets/`. |

### Done in this branch

| Step | Commit | What changed | How it was checked |
| --- | --- | --- | --- |
| The bare-mannequin picture | `82debdb` | The converter's engine loads `/agents/minecraft/roblox-mannequin.png`; its byte-identical copy is gone. | `/roblox-to-minecraft/convert/`, `/skins/engine/`, `/skins/`, `/agents/minecraft/`, `/minecraft/view/`, the lobby studio: same 4xx, no page errors, a catalog picture converts to the identical skin. |
| The Wardrobe lists | `fa21b25` | The converter's Clothing tab (`WARDROBE`) and the lobby's other players (`OUTFITS`) fetch `character/wardrobe/wardrobe.json` instead of typed copies: same 39 outfits, same id order, same names. A new outfit now reaches them with no change. | Clothing tab tiles identical at 1280 x 800 and 390 x 844; the lobby's 14 players wear the same outfits (seeded random); same 4xx, no page errors. |
| The Wizard Arcade pak | `7271a95` | The pak is built from the site's own files (`src/wizard-arcade/pak.json` lists the 487 names; the two short lists are made from `skins/data.js` and `play/acc/index.json`; the looks are packed as lossless WebP, as the owner's file had them). The only things the site didn't have, your avatar's head, hair, faces and skin, moved to `arcade/wizard-arcade/assets/`. The kept source no longer carries its 6.7 MB pak; `build.py --single OUT.html` writes the double-clickable file. | The rebuilt `pak-df6524511b.bin` and `index.html` are byte-identical to the deployed ones and `--single` gives back the owner's file byte for byte; `/arcade/wizard-arcade/` (1280 and 390), `/skins/` and `/ugc/`: same 4xx, no page errors. |
| Baked accessory pictures | `9780885` | Each body piece has one picture, `play/acc/<kind>-<n>.webp`, instead of five copies; `bake_acc.py` writes it once, `lobby.js` reads it (or a piece's own, named `tex` in `index.json`, should a bake ever differ). 104 files, 0.49 MB fewer. | The lobby studio wearing a necklace, a bag, a sword and shades on the blocky avatar and every Kenney body: all 200s, no page errors, the same picture. |

## 3. Where each thing comes from now

| Thing | The one source | Read by | Still not one source |
| --- | --- | --- | --- |
| Shirts and pants (Wardrobe + looks) | `character/wardrobe/wardrobe.json` (+ `character/looks/looks.json` for the starter looks' faces and hair) and their folders | the three studios, the converter, its lobby, Grug City, `static/outfits.js`, `convert.py`; the Wizard Arcade at build time | The Wizard Arcade's 15 players wear a fantasy subset typed in its source (`OUTFITS`): a choice, not a copy, but a new outfit won't join it on its own. |
| Minecraft clothing layers | **generated** from the Wardrobe by `src/minecraft/convert.py` into `agents/minecraft/skins/` | both Minecraft engines, the lobby, the Wizard Arcade | Re-run `convert.py` after a Wardrobe change (nothing does it automatically). |
| Accessories | the engines in `character/acc/` | the Clothing tab, the Accessory Generator, Sketch | `play/acc/` is a bake of them (re-run `bake_acc.py` after an engine change). The piece counts are still typed in three places (`HOW_MANY` in `bake_acc.py`, `ACC_N` in the converter and `lobby.js`; the Wizard Arcade has its own). The Accessory Generator's stand-in body is its own copy with the cylinder head. |
| Hats | `play/hats/` (Blockwear, from the `blockwear-mall-hats` branch) | the converter and its lobby; the Wizard Arcade at build time | The owner wants one hat list for every maker (the Minecraft-style hats shown to everyone, Minecraft characters wearing only those, other heads wearing them adjusted to fit). That is being built in the Clothing tab separately. |
| Minecraft engine | not yet one: `agents/minecraft/studio.js` and its fork `roblox-to-minecraft/convert/studio.js` | `/agents/minecraft/`, `/minecraft/view/` (the Character Studio) and the converter, `/skins/engine/` | Waiting for the owner to pick the engine to keep (step 2 of his answers). |
| Kenney bodies | `character/kenney/` | the studio, the lobby; the Wizard Arcade at build time | |
| `/skins/` skins | `skins/data.js` + `skins/tex/` | `/skins/`, `/mcskins/`, the converter, the lobby; the Wizard Arcade at build time | |
| Grug Characters: General 1 | its own files (`packs/grug-characters-general-1/files/`) | the pack page and its downloads | Ten bonus characters still keep their own copy of another character's shirt and pants (not touched: the pack's files are being worked on separately). |

## 4. Rule for every future change

Clothes, accessories and hats are added **once**, to their one source above, and every page reads them from there. Never
type a list of outfits, pieces or hats into a page or a game: fetch the source's list. A game that must work as one
file (the Wizard Arcade) gets its copies **at build time** from the site, never by hand. (This rule still needs to go
into CLAUDE.md so every future session sees it: not done in this branch.)
