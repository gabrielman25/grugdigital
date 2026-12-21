# Style pieces (`character/styles/`)

The one source for the character styles (Goth, Catgirl, Demon, Maid, Beach, Halloween, 4th of July, Christmas,
Valentine's, Easter, Fairy, Kawaii, Punk, Idol, School, Galaxy, Cozy winter, St. Patrick's, Cyber) and their pieces, worn by the new body on the VTuber & 3D Character Maker
(`/character/vtuber/`). Nothing here is copied into an app: the page reads `styles.json` and makes every piece with
`pieces.js`.

| File | What it is |
| --- | --- |
| `styles.json` | the styles: `colors` (the looks' palette), `card` (the style card's colours), `catalog` (the kinds of piece it offers, how often each shape comes up, the colours they are made in), `pieces` (named designs, used by the looks) and `looks` (made-clothes designs, shoes, named pieces, and `accessories`: the studio's own glasses, earrings, necklaces, headphones or bags by their catalogue names, e.g. `{ "eyewear": "Retro Chunky Sunnies" }`) |
| `pieces.js` | the engine: `random(kind, seed, recipe)` makes a design, `makePieces(page)` wears designs on her (`wear`, `remove`, `clear`, `preview`, `refit`, `tick`, `poseAt`, `animated`) |

## A design

Plain data, saved in the character's file under `oc.pieces` and drawn again the same way:

    { kind, shape, col, col2, col3, pat, patIdx, <the kind's sliders>, fit: { up, fwd, side, size, tilt }, name }

| kind | shapes | sliders (`PARAMS`) |
| --- | --- | --- |
| ears | cat, fox, wolf, bunny, floppy, bear, mouse, elf (pointed, at the side of the head) | size, width, tilt out, lean back, floppy, apart |
| tail | cat, fox, wolf, devil, dragon, lion, curly, bunny (a pom-pom), mermaid (with a fluke) | length, thickness, curl, wave, fluff, lean, sway |
| horns | devil, ram, oni, swept, little, unicorn, antler | length, thickness, curl, out, back, ridges |
| wings | bat, feather, butterfly | size, open, droop, flap |
| headband | frill, lace, ribbon (with a bow) | frill, scallops |
| bow | top, side, back, twin | size, round, tails |
| clips | bat, star, heart, skull, moon, cross, flower, shell, clover, snowflake, lightning, music note | size, how many |
| choker | plain, spiked, studded, O-ring, bell, bow, lace, heart | width, charm |
| apron | frilly, plain, heart pocket | length, width |

`col` is the main colour (any colour, or `skin`: her own skin colour, for elf ears), `col2` the second part (an ear's inside, a tail's tip piece, a wing's bones, a frill, a knot,
a choker's charm), `col3` the pattern's. `pat` is `plain`, `tip` (the end in `col3`), `rings` (stripes), `spots`, or
`pattern` (tile `patIdx` of the accessory engines' pattern sheet, `character/acc/patterns.js`, read through the hidden
studio as the clothes do). Each piece paints its own picture from these.

## How they fit and move

- Built in the body's rest space (metres, +Y up, she faces +Z) from measurements of her as she is: the neck ring at the
  choker's height (with her shape sliders on), her lower and upper back, the skirt (the apron is a skin over its front,
  riding the skirt's own bones), and the studio's blocky head with its hair read back into rest space (ears and horns
  sit on the hair, clips and bows on its sides and back). Then put on the bone they ride: head, neck, hips or chest.
- `watch()` rebuilds them when her shape, the head (any head, face or hair change makes a new one) or the skirt changes.
- Tails are a chain of seven bones of their own (`OC_tail0..7`) with a skinned tube; wings turn on two pivots
  (`OC_wingL`, `OC_wingR`). Their motion is a function of time that loops every 1.7 s (twice per idle loop), so the
  `.glb` and `.tuber` clips carry it.
- They wear her look: toon shading on the page's ramp, soft edges, the black outline.

## The catalogue

Piece n of a kind in a style is the style's named pieces of that kind, then `random(kind, hash(style|kind|n), recipe)`:
the same card always shows the same piece, and the list never ends. To add a style, a shape weight or a colour, change
`styles.json` (a recipe can also weight the patterns: `catalog.pats`); to add a shape or a kind, add it to `SHAPES`, `PARAMS` and `DEF` in `pieces.js` and to the builder for
its kind (`B.<kind>`), then to a recipe.
