# Grug Accessory Generator: guide for Claude and other agents

https://grugdigital.com/agents/accessories/ makes **themed sets of accessories** for Roblox-style characters and everything
an itch.io pack page needs for them, in the browser, from code. One call makes the set; one call downloads the kit.

**What you hand over:** `<slug>-itch-kit.zip`, holding

| File | What it is |
| --- | --- |
| `upload/<slug>-full.zip` | every piece as a `.glb` (one mesh, one texture) and a `README.txt` |
| `upload/<slug>-free.zip` | the first few pieces, for the page's free demo |
| `media/cover.gif`, `media/cover.png` | the itch.io cover, 630 x 500: six pieces on vibrant colours, the Grug Digital logo below; turning, and still |
| `media/all.gif` | every piece in the pack, turning: goes at the top of the description |
| `media/screenshot-1.png` … | 1280 x 720 screenshots, eight pieces each |
| `page.md` | the page's settings, tags and words, ready to copy |

You never render, crop, assemble or encode a picture yourself.

## 1. Open it

It needs a real browser (WebGL). Open the page and run `await GrugAccessories.whenReady`.

## 2. Make the set

```js
await GrugAccessories.makeSet({ name: 'Deep Sea', theme: 'ocean', count: 12 })
```

- `theme`: a built-in one (`GrugAccessories.themes()` lists them: valentines, christmas, halloween, sweet, classic,
  ocean, forest, night), **or your own**, which is how you make any theme the person asks for:
  ```js
  theme: { label: 'Desert Nomad', cols: ['#c98a2b', '#6b4428', '#efe6cf', '#14a3a0', '#8a1c2b'], metal: ['#c3743e', '#d4af37'], charm: null }
  ```
  `cols`: three to six colours that say the theme (a main, a second, a light, a dark, an accent). `metal`: one to
  three metals for chains, frames and blades. `charm`: `'valentines'` (hearts, roses, bears), `'christmas'`
  (trees, snowflakes, candy canes), `'halloween'` (bats, ghosts, pumpkins) or `null` for mostly plain beads and shapes (a charm can still turn up: reroll it if it is off-theme).
- `count`: 1 to 48. Twelve fills a cover and two screenshots.
- `kinds`: leave it out for a mix, or name them for a pack of one thing: `kinds: ['eyewear']` (a goggles pack),
  `['necklaces', 'earrings']` (jewellery). Kinds: `eyewear`, `earrings`, `necklaces`, `sound` (headphones), `purses`
  (bags), `back` (swords).
- The same `name` (or `seed`) and theme always make the same set.

It returns `{ name, theme, items: [{ i, kind, name, triangles }] }`.

## 3. Look once, fix what's off

The page shows every piece turning on a white mannequin with the classic Roblox cylinder head. **Take one screenshot of the page** and check that each
piece reads as what it is and suits the theme. Then, only where needed:

| Call | Use it when |
| --- | --- |
| `await GrugAccessories.reroll(i)` | a piece is dull, hard to read or too like another |
| `GrugAccessories.remove(i)` | it doesn't belong |
| `await GrugAccessories.add(kind)` | the set needs one more of a kind |
| `await GrugAccessories.add('eyewear', { name, design: {…} })` | you want a particular pair of glasses or goggles |
| `GrugAccessories.design(i)` then `await GrugAccessories.update(i, { … })` | change a few things about one piece (its colours, for example) and keep the rest |
| `GrugAccessories.rename(i, 'Coral Reef Goggles')` | the generated name is off-theme. `rename(null, 'Pack name')` renames the set |
| `GrugAccessories.move(i, to)` | put the best six first: they are the cover |

Names go on the files and the page, so make them fit the theme. Glasses designs take: `shape` (round, oval, rect,
square, cateye, aviator, trap, hex, octa, heart, star, cat, visor), `build` 0 to 1 (goggles with a strap from 0.66),
`frame`, `tint`, `strap` (hex), `dark` 0 to 1 (0.55 and up reads as sunglasses), `mirror` 0 to 1, `finish` (matte,
gloss, metal, crystal), `tilt` 0 to 1 (pushed up on the head). For the other kinds read `design(i)` and change its
colour keys.

One more screenshot after the fixes is enough. Don't screenshot piece by piece.

## 4. Download the kit

```js
await GrugAccessories.kit({ free: 3, title: 'Deep Sea Accessories',
  tags: ['accessories', 'roblox', 'r6', 'low-poly', '3d', 'characters', 'asset-pack'],
  blurb: '12 ocean accessories for Roblox-style characters: …' })
```

Every key is optional (`free` defaults to 3; the tags and words have sensible defaults). It saves
`<slug>-itch-kit.zip` to the browser's Downloads folder and returns the list of files inside with their sizes.
`{ download: false }` builds it without saving; `GrugAccessories.lastKit().files` then holds `[{ name, data }]`.

Unzip it and read `page.md`: it has the settings and the words for the itch.io page.

## The files

Each `.glb` is one mesh with one texture, in studs (1 unit = 1 stud), **made for the classic Roblox R6 character**:
the cylinder head (1.25 studs across and tall) and the 2 x 2 x 1 torso. The origin is the character's
HumanoidRootPart (3 studs up) and it faces -Z. (The Avatar Studio's own head is a wider rounded block: pieces for
those characters are worn in the studio, not taken from here.) `asset.extras.wornOn` says `Head` or `Torso`. Under 4,000
triangles each.

## API reference (`window.GrugAccessories`)

| Call | What it does |
| --- | --- |
| `whenReady` | Promise: the engines have loaded |
| `kinds` / `themes()` | the six kinds / the built-in themes with their colours |
| `makeSet({ name, theme, count, kinds, seed })` | make a set (replaces the one on the page) |
| `list()` | `[{ i, kind, name, triangles }]` |
| `add(kind, { design, name, seed }?)` / `reroll(i)` / `remove(i)` / `clear()` | change the set |
| `design(i)` / `update(i, design, name?)` | read a piece's design / change keys of it |
| `rename(i, name)` | rename a piece (`i` null: the set) |
| `move(i, to)` | reorder: the first six are on the cover, the first `free` are the free download |
| `shot(i, frame?)` | one picture of a piece as a PNG data URL (frame 0 to 15 of its turn) |
| `files()` | the `.glb` files: `[{ name, data }]` |
| `kit({ title, slug, free, price, tags, blurb, bullets, download })` | build and download the itch.io kit |
| `help()` | this, in a few lines |

## Good manners

- The itch.io page is always saved as a **Draft**: the owner publishes it himself.
- Answer itch.io's AI disclosure honestly: Yes (Graphics, Code). Never tag a generated pack "No AI".
- Every set here is made from Grug Digital's own generators, the Events Icon Pack by gvesster (charms), the Modular
  Sword Kit by MilkAndBanana (CC0) and Kenney's pattern pack (CC0). Don't claim a pack is hand-modelled.
