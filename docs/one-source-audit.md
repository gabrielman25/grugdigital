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
| `roblox-to-minecraft/convert/index.html` `WARDROBE` | 39 `[id, name]` pairs | **typed list** (matches `wardrobe.json` today) | 1 KB | the converter's Clothing tab |
| `roblox-to-minecraft/convert/play/lobby.js` `OUTFITS` | 39 ids (wardrobe + `look-*`) | **typed list** (matches today) | 0.5 KB | the lobby's other players |
| `src/wizard-arcade/wizard-arcade.html` `OUTFITS` | 15 ids, a fantasy subset | typed list, chosen on purpose | | the Wizard Arcade's players |
| Wizard Arcade pak (`arcade/wizard-arcade/pak-*.bin`) | 18 wardrobe + 6 looks pictures, re-encoded | **copy** inside the game's one file | ~0.95 MB | the Wizard Arcade only |
| `packs/grug-characters-general-1/files/` | the itch.io pack's 47 characters (own shirts and pants) | separate product, its own paintings | 54 MB | the pack page and its downloads |

### Accessories (glasses, earrings, headphones, necklaces, bags, swords)

| Where | What | Kind | Size | Read by |
| --- | --- | --- | --- | --- |
| `character/acc/` (`eyewear.js`, `jewelry.js`, `patterns.js`, `three.min.js`, charms, swords) | the accessory engines | **source** | 2.0 MB, 72 files | the studio's Clothing tab (`src/character/accessories.js`, all three studio pages), `agents/accessories/` (`gen.js`, `BASE = '/character/acc/'`), `/sketch/` (script tags) |
| `src/sketch/Grug-Sketch.html` | the owner's Sketch file with the four engine scripts inlined | owner's original, kept as sent | 1.8 MB | only `src/sketch/build.py`, which **checks** they equal `character/acc/` and loads the site copy instead |
| `roblox-to-minecraft/convert/play/acc/` | every piece baked to a mesh (`.bin`) + picture (`.webp`), head pieces once, body pieces once per body (blocky + 4 Kenney) | **generated** by `src/minecraft/lobby/bake_acc.py` (runs the real studio) | 10.3 MB, 392 files | the converter's lobby (Blocky and Kenney characters) and its tiles |
| ... of which | the 26 body pieces' pictures are the same file 5 times (one per body) | **copy** | 0.49 MB wasted, 104 files | |
| Wizard Arcade pak | 227 baked accessory files | **copy** (113 byte-identical to `play/acc/`) | ~3 MB | the Wizard Arcade only |
| `agents/accessories/gen.js` stand-in body | a copy of the studio's stand-in body, changed to the Roblox cylinder head | **fork**, on purpose (CLAUDE.md: "change them together") | | the Accessory Generator |
| piece counts `{ eyewear: 15, earrings: 10, sound: 10, necklaces: 10, purses: 8, back: 8 }` | how many of each piece exist | **typed list** in `bake_acc.py` (`HOW_MANY`), `lobby.js` and `wizard-arcade.html` (`ACC_N`) | | |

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
| Shirts and pants | `character/wardrobe/wardrobe.json` + `character/looks/looks.json` and their folders | Everything reads those two lists at run time. The converter's `WARDROBE` and the lobby's `OUTFITS` should `fetch()` them instead of typing the ids (the Wizard Arcade's 15 are a chosen theme and can stay). After a Wardrobe change: run `src/minecraft/convert.py` (Minecraft layers) and rebuild the looks' `.glb` if a look changed. |
| Accessories | `character/acc/` (engines) | Already true for the studio, the Accessory Generator and Sketch. The lobby's `play/acc/` is a bake of it: re-run `bake_acc.py` after an engine change, and have it write each piece's picture once (`<kind>-<n>.webp`) instead of five identical copies. The piece counts should come from `play/acc/index.json` (the lobby already loads it) instead of `ACC_N`. |
| Hats | not decided (see questions) | |
| Heads, hair, faces | the studio (`character/index.html` via `build.py`) | Already true: the converter runs the real studio in a frame. |
| Minecraft engine | `agents/minecraft/studio.js` | Fold the converter's additions (per-part colours, `data-own-input`, `spin`) into it, then point `/roblox-to-minecraft/convert/` and `/skins/engine/` at it and delete the fork. Both engines would then load the same `skins/` and the same mannequin. |
| Minecraft skins gallery | `skins/data.js` + `skins/tex/` | Already one source on the site. |
| three.js | one per version: `character/acc/three.min.js` (r159), `static/vendor/` (r128) | Keep both until the games move to a newer three.js; then move `character/acc/three.min.js` to `static/vendor/three-r159.min.js` beside it. |
| The Wizard Arcade | its own pak (the owner's one-file game) | Leave it: it is built from the owner's file and is meant to carry its own copies. When the owner sends a new version, the pak can be rebuilt from the site's current files. |

### Done in this branch

- **The bare-mannequin picture**: `roblox-to-minecraft/convert/studio.js` now loads `/agents/minecraft/roblox-mannequin.png`
  (the copy the agents' engine and the daily run already use), and the byte-identical copy in `roblox-to-minecraft/convert/`
  is deleted. Checked headless (Playwright, Chromium with SwiftShader, the worktree served by `python3 -m http.server`) on
  `/roblox-to-minecraft/convert/`, `/skins/engine/`, `/skins/`, `/agents/minecraft/`, `/minecraft/view/` and the lobby's
  studio, before and after: the same 4xx responses (only `/api/*` and Discord, which don't run locally), no page errors,
  and a Roblox catalog picture (`roblox-examples/blue-jacket.png`) converts to the identical skin. The converter's service
  worker only handles page loads and caches nothing, so no installed copy keeps asking for the old address.

### Left for the owner (questions)

1. **Typed wardrobe lists in the converter and its lobby** (`WARDROBE`, `OUTFITS`): they match the Wardrobe today, but a
   new outfit won't show up there until someone types it in. OK to make them read `wardrobe.json` and `looks.json`? (A code
   change in the converter, which is an installed app, so it wants a playtest.)
2. **The two Minecraft engines**: OK to merge the converter's fork back into `agents/minecraft/studio.js` so there is one
   engine? Needs a test of the converter, `/skins/`, the Character Studio's Minecraft maker and the agents' page.
3. **Baked accessory pictures** (`play/acc/`): OK to store each body piece's picture once instead of five times
   (0.49 MB, 104 files)? It changes the lobby's loader and `bake_acc.py`.
4. **Hats**: CLAUDE.md says the repo has no hat models, but the converter already carries 69 Blockwear hats and 20
   hairstyles for the classic 8 x 8 head (`play/hats/`, from the `blockwear-mall-hats` branch). Should Blockwear be the
   one hat source for every maker (the Character Studio's hat request), or are the hat packs' `.glb` files the source?
5. **The Wizard Arcade's pak** carries its own copies of the Wardrobe, the looks, the baked accessories, the hats, the
   Kenney bodies and 78 skins (about 5 MB). Keep it self-contained (it is your one-file game), or have its build read
   them from the site?
6. **Grug Characters: General 1**: ten bonus characters wear exactly the same shirt and pants as another character
   (six as a main one, `bonus-01-dot` = `01-ben`; four as another bonus one, `bonus-13-pax` = `bonus-20-jax`). Intended, or should those bonus characters get their own clothes?
7. **The Accessory Generator's stand-in body** is a copy of the studio's with the Roblox cylinder head. Should the studio
   offer the cylinder head too, so there is one stand-in body with a head option?
