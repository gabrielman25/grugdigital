#!/usr/bin/env python3
"""Renders every animation clip of the pack, each on a different character, then builds the animated WebPs the page
shows (and a still of each, for reduced motion) plus the dancing lineup. Run from src/packs/render/ with the repo
served on port 8765 and the models fetched (README.md); then: python3 ../characters.py --images out
The clip lengths are read from the first model. One-shot clips (no _Loop) hold their last frame for half a second."""
import glob, json, os, struct, subprocess
from PIL import Image
b = open('models/01-ben.glb', 'rb').read(); n0 = struct.unpack('<I', b[12:16])[0]; G = json.loads(b[20:20 + n0])
L = {a['name']: max(G['accessors'][s['input']]['max'][0] for s in a['samplers']) for a in G['animations']}

order = ['Idle_Loop','Idle_Talking_Loop','Interact','Walk_Loop','Walk_Formal_Loop','Jog_Fwd_Loop','Sprint_Loop','Crouch_Idle_Loop','Crouch_Fwd_Loop',
         'Jump','Jump_Start','Jump_Loop','Jump_Land','Roll','Swim_Fwd_Loop','Sitting_Idle_Loop','Sitting_Talking_Loop','Driving_Loop',
         'Dance_Loop','PickUp_Table','Push_Loop','Punch_Jab','Punch_Cross','Sword_Attack','Spell_Simple_Shoot','Hit_Chest','Death01']
chars = ['01-ben','02-cass','03-tilly','04-sam','05-kai','06-cleo','07-zed','08-tess','09-yara','10-elio']
cast = {}
for k, c in enumerate(order):
    ch = chars[k % 10]; cast[c] = ch
    n = max(8, min(48, round(L[c] * 12)))
    ts = ','.join(str(round(L[c] * i / n, 4)) for i in range(n))
    out = f'out/anim/{c}'
    if os.path.exists(out + '/f000.png'): continue
    lift = '&oy=2.2' if c == 'Swim_Fwd_Loop' else ''   # the swimmer sits low: lift him into the frame
    subprocess.run(['node', 'frames.mjs', f'layout=single&ids={ch}&bg=ffffff&clip={c}&t=0&stagger=0&yaw=-25&frames={ts}' + lift, out, '600', '600'], check=True)
    print(c, ch, n)
json.dump(cast, open('out/anim_cast.json', 'w'), indent=1)   # copy into characters.json as anim_cast

os.makedirs('out/webp', exist_ok=True)
for d in sorted(glob.glob('out/anim/*')):
    c = os.path.basename(d); fs = sorted(glob.glob(d + '/f*.png'))
    fr = [Image.open(f).convert('RGB').crop((40, 40, 560, 560)).resize((320, 320), Image.LANCZOS) for f in fs]
    dur = [max(20, round(L[c] * 1000 / len(fs)))] * len(fs)
    if not c.endswith('_Loop'): dur[-1] += 500
    fr[0].save(f'out/webp/{c}.webp', save_all=True, append_images=fr[1:], duration=dur, loop=0, quality=80, method=6)
    fr[len(fr) // 2].save(f'out/webp/{c}-still.webp', quality=82, method=6)
ts = ','.join(str(round(i / 16, 4)) for i in range(16))
subprocess.run(['node', 'frames.mjs', f'layout=lineup&bg=ffffff&d=46&clip=Dance_Loop&t=0&stagger=0.13&frames={ts}', 'out/herodance', '1600', '900'], check=True)
hf = [Image.open(f).convert('RGB').crop((0, 225, 1600, 705)).resize((1200, 360), Image.LANCZOS) for f in sorted(glob.glob('out/herodance/f*.png'))]
hf[0].save('out/webp/lineup-dance.webp', save_all=True, append_images=hf[1:], duration=round(1000 / len(hf)), loop=0, quality=80, method=6)
