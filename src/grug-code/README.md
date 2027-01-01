# The Grug Code step

The last step before a skin is downloaded from the Roblox to Minecraft converter (`/roblox-to-minecraft/convert/`), the owner's idea of December 31, 2026:
see the skin in 3D under Grug Digital watermarks, type a 4-digit Grug Code from the Roblox game, spin a wheel, and every slice pays for the skin.

**It is off on grugdigital.com.** It shows on test links (`*.pages.dev`) and on this computer only. The live converter and its free download are untouched until
`LIVE` in `static/grug-code/settings.js` is true, and that waits for the owner's yes and a public game.

| File | What it is |
| --- | --- |
| `static/grug-code/settings.js` | every setting and every word: LIVE, the game's address, points or Pearls, the price, the wheel, the tries |
| `static/grug-code/code.js`, `code.css` | the step itself, `window.GrugCode`. Any converter can use it: see the top of the file |
| `functions/api/grug-code.js` | checks a code and picks the slice, on the server |
| `src/grug-code/formula.js` | the formula, shared with the Roblox game. Server only |
| `src/grug-code/test.mjs` | `node src/grug-code/test.mjs` after any change |

- **A code** changes every two hours (UTC). This window's and the last one's both work, so one bought at 1:59 works at 2:00. People are told 1 hour. One code a day (UTC, the same
  day as in the game) in a browser.
- **Skin points** buy skins and nothing else, and are kept apart from Pearls, which come only with Grug Gold. `PAYS: 'pearls'` switches to Pearls.
- **The game must never name the site or say what the code is for outside it** (Roblox's rules). The site may point at the game.
- **Nothing is kept about a visitor.** Points, the day and the skins paid for are in their browser. The skin is made in the browser too, so someone determined can get round this.

## Going live (only on the owner's yes)

1. A long random key, the same in both places and never in this repo: in the game's server script, and in Cloudflare (Pages, grugdigital, Settings, Variables and Secrets) as the secret `GRUG_CODE_KEY` for Production.
2. In Cloudflare (Security, WAF, Rate limiting rules): `/api/grug-code`, about 20 requests a minute from one address, then block. The function counts wrong tries itself, but only in each data centre.
3. In `settings.js`: `GAME`, the game's address, and `LIVE: true`.
4. The free downloads elsewhere (`/skins/`, `/skins/classic/`, `/skins/unlock/`, the itch.io build, the extension) are not part of this step. The owner decides about those.
