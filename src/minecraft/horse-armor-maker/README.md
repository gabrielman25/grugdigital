# The horse armor maker (Pack Shack)

The editor on `/pack-shack/animals/horse-armor/`: painted armor for Minecraft's horse. 30 designs in 6 kinds, 20 colors, 11 patterns, 20 emblems, 240 finished ones, x8 and x16, Random, locks, the matching wolf armor,
and the real files behind "My pack". Everything on the site is built from here:

```
cd src/minecraft/horse-armor-maker && npm install && node build.mjs     # writes static/pack-shack/horse-armor/, never edit those by hand
node checks.mjs                                                         # links, names, filters, packs, pictures: two seconds
for i in 1 2 3 4; do node gen/tools/checks.mjs $PWD/../pet-maker/art/wolf-pets.js $i/4 & done; wait     # the generator's own: under a minute
```

| Part | What it is |
| --- | --- |
| `gen/` | The generator: a code in, the pictures of the armor out, and a small painter that draws the horse. **An unchanged copy from the horse armor chat: never edit it here.** Copied December 25, 2026, from its `horse-armor-1.zip` (sha256 `586d92ab...`), without the tools that make its sample pictures. `package.json` is ours: these files are CommonJS. |
| `gen/shared/HORSE-SHAPE.md` | Where every number of the horse's shape comes from. |
| `page/names.js` | What an armor is called: `title()`. Pairs of words that are a game's, a film's or somebody's name get another word here ("Crimson Caravan" reads "Crimson Wayfarer"). Use this one, not the generator's. |
| `page/items.js` | What a horse armor in My pack is made of. `clean()` lets only what the maker knows through: the pack is kept in the browser, where anything can change it. |
| `page/packs.js`, `worker.js` | The files a pack gets, made off the page's thread. `../pack-files.js` finishes the pack. |
| `page/maker.js`, `maker.css` | The editor, on one still screen: the horse armor chat's own page, with Pack Shack's bar and My pack in place of its download. Everything starts with `ha-`. |
| `page/work.js`, `draw.js` | The pictures: the big view is drawn on the page, the small ones by up to three workers, or by the page where it may start none. No WebGL. |
| `page/fresh.js`, `facts.js` | The endless part of the catalog, and what the filters know. See `../catalog/README.md`. |
| `page/links.js` | Links to one exact armor. See below. |

## How it fits into Pack Shack

- **One of the four doors on the Animals page.** A pack holds up to four: `horse-armor/leather`, `iron`, `gold`, `diamond`, each `{ t: 'horse-armor', name, params: { code, size }, pic }`. A code is `design.color.pattern.seed`, with an emblem behind it when it has one.
- **The four slots are one set.** The maker shows what the pack holds; a picked card goes into the first slot that is free there (iron, gold, diamond, leather) and says so when it takes another one's place. "Add to my pack" puts all filled slots in, and an emptied slot comes out.
- **Matching wolf armor** (the paw button, for the eight designs that a wolf has too) goes into the pack as the wolf armor maker's own thing, `wolf-armor/wolf_armor`, marked `with: 'horse'`. **What the visitor made on the wolf armor page wins:** saving
  there leaves no such mark, and then this maker never touches it and says "Your own wolf armor stays". Wolf armor moves the pack to Java 1.20.5 (`NEEDS` in `data.js`).
- **The catalog's horse is one solid light gray** (the owner's call, December 24, 2026), and so is the one in the maker, unless My pack holds a horse of the visitor's own: then it wears the armor ("My horse" switches). Its picture comes from the horse maker's worker, and the horse maker gets the armor's from ours (`tex: true` in `page/work.js`).
- **The camera only moves when somebody drags, pinches or uses the wheel**, or turns Walk or Spin on.
- **Dye** only shows how leather looks dyed. Up to 1.21.10 a dye colors the whole leather armor, from 1.21.11 only its second color: the switch on the picture shows both.
- A picked card leaves `{ start: id }` in `localStorage 'grug.packshack.horse-armor.v1'`.
- **No commercial license**: it is a picture on the game's own horse, not a shape of our own.

## Links to one armor

After `/pack-shack/animals/horse-armor/`: `#storm-ironside-horse-armor` (a finished one by its id), `#dragon.jade.flames.812-horse-armor` (any code), `#dragon.jade.flames.812-x8-horse-armor` (at x8). **Keep the address and the words**: other pages link here.

## The files people get

- **Right from Java 1.20.1** (`pack_format` 15) to format 104. `textures/entity/horse/armor/` is read up to 1.21.1, `textures/entity/equipment/horse_body/` from 1.21.2 on; both are in the pack. From 1.21.11 (format 75) leather is made of two pictures:
  those are in the overlay folder `horse_75/`. No other maker may use that name. No Bedrock.
- No Minecraft picture was copied. **Nobody has opened one in the game yet**: "results may vary" stays on the finish page. What to look at first: the horse's eyes under a face plate, a 128 x 128 picture (x16), leather before and after 1.21.11, the neck.

## Taking in a newer generator

Replace `gen/` (keep `package.json`), run `build.mjs` and both checks, then `node ../catalog/make.mjs horse-armor` and `python3 ../pack_shack.py`. Look over new words for names that belong to somebody. Art changes belong to the horse armor chat.
