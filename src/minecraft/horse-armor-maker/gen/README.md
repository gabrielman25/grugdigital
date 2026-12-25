# Horse armor: the generator and its catalog (December 25, 2026)
**Nobody has opened any of this in Minecraft yet.** No Minecraft picture was opened, copied or shipped. Free packs only, no commercial license: the art sits on Minecraft's own shapes.

| File | What it is |
| --- | --- |
| `horse-armor.js` | The generator, 1.1.0. A code or a seed in, pictures out. No page code. Needs only `shared/horse-shape.js` |
| `catalog/finished.js` | 240 finished armors for the start of the catalog, `{ id, name, code }`, eight looks of each design, ordered so that neighbors differ |
| `shared/` | The horse's shape and 3D view, shared with the coats, and `HORSE-SHAPE.md` with every number and its source |
| `looks/` | `designs`, `finished-1` to `-3`, `endless` (60 nobody picked) and `pale`, all on the plain gray horse. The rest shows coats, sizes, dyes and the matching wolf |
| `page/` | The page for people: catalog, maker and download, in one file, `page/index.html`. See `page/README.md` |
| `wolf/` | The wolf armor's generator, an unchanged copy of the site's `wolf-pets.js` 1.4.0, for the matching wolf |
| `tools/` | `checks.mjs`, `make-catalog.mjs`, what makes the pictures, and `stand-in-horse.js` |

30 designs, 20 colors, 11 patterns, 20 emblems, x8 and x16.

## Calling it
```js
const A = require('./horse-armor.js'), S = require('./shared/horse-shape.js');     // in a browser load horse-shape.js first: window.HorseShape, window.HorseArmor
const m = A.make({ code: 'samurai.crimson.trim.12', size: 16, slot: 'iron' });     // { worn, icon, armor }, pictures as { width, height, data }
S.render([S.plain(), ...A.layers(m)], { width: 420, height: 380, yaw: 40, soft: .35 });   // the catalog's horse, one solid light gray. Any coat works too, with kind: 'horse'
A.roll(1207);                                                                      // the endless catalog: a seed in, an armor whose pattern suits its design out. Its .code is what to keep
A.roll(1207, { design: ['dragon', 'tide'], color: 'jade' });                       // the same with some choices held, for filters and for a randomize button with locks
A.title(code);                                                                     // its name, always the same: Emerald Hatchling
A.files({ leather: code, iron: code, gold: code, diamond: code }, 16, '1.20.1');   // [{ path, data }] for a pack. Or '1.21.2', '1.21.11'
A.options(); A.resolve(code); A.wolf(code);                                        // every choice with families and swatches, a code read out, the matching wolf armor or null
```
- **A code always gives the same armor, from now on**: `design.color.pattern.seed`, and an emblem behind it when one was picked (`plate.iron.emblem.7.sun`). `checks.mjs` compares 330 of them, at both sizes, with `tools/codes.json`.
- **Keep and share codes, not bare seeds.** What `roll(seed)` picks may change when a design or a color is added; its code will not.
- **The wolf's codes work here as they are**, with the same shade, seams and sign: eight designs, ten colors, seven patterns. For everything else `wolf()` gives null.
- 20 emblems, one flat color each: 18 brand kit icons, and the wolf armor's ring and claw drawn larger. They sit on the haunch, clear of the saddle and the rider's leg.
- Player armor that fits a horse code is a trial in `tools/riders.mjs`. The colors don't match well yet: leave it out.

## After a change
```sh
node tools/checks.mjs <wolf-pets.js> 1/4         # and 2/4, 3/4, 4/4: 7,830 armors in all, under a minute when run at once. wolf-pets.js: the site's pet maker, to compare codes
node tools/make-catalog.mjs --write              # only when the finished ones should change
node tools/catalog-looks.cjs work && python3 tools/catalog-looks.py work looks
```

## Settled (sources in shared/HORSE-SHAPE.md)
- **The shape**: the same boxes and picture layout in Java from 1.13 to 26.4.1, and in Bedrock. One picture fits all.
- **The files move at 1.21.2**, not 1.21.4 as the plan had it. Copper came with 1.21.9; netherite and the leather overlay with 1.21.11.

| Versions | Pack format | Where | Slots |
| --- | --- | --- | --- |
| 1.20.1 to 1.21.1 | 15 to 34 | `entity/horse/armor/horse_armor_*.png` | leather, iron, gold, diamond |
| 1.21.2 to 1.21.8 | 42 to 64 | `entity/equipment/horse_body/*.png` | the same four |
| 1.21.9, 1.21.10 | 69 | the same folder | and copper |
| 1.21.11 to 26.4.1 | 75 to 104 | the same folder | and netherite; leather has a second layer |

- **So horse armor alone keeps a pack at 1.20.1**, unlike wolf armor. A pack for later versions as well needs both folders.
- **Leather is always tinted**, brown (160, 101, 64) when nobody dyed it. Up to 1.21.10 the dye colors all of it, so that picture is in greys, and a leather armor's own colors don't show there. From 1.21.11
  `leather.png` takes the dye and `leather_overlay.png` keeps its colors: there the dye changes the second color, as on the wolf. (`equipment/leather.json` and the item models, 1.21.3 to 26.4.1. For 1.20.1 to
  1.21.1 the game's code does it; read nowhere, taken as the same.)
- **Up to 1.21.4 the armor's picture shares its layout with the saddle.** Ours leaves that part empty.
- Foals wear none.

## To look at in the game first
1. Whether the game's own horses' eyes show in the window our face plates leave (see HORSE-SHAPE.md).
2. x16: that a 128x128 picture lands right.
3. Undyed leather up to 1.21.10, and dyed leather from 1.21.11.
4. The neck, whose resting tilt comes from Bedrock's file and may sit up to a pixel off in our 3D view.
