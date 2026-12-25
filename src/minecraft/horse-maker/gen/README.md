# The horse maker (version 2, December 25, 2026)
Paints Minecraft horses from a seed or from options, x8 (64x64) and x16 (128x128) of the same design, and puts them into a resource pack. All paint is ours. **Nothing here has been opened in Minecraft, and we have not seen version 2 of the page in a real browser.**

**The page is `horse-maker.html`, one file.** It needs nothing from the web. Change the parts in `src/` and run `node tools/build.js`; never edit the built file. As a private page it needs the downloads capability (`claude.use('downloads')`); anywhere else it saves the zip the ordinary way.

```js
const HC = require('./src/horse-coats.js'), Catalog = require('./src/horse-catalog.js'), Pack = require('./src/horse-pack.js'), Choices = require('./src/horse-choices.js');
const design = HC.random('any seed');                    // a whole design that suits itself; the same seed always gives the same horse
HC.random('any seed', { family: 'fantasy', pattern: 'galaxy', mane: 'long' });   // some things kept, the rest chosen to suit
const picture = HC.make(design, { size: 16 });           // { width, height, data: RGBA }. The design is plain JSON: change anything in it and paint again
HC.make(design, { size: 16, animal: 'foal' });           // the same horse as a foal, for 26.1 and later
HC.saddle(design, { size: 16 });                         // only the saddle and bridle, for 1.21.5 and later
const list = Catalog.list('any seed', 'fire');           // endless: list.next() is { seed, want, own, name? }. Kinds: Catalog.kinds
Catalog.name(horse); Catalog.spec(horse);                // its name, its design
let mine = Catalog.settle(horse);                        // before somebody changes it. It looks exactly the same
mine = Choices.choose(mine, 'mane', 'curly');            // any of the twelve menus: Choices.menus. mine = Choices.paint(mine, 'hoof', '#ffcf3f') for the paints
await Pack.build({ name, horses: [design, up to seven], size: 16, foals: true, donkeys: true, icon });   // the zip's bytes
```
| Folder | What it is |
| --- | --- |
| `src/horse-coats.js` | The generator: 42 patterns, 19 natural coats, 8 wild kinds, 43 fantasy color sets in 11 elements, 6 manes, 5 tails, 7 ways to color hair, 7 face markings, 5 leg markings, feathered feet, hooves, eyes, 4 saddles |
| `src/horse-catalog.js` | Names, the 13 kinds, and the endless list: 16 chosen horses first, then a pattern hardly ever twice within eight, and never two neighbors with the same one |
| `src/horse-choices.js` | The twelve menus with every choice, the paints (a horse is only offered the ones it has) and 76 colors |
| `src/horse-pack.js` | The resource pack: pictures, saddle files, empty markings, pack.mcmeta, README, zip |
| `src/horse-view.js` | Shows a horse, foal, donkey or mule in 3D |
| `src/page/` | The page's own parts. `brand.json` holds the brand kit's font, logo and icons, plus one saddle icon of ours |
| `shared/` | The horse itself, also for the armor |
| `tools/` | `build.js`; `checks.js` (random horses, flaws, one design everywhere, horses of version 1 in `version-1.json`), `choices-check.js` (every choice has to change something you can see), `page-test.js` (presses every button in a simulated page), `render.js` + `view.js` + `sheet.py` (picture sheets) |
| `pictures/` | The sheets, and in `jobs/` the lists they were drawn from |

## The page
Three views on one still screen; only the catalog scrolls.
1. **All horses:** endless horses, 13 kinds with a picture each, and a random one.
2. **One horse:** turn it, saddle it, see it as a foal, donkey or mule. Twelve pictured menus: color, pattern, paint (up to seven parts, 76 colors), layout (the same pattern laid out in 12 ways), mane, tail, hair, face, eyes, legs, hooves, saddle. Random and undo.
3. **My pack:** up to seven horses, x8 or x16, foals, donkeys and mules, download. It is remembered on the visitor's device.

## No movement
Gabe decided on December 24, 2026 that animals stand still. The page and the pack hold no movement: no shaders, no overlay folders, no marks in the pictures. The work on it is kept, unused, in `shared/coat-motion.js`, `shared/ANIMATION.md` and `tools/shader-check.py`; `make(design, { motion: true })` still paints it. **Leave those three files out of the handover zip:** the generator runs without them.

## How a horse is kept
`{ seed, want, own, name? }`, the same as in version 1. `HC.random(seed, want)` picks a few colors afresh when it is asked to keep more, so in version 1 a horse changed a little on opening. Now `settle()` also keeps `own.from`, the want the horse was found with: the horse is always built from that, and what somebody changed is laid over it.
- **Old horses stay the same:** `random()` gives the same horse for the same seed, and one kept without `from` is built as in version 1.
- **`own.sure`** holds a letter for each mark somebody chose (a detail color, e eyes, f face, h hair, l legs, p pattern color, t tail). Those are painted so that they show: a mark as pale as the coat takes another of the horse's colors, a star sits below a long forelock. A horse straight from a seed never has it.
- **Two things a found horse can't show:** the foal of a horse found with a trimmed tail has a full one, and a few faint stars show at x16 only. Changing them would change horses people already have.

## What a pack can change
| | Up to 1.21.4 | 1.21.5 to 1.21.11 | 26.1 to 26.4.1 |
| --- | --- | --- | --- |
| Coat, mane, tail, hooves, eyes | yes [1] | yes | yes |
| Saddle and bridle | drawn from the coat's own picture, so every coat carries one | `textures/entity/equipment/horse_saddle/saddle.png` [1][2] | the same |
| Foals | wear the grown horse's picture [3] | the same | own shape and own pictures, `..._baby.png` [1][4] |
| Shape | no | no | no |

- **Files**, the same names in every version listed (1.20.1, 1.21.1, 1.21.4, 1.21.5, 1.21.11, 26.1, 26.4.1) [1], all in `assets/minecraft/textures/entity/horse/`:
  coats `horse_white`, `horse_creamy`, `horse_chestnut`, `horse_brown`, `horse_black`, `horse_gray`, `horse_darkbrown`; markings `horse_markings_white`, `_whitefield`, `_whitedots`, `_blackdots`; and `donkey`, `mule`, `horse_skeleton`, `horse_zombie`. Since 26.1 each has a twin ending in `_baby`.
- **7 coats times 5 markings (four and none) make 35 horses** [5]. A pack replaces a coat for every horse that has it; it can't pick out one horse. So one pack holds up to 7 designs, and the player's horse shows the design of its own coat. With one horse in the pack, all 7 coats get it; more horses share the coats out.
- **The game lays its markings over our design.** Left alone, four of five horses would wear the game's white patches on top. So the pack also holds the four marking pictures, empty.
- **An idea to try in the game:** a marking picture that is a whole design, not see-through, would cover the coat. That would make 11 designs in one pack in place of 7.
- **Limits of the shape** [3][6]: all four legs share one picture, the left ones mirrored, so one white sock is impossible. Both ears share one too. No horns, wings or longer manes. Nothing glows in the dark: our bright colors are only paint.
- **Donkey and mule:** the same body and layout, with longer ears at 0,12 and bags at 26,21 [3]. Every coat paints both, so one picture fits all three.
- **Foals from 26.1:** also 64x64, with another layout: no mane, and each leg has a place of its own [3]. They wear the parent's design. How the neck leans in our 3D view is a guess.
- **Pack numbers:** 15 to 104 (1.20 to 26.4.1), with no overlay folders, so it can share a pack with the other makers' parts.

## Not confirmed
Nobody has seen in the game: x16 on a horse (sizes are read as fractions, so it should work, as with the wolf), ragged see-through ends on mane and tail (the pixels hold the hair color, in case they show), empty marking pictures, the saddle and the foals. The skeleton and zombie horse use the grown horse's model according to [3].

## Sources
1. File names in github.com/misode/mcmeta, tags `<version>-assets`, listed December 24, 2026. Names only; no game picture was opened.
2. minecraft.net, snapshot 25w03a: "entity/horse/horse_<variant>.png -> entity/equipment/horse_saddle/saddle.png".
3. github.com/ewanhowell5195/wynem, cem_template_models.json 5.0.3: `horse`, `horse_21.4`, `horse_baby`, `horse_baby_21.4`, `donkey`, `horse_saddle`; and Josie's notes in `/mnt/project-files/from-josie/`.
4. minecraft.net, 26.1 snapshot 4: new models and pictures for the young of horse, donkey, mule, zombie horse and skeleton horse.
5. minecraft.wiki, Horse: "In total, there are 35 possible horse coat combinations."
6. Josie's HORSE-SHAPE.md, from the files in 3 and Bedrock's own.
