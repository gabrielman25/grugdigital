# The landscape behind the skin converter (`/skins/`)

The character on `/skins/` stands in a generated landscape, and the same one stays through skin, pet, sword, shield and finish. A drag turns the character and the
land together. It took the place of the fog shader (the owner's call, December 24, 2026).

`node build.mjs` writes `skins/terrain/land.js` and `skins/terrain/worker.js` (it uses the esbuild of `../tool-maker`). Never edit those two by hand.

## What makes it

- **The land is made in the visitor's browser**, a new one each time: `worlds.js` has nine places (valley, autumn, mesas, cliffs, peaks, forest, lava, moonwood, crystals), and
  `vary()` rolls the hills, mountains, water, path and trees of one. `make.js` (in `worker.js`, off the page) turns that into ground, plants and pictures in about a second.
- **The asset studio's own terrain generator runs live** (`fresh.js` opens `/asset-studio/gens/terrain.js` as it is, in its own worker): from the second land on, the ground
  and the rocks are newly generated. It takes about ten quiet seconds, so the next land is made ahead of time. If it can't run, the kit's pieces are used.
- **`skins/terrain/kits/*.kit` and `skies/`** are the trees, plants, first rocks and skies, copied from `asset-studio/characters/land/`. A visit loads one kit (0.4 to 0.9 MB) and one sky.
- The landscapes and their light come from `/asset-studio/characters/`; `layout.js` adds the clearing the character stands in: 13.5 m with nothing high in it, so the camera never ends up in a tree.

## How the page uses it

- `skins/index.html` picks the land in a small script in the head (`window.GRUG_LAND`) and shows the place's sky and ground as plain colors at once. `land.js` comes after the page
  has loaded, and the land fades in. **`?land=valley`** shows a place, `?land=valley-12` one roll of it. The land is kept for the visit (`sessionStorage 'grug.land.v1'`).
- **`land.js`** draws it on one canvas behind everything (`#land`): `window.GrugLand`. **`stand.js`** tells it where to look from: `GrugSkin.view` on the skin's screens and the maker's
  camera (`V.look`) in the other parts, and flies the character between the two. Their pictures are see-through and the land follows their camera, so everything stands on the ground.
- **"New land"** (`#roll`) makes another one, on the skin's screens; on a phone it is the mountain button on the first screen.
- **Speed**: a slow device gets a smaller picture and no wind (`lag()`), no more than two pictures are ever waiting on the graphics card, and nothing is drawn while nothing moves.
- **No land** (plain sky and ground colors instead): no WebGL 2, a data saver, or a lost graphics card. People who ask for less motion get no wind and no flights.
- Nothing may flash: lands cross-fade in a second.

Pack Shack's own pages don't use any of this.
