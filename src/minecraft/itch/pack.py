#!/usr/bin/env python3
"""Zip the itch.io build of the Roblox to Minecraft Skin Converter (https://polysw.itch.io/roblox-to-minecraft).

    python3 src/minecraft/itch/pack.py OUT.zip

Since December 11, 2026 the converter itself lives on grugdigital.com (/roblox-to-minecraft/convert/), and this build is
one button that opens it there. Upload the zip on https://itch.io/game/edit/5529512 in place of the old one, with
"This file will be played in the browser" ticked.
"""
import os, sys, zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
FILES = ['index.html', 'grug-tile.svg', 'fonts.css', 'character.jpg']


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    with zipfile.ZipFile(sys.argv[1], 'w', zipfile.ZIP_DEFLATED) as z:
        for name in FILES:
            z.write(os.path.join(HERE, name), name)
    print(f'wrote {sys.argv[1]} ({os.path.getsize(sys.argv[1]) // 1024} KB, {len(FILES)} files)')


if __name__ == '__main__':
    main()
