# The horse's shape, shared by the coats and the armor
Read December 24 and 25, 2026. Names, sizes and geometry only: no Minecraft picture was opened. **Nobody has looked at this in Minecraft itself yet.**

`horse-shape.js` beside this file holds the same numbers and a 3D view: `HorseShape.render([coat, markings, armor, saddle], { width, height, yaw, pitch, pose, scale })`.
Each layer is `{ width, height, data: RGBA bytes, kind: 'horse' | 'armor' | 'saddle', tint: [r, g, b] }`. `pose`: `stand` or `walk`. It gives `{ width, height, data }`; `HorseShape.png(it)` makes the file.

## One shape for every version we make packs for
Java's adult horse has the same boxes and the same picture layout from 1.13 to 26.4.1 [1]. 1.12 and older had another horse (128x128 layout): leave those out.
Bedrock's horse (its v2 and v3) has the same boxes and layout too, with other file names, and its leather armor is a `.tga` [2].

## Boxes (y points down, the ground is y 24, the horse looks along -z; sizes are width height depth)
| Part | Place on the picture | Size | Corner, from its joint | Joint x y z |
| --- | --- | --- | --- | --- |
| body | 0, 32 | 10 10 22 | -5 -8 -17 | 0 11 6 |
| neck | 0, 35 | 4 12 7 | -2.05 -6 -2 | neck |
| head | 0, 13 | 6 5 7 | -3 -11 -2 | neck |
| muzzle | 0, 25 | 4 5 5 | -2 -11 -7 | neck |
| mane | 56, 36 | 2 16 2 | -1 -11 5.01 | neck |
| ears, both from one place | 19, 16 | 2 3 1 | 0.55 -13 4 and -2.55 -13 4 | neck |
| legs, all four from one place | 48, 21 | 4 11 4 | right: -1 -1.01 z, left: -3 -1.01 z (z: hind -1, front -1.9) | hind ±4 14 8, front ±4 14 -9 |
| tail | 42, 36 | 3 14 4 | -1.5 0 -2 | 0 4 11, turned 25 degrees |

- **The neck joint** (0, 3.17, -11.37, tipped 30 degrees forward) carries the neck, head, muzzle, mane and ears. Joint and tilt are worked out from Bedrock's file [2]; Java moves it by itself while the horse
  walks, eats and rears, so its resting place may differ by up to about a pixel. That changes nothing on a picture.
- **The two left legs are mirrored**: paint one leg, outside on the first column, and all four get it. Socks on a single leg are impossible.
- **The picture is 64x64.** The shape is fixed to a 64 by 64 layout in the game's code [3], whatever the size of the picture, so 128x128 (our x16) should land right. That is a conclusion, not something anybody saw.
- Under the neck's foot the body hides a few pixels, and the muzzle hides the middle of the head's front.

## Where a coat should put the eyes
Face plates and hoods leave a window on both sides of the head: from 1.1 to 4.6 model pixels behind the front of the head box, and from 1 to 3.4 below its top. Eyes painted inside it always show under
our armor. Where the game's own horses have theirs was not looked at, because no Minecraft picture is opened: **the first thing to look at in the game.**

## What stands out how far
Body and neck 0.05 on both the horse and its armor, so armor there lies exactly on the coat; head, muzzle, mane, legs and tail 0 on the horse and 0.1 on armor; ears 0 on both [1][3].

## Files (Java)
| | 1.20.1 to 1.21.1 | 1.21.2 on |
| --- | --- | --- |
| Coats | `textures/entity/horse/horse_{white,creamy,chestnut,brown,black,gray,darkbrown}.png` | the same |
| Markings, drawn over the coat | `horse_markings_{white,whitefield,whitedots,blackdots}.png` | the same |
| Others on this shape | `donkey`, `mule` (longer ears, bags), `horse_skeleton`, `horse_zombie` | the same |
| Armor | `textures/entity/horse/armor/horse_armor_{leather,iron,gold,diamond}.png` | `textures/entity/equipment/horse_body/{leather,iron,gold,diamond}.png`, `copper` from 1.21.9, `netherite` and `leather_overlay` from 1.21.11 |


- **Up to 1.21.4 the saddle and bridle are drawn from the coat's own picture** (saddle 26, 0; headpiece 1, 1; noseband 19, 0; bit 29, 5; reins 32, 2). A coat for those versions must hold a saddle of our own there,
  or a saddled horse wears nothing. From 1.21.5 the saddle has a picture of its own: `textures/entity/equipment/horse_saddle/saddle.png` [1][4]. `HorseShape.SADDLE` has the boxes, without the reins.
- **Foals**: up to 1.21.11 they use the adult picture. From 26.1 they have a shape and pictures of their own (`horse_white_baby.png` and so on) [1][4].

## Sources
1. Ewan Howell's template models for Java, version 5.0.3, github.com/ewanhowell5195/wynem, `cem_template_models.json`: `horse`, `horse_21.4`, `horse_21.1`, `horse_12`, `horse_armor` and its older ones, `horse_saddle`, `horse_baby`. The number in a name is the last version that used it.
2. Mojang's own bedrock-samples v1.26.70.3, `resource_pack/models/entity/horse_v2.geo.json` and `horse_v3.geo.json`.
3. Mojang's bug tracker, MC-275395 (1.21.1): the armor is the horse's own model made 0.1 bigger on a 64 by 64 layout, except body, neck and ears.
4. File lists and `equipment/*.json` in misode/mcmeta, thirteen versions from 1.19.4 to 26.4.1, 1.21.2 among them.

## The plain horse for catalogs (1.1.0)
`S.plain()` is a coat of one solid light gray (224, 227, 232): body, mane, tail and hooves alike. Only the 3D shading shows its shape. `soft: .35` in the view lightens the shadows, so dark sides stay readable in small pictures. Another color: `S.plain([r, g, b])`.
