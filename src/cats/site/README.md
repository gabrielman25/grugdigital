# Cats in the Asset Studio

Cats are made in code from a seed: 11 breeds, 30 coats, 5 collars, 8 moves. No downloaded models or pictures.

- `../src/`: the generator. A detailed cat is sculpted in code, its coat is painted, and both are brought down to one PS1 mesh (about 950 to 1,400 triangles), one 256 px picture and one skeleton.
- `adapter.js`, `gen.js`: the generator as a Studio pack (`gens/cats.js`).
- `files/`: the finished pack and its shelf pictures.

**A new build of `/asset-studio/` replaces its folder. Put the cats back with, in the repo's main folder:**

```sh
node src/cats/site/add-cats.mjs .
python3 src/cats/site/release.py
```

The first adds the pack, the kinds, the ready designs, the search words and five small places in `studio.js`. It stops if the Studio changed there. The second refreshes what reads the Studio: the menu, the phone's model list, the agents' receipt and index, and Megan's list of models. Both can be run twice.

After a change to the generator: `sh src/cats/site/bundle.sh`, the two commands above, then `sh src/cats/site/shoot.sh .` for new shelf pictures (it opens the Studio itself and needs playwright-core and @sparticuz/chromium), then the two commands again.

**The eyes** are three pictures in the one texture: open, half open, closed. The open eye is part of the head. The other two are the same few faces again, on the bones `eyesHalf` and `eyesShut`, whose scale is 1 to show and 0.01 to hide. The `.glb` switches them with STEP keys, so a blink plays in any engine without a script, and the clip `blink` holds one by itself. To blink from a game's own code: half = `eyesHalf` 1, closed = both 1, open = both 0.01.
