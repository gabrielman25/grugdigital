---
name: grug-assets
description: Find, preview, generate and install Grug Digital Asset Studio models for Roblox Studio, Three.js, Godot, Unity and Unreal. Use for Grug MCP or REST asset requests, seeded variants and checking model access or credit.
---

# Grug Asset Studio

## Check access first

Call `grug_status` with `{}` before taking a download or generation step. With REST, GET `https://grugdigital.com/api/asset-studio/v1/status`. Use only the client's configured bearer or a private process variable named `GRUG_AGENT_TOKEN`. Send no Authorization header for anonymous access.

- Search, inspect and preview without a license. Use only records marked `access: "sample"` for free, non-commercial downloads. A free-in-Studio badge alone does not imply an agent sample.
- If the user wants commercial use, another model, customization or a generated seed and `connected` is false, give them https://grugdigital.com/agents/asset-studio/#license and pause the paid step. The same applies to HTTP 401. Do not downgrade a commercial request to a free file.
- The user enters a fresh code from their key file on the official website. Never ask for a code, key file or token in chat. Never read Studio storage, print the environment, put credentials into prompts, source, config literals or URLs, or send them to a different host.
- If an agent's transport holds the bearer but your project's process lacks it, ask the user to configure that process privately. Never extract credentials from a client. If permissions block network access, explain the specific missing access.

- If an error has the code `studio_download`, licenses are not switched on for agents. Save only the free samples. For every other model give the user its `preview` link. They open it, change it and download it in the Studio, where their license works.

## Choose the model

1. Call `grug_search` with short terms and a target format. Use `{"query":"treasure chest","format":"rbxmx","access":"sample"}` for a free example. Paginate with `nextOffset`. A result is a kind and one stock ID.
2. Call `grug_inspect` with `{"id":"chest-r5"}`. Use the returned `preview` URL for the exact stock item. A thumbnail sheet shows a family. Check `formats`, restrictions, available stock IDs and constraint choices. Send users to the preview for Studio-only types. Never scrape the site to bypass a gate.
3. For something new, take `newDesign.link` from `grug_inspect`, replace `{seed}` with a fresh lowercase seed for each design, and give the user the links. Each opens as a design that did not exist before.
4. Use `grug_download` for a stock file, `grug_generate` for a commercial variant, or `grug_batch` with one to three items. Keep the recipe alongside the project, excluding tokens and signed URLs. Do not silently change size, colors, resolution or seed after a limit error.

```json
{"id":"chest-r5","format":"rbxmx"}
```

```json
{"kind":"chest","seed":"kit42","constraints":{"form":"flat","lock":"gem"},"format":"glb"}
```

A seed has 1–16 lowercase letters or digits. Choose at most three values exactly as listed in `constraints`. Pair identical recipes in a single batch to get both formats. For commercial RBXMX only, optionally add `"roblox":{"density":20,"scalePercent":125,"colors":16,"collision":"off"}`. Keep the same scale across a set. A new render can take tens of seconds. Respect `retryAfter` and avoid polling.

## Save real files

A successful tool result contains compact JSON, sometimes in its first text block. For a batch use `files` in request order. Download the bytes to the local project now, before a licensed link expires. Request only the exact `https://grugdigital.com/api/asset-studio/v1/files/` paths. Reject redirects. For `auth: "one-time"` fetch the link once, with no header. For `auth: "same-bearer"` send the same bearer header, never a URL token. Verify byte count and SHA-256. Keep the supplied README beside the files. Do not commit download links.

Use this example with Node 20+ and the validated JSON object returned by a tool. For REST use the lines following the function. Adapt only the recipe and a new output directory to the project. Use a private process, avoid shell tracing and do not overwrite existing work.

```js
import { mkdir, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'

const site = 'https://grugdigital.com'
const api = site + '/api/asset-studio/v1/'
const token = process.env.GRUG_AGENT_TOKEN
const headers = token ? { Authorization: 'Bearer ' + token } : {}

async function get(url, options = {}) {
  const r = await fetch(url, { ...options, redirect: 'error' })
  if (!r.ok) throw Error('Grug HTTP ' + r.status)
  return r
}
async function save(result, folder) {
  const files = result.files ?? [result]
  if (!files.length || files.length > 3) throw Error('Check the tool response')
  await mkdir(folder, { recursive: true })
  const notices = new Set(), names = new Set()
  for (const file of files) {
    const u = new URL(file.url)
    const bearer = file.auth === 'same-bearer', paid = bearer || file.auth === 'one-time'
    if (u.origin !== site || u.username || u.password ||
        !u.pathname.startsWith('/api/asset-studio/v1/files/') ||
        !/^[a-zA-Z0-9_-]{1,140}\.(glb|rbxmx)$/.test(file.name) ||
        !['same-bearer', 'one-time', 'none'].includes(file.auth) || (bearer && !token))
      throw Error('Check origin, name and authorization')
    const notice = site + '/asset-studio/' + (paid ? 'zip' : 'free') + '-readme.md'
    if (file.readme !== notice) throw Error('Check terms')
    const r = await get(u, { headers: bearer ? headers : {} })
    const bytes = Buffer.from(await r.arrayBuffer())
    if (bytes.length !== file.bytes || createHash('sha256').update(bytes).digest('hex') !== file.sha256)
      throw Error('File verification failed')
    if (!notices.has(notice)) {
      const text = await (await get(notice)).text()
      await writeFile(folder + '/README.md', text, { flag: 'wx' })
      notices.add(notice)
    }
    let name = file.name
    for (let i = 2; names.has(name); i++) name = file.name.replace(/(\.[^.]+)$/, '-' + i + '$1')
    names.add(name)
    await writeFile(folder + '/' + name, bytes, { flag: 'wx' })
  }
}

// REST fallback. This specific example is a non-commercial prototype.
const status = await (await get(api + 'status', { headers })).json()
if (token && !status.connected) throw Error('Reconnect on the Grug website')
const request = { id: 'chest-r5', format: 'rbxmx' }
const meta = await (await get(api + 'download', {
  method: 'POST', headers: { ...headers, 'Content-Type': 'application/json' },
  body: JSON.stringify(request)
})).json()
await save(meta, 'assets/grug/chest')
```

## Integrate and check

- **Roblox Studio.** Use `.rbxmx` directly. In Explorer, right-click Workspace and choose Insert From File. Check the named Model, Part count, bounds in studs and collision in a local place. These are anchored, editable Parts in a static pose. No mesh upload, scripts or avatar rig are included. Keep individual models grouped when moving them.
- **Three.js or HTML.** Serve the local GLB over HTTP. Import `GLTFLoader` from `three/addons/loaders/GLTFLoader.js` from your installed Three.js version. Use `const model = await new GLTFLoader().loadAsync('/models/file.glb')` and `scene.add(model.scene)`. Frame the loaded bounds, check texture contrast and preserve the authored filtering. Use `AnimationMixer` only if `model.animations.length` is positive and update it with delta seconds.
- **Godot 4.** Import the GLB under `res://` and instantiate its PackedScene. Check the root transform, materials and animation tracks in a test scene.
- **Unity and Unreal.** Use a compatible glTF importer such as glTFast in Unity or Interchange in supported Unreal versions. Check axes and meter-to-engine scale once. Verify textures, masks and animations in the target engine before promising they work.

For commercial use, keep the README beside the models and put **3D models by Grug Digital (grugdigital.com)** in the game's visible credits. If missing, create a credits screen players can open. For other work use its public credits or About area. Tell the user where you added the credit and why it is required. If they decline, explain that the license does not cover use without credit. Follow the complete terms in the key file and returned README. Report paths, verified sizes, license, credits and any runtime tests you could not run.

Setup and REST reference are at https://grugdigital.com/agents/asset-studio/ and https://grugdigital.com/agents/asset-studio/API.md.
