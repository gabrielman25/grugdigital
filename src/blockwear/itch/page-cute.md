# The cute pack's itch.io page (https://polysw.itch.io/blockwear-cute-blocky-hats, edit: https://itch.io/game/edit/5504463)

Kept as a **draft** until the owner publishes it. Made like the Blockwear page (`page.md`), with the same tags, so the
packs show up together in search. Built from `pack-cute.json`:

```
PACK=pack-cute.json node make.mjs OUT files
PACK=pack-cute.json node make.mjs OUT frames          # FRAMES=hero,cover,looks,colours then FRAMES=spin,hats
PACK=pack-cute.json python3 assemble.py OUT
```

The ten hats (`gen9.py`) follow what sold best in the avatar shops' headwear in late 2026 (coquette bows, berets with
bows, lace bonnets, fawn and cat ears with bows, pink tiaras, polka-dot bow headbands, fluffy earmuffs, pink Santa hats,
flower crowns, strawberry hats). They are original designs: the trend, not anyone's item.

- Title: Blockwear: Cute Blocky Hats · URL slug: blockwear-cute-blocky-hats
- Game assets, HTML, Released, Paid, $2.99 minimum. AI disclosure: Yes (Graphics, Code)
- Short description: 10 cute hats, bows, ears and crowns fitted to a blocky 8x8 head.
- Tags: 3d, character-customization, dress-up, hats, low-poly, models, pixel-art, roblox, royalty-free, voxel
- Cover: upload/blockwear-cute-cover.gif (animated, 630 x 500)
- Files: blockwear-cute-previewer.zip (played in the browser, 960 x 600, mobile friendly, autostart, fullscreen button;
  only this pack's hats), blockwear-cute-hats-full.zip ("Blockwear Cute Hats: all 10 hats", paid),
  blockwear-cute-hats-free.zip ("Free sample: 2 hats", "This file is a demo": coquette bow and strawberry hat)
- 1x only (standard resolution: no 2x files, pictures or previewer toggle).
- Hats only: the outfits dress the dummies in the pictures and the previewer but are not in the zips (`sell_outfits`).
- Theme: background #ffffff, no background image
- Description, in order: the logo (240 wide), blockwear-cute-hats.gif, blockwear-cute-hero.gif,
  blockwear-cute-colours.gif and blockwear-cute-avatars.gif side by side (300 wide each), then:

```html
<p>Cute hats, bows, ears and crowns for a blocky 8x8 head. 10 hats: a coquette bow, a bow beret, a lace bonnet, fawn ears, a princess tiara, a polka-dot bow headband, fluffy earmuffs, a pink Santa hat, a flower crown and a strawberry hat.</p>
<p>2 hats free in the free download.</p>
<h2>What you get</h2>
<ul><li>OBJ, FBX, glTF and Blockbench models</li><li>Fits three blocky avatars: an 8x8 head, Roblox R6 (in studs) and Allumeria</li><li>Crisp blocky pixel textures, recolourable in the previewer</li><li>Try every hat on in the 3D previewer above</li></ul>
<p>Use them in your own games, free or paid. Please don’t resell the files.</p>
<p>More blocky headwear: <a href="https://polysw.itch.io/hats-headgear">Hats &amp; Headgear</a></p>
```
