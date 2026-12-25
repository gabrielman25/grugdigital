# The skin converter's way through: skin, pet, sword, shield, finish

On `/skins/`, once the skin is ready, the page swipes sideways from part to part in the same landscape (`../terrain/`; the camera glides over it), and ends on one screen with both downloads. The owner's
idea and rules (December 24, 2026): the character is made part by part, pet first, then the sword, then the shield; any part after the skin can be skipped;
one screen with no scroll bar at every size; one camera that doesn't move with the size of what is made; no pop-up pills; nothing of the system's own look.

| What | Where |
| --- | --- |
| the parts and their order (`WAY`), `go()`, the address (`?step=pet`, `sword`, `shield`, `finish`), the kept skin | `skins/index.html` |
| the parts themselves, the pack in this browser, the last screen, both downloads | `skins/kit/kit.js`, `kit.css` |
| the pet and shield parts | `pet.js` and `shield.js` here, built into `skins/kit/` by `node build.mjs`. `ui.js`: what both share |
| the sword part | `../tool-maker/` (its README says how it behaves here) |

- Nothing of this loads on a first visit: `kit.js` comes with the last converter screen.
- **One 3D picture** (`#k-view`, the sword maker's own viewer) lies under all the parts, so the character stands still while the part changes, with the pet
  beside it, the tool in its hand and the shield on its arm. Without a graphics card there is a flat picture of what is being made instead.
- **The pet part** is a short version of Pack Shack's pet maker, on the same pictures (`../pet-maker/page/art.js`) and the same things in the pack:
  `pets/wolf`, `pets/collar`, `pets/cries`, `wolf-armor/wolf_armor`. What is being made is also kept in `grug.flow.pet.v1`. Next puts it in the pack, Skip
  doesn't. After a change in `../pet-maker/`, build this one again too.
- **The shield part** is a short version of the shield maker, on the same generator (`../shield-maker/gen/`) and worker, and the same one thing in the pack:
  `shields/shield`. All finished designs, all emblems, and the settings people ask for; its own state is `grug.flow.shield.v1`. After a change in
  `../shield-maker/`, build this one again too. In its part the shield is held up, so its front shows; on the last screen it is down, so the character does.
- The wolves' new voice comes with a pet. The last screen shows it as a speaker next to the pet; one press takes it out, another puts it back.
- **The pack** is Pack Shack's (`grug.packshack.v1`), put together by the same workers, so it holds the same files as from `/pack-shack/finish/`. Its Minecraft
  version follows `NEEDS` in `static/pack-shack/data.js`: 1.20.1, or 1.20.5 with wolf armor or a second animal.
- **The kept skin** (`grug.myskin.v1`) has both sizes, so the last screen offers 8x and 16x after a reload too. It opens on 8x: 16x is only for Bedrock.
