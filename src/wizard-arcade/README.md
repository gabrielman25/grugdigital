# Wizard Arcade (`/arcade/wizard-arcade/`)

`wizard-arcade.html` here is the source: one file, the owner's game, with two shops added. The comment at its top says how
it is laid out. After a change run `python3 src/wizard-arcade/build.py`, which writes `arcade/wizard-arcade/index.html` and
`pak-<hash>.bin` (its pictures and models).

**The pak is made from the site's own files** (one source, December 2026). The kept file carries no pak: `pak.json`
lists the 487 names the game asks for, and the build reads each from where the site keeps it (`/character/wardrobe/`,
`/character/looks/` packed as lossless WebP, `/character/kenney/`, `/agents/minecraft/skins/`, `/skins/tex/` and a short
list made from `skins/data.js`, and the lobby template's `roblox-to-minecraft/convert/play/` skies, pets, hats and baked
accessories with a short list made from `play/acc/index.json`). Only your avatar is the game's own:
`arcade/wizard-arcade/assets/` (`you.json`, `you.bin`, `you-skin.png`, `you-face.png`, `npc-face.png`). So an asset is
changed once, on the site, and the next build carries it. `--single OUT.html` writes the one file that plays by
double-clicking (the same file the owner sent). A new version from the owner that still has its pak is taken in by the
build: entries that match the site are dropped, its avatar files go to `assets/`, and anything that differs from the
site stops the build with its name (put it on the site first).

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

## The character editor in the hub (EDITOR, in the "shops" script)

Edit on `/skins/` and **Customize** in the hub's top bar open `/roblox-to-minecraft/convert/?in` (that editor's panel alone: look for `GRUG_IN` in its
page) in a frame over part of the window. You are dressed live, wherever you stand, and can walk about. Only in the hub: `edit()` says no in a
game. The panel sends what it would tell its own stage (`grug-avatar`, `grug-head`, `grug-skin`...). Back on `/skins/`, the page takes the changed
Minecraft skin (`GrugWorld.edited()`, `redress()` in `skins/world.js`); a Blocky or Kenney body stays in the game.

## The billboards (ADS)

Ten boards for the itch.io packs. Each shows a pack for 8 seconds, in an order of its own, never two the same at once. Live titles and prices
(`/api/itch-assets`); the covers are our own copies, made by `python3 src/itch/covers.py` (**run it after a new pack goes up**, or the pack isn't
shown). Boards stand on grass or in flowerbeds, never on a path. Clicks are counted in the visit note (`adHits`) when the game is behind `/skins/`.

## The opening on /skins/

`GrugWorld.arrive()`: 1.7 seconds from the sky to your character with no page on the screen, once a visit (`intro` in `skins/index.html`'s head and
`skins/world.js`). `static/skins-intro.webp` is a still of its first frame, shown blurred while the game loads. After 8 seconds, or a tap, the page shows anyway.
