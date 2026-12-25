# Pack Shack's pictures

`static/pack-shack/pics/`: the banner's two groups, and one group for each card. They are **real models from the makers**, never drawings:
the tools come out of the swords and tools maker's own 3D view (a seed typed into Random), the animals out of the pet maker's own renderer, the shields out of the shield maker's,
the players in armor out of the armor maker's, the fire wands out of the wand maker's, the headpieces out of the headpiece maker's, the guns and bows out of the weapon maker's, the compasses and clocks out of the compass maker's, the horses out of the horse maker's, and those in armor out of the horse armor maker's, the shulker boxes out of the shulker box maker's, the beds out of the bed maker's, the totems out of the totem maker's.

```
W=$(mktemp -d); cd $W && npm install playwright-core @sparticuz/chromium     # a headless browser, for the tools
node <repo>/src/minecraft/pictures/animals.mjs $W                             # a second
node <repo>/src/minecraft/pictures/shulkers.mjs $W                            # a few seconds. Also for the Home card
node <repo>/src/minecraft/pictures/beds.mjs $W                                # five seconds. Also for the Home card
node <repo>/src/minecraft/pictures/shields.mjs $W                             # a second
node <repo>/src/minecraft/pictures/armor.mjs $W                               # three seconds
node <repo>/src/minecraft/pictures/wands.mjs $W                               # three seconds
node <repo>/src/minecraft/pictures/headpieces.mjs $W                          # five seconds
node <repo>/src/minecraft/pictures/weapons.mjs $W                             # four seconds
node <repo>/src/minecraft/pictures/horses.mjs $W                              # a second
node <repo>/src/minecraft/pictures/compasses.mjs $W                           # five seconds
node <repo>/src/minecraft/pictures/horse-armor.mjs $W                         # a second
node <repo>/src/minecraft/pictures/totem.mjs $W                               # three seconds
NODE_PATH=$W/node_modules node <repo>/src/minecraft/pictures/tools.cjs $W     # about half a minute
python3 <repo>/src/minecraft/pictures/put-together.py $W                      # needs Pillow; writes static/pack-shack/pics/
```

Another model: change its line in `animals.mjs`, `shields.mjs`, `armor.mjs`, `wands.mjs`, `headpieces.mjs`, `weapons.mjs`, `horses.mjs`, `compasses.mjs`, `horse-armor.mjs`, `shulkers.mjs`, `beds.mjs`, `totem.mjs` or `tools.cjs`, then where it stands in `put-together.py`. A new picture gets its place, size and
alt text in `pic` in `static/pack-shack/data.js` (the banner's: `BANNER` in `../pack_shack.py`). See-through background, a soft shadow, at most about 100 KB.

## Scenes

A horse that stands in a landscape (`pics/makers/horses.webp` and `horse-armor.webp` for the home page and the menu, `../../../static/pack-shack/land/horses/`) is one 3D scene, never a picture on a picture. `steed.mjs` writes
the horse, bare or in its armor, as a mesh; the land around it comes from the asset studio's own terrain generator, with the renderer that made the landscapes of the other animals (see Landscapes in `../catalog/README.md`).

The totem of the home page and the menu (`pics/makers/totems.webp`) comes from `totem-scene.py`: one golden idol from `totem.mjs`, on one of the landscapes the shields' cards have.
