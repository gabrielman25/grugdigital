# The skin converter's way through: skin, pet, sword, finish

On `/skins/`, once the skin is ready, the page swipes sideways from part to part over the same fog, and ends on one screen with both downloads. The owner's
idea and rules (December 24, 2026): the character is made part by part, pet first, then the sword (then a shield); any part after the skin can be skipped;
one screen with no scroll bar at every size; one camera that doesn't move with the size of what is made; no pop-up pills; nothing of the system's own look.

| What | Where |
| --- | --- |
| the parts and their order (`WAY`), `go()`, the address (`?step=pet`, `sword`, `finish`), the kept skin | `skins/index.html` |
| the parts themselves, the pack in this browser, the last screen, both downloads | `skins/kit/kit.js`, `kit.css` |
| the pet part | `pet.js` here, built into `skins/kit/pet.js` by `node build.mjs` |
| the sword part | `../tool-maker/` (its README says how it behaves here) |

- Nothing of this loads on a first visit: `kit.js` comes with the last converter screen.
- **One 3D picture** (`#k-view`, the sword maker's own viewer) lies under all the parts, so the character stands still while the part changes, with the pet
  beside it and the tool in its hand.
- **The pet part** is a short version of Pack Shack's pet maker, on the same pictures (`../pet-maker/page/art.js`) and the same things in the pack:
  `pets/wolf`, `pets/collar`, `pets/cries`, `wolf-armor/wolf_armor`. What is being made is also kept in `grug.flow.pet.v1`. Next puts it in the pack, Skip
  doesn't. After a change in `../pet-maker/`, build this one again too.
- **The pack** is Pack Shack's (`grug.packshack.v1`), put together by the same workers, so it holds the same files as from `/pack-shack/finish/`. Its Minecraft
  version follows `NEEDS` in `static/pack-shack/data.js`: 1.20.1, or 1.20.5 with wolf armor or a second animal.
- **The kept skin** (`grug.myskin.v1`) has both sizes, so the last screen offers 8x and 16x after a reload too. It opens on 8x: 16x is only for Bedrock.
