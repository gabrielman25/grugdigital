# The skin converter's way through: skin, three questions, the parts that were picked, finish

On `/skins/`, once the skin is ready, the page swipes sideways from part to part in the same landscape (`../terrain/`; the camera glides over it), and ends on one screen with both downloads.
The owner's idea and rules (December 24, 2026): the character is made part by part, and it asks: **which animals, which gear, what for the home**. Only what is picked becomes a part.
"If they decide to skip something, then just don't include it in the pack at the end." One screen with no scroll bar at every size; one camera that doesn't move with the size of what is made;
no pop-up pills; nothing of the system's own look; nobody meets a choice that does nothing.

| What | Where |
| --- | --- |
| the parts and their order (`WAY`, with `'off'` for the ones to come), `go()`, the address (`?step=animals`, `pet` (the wolf), `sword` ... `finish`), the kept skin | `skins/index.html` |
| the questions (`ASK`), what is picked, the pack in this browser, the last screen, both downloads | `skins/kit/kit.js`, `kit.css` |
| the parts | here, built into `skins/kit/` by `node build.mjs`: `pet.js` (wolf), `plate.js` (wolf armor) and `cat.js` in one file, `horse.js` and `barding.js` (its armor) in one file, `shield.js`, `armor.js`, `headpiece.js`, `wand.js`, `weapon.js` (guns and bows), `bed.js`, `shulker.js`. `ui.js`: what they share |
| the sword part | `../tool-maker/` (its README says how it behaves here) |
| the painting part | `../painting-maker/` (it lies over the 3D picture) |

## Picked, skipped, put aside

- **`grug.flow.picks.v1`** = `{ want: { wolf: true, ... }, skip: { plate: 1 }, aside: { key: the thing } }`. It stays after a reload. What the pack has already when
  somebody comes, from the converter or from Pack Shack's own pages, is picked.
- **Not picked, or skipped, is out of the pack**, and out of the character's hands, wherever it was made. It goes to `aside`, and comes back as it was when it is picked again, or when Next is pressed in its part.
- **Leaving a part keeps what was made in it**, whichever way: Next, the bar, Finish now, Back, the browser's own buttons (`leave()` in `kit.js` presses the part's Next without going on). Only Skip doesn't, and a part that was skipped before stays out as long as somebody only looks.
- **The bar** has the character, the three questions and "Finish now", so it has room for every part there will be. Beside the question somebody is in stand its parts, each as a small picture of what was made in it (its icon until then),
  and the one on show with its name. A question's word leads back to it, to pick more. Nothing slides or is cut off; phones held upright have a second line for the pictures, and low windows only have "Finish now".
- **A part's files are fetched when it is picked** (`ahead()`), or when what is in the pack has to be drawn.

## Adding a part

1. Its line in `WAY` is there already, with `'off'` at the end (totem, papercraft). Totem and papercraft stand right after the character, before the
   first question, so they have no tile: every visitor gets them, and they need a Skip like the others.
2. Its tile is in `ASK` in `kit.js` (name, color, picture `static/pack-shack/pics/<name>.webp`, pattern, icon, and which things in the pack are its own). `settle()` hides a tile until its part is in both `WAY` and `PART`.
3. Its file here, a line in `build.mjs`, a line in `PART` (`part('bow', KIT + 'bow.js', ...)`), a line in `TEAMS` (its worker, before the tools'), and a tile in `pics()`.
4. Take `'off'` away. `picks.js`, the note and the staff's page (`src/discord/`) know the ones that are ready; a new one needs its word there.

For one thing out of a large catalog, `thing.js` (a seed and a look) or `coded.js` (a code) does all of it: `headpiece.js` and `wand.js` are twenty lines each. It gives the endless list, tabs, Random, undo, x8 and x16, a rough picture first and the picture without 3D.

## How it behaves

- Nothing of this loads on a first visit: `kit.js` comes with the last converter screen.
- **One 3D picture** (`#k-view`, the sword maker's own viewer) lies under all the parts, so the character stands still while the part changes, with the pet
  beside it, the tool in its hand, the shield on its arm and the armor on. Without a graphics card there is a flat picture of what is being made instead.
- **The wolf part** (Animal, Element, Colors, Clothes) is a short version of Pack Shack's pet maker, on the same pictures (`../pet-maker/page/art.js`) and the same things in the pack:
  `pets/wolf`, `pets/collar`, `pets/cries`. The wolf armor is a part of its own (`plate.js`, `wolf-armor/wolf_armor`), and it is on the wolf as soon as there is some. The cat (`cat.js`) is one look for every cat, or for one of the game's eleven coats. What is being made is also kept in `grug.flow.pet.v1`. Next puts it in the pack, Skip
  doesn't. After a change in `../pet-maker/`, build this one again too.
- **The shield part** is a short version of the shield maker, on the same generator (`../shield-maker/gen/`) and worker, and the same one thing in the pack:
  `shields/shield`. All finished designs, all emblems, and the settings people ask for; its own state is `grug.flow.shield.v1`. After a change in
  `../shield-maker/`, build this one again too. In its part the shield is held up, so its front shows; on the last screen it is down, so the character does.
- **The armor part** is a short version of the armor maker, on the same generator (`../armor-maker/gen/`) and worker (which it finds at
  `static/pack-shack/armor/worker.js`), and the same things in the pack: one for each of the game's pieces it replaces (`armor/iron_helmet`, `armor/turtle_helmet`, ...)
  and one for a trim (`armor/trim_1` to `trim_18`: the game's trims go by their numbers and their pictures are never shown, the owner's call). The two lists
  have no end: the finished designs come first, then new ones for as long as somebody scrolls, and only what is near the screen is drawn, on the same light gray body as Pack Shack's cards; big, on the character, it is the visitor's own skin.
  The first emblem is the shield's. Its own state is `grug.flow.armor.v1`, with the slots it filled (`had`), so another choice takes the old ones out again.
  The character wears it through `Player.dress()` (`../tool-maker/page/player.js`), on the boxes of `../armor-maker/gen/view3d.js`: only the pieces that are picked,
  in every part and on the last screen (`suit()` in `kit.js`). After a change in `../armor-maker/`, build this one again too.
  The eye button under the sizes (`eye()` in `kit.js`) takes the armor off for a look at the skin, and on again: only in the picture, the pack keeps it.
- **The headpiece part** makes the carved pumpkin's place: the painted helmet is off while it is on, as in the game, and the pack clears the pumpkin's view over the screen. The camera stands a bit nearer in this part.
  The eye button hides both. **Flint and steel** is held in the same hand as the tool: the tool is in the hand in every other part, and without a tool, this.
- **The guns and bows part** (`weapon.js`) is one step for guns, bows and crossbows, on Pack Shack's generator and worker. "Replaces": the bow, the crossbow or both (`weapons/bow`, `weapons/crossbow`; a standing bow only the bow).
  "Load it" plays the game's load once, in both views: a model for every step, and the arms as the game holds them (`../tool-maker/page/loaded.js`, with the numbers of `../weapon-maker/gen/hold.js`). The step at rest is made first, the others
  a moment later or when the button is pressed. Both hands are needed there, so the shield is away in this part. It is in the hand in the others when there is no tool. The arrow in flight can be changed on Pack Shack's own page only, since skeletons shoot it too.
- **The horse part** (`horse.js`) and its armor (`barding.js`) are short versions of Pack Shack's two horse makers, on their generators and workers. `coded.js` does what both share: a list without an end (`list.js`) of
  things that are one line of text, with pictures from the catalog's files and from its worker; `horses.js` holds the horse under it all. The pack gets `horses/horse_1` (one horse for every horse in the game) and
  `horse-armor/iron`, `gold` or `diamond`. The armor is made on the visitor's own horse, or on a light gray one. In these two parts the horse stands in front, in the wolf's place (`lead` in the viewer), in all
  others beside the character, a little behind. It doesn't move (the owner's call). After a change in `../horse-maker/` or `../horse-armor-maker/`, build this one again too.
- **The bed part** (`bed.js`) puts the bed on the grass, and "Lie down" lays the character in it, where the game puts somebody asleep (`LIE`). "Replaces": one of the game's sixteen beds (`beds/red`, ...). `bed.js` turns its maker's things into
  the form `thing.js` knows and back. **The shulker box part** (`shulker.js`) is one design for all seventeen (`shulkers/shulker_box`); "Open it" lifts and turns the lid as in the game, and the Inside tab opens it by itself.
  What stands on the grass is `../tool-maker/page/stand.js`. The wolf is away in both, since it would stand in the way. After a change in `../bed-maker/` or `../shulker-maker/`, build this one again too.
- **Compass and clock have no part here, on purpose** (the owner's call): they stay on their own page.
- **The questions**: the character says them, in the picture. What is picked is on the character at once if it was made before. "No thanks" goes on with nothing picked.
- **Paintings** aren't counted in the note about picks, and their picture never leaves the browser.
- The wolves' new voice comes with a pet. The last screen shows it as a speaker next to the pet; one press takes it out, another puts it back.
- **The pack** is Pack Shack's (`grug.packshack.v1`), put together by the same workers, so it holds the same files as from `/pack-shack/finish/`. Its Minecraft
  version follows `NEEDS` in `static/pack-shack/data.js`: 1.20.1, or 1.20.5 with wolf armor or a second animal.
- **The kept skin** (`grug.myskin.v1`) has both sizes, so the last screen offers 8x and 16x after a reload too. It opens on 8x: 16x is only for Bedrock.
