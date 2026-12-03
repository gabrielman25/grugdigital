# The cats pack's itch.io page (https://polysw.itch.io/blocky-cats, edit: https://itch.io/game/edit/5506181)

Kept as a **draft** until the owner publishes it. Made like the Blocky Pets page (`page.md`). Built from `pack-cats.json`:

```
PACK=pack-cats.json node make.mjs OUT files && node verify.mjs OUT/files
PACK=pack-cats.json node make.mjs OUT frames
PACK=pack-cats.json python3 assemble.py OUT
```

The 16 felines (`FELINES` in `pets.py`, all from `feline()`) are new next to Pet Pals (black cat, Siamese, calico, tabby,
tiger cub) and the first Blocky Pets pack (ginger and tuxedo cats).

- Title: Blocky Cats: Kittens & Wild Cats · URL slug: blocky-cats
- Game assets, HTML, Released, Paid, $3.99 minimum. AI disclosure: Yes (Graphics, Code)
- Short description: 16 animated house cats and wild cats for a blocky 8x8 head, with walk and idle animations.
- Tags: 3d, animated, cats, cute, low-poly, models, pixel-art, roblox, royalty-free, voxel
- Cover: upload/blocky-cats-cover.gif (animated, 630 x 500)
- Files: blocky-cats-previewer.zip (played in the browser, 960 x 600, mobile friendly, autostart, fullscreen button; only
  this pack's cats), blocky-cats-full.zip ("Blocky Cats: all 16 cats", graphical assets, paid), blocky-cats-free.zip
  ("Free sample: 4 cats", "This file is a demo": Persian, tortoiseshell, lion cub, sand cat)
- Theme: background #ffffff, no background image
- Description, in order: the logo (240 wide), blocky-cats.gif (508), blocky-cats-hero.gif (640), blocky-cats-colours.gif
  (300), then:

```html
<p>Animated house cats and wild cats for a blocky 8x8-head avatar. 16 cats: a Persian, a Maine Coon, a Sphynx, a Russian Blue, a Bengal, a Scottish Fold, a Ragdoll, a tortoiseshell, a Pallas's cat, a lucky cat that waves, a lion cub, a snow leopard cub, a cheetah cub, a lynx, a serval and a sand cat.</p>
<p>4 cats free in the free download.</p>
<h2>What you get</h2>
<ul><li>Animated glTF, FBX and Blockbench models: walk and idle</li><li>OBJ in metres and Roblox studs</li><li>Crisp blocky pixel textures, one texel per pixel, recolourable in the previewer</li><li>Import guide for Roblox, Blender, Unity and Godot</li><li>Try every cat in the 3D previewer above</li></ul>
<p>Use them in your own games, free or paid. Please don’t resell the files.</p>
<p>More pets: <a href="https://polysw.itch.io/blocky-pets">Blocky Pets</a> · <a href="https://polysw.itch.io/pet-pals">Pet Pals: Dogs, Cats &amp; Critters</a></p>
```
