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
