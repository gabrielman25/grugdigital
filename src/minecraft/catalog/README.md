# The finished designs people pick from first

Every maker in Pack Shack opens on a catalog: 76 swords and tools, 106 shields, 117 animals (65 of them in an element), 11 cats, 24 suits of wolf armor, 345 armors, 60 armor trims, 323 fire wands, 360 headpieces, 606 guns, bows and crossbows, 240 horses, 240 horse armors, 293 totems, 800 shulker boxes, 112 beds, 164 compasses, 151 clocks (the owner's call, December 24, 2026).

```
node src/minecraft/catalog/make.mjs && python3 src/minecraft/pack_shack.py      # a minute. Needs Python with Pillow, nothing to install
```

`make.mjs shields` (or `tools`, `pets`, `cats`, `wolf-armor`, `armor`, `trims`, `wands`, `headpieces`, `weapons`, `horses`, `horse-armor`, `shulkers`, `beds`, `compasses`, `clocks`, `totem`) makes only that list: half a minute, the wands, the armor, the headpieces and the totems up to two.

Run it after a change to `tool-maker/gen/`, `shield-maker/gen/`, `pet-maker/art/` or the lists in `make.mjs`. It uses the makers' own code, so a picture shows what the maker opens on.

| File | What it is |
| --- | --- |
| `make.mjs` | Which designs there are. Tools: every design of the Design tab. Animals: each animal's first look, a second one (`SECOND`), and five in each of the 13 elements (`ELEMENTAL`), which take turns with the plain ones from the top on. Cats: the game's eleven. Armor: three of each design (`SUITS`). |
| `pose.js`, `poses.js` | The pictures: who holds the tool and how, and how the animals stand. See Poses below. |
| `shield-pose.js`, `shield-poses.js` | How the same figure holds a shield: six holds, dealt out in turn. |
| `armor-pose.js` | How a whole player wears an armor: eight poses. The endless part of the catalog uses it too, in the browser. |
| `wand-pose.js` | How a fire wand is held up: six poses, on the tools' figure (`pose.js`). The endless part uses it too. |
| `head-pose.js` | How a headpiece is worn: six poses, from the chest up. The endless part uses it too. |
| `horse-figure.js` | How a horse stands: seven poses. The endless part of both horse catalogs uses it too. |
| `horse-pose.js` | The light gray horse in its armor, in those poses. |
| `weapon-pose.js` | How a gun, a bow or a crossbow is aimed, drawn or carried: seven poses for guns, five for bows, five for crossbows. The endless part uses it too. |
| `bed-pose.js` | A bed by itself: eight sides, never from behind. The endless part uses it too. |
| `shulker-pose.js` | A shulker box: six angles, one with its lid up. The endless part uses it too. |
| `clock-pose.js` | Who shows a compass or a clock: six poses, on the tools' figure. The endless part uses it too. |
| `colors.js` | The names of a picture's colors, for the filters. |
| `body.js` | The light gray of whoever wears an armor or a headpiece, or holds a wand, a gun or a bow, and of the horse. |
| `tags.json` | Written by hand: each design's styles and tags, and the tags to suggest. A new design needs a line here (`make.mjs` says which have none). Armor needs none: its pattern and metal are its tags. |
| `catalog.json` | Written by it: names, groups, ids, tags and colors. `pack_shack.py` puts them into the pages. |
| `static/pack-shack/catalog/` | Written by it: the pictures, and `tools.js`, the settings each tool starts with. An animal, a cat and a suit are their own code. |
| `static/pack-shack/catalog.js` | Written by hand: shows the catalog or the maker, and hands the pick over. Read the comment at its top. |

The pick is handed over in the makers' own saved state (`grug.packshack.tools.v1`, `grug.packshack.pets.v1`). When a maker changes what it keeps there, look at `tools()`,
`pets()` and `armor()` in `catalog.js`. A picked tool is always a new one, on the next free item. A picked animal becomes the main one, and those already in the pack move to the other wolf coats.

**Colors.** A tool's, a compass's and a clock's color names come from its picture (`colors.js`); an animal's, a cat's and a suit's from the names they already have (`COAT`, `ALSO`, `ARMOR`). `hex` picks the
card's background, by the asset studio's rule: `card_colors()` in `pack_shack.py` for the page as it loads, `paint()` in `catalog.js` after a filter. The two must stay the same.

**Poses** (the owner's calls, December 24, 2026). Every picture is 400 x 320.

- **A tool is in a player's hand, in action**: swung, drawn back, or coming down. No ground or rock under the tool: in the player's color it looked like a part of the player. The player is there for the size, so it is a player's real size (32 pixels tall)
  and the tool is as big as the game draws it in the hand (`thirdperson_righthand` in the tool's own model).
- **The tool fills the picture from corner to corner.** The head and body are cut off wherever that takes it.
- **Arms and legs are one stiff block each**, as in the game: no elbows, no knees. They turn at the shoulder and the hip, so one hand holds the tool and the other swings free.
- **The arm is see-through where it covers the tool** (`THROUGH`), so the grip shows in its own colors.
- **The player is one color**, no face or clothes, picked to go with the card (`WHO` in `pack_shack.py` and `catalog.js`, one for each of the ten backgrounds). So it is a picture of its own,
  `catalog/tools/figure/<id>.webp`, a mask that the page fills with that color, under `catalog/tools/<id>.webp`.
- **Animals only stand as the game's own do**: standing, walking, running, sneaking, sitting. The numbers are the game's. Cats don't lie down here: from the side it looks broken.
- `POSES` has a few poses for each type of tool, and `make.mjs` deals them out in turn, every other one facing the other way. `HOLD` in `make.mjs` gives one tool a certain pose: `[type, number, mirrored]`.
- **A shield is held in a defensive pose** (`HOLDS` in `shield-poses.js`): blocking, held out, up against an arrow, running, at the side, down behind it. Its front always faces us and fills the picture. The whole
  figure is a little see-through (`SOLID`; the owner's call, December 24, 2026). `SHIELD_HOLD` in `make.mjs` gives one shield a certain hold.

- **An armor or a trim is worn by a whole player**, head to feet, in the same light gray on every card, never a color picked for the card (the owner's call, December 24, 2026; `BODY` in `body.js`). So it is one picture, with no `figure/`. A trim is on a plain dark armor. No landscapes behind these: a whole figure in front of one looks like a giant.
- **A fire wand is held up, never pointed down: fire burns upward.** The wand fills the picture as a tool does, and whoever holds it is the armor's light gray on every card, baked into the one picture. Its front is turned toward the viewer, or the skulls would look away. Its colors in the filter are those of its fire.
- **A headpiece is worn by the same light gray figure**, seen from the chest up and as large as it gets. The face looks nearly at the viewer and no arm comes in front of it. The figure is blank on purpose: what is seen through a visor is the headpiece's own.
- **A gun, a bow or a crossbow is in the same gray figure's hands**, from end to end and as large as it gets: aimed, pointed up, held across the chest, held out. A bow and a crossbow are drawn on most cards, since that is how people know them. The arms are stiff, and see-through where they cover the weapon. The second line on the card says what it replaces (`by` in `catalog.json`).
- **A horse** stands in the horse armor's poses, one of each kind in turn, so neighbors differ.
- **A horse armor is on a horse of the same solid light gray**, coat, mane and hooves alike (the owner's call, December 24, 2026), which only does what the game's own horses do: stand, walk, run, graze and rear. The whole horse is on the card, as large as it gets.
- **A bed is on its card alone**, as large as it gets, from the foot end's side so that the blanket and the pillows show.
- **A shulker box is alone on its card**, as large as it gets, from six angles, and one in six is open so one sees what is inside. There are 800, full of hard edges that weigh a lot, so these pictures are saved at 320 x 256.
- **A compass or a clock is shown to whoever looks**, its face to the front and never cut, by the same light gray figure, which is cut off wherever that takes it. A dial leans back as one reads it, a lamp or an owl stands. Compasses point a little to the right, clocks show the afternoon (`SHOW`).

**Endless** (the owner's call, December 24, 2026). Under the last armor and trim come new ones, made in the browser: `armor-maker/page/fresh.js` draws a random one that fits the filters and takes its
picture with `armor-pose.js`, and `endless` in `catalog.js` puts the card there. Up to three workers, only while the end of the list is near, none during a search. A card's link is its seed
(`#K7QX2.samurai-armor`), so it opens on exactly that one. The fire wands have the same (`wand-maker/page/fresh.js`, `wand-pose.js`, `#K7QX2.dragon-wand`), and so have the headpieces (`headpiece-maker/page/fresh.js`, `head-pose.js`, `#K7QX2.crown-headpiece`), the guns and bows (`weapon-maker/page/fresh.js`, `weapon-pose.js`, `#K7QX2.musket-weapon`), the compasses and clocks (`compass-maker/page/fresh.js`, `clock-pose.js`, `#K7QX2.phone-compass`), the horse armor (`horse-armor-maker/page/fresh.js`, `horse-pose.js`, `#dragon.jade.flames.812-horse-armor`: there the whole code is the link), the shulker boxes (`shulker-maker/page/fresh.js`, `shulker-pose.js`, `#K7QX2.barrel-shulker-box`) and the beds (`bed-maker/page/fresh.js`, `bed-pose.js`, `#royal-K7QX2-bed`: the theme and the seed) and the horses (`horse-maker/page/fresh.js`, `horse-figure.js`, `#<code>-horse`). The totems too: their `fresh.js` is the maker's own worker (`totem-maker/page/worker.js`, `totem-pose.js`, `#<code>.<sample>-totem`).

**The pets' endless part** (`pet-maker/page/fresh.js`, `#fox.red.classic.amber.4.magma-pet`: the pet's own code) has the same poses. Three out of four are in an element. What the filters go by comes from `pet-maker/page/facts.js`;
the 52 plain pets have theirs in `tags.json`. The pets have a filter of their own, **Elements** (`elements` in `catalog.json`, `&element=` in the address). Any animal can have any element, so no type or element
is ever grayed out there: where no finished pet fits, the list starts with new ones.

**Landscapes** (the owner's calls, December 24, 2026). About one card in three has a random landscape instead of a plain color, spread out so two rarely touch.

- `land.json` says which: list, id, `[place, average color]`. Every other card keeps its color. The two color rules skip these cards.
- The pictures are `static/pack-shack/land/<list>/<id>.webp` (400 x 320), outside `catalog/`, which `make.mjs` writes afresh.
- The land, trees, rocks and skies are the asset studio's own, each with a new seed, place and time of day.
- **A tool and a shield have the land behind them**, softened a little so they stay the star, under the same see-through picture. Whoever holds it wears one color picked for the place (`LAND_WHO`
  in `pack_shack.py`).
- **An animal, a cat, a horse or a suit of armor stands in the place**, and the picture is the whole card. The owner, when the land was only behind them: "it makes the animals look like giants". So it is
  one scene at true size (16 pixels are a metre): the camera close and as low as the animal's head, grass around the paws and a few blades in front, its shadow on the ground, trees far taller and soft.
  Never paste an animal over a landscape.
- **When a design gets another name or goes, change its line in `land.json` too.** Without its line a card is back on a color. Run `pack_shack.py` after either.
