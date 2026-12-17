"""What each piece is called when someone looks for it: its group in the editor, and every word that should find it."""
import re,sys,os
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+'/tool')
from themes import ABOUT,WORDS
from blocks import B
# words in a piece's name -> words people type
SAY={'tree':'tree plant nature wood','oak':'tree','pine':'tree evergreen christmas','spruce':'tree pine evergreen christmas','palm':'tree beach tropical','blossom':'tree flower pink cherry','birch':'tree','bamboo':'plant tree grass','bushes':'bush plant hedge shrub','hedges':'bush plant hedge shrub','fern':'plant leaf','flower':'flowers plant garden','bed':'','crop':'farm plant vegetables','veg':'vegetables farm plant garden','planter':'tree plant pot','cactus':'plant desert','mushroom':'mushroom toadstool fungus plant','toadstool':'mushroom','coral':'coral sea plant reef','reed':'plant water','log':'wood tree log','pumpkin':'pumpkin halloween','pumpkins':'pumpkin halloween','jungle':'',
 'rocks':'rock stone boulder','boulders':'rock stone boulder','boulder':'rock ball hazard','rubble':'rock stone ruins','scrap':'rock metal junk','crystal':'crystal gem spike','crystals':'crystal gem spike','shard':'crystal gem','amethyst':'crystal gem','geode':'crystal gem rock','spikes':'spike crystal','prism':'crystal gem','gem':'gem crystal','basalt':'rock stone column',
 'lamp':'light lamp post lantern street','lantern':'light lamp','torch':'light lamp fire','mast':'light lamp pole','brazier':'fire light','campfire':'fire light camp','ember':'fire','lava':'lava fire hot','fire':'fire hot','glow':'light','star':'star light',
 'wall':'wall barrier','corner':'corner wall','fence':'fence wall barrier','barrier':'fence wall barrier','gate':'gate door entrance wall','door':'door entrance','post':'post pillar','broken':'ruins old','outer':'big tall border edge','standing':'','arch':'arch gate','window':'window glass',
 'bench':'bench seat chair','sofa':'seat chair couch','throne':'throne chair seat king royal','table':'table desk','desk':'desk table','bed_':'bed','piano':'piano music','organ':'music','harp':'music','well':'well water','fountain':'fountain water','pond':'water pond fish','cart':'cart wagon','wagon':'cart wagon','boat':'boat ship','rowing':'boat','cannon':'cannon weapon pirate','mast_':'ship','barrels':'barrel crate','containers':'crate box container','crates':'crate box','supply':'crate box','cargo':'crate box','statue':'statue king hero','idol':'statue','totem':'statue','knight':'statue armor','pillar':'pillar column','column':'pillar column','columns':'pillar column','obelisk':'pillar column egypt','cage':'cage prison jail','jail':'cage prison','forge':'fire furnace','fireplace':'fire','kitchen':'oven food','bookshelves':'books library','library':'books','coffin':'coffin vampire halloween','grave':'grave tomb halloween','tombs':'grave tomb halloween','scarecrow':'scarecrow halloween','balloon':'balloon air','solar':'panel power','satellite':'dish antenna','console':'computer screen','reactor':'power','machine':'machine metal','pipes':'pipe metal','tank':'tank metal','conveyor':'belt machine','stack':'chimney','hay':'hay straw','lollipop':'sweets candy','candy':'sweets candy','cupcake':'cake sweets food','cake':'cake food sweets','gumball':'sweets machine','gumdrops':'sweets candy','candyfloss':'tree sweets pink','mint':'tree sweets','snowman':'snowman snow christmas','ice':'ice cold','frozen':'ice cold','snow':'snow cold','cloud':'cloud sky','shrine':'temple','altar':'altar temple','pyramid':'pyramid egypt','chopping':'wood stump','rock':'rock stone','dead':'dead bare spooky','burnt':'dead bare',
 'floor':'floor tile ground','ground':'ground floor','detail':'flowers grass','path':'path road street walkway','pool':'pool','bridge':'bridge walkway','step':'step stairs block jump','low':'','high':'tall','worn':'old patchy','tiled':'tiles pattern','inlay':'pattern tiles','border':'edge trim',
 'spike':'spike hazard','hazard':'hazard danger','fireball':'fire hazard','saw':'saw blade hazard','orb':'ball hazard','stomper':'crusher hazard','crusher':'crusher press hazard','pusher':'wall hazard push','mace':'ball hazard swing','axe':'axe blade swing hazard','roller':'spike roll hazard','sweeper':'spin bar hazard','jet':'fire flame hazard','platform':'platform moving jump lift','start':'start spawn begin','checkpoint':'flag checkpoint save','finish':'finish end win flag arch'}
GROUPS=('Trees and plants','Rocks and crystals','Lights','Walls and gates','Landmarks','Scenery','Props','Furniture','Floors and paths','Water and lava','Obbies')
WORLD={}
for w,q in WORDS.items(): WORLD.setdefault(q['like'],[]).append(w) if set(q)<={'like'} else None
def describe(b,t,kind):
    """None for pieces the editor makes use of by itself"""
    n=b.name[len(t)+1:]; k=getattr(b,'kind',None); used={v[0] for v in b.c.values()}; leaf=any(m.endswith('leaves') for m in used); plant=any('cross' in B[m] and m!='fire' for m in used); words=set(re.sub(r'[_\d]+',' ',n).lower().split())
    if getattr(b,'turn',0) or re.search(r'_Large',n) or (kind=='Rooms' and k=='room') or n.startswith(('Pool_Wall','Pool_Corner')): return None
    flat=kind in('Ground',) or k=='floor' or (kind=='Pools' and k in('pool','step')); y=0 if flat or kind=='Scenery' or n.startswith('Outer_') else 3; extra=''
    if t=='Props': g='Obbies'; extra='obby obstacle'+(' hazard danger trap' if k in('hazard','spikes') else ' marker')
    elif kind=='Pools': g='Water and lava' if n=='Pool' else 'Obbies'; extra='obby obstacle '+('lava' if 'lava' in used else 'slime' if 'slime_block' in used else 'plasma' if 'plasma' in used else 'water' if 'water' in used else '')
    elif flat: g='Floors and paths'
    elif kind in('Walls','Standing') or n=='Door_Post' or words&{'fence','barrier','wall','hedges'}: g='Obbies' if words&{'step'} else 'Walls and gates'; extra='obby' if 'step' in words else 'wall'
    elif kind=='Scenery': g='Landmarks' if b.tier=='Landmark' else 'Scenery'; extra='scenery background hill '+('landmark building big' if b.tier=='Landmark' else dict(Low='small',Mid='medium',High='tall mountain').get(b.tier,''))+(' tree forest' if leaf else '')+(' building house window' if any('glass' in m for m in used) else '')+(' fancy' if 'gold_block' in used else '')
    elif words&{'tree','trees','pine','spruce','palm','blossom','bamboo','bushes','flower','mushroom','planter','cactus','coral','reed','fern','crop','veg','lollipop','log'}: g='Trees and plants'
    elif words&{'rocks','boulders','rubble','scrap','crystal','crystals','spikes','shard','amethyst','prism','geode','gem','basalt'}: g='Rocks and crystals'
    elif words&{'lamp','lantern','torch','mast','brazier','campfire','star'}: g='Lights'
    elif getattr(b,'outdoors',False): g='Props'; extra='outdoor'
    else: g='Furniture'; extra='indoor furniture room'
    tags=words|set(extra.split())|({'light'} if any(B[m]['emis'] for m in used if m!='fire') and g!='Floors and paths' else set())|({'tree'} if leaf and g=='Trees and plants' else set())
    for w in list(words): tags|=set(SAY.get(w,'').split())
    if t!='Props': tags|={t.lower()}
    if flat: tags-={'wall','tall'}
    tags-={'and','with','low','mid','high','border'}|({'border'} if not flat else set()); w,d=getattr(b,'w',5),getattr(b,'d',5)
    return dict(g=GROUPS.index(g),t=' '.join(sorted(tags)),y=y,**({'f':1} if flat else {}))
def themes(): return {t:dict(about=a,words=' '.join(sorted(WORLD.get(t,[])))) for t,a in ABOUT.items()}
if __name__=='__main__':
    import kit; from themes import Theme; from collections import Counter; c=Counter()
    for t in ('House','Space','Crystal'):
        for kd in kit.KINDS:
            for b in Theme(t).get(kd):
                q=describe(b,t,kd)
                if q: c[GROUPS[q['g']]]+=1; print(b.name,'|',GROUPS[q['g']],'|',q['t'][:110]) if t!='Space' else 0
    print(c)
