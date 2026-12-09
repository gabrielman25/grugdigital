#!/bin/sh
# Downloads the ten main characters of Grug Characters: General 1 from the pack's public 3D previewer on itch.io
# into src/packs/render/models/ (gitignored). The previewer's upload id changes when the previewer is re-uploaded:
# read it from the iframe on https://polysw.itch.io/grug-characters-general-1 (html-classic.itch.zone/html/<id>/).
ID=${1:-20952301}
cd "$(dirname "$0")" && mkdir -p models
for n in 01-ben 02-cass 03-tilly 04-sam 05-kai 06-cleo 07-zed 08-tess 09-yara 10-elio; do
  curl -sf -o "models/$n.glb" "https://html-classic.itch.zone/html/$ID/models/$n.glb" && echo "models/$n.glb"; sleep 1
done
