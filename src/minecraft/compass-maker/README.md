# The compass and clock maker (Pack Shack)

The editor on `/pack-shack/clocks/compass-and-clock-maker/`: modeled compasses and clocks that really turn. 25 kinds of compass, 24 kinds of clock, 315 finished designs, x8 and x16, Random, locks, turning by hand, and the
real files behind "My pack". Everything on the site is built from here:

```
cd src/minecraft/compass-maker && npm install && node build.mjs       # writes static/pack-shack/compasses/, never edit those by hand
for i in 1 2 3 4; do PART=$i/4 node checks.mjs & done; wait          # every finished design, 98 random ones and the packs: about a minute
```

| Part | What it is |
| --- | --- |
| `gen/` | The generator: settings and a seed in, the model of every step (32 for a compass, 64 for a clock) and one picture out. **An unchanged copy of the compass and clock chat's `gen/`: never edit it here.** Copied December 25, 2026, from its `clock-compass-handover.zip` (sha256 `270d6120...`). Its own long check of the finished files stays in that zip. |
| `page/items.js` | What a compass or a clock in My pack is made of. `clean()` lets only known settings through: the pack is kept in the browser, where anything can change it. |
| `page/packs.js`, `worker.js` | The files a pack gets, made off the page's thread. `../pack-files.js` finishes the pack. |
| `page/maker.js`, `maker.css` | The editor, on one still screen as the wand maker's. It borrows the drop-down, the skin and the pager from `../tool-maker/page/` and `../shield-maker/page/`, and the styles of four makers: after a change to one of those, run this build too. |
| `page/viewer.js`, `views.js` | The big view, that chat's own, straight on WebGL2 (no three.js), and the same views as flat pictures for places without a graphics card. |
| `page/fresh.js`, `facts.js`, `families.js` | The endless part of the catalog, and what the filters know. See `../catalog/README.md`. |
| `page/links.js` | Links to one exact compass or clock. See below. |

## How it fits into Pack Shack

- **One door with the totems**, "Totems and clocks": the front page keeps its three rows of three. The address stays `clocks/`.
- **A pack holds one compass and one clock**, because the game has one of each: `compasses/compass` and `compasses/clock`, `{ t: 'compass' | 'clock', name, params: { seed, density, look, recovery }, pic }`. The switch on the picture goes from one to the other and keeps both.
- **The recovery compass gets the same model** unless that is switched off (`recovery`, the last choice of the Style tab).
- **The ring on the picture turns it by hand**: the red pin is where the compass should lead, the sun or the moon is the time of day. The middle starts and stops it. It stands still at first for people who asked their device for less motion.
- **The steps are built one by one**, the one in sight first, in one or two workers of their own; the small pictures of the choices come out of the others.
- **One camera**: it moves only when somebody drags, pinches or uses the wheel.
- A picked card leaves `{ start: id }` in `localStorage 'grug.packshack.compasses.v1'`. `?skin=1` and `'grug.myskin.v1'`: the visitor holds it, as in the other makers. Without a skin it is a light gray player.
- **In the free pack only**, no game files (`GAME_FILES.makers` in `data.js` doesn't name it).

## Links to one of them

After `/pack-shack/clocks/compass-and-clock-maker/`: `#trail-phone-compass` and `#night-owl-clock` (a finished design by its id), `#K7QX2-compass` (the random one of that seed), `#K7QX2.phone-compass` (of that kind), `#K7QX2.phone-x16-compass`,
`#~seed.code-clock` (every setting). `#all-clocks` is the catalog of clocks. **Keep the address and the words**: other pages link here.

## The files people get

- **Right from Java 1.20.1** (`pack_format` 15) to format 104: `models/item/` with `overrides` is read up to 1.21.3, `items/` from 1.21.4 on, for `compass`, `recovery_compass` and `clock`. The rest is under `assets/clock_compass/`. No Bedrock.
- A compass adds about 0.1 to 0.3 MB to the zip, and as much again for the recovery compass, a clock 0.3 to 0.7 MB. Making the files takes one to nine seconds.
- **The lit parts glow in the dark from 1.21.2 on** (`light_emission`).
- No Minecraft picture or model was copied. Nobody has opened one in the game yet: "results may vary" stays on the finish page. What to look at first: does it turn in 1.20.1 and in 1.21.4, does the arrow point away when one looks straight at the world spawn, the two heaviest (`big-wheel`, `open-clockwork`).
- **A new design's name** may not be a brand, a game or a film. The phone, the watch and the pocket console are nobody's.

## Taking in a newer generator

Replace `gen/` whole, run `build.mjs` and `checks.mjs`, then `node ../catalog/make.mjs compasses`, `node ../catalog/make.mjs clocks` and `python3 ../pack_shack.py`. A new kind needs a group in `page/families.js`. Art changes belong to the compass and clock chat.
