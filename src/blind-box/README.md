# Blind Box Simulator (`/arcade/blind-box/`)

The game is built on the owner's **Grug Game Template** (`template.html`, kept exactly as he sent it: read the comment at
its top). Never edit `arcade/blind-box/index.html` by hand: change the files here and run

    python3 src/blind-box/build.py

| File | What it is |
| --- | --- |
| `data.js` | the series, the piece names, the odds and pity, every price, the island's layout (`BB`) |
| `play/*.js` | the game (`PLAY`), joined in name order: traits, boxes, the generator, finishes (`a-head`), sounds, meshes, drawing, and the game itself (`e-game`: shop screen, collection, opening, gallery, stall, Charm Rain, camera from above, zone buttons) |
| `map.js` | the town (inside the template's `MAP`): fountain square, gardens, Box Shop, Gallery, My Stall, Charm Rain, mountains |
| `bloom.js` | brand-kit colours as blocks (`bb_*` concrete, `sg_*` lit), on ids of ores the game never places |
| `game.html`, `game.css` | the interface: brand kit v3, dark theme (`/static/grug/grug.css` + `grug.js` are linked) |
| `icons.json` | the brand kit's icons the game uses (copied from the kit's own data) |

The build patches a few spots in the engine (customers' steps `PLAY.npc`, the close-up camera `PLAY.cam`, Esc opens
`PLAY.menu`, no name tags over the customers, `PEARL_PULLS` off) and stops if the template no longer has one of them.

Every piece is made live by `/agents/accessories/gen.js` (`GrugAccessories.piece`). Test handle in the console: `GrugBlindBox` (see `arcade/blind-box/README.md`).
