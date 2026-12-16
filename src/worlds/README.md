# Block Worlds (`/agents/worlds/`)

Maps of themed zones out of whole blocks, for Roblox simulators, made by one command that any AI agent can run.

- `tool/` is the whole tool, published as `/agents/worlds/tool.zip`. `world.py` is the command line; `python3 tool/world.py -h`.
  - `blocks.py` the block list and its textures (`data/atlas.png`, Pixel Perfection by XSSheep, CC BY-SA 4.0); `bake.py`, `kitbake.py`, `glb.py` turn blocks into meshes with shared 1024 x 1024 sheets.
  - `pieces.py` (rooms, furniture), `make.py` + `rooms.py` (obstacle rooms, moving pieces), `borders.py` (scenery), `zones.py` (ground, gates, the outer wall, stands) hold the twenty themes.
  - `themes.py` makes new themes from a spec, and knows which built-in theme everyday words mean (`WORDS`).
  - `templates.txt` the blank rooms. `build.luau` the Roblox build script's template. `viewer.html` the 3D preview page's template.
  - `gen.mjs` the layouts, bundled from `web/`: `cd src/worlds/web && npx esbuild gen.mjs --bundle --platform=node --format=esm --minify-whitespace --outfile=../tool/gen.mjs`.
- `GUIDE.md` is published as `/agents/worlds/claude.md` and goes in the tool's zip. `skill/block-worlds/SKILL.md` is the Claude skill
  (`/agents/worlds/block-worlds.zip`). Keep the two, `world.py -h` and the page in step.
- `page/index.html` is the page. `web/` holds the sources of the live preview (`viewerz.js`, `pagez.html`, three.js) at `/agents/worlds/preview/`.
- `build.py` writes `/agents/worlds/` (`--kits` also rebuilds the downloads). Then run `python3 src/seo/seo_head.py`.
- `check.py <folder>` compares the placements in a map's Roblox script with its `map.glb`.

The owner's rules for the look: only whole blocks on the block grid; kit textures used as they are; no text in the world; every zone is a
square with a big clear space nothing is placed on, scenery in the rest and one flat outer wall; sections never rotated (turned copies are baked in `bake.py: every_way`, so textures run on); props only where they set the theme, never stalls, chests or piles; hazards are small, red or striped, and leave room to walk.
