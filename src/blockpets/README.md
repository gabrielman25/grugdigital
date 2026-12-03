# Blocky Pets (`/blocky-pets/`)

Animated pets made the way the Blockwear hats are made (`src/blockwear/README.md`, the blocky-hats skill), for a
blocky avatar with an 8 x 8 head: cubes and planes on the pixel grid, one texel per pixel, one Lospec palette (AAP-64),
flat colour with a one-texel lighter top edge, a solid one-texel outline on cut planes, and Blockwear's black outline
round every model in the previewer and the pictures. Made as the counterpart to Pet Pals (https://polysw.itch.io/pet-pals,
voxel animals with Pixel Perfection textures): none of the animals is in Pet Pals.

The page is **not linked from anywhere** and is `noindex`: it exists to be the itch.io previewer and the owner's preview.

```
python3 src/blockpets/build.py        # pets.json, index.html, export.js in blocky-pets/
```

| File | What it is |
| --- | --- |
| `pets.py` | The pets. A pet is parts (body, head, legs, tail, ears, wings) with pivots and parents; each part has cubes and planes and its walk and idle channels. The build stops on a half-pixel cube, a turn that isn't a multiple of 22.5 degrees, or two faces sharing a plane (z-fighting), rotated pieces included. |
| `build.py` | Writes `blocky-pets/`: `pets.json`, the page (`page/index.src.html` with Blockwear's outline renderer copied in from `/allumeria-skin-creator/index.html`) and `export.js` (Blockwear's exporters plus `page/rig-export.js`). |
| `page/rig-export.js` | Rigged, animated glTF (`glbRig`) and FBX 7.4 (`fbxRig`): one mesh node per part at its pivot, the clips as glTF animations / FBX animation stacks. |
| `itch/` | The itch.io pack: `make.mjs` (files and picture frames, headless), `assemble.py` (zips, GIFs, cover, the previewer zip), `verify.mjs` (glTF validator and assimp on every file), `look.mjs` + `sheet.py` (a contact sheet of every pet to look at). |

## The rules (on top of the hats' rules)

- **Joints never share a plane.** A leg is flush under the body with its top face left off (`off=['up']`); a head, snout or
  tail overlaps its part by a pixel and is a different width or height, so no two faces are coplanar.
- **Eyes** (the owner's rule, December 2026): small eyes are one black pixel. Wider eyes (2 x 2) are black with one shine
  texel in the same corner of both eyes, the top right as you look at the pet, in a soft white (AAP-64 `dae0ea`, not pure
  white). `eyes()` in `pets.py` does both.
- **No little painted icons**; say what the animal is with its shape, two or three colour blocks and the eyes.
- **Standard resolution only**, like the hats.

## Animation

Two looping clips: walk (1 s) and idle (2 s). A channel is `(kind, amplitude, phase, cycles)`: `rx` / `ry` / `rz` in degrees,
`ty` in pixels, `hop` (a rise that only goes up); value = amp * sin(2 pi (cycles * t / T + phase)). A part turns Z * Y * X
(x first) about its pivot. The page draws the channels live; the downloads sample them at 24 frames a second.

## Downloads (the page's Download menu, and the pack)

- `.glb`: a node per part, walk and idle as animations (checked with the Khronos glTF validator).
- `.fbx`: a mesh model per part, walk and idle as animation stacks, 1 unit = 1 m (UnitScaleFactor 100), 24 fps
  (checked with assimp, which reads both clips).
- `.bbmodel`: Blockbench Generic Model, a group per part at its pivot, both clips as keyframes (Blockbench turns bones by
  -x, -y, +z, so x and y are negated there).
- OBJ: standing still, in metres and in Roblox studs (16 px = 3 studs: an 8 x 8 head is 1.5 studs, like Blockwear's Roblox body).

## For scripts: `window.BlockyPets`

`pets()`, `slotIds(id)`, `set({pet, anim, cols, tab})`, `petFiles(fmt, units, id)` (`glb`, `fbx`, `bbmodel`, `obj`, `png`;
units `m` or `studs`), `shot(t, yaw, pitch, line, same)` (one frame at t ms as a PNG; `same` true frames this pet with room to
turn, `'all'` frames every pet alike).

## The itch.io pack (`itch/`)

Draft at https://polysw.itch.io/blocky-pets (settings and words in `itch/page.md`). Serve the repo on port 8765, then from
`src/blockpets/itch/` (`npm i puppeteer-core assimpjs gltf-validator` once; `node_modules` is gitignored):

```
node make.mjs OUT files          # every pet: glb, fbx, bbmodel, obj (m and studs), png
node verify.mjs OUT/files        # must print "all files check out"
node make.mjs OUT frames         # FRAMES=grid,hero,colours,cover picks which
python3 assemble.py OUT          # OUT/upload/: zips, previewer zip, GIFs, cover
```

## The packs

Every pet lives in `pets.py` and on `/blocky-pets/`; a pack file in `itch/` picks its own (`pets`) and names its uploads
(`prefix`). `PACK=pack-<slug>.json` before `make.mjs` and `assemble.py` builds that pack; without it, `pack.json`.

| Pack | File | Pets | Draft |
| --- | --- | --- | --- |
| Blocky Pets | `pack.json` | 20 (pug to unicorn) | https://polysw.itch.io/blocky-pets (`page.md`) |
| Blocky Cats | `pack-cats.json` | 16 felines (`FELINES`, made with `feline()`) | https://polysw.itch.io/blocky-cats (`page-cats.md`) |

`feline()` builds a cat from a few numbers (leg height, body and head sizes, ear style `point` / `tuft` / `big` (tilted out)
/ `round` / `fold` / `side`, tail style `up` / `bushy` / `bob` / `long` / `thick`, muzzle size) plus marks; `spots()` and
`ring()` paint regular spots and tail rings. Keep a head a different width from its body.
