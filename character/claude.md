# Grug Avatar Studio for agents: guide for Claude

This page is for Claude (and other AI agents). Someone pasted
**https://grugdigital.com/agents/studio/** into a chat and asked for a Roblox character, something like
*"Use this site to make a female character wearing a warm fall outfit."* Here is how to make it and hand them the file.

**Two versions of one studio.** `https://grugdigital.com/agents/studio/` is the version made for you: no pickers, no
sliders, no tabs, just the 3D view and a console with the three steps. `https://grugdigital.com/character/` is the
players' version (a face and hair picker, a wardrobe, Back / Next buttons), made for people doing it by hand. Both run
the same `window.GrugStudio` and share the person's saved characters and Pearls, so everything below works on either;
use the agents' one unless the person asks for the other.

> **The job has three parts, and all three are required:**
> 1. hair and a face that fit the request,
> 2. **a custom shirt and pants painted in Gemini (Nano Banana)** to match the outfit they described,
> 3. the rigged Roblox R6 `.glb`, handed to them. Exporting costs **25 Pearls** (the site's currency); you must tell
>    the person and get a yes before spending them.
>
> A character still in the starter tee is not finished, even if they only said "a character". The painted outfit is
> the point of this studio, so `GrugStudio.downloadR6()` refuses until one is worn. If Gemini truly can't be reached
> (for example the person won't sign in), say so and ask before falling back to a ready-made outfit.

**What you hand over:** a rigged Roblox R6 character, `<Name>.glb` (HumanoidRootPart, Torso, Head, Right/Left Arm,
Right/Left Leg, hair mesh, face, studs, and a set of animations), wearing the painted shirt and pants. Glasses, goggles,
jewellery, headphones, a bag or a sword can be added when the description calls for them (step 2b). Optionally a
`.zip` with the same `.glb` plus `shirt.png` and `pants.png` (585 × 559 classic Roblox clothing templates), the face
texture, a preview and a Studio setup script.

**How it works:** the studio runs in the browser (WebGL). You pick the hair and face, then copy the studio's template
picture (two grey blocky avatars) into Gemini with a prompt the studio writes for you. Gemini paints the outfit onto
the picture. You copy Gemini's picture back into the studio, it lines it up and cuts it into Roblox textures, the
character wears them, and you download the R6 file. The whole Gemini round trip takes about a minute.

## Choose your route

- **You can use a browser** (Claude in Chrome, computer use, Playwright or similar): follow **The full route**. Use the
  person's own browser where you can, since it's where they are signed in to Gemini.
- **You can only fetch pages** (no browser): follow **No browser: send a recipe link**.

Don't quiz the person about every option. Read their description, choose a look that fits, show it to them (a
screenshot if you can), and change it if they ask. Ask only if something important is missing and you can't make a
sensible choice.

## The full route

### 1. Open the studio

Open `https://grugdigital.com/agents/studio/` in a new tab. If you can run JavaScript in the page, wait until it's ready:

```js
await GrugStudio.whenReady   // then GrugStudio.ready === true
GrugStudio.help()            // one-line summary of every call
```

Everything below can also be done from the console on the right of the page, if you work from screenshots instead
of running JavaScript. It has a **Next** box that always says what to do now, and three steps that open one at a time:
**1 Look** (the character as JSON in a text box, with **Apply**, **Random**, **Face view** and **Body view**),
**2 Outfit** (the description, **Copy picture**, **Copy prompt**, **Open Gemini**, **Choose the painted picture**) and
**3 Export** (**Download &lt;Name&gt;.glb**, **Copy R6 setup script**). The buttons do the same as the API calls.

### 2. Build the look

Pick everything that fits the description in one call. Every key is optional; anything you leave out stays as it is.
Names are matched loosely (`'wavy long'` finds *Wavy & long*), and numbers work too.

```js
await GrugStudio.set({
  name: 'Maple',                       // shown in the studio and used for the file name: Maple.glb
  skin: 'Light orange',                // a skin tone name below, or any hex
  head: 'Egg',                         // head shape
  hair: 'Wavy & long', hairColor: 'chestnut',
  eyes: 'long glam lashes', brows: 'thin arch', mouth: 'simple smile line'
})
```

It returns the current look (`GrugStudio.get()` gives the same at any time). An unknown value throws an error that lists
the valid options. Take a screenshot to check the face and hair look right.

Tips:

- The outfit description (next step) goes into the Gemini prompt word for word, so be concrete: each garment, colours,
  materials, patterns and shoes. "Warm fall outfit" → *"rust-orange chunky knit sweater, mustard plaid scarf, dark-wash
  jeans, brown suede ankle boots"*.
- Painted clothes cover the torso, arms and legs only. Hats and accessories can't be painted on (they'd break the
  silhouette); hair is a 3D mesh chosen here, and glasses, goggles, jewellery, headphones, bags and swords are 3D
  pieces too: see "Accessories" below. There are no hats.
- The eyebrows follow the hair colour unless you set `browColor`.
- `hairFlip: true` mirrors a side-swept style. `headSize` runs from 0.8 to 1.3 (default 1.1).
- `body`: leave it as `classic` unless asked. Don't use the locked "Figure" body type (the API won't set it).

### 2b. Accessories (optional, but use them when the description calls for one)

A full character often has something on top of the face, hair and clothes: "a pilot with goggles", "a pop star with
headphones", "a knight with a sword on his back". Six kinds, one piece of each at a time:

| Kind | Also called | Worn on | What it is |
| --- | --- | --- | --- |
| `eyewear` | glasses, goggles, shades | head | glasses, sunglasses and goggles |
| `earrings` | | head | a pair of earrings |
| `necklaces` | necklace | body | a chain or cord with beads and charms |
| `sound` | headphones | head | headphones, earmuffs and earbuds |
| `purses` | bag, purse | body | a shoulder bag |
| `back` | sword | body | a sword on the back or at the hip |

**Pick the piece.** `await GrugStudio.accessories.browse(kind, page)` lists 15 pieces per page as `{ n, name }`; the
names say what they are ("Ski goggles", "Pink Print Crossbody", "Moon Longsword"). Read a page or two and choose the
one that fits the description. Then wear it by name or by number, with the rest of the look or on its own:

```js
await GrugStudio.set({ accessories: { eyewear: 'Ski goggles', necklace: 2, sword: { n: 1 } } })   // these, and nothing else
await GrugStudio.accessories.wear('headphones', 4)                                               // add or swap one kind
await GrugStudio.accessories.remove('necklace')
```

`set({ accessories })` is the whole list: a kind you leave out is taken off. Leave the `accessories` key out of `set()`
and nothing changes. The first 15 glasses are named starters: Classic glasses, Aviator goggles, Ski goggles, Bold shades, Wire rounds, Steampunk, Swim goggles, Aviator shades, Party hearts, Kitty shades, Sport visor, Rose-tinted, Cat-eye shades, Browline, Bifocal readers.

**Glasses of your own.** Only `eyewear` takes a design; every key is optional:

```js
await GrugStudio.accessories.wear('goggles', { name: 'Red goggles',
  design: { shape: 'round', build: 0.8, frame: '#d62f2f', tint: '#2b62d9', dark: 0.7, strap: '#16161a' } })
```

`shape`: round, oval, rect, square, cateye, aviator, trap, hex, octa, heart, star, cat, visor. `build` 0 to 1: thin
wire at 0, chunky at 0.5, **goggles with a strap from 0.66**. `frame`, `tint` (lens), `strap`: hex colours. `dark` 0
(clear) to 1 (blackout): 0.55 or more reads as sunglasses. `mirror` 0 to 1. `finish`: matte, gloss, metal, crystal.
`lensW` 4.2 to 8.6, `lensH` 2.8 to 7.4. `tilt` 0 (on the eyes) to 1 (**pushed up on the forehead or hair**). `size`
0.82 to 1.18.

**Check the fit, then adjust.** Every piece is fitted by the studio to the head shape, the hair and the body, and
fitted again when you change any of them (`set()` waits for it), so most need nothing. After wearing one:

1. `GrugStudio.accessories.check()` returns each piece's `fit` and, for head pieces, `hiddenByHair` (0 to 1: how much
   of it is under the hair; for glasses, of their front).
2. `GrugStudio.accessories.look(kind)` turns the camera to the piece. Take a screenshot and look at it.
3. If it needs moving, `GrugStudio.accessories.fit(kind, { … })`. Only the keys you pass change:

| Key | Moves it | Range | Unit |
| --- | --- | --- | --- |
| `y` | up (+) and down | -1 to 1 | studs (the head is 1.25 tall, the torso 2) |
| `z` | forward (+) and back | -1 to 1 | studs |
| `x` | to the character's left (+) and right | -1 to 1 | studs |
| `rx` | tilt: nod forward (+) or back | -90 to 90 | degrees |
| `ry` | turn left and right | -180 to 180 | degrees |
| `rz` | lean to a side | -90 to 90 | degrees |
| `s` | size | 0.5 to 2 | 1 is as fitted |

It turns and grows about its own middle. `fit(kind, { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1 })` puts it back.

What to do, by what you see or what the person asks:

- **A fringe or big hair over the glasses** (`hiddenByHair` above about 0.3, or hair across the lenses in the
  screenshot): move them forward a little at a time, `z: 0.05` to `0.15`, until the lenses are clear. Or wear them
  pushed up on the hair instead: a design with `tilt: 0.8` (goggles look good this way).
- **Glasses too low or too high on the face** (the eyes were moved, or a small or large head): `y` in steps of 0.03.
- **Headphones** are fitted over the hair already. With very big hair they can look too wide: `s: 0.9`.
- **Earrings under long hair** can't be seen from the front; that is how long hair works. If the person wants them to
  show, move them out (`x` only moves both the same way, so use `s: 1.15`) or choose a shorter hair style.
- **A necklace or bag strap lost in long hair at the back** is fine: the front is what shows.
- **"Bigger", "smaller", "higher", "tilt it"**: `s`, `y`, `rx` and `rz`, in small steps (0.05 studs, 5 degrees, 10 %),
  with a screenshot after each. Swords are sized for the blocky body; `s: 0.8` suits a small character.
- **A sword on the other side, or pointing the other way**: `ry: 180` or `rz` to swing it; `x` to slide it across.
- Change the hair or head **first**, accessories after: a new hair style changes how head pieces sit. Your `fit` is kept
  when the piece is fitted again, so check it once more.

`get()` returns the accessories with their fit, so a look copied with `get()` and applied with `set()` wears them again.
They are in the downloaded `.glb` as their own meshes (Glasses, Earrings, Necklace, Headphones, Bag, Sword) under
the Head and Torso, and in the saved character's picture. The Grug Arcade games don't draw them yet. They cost nothing.

### 3. Paint the outfit in Gemini (required)

Turn the request into a concrete outfit (each garment, colours, materials, patterns, shoes) and open the painting steps:

```js
await GrugStudio.paintOutfit('rust-orange chunky knit sweater, mustard plaid scarf, dark-wash jeans and brown suede ankle boots')
```

It returns the numbered steps below. This exact sequence has been tested end to end with Claude in Chrome and Gemini:

1. **Click** the studio's **Copy picture** button (step 2 of the console). Use a real click: copying from code
   doesn't work, because the browser only lets a click put a picture on the clipboard. Wait for the toast
   "Picture copied".
2. Open **https://gemini.google.com/app** in a new tab. If Gemini asks the person to sign in, ask them to do it (never
   type a password for them). Click the message box and press **Ctrl+V** (**Cmd+V** on a Mac). A thumbnail of two grey
   blocky avatars appears in the box.
3. Back in the studio, **click Copy prompt**. In Gemini, click the message box (after the thumbnail) and press Ctrl+V.
   **Don't type the prompt yourself:** it has line breaks, and Enter sends the message before it's complete.
4. Click Gemini's **Send** button. The painted picture takes 20 to 60 seconds. If Gemini answers with text only or asks
   a question, reply *"Please generate the edited image now, keeping the picture exactly the same apart from the
   clothes."*
5. Check Gemini's picture: the same two avatars in the same places and poses, on white, with no hair, hats or props
   added. If it moved, rotated, cropped or restyled them, ask again: *"Keep the exact same picture, layout and camera.
   Only paint the clothes onto the blocks."*
6. Hover the painted picture and click its **Copy image** button (`find` it as "Copy image"). Copying the picture with a
   script in Gemini's tab doesn't work reliably; use the button.

If copying the template picture fails: `GrugStudio.downloadTemplate()` saves `roblox-clothing-reference.png` to
Downloads; attach it in Gemini with the **+** (upload) button instead. If copying Gemini's picture fails: use its
**Download full size** button, then in the studio click **Choose the painted picture** and pick the file (or drop
it anywhere on the page).

### 4. Bring it back and wear it

1. Switch to the studio tab, click on the 3D view (not inside a text box) and press **Ctrl+V**. The alignment sheet opens
   and shows **Silhouette match NN%**.
2. 85% or more: click **Wear it** (or call `GrugStudio.wearIt()`). Lower: click **Auto-align** and check that the blue
   outlines sit on the painted avatars; below about 78% Gemini probably moved the figures, so go back and ask again.
3. `GrugStudio.status()` reports `match` and `customOutfit`, and its `next` field always says what's left.
4. Take a screenshot and check the outfit on the 3D character before downloading.
5. Shortcut, if you already have the painted picture inside the studio page as a `data:` URL, base64 PNG, Blob or
   same-site URL: `await GrugStudio.wear(image)` pastes, aligns and wears it in one go.

### 5. Download the R6 file (costs Pearls: ask first)

Making, painting and saving characters is free. **Exporting** a character as an R6 file (the `.glb` or the whole set)
costs **25 Pearls**, the site's currency, kept in the person's browser. Downloading the same character again later is free.

1. Check the price and their balance: `GrugStudio.status().pearls` →
   `{ balance, exportFee, paidForThisCharacter, getMore }`.
2. **Tell the person the price and their balance and ask whether to spend the Pearls.** Don't spend them without a yes.
3. With their yes:

```js
await GrugStudio.downloadR6(null, { spendPearls: true })   // → { file: 'Maple.glb', bytes: …, pearls: 25 }
await GrugStudio.downloadZip({ spendPearls: true })        // or the whole set (.glb, shirt.png, pants.png, face, setup script, preview)
```

Without `spendPearls: true` these throw an error that states the price (unless this character is already paid for).
By clicking: **Download &lt;Name&gt;.glb** in step 3 of the console shows an "Export for 25 Pearls?" sheet; only click
**Export** once the person has said yes.

**Not enough Pearls?** Tell the person. Everyone gets free Pearls once a day just by visiting (5, or 20 with Grug Gold),
new players start with 80, and more can be bought at `/character/pearls/`. **Never buy Pearls or a membership for
them**; they do that themselves. The shirt, pants and face pictures stay free (the **Shirt**, **Pants** and **Face**
buttons on the last page of the players' studio, `/character/`, which opens the same character), which is enough for
classic Roblox clothing.

`await GrugStudio.r6Base64()` returns the `.glb` as base64 if you need the bytes themselves (it's around 1 MB, so only
do this when you can write it straight to a file, as with Playwright).

### 6. Hand it over

- The file is in the browser's downloads folder, usually `~/Downloads/<Name>.glb`. If you can reach files on the
  person's computer, take it from there and send it to them in the chat. If not, tell them the file name and where it is.
- Tell them how to use it in **Roblox Studio**: import the `.glb` with the **3D Importer** and add a Humanoid (rig type
  R6). If the parts arrive wrapped in Models or without joints, select the model, open View › Command Bar, paste the
  setup script and press Enter. The script is in the `.zip` as `R6-setup.lua`, behind **Copy R6 setup script** in
  step 3 of the console, and returned by `GrugStudio.r6Script()`.
- For a classic avatar instead, upload `shirt.png` as a Shirt and `pants.png` as Pants in the Creator Hub (Avatar Items).

## A pack of characters for itch.io

When the job is an asset pack of several characters, the studio makes the page's pictures for you. Don't take
turntable screenshots, crop covers or build GIFs by hand.

- **Checking a character costs one picture, not four screenshots:** `GrugStudio.pack.sheet()` returns a PNG data URL
  of the character from the front, three-quarters, side and back.
- **After each finished character** (look, accessories, painted outfit worn): `await GrugStudio.pack.add({ spendPearls: true })`.
  It keeps a turn of 16 pictures and the character's `.glb`. The `.glb` has the same price and rules as
  `downloadR6()`: tell the person the total (characters x 25 Pearls) and get their yes first. `{ glb: false }` keeps
  the pictures only (no upload zips then).
- Start the next one with `set({ reset: true, … })`. **Stay on the page**: the pack lives in it and a reload empties it.
- **At the end:** `await GrugStudio.pack.kit({ title: 'Castle Folk', free: 2, tags: [...], blurb: '…' })` downloads
  `<slug>-itch-kit.zip`: `media/cover.gif` and `cover.png` (630 x 500, the characters on vibrant colours with the Grug
  Digital logo), `media/all.gif` (everyone turning), `media/screenshot-N.png` (1280 x 720), `upload/<slug>-full.zip`
  and `-free.zip` (the `.glb` files and a README) and `page.md` (the itch.io page's settings and words).
- `GrugStudio.pack.list()`, `remove(i)`, `clear()`. A character added again under the same name replaces the old one.

The itch.io page itself is always saved as a **Draft**, with the AI disclosure answered Yes.

## No browser: send a recipe link

If you can't use a browser, build a link that opens the studio with the character already set up and the Gemini prompt
already written, then walk the person through steps 3 to 6 themselves. Every key from `set()` works as a URL parameter
(colours as names or hex without the `#`). With `outfit=` the studio opens straight on the painting steps.

```
https://grugdigital.com/agents/studio/?name=Maple&skin=light-orange&head=egg&hair=wavy-long&hairColor=chestnut&eyes=long-glam-lashes&brows=thin-arch&mouth=simple-smile-line&outfit=rust-orange+chunky+knit+sweater%2C+mustard+plaid+scarf%2C+dark-wash+jeans+and+brown+suede+ankle+boots
```

Then tell them: click **Copy picture** and paste it into Gemini, click **Copy prompt** and paste that too, send,
copy Gemini's picture, paste it back into the studio (Ctrl/⌘+V), click **Wear it**, then **Download &lt;Name&gt;.glb**
in step 3. The same link works on `https://grugdigital.com/character/` if they would rather use the players' studio.

## The options

All of these come from `GrugStudio.options()`. Use the name (or a few words of it) or the number.

### Hair styles (`hair`)

| # | Name |
| --- | --- |
| 0 | None |
| 1 | Swept & long |
| 2 | Bob & fringe |
| 3 | Swoop & flick |
| 4 | Buzz |
| 5 | Crop |
| 6 | Side part |
| 7 | Spiky |
| 8 | Bowl |
| 9 | Puff |
| 10 | Curtains |
| 11 | Choppy bob |
| 12 | Long & straight |
| 13 | Wavy & long |
| 14 | Pigtails |
| 15 | Twin tails |
| 16 | Ponytail |
| 17 | High pony & fringe |
| 18 | Top bun |
| 19 | Twin buns |
| 20 | Braids |
| 21 | Sprout |
| 22 | Mohawk |

### Hair colours (`hairColor`, `browColor`)

| Name | Hex |
| --- | --- |
| black | `#1b1b1f` |
| dark brown | `#2a1d18` |
| brown | `#5a3a22` |
| chestnut | `#7a4b2a` |
| caramel | `#a8703a` |
| golden | `#d9a441` |
| blonde | `#f1d27a` |
| red | `#c2452d` |
| ginger | `#e8743b` |
| grey | `#8e8e96` |
| white | `#ece8df` |
| pink | `#ff8fc2` |
| blue | `#8aa8ff` |
| teal | `#4fd8c4` |
| lime | `#9be338` |
| lavender | `#c59bff` |

### Head shapes (`head`)

| # | Name |
| --- | --- |
| 0 | Classic |
| 1 | Round |
| 2 | Egg |
| 3 | Heart |
| 4 | Square |
| 5 | Chubby |
| 6 | Slim |
| 7 | Pear |
| 8 | Diamond |
| 9 | Chin |
| 10 | Bell |
| 11 | Jaw |

### Skin tones (`skin`)

| # | Name | Hex |
| --- | --- | --- |
| 0 | Pastel brown | `#ffcc99` |
| 1 | Light orange | `#eab892` |
| 2 | Nougat | `#cc8e69` |
| 3 | Dark orange | `#a05f35` |
| 4 | Brown | `#7c5c46` |
| 5 | Reddish brown | `#694028` |
| 6 | Bright yellow | `#f5cd30` |
| 7 | Medium stone grey | `#a3a2a5` |

### Eyes (`eyes`)

| # | Name |
| --- | --- |
| 0 | small dot with lashes |
| 1 | big round eye, lashes |
| 2 | big white eye, lashes |
| 3 | side glance, lashes |
| 4 | big heavy-lidded eye, lashes |
| 5 | upper and lower lashes |
| 6 | simple dot |
| 7 | sleepy line |
| 8 | tiny sparkle dot |
| 9 | white almond eye |
| 10 | white almond eye, lashes |
| 11 | long glam lashes |
| 12 | huge round stare |
| 13 | wink squint |
| 14 | shocked wide eye |
| 15 | cute dot, lashes |
| 16 | angry squint |
| 17 | side glance, curled lashes |
| 18 | closed line |
| 19 | closed thick line |
| 20 | sleepy double line |
| 21 | half-lidded dot |
| 22 | half-lidded, lashes |
| 23 | white half-moon eye |
| 24 | dreamy closed, lashes |
| 25 | closed bold |
| 26 | bored half-lid |
| 27 | closed happy, lashes |
| 28 | looking up |
| 29 | tired small, lashes |
| 30 | bored white eye |
| 31 | goofy |
| 32 | tall oval |
| 33 | dizzy spiral |
| 34 | tiny squint |
| 35 | huge cartoon eye |
| 36 | squeezed shut (>_<) |
| 37 | white eye, lashes |
| 38 | raised small dot |
| 39 | tilted white eye |
| 40 | tired, eye bags |
| 41 | buzzing flies (silly) |
| 42 | blocky F (silly) |
| 43 | happy closed ^ |
| 44 | happy closed U |

With noticeable lashes (a common pick for a female character): 2, 4, 5, 10, 11, 15, 22, 27, 37. Simple: 6, 9, 21. Silly: 31, 33, 41, 42.

### Eyebrows (`brows`)

| # | Name |
| --- | --- |
| 0 | soft arch |
| 1 | thin arch |
| 2 | bold thick arch |
| 3 | bold thick slant |
| 4 | thin gentle curve |
| 5 | flat straight |
| 6 | short flat |
| 7 | high arch (surprised) |
| 8 | curled hook |
| 9 | dashed thin |
| 10 | peaked thin |
| 11 | bold sharp slant |
| 12 | flat squared |
| 13 | scar cut |
| 14 | deep U (worried) |
| 15 | wavy |
| 16 | long flat taper |
| 17 | wavy arch |

### Mouths (`mouth`)

| # | Name |
| --- | --- |
| 0 | smile with a tooth |
| 1 | small open o, dimples |
| 2 | big open laugh |
| 3 | smirk |
| 4 | shocked open |
| 5 | lopsided smirk |
| 6 | simple smile line |
| 7 | tongue out |
| 8 | small o |
| 9 | buck-tooth grin |
| 10 | stitched |
| 11 | wide toothy grimace |

### Other keys

| Key | Values |
| --- | --- |
| `name` | up to 24 characters; also the file name |
| `headSize` | 0.8 to 1.3 (default 1.1) |
| `hairFlip` | `true` mirrors the hair |
| `body` | `classic`, `smooth`, `brick`, `slender` |
| `outfit` | free text for the Gemini prompt |
| `look` | ready-made outfit, only if the person turns down a painted one: `Flannel & jeans`, `Grug`, `Skater`, `Ranger`, `Scavenger`, `Medic`, `Racer`, `Snow Rider`, `Breton Stripe`, `Techwear`, `Orange Camo`, `Tie-Dye Summer`, `Dino Tee`, `Bolt Tee`, `Heart Tee`, `Pizza Tee`, `Rocket Tee`, `Ghost Tee`, `Cat Tee`, `Planet Tee`, `Cactus Tee`, `Crown Tee`, `Gridiron`, `Karate Gi`, `Chef`, `Firefighter`, `Police Officer`, `Scientist`, `Construction`, `Mechanic`, `Tuxedo`, `Business Suit`, `Velvet Blazer`, `Summer Linen`, `Wizard`, `Pirate Captain`, `Viking`, `Royal`, `Cyberpunk`, `Star Captain`, `Vampire`, `Skeleton`, `Zombie`, `Witch`, `Pumpkin Patch`, `Mummy`, `Hiker`, `Festive Sweater`, `80s Aerobics` |
| `tee` | a plain tee in any colour (hex), with jeans and sneakers (same: only if they turn down a painted outfit) |
| `view` | where the camera looks (and, in the players' studio, which page is open): `head`, `hair`, `hairShape`, `hairTuft`, `brow`, `eye`, `mouth`, `shirt`, `paint`, `anim`, `finish` |
| `random` | `true` for a random character (then adjust) |
| `reset` | `true` to start from the default character (takes the accessories off too) |
| `accessories` | `{ kind: which }`: what to wear, all of it (see "Accessories"). `which` is a name, a number, or `{ n, fit }`; for glasses also `{ design, name, fit }` |

## API reference (`window.GrugStudio`)

| Call | What it does |
| --- | --- |
| `whenReady` / `ready` | Promise / flag: the studio has loaded |
| `options()` | every choice, as above |
| `get()` | the current look |
| `set(look)` | apply any of the keys above; returns `get()` |
| `random()` | a random character |
| `paintOutfit(outfit)` | set the outfit description, open the painting steps, and return the numbered Gemini steps |
| `steps()` | the whole recipe as numbered steps |
| `prompt(outfit?)` | the Gemini prompt (sets the outfit text first if given) |
| `copyTemplate()` | copy the template picture to the clipboard |
| `copyPrompt(outfit?)` | copy the prompt to the clipboard |
| `downloadTemplate()` | save `roblox-clothing-reference.png` |
| `templateDataURL()` | the template picture as a PNG data URL |
| `wear(image, { review })` | load a painted picture, auto-align, and wear it (`review: true` stops at the alignment sheet) |
| `wearIt()` | same as **Wear it** on the alignment sheet |
| `match()` | silhouette match 0–1 for the pasted picture |
| `status()` | where things stand (`customOutfit`, `match`, `pearls`) and `next`: what's left to do |
| `finish()` | open the last page (players' studio) and return `status()` |
| `downloadR6(name?, { spendPearls, starterOutfit }?)` | download `<Name>.glb` (rigged Roblox R6). Refuses until a painted outfit is worn (`starterOutfit: true` overrides, only when the person asked for no custom outfit) and costs 25 Pearls the first time (`spendPearls: true`, only after the person said yes) |
| `downloadZip({ spendPearls }?)` | download the whole set (same price and rules as `downloadR6`) |
| `r6Base64({ spendPearls }?)` | the `.glb` as base64 (same price and rules) |
| `r6Script()` | the Roblox Studio R6 setup script |
| `saveForGames(name?)` | save the current character to **My outfits** (free) so it can be played in the Grug Arcade games; the first one saved becomes the one they play as |
| `outfits()` | the saved outfits: `[{ id, name, active }]` |
| `playAs(id)` | play the Grug games as that outfit (`null`: the games' own character) |
| `openOutfits()` | open the **My outfits** sheet (players' studio only) |
| `accessories.browse(kind, page?)` | the pieces of a kind, 15 a page: `[{ n, name }]` |
| `accessories.wear(kind, which, fit?)` | wear one (a name, a number, or for glasses `{ design }`); returns `check(kind)` |
| `accessories.fit(kind, { y, z, x, rx, ry, rz, s })` | move, turn or resize a worn piece; returns `check(kind)` |
| `accessories.check(kind?)` | how each piece sits: `{ kind, name, on, fit, hiddenByHair }` |
| `accessories.look(kind)` | turn the camera to a piece |
| `accessories.list()` | what is worn (the same as `get().accessories`) |
| `accessories.remove(kind)` / `accessories.clear()` | take one off / take everything off |
| `pack.sheet()` | one PNG data URL of the character from four sides |
| `pack.add({ spendPearls, starterOutfit, glb }?)` | add the character as it stands to the itch.io pack (its turn and its `.glb`; same price and rules as `downloadR6`) |
| `pack.list()` / `pack.remove(i)` / `pack.clear()` | what is in the pack |
| `pack.kit({ title, slug, free, price, tags, blurb, bullets, download }?)` | download `<slug>-itch-kit.zip`: cover, GIFs, screenshots, upload zips, `page.md` |
| `wardrobe()` | the ready-made Wardrobe: `[{ id, name, theme, desc }]`, each one a top and a bottom, except the Graphic tees (`only: 'top'`: a plain tee with a pixel-art print, worn with `wearTop`) |
| `wearTop(id, { rightArm, leftArm }?)` | wear a Wardrobe top; `rightArm` / `leftArm` take the sleeve from another top |
| `wearBottom(id)` | wear Wardrobe bottoms (trousers and shoes) |

## Playing as the character in the Grug Arcade

Characters can also be played in the games at https://grugdigital.com/arcade/ (Zone Royale, Slide 999 KM, Zombie
Zones and the rest). If the person wants that, call `await GrugStudio.saveForGames('<name>')` once the outfit is worn:
it's free, stays in their browser, and the games dress their player in it (their other saved outfits show up as the
other players). In the players' studio (`/character/`) the **My outfits** button lists them, with **Play as**, **Edit**,
**Rename** and **Delete**. The games' own outfits (Ranger, Scavenger, Medic, Racer, Snow Rider) are in the Wardrobe
there under **Grug games**.

## The Claude skill

People building Roblox games can install a Claude skill that sends Claude here whenever their game needs
characters: https://grugdigital.com/character/roblox-characters.zip (add it in Claude under Customize › Skills,
+ › Create skill › Upload a skill; for Claude Code, unzip it into `~/.claude/skills/`). It also covers importing the
`.glb` into Roblox Studio, setting up the R6 rig, and spawning NPCs.

## Good manners

- Send Gemini only the template picture and the prompt.
- Leave signing in to the person. Never type passwords or payment details.
- Spend Pearls only after the person says yes, and never buy Pearls or Grug Gold for them.
- Stay in the agents' studio unless the person asks for the players' one.
- Tell the person what you made and where the file is. If a step didn't work and you fell back to something else (a
  ready-made outfit, a recipe link), say so.
