# Pack Shack (`/pack-shack/`)

Where people make a resource pack for Minecraft: they browse, pick, change it, and download one free pack that holds only
what they changed. The owner approved the look and the flow on December 24, 2026, and the same day had it made simpler (below). **Swords and tools
(`src/minecraft/tool-maker/README.md`), shields (`src/minecraft/shield-maker/README.md`), fire wands (`src/minecraft/wand-maker/README.md`), compasses and clocks (`src/minecraft/compass-maker/README.md`), armor and armor trims (`src/minecraft/armor-maker/README.md`), 3D headpieces (`src/minecraft/headpiece-maker/README.md`), guns, bows and crossbows (`src/minecraft/weapon-maker/README.md`), paintings (`src/minecraft/painting-maker/README.md`), horses (`src/minecraft/horse-maker/README.md`), shulker boxes (`src/minecraft/shulker-maker/README.md`), beds (`src/minecraft/bed-maker/README.md`), horse armor (`src/minecraft/horse-armor-maker/README.md`), totems (`src/minecraft/totem-maker/README.md`), pets and wolf armor (`src/minecraft/pet-maker/README.md`) are real makers with real downloads.** The others
are hidden until their tools are made.

| File | What it is |
| --- | --- |
| `static/pack-shack/data.js` | The categories, the makers and the **ready switches**. Start here. |
| `src/minecraft/pack_shack.py` | Writes every page, their titles and descriptions (`WORDS`), the pack ads (`SHOP`) and the sitemap. |
| `static/pack-shack/shack.js` | What depends on the visitor: My pack, the maker bench, the finish page, the code box. |
| `static/pack-shack/shack.css` | The section's own layout, on top of `static/grug/`. |
| `shack.css`, `shack.js`, `data.js`, `catalog.js`, `still.*` | Run `pack_shack.py` after changing any of them: the pages load them with a mark (`?v=`) made from what is in them, so nobody sees a new page with old styles. |
| `static/pack-shack/still.js`, `still.css` | One screen: the layout of every maker page, so that none of them scrolls (below). |
| `static/pack-shack/catalog.js`, `catalog/` | Pick one first: the catalog each maker opens on, its pictures and the settings the tools start with. Made by `src/minecraft/catalog/`. |
| `static/pack-shack/land/` | The landscapes behind about a third of the cards, listed in `src/minecraft/catalog/land.json`. See Landscapes in `src/minecraft/catalog/README.md`. |
| `static/pack-shack/pics/` | The pictures of real models on the banner and the cards, made by `src/minecraft/pictures/`. |
| `static/pack-shack/tools/` | The swords and tools maker, built from `src/minecraft/tool-maker/`. Loaded on its own page, and its worker on the finish page. |
| `static/pack-shack/shields/` | The shield maker, built from `src/minecraft/shield-maker/`. Its page is one still screen. |
| `static/pack-shack/armor/` | The armor and trims maker, built from `src/minecraft/armor-maker/`, with `fresh.js`, the worker behind the endless part of its catalog. |
| `static/pack-shack/paintings/` | The painting maker, built from `src/minecraft/painting-maker/`. One still screen, and pictures of the visitor's own that never leave the browser. |
| `static/pack-shack/wands/` | The fire wand maker, built from `src/minecraft/wand-maker/`, with its own `fresh.js`. |
| `static/pack-shack/horses/` | The horse maker, built from `src/minecraft/horse-maker/`, with its own `fresh.js`: up to seven horses, foals, donkeys and mules. A horse armor in the pack can be shown on it. |
| `static/pack-shack/totem/` | The totem maker, built from `src/minecraft/totem-maker/`: the visitor's own character as their totem. One in a pack. Its `fresh.js` is its worker. |
| `static/pack-shack/horse-armor/` | The horse armor maker, built from `src/minecraft/horse-armor-maker/`, with its own `fresh.js`. Its matching wolf armor is kept as the wolf armor maker's own thing. |
| `static/pack-shack/beds/` | The bed maker, built from `src/minecraft/bed-maker/`, with its own `fresh.js`, and `kinds.webp`, its menus' small pictures. |
| `static/pack-shack/shulkers/` | The shulker box maker, built from `src/minecraft/shulker-maker/`. One set of seventeen boxes a pack; its `fresh.js` only loads its `worker.js`. |
| `static/pack-shack/compasses/` | The compass and clock maker, built from `src/minecraft/compass-maker/`, with its own `fresh.js`. One page and one editor for both, and a catalog for each. |
| `static/pack-shack/headpieces/` | The headpiece maker, built from `src/minecraft/headpiece-maker/`, with its own `fresh.js`, and `shapes.webp`, the list of shapes. |
| `static/pack-shack/weapons/` | The gun, bow and crossbow maker, built from `src/minecraft/weapon-maker/`, with its own `fresh.js`, and `sheet.webp`, the small pictures in its lists. |
| `static/pack-shack/pets/` | The pets and wolf armor maker, built from `src/minecraft/pet-maker/`. Both pages and the finish page use it. |
| `src/minecraft/pack-files.js` | `pack.mcmeta`, `README.txt` and the zip: what every maker's worker finishes a pack with. |
| `static/pack-shack/codes.js`, `license-table.js` | The commercial license's code check. Loaded on `/pack-shack/finish/` only. |

`python3 src/minecraft/pack_shack.py` rewrites the pages, their search tags and the sitemap. Never edit the pages by hand.
Run it after changing `data.js`, the home page's footer or `static/itch-assets.json`. A new icon goes in
`src/brand/icons.txt` first (then `python3 src/brand/build.py`).

## The way through: five doors

The owner's call, December 24, 2026: five categories with "Coming soon" on three of them, and icons for pictures, left people not knowing what to pick. So:

- **The front page has nine doors, Animals, Swords and tools, Guns and bows, Shields, Flint and steel, Totems and clocks, Armor, Headpieces and Home**, three rows of three (`.ps-doors--9` in `shack.css`; `--8` is two rows of four, `--7` is three and four), with pictures of real models on them and on the banner. Everything else on it (Roblox to
  Minecraft, Grug Gold, the follow card) is small and under them. Don't put anything between the banner and the doors.
- **Swords and tools opens its maker at once.** A category with one maker on show has no page of its own; `/held-items/` goes to the maker.
- **Animals has one step more**, with three pictures: Pets, Cats (the same maker, opened on its cats) and Wolf armor. They are `doors` in `data.js`.
- **Only what works is on show**: `SHOW_SOON = false` in `data.js` keeps the unfinished makers and categories off every Pack Shack page and the sitemap: list none of them in the menu or on
  `/directory/`. Their words and settings all stay in `data.js` and `WORDS`. Their old addresses go to the nearest page that works (`forward()` in `pack_shack.py`).
- **Every maker opens on a catalog of finished designs** (the owner's call, December 24, 2026: "I always want them to start off with some sort of template"). People pick
  one, and only then get the maker, on that design, to change or to roll with Random. "Pick another" goes back, "Carry on with my last one" returns to unfinished work.
  How it works and which address shows what: the comment at the top of `static/pack-shack/catalog.js`. The makers' own code knows nothing about it.
- **Paintings, beds and shulker boxes share a door, Home** (December 25, 2026), as the animals do, so the front page gets no extra door.
- **Compasses and clocks have a button to each other** beside the title (`twin()` in `pack_shack.py`): they are one maker, and nobody would look for the clocks in the title's menu.
- **The armor, trims, gun and bow, fire wand, compass, clock, headpiece, horse, horse armor, shulker box, bed and pets catalogs have no end** (the owner's call, December 24, 2026: "an infinite scroll of like armor types"): under the finished designs new ones are made for as long as
  somebody scrolls, only those that fit the filters. See Endless in `src/minecraft/catalog/README.md`. A list gets this with `data-fresh`, the address of a worker (`FRESH` in `pack_shack.py`).
- **The catalogs look like the asset studio's store** (the owner's call, December 24, 2026: "we just need to have it look identical to how the asset page is going to be working"),
  which is laid out like itch.io so people can use the site from habit: filters on the left (Types, Styles or Patterns, Colors), "Top [Swords and tools]" with the other catalogs in a
  menu, sorting, a tag box with suggested tags, three lines under each picture, and the search in the bar. The card colors and the rule that hands them out are the studio's too.
  Keep the two in step: when the studio's browse page changes, change `.ps-store` in `shack.css` and `catalog()` in `pack_shack.py`. Left out here on purpose: price filters and
  License labels (packs are free). On phones the filters fold away behind a button.
- **On the cards, a one-color player uses each tool, close up**, with stiff arms that the tool shows through, and the animals walk, run and sit (the owner's calls, December 24, 2026). See Poses in
  `src/minecraft/catalog/README.md` before making a picture for a new design.
- "Add more to your pack", beside Add to my pack, opens small pictures of the other makers, and an empty My pack shows both doors.
- A new maker needs a picture of its real models (`pic` in `data.js`, `src/minecraft/pictures/README.md`), never an icon.

## One screen: a maker never scrolls

The owner's call, December 24, 2026: "I want it to be like a static page that doesn't have a scroll bar", and "add more to your pack ... stickied ... right next to add to my pack". Only
the catalogs scroll. `still.js` and `still.css` do it for every maker, from outside: the tools' own code (`tool-maker/`) knows nothing about it and needs no new build. `pet-maker/` writes the parts itself.

- **The model, the choices and a bar.** Side by side on a computer, the model over the choices on a phone. The bar at the bottom always shows Add to my pack, with "Add more to your
  pack" beside it.
- **What doesn't fit goes on a next page of choices**, never in a box that scrolls: arrows, dots, a swipe, the wheel or the Tab key turn them. Nothing is ever cut in two or left out.
- **What stood under the maker is behind two buttons in the bar**: the other makers behind "Add more to your pack"; the note that no pack was opened in Minecraft yet, the suggestions
  box and the footer behind the i. The note is written there and in `untried()` in `shack.js`: take both out together.
- **The site's one store** (`/store/`, December 25, 2026) shows every maker's finished designs beside Roblox's and the 3D models, and opens a maker's own page in a frame with `?in=store`: no bar, no
  way back, no footer, and "Pick another", "Add more" and My pack's pencils ask the store (`toStore` in `shack.js`). What it shows is `static/pack-shack/store.json`, by `store_feed.py`, which `pack_shack.py`
  and `src/brand/makers.py` run. **A new maker joins by itself**: finished designs in `catalog.json`, `ready: true` in `data.js`, a line in `src/brand/makers.txt`, a "Pick another" that presses
  `[data-again-pick]` and an "Add more" button that starts with those words. Its own words for the search are `SAYS` in `store_feed.py`. A second list on one maker's page (`VIEWS` in `pack_shack.py`) needs a
  picture `pics/makers/<list>.webp`. `store: false` in `data.js` keeps one out: compass and clock (the owner's call). The addresses of the makers never change: the store and itch.io pages link to them.
- **A new maker** writes the parts named at the top of `still.js` and gets all of it. One with a one-screen layout of its own goes in `OWN_SCREEN` in `pack_shack.py`.
- Check at 1366x768, 1920x1080, 390x844, 360x640 and 844x390, on every tab: the page is as high as the window, and every choice is on some page.

## Coming soon, and the stand-ins

**All of this sleeps while `SHOW_SOON` is false**: then every address shows only what works. Turn it on in a branch to try the stand-ins.


- On **grugdigital.com** a maker without `ready: true` says "Coming soon". Nothing can be added, downloaded or bought.
- On **any other address** (a branch preview, a computer) the stand-in makers work, so the whole flow can be tried, down to
  a "Pack ready" page that says no file was made. `?visitor` shows what grugdigital.com shows; `?standins` goes back.
- Every page is `noindex` and out of the sitemap until it works. A ready maker opens its own page, its category and the
  front page to search; the script does it. `/finish/` and `/done/` are a visitor's own pack and stay out.

- A stand-in never ends up in a real download: the "Pack ready" page names what was left out.

**When a maker works:** give it `editor` (the folder of its built files), `editions` and `slot` (where its things are kept: see `TOOL_SLOT`) in `data.js`. `shack.js`
then loads its `maker.js` into `#bench` and starts its `worker.js` for the downloads: do as `tool-maker/` and `pet-maker/` do (`window.PackShack`, and the worker's
`pack` and `part` jobs). **One download holds the things of every maker**: `make()` in `shack.js` asks each worker but the last for its part, and the last one adds its
own and makes the zip. The tools go last. Each part says up to which `pack_format` its files are right, and the pack takes the lowest.

**To release a maker:** give it `ready: true` and a `pic` in `data.js`, check its category's `by`, `act` and `pic`, run `python3 src/minecraft/pack_shack.py`, and add
it to `/directory/`. It comes on show by itself: a second maker in Held items brings that category's page back (give the category an `act` and a `pic` then, and
its pack ad in `SHOP` shows again). The commercial license has a switch of its own (`GAME_FILES.ready`), for when its itch.io page is public.

## Added, Saved, Removed

Nothing pops up over the page (the owner's call, December 24, 2026). `say()` in `shack.js` (the makers' `PACK.say` and `PACK.put`) has the button that was pressed say
the word itself, and puts a problem as plain text beside the button it is about (`GRUG.said` in the brand kit). What was taken out of My pack keeps its row, with Undo in
it, until the pack changes again or the drawer closes (`gone`). After a swap in a maker, Undo stands beside the button. Don't add a toast, a pill or a badge.

## Which Minecraft a pack is for

Java packs are made for **1.20.1** (pack_format 15). A pack with **wolf armor**, or with **more than one animal** for the wolves, moves up to **1.20.5**
(pack_format 32) as a whole: older versions have no wolf armor and only one kind of wolf (Bedrock: 1.20.80). The owner's calls, December 24, 2026. `GAME` and
`NEEDS` in `data.js` hold this, `gameFor()` in `shack.js` works it out, and the finish page and the "Pack ready" page say it. The worker writes the same `format`
into `pack.mcmeta`. From 1.20.5 there are nine kinds of wolf, each with its own picture: a pack with one animal writes it to all nine.
Newer versions move some pictures (armor worn by animals did in 1.21.2, as far as we know; check before building), so the page names the one version the pack was
made for and doesn't promise newer ones.

## The commercial license

$15 once, on itch.io (`GAME_FILES` in `data.js`). It covers every game file the buyer has made and will make with Pack
Shack: say so wherever the license is offered (the owner's call). The buyer gets a key file that makes a new code every hour; pasting a code
on the finish page opens the game files. The browser keeps that code for 30 days (`localStorage
'grug.packshack.license.v1'`) and checks it again on every visit. The site holds a fingerprint of each hour's code, never the
codes. **The secret and the key file never go in this repo: it is public.** They and the script that writes
`license-table.js` are kept by the owner's Pack Shack chat.

- **The table ends December 31, 2027.** After that no code works until a longer table is put here.
- Keep `ready: false` until the game files really download and the itch.io page is public.
- **Only things with game files count** (`GAME_FILES.makers`): a pack of pets doesn't show the switch, and a mixed pack's switch says which things it is for.
- No price on the switch; the price shows in its own card once it is on. The pack itself stays free.

## The "not opened in Minecraft yet" note

The owner's call, December 24, 2026: the finish page and the Pack ready page say that packs have not been opened in Minecraft
yet and results may vary. Take `untried()` out of `shack.js` when he says somebody has tried one.

## Rules

- **Minecraft is never the main name** (Mojang's usage guidelines): "for Minecraft" is fine. The "not an official Minecraft
  product" line stays on the front page and in the footer, and the pages must not look official.
- Money goes through itch.io and Gumroad only, as everywhere. No selling inside a maker or before the download.
- The address is `/pack-shack/`, not `/minecraft/` (the owner's call, December 24, 2026: safer under those guidelines).
  `/minecraft/` redirects to the skin converter, as before. The front page keeps one quiet door to the skin converter
  (`/skins/`), under the two doors. The old character editor isn't linked from here: the owner retired it to the menu's Legacy section (December 24, 2026).
  `/minecraft/view/` is the skin studio's mannequin frame: never remove it.
- Pictures of real models on the doors and cards. Everywhere else kit icons only, one colour an object, no drawn characters or cars, no stickers on covers, a few words a page.
