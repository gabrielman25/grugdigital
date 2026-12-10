# Avatar Studio build

Two pages are built here from the owner's Grug Avatar Studio file: `character/index.html`, **the players' studio** (made
for kids and hobbyists), and `agents/studio/index.html`, **the agents' studio** (the same page with every picker and
slider hidden and a console in their place). Don't hand-edit either: change the files here and run

```
python3 src/character/build.py [path/to/new-studio.html]     # then: python3 src/seo/seo_head.py
```

Without a path it refreshes the layers in the page that's already built (the owner's studio file isn't in the repo).

| File | What it is |
| --- | --- |
| `patch_studio.py` | From a new studio file: the page head, Allo, the Pearls chip and price sheet, and the `GrugStudio` API. Asserts every anchor it patches, so it fails loudly if a new studio version moved something. (It no longer adds the "Make with Claude" sheet or the skill panel: agents have their own page.) |
| `agent.js` | `window.GrugStudio`, the same on both pages: options/get/set, prompt, copyTemplate, wear, downloadR6 and friends; recipe links (`?hair=…&outfit=…`); the template **Copy** button. Sends a `grug:studio` event after every change. |
| `skin.css` | The players' studio's look: the brand kit v3 (it replaced `classic.css` in December 2026). Put in by `patch_outfits.py`. |
| `players.css`, `players.js` | The kids-and-hobbyists layer of the players' studio: words under the tab icons, the Back / Next bar, the hello for first-timers, plain-words copy. Put in by `patch_outfits.py`. |
| `agent_studio.py`, `agent_studio.css`, `agent_studio.js` | The agents' studio: copies `character/index.html`, sets `body.agent`, hides the hand controls and adds the console (instructions, a Next box, three steps). |
| `merge.js`, `merge.css` | **One Character Studio**: the Blocky avatar / Minecraft skin switch, the Minecraft view (a frame of `/minecraft/view/`), keeping the clothes and skin colour the same across both, the Minecraft download on the Done page, and the Import from Roblox sheet. Players' studio only. Put in by `patch_outfits.py`. `wardrobe.js` tells it what is worn (`grug:wardrobe`, `GrugStudio.worn()`, `GrugStudio.wearTemplates()`). |
| `accessories.js`, `accessories.css` | **The Clothing tab**: the old catalog's glasses, shades and goggles, earrings, necklaces, headphones, bags and swords, worn by the blocky avatar and the Kenney bodies (not the Minecraft skin). The old engines live unchanged in `character/acc/` and are loaded on first use; this layer gives them a stand-in body made from the studio's own head, hair and torso (or the Kenney body) to fit to, bakes each piece to one mesh and one picture, draws it with the studio's renderer (`GLR.prototype.drawChar` is wrapped; `merge.js` calls `GrugAcc.drawBody` for the Kenney chest), and adds it to the avatar's and the Kenney `.glb`. Seven sliders per piece (place, turn, size). What is worn is kept in `localStorage 'grug.studio.acc.v1'`. The tab is in the players' studio only; the agents' studio runs the layer without it and uses `GrugStudio.accessories` and the `accessories` key of `get()` / `set()`, which this layer adds on both pages (documented in `claude.md.tmpl`). Put in by `patch_outfits.py`, **before** `merge.js` (its wrapper has to be in place when `merge.js` takes the renderer's `drawChar`). `window.GrugAcc` is what `merge.js` calls. |
| `itchpack.js` | **`GrugStudio.pack`** (both studios): `sheet()`, `add()`, `kit()`: the pictures, GIFs, zips and page words for an itch.io pack of characters, through `/static/itch-media.js`. Put in by `patch_outfits.py`. |
| `labels.json` | Plain-words labels for the 45 eyes, 18 brows and 12 mouths (the studio only has pictures of them) and named hair colours. If a new studio adds face parts, add labels in the same order. |
| `outfits.js`, `patch_outfits.py` | The **My outfits** layer (save for the Grug games, Play as, Edit, the game looks). `python3 src/character/patch_outfits.py character/index.html` re-injects it (and the agent API) without a full rebuild; `patch_studio.py` runs it too. |
| `wardrobe.js`, `wardrobe.py` | The **Wardrobe** on the outfit page: ready-made tops and bottoms by theme, picked separately, with left/right sleeve swapping. `wardrobe.py <folder of Gemini pictures> <outfits.json>` lines each picture up in the studio (headless, needs the repo served on localhost:8765), writes `character/wardrobe/<id>/` (shirt/pants templates as WebP plus top/bottom avatar previews) and `wardrobe.json`; pictures that match below 0.75 are skipped. The outfit list it was made from is `character/wardrobe/outfits.json`. |
| `tees/build.py` | **Graphic tees** (December 2026): ten plain tees with a pixel-art print on the chest, drawn with Sprite Smith (rich anti-aliasing) at 32 px for the Roblox shirt, 16 px for the HD Minecraft chest and 8 px for the classic one. Writes the Wardrobe entries (`only: "top"`, so they are listed under Tops only), the 585 x 559 shirts (lossless WebP), and the Minecraft layers pixel for pixel (`pixel: true`: `src/minecraft/convert.py` leaves them alone). `--previews` makes the avatar pictures (serve the repo on localhost:8765). The docstring says how. |
| `claude.md.tmpl` | The agent guide. `build.py` fills in the option tables from the live studio and writes it to `agents/studio/claude.md` and `character/claude.md`. |
| `build.py` | Runs everything: the players' page, the agents' page, the guide. |

## A new studio version

```
python3 src/character/build.py path/to/grug-avatar-studio11.html
```

Then try the flow on both pages. `/agents/studio/`: `GrugStudio.set({...})`, `GrugStudio.paintOutfit('…')`, Copy picture,
paste an image back (Ctrl/⌘+V), Wear it, Download. `/character/`: Next through the tabs, Outfit › Paint my own outfit ›
Copy picture, paste an image back, Wear it, Done › Roblox R6 character (.glb).

The API reaches into the studio through `window.__creator` (extended by `patch_studio.py`) and the studio's own
top-level functions (`setImage`, `build`, `buildCharacterGLB`, `refWhite`, `state`, …). If those are renamed in a new
version, `agent.js` needs the same change.

## The Kenney maker

`kenney/bake.py "<path to Kenney's Animated Characters pack>"` writes `character/kenney/` (four bodies as JSON, the pack's
five skins, its CC0 licence). `merge.js` draws them in the studio's scene in place of the avatar (`drawKenney`). Run the
bake again only if the pack or the mapping changes; the pack itself is not in the repo.
