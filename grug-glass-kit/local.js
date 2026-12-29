/* A single, browser-local draft book. Photo changes and the matching draft are written atomically. */
(function(global) {
  'use strict';
  const C=global.GlassCore;
  function openDB(){
    return new Promise((resolve,reject)=>{
      const req=indexedDB.open('grug-glass-kit',1);
      req.onupgradeneeded=()=>{
        const db=req.result;
        db.createObjectStore('book');
        db.createObjectStore('photos');
      };
      req.onblocked=()=>reject(Error('Other tab'));
      req.onerror=()=>reject(req.error);
      req.onsuccess=()=>resolve(req.result);
    });
  }
  function read(db,store,key){
    return new Promise((resolve,reject)=>{
      const req=db.transaction(store).objectStore(store).get(key);
      req.onsuccess=()=>resolve(req.result);
      req.onerror=()=>reject(req.error);
    });
  }
  async function start(notify){
    let db, book, version=0, writing=false, dirty=false, blocked='';
    const changes=new Map();
    try{
      db=await openDB();
      db.onversionchange=()=>{db.close();db=null;blocked='Storage changed. Reload to resume saving.';notify('warning',blocked);};
      book=await read(db,'book','v1');
      if(book && (book.version!==1||!book.jobs?.find(j=>j.id===book.active)))throw Error('Unknown book');
      version=book?.rev || 0;
    }catch(_){
      db?.close();db=null;book=null;
      blocked='Storage unavailable. Your work is temporary. Download a copy before leaving.';
    }
    if(!book)book=C.init();
    notify(blocked?'warning':'saved',blocked);
    async function write(){
      if(!db || blocked){notify('warning',blocked);return;}
      if(writing || !dirty)return;
      writing=true;dirty=false;notify('saving');
      const snap={...C.copy(book),rev:version+1}, batch=new Map(changes);
      try{
        await new Promise((resolve,reject)=>{
          const tx=db.transaction(['book','photos'],'readwrite');
          tx.oncomplete=resolve;
          tx.onabort=()=>reject(tx.error);
          const books=tx.objectStore('book'), photos=tx.objectStore('photos');
          const req=books.get('v1');
          req.onsuccess=()=>{
            if((req.result?.rev||0)!==version){
              blocked='Another tab saved a newer draft. Download your work here, then reload to see it.';
              tx.abort();return;
            }
            books.put(snap,'v1');
            for(const [key,blob] of batch)blob===null?photos.delete(key):photos.put(blob,key);
          };
        });
        version=snap.rev;book.rev=version;
        for(const [key,v]of batch)if(changes.get(key)===v)changes.delete(key);
        if(!dirty)notify('saved');
      }catch(_){
        notify('warning',blocked||'Couldn’t save on this device. Free up storage or download your work before leaving.');
      }finally{writing=false;if(dirty)write();}
    }
    return {
      book,
      save(){dirty=true;write();},
      put(id,blob){changes.set(id,blob);},
      remove(id){if(id!=='sample')changes.set(id,null);},
      async blob(id){
        const photo=changes.has(id)?changes.get(id):db&&await read(db,'photos',id);
        if(!photo)throw Error('Photo unavailable in this browser.');
        return photo;
      }
    };
  }
  function source(src){
    return new Promise((resolve,reject)=>{
      const im=new Image();
      im.onload=()=>resolve(im);
      im.onerror=()=>reject(Error('Cannot read this photo. Try a JPEG, PNG or WebP.'));
      im.src=src;
    });
  }
  async function imageFor(store,photo){
    if(photo.id==='sample')return source('./example.jpg');
    const url=URL.createObjectURL(await store.blob(photo.id));
    try{return await source(url);}finally{URL.revokeObjectURL(url);}
  }
  const encode=(canvas,type='image/jpeg',quality=.91)=>new Promise((resolve,reject)=>{
    canvas.toBlob(b=>b?resolve(b):reject(Error('Image is too large for this browser. Try a smaller photo.')),type,quality);
  });
  function checkSize(w,h){
    if(!w||!h||w*h>52000000||Math.max(w,h)>18000)throw Error('Choose a photo up to 52 megapixels and 18,000 pixels per side.');
  }
  // Reject SVG, PDFs and mislabeled arbitrary files. Read dimensions before decompression.
  async function inspect(f){
    if(!f.size||f.size>25*1024**2)throw Error('Choose a photo up to 25 MB.');
    const d=new DataView(await f.slice(0,1024*1024).arrayBuffer());
    const ascii=(p,len)=>String.fromCharCode(...new Uint8Array(d.buffer,p,len));
    if(d.byteLength>=30){
      if(d.getUint32(0)===0x89504e47 && d.getUint32(4)===0x0d0a1a0a){
        checkSize(d.getUint32(16),d.getUint32(20));return 'image/png';
      }
      if(ascii(0,4)==='RIFF'&&ascii(8,4)==='WEBP'){
        const t=ascii(12,4);
        if(t==='VP8X')checkSize(1+(d.getUint32(23,true)>>>8),1+(d.getUint32(26,true)>>>8));
        else if(t==='VP8 ')checkSize(d.getUint16(26,true)&16383,d.getUint16(28,true)&16383);
        else if(t==='VP8L')checkSize((d.getUint32(21,true)&16383)+1,((d.getUint32(21,true)>>>14)&16383)+1);
        else throw Error('Unsupported WebP file. Try JPEG or PNG.');
        return 'image/webp';
      }
      if(d.getUint16(0)===0xffd8){
        let i=2;
        while(i+8<d.byteLength && d.getUint8(i++)===255){
          while(i+8<d.byteLength&&d.getUint8(i)===255)i++;
          const marker=d.getUint8(i++),len=d.getUint16(i);
          if([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(marker)){
            checkSize(d.getUint16(i+5),d.getUint16(i+3));return 'image/jpeg';
          }
          if(len<2)break;
          i+=len;
        }
      }
    }
    throw Error('Choose a JPEG, PNG or WebP photo.');
  }
  async function prepare(f,n){
    const mime=await inspect(f);
    const url=URL.createObjectURL(f.slice(0,f.size,mime));
    try{
      const src=await source(url), iw=src.naturalWidth, ih=src.naturalHeight;
      checkSize(iw,ih);
      const ratio=Math.min(1,2048/Math.max(iw,ih));
      const w=Math.max(1,Math.round(iw*ratio)),h=Math.max(1,Math.round(ih*ratio));
      if(Math.min(w,h)<24)throw Error('Choose a larger window photo.');
      const cv=document.createElement('canvas');cv.width=w;cv.height=h;
      const g=cv.getContext('2d');
      g.fillStyle='#fff';g.fillRect(0,0,w,h);g.imageSmoothingQuality='high';
      g.drawImage(src,0,0,w,h);
      const blob=await encode(cv);
      cv.width=1;cv.height=1;
      return {photo:{id:C.id(),name:'Photo '+n,notes:'',w,h,marks:[]},blob};
    }finally{URL.revokeObjectURL(url);}
  }
  function marked(src,p,offset=0){
    const c=document.createElement('canvas');
    const factor=Math.min(2,Math.max(1,1200/Math.max(p.w,p.h)));
    const w=c.width=Math.round(p.w*factor), h=c.height=Math.round(p.h*factor);
    const g=c.getContext('2d');
    g.drawImage(src,0,0,w,h);
    const r=Math.max(8,Math.min(w,h)*.032);
    g.textAlign='center';g.textBaseline='middle';
    p.marks.forEach((m,i)=>{
      const x=r*1.25+Math.max(0,Math.min(w-2.5*r,m.x*w-1.25*r));
      const y=r*1.25+Math.max(0,Math.min(h-2.5*r,m.y*h-1.25*r));
      g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.lineWidth=r*.23;
      g.strokeStyle='#fff';g.stroke();g.fillStyle=m.side==='excluded'?'#172433':'#a6e4ff';g.fill();
      g.lineWidth=r*.11;g.strokeStyle='#182633';g.stroke();
      g.fillStyle=m.side==='excluded'?'#fff':'#142331';g.font='800 '+(r*(offset+i>=99 ? .78 : 1.04))+'px "Schibsted Grotesk",Arial';
      g.fillText(String(offset+i+1),x,y+.5,r*1.76);
    });
    return c;
  }
  global.GlassLocal=Object.freeze({start,imageFor,encode,prepare,marked});
})(globalThis);
