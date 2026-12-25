# The skin converter's way through: skin, pet, sword, shield, armor, finish

On `/skins/`, once the skin is ready, the page swipes sideways from part to part in the same landscape (`../terrain/`; the camera glides over it), and ends on one screen with both downloads. The owner's
idea and rules (December 24, 2026): the character is made part by part, pet first, then the sword, then the shield, then the armor; any part after the skin can be skipped;
one screen with no scroll bar at every size; one camera that doesn't move with the size of what is made; no pop-up pills; nothing of the system's own look.

| What | Where |
| --- | --- |
| the parts and their order (`WAY`), `go()`, the address (`?step=pet`, `sword`, `shield`, `armor`, `finish`), the kept skin | `skins/index.html` |
| the parts themselves, the pack in this browser, the last screen, both downloads | `skins/kit/kit.js`, `kit.css` |
| the pet, shield and armor parts | `pet.js`, `shield.js` and `armor.js` here, built into `skins/kit/` by `node build.mjs`. `ui.js`: what they share |
| the sword part | `../tool-maker/` (its README says how it behaves here) |

- Nothing of this loads on a first visit: `kit.js` comes with the last converter screen.
- **One 3D picture** (`#k-view`, the sword maker's own viewer) lies under all the parts, so the character stands still while the part changes, with the pet
  beside it, the tool in its hand, the shield on its arm and the armor on. Without a graphics card there is a flat picture of what is being made instead.
- **The pet part** is a short version of Pack Shack's pet maker, on the same pictures (`../pet-maker/page/art.js`) and the same things in the pack:
  `pets/wolf`, `pets/collar`, `pets/cries`, `wolf-armor/wolf_armor`. What is being made is also kept in `grug.flow.pet.v1`. Next puts it in the pack, Skip
  doesn't. After a change in `../pet-maker/`, build this one again too.
- **The shield part** is a short version of the shield maker, on the same generator (`../shield-maker/gen/`) and worker, and the same one thing in the pack:
  `shields/shield`. All finished designs, all emblems, and the settings people ask for; its own state is `grug.flow.shield.v1`. After a change in
  `../shield-maker/`, build this one again too. In its part the shield is held up, so its front shows; on the last screen it is down, so the character does.
- **The armor part** is a short version of the armor maker, on the same generator (`../armor-maker/gen/`) and worker (which it finds at
  `static/pack-shack/armor/worker.js`), and the same things in the pack: one for each of the game's pieces it replaces (`armor/iron_helmet`, `armor/turtle_helmet`, ...)
  and one for a trim (`armor/trim_1` to `trim_18`: the game's trims go by their numbers and their pictures are never shown, the owner's call). The two lists
  have no end: the finished designs come first, then new ones for as long as somebody scrolls, and only what is near the screen is drawn, on the same light gray body as Pack Shack's cards; big, on the character, it is the visitor's own skin.
  The first emblem is the shield's. Its own state is `grug.flow.armor.v1`, with the slots it filled (`had`), so another choice takes the old ones out again.
  The character wears it through `Player.dress()` (`../tool-maker/page/player.js`), on the boxes of `../armor-maker/gen/view3d.js`: only the pieces that are picked,
  in every part and on the last screen (`suit()` in `kit.js`). After a change in `../armor-maker/`, build this one again too.
  The eye button under the sizes (`eye()` in `kit.js`) takes the armor off for a look at the skin, and on again: only in the picture, the pack keeps it.
- **The bar with the steps** shows words, and on phones an icon for each step and the word of the one you are on, so it takes one more step without crowding.
- The wolves' new voice comes with a pet. The last screen shows it as a speaker next to the pet; one press takes it out, another puts it back.
- **The pack** is Pack Shack's (`grug.packshack.v1`), put together by the same workers, so it holds the same files as from `/pack-shack/finish/`. Its Minecraft
  version follows `NEEDS` in `static/pack-shack/data.js`: 1.20.1, or 1.20.5 with wolf armor or a second animal.
- **The kept skin** (`grug.myskin.v1`) has both sizes, so the last screen offers 8x and 16x after a reload too. It opens on 8x: 16x is only for Bedrock.
