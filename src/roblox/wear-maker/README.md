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
| `static/wear/pics/` | baked thumbnails of the painted garments: `bake.mjs` |
| `static/wear/make.js`, `cloth.js`, `recipes.js`, `ugc.js`, `cage.js` | clothes from parts and the Roblox file, below |

**The painted garments are not copied.** Their meshes, painter, prints, ready designs and the random looks are the Avatar Maker's (`avatar-maker/engines/`), read from
there when the page runs. A new garment or a better painter there reaches these pages; then bake the thumbnails again and give a new garment its line in `facts.json`.
The Avatar Maker itself doesn't know about these pages.

Three things are done to what comes from there, all in `engine.js` with a comment: the painter lets wrinkles, rips and side stripes through, and on tops the lining is
moved in a little, because it showed as dark patches under the arms;
and the normal maps are read with up as green, which is how they are painted.

- **No KimiLAND** in either page (the owner's rule).
- **HD and PS1** are two looks of the same garment. Files follow the look that is on.
- **The R6 .zip**: `R6/` rigid pieces, one for each limb, and a script that welds them to an R6 character; `R15/` one mesh on the fifteen R15 bones; `Textures/`.
  Nobody had tried the script in Roblox Studio when this was written.

## Clothes from parts

`static/wear/recipes.js` lists the starting shapes (`SHAPES`), the parts (`PARTS`), the cloths (`CLOTH`) and what Shuffle may swap. A design is `{ name: 'Made', p }`
with its parts in `p.make`; a painted garment turns into its `TWIN` the first time a part is picked. A new shape is one line.

| File | What it does |
| --- | --- |
| `make.js` | cuts a recipe into one closed mesh on the square avatar: grids of cloth with their lining, R15 weights, a texture map. It cuts coarser until the design is under 3,960 triangles |
| `cloth.js` | paints that mesh: color, normal map (up is green, as glTF wants), roughness and metal, from where each point is on the cloth |
| `cloth-worker.js` | runs both, and the fit below, away from the page |

A new part needs its shape in `make.js`, its paint in `cloth.js` and its line in `PARTS`. Then try many mixes: closed, no edge with more than two faces, under the limit.

## The Roblox UGC file

`ugc.js` carries a garment from the square avatar onto Roblox's Classic mannequin, pushes it off the skin, moves the outer cage out until the cloth fits between the two
cages, checks it against Roblox's published limits (`check`) and writes a `.glb`: the mesh, `<Name>_InnerCage`, `<Name>_OuterCage` and the R15 joints. The inner cage is
Roblox's, point for point.

**Nothing of Roblox's is here.** Their terms (November 1, 2026) keep their content for use on Roblox unless they say otherwise, and the page with the files gives no other
licence. So the visitor gets the Classic mannequin from create.roblox.com/docs/avatar/resources and drops it in once; `cage.js` reads it in the browser and keeps it there
(IndexedDB `grug-wear`). `.gitignore` keeps such files out. If Roblox ever says yes in writing, the step can go.

Not known yet, because nobody has tried it: whether Studio's importer and Accessory Fitting Tool take the file, and how it sits on other bodies. Say so on the page
until someone has. Armor has no accessory type of its own: tops go in as Jacket, legs as Pants, dresses and skirts as Dress Skirt.

## How it stays quick (December 31, 2026)

The owner's test found clicks that did nothing for minutes. A thumbnail's job reached the worker while its files were still loading, was lost, and everything behind it waited
90 seconds for the answer. So:

- **A worker sets `onmessage` before it waits for anything.** A worker that doesn't answer or misses a file is replaced and asked again.
- **What the visitor pressed has its own worker** (`front` in `engine.js`). Thumbnails and the sharp picture go to other ones, and no thumbnail begins while a click is being made (`hurry`).
- **The page opens on a garment made from parts** (`first` in `facts.json`), which needs no graphics programs. The painter of the older garments comes up afterwards and builds
  only the three programs it needs.
- **The start shapes' pictures are baked** (`pics/*-made.webp`): bake them again (`node bake.mjs shirt-made pants-made`) after a change to a shape, its paint or its place in the list.
- **Nothing can be pressed before it works** (the owner's rule): `body.starting` and `inert` until the garment stands there, then each tile stays a grey box with a ring and
  `disabled` until its picture is drawn. A press that takes a moment shows the ring on the tile and on the stage.

The six people have no faces (the owner's call): `bodies.mjs` leaves the drawing out.

After a change: `python3 src/roblox/wear-maker/build.py && python3 src/brand/stamp.py`, then the check in docs/MOBILE.md.
