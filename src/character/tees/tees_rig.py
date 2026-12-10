"""Graphic tee prints: ten 100x100-unit shape specs, made to read at 16 px (Minecraft HD chest), 8 px (classic
Minecraft chest) and 48 px (the Roblox classic shirt front). Prints the list as JSON."""
import json

def circ(part, fill, cx, cy, r, **k): return dict(type='circle', part=part, fill=fill, cx=cx, cy=cy, r=r, **k)
def ell(part, fill, cx, cy, rx, ry, rot=0, **k): return dict(type='ellipse', part=part, fill=fill, cx=cx, cy=cy, rx=rx, ry=ry, rot=rot, **k)
def rect(part, fill, x, y, w, h, r=0, **k): return dict(type='rect', part=part, fill=fill, x=x, y=y, w=w, h=h, r=r, **k)
def poly(part, fill, pts, **k): return dict(type='poly', part=part, fill=fill, points=pts, **k)
def line(part, fill, pts, w, **k): return dict(type='line', part=part, fill=fill, points=pts, w=w, **k)

TEES = [
  dict(id='tee-dino', name='Dino Tee', tee='#efe3c4', desc='sand t-shirt with a green pixel dinosaur on the chest',
       colors=dict(g='#5cc94a', b='#c9f08c'),
       shapes=[poly('body', 'g', [[8, 70], [30, 52], [36, 70]]),
               ell('body', 'g', 44, 62, 22, 17),
               rect('body', 'g', 48, 30, 20, 32),
               rect('body', 'g', 44, 8, 48, 32, 10),
               rect('body', 'g', 32, 70, 12, 22, 2), rect('body', 'g', 52, 70, 12, 22, 2),
               ell('belly', 'b', 50, 64, 11, 10, detail=True),
               line('arm', 'g', [[66, 52], [76, 58]], 8),
               circ('eye', 'g', 76, 20, 4, feature=True, px=[3, 3])]),
  dict(id='tee-bolt', name='Bolt Tee', tee='#23305e', desc='navy t-shirt with a yellow pixel lightning bolt on the chest',
       colors=dict(y='#ffd23f'),
       shapes=[poly('bolt', 'y', [[54, 5], [84, 5], [54, 42], [80, 42], [24, 95], [38, 58], [12, 58]])]),
  dict(id='tee-heart', name='Heart Tee', tee='#f2f1ec', desc='white t-shirt with a red pixel heart on the chest',
       colors=dict(r='#ff4f6d'),
       shapes=[circ('heart', 'r', 32, 36, 21), circ('heart', 'r', 68, 36, 21), poly('heart', 'r', [[12, 42], [88, 42], [50, 88]])]),
  dict(id='tee-pizza', name='Pizza Tee', tee='#2aa198', desc='teal t-shirt with a pixel pizza slice on the chest',
       colors=dict(c='#ffc93c', p='#e2433a', k='#d88a3e'),
       shapes=[poly('cheese', 'c', [[16, 20], [84, 20], [50, 94]]),
               circ('pep', 'p', 38, 38, 8, detail=True), circ('pep', 'p', 62, 40, 7, detail=True), circ('pep', 'p', 50, 64, 7, detail=True),
               rect('crust', 'k', 10, 8, 80, 18, 8)]),
  dict(id='tee-rocket', name='Rocket Tee', tee='#3b6fd8', desc='royal blue t-shirt with a pixel rocket on the chest',
       colors=dict(w='#f2f2f2', r='#e8413c', b='#49b6ff', f='#ffa133'),
       shapes=[poly('flame', 'f', [[38, 70], [62, 70], [50, 97]]),
               poly('finL', 'r', [[38, 46], [14, 84], [40, 76]]), poly('finR', 'r', [[62, 46], [86, 84], [60, 76]]),
               ell('body', 'w', 50, 44, 19, 37),
               rect('nose', 'r', 20, 4, 60, 22, detail=True),
               circ('win', 'b', 50, 42, 8, detail=True)]),
  dict(id='tee-ghost', name='Ghost Tee', tee='#6b3fa0', desc='purple t-shirt with a pixel ghost on the chest',
       colors=dict(w='#f4f1ff'),
       shapes=[circ('ghost', 'w', 50, 40, 32),
               poly('ghost', 'w', [[18, 40], [82, 40], [82, 92], [71, 80], [61, 92], [50, 80], [39, 92], [29, 80], [18, 92]]),
               ell('eye', 'w', 37, 44, 5.5, 8, feature=True, px=[4.5, 6]), ell('eye', 'w', 63, 44, 5.5, 8, feature=True, px=[4.5, 6])]),
  dict(id='tee-cat', name='Cat Tee', tee='#9be3c8', desc='mint t-shirt with an orange pixel cat face on the chest',
       colors=dict(o='#ff9a3c', n='#ff7aa8'),
       shapes=[poly('head', 'o', [[14, 50], [18, 8], [46, 30]]), poly('head', 'o', [[86, 50], [82, 8], [54, 30]]),
               ell('head', 'o', 50, 58, 38, 32),
               ell('eye', 'o', 34, 54, 4.5, 6, feature=True, px=[3, 4.5]), ell('eye', 'o', 66, 54, 4.5, 6, feature=True, px=[3, 4.5]),
               poly('nose', 'n', [[44, 66], [56, 66], [50, 73]], feature=True, color='n')]),
  dict(id='tee-planet', name='Planet Tee', tee='#1b1b22', desc='black t-shirt with a purple ringed pixel planet on the chest',
       colors=dict(p='#8b6cf0', r='#ffd36b', s='#ffffff'),
       shapes=[circ('planet', 'p', 50, 50, 30),
               line('ring', 'r', [[6, 58], [94, 44]], 18),
               circ('star', 's', 14, 16, 4, feature=True, color='s', minSize=16), circ('star', 's', 86, 86, 4, feature=True, color='s', minSize=16)]),
  dict(id='tee-cactus', name='Cactus Tee', tee='#8fd0f5', desc='sky blue t-shirt with a potted pixel cactus on the chest',
       colors=dict(g='#3fae5a', t='#d9693f', k='#ff7aa8'),
       shapes=[rect('cactus', 'g', 38, 14, 24, 62, 12),
               line('cactus', 'g', [[40, 54], [22, 54], [22, 32]], 13), line('cactus', 'g', [[60, 46], [78, 46], [78, 26]], 13),
               rect('pot', 't', 26, 70, 48, 24, 3), rect('pot', 't', 20, 66, 60, 11, 3),
               circ('flower', 'k', 54, 14, 8)]),
  dict(id='tee-crown', name='Crown Tee', tee='#d6333f', desc='red t-shirt with a gold pixel crown on the chest',
       colors=dict(y='#ffc83a', b='#3a7bff', r='#ff4f6d'),
       shapes=[poly('crown', 'y', [[12, 82], [12, 30], [32, 52], [50, 20], [68, 52], [88, 30], [88, 82]]),
               circ('crown', 'y', 12, 26, 7), circ('crown', 'y', 50, 16, 7), circ('crown', 'y', 88, 26, 7),
               circ('gem', 'b', 30, 70, 6, detail=True), circ('gem', 'r', 50, 70, 7, detail=True), circ('gem', 'b', 70, 70, 6, detail=True)]),
]

# hand-placed 8 x 8 prints for the classic Minecraft chest: at 8 pixels the outline would eat half the print, so these
# are flat silhouettes in the print's own colours ('D' = the print's outline colour, '.' = the tee)
P8 = {'tee-dino': ['....ggg.', '....gDgg', '....gggg', 'g..gggg.', '.ggggg..', '..gbgg..', '..g..g..', '..g..g..'],
 'tee-bolt': ['.....yy.', '....yy..', '...yy...', '..yyyyy.', '....yy..', '...yy...', '..yy....', '.y......'],
 'tee-heart': ['........', '.rr..rr.', 'rrrrrrrr', 'rrrrrrrr', '.rrrrrr.', '..rrrr..', '...rr...', '........'],
 'tee-pizza': ['kkkkkkkk', '.cpcccc.', '.cccpcc.', '..cccc..', '..cpcc..', '...cc...', '...cc...', '........'],
 'tee-rocket': ['...rr...', '..rrrr..', '..wwww..', '..wbbw..', '..wwww..', '.rwwwwr.', '.r.ff.r.', '...ff...'],
 'tee-ghost': ['..wwww..', '.wwwwww.', '.wDwwDw.', '.wDwwDw.', '.wwwwww.', '.wwwwww.', '.wwwwww.', '.w.ww.w.'],
 'tee-cat': ['.o....o.', '.oo..oo.', 'oooooooo', 'ooDooDoo', 'oooooooo', 'ooonnooo', '.oooooo.', '........'],
 'tee-planet': ['s.......', '...ppp.r', '..pppprr', '.ppprrp.', '.prrppp.', 'rrpppp..', 'r..ppp..', '.......s'],
 'tee-cactus': ['...gk...', '.g.gg...', '.gggg.g.', '...gggg.', '...gg...', '.tttttt.', '..tttt..', '..tttt..'],
 'tee-crown': ['........', 'y..yy..y', 'yy.yy.yy', 'yyyyyyyy', 'yyyyyyyy', 'ybyrryby', 'yyyyyyyy', '........']}
for t in TEES: t['px8'] = P8[t['id']]

if __name__ == '__main__':
    print(json.dumps(TEES))
