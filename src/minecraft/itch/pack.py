#!/usr/bin/env python3
"""Zip the itch.io build of the Roblox to Minecraft Skin Converter (https://polysw.itch.io/roblox-to-minecraft).

    python3 src/minecraft/itch/pack.py OUT.zip

Since December 11, 2026 the converter itself lives on grugdigital.com (/roblox-to-minecraft/convert/). Since December 20
this build is the Grug Characters in 3D (models from grugdigital.com's one source) with the pitch for the Grug Avatar
Maker app, and a link that opens the converter. Upload the zip on https://itch.io/game/edit/5529512 in place of the old one, with
"This file will be played in the browser" ticked.
"""
import os, sys, zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
FILES = ['index.html']


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    with zipfile.ZipFile(sys.argv[1], 'w', zipfile.ZIP_DEFLATED) as z:
        for name in FILES:
            z.write(os.path.join(HERE, name), name)
    print(f'wrote {sys.argv[1]} ({os.path.getsize(sys.argv[1]) // 1024} KB, {len(FILES)} files)')


if __name__ == '__main__':
    main()
