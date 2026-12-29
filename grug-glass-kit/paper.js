/* Local estimate and scope sheets. One layout drives both the browser preview and the PDF. */
(function(global){
  'use strict';
  const C=global.GlassCore,L=global.GlassLocal;
  const ink='#172433', muted='#40586b', line='#d7e4eb', sky='#ace4ff', tint='#e7f7ff', white='#ffffff';
  const W=612,H=792,left=40,right=W-left,width=right-left,bottom=727;
  const ctx=document.createElement('canvas').getContext('2d');
  function font(size,bold){return (bold?'bold ':'')+size+'px Arial, sans-serif';}
  function textWidth(str,size,bold){
    ctx.font=font(size,bold);
    return ctx.measureText(str).width;
  }
  function wrap(text,w,size,bold){
    const lines=[];
    for(const block of String(text).split('\n')){
      let row='';
      for(const part of block.split(/\s+/).filter(Boolean)){
        const test=(row?row+' ':'')+part;
        if(textWidth(test,size,bold)<=w){row=test;continue;}
        if(row)lines.push(row);
        row='';
        for(const char of part){
          if(row&&textWidth(row+char,size,bold)>w){lines.push(row);row='';}
          row+=char;
        }
      }
      lines.push(row);
    }
    return lines;
  }
  function description(job,m){
    const c=job.cats.find(c=>c.id===m.cat);
    return [c?.name||'Pane',C.MARK_OPTIONS[m.side],m.screen?'Screen':'',m.track?'Track':''].filter(Boolean).join(' · ');
  }
  async function compose(job,price,store){
    const q=C.quote(job);
    if(price&&!q.ready)throw Error('Complete the rates before preparing an estimate.');
    const pages=[];
    let items=[],y=0;
    const title=price?'Estimate':'Scope of work', date=job.date||C.today();
    const id=job.reference?'#'+job.reference:'';
    const fmt=v=>C.money(v,job.currency);
    const sample=!job.photos.length&&job.example.marks.length>0;
    const rule=y=>rect(left,y,width,.8,line);
    function rect(x,y,w,h,fill){items.push({kind:'rect',x,y,w,h,fill});}
    function txt(s,x,y,size=11,bold=false,fill=ink,align='start',max=520,bg=white){
      const str=String(s).replace(/[\u0000-\u001f\u007f]/g,' ');
      if(!str)return;
      const w=textWidth(str,size,bold);
      const scale=w>max?max/w:1;
      items.push({kind:'text',s:str,x,y,size,bold,fill,bg,align,scale,w:w*scale});
    }
    function page(){
      pages.push(items=[]);
      rect(left,34,29,5,sky);
      txt(title,left,68,27,true);
      txt(date,right,51,11,true,ink,'end',164);
      txt(id,right,68,11,false,muted,'end',190);
      y=85;
      if(pages.length>1){
        txt(C.name(job),left,91,12,true,muted,'start',width);
        y=105;
      }
    }
    function need(h){if(y+h>bottom){page();return true;}return false;}
    function paragraph(s,{size=11,bold=false,fill=ink,x=left,w=width,lineHeight=16}={}){
      for(const r of wrap(s,w,size,bold)){
        need(lineHeight);txt(r,x,y+size,size,bold,fill,'start',w);y+=lineHeight;
      }
    }
    function head(s){
      need(48);y+=9;txt(s,left,y+12,13,true);y+=25;
    }
    page();
    if(job.business){paragraph(job.business,{size:15,bold:true,lineHeight:20});}
    if(job.contact)paragraph(job.contact,{fill:muted});
    if(job.contact||job.business)y+=8;
    rule(y);y+=12;
    if(job.name)paragraph(job.name,{size:16,bold:true,lineHeight:22});
    if(job.customer)paragraph(job.customer,{size:12,bold:true,lineHeight:18});
    if(job.address)paragraph(job.address,{fill:muted});
    if(sample)paragraph('Includes practice marks on the example photo.',{bold:true,fill:muted});
    const t=C.tally(C.photos(job));
    if(t.total){paragraph(C.summary(t),{bold:true});paragraph(C.work(t),{fill:muted});}
    y+=8;
    const qtyX=price?349:right-10;
    function header(){
      rect(left,y,width,25,tint);
      txt('Work',left+10,y+16,10,true,ink,'start',135,tint);
      txt('Quantity',qtyX,y+16,10,true,ink,'end',110,tint);
      if(price){
        txt('Rate',450,y+16,10,true,ink,'end',90,tint);
        txt('Amount ('+job.currency+')',right-10,y+16,10,true,ink,'end',112,tint);
      }
      y+=25;
    }
    if(q.lines.length){need(60);header();}
    for(const l of q.lines){
      const lines=wrap(l.label,price?194:361,11,false),h=lines.length*14+14;
      if(need(h))header();
      lines.forEach((s,i)=>txt(s,left+10,y+18+14*i,11,false,ink,'start',price?194:361));
      txt(C.quantity(l),qtyX,y+18,10,false,ink,'end',price?98:137);
      if(price){
        txt(fmt(C.cents(l.rate)),450,y+18,10,false,ink,'end',91);
        txt(fmt(l.amount),right-10,y+18,10,true,ink,'end',103);
      }
      y+=h;rule(y);
    }
    if(price){
      need(q.adjustment?103:84);
      y+=9;
      function totalRow(label,value){
        txt(label,413,y+13,10,false,muted,'end',318);txt(fmt(value),right-10,y+13,11,false,ink,'end',140);y+=19;
      }
      totalRow('Subtotal',q.subtotal);
      if(q.adjustment)totalRow('Minimum charge adjustment',q.adjustment);
      y+=6;
      rect(left,y,width,36,sky);txt('Estimated total',left+10,y+23,14,true,ink,'start',220,sky);
      txt(fmt(q.total)+' '+job.currency,right-10,y+23,15,true,ink,'end',236,sky);
      y+=48;
    }
    if(job.notes){head('Notes');paragraph(job.notes);}
    if(job.measures.length && (!price||job.includePhotos)){
      head('Measurements');
      for(const m of job.measures){
        const r=C.measure(m), label=C.measureTitle(m)+(m.label&&m.service!=='other'?' · '+m.label:'');
        need(39);paragraph(label,{bold:true});
        paragraph(C.formula(m)+' = '+C.display(C.round2(r.value)/100)+' '+r.unit,{fill:muted});y+=5;
      }
      const totals=C.totals(job), u=job.pad.unit;
      const parts=[];
      if(totals.area)parts.push(C.display(C.round2(totals.area)/100)+' '+u+'²');
      if(totals.length)parts.push(C.display(C.round2(totals.length)/100)+' '+u);
      paragraph('Combined total · '+parts.join(' and '),{bold:true});
    }
    if(!price||job.includePhotos){
      for(const p of C.counted(job)){
        const src=await L.imageFor(store,p);
        const offset=C.offset(job,p);
        const marked=L.marked(src,p,offset);
        const blob=await L.encode(marked,'image/jpeg',.9);
        const factor=Math.min(width/marked.width,365/marked.height);
        const w=marked.width*factor,h=marked.height*factor;
        page();head(p.name);
        const section=C.tally([p]);
        paragraph(C.summary(section),{bold:true});paragraph(C.work(section),{fill:muted});y+=6;
        items.push({kind:'photo',x:left+(width-w)/2,y,w,h,blob,iw:marked.width,ih:marked.height});
        marked.width=1;marked.height=1;y+=h+12;
        if(p.notes){paragraph(p.notes,{fill:muted});y+=6;}
        const groups=new Map();
        p.marks.forEach((m,i)=>{
          const label=description(job,m);
          if(!groups.has(label))groups.set(label,[]);
          groups.get(label).push(offset+i+1);
        });
        for(const [label,indices] of groups){
          need(34);paragraph(label,{bold:true});
          paragraph((indices.length===1?'Mark ':'Marks ')+indices.join(', '),{fill:muted});y+=4;
        }
      }
    }
    pages.forEach((p,i)=>{
      items=p;rule(741);
      txt(job.business||'Grug Glass Kit',left,760,10,true,muted,'start',323);
      txt(title+'  /  '+(i+1)+' of '+pages.length,right,760,10,false,muted,'end',170);
    });
    return {pages,title};
  }
  function preview(doc,container){
    const urls=[];
    function element(tag,attrs){
      const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
      for(const [key,v]of Object.entries(attrs))el.setAttribute(key,String(v));
      return el;
    }
    container.replaceChildren();
    doc.pages.forEach((page,i)=>{
      const svg=element('svg',{viewBox:'0 0 '+W+' '+H,class:'sheet',role:'group','aria-label':doc.title+', page '+(i+1)});
      for(const it of page){
        let el;
        if(it.kind==='text'){
          el=element('text',{x:it.x,y:it.y,'font-family':'Arial, sans-serif','font-size':it.size,'font-weight':it.bold?'bold':'normal',fill:it.fill,'text-anchor':it.align});
          if(it.scale<1){el.setAttribute('textLength',it.w);el.setAttribute('lengthAdjust','spacingAndGlyphs');}
          el.textContent=it.s;
        }else if(it.kind==='rect')el=element('rect',{x:it.x,y:it.y,width:it.w,height:it.h,fill:it.fill});
        else{
          const url=URL.createObjectURL(it.blob);urls.push(url);
          el=element('image',{x:it.x,y:it.y,width:it.w,height:it.h,href:url,'aria-label':'Numbered window photo'});
        }
        svg.append(el);
      }
      container.append(svg);
    });
    return ()=>{urls.forEach(url=>URL.revokeObjectURL(url));container.replaceChildren();};
  }

  const encoder=new TextEncoder();
  const bytes=s=>typeof s==='string'?encoder.encode(s):s;
  const num=n=>String(+n.toFixed(4));
  const rgb=color=>color.match(/[\da-f]{2}/gi).map(n=>num(parseInt(n,16)/255)).join(' ')+' rg';
  const extras={'€':128,'‘':145,'’':146,'“':147,'”':148,'•':149,'–':150,'—':151,'…':133,'™':153,'Œ':140,'œ':156,'Ÿ':159};
  function encoded(s){
    let out='';
    for(const ch of s){
      const c=ch.codePointAt(0);
      const n=(c>=32&&c<=126)||(c>=160&&c<=255)?c:extras[ch];
      if(n===undefined)return null;
      out+=n.toString(16).padStart(2,'0');
    }
    return out;
  }
  // Preserve names outside the standard PDF fonts' Latin character set as high-resolution runs.
  async function unicodeRun(t){
    const c=document.createElement('canvas');
    c.width=Math.ceil((t.w+2)*4);c.height=Math.ceil(t.size*1.5*4);
    const g=c.getContext('2d');
    g.fillStyle=t.bg;g.fillRect(0,0,c.width,c.height);
    g.scale(4,4);g.fillStyle=t.fill;g.font=font(t.size,t.bold);
    g.fillText(t.s,1,t.size,t.w);
    return {x:t.x-(t.align==='end'?t.w:0)-1,y:t.y-t.size,w:c.width/4,h:c.height/4,
      iw:c.width,ih:c.height,blob:await L.encode(c,'image/jpeg',.96)};
  }
  async function pdf(doc){
    const objects=[null,null,null];
    function object(...parts){return objects.push(parts)-1;}
    const normal=object('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
    const bold=object('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
    const refs=[];
    for(const page of doc.pages){
      let commands='',images=[];
      for(const t of page){
        if(t.kind==='rect'){
          commands+=rgb(t.fill)+' '+[t.x,H-t.y-t.h,t.w,t.h].map(num).join(' ')+' re f\n';
          continue;
        }
        const str=t.kind==='text'?encoded(t.s):null;
        if(str!==null){
          const x=t.x-(t.align==='end'?t.w:0);
          commands+=rgb(t.fill)+' BT /'+(t.bold?'B':'R')+' '+num(t.size)+' Tf '+num(100*t.scale)+' Tz '+
            num(x)+' '+num(H-t.y)+' Td <'+str+'> Tj ET\n';
          continue;
        }
        const img=t.kind==='photo'?t:await unicodeRun(t);
        const buf=new Uint8Array(await img.blob.arrayBuffer());
        const id=object('<< /Type /XObject /Subtype /Image /Width '+img.iw+' /Height '+img.ih+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+buf.length+' >>\nstream\n',buf,'\nendstream');
        const label='/Im'+id;images.push(label+' '+id+' 0 R');
        commands+='q '+[img.w,0,0,img.h,img.x,H-img.y-img.h].map(num).join(' ')+' cm '+label+' Do Q\n';
      }
      const stream=bytes(commands);
      const content=object('<< /Length '+stream.byteLength+' >>\nstream\n',stream,'endstream');
      refs.push(object('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources << /Font << /R '+normal+
        ' 0 R /B '+bold+' 0 R >> /XObject << '+images.join(' ')+' >> >> /Contents '+content+' 0 R >>')+' 0 R');
    }
    objects[1]=['<< /Type /Catalog /Pages 2 0 R >>'];
    objects[2]=['<< /Type /Pages /Count '+refs.length+' /Kids ['+refs.join(' ')+'] >>'];
    const chunks=[],offsets=[];let size=0;
    function add(piece){const part=bytes(piece);chunks.push(part);size+=part.length;}
    add('%PDF-1.4\n%âãÏÓ\n');
    for(let i=1;i<objects.length;i++){
      offsets.push(size);add(i+' 0 obj\n');objects[i].forEach(add);add('\nendobj\n');
    }
    const start=size;
    add('xref\n0 '+objects.length+'\n0000000000 65535 f \n');
    offsets.forEach(x=>add(String(x).padStart(10,'0')+' 00000 n \n'));
    add('trailer\n<< /Size '+objects.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n');
    return new Blob(chunks,{type:'application/pdf'});
  }
  global.GlassPaper=Object.freeze({description,compose,preview,pdf});
})(globalThis);
