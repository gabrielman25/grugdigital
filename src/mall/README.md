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
4. **The world is a 4-stud grid** (the owner's rule): `B4` (floors, walls, stands: every corner a
   multiple of 4, and the texture draws one cell per 4 studs) and `B1` (small things: whole studs). Nothing smaller
   than 1 stud, nothing on a half stud: breakables and eggs are centred on grid lines and built with even widths so
   their cubes land on whole studs. Parts meet face to face and never overlap. Soft ground colours (`W`) with the
   brand's accents on the things you use. Two areas: **the Meadow** (where you start) and **Candy Land** behind a
   gate (250 coins).
5. **The ways out are five animated billboards**, spread out along the sand path (Discord and Roblox behind you at the
   start, Grug shop and Gold at the clearing's way out, itch.io by Candy Land's gate): Discord,
   the Roblox group, Grug shop (`/packs/`), Grug Gold (`/gold/`), itch.io. Each is a 12 x 7 screen in a 1-stud frame on
   two 1-stud poles, turned 45 degrees to face you as you walk east (the one place the grid rule bends, the owner's
   call). The screens are canvases drawn about 24 times a second while you're within 70 studs (`SCREENS`): a chat of
   pets that never stops, the group doing a wave, the game's own hats on two moving shelves, a gem with rays and falling
   coins, pets hopping past. Walk up to one (a pill with its verb; E on a keyboard) or click it. **Join** in the corner
   has the same four follow links.
6. **The fitting room** is the only walk-in place: a pink booth with three walls and a round pad. Step on
   the pad and Customize opens, the camera turns to face you and frames you beside the panel; Done (or Esc) walks you
   a few studs off the pad toward the start, so you can step back on. The big **Customize avatar** button does the
   same from anywhere. Eight **hat stands** in the booth show the newest hats on little heads: walk up to one and
   it's on you.
7. **Customize**: Hats first (every group as a chip, "Get the pack" for pieces from an itch.io pack), then the Roblox
   player, the skin colours (fixed squares, so they look the same in every browser), the download.
8. **The world is big and open** (the owner's call): you start in an empty clearing (96 x 96, only grass, flowers and
   rocks on the ground) looking east down a sand path, with two billboards behind you and two at the way out; then the
   Meadow (192 x 192: the egg, the fitting room, coins, the itch.io board by the gate), then Candy Land (128 x 128).
   Ground cover (grass, flowers, rocks, stones) is scattered as instances, off the path and away from things you use. Blocks are
   flat colour, with no lines between them. There are no hedge walls: the edges are rows of trees (lollipops in Candy
   Land) over walls you can't see (`edge()`, which the camera passes through). Beyond them is background only: a flat grass disc and
   a thick forest of Kenney's trees in three rings, each ring of bigger trees further apart, so the forest rises and
   you can't see through it (the owner had a polygon mountain range taken out). The trees are instances (about 1,000;
   only those within 14 studs of an edge cast shadows; keep it under about 300k triangles for phones). Decorations (`mall/props/`, CC0, `License.txt` beside each kit): Kenney's Platformer Kit in
   the Meadow (trees with a 2 x 2 trunk column, flowers, grass, mushrooms, stones, flags at the gate, arrows on the
   path) and its crates as Candy Land's breakables; the Food Kit as giant sweets in Candy Land (the cake has a
   collision box).
9. **Pets**: Kenney's Cube Pets (CC0, `mall/pets/`, `License.txt` beside them; `mall/pets/pics/` are the pack's own
   previews), with their idle / walk / run / eat clips. You get a Dog on your first visit. Up to four follow you; they
   go for the nearest coin pile, present, chest or crate within 26 studs (or the one you click), and its coins fly to
   you. Two eggs: the Meadow egg (40) and the Candy egg (300), each with its odds in `EGGS`; rarity sets a pet's power
   (`RAR`). The Pets button lists what you have; tap one to send it out or call it back.

Saved in this browser only: `localStorage 'grug.mall.v1'` (the look's clothing layers, tone, body colours, player,
recent players, worn hat and hair, coins, pets, which are out, Candy Land open). No Pearls, no money: coins are only
for eggs and the gate. Nothing about a visitor leaves the browser.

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
