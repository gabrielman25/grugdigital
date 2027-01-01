# The Voxel Pet Maker (`/voxel-pet-maker/`)

One pet step by step, or a pack of up to 50. 123 animals, 10 moves with 21 other versions, and files for Roblox Studio (`.rbxmx`), GLB, FBX and OBJ. Everything is made in the visitor's browser.

- `app.js` the page, `stage.js` the 3D view, `files.js` the four kinds of files, `gen/` the animals, their limbs and their moves.
- `/voxel-pet-maker/`: `index.html`, `page.css`, `pets-300.json` (the ready pets; `"free":1` marks the ten free ones), `PetMoves.txt` and `PetAnimate.txt` (the scripts inside the Roblox file), `ben.json` and its pictures (the R6 character for size).
- The Roblox parts come from the site's own converter, `asset-studio/voxel/roblox.js`, read at build time.

After a change here: `npm install --no-save esbuild && node src/voxel-pets/build.mjs && python3 src/brand/stamp.py`.

**Who may save what** is the Asset Studio's way with its cats: ten ready pets are free for non-commercial use, in any size and with any moves. Every other pet and every pack comes with the $40 commercial license, checked by `static/grug/catalog-license.mjs` as it is. To make every pet free, set `ALL_FREE` in `app.js` to `true` and build.

It has a line in the store but no store page of its own, so a download never asks anyone to install an app. Nobody has tried the files in Roblox Studio, Unity or Unreal yet: don't claim it.
