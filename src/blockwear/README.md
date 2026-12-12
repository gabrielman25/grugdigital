# Blockwear (`/allumeria-skin-creator/`)

A standalone avatar editor: a blocky mannequin in hats, shirts and pants, in three bodies (Minecraft, Roblox, Allumeria).
It is **not linked from the rest of the site** (no nav, no directory entry, no footers), but it is in the sitemap and
has its own search and share tags, because the owner wants it found on Google for "Allumeria skin creator / maker"
and "blocky hats". The owner asked for the "Minecraft" and "Roblox" labels on the avatar switch; the word
"Minecraft" still stays out of the address, the file names and the requests (legal), and the About box says Blockwear
isn't affiliated with Mojang, Microsoft, Roblox or the makers of Allumeria. The old address, `/blockwear/`, redirects
here (`MOVED` in `functions/_middleware.js`).

```
python3 src/blockwear/build.py
python3 src/seo/seo_head.py        # after changing the page's title or description
```

writes everything the page loads, next to `allumeria-skin-creator/index.html` (which is hand-written, like `export.js`):

| File | What it is |
| --- | --- |
| `hats.json` | 81 hats and hairstyles, each four ways: `classic` and `classic2` (the 8 x 8 head at 1 and 2 texels a pixel; Minecraft and Roblox wear these), `allum1` and `allum2` (the Allumeria 6 x 6 head). Each has an index-coded texture strip (a texel = colour slot + shade, so the page recolours it live), its colour slots, the quads the page draws and a Blockbench template the Download menu fills in with the chosen colours. Also the recolour palette (`ramps`, Resurrect 64 ramps), the Allumeria body (`body.allum`: quads per part, with the shoulder and hip pivots the walk swings from) and its skin regions. |
| `clothes.json` | The shirts and pants: one entry per Wardrobe outfit, with its Avatar Studio shirt and pants templates (`rbx`, under `/character/wardrobe/` and `/character/looks/`) for the Roblox body. A shirt is one outfit's torso and arms, pants another's legs. |
| `clothes/`, `clothes-hd/` | The outfits' classic clothing layers, 64 x 64 and 128 x 128 (2x), copied from `agents/minecraft/skins/` (re-run after `src/minecraft/convert.py`). |
| `clothes-allumeria/`, `clothes-allumeria-hd/` | The same layers moved onto the Allumeria skin layout (`allumeria.convert_clothes`). |
| `export.js` | The hat exporters (OBJ + MTL + PNG in a zip, glTF binary, FBX 7.4 binary) and a small zip writer. |
| `allumeria-skin-creator-blocky-hats.jpg` | The share picture (listed in `src/seo/images.json`). |

## The page

- **Avatar**: Minecraft (key `classic`), Roblox, Allumeria. **1x / 2x** doubles the texels of the hat and of the
  clothes (the Roblox clothes are the studio's own templates, already sharp, drawn with smooth filtering like the
  studio). **Walk / Stand**: the walk is on when the page opens; arms and legs swing from shoulder and hip.
- **Roblox** is the studio's R6 body in studs (torso 2 x 2 x 1, limbs 1 x 2 x 1) with a cube head 1.5 studs across
  (a little bigger than a standard Roblox head, the owner's call). The head is drawn 1 unit across, like the Minecraft
  one, so it wears the same 8 x 8-head hats; hat downloads for Roblox are in studs to match. Its texture is one atlas: the shirt over the
  pants' torso on top, the pants (legs) underneath. Its Skin download is the shirt and pants templates.
- **The clothes wear the Avatar Studio's look** (its default "Grug PS1" style: contrast, baked ambient occlusion and a
  soft top-left light, half resolution, 12-bit colour with a 4 x 4 Bayer dither, nearest-neighbour). `fxFace` /
  `fxImage` in the page are `processFace` / `quantizeFace` / `upscaleFace` from `/character/`, and the Roblox shirt and
  pants come out pixel for pixel the same as the studio's (checked against its `postFX`; keep them in step if the studio's
  default `PRESETS.grug` changes). The Minecraft and Allumeria layers keep their own resolution and take the same
  shading, measured in template pixels, and the same colour depth and dither.
- **The mannequin** (`src/blockwear/mannequin.png`, the owner's base skin) is under the clothes on every avatar:
  copied as `mannequin.png`, converted for Allumeria (`mannequin-allumeria.png`), and drawn onto the Roblox atlas face
  by face (the head gets its own six faces in a strip under the atlas). Colours > Body tints it (`TINTS`: each pixel
  keeps its share of the skin's mean brightness). It is never in a download: Outfit downloads are the clothes alone.
  The Roblox shirt templates paint bare skin in the studio's peach; `skin_key` in `build.py` finds it (skin-coloured
  pixels joined to a cuff, an arm's underside, the neckline or the top) and the page clears it, so the wood shows.
- **Black outlines**: the renderer draws the model off screen (colour, then depth) and composites it with a black line
  round the silhouette and wherever one part stands in front of another, like the other accessory packs' pictures.
  A face's own depth slope is allowed for, so faces seen edge-on don't turn black.
- **Colours** is a tab of its own: Hat (the worn hat's parts, then a colour for the picked part: Original and 15
  ramps) or Body (the mannequin's tint).
- **Download**: the outfit, clothes only (64 x 64, or 128 x 128 at 2x; Allumeria in its own layout), and the hat as Blockbench,
  OBJ, glTF or FBX. The mesh formats stand on the head's base, face the avatar's way (Allumeria +Z, the others -Z),
  1 unit = 1 block (16 px) for Minecraft and Allumeria and 1 stud for Roblox, and keep an animated hat's first frame.
  Test them with assimp (`assimpjs` from npm) and `gltf-validator` after changing `export.js`.
- One screen that never scrolls, on phones too (check 390 px wide).

## The hats

Built from cuboids and planes on the head's pixel grid (Blockbench style), every colour from one Lospec palette
(`palettes/`). The rules every hat meets, checked on every build:

- Whole-pixel sizes and one texel per pixel (two at 2x): no mixels.
- Shapes cut out of planes (ears, brims, walls, horns) have hard edges and a **solid one-texel outline** in one colour
  (`gen8.outline_paint`), not anti-alias shades. The owner's rule from December 2026: new hats use it, and older hats
  that still use `shape_paint`'s anti-aliased edge (wizard and top hat brims, cowboy brim, viking horns, halo, cat ears,
  propeller) move to it when they're next changed.
- No two faces share a plane and overlap, rotated pieces included, against the head and the skin's outer head layer
  too (`gen7.zcheck`; `allumeria.zcheck` for the 6 x 6 head). A failing hat stops the build.

The generator grew in steps and is kept as it was written: `gen.py` (shared helpers and the reference face),
`gen2.py` (palettes, ramps), `gen3.py` (cubes, planes, culling, baking), `gen4.py` (the hats' textures: flat colour, a
one-texel light edge, only the details that say what the hat is), `gen5.py` (colour slots, the newer hats),
`gen7.py` (the rotation-aware overlap check and the animated hats), `gen8.py` (six more hats and `outline_paint`),
`gen9.py` (the cute pack's ten hats and `bow_shape`), `gen10.py` (the cool pack's ten hats), `gen11.py` (ten medieval and fantasy hats, and the `zchain` / `xchain` helpers for
floppy points of turned cubes), `gen12.py` (ten hairstyles: `shell()` builds hair round the head without z-fighting,
hair below the head hangs behind the torso from z = 3, and `@hair` registers each style's Allumeria fit; read its notes
first), `gen13.py` (ten boys' hairstyles on the same helpers), `gen14.py` (four head pieces made to match four women's
skins: a straw sun hat, a sun visor, a fascinator and a fedora, each hat's main ramp the hue its skin is coloured in;
`gen15.py` (four beach head pieces for four more skins: a snorkel mask with its tube, a bucket hat, a hibiscus clip
and a headscarf), `gen16.py` (the mall pack: eight head pieces for the Grug Mall's Minecraft character, `/mall/` on
`main`: a dino hood, a chicken hat, a traffic cone, a bear beanie, a gamer headset, devil horns, a flat snapback, a
sprout; `gen16.HATS` is the list the build uses). Add a hat as a function returning a `Hat` and append it to
`gen16.HATS` (or a newer `genN.py` that extends it), with its display name in `NAMES` in `build.py`.

## The Allumeria model (`allumeria.py`)

The body comes from the Allumeria character model reference: head 6^3, neck 4x1x3, torso 6x11x3, arms and legs
3x12x3, its own 64 x 64 layout, turned to face -Z like the classic model. Hats are fitted to its head automatically:
one pixel comes out of each side of the centre and two out of the height, and textures are resampled the same way
(nothing stretches). Turned pieces keep their size and move with their pivot. Where the automatic fit would make two
faces share a plane, or a piece belongs at this head's eyes, `OVERRIDE` sets the size by hand.

Every model's legs are pulled in and down by 0.02 of a pixel, so the leg tops never share a plane with the torso and
the legs never touch.

## For scripts: `window.Blockwear`

`set({...state})` (model, x2, hat, top, bottom, body, walk...), `hatFiles(format)` and `outfitFiles()` (the same files
the Download menu makes, as `{name, data}`), `shot(t, yaw, pitch, line, same)` (one frame at time t in ms from a set angle, as a
PNG data URL; the walk and animated hats follow t exactly; `line` is the outline width in px; `same` frames every hat
alike, with room for the biggest, so the head is in the same spot whatever the hat). Used to make the asset pack and
its pictures.

## The itch.io asset pack (`src/blockwear/itch/`)

Draft at https://polysw.itch.io/blockwear-blocky-hats (the settings, tags and words are in `itch/page.md`).
`pack.json` says what goes in it (outfits, the free tier, the hero, looks and cover picks; dummies in `snow`).
Serve the repo on port 8765, then from `src/blockwear/itch/` (puppeteer-core in its gitignored `node_modules`):

1. `node make.mjs OUT files` writes every hat (3 avatars x Blockbench/OBJ/glTF/FBX, 1x only: the packs have no HD
   versions since December 2026; the page keeps its own 2x) and outfit;
   `node make.mjs OUT frames` the picture frames (`FRAMES=hero,cover,hats,spin,looks,models,colours` picks which;
   `ONLY_HATS=a,b` remakes just those hats' files).
2. `python3 assemble.py OUT` writes `OUT/upload/`: the full and free zips, `blockwear-previewer.zip` (this page in
   `data-icons` mode: icons, no words), the GIFs (vibrant backgrounds, hats first, outfits only dress the dummies,
   itch takes images up to 3 MB in a description) and `blockwear-cover.gif` (six hats turning on still heads, a new six
   and new colours every 0.8 s, the loop two whole turns, the logo on white below).

More than one pack: a pack file lists its own `hats` (the zips, the pictures and the previewer's catalog take only
those), and can set `prefix` / `zip` / `folder` (file names), `sell_outfits: false` (hats-only zips; the outfits only
dress the dummies) and `grid_cols`. `PACK=pack-cute.json` before `make.mjs` and `assemble.py` builds the cute pack
(https://polysw.itch.io/blockwear-cute-blocky-hats, `itch/page-cute.md`), `PACK=pack-cool.json` the cool pack
(https://polysw.itch.io/blockwear-cool-blocky-hats, `itch/page-cool.md`); without it, `pack.json` (the first pack).
