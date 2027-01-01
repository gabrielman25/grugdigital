# The Asmongold jam kit's codes

The owner gives everyone in Asmongold's AI Game Jam (January 2027) the site's downloads for free. The free itch.io page hands out a key file of its own, not the paid license's:

- Its codes look like `JAM-XXXX-XXXX-XXXX`, a new one each hour, **through February 1, 2027 (Central)**. A pasted code opens the same downloads as the license, for the usual 30 days.
- `static/pack-shack/jam-codes.js` is the site's half: a fingerprint of each hour's code and a few lines that teach `PackCodes` to check them. It is loaded right after `license-table.js`
  everywhere a code is checked: the Asset Studio, its people and cartoon makers, the two catalogs, the Avatar Maker, Pack Shack's finish page, and the agents' `redeem`.
  `codes.js` and `license-table.js` are unchanged, a paid `GRUG-` code never touches the jam's table, and a page where the jam's file doesn't load still takes paid codes.
- `PackCodes.why(code)` says in plain words why a jam code didn't open anything (too old, mistyped, or the jam is over); it is `''` for any other code.
- **The secret, the script that writes the table and the key file never go in this repo: it is public.** They are in the owner's project files. `jam-codes.tmpl.js` is the part without the table.
- After a new build of `/asset-studio/` is copied in, put the jam's lines back in `studio.js`, `characters/creator.js` and `cartoon/maker.js` (search for `jam-codes.js` and `PackCodes.why` in this commit).
- When it is over: nothing breaks if all this stays. To take it out, drop `jam-codes.js` from those lists; `PackCodes.why?.()` is then simply not there.
