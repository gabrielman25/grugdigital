# The cool pack's itch.io page (https://polysw.itch.io/blockwear-cool-blocky-hats, edit: https://itch.io/game/edit/5504659)

Kept as a **draft** until the owner publishes it. Made like the Blockwear page (`page.md`), with the same tags, so the
packs show up together in search. Built from `pack-cool.json`:

```
PACK=pack-cool.json node make.mjs OUT files
PACK=pack-cool.json node make.mjs OUT frames          # FRAMES=hero,cover,looks,colours then FRAMES=spin,hats
PACK=pack-cool.json python3 assemble.py OUT
```

The ten hats (`gen10.py`) follow what sold best in the avatar shops' masculine headwear in late 2026 (horns, spiky
headphones, hoods, ushankas, shades pushed up, black captain hats, knit beanies, caps, helmets). They are original
designs: the trend, not anyone's item.

- Title: Blockwear: Cool Blocky Hats · URL slug: blockwear-cool-blocky-hats
- Game assets, HTML, Released, Paid, $2.99 minimum. AI disclosure: Yes (Graphics, Code)
- Short description: 10 cool caps, horns, hoods and helmets fitted to a blocky 8x8 head.
- Tags: 3d, character-customization, dress-up, hats, low-poly, models, pixel-art, roblox, royalty-free, voxel
- Cover: upload/blockwear-cool-cover.gif (animated, 630 x 500)
- Files: blockwear-cool-previewer.zip (played in the browser, 960 x 600, mobile friendly, autostart, fullscreen button;
  only this pack's hats), blockwear-cool-hats-full.zip ("Blockwear Cool Hats: all 10 hats", paid),
  blockwear-cool-hats-free.zip ("Free sample: 2 hats", "This file is a demo": backwards cap and knit beanie)
- 1x only (standard resolution: no 2x files, pictures or previewer toggle).
- Hats only: the outfits dress the dummies in the pictures and the previewer but are not in the zips (`sell_outfits`).
- Theme: background #ffffff, no background image
- Description, in order: the logo (240 wide), blockwear-cool-hats.gif, blockwear-cool-hero.gif,
  blockwear-cool-colours.gif and blockwear-cool-avatars.gif side by side (300 wide each), then:

```html
<p>Caps, horns, hoods and helmets for a blocky 8x8 head. 10 hats: a backwards cap, a knit beanie, a trapper ushanka, iron horns, spiky headphones, shades pushed up, a captain hat, a wanderer hood, a space helmet and a tactical helmet.</p>
<p>2 hats free in the free download.</p>
<h2>What you get</h2>
<ul><li>OBJ, FBX, glTF and Blockbench models</li><li>Fits three blocky avatars: an 8x8 head, Roblox R6 (in studs) and Allumeria</li><li>Crisp blocky pixel textures, recolourable in the previewer</li><li>Try every hat on in the 3D previewer above</li></ul>
<p>Use them in your own games, free or paid. Please don’t resell the files.</p>
<p>More blocky headwear: <a href="https://polysw.itch.io/hats-headgear">Hats &amp; Headgear</a></p>
```
