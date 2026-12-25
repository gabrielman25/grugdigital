# The armor maker (Pack Shack)

The editor on `/pack-shack/worn/armor/`: armor of 23 kinds and armor trims at x8 and x16, Random, locks, a 3D view of a player wearing them, a sign of one's own, and the real files behind
"My pack". Everything on the site is built from here:

```
cd src/minecraft/armor-maker && npm install && node build.mjs     # writes static/pack-shack/armor/, never edit those by hand
node checks.mjs                                                   # every finished design, 200 random ones and the packs: about 10 s
```

| Part | What it is |
| --- | --- |
| `gen/` | The generator: settings and a seed in, the game's armor pictures out. **An unchanged copy of the armor chat's `gen/`: never edit it here.** Copied December 24, 2026, from the second `armor-maker-handover.zip` (sha256 `b6ce9524...`). |
| `people/` | The eight players the armor is shown on, from the same zip. `build.mjs` joins them into `player.png`. |
| `page/items.js` | What an armor and a trim in My pack are made of. `clean()` lets only known settings through: the pack is kept in the browser, where anything can change it. |
| `page/packs.js`, `worker.js` | The files a pack gets, made off the page's thread. `../pack-files.js` finishes the pack. |
| `page/maker.js`, `maker.css`, `viewer.js`, `rules.js` | The editor, after the armor chat's own page, on one still screen as the shield maker's (`../shield-maker/page/screen.js` and `screen.css`). |
| `page/looks.js`, `views.js` | The small pictures beside the choices in a menu: each is what is on right now with that one thing changed, on the light gray body of the cards. `looks.js` draws them in a worker of their own, only those that can be seen, and the headpiece and the flint and steel maker use it too: after a change to it or to its styles at the end of `maker.css`, build all three. |
| `page/fresh.js`, `facts.js` | The endless part of the catalog: a worker that makes a new armor, takes its picture and finds its filters. See `../catalog/README.md`. |
| `page/links.js` | Links to one exact armor or trim. See below. |

**It borrows** the skin, the drop-down, the pager and the drawing pad from `../tool-maker/page/` and `../shield-maker/page/`. After a change to one of those, run this build too.

## Taking in a newer generator

Replace `gen/` whole, run `build.mjs` and `checks.mjs`, then `node ../catalog/make.mjs armor`, `node ../catalog/make.mjs trims` and `python3 ../pack_shack.py`. A new setting needs its tab in
`page/rules.js` (`checks.mjs` says which has none), and one with a menu the part it is about in `SHOT` in `page/maker.js`. An armor is kept as its settings and seed, so old packs keep theirs as long as those give the same one. Art changes belong to the armor chat.

## How it fits into Pack Shack

- **People pick the pieces it replaces** (the owner's call, December 24, 2026): one button in the bar opens all 29, the turtle shell too. A new armor starts on all four pieces of the first armor nothing
  is on yet (iron, diamond, netherite, gold, leather, chainmail, copper). Each piece is a row of its own in My pack: `armor/iron_helmet`, `{ t: 'armor', name, params: { seed, density, look }, pic }`.
- **The game's own trims are Trim 1 to Trim 18, and none of the game's pictures is shown** (the owner's call, December 24, 2026): `armor/trim_1` to `armor/trim_18`, in the order of `GAME_TRIMS`. Only the
  README in the pack says which smithing template each one is, or nobody could find it in the game. 17 and 18 came with 1.21, copper armor with 1.21.9: both are said where they are picked.
- Every armor takes the game's trims, and ours: the shape of the pieces never changes.
- A picked card leaves `{ start: id, as: 'armor' | 'trim' }` in `localStorage 'grug.packshack.armor.v1'`; the maker has the finished designs itself. One opened with the pencil stays the one that
  changes, on all the pieces it is on.
- `?skin=1` and `localStorage 'grug.myskin.v1'`: the visitor wears it, as in the other makers.
- **One camera**, the same for every armor. It moves only when somebody drags, pinches or uses the wheel.
- No game files for the commercial license: armor is the game's own shape.

## Links to one armor

After `/pack-shack/worn/armor/`: `#harborwatch-armor` (a finished design by its id), `#K7QX2-armor` (the random one of that seed), `#K7QX2.samurai-armor` (from one kind), `#K7QX2-x16-armor`,
`#~seed.code-armor` (every setting). `-trim` in place of `-armor` for a trim. The same links as on the armor chat's own page: **keep the address and the words**.

## The files people get

- **Right from Java 1.20.1** (`pack_format` 15) to format 104, so armor never moves a pack to a later version. No Bedrock.
- **Up to 1.21.1 a helmet, a chestplate and boots of one material share one picture.** Whoever replaces only some of them gets our own plain armor on the rest there; the maker says so. From 1.21.2 the
  game's own stays on the rest: that takes a file whose place and words changed a few times, so the pack has a folder for each range of versions (`armor_42` and on) and `overlays` in `pack.mcmeta`.
  A part's `overlays` get there through `finish()` in `../pack-files.js`.
- No Minecraft picture was copied. Nobody has opened one in the game yet: "results may vary" stays on the finish page.
