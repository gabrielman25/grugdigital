"""Cache the first real PS1 outfits for instant offline startup. Run after prepare.py.
Only generated textures go into the public tree. The generator stays available for every later look."""
import json,os,shutil,base64,functools,pathlib,http.server,threading,time,sys
from playwright.sync_api import sync_playwright
HERE=pathlib.Path(__file__).resolve().parent
ROOT=HERE.parents[1]
ENG=ROOT/'avatar-maker/engines'
OUT=ROOT/'avatar-maker/starter'
FIRST=['grug-works-in-my-cave','kimi-velour-set','kimi-sky-rush','kimi-letterman','kimi-track-star','kimi-star-vest','kimi-cargo-pop','kimi-respawn','kimi-center-court','kimi-argyle',
        'street-mix-1','grug-bomber','street-mix-6','grug-icon-tiles','street-mix-7','street-mix-5','mil-medic','med-knight','mil-infantry','med-archer','grug-keyboard','street-mix-8','grug-layers','street-mix-12','grug-deploy-on-friday','grug-full-stack']
class Files(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
    def do_GET(self):
        if self.path=='/qa.html':
            self.send_response(200);self.send_header('Content-type','text/html');self.end_headers();self.wfile.write(b'<!doctype html><title>Grug outfit cache</title>');return
        super().do_GET()
def main(only):
    OUT.mkdir(exist_ok=True)
    with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Files,directory=ROOT)) as s,sync_playwright() as p:
        threading.Thread(target=s.serve_forever,daemon=True).start()
        browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM') or shutil.which('chromium'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
        pg=browser.new_page()
        pg.on('pageerror',lambda err:print(err,flush=True))
        pg.goto('http://127.0.0.1:%s/qa.html'%s.server_port)
        styles=pg.evaluate("""async()=>{const path='/avatar-maker/engines/',{classic}=await import(path+'classic.mjs'),
          json=name=>fetch(path+name+'.json').then(r=>r.json());
          window.sew=classic(await json('collections'),await json('kimi'));
          const catalog=await json('styles');
          for(const s of catalog){
            const source=sew.collections.filter(e=>e.line===s.line).flatMap(e=>e.outfits).find(e=>e.name===s.name&&e.seed===s.seed);
            if(source)Object.assign(s,source);
          }
          const {expandKimilandCatalog}=await import('/src/avatar-maker/generator/kimiland-variants.mjs');
          return expandKimilandCatalog(catalog);
        }""")
        styles={d['id']:d for d in styles}
        assert len(styles)>85
        (ENG/'catalog.json').write_text(json.dumps(list(styles.values()),ensure_ascii=False,separators=(',',':'))+'\n')
        (OUT/'first.json').write_text(json.dumps(FIRST,separators=(',',':'))+'\n')
        for name in (only or FIRST):
            files=[OUT/(name+'-'+s+'.png') for s in ('shirt','pants')]
            if all(x.is_file() for x in files) and not only:continue
            start=time.monotonic()
            src=styles[name]
            out=pg.evaluate("""async d=>{const r=await sew.sew(d);return r.png().map(a=>{
              let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s)
            })}""",src)
            for f,b in zip(files,out):
                body=base64.b64decode(b)
                assert body[:8]==b'\x89PNG\r\n\x1a\n' and int.from_bytes(body[16:20],'big')==585 and int.from_bytes(body[20:24],'big')==559
                f.write_bytes(body)
            print(name,round(time.monotonic()-start,2),'s',sum(f.stat().st_size for f in files),'bytes',flush=True)
        browser.close();s.shutdown()
if __name__=='__main__':main(sys.argv[1:])
