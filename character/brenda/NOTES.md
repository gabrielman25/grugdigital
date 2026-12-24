# Brenda (`/character/brenda/`): a clone of the new-body page, for making accessories and clothes for her

A copy of `character/wip/` (branch `wip-new-body`, e7b7645), with three r170 vendored in `vendor/`. The body and the
original page are not changed here: only clothes and accessories are added. The long notes on how the page works are in
`src/character/wip/README.md`.

## Roxy's clothes (Clothing, Roxy)

- `roxy.js`: the list of pieces and what wearing one means. Painted pieces (`roxy/2d/<id>.webp`, `list.json`) are Roblox
  templates (585 x 559) drawn on her skin; 3D pieces (`roxy/3d/`) are real garments. Slots: shirt, pants (painted), top,
  jacket, bottom (3D). A painted shirt and a 3D top take each other's place, so do painted pants and a 3D bottom; a
  jacket goes over either. Saved in the character file as `roxy: { shirt, pants, top, jacket, bottom }`.
- `KIMILAND` at the top of `roxy.js`: `false` takes the friend's line out of the page.

## Roxy's 3D clothes (`roxy3d.js`, `roxy/3d/`)

The 22 garments of her kit (the cut nearest a human body), fitted offline by `tools/fit.py` and written by
`tools/export.py` (Python with numpy, scipy and Pillow; the kit itself is not in the repo).

- **Offline**: each garment is moved part by part from the mannequin it was made on to her (arms hanging 60 degrees below
  the T, the pose she mostly stands in), its lining is dropped, and it is pushed to the distance it used to stand off the
  body as one soft sheet, so folds and thickness stay. Then it is taken back to the rest pose with her own bone weights.
- **In the page**: every garment vertex knows the spot of skin under it. When a slider moves, it takes over how far that
  spot moved (evened out over the cloth) and is pushed out of her, and out of the piece worn under it, where it touches.
- **Skin under cloth** sinks in 12 mm and is not drawn (`aCover`), except near hems and cuffs, so it can't come through.

## Added after the first version

- **How the cloth follows her shape** (`roxy3d.js`): the sliders' change is evened out over her skin first (`softened`), and
  the cloth is fitted to that, so a sharp elbow or hip doesn't come to a point. The skin under a garment takes the evened
  shape too (the `aEase` attribute) and isn't drawn (`aCover`). What a garment covers is worked out once, on the shape it was
  made on, and is the same on every shape. Her body itself is untouched wherever it shows.
- **The skirt** gives way to her legs in the vertex shader (`legShader`): cloth inside a leg moves straight out from her middle.
- **Prints stay flat** (`flat2d.js`): the front and back of Roxy's painted shirts are redrawn so words and logos look right
  from straight ahead, at one scale both ways. Only for her pieces (`fineImgs` in `wip.js`), which also use a finer PSX look.
- **132 extra looks** for the 3D garments: `roxy/3d/looks.json` and `roxy/3d/looks/*.webp` (512 px), made by
  `tools/looks3d.py <folder with list.json>` from her 1024 px pictures. Each loads only when its card is on screen.
- **New clothes** (`roxymake.js`, and her maker in `roxy/maker/`, unchanged; keep `FONT-LICENSES.txt` next to it): made in a
  worker, one at a time, only while a list of clothes is on screen. They turn up at the top of the list when nobody is
  busy with it, in between the others as you scroll, past the end of the library for as long as you scroll, and four at a
  time from the New button (which follows the filters). A made piece is saved as its recipe (`look.roxy.<slot>.r`).
  The hidden studio frame draws about five times a second while clothes are made: without a graphics card it kept the maker waiting.
- **KimiLAND** has one switch, `KIMILAND` in `roxy.js`: it covers the library and the maker.

## Hats (`hats.js`, `hats-shapes.js`)

31 kinds of hat from the Hat Blender, fitted to her head with her hair remade under them; hat n is always the same hat. Added in a commit of their own.
Catalogue: Accessories, Hats. Saved as `hat` in the character file; a hat and headphones never show together.

### When the computer is slow (New clothes)

While somebody waits for a piece (`rmake.working() === 2`) nothing may hold the maker still: background work is called off,
the card pictures wait, the hidden studio frame stands still, and the main view draws only as often as leaves the maker most
of the graphics time (`mayDraw` in `wip.js` measures what a frame really costs with a fence; on a fast machine nothing
changes). New puts up each card with its picture before the next piece is made, and lets go after 30 s with a short word.

### Painted clothes on a sharp shape

`painted` in `wip.js` says where Roxy's painted pieces are, and `easeAll` in `roxy3d.js` draws those parts in the evened shape.
Bare skin, the feet, the hands and the head never move.

## New glasses, goggles and headphones (`gear*.js`)
Made in the accessories task and put in with its script (`add-accessories.py`, not in the repo: it edits `wip.js`, `catalog.js`, `clothes.js` and `default.json`, once). 23 kinds of eyewear and 23 of headphones; piece n of a kind is always the same piece.
- `gear-kit.js` solid shapes and outlines, `gear-fit.js` measures the head, `gear-eyes.js` and `gear-ears.js` the models, `gear.js` lists, pictures, wearing, saving, sliders.
- Saved in the character file as `gear: { eyewear, sound }`. Files without it, with the studio's old pieces, load as before.
- A hat and headphones: the last one picked wins; the other is kept in the file and comes back when the hat goes. Glasses stay on with hats.
- "What she has on" frames these with `kind: 'crown'` (`shoot` in `wip.js`), so goggles pushed up show whole.
- Weak: a headband goes through the Bowl hairstyle at the sides, and buns and high ponytails stick out through it.

## New earrings and necklaces (`gear-lobes.js`, `gear-neck.js`, `gear-charms.js`, `gear-body.js`)
24 kinds of each, from the accessories task (its `add-more-accessories.py` copies the `gear*.js` files and is safe to run again). Saved in the same `gear` object.
- `gear-body.js` measures her with the sliders and her 3D clothes on; a necklace is laid on her again 0.2 s after either stands still.
- Under an open jacket the necklace is left out where the cloth covers it. Earrings hang below a headphone's cup and go away under a hood.
- Weak: a long ribbon bends sharply at the medal on the biggest bust; a very long earring can touch the shoulder when the head tilts far.

### Under the arms (`roxy3d.js`)
- `unfold`: on full bodies her sides swell into her sleeves and some cloth triangles turned over. Round the armholes only (`g.pit`), folded spots move evenly with the cloth round them and are pushed off her again.
- `mend`: a few loose triangles there took their colour from a far corner of the picture; they get their neighbour's.
- `fillHoles`: the part of an arm that lies inside her shoulder always counts as covered by a top (a painted sleeve showed through a jacket while she ran).

## New bags and swords (`gear-bags.js`, `gear-blades.js`)
24 kinds of each, from the accessories task, in the same `gear` object (`purses`, `back`). A sword is in her hand or on her back in its own sheath ("In her hand / On her back" in Fine-tune). In Play, F swings it.
- In Play, G is the spin. On the original page it was meant to be Shift+F, but Shift is the camera lock there and never reaches it.
- Weak: under very long hair the sheath's top is behind the hair; a big bag can touch her hand in some poses.

## Changing and randomizing a bag (`gear-custom.js`, `gear-links.js`)
Fine-tune selection, Accessories (or a tap on the bag in "What she has on"): Randomize, a row of the bag's parts with small pictures of each choice, a lock for each part and each color. A kind of accessory gets this card with `custom: { … }` in `DEPTS` (gear.js); bags are the first.
- Randomize keeps the kind of bag; Kind changes it.
- Bags saved before this load as the same bag, with small touches changed: the star clasp, the cat's eyes and whiskers, where a charm hangs.

## Changing and randomizing the other accessories (`gear-parts.js`)
Glasses, headphones, earrings, necklaces and swords have the same card as the bags: what can be changed on each is in `gear-parts.js`.
- The colors sheet of a piece (`picture` in gear.js) has a second row when it has more than 32 colors, up to 64.
- Two lines differ from the accessories task's own files, for a character loaded with a card open on Colors: `wear` builds the piece before it draws the cards, and the card waits when there are no colors yet.

## Her ears (`ears.js`)
Character, Hair and face, Fine-tune: None / Human / Elf, then Size (to 250), Tall (60 to 260: longer without getting wider), Elf, Turn, Open, Stick out (to 200), and hair behind or over them. The human ear is a flat half disc that reads as a half circle from the front (Gabe's words). Saved as `ears`; a file without it has none. Put in by `add-ears.py` from the ears task: run it again after every `add-more-accessories.py`.
- Earrings go with the lobe at any setting; headphones cover the ears; hoods and helmets hide them.
- Weak: pigtails hang in front of part of the ear; under Puff only the lower part shows.

## Her head shapes (`heads.js`)
16 heads and "Classic" (the studio's own), from the head shapes task: `add-heads.py`, after the accessories and the ears. Character, Hair and face, Fine-tune: small pictures under Head, sliders, Mix with. Also in the Catalog there ("Heads"), and in Surprise me and Randomize. Saved as `headShape`; a file without it, or with an unknown one, gets the classic head.
- Hats, glasses, headphones, earrings and ears are fitted to the head she has on. Checked with all 16.
- A test must wait for the new head: `heads().wear({ id })`, then until the mesh called Head is another one (3 to 5 seconds on a slow computer).
- Weak: a thin headphone or earmuff band sinks into the hair on Flat top, and on Bean with the Puff hair.

## What she has on
`redone` (wip.js) tells the catalogue when a piece was changed in its card, so its picture and name follow. The line for it in gear.js is at the end of `redo`.

## How the page answers (`ui.js`, `ui.css`, `ui-icons.js`)
From the page's own task: `add-ui.py`, always run last, can run again. The camera moves to the part being changed (a drag, a finger or the wheel stops it), what is under the pointer gets a lime line and its name, a click or tap opens it, new pieces land with a few flying shapes.
- Our copy of ui.js also knows her ears: a click opens their sliders in Hair and face, Fine-tune. Keep that when a newer ui.js comes.
- A new piece kind needs nothing here: its place comes from `frame`.

## Hair pieces (`head-wear.js`, `head-bows.js`, `head-clips.js`, `head-bands.js`, `head-cloth.js`, `head-place.js`)
37 models of bows, clips and headbands, from the headwear task's fixed copy (`first-37-for-draft/add-headwear.py`). `head-hats.js` is an empty stand-in: no new hats show.
- Under a hat a bow moves below the rim, or is put away when there is no room; a headband is put away. They come back when the hat goes.
- Randomize picks them too: `HAIR_P` in clothes.js, the chance of each. Never a headband with headphones, raised goggles or a hat.

## Him (`man.js`, `man-page.js`, `man-moves.js`, `man.bin`)
From the male body task: `add-man.py` (stops when he is already in). Her | Him over the view; each keeps their own look for the visit. Saved as `him`; a file without it is her, unchanged.
- `man.bin` (1.3 MB) is read when the page opens, not when Him is picked: it extends her body's own arrays before anything is fitted to them.
- `tally` (wip.js) counts the triangles again on a switch. `wip:who` is sent when the other one has come in, by the switch or by a loaded file: ui.js puts them in the picture.
- Weak: at Maxed, jackets fold a little under the arms.

## Helmets (`helmets.js`, `helm-*.js`)
Worn, saved and loaded as a hat. A mask's holes sit where the eyes really are (`eyeX` in hats.js).

## Back pieces (`back.js`, `back-kit.js`, `back-packs.js`, `back-plush.js`)
17 packs, bags and plushies, the kind `rear` in gear.js. Randomize picks them (`HAIR_P` in clothes.js).

## The next 25 heads
In the same `heads.js`: 41 in all. No head has a nose shape of its own (Gabe's wish); the Nose slider is there, at 0.

## New hats, belts and wrist pieces
- 26 hats (`head-hats.js`, `add-hats.py`): the kind `caps`. Never run `add-headwear.py` after it without running it again.
- 110 belts, bracelets, watches, keychains and anklets (`gear-wear.js`, `gear-belts.js`, `gear-rings.js`, `gear-low.js`, `gear-prints.js`; `add-body-accessories.py`): kinds `belts`, `wrists`, `keychains`, `anklets`; they take the place of the old belts, keychains and anklets.
- Weak: a wide belt peeks out a little at the hips under his jacket.

## Details as textures (`gear-lite.js`, December 24)
Gabe: small details are textures, not extra polygons. Bags, swords, glasses and headphones are built from `gear-lite.js`: the names of `gear-kit.js` with few sides, plus `canvas()`: a place on the piece's own picture that lies on a shape. `print()` draws a small shape made the usual way (a stud, a buckle, a gem) on it, with its colours, shading and ink line, so it follows every control.
- `gear.js` hands the parts to `picture()`; `lite.paint()` finds room for the canvases and paints them. A canvas names the colours that only show in what is drawn (`names`), or the card would leave them out.
- Same models, choices, sliders and saved files. The outline keeps its shape; chain straps keep real links.
- A canvas made for `drawImage` needs `willReadFrequently`, or reading it back is slow.
- Earrings, necklaces, bracelets and anklets use it too: every other link of a fine chain is a plain bar, stones are one low block with the cut drawn. `gear-charms.js` stays as it was for the back pieces and the newer hats.
- Bows, clips and headbands (`head-bows.js`, `head-clips.js`, `head-bands.js`) use `head-cloth-lite.js`: a cloth sheet is worked out finely, then keeps only the rows and columns its folds need (`few()` in `hat-thin.js`). The flowers of a wreath are one cushion with the petals drawn (`drawn()`), and the swirl of a bun is drawn. `head-hats.js` (the newer hats) still uses `head-cloth.js`.
- The 31 older hats: `hats-shapes.js` still makes them finely, because her hair is fitted under them and the picture is laid out by them; `assemble()` in `hats.js` then thins crown, brim and band for drawing (`thin()`, how far a surface may move is `TOL`). A rope's twist and the holes of a cap's strap are drawn.
- Triangles, average of the listed models: bags 8,526 to 1,066, swords 2,600 to 462, headphones 6,273 to 1,112, glasses 3,802 to 814, older hats 3,858 to 780, hair pieces 4,259 to 1,059, necklaces 5,571 to 1,365, earrings 511 to 97. A random anklet with three rows and many charms can still pass 5,000 (both legs together).

## Six cartoony heads (`toon.js`, `cartoony-look.js`, `toon/`)
Noelle's heads (Long fringe, Braids, Afro, Pompadour, Full beard, Orc) beside the 41, on her and on him: Character, Hair and face, Heads. Wired in by `wire.py` of their task.
- Women added on December 24 from the same maker, with the same faces, injuries, band-aids, scars and fit points: Blonde ponytail, Blonde bob, Blonde waves, Blonde curls, Red bun, Red bob, Long red hair, Red afro, Silver bun, Black ponytail; Two buns, Side braid, Long blonde hair, Red pigtails, Red curls, Brown half bun, Buzz cut, Brown bob, Grey curls, Black bangs. The side braid moves with the jaw, so on the widest open mouths it breaks a little at the chest. A new one is a line in `TOONS` (toon.js), a `.glb` and a `.webp` in `toon/`. The maker and the list of people (`women.mjs`) are in the channel's files, `cartoony-heads/maker/`.
- `toon/<id>.glb` (about 5 MB each) loads when the head is picked; the last two stay loaded. The files are hers with only the picture numbers of the look in use kept ("main"); shapes and pictures are untouched. `cartoony-look.js` is hers, unchanged: a newer one belongs with newer files. `toon/<id>.webp` are the small pictures.
- What hangs on the character is a stand-in mesh called Head (skin and beard, then the hair), drawn by nobody. `hats.js`, `gear.js` and `head-wear.js` press its hair as always and the real parts take the shape over. `headNow()` in wip.js says which file answers for the head that is on.
- The body takes the head's skin color; her own comes back with her own head. Another skin color picked afterwards recolors the head's skin only.
- Saved as `toon: { id, face, health, marks, was }`. A file without it is as before.
- While one is on, the controls that do nothing for it (hair, eyes, ears, head shape) are put away (`body.wb-toon`), and the catalogue's Faces are its own 55. One band-aid and one scar at a place.
- Randomize picks one about as often as any other head; on him only one of the three men's. A skin piece (`neck()`) rounds off the neck where it is wider than the jaw, on his bigger bodies.
- Pointed ears lean out from under a brim (`lean()`), a hood hides ears.
- Weak: a closed helmet (sallet, barbute) leaves only part of the eyes free, most on Braids; the chin strap of a helmet runs under the full beard; a cap flattens the pompadour and the mohawk. Their hair is stiff: long hair and braids go into the shoulders when the head turns far. Never tried on a real phone or graphics card.
