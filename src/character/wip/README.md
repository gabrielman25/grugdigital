# The new body (`/character/wip/`, work in progress)

A cel-shaded, black-outlined body with shape sliders, built from a bought avatar ("Cheep": commercial use allowed,
**credit to its creator required** before this leaves work in progress). The page lives in `character/wip/`:

| File | What it is |
| --- | --- |
| `index.html`, `wip.css` | the editor, in the brand kit v3 look |
| `wip.js` | the scene, the sliders, the clothes, the head and accessories, posing, Export / Import |
| `body.glb` | the body: written by the scripts here (Blender), 26 shape keys, two UV sets |
| `foot.png` | the owner's foot drawing, padded (loaded straight from here: Blender's exporter darkens it) |
| `bare-shading.png` | the naked texture's painted shading baked into the shirt / pants layout (grey, white = none): `bake_shade.py` |
| `default.json` | the character the page starts as: a file saved with **Export** (see below) |

## Building `body.glb`

Needs `pip install bpy triangle` and the source files that are not in the repo (the `.blend` and the textures from the
unitypackage, and the foot drawing). In `cheep_build.py` and `foot_builder.py` the paths point at `/home/claude/work/`
and `/home/claude/foot/`:

    python3 cheep_build.py -- $(cat skinuv.txt)    # writes out/cheep_clean.blend
    python3 cheep_export.py                        # writes out/cheep.glb: copy it to character/wip/body.glb

The second UV set ("Roblox", `TEXCOORD_1`) is **not** the Roblox template. Each part (torso, arms, legs) is cut into
slices along its length and wrapped like a sleeve around one gapless strip of the template's four sides, with one side
repeated at the end so faces across the wrap just run on (`STRIPS` in `cheep_build.py` and in `wip.js`: keep them in
step; `ring_uv.py` says which side a point is on). The page copies the sides out of the shirt and pants templates into
those strips (`drawStrip`), so wardrobe pieces and uploads work as they are. The torso's slices are scaled by their
girth (`TORSO_KEEP`), so the waist isn't squeezed: front and back stay centred and whole, and the difference is taken
out at the sides, under the arms, like a garment's side seams. The neck hole is cut in the body's shader as a smooth
scoop (`neckSkin`), not along mesh edges.

The outfit layer that spans the bust (painted by the jeans, lifeguard, party and sports outfits) is its own material,
`ShirtPanel`: the page shows it, with the torso's front, only when a top is worn.

Every shape key in the file is stored at full strength; `wip.js` sets all of them to 0 on load and then applies the sliders.

## Shading

The shirt and pants areas (the atlas left of x 1170) are drawn flat: no cel steps, which darkened whole faces. Their
shading is the naked texture's own painted shading, multiplied over the skin colour, so the default **Bare** body shows
it and a shirt or pants picture with see-through parts lets it through, the way Roblox clothing works. Hands, neck,
feet, head and extras keep the toon light. After a new `body.glb`, re-bake:

    python3 bake_shade.py ../../../character/wip/body.glb cheepNEKKID.png ../../../character/wip/bare-shading.png

The Clothes tab's **Bare shirt and pants templates** button saves the two 585 x 559 templates in the current skin
colour with that shading: paint over them and load them back with My shirt / My pants template.

## The head and accessories

The studio animates its face (parts spring in, the eyes blink while they swap, random blinks), and the head is a
snapshot of it: `waitFace()` waits until the drawn face is the chosen one before taking it, and turns the random blinks
off. Accessory pieces are built in the background, so the page also waits for `GrugAcc` to finish them.

They come from the agents' Avatar Studio (`/agents/studio/`) in a hidden same-origin frame: `GrugStudio.set()` and
`buildCharacterGLB()`. The page puts the R6 file's `Head` node on the body's neck and its torso pieces on the chest, and
draws them with the same toon ramp and outline. The frame's saved data is snapshotted and restored, so using this page
never changes a visitor's studio characters or accessories.

## Export / Import, and the default character

**Export** (top bar) saves `new-body-character.json` and copies it: skin, nails, toe shape, every slider by key, the
shirt and pants (Wardrobe ids, or the uploaded pictures as data), sandals, and the studio head look (shape, size, hair,
hair colour, face, accessories). **Import** loads one back. To change what everyone starts as, put an exported file at
`character/wip/default.json`.
