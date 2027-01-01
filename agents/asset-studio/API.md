# Grug Asset Studio for coding agents

[Connect your agent](https://grugdigital.com/agents/asset-studio/) · [Portable skill and file-saving example](https://grugdigital.com/agents/asset-studio/grug-assets/SKILL.md)

## Connect

- Use `https://grugdigital.com/api/asset-studio/v1/mcp` for Streamable HTTP MCP.
- In the Claude app or on claude.ai, open **Customize**, then **Connectors**, choose **Add custom connector**, paste that address and pick **No sign-in**. It then works in chats and in Claude Code. A free plan can add one custom connector. On a Team or Enterprise plan an owner adds it.
- With a license, use `https://grugdigital.com/api/asset-studio/v1/licensed` instead. It needs a sign-in, so choose **Sign in now** in Claude. In Codex press **Authenticate** next to grug under **Settings**, **MCP servers**, or let `codex mcp add` open the page. In Claude Code use `/mcp`. In Gemini CLI use `/mcp auth grug`. In Cursor sign in under **Customize**. Your browser opens Grug's page, and you type the current code from your key file there. No token to copy.
- Use `https://grugdigital.com/api/asset-studio/v1/` as the REST base. REST and MCP share the same catalog, export code, limits and license checks.
- First call `grug_status` or GET `status`. Missing authorization gives free access. An invalid, expired or revoked token is rejected. No browser cookie or local Studio unlock is accepted by the API.
- Public discovery and three featured downloads require no account or key. Free files are for non-commercial use. Grug's existing $40 one-time license covers the catalog, with visible credit required. There is no per-model charge. [Get a license](https://grugdigital.com/asset-studio/#cart).

A connection lasts up to 30 days, then the app asks you to sign in again. See or end it under [Your connections](https://grugdigital.com/agents/asset-studio/#connections), in the browser you used to sign in, or sign out in the app.

For a script, use a token. Open [A token for scripts](https://grugdigital.com/agents/asset-studio/#token). Enter the current hourly code from your key file in the browser. Set the issued agent token as `GRUG_AGENT_TOKEN` in the private environment that launches your agent. Restart the client. Check `grug_status` again. A token is scoped to Asset Studio exports for up to 30 days. The license itself does not expire. To disconnect, use **Check or revoke a token** on the same page, or POST `revoke` with `{}` and the bearer header. Remove the variable afterward.

Send `Authorization: Bearer <agent-token>` only to the official Grug endpoints over HTTPS. Omit the header completely for anonymous requests. Keep codes, the key file, tokens and signed URLs out of chat, shell history, logs and source control. Code redemption is a website action and is never an agent tool. Client and shell environments can differ. If the file-saving process cannot see the same variable as MCP, configure it privately on that host.

For a private terminal session, use a hidden prompt. In Bash run `read -rs -p 'Grug token ' GRUG_AGENT_TOKEN` and then `export GRUG_AGENT_TOKEN`. In PowerShell 7.1 or newer run `$env:GRUG_AGENT_TOKEN = Read-Host 'Grug token' -MaskInput`. Paste the agent token only at the hidden prompt. Launch your client from that shell. Close the shell when finished. For longer use, use a client-supported secret store.

## REST

Send a single UTF-8 JSON object with `Content-Type: application/json` for each POST. Keep requests under 16 KiB. Do not put inputs in query parameters. Cross-origin browser requests are unsupported. Use a local project process or your own trusted backend.

| Method and path | MCP tool | Input |
| --- | --- | --- |
| GET `status` | `grug_status` | No REST body. Use `{}` over MCP. Returns `connected`, `tier`, expiry for active grants, setup link, terms, `redemptionAvailable` and `renderingConfigured`. |
| POST `search` | `grug_search` | Optional `query` (80 characters), `category` (exact label), `format`, `access`, `limit` (1–12), `offset` (0–5000). |
| POST `inspect` | `grug_inspect` | `id` from search. Optional `offset` and `limit` (1–20) to list variants. |
| POST `download` | `grug_download` | Exact stock `id` and `format`. Optionally include `roblox` for licensed RBXMX. |
| POST `generate` | `grug_generate` | Licensed `kind`, `seed` and `format`. Optional `constraints` and `roblox`. |
| POST `batch` | `grug_batch` | `items` with 1–3 download or generation recipes. Validates all before rendering. Returns `files` in request order. |
| GET `files/…` | Returned URL | Fetch the file bytes using the exact returned URL. No separate MCP tool. |

Try public discovery with curl 7.82 or later.

```sh
api=https://grugdigital.com/api/asset-studio/v1
curl -fsS "$api/status"
curl -fsS --json '{"query":"treasure chest","format":"glb","access":"sample"}' "$api/search"
curl -fsS --json '{"id":"chest-r5"}' "$api/inspect"
curl -fsS --json '{"id":"chest-r5","format":"glb"}' "$api/download"
```

- Search returns one stock example per matching kind. Use `nextOffset` for the next page. `access` filters include `sample`, `commercial`, `studio-only` and `free-in-studio`. Some models available free in the interactive Studio require a commercial token for the connector. Filter on `sample` to use only the three anonymous files.
- Inspect returns the exact stock preview link, the kind's options, and a paginated stock list. `thumbnailSheet` is a family contact sheet. For free samples it also returns verified file metadata. A specialist exporter has no direct `formats`.
- Inspect also returns `newDesign`, a Studio link pattern. Each new lowercase seed in it is a brand new design that the user opens, changes and downloads in the Studio. It needs no token.
- Search ignores words such as “a”, “my” and “game”. If nothing matches every word, it returns the closest kinds and a `note` with the words it could not match.
- Where `redemptionAvailable` is false, requests beyond the free samples return 403 with the code `studio_download`. Give the user the preview link.
- Formats are `glb` (one full-quality, self-contained binary glTF 2.0 model, including supported animations) and `rbxmx` (one static Roblox XML Model with editable anchored Parts). `grug_batch` is a list of separate files. Use the interactive Studio for combined cart baseplates, scenes, doors, specialist characters and assets with additional files or attribution.
- A generated recipe uses a kind plus a deterministic seed of 1–16 lowercase ASCII letters or digits. Choose at most three exact values from `inspect.constraints`. Use `download` with a stock ID when you need that precise preview. A stock recipe includes curated parameters that a seed alone may not reproduce.
- For RBXMX only, `roblox` accepts `density` (1–40 cells per meter, up to two decimals), `scalePercent` (25–400, integer), `colors` (8, 16, 32 or 64), and `collision` (`box`, `off`, `areas`). Defaults match Roblox Mode at approximately 26.38 cells per meter, 100%, 8 colors and one box. The native minimum detail for tiny models still applies. Density changes detail and scale changes physical size. Omit the entire settings object for a free sample.

A licensed batch for the same generated model in two formats looks like this.

```json
{
  "items": [
    {"kind":"chest","seed":"kit42","constraints":{"form":"flat","lock":"gem"},"format":"glb"},
    {"kind":"chest","seed":"kit42","constraints":{"form":"flat","lock":"gem"},"format":"rbxmx","roblox":{"density":20,"scalePercent":125,"colors":16,"collision":"off"}}
  ]
}
```

## Download and integrate

Each file result includes `url`, `auth`, `name`, `format`, `bytes`, `sha256`, `license` and `readme`. GLB includes triangle, image and animation counts. RBXMX includes `parts`, `collisionParts`, `colors`, `studs` in X/Y/Z order and `staticPose`. The total includes collision Parts. The reference avatar, stage and preview lighting are excluded.

For `auth: "none"` use the public URL directly. For `auth: "one-time"`, which a signed-in connection gets, open the link once within 10 minutes, with no header. After that it opens again only in the browser that made the connection. Ask for the same model again to get a new link. A model made today does not count twice. For `auth: "same-bearer"` use the same private authorization header and the complete link, including its proof. The link expires in at most 10 minutes. It does not grant access on its own. Never follow a redirect carrying credentials. Verify the returned bytes and SHA-256, save to a new local path, and keep the supplied README alongside the model. [Copy the Node example from the skill](https://grugdigital.com/agents/asset-studio/grug-assets/SKILL.md).

For Roblox Studio, in Explorer right-click Workspace and choose **Insert From File**. Check Part count, size, grouping and collision in your own place. For browser games, serve the GLB from the project and load it with Three.js GLTFLoader. Check textures, axes, units and animation support in the target engine.

For commercial use include **3D models by Grug Digital (grugdigital.com)** where players can see the credits. [Commercial README](https://grugdigital.com/asset-studio/zip-readme.md) · [Free README](https://grugdigital.com/asset-studio/free-readme.md). The terms in the original key file still apply.

## Limits and error handling

- New models share a daily limit across the service (`newModelsPerDay` in the status, six unless Grug sets another number, counted per UTC day), with a burst limit. One connection can use a quarter of it, and never fewer than six. Use a single batch for related files. Identical recipes can reuse a private 24-hour cache. Do not rely on it for storage. Samples and cache hits do not use a render job.
- Allow 95 seconds for a new render and HTTP overhead. Set your client’s tool timeout accordingly, or use REST for a slow batch. Some recipes can exceed the browser time or memory limit. Files are limited to 6,000,000 bytes, 970,000 gzip bytes each, 6,500 total Parts per file and a combined encoded render output of 2,300,000 characters. The native grid safeguards also apply. Use a smaller batch or explicitly choose a coarser density. No automatic quality reduction.
- Public service availability does not imply commercial configuration. Check `redemptionAvailable` and `renderingConfigured`. If disabled, use the interactive Studio or public samples.
- REST failures have `error.code`, `error.status` and `error.message`. Some include `setup` or `retryAfter` in seconds. HTTP 400/413/415 indicate a bad input, size or media type. HTTP 401/403 mean missing access or an invalid link. HTTP 404 means unknown asset or path. HTTP 410 means request a new download link. HTTP 422 indicates an unsupported or oversized recipe. HTTP 429 indicates a rate or render limit. Respect `Retry-After`. HTTP 5xx indicates temporary or configuration trouble. Never loop retries.

## MCP transport and client notes

Use POST with JSON-RPC 2.0 and `Accept: application/json, text/event-stream`. For clients that initialize a session, the server negotiates `2025-11-25`, `2025-06-18` and `2025-03-26`. Send `initialize`, `notifications/initialized`, `tools/list` and `tools/call`. Include the negotiated `MCP-Protocol-Version` header after initialization. Responses are stateless JSON or HTTP 202 for notifications. There is no standalone SSE stream or session DELETE. Read the first text content block as JSON and check `isError`. A missing or invalid transport credential may return an HTTP error before a tool runs.

The licensed address is the same server behind a sign-in: OAuth 2.1 with PKCE (S256), protected resource metadata, client ID metadata documents, dynamic registration, rotating refresh tokens and the `iss` response parameter. Passes go back only to apps on your own computer and to the apps Grug knows (Claude, ChatGPT, Cursor, VS Code).

The same endpoint supports per-request `2026-07-28` messages including `server/discover`. Include the matching `MCP-Protocol-Version` and `Mcp-Method` headers, `Mcp-Name` for tool calls, and the standard `params._meta` protocol version, client identity and capabilities. No initialization handshake is needed on that version.

The [setup page](https://grugdigital.com/agents/asset-studio/) provides the Codex command and client-specific configuration. Merge only the Grug entry so other servers remain intact. If switching from anonymous to commercial access, update the existing entry and restart the client. For an older VS Code editor using `.vscode/mcp.json` instead of Copilot's workspace `.mcp.json`, use the following format and omit `headers` for free samples.

```json
{
  "servers": {
    "grug": {
      "type": "http",
      "url": "https://grugdigital.com/api/asset-studio/v1/mcp",
      "headers": { "Authorization": "Bearer ${env:GRUG_AGENT_TOKEN}" }
    }
  }
}
```
