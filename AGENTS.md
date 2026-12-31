# Notes for every agent working on this repo (ChatGPT, Codex, Claude and others)

`main` is the live site, grugdigital.com: a push to `main` is public within minutes. Other agents push here too, so fetch and rebase first, and keep changes small.

**Must read before you change any page: [docs/MOBILE.md](docs/MOBILE.md).** On a phone this site is an app: an app bar, tabs, and a bar with previous, next, Full screen and Install. Full screen is offered, never asked for: no box over a page (the owner's call, December 30, 2026).
Shared files do that (`static/grug/phone-app.*`, put in by `functions/_middleware.js`), so:

1. Phones get the app, computers get the website. Never change one for the other.
2. No page makes its own bottom bar, Back button, full screen button, install button or toast.
3. A maker is one screen with no page scroll. Every choice has a picture. Brand kit colours and icons only.
4. Never break out of the frame (`target="_top"`, `window.top.location`), never use `alert` or `confirm`.
5. Before a push: `python3 src/brand/stamp.py`, then `cd src/phone && node check.mjs /the-page/`, and **look at the picture it makes**.

## Megan knows about new assets and tools

Megan's knowledge is generated from the canonical Asset Studio catalog and the shared public menu, finder and phone store. For every addition, rename, removal or metadata change, complete the normal asset/tool release (including its genuine name, description, aliases, real controls, menu/finder/store entry and existing index/receipt updates). Then **run `python3 src/megan/sync.py`** and commit the generated files in `asset-studio/megan/` with that release. It uses the original, hash-verified WordNet archive in a local cache, not an AI service. Add extra aliases or semantic facets in `src/megan/vocabulary.json` only when useful; never assign an arbitrary stand-in. The required brand stamp checks for stale Megan data and refuses to stamp an incomplete release. For exact instructions see [Megan's shared registry guide](src/megan/README.md). Test that the new item/tool is discoverable in signed-out Ask Megan on computer and phone and that actual capabilities/checkout are unchanged.

**Then read [CLAUDE.md](CLAUDE.md)** for everything else: what each page is, the brand kit, what the owner has decided, and how to add a page. It is written for all
agents, not only Claude. The rules people break most often: no accounts and nothing stored about visitors, no toasts or floating pills, no tutorials or explaining text,
no gradients or thin accent lines, and a new page goes in the menu, on the home page and on `/directory/` with a picture.
