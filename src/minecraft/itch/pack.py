#!/usr/bin/env python3
"""Zip the Roblox to Minecraft Skin Converter for its itch.io page (https://polysw.itch.io/roblox-to-minecraft).

    python3 src/minecraft/itch/pack.py OUT.zip

This folder is the itch.io build itself: index.html (the converter) next to studio.js and the files it loads, and
play/index.html (the skin test game). Upload the zip on https://itch.io/game/edit/5529512 in place of the old one and tick
"This file will be played in the browser". itch.io adds its own htmlgame.js script tags when it serves the page; leave
them out of these files.

The username box asks grugdigital.com/api/roblox (functions/api/roblox.js) for what a player is wearing, so that function
must be live on grugdigital.com (merged to main) before the new zip goes up. Add ?api=https://<branch>.grugdigital.pages.dev
to the page's address to try it against a preview deploy.
"""
import os, sys, zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
FILES = ['index.html', 'studio.js', 'grug.css', 'grug-tile.svg', 'demo-shirt.png', 'roblox-mannequin.png', 'play/index.html']


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    with zipfile.ZipFile(sys.argv[1], 'w', zipfile.ZIP_DEFLATED) as z:
        for name in FILES:
            z.write(os.path.join(HERE, name), name)
    print(f'wrote {sys.argv[1]} ({os.path.getsize(sys.argv[1]) // 1024} KB, {len(FILES)} files)')


if __name__ == '__main__':
    main()
