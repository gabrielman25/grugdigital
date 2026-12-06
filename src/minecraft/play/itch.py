#!/usr/bin/env python3
"""Package the simple Roblox-to-Minecraft page for itch.io (an HTML project that plays in the browser).

    python3 src/minecraft/play/itch.py OUT.zip

The zip is the page as it is on the site, flattened: index.html (the editor) at the root next to studio.js and the files
it loads, and play/index.html (the skin test game). studio.js finds its own files next to itself, and the page and the
game link to each other by relative paths, so nothing points back at grugdigital.com except the logo and the links.
Upload it on the itch.io project's Edit page, tick "This file will be played in the browser", and re-upload after
changing the page or rebuilding the game.
"""
import os, sys, zipfile

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
MC = os.path.join(ROOT, 'agents', 'minecraft')


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    page = open(os.path.join(MC, 'simple', 'index.html'), encoding='utf-8').read()
    if page.count('<script src="../studio.js"></script>') != 1:
        sys.exit('index.html no longer loads ../studio.js: update itch.py')
    page = page.replace('<script src="../studio.js"></script>', '<script src="studio.js"></script>')
    page = page.replace('<link rel="canonical" href="https://grugdigital.com/agents/minecraft/simple/">', '')
    files = {
        'index.html': page.encode('utf-8'),
        'studio.js': os.path.join(MC, 'studio.js'),
        'roblox-mannequin.png': os.path.join(MC, 'roblox-mannequin.png'),
        'grug.css': os.path.join(MC, 'simple', 'grug.css'),
        'grug-tile.svg': os.path.join(MC, 'simple', 'grug-tile.svg'),
        'demo-shirt.png': os.path.join(MC, 'simple', 'demo-shirt.png'),
        'play/index.html': os.path.join(MC, 'simple', 'play', 'index.html'),
    }
    with zipfile.ZipFile(sys.argv[1], 'w', zipfile.ZIP_DEFLATED) as z:
        for name, src in files.items():
            if isinstance(src, bytes):
                z.writestr(name, src)
            else:
                z.write(src, name)
    print(f'wrote {sys.argv[1]} ({os.path.getsize(sys.argv[1]) // 1024} KB, {len(files)} files)')


if __name__ == '__main__':
    main()
