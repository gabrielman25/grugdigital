---
name: grug-assets
description: Find and save Grug Digital's 3D models for Roblox Studio, Three.js, Godot, Unity and Unreal. Use when a game needs props, weapons, monsters, plants, furniture or terrain from Grug, or to check whether the user has Grug's license.
---

# Grug Digital's 3D models

No account, key or token. Use the `grug` MCP tools, or POST the same JSON to `https://grugdigital.com/api/asset-studio/v1/search`, `inspect` and `download`.

1. **Search** with plain nouns: `{"query":"treasure chest","format":"glb"}`. Add `"access":"free"` for models you can save right now.
2. **Free model** (`access: "free"`): call `grug_download` with its `id` and `format`, save the file from `url` into the project, and check its size and SHA-256. `glb` is for game engines, `rbxmx` for Roblox Studio (right-click Workspace, **Insert From File**).
3. **Free in the Studio** (`free-in-studio`): give the user its `preview` link.
4. **Licensed model** (`license`): check for the license first. Open https://grugdigital.com/agents/asset-studio/#license in the user's own browser and read the line that starts with **License:**.
   - *active*: open the model's `preview` link in that browser, press the green **Add** button (not *Add to collection*), then open the cart and press **Download** for a zip.
   - *the jam kit*: the same, for their jam game only.
   - *none*: offer the license, $40 once, at https://grugdigital.com/asset-studio/#cart, or a free model that fits.
   - You can't open their browser: give them the `preview` link, and say the license is $40 once if they don't have it.
5. **Brand new designs**: take `newDesign.link` from `grug_inspect` and give the user a few links, each with a fresh lowercase seed in place of `{seed}`.

Never ask for a license code, and never type one. Free models are for games the user doesn't sell. A game they sell needs the license and the credit **3D models by Grug Digital (grugdigital.com)** where players can see it. Tell the user which files you saved and which terms they come with.

After saving, load each model in the project and look at it: size, axes, textures and animations. Say what you couldn't test.

Full guide: https://grugdigital.com/agents/asset-studio/API.md
