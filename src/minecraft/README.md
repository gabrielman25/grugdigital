# Minecraft Skin Studio (`/agents/minecraft/`)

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

## The daily Roblox run (`daily/`) and the New every day clothes

Run by a scheduled task every day. **The catalog items themselves never go on the site** (they are other creators'
designs): their names, ids, pictures and first conversions go to the owner only. What goes on the site is Grug's own
pixel art made from them by `originals.py` (step 5), which keeps only an item's cut and broad colours.

1. `python3 -I src/minecraft/daily/find.py OUT [seen.json] --n 16`: bestselling paid shirts and pants from the catalog
   for girl-styled keywords (coquette, kawaii, Y2K, skirts, babydoll tops…), minus brand, character and not-for-kids
   names (`BLOCK`), items already done and mostly white or pale items (`pale` > 0.2: the converter leaves holes in plain
   white cloth). Writes numbered contact sheets, `OUT/candidates-shirts.png` and `-pants.png`.
2. Look at the sheets and pick 5 of each that show no logo, brand, character, anime face or anything not kid-friendly.
3. `python3 src/minecraft/daily/make.py OUT DONE shirts:ID,… pants:ID,…`: converts them in headless Chrome through
   `GrugMinecraft.importRoblox`, writing a whole skin and a clothes-only layer at HD and Standard for each, a
   `preview.png` and `minecraft-skins.zip`.
4. The ids done are kept in `seen.json` on the `minecraft-daily` branch (only that file), so no item comes twice.
5. `python3 src/minecraft/daily/originals.py RECIPE.json DONE OUT --publish`: an original design for each converted item.
   From the item it takes the cut (which rows of the body, arms and legs the cloth covers, cleaned and made symmetrical,
   with straps and a front panel such as an apron where there is one) and up to three colour areas, each moved to a
   bright colour of a Lospec palette (`daily/palettes.json`, credited there; the best fit unless the recipe names one).
   Everything on top is new and drawn at each size (64 and 128 have their own sprites and trims): motifs (strawberry,
   heart, star, snowflake, flower, cherry, dot), lace and frilled hems, knit ribs, pleats, gingham, stripes, a bow. The
   recipe (one line per item: a new name, a description, the motif, trim, texture, bow, and the colours as seen in the
   catalog picture) is written by whoever picks the items; the docstring lists every key. `--publish` adds the layers to
   `agents/minecraft/skins/daily/` and `skins/daily.json` (newest first), which both Minecraft studios list under
   **New every day**: a top only in Shirts, a bottom only in Pants, and a dress (`under`) shows its top half wherever
   the top leaves skin. Ids are `new-<name>`; nothing in them points back to the catalog.
6. `python3 src/minecraft/daily/shots.py DATE OUT.png`: the day's new clothes worn on `/minecraft/` (front and back),
   one sheet to send the owner.
