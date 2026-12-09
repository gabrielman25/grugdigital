# Accessory pack pages (`/packs/blocky-hats/` and `/packs/<slug>/`)

Search pages for the avatar accessory packs on itch.io, in the developers' section. They exist so people searching
for things like "blocky hats", "free low poly hats" or "hats for a blocky avatar" land on grugdigital.com (and in
Google Images), then go on to the pack on itch.io.

- `/packs/blocky-hats/`: every blocky pack side by side, which pack is for what, the free models, and the two packs
  for rounded heads (`#rounded`).
- `/packs/<slug>/`: one page per pack: what's in it, the pictures, every model with its triangle count and whether it's
  free, how to use the files and the licence, and links to the other packs.

## Files

| File | What it is |
| --- | --- |
| `packs.json` | The words, written by hand: each pack's name, itch link, regular price, intro, groups, formats, credit. `blocky: false` packs (rounded heads) are never called blocky. |
| `items.json` | Every model in every pack (name, description, triangles, free), read from the pack's asset zoo on itch.io (`zoo.json` or `items.json` next to the zoo's `index.html`). |
| `images.py` | Downloads each pack's cover and first three screenshots from itch.io into `static/packs/<slug>/`, draws the share cards in `static/og/`, and embeds XMP metadata (title, description, keywords, Creator, Credit Line, Copyright) for Google Images. `--tag` only rewrites the metadata. |
| `build.py` | Writes the pages. Never hand-edit them. |

## When you…

- **add an accessory pack:** add it to `packs.json` and its models to `items.json`, run `images.py <slug>`,
  `build.py`, then `python3 src/seo/seo_head.py` (it reads `packs.json` for the share cards, JSON-LD and sitemap).
- **change a pack's models or words:** edit the JSON, then `build.py` and `seo_head.py`.
- **change a pack's cover or screenshots on itch:** `images.py <slug>`, then `seo_head.py`.

Packs whose textures are third-party (Hats & Headgear and Wings, Capes & Pet Gear use Pixel Perfection by XSSheep,
CC BY-SA 4.0) carry that credit on the page and in their pictures' copyright line, instead of "All rights reserved".
The pictures here aren't in `src/seo/images.json`: `images.py` tags them itself, so `tag_images.py` doesn't overwrite
that credit.

## Character packs (`/packs/grug-characters-general-1/`)

`characters.json` (the words, by hand) and `characters.py` (the page and its pictures) make one page per character
pack, in the storefront's brand kit v3 look (a detail page: a band in the Characters yellow, cover cards with their names
underneath, short tables; the `s-*` detail pieces at the bottom of `static/grug/site.css`), not the older dark look of
the accessory pages. The pictures are rendered from the pack's own `.glb` files
(`render/README.md`), so they show the real models. The page states the facts plainly (counts, clip names, rig, scale,
formats, engines, licence, the free character) and answers the usual questions, which `src/seo/seo_head.py` also writes
as `FAQPage` and `Product` JSON-LD: that is what search engines and AI assistants read. Keep it in step with the itch.io
page, and never list an engine or a format that isn't in the download.

    python3 src/packs/characters.py [--images DIR]
    python3 src/seo/seo_head.py

## The storefront grids (`storefront.py`)

`/packs/` and the home page fill their pack grids with a script, which most AI crawlers never run. `storefront.py`
writes the same cards into the HTML from `static/itch-assets.json` (site.js swaps in the live list); re-run it after
refreshing that file.
