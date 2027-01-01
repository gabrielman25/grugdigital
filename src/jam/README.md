# The Asmongold AI Game Jam kit's page (`/asmongold-game-jam/`)

A promo page for the owner's free kit: one click (`unlocked/`) opens the site's downloads until the jam ends, February 1, 2027 (`src/jam-kit/README.md`).
The page is written by hand: `asmongold-game-jam/index.html` (its settings are in the comment at its top), `jam.css`, `jam.js`.

**After the jam:** the page says by itself that the kit has ended (`data-ends`). Take out its card on the home page, its entry at the top of
`MENU` in `static/grug/menu.js`, and the line on `/directory/`.

**The count:** 13,968 rows in `asset-studio/stock.json`, no two alike, of 702 kinds. Many are variants of one design, so never write "different designs".
The tiles' counts are sums of the same rows (`cats.py`).

**Words that are settled:** "human slop" (the owner's joke), always with the line that AI helped build the generators. Never "no AI" or "100% human-made".
No picture, voice or logo of Asmongold, and none of the jam's.

**The pictures** are the kit's own PS1 models. `node gen.mjs chest:5 crown:0 …` runs the Asset Studio's generators and saves GLB files; `geng.mjs` does the same
in gold (coins, bars). `scene.py <wide|tall|og> out.png 1` builds the hoard in Blender (the `bpy` package, 4.2) and renders it; `og.py` writes the words on the
share picture; `assets.py` cuts the rows of models, the chests and the office rooms. Paths in them are the ones of the session that made them (`/tmp/w`).

`unlocked/`: `core.mjs` + `chest.mjs` make the chest at twelve lid angles, `lid.py` renders them, `atlas.py` picks one model per kind for the wall, `unlocked.py` writes the three pictures.
