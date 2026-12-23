# python3 looks3d.py <folder with list.json> [more folders]: Roxy's extra pictures for the 3D garments -> roxy/3d/looks/*.webp + looks.json
import json,sys,os,re
from PIL import Image
OUT='/home/user/grugdigital/character/brenda/roxy/3d/'
os.makedirs(OUT+'looks',exist_ok=True)
G=json.load(open(OUT+'garments.json'))['garments']
order={'plain':0,'fade':1,'faded':1,'two-tone':1,'color block':1,'two halves':1,'contrast sleeves':1}
L=[]
for d in sys.argv[1:]:
    for k in json.load(open(os.path.join(d,'list.json')))['looks']:
        g=k['garment']
        if g not in G: print('no garment',g); continue
        i=f"{g}-{k['number']}"; Image.open(os.path.join(d,k['file'])).convert('RGB').resize((512,512),Image.LANCZOS).save(OUT+f'looks/{i}.webp',quality=82,method=6)
        busy=bool(re.search('check|plaid|hound|gingham|argyle|tartan',k['pattern']))
        L.append(dict(id=i,g=g,name=k['name'],line=k['line'],color=k['main'],o=order.get(k['pattern'],2)+(2 if busy else 0),n=k['number']))
L.sort(key=lambda k:(k['o'],k['n'])); 
for k in L: k.pop('o'); k.pop('n')
json.dump(L,open(OUT+'looks.json','w'),separators=(',',':')); print(len(L),sum(os.path.getsize(OUT+'looks/'+f) for f in os.listdir(OUT+'looks'))//1024,'KB')
