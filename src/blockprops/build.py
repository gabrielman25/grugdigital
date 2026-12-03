"""Builds /blocky-props/ (python3 src/blockprops/build.py):

  props.json   every prop (props.py), in the pets' format (the page reads it as D.pets)
  index.html   the Blocky Pets previewer (src/blockpets/page/index.src.html, with Blockwear's outline renderer), with its
               words changed for props, the clips named use and idle, and one-way turns (hrx / hry / hrz) added
  export.js    the pets' exporters (src/blockpets/build.py), unchanged
"""
import os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.normpath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(ROOT, 'src', 'blockpets'))
import props
import importlib.util
_spec = importlib.util.spec_from_file_location('petbuild', os.path.join(ROOT, 'src', 'blockpets', 'build.py'))
petbuild = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(petbuild)   # renderer(), exporters()

N = len(props.PROPS)
WORDS = {
    'Blocky Pets: animated pets for a blocky 8x8 head · Grug Digital': 'Blocky Props: medieval fantasy level props · Grug Digital',
    'Twenty animated blocky pets built like Blockbench models, one texel per pixel, for a blocky 8x8-head avatar. Recolour them and download each as Blockbench, OBJ, glTF or FBX with walk and idle animations.':
        f'{N} animated medieval fantasy level props built like Blockbench models, one texel per pixel, sized for a blocky 8x8-head avatar. Recolour them and download each as Blockbench, OBJ, glTF or FBX with use and idle animations.',
    'aria-label="Your pet"': 'aria-label="Your prop"',
    '<h1>Blocky Pets<span>Animated pets for a blocky 8x8 head</span></h1>': '<h1>Blocky Props<span>Medieval fantasy level props</span></h1>',
    'aria-label="Your pet in 3D.': 'aria-label="Your prop in 3D.',
    'aria-label="About Blocky Pets"': 'aria-label="About Blocky Props"',
    '<b id="dlName">Pet</b><span>With your colours, walk and idle</span>': '<b id="dlName">Prop</b><span>With your colours and both animations</span>',
    'data-tab="pets">Pets</button>': 'data-tab="pets">Props</button>',
    "$('#dlName').textContent = cur ? cur.name : 'Pet';": "$('#dlName').textContent = cur ? cur.name : 'Prop';",
    "aria-label', 'Pet parts'": "aria-label', 'Prop parts'",
    "toast('Pet saved')": "toast('Prop saved')",
    "\"Couldn't save the pet\"": "\"Couldn't save the prop\"",
    "\"Couldn't load the pets\"": "\"Couldn't load the props\"",
    "fetch('pets.json')": "fetch('props.json')",
    "const KEY = 'grug.blockypets.v1';": "const KEY = 'grug.blockyprops.v1';",
    "pet: 'pug'": "pet: 'treasure_chest'",
    'Blocky Pets needs JavaScript.': 'Blocky Props needs JavaScript.',
    "/* Blocky Pets: the pet pack's previewer": "/* Blocky Props: the props previewer, from Blocky Pets' page",
    'the pet on the left': 'the prop on the left',
    # one-way turns: hrx / hry / hrz are amp * |sin|, like hop for a rise
    "return c[1] === 'hop' ? c[2] * Math.abs(Math.sin(Math.PI * x)) : c[2] * Math.sin(2 * Math.PI * x);":
        "return c[1][0] === 'h' ? c[2] * Math.abs(Math.sin(Math.PI * x)) : c[2] * Math.sin(2 * Math.PI * x);",
    "if (c[1] === 'ty' || c[1] === 'hop') o.ty += v; else o.r['xyz'.indexOf(c[1][1])] += v; }":
        "if (c[1] === 'ty' || c[1] === 'hop') o.ty += v; else o.r['xyz'.indexOf(c[1].slice(-1))] += v; }",
    "euler: [...kinds].some(k => k[0] === 'r')": "euler: [...kinds].some(k => /r[xyz]$/.test(k))",
}
ABOUT = f'''<h2 id="aboutT">Blocky Props</h2>
  <p>{N} medieval fantasy level props built like Blockbench models: cubes and flat planes on the pixel grid, one texel per pixel, so nothing blurs or flickers. They're sized for a blocky avatar with an 8 × 8 head (16 pixels = 1 block = 1 m).</p>
  <h3>Use and idle</h3>
  <p>Every prop has two animations: use (the chest opens, the bucket drops, the fire flares) and idle (the flame flickers, the banner sways). Switch at the top; drag to turn the prop, scroll or pinch to zoom, double-tap to reset.</p>
  <h3>Colours and downloads</h3>
  <p>Recolour any prop in Colours, then download it as a Blockbench model (.bbmodel), OBJ, glTF (.glb) or FBX. The glTF, FBX and Blockbench files carry both animations; OBJ is the prop standing still.</p>'''


def main():
    props.main()
    page = open(os.path.join(ROOT, 'src', 'blockpets', 'page', 'index.src.html')).read().replace('/*RENDERER*/', petbuild.renderer())
    for a, b in WORDS.items():
        assert a in page, a[:70]
        page = page.replace(a, b)
    page = re.sub(r'<h2 id="aboutT">Blocky Pets</h2>.*?(?=\n  <p class="fine">)', ABOUT, page, count=1, flags=re.S)
    page = page.replace('walk', 'use').replace('Walk', 'Use')                # the clip: use (and wWalk -> wUse)
    page = page.replace('Built by src/blockpets/build.py from src/blockpets/page/ (pets.json from src/blockpets/pets.py).',
                        'Built by src/blockprops/build.py from src/blockpets/page/ (props.json from src/blockprops/props.py).')
    seen = re.sub(r'/\*.*?\*/', '', page.split('<script>')[0], flags=re.S)            # the words people see
    assert 'pug' not in page and 'Pets' not in seen and ' pet' not in seen, 'pet words left'
    open(os.path.join(props.OUT, 'index.html'), 'w').write(page)
    open(os.path.join(props.OUT, 'export.js'), 'w').write(petbuild.exporters())
    print('wrote blocky-props/index.html and export.js')


if __name__ == '__main__':
    main()
