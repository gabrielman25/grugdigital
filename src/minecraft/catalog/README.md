# The finished designs people pick from first

Every maker in Pack Shack opens on a catalog: 76 swords and tools, 52 animals, 11 cats, 24 suits of wolf armor (the owner's call, December 24, 2026).

```
node src/minecraft/catalog/make.mjs && python3 src/minecraft/pack_shack.py      # half a minute. Needs Python with Pillow, nothing to install
```

Run it after a change to `tool-maker/gen/`, `pet-maker/art/` or the lists in `make.mjs`. It uses the makers' own code, so a picture shows what the maker opens on.

| File | What it is |
| --- | --- |
| `make.mjs` | Which designs there are. Tools: every design of the Design tab. Animals: each animal's first look, and a second one (`SECOND`). Cats: the game's eleven. Armor: three of each design (`SUITS`). |
| `tags.json` | Written by hand: each design's styles and tags, and the tags to suggest. A new design needs a line here (`make.mjs` says which have none). Armor needs none: its pattern and metal are its tags. |
| `catalog.json` | Written by it: names, groups, ids, tags and colors. `pack_shack.py` puts them into the pages. |
| `static/pack-shack/catalog/` | Written by it: the pictures, and `tools.js`, the settings each tool starts with. An animal, a cat and a suit are their own code. |
| `static/pack-shack/catalog.js` | Written by hand: shows the catalog or the maker, and hands the pick over. Read the comment at its top. |

The pick is handed over in the makers' own saved state (`grug.packshack.tools.v1`, `grug.packshack.pets.v1`). When a maker changes what it keeps there, look at `tools()`,
`pets()` and `armor()` in `catalog.js`. A picked tool is always a new one, on the next free item. A picked animal becomes the main one, and those already in the pack move to the other wolf coats.

**Colors.** A tool's color names come from its picture (`colors()` in `make.mjs`); an animal's, a cat's and a suit's from the names they already have (`COAT`, `ALSO`, `ARMOR`). `hex` picks the
card's background, by the asset studio's rule: `card_colors()` in `pack_shack.py` for the page as it loads, `paint()` in `catalog.js` after a filter. The two must stay the same.
