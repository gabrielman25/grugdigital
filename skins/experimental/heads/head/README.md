# The heads' wardrobe

Every piece is drawn by code on the skin's own pixels, at 16x (128 x 128 file) and 8x (64 x 64). Nothing here is a picture.

| File | What it holds |
| --- | --- |
| `index.js` | the settings of a head (`HEAD`), `drawHead(skin, H)`, `drawNeck` |
| `hats1.js`, `hats2.js`, `hats3.js` | the hats, joined in `hats.js` (`HATS`); the glasses are in `hats.js` too |
| `hatkit.js` | what hats are drawn with (`Kit`), the patterns (`PATTERNS`) and which hat may wear which (`allowed`) |
| `hair.js`, `hair2.js` | the hair styles, and each style's shelf and search words (`HAIR_INFO`) |
| `face.js`, `neck.js` | eyes, brows, mouths, beards, marks, earrings; necklaces, scarves and ties |
| `catalog.js` | shelves, search, names, and any number of looks of every design: `items`, `look`, `endless`, `nameOf` |
| `random.js`, `match.js` | a head by chance, and one that goes with the clothes |

- **Ids and names stay.** Pages keep ids in links and in saved heads. Add, never rename.
- **A new hat** is one entry in a `hats*.js`: `name`, `shelf`, `words` (search), `c` (its three best-known colors), `pals` (the color sets it may come in), `pats` (the patterns, by group),
  `emblems` if a badge fits its front, and `art(k, H)`. The catalog, the search and the random heads find it by themselves.
- **Art is drawn once, at 16x.** The kit works out 8x from it, and paints cloth and patterns anew at that size. Look at both: `Kit` takes `S` where 8x needs its own drawing.
- **The format has no room for a wide brim**: a head is an 8 x 8 x 8 block with one raised layer half a pixel out. Brims, horns and ears are painted, or stand out by that half pixel.
  Crowns are painted flat and only the brim is raised, so that the brim shows.
- **Badges are plain shapes and numbers of our own**: no brands, no characters, no red cross, no 88.
- Everything comes from seeds (`rng`), so the same settings always give the same pixels.

The converter's catalog (`/skins/kit/catalog.js`) reads all of this when the page runs: a new design in `HATS`, `HAIR` and the others shows up there by itself,
with its shelf, search words, patterns and looks from `catalog.js`. The extension's panel (`../heads.js`) uses the same drawing.
