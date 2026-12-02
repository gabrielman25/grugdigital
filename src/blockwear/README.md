# Blockwear (`/blockwear/`)

A standalone avatar editor: a blocky mannequin in hats, shirts and pants. It is **not linked from the rest of the
site** (no nav, no directory entry, not in the sitemap), and the page, its files and its requests never use the
word "Minecraft". Keep both of those true.

```
python3 src/blockwear/build.py
```

writes everything the page loads, next to `blockwear/index.html` (which is hand-written):

| File | What it is |
| --- | --- |
| `blockwear/hats.json` | 17 hats, each three ways: `classic` (8 x 8 head), `allum1` and `allum2` (the Allumeria 6 x 6 head at 1 and 2 texels a pixel). Each has an index-coded texture strip (a texel = colour slot + shade, so the page recolours it live), its colour slots, the quads the page draws and a Blockbench template the Download button fills in with the chosen colours. Also the recolour palette (`ramps`, Resurrect 64 ramps) and the Allumeria body. |
| `blockwear/clothes.json`, `clothes/` | The shirts and pants: the Wardrobe outfits' 64 x 64 clothing layers, copied from `agents/minecraft/skins/` (re-run after `src/minecraft/convert.py`). A shirt is one outfit's torso and arms, pants another's legs. |
| `blockwear/clothes-allumeria/` | The same layers moved onto the Allumeria skin layout (`allumeria.convert_clothes`). |

## The hats

Built from cuboids and planes on the head's pixel grid (Blockbench style), every colour from one Lospec palette
(`palettes/`). The rules every hat meets, checked on every build:

- Whole-pixel sizes and one texel per pixel (two for `allum2`): no mixels.
- No two faces share a plane and overlap, rotated pieces included, against the head and the skin's outer head layer
  too (`gen7.zcheck`; `allumeria.zcheck` for the 6 x 6 head). A failing hat stops the build.

The generator grew in steps and is kept as it was written: `gen.py` (shared helpers and the reference face),
`gen2.py` (palettes, ramps), `gen3.py` (cubes, planes, culling, baking), `gen4.py` (the hats' textures: flat colour, a
one-texel light edge, only the details that say what the hat is), `gen5.py` (colour slots, the newer hats),
`gen7.py` (the rotation-aware overlap check and the animated hats; `HATS` there is the list). Add a hat as a function
returning a `Hat` and append it to `gen7.HATS`, with its display name in `NAMES` in `build.py`.

## The Allumeria model (`allumeria.py`)

The body comes from the Allumeria character model reference: head 6^3, neck 4x1x3, torso 6x11x3, arms and legs
3x12x3, its own 64 x 64 layout, turned to face -Z like the classic model. Hats are fitted to its head automatically:
one pixel comes out of each side of the centre and two out of the height, and textures are resampled the same way
(nothing stretches). Turned pieces keep their size and move with their pivot. Where the automatic fit would make two
faces share a plane, or a piece belongs at this head's eyes, `OVERRIDE` sets the size by hand.

Both models' legs are pulled in and down by 0.02 of a pixel, so the leg tops never share a plane with the torso and
the legs never touch.
