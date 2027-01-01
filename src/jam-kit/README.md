# The Asmongold jam kit's pass

The owner gives everyone in Asmongold's AI Game Jam (January 2027) the site's downloads for free. There are no codes: **`/asmongold-game-jam/unlocked/`** shows the terms, and
**I accept** gives that browser the jam pass, through February 1, 2027 (Central). The kit's itch.io page has one button that opens that address.

- `static/pack-shack/jam-codes.js` holds the pass and its end, and teaches `PackCodes` both. It is loaded right after `license-table.js` everywhere a license is checked: the Asset Studio, its people
  and cartoon makers, the two catalogs, the Avatar Maker and Pack Shack's finish page. The pass is saved in the same place as a paid code (`grug.packshack.license.v1`) as `{ code, hour }`, and never
  replaces a working paid one. `codes.js` and `license-table.js` are unchanged, and a page where this file doesn't load still takes paid codes.
- **Nothing unlocks before I accept** (the owner's call, January 1, 2027). `PackCodes.jam.accept()` saves `grug.jam.terms.v1` as `{ terms: VERSION }`, and the pass opens nothing anywhere without it.
  A change to what the terms allow: raise `VERSION` in `jam-codes.js`, and the same number in `asset-studio/studio.js` (`jamPass`) and `functions/_middleware.js`, and everyone is asked again. Who opened
  the kit before there were terms is sent to them once (the second line of `PHONE` in the middleware). `jam-codes.js` is in the Avatar Maker's offline list: after a change, run `src/avatar-maker/offline.py`.
- After the unlock the page shows the four kinds of characters, two or more of each: `people-*.webp`, written by `python3 src/jam-kit/people.py`.
- It ends by itself: `PackCodes.match` says no from the end on, `PackCodes.until(saved)` gives the date the pages show. The 30 days of a paid code don't apply to the pass.
- **The jam kit has its own license**: only for a game made for the jam, with the credit image in its itch.io description. The words are in `static/pack-shack/jam/README.md` and `PackCodes.jam.terms`;
  the image is `static/pack-shack/jam/grug-digital-credit.png`. Zips made with the pass carry these in place of the paid README.
- After a new build of `/asset-studio/` is copied in, put the jam's lines back in `studio.js`, `characters/creator.js`, `cartoon/maker.js` and `voxel/` (search for `jam-codes.js` and `PackCodes.` with
  `why`, `jam` and `until` in these files).
- When it is over: nothing breaks if all this stays.
