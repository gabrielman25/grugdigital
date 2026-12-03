# Blocky Props (`/blocky-props/`)

Medieval fantasy level props made the way the Blockwear hats and Blocky Pets are made (`src/blockwear/README.md`,
`src/blockpets/README.md`, the blocky-hats skill): cubes and planes on the pixel grid, one texel per pixel, one Lospec
palette (AAP-64, like the pets), flat colour with a one-texel lighter top edge, a solid outline on cut planes, glowing
(unlit) flames, crystals and brew, and Blockwear's black outline in the previewer. Sized for a blocky avatar with an 8 x 8
head: 16 px = 1 block = 1 m.

The page is **not linked from anywhere** and is `noindex`, like `/blocky-pets/`.

```
python3 src/blockprops/build.py       # props.json, index.html, export.js in blocky-props/
```

| File | What it is |
| --- | --- |
| `props.py` | The props, on the pets' engine (`pets.Pet`: parts with pivots and parents, cubes and planes, the same checks: whole pixels, 22.5 degree turns, no z-fighting). |
| `build.py` | Writes `blocky-props/`: the props, the Blocky Pets page (`src/blockpets/page/index.src.html`) with its words changed for props, and the pets' exporters. |

## Animation

Two looping clips of 2 s: **use** (the chest opens, the bucket drops down the well, the fire flares, the cauldron boils)
and **idle** (flames flicker, the banner and lantern sway, the crystal shard floats). The page's "walk" is renamed "use".
Besides the pets' channel kinds, `hrx` / `hry` / `hrz` turn one way only (amp * |sin|), as `hop` rises: a lid that opens
and shuts without sinking into the chest. Every prop has at least one channel, so the glTF and FBX files always carry
both clips.

## Joints

Parts that touch leave the touching face off: a flame's bottom (`off=['down']`) on the logs or the bowl, the lantern's hook
top (`off=['up']`) under the arm, the well's rope top inside the roof, the anvil's foot on the stump.

## Checked

Every prop's glTF passes the Khronos validator with both clips, every FBX reads in assimp with both clips, and the
Blockbench files carry both animations (`window.BlockyPets.petFiles(fmt, units, id)` gives the files, as on the pets page).
