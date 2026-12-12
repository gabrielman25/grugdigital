# Minecraft Skin Studio (`/agents/minecraft/`)

**December 2026:** people now make skins inside the Character Studio (`/character/?make=minecraft`, `src/character/merge.js`), which frames `/minecraft/view/` (this engine, mannequin only) and drives it. `/minecraft/` redirects there. This page, for agents, is unchanged.

A separate page in the developers' section: a featureless blocky mannequin (no face, no hair) in a shirt and trousers,
saved as a Minecraft skin. **HD 128 × 128 (16 × 16 head, Bedrock) is the default and the one the page shows off**;
Standard 64 × 64 (8 × 8 head, Java and Bedrock) is a small switch beside it. Both use the classic 4-pixel arms and the
base layer only. The bottom row of every arm side and the arm ends are always skin (the hands: 1 px at 64, 2 px at 128).

| File | What it is |
| --- | --- |
| `agents/minecraft/index.html` | The page: the 3D view on the left, one panel on the right, in the `/agents/` look (`static/modern.css`, `data-theme="dev"`). |
| `agents/minecraft/studio.js` | Everything it does, and `window.GrugMinecraft` (the same things for agents). |
| `agents/minecraft/claude.md` | The agent guide. Keep it in step with the API. |
| `agents/minecraft/skins/` | The Wardrobe converted: `<id>-64.png` and `<id>-128.png` (clothes only, skin transparent) and `outfits.json`. |
| `agents/minecraft/roblox-mannequin.png` | The bare R6 mannequin from the Roblox catalog camera (head flattened, no face): the "nothing worn" reference for the From Roblox import. |
| `agents/minecraft/roblox-examples/` | The four example catalog pictures on the From Roblox tab (two shirts, two pants; heads flattened the same way). |
| `src/minecraft/convert.py` | Builds `skins/` from `character/wardrobe/` and `character/looks/`. Re-run it when the Wardrobe changes. |

```
python3 src/minecraft/convert.py
```

## Where the clothes come from

1. **The Wardrobe** (`convert.py`, offline): each Roblox classic template face maps onto the Minecraft face of the same
   name (both unfold the side strips around the front the same way) and is resized. Bare skin baked into the Gemini
   paintings is found per outfit from the painted hands and cleared, so the person's skin tone shows through; half of the
   baked side shading is taken back out; white strips Gemini left down a face's edge are filled in. The docstring says how.
2. **Gemini** (in the page): `buildReference()` ray-casts two mannequins (front standing, back exploded, the parts in
   the studio's pastel colours, a smaller head so it doesn't hide the chest) and remembers which skin texel every pixel
   shows. The painted picture is lined up by its outline (`autoAlign`), read back texel by texel (with the baked shading
   taken out), unseen texels are filled from their mirror twin and their neighbours, and texels close to the reference's
   skin tone become transparent. `GrugMinecraft._paintedFromSkin()` renders the current skin into the reference as a
   perfect painting: feeding it to `wear()` checks the round trip (it comes back within a few levels per channel).
3. **From Roblox** (in the page): a catalog preview picture (the 420 × 420 thumbnail; screenshots are lined up to the
   mannequin by outline). The thumbnail camera (`RBX` in `studio.js`) was fitted to the bare mannequin's outline and the
   edges between its flat-shaded faces, so the fronts are read square and level. Only the fronts are read (the side
   strips and arm tops are a few rounded pixels); sides carry the front's edge columns round, the back is the mirrored
   front with centre details that aren't the row's cloth painted over. **Bare skin** (`bareMap`): a pixel is bare only
   when it and its 5 x 5 neighbourhood match the bare mannequin almost exactly. White cloth renders close to the light
   grey body but differs by 4 to 20 levels (fabric, folds, drawn edges), where bare pixels in a catalog picture differ
   by 0 to 2. The limit is set per picture from the arms or legs the item leaves bare, so resized screenshots get a
   looser one (`RBX_TOL`: 4 to 22). Tested on 30 paid shirts and 30 paid pants from the catalog: only an item that
   renders pixel-for-pixel like the bare body (plain white trousers) still comes out bare. Cloth then grows from what is surely
   cloth into touching pixels that differ even slightly (white socks, pale lace), and each front face is tidied
   (`cleanFace`): the grey shadow a hem casts on the leg goes, and lone specks follow their neighbours. Very pale or
   white parts (white socks under a skirt, white lace) can still come out with holes: avoid them as examples. Shirts become the top, pants the bottoms; pants that paint the torso are shown under the top.

The **clothes colour** sliders (brightness, contrast, saturation) apply to every outfit's clothes, never the skin tone.
Once the owner settles on values, bake them in as the defaults (`state.adj` in `studio.js`) or into `convert.py`.

Saved in the browser as `grug.mcskin.v1`. No Pearls: downloading is free.

## The players' page (`/minecraft/`)

`minecraft/index.html`, the kids' skin maker in the classic look, runs the same `studio.js`. `data-kids` on `<html>`
makes the script use plain words ("No shirt", "Super sharp (HD)", "Download my skin") and leave the Gemini outfit and
Roblox pieces out of the clothes grid. The page has no markup for the Gemini, From Roblox, colour slider or API panels:
`$()` in the script hands back a do-nothing stub for any element a page leaves out.

## The daily Roblox run (`daily/`)

For the owner, run by a scheduled task every day. Nothing from it goes on the site.

1. `python3 -I src/minecraft/daily/find.py OUT [seen.json] --n 16`: bestselling paid shirts and pants from the catalog
   for girl-styled keywords (coquette, kawaii, Y2K, skirts, babydoll tops…), minus brand, character and not-for-kids
   names (`BLOCK`), items already done and mostly white or pale items (`pale` > 0.2: the converter leaves holes in plain
   white cloth). Writes numbered contact sheets, `OUT/candidates-shirts.png` and `-pants.png`.
2. Look at the sheets and pick 5 of each that show no logo, brand, character, anime face or anything not kid-friendly.
3. `python3 src/minecraft/daily/make.py OUT DONE shirts:ID,… pants:ID,…`: converts them in headless Chrome through
   `GrugMinecraft.importRoblox`, writing a whole skin and a clothes-only layer at HD and Standard for each, a
   `preview.png` and `minecraft-skins.zip`.
4. The ids done are kept in `seen.json` on the `minecraft-daily` branch (only that file), so no item comes twice.

## The Roblox to Minecraft Skin Converter (`/roblox-to-minecraft/convert/`)

The converter, on the site since December 11, 2026, laid out like the Roblox avatar editor (the owner's call: its
players know where everything is): the character on a grey stage, a sheet with Avatars, Clothing and Body tabs, an undo /
redo pill, and **Marketplace** in the top switch, which opens the Discord invite for selling and showing avatar
accessories (joining with it gives the Avatar Creator role). **A Roblox username is the only way in** (no pasting or
dropping pictures): `functions/api/roblox.js` returns the player's classic Shirt, T-shirt and Pants with their 420 × 420
catalog pictures, and their six body colours. Shirts and pants go through `GrugMinecraft.convertRoblox`; a T-shirt's
decal is cut from its catalog picture (the square from 20% to 80%, the tee's white around it see-through) and stretched
over the torso front, over the shirt. Body colours go to the engine as `set({ parts })` (per-part colours; hands take
the arm's colour). Its `studio.js` is a copy of the engine with that and a showcase turn (`spin(ms)`, after OK on the first-visit card). The first visit is a card with the tool's name in plain text, a username box, then a preview of the player (picture, name, the classic pieces found) and OK. (A face cut from the headshot was tried and taken out, December 2026: too hit and miss.) Kept in `localStorage 'grug.rtm.v1'`.

The itch.io page (`src/minecraft/itch/`, zipped by `pack.py`) is now one button that opens the converter here.

**Examples** (`EXAMPLES` in the converter's script): eight members of the Grug Digital Roblox group who opted in, chosen
in December 2026 for bright classic shirts and pants that convert well (pale or white clothes don't). Kept as user ids
and shown by their avatar picture only, via `/api/roblox?thumbs=`: their names never appear on the page (the preview
says "Example avatar", the tiles say "Example"). Four random ones sit under the welcome card's button; all eight are in
the Avatars tab. If a member changes into something that converts badly or leaves the group, swap their id.

**The stage** (December 2026): the character stands in the test game's world, `play/index.html?backdrop` in a frame
behind the editor (fixed seed `1234`, the plains spot at 78, -135, noon). The game draws the player model with the
skin the editor sends (`grug-skin`); the camera orbits the character (drag, wheel or pinch, double-click for face on),
stays at or above the character's middle and comes in front of any block in the way. Until the world is built (or on a
browser without WebGL 2) the editor's own mannequin shows instead. **Play** hides the editor and hands the world over to
the game in first person (`grug-play`); the top-left button picks first person, third person from behind or from the
front (`grug-view`), and **Edit**, or Esc twice (the first frees the mouse), brings the editor back on the spot.
