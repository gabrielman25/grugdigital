/* Photo studio: a bright film and photo stage for the character editor (scenes/studio.js), built ONLY of the Grug game kit's
   blocks. THE RULES (the owner's, December 2026):
   - one grid of whole blocks, 25 cm each, nothing turned, no props of any other shape;
   - only the kit's own block tiles, used as they are or tinted the way the kit tints them (RETINT: grey, ramp; a colour per
     block): no painted pictures, signs, words or drawn outlines;
   - nothing floats: every block rests on, or hangs from, one it touches (checked below: `check.floating` must be 0);
   - a flat, empty floor round the middle: nothing at all above y = 0 within PLAY_R + 0.5 m of her (she walks there in play
     mode: `play.r`), and the room is big enough that the camera (up to 9 m from her) stays inside it wherever she stands.
   It is a voxel world: a 3D grid of block ids, meshed by emitting only the faces between a block and air (or a see-through
   block), merged into larger rectangles where neighbouring faces are the same block. A face between two solid blocks is never
   made and no two faces ever lie in the same place, so nothing can z-fight.
   THE LOOK, from the kit (grug-game-template.html): its tiles ("Pixel Perfection" by XSSheep, CC BY-SA 4.0: kept here as
   16 x 16 RGBA), the soft block edges that catch the key light (the kit's SHINE: never darker) and the kit's colour grade.
   The sky outside the windows is the kit's sky-day picture.
   COST: two meshes (solid blocks; see-through blocks: glass and leaves), two point lights, built in one pass. */
export const info = { id: 'studio', label: 'Photo studio', camera: { target: [0, 0.95, 0] } };

const TILE_RGBA = {"271":"4NTJ/+DUyf/Yybz/2Mm8/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/9jJvP/Yybz/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/Yybz/2Mm8/+rbzv/g1Mn/4NTJ/9jJvP/Yybz/2Mm8/9HAs//RwLP/2Mm8/9jJvP/Yybz/2Mm8/9jJvP/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/2Mm8/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/2Mm8/9jJvP/q287/4NTJ/+DUyf/g1Mn/4NTJ/9jJvP/Yybz/2Mm8/9jJvP/g1Mn/4NTJ/+DUyf/g1Mn/2Mm8/9jJvP/q287/4NTJ/+DUyf/g1Mn/4NTJ/9jJvP/Yybz/2Mm8/+DUyf/q287/2Mm8/9jJvP/Yybz/2Mm8/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/+rbzv/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/2Mm8/9jJvP/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/2Mm8/9jJvP/g1Mn/4NTJ/+DUyf/g1Mn/0cCz/9jJvP/g1Mn/4NTJ/9jJvP/Yybz/2Mm8/+DUyf/g1Mn/4NTJ/+DUyf/Yybz/4NTJ/+DUyf/RwLP/0cCz/9jJvP/Yybz/4NTJ/+DUyf/Yybz/2Mm8/+rbzv/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/9jJvP/Yybz/4NTJ/9jJvP/RwLP/0cCz/+DUyf/g1Mn/4NTJ/9jJvP/Yybz/2Mm8/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/2Mm8/9jJvP/g1Mn/4NTJ/+DUyf/g1Mn/2Mm8/+DUyf/g1Mn/2Mm8/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/9jJvP/Yybz/4NTJ/9jJvP/Yybz/2Mm8/9jJvP/g1Mn/4NTJ/+DUyf/Yybz/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/2Mm8/9jJvP/Yybz/6tvO/+rbzv/Yybz/2Mm8/9jJvP/Yybz/2Mm8/+DUyf/g1Mn/4NTJ/9jJvP/g1Mn/4NTJ/+DUyf/g1Mn/6tvO/+DUyf/g1Mn/4NTJ/+rbzv/Yybz/2Mm8/+DUyf/g1Mn/2Mm8/9jJvP/Yybz/2Mm8/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/9jJvP/Yybz/2Mm8/9jJvP/Yybz/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/g1Mn/4NTJ/+DUyf/Yybz/2Mm8/+DUyf/Yybz/4NTJ/w==","208":"gHJr/4Bya/+Acmv/eGhi/4Bya/94aGL/gHJr/4Bya/+Acmv/iX52/1pPTP9KQkD/YlZS/4l+dv+Jfnb/gHJr/4l+dv+Jfnb/gHJr/4l+dv94aGL/gHJr/3hoYv+Acmv/iX52/3hoYv9KQkD/SkJA/3hoYv94aGL/iX52/4l+dv9iVlL/Wk9M/2JWUv9aT0z/YlZS/2JWUv9iVlL/YlZS/2JWUv9iVlL/SkJA/0pCQP94aGL/eGhi/2JWUv9aT0z/Wk9M/2JWUv9aT0z/YlZS/2JWUv9wX1n/YlZS/2JWUv9iVlL/cF9Z/0pCQP9aT0z/cF9Z/3hoYv9aT0z/Wk9M/2JWUv9iVlL/YlZS/2JWUv9wX1n/YlZS/2JWUv9iVlL/cF9Z/3BfWf9aT0z/SkJA/3BfWf94aGL/YlZS/1pPTP9iVlL/Wk9M/1pPTP9wX1n/YlZS/2JWUv9aT0z/cF9Z/3BfWf9wX1n/SkJA/1pPTP9wX1n/eGhi/2JWUv9iVlL/Wk9M/1pPTP9wX1n/YlZS/3BfWf9aT0z/cF9Z/3BfWf9wX1n/YlZS/1pPTP9aT0z/cF9Z/3hoYv9iVlL/YlZS/0pCQP9KQkD/SkJA/0pCQP9KQkD/SkJA/z03Nv89Nzb/PTc2/z03Nv89Nzb/PTc2/z03Nv9KQkD/SkJA/0pCQP+Acmv/eGhi/3hoYv94aGL/eGhi/2JWUv9aT0z/PTc2/4l+dv+Acmv/gHJr/4Bya/+Acmv/gHJr/4Bya/+Acmv/YlZS/1pPTP9iVlL/cF9Z/3BfWf9aT0z/Wk9M/z03Nv+Jfnb/iX52/3BfWf9iVlL/cF9Z/2JWUv9iVlL/Wk9M/2JWUv9iVlL/cF9Z/3BfWf9wX1n/Wk9M/1pPTP9KQkD/eGhi/4l+dv9iVlL/cF9Z/2JWUv9iVlL/YlZS/2JWUv9iVlL/Wk9M/3BfWf9iVlL/cF9Z/1pPTP9aT0z/SkJA/3hoYv94aGL/cF9Z/2JWUv9iVlL/YlZS/2JWUv9aT0z/YlZS/2JWUv9iVlL/cF9Z/2JWUv9aT0z/YlZS/0pCQP94aGL/eGhi/2JWUv9iVlL/YlZS/2JWUv9iVlL/YlZS/3BfWf9wX1n/cF9Z/3BfWf9wX1n/Wk9M/2JWUv9KQkD/YlZS/3hoYv9wX1n/cF9Z/3BfWf9wX1n/cF9Z/3BfWf9aT0z/Wk9M/1pPTP9aT0z/Wk9M/1pPTP9aT0z/PTc2/1pPTP9aT0z/Wk9M/1pPTP9aT0z/Wk9M/1pPTP9aT0z/SkJA/0pCQP9KQkD/SkJA/0pCQP89Nzb/PTc2/z03Nv89Nzb/PTc2/z03Nv89Nzb/PTc2/0pCQP9KQkD/SkJA/w==","150":"emVW/2BPRv+gg2j/rY9u/62Pbv+tj27/rY9u/62Pbv+tj27/oINo/6CDaP+gg2j/rY9u/62Pbv9wXFD/oINo/3plVv9wXFD/k3lk/5N5ZP+TeWT/k3lk/4dvXv+Hb17/h29e/4dvXv+TeWT/k3lk/4dvXv+Hb17/cFxQ/62Pbv+TeWT/YE9G/5N5ZP+TeWT/oINo/6CDaP+gg2j/oINo/6CDaP+gg2j/oINo/5N5ZP+TeWT/k3lk/2BPRv+tj27/k3lk/2BPRv9gT0b/cFxQ/3BcUP9gT0b/YE9G/2BPRv9gT0b/YE9G/3BcUP9wXFD/YE9G/2BPRv9gT0b/rY9u/5N5ZP9gT0b/rY9u/62Pbv+tj27/rY9u/62Pbv+gg2j/oINo/62Pbv+gg2j/oINo/62Pbv+tj27/cFxQ/62Pbv+Hb17/cFxQ/4dvXv+TeWT/k3lk/5N5ZP+Hb17/emVW/3plVv96ZVb/h29e/5N5ZP+TeWT/k3lk/3BcUP+tj27/emVW/3BcUP96ZVb/emVW/5N5ZP+gg2j/rY9u/62Pbv+tj27/rY9u/62Pbv+tj27/oINo/4dvXv9gT0b/oINo/3plVv9gT0b/YE9G/3BcUP9wXFD/cFxQ/2BPRv9gT0b/cFxQ/3BcUP9gT0b/YE9G/2BPRv9gT0b/YE9G/6CDaP96ZVb/cFxQ/4dvXv+Hb17/h29e/4dvXv+TeWT/k3lk/4dvXv+Hb17/h29e/4dvXv+Hb17/emVW/2BPRv+tj27/h29e/2BPRv+TeWT/oINo/6CDaP+tj27/rY9u/62Pbv+tj27/rY9u/62Pbv+tj27/oINo/6CDaP9wXFD/rY9u/4dvXv9gT0b/h29e/4dvXv+TeWT/k3lk/5N5ZP+TeWT/k3lk/4dvXv+Hb17/k3lk/5N5ZP+TeWT/cFxQ/6CDaP+TeWT/YE9G/2BPRv9gT0b/YE9G/2BPRv9gT0b/cFxQ/3BcUP9wXFD/YE9G/2BPRv9gT0b/cFxQ/2BPRv+gg2j/k3lk/2BPRv+gg2j/rY9u/62Pbv+tj27/rY9u/62Pbv+gg2j/oINo/62Pbv+tj27/rY9u/6CDaP9gT0b/rY9u/5N5ZP9wXFD/k3lk/5N5ZP+TeWT/h29e/3plVv96ZVb/emVW/4dvXv+Hb17/k3lk/5N5ZP+TeWT/cFxQ/62Pbv+TeWT/cFxQ/5N5ZP+Hb17/emVW/3plVv+Hb17/k3lk/5N5ZP+TeWT/k3lk/5N5ZP+Hb17/emVW/2BPRv+gg2j/h29e/2BPRv9gT0b/YE9G/2BPRv9wXFD/cFxQ/3BcUP9wXFD/cFxQ/3BcUP9wXFD/YE9G/2BPRv9gT0b/oINo/w==","149":"WUEx/1lBMf9jSDT/Y0g0/2tMNv9rTDb/a0w2/2tMNv9rTDb/a0w2/2tMNv9rTDb/a0w2/2NINP9jSDT/Y0g0/1lBMf9UPjD/VD4w/1Q+MP9UPjD/VD4w/1Q+MP9ZQTH/WUEx/1Q+MP9UPjD/VD4w/1Q+MP9UPjD/VD4w/1Q+MP9ZQTH/Y0g0/2NINP9rTDb/a0w2/2tMNv9rTDb/a0w2/2tMNv9rTDb/a0w2/2NINP9ZQTH/Y0g0/2NINP9jSDT/RDMq/0QzKv9MOC3/TDgt/1lBMf9MOC3/TDgt/1lBMf9jSDT/Y0g0/1lBMf9MOC3/TDgt/0QzKv9EMyr/RDMq/2NINP9ZQTH/WUEx/2NINP9jSDT/Y0g0/2tMNv9rTDb/a0w2/2tMNv9rTDb/a0w2/2tMNv9jSDT/Y0g0/2NINP9UPjD/VD4w/0w4Lf9MOC3/TDgt/0QzKv9EMyr/RDMq/0QzKv9MOC3/TDgt/0w4Lf9UPjD/VD4w/1Q+MP9ZQTH/VD4w/1Q+MP9UPjD/VD4w/1lBMf9ZQTH/WUEx/1lBMf9ZQTH/WUEx/1Q+MP9UPjD/VD4w/1lBMf9ZQTH/WUEx/z8vKP8/Lyj/Py8o/zgqJf84KiX/Py8o/z8vKP8/Lyj/OCol/zgqJf84KiX/OCol/zgqJf84KiX/OCol/z8vKP9MOC3/TDgt/0w4Lf9EMyr/RDMq/0QzKv9EMyr/RDMq/0QzKv9MOC3/TDgt/0w4Lf9MOC3/TDgt/0w4Lf9MOC3/a0w2/2tMNv9jSDT/Y0g0/1lBMf9ZQTH/TDgt/1lBMf9jSDT/Y0g0/2tMNv9rTDb/a0w2/2tMNv9rTDb/a0w2/1Q+MP9MOC3/TDgt/0w4Lf9ZQTH/Y0g0/0w4Lf9UPjD/VD4w/1lBMf9ZQTH/TDgt/0w4Lf9MOC3/TDgt/1Q+MP9ZQTH/WUEx/1lBMf9UPjD/VD4w/2NINP9UPjD/VD4w/1Q+MP9UPjD/VD4w/1Q+MP9UPjD/VD4w/1Q+MP9UPjD/Y0g0/2NINP9jSDT/Y0g0/2NINP9jSDT/WUEx/2NINP9jSDT/Y0g0/2NINP9jSDT/Y0g0/2NINP9jSDT/Y0g0/0w4Lf9MOC3/TDgt/0w4Lf9MOC3/WUEx/1Q+MP9UPjD/VD4w/1Q+MP9ZQTH/WUEx/1lBMf9MOC3/TDgt/0w4Lf9ZQTH/WUEx/1Q+MP9UPjD/VD4w/1Q+MP9MOC3/WUEx/1lBMf9UPjD/VD4w/1Q+MP9UPjD/VD4w/1Q+MP9UPjD/Py8o/z8vKP8/Lyj/OCol/zgqJf84KiX/OCol/zgqJf84KiX/OCol/zgqJf8/Lyj/Py8o/z8vKP8/Lyj/Py8o/w==","278":"gnd3/4J3d/96b2//em9v/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/3pvb/96b2//gnd3/4J3d/+Cd3f/gnd3/4J3d/96b2//em9v/4yCgv+Cd3f/gnd3/3pvb/96b2//em9v/3JnZ/9yZ2f/em9v/3pvb/96b2//em9v/3pvb/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/em9v/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/em9v/3pvb/+MgoL/gnd3/4J3d/+Cd3f/gnd3/3pvb/96b2//em9v/3pvb/+Cd3f/gnd3/4J3d/+Cd3f/em9v/3pvb/+MgoL/gnd3/4J3d/+Cd3f/gnd3/3pvb/96b2//em9v/4J3d/+MgoL/em9v/3pvb/96b2//em9v/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/4yCgv+Cd3f/gnd3/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/em9v/3pvb/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/em9v/3pvb/+Cd3f/gnd3/4J3d/+Cd3f/cmdn/3pvb/+Cd3f/gnd3/3pvb/96b2//em9v/4J3d/+Cd3f/gnd3/4J3d/96b2//gnd3/4J3d/9yZ2f/cmdn/3pvb/96b2//gnd3/4J3d/96b2//em9v/4yCgv+Cd3f/gnd3/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/3pvb/96b2//gnd3/3pvb/9yZ2f/cmdn/4J3d/+Cd3f/gnd3/3pvb/96b2//em9v/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/em9v/3pvb/+Cd3f/gnd3/4J3d/+Cd3f/em9v/4J3d/+Cd3f/em9v/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/3pvb/96b2//gnd3/3pvb/96b2//em9v/3pvb/+Cd3f/gnd3/4J3d/96b2//gnd3/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/em9v/3pvb/96b2//jIKC/4yCgv96b2//em9v/3pvb/96b2//em9v/4J3d/+Cd3f/gnd3/3pvb/+Cd3f/gnd3/4J3d/+Cd3f/jIKC/4J3d/+Cd3f/gnd3/4yCgv96b2//em9v/4J3d/+Cd3f/em9v/3pvb/96b2//em9v/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/3pvb/96b2//em9v/3pvb/96b2//gnd3/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/4J3d/+Cd3f/gnd3/4J3d/96b2//em9v/4J3d/96b2//gnd3/w==","55":"989M//fPTP/ltTD/5bUw/+W1MP/ltTD/5bUw/+W1MP/ltTD/5bUw/+W1MP/ltTD/5bUw/+W1MP/ltTD/vIIr/690K//3z0z/989M//fPTP/3z0z/989M//fPTP/3z0z/5bUw//fPTP/3z0z/989M//fPTP/3z0z/5bUw/6BnK/+vdCv/vIIr/7yCK//Olif/zpYn/+W1MP/Olif/zpYn/7yCK/+8giv/5bUw/+W1MP+8giv/vIIr/7yCK/+gZyv/oGcr/7yCK/+8giv/vIIr/86WJ//ltTD/5bUw/86WJ//Olif/vIIr/7yCK//ltTD/5bUw/7yCK/+8giv/r3Qr/6BnK/+vdCv/jlgp/45YKf+OWCn/jlgp/45YKf+OWCn/jlgp/45YKf+OWCn/jlgp/6BnK/+gZyv/oGcr/690K/+vdCv/jlgp/45YKf+OWCn/jlgp/6BnK/+gZyv/oGcr/6BnK/+gZyv/r3Qr/690K/+vdCv/r3Qr/690K/+vdCv/vIIr/+W1MP/ltTD/989M//fPTP/3z0z/5bUw/7yCK/+8giv/989M//fPTP/ltTD/5bUw/+W1MP/ltTD/vIIr/6BnK/+8giv/zpYn/86WJ//Olif/vIIr/7yCK/+vdCv/vIIr/86WJ//Olif/zpYn/7yCK/+8giv/vIIr/6BnK/+gZyv/vIIr/7yCK//Olif/zpYn/86WJ/+8giv/r3Qr/690K/+8giv/zpYn/86WJ//Olif/zpYn/7yCK/+gZyv/oGcr/45YKf+OWCn/jlgp/6BnK/+gZyv/oGcr/6BnK/+gZyv/jlgp/45YKf+OWCn/oGcr/6BnK/+gZyv/oGcr//fPTP/3z0z/5bUw/+W1MP/ltTD/zpYn/86WJ//Olif/zpYn/86WJ//Olif/zpYn/86WJ//ltTD/5bUw/+W1MP+8giv/989M//fPTP/3z0z/989M//fPTP/3z0z/989M//fPTP/3z0z/989M/+W1MP/ltTD/5bUw/+W1MP+8giv/oGcr/7yCK/+8giv/5bUw/+W1MP/Olif/zpYn/7yCK/+8giv/zpYn/86WJ//Olif/zpYn/7yCK/+8giv/oGcr/6BnK/+8giv/vIIr/7yCK//ltTD/5bUw/86WJ//Olif/vIIr/7yCK/+8giv/zpYn/86WJ//Olif/vIIr/6BnK/+vdCv/jlgp/45YKf+OWCn/jlgp/45YKf+OWCn/jlgp/6BnK/+gZyv/oGcr/6BnK/+OWCn/jlgp/45YKf+vdCv/jlgp/45YKf+gZyv/oGcr/690K/+vdCv/r3Qr/690K/+vdCv/r3Qr/690K/+vdCv/r3Qr/6BnK/+OWCn/jlgp/w==","64":"zL6w/9XGtf/MvrD/3M66/8y+sP/VxrX/zL6w/9zOuv/czrr/3M66/8y+sP/VxrX/zL6w/9zOuv/VxrX/3M66/9XGtf/czrr/3M66/9XGtf/VxrX/3M66/9zOuv/czrr/5dfB/9XGtf/VxrX/3M66/9zOuv/VxrX/5dfB/8y+sP/MvrD/5dfB/+XXwf/VxrX/1ca1/9zOuv/czrr/5dfB/9XGtf/VxrX/1ca1/9zOuv/l18H/7eDM/+XXwf/Ctan/3M66/+XXwf/VxrX/1ca1/9XGtf/czrr/5dfB/9XGtf/czrr/5dfB/9zOuv/l18H/7eDM/+XXwf/VxrX/zL6w/9XGtf/czrr/3M66/+XXwf/l18H/3M66/9XGtf/czrr/7eDM/9zOuv/l18H/7eDM/9XGtf/VxrX/zL6w/8K1qf/czrr/3M66/9zOuv/l18H/1ca1/+XXwf/l18H/7eDM/+XXwf/l18H/5dfB/+XXwf/VxrX/zL6w/9zOuv/MvrD/zL6w/9zOuv/l18H/1ca1/+XXwf/VxrX/5dfB/+XXwf/czrr/3M66/+XXwf/VxrX/5dfB/+XXwf/czrr/wrWp/9zOuv/t4Mz/3M66/+XXwf/VxrX/1ca1/9zOuv/czrr/3M66/9zOuv/VxrX/3M66/9zOuv/l18H/7eDM/8y+sP/VxrX/5dfB/+XXwf/czrr/5dfB/+XXwf/czrr/3M66/+XXwf/czrr/3M66/9zOuv/l18H/7eDM/9XGtf/Ctan/3M66/9XGtf/l18H/5dfB/9zOuv/l18H/5dfB/+XXwf/czrr/5dfB/+XXwf/t4Mz/7eDM/9XGtf/VxrX/1ca1/8y+sP/czrr/3M66/9XGtf/czrr/7eDM/+3gzP/VxrX/5dfB/9zOuv/czrr/7eDM/+XXwf/VxrX/1ca1/8K1qf/VxrX/3M66/9XGtf/czrr/7eDM/+3gzP/t4Mz/5dfB/9zOuv/czrr/3M66/+XXwf/l18H/5dfB/+XXwf/MvrD/zL6w/9XGtf/czrr/7eDM/+XXwf/czrr/5dfB/+XXwf/czrr/3M66/9XGtf/VxrX/3M66/9zOuv/l18H/wrWp/9XGtf/VxrX/5dfB/+XXwf/VxrX/3M66/+XXwf/l18H/5dfB/9XGtf/VxrX/1ca1/9zOuv/czrr/3M66/9XGtf/MvrD/3M66/9zOuv/VxrX/zL6w/9zOuv/czrr/5dfB/9XGtf/VxrX/1ca1/+XXwf/czrr/3M66/+3gzP/Ctan/3M66/9XGtf/Ctan/zL6w/8K1qf/MvrD/wrWp/8y+sP/VxrX/3M66/8K1qf/MvrD/wrWp/8y+sP/czrr/zL6w/w==","251":"WGdt/2F5ef9heXn/WGdt/1hnbf9RWmD/R0xU/0dMVP9HTFT/UVpg/1hnbf9YZ23/WGdt/2F5ef9heXn/WGdt/1hnbf+qwrj/YXl5/1FaYP+JmZP/iZmT/4mZk/9RWmD/UVpg/5qtpv+JmZP/iZmT/1FaYP9heXn/qsK4/1FaYP9YZ23/UVpg/0dMVP+JmZP/mq2m/6rCuP/D2tD/bI6J/2F5ef+arab/mq2m/4mZk/+JmZP/R0xU/1hnbf9RWmD/WGdt/1FaYP+JmZP/mq2m/8Pa0P/f9en/3/Xp/2yOif9sjon/w9rQ/5qtpv+arab/iZmT/4mZk/9RWmD/UVpg/1FaYP+JmZP/iZmT/8Pa0P/D2tD/3/Xp/9/16f+qwrj/qsK4/8Pa0P+arab/qsK4/5qtpv+JmZP/iZmT/1FaYP9RWmD/iZmT/5qtpv/D2tD/w9rQ/8Pa0P/D2tD/qsK4/6rCuP+qwrj/mq2m/6rCuP+qwrj/iZmT/4mZk/9RWmD/R0xU/4mZk/+qwrj/w9rQ/8Pa0P/D2tD/qsK4/6rCuP/D2tD/w9rQ/5qtpv+arab/mq2m/5qtpv+JmZP/R0xU/0dMVP9RWmD/bI6J/2yOif/D2tD/qsK4/6rCuP/D2tD/w9rQ/8Pa0P+qwrj/mq2m/2yOif9sjon/UVpg/0dMVP9HTFT/UVpg/2F5ef9heXn/qsK4/6rCuP+qwrj/w9rQ/8Pa0P+qwrj/mq2m/4mZk/9heXn/YXl5/1FaYP9HTFT/UVpg/4mZk/+JmZP/mq2m/6rCuP+qwrj/mq2m/5qtpv+qwrj/qsK4/4mZk/+JmZP/iZmT/6rCuP+JmZP/R0xU/1FaYP+arab/qsK4/8Pa0P/D2tD/qsK4/5qtpv+arab/mq2m/5qtpv+arab/mq2m/8Pa0P/D2tD/iZmT/1FaYP9YZ23/iZmT/5qtpv/D2tD/w9rQ/8Pa0P+qwrj/mq2m/5qtpv+arab/qsK4/8Pa0P/D2tD/mq2m/4mZk/9YZ23/WGdt/1FaYP+arab/qsK4/8Pa0P/D2tD/qsK4/2yOif9heXn/qsK4/8Pa0P/D2tD/qsK4/4mZk/9RWmD/WGdt/1hnbf9YZ23/R0xU/4mZk/+arab/mq2m/6rCuP9heXn/YXl5/6rCuP+qwrj/iZmT/4mZk/9HTFT/WGdt/1hnbf9RWmD/mq2m/2F5ef9RWmD/iZmT/4mZk/+JmZP/UVpg/1FaYP+JmZP/iZmT/4mZk/9RWmD/YXl5/5qtpv9YZ23/UVpg/2F5ef9heXn/WGdt/1hnbf9RWmD/UVpg/0dMVP9HTFT/R0xU/1FaYP9RWmD/WGdt/2F5ef9heXn/UVpg/w==","49":"VD4w/1Q+MP9ZQTH/WUEx/1lBMf9ZQTH/WUEx/zgqJf8/Lyj/TDgt/1Q+MP9MOC3/WUEx/1lBMf9ZQTH/WUEx/1Q+MP////8A////AP///wD///8A////AP///wBUPjD/TDgt/////wD///8A////AP///wD///8A////AGNINP9UPjD/////AP///wD///8A////AP///wD///8AWUEx/1Q+MP////8A////AP///wD///8A////AP///wBrTDb/TDgt/////wD///8A////AP///wD///8A////AGtMNv9UPjD/////AP///wD///8A////AP///wD///8Aa0w2/0w4Lf////8A////AP///wD///8A////AP///wBrTDb/WUEx/////wD///8A////AP///wD///8A////AGtMNv9MOC3/////AP///wD///8A////AP///wD///8AY0g0/1lBMf////8A////AP///wD///8A////AP///wBrTDb/WUEx/////wD///8A////AP///wD///8A////AGNINP9UPjD/////AP///wD///8A////AP///wD///8AWUEx/zgqJf9ZQTH/Y0g0/2NINP9rTDb/a0w2/2tMNv9rTDb/VD4w/2NINP9rTDb/a0w2/2tMNv9jSDT/WUEx/0QzKv8/Lyj/TDgt/0w4Lf9MOC3/WUEx/1lBMf9ZQTH/WUEx/0QzKv9MOC3/TDgt/1Q+MP9ZQTH/WUEx/1lBMf84KiX/TDgt/////wD///8A////AP///wD///8A////AFlBMf9MOC3/////AP///wD///8A////AP///wD///8AWUEx/1Q+MP////8A////AP///wD///8A////AP///wBjSDT/WUEx/////wD///8A////AP///wD///8A////AGtMNv9UPjD/////AP///wD///8A////AP///wD///8Aa0w2/1lBMf////8A////AP///wD///8A////AP///wBrTDb/WUEx/////wD///8A////AP///wD///8A////AGtMNv9UPjD/////AP///wD///8A////AP///wD///8Aa0w2/1lBMf////8A////AP///wD///8A////AP///wBrTDb/VD4w/////wD///8A////AP///wD///8A////AGtMNv9ZQTH/////AP///wD///8A////AP///wD///8AWUEx/0w4Lf////8A////AP///wD///8A////AP///wBjSDT/WUEx/1lBMf9rTDb/a0w2/2tMNv9UPjD/WUEx/0QzKv84KiX/WUEx/2tMNv9rTDb/a0w2/2NINP9ZQTH/Y0g0/w==","164":"R2VS/////wD///8AVoBj/////wBWgGP/R2VS/1aAY/9WgGP/VoBj/1aAY/////8A////AFaAY/9WgGP/VoBj/1aAY/9WgGP/VoBj/////wD///8A////ADpSQ/9WgGP/////AP///wBWgGP/VoBj/1aAY/9WgGP/aJp1/1aAY/9omnX/aJp1/1aAY/9WgGP/VoBj/1aAY/9WgGP/OlJD/1aAY/9WgGP/////AFaAY/9WgGP/aJp1/2iadf////8AaJp1/2iadf////8AaJp1/1aAY/9WgGP/VoBj/0dlUv9WgGP/VoBj/2iadf9WgGP/////AGiadf86UkP/////AP///wD///8A////AGiadf////8AVoBj/0dlUv9HZVL/VoBj/////wBomnX/R2VS/////wD///8AOlJD/0dlUv9WgGP/VoBj/1aAY/////8A////AP///wBHZVL/R2VS/0dlUv////8A////ADpSQ/9WgGP/VoBj/0dlUv9HZVL/VoBj/1aAY/9WgGP/VoBj/2iadf////8AOlJD/0dlUv9WgGP/VoBj/zpSQ/9WgGP/VoBj/1aAY/9WgGP/R2VS/////wBomnX/VoBj/2iadf9omnX/VoBj/zpSQ/9WgGP/VoBj/1aAY/9HZVL/aJp1/2iadf9WgGP/VoBj/1aAY/////8AaJp1/0dlUv9omnX/////AFaAY/////8AaJp1/1aAY/9omnX/R2VS/2iadf9omnX/////AGiadf9omnX/////AP///wBHZVL/R2VS/////wD///8A////AGiadf////8AaJp1/zpSQ/86UkP/////AP///wBomnX/////AFaAY/9WgGP/R2VS/1aAY/9WgGP/VoBj/////wD///8A////AFaAY/9WgGP/VoBj/1aAY/////8A////AP///wBWgGP/VoBj/zpSQ/9WgGP/aJp1/1aAY/9WgGP/////AFaAY/9WgGP/VoBj/2iadf9WgGP/VoBj/zpSQ/86UkP/VoBj/zpSQ/86UkP/////AGiadf////8AVoBj/0dlUv9omnX/aJp1/1aAY/9omnX/aJp1/1aAY/9WgGP/VoBj/0dlUv9WgGP/VoBj/////wD///8A////AEdlUv9HZVL/aJp1/2iadf////8A////AGiadf86UkP/VoBj/1aAY/9HZVL/VoBj/2iadf9WgGP/VoBj/1aAY/86UkP/////AP///wA6UkP/VoBj/1aAY/////8AOlJD/0dlUv9WgGP/R2VS/////wBomnX/aJp1/1aAY/9omnX/OlJD/1aAY/9WgGP/VoBj/1aAY/9WgGP/////AP///wBHZVL/R2VS/w==","128":"AAAAAAAAAABJSUn/LCws/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALCws/0lJSf8AAAAAAAAAAP///wD///8APT09/ywsLP////8A////AP///wD///8A////AP///wD///8A////ACwsLP9JSUn/////AAAAAAD///8AeFpI/zU1Nf8jIyP/eFpI/5lyUv+ZclL/mXJS/5lyUv+ZclL/jmlN/3haSP8sLCz/PT09/4VjTP8AAAAA////AIVjTP81NTX/IyMj/2ZQRf8sLCz/ZlBF/3haSP+FY0z/ZlBF/ywsLP9mUEX/LCws/0lJSf94Wkj/AAAAAP///wBmUEX/PT09/yMjI/94Wkj/hWNM/45pTf+OaU3/jmlN/45pTf+OaU3/eFpI/ywsLP9JSUn/jmlN/wAAAAD///8A////AElJSf8sLCz/////AP///wD///8A////AP///wD///8A////AP///wAsLCz/PT09/////wAAAAAA////AP///wBJSUn/LCws/////wD///8A////AP///wD///8A////AP///wD///8AIyMj/z09Pf////8AAAAAAP///wD///8APT09/ywsLP////8A////AP///wD///8A////AP///wD///8A////ACMjI/81NTX/////AAAAAAD///8A////AD09Pf8sLCz/////AP///wD///8A////AP///wD///8A////AP///wAjIyP/NTU1/////wAAAAAA////AP///wA1NTX/LCws/////wD///8A////AP///wD///8A////AP///wD///8ALCws/zU1Nf////8AAAAAAP///wCOaU3/NTU1/yMjI/94Wkj/hWNM/4VjTP+OaU3/mXJS/5lyUv+OaU3/eFpI/ywsLP81NTX/hWNM/wAAAAD///8AZlBF/zU1Nf8jIyP/ZlBF/ywsLP9mUEX/ZlBF/2ZQRf94Wkj/LCws/2ZQRf8sLCz/PT09/2ZQRf8AAAAA////AIVjTP81NTX/IyMj/4VjTP+OaU3/jmlN/4VjTP+FY0z/jmlN/4VjTP94Wkj/LCws/z09Pf94Wkj/AAAAAP///wAxMS4APT09/yMjI/8xMS4AMTEuADExLgAxMS4AMTEuADExLgAxMS4AMTEuACwsLP9JSUn/MTEuAAAAAAD///8A////AElJSf8sLCz/////AP///wD///8A////AP///wD///8A////AP///wAjIyP/SUlJ/////wAAAAAA////AAAAAABJSUn/LCws/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIyMj/0lJSf8AAAAAAAAAAA==","5":"iX52/5KJgv+jmZT/o5mU/6OZlP+jmZT/komC/6OZlP+jmZT/o5mU/6OZlP+SiYL/o5mU/5KJgv+jmZT/iX52/5KJgv+SiYL/komC/6OZlP+jmZT/o5mU/6OZlP+SiYL/o5mU/6OZlP+SiYL/o5mU/5KJgv+jmZT/iX52/4l+dv9wX1n/YlZS/2JWUv9iVlL/cF9Z/1pPTP9aT0z/Wk9M/1pPTP9iVlL/Wk9M/3BfWf9wX1n/cF9Z/2JWUv9wX1n/cF9Z/3BfWf9iVlL/YlZS/2JWUv9wX1n/Wk9M/1pPTP9aT0z/Wk9M/2JWUv9aT0z/cF9Z/3BfWf9wX1n/YlZS/4l+dv+Jfnb/iX52/4Bya/+Jfnb/iX52/4l+dv+Acmv/iX52/4l+dv+Jfnb/gHJr/4l+dv+Jfnb/gHJr/4l+dv+Jfnb/iX52/4l+dv+Jfnb/gHJr/4l+dv+Jfnb/iX52/4Bya/+Jfnb/cF9Z/4l+dv+Jfnb/gHJr/4l+dv+Acmv/gHJr/4Bya/+Acmv/gHJr/4Bya/+Acmv/gHJr/4Bya/+Acmv/cF9Z/4l+dv+Jfnb/gHJr/4Bya/+Acmv/gHJr/2JWUv9wX1n/cF9Z/2JWUv9iVlL/YlZS/3BfWf9wX1n/YlZS/3BfWf9iVlL/YlZS/2JWUv9iVlL/YlZS/2JWUv+SiYL/komC/4l+dv+Jfnb/iX52/6OZlP+jmZT/o5mU/5KJgv+SiYL/o5mU/4l+dv+jmZT/komC/6OZlP+Jfnb/o5mU/6OZlP+jmZT/iX52/6OZlP+jmZT/o5mU/5KJgv+SiYL/o5mU/4l+dv+jmZT/komC/6OZlP+SiYL/komC/1pPTP9iVlL/YlZS/2JWUv9iVlL/YlZS/3BfWf9wX1n/cF9Z/3BfWf9wX1n/YlZS/2JWUv9wX1n/cF9Z/1pPTP9aT0z/Wk9M/2JWUv9iVlL/YlZS/1pPTP9aT0z/YlZS/2JWUv9iVlL/YlZS/2JWUv9wX1n/cF9Z/1pPTP9wX1n/gHJr/4Bya/+Acmv/iX52/4l+dv+Jfnb/iX52/4Bya/+Jfnb/gHJr/4l+dv+Acmv/gHJr/4Bya/+Acmv/cF9Z/4Bya/+Acmv/iX52/4l+dv+Jfnb/iX52/4Bya/+Jfnb/gHJr/4l+dv+Acmv/gHJr/4Bya/+Acmv/gHJr/4Bya/+Acmv/iX52/4l+dv+Jfnb/iX52/4Bya/+Acmv/gHJr/4Bya/+Acmv/gHJr/4Bya/+Acmv/gHJr/4Bya/9wX1n/cF9Z/3BfWf9iVlL/cF9Z/1pPTP9wX1n/Wk9M/2JWUv9aT0z/YlZS/2JWUv9iVlL/YlZS/1pPTP9aT0z/Wk9M/w==","97":"jmlN/45pTf94Wkj/hWNM/45pTf+OaU3/hWNM/4VjTP+FY0z/hWNM/4VjTP+FY0z/eFpI/2ZQRf94Wkj/jmlN/45pTf+FY0z/UUI7/1FCO/9eS0H/XktB/15LQf9eS0H/XktB/15LQf9RQjv/UUI7/15LQf9eS0H/eFpI/4VjTP+FY0z/jmlN/1FCO/94Wkj/XktB/3haSP9vVEb/eFpI/3haSP94Wkj/UUI7/3haSP94Wkj/XktB/3haSP+FY0z/jmlN/4VjTP9eS0H/hWNM/15LQf94Wkj/b1RG/45pTf+FY0z/hWNM/2ZQRf+FY0z/hWNM/15LQf94Wkj/hWNM/45pTf+OaU3/XktB/4VjTP9eS0H/eFpI/29URv+ZclL/hWNM/4VjTP9mUEX/hWNM/4VjTP9eS0H/eFpI/4VjTP+OaU3/jmlN/15LQf+FY0z/ZlBF/3haSP9vVEb/jmlN/4VjTP+OaU3/ZlBF/45pTf+FY0z/XktB/3haSP+FY0z/jmlN/45pTf9eS0H/jmlN/2ZQRf94Wkj/b1RG/5lyUv+FY0z/jmlN/2ZQRf+OaU3/hWNM/15LQf94Wkj/hWNM/45pTf+FY0z/XktB/45pTf9mUEX/eFpI/29URv+OaU3/hWNM/45pTf9mUEX/jmlN/4VjTP9eS0H/hWNM/4VjTP+FY0z/hWNM/15LQf+OaU3/ZlBF/3haSP9vVEb/jmlN/4VjTP+OaU3/b1RG/45pTf+FY0z/XktB/4VjTP+OaU3/LS4w/3haSP9eS0H/jmlN/29URv94Wkj/b1RG/45pTf94Wkj/jmlN/29URv+OaU3/hWNM/15LQf+OaU3/jmlN/zQ2OP94Wkj/UUI7/4VjTP9vVEb/eFpI/2ZQRf+OaU3/eFpI/4VjTP9vVEb/hWNM/4VjTP9eS0H/jmlN/45pTf8tLjD/eFpI/1FCO/+FY0z/b1RG/3haSP9mUEX/hWNM/3haSP+FY0z/b1RG/4VjTP+FY0z/UUI7/45pTf+OaU3/eFpI/4VjTP9RQjv/hWNM/29URv94Wkj/ZlBF/4VjTP94Wkj/eFpI/2ZQRf+FY0z/hWNM/1FCO/+OaU3/jmlN/4VjTP+FY0z/UUI7/1FCO/9eS0H/XktB/1FCO/9eS0H/XktB/15LQf9RQjv/XktB/1FCO/9RQjv/jmlN/45pTf+FY0z/eFpI/3haSP+OaU3/jmlN/45pTf+OaU3/jmlN/4VjTP+FY0z/hWNM/4VjTP+FY0z/b1RG/4VjTP+OaU3/eFpI/4VjTP94Wkj/hWNM/45pTf+OaU3/jmlN/45pTf+OaU3/jmlN/4VjTP+FY0z/hWNM/29URv+OaU3/eFpI/w==","81":"hWNM/45pTf94Wkj/jmlN/45pTf+OaU3/jmlN/45pTf+OaU3/jmlN/4VjTP+FY0z/hWNM/29URv+OaU3/hWNM/45pTf+OaU3/eFpI/4VjTP+OaU3/jmlN/45pTf+OaU3/jmlN/45pTf+OaU3/hWNM/4VjTP9vVEb/jmlN/45pTf+OaU3/jmlN/1FCO/9eS0H/XktB/15LQf9vVEb/b1RG/2ZQRf9vVEb/XktB/15LQf9eS0H/UUI7/45pTf+OaU3/jmlN/45pTf9eS0H/////AP///wD///8A////AIVjTP94Wkj/////AP///wD///8A////AF5LQf+OaU3/hWNM/y0uMP+FY0z/XktB/////wD///8A////AP///wCFY0z/hWNM/////wD///8A////AP///wBeS0H/hWNM/4VjTP80Njj/eFpI/15LQf////8A////AP///wD///8AhWNM/3haSP////8A////AP///wD///8AXktB/4VjTP+FY0z/LS4w/3haSP9vVEb/////AP///wD///8A////AIVjTP94Wkj/////AP///wD///8A////AF5LQf+FY0z/jmlN/3haSP94Wkj/b1RG/4VjTP+FY0z/hWNM/4VjTP+ZclL/mXJS/3haSP+FY0z/hWNM/4VjTP9vVEb/hWNM/45pTf+FY0z/hWNM/2ZQRf94Wkj/hWNM/4VjTP94Wkj/jmlN/45pTf94Wkj/eFpI/4VjTP94Wkj/b1RG/4VjTP+ZclL/hWNM/3haSP9vVEb/////AP///wD///8A////AGZQRf9mUEX/////AP///wD///8A////AF5LQf+FY0z/jmlN/3haSP94Wkj/XktB/////wD///8A////AP///wCFY0z/hWNM/////wD///8A////AP///wBeS0H/hWNM/5lyUv94Wkj/eFpI/15LQf////8A////AP///wD///8AhWNM/4VjTP////8A////AP///wD///8AXktB/4VjTP+ZclL/hWNM/4VjTP9eS0H/////AP///wD///8A////AIVjTP94Wkj/////AP///wD///8A////AFFCO/94Wkj/mXJS/4VjTP+FY0z/XktB/15LQf9eS0H/XktB/29URv9vVEb/b1RG/29URv9eS0H/XktB/1FCO/9RQjv/eFpI/5lyUv+FY0z/jmlN/3haSP+FY0z/hWNM/45pTf+ZclL/mXJS/5lyUv+OaU3/jmlN/4VjTP+FY0z/ZlBF/3haSP+OaU3/jmlN/45pTf94Wkj/eFpI/3haSP+FY0z/hWNM/45pTf+OaU3/jmlN/45pTf+OaU3/jmlN/2ZQRf94Wkj/jmlN/w==","35":"XktB/15LQf9vVEb/b1RG/29URv9eS0H/XktB/15LQf9eS0H/ZlBF/2ZQRf9mUEX/ZlBF/15LQf9eS0H/UUI7/3haSP8jHh3/o1o5/4xNMv87Nlv/LihC/yMeHf8jHh3/KVQh/x0/Gv8jHh3/Ix4d/2NdWP9UT0z/Ix4d/15LQf+FY0z/GRgX/8Z0Pf+jWjn/R0N3/1BOjv8jHh3/GRgX/zlrKP8pVCH/aykk/1khIP9/dWz/Y11Y/xkYF/9mUEX/hWNM/xkYF//GdD3/o1o5/y4oQv9QTo7/LihC/xkYF/85ayj/KVQh/5M0J/9rKST/f3Vs/2NdWP8ZGBf/hWNM/3haSP8ZGBf/tWo7/6NaOf8jHh3/R0N3/0dDd/8jHh3/OWso/ylUIf+CMin/aykk/3JqY/9jXVj/GRgX/45pTf+FY0z/GRgX/7VqO/+MTTL/Ix4d/y4oQv9HQ3f/LihC/zlrKP8dPxr/gjIp/1khIP9yamP/VE9M/xkYF/+OaU3/eFpI/yMeHf+jWjn/jE0y/yMeHf8jHh3/OzZb/y4oQv8pVCH/HT8a/2spJP9ZISD/Y11Y/1RPTP8jHh3/eFpI/45pTf+OaU3/mXJS/5lyUv+ZclL/jmlN/45pTf+OaU3/jmlN/5lyUv+ZclL/jmlN/45pTf+OaU3/mXJS/29URv9eS0H/XktB/2ZQRf9mUEX/b1RG/29URv9vVEb/XktB/15LQf9eS0H/ZlBF/2ZQRf9eS0H/XktB/15LQf9RQjv/eFpI/yMeHf9rKST/WSEg/yMeHf8jHh3/Ix4d/yMeHf8jHh3/Ix4d/yMeHf8jHh3/HT8a/ylUIf8dPxr/b1RG/45pTf8ZGBf/kzQn/2spJP87Nlv/LihC/xkYF/8ZGBf/Ix4d/6NaOf+MTTL/GRgX/ylUIf85ayj/KVQh/3haSP+FY0z/GRgX/5M0J/9rKST/UE6O/zs2W/8ZGBf/N1p6/zFKaP/GdD3/o1o5/xkYF/8pVCH/OWso/ylUIf+FY0z/hWNM/xkYF/+CMin/aykk/1BOjv87Nlv/GRgX/z9+nv83Wnr/tWo7/6NaOf8ZGBf/KVQh/zlrKP8pVCH/hWNM/3haSP8ZGBf/gjIp/1khIP9HQ3f/OzZb/xkYF/88bIz/N1p6/7VqO/+jWjn/Ix4d/ylUIf85ayj/HT8a/3haSP93W0n/Ix4d/2spJP9ZISD/OzZb/y4oQv8jHh3/N1p6/zFKaP+jWjn/jE0y/yMeHf8dPxr/KVQh/x0/Gv93W0n/jmlN/45pTf+OaU3/mXJS/5lyUv+ZclL/jmlN/45pTf+OaU3/mXJS/5lyUv+ZclL/jmlN/45pTf+OaU3/b1RG/w==","39":"989M//fPTP/ltTD/5bUw/+W1MP/ltTD/5bUw/+W1MP/ltTD/5bUw/+W1MP/ltTD/5bUw/+W1MP/ltTD/vIIr/690K//3z0z/989M//fPTP/3z0z/989M//fPTP/3z0z/5bUw//fPTP/3z0z/989M//fPTP/3z0z/5bUw/6BnK/+vdCv/vIIr/7yCK//Olif/zpYn/+W1MP/Olif/zpYn/7yCK/+8giv/5bUw/+W1MP+8giv/vIIr/7yCK/+gZyv/oGcr/7yCK/+8giv/vIIr/86WJ//ltTD/5bUw/86WJ//Olif/vIIr/7yCK//ltTD/5bUw/7yCK/+8giv/r3Qr/6BnK/+vdCv/jlgp/45YKf+OWCn/jlgp/45YKf+OWCn/jlgp/45YKf+OWCn/jlgp/6BnK/+gZyv/oGcr/690K/+vdCv/jlgp/45YKf+OWCn/jlgp/6BnK/+gZyv/oGcr/6BnK/+gZyv/r3Qr/690K/+vdCv/r3Qr/690K/+vdCv/vIIr/+W1MP/ltTD/989M//fPTP/3z0z/5bUw/7yCK/+8giv/989M//fPTP/ltTD/5bUw/+W1MP/ltTD/vIIr/6BnK/+8giv/zpYn/86WJ//Olif/vIIr/7yCK/+vdCv/vIIr/86WJ//Olif/zpYn/7yCK/+8giv/vIIr/6BnK/+gZyv/vIIr/7yCK//Olif/zpYn/86WJ/+8giv/r3Qr/690K/+8giv/zpYn/86WJ//Olif/zpYn/7yCK/+gZyv/oGcr/45YKf+OWCn/jlgp/6BnK/+gZyv/oGcr/6BnK/+gZyv/jlgp/45YKf+OWCn/oGcr/6BnK/+gZyv/oGcr//fPTP/3z0z/5bUw/+W1MP/ltTD/zpYn/86WJ//Olif/zpYn/86WJ//Olif/zpYn/86WJ//ltTD/5bUw/+W1MP+8giv/989M//fPTP/3z0z/989M//fPTP/3z0z/989M//fPTP/3z0z/989M/+W1MP/ltTD/5bUw/+W1MP+8giv/oGcr/7yCK/+8giv/5bUw/+W1MP/Olif/zpYn/7yCK/+8giv/zpYn/86WJ//Olif/zpYn/7yCK/+8giv/oGcr/6BnK/+8giv/vIIr/7yCK//ltTD/5bUw/86WJ//Olif/vIIr/7yCK/+8giv/zpYn/86WJ//Olif/vIIr/6BnK/+vdCv/jlgp/45YKf+OWCn/jlgp/45YKf+OWCn/jlgp/6BnK/+gZyv/oGcr/6BnK/+OWCn/jlgp/45YKf+vdCv/jlgp/45YKf+gZyv/oGcr/690K/+vdCv/r3Qr/690K/+vdCv/r3Qr/690K/+vdCv/r3Qr/6BnK/+OWCn/jlgp/w==","23":"989M//fPTP/ltTD/5bUw/+W1MP/ltTD/5bUw/+W1MP/ltTD/5bUw/+W1MP/ltTD/5bUw/+W1MP/ltTD/vIIr/690K//3z0z/989M//fPTP/3z0z/989M//fPTP/3z0z/5bUw//fPTP/3z0z/989M//fPTP/3z0z/5bUw/6BnK/+vdCv/vIIr/7yCK//Olif/zpYn/+W1MP/Olif/zpYn/7yCK/+8giv/5bUw/+W1MP+8giv/vIIr/7yCK/+gZyv/oGcr/7yCK/+8giv/vIIr/86WJ//ltTD/5bUw/86WJ//Olif/vIIr/7yCK//ltTD/5bUw/7yCK/+8giv/r3Qr/6BnK/+vdCv/jlgp/45YKf+OWCn/jlgp/45YKf+OWCn/jlgp/45YKf+OWCn/jlgp/6BnK/+gZyv/oGcr/690K/+vdCv/jlgp/45YKf+OWCn/jlgp/6BnK/+gZyv/oGcr/6BnK/+gZyv/r3Qr/690K/+vdCv/r3Qr/690K/+vdCv/vIIr/+W1MP/ltTD/989M//fPTP/3z0z/5bUw/7yCK/+8giv/989M//fPTP/ltTD/5bUw/+W1MP/ltTD/vIIr/6BnK/+8giv/zpYn/86WJ//Olif/vIIr/7yCK/+vdCv/vIIr/86WJ//Olif/zpYn/7yCK/+8giv/vIIr/6BnK/+gZyv/vIIr/7yCK//Olif/zpYn/86WJ/+8giv/r3Qr/690K/+8giv/zpYn/86WJ//Olif/zpYn/7yCK/+gZyv/oGcr/45YKf+OWCn/jlgp/6BnK/+gZyv/oGcr/6BnK/+gZyv/jlgp/45YKf+OWCn/oGcr/6BnK/+gZyv/oGcr//fPTP/3z0z/5bUw/+W1MP/ltTD/zpYn/86WJ//Olif/zpYn/86WJ//Olif/zpYn/86WJ//ltTD/5bUw/+W1MP+8giv/989M//fPTP/3z0z/989M//fPTP/3z0z/989M//fPTP/3z0z/989M/+W1MP/ltTD/5bUw/+W1MP+8giv/oGcr/7yCK/+8giv/5bUw/+W1MP/Olif/zpYn/7yCK/+8giv/zpYn/86WJ//Olif/zpYn/7yCK/+8giv/oGcr/6BnK/+8giv/vIIr/7yCK//ltTD/5bUw/86WJ//Olif/vIIr/7yCK/+8giv/zpYn/86WJ//Olif/vIIr/6BnK/+vdCv/jlgp/45YKf+OWCn/jlgp/45YKf+OWCn/jlgp/6BnK/+gZyv/oGcr/6BnK/+OWCn/jlgp/45YKf+vdCv/jlgp/45YKf+gZyv/oGcr/690K/+vdCv/r3Qr/690K/+vdCv/r3Qr/690K/+vdCv/r3Qr/6BnK/+OWCn/jlgp/w==","22":"LCws/ywsLP8sLCz/LCws/yMjI/8sLCz/IyMj/ywsLP8cHBz/LCws/xwcHP8cHBz/HBwc/xwcHP8cHBz/HBwc/ywsLP89PT3/PT09/z09Pf9JSUn/SUlJ/0lJSf9JSUn/SUlJ/0lJSf89PT3/PT09/0lJSf9JSUn/SUlJ/xwcHP8sLCz/PT09/ywsLP8sLCz/LCws/ywsLP8sLCz/LCws/ywsLP8sLCz/LCws/ywsLP8sLCz/LCws/0lJSf8cHBz/IyMj/ywsLP8sLCz/ERER/xEREf8sLCz/IyMj/yMjI/8cHBz/HBwc/xwcHP8RERH/ERER/ywsLP89PT3/HBwc/ywsLP8sLCz/LCws/xEREf8cHBz/IyMj/yMjI/8jIyP/IyMj/yMjI/8jIyP/ERER/xwcHP8sLCz/PT09/xwcHP8jIyP/PT09/ywsLP8jIyP/IyMj/xwcHP8cHBz/HBwc/xwcHP8cHBz/IyMj/ywsLP8sLCz/LCws/z09Pf8RERH/LCws/z09Pf8sLCz/LCws/ywsLP8sLCz/LCws/yMjI/8jIyP/HBwc/xwcHP8cHBz/IyMj/yMjI/8sLCz/ERER/yMjI/89PT3/LCws/xEREf8RERH/IyMj/xwcHP8cHBz/HBwc/xwcHP8jIyP/ERER/xEREf8jIyP/PT09/xEREf8jIyP/PT09/ywsLP8RERH/HBwc/yMjI/8jIyP/HBwc/yMjI/8jIyP/IyMj/xEREf8cHBz/LCws/z09Pf8RERH/IyMj/z09Pf8sLCz/IyMj/yMjI/8cHBz/HBwc/xwcHP8cHBz/HBwc/xwcHP8cHBz/HBwc/yMjI/89PT3/HBwc/yMjI/89PT3/LCws/ywsLP8jIyP/IyMj/yMjI/8jIyP/IyMj/yMjI/8jIyP/IyMj/ywsLP8sLCz/LCws/xwcHP8jIyP/SUlJ/ywsLP8RERH/ERER/yMjI/8jIyP/IyMj/yMjI/8sLCz/LCws/xEREf8RERH/LCws/ywsLP8cHBz/IyMj/0lJSf8jIyP/ERER/xwcHP8cHBz/HBwc/xwcHP8jIyP/LCws/ywsLP8RERH/HBwc/ywsLP89PT3/HBwc/yMjI/9JSUn/IyMj/xwcHP8cHBz/HBwc/ywsLP8sLCz/LCws/ywsLP8sLCz/LCws/yMjI/8jIyP/PT09/xwcHP8RERH/SUlJ/0lJSf9JSUn/SUlJ/z09Pf89PT3/PT09/0lJSf9JSUn/PT09/z09Pf89PT3/PT09/z09Pf8RERH/ERER/xEREf8jIyP/HBwc/yMjI/8cHBz/IyMj/xkZGf8RERH/ERER/xEREf8RERH/ERER/xEREf8RERH/ERER/w==","38":"LCws/ywsLP8sLCz/LCws/yMjI/8sLCz/IyMj/ywsLP8cHBz/LCws/xwcHP8cHBz/HBwc/xwcHP8cHBz/HBwc/ywsLP89PT3/PT09/z09Pf9JSUn/SUlJ/0lJSf9JSUn/SUlJ/0lJSf89PT3/PT09/0lJSf9JSUn/SUlJ/xwcHP8sLCz/PT09/ywsLP8sLCz/LCws/ywsLP8sLCz/LCws/ywsLP8sLCz/LCws/ywsLP8sLCz/LCws/0lJSf8cHBz/IyMj/ywsLP8sLCz/ERER/xEREf8sLCz/IyMj/yMjI/8cHBz/HBwc/xwcHP8RERH/ERER/ywsLP89PT3/HBwc/ywsLP8sLCz/LCws/xEREf8cHBz/IyMj/yMjI/8jIyP/IyMj/yMjI/8jIyP/ERER/xwcHP8sLCz/PT09/xwcHP8jIyP/PT09/ywsLP8jIyP/IyMj/xwcHP8cHBz/HBwc/xwcHP8cHBz/IyMj/ywsLP8sLCz/LCws/z09Pf8RERH/LCws/z09Pf8sLCz/LCws/ywsLP8sLCz/LCws/yMjI/8jIyP/HBwc/xwcHP8cHBz/IyMj/yMjI/8sLCz/ERER/yMjI/89PT3/LCws/xEREf8RERH/IyMj/xwcHP8cHBz/HBwc/xwcHP8jIyP/ERER/xEREf8jIyP/PT09/xEREf8jIyP/PT09/ywsLP8RERH/HBwc/yMjI/8jIyP/HBwc/yMjI/8jIyP/IyMj/xEREf8cHBz/LCws/z09Pf8RERH/IyMj/z09Pf8sLCz/IyMj/yMjI/8cHBz/HBwc/xwcHP8cHBz/HBwc/xwcHP8cHBz/HBwc/yMjI/89PT3/HBwc/yMjI/89PT3/LCws/ywsLP8jIyP/IyMj/yMjI/8jIyP/IyMj/yMjI/8jIyP/IyMj/ywsLP8sLCz/LCws/xwcHP8jIyP/SUlJ/ywsLP8RERH/ERER/yMjI/8jIyP/IyMj/yMjI/8sLCz/LCws/xEREf8RERH/LCws/ywsLP8cHBz/IyMj/0lJSf8jIyP/ERER/xwcHP8cHBz/HBwc/xwcHP8jIyP/LCws/ywsLP8RERH/HBwc/ywsLP89PT3/HBwc/yMjI/9JSUn/IyMj/xwcHP8cHBz/HBwc/ywsLP8sLCz/LCws/ywsLP8sLCz/LCws/yMjI/8jIyP/PT09/xwcHP8RERH/SUlJ/0lJSf9JSUn/SUlJ/z09Pf89PT3/PT09/0lJSf9JSUn/PT09/z09Pf89PT3/PT09/z09Pf8RERH/ERER/xEREf8jIyP/HBwc/yMjI/8cHBz/IyMj/xkZGf8RERH/ERER/xEREf8RERH/ERER/xEREf8RERH/ERER/w==","105":"k2JB///Odf/87c//v4JM/5NiQf+TYkH//851/+KgT/+/gkz//O3P/+KgT//ioE//k2JB/+KgT//ioE///851/7+CTP//znX/4qBP///Odf+/gkz/k2JB/5NiQf+/gkz/v4JM///Odf//znX/v4JM/5NiQf/ioE//4qBP/7+CTP+/gkz/v4JM/+KgT//ioE//v4JM/7+CTP/ioE//4qBP/7+CTP+/gkz/v4JM//ztz//87c//4qBP/7+CTP+/gkz/v4JM/7+CTP+/gkz/v4JM/7+CTP/ioE///851/+KgT/+/gkz/k2JB/7+CTP/87c///851///Odf/ioE//k2JB/5NiQf//znX//851/5NiQf//znX//851/+KgT//ioE//k2JB/5NiQf+TYkH/4qBP/+KgT///znX/4qBP/5NiQf/ioE//4qBP//ztz/+/gkz//851//ztz//ioE//k2JB//ztz///znX/k2JB/7+CTP/ioE//4qBP///Odf+TYkH/4qBP///Odf/ioE//v4JM/7+CTP+/gkz/k2JB/5NiQf//znX//851/+KgT/+TYkH/v4JM/+KgT//ioE//v4JM/+KgT//ioE//k2JB/5NiQf+TYkH//851//ztz///znX/4qBP/+KgT///znX/k2JB/5NiQf+/gkz/v4JM/7+CTP+TYkH//851///Odf+TYkH/4qBP///Odf/87c///O3P/7+CTP/ioE//4qBP/5NiQf//znX//851/7+CTP+TYkH/4qBP/+KgT///znX/4qBP///Odf//znX/4qBP/+KgT/+/gkz/k2JB/7+CTP+/gkz//O3P//ztz//ioE//v4JM/+KgT//ioE//k2JB/+KgT///znX/4qBP/+KgT/+/gkz/k2JB///Odf/87c//v4JM/+KgT///znX//851/+KgT/+/gkz/k2JB/5NiQf/ioE//4qBP/+KgT/+/gkz/k2JB/7+CTP//znX/4qBP///Odf+TYkH/4qBP/+KgT///znX/v4JM///Odf/87c//k2JB/7+CTP+/gkz//851//ztz/+/gkz/v4JM/+KgT//ioE//4qBP/5NiQf/ioE//4qBP/7+CTP//znX//851/+KgT/+/gkz/4qBP///Odf/ioE//k2JB/7+CTP+/gkz//O3P//ztz/+/gkz/k2JB/7+CTP+TYkH/4qBP/+KgT///znX/k2JB/+KgT//ioE//k2JB/5NiQf+TYkH/v4JM//ztz///znX/v4JM/5NiQf+TYkH/k2JB/5NiQf/ioE//4qBP/5NiQf+TYkH//851///Odf+/gkz/v4JM///Odf/ioE//4qBP/7+CTP//znX//851/w==","232":"o5mU/8G4tv/BuLb/sqik/7KopP+jmZT/o5mU/6OZlP+jmZT/sqik/8G4tv/BuLb/sqik/8G4tv/BuLb/eGhi/6OZlP+jmZT/wbi2/8G4tv+yqKT/sqik/7KopP+yqKT/sqik/7KopP+yqKT/wbi2/8G4tv/BuLb/iX52/3BfWf+yqKT/o5mU/7KopP/BuLb/wbi2/7KopP+jmZT/o5mU/6OZlP+jmZT/sqik/7KopP+jmZT/komC/3BfWf9wX1n/o5mU/7KopP+jmZT/wbi2/6OZlP+SiYL/komC/5KJgv+SiYL/o5mU/7KopP+yqKT/sqik/6OZlP9wX1n/cF9Z/7KopP/BuLb/wbi2/6OZlP+SiYL/komC/5KJgv+jmZT/o5mU/6OZlP+jmZT/sqik/7KopP+jmZT/cF9Z/4Bya/+yqKT/wbi2/6OZlP+SiYL/komC/5KJgv+jmZT/o5mU/6OZlP+jmZT/o5mU/6OZlP+jmZT/o5mU/3BfWf+Jfnb/sqik/8G4tv+jmZT/o5mU/5KJgv+jmZT/komC/6OZlP+SiYL/o5mU/6OZlP+jmZT/o5mU/6OZlP94aGL/iX52/6OZlP/BuLb/o5mU/6OZlP+jmZT/o5mU/6OZlP+jmZT/o5mU/6OZlP+jmZT/o5mU/6OZlP+SiYL/eGhi/4l+dv+jmZT/wbi2/6OZlP+jmZT/o5mU/7KopP+jmZT/sqik/7KopP+yqKT/o5mU/6OZlP+SiYL/komC/3hoYv+Jfnb/o5mU/7KopP+jmZT/o5mU/6OZlP+jmZT/sqik/7KopP+yqKT/o5mU/6OZlP+jmZT/komC/6OZlP+Acmv/iX52/7KopP+yqKT/o5mU/7KopP+jmZT/sqik/6OZlP+yqKT/o5mU/6OZlP+jmZT/o5mU/6OZlP+Jfnb/gHJr/4l+dv+yqKT/wbi2/6OZlP+jmZT/o5mU/6OZlP+jmZT/o5mU/6OZlP+jmZT/o5mU/6OZlP+Jfnb/eGhi/3hoYv94aGL/wbi2/8G4tv+yqKT/sqik/7KopP+yqKT/o5mU/7KopP+yqKT/o5mU/6OZlP+SiYL/komC/5KJgv+Acmv/gHJr/8G4tv+jmZT/o5mU/7KopP+yqKT/sqik/7KopP+jmZT/sqik/7KopP+jmZT/o5mU/6OZlP+SiYL/gHJr/3hoYv+jmZT/cF9Z/3BfWf9wX1n/cF9Z/3BfWf94aGL/cF9Z/4l+dv94aGL/iX52/4Bya/+Acmv/gHJr/4Bya/94aGL/cF9Z/3BfWf9wX1n/cF9Z/3hoYv94aGL/eGhi/3hoYv94aGL/iX52/4Bya/+Jfnb/gHJr/3hoYv94aGL/eGhi/w==","233":"iX52/7KopP+yqKT/sqik/5KJgv+SiYL/wbi2/8G4tv/BuLb/wbi2/5KJgv+SiYL/sqik/7KopP+yqKT/iX52/4Bya/+jmZT/komC/6OZlP+Jfnb/iX52/7KopP+SiYL/komC/7KopP+Jfnb/gHJr/6OZlP+SiYL/o5mU/4Bya/+Acmv/o5mU/5KJgv+jmZT/gHJr/4l+dv+yqKT/komC/5KJgv+yqKT/gHJr/4l+dv+jmZT/komC/5KJgv+Acmv/gHJr/6OZlP+SiYL/o5mU/4l+dv+Acmv/sqik/6OZlP+SiYL/sqik/4l+dv+Acmv/o5mU/4l+dv+jmZT/gHJr/4Bya/+jmZT/komC/6OZlP+Acmv/iX52/7KopP+SiYL/o5mU/7KopP+Jfnb/iX52/6OZlP+SiYL/o5mU/4Bya/+Acmv/o5mU/5KJgv+jmZT/gHJr/4Bya/+yqKT/komC/5KJgv+yqKT/iX52/4l+dv+jmZT/komC/6OZlP+Acmv/gHJr/6OZlP+SiYL/o5mU/4Bya/+Acmv/sqik/5KJgv+SiYL/sqik/4l+dv+Acmv/o5mU/5KJgv+jmZT/gHJr/4Bya/+jmZT/iX52/6OZlP+Acmv/gHJr/7KopP+jmZT/komC/7KopP+Acmv/gHJr/6OZlP+SiYL/o5mU/4Bya/+Acmv/komC/4l+dv+jmZT/gHJr/4Bya/+yqKT/komC/6OZlP+yqKT/gHJr/4Bya/+jmZT/komC/6OZlP+Acmv/gHJr/6OZlP+Jfnb/o5mU/4Bya/+Acmv/sqik/6OZlP+SiYL/sqik/4Bya/+Acmv/o5mU/5KJgv+jmZT/gHJr/4Bya/+SiYL/komC/6OZlP+Jfnb/gHJr/7KopP+jmZT/o5mU/7KopP+Acmv/iX52/6OZlP+Jfnb/komC/4Bya/+Acmv/komC/4l+dv+jmZT/gHJr/4l+dv+yqKT/o5mU/6OZlP+yqKT/iX52/4Bya/+jmZT/komC/6OZlP+Acmv/gHJr/6OZlP+SiYL/o5mU/4l+dv+Acmv/sqik/6OZlP+jmZT/sqik/4Bya/+Jfnb/o5mU/5KJgv+SiYL/gHJr/4Bya/+jmZT/iX52/6OZlP+Acmv/iX52/7KopP+jmZT/o5mU/7KopP+Jfnb/iX52/6OZlP+Jfnb/o5mU/4Bya/9wX1n/o5mU/5KJgv+jmZT/gHJr/4Bya/+yqKT/o5mU/6OZlP+yqKT/iX52/4l+dv+jmZT/iX52/5KJgv9wX1n/cF9Z/4l+dv+Jfnb/komC/4Bya/+Acmv/komC/5KJgv+SiYL/komC/4Bya/+Acmv/komC/4l+dv+Jfnb/cF9Z/w==","148":"/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////w==","4":"iWVN/4llTf+JZU3/iWVN/4llTf+JZU3/jmlN/45pTf+OaU3/jmlN/45pTf+OaU3/iWVN/4llTf+JZU3/iWVN/5lyUv+FY0z/hWNM/4VjTP+OaU3/jmlN/45pTf+FY0z/eFpI/3haSP94Wkj/eFpI/3haSP94Wkj/eFpI/4VjTP+ZclL/mXJS/5lyUv+ZclL/mXJS/45pTf+OaU3/jmlN/45pTf+OaU3/jmlN/4VjTP+FY0z/hWNM/4VjTP+FY0z/ZlBF/2ZQRf9mUEX/XktB/15LQf9eS0H/XktB/15LQf9eS0H/XktB/2ZQRf9mUEX/ZlBF/2ZQRf9mUEX/ZlBF/5lyUv+ZclL/mXJS/5lyUv+OaU3/hWNM/3haSP+FY0z/jmlN/5lyUv+ZclL/mXJS/5lyUv+ZclL/mXJS/5lyUv+FY0z/hWNM/4VjTP+FY0z/hWNM/4VjTP94Wkj/eFpI/45pTf+OaU3/hWNM/3haSP94Wkj/eFpI/4VjTP+FY0z/eFpI/3haSP94Wkj/hWNM/4VjTP+FY0z/eFpI/4VjTP+ZclL/mXJS/5lyUv+OaU3/hWNM/3haSP94Wkj/eFpI/15LQf9eS0H/XktB/15LQf9RQjv/UUI7/1FCO/9RQjv/UUI7/15LQf9eS0H/UUI7/1FCO/9RQjv/XktB/15LQf9vVEb/b1RG/29URv9vVEb/b1RG/29URv9vVEb/b1RG/29URv9vVEb/b1RG/29URv9vVEb/b1RG/29URv9vVEb/mXJS/5lyUv+ZclL/mXJS/5lyUv+ZclL/jmlN/45pTf+OaU3/jmlN/45pTf+OaU3/eFpI/4VjTP+ZclL/mXJS/4VjTP94Wkj/eFpI/4VjTP+FY0z/eFpI/3haSP94Wkj/eFpI/3haSP+OaU3/jmlN/3haSP+FY0z/hWNM/4VjTP9eS0H/XktB/1FCO/9RQjv/UUI7/1FCO/9eS0H/XktB/2ZQRf9mUEX/XktB/15LQf9eS0H/XktB/2ZQRf9mUEX/hWNM/4VjTP+FY0z/b1RG/4VjTP+OaU3/jmlN/45pTf+OaU3/mXJS/5lyUv+ZclL/mXJS/5lyUv+ZclL/jmlN/3haSP+FY0z/hWNM/3haSP94Wkj/jmlN/3haSP94Wkj/eFpI/3haSP+FY0z/hWNM/4VjTP94Wkj/eFpI/3haSP+FY0z/hWNM/4VjTP94Wkj/hWNM/45pTf+OaU3/mXJS/5lyUv+ZclL/jmlN/4VjTP+FY0z/hWNM/4VjTP+FY0z/ZlBF/2ZQRf9eS0H/XktB/15LQf9eS0H/XktB/2ZQRf9mUEX/ZlBF/2ZQRf9vVEb/b1RG/29URv9vVEb/ZlBF/w==","1":"iX52/4Bya/+Acmv/gHJr/4l+dv+Jfnb/gHJr/4l+dv+SiYL/o5mU/4Bya/+Jfnb/iX52/3hoYv+Acmv/gHJr/4l+dv+Jfnb/gHJr/4Bya/+SiYL/iX52/3hoYv+Jfnb/iX52/4Bya/+Acmv/komC/5KJgv94aGL/eGhi/4Bya/+Acmv/gHJr/4Bya/+Jfnb/iX52/4Bya/9wX1n/komC/5KJgv+Acmv/gHJr/6OZlP+SiYL/gHJr/4l+dv+Acmv/iX52/4l+dv+Acmv/gHJr/4l+dv+Acmv/eGhi/5KJgv+Jfnb/eGhi/4Bya/+Jfnb/iX52/4l+dv+Jfnb/gHJr/4l+dv+SiYL/gHJr/6OZlP+SiYL/eGhi/3hoYv+Acmv/eGhi/3hoYv+Acmv/komC/4Bya/+SiYL/iX52/4Bya/+jmZT/komC/3hoYv+Jfnb/komC/3hoYv+Acmv/iX52/4l+dv+Acmv/gHJr/4Bya/+Acmv/komC/5KJgv94aGL/iX52/4l+dv94aGL/iX52/4Bya/+Acmv/gHJr/4Bya/+Jfnb/gHJr/4l+dv+Jfnb/gHJr/4l+dv+Jfnb/cF9Z/4l+dv+SiYL/eGhi/4Bya/+Acmv/gHJr/4Bya/+SiYL/komC/4Bya/+SiYL/iX52/4Bya/94aGL/cF9Z/3hoYv+Jfnb/komC/4l+dv+Acmv/iX52/4Bya/+Jfnb/komC/6OZlP+Acmv/komC/5KJgv+Acmv/iX52/3hoYv+Acmv/gHJr/4l+dv+Jfnb/gHJr/4l+dv94aGL/iX52/4l+dv+Jfnb/eGhi/4l+dv+Jfnb/iX52/4l+dv94aGL/iX52/4Bya/94aGL/gHJr/4Bya/+Acmv/eGhi/5KJgv+jmZT/gHJr/3BfWf+SiYL/gHJr/4Bya/+Acmv/iX52/4l+dv+Acmv/cF9Z/4l+dv+Jfnb/gHJr/4Bya/+SiYL/iX52/4Bya/94aGL/komC/5KJgv94aGL/gHJr/4l+dv+SiYL/gHJr/3hoYv+Jfnb/komC/4Bya/+Jfnb/iX52/4Bya/+SiYL/iX52/4l+dv+Jfnb/eGhi/3hoYv+Jfnb/iX52/4Bya/94aGL/komC/5KJgv94aGL/komC/4l+dv+Acmv/komC/5KJgv94aGL/iX52/3hoYv+Jfnb/iX52/5KJgv+Acmv/iX52/4l+dv+Jfnb/eGhi/4l+dv+SiYL/gHJr/4Bya/+Acmv/gHJr/4l+dv9wX1n/iX52/6OZlP+SiYL/gHJr/5KJgv+SiYL/eGhi/3hoYv+Acmv/gHJr/4Bya/+SiYL/iX52/4Bya/+Acmv/eGhi/4l+dv+Jfnb/gHJr/w==","7":"kUc4/5FHOP9/PzX/hW9l/5FHOP+gTT3/oE09/5FHOP+RRzj/fz81/4VvZf9/PzX/oE09/6BNPf+gTT3/oE09/5FHOP9/PzX/fz81/4VvZf9/PzX/oE09/5FHOP+gTT3/kUc4/38/Nf+Fb2X/fz81/38/Nf+gTT3/kUc4/5FHOP9/PzX/fz81/202Mf+Fb2X/fz81/38/Nf9/PzX/bTYx/202Mf9tNjH/l4N2/38/Nf9/PzX/fz81/202Mf9tNjH/hW9l/6KPgv+ij4L/oo+C/6KPgv+Xg3b/l4N2/5eDdv+Xg3b/oo+C/6KPgv+ij4L/oo+C/4VvZf+Fb2X/hW9l/6BNPf+RRzj/kUc4/38/Nf+Fb2X/kUc4/38/Nf+Fb2X/kUc4/6BNPf+gTT3/oE09/6BNPf+RRzj/hW9l/5FHOP+RRzj/kUc4/38/Nf9tNjH/hW9l/5FHOP+RRzj/hW9l/38/Nf+RRzj/oE09/6BNPf+RRzj/bTYx/4VvZf9/PzX/fz81/38/Nf9/PzX/bTYx/5eDdv9/PzX/fz81/4VvZf9/PzX/fz81/38/Nf9/PzX/bTYx/202Mf+Xg3b/fz81/5eDdv+Xg3b/l4N2/6KPgv+ij4L/l4N2/5eDdv+Xg3b/oo+C/6KPgv+Fb2X/hW9l/4VvZf+ij4L/oo+C/6KPgv+RRzj/kUc4/4VvZf9/PzX/oE09/6BNPf+gTT3/oE09/5FHOP+RRzj/bTYx/4VvZf+RRzj/oE09/6BNPf+RRzj/kUc4/38/Nf+Fb2X/fz81/38/Nf+RRzj/oE09/6BNPf+RRzj/bTYx/202Mf+Fb2X/fz81/6BNPf+RRzj/oE09/38/Nf9/PzX/hW9l/38/Nf9/PzX/fz81/38/Nf9/PzX/fz81/202Mf9/PzX/l4N2/38/Nf9/PzX/fz81/38/Nf+ij4L/oo+C/6KPgv+ij4L/hW9l/4VvZf+Fb2X/hW9l/4VvZf+Fb2X/oo+C/6KPgv+ij4L/oo+C/4VvZf+Fb2X/kUc4/6BNPf+gTT3/kUc4/6BNPf+RRzj/bTYx/4VvZf+gTT3/kUc4/6BNPf+RRzj/kUc4/5FHOP9/PzX/hW9l/38/Nf+gTT3/kUc4/6BNPf+RRzj/bTYx/38/Nf+Fb2X/fz81/6BNPf+RRzj/kUc4/5FHOP9/PzX/fz81/4VvZf9/PzX/bTYx/202Mf9tNjH/fz81/38/Nf9/PzX/l4N2/38/Nf9/PzX/bTYx/202Mf9tNjH/fz81/38/Nf+Fb2X/oo+C/4VvZf+Fb2X/hW9l/4VvZf+ij4L/oo+C/6KPgv+ij4L/oo+C/4VvZf+Fb2X/l4N2/5eDdv+ij4L/oo+C/w==","74":"mXJS/3haSP94Wkj/hWNM/4VjTP+ZclL/eFpI/3haSP94Wkj/eFpI/5lyUv+FY0z/hWNM/4VjTP94Wkj/jmlN/5lyUv+OaU3/jmlN/45pTf+OaU3/mXJS/29URv94Wkj/eFpI/29URv+OaU3/jmlN/45pTf+OaU3/jmlN/45pTf84KiX/OCol/zgqJf84KiX/OCol/z8vKP8/Lyj/Py8o/z8vKP84KiX/OCol/zgqJf8/Lyj/Py8o/z8vKP8/Lyj/VD4w/0QzKv9EMyr/RDMq/0w4Lf9MOC3/TDgt/0QzKv9EMyr/RDMq/0QzKv9MOC3/TDgt/0w4Lf9UPjD/VD4w/1Q+MP9EMyr/FhUU/1hGP/8WFRT/b1RG/xYVFP9vVEb/FhUU/1hGP/8WFRT/WEY//xYVFP9vVEb/Y0g0/1Q+MP9ZQTH/RDMq/xYVFP+FY0z/JiAe/4VjTP8mIB7/hWNM/yYgHv+FY0z/JiAe/4VjTP8mIB7/b1RG/2NINP9UPjD/WUEx/0QzKv9vVEb/JiAe/4VjTP8mIB7/hWNM/yYgHv+FY0z/JiAe/4VjTP8mIB7/hWNM/xYVFP9jSDT/TDgt/1lBMf9EMyr/b1RG/yYgHv+FY0z/JiAe/4VjTP8mIB7/hWNM/yYgHv+FY0z/JiAe/4VjTP8WFRT/a0w2/0w4Lf9ZQTH/RDMq/xYVFP+FY0z/JiAe/4VjTP8mIB7/hWNM/yYgHv+FY0z/JiAe/4VjTP8mIB7/b1RG/2tMNv9MOC3/WUEx/0QzKv8WFRT/hWNM/yYgHv+FY0z/JiAe/4VjTP8mIB7/hWNM/yYgHv+FY0z/JiAe/29URv9jSDT/TDgt/1lBMf9EMyr/b1RG/yYgHv+FY0z/JiAe/4VjTP8mIB7/hWNM/yYgHv+FY0z/JiAe/4VjTP8WFRT/Y0g0/1Q+MP9UPjD/TDgt/29URv8mIB7/hWNM/yYgHv+FY0z/JiAe/4VjTP8mIB7/hWNM/yYgHv+FY0z/FhUU/2tMNv9UPjD/VD4w/0w4Lf8WFRT/hWNM/yYgHv+FY0z/JiAe/4VjTP8mIB7/hWNM/yYgHv+FY0z/JiAe/29URv9rTDb/VD4w/1Q+MP9MOC3/FhUU/1hGP/8WFRT/b1RG/xYVFP9YRj//FhUU/1hGP/8WFRT/b1RG/xYVFP9vVEb/a0w2/0w4Lf9UPjD/WUEx/2NINP9jSDT/Y0g0/2NINP9jSDT/Y0g0/2NINP9jSDT/a0w2/2tMNv9rTDb/a0w2/2NINP9MOC3/VD4w/1lBMf9ZQTH/WUEx/1lBMf9UPjD/VD4w/1Q+MP9UPjD/TDgt/0w4Lf9UPjD/VD4w/1Q+MP9MOC3/VD4w/w==","75":"mXJS/5lyUv+ZclL/mXJS/45pTf+OaU3/eFpI/3haSP+FY0z/eFpI/5lyUv+ZclL/mXJS/45pTf+OaU3/mXJS/5lyUv/Jx8H/r6yl/3haSP94Wkj/jmlN/3haSP94Wkj/hWNM/3haSP+ZclL/hWNM/4VjTP+FY0z/hWNM/45pTf+ZclL/r6yl/8nHwf94Wkj/jmlN/1hGP/8cHiP/KS01/yktNf8cHiP/WEY//5lyUv94Wkj/hWNM/4VjTP+OaU3/jmlN/4VjTP94Wkj/mXJS/xweI/8UFRn/FBUZ/xQVGf8UFRn/FBUZ/xweI/8cHiP/mXJS/3haSP94Wkj/jmlN/45pTf94Wkj/mXJS/xweI/8UFRn/HB4j/yktNf8pLTX/KS01/xweI/8cHiP/FBUZ/xweI/+OaU3/eFpI/5lyUv+OaU3/jmlN/29URv8UFRn/HB4j/zI5RP8cHiP/FBUZ/xQVGf8UFRn/HB4j/xweI/8UFRn/WEY//5lyUv+ZclL/eFpI/3haSP8cHiP/FBUZ/zI5RP8cHiP/HB4j/zI5RP8pLTX/HB4j/xQVGf8cHiP/k46I/xweI/9vVEb/eFpI/3haSP+FY0z/HB4j/xweI/8pLTX/HB4j/zI5RP+ZclL/hWNM/yktNf8UFRn/KS01/5OOiP+vrKX/eFpI/4VjTP+FY0z/eFpI/xweI/8cHiP/KS01/xQVGf8pLTX/hWNM/4VjTP8yOUT/HB4j/yktNf8UFRn/ycfB/4VjTP94Wkj/eFpI/29URv8cHiP/FBUZ/xweI/8UFRn/HB4j/yktNf8pLTX/HB4j/xweI/8yOUT/FBUZ/8nHwf+vrKX/eFpI/45pTf+OaU3/b1RG/xQVGf8pLTX/HB4j/xQVGf8UFRn/FBUZ/xweI/8yOUT/HB4j/xQVGf9YRj//r6yl/45pTf+OaU3/eFpI/45pTf8cHiP/FBUZ/xweI/8cHiP/KS01/yktNf8pLTX/HB4j/xQVGf8pLTX/jmlN/5OOiP+OaU3/jmlN/3haSP94Wkj/mXJS/xweI/8UFRn/FBUZ/xQVGf8cHiP/HB4j/xQVGf8pLTX/mXJS/8nHwf+vrKX/jmlN/45pTf+FY0z/hWNM/4VjTP+ZclL/WEY//xweI/8cHiP/HB4j/xweI/9vVEb/mXJS/3haSP+vrKX/ycfB/45pTf+ZclL/hWNM/4VjTP+FY0z/eFpI/45pTf94Wkj/hWNM/3haSP9vVEb/mXJS/3haSP94Wkj/eFpI/3haSP+ZclL/mXJS/5lyUv+ZclL/mXJS/45pTf+OaU3/hWNM/4VjTP94Wkj/eFpI/5lyUv+ZclL/jmlN/45pTf+ZclL/jmlN/w=="};   // the kit's tiles, 16 x 16 RGBA, rows top to bottom
const SHINE = { width: 0.05, bend: 1.5, edgeLight: 0.55, sheen: 0.07, shininess: 70, spec: 0.22 };   // metres / strengths, after the kit's SHINE and RIM
const GRADE = { sat: 1.08, vib: 0.35, con: 1.05, lift: 0.92, warm: 0.04 };   // a gentler copy of the kit's GRADE (it is tuned for an unlit engine)
const SUN = [0.55, 0.62, 0.56];   // the key: high, front right (the windows are on the right wall)
const BS = 0.25;                  // one block, in metres
const PLAY_R = 6;                 // her flat, empty floor: a circle this wide round the middle (metres); nothing stands within PLAY_R + 0.5
const HALF = 16;                  // the room's inside runs from -16 to 16 m in x and z: PLAY_R + the camera's 9 m, and a little more
const TOP = 10.5;                 // the ceiling (the camera goes no higher than 10 m)
const NX = 2 * HALF / BS + 2, NY = TOP / BS + 2, NZ = NX;   // cells: one wall block beyond each side, the floor layer below y = 0, the ceiling layer
const X0 = -HALF - BS, Y0 = -BS, Z0 = -HALF - BS;           // where cell 0 starts

export function build(THREE, { renderer } = {}) {
  const V = THREE.Vector3;
  const group = new THREE.Group(); group.name = 'scene-studio';
  const trash = [];

  /* ---------------- the kit's tiles: one array texture, a layer per tile and tint ---------------- */
  const SRC = {}; for (const k in TILE_RGBA) SRC[k] = Uint8Array.from(atob(TILE_RGBA[k]), c => c.charCodeAt(0));
  const hex3 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const LAYERS = [], LID = {};
  function layer(name, px) { LID[name] = LAYERS.length; LAYERS.push(px); }   // px: 1024 bytes RGBA, rows top to bottom
  function lum(src) { const s = SRC[src], L = new Float32Array(256); let lo = 255, hi = 0;
    for (let p = 0; p < 256; p++) { const l = s[p * 4] * .3 + s[p * 4 + 1] * .59 + s[p * 4 + 2] * .11; L[p] = l; if (s[p * 4 + 3] > 99) { lo = Math.min(lo, l); hi = Math.max(hi, l); } }
    for (let p = 0; p < 256; p++) L[p] = Math.min(1, Math.max(0, (L[p] - lo) / (hi - lo || 1))); return L; }
  // the kit's RETINT: grey(tile, dark, light) and ramp(tile, colours), the pixels kept, only their colours changed
  const grey = (src, a, b) => { const s = SRC[src], L = lum(src), o = new Uint8Array(1024); for (let p = 0; p < 256; p++) { o[p * 4] = o[p * 4 + 1] = o[p * 4 + 2] = Math.round((a + (b - a) * L[p]) * 255); o[p * 4 + 3] = s[p * 4 + 3]; } return o; };
  const ramp = (src, ...cs) => { const s = SRC[src], L = lum(src), C = cs.map(hex3), o = new Uint8Array(1024);
    for (let p = 0; p < 256; p++) { const k = Math.min(L[p], 0.9999) * (C.length - 1), n = Math.floor(k), t = k - n; for (let c = 0; c < 3; c++) o[p * 4 + c] = Math.round(C[n][c] + (C[n + 1][c] - C[n][c]) * t); o[p * 4 + 3] = s[p * 4 + 3]; } return o; };
  const raw = src => SRC[src].slice();

  layer('plaster', grey(271, .9, 1)); layer('cyc', grey(271, .96, 1)); layer('panel', grey(232, .84, 1));
  layer('brick', ramp(208, '#cfcac4', '#e6e2dc', '#f3f0ec', '#fbfaf8'));
  layer('wood', ramp(150, '#c9a582', '#dcbf9f', '#eacfb2', '#f4e2cc')); layer('oak', ramp(150, '#8a5a36', '#a8744a', '#c08c5e', '#d4a676'));
  layer('planks', raw(4)); layer('walnut', ramp(149, '#3f281a', '#5f3f29', '#7c5538', '#93694a'));
  layer('concrete', grey(278, .86, 1)); layer('wool', grey(64, .86, 1)); layer('stone', grey(1, .78, 1)); layer('slab', grey(5, .8, 1));
  layer('chrome', ramp(278, '#aab3be', '#c9d1da', '#e3e8ee', '#f6f8fa')); layer('iron', raw(22)); layer('ironSide', raw(38));
  layer('gold', raw(39)); layer('goldTop', raw(23));
  layer('lampW', ramp(251, '#e9e6ee', '#f6f4f8', '#ffffff', '#ffffff')); layer('bulb', ramp(251, '#f6c877', '#ffe1a0', '#fff1cb', '#fffbe9'));
  layer('glass', ramp(49, '#1f2226', '#2c2f35', '#3a3e46', '#4a4f58'));   // the pack's glass, its frame in black steel: small-paned loft windows
  layer('leaves', ramp(164, '#2f8d36', '#4db23f', '#80cf4c', '#b4e76b'));
  layer('books', raw(35)); layer('grille', raw(74)); layer('speaker', raw(75));

  const texData = new Uint8Array(1024 * LAYERS.length);
  LAYERS.forEach((px, li) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) for (let c = 0; c < 4; c++) texData[li * 1024 + ((15 - y) * 16 + x) * 4 + c] = px[(y * 16 + x) * 4 + c]; });   // v grows upward
  const tiles = new THREE.DataArrayTexture(texData, 16, 16, LAYERS.length);
  Object.assign(tiles, { format: THREE.RGBAFormat, type: THREE.UnsignedByteType, magFilter: THREE.NearestFilter, minFilter: THREE.LinearMipmapLinearFilter,
    generateMipmaps: true, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, colorSpace: THREE.SRGBColorSpace });
  tiles.anisotropy = renderer && renderer.capabilities ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 1;
  tiles.needsUpdate = true; trash.push(tiles);

  /* ---------------- the blocks ----------------
     A block: a tile and a tint for each face (+x, -x, +y, -y, +z, -z), how much each face glows (a lamp), whether it is
     see-through (cut: glass, leaves), how much it shines (spec). */
  const BT = [null], BID = {};
  function block(name, o) {
    const f6 = v => Array.isArray(v) ? v : [v, v, v, v, v, v];
    let tex = o.tex; if (typeof tex === 'object' && !Array.isArray(tex)) { const t = tex; tex = [t.side, t.side, t.top || t.side, t.bottom || t.top || t.side, t.side, t.side]; if (t.faces) for (const k in t.faces) tex[+k] = t.faces[k]; }
    tex = f6(tex).map(n => { if (!(n in LID)) throw new Error('studio: no tile ' + n); return LID[n]; });
    let col = o.col || '#ffffff'; if (typeof col === 'object' && !Array.isArray(col)) { const c = col; col = [c.side, c.side, c.top || c.side, c.bottom || c.side, c.side, c.side]; if (c.faces) for (const k in c.faces) col[+k] = c.faces[k]; }
    col = f6(col).map(h => new THREE.Color(h));
    let glow = o.glow || 0; if (typeof glow === 'object' && !Array.isArray(glow)) { const g = glow; glow = [0, 0, 0, 0, 0, 0]; for (const k in g) glow[+k] = g[k]; }
    if (BT.length > 250) throw new Error('studio: too many block kinds');
    BT.push({ name, tex, col, glow: f6(glow), cut: !!o.cut, spec: o.spec ?? 0 }); return BID[name] = BT.length - 1;
  }
  const PX = 0, NX_ = 1, PZ = 4, NZ_ = 5;
  const FLOOR = block('floor', { tex: 'wood' }), CYC = block('cyc', { tex: 'cyc', col: '#f6f4f2' }), WALL = block('wall', { tex: 'brick' });
  const BAND = block('band', { tex: 'plaster', col: '#ddd6ef' }), CEIL = block('ceil', { tex: 'plaster', col: '#f2f3fa' }), SKIRT = block('skirt', { tex: 'concrete', col: '#8d8b88' });
  const GLASS = block('glass', { tex: 'glass', cut: true }), SILL = block('sill', { tex: 'panel', col: '#f4f2ef' });
  const BLACK = block('black', { tex: 'concrete', col: '#2b2c31', spec: 1 }), DARK = block('dark', { tex: 'iron' }), DARKS = block('darkSide', { tex: { side: 'ironSide', top: 'iron' } });
  const CHROME = block('chrome', { tex: 'chrome', spec: 3 }), GOLD = block('gold', { tex: { side: 'gold', top: 'goldTop' }, spec: 3 });
  const OAK = block('oak', { tex: 'oak' }), PLANK = block('plank', { tex: 'planks' }), WALNUT = block('walnut', { tex: 'walnut' }), PALE = block('pale', { tex: 'wood' });
  const YELLOW = block('yellow', { tex: 'concrete', col: '#ffd54a' });
  const LAMPW = block('lampW', { tex: 'lampW', glow: 0.95 }), BULB = block('bulb', { tex: 'bulb', glow: 1.1 });
  const wool = h => BID['wool' + h] || block('wool' + h, { tex: 'wool', col: h }), felt = h => BID['felt' + h] || block('felt' + h, { tex: 'wool', col: h });
  const paint = h => BID['paint' + h] || block('paint' + h, { tex: 'concrete', col: h });
  const diffuser = face => BID['diffuser' + face] || block('diffuser' + face, { tex: { side: 'concrete', faces: { [face]: 'lampW' } }, col: { side: '#2b2c31', faces: { [face]: '#ffffff' } }, glow: { [face]: 0.95 } });
  const lamp = face => BID['lamp' + face] || block('lamp' + face, { tex: { side: 'concrete', faces: { [face]: 'bulb' } }, col: { side: '#26272b', faces: { [face]: '#ffffff' } }, glow: { [face]: 1.1 } });
  const PINKF = block('pinkFloor', { tex: 'wool', col: '#ff8fb4' }), PINK = wool('#ff8fb4');
  const RUG = block('rug', { tex: 'wool', col: '#f2c9b8' }), LINE = block('line', { tex: 'concrete', col: '#ffd54a' });
  const COUNTER = block('counter', { tex: { side: 'plaster', top: 'wood' }, col: { side: '#f6f0ea', top: '#ffffff' } });
  const MIRROR = block('mirror', { tex: 'panel', col: { side: '#30333a', faces: { [PX]: '#d6e6f6' } }, glow: { [PX]: 0.25 }, spec: 3 });
  const BOOKS = block('books', { tex: { side: 'books', top: 'planks' } }), CRATE = block('crate', { tex: 'planks' });
  const SLATS = block('slats', { tex: 'slab', col: '#e8ecf1' }), STEEL = block('steel', { tex: 'concrete', col: '#6c727d', spec: 1 });
  const DOOR = block('door', { tex: 'planks', col: '#c9d6ec' }), FRAME = block('frame', { tex: 'concrete', col: '#8d95a3' });
  const REC = block('rec', { tex: 'lampW', col: '#ff2a3a', glow: -1.2 });   // glow < 0: blinks
  const LENS = block('lens', { tex: { side: 'concrete', faces: { [NZ_]: 'glass' } }, col: { side: '#1d1f24', faces: { [NZ_]: '#8fb2de' } }, spec: 3 });
  const SCREEN = face => BID['screen' + face] || block('screen' + face, { tex: { side: 'concrete', faces: { [face]: 'panel' } }, col: { side: '#1d1f24', faces: { [face]: '#bcd4ff' } }, glow: { [face]: 0.6 } });
  const SPEAK = block('speaker', { tex: { side: 'iron', faces: { [NX_]: 'speaker' } } }), GRILLE = block('grille', { tex: { side: 'iron', faces: { [PZ]: 'grille' } } });
  const LEAVES = block('leaves', { tex: 'leaves', cut: true });
  const POT = block('pot', { tex: 'panel', col: '#f6f2ee' }), SOIL = block('soil', { tex: 'stone', col: '#6b4a32' }), SOFA = wool('#7fa3d6'), SOFA2 = wool('#9dbbe4');
  const SHADE = block('shade', { tex: 'lampW', col: '#fff4e0', glow: 0.8 }), VFLAT = block('vflat', { tex: 'plaster', col: '#fbfaf7' });

  /* ---------------- the grid ---------------- */
  const G = new Uint8Array(NX * NY * NZ);
  const idx = (i, j, k) => (j * NZ + k) * NX + i;
  const ci = x => Math.round((x - X0) / BS), cj = y => Math.round((y - Y0) / BS), ck = z => Math.round((z - Z0) / BS);
  const CLEAR = PLAY_R + 0.5; let clearHits = 0; const clearAt = [], floatAt = [];
  const inClear = (i, j, k) => { if (j < 1) return false; const x0 = X0 + i * BS, z0 = Z0 + k * BS, dx = Math.max(x0, Math.min(0, x0 + BS)), dz = Math.max(z0, Math.min(0, z0 + BS)); return Math.hypot(dx, dz) < CLEAR; };
  function put(i, j, k, id) { if (i < 0 || j < 0 || k < 0 || i >= NX || j >= NY || k >= NZ) return;
    if (id && j < NY - 1 && inClear(i, j, k)) { if (clearHits++ < 5) clearAt.push([X0 + i * BS, Y0 + j * BS, Z0 + k * BS, BT[id].name]); return; } G[idx(i, j, k)] = id; }
  /* fill a box given in metres (its corners on the 25 cm grid) */
  function fill(x0, y0, z0, x1, y1, z1, id) { for (let j = cj(Math.min(y0, y1)); j < cj(Math.max(y0, y1)); j++) for (let k = ck(Math.min(z0, z1)); k < ck(Math.max(z0, z1)); k++) for (let i = ci(Math.min(x0, x1)); i < ci(Math.max(x0, x1)); i++) put(i, j, k, id); }
  const cell = (x, y, z, id) => fill(x, y, z, x + BS, y + BS, z + BS, id);

  /* ---------------- the room ---------------- */
  const H = HALF;
  fill(-H, -BS, -H, H, 0, H, FLOOR);                                   // floor
  fill(-H - BS, -BS, -H - BS, -H, TOP + BS, H + BS, WALL); fill(H, -BS, -H - BS, H + BS, TOP + BS, H + BS, WALL);   // walls
  fill(-H, -BS, -H - BS, H, TOP + BS, -H, WALL); fill(-H, -BS, H, H, TOP + BS, H + BS, WALL);
  fill(-H - BS, TOP, -H - BS, H + BS, TOP + BS, H + BS, CEIL);         // ceiling
  for (const [x0, z0, x1, z1] of [[-H - BS, -H - BS, -H, H + BS], [H, -H - BS, H + BS, H + BS], [-H, -H - BS, H, -H], [-H, H, H, H + BS]]) { fill(x0, 0, z0, x1, BS, z1, SKIRT); fill(x0, 8.75, z0, x1, TOP, z1, BAND); }   // skirting and a lilac band, in the walls (flush)

  // the cyclorama behind her: a white floor (flat, part of her floor), and at the back wall a cove of 25 cm steps up 2 m into a white wall to 8 m
  const CX = 7.5, CZF = 3, CR = 2, CH = 8;
  fill(-CX, -BS, -H, CX, 0, CZF, CYC);
  fill(-CX, 0, -H, CX, CH, -H + BS, CYC);
  for (let z = -H + BS; z < -H + BS + CR; z += BS) { const d = (z + BS / 2) - (-H + BS), h = CR - Math.sqrt(Math.max(0, CR * CR - (CR - d) * (CR - d))); const hh = Math.round(h / BS) * BS; if (hh > 0) fill(-CX, 0, z, CX, hh, z + BS, CYC); }

  // the right wall: five tall windows (glass in the wall itself), sills under them
  for (const zc of [-10, -5, 0, 5, 10]) { fill(H, 3.5, zc - 1, H + BS, 7.75, zc + 1, GLASS); fill(H - BS, 3.25, zc - 1.25, H, 3.5, zc + 1.25, SILL); }

  /* ---------------- acoustic panels and wood slats (blocks on the walls) ---------------- */
  const FELT = ['#8fb3e0', '#f2a7bf', '#a9d8b5', '#c7b3ef', '#ffd08a', '#7f8fb8'];
  let fi = 0;
  const panels = (wallAxis, plane, side, a0, cols, rows) => {   // 1.5 m squares with 25 cm gaps; 'x': on a side wall (along z), 'z': on the back or front wall (along x)
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const id = felt(FELT[(fi++ * 5) % FELT.length]), a = a0 + c * 1.75, b = 1.25 + r * 1.75;
      if (wallAxis === 'x') fill(plane, b, a, plane + side * BS, b + 1.5, a + 1.5, id); else fill(a, b, plane, a + 1.5, b + 1.5, plane + side * BS, id); } };
  panels('z', -H, 1, -15.5, 4, 4); panels('z', -H, 1, 8.5, 4, 4);       // back wall, either side of the cyc
  panels('x', -H, 1, -15.0, 5, 3);                                      // left wall, back half
  panels('z', H, -1, 1.0, 3, 2);                                        // front wall, between the doors (high)
  for (let z = -5.5; z < -1; z += 0.5) fill(-H, 0.5, z, -H + BS, 5.5, z + BS, OAK);   // slats on the left wall
  fill(-H, 0.25, -5.75, -H + BS, 0.5, -1.0, WALNUT); fill(-H, 5.5, -5.75, -H + BS, 5.75, -1.0, WALNUT);

  /* ---------------- the lights, round the edge of her floor, aimed in along the grid ---------------- */
  const stand = (x, z, h) => { fill(x - BS, 0, z - BS, x + 2 * BS, BS, z + 2 * BS, DARK); fill(x, BS, z, x + BS, h, z + BS, CHROME); };   // a 3 x 3 weighted foot and a pole up to h
  for (const x of [-4.5, 4.25]) { stand(x, -8.0, 1.0); fill(x - BS, 1.0, -8.0, x + 2 * BS, 3.25, -7.75, BLACK); fill(x - BS, 1.0, -7.75, x + 2 * BS, 3.25, -7.5, diffuser(PZ)); }   // strip boxes on the cyc
  stand(7.25, 2.5, 1.5); fill(7.25, 1.5, 1.5, 7.75, 3.25, 3.75, BLACK); fill(7.0, 1.5, 1.5, 7.25, 3.25, 3.75, diffuser(NX_));   // the key, right
  stand(-7.5, 1.75, 1.25); fill(-8.0, 1.25, 0.75, -7.5, 2.75, 3.0, BLACK); fill(-7.5, 1.25, 0.75, -7.25, 2.75, 3.0, diffuser(PX));   // the fill, left
  { const cx = 2.5, cy = 2.25, z = -8.5, R = 3; stand(cx, z, cy - R * BS);   // a ring light: a ring of glowing blocks on a pole
    for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) { const d = Math.hypot(a, b); if (d >= R - 0.8 && d <= R + 0.6) cell(cx + a * BS, cy + b * BS, z, LAMPW); } }
  { const x = -7.25, z = -3.5, cy = 1.5; stand(x, z, cy - 2 * BS);   // a gold reflector disc, facing her
    for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) if (Math.hypot(a, b) <= 2.3) cell(x, cy + b * BS, z + a * BS, GOLD); }
  // a posing stool and apple boxes, waiting at the edge of her floor
  fill(-6.0, 0, -4.5, -5.5, 0.5, -4.0, CHROME); fill(-6.0, 0.5, -4.5, -5.5, 0.75, -4.0, wool('#f28fb0'));
  fill(5.0, 0, -4.75, 5.5, BS, -4.5, OAK); fill(5.0, 0, -4.5, 5.5, BS, -4.25, OAK); fill(5.25, BS, -4.75, 5.5, 0.5, -4.25, OAK);
  fill(-5.0, 0, 5.0, -4.5, BS, 5.25, OAK); fill(-4.75, BS, 5.0, -4.5, 0.5, 5.5, OAK); fill(-4.75, 0, 5.25, -4.5, BS, 5.5, OAK);

  /* ---------------- the truss overhead (hung from the ceiling), its lamps, the ceiling's pipe grid ---------------- */
  const TY = 8.0, TS = 7.0;
  fill(-TS, TY, -TS, TS, TY + BS, -TS + BS, DARKS); fill(-TS, TY, TS - BS, TS, TY + BS, TS, DARKS);
  fill(-TS, TY, -TS + BS, -TS + BS, TY + BS, TS - BS, DARKS); fill(TS - BS, TY, -TS + BS, TS, TY + BS, TS - BS, DARKS);
  for (const [x, z] of [[-TS, -TS], [TS - BS, -TS], [-TS, TS - BS], [TS - BS, TS - BS]]) fill(x, TY + BS, z, x + BS, TOP, z + BS, DARK);
  for (const p of [-3.5, -0.25, 3.0]) { fill(-TS, TY - 0.5, p, -TS + 0.5, TY, p + 0.5, lamp(PX)); fill(TS - 0.5, TY - 0.5, p, TS, TY, p + 0.5, lamp(NX_));
    fill(p, TY - 0.5, TS - 0.5, p + 0.5, TY, TS, lamp(NZ_)); fill(p, TY - 0.5, -TS, p + 0.5, TY, -TS + 0.5, lamp(PZ)); }

  /* ---------------- right side: paper backdrop stand and the pink sweep, V-flats, shelf, ladder, cases, speaker ---------------- */
  { const x = 14.5, z0 = -9.0, z1 = -5.0, h = 3.0;
    for (const z of [z0, z1 - BS]) { fill(x - BS, 0, z - BS, x + 2 * BS, BS, z + 2 * BS, DARK); fill(x, BS, z, x + BS, h + BS, z + BS, CHROME); }
    fill(x, h, z0 + BS, x + BS, h + BS, z1 - BS, CHROME);
    ['#ffd36b', '#6fd0c3', '#b3a2f0', '#ff8fb4'].forEach((c, i) => fill(x - (i + 1) * BS, h, z0 + 0.5, x - i * BS, h + BS, z1 - 0.5, wool(c)));
    fill(x - 4 * BS, 0, z0 + 0.5, x - 3 * BS, h, z1 - 0.5, PINK);                 // the pink paper, pulled down...
    fill(11.5, -BS, z0 + 0.5, x - 4 * BS, 0, z1 - 0.5, PINKF);                     // ...and out across the floor (in the floor)
    fill(12.5, 0, -7.5, 13.0, 0.5, -7.0, CRATE); }
  fill(14.0, 0, -1.0, H, 2.5, -0.75, VFLAT); fill(14.0, 0, -0.75, 14.25, 2.5, 0.75, VFLAT);   // V-flats
  fill(13.0, 0, 1.5, 13.25, 2.25, 3.0, VFLAT); fill(13.25, 0, 2.75, 14.25, 2.25, 3.0, VFLAT);
  fill(15.5, 0, 5.5, H, 2.0, 8.0, BOOKS);                                         // the gear shelf
  for (const z of [9.0, 9.75]) fill(15.75, 0, z, H, 3.0, z + BS, YELLOW);        // a ladder
  for (let y = 0.5; y < 3.0; y += 0.5) fill(15.75, y, 9.25, H, y + BS, 9.75, STEEL);
  function roadCase(x0, y0, z0, w, h, d, col) {   // a case: its eight corners are iron blocks
    fill(x0, y0, z0, x0 + w, y0 + h, z0 + d, paint(col));
    for (const x of [x0, x0 + w - BS]) for (const y of [y0, y0 + h - BS]) for (const z of [z0, z0 + d - BS]) cell(x, y, z, DARK); }
  roadCase(14.75, 0, 11.5, 1.0, 0.75, 1.5, '#2a2c31'); roadCase(15.0, 0.75, 11.75, 0.75, 0.5, 1.0, '#3b4a6b');
  roadCase(-15.5, 0, -12.5, 1.25, 0.75, 0.75, '#2a2c31'); roadCase(-14.0, 0, -15.5, 0.75, 0.5, 0.75, '#6b3b4a');
  fill(-15.75, 0, -15.75, -15.0, 0.5, -15.25, YELLOW); fill(14.75, 0, -15.75, 15.75, 0.5, -15.25, YELLOW);   // power boxes
  fill(15.5, 0, -3.5, H, 1.25, -3.0, SPEAK); fill(15.5, 0, 3.75, H, 1.25, 4.25, SPEAK);   // speakers

  /* ---------------- left side: makeup station, clothes rack, lounge ---------------- */
  for (const z0 of [2.0, 4.5]) {
    fill(-H, 0, z0, -15.5, 0.75, z0 + 2.0, COUNTER);
    fill(-H, 1.0, z0 + 0.25, -H + BS, 2.25, z0 + 1.75, MIRROR);                   // the mirror, against the wall
    for (let z = z0; z < z0 + 2.0; z += BS) cell(-H, 2.25, z, Math.round((z - z0) / BS) % 2 ? DARK : BULB);   // bulbs over it
    for (const z of [z0, z0 + 1.75]) for (let y = 1.0; y < 2.25; y += BS) cell(-H, y, z, Math.round((y - 1) / BS) % 2 ? DARK : BULB);   // and down its sides
    cell(-15.75, 0.75, z0 + 0.25, wool('#ff9ec0')); cell(-15.75, 0.75, z0 + 1.5, wool('#9fd8ff'));
    fill(-14.75, 0, z0 + 0.75, -14.25, 0.5, z0 + 1.25, CHROME); fill(-14.75, 0.5, z0 + 0.75, -14.25, 0.75, z0 + 1.25, wool(z0 > 3 ? '#9fd0f0' : '#f7b2c7'));
  }
  { const x = -12.5, z0 = -3.0, z1 = -0.25;   // a clothes rack
    for (const z of [z0, z1 - BS]) { fill(x - BS, 0, z, x + 2 * BS, BS, z + BS, DARK); fill(x, BS, z, x + BS, 2.0, z + BS, CHROME); }
    fill(x, 1.75, z0 + BS, x + BS, 2.0, z1 - BS, CHROME);
    const garm = ['#f7a3bf', '#ffffff', '#8fb3e0', '#ffd36b', '#2c3542', '#a9d8b5', '#c7b3ef', '#ff8a6b', '#f0e6d8'];
    for (let z = z0 + BS, n = 0; z < z1 - BS - 1e-6; z += BS, n++) fill(x, 1.75 - (3 + (n * 7) % 3) * BS, z, x + BS, 1.75, z + BS, wool(garm[n % garm.length])); }
  { // the lounge, front left: a rug (in the floor), a sofa, a low table, a plant, a floor lamp
    fill(-15.25, -BS, 10.25, -12.25, 0, 14.25, RUG);
    fill(-H, 0, 10.75, -15.25, 0.5, 13.75, SOFA); fill(-H, 0.5, 10.75, -15.75, 1.0, 13.75, SOFA);
    fill(-15.75, 0.5, 10.75, -15.25, 0.75, 11.0, SOFA2); fill(-15.75, 0.5, 13.5, -15.25, 0.75, 13.75, SOFA2);
    cell(-15.75, 0.5, 11.75, wool('#ffd36b')); cell(-15.75, 0.5, 12.5, wool('#f7a3bf'));
    for (const [x, z] of [[-14.25, 11.5], [-13.5, 11.5], [-14.25, 12.75], [-13.5, 12.75]]) cell(x, 0, z, WALNUT);
    fill(-14.25, BS, 11.5, -13.25, 0.5, 13.0, PALE);
    fill(-H, 0, 15.5, -15.5, 0.5, H, POT); fill(-H, 0.5, 15.5, -15.5, 0.75, H, SOIL);
    fill(-H, 0.75, 15.25, -15.25, 1.75, H, LEAVES); fill(-H, 1.75, 15.5, -15.5, 2.25, H, LEAVES);
    cell(-13.5, 0, 15.5, DARK); fill(-13.5, BS, 15.5, -13.25, 1.5, 15.75, CHROME); fill(-13.75, 1.5, 15.25, -13.0, 2.0, H, SHADE);
  }

  /* ---------------- the camera crew, in front of her: a cinema camera on a dolly, a monitor cart, director's chairs ---------------- */
  { const x = -2.0, z = 8.0;
    fill(x - BS, 0, z, x + 0.75, BS, z + 0.5, STEEL);                              // the dolly
    fill(x + BS, BS, z, x + 2 * BS, 1.25, z + BS, BLACK);                          // its column
    fill(x, 1.25, z - BS, x + 0.75, 1.75, z + 0.5, BLACK);                         // the camera, looking at her (-z)
    cell(x + BS, 1.5, z - 0.5, LENS); cell(x + BS, 1.25, z - 0.5, BLACK);
    cell(x, 1.75, z + BS, BLACK); cell(x + 0.5, 1.75, z - BS, REC); cell(x + 0.5, 1.5, z + 0.5, SCREEN(PZ)); }
  { const x0 = 3.0, z0 = 9.5;   // the monitor cart
    for (const x of [x0, x0 + 0.75]) for (const z of [z0, z0 + BS]) fill(x, 0, z, x + BS, 1.0, z + BS, CHROME);
    fill(x0, 0.25, z0, x0 + 1.0, 0.5, z0 + 0.5, STEEL); fill(x0, 1.0, z0, x0 + 1.0, 1.25, z0 + 0.5, STEEL);
    fill(x0 + BS, 0.5, z0, x0 + 0.75, 0.75, z0 + 0.5, paint('#e8b04a'));
    fill(x0, 1.25, z0 + BS, x0 + 1.0, 2.0, z0 + 0.5, SCREEN(NZ_)); }
  function chair(x0, z0, col) {   // a director's chair, 3 blocks wide, facing -z: wooden sides, a canvas seat and back
    const seat = wool(col);
    for (const x of [x0, x0 + 0.5]) { fill(x, 0, z0, x + BS, 1.0, z0 + BS, OAK); fill(x, 0, z0 + BS, x + BS, 1.25, z0 + 0.5, OAK); }
    fill(x0 + BS, 0.5, z0, x0 + 0.5, 0.75, z0 + 0.5, seat); fill(x0 + BS, 0.75, z0 + BS, x0 + 0.5, 1.25, z0 + 0.5, seat); }
  chair(5.0, 11.0, '#3d63b8'); chair(6.25, 11.0, '#e25a7a');

  /* ---------------- front wall: the roll-up door with its posts and hazard posts, a side door ---------------- */
  { const z = H - BS, dx0 = -10, dx1 = -4, dh = 5.5;
    fill(dx0, 0, z, dx1, dh, H, SLATS);                                            // the door, one block proud of the wall
    fill(dx0 - BS, 0, z - BS, dx0, dh, H, YELLOW); fill(dx1, 0, z - BS, dx1 + BS, dh, H, YELLOW);   // its posts
    fill(dx0 - 0.5, dh, z - 0.5, dx1 + 0.5, dh + 0.75, H, STEEL);                   // the roller's housing, on the posts
    fill(dx0 + 0.5, 0.75, z - BS, dx0 + 1.25, 1.0, z, BLACK); fill(dx1 - 1.25, 0.75, z - BS, dx1 - 0.5, 1.0, z, BLACK);   // handles
    for (const x of [dx0 - 1.0, dx1 + 0.75]) for (let y = 0; y < 1.0; y += BS) cell(x, y, z - 0.75, Math.round(y / BS) % 2 ? BLACK : YELLOW);   // hazard posts
    fill(dx0 - 0.25, -BS, z - 2.5, dx1 + 0.25, 0, z - 2.25, LINE);               // a yellow line, in the floor
    const ox = 8.0; fill(ox, 0, z, ox + 1.25, 2.25, H, DOOR);                      // the side door and its frame
    fill(ox - BS, 0, z - BS, ox, 2.5, H, FRAME); fill(ox + 1.25, 0, z - BS, ox + 1.5, 2.5, H, FRAME); fill(ox, 2.25, z - BS, ox + 1.25, 2.5, H, FRAME);
    fill(ox, 2.5, z, ox + 1.25, 3.0, H, block('onair', { tex: 'lampW', col: '#e0303c', glow: 0.7 }));   // a red lamp over it
    fill(11.5, 0, z - 0.5, 13.0, 1.0, z, GRILLE); }

  /* ---------------- check: nothing floats (every block reaches the room's shell through blocks it touches) ---------------- */
  let floating = 0; let SOLID = [];   // every block's cell, for the mesher
  { const seen = new Uint8Array(G.length), q = new Int32Array(G.length); let qh = 0, qt = 0;
    for (let j = 0, n = 0; j < NY; j++) for (let k = 0; k < NZ; k++) for (let i = 0; i < NX; i++, n++) { if (!G[n]) continue; SOLID.push(n); if (i === 0 || k === 0 || i === NX - 1 || k === NZ - 1 || j === 0 || j === NY - 1) { seen[n] = 1; q[qt++] = n; } }
    while (qh < qt) { const n = q[qh++], i = n % NX, k = Math.floor(n / NX) % NZ, j = Math.floor(n / (NX * NZ));
      const go = m => { if (G[m] && !seen[m]) { seen[m] = 1; q[qt++] = m; } };
      if (i < NX - 1) go(n + 1); if (i > 0) go(n - 1); if (k < NZ - 1) go(n + NX); if (k > 0) go(n - NX); if (j < NY - 1) go(n + NX * NZ); if (j > 0) go(n - NX * NZ); }
    SOLID = Int32Array.from(SOLID);
    for (let n = 0; n < G.length; n++) if (G[n] && !seen[n] && floating++ < 20) floatAt.push([X0 + (n % NX) * BS, Y0 + Math.floor(n / (NX * NZ)) * BS, Z0 + (Math.floor(n / NX) % NZ) * BS, BT[G[n]].name]); }

  /* ---------------- the mesher: faces between a block and air (or a see-through block), merged into rectangles ---------------- */
  const CUT = new Uint8Array(256), OPQ = new Uint8Array(256); OPQ[255] = 1;
  for (let b = 1; b < BT.length; b++) { CUT[b] = BT[b].cut ? 1 : 0; OPQ[b] = BT[b].cut ? 0 : 1; }
  const DIM = [NX, NY, NZ], ORG = [X0, Y0, Z0], STR = [1, NX * NZ, NX];   // cell index = i + j * NX * NZ + k * NX
  const mk = () => ({ P: [], N: [], T: [], C: [], E: [], A: [], I: [] }), out = { s: mk(), c: mk() };
  for (let f = 0; f < 6; f++) {
    const ax = f >> 1, sg = f & 1 ? -1 : 1, n = [0, 0, 0]; n[ax] = sg;
    // the face's own axes: v up on the walls, u x v = n
    let U, Vv; if (ax === 1) { U = [1, 0, 0]; Vv = sg > 0 ? [0, 0, -1] : [0, 0, 1]; } else { Vv = [0, 1, 0]; U = [Vv[1] * n[2] - Vv[2] * n[1], Vv[2] * n[0] - Vv[0] * n[2], Vv[0] * n[1] - Vv[1] * n[0]]; }
    const ua = U.findIndex(v => v !== 0), us = U[ua], va = Vv.findIndex(v => v !== 0), vs = Vv[va];
    const W = DIM[ua], Hh = DIM[va], SA = STR[ua], SB = STR[va], SN = STR[ax] * sg, mask = new Uint8Array(W * Hh), done = new Uint8Array(W * Hh);
    // a cell's id, or 255 outside the grid (outside counts as solid: no face ever looks out)
    const at = (s, a, b) => (s < 0 || a < 0 || b < 0 || s >= DIM[ax] || a >= W || b >= Hh) ? 255 : G[s * STR[ax] + a * SA + b * SB];
    // the cells that show a face this way, sorted into slices (only blocks are visited, never the air)
    const D = DIM[ax], cnt = new Int32Array(D + 1), ent = new Int32Array(SOLID.length), sl = new Int32Array(SOLID.length), CO = [0, 0, 0]; let ne = 0;
    for (let q = 0; q < SOLID.length; q++) { const p = SOLID[q]; CO[0] = p % NX; CO[2] = ((p / NX) | 0) % NZ; CO[1] = (p / (NX * NZ)) | 0; const s = CO[ax];
      if (s + sg < 0 || s + sg >= D) continue;   // the outermost layer looks out of the grid: nothing to show
      const id = G[p], nb = G[p + SN];
      if (CUT[id] === 1 ? !(nb === 0 || (CUT[nb] === 1 && nb !== id && id < nb)) : OPQ[nb] === 1) continue;   // between two different see-through blocks, only one face
      ent[ne] = (CO[va] * W + CO[ua]) * 256 + id; sl[ne++] = s; cnt[s + 1]++; }   // the face's place in its slice, and its block
    for (let s = 0; s < D; s++) cnt[s + 1] += cnt[s];
    const byS = new Int32Array(ne), fillAt = cnt.slice(0, D); for (let q = 0; q < ne; q++) byS[fillAt[sl[q]]++] = ent[q];   // sorted into slices
    for (let s = 0; s < D; s++) {
      if (cnt[s + 1] === cnt[s]) continue;
      const list = byS.subarray(cnt[s], cnt[s + 1]).sort(), keys = new Int32Array(list.length);
      for (let q = 0; q < list.length; q++) { keys[q] = list[q] >> 8; mask[keys[q]] = list[q] & 255; }
      for (const key of keys) {
        const id = mask[key]; if (done[key]) continue;
        const a = key % W, b = (key - a) / W;
        let w = 1; while (a + w < W && mask[key + w] === id && !done[key + w]) w++;
        let h = 1; grow: while (b + h < Hh) { for (let t = 0; t < w; t++) if (mask[(b + h) * W + a + t] !== id || done[(b + h) * W + a + t]) break grow; h++; }
        for (let y = 0; y < h; y++) for (let t = 0; t < w; t++) done[(b + y) * W + a + t] = 1;
        // which of its four edges are convex block edges (the next block along the face is not solid): those catch the light
        const T = BT[id], soft = [true, true, true, true];   // grid a-min, a-max, b-min, b-max
        if (T.cut) soft.fill(false); else {
          for (let t = 0; t < h && soft[0]; t++) if (OPQ[at(s, a - 1, b + t)]) soft[0] = false;
          for (let t = 0; t < h && soft[1]; t++) if (OPQ[at(s, a + w, b + t)]) soft[1] = false;
          for (let t = 0; t < w && soft[2]; t++) if (OPQ[at(s, a + t, b - 1)]) soft[2] = false;
          for (let t = 0; t < w && soft[3]; t++) if (OPQ[at(s, a + t, b + h)]) soft[3] = false; }
        const plane = ORG[ax] + (s + (sg > 0 ? 1 : 0)) * BS, A0 = ORG[ua] + a * BS, A1 = ORG[ua] + (a + w) * BS, B0 = ORG[va] + b * BS, B1 = ORG[va] + (b + h) * BS;
        const uLo = us > 0 ? A0 : A1, vLo = vs > 0 ? B0 : B1, su = w * BS, sv = h * BS;
        const bits = (us > 0 ? (soft[0] ? 1 : 0) | (soft[1] ? 2 : 0) : (soft[1] ? 1 : 0) | (soft[0] ? 2 : 0)) | (vs > 0 ? (soft[2] ? 4 : 0) | (soft[3] ? 8 : 0) : (soft[3] ? 4 : 0) | (soft[2] ? 8 : 0));
        const o = T.cut ? out.c : out.s, base = o.P.length / 3, col = T.col[f], glow = T.glow[f];
        for (const [eu, ev] of [[0, 0], [su, 0], [su, sv], [0, sv]]) {
          const p = [0, 0, 0]; p[ax] = plane; p[ua] = uLo + us * eu; p[va] = vLo + vs * ev;
          o.P.push(p[0], p[1], p[2]); o.N.push(n[0], n[1], n[2]); o.T.push(U[0], U[1], U[2]); o.C.push(col.r, col.g, col.b);
          o.E.push(eu, ev, su, sv); o.A.push(T.tex[f], BS, bits + 16 * T.spec, glow);
        }
        o.I.push(base, base + 1, base + 2, base, base + 2, base + 3);
      }
      for (const key of keys) { mask[key] = 0; done[key] = 0; }
    }
  }

  /* ---------------- the material: Lambert, the kit's tiles, soft edges and grade ---------------- */
  const sunW = new V(...SUN).normalize();
  const U_ = { uTiles: { value: tiles }, uSun: { value: new V() }, uDir: { value: 0.75 }, uInd: { value: 1.6 }, uBlink: { value: 1 } };
  const g3 = v => v.toFixed(5), k1 = GRADE.con * GRADE.sat * (1 + GRADE.vib), k2 = GRADE.con * GRADE.sat * GRADE.vib * GRADE.sat;
  function material(cut) {
    const m = new THREE.MeshLambertMaterial({ vertexColors: true, side: cut ? THREE.DoubleSide : THREE.FrontSide }); trash.push(m);
    m.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, U_);
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nattribute vec4 aEdge; attribute vec4 aTile; attribute vec3 aTan;\nvarying vec4 vEdge; varying vec4 vTileA; varying vec3 vTanV;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvEdge = aEdge; vTileA = aTile; vTanV = normalize(normalMatrix * aTan);');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', `#include <common>
uniform highp sampler2DArray uTiles; uniform vec3 uSun; uniform float uDir; uniform float uInd; uniform float uBlink;
varying vec4 vEdge; varying vec4 vTileA; varying vec3 vTanV;
vec3 gradeK(vec3 c){   // the kit's colour grade (saturation that spares bright colours, contrast, lift, a warm sun), on display values
  c = pow(max(c, 0.0), vec3(1.0 / 2.2));
  float l = dot(c, vec3(0.299, 0.587, 0.114)), s = max(c.r, max(c.g, c.b)) - min(c.r, min(c.g, c.b));
  c = (c - l) * (${g3(k1)} - ${g3(k2)} * s) + (l * ${g3(GRADE.con)} + ${g3(0.5 - 0.5 * GRADE.con)});
  c = min(pow(clamp(c, 0.0, 1.0), vec3(${g3(GRADE.lift)})) * (1.0 + l * vec3(${g3(GRADE.warm)}, ${g3(GRADE.warm * 0.4)}, ${g3(-GRADE.warm * 0.6)})), 1.0);
  return pow(c, vec3(2.2)); }`)
        .replace('#include <map_fragment>', `{ vec4 tx = texture(uTiles, vec3(vEdge.xy / vTileA.y, vTileA.x)); ${cut ? 'if (tx.a < 0.5) discard;' : ''} diffuseColor.rgb *= tx.rgb; }`)
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * (vTileA.w < 0.0 ? -vTileA.w * uBlink : vTileA.w);')
        .replace('#include <opaque_fragment>', `{
  int fl = int(vTileA.z + 0.5); vec3 Nn = normal, T = normalize(vTanV - Nn * dot(vTanV, Nn)), B = cross(Nn, T);
  vec2 e = vEdge.xy, sz = vEdge.zw, w = min(vec2(${g3(SHINE.width)}), sz * 0.3);
  vec4 t = clamp(1.0 - vec4(e.x, sz.x - e.x, e.y, sz.y - e.y) / w.xxyy, 0.0, 1.0) * vec4(float(fl & 1), float((fl >> 1) & 1), float((fl >> 2) & 1), float((fl >> 3) & 1));
  t *= t;
  vec3 nb = normalize(Nn + (T * (t.y - t.x) + B * (t.w - t.z)) * ${g3(SHINE.bend)});
  vec3 L = normalize(uSun), Vv = normalize(vViewPosition);
  float rim = max(max(t.x, t.y), max(t.z, t.w));
  float lift = max(max(dot(nb, L), 0.0) - max(dot(Nn, L), 0.0), 0.0) * ${g3(SHINE.edgeLight)} + rim * ${g3(SHINE.sheen)};
  float spec = pow(max(dot(nb, normalize(L + Vv)), 0.0), ${g3(SHINE.shininess)}) * ${g3(SHINE.spec)} * float(fl >> 4);
  vec3 lit = reflectedLight.directDiffuse * uDir + reflectedLight.indirectDiffuse * uInd;
  outgoingLight = gradeK(lit * (1.0 + lift) + spec * vec3(1.0, 0.97, 0.9)) + totalEmissiveRadiance;
}
#include <opaque_fragment>`);
    };
    m.customProgramCacheKey = () => 'grug-studio-blocks-' + (cut ? 'cut' : 'solid');
    return m;
  }
  function meshOf(o, cut, name) {
    if (!o.I.length) return;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(o.P, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(o.N, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(o.C, 3)); geo.setAttribute('aTan', new THREE.Float32BufferAttribute(o.T, 3));
    geo.setAttribute('aEdge', new THREE.Float32BufferAttribute(o.E, 4)); geo.setAttribute('aTile', new THREE.Float32BufferAttribute(o.A, 4));
    geo.setIndex(o.P.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(o.I, 1) : new THREE.Uint16BufferAttribute(o.I, 1));
    geo.computeBoundingSphere(); trash.push(geo);
    const mesh = new THREE.Mesh(geo, material(cut)); mesh.receiveShadow = true; mesh.castShadow = false; mesh.name = name;
    mesh.onBeforeRender = (r, s, cam) => { U_.uSun.value.copy(sunW).transformDirection(cam.matrixWorldInverse); };
    group.add(mesh);
  }
  meshOf(out.s, false, 'studio'); meshOf(out.c, true, 'studio-glass');
  group.userData.check = { floating, floatAt, clearHits, clearAt, blocks: SOLID.length, kinds: BT.length - 1, layers: LAYERS.length };

  /* ---------------- two rim lights: warm from behind left, cool from behind right ---------------- */
  const warm = new THREE.PointLight('#ffb48a', 9, 14, 1.6); warm.position.set(-3.2, 2.8, -3.4); group.add(warm);
  const cool = new THREE.PointLight('#a9b8ff', 9, 14, 1.6); cool.position.set(3.3, 2.8, -3.5); group.add(cool);

  /* ---------------- the sky outside the windows ---------------- */
  const sky = new THREE.TextureLoader().load(new URL('./studio/sky-day.webp', import.meta.url).href);
  sky.mapping = THREE.EquirectangularReflectionMapping; sky.colorSpace = THREE.SRGBColorSpace; trash.push(sky);

  return {
    group, background: sky, fog: null,
    light: { sun: { color: '#fff6ea', intensity: 2.0, dir: SUN.slice() }, hemi: { sky: '#ffffff', ground: '#b9a99a', intensity: 1.55 }, shadow: 2.2 },
    play: { r: PLAY_R },
    update(dt, t) { U_.uBlink.value = (t % 1.2) < 0.7 ? 1 : 0; },
    dispose() { for (const x of trash) x.dispose && x.dispose(); group.clear(); },
  };
}
