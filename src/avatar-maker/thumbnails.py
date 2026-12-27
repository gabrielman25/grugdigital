"""Cache small previews of the original named PS1 templates after bake.py, using the creator's own preview renderer.
This is never used for character materials or file export. Procedural designs are still painted locally as you scroll.
"""
import base64,functools,http.server,threading,time,os,shutil
from playwright.sync_api import sync_playwright
from bake import ROOT,ENG,Files
def run():
    with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Files,directory=ROOT)) as server,sync_playwright() as p:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM') or shutil.which('chromium'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
        pg=b.new_page()
        pg.on('pageerror',lambda e:print(e,flush=True))
        pg.goto('http://127.0.0.1:%d/qa.html'%server.server_port)
        names=pg.evaluate("""async()=>{
            window.studioApi=await import('/avatar-maker/creator/studio.mjs');
            window.stageApi=await import('/avatar-maker/creator/stage.mjs');
            await studioApi.loaded;
            window.cell=192;window.columns=12;
            window.rows=Math.ceil(studioApi.catalog.length/columns);
            window.tiles={};
            for(const name of ['set','shirt','pants'])tiles[name]=studioApi.canvas(cell*columns,cell*rows);
            return studioApi.catalog.map(d=>d.id);
        }""")
        for i,name in enumerate(names):
            start=time.monotonic()
            pg.evaluate("""async i=>{
                const source=studioApi.catalog[i];
                const pair=await studioApi.classicPair(source);
                for(const [kind,c] of Object.entries(tiles)){
                    const img=new Image();
                    img.src=stageApi.front(pair,kind);
                    await img.decode();
                    const x=c.getContext('2d');
                    x.imageSmoothingQuality='high';
                    x.drawImage(img,(i%columns)*cell,Math.floor(i/columns)*cell,cell,cell);
                }
            }""",i)
            print(i+1,len(names),name,round(time.monotonic()-start,2),flush=True)
        for key in ('shirt','pants','set'):
            raw=base64.b64decode(pg.evaluate("k=>tiles[k].toDataURL('image/webp',.95).split(',')[1]",key))
            assert raw[8:12]==b'WEBP'
            (ENG/('classic-'+key+'.webp')).write_bytes(raw)
            print(key,len(raw),flush=True)
        b.close();server.shutdown()
if __name__=='__main__':run()
