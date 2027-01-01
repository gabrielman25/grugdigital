"""The hoard's render, cut for the page, the home page's card and the menu: python3 src/jam/pics.py wide.png tall.png"""
import sys
from PIL import Image
D='asmongold-game-jam/pics/'
w=Image.open(sys.argv[1]).convert('RGB'); t=Image.open(sys.argv[2]).convert('RGB')
w.save(D+'hoard.webp',quality=84,method=6)
t.save(D+'hoard-tall.webp',quality=82,method=6)
W,H=w.size; h=round(W*.3); y=round(H*.30); w.crop((0,y,W,y+h)).resize((1840,552),Image.LANCZOS).save(D+'banner.webp',quality=82,method=6)
w.crop((W-round(H*.62/.6),round(H*.24),W,round(H*.24)+round(H*.62))).resize((1050,630),Image.LANCZOS).save(D+'banner-phone.webp',quality=80,method=6)
t.crop((60,560,1020,1322)).resize((400,318),Image.LANCZOS).save(D+'menu.webp',quality=82,method=6)
