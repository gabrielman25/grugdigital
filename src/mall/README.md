# Grug Pets (`/mall/`)

The Character Studio's front door and a very small pet simulator (December 2026, the owner's calls): the one Character
Studio card on `/toolbox/` opens it. One hand-written page, `mall/index.html`, in the brand kit v3 (`static/grug/grug.css`
+ `grug.js`). The owner's rule for it: **everything is in the one space**, for players with a very short attention span.
No reading, no tabs to find, every thing you can do is something you walk up to.

## What's in it

1. **Onboarding**: a card over the live world asks for a Roblox username or one of the example players (the Roblox to
   Minecraft converter's list: Grug Digital Roblox group members who opted in, shown by picture only), shows who that
   is, then Play. "Play as Grug" skips it (the Wardrobe's Grug look); two small pills open the other makers
   (`/character/`, `/character/?make=kenney`). A returning visitor goes straight in. `?user=<name>` looks a player up.
2. **The skin** is made by the converter's own engine, `/roblox-to-minecraft/convert/studio.js` (`window.GrugMinecraft`,
   `data-own-input data-plain` on `<html>`), on a hidden canvas, from `/api/roblox` (the player's classic shirt,
   T-shirt, pants and body colours). `teeLayers` is copied from the converter page: keep the two in step. The skin
   download is free (HD or Classic).
3. **Movement** is the R6 baseplate's, unchanged (`<script id="sim">`: WalkSpeed 16, JumpHeight 7.2, Gravity 196.2,
   240 Hz, the R6 collision body), with the Minecraft model at 6 skin pixels a stud (legs, body, head 2 / 2 / 1.33
   studs, like R6). On top, only looks: the R6 Animate poses a little livelier, squash and stretch on jumping and
   landing (a spring, stepped at 240 Hz so a slow frame can't blow it up), a lean into running, a bob, dust behind the
   feet, a puff on the jump, a ring of dust on a hard landing, and quiet synth blips (coins, jump, land, hatch).
   Off the island's edge (`fallenPartsHeight` -60) you're back at the start.
4. **The world is a 4-stud grid of textured blocks** (the owner's rule): `B4` (floors, walls, stands: every corner a
   multiple of 4) and `B1` (small things: whole studs). Nothing smaller than 1 stud, nothing on a half stud: ores and
   eggs are centred on grid lines with even widths. Parts meet face to face and never overlap. A part given a tile name
   (or `{ top, side, bottom }`) draws **one Minecraft texture tile per 4-stud cell**, from the Grug block sheet
   (`static/textures/blocks/`, see its README: "Pixel Perfection" by XSSheep, CC BY-SA 4.0, by way of the Blockbase
   engine). **Nearest-neighbour only, no mipmaps** (the owner's call: sharp pixels at any distance).
5. **The zones**, west to east: an empty start clearing; the **Meadow** (plains, 192 x 192); then three behind castle
   walls: the **Desert** (sand, sandstone ridges, cacti, dead bushes), **Frost Peak** (snow, an ice path, ice spikes,
   pines) and the **Badlands** (red sand, mesa cliffs in terracotta bands). Plain outdoor places, nothing fantastical
   (the owner's call: no sweets, no lava). Each wall (`GATES`, `castleWall`) is stone brick with battlements, two
   cobblestone towers with a wool banner in the zone's colour and a dark oak portcullis; pay (250 / 1,500 / 6,000) and
   it lifts into the wall, and stays up (`S.open`).
6. **What you break is ore and trees**, each kind worth its own amount (`KINDS_B`): coal, oak trees and iron in the
   Meadow; gold, redstone and lapis in the Desert; spruce trees, diamond and emerald in Frost Peak; gold, emerald and
   diamond blocks in the Badlands. Up to four pets follow you and go for the nearest one within 26 studs (or the one you
   click); its coins fly to you. Each zone has an **egg**: a smooth egg on a thin round pad, reachable from every side
   (Meadow 40, Desert 300, Frost 1,500, Badlands 6,000; odds in `EGGS`, power by rarity in `RAR`).
7. **The ways out are five animated billboards** along the path (Discord and Roblox behind you at the start, Grug shop
   and Gold at the clearing's way out, itch.io by the first gate). Each is a 12 x 7 screen in a 1-stud frame on two
   1-stud poles, turned 45 degrees (the one place the grid rule bends). The screens are canvases drawn about 24 times a
   second while you're near (`SCREENS`); their words shrink to fit. **Join** in the corner has the same four links.
8. **The clothing store** (`SHOP`, the Meadow's south-west, open to the sky so the camera stays free): a sign over the
   door, windows, a counter with a **shopkeeper** (a blocky figure in a blazer and cap who turns to you, waves and says
   "Welcome in!" when you walk in, or when you click him). Three sections, each with a round pad that opens Customize
   at that section (`PADS`): **Hats** (eight stands along the west wall: walk into one to wear it), **Shirts** and
   **Pants** (mannequins along the east wall wearing Wardrobe outfits: walk into one to put it on). Done walks you a
   few studs off the pad toward the middle aisle. The big **Customize avatar** button opens it from anywhere.
9. **Customize**: Hats, Shirts and Pants (the 39 Wardrobe outfits from `/agents/minecraft/skins/`, worn a piece at a
   time: the shirt from one, the pants from another; pictures in `mall/wardrobe/`, made by the snippet in its commit),
   then the Roblox player, skin colours, the download.
10. **Decorations and background**: Kenney's Platformer Kit (CC0, `mall/props/platformer/`), re-skinned at load by
   `pixelate()`: each face takes the block tile closest to its own colour (greens the grass block top, browns oak bark
   all the way down, greys stone, the rest wool), so everything is pixelated alike. A few trees, flowers and stones in
   the Meadow, sparse. Beyond the edges, a grass disc and a thick forest of the same trees in three rings, bigger
   further out, so you can't see through it (instances; only those near an edge cast shadows; keep the whole scene
   under about 300k triangles for phones).
11. **Pets**: Kenney's Cube Pets (CC0, `mall/pets/`), with their idle / walk / run / eat clips. A Dog on your first
   visit; the Pets button lists them.

Saved in this browser only: `localStorage 'grug.mall.v1'` (the look's clothing layers, tone, body colours, player,
recent players, worn hat and hair, coins, pets, which are out, the gates you've opened). No Pearls, no money: coins
are only for eggs and gates. Nothing about a visitor leaves the browser.

## Accessories (`mall/acc/`)

The blocky avatar's and Kenney's accessories are smooth and don't suit the Minecraft head, so this page has its own:

- **Blockwear's hats** (`src/blockwear/` on the `blockwear-mall-hats` branch and the branches before it): New (the
  mall pack, `gen16.py`), Party and Cute (both on itch.io), Cool, Fantasy, Summer, Hair.
- **The older voxel packs** on itch.io (Hats & Headgear, Kawaii Critter Hats, Winter Wonderland Hats, Y2K & Pastel Goth
  Headwear, Bows, Buns & Blooms): every head piece from each pack's public asset zoo. Hats & Headgear's textures are
  based on Pixel Perfection by XSSheep (CC BY-SA 4.0): Customize shows that credit under its pieces.

```
python3 src/mall/acc.py --hats <Blockwear's allumeria-skin-creator/hats.json> --vox <folder> [--fetch]
python3 -m http.server 8765 &   # then
python3 src/mall/thumbs.py      # the pictures, mall/acc/thumbs.webp, drawn by the page itself
```

`acc.py` writes `index.json` (groups, pieces, packs, picture cells), `bw.json` (the Blockwear pieces: their quads and
their texture in its own colours) and `vox/<id>.json` + `.png`. Re-run both after Blockwear gets new hats (add their
run of `hats.json` to `BW_GROUPS`; the stands show `standHats`) and retake
`static/grug/tools/grug-mall-roblox-avatar-to-minecraft-skin.webp` when the world's look changes.

Test after a change: the onboarding with a username and with an example, Play as Grug, walk, jump (the squash, the
dust), the pad (Customize opens, Done walks you off), a hat stand, a hat from each source in Customize, a skin colour,
the download, a pet breaking a pile, hatching both eggs, the Pets panel, the gate, a billboard's pill and a click on
one, and 390 px wide.
