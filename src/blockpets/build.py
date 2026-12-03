"""Builds /blocky-pets/ (python3 src/blockpets/build.py):

  pets.json    every pet (pets.py): index-coded texture (slot + shade per texel, recoloured live), colour slots, parts with
               pivots and quads, the walk and idle channels, Blockbench elements; plus the recolour ramps
  index.html   the previewer, from page/index.src.html with Blockwear's outline renderer put in (copied from
               /allumeria-skin-creator/index.html, so the two look the same)
  export.js    Blockwear's exporters (zip, OBJ, FBX writer) plus the rigged, animated glTF and FBX (page/rig-export.js)
"""
import os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.normpath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, HERE)
import pets

OUT = pets.OUT
BW = os.path.join(ROOT, 'allumeria-skin-creator')


def renderer():
    """Blockwear's renderer and matrix helpers, from `const I4` to the `rz` helper."""
    src = open(os.path.join(BW, 'index.html')).read()
    a = src.index('const I4 = ['); b = src.index('const rz = a =>'); b = src.index('\n', b) + 1
    return src[a:b]


def exporters():
    src = open(os.path.join(BW, 'export.js')).read()
    # FBX float32 ('f') and int64 ('l') arrays, for the animation curves
    old = "  const P = { I: v => ['I', v], L: v => ['L', v], D: v => ['D', v], S: v => ['S', v], R: v => ['R', v], C: v => ['C', v], d: v => ['d', v], i: v => ['i', v] };"
    assert old in src
    src = src.replace(old, old[:-3] + ", f: v => ['f', v], l: v => ['l', v] };")
    old = """      if (t === 'd' || t === 'i') {
        const n = v.length, size = t === 'd' ? 8 : 4, b = new DataView(new ArrayBuffer(13 + n * size));
        b.setUint8(0, t.charCodeAt(0)); b.setUint32(1, n, true); b.setUint32(5, 0, true); b.setUint32(9, n * size, true);
        for (let k = 0; k < n; k++) t === 'd' ? b.setFloat64(13 + k * 8, v[k], true) : b.setInt32(13 + k * 4, v[k], true);"""
    assert old in src
    src = src.replace(old, """      if (t === 'd' || t === 'i' || t === 'f' || t === 'l') {
        const n = v.length, size = t === 'd' || t === 'l' ? 8 : 4, b = new DataView(new ArrayBuffer(13 + n * size));
        b.setUint8(0, t.charCodeAt(0)); b.setUint32(1, n, true); b.setUint32(5, 0, true); b.setUint32(9, n * size, true);
        for (let k = 0; k < n; k++) t === 'd' ? b.setFloat64(13 + k * 8, v[k], true) : t === 'f' ? b.setFloat32(13 + k * 4, v[k], true)
          : t === 'l' ? b.setBigInt64(13 + k * 8, BigInt(v[k]), true) : b.setInt32(13 + k * 4, v[k], true);""")
    end = '  root.BlockwearExport = { zip, obj, objFiles, glb, fbx, crc32 };'
    assert end in src
    rig = open(os.path.join(HERE, 'page', 'rig-export.js')).read()
    src = src.replace(end, rig + '  root.BlockyPetsExport = { zip, objFiles, glbRig, fbxRig, crc32 };')
    head = ('/* Blocky Pets exporters, written by src/blockpets/build.py: Blockwear\'s (/allumeria-skin-creator/export.js: zip, OBJ,\n'
            '   the FBX writer) with float and int64 FBX arrays added, plus the rigged, animated pets (src/blockpets/page/rig-export.js). */\n')
    return head + src


def main():
    pets.main()
    page = open(os.path.join(HERE, 'page', 'index.src.html')).read().replace('/*RENDERER*/', renderer())
    open(os.path.join(OUT, 'index.html'), 'w').write(page)
    open(os.path.join(OUT, 'export.js'), 'w').write(exporters())
    print('wrote blocky-pets/index.html and export.js')


if __name__ == '__main__':
    main()
