# The swords and tools maker (Pack Shack)

The editor on `/pack-shack/held-items/swords-and-tools/`: six kinds, 76 designs, Random, locks, x8 and x16, moving effects,
a 3D view, and the real downloads behind "My pack". Everything on the site is built from here:

```
cd src/minecraft/tool-maker && npm install && node build.mjs     # writes static/pack-shack/tools/, never edit those by hand
node checks.mjs                                                  # every design and some random tools, about a minute
```

| Part | What it is |
| --- | --- |
| `gen/` | The pack code: settings in, Minecraft item files out. A straight copy (December 24, 2026) of the tools chat's `minecraft/src/`; built with the same settings it gives the same worker, byte for byte, as the Tool Maker page the owner approved. **How the tools look is the owner's call: don't change it here on your own.** |
| `page/worker.js` | Runs `gen/` off the page's thread: the tool on show, small pictures, the resource pack, the game files. |
| `page/packs.js`, `page/glb.js` | The two zips: the resource pack, and `.glb` models for the commercial license. `../pack-files.js` finishes the pack, with the parts of other makers in it. |
| `page/items.js` | What a tool in My pack is made of. `clean()` lets only known settings through: the pack is kept in the browser, where anything can change it. |
| `page/maker.js`, `maker.css`, `viewer.js` | The editor in the brand kit look, and the 3D view (three.js). |
| `page/player.js`, `player.png` | The player who holds the tool: its parts, stance and swing, and the skin of our own player (one of the converter's made-up samples). |
| `page/skin.js` | Reads the visitor's own skin, as the skin converter leaves it in the browser. |
| `page/menu.js`, `page/color.js` | Our own drop-down, for "Replaces" and the long lists, and our own color picker. No system controls on this page, sliders and scroll bars included. |
| `page/world.js`, `mesh.js` | The bit of blocky land around the player, in plain colors, and what the 3D view draws with. |
| `page/uses.json`, `designs.webp` | Written by the build when `gen/` changes: which settings each design uses, and its picture. |
| `shared/README.md` | Goes into every zip of game files unchanged. It is shared with the Asset Studio (`asset-studio/zip-readme.md`): change both together. |

## How it fits into Pack Shack

`static/pack-shack/shack.js` keeps the pack and loads `maker.js` only on this page. They talk through `window.PackShack`
(`items`, `put`, `picture`, `remove`, `open`, `close`, `say`, and `change`, which the editor sets). On the finish page `shack.js` starts
`worker.js` itself. A tool is kept as its **settings and a small picture**, never as files, under the game item it
replaces: `tools/diamond_sword`. So a pack holds at most one tool for each game item, six swords in all, and a **mace takes a
sword's place** (1.20.1 has no mace). Picking a taken item swaps the two.

After "Add to my pack", another design or Random starts a new tool on the next free item. A tool opened with the pencil in My
pack stays the one that changes, until the plus button.

## Inside the skin converter

`/skins/` carries this maker as one part of making a character: skin, pet, sword, shield, finish (`../flow/README.md`). `skins/kit/kit.js` gives it a small
`window.PackShack` with `flow: { back, next, view, here }`. With `flow` the maker is `.is-flow`: see-through (the page's landscape is behind it, ../terrain/; without one, a plain color, and the maker's own land is a small
patch that melts into it), one screen high at every size, its choices in pages (`page/pages.js`), Back and Next at its foot, and it doesn't touch the address.
Its layout there is `skins/kit/kit.css`. Its 3D picture goes into `view`, which lies under all the parts, and `here()` says whether this part is on show.
`PackShackMaker.dress()` reads the skin again, `again()` starts another tool, `open(key)` opens one from the pack, `view()` puts the picture back to this
part's own. The viewer also has `V.pet` (`page/pet.js`: a pet beside the player), `V.shield` (`page/shield.js`: a shield on the left arm) and `V.armed` (nothing in the hand when it is false); Pack Shack uses none of them.

## The player and the first person view

Four views, along the bottom of the 3D view: **Tool, Player, First person, Slot** (the last one used is kept). `?skin=1`, the skin converter's "Give it a sword"
link, opens on Player.

- **The skin** is `localStorage 'grug.myskin.v1'`: `{ v: 1, png: 'data:image/png;base64,...', slim, at }`, written by `/skins/`. Square, 64 to 1024 across, both
  layers, thin or standard arms. It is only read, checked first, and never sent anywhere. With none, or a broken one, our own player stands in and a
  "Use my skin" button goes to `/skins/`. (`'grug.mcskin.v1'` is something else: the agents' skin studio keeps its settings there.)
- **No scroll bar in the panel** (the owner's call): the choices of a tab are dealt out over pages (`deal()` in `maker.js`), turned with the arrows, the dots, a swipe or the Tab key.
  On its own Pack Shack page `static/pack-shack/still.js` deals them out instead, on a phone too, and lays out the whole page (PACK-SHACK.md, One screen).
- **One size in Tool** (`TOOL` in `viewer.js`): every tool as big as it is in the hand, so a hammer looks small next to a claymore. The longest settings of all 76 designs fit.
- **One camera in Player** (the owner's call, December 24, 2026): `CAMERA` in `viewer.js`, the same for every kind, design and size, and it never moves by itself. It stands as near as
  the normal sizes of all 76 designs allow in a swing; a blade or handle pulled out to its longest may pass the edge or a button. Dragging turns the player on the spot, a pinch or the
  wheel zooms, and a double tap or the reset button puts it all back.
- **Player**: the stance, the light sway and the six-tick swing are those of Java 1.20.1, and the tool sits where its own `thirdperson_righthand` puts it.
- **First person**: 70 degrees, the tool where `firstperson_righthand` puts it, on the right part of a 16:9 screen when the view is narrower. The game draws no arm
  while something is held, so there is none here. The swing is the one of hitting a block. After a hit on a mob or on air the game also drops the tool out of
  sight until it is ready again: left out, because nobody would see the swing.
- No picture of the game's is used anywhere: no Steve, no Alex, no block textures.
- Nothing is drawn while nothing moves, when the view is scrolled away or the tab is hidden. With reduced motion the player stands still and swings only when asked.

## The files people get

- **Resource pack**, Java 1.20.1 (`pack_format` 15; `finish` passes a later one when the pack needs it). No Bedrock: those tools need
  another output (attachables, geometry), and the finish page says so. Nobody has opened one in the game yet.
- **Game files**: one `.glb` for each tool, one mesh, one material, the texture inside with Nearest filtering and a two pixel border round
  every face, so smoothed edges and mipmaps never show a neighbor's pixels. One pixel at x8 is 2.5 cm. The origin is the grip,
  up is +Y, the front +Z. **They stand still**: moving effects, the pulsing glow and swinging cloth are flat animated planes that only make
  sense in Minecraft, so they are left out and the zip and the page say so.
- The hidden Grug Digital mark is **not** in these files: the owner hasn't decided.

## Slow devices

A tool takes 0.1 to 0.5 s at x8 on a laptop, up to 3.5 s at x16. When one takes more than 0.38 s the worker sends the unshaded tool first
(four times faster) and finishes it after, and drops work that nobody will see.
