# Brenda (`/character/brenda/`): a clone of the new-body page, for making accessories and clothes for her

A copy of `character/wip/` (branch `wip-new-body`, e7b7645), with three r170 vendored in `vendor/`. The body and the
original page are not changed here: only clothes and accessories are added. The long notes on how the page works are in
`src/character/wip/README.md`.

## Roxy's clothes (Clothing, Roxy)

- `roxy.js`: the list of pieces and what wearing one means. Painted pieces (`roxy/2d/<id>.webp`, `list.json`) are Roblox
  templates (585 x 559) drawn on her skin; 3D pieces (`roxy/3d/`) are real garments. Slots: shirt, pants (painted), top,
  jacket, bottom (3D). A painted shirt and a 3D top take each other's place, so do painted pants and a 3D bottom; a
  jacket goes over either. Saved in the character file as `roxy: { shirt, pants, top, jacket, bottom }`.
- `KIMILAND` at the top of `roxy.js`: `false` takes the friend's line out of the page.

## Roxy's 3D clothes (`roxy3d.js`, `roxy/3d/`)

The 22 garments of her kit (the cut nearest a human body), fitted offline by `tools/fit.py` and written by
`tools/export.py` (Python with numpy, scipy and Pillow; the kit itself is not in the repo).

- **Offline**: each garment is moved part by part from the mannequin it was made on to her (arms hanging 60 degrees below
  the T, the pose she mostly stands in), its lining is dropped, and it is pushed to the distance it used to stand off the
  body as one soft sheet, so folds and thickness stay. Then it is taken back to the rest pose with her own bone weights.
- **In the page**: every garment vertex knows the spot of skin under it. When a slider moves, it takes over how far that
  spot moved (evened out over the cloth) and is pushed out of her, and out of the piece worn under it, where it touches.
- **Skin under cloth** sinks in 12 mm and is not drawn (`aCover`), except near hems and cuffs, so it can't come through.
