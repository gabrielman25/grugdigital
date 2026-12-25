# The pets and wolf armor maker (Pack Shack)

One editor for two pages: `/pack-shack/animals/pets/` (26 animals for the pet wolf, living, zombie or skeleton, plain or in one of 13 elements, accessories the game dyes, nine wolf
coats, eleven cat coats, cries) and `/pack-shack/animals/wolf-armor/`. Everything on the site is built from here:

```
cd src/minecraft/pet-maker && npm install && node build.mjs     # writes static/pack-shack/pets/, never edit those by hand
node checks.mjs                                                 # every color and pattern of every animal, armor, cats, cries: 15 seconds
```

| Part | What it is |
| --- | --- |
| `art/` | The pictures (`wolf-pets.js`), the cries (`sound.js`), Denise's own pack code (`pack.js`) and Harper's `coat-motion.js`, which can move a picture in the game. **Unchanged copies of the pets chat's files: never edit them here.** |
| `vendor/` | wasm-media-encoders 0.7.0 (MIT) with libvorbis (BSD): the game only takes `.ogg`, and browsers can't write it. Both licenses stay with it (`LICENSES.txt` on the site). |
| `moves.mjs` | **The switch for blinking and glowing pets: off.** See Movement below. |
| `page/maker.js`, `maker.css` | The page. It started as the pets chat's `src/page.js` and `maker.css`, version 2 of which the owner approved on December 24, 2026: the same tabs and pictures, fitted to My pack and to the site's one still screen (`static/pack-shack/still.js`: what doesn't fit goes on a next page of choices, nothing scrolls). |
| `page/items.js` | What a pet in My pack is made of. `clean()` lets only known things through: the pack is kept in the browser, where anything can change it. |
| `page/packs.js`, `worker.js` | Which files a pack gets, made off the page's thread. |
| `page/facts.js`, `fresh.js` | What the catalog's filters go by, and the endless part of the pets catalog, in a worker (Endless in `../catalog/README.md`). |
| `../pack-files.js` | `pack.mcmeta`, `README.txt` and the zip, shared with the tools maker. |

## Taking in newer art

The pets chat (Denise, `maker/` in that chat's files) keeps the only copy that changes. For a newer one: copy `share/wolf-pets.js`, `share/coat-motion.js`, `src/sound.js` and
`src/pack.js` over the ones in `art/` whole, run the build and the checks, and try both pages. New animals, colors, patterns, accessories and armor show up by
themselves. A pet is kept by its code, so old packs keep their pets as long as old codes give the same pet. If `src/page.js` changed there, bring the change
into `page/maker.js` by hand. Something about the art that has to change goes to that chat, not into this folder.

The pictures are built into more pages: afterwards also run `node build.mjs` in `../painting-maker/` (keep only its `pet.js`) and `../flow/` (the skin converter's pet step). `../horse-armor-maker/` uses the wolf armor: build it again when that art changes.

Copied on December 24, 2026: `wolf-pets.js` 1.6.0 (sha256 `6bc85634...`), `coat-motion.js` 1.0.0 (`9ab89fc4...`, byte for byte: horses use the same one), `sound.js` (`83626f9a...`), `pack.js` (`b501a483...`).
Every pet code, cat and suit from 1.4.0 gives the same picture, so none of the catalog's pictures from before changed.

## Movement: on pause

Pets can blink and elements can glow, but only through a small shader in the pack: the game has no flipbooks for animals. Nobody has tried that shader in Minecraft yet, so on December 24, 2026 the owner put it on
pause. `MOVES` in `moves.mjs` is `false`: the preview stands still too, the pack has no shader files, and `coat-motion.js` isn't in what the site loads. To bring it back, set it to `true`, run the build, and:

- the preview blinks and glows slowly, never flashing, and stands still for visitors who ask for less motion;
- `page/packs.js` puts 13 shader files and eight `motion_*` folders in the pack, and hands the folders to `finish()` in `../pack-files.js` as `overlays`. They don't change which versions the pack is for;
- **before a second maker brings the same shader (horses), `finish()` has to keep each folder in `overlays` once.** The files themselves are the same, so they already end up in the pack once.

## How it fits into Pack Shack

- My pack keeps **settings and a small picture**, by what they change: `pets/wolf` (every wolf without a pet of its own), `pets/wolf_ashen` and the seven other coats,
  `pets/collar` (accessories, only when they are more than the plain collar), `pets/cries`, `pets/cats` (all eleven coats and their collar), `pets/cries_cat`,
  `wolf-armor/wolf_armor`. `PET_SLOT` in `data.js` names them.
- The button adds or saves everything on show for the wolves, or for the cats. The page follows My pack when something is taken out there, unless it has changes
  that wait to be saved. "Another animal" puts one on the next wolf coat. When `pets/wolf` is taken out, the next animal takes its place (`first` in `data.js`).
- The Pets page and the Wolf armor page change the same suit: a pack holds one.

## The files people get

- **One animal: Java 1.20.1** (`pack_format` 15). **Wolf armor, or a second animal, makes the whole pack 1.20.5** (32), the owner's rule: `NEEDS` in `data.js`. `supported_formats` ends at 34
  (1.21.1), because later versions want the sounds another way. A pack with nothing but wolf armor from here goes up to 104: its picture is in the newer place too (`entity/equipment/wolf_body/`). No Bedrock.
- Only tame wolves change (`wolf_tame.png` and the eight others). A pack with wolves always gets a collar picture, so the pet looks as it did on the page. Cries change for wild wolves too.
- A pack with one tiger holds the same pictures and sounds as the one the pets chat's page made.
- **No game files and no commercial license**: these are pictures on Minecraft's own shapes. The license switch hides in a pack of pets, and says what it is for in a mixed one.
- Nobody has opened one in the game yet.
