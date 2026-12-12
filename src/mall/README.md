# Grug Mall (`/mall/`)

The Character Studio's front door (December 2026, the owner's call): the one Character Studio card on `/toolbox/`
opens it. One hand-written page, `mall/index.html`, in the brand kit v3 (`static/grug/grug.css` + `grug.js`).

1. **Onboarding**: a card over the live mall asks for a Roblox username or one of the example players (the Roblox to
   Minecraft converter's list: Grug Digital Roblox group members who opted in, shown by picture only), shows who that
   is, then Play. "Play as Grug" skips it (the Wardrobe's Grug look), and two small pills open the secondary makers
   (`/character/`, `/character/?make=kenney`). A returning visitor goes straight into the mall. `?user=<name>` looks a
   player up straight away.
2. **The skin** is made by the converter's own engine, `/roblox-to-minecraft/convert/studio.js` (`window.GrugMinecraft`,
   `data-own-input data-plain` on `<html>`), on a hidden canvas: `/api/roblox` (the converter's function) gives the
   player's classic shirt, T-shirt, pants and body colours; the shirt and pants go through `MC.convertRoblox`, the
   T-shirt through `teeLayers` (copied from the converter page: keep the two in step). Downloads are free (HD or
   Classic).
3. **The mall**: the R6 baseplate's movement and character physics, unchanged (`<script id="sim">`: WalkSpeed 16,
   JumpHeight 7.2, Gravity 196.2, 240 Hz, the R6 collision body), with the Minecraft model in place of R6 (6 skin
   pixels a stud, so its legs, body and head match R6's 2 / 2 / 1.33 studs) and the classic R6 Animate poses. The one
   addition to the physics is the trampoline (`bounce` on a part). Roblox's camera: orbit (drag), zoom (wheel, all the
   way in is first person), Shift for shift lock; on touch a stick where the left thumb lands, a jump button, and drag
   on the right to turn.
4. **The world** is built with `B(x0, y0, z0, x1, y1, z1, colour)`: whole studs only (it throws off the grid), parts
   meet face to face and never overlap. Soft neutrals (`N`) with the brand's accents on the shops (the owner found
   white too bright). The entrance hall is kept empty on purpose (the owner found the first version too busy).
5. **The ways out are the shops**: Fitting room (opens Look), Discord, Grug shop (`/packs/`), Gold (`/gold/`), the
   Roblox group, itch.io. Walking in shows one pill with the shop's verb (E on a keyboard). The **Join** button has the
   same four follow links. `ROBLOX_GROUP` at the top of the page's script is a search for the group on Roblox until
   the owner gives the group's own link.
6. **Low-stakes play**: twelve coins, an obby on the west side (a clock from the lime start pad to the trophy; falling
   to the floor just ends the run; the best time is kept), trampolines and a pillar stair on the east side.
7. **Look**: the camera turns to face you and frames you beside the panel (the mall is the preview). Skin: download,
   HD / Classic, another Roblox player, skin tones, the full converter and the other makers. **Accessories**: blocky
   pieces for the 8 x 8 head (below), one hat and one hairdo at once, with "Get the pack" to the piece's itch.io page.

Saved in this browser only: `localStorage 'grug.mall.v1'` (the look's clothing layers, tone, body colours, player,
recent players, worn accessories, the best obby time). Nothing about a visitor leaves the browser.

## Accessories (`mall/acc/`)

The blocky avatar's and Kenney's accessories are smooth and don't suit the Minecraft head, so this tab has its own:

- **Blockwear's hats** (`src/blockwear/` on the `blockwear-mall-hats` branch and the branches before it): New (the mall
  pack, `gen16.py`), Party and Cute (both on itch.io), Cool, Fantasy, Summer, Hair.
- **The older voxel packs** on itch.io (Hats & Headgear, Kawaii Critter Hats, Winter Wonderland Hats, Y2K & Pastel Goth
  Headwear, Bows, Buns & Blooms): every head piece from each pack's public asset zoo. Hats & Headgear's textures are
  based on Pixel Perfection by XSSheep (CC BY-SA 4.0): the tab shows that credit under its pieces.

```
python3 src/mall/acc.py --hats <Blockwear's allumeria-skin-creator/hats.json> --vox <folder> [--fetch]
python3 -m http.server 8765 &   # then
python3 src/mall/thumbs.py      # the tab's pictures, mall/acc/thumbs.webp, drawn by the page itself
```

`acc.py` writes `index.json` (groups, pieces, packs, picture cells), `bw.json` (the Blockwear pieces: their quads and
their texture in its own colours) and `vox/<id>.json` + `.png`. Re-run both after Blockwear gets new hats (add their
run of `hats.json` to `BW_GROUPS`) and retake `static/grug/tools/grug-mall-roblox-avatar-to-minecraft-skin.webp` when
the mall's look changes.

Test after a change: the onboarding with a username and with an example, Play as Grug, walk, jump, a trampoline, the
obby clock, a shop's pill, Look on both tabs (wear a Blockwear piece, an animated one, a voxel one and a hairdo), a skin
download, and 390 px wide.
