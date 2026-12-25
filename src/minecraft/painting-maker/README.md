# The painting maker (Pack Shack)

The editor on `/pack-shack/home/paintings/`: a picture of the visitor's own, or a ready-made one, in a frame of their own, in the place of any of the game's paintings. x8, x16 (the start) and x32,
a wall view with the player next to it, and the real files behind "My pack". The owner asked for it on December 24, 2026: upload any picture, choose which of the paintings it goes on, shown as blank
canvases (never the game's own pictures), frames from a generator, and presets from Grug's own generators (landscapes, portraits, places, one thing on a table).

```
cd src/minecraft/painting-maker && npm install && node build.mjs     # writes maker.js, worker.js, easel.js, me.js, pet.js, step.js, maker.css and player.png in static/pack-shack/paintings/: never edit those by hand
node checks.mjs                                                       # frames, paintings, packs and the lists that have to agree: a few seconds
```

| Part | What it is |
| --- | --- |
| `gen/frame.js`, `spec.js` | The frame generator: 11 shapes, 14 materials, 17 carvings, corners, middles, weather. `STYLES` are the finished ones, `random()` rolls one that belongs together. It is drawn for the size it is used at, so what you see is what you get. Colors, icons and the random numbers are the shield maker's (`../shield-maker/gen/`). |
| `gen/picture.js` | A picture into its frame at the game's size: the true average of what lies under each pixel, made crisper, then brought down to a few colors. `focus()`: a face is looked at closer up on a small canvas and at x8. |
| `gen/canvases.js` | The game's 26 paintings of 1.20.1, as names and sizes. `PAINTING_SLOT` in `static/pack-shack/data.js` has the same list. |
| `gen/gallery.js` | The 54 ready-made ones: what each is of, its seed, its canvas and its frame. |
| `gen/back.js` | The one back that all paintings share. The game takes their thin sides from it too. |
| `page/maker.js`, `viewer.js`, `maker.css` | The editor and the wall. The layout is the shield maker's still screen (`../shield-maker/page/screen.js`, `.css`); the drop-down, the player and the skin are the sword maker's. After a change to those, run this build too. |
| `page/photo.js`, `store.js` | A picture of the visitor's own. See below. |
| `page/me.js`, `pet.js` | The visitor's Roblox character from the skin converter, with their pet and close up, as the first pictures. See below. |
| `page/easel.js`, `subjects.js` | Makes new ready-made pictures. See below. |
| `page/items.js`, `packs.js`, `worker.js` | What My pack keeps, and the files a pack gets. `../pack-files.js` finishes the pack. |
| `art.mjs`, `cards.mjs` | The ready-made pictures (`static/pack-shack/paintings/art/`), and from those the small ones and the catalog's cards. |

## The visitor's own pictures never leave the browser

- No part of this maker has an address to send a picture to. A picture is only taken when its first bytes are those of a normal picture (PNG, JPG, WebP, GIF, BMP, AVIF, HEIC where the browser opens it),
  40 MB at most, opened by the browser's own decoder, turned upright, and drawn afresh at 1024 pixels at most. Nothing of the file itself stays: no place, no camera, no file name.
- It is kept in this browser (IndexedDB `grug.paintings.v1`), because My pack (localStorage) is too small for pictures; the pack holds only its id. If it is gone, the maker says so and the pack leaves that
  painting out and names it in its README. Where a browser keeps nothing, it lasts for the visit, and the page says that.
- **Never count, log or send anything about them**: not the picture, its id or its name.

## The first pictures are the visitor's own Roblox character

The owner's calls, December 24, 2026: "The first picture that they should be able to upload is the PNG of their Roblox character", then "if they happened to make a pet in the process, I want the pet to be in a sitting
position in the portrait with them", full body, and as the second one "the character themselves ... zoom in ... their head and like midway up their torso, so that the picture has like more resolution".

- `/skins/` keeps the character's pictures in this browser when it makes a skin of it: localStorage `grug.myavatar.v1` = `{ v: 1, png, face, at }`, the whole character cut out, 420 pixels at most, a small
  picture of its head (140), and when it was made. **Never the player's name**, and only for a name somebody typed, not for the examples. `page/me.js` reads it and takes nothing in it for granted.
- **The close-up is cut from the whole picture**: Roblox's own ends just under the shoulders, and it has to reach the middle of the chest. Where the head is, `headAt()` finds by laying `face` on the whole picture at every
  size and place, so a tall hat and wide wings don't matter. Without `face` (characters kept before it was there) `outline()` goes by the legs and what is wide enough over them: the face stays in the picture, less exactly placed.
- **With a pet in My pack**: "Me and my pet" first, then the close-up. **Without**: the close-up, then the whole character. Each in front of four ready-made landscapes. They are the first cards in the catalog
  (`static/pack-shack/catalog.js` loads `me.js`, only when there is a character), the first cells under Mine, and what the converter's painting part starts on, always on a canvas already. Someone who hasn't used the
  converter sees "Your own picture" first.
- The pet is drawn by `page/pet.js` with the pet maker's own art and its sitting pose: its coat, accessories and armor, at 1.1 times its size in the game. All 26 animals and the cats have that pose. More than one pet in
  the pack: they take turns over the landscapes.
- `focus()` in `gen/picture.js` picks how much a canvas shows (`BOX`): everyone from head to feet with a pet, hats and wings too, and close up the face. The lines of a face are made a little thicker first, or
  they would be gone at x16. At x8 `shrunk()` reduces these pictures: small dark things count more and the grid moves by up to half a pixel, so that two eyes stay two eyes in a head of six pixels.
- A picture made of them is kept with the visitor's own ones (kinds `me2` with the pet, `me3` close up, `me4` whole), so a character or a pet made later doesn't change the paintings in the pack. The bin takes out all of them, and what the converter kept.
- Kind `me` is the whole character as the first version made it. Nothing makes one any more, but it is in people's packs: its picture is laid out differently and `first()` in `gen/picture.js` keeps its framing. Leave both.

## New ready-made pictures

`static/pack-shack/paintings/easel.html` is a page of its own in a hidden frame. It is loaded when somebody presses "New one", and taken away again when it has had nothing to do for a while.
A browser without 3D says so and loads nothing. What it needs, compressed, the first time: a landscape about 1 MB (`../terrain/`, the converter's), a thing 2 to 4 MB, a person up to 7 MB, **a place about 10 MB** (its button says so). They come from the asset
studio's own script (`/asset-studio/studio.js`): **its addresses are only read, nothing in that folder is changed**, so a new build of the studio brings its new looks here by itself. After a new
build, press "New one" once for each kind. What `subjects.js` names has to exist there.

To add a ready-made one: a line in `gen/gallery.js`, then

```
CHROMIUM=/path/to/chrome node art.mjs <id> && node cards.mjs && python3 ../pack_shack.py && node checks.mjs
```

## How it fits into Pack Shack

- **Each canvas holds one painting**: `paintings/<the game's painting>`, `{ t: 'painting', name, params, pic }`, and `paintings/back` for the shared back. When a canvas has one already the page says so by
  the button, the button reads "Replace it", and afterwards "Put it back" is there. In the page itself, never in a pop-up.
- The game picks at random among its paintings of the biggest size that fits. **"On all 7 of this size"** puts one on every painting of that size, so it always comes up.
- Paintings are only pictures, so they are in the free pack and not among the game files of the commercial license.
- The catalog leaves `{ start: id }` in localStorage `grug.packshack.paintings.v1`. Its first card, "Your own picture", hands the file over on the same page (`window.PAINT_FILE`).
- The files lie in `assets/minecraft/textures/painting/`, where every version since 1.14 has them, so paintings never move a pack to a later version. **1.21 added 21 more paintings, which aren't offered**: a pack with
  one of those would have to be for 1.21 (`NEEDS` in `data.js`). The owner hasn't been asked for that.
- Not tried yet: a pack in the game itself, and a real phone.

## The painting part of the skin converter's way through

`page/step.js` (built into `static/pack-shack/paintings/step.js`, `window.GrugFlowPainting`) and `step.css`: a short version for `/skins/`, after the shield. Pick a picture or use one of your own, a size and a
frame. **Nothing goes into the pack before Next, so Skip leaves it out.** Next puts it on every painting of that size, so it is the one that comes up in the game; a second try with another size takes the first one's
out again. It draws in its own stage, so the 3D picture under it needs nothing new. What it is given and gives back is in the comment at its top. The converter itself (`skins/`, `../flow/`) doesn't use it yet.
