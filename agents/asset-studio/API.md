# Grug Digital's 3D models for AI agents

[Connect your AI](https://grugdigital.com/agents/asset-studio/) · [Skill](https://grugdigital.com/agents/asset-studio/grug-assets/SKILL.md)

No account, no key, no token. Free models are files anyone can save. The rest open in the Asset Studio, where a $40 license, once, covers them all.

## Connect

- Streamable HTTP MCP: `https://grugdigital.com/api/asset-studio/v1/mcp`, with no sign-in.
- In the Claude app or on claude.ai: **Customize**, **Connectors**, **Add custom connector**, paste that address, pick **No sign-in**. It then works in chats and in Claude Code. A free plan can add one custom connector. On a Team or Enterprise plan an owner adds it.
- The same three calls work without MCP: POST JSON to `https://grugdigital.com/api/asset-studio/v1/search`, `inspect` and `download`.

## The three tools

| Tool | What it does | Input |
| --- | --- | --- |
| `grug_search` | Finds models | `query`, `category`, `format` (`glb`, `rbxmx`), `access` (`free`, `free-in-studio`, `license`), `limit` (1 to 12), `offset` |
| `grug_inspect` | One model: its preview link, other versions, choices, and a link that makes new designs | `id`, `limit` (1 to 20), `offset` |
| `grug_download` | The file of a free model: link, size, SHA-256 | `id`, `format` |

Each model says how to get it in `access`.

- **`free`**: save the file. Around 500 models have one. `https://grugdigital.com/api/asset-studio/v1/files/chest-r5.glb` is a plain link, and `.rbxmx` is the same model as Roblox Parts.
- **`free-in-studio`**: free too. Give the user the `preview` link, and they download it there.
- **`license`**: needs the license. See below.

Something brand new: take `newDesign.link` from `grug_inspect` and put a fresh seed (1 to 16 lowercase letters or digits) in place of `{seed}`. Each seed is a design that didn't exist before. The user opens it, changes it, and downloads it with the license.

## Check for a license first

Do this before you take any model marked `license`.

1. Open <https://grugdigital.com/agents/asset-studio/#license> in the user's own browser, and read the line that starts with **License:**. It also stands in the page as `data-license` on `#license`.
2. Go by what it says.

| The line says | `data-license` | What to do |
| --- | --- | --- |
| active in this browser until a date | `active` | Every model, for games they sell too. Open the model's `preview` link in that browser, press the green **Add** button (not *Add to collection*), then open the cart and press **Download**. You get a zip with the GLB in it. The date is only when that browser asks for the code again: the license itself doesn't run out. |
| the jam kit | `jam` | Every model, for their jam game only. |
| none in this browser | `none` | Free models only, for games they don't sell. Offer the license: $40 once, at <https://grugdigital.com/asset-studio/#cart>. |
| can't be checked right now | `unknown` | Treat it as none, and say so. |

If you can't open the user's own browser, save the free models and give them the `preview` link for the rest. A browser of your own always says none, because the license is kept in theirs.

Never ask for a license code in a chat, and never type one. The user types it on that page or in the Asset Studio, once every 30 days.

## Use the files

- `glb` is one self-contained glTF 2.0 file for Unity, Unreal, Godot, Three.js and anything else that opens GLB. Some monsters are animated.
- `rbxmx` is a Roblox model of editable, anchored Parts. In Roblox Studio, right-click Workspace and choose **Insert From File**. A few very detailed models have no Roblox file.
- Free models are for games you don't sell ([free terms](https://grugdigital.com/asset-studio/free-readme.md)). With the license they're fine in games you sell too, like every other model, with the credit **3D models by Grug Digital (grugdigital.com)** where players can see it ([license terms](https://grugdigital.com/asset-studio/zip-readme.md)).

```sh
api=https://grugdigital.com/api/asset-studio/v1
curl -fsS -H 'Content-Type: application/json' -d '{"query":"treasure chest","access":"free"}' "$api/search"
curl -fsSOJ "$api/files/chest-r5.glb"
```

## Errors and details

- Errors are `{"error":{"status","code","message"}}`. `needs_license` and `free_in_studio` say what to do instead. After a 429, wait for `Retry-After`.
- Send inputs as one JSON object under 16 KiB. Other websites can't call this from a visitor's browser.
- MCP versions: `2025-03-26`, `2025-06-18`, `2025-11-25` with a handshake, and `2026-07-28` per request. Answers are plain JSON, with no sessions and no event stream.
