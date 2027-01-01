# The Asmongold jam kit's codes

The owner gives everyone in Asmongold's AI Game Jam (January 2027) the site's downloads for free. The free itch.io page shows the code right on the page (an HTML project), with a timer to the next one:

- Its codes look like `JAM-XXXX-XXXX-XXXX`, a new one each hour, **through February 1, 2027 (Central)**. A pasted code opens the same downloads as the license, for the usual 30 days.
- `static/pack-shack/jam-codes.js` is the site's half: a fingerprint of each hour's code and a few lines that teach `PackCodes` to check them. It is loaded right after `license-table.js`
  everywhere a code is checked: the Asset Studio, its people and cartoon makers, the two catalogs, the Avatar Maker and Pack Shack's finish page. Not the agents' `redeem`: a token there
  doesn't remember which license it came from, so it takes paid codes only.
  `codes.js` and `license-table.js` are unchanged, a paid `GRUG-` code never touches the jam's table, and a page where the jam's file doesn't load still takes paid codes.
- **A jam code has its own license** (the owner, December 31, 2026): only for a game made for Asmongold's jam, with the credit image in its itch.io description, and no link, because the jam's rules don't want entries to send people elsewhere. The words are
  `static/pack-shack/jam/README.md` and `PackCodes.jam.terms`; the image is `static/pack-shack/jam/grug-digital-credit.png`. With a jam code active, zips carry these in place of the paid README
  (the Asset Studio's cart and Roblox files, both character makers, the Minecraft skin packs, the Avatar Maker's README, Pack Shack's game files). A single picture or a single Roblox file has no
  room for the image. Paid codes and their files are exactly as before.
- A code is good for its own hour and the next one, so the timer on the itch.io page says that too.
- `PackCodes.why(code)` says in plain words why a jam code didn't open anything (too old, mistyped, or the jam is over); it is `''` for any other code.
- **The secret, the script that writes the table and the itch.io page never go in this repo: it is public.** They are in the owner's project files. `jam-codes.tmpl.js` is the part without the table.
- After a new build of `/asset-studio/` is copied in, put the jam's lines back in `studio.js`, `characters/creator.js` and `cartoon/maker.js` (search for `jam-codes.js`, `PackCodes.why` and `PackCodes.jam` in these files), and in `voxel/entry.js`.
- When it is over: nothing breaks if all this stays. To take it out, drop `jam-codes.js` from those lists; `PackCodes.why?.()` is then simply not there.
