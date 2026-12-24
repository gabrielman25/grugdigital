# Minecraft Skin Studio (`/agents/minecraft/`)

**December 2026:** people now make skins inside the Character Studio (`/character/?make=minecraft`, `src/character/merge.js`), which frames `/minecraft/view/` (this engine, mannequin only) and drives it. `/minecraft/` redirects to the converter. `/pack-shack/` is Pack Shack, the resource pack section ([PACK-SHACK.md](PACK-SHACK.md)). This page, for agents, is unchanged.

A separate page in the developers' section: a featureless blocky mannequin (no face, no hair) in a shirt and trousers,
saved as a Minecraft skin. **HD 128 × 128 (16 × 16 head, Bedrock) is the default and the one the page shows off**;
Standard 64 × 64 (8 × 8 head, Java and Bedrock) is a small switch beside it. Both use the classic 4-pixel arms and the
base layer only. The bottom row of every arm side and the arm ends are always skin (the hands: 1 px at 64, 2 px at 128).

| File | What it is |
| --- | --- |
| `agents/minecraft/index.html` | The page: the 3D view on the left, one panel on the right, in the `/agents/` look (`static/modern.css`, `data-theme="dev"`). |
| `agents/minecraft/studio.js` | Everything it does, and `window.GrugMinecraft` (the same things for agents). |
| `agents/minecraft/claude.md` | The agent guide. Keep it in step with the API. |
| `agents/minecraft/skins/` | The Wardrobe converted: `<id>-64.png` and `<id>-128.png` (clothes only, skin transparent) and `outfits.json`. |
| `agents/minecraft/roblox-mannequin.png` | The bare R6 mannequin from the Roblox catalog camera (head flattened, no face): the "nothing worn" reference for the From Roblox import. |
| `agents/minecraft/roblox-examples/` | The four example catalog pictures on the From Roblox tab (two shirts, two pants; heads flattened the same way). |
| `src/minecraft/convert.py` | Builds `skins/` from `character/wardrobe/` and `character/looks/`. Re-run it when the Wardrobe changes. |

```
python3 src/minecraft/convert.py
```

## Where the clothes come from

1. **The Wardrobe** (`convert.py`, offline): each Roblox classic template face maps onto the Minecraft face of the same
   name (both unfold the side strips around the front the same way) and is resized. Bare skin baked into the Gemini
   paintings is found per outfit from the painted hands and cleared, so the person's skin tone shows through; half of the
   baked side shading is taken back out; white strips Gemini left down a face's edge are filled in. The docstring says how.
2. **Gemini** (in the page): `buildReference()` ray-casts two mannequins (front standing, back exploded, the parts in
   the studio's pastel colours, a smaller head so it doesn't hide the chest) and remembers which skin texel every pixel
   shows. The painted picture is lined up by its outline (`autoAlign`), read back texel by texel (with the baked shading
   taken out), unseen texels are filled from their mirror twin and their neighbours, and texels close to the reference's
   skin tone become transparent. `GrugMinecraft._paintedFromSkin()` renders the current skin into the reference as a
   perfect painting: feeding it to `wear()` checks the round trip (it comes back within a few levels per channel).
3. **From Roblox** (in the page): a catalog preview picture (the 420 × 420 thumbnail; screenshots are lined up to the
   mannequin by outline). The thumbnail camera (`RBX` in `studio.js`) was fitted to the bare mannequin's outline and the
   edges between its flat-shaded faces, so the fronts are read square and level. Only the fronts are read (the side
   strips and arm tops are a few rounded pixels); sides carry the front's edge columns round, the back is the mirrored
   front with centre details that aren't the row's cloth painted over. **Bare skin** (`bareMap`): a pixel is bare only
   when it and its 5 x 5 neighbourhood match the bare mannequin almost exactly. White cloth renders close to the light
   grey body but differs by 4 to 20 levels (fabric, folds, drawn edges), where bare pixels in a catalog picture differ
   by 0 to 2. The limit is set per picture from the arms or legs the item leaves bare, so resized screenshots get a
   looser one (`RBX_TOL`: 4 to 22). Tested on 30 paid shirts and 30 paid pants from the catalog: only an item that
   renders pixel-for-pixel like the bare body (plain white trousers) still comes out bare. Cloth then grows from what is surely
   cloth into touching pixels that differ even slightly (white socks, pale lace), and each front face is tidied
   (`cleanFace`): the grey shadow a hem casts on the leg goes, and lone specks follow their neighbours. Very pale or
   white parts (white socks under a skirt, white lace) can still come out with holes: avoid them as examples. Shirts become the top, pants the bottoms; pants that paint the torso are shown under the top.

The **clothes colour** sliders (brightness, contrast, saturation) apply to every outfit's clothes, never the skin tone.
Once the owner settles on values, bake them in as the defaults (`state.adj` in `studio.js`) or into `convert.py`.

Saved in the browser as `grug.mcskin.v1`. No Pearls: downloading is free.

## The players' page (`/minecraft/`)

`minecraft/index.html`, the kids' skin maker in the classic look, runs the same `studio.js`. `data-kids` on `<html>`
makes the script use plain words ("No shirt", "Super sharp (HD)", "Download my skin") and leave the Gemini outfit and
Roblox pieces out of the clothes grid. The page has no markup for the Gemini, From Roblox, colour slider or API panels:
`$()` in the script hands back a do-nothing stub for any element a page leaves out.

## The daily Roblox run (`daily/`)

For the owner, run by a scheduled task every day. Nothing from it goes on the site.

1. `python3 -I src/minecraft/daily/find.py OUT [seen.json] --n 16`: bestselling paid shirts and pants from the catalog
   for girl-styled keywords (coquette, kawaii, Y2K, skirts, babydoll tops…), minus brand, character and not-for-kids
   names (`BLOCK`), items already done and mostly white or pale items (`pale` > 0.2: the converter leaves holes in plain
   white cloth). Writes numbered contact sheets, `OUT/candidates-shirts.png` and `-pants.png`.
2. Look at the sheets and pick 5 of each that show no logo, brand, character, anime face or anything not kid-friendly.
3. `python3 src/minecraft/daily/make.py OUT DONE shirts:ID,… pants:ID,…`: converts them in headless Chrome through
   `GrugMinecraft.importRoblox`, writing a whole skin and a clothes-only layer at HD and Standard for each, a
   `preview.png` and `minecraft-skins.zip`.
4. The ids done are kept in `seen.json` on the `minecraft-daily` branch (only that file), so no item comes twice.

## The Roblox to Minecraft Skin Converter (`/roblox-to-minecraft/convert/`)

The converter, on the site since December 11, 2026, laid out like the Roblox avatar editor (the owner's call: its
players know where everything is): the character on a grey stage, a sheet with Avatars, Clothing and Body tabs, an undo /
redo pill, and **Marketplace** in the top switch, which opens the Discord invite for selling and showing avatar
accessories (joining with it gives the Avatar Creator role). **A Roblox username is the only way in** (no pasting or
dropping pictures): `functions/api/roblox.js` returns the player's classic Shirt, T-shirt and Pants with their 420 × 420
catalog pictures, and their six body colours. Shirts and pants go through `GrugMinecraft.convertRoblox`; a T-shirt's
decal is cut from its catalog picture (the square from 20% to 80%, the tee's white around it see-through) and stretched
over the torso front, over the shirt. Body colours go to the engine as `set({ parts })` (per-part colours; hands take
the arm's colour). Its `studio.js` is a copy of the engine with that and a showcase turn (`spin(ms)`, after OK on the first-visit card). The first visit is a card with the tool's name in plain text, a username box, then a preview of the player (picture, name, the classic pieces found) and OK. (A face cut from the headshot was tried and taken out, December 2026: too hit and miss.) Kept in `localStorage 'grug.rtm.v1'`.

The itch.io page (`src/minecraft/itch/`, zipped by `pack.py`) is now one button that opens the converter here.

**Examples** (`EXAMPLES` in the converter's script): eight members of the Grug Digital Roblox group who opted in, chosen
in December 2026 for bright classic shirts and pants that convert well (pale or white clothes don't). Kept as user ids
and shown by their avatar picture only, via `/api/roblox?thumbs=`: their names never appear on the page (the preview
says "Example avatar", the tiles say "Example"). Four random ones sit under the welcome card's button; all eight are in
the Avatars tab. If a member changes into something that converts badly or leaves the group, swap their id.

**The stage** (December 2026): the character stands in the test game's world, `play/index.html?backdrop` in a frame
behind the editor (fixed seed `1234`, the plains spot at 78, -135, noon). The game draws the player model with the
skin the editor sends (`grug-skin`); the camera orbits the character (drag, wheel or pinch, double-click for face on),
stays at or above the character's middle and comes in front of any block in the way. Until the world is built (or on a
browser without WebGL 2) the editor's own mannequin shows instead. **Play** hides the editor and hands the world over to
the game in first person (`grug-play`); the top-left button picks first person, third person from behind or from the
front (`grug-view`), and **Edit**, or Esc twice (the first frees the mouse), brings the editor back on the spot.

### The lobby, the skin card and the body switch (December 13, 2026, branch `experimental-rtm-lobby`)

- **One editor**: the toolbox's three Character Studio cards go to this converter, as do `/character/?make=minecraft`
  (`functions/_middleware.js`) and `/minecraft/`. The bar switches **Minecraft | Blocky | Kenney**; everyone starts in
  Minecraft. All three are you in the same world, dressed from this page's own panel: the Minecraft skin from Roblox
  clothes (Avatars, Clothing, Body), Blocky and Kenney from a look of their own (`db.look`: the Grug Wardrobe's shirts
  and pants, a hat and a face piece from `play/acc.js`, skin, hair, Kenney's body type), sent to the world as
  `grug-avatar`. Their Download gives the Roblox shirt and pants templates. The Marketplace is the round Discord button.
- **The world is always running**: WASD and the arrows work with the panel open (the page passes keys to the world,
  `grug-key`, unless you're typing), **Play** only puts the panel away and shows big Roblox-style buttons (Customize and
  the camera on the left, Join and AFK on the right; along the top corners on short screens). The panel's edge drags
  wider or narrower (`--panel`, kept in `db.panelW`); on phones held upright the handle drags up and down
  (`db.stageH`). Phones on their side get the panel beside the game. The browser's right-click menu never opens.
- **R6 controls** (the owner's R6 baseplate): the cursor stays free; hold the right button and drag to turn the camera,
  scroll to zoom (all the way in is first person), ← → turn it too, Shift is shift lock (camera over the shoulder,
  character faces it, a ring in the middle), R respawns, Esc goes back to the panel. Movement: WalkSpeed 16, JumpHeight
  7.2, Gravity 196.2 at a character's height (5 studs = 1.8 blocks), with R6's Animate poses (arms and legs swinging,
  arms up in the air) on everyone. Phones: the thumbstick rests bottom left, Jump bottom right, drag to look, pinch to
  zoom. While dressing on a phone (the panel open) the stage shows only your character in the world: no thumbstick,
  Jump, names, round or extra pills (`html.dressing` in the world, `body.touch` on the page); one finger turns the camera. No
  "Click to play": the engine's pointer lock, mouse-look and pause screen are off in the lobby (`cameraView`,
  `showClickToPlay`, `showPause` hand over to `LOBBY`). The numbers are `RBX` and `CAM` in `play/lobby.js`.
- **The lobby** (`play/lobby.js`, loaded after the Blockbase engine): the spawn island with JOIN and AFK pads; the arena,
  ringed by a walkway with a glass rail and LED boards; an obby round the whole lobby (no checkpoints: a fall is back
  to the spawn); and a bonus island up a short climb behind the spawn with three pads (Roblox group, Discord, itch.io)
  that offer 50 Pearls once each for a look (`grug-reward` → the page's pop-up → `GrugPearls.visit`, the owner's one
  exception to `memberOnly`). Billboards float over the arena and the bonus island, one ad every 8 seconds (`ADS`: the
  Roblox group, the Discord, packs and engines on itch.io, with the site's own pictures).
- **Eight minigames**, one about every half minute (`GAMES`): Tag, Spleef (click or tap the snow), Hot Potato, Block
  Party, the Obby, Rising Lava, Musical Blocks and King of the Hill (bumps knock players back). Whoever becomes IT is
  stunned for 2 seconds and the clock waits. A chaser goes after you about a fifth of the time, more when you're close.
  Each game puts its pieces down with `setBlock` and takes them back after (`PLACED`).
- **Fourteen other players** in all three kinds of avatar (Minecraft skins from `agents/minecraft/skins/`, blocky R6 and
  Kenney characters in Wardrobe clothes, some with hats), with invented names: they wander, run the obby, play the
  rounds, and a few stand **Customizing**, turning round and trying on one look after another.
- **The game goes on when you're away**: back on the tab, the rounds and the players catch up on the missed time
  (`catchUp`, up to 3 minutes); the sky keeps the wall clock.
- **The look**: `GRADE` (saturation, vibrance, contrast, lift, a warm sun) and brighter side faces (`SHADE`) on the
  Pixel Perfection textures; **soft edges** where a structure meets air (`edgeInfo` in the mesher marks each face's
  outside edges, `shine` in the block shader rounds them and adds a plastic sheen and a sun highlight: no extra
  geometry); leaves and flowers sway; the owner's three skyboxes (`play/sky-*.webp`) in turn, midday, sunset, night,
  morning, turning slowly so the clouds drift (`SKIES`, `CYCLE`, `SKY_TURN`). `?sky=day|sunset|night` holds one.
- **The skin card**: the Download button shows the skin; it opens it big and sharp (nearest neighbour) with the size
  switch, after one tick for Roblox clothes ("I bought these shirts and pants on Roblox, or the creator lets me use
  them", asked again when the clothes change).
- **What visitors play**: the itch.io forwarder (`src/minecraft/itch/`) asks "What do you play?" (Roblox, Minecraft,
  Both) and opens the converter with `?plays=`; the converter posts the answer once per visit to `/api/hello`
  (`functions/api/hello.js`), which forwards it to the staff's Discord. Nothing else is sent. The webhook is the
  Cloudflare Pages secret `DISCORD_WEBHOOK`, never in the repo or on the itch.io page.

### The second playtest (December 13, 2026, same branch)

- **The mouse is always ours** (`roblox-to-minecraft/convert/vcursor.js`): the converter keeps the pointer locked and draws
  its own arrow (a hand over buttons and billboards), moved straight from each mouse event. Holding the right button turns
  the camera anywhere while the arrow stays put; the wheel scrolls the panel or zooms the world; sliders and the panel's
  edge drag. The browser still shows its "press Esc" notice whenever a lock starts (the first click, and after Esc): no page
  can stop that. When the browser lets go (Esc) the page treats it as an Escape key: **Esc swaps the editor and the game**.
  The mouse's back and forward buttons do nothing here, and the bar's back arrow is gone. The world (`play/lobby.js`)
  takes the mouse through `window.GRUG_LOBBY` (look, rmb, click, wheel, captures, hot).
- **Shift lock and first person** turn your character with the camera every frame (no lag).
- **Play** is big at the bottom middle of the world while you edit. On upright phones, while playing, every button is in a
  row along the top (Customize, Shop, First person | Join, AFK) and the bottom is the thumbstick and Jump.
- **Coloured lamps**: up to 32 point lights near the camera (`lamps()` in `play/index.html`'s fragment shader; `LIGHTS` and
  `lights()` in `lobby.js`), a little by day and a lot at night (`lamp` per sky). Lamp posts wear a glass cap in their
  light's colour; floating orbs glow over the outer obby, the bonus climb and the arena (byte 6 = 120: glows unlit).
- **Billboards**: eight, double-sided, each showing a different ad (ten ads), every 8 seconds; a click opens what it
  shows. Three over the arena, four high round the outer obby, one over the bonus island. The LED strips are gone.
- **Accessories** (the owner's call): the Minecraft character wears **Blockwear's** hats and hairstyles (`play/hats/`, from
  `allumeria-skin-creator/hats.json` on the `blockwear-mall-hats` branch by `src/minecraft/lobby/blockwear_hats.py`; tile
  pictures are Blockwear's own renders). Blocky and Kenney wear the **Character Studio's Clothing tab** pieces (`play/acc/`,
  baked in the real studio by `src/minecraft/lobby/bake_acc.py`: head pieces once, body pieces per body). The homemade
  `play/acc.js` is gone.
- **Blocky and Kenney get the studio's own head, hair and face** (`roblox-to-minecraft/convert/headmaker.js`): the real
  studio runs in a 2-pixel invisible frame (`/character/?embed`); the Head, Hair and Face tabs drive it (`GrugStudio.set`,
  and its own face sliders) and read back the head shape, the painted face and the hair as its `.glb` export does, for
  the world to draw. Tile pictures are the studio's own (`play/studio/`, by `src/minecraft/lobby/studio_tiles.py`).
  Not yet: the studio's Cut and Tufts hair tools (they brush the hair on the studio's own 3D view).
- **The Shop and Coins** (`play/gear.js`): trails, effects (pixel sparkles, snow, hearts, bubbles, music, flames) and blocky
  pets, each for a lot of Coins or a few Pearls (`GrugPearls.spend`, two presses, the household PIN applies). Coins:
  5 for a round you were in, 25 more for winning it, 40 for the outer obby (`grug.lobby.v1`, this browser only). Some
  other players wear gear too.

### The third playtest (December 13, 2026, same branch)

- **Pets are Kenney's Cube Pets** (CC0, the owner's pack): 24 animals in `play/pets/` (`src/minecraft/lobby/kenney_pets.py`
  from the pack's OBJ files; the pack's previews are the shop's pictures). Legs walk in diagonal pairs, wings flap, tails
  wag. They replace the eight boxy pets. A trail starts again after a teleport.
- **No dark block edges**: the bevel only adds light now (`SHINE.edgeShade` 0, the edge term clamped above 0); the shine stays.
- **The world draws at 90%** (`LOBBY.RES`, just under native since December 14), smoothed up by the browser.
- **Blockwear hats sit on the head**: Blockwear's y is from the middle of the head (it was read as from its foot).
  The Minecraft character starts in a random hat (`db.bwPicked`).
- **A face for the Minecraft character, in the game only**: its own Face tab (the studio's eyes, brows and mouth, through
  the head maker), laid on the front of the head; never in the skin you download.
- **The editor is the main event**: the panel opens at about 44% of a wide screen with big previews, a big green drag
  handle with arrows on its edge (and on phones a big handle with arrows), and big tabs, each its own colour.
- **The username bar** sits at the bottom of the world, as wide as it is, on every screen (on phones it waits in the editor
  while you play). Clicking it or pasting into it switches to the Minecraft body; Convert takes you to the editor.
- **Play and Download** side by side above it. **Playing on a desktop**: the world between two dark bars, with the buttons in
  the bars at about three times the size. Pushing the cursor against the very top or bottom of the screen lets go of the mouse.

### The fourth playtest (December 13, 2026, same branch)

- **The owner's cursors** (Kenney's Cursor Pack, vector outline: `roblox-to-minecraft/convert/cursors/`), chosen by what is
  under the arrow (`vcursor.js`, `CUR`): arrow; pointing hand on things to press; open hand over the world and a closed one
  while turning the camera; I-beam in the username bar; arrows on the drag handles; the "opens elsewhere" arrow on links and
  billboards; a no-entry sign on what can't be pressed; a spinner while a username is looked up; a shovel over Spleef's snow.
  Without the lock the same pictures are the real cursor (CSS), the world's included.
- **The stage sits between two solid bars**: on top the logo tile and "Skin Converter", the body switch (dressing) or the
  round (playing: `grug-hud` from the world, which stops drawing its own banner when told by `grug-banner`), and Roblox
  (the group), Discord and Grug; at the bottom the Grug Digital lockup (`/static/grug/logo-lockup.svg`), Back to game,
  Download (purple), undo, and the username bar under them. Playing on a desktop, the lockup is at the bottom of the left
  side bar. Phones: one compact bottom row; no bars while playing.
- **While dressing** your character turns to face the camera, framed in full in the middle of the world.
- **Everything is 30% bigger on a desktop** (`html{font-size:130%}` from 1100 x 700).
- **The shop is pets only, from banners** (`play/gear.js`): Meadow, Jungle and Royal, each listing every pet it can give
  and its chance (shared evenly within a rarity). A pull is Coins or Pearls (`PEARL_PULLS` turns Pearls off); a pet you
  already have gives half the Coins back; a reveal shows what you got. Trails and effects are gone from the shop.

### The fifth playtest, and live on main (December 13, 2026)

- **Pet finishes** (`play/gear.js` `VARIANTS`): normal, frost, candy, toxic, shadow, golden, shiny, diamond, neon, rainbow,
  galaxy, rolled after the pet with the chances listed in the shop (264 pets in all). In the world a finish is the colour map
  as it is, grey and tinted, or turned round, some glowing and two shifting colour (`petTextures`, `petTint` in `lobby.js`).
- **Look**: the Grug Digital lockup in white with no box (the brand kit's SVG, its words recoloured at load); "Skin
  Converter" in DigitalDisco (the engine's own font, `play/digitaldisco.ttf`), no tile; round Roblox (red), Discord (blue)
  and Grug (lime) buttons, one size. Playing on a desktop: side bars and buttons 20% smaller, each button its own colour
  (Customize pink, Pets orange, First person blue, Join lime, AFK purple), and a Download button under AFK with the skin's
  own picture (its UV layout).
- **Discord count**: a "Join community" button over the top left of the world shows how many are online, from
  `/api/discord` (`functions/api/discord.js`: Discord's public invite counts, cached five minutes; nothing about visitors).
- **Away from the tab** (owner's call: keep the world moving, never load the machine): a hidden tab keeps the rounds and
  the other players going on a once-a-second timer (`catchUp` in `lobby.js`), silent and with no particles
  (`window.GRUG_QUIET`; `playSound` and `addPart` also skip while hidden), the audio paused, nothing drawn, and at most
  a minute of play per wake (about 3 ms per second away, 40 ms for a minute on a slow machine). The Discord count isn't
  fetched while hidden.

### The sixth playtest (December 13, 2026)

- The round Roblox, Discord and Grug buttons keep their size (`flex:none`, `aspect-ratio:1`); the title and the body
  switch scale with the bar's width (`container-type` on `.bar`) instead.
- The editor's bottom bar fits its two rows (`--bb` 10.2rem), and its first row (logo, Back to game and Download,
  undo / redo) is sized by the game view's width (`container-type` on `.botbar`, `em` sizes), in a three-column grid so
  the two buttons stay in the middle. Checked at 1920, 1600, 1440, 1366, 1280 and 1024 wide and on phones.
- Download's skin picture: bigger, no white box, a drop shadow (also on the side bar's Download).
- Tooltips on the round buttons (`[data-tip]`, also shown for the game's own cursor through `.vhov`).
- The username box is white with black words and a slowly turning rainbow border (`@property --rb`).
- Desktop scale 97.5% (was 130%: everything 25% smaller), and the play side bars 25% smaller too.
- The Head, Hair and Face thumbnails are 384 px now (were 112): `studio_tiles.py` has the studio's own drawing code
  make them bigger, and smooths the face parts' outlines.

### The seventh playtest (December 13, 2026)

- **Camera**: never further than 1.9 blocks (`CAM_FAR` in `lobby.js`), where the character fills about 70% of the view's
  height on every screen (the field of view is vertical). The editor and play start there.
- **Soft edges on every cube but plants**: the Minecraft and Blocky bodies and the Blockwear hats' fully solid faces go
  through `rimQuad` (each face a 4 x 4 grid, a 0.045-block rim lit with the blocks' bent-normal formula on the processor,
  the amount in the vertex's spare edge byte, which the vertex shader brightens by); part-size blocks and item cubes get
  the block shader's own soft edges (`softAll`). Hat faces with see-through pixels (`bwSolid`) and the pets (already
  bevelled) are left as they are; the engine's own skin model goes through the same `box` (`LOBBY.box`).
- **Round head** for Minecraft characters (the default): the Character Studio's head, face and hair on the Minecraft body
  (`mcRound`, the R6 head scaled to the Minecraft head's 8 pixels). The switch (Round head / Minecraft head) is at the top
  of the Head and Hats tabs; the Minecraft head brings back the cube head and the Blockwear hats. Saved as
  `db.look.mcHead`. The skin you download is unchanged. Other players keep their own heads.
- **Chat log** (`#feed`, bottom left of the world): who's online in the Discord (Discord's public server widget, asked by
  the visitor's browser; empty until the server's widget is switched on), with the Discord logo, and pets being unboxed:
  yours and the other players' (`npcPulls`: about one every 25 seconds, the same banners and odds through
  `GrugGear.roll`, and they wear what they get). No dots. Hidden on touch screens while playing (the thumbstick).
- Portrait: the size handle sits between the world and the username row. Side by side: the tabs scroll with a lime
  scrollbar. Social buttons: YouTube red, Roblox orange, Discord blue, Grug lime.
- **The other players**: about three in four Minecraft and Blocky ones wear the round studio head (`e.round`; the head
  maker's second queue, `GrugHeadMaker.makeFor`, after yours: their tone and hair colour, a random shape, hair and face),
  and those always wear glasses, shades or goggles (`randomPieces(kind, round)`), sometimes earrings or headphones too.
- **Invites**: now and then one of them invites you to the Discord or the Roblox group (bottom left, over the chat log,
  in the editor too): their picture (tone, hair colour, face), Accept (opens it) or Decline. The first about a minute in,
  then every 3 to 5 minutes, four at most a visit, never to one you accepted (`grug.invites.v1`, this browser).
- **Wider view** (desktop play, the arrows button in the top bar): the world fills the width behind the side buttons
  (`grug.wide`, this browser).
- **Quality is fixed** (December 14: the automatic quality and its frame clock are gone): the world at 0.9 of the
  screen's pixels, all 32 lamps, soft edges (`QUALITY` in `lobby.js`), at most 30 frames a second (`FRAME_MS` in
  `play/index.html`). `LOBBY.quality()` and `qualityPin()` stay for the tools, and change nothing.
- **x8 / x16** (the Minecraft skin's size, 64 x 64 or 128 x 128 HD) sits next to Download; the skin pop-up shows both
  sizes side by side, big (`skinTwo`: made at each size, then back to yours), and you pick one before downloading.
- The round head on a Minecraft body is 80% of the head's 8 pixels (`RH_K`), its base on the shoulders.
- Invites show a **bust** of the player, from the game itself (`portraitPass`: drawn once into a 256 x 256 picture of its
  own, head, shoulders and chest, the camera turned 28 degrees; `grug-portrait-req` / `grug-portrait`), or the drawn
  picture if it doesn't come within two seconds.
- **The itch.io page's pictures** live in `static/itch/roblox-to-minecraft/` (cover, banner, four GIFs, the call-to-action
  buttons), so the itch description can show them from grugdigital.com. They were filmed from the live site with a stepped
  clock (Playwright `clock`, `?sky=day` on the game frame, `LOBBY.qualityPin(0)`); re-film when the converter's look changes.
- Invites from the bots carry a **BOT** tag next to the name (the owner's call): the lobby's other players are bots.
- **Zoom**: the editor stops at `CAM_FAR` (1.9 blocks); play reaches `PLAY_FAR` (128 studs), starts at 3.6 and remembers
  your play zoom (`setPanel` swaps them). **Pinch in play** is the engine's touch layer (`setupTouch`): two fingers pinch
  when the thumbstick's finger has only just landed (0.4 s) or hasn't steered yet (under 14 px), or when neither is on
  the thumbstick, and the thumbstick and camera drag let go of them. The lobby's own pinch is for the editor only.
- **Portrait play**: the six buttons share the top row evenly (three a side); the Discord pill and invites sit below
  the round's line.
- **Effects setting** (Settings tab, last in the editor's tabs): the blocks' soft edges and shine (`uFlat` in the block
  shader), the characters' soft rims and the coloured lamps, all at once (`fxSet` in `lobby.js`, sent as `grug-fx`).
  Off by default on touch screens (`pointer: coarse`), on elsewhere; the visitor's choice is kept in `grug.fx`.
- **Phones and tablets** (`TOUCHY` in `lobby.js`): 6 other players instead of 14, and the quality starts two levels
  down, at 0.8 (the frame clock climbs back if there's room).
- **The app**: the converter installs as its own app (`manifest.webmanifest`, icons in `convert/app/`, `convert/sw.js`
  scoped to `/roblox-to-minecraft/convert/`: network first, a small offline page when there's no connection, nothing
  cached). The root `/sw.js` and the old manifests are the old installed apps' and stay untouched (CLAUDE.md).
  Settings → App: an Install button where the browser offers one (Chrome, Edge, Android), the Share → Add to Home
  Screen steps on iPhone and iPad, a line for other browsers, "Installed" when running as the app.

### Sharper (December 14, 2026)

- **The world draws just under native** (the owner's call: the main draw is dressing your character, so it has to show
  its detail). The automatic quality's top level is 0.9 of the screen's pixels (was 0.6); its levels are now 0.9, 0.9
  (fewer lamps only), 0.8, 0.7, 0.6, 0.45, 0.3, with the soft edges kept down to 0.6. Phones and tablets start at 0.8
  (was 0.5) and climb if there's room. `QA_LEVELS` in `lobby.js`.

### The studio first, the game when you ask (December 14, 2026)

- **The start card shows on every visit** (the owner's call: a clean launch each time): a Roblox username or one of the
  examples, then OK. `?user=name` still skips it.
- **The editor starts in a studio, with no game running**: the stage frame opens as `play/index.html?backdrop&studio`
  (`STUDIO` in `lobby.js`): only you, on a small piece of the spawn island (`buildStudio`, clear of the Join and AFK pads)
  under the day sky. No other players, rounds, billboards, lamps or invites (they come from the lobby's players), and on
  phones the quality starts at the top, so the frame goes on your character's detail. Esc does nothing there.
- **Try in game** (the bottom bar's play button, and a second button under Download on the skin card, which still opens
  3 seconds after an import) loads the full lobby (`play/index.html?backdrop`) in the same frame (`startGame` in
  `index.html`); when it says it's ready the character is sent again and play starts. The button then says Back to game,
  and from there it all works as before: Customize dresses you in the running lobby, Esc goes between the two.

### Fixed quality, 30 a second, See More Tools (December 14, 2026)

- **No more automatic quality** (the owner's call): nothing lowers the resolution, the lamps or the soft edges when
  frames are slow. The world is always drawn at 0.9 of the screen's pixels (`QUALITY` in `lobby.js`), on phones too.
- **At most 30 frames a second** (`FRAME_MS` in `play/index.html`'s `frame`): a screen's frame is skipped until 1/30 s
  has passed since the last one drawn, in the studio, the editor and play.
- **Top bar**: the "Visit Grug Digital" button (far right) is gone, and the "Skin Converter" title is now a lime
  **See More Tools** pill (`.ttl.more`) that opens `/toolbox/` in a new tab; on phones it is a round button with its
  picture only.

### The visit line: light analytics in Discord (December 14, 2026)

- **Two questions on the start card**, both optional: "I play" (Roblox / Minecraft / Both) and "I want to" (Make a
  skin / Dress up / Play / Look around). Tap again to clear. Kept in `grug.rtm.v1` (`db.plays`, `db.why`) and shown
  picked on the next visit. The itch.io page's `?plays=` answer fills "I play".
- **One line per visit in the staff's Discord**, sent through `/api/hello` (the `DISCORD_WEBHOOK` secret; the address is
  never on a page) when the page is put away (`visibilitychange` hidden or `pagehide`, `fetch` with `keepalive`). If they
  come back and do more, an "Update" line follows with the new totals. The tally is `VISIT` in `index.html`: the
  answers, phone or desktop, where they came from (the referring site's name, `from()`), username typed or example
  picked, more usernames, bodies used, skin downloads (and the size), template downloads, Try in game, Joins, pet shop
  visits, follow taps (Discord, Roblox group, YouTube, More Tools) and visible minutes. `window.grugVisitNow()` shows it.
- **Nothing else that identifies anyone** (but see the usernames below): no IP, no id; `functions/api/hello.js` checks every value against a
  fixed list or clamps it, builds the line from its own words, and switches mentions off. Sent only from grugdigital.com
  and never from a browser driven by a program, so tests and branch previews post nothing.
- The old one-off "New visitor from itch.io" message is folded into the line (the endpoint still accepts it).
- `privacy.html` describes it ("The Skin Converter's visit note"); keep the two in step.
- The start card scrolls when it's taller than the screen (phones on their side).
- **The webhook is in the code** (December 14, the owner's call): the Cloudflare secret was never set, so
  `functions/api/hello.js` carries the webhook address (`WEBHOOK`, used when `DISCORD_WEBHOOK` isn't set). The repo is
  public: if the lines stop, someone may have deleted the webhook; make a new one in Discord and put it there.
- **The Tools page** (`/toolbox/`): the Character Studio's three cards (Blocky avatar, Minecraft skin, Import from
  Roblox) are one wide card, "Make your character" (they all opened the converter), with a new wide picture of the
  editor (`static/grug/tools/grug-character-studio-roblox-to-minecraft-editor.webp`, cut from the itch screenshot).
- **The line names the Roblox usernames they looked up** (December 14, the owner's call, for testing): `VISIT.users` in
  `index.html` (from the start card's OK and the username bar, the resolved Roblox name; examples left out), at most
  five a line. `functions/api/hello.js` keeps only names shaped like Roblox usernames (3 to 20 letters, digits or _) and
  shows them in code marks; `SEND_USERNAMES = false` there turns them off. `privacy.html` says so; the staff channel is
  public now (the owner's call), so these names are readable by the Discord server's members.
- **When a line goes**: the moment the converter's page stops being visible (`visibilitychange` to hidden, or
  `pagehide`): closing the tab, going to another page, switching tabs, minimizing, or on a phone switching apps or
  locking the screen. If they come back and do something new, another "Update" line goes the next time the page is
  hidden. A browser that is killed outright (a crash, a phone shutting the app in the background) can lose the line.
- **A device tag and emoji lines** (December 14, the owner's call: to see which lines come from the same device). The
  converter makes a random tag once per browser, an animal from `TAG_WORDS` and three digits (`Otter-482`), and keeps it
  with a visit count in `grug.rtm.tag`; clearing the site's data makes a new one. Nothing is read from the device
  itself. `/api/hello` accepts only tags made of its own `TAG_WORDS` (keep the two lists the same). The Discord message
  is now one emoji line per thing: the tag and visit number, what they play, what they came for, the device and where
  from, who they looked up, bodies, downloads, the game, follow taps and minutes. `privacy.html` says all of this.
- **A bust of their character in each line** (December 14, the owner's call). Discord sets a webhook's profile picture
  only from a web address, and the site keeps no pictures, so the bust is the message's own picture instead: the line is
  a Discord card (embed: the heading as its title, the emoji lines as its text, coloured by what they play) with the
  bust as its thumbnail, uploaded with the message (`attachment://avatar.jpg`). The game frame takes the bust just after
  drawing a frame (`snapNow` in `play/index.html`, on `grug-snap-req`): the head and shoulders from the middle of the
  view, 160 px, JPEG. The converter asks every 15 seconds while you dress and the page shows, and 4.5 seconds after a
  lookup, and sends the latest with the line (`pic`). `/api/hello` takes only a real JPEG under about 60 KB.
