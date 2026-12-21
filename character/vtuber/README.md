# VTuber & 3D Character Maker (`/character/vtuber/`, work in progress)

The new body's editor (`character/wip/`) made into a maker for custom 3D characters: VTuber models, OCs and game
characters. **It is still work in progress** (`noindex`): the body is the bought "Cheep" avatar, whose creator must be
credited before it leaves work in progress (`src/character/wip/README.md`).

| File | What it is |
| --- | --- |
| `index.html` | a copy of `character/wip/index.html` with `<base href="/character/wip/">`, so every relative address (the scripts, `body.glb`, `default.json`, the scenes) is the new body's: **one engine, two pages**. Adds the Styles tab and the `.glb`, `.tuber` and Go live buttons |
| `styles.js` | the Styles tab (read the comment at its top) |
| `tuber.js` | the two model files and the hand-over to GrugTuber |
| `vtuber.js` | wires the buttons; `window.GrugVTuber.make(name)` / `.glb(name)` resolve to the files, for tests and agents |
| `vtuber.css` | the tab's own pieces |

The styles and pieces are `character/styles/` (read its README). The page opens on Styles wearing the first look of
the style picked last (`?keep` keeps the new body's default character instead).

## The Styles tab

- **Catalog**: the style cards (nineteen in December 2026: Goth, Catgirl, Demon, Maid, Beach, Halloween, 4th of July,
  Christmas, Valentine's, Easter, Fairy, Kawaii, Punk, Idol, School, Galaxy, Cozy winter, St. Patrick's, Cyber; each
  card is one flat colour: no gradients anywhere in this page's UI, `vtuber.css` flattens the shared ones), then a chip for **Looks** and one per kind the style offers. Looks are whole
  outfits (made clothes, shoes, pieces); a kind's grid is endless (the style's named pieces, then made ones).
  **Every picture is her wearing it**, shot by the editor's own camera off screen (`__wip.shoot`, framed per kind by
  `FRAME`) through the editor's job queue (`__wip.schedule`), so she stays smooth while the grid fills in. A look's
  picture is taken with the look put on for that moment and taken off again (`clothes.snapshot` / `restore`,
  `pieces.preview`).
- **Fine-tune selection**: each piece she wears with its shape, three colours (the style's and neutrals, or any colour),
  pattern and pattern tile, its sliders and Fit. Changes are drawn as you go.
- A look takes off the studio's glasses and headphones (the style's own pieces sit on the head) and puts on the ones it
  names (`accessories` in `styles.json`: sunglasses for the beach, bat earrings for Halloween, earmuffs for the reindeer).

## The files

Both are made the same way (`makeModel` in `tuber.js`): her copied (`SkeletonUtils.clone`), the outlines and hidden
parts left out, the shape sliders baked into the shapes (normals too), the toon materials made plain (no metal, fully
rough), the body's clothes picture moved to the first UV set, what the page's shaders do baked in (the sandal footbed's
pins, the boot shell puffed and cut at the cuff with its cuff band as vertex colours, the foot inside a shoe taken out),
the studio's head built again with four faces (neutral, blink, talk, talk_blink: the studio's own face, eyes shut and
a talking mouth, as the Avatar Maker's `.tuber` does) as `KHR_materials_variants` on `Face_neutral`, and clips sampled
from her own animations at 24 fps (`__wip.sampleClip`, with tails and wings).

| | `.glb` (games, 3D apps) | `.tuber` (GrugTuber) |
| --- | --- | --- |
| units, facing, origin | metres, +Z, feet on the ground | studs, -Z, her chest (as an R6's HumanoidRootPart) |
| clips | Idle, Talk, Walk, Run, Sprint, Jump, Wave, Slap, Kick, Death, Dance | Idle_Loop, Idle_Talking_Loop |
| GRUG_tuber | no | yes, required: kind `rig`, head `head`, torso `chest` (`src/grugtuber/TUBER.md`) |

Both pass the Khronos glTF validator with no errors (December 2026: about 1.3 MB and 1.8 MB). **Go live** makes the
`.tuber`, puts it in GrugTuber's own storage on this site (IndexedDB `grugtuber`, key `inbox`) and opens
`/grugtuber/app?from=vtuber`, which opens it in 3D and adds it to your characters.

Test after a change: every style's looks and a few pieces of each kind on her (front and back), the Fine-tune sliders,
Export / Import with pieces on, both downloads (validate them), Go live, and the page at 390 px wide.

## GrugTuber's samples

Four of GrugTuber's free 3D characters come from here (Mochi the Catgirl, Vexa the Demon, Raven the Goth, Clover the
Maid): `python3 src/grugtuber/maker_samples.py` makes them in this page headless with the same `.tuber` writer, and
`python3 src/grugtuber/previews.py maker-` draws their pictures. Change the characters there.
