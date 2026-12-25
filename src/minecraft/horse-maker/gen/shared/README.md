# The shared horse
| File | What it is |
| --- | --- |
| `horse-shape.js` | The horse's boxes, joints and a 3D painter. **An unchanged copy of version 1.0.0 from the horse armor chat (Josie), where the only original lives.** sha256 starts `f48e1ba6`. Never edit it here. |
| `horse-layout.js` | Ours. Says for every pixel of the picture where it sits on the standing horse, so paint runs on over seams. `each(D, fn)` walks the pixels (D 1 for x8, 2 for x16), `scatter(next, gap, what)` spreads points evenly over the hide, the same for both sizes. |

`horse-layout.js` also has the foal of 26.1 and later (`FOAL`, `eachFoal`), and the long ears and bags of donkeys and mules (`LONG_EARS`, `BAGS`).

Armor can use both: a pixel at the same `u`, `v` on armor and coat is the same spot on the horse.

## Compared with the wynem template (cem_template_models.json 5.0.3, models `horse` and `horse_saddle`)
Every box size and every place on the picture agrees. Three resting places differ:
- **The saddle box:** Josie has its corner at y -7 inside the body, the template puts it level with the horse's back, y -8. At -7 the seat is hidden inside the back, so -8 is right. Our picture tool (`tools/view.js`) uses -8.
- **The reins** are missing in `horse-shape.js`: two flat strips, 16 long and 3 high, at 32,2 on the picture. We paint them, but no picture here shows them.
- **The tail** starts at the joint in the template (z 0 to 4) and is centered on it in Josie's (-2 to 2, as in Bedrock). It only moves the tail by up to 2 pixels in our pictures, never the paint.
