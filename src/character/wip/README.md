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
slices along its length and wrapped like a sleeve around one gapless strip of the template's four sides (`STRIPS` in
`cheep_build.py` and in `wip.js`: keep them in step; `ring_uv.py` says which side a point is on). The page copies the
sides out of the shirt and pants templates into those strips (`drawStrip`, leaving out each panel's edge pixel), so
wardrobe pieces and uploads work as they are.

- **Torso:** mapped by distance around the body (`torso_t`): the front and back of every slice have one density
  (`TORSO_D`), so a pattern keeps its size from the hips to the bust. The sides take up the rest, squeezed at most
  `SIDE_CAP`; only where that isn't enough (the waist) a seam near the back edge of the side skips the remainder.
- **Arms and legs:** much thinner than Roblox limbs, so each shows `LIMB_K` of its strip, centred on its outer side,
  with a seam down the inner side (under the arm, between the legs).
- **Neck hole:** cut in the body's shader as a smooth scoop with a thin outline (`neckSkin`), not along mesh edges.
- **The shirt at the bust:** the `ShirtDrape` shape key (on with a top at `drape.k` = 0.4, faded by BustFlat) pulls the
  cleavage, the crease under the bust and the hollow above it toward the front envelope. At full strength it flattened
  the breasts into slabs, so the page uses it at 0.4: the crease softens and the breasts stay round. The old outfit
  panel (`ShirtPanel`) stays hidden. Outlines are pushed out along the shaped (morph) normals, so the drape leaves no line.
- **Panel joins:** `featherSeams()` blurs a short band across every join between a template's panels in the strips, so a
  light front next to a dark side fades instead of showing a hard seam.
- **Texture looks** (`state.texLook`): PSX (half size, 16 levels a channel, 4 x 4 ordered dither, square texels), N64
  (a third of the size, 32 levels, soft and blurred, trilinear) or Clean.

- **Hem:** where a top ends over the pants (0.875 m, or 1.10 with the short top) the shader draws a thin outline and a soft
  shadow just below it, so the top reads as a layer over the pants.
- **Short top, high pants** (on by default; Clothes → Experimental): a third UV set (`RobloxShort`, `TEXCOORD_2`, written by
  `uv_step.py` with `HEM` = 1.10) where everything below the hem belongs to the legs, so the pants run on from just above
  the butt. The page only switches the atlas to that UV set and its own bare shading (`bare-shading-short.png`).

## Censor bars

With no top on, a flat black bar covers the bust; with no pants on, a smaller one covers the front of the crotch
(`censor` in `wip.js`, Sims style). They ride the chest and hip bones, so animations carry them, and they are sized from
the mesh with the sliders' shapes applied (the breasts by their bones; the crotch from the top of the gap between the
legs). The collar line is only drawn with a top on.

## Animations

`CLIPS` in `wip.js`: idle, walk, jog, run (the jog with its legs 1.4x as fast) and wave loop; jump, slap and kick play once (or loop); death falls back and holds.
Each is a function of how far through it is (0..1) that turns the joints in the character's own axes (`arm`, `leg`, `R`).
The elbow is a real hinge (`ELB`, in each forearm's own frame): it only bends the natural way and never past straight;
`roll` spins an upper arm about its own length (a wave is that, with the forearm up). An animation can turn her
(`yaw`, the spin kick's twirl) or tip her (`pitch`) on top of the turntable. Floor solves start from the last frame's
answer and are smoothed, so contacts don't jitter. The heel tilt of platform sandals is part of every pose before
anything is measured.
The Move tab picks one, plays or pauses it, sets the speed, and its Position slider stops on any frame.
Squash and stretch (`P.sq`) scales the whole figure from the floor. After every frame the page measures her legs on the
skinned mesh (`lowest`) and lifts her if anything is under the floor. Death is measured all the way: she stumbles back
windmilling, sits down hard, does two little butt bounces, tips over onto her back about her butt, and settles with her
back, heels and hands on the floor (`solveDown` turns a limb until its lowest point touches).

## Footwear

Sandals use the footbed (`SandalSole`) and the strap. Boots, sneakers and slippers use the same footbed under one shell,
`Shoe`: a regular grid wrapped round each foot's convex hull (a closed toe box) plus a copy of the leg's skin up to the
thigh, both carrying the shape keys and bone weights. The page cuts the shell at the cuff height (boots: the Boot top
slider, ankle to thigh), puffs it out along its normals per kind (`SHOES` in `wip.js`), draws a cuff band and a lining,
and hides the foot inside it. Shoe faces must stay smooth-shaded: flat faces split apart when they are puffed.

The footbed's flat bottom is worked out once, in the standing pose (`standSole`): the body is lifted so the lowest point
sits on the floor and every bottom vertex gets an offset (`solePin`) that lays it flat there, added before skinning. It is
redone only when a slider, the heel, the platform or the footwear changes, so in a walk the sole keeps its shape and
moves with the foot.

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

## Pose bank (Move tab)

**Save pose** puts the pose on screen (a paused or scrubbed frame of any clip, or a pose made in Pose mode) into a bank
kept in this browser (`localStorage 'grug.newbody.poses.v1'`). The list folds away under "Saved poses"; each pose can be
renamed, loaded back (it holds her height and tilt as saved) or deleted. **Save all to JSON** downloads
`new-body-poses.json` (`kind: 'grug-new-body-poses'`): for each pose, every joint's turn away from the rest pose
(`q[bone] = [x, y, z, w]`, in the joint's own frame), `root` (height, tilt, turn, distance moved, squash) and `from`
(the clip and point it was taken at). **Load JSON** adds a file's poses to the bank. These are keyframes for building new
clips in `CLIPS`.

## Bell-bottom pants legs (on by default)

The pants hug the leg down to mid-thigh, then their legs are a loose tube: the `Flare` part of `body.glb`, a copy of each
leg's skin from just under the crotch (`FLARE_Z` 0.80) to the ankle, with every UV map, shape key and bone weight, so it
wears the same pants strips (`flareTex`: the finished atlas kept only where the pants' legs are drawn, so shorts leave
no tube) and follows every slider and pose. The build smooths it below the thigh so it hangs instead of hugging the calf,
keeps it at least 4 to 8 mm off the skin below 0.60 m (measured from the skin only: the hidden outfit pieces and the
butt's curve made spikes), holds its ragged top still, and puts its hem on one level a little over the ankle.

The page (`flareShader`, `showFlare`): **Loose from** (where the tube starts: knee to hip, mid-thigh by default),
**Thigh fit** (how far off the thigh it sits at the top), **Hem width** (how much it flares) and **Length** (cut short
down to just under the knee). The tube is cut by height in its shader, so the start and the length can be anywhere.
Inside it the leg is drawn bare (`bareTex`, from 11 cm under the start; higher up the thigh shows the same pants pixels
as the tube, so a touch never shows) and 8 mm slimmer (`legShrink`), so no slider or pose pushes skin through.
**Skin-tight calves** turns it off: the pants are painted on the whole leg as before. Saved in the JSON as
`pantsLegs.tightCalves` and the four sliders.

## Made clothes (Clothes tab, "Make clothes": `character/wip/clothes.js`)

Procedural outfits. **Surprise me** rolls a whole one; **New colours** and **New pattern** reroll just those; then the
colour theme, the top (Tee, Long sleeves, Bell sleeves, Tank, Crop, None), the bottom (Pants, Shorts, Skirt, Dress,
None), the skirt's shape (A-line, Pleated, Tiered, Pencil), length and flare, the sleeves' bell, and a Belt and a
Keychain (with Next charm).

- **One source**: colours are the accessory engines' themes (`GrugJewelry.THEMES`), patterns their pattern sheet
  (`GRUG_PATTERNS`, Kenney's CC0 tiles), charms their charm set (`GrugJewelry.CHARMS`, the pictures from each charm's
  `outline`/`src`), all read at runtime through the hidden studio (`GrugAcc.engine()`). Nothing is copied here.
- **A design is data** (`kind: 'grug-made-clothes'`): theme, top and bottom (kind, main / accent / trim / pattern colour,
  pattern index and size, detail, skirt shape, length, flare, pants legs), belt and charm. It is saved in the character
  JSON as `made` and drawn again from it.
- **Shirt and pants** are painted as Roblox templates (585 x 559) and handed to the page like an upload, so the atlas,
  PSX / N64 / Clean, the bell-bottom legs and the template downloads all work on them. Heights are put on the template
  from the body's layout (`torsoV`, `legV`: they follow the Short top switch). Details: stripes, chest band, placket with
  buttons, chevron, colour blocks, raglan sleeves, side panels, a charm emblem; side stripes, cuffs, pockets, knee
  patches, cargo pockets, waistband. A skirt or dress puts short briefs in its colour under it (no censor bar).
- **Skirt, bell sleeves, belt, keychain** are built in the page, fitted to her as the sliders have her: `measure()`
  takes every skin vertex (not the hidden outfit pieces: atlas u under the clear column) with the shape keys applied,
  `envelope()` how far she reaches round a centre line by angle. The skirt hangs ring by ring from the widest one above
  and is skinned to the hips and both thighs (front and back follow both, the sides the nearer); the sleeves are cones
  on the forearm bones; the belt rides the hips bone (`rigid`: the bone's inverse bind matrix), its keychain a damped
  pendulum that leans out over the hip. Rebuilt 150 ms after a slider, the layout or the texture look changes (`sync`).

- **Skirt and dress sliders**: Length (mini to floor), Fit (tight to loose: ease over the hips) and Poof (the flare).
- **Underwear**: a bra when the top is None, briefs (from 0.97 m to 0.80 m) under a skirt, a dress or no bottom, in the
  Underwear colour (white, black, pink, the theme's colours or any colour). With only a bra the bust panel, drape and
  top's hem line stay off (`state.braOnly`).
- **Bell sleeves** stop 1.5 cm short of the hand, so the hand never comes through the hem.
- **The bust panel** (the ShirtPanel part of body.glb) is shown again with any top, made or from the wardrobe: the
  shirt spans from the bust down instead of being painted onto it, with the drape at 0.4 softening the crease.

## Backdrops and soft edges (Move tab)

**Backdrop**: Plain, Photo studio, City centre, Park trail (modules in `character/wip/scenes/<id>.js`, loaded when
picked: `build(THREE, { renderer })` returns the group, background, fog, the light to set the page's sun and sky to, an
optional `update(dt, t)` and `dispose()`; `scenes/view.html?scene=<id>` is a test bench with a stand-in figure), and
**Chroma key** (no floor, one flat colour: green, blue, magenta, white, black or any). Saved in the JSON as
`view.backdrop` and `view.chroma`.

**Soft edges** (the game kit's look): a rim that catches the sun and a little sheen (`soft()`, one shader patch) on the
sandals, shoes, belt, head, hair and extras. Saved as `view.softEdges`.

## The catalogue (Clothing and Accessories tabs) and Randomize (`catalog.js`)

Laid out like a game's avatar shop: categories, the kinds in a category, a row of colours, then an endless grid of
pictured tiles (more load as the grid's end nears: an IntersectionObserver on a sentinel). What she wears is marked in
lime; the top of Accessories lists it with a cross to take it off.

- **Clothing**: All, Tops, Bottoms, Dresses, Shoes (made pieces, `clothes.catalog`: tile n of a category is always the
  same piece, from its own seed; pictured as flat drawings in its colours and pattern), and **Templates** (the Roblox
  shirt and pants wardrobe and your own templates: the fallback). "Customize what she's wearing" holds the made-clothes
  controls, pants legs, shoes, the texture look and the short-top switch.
- **Accessories**: All, Head (Glasses, Headphones, Earrings), Neck, Waist (Belts, Keychains), Bags, Ankles, Back. The
  studio's pieces come from its Clothing layer (`GrugAcc.catalog` in src/character/accessories.js: `find`, `item`,
  `thumb`, `swatches`: the same pieces, names, colour swatches and pictures); belts, keychains and anklets are made here.
- **Anklets** (`clothes.anklets`): chain, beads, pearls, cord, charm or bells, fitted round her ankle as the sliders have
  it and riding the lower-leg bone; Left, Both or Right; up to three a side (a fourth replaces the oldest); shown only
  barefoot or in sandals.
- **Body**: Skin, Shape, Legs and feet, Nails and toes.
- **Randomize**: Outfit (clothes, shoes, accessories in one palette), Character (skin, body, head, face, hair), Everything,
  and one part at a time.

## Play mode ("Play here")

Walk her round the chosen backdrop with the game kit's R6 controls: W A S D (or up / down) walk the way the camera faces
and she turns to where she walks; Space jumps (hold to keep jumping); right mouse button and drag turns the camera round
her, the wheel zooms, left / right arrows turn the camera; Shift is shift lock (the mouse held, the camera over her right
shoulder, she faces where it looks); R respawns. Also Ctrl (held) runs, K falls over (any move gets her up), Esc or Stop
leaves. Touch: a stick, a drag on the view turns the camera, Jump / Fall / Stop. She stays inside the backdrop's clear
floor (its `play`, or `PLAY_AREA`); the sun's shadow follows her. The clips are the editor's own, with `play.x`/`play.z`
added to her place in `animate()`.

## Layout (December 2026, after the owner's Roblox avatar-editor references)

The catalogue on the left (a bottom sheet with a grip on phones, the view above it), she is on the right. At the top a
**Catalog / Customize** switch; then text tabs with a line under the picked one: Clothing, Accessories, Head, Body,
Animations, Backgrounds, Randomize; then a grey band with the tab's sub tabs (Clothing: All, Tops, Bottoms, Dresses,
Shoes, Templates; Accessories: All, Head, Face, Neck, Front, Back, Waist, Ankles; Body: Skin, Shape, Legs and feet, Nails
and toes) and a **Filter** button that opens the kinds and the colours. Big grey tiles, the name in bold and the kind
under it. Customize holds each tab's controls (the made-clothes settings, pants legs, shoe sliders, texture look; what
she has on and the fit; the animation toggles and pose bank). A **Play** pill sits on the view. The catalogue's pictures
are her wearing each piece, shot off screen (`shoot()` in wip.js, `shootBatch` in clothes.js): the part framed whole.
