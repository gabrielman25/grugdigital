# The shield maker (Pack Shack)

The editor on `/pack-shack/shields/shield-maker/`: classic, modern (police, SWAT, army) and scrap (road signs) shields at x8 and x16, Random, locks, a 3D view, and
drawing your own emblem, a switch to a custom shape, and
the real files behind "My pack". Everything on the site is built from here:

```
cd src/minecraft/shield-maker && npm install && node build.mjs     # writes static/pack-shack/shields/, never edit those by hand
node checks.mjs                                                    # every finished design, 200 random shields and the packs: about 20 s
```

| Part | What it is |
| --- | --- |
| `gen/` | The generator: settings and a seed in, the game's two shield pictures out. **An unchanged copy of the shield chat's (Sadie's) `gen/`: never edit it here.** Copied December 24, 2026, from her `shield-maker-3.zip` (sha256 `273a1829...`; its `gen/` is the same as in version 2). |
| `page/items.js` | What a shield in My pack is made of. `clean()` lets only known settings through: the pack is kept in the browser, where anything can change it. |
| `page/packs.js`, `worker.js` | The files a pack gets, made off the page's thread. `../pack-files.js` finishes the pack. |
| `page/maker.js`, `maker.css`, `viewer.js`, `rules.js` | The editor. It started as the shield chat's own page (`page/` in her zip), which the owner approved, in the sword maker's look. |
| `page/screen.js`, `screen.css` | **The page as one still screen** (the owner's call, December 24, 2026: no scrolling while you customize). See below. |
| `page/draw.js` | The pad for an emblem of one's own, 16 x 16 squares. Random never loses the last drawing. |
| `page/links.js` | Links to one exact shield. See below. |
| `page/hold.js` | Where the game puts a shield on the player, resting and blocking, and in first person. Plain matrices: other pages may use it. |

**It borrows from `../tool-maker/page/`**: the player and the skin (`player.js`, `skin.js`, `player.png`), the land (`world.js`), the drawing (`mesh.js`), the drop-down (`menu.js`)
and `maker.css`. After a change to one of those, run this build too, and look at the Player view.

## Taking in a newer generator

Replace `gen/` whole, run `build.mjs` and `checks.mjs`. New settings, colors, emblems, signs and finished designs show up in the maker by themselves. For new finished designs: a line each in
`../catalog/tags.json`, then `node ../catalog/make.mjs shields && python3 ../pack_shack.py`. A new group of settings needs its tab in `page/rules.js`, and so does a setting that does
nothing at times (`WHEN`). If her `page/` got something new, bring it into `page/maker.js` by hand. A shield is kept as its settings and seed, so old packs keep their shield as long as those give the same one.

## How it fits into Pack Shack

- **The game has one shield, so a pack holds one**: `shields/shield`, `{ t: 'shield', name, params: { seed, density, look }, pic }`. When the pack has another one, the page says so by the button
  ("A pack holds one shield. Yours has Old Oak."), the button reads "Replace it", and afterwards "Put it back" is there. In the page itself, never in a pop-up.
- Picking in the catalog leaves `{ start: id }` in `localStorage 'grug.packshack.shields.v1'`; the maker takes the design from `STYLES`. After "Add to my pack", Random or another pick is a new
  shield; one opened with the pencil stays the one that changes.
- `?skin=1` opens on Player, with the visitor's skin from `localStorage 'grug.myskin.v1'`, as in the sword maker.
- **One camera for each view**, the same for every shield. It moves only when somebody drags, pinches or uses the wheel.
- **Minecraft or Custom shape** (the owner's call, December 24, 2026): one switch over the picture, the same shield either way. It starts on Minecraft, which is the free pack. The custom shape is a body of
  our own (`gen/model.js`) and a **game file for the commercial license**: its button keeps the shield in the pack and opens the finish page with the license on (`PackShack.gameFile()` in `shack.js`).
  The code check is the site's own (`codes.js`, `license-table.js`), and the buyers' README is the tools' (`../tool-maker/shared/README.md`). With tools in the pack, their worker makes its zip first and this one adds the shield to it (`models()` in `page/packs.js`).

## One still screen

The catalog scrolls, the maker never does, at any size. `screen.css` is loaded with the maker's styles, so it only counts while the maker is open: the page is as high as the window, the footer and the small
stuff are away, and the bar at the bottom always has Pick another, the name, **Add more to your pack** and **Add to my pack**. The choices of a tab are dealt out over pages as high as the panel
(`pager()` in `screen.js`): arrows, dots, a swipe or the Tab key. All colors and emblems open in place of the tab. On a phone the picture is on top, the name and the seed are the first choice of the first tab.
Swap these two files when the makers get one shared layout. Try 1366 x 650, 390 x 664, 360 x 640 and a phone on its side.

## Links to one shield

After `/pack-shack/shields/shield-maker/`: `#seawarden-minecraft` (a finished design by its id), `#K7QX2-minecraft` (the random shield of that seed), `#K7QX2-x16-minecraft`, `#~seed.code-minecraft` (every setting).
`-shape` in place of `-minecraft` opens the custom shape. The same links as on the shield chat's own page; the asset store's shield pages use them, so **keep the address and the words**. `link(item, as)` writes the shortest one.

## The files people get

- `shield_base.png` (under a banner, without the emblem) and `shield_base_nopattern.png`, in `textures/entity/` and in `textures/entity/shield/`: the game moved them there in 26.1, and each version reads its own place.
- **Right from Java 1.20.1** (`pack_format` 15), so a shield never moves a pack to a later version; with wolf armor or a second animal it goes along to 1.20.5 (32). No Bedrock.
- No Minecraft picture was copied. Nobody has opened one in the game yet: "results may vary" stays on the finish page.
