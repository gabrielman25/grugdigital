# Papercraft generator

A finished Minecraft skin goes in, a print-ready PDF comes out: the player's own character to cut, fold and glue. **Four cutouts:** the body with both legs as one tall box, two arms and the head. Everything a skin has is printed flat on them, hair, hats and crowns too. Plain JavaScript modules, no libraries, no server. The page around it lives apart in `page/`. The papercraft page (`/papercraft/`) uses it, and the skin converter can.

**Nobody has printed and folded one yet.** Everything below is checked by calculation and on screen only.

## Calling it

```js
import { papercraft, SkinError } from './src/papercraft.js';

const { pdf, pages, slim } = await papercraft({
  pixels, width, height,   // RGBA, row by row, as canvas getImageData gives it
  slim: true,              // thin arms. false: classic. Left out: read from the picture
  paper: 'letter',         // or 'a4'
  scale: 'big',            // 16 cm tall, or 'small': 11 cm
  pose: 'wave',            // see "Poses". Left out: 'stand'
  base: 'lava',            // see "Bases". null: none. Left out: 'grass'
  hold: { R, L },          // see "Things to hold". Left out: empty hands
});
// pdf: Uint8Array. new Blob([pdf], { type: 'application/pdf' })
```

- **From the converter:** `localStorage 'grug.myskin.v1'` holds `{ v, png, slim, at, other }`. Draw `png` on a canvas, take its pixels, pass `slim` on.
- **From any file:** 64 x 64, the old 64 x 32 (left limbs become the right ones in a mirror, a solid old hat block is dropped, both as the game does), and square ones of 128, 256, 512 and 1024. `pngSize(bytes)` and `goodSize(w, h)` look at a file before the browser opens it.
- **Refusals:** no skin throws a `SkinError` with `.code` `size`, `pixels` (not complete) or `empty`.
- **Leaving `slim` out:** thin arms are told by the two unused columns of each arm. A thin skin with paint left in those columns reads as classic, so a page should let the visitor change it.
- `plan(options)` gives the flat pieces and their places without a PDF. `src/fold.js` folds them, by any angle, for a 3D preview.

In Node: `node tools/make.mjs samples/king-classic-128.png king.pdf [letter|a4] [big|small] [thin|classic] [pose] [base] [R=sword:rune] [L=shield:oldoak]`

## Pages

| | 16 cm (default) | 11 cm |
|---|---|---|
| The whole character, with any base or none | 2 pages | 1 page |
| and a shield | 2 pages | 1 page |
| and a sword or tool | 3 pages, some fit on 2 | 2 pages, some fit on 1 |
| and something in both hands | 3 pages | 2 pages |

`layout()` in `src/sheet.js` looks for the fewest pages: it tries the pieces in a few orders, upright and a quarter turned (`turn` on an item, `onPage(item)` gives the place on the page), and the little pictures in two or three sizes. A piece lies turned only when that saves a page. At 16 cm two pages are the least there can be: the four cutouts alone need more than one.

Margins are 12.7 mm (half an inch) on every side. The PDF asks for true size. "Fit to page" still works, since every piece shrinks by the same amount.

## Poses

Only the arms change, by being glued on at another angle. The body, the legs and the head stay straight.

`pose` is a name, `stand walk point zombie wave cheer wings dance`, or any angle for each arm: `{ R: 37, L: -20 }`, -90 (back) over 0 (down) and 90 (ahead) to 180 (up), or `'out'`. `R` and `L` are the player's own right and left.

- An arm is always glued flat, by its inner side or, for `wings`, by its top. No hinge, no gap.
- Both sides that meet carry the same number and the same outline, printed at the angle, so the arm goes on by laying one outline on the other. The finished arm hides both.

| | leans before it falls, own feet | on a base | smallest glued side |
|---|---|---|---|
| stand | 5.9° | 14.9° | 1200 mm² |
| walk | 5.9° | 15.0° | 508 mm² |
| point | 4.6° | 14.9° | 400 mm² |
| zombie | 2.5° | 14.1° | 400 mm² |
| wave | 5.9° | 14.5° | 386 mm² |
| cheer | 5.1° | 13.4° | 386 mm² |
| wings | 5.5° | 14.2° | 300 mm² |
| dance | 5.4° | 14.1° | 361 mm² |

400 mm² is a square of 2 cm. An arm weighs about a gram.

## Things to hold

`makers/index.js` gives them: `flat(item)` is the item seen from its side, for any item of Pack Shack's sword and tool maker (76 designs) and shield maker (106), any random one, and any that a visitor made. The whole makers are in there, not a set of pictures.

- **A tool:** its picture and the same one in a mirror, side by side (a wide one: one above the other). Fold, glue back to back, then cut round it once, through both layers. The line is simple and 1.5 mm outside, with narrow gaps filled in: 32 corners for the middle one, 71 at most.
- **A shield:** one flat piece. Its back stays plain paper.
- **Size:** as in the game beside a player, a tool about 11 cm. Longer ones shrink to 15 cm at most and shields to 80 %. Both halves always fit on one page.
- **In the hand:** each goes on the side of the hand that looks forward, so it is seen from the front, leaning outwards as far as it needs to touch nothing. The square at the grip carries the picture of that hand, on both sides, so the hand seems to close round the grip, and the finished tool can go in either hand. The mark on the hand, 4 or 5, is hidden under it.

## Bases

16 kinds in `src/bases.js`, each drawn anew for every seed: `base: { id, seed }`, `anyBase()` for a random one. Four shapes: low, tall (castle, old ruin), with cut corners (lava rock, crystal cave, moon, cloud) and two steps (winner). Every one has the blank wooden sign for a name in pen, and the outline of the feet.

- The feet stand where the weight is over the middle of the base, so with arms and tools held out in front the outline moves back.
- `plan().steady` says by how many degrees a figure can lean without a base. Below 0 it falls over: arms ahead with something in both hands. The page gives such a figure its base back.

## The page

`/papercraft/`, one still screen in the site's look: bring a skin, turn the character, pick a pose, something to hold and a base, get the PDF. Never edit what is built:

`node src/minecraft/papercraft/page/build.mjs` (needs esbuild: `npm install` in `../tool-maker/`, or `TOOLS=<a folder with node_modules/esbuild>`) writes

- `papercraft/index.html`, `app.js` and `page.css`, from `page/index.html`, `page/app.js` and `page/page.css`
- `skins/kit/papercraft-finish.js`, the converter's part, and `skins/kit/papercraft-makers.js`, the two makers for paper. Both the page and the converter load that one, and only when somebody wants something to hold

With a file's name after it (`build.mjs papercraft-maker.html`) it also writes the whole page as that one file, without the site's menu, for looking at a new version before it goes on the site.

**After a change to the sword and tool maker or the shield maker, build this again too.**

- `page/sheets.js` turns a skin into pieces, pictures of the sheets and the PDF, and knows no page. `page/view.js` (3D), `motion.js` (flat to folded), `figure2d.js` (small pictures, and the figure without a graphics card), `skins.js` (reading a skin), `save.js` (giving the file), `app.js` (the screen).
- A skin never leaves the browser. The page reads `grug.myskin.v1` and never writes it. It keeps the paper size in `grug.papercraft.v1`. What a visitor made in Pack Shack (`grug.packshack.v1`) comes first under Hold; it is only read.
- Without a character of their own, visitors start with one of ours (`samples/`, made by `tools/samples.mjs` with the site's own skin generator), and Make skin leads to `/skins/`.
- `node tools/page-check.mjs <folder with playwright-core and @sparticuz/chromium> [folder for pictures] [parts, like 0 or 1,2]` runs the page and the converter's part in a real browser and compares every PDF with the generator's own.

## In the converter

```html
<script src="/skins/kit/papercraft-finish.js"></script>
```
```js
GrugPapercraft.answer();             // true, false, or null when they were not asked yet
GrugPapercraft.answer(true);         // keeps it. null forgets it, for a new skin
part.append(GrugPapercraft.ask(v => next()));   // a ready-made question: their own figure in paper, Yes, No. Or build your own and call answer()

// at Finish
if (GrugPapercraft.answer()) {
  const paper = await GrugPapercraft.make({ width: 480, height: 600 });   // null when there is no character
  spot.append(paper.picture);        // a canvas, see-through round the figure
  button.onclick = () => GrugPapercraft.save(paper);   // or paper.pdf() for a Blob
}
```

- It is a file of its own beside the pack, never in it.
- Nothing more to choose: it takes the kept character, the newest tool and the shield from the pack, and good defaults for the pose and the base. `make({ pose, base, paper })` changes them. Paper: Letter in the Americas, A4 elsewhere, or what they picked on the papercraft page.
- Call `make()` again when the skin or the pack changed. It takes a moment on a phone, so do it after the screen has slid in.
- If the makers' file doesn't load, the figure comes with empty hands.

## The pictures

`tools/picture.mjs` folds the PDF's own pages and lights them. The craft desk in `scenes/desk-*.json` is laid with things from the asset studio's own generators (`tools/prop.mjs`):

```
cd src/minecraft/papercraft
node tools/picture.mjs tile.png 800 640 80 scenes/desk-tile.json      # static/pack-shack/pics/makers/papercraft.webp, 400 x 320
node tools/picture.mjs share.png 1200 630 90 scenes/desk-share.json   # papercraft/minecraft-papercraft-maker.jpg
node tools/picture.mjs wide.png 1840 552 60 scenes/desk-wide.json     # the wide card, if the page is listed in src/brand/experimental.txt
```

## The outer layer

Hair, hats, crowns, jackets, sleeves and trousers are printed onto the boxes, as they are seen from the front. In the game they stand out by a quarter or half a pixel; a second layer of paper would add boxes to fold.

## On the paper

Solid line: cut. Dashed: fold, always backwards. Stripes: glue. The same number twice: these two sides go together, both numbers the same way up. 1 is the head, 2 and 3 are the arms, 4 and 5 what the hands hold. The outline on the base is where the feet go. All numbers are hidden in the finished character. No words.

Ideas that were not asked for: the small size, and the empty wooden sign for a name in pen.

## Checked

`node tools/check.mjs [folder with more skins]` (needs `pdftoppm`; about 20 seconds with 48 more skins). It reads the colours from the finished PDF and compares them with the game's own way of putting a skin on a box, written down a second time inside the check.

- Every pixel of the skin is printed on the right side, the right way round. Tried with skins that have another colour on every pixel, both arms, 64 and 128.
- A box has 12 edges: 5 folds and 7 glued. All that meet are equally long and in the same place, so the pixels line up.
- Every tab ends up hidden behind its side. No tab or side lies on another one.
- Nothing is printed in the margins, on Letter and A4, big and small.
- The PDF holds shapes only, no picture, so pixels stay sharp in any print.
- The figure with a base takes 2 pages at 16 cm and 1 at 11 cm, on Letter and A4.
- Old 64 x 32 skins, bigger ones up to 1024, thin arms, and files that are no skin.
- `node tools/check-held.mjs` (or in four parts at once, `0/4` to `3/4`, a minute): every design in both hands, 96 pairs in all poses, 28 random things at random angles, all bases. Both halves lie on each other and match, every pixel is in the PDF, the marks are hidden, nothing cuts into the figure, the ground or the other thing, and on a base every one can lean at least 11.1 degrees.
- Every pose, and other angles: no part goes into another, the arm's marks meet on both sides and are hidden, and the centre of weight stays over the feet, with and without the stand.
- Turning one side the wrong way or swapping two on purpose makes the check fail, as it should.

The 3D pictures (`tools/picture.mjs`, `scenes/`) model nothing: they take the PDF's own pages and fold them by `src/fold.js`.

## Not checked

- A real print, real scissors and real glue: how stiff the tall box is, whether the paper's thickness needs more room. Paper of 160 g/m² or more is a guess.
- A real phone, and a browser other than Chromium. Without `CompressionStream` (browsers from before 2023) the PDF is several times bigger and still right.
- Printing from a phone.
- Half see-through pixels are mixed with what is under them. None of our skins has any.

## Files

`src/` the generator (`papercraft.js` is the way in), `makers/` the two makers for paper, `page/` the page and the converter's part, `tools/` for Node only, `samples/` our own characters, `scenes/` what the pictures show.
