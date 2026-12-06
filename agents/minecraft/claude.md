# Grug Minecraft Skin Studio: guide for Claude

Someone pasted **https://grugdigital.com/agents/minecraft/** into a chat and asked for a Minecraft skin, something like
*"Make me a Minecraft skin wearing a red flannel shirt and jeans."* Here is how to make it and hand them the file.

**What you hand over:** a Minecraft skin PNG of a featureless blocky mannequin (no face, no hair: just the skin tone)
wearing a shirt and trousers. Two sizes:

| Size | File | Head | Works in |
| --- | --- | --- | --- |
| **HD** (the default) | 128 × 128, `<Name>-hd.png` | 16 × 16 | Minecraft Bedrock (Dressing Room › Classic skins › Import) |
| **Standard** | 64 × 64, `<Name>.png` | 8 × 8 | Minecraft Java and Bedrock |

Only the base layer is used (the hat, jacket, sleeve and trouser overlay layers are left empty). The arms are the classic
4-pixel-wide ones, and the bottom row of each arm (1 pixel at 64, 2 at 128) is always skin: the hands. Downloading is
free, and everything stays in the person's browser.

**Three ways to dress it:**

1. **The Wardrobe**: 39 ready-made outfits (the Grug Avatar Studio's Wardrobe, converted to Minecraft), picked as a top
   and bottoms separately.
2. **Paint it in Gemini (Nano Banana)**: the page draws two grey blocky mannequins, Gemini paints the described outfit
   onto them, and the painted picture is pasted back, lined up and read onto the skin. Use this when the person describes
   an outfit the Wardrobe doesn't have.
3. **From Roblox**: a Roblox catalog preview picture of a shirt or pants is converted into the top or the bottoms.

## Choose your route

- **You can use a browser** (Claude in Chrome, computer use, Playwright or similar): follow **The full route**. Use the
  person's own browser where you can, since it's where they are signed in to Gemini.
- **You can only fetch pages**: follow **No browser: send a recipe link**.

Don't quiz the person. Read their description, pick a skin tone and an outfit that fit, show them (a screenshot if you
can), and change it if they ask. Use HD unless they say they play Java Edition or ask for 64 × 64.

## The full route

### 1. Open the studio

Open `https://grugdigital.com/agents/minecraft/` in a new tab, then:

```js
await GrugMinecraft.whenReady
GrugMinecraft.help()   // one-line summary of every call
```

Everything can also be done with the panel on the right if you work from screenshots: **1 Skin** (HD / Standard, skin
tone, name), **2 Outfit** (tabs: Tops, Bottoms, Gemini, From Roblox, then the clothes colour sliders), **3 Download**.

### 2. Set the skin

```js
await GrugMinecraft.set({
  name: 'Maple',          // the file name: Maple-hd.png
  res: 128,               // 128 (HD, default) or 64 (Standard)
  skin: 'Light orange'    // a tone name below, or any hex: '#c68642'
})
```

Skin tones: Pastel brown `#ffcc99`, Light orange `#eab892`, Nougat `#cc8e69`, Dark orange `#a05f35`, Brown `#7c5c46`,
Reddish brown `#694028`, Bright yellow `#f5cd30`, Medium stone grey `#a3a2a5`, or any hex.

### 3a. A ready-made outfit

```js
GrugMinecraft.wardrobe()                     // [{ id, name, theme, desc }]
await GrugMinecraft.wearOutfit('Police Officer')   // top and bottoms from the same outfit
await GrugMinecraft.wearTop('Gridiron')            // or mix: a top from one
await GrugMinecraft.wearBottom('Techwear')         // and bottoms from another
await GrugMinecraft.set({ top: 'none' })           // no top (bare torso and arms)
```

Names are matched loosely (`'police'` finds *Police Officer*).

### 3b. A custom outfit painted in Gemini

Turn the request into a concrete outfit (each garment, colours, patterns, shoes; bold and simple reads best at skin
resolution) and open the painting steps:

```js
await GrugMinecraft.paintOutfit('red and black buffalo check flannel shirt, dark-wash jeans, brown work boots')
```

It returns these steps:

1. **Click** the page's **Copy picture** button (Gemini tab). Use a real click: browsers only let a click put a picture
   on the clipboard. Wait for "Picture copied".
2. Open **https://gemini.google.com/app** in a new tab. If Gemini asks the person to sign in, ask them to do it (never type
   a password). Click the message box and press **Ctrl+V** (**Cmd+V** on a Mac). A thumbnail of two blocky mannequins
   appears.
3. Back on the page, **click Copy prompt**. In Gemini click the message box after the thumbnail and press Ctrl+V. Don't
   type the prompt: it has line breaks and Enter sends it early.
4. Click **Send** and wait 20 to 60 seconds. If Gemini answers in text, reply *"Please generate the edited image now,
   keeping the picture exactly the same apart from the clothes."*
5. Check the picture: the same two mannequins in the same places, on white, with no faces, hair, hats or props added. If
   not, ask again: *"Keep the exact same picture, layout and camera. Only paint the clothes onto the blocks."*
6. Hover Gemini's picture and click its **Copy image** button.
7. Back on the page, click an empty part of the 3D view and press **Ctrl+V**. The line-up sheet opens with a
   **Silhouette match**: 80% or more, click **Wear it**; lower, click **Auto-align** and check the blue outlines sit on
   the mannequins, or ask Gemini again.

If copying the picture fails, `GrugMinecraft.downloadTemplate()` saves `minecraft-skin-reference.png`; attach it in
Gemini with the **+** button. If copying Gemini's picture fails, use its **Download** button, then **Choose the painted
picture** on the page. If you already have the painted picture as a `data:` URL, base64 PNG, Blob or same-site URL:
`await GrugMinecraft.wear(image)` lines it up and wears it in one go (`{ review: true }` stops at the sheet).

Bare skin Gemini leaves showing (necklines, short sleeves, shorts) takes the chosen skin tone, so the tone can still be
changed afterwards.

### 3c. From a Roblox catalog picture

If the person has a Roblox shirt or pants they like, take the item's catalog preview picture (the 420 × 420 picture of the
blocky character wearing it, uncropped) and drop or paste it on the page (or the **From Roblox** tab), or:

```js
await GrugMinecraft.importRoblox(image)   // → { kind: 'shirt' | 'pants' | 'outfit', match, top, bottom }
```

Four examples are on the From Roblox tab (a suit jacket, a blue jacket, jeans, a cami and shorts):
`GrugMinecraft.robloxExamples()` lists them with their URLs, and `importRoblox(url)` converts one.

Shirts become the top, pants the bottoms (Roblox pants that also paint the torso are shown with no top, as in Roblox).
Anything the item leaves bare takes the skin tone. The picture only shows the front, so the sides and back are filled in
from it. A Roblox classic clothing template (the 585 × 559 shirt or pants file) works too: pass
`{ as: 'shirt' }` or `{ as: 'pants' }`, since the same layout is used for both. `GrugMinecraft.convertRoblox(image, { as })`
returns the converted layers without wearing them. `{ as: 'shirt' }` or `{ as: 'pants' }` forces the kind. Only use pictures the person has the right to use.

### 4. Colour, check, download

The clothes' **brightness, contrast and saturation** sliders apply to every outfit (never the skin tone):
`GrugMinecraft.set({ brightness: 10, contrast: 15, saturation: 20 })` (−50 to 50, −50 to 50, −100 to 100).

`GrugMinecraft.cam('front')` / `cam('back')` turn the 3D view; take a screenshot and check it. Then:

```js
await GrugMinecraft.download()   // → { file: 'Maple-hd.png', res: 128 }
GrugMinecraft.skinDataURL()      // the same PNG as a data URL, if you can write it to a file yourself
```

The file lands in the browser's downloads folder. Send it to the person if you can reach it; otherwise tell them the
file name and where it is, and how to use it: Bedrock: Dressing Room › Classic skins › Import (pick the classic,
4-pixel-arm model). Java (Standard only): minecraft.net profile › Skin › upload, model **Classic**.

## No browser: send a recipe link

```
https://grugdigital.com/agents/minecraft/?name=Maple&res=hd&skin=eab892&look=police-officer
https://grugdigital.com/agents/minecraft/?name=Maple&skin=cc8e69&outfit=red+flannel+shirt%2C+dark+jeans%2C+brown+boots
```

Keys: `name`, `res` (`hd` / `standard`), `skin` (a hex without `#` or a tone name), `top`, `bottom`, `look`, `outfit`
(opens the Gemini steps with the prompt written), `brightness`, `contrast`, `saturation`. Then tell the person the steps.

## API reference (`window.GrugMinecraft`)

| Call | What it does |
| --- | --- |
| `whenReady` / `ready` | Promise / flag: the page has loaded |
| `options()` | resolutions, skin tones, slider ranges, the wardrobe |
| `get()` / `set(o)` | the current skin; set any of `name`, `res`, `skin`, `top`, `bottom`, `look`, `brightness`, `contrast`, `saturation`, `outfit`, `reset` |
| `wardrobe()`, `wearTop(id)`, `wearBottom(id)`, `wearOutfit(id)` | the ready-made outfits (`'none'` for nothing) |
| `paintOutfit(desc)` | set the description, open the Gemini tab, return the steps |
| `prompt(desc?)`, `copyPrompt(desc?)`, `copyTemplate()`, `downloadTemplate()`, `templateDataURL()` | the Gemini prompt and picture |
| `wear(image, { review })`, `wearIt()`, `match()`, `autoAlign()` | bring Gemini's picture back |
| `importRoblox(image, { as, name })` | a Roblox catalog picture → top or bottoms |
| `status()` | where things stand; `next` says what to do |
| `download()`, `skinDataURL()` | the skin file |
| `cam('front' \| 'back')`, `walk(on)` | the 3D view |

## Good manners

- Send Gemini only the mannequin picture and the prompt. Leave signing in to the person.
- Don't paint real people, brands' logos or other people's characters onto a skin.
- Tell the person what you made, which size, and where the file is.
