# The 3D shirt maker and the 3D pants maker

`/roblox-3d-shirt-maker/` and `/roblox-3d-pants-maker/` (December 31, 2026, the owner's call: "separate generators" for people "looking for something more
specific"). One is only 3D shirts, the other only 3D pants. They share every file.

| File | What it is |
| --- | --- |
| `page.html`, `build.py` | the one page both are written from, and their words. Never edit the two `index.html` by hand |
| `static/wear/wear.js`, `wear.css` | the page: choices, camera, prints, undo, what is kept in the browser |
| `static/wear/engine.js` | the work: asks the painter for a texture, dresses a body, takes pictures, writes the files |
| `static/wear/facts.json` | what each control really changes on each garment, the order of the ideas, the prints on offer |
| `static/wear/bodies/` | the six people, from the Avatar Maker's studio: `bodies.mjs` |
| `static/wear/pics/` | baked thumbnails: `bake.mjs` |

**Nothing about clothes is copied.** Garment meshes, painter, prints, ready designs and the random looks are the Avatar Maker's (`avatar-maker/engines/`), read from
there when the page runs. A new garment or a better painter there reaches these pages; then bake the thumbnails again and give a new garment its line in `facts.json`.
The Avatar Maker itself doesn't know about these pages.

Two things are done to what comes from there, both in `engine.js` with a comment: the painter lets wrinkles, rips and side stripes through, and on tops the lining is
moved in a little, because it showed as dark patches under the arms.

- **No KimiLAND** in either page (the owner's rule).
- **HD and PS1** are two looks of the same garment. Files follow the look that is on.
- **The .zip**: `R6/` rigid pieces, one for each limb, and a script that welds them to an R6 character; `R15/` one mesh on the fifteen R15 bones; `Textures/`.
  There are no cages, so it is not Marketplace layered clothing: never say it is. Nobody had tried the script in Roblox Studio when this was written.

After a change: `python3 src/roblox/wear-maker/build.py && python3 src/brand/stamp.py`, then the check in docs/MOBILE.md.
