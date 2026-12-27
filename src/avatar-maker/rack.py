"""Bake small ready-to-wear previews from the Grug painter. Export always uses the original settings."""
from bake import Files, ROOT, OUT, os, shutil, base64, functools, http, threading, time, json, sys, sync_playwright
def main():
    path=OUT/'rack';path.mkdir(parents=True,exist_ok=True)
    with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Files,directory=ROOT)) as s,sync_playwright() as p:
        threading.Thread(target=s.serve_forever,daemon=True).start()
        browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM') or shutil.which('chromium'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
        pg=browser.new_page()
        pg.on('pageerror',lambda err:print(err,flush=True))
        pg.goto('http://127.0.0.1:%s/qa.html'%s.server_port)
        jobs=pg.evaluate("""async()=>{
          window.S=await import('/avatar-maker/creator/studio.mjs');await S.loaded;
          window.list={};
          S.pieces.forEach((p,i)=>list[i]=S.resolvePiece(p));
          const O=await import('/avatar-maker/creator/options.mjs');
          for(const id of O.previewSet){
            const pair=O.match(O.preset(id));
            for(const item of [pair.top,pair.bottom])list[item.ready]=item;
          }
          return Object.keys(list).sort((a,b)=>(list[a].i||0)-(list[b].i||0))
        }""")
        results={}
        for key in jobs:
            # Reuse the earlier nine quick-look names for the primary layer.
            old=['kimi-velour-set-bottom','kimi-sky-rush-top','kimi-letterman-top',
                 'kimi-cargo-pop-bottom','kimi-argyle-bottom','kimi-star-vest-top',
                 'kimi-track-star-bottom','kimi-center-court-bottom','kimi-respawn-top']
            name=(key.rsplit('-',1)[0] if key in old else key)+'.webp';f=path/name
            if not f.exists() or key in sys.argv[1:] or ('--sets' in sys.argv and key.startswith('kimi-')):
                start=time.monotonic()
                pic=pg.evaluate("""async key=>{
                  const p=await S.piece(list[key],key.startsWith('kimi-')?768:384);
                  const c=await S.imageOf(p.tex.color);
                  return c.toDataURL('image/webp',.94).split(',')[1]
                }""",key)
                b=base64.b64decode(pic)
                assert b[:4]==b'RIFF' and b[8:12]==b'WEBP'
                f.write_bytes(b)
                print(key,len(b),round(time.monotonic()-start,2),flush=True)
            results[key]=name
        (path/'index.json').write_text(json.dumps(results,separators=(',',':'))+'\n')
        browser.close();s.shutdown()
if __name__=='__main__':main()
