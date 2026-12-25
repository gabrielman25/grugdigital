# The horse maker

`/pack-shack/animals/horses/`: a catalog without an end, then a maker on one still screen. The generator is Harper's (the horse chat), its page's twelve menus too; the bar, My pack and the catalog are Pack Shack's.

```
npm install && node build.mjs      # writes static/pack-shack/horses/
node checks.mjs                    # every choice, link and pack. Half a minute
```

| What | Where |
| --- | --- |
| the generator: coats, names, the endless list, the pack's files, the 3D view | `gen/`, **an unchanged copy**. A change goes back to Harper's chat. Its own page, its tools and its pictures are left out |
| a horse in My pack: `horses/horse_1` to `horse_7`, `{ code, size, foals, donkeys }` | `page/items.js`. The code is a whole horse in one line, and the same line makes the same horse again |
| the 240 finished ones | `page/finished.js`, picked by `finished.mjs` out of the generator's own list. Then `node ../catalog/make.mjs horses` |
| the menus, and what each choice changes | `page/choices.js` |
| the page | `page/maker.js`. Its look is the horse armor maker's `maker.css` with `page/maker.css` behind it |
| the big view, with a horse armor on top | `page/view.js` |
| what goes into the pack | `page/packs.js` |

## Good to know
- **The game has seven coats and a pack can't pick out one horse.** One horse in the pack goes on all of them, more share them out in order. The bar and My pack say which horses show it (`shows()` here, `HORSE_SLOT` in `static/pack-shack/data.js`: keep them the same).
- **A horse is settled before anybody sees it** (`write()`): the generator picks a few things afresh when a choice is held on to, so an unsettled horse would change a little on opening. Every code is settled, the catalog's too.
- Two choices the generator only takes on some coats are put in by `design()`: the hair of a paint or splash coat, and the feathered hooves of a wild one.
- **Size, foals, donkeys and mules hold for the whole pack**, so every horse says the same. Foals have pictures of their own from Minecraft 26.1 on; before that they wear the grown horse's.
- **They stand still** (the owner's call, December 24, 2026: no movement for animals until it is tried in Minecraft): no shaders, no folders for some versions, nothing on the page. `gen/` can paint movement with a file that isn't here.
- **Java 1.20.1 is enough** (formats 15 to 104), so horses are not in `NEEDS`. The generator's own `pack.mcmeta`, `pack.png` and `README.txt` are left out: `../pack-files.js` writes those.
- **With a horse armor in the pack** the horse can wear it here (the shield button), and the horse armor maker shows the visitor's own horse ("My horse"). Each asks the other's worker for the picture (`tex: true`). No file is written by both: `checks.mjs` looks.
- Not opened in Minecraft yet, so the finish page keeps its "Results may vary".
- Names are plain words: checked against brands, games and films on December 25, 2026.
