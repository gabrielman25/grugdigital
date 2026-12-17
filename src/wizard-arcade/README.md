# Wizard Arcade (`/arcade/wizard-arcade/`)

`wizard-arcade.html` here is the source: one file, the owner's game, with two shops added. The comment at its top says how
it is laid out. After a change run `python3 src/wizard-arcade/build.py`, which writes `arcade/wizard-arcade/index.html` and
`pak-<hash>.bin` (its pictures and models).

## The shops

- `WORLD.SHOP` (the "world" script) says where they are: the barbershop (x 8 to 22, z 50 to 62, with a mirrored room behind
  the mirror) and the fashion studio (x -23 to -9, z 50 to 62). `shops()` builds the walls.
- The "shops" script has what is in them (`PROPS`), the cameras, and everything that shows the world without you playing.
- Grug Sketch runs inside them: `/sketch/?in` opens in a see-through frame over the game's picture. On every frame Sketch
  calls `HOST.view(room, camera, projection)` and the game draws the same view at once, so Sketch's own cutscenes play in the
  real room. `SK` is the scale: 1.8 blocks to Sketch's 5.25 studs. If a room moves, change `SHOP.<room>.o` with it.
- While `SHOPS.on` the game doesn't take the mouse and it is always midday (the lamps change colours at night).

## Ways in

| Address | What |
| --- | --- |
| `/arcade/wizard-arcade/` | the game |
| `?stage` | behind `/skins/` (`skins/world.js`, `window.GrugWorld`) |
| `?ugc` | behind `/ugc/` (`#hair`, `#accessories`, `#stuff`) |

The Discord pill (`discord()` in the "shops" script) stays at the top left in the hub and in every game (the owner's call). It shows
the same count as the converter's, and a click on it inside `/skins/` is counted in that page's visit note (`W.page.discord` in `skins/world.js`).
