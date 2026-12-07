# Hair Studio (`/character/hair/`): the next hair editor

A work-in-progress replacement for the Avatar Studio's hair (the Hair / Cut / Tufts tabs). It shows only the head, the
face and the hair, so the hair gets the whole screen. It is a page of its own for now (`noindex`, not linked from the
studio or the sitemap) and doesn't change what the Avatar Studio or the games show.

| File | What it is |
| --- | --- |
| `character/hair/index.html` | The page: the green top bar (back to `/character/`, head shape, undo, redo), the 3D view, the panel. |
| `character/hair/hair.js` | Everything else (three.js r128 from `/static/vendor/`). |
| `character/hair/face-parts.js` | **Generated** by `python3 src/hair/build.py`: the studio's brow, eye and mouth sheets, copied out of `character/index.html`. Re-run it after a new studio file. |

## How it works

- **The head** is the player's own: `GrugOutfits.activeRecord().look` gives the head shape (by name), head size, skin,
  eyes, brows, mouth and hair colour. `HEADS` and `shapeAt()` are copied from the studio's `creator` script (only the
  part below the top's rounded edge changes), drawn finer (96 x 90 instead of 16 sides). The face is composed the same
  way as the studio's (`composeFace`, same sheets, same place on the head) and blinks. The head picker in the bar only
  previews another shape; it doesn't change the saved outfit.
- **The base** is a duplicate of that head, pushed out along its normals by *Volume* (plus *Crown* at the top). It is
  cut to the **hairline**, a closed vector path drawn on a top-down map of the head: the crown in the middle, the face
  at the bottom (the face is drawn on the map so you can see where it is), `t` = distance from the crown, 1 = the bottom
  of the head's side. The map is the base's UV, so the path becomes an alpha mask (`alphaTest`, with
  `alphaToCoverage` for smooth edges).
- **Tufts are cards**: flat strips cut to a **shape**, another vector path in a box (x -0.5..0.5 across, y 0 at the
  root to 1 at the tip). Each shape has one texture (the cut-out, a darker root and a few strands) shared by every tuft
  that uses it, so editing a shape changes all of them; **+** under Shape copies it first. A tuft is rooted at a point
  on the map (`x`, `y`) and grows from there: *Length*, *Width*, *Lift* (off the head), *Spin* (round the root), *Curve*
  (toward the head, or away when negative), *Droop* (gravity), *Twist* (along its length), *Cup* (across its width),
  *Pair* (mirrored on the other side). Cards are kept out of the head and the shoulders (which aren't shown but are
  there in the games), as the old tubes were.
- **The vector editor** (`VecEd`): drag points; click the curve to add one (and its mirror); double-click a point, or use the
  point button under the editor, to switch it between smooth and sharp; Delete removes it. Handles show on the selected point. *Mirror*
  keeps the path symmetric (turning it on rebuilds the left half from the right).
- **In 3D**: drag to turn, wheel or pinch to zoom, tap a card to select it, drag a card to move its root, **+** under
  Wearing then tap the head to add a tuft. Ctrl/⌘+Z and Ctrl/⌘+Shift+Z undo and redo.

## The design (saved in `localStorage 'grug.hair2.v1'`)

```js
{ v: 1, color: '#7a4b2a', strands: .5,
  base:   { on, vol, crown, preset, path: { sym, nodes: [{ x, y, ix, iy, ox, oy, k: 's' | 'c' }] } },   // handles relative
  shapes: [{ id, name, path }],
  tufts:  [{ shape, x, y, len, wid, lift, spin, curve, droop, twist, cup, pair }] }
```

`window.GrugHair` (for tests and, later, the studio): `ready`, `design` (a copy), `set(design)`, `reset()`,
`setHead(i)`, `tab('base' | 'tufts')`, `select(i, aim)`, `view(yaw, pitch, dist)`. A `grug:hair` event goes out when it
is ready.

## Not done yet

- Wearing it: the Avatar Studio, its `.glb` export (`hairExport`) and the games still use the old hair. Next steps are a
  "Wear it" that saves the design with the outfit, and cards plus the masked base in the R6 export (as textured,
  alpha-tested meshes) and in `static/outfit-rig.js`.
- No lighting match with the studio's own renderer yet (this page uses three.js Lambert lights).
