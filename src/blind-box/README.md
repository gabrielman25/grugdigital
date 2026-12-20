# Blind Box Simulator (`/arcade/blind-box/`)

The game is built on the owner's **Grug Game Template** (`template.html`, kept exactly as he sent it: read the comment at
its top). Never edit `arcade/blind-box/index.html` by hand: change the files here and run

    python3 src/blind-box/build.py

`BB_ZONES=00,03` builds with only those towns; `BB_OUT=<path>` writes a test copy somewhere else.

| File | What it is |
| --- | --- |
| `data.js` | the traits and their odds, box tiers, upgrades, prices, the ten towns (`TOWNS`, and `TOWN`: the one this page builds), the square's layout (`BB`) |
| `play/*.js` | the game (`PLAY`), joined in name order: traits, boxes, the generator, finishes (`a-head`), sounds, meshes, drawing, and the game itself (`e-game`: roll and open, keep and sell, shelves and customers, people and what they wear, items, upgrades, towns, the camera) |
| `map.js` | shared map pieces (inside the template's `MAP`): helpers, your shop front (`bbShop`), the rules every town keeps, and `bbWorld()` which builds the town in `BB.TOWN` |
| `zones/NN-id.js` | one town each (`BB_ZONES[id] = function () { … }`), joined in name order after `map.js` |
| `bloom.js` | brand-kit colours as blocks (`bb_*` concrete, `sg_*` lit), on ids of ores the game never places |
| `game.html`, `game.css` | the interface: brand kit v3, dark theme (`/static/grug/grug.css` + `grug.js` are linked) |
| `postcards.py` | shoots the towns' pictures for the Towns screen (`arcade/blind-box/towns/`) |
| `icons.json` | the brand kit's icons the game uses (copied from the kit's own data) |

The build patches a few spots in the engine (customers' steps `PLAY.npc`, the close-up camera `PLAY.cam`, Esc opens
`PLAY.menu`, no name tags (PLAY draws its own), townsfolk names and no template accessories, no shift lock, the town's sky,
`PEARL_PULLS` off) and stops if the template no longer has one of them.

Every piece is made live by `/agents/accessories/gen.js` (`GrugAccessories.piece`). Test handle in the console: `GrugBlindBox` (see `arcade/blind-box/README.md`).
