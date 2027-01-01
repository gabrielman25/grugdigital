# The cartoony maker's injuries

A slider in ten steps, **Random places** and **Puffy eye**, in the look of the drawn faces: one black eye, one bruise, one cut, a split lip and a bloody nose. Never more than that.

| File | What it is |
| --- | --- |
| `asset-studio/cartoon/injury.js` | everything about it, for the page and for its worker: where things go, what is drawn in which order, and the slider |
| `asset-studio/cartoon/data/hurt-<head>.bin` | that person's drawn pieces (about 180 KB), fetched only when somebody is hurt |
| `src/cartoon/injury.py` | makes those files from the big head files |
| `maker.js`, `worker.js`, `maker.css`, `index.html` | a few added lines each: search for `GrugInjury`, `hurt` and `.injury` |

A character keeps it as `hurt: [step 0 to 10, seed, puffy 1 or 0]`, and has no `hurt` at all when unhurt, so old links still open the same people.
Seed 0 is the set drawn for that person; other seeds move the bruise, the cut and the nosebleed. The black eye keeps its side, because that eye was drawn for that face.
The download holds the face as shown, in all seven expressions.

## For the fuller creator

Its big head files already hold these injuries, and its `cartoony-look.js` already draws them (`head.setHealth(1 - step / 10)`), so it needs no `hurt-*.bin` and no worker change.

1. Copy `injury.js` and the `.injury` block of `maker.css`, and add `<div id="hurt"></div>` to the view.
2. `const bar = GrugInjury.panel(element, { set: h => ..., live: h => ... })`; in both, `head.setHealth(1 - (h ? h[0] : 0) / 10)`. Keep `h` in the saved character and call `bar.show(h)` when one is opened.
3. For **Random places** and **Puffy eye**, let `layers()` in `cartoony-look.js` take its injury pieces from `GrugInjury.layers(q, { ...X.hurt, beard: !!X.cloth }, GrugInjury.open(h))`: the names in the head files are the ones it reads.

Not tried there yet: the fuller creator isn't live.
