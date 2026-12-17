# Block Worlds (`/agents/worlds/`)

Maps of themed zones out of whole blocks, for Roblox simulators, made by one command that any AI agent can run.

- `tool/` is the whole tool, published as `/agents/worlds/tool.zip`. `world.py` is the command line; `python3 tool/world.py -h`.
  - `blocks.py` the block list and its textures (`data/atlas.png`, Pixel Perfection by XSSheep, CC BY-SA 4.0); `bake.py`, `kitbake.py`, `glb.py` turn blocks into meshes with shared 1024 x 1024 sheets.
  - `kit.py` is the one set of pieces (ground, floors, walls, pools, gates, hazards); `pieces.py` furniture, `outdoor.py` things that stand on open ground, `borders.py` scenery.
  - `themes.py` makes new themes from a spec, and knows which built-in theme everyday words mean (`WORDS`).
  - `templates.txt` the blank rooms. `build.luau` the Roblox build script's template. `viewer.html` the preview's template. `out.py` writes the files.
  - `gen.mjs` the layouts, bundled from `web/` by `build_js.sh`.
- `web/` has the layout (`worldgen.js`, `course.js` obstacle rooms, `border.js` scenery) and the preview (`viewer.js`, `play.js` the play mode, `crowd.js` the simulated players, `page.html`).
- `/worlds/` is the Map Maker, the editor: the preview with `web/edit.js` (selecting, dragging, scaling, turning, undo, keys, sidebar, search, downloads),
  `web/board.js` (what is on the map: the generated pieces stay in the background until freed by a double-click; everything else is an item `{id,n,x,y,z,a,s}`,
  floors `{w,h}` in sections), `web/store.js` (maps kept in the browser), `web/edit.html` and `web/edit.css`. `tags.py` has the groups and the search words.
  Models always rest on the ground and only turn left and right. Build it with `pack.py <folder>` and copy `<folder>/editor` to `/worlds/`. It works like Canva on purpose: keep its habits.
  It wears the brand kit (`/static/grug/grug.css`, blue accent, purple only for what is selected; `pack.py: icons()` takes the icons from `src/brand/`).
- `web/start.js` is the way in, one question on the screen at a time: Draw a world, Surprise me (how big, what kind, which themes), Pieces, My maps.
- `web/blue.js` is the blueprint: free-form paint on a 24 x 18 sheet; a square (3 x 3 tiles, 135 studs) takes the colour that covers most of it; the generator's
  real rooms, gates, paths and props are inked in, so Build makes exactly what is drawn. `LEGEND` has each theme's colour and icon.
- `web/drawn.js`: `settle()` makes buildable zones of the squares (slips of the brush join their neighbour, thin patches get one broad place, islands are joined by a
  road), `arrange()` lays out zones of any shape with second ways round. `world(..., { map, kind })` builds them; without `map` the square zones are as before.
- **Speed** (`web/skin.js`, data from `blocks_data.py` in `p/blocks.txt`). A world is a volume of blocks, one byte each, and only its skin is drawn: one quad for every flat
  stretch, the shader looks up the block. Four sizes: whole blocks with real models near you (`DM`), whole blocks only, then blocks of 2, 3 and 5. Far tops are
  coloured from `uRoof` (its alpha is the height under which a spot is in shadow); near shadows are a 1024 map close round you, redrawn only when something moved.
  A still world draws no frames at all. `pace()` lowers the pixel ratio only if the card is really slow. Pieces whose blocks are unknown fall back to one mesh each.
  Worst case (the whole sheet painted, 31,700 pieces), Intel UHD 730, December 2026: overview 156 ms a frame before, 3.2 after, with 0.76 the cost of sky and floor alone.
  Lessons: no `flat` varyings (Direct3D adds a geometry stage), no timer queries in normal running (they stall), no MeshStandardMaterial over big areas.
- `test.py [how many]` makes random maps and checks every one: no two things in one place, standing or moving; every obstacle room can be crossed both ways; every zone has a guarded way in and a way out; closing any one doorway never cuts anything off. Every other map it makes is a drawing. Run it after any change to `web/` or the pieces.
- `pack.py <folder>` bakes every theme and the preview with all of them.
- `GUIDE.md` is published as `/agents/worlds/claude.md` and goes in the tool's zip. `skill/block-worlds/SKILL.md` is the Claude skill
  (`/agents/worlds/block-worlds.zip`). Keep the two, `world.py -h` and the page in step.
- `build.py` writes `/agents/worlds/` (`--kits` also rebuilds the downloads). Then run `python3 src/seo/seo_head.py`.
- `check.py <folder>` compares the placements in a map's Roblox script with its `map.glb`.

The owner's rules for the look: only whole blocks on the block grid; kit textures used as they are; no text in the world; every zone is a
square with one flat outer wall; open ground that feels like the place but is left for the game (props along the sides, one or two in each quarter,
sometimes four to eight in one); rooms big enough for a third-person camera; zones joined in a loop with an obstacle room at the entrance to each; no dead ends anywhere (obstacle runs come back to the open ground, rooms have two ways out); sections never
rotated (turned copies are baked in `bake.py: every_way`); varied floors; nothing overlapping; never stalls, chests or piles; hazards are small, red or striped, and leave room to walk.
