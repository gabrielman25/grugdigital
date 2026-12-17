# Grug Sketch (`/sketch/`)

The owner's Grug Sketch app (`Grug-Sketch.html`, his file, kept as sent): you draw on a mannequin, Grug reads the drawing
and shows four takes, and the one you pick is built as a 3D piece (glasses, earrings, necklace, headphones, bag or hair)
and kept in its Catalog. **Never hand-edit `sketch/`**: change `build.py` and run

    python3 src/sketch/build.py

It writes `sketch/index.html`, `sketch.css` and `sketch.js`. It stops with a message if a patch no longer finds its
target in the owner's file (when he sends a new one, copy it over `Grug-Sketch.html` and fix whichever patch stopped).

Since December 2026 Sketch opens inside the Wizard Arcade: `/ugc/` (or `#hair`, `#accessories`, `#stuff`), Make UGC on `/skins/`,
or a shop in the game. The arcade opens `/sketch/?in` and draws the rooms with Sketch's camera (`HOST` in `build.py`; see
`src/wizard-arcade/README.md`). `/sketch/` goes on to `/ugc/`; `/sketch/?alone` is the version with its own street and rooms.

What the build changes (some notes below are from before v4):

- **The brand kit**: the storefront nav and menu, Schibsted Grotesk, lime for what is picked, the page's own themes
  replaced by one (`[data-theme=grug]`), and the Appearance and Accent settings hidden. Grug is the brand mark.
- **The engines are not copied**: the page loads the Clothing tab's own engines from `/character/acc/` (the four
  scripts in the owner's file are the same files, checked by the build).
- **Pieces go to the Character Studio**: every piece added to the Catalog is also written to IndexedDB `grug-sketch`,
  store `pieces` (`Studio.put`), in the studio's units (see the comment above `const Studio` in `build.py`). A piece
  removed from the Catalog is removed there too (`Studio.sync`). "Wear it" opens `/character/?wear=<id>`.
  The studio reads them in `src/character/accessories.js` (its first Clothing tab, **Mine**).
- **Blocky pieces are for the Minecraft skin only** (the owner's call, December 2026): they are worn in the Minecraft
  maker (`/character/?make=minecraft&wear=<id>`), where Mine lists only those and the other Clothing tabs are put away;
  the blocky avatar and Kenney makers list every other piece. They are kept apart (`mcWorn` in `accessories.js`), drawn
  on the Minecraft mannequin and put in the Minecraft `.glb`.
- **Everyone is the plain grey mannequin** (the owner's call, December 16, 2026), in the barber's chair too: no skin comes in from
  the Skins pages any more.
- **Save model** sits above Export model in the corner (the owner's call): it puts the piece in My stuff. Exporting still keeps a
  copy there as well, and neither saves the same piece twice.

Everything stays in the visitor's browser: nothing is sent anywhere.
