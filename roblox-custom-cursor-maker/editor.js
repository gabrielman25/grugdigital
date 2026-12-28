
(function(){
'use strict';
// project.js
const SIZES=[16,24,32,48,64], STATES=['Idle','Hover','Press'], MAX_FRAMES=24;
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const int=(n,a,b)=>Math.round(clamp(n,a,b));
const $=id=>document.getElementById(id);
const all=(s,scope=document)=>Array.from(scope.querySelectorAll(s));

const make=(tag,cls,text)=>{
    const el=document.createElement(tag);
    if(cls)el.className=cls;
    if(text!=null)el.textContent=text;
    return el;
};
const hex=(num,n=8)=>num.toString(16).toUpperCase().padStart(n,'0');
const parseColor=s=>Number.parseInt(s.replace('#',''),16);
const rgba=(r,g,b,a=255)=>a?((r<<24)|(g<<16)|(b<<8)|a)>>>0:0;
const colorCSS=word=>'#'+hex(word);
const frame=(pixels,hold=1)=>({pixels,hold});
const blank=n=>frame(new Uint32Array(n*n));
const state=(frames,fps=6)=>({fps,frames});
const cloneFrame=f=>frame(f.pixels.slice(),f.hold);
const cloneState=s=>state(s.frames.map(cloneFrame),s.fps);
const newProject=(n=32)=>({n,scale:1,x:0,y:0,states:[state([blank(n)]),null,null]});
const track=(p,i)=>p.states[i]||p.states[0];
const duration=s=>s.frames.reduce((sum,f)=>sum+f.hold,0)/s.fps;
function indexAt(s,seconds){
    let at=Math.floor(Math.max(0,seconds)*s.fps+1e-8)%s.frames.reduce((sum,f)=>sum+f.hold,0);
    for(let i=0;i<s.frames.length;i++){at-=s.frames[i].hold;if(at<0)return i;}
    return 0;
}
function resizeProject(p,n){
    const old=p.n,coord=v=>clamp(Math.floor((v+0.5)*n/old),0,n-1);
    return {...p,n,x:coord(p.x),y:coord(p.y),states:p.states.map(s=>s&&state(
        s.frames.map(f=>{
            const pixels=new Uint32Array(n*n);
            for(let y=0;y<n;y++)for(let x=0;x<n;x++){
                const i=Math.floor((x+0.5)*old/n),j=Math.floor((y+0.5)*old/n);
                pixels[y*n+x]=f.pixels[j*old+i];
            }
            return frame(pixels,f.hold);
        }),s.fps))};
}
// Only visible RGBA pixels, timing and cursor settings are saved. No source image or input name.
function projectJSON(p){
    return JSON.stringify({
        format:'grug-cursor',version:1,size:p.n,pixelSize:p.scale,hotspot:[p.x,p.y],
        states:Object.fromEntries(STATES.map((key,i)=>{
            const s=p.states[i];
            return [key,s?{fps:s.fps,frames:s.frames.map(f=>({
                hold:f.hold,rgba:Array.from({length:p.n},(_,y)=>Array.from(f.pixels.subarray(y*p.n,(y+1)*p.n),v=>hex(v)).join(''))
            }))}:'Idle'];
        }))
    },null,2);
}
function readProject(data){
    const fail=()=>{throw new Error('Open a valid cursor project saved by this editor (.json).');};
    let a;
    try{a=JSON.parse(data);}catch{fail();}
    if(!a||a.format!=='grug-cursor'||a.version!==1||!SIZES.includes(a.size)||!a.states||!Array.isArray(a.hotspot)||a.hotspot.length!==2)fail();
    const number=(v,lo,hi)=>{if(!Number.isInteger(v)||v<lo||v>hi)fail();return v;};
    const n=a.size;
    const states=STATES.map((key,i)=>{
        const s=a.states[key];if(i&&s==='Idle')return null;
        if(!s||!Array.isArray(s.frames)||!s.frames.length||s.frames.length>MAX_FRAMES)fail();
        return state(s.frames.map(f=>{
            if(!f||!Array.isArray(f.rgba)||f.rgba.length!==n)fail();
            const pixels=new Uint32Array(n*n);
            f.rgba.forEach((line,y)=>{
                if(typeof line!=='string'||line.length!==8*n||!/^[\da-f]+$/i.test(line))fail();
                for(let x=0;x<n;x++){
                    const v=parseColor(line.substr(8*x,8));pixels[y*n+x]=(v&255)?v:0;
                }
            });
            return frame(pixels,number(f.hold,1,12));
        }),number(s.fps,1,24));
    });
    return {n,scale:number(a.pixelSize,1,4),x:number(a.hotspot[0],0,n-1),y:number(a.hotspot[1],0,n-1),states};
}
function measureProject(p){
    const union=new Uint8Array(p.n*p.n);
    let peak=0,maxRate=0,count=0,empty=null,total=0;
    p.states.forEach((s,i)=>{
        if(!s)return;
        count+=s.frames.length;let changes=0;
        s.frames.forEach(({pixels},j)=>{
            const prior=s.frames[(j+s.frames.length-1)%s.frames.length].pixels;
            let used=0;
            for(let k=0;k<pixels.length;k++){
                if(pixels[k]){union[k]=1;used++;}
                if(prior[k]!==pixels[k])changes++;
            }
            if(!used&&!empty)empty={i,j};
            peak=Math.max(peak,used);
        });
        maxRate=Math.max(maxRate,Math.ceil(changes/duration(s)));
    });
    for(const u of union)total+=u;
    return {total,peak,maxRate,count,empty};
}
function paintCanvas(canvas,pixels,n){
    if(canvas.width!==n||canvas.height!==n){canvas.width=n;canvas.height=n;}
    const context=canvas.getContext('2d'),im=context.createImageData(n,n);
    for(let i=0;i<pixels.length;i++){
        const k=i*4,v=pixels[i];im.data[k]=v>>>24;im.data[k+1]=(v>>>16)&255;
        im.data[k+2]=(v>>>8)&255;im.data[k+3]=v&255;
    }
    context.putImageData(im,0,0);
}
function drawLine(x,y,tx,ty,fn){
    const dx=Math.abs(tx-x),sx=x<tx?1:-1,dy=-Math.abs(ty-y),sy=y<ty?1:-1;
    let err=dx+dy;
    while(true){
        fn(x,y);if(x===tx&&y===ty)return;
        const e=2*err;
        if(e>=dy){err+=dy;x+=sx;}
        if(e<=dx){err+=dx;y+=sy;}
    }
}
function flood(pixels,n,x,y,color){
    const at=x+y*n,was=pixels[at];
    if(was===color)return false;
    const stack=[at];pixels[at]=color;
    function enqueue(i){if(pixels[i]===was){pixels[i]=color;stack.push(i);}}
    while(stack.length){
        const i=stack.pop();
        if(i%n)enqueue(i-1);
        if(i%n<n-1)enqueue(i+1);
        if(i>=n)enqueue(i-n);
        if(i<pixels.length-n)enqueue(i+n);
    }
    return true;
}
function mapPixels(pixels,n,mode){
    const out=new Uint32Array(n*n);
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
        const idx=mode==='mirror'?y*n+n-x-1:mode==='flip'?(n-y-1)*n+x:x*n+n-y-1;
        out[idx]=pixels[y*n+x];
    }
    return out;
}


const PALETTES=[
    ['1F1A17','5F5B55','B6B3AE','FFFFFF','FF8FC2','EF5023','FFC833','9BE338','2C7D46','4FD8C4','8AA8FF','2F4BE0','6C00FF','B48CFF','E0669E','A43F70'],
    ['171328','3D3150','917B9F','FFF1E8','F68CAE','C74672','F69D65','FFDA86','73D6A3','3DA59B','83DDF1','4775CD','6A47AA','C691EC','F3C4DA','FFF9F5']
];
// Kenney, Cursor Pixel Pack 1.0 (CC0 1.0). Source: https://opengameart.org/content/cursor-pixel-pack
// Every nonempty 16 x 16 tile, packed in row-major order straight from the supplied tilemap_packed.png.
// Atlas positions count from zero, 20 cells across. Click points are local grid coordinates.
// Each byte is four 2-bit RGBA palette indices, most significant first. No resampling or external requests.
// PNG SHA-256 561dbab68618763267fd53b3dde0485439adc3022e846ce9ef3720e56bf660fb
const CURSOR_CELLS = [
    [168,"Classic","Pointers","lime",1,0,"arrow default mouse normal cursor pointer diagonal states hover press","FUAAAFVQAABaVAAAWpUAAFqlQABaqVAAWqpUAFqqlQBaqqVAWqqpQFqqVUBaqpUAWlqUAFVWlAAVVVQAAAVQAA=="],
    [26,"Arrow","Pointers","lime",1,0,"small mouse classic cursor diagonal","FUAAAFVQAABaVAAAWpUAAFqlQABaqVAAWqpUAFqqlABaqVQAWmpQAFlqUABVWlAAFVVQAAAVQAAAAAAAAAAAAA=="],
    [27,"Pointer","Pointers","lime",3,1,"small mouse arrow","AAAAAAFUAAAFVQAABaVAAAWpUAAFqlQABaqVAAWqpUAFqqlABaqpQAWpVUAFpVUABVUAAAFUAAAAAAAAAAAAAA=="],
    [28,"Big pointer","Pointers","lime",2,0,"large arrow mouse","BVAAABVUAAAWlQAAFqVAABapUAAWqlQAFqqVABaqpUAWqqlQFqqqUBaqqlAWqVVQFqVVQBaVAAAVVAAABVAAAA=="],
    [202,"Shaded tip","Pointers","lime",3,1,"small pointer shadow arrow","AAAAAAFUAAAFVQAABeVAAAXpUAAF+lQABfqVAAX+pUAF/qlABf+pQAX9VUAF9VUABVUAAAFUAAAAAAAAAAAAAA=="],
    [203,"Shaded arrow","Pointers","lime",2,0,"large pointer shadow","BVAAABVUAAAXlQAAF6VAABfpUAAX6lQAF/qVABf6pUAX/qlQF/6qUBf/qlAX/VVQF/VVQBfVAAAVVAAABVAAAA=="],
    [86,"Dart","Pointers","lime",1,0,"droplet arrow","FUAAAFVUAABaVUAAWqVUAFaqVUAWqqVUFaqqVQWqqqUFavqlAWr/pQFav6UAWr+lAFaqpQAWqpUAFVVUAAVVUA=="],
    [87,"Shaded dart","Pointers","lime",1,0,"droplet arrow shadow","FUAAAFVUAABeVUAAW6VUAFfqVUAX+qVUFf6qVQX/qqUFfvqlAX7/pQFfv6UAX7+lAFfq5QAX/9UAFVVUAAVVUA=="],
    [46,"Fine arrow","Pointers","lime",0,0,"slim mouse","VVVQAFVVVABaqpQAWqqUAFqlVABaqVAAWmpUAFpalQBaVqVAVVWpQBVFZUAAAVUAAABUAAAAAAAAAAAAAAAAAA=="],
    [47,"Long arrow","Pointers","lime",0,0,"mouse","VVVVAFVVVUBaqqlAWqqpQFqlVUBaqVUAWmpUAFpalQBaVqVAWlWpUFpValBVUVpQFUBVUAAAFUAAAAAAAAAAAA=="],
    [48,"Short arrow","Pointers","lime",0,0,"mouse","VVVVAFVVVQBaqqUAWqqVAFqqVABaqVAAWqpUAFqalQBaVqVAWVWpQFVFaUAVAVVAAABVAAAAAAAAAAAAAAAAAA=="],
    [49,"Bold arrow","Pointers","lime",0,0,"thick mouse","VVVUAFVVVQBaqqUAWqqlAFqqlQBaqlQAWqqVAFqqpUBamqlQWlaqUFVVqlAVRWpQAAFVUAAAVUAAAAAAAAAAAA=="],
    [88,"Heavy arrow","Pointers","lime",1,0,"large mouse","FVVVAFVVVUBaqqlAWqqpQFqqpUBaqpUAWqqlQFqqqVBaqqpUWpqqlVpWqqVVVaqlFUVqlQABWlQAAFVQAAAVQA=="],
    [89,"Stub arrow","Pointers","lime",1,0,"small mouse","FVVQAFVVVABaqpQAWqqUAFqqVABaqpUAWqqlQFqqqUBaaqlAVVqpQBVWpUAAFVUAAAVUAAAAAAAAAAAAAAAAAA=="],
    [66,"Corner","Pointers","lime",0,0,"angle line","VVVAAFVVUABaqlAAWqpQAFpVUABaVUAAWlAAAFpQAABVUAAAFUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=="],
    [67,"Bold corner","Pointers","lime",0,0,"angle line","VVVUAFVVVQBaqqUAWqqlAFpVVQBaVVQAWlAAAFpQAABaUAAAWlAAAFVQAAAVQAAAAAAAAAAAAAAAAAAAAAAAAA=="],
    [68,"Target tip","Pointers","lime",0,0,"aim angle","VVVAAFVVUABaqlAAWqpQAFpVUABaWlQAWmqUAFpqlABVWlQAFVVQAAAVQAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=="],
    [69,"Box tip","Pointers","lime",0,0,"dot angle","VVVUAFVVVQBaqqUAWqqlAFpVVQBaWlQAWmqUAFpqlABaWlQAWlVQAFVVQAAVQAAAAAAAAAAAAAAAAAAAAAAAAA=="],
    [200,"Dot","Pointers","lime",7,7,"point circle aim targeting","AAAAAAAAAAAAAAAAAAAAAAAFUAAAFVQAAFaVAABapQAAWqUAAFaVAAAVVAAABVAAAAAAAAAAAAAAAAAAAAAAAA=="],
    [201,"Tiny dot","Pointers","lime",7,7,"point circle aim crosshair","AAAAAAAAAAAAAAAAAAAAAAAAAAAABVAAABVUAAAWlAAAFpQAABVUAAAFUAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=="],
    [137,"Link hand","Hands","pink",5,0,"pointer finger click select","AFUAAAFVQAABaUAAAWlUAAFpVVAVaaVUVWqqlVpqqqVaqqqlVqqqpRWqqqUFaqqVAWqqlAFaqlQAVVVQABVVQA=="],
    [138,"Open hand","Hands","pink",8,1,"palm grab pan drag","AAFUAABVVVABVaVUAWmmlAFpppQVaaaUVWqqlVpqqqVaqqqlVqqqpRWqqqUFaqqVAWqqlAFaqlQAVVVQABVVQA=="],
    [139,"Grab","Hands","pink",8,8,"grip closed hand holding fist drag","AAAAAAAAAAAAAAAAAFVVUAFVVVQFaaaUFWqqlRaqqqUWqqqlFqqqpRWqqqUFaqqVAWqqlAFaqlQAVVVQABVVQA=="],
    [134,"Tap","Hands","pink",4,1,"finger click pointer link","AAAAAAFUAAAFVQAABaUAAAWlVUAFqVVQBaqqVAVqqpQVaqqUFqqqlBaqqpQVaqqUBVqqlABWqlQAFVVQAAVVQA=="],
    [135,"Palm","Hands","pink",7,1,"open pan drag","AAVQAAFVVUAFVpVQBaaaUAWmmlQFqaaUBaqqlBVqqpVVaqqlWqqqpVqqqqVVqqqlFVqqlQFWqlQAFVVQAAVVQA=="],
    [136,"Fist","Hands","pink",8,8,"grip closed hold grab","AAAAAAAAAAAAVVVAAVVVUAVmmlQFqqqUBaqqlBVqqpUWqqqlFqqqpRaqqqUVqqqlBVqqlQFWqlQAFVVQAAVVQA=="],
    [154,"Small tap","Hands","pink",5,2,"finger click","AAAAAAAAAAAAVQAAAVVAAAFpQAABaVUAAWpVQAFaqVAFWqpQBaqqUAWqqlAFWqpQAVapUAAVVUAABVUAAAAAAA=="],
    [155,"Small palm","Hands","pink",7,2,"open pan","AAAAAAAFUAABVVVABVaVUAWmmlAFpppUBWqqlBVqqpQWqqqUFqqqlBWqqpQFaqqUAVqqVABVVVAAFVVAAAAAAA=="],
    [156,"Small fist","Hands","pink",8,8,"grab drag","AAAAAAAAAAAAAAAAAFVVQAFVVVABaaZUAWqqlAVqqpQFqqqUBaqqlAWqqpQFaqqUAVqqVABVVVAAFVVAAAAAAA=="],
    [157,"Small link","Hands","pink",6,1,"finger click pointer","AAAAAAAVQAAAVVAAAFpQAABaVUAAWlVQBVqqVBVaqpQWmqqUFqqqlBWqqpQFWqpUAVapUAAVVUAABVUAAAAAAA=="],
    [158,"Small open","Hands","pink",9,2,"hand drag","AAAAAAAAVQAAFVVAAFVpUABaaVQAWmmUBVqplBVaqpQWmqqUFqqqlBWqqpQFaqpUAVapUABVVUAABVUAAAAAAA=="],
    [159,"Small grip","Hands","pink",8,8,"closed fist grab","AAAAAAAAAAAAAAAAABVVAABVVVAAWmlUAVqplAVaqpQFqqqUBaqqlAWqqpQFaqpUAVapUABVVUAABVUAAAAAAA=="],
    [175,"Point left","Hands","pink",3,0,"slant finger diagonal","BUAAABVQAABWVVAAWpVVAFqqlUBWqqlQVaqqUFpqqlRaqqqVVqqqpRWqqqUFVaqlAVWqlQAFqVQABVVQAAFVAA=="],
    [176,"Wave","Hands","pink",6,0,"open palm drag","ABVAAAVVVQAVWlVAFpppQBaaaUAWqqlQFaqqUFVqqlRaqqqVWqqqpVWqqqUVVaqlAVWqlQAFqVQABVVQAAFVAA=="],
    [177,"Pinch","Hands","pink",3,0,"slant thumb","BUAAABVVVABWVVUAWpqlQFqqqUBWqqlQVaqqUFpqqlRaqqqVVqqqpRWqqqUFVaqlAVWqlQAFqVQABVVQAAFVAA=="],
    [178,"Point right","Hands","pink",5,0,"finger diagonal","ABVQAABVVAAAWpQABVqVVBVqlVVWqqqlWqqqpVqqqqVaqqlVWqqpVFqqpUBaqqUAWqqlAFaqlQAVVVQABVVQAA=="],
    [179,"Tilt left","Hands","pink",6,0,"finger diagonal","AFVAAAFVUAABalAAAWpUAAFqVVAVaqVUVWqqlVqqqqVaqqqlWqqqpVWqqqUVaqqlAWqqpQFaqpUAVVVUABVVUA=="],
    [198,"Right tap","Hands","pink",5,1,"finger diagonal","AAAAAAAVQAAAVVAAAFpQAAFaVVAFalVUFaqqlBaqqpQWqqVUFqqlUBaqlQAWqpQAFapUAAVVUAABVUAAAAAAAA=="],
    [199,"Left tap","Hands","pink",6,1,"finger diagonal","AAAAAAAVQAAAVVAAAFpQAABaVAAAWlVABVqlUBVaqlQWqqqUFqqqlBVqqpQFWqqUAFaqVAAVVVAABVVAAAAAAA=="],
    [106,"Sword","Items","yellow",0,0,"weapon blade attack knight","VVQAAFVVAABapUAAWqlQAFqqVVBaqpVUVqqllRWqpqUFarqVAVrqVABVqlQAVqvVAFqX5QBWVaUAFVVVAAVBVA=="],
    [107,"Dagger","Items","yellow",0,0,"sword knife weapon blade attack","VVAAAFVUAABalQAAWqVAAFqpUABWqlVQFaqVVAVqppQBWrqUAFbqVAAVqlQAFqvVABaX5QAVVaUABVVVAAABVA=="],
    [108,"Pickaxe","Items","yellow",1,9,"mining rock tool","AAVVAAFVVUAFVqlAFaqpQBaqlUAWqlUAVqtUAFqulQBalqVAWlWpUFpValRVUVqVFUBWpQAAFaUAAAVVAAABVA=="],
    [109,"Paddle","Items","yellow",5,5,"round bat club","BVVAABVVUABWqlQAWqqVAFqqpQBaqqUAWqqVAFqq1VBWq6VUFaW+lQVVeqUBVWmlAAFqpQABWpUAAFVUAAAVUA=="],
    [110,"Hammer","Items","yellow",2,5,"build fix craft tool","ABVQAABVVAABWpUABWqlQBWqqUBWqqlAWqqlQFqqlQBaquVAVqmpUBWla1QFVV7VAVRXpQAAFaUAAAVVAAABVA=="],
    [111,"Axe","Items","yellow",2,7,"hatchet wood chop","AAVQAAAVVAABVpUABValQAWmqVAVuqpQVWqqUFqqlVBaqvVAVqnpUBWpalQFaVqVAVVWpQBVFaUAAAVVAAABVA=="],
    [126,"Bow","Items","yellow",13,0,"arrow weapon ranged archery crossbow","VVRVVFVVVVVapWqlWpaqpVr6p9VZ6laUVatWlBaulpRWlqaUWpWulFpVf9Va6q6lWuquVVpVVlRVVVVQFUAFQA=="],
    [127,"Bomb","Items","yellow",6,9,"explode fuse grenade","AAAAAAAAAVAAAVVUAVVVlQVVp2UVq+llVqq6ZVqqrlVaqq1UWqqpQFqqqUBaqqlAVqqlQBWqlQAFVVQAAVVQAA=="],
    [128,"Magic wand","Items","yellow",7,0,"stars sparkle spell wizard","AAFQAAAFVAABVZUABValABWVlQBVlVQAWqlVAFWVpUAVlqlQBVamVAFVmpUABWqlAAFapQAAVpUAABVUAAAFUA=="],
    [129,"Gauntlet","Items","yellow",6,6,"glove armor game","AAAAAAABVVAABVVUBVWqlRVWqqVWl9WlWtqppVuqqaVVqqulFWqrlQFqqVQBaqlAAVVVQABVVQAAAAAAAAAAAA=="],
    [130,"Mallet","Items","yellow",1,7,"hammer tool build","AAAAAAAVQAAAVVAAAVpUAAVqlQAVqqUAVaqlAFpqtUBauulQWqVqVFqpWpVWqValFVVVlQVVBVQAAAFQAAAAAA=="],
    [131,"Hatchet","Items","yellow",1,7,"axe wood cut","AAAAAAAVAAAAVUAAAVlQABVqVABVWpUAWm6lQFqprVBapXtUVqlelRWpVqUFVVWVAVUFVAAAAVAAAAAAAAAAAA=="],
    [132,"Wrench","Items","yellow",4,4,"tool repair fix spanner","AFVQAAFVVAABapUAFWqlAFVWpUBaValAWlWpQFqWqVBaqqpUVqqqlRVqqqUFVamlAFVqpQABWpUAAFVUAAAVUA=="],
    [133,"Brush","Items","yellow",4,4,"paint draw broom tool","ABVAAABVUAABWlQABWqVABWqZUBWqaVQWqamVFqaqZRWaqpUFaqqlQVWqqUBVaqlAAVqpQABWpUAAFVUAAAVUA=="],
    [146,"Pencil","Items","yellow",1,0,"draw pen tool","FUAAAFVVAABaVUAAWqlQAFZWVAAWVZVQFlVlVBWVWZUFZValAVlalQBWauUAFaulABaupQAVmpUABVVUAAFVUA=="],
    [147,"Ink pen","Items","yellow",1,0,"write pencil draw","FUAAAFVVAABaVUAAWqlQAFZWVAAWVZUAFlZlQBWZWVAFZVpUAVlmlQBWmqUAFaqlAAVqlQABWlQAAFVQAAAVQA=="],
    [148,"Marker","Items","yellow",1,0,"pen drawing highlight","FVQAAFVVAABapUAAWVlQAFlaVABZZZUAVpVlQBWVWVAFZVZUAVlWlQFmWqUBWaqlAFZqlQAVmlQABVVQAAFVQA=="],
    [149,"Eraser","Items","yellow",1,6,"remove clean rubber","ABVAAABVUAABWlQABWqVABWlpUBWlWlQWlVaVFpVapVWlaqlFaaqpQVqqpUBWqpUAFapUAAVpUAABVUAAAFUAA=="],
    [150,"Paintbrush","Items","yellow",2,7,"brush paint draw","AAVAAAAVUAAAVlQAAVqVAAVqpQAVqqVAVqqZQFqqaUBWqalQFaaqVAVaqpUBVWllABVZZQAAVpUAABVUAAAFUA=="],
    [151,"Wide brush","Items","yellow",2,7,"paint draw","AAVQAAAVVAAAVpUAAVqlQAVaqVAVqqZQVqqaUFqqaVBaqalQVqaqVBWaqpUFaWllAVVZZQBVVpUAABVUAAAFUA=="],
    [152,"Spray can","Items","yellow",7,1,"paint graffiti","ABVUAAFVVQAFWqUABa6lAAWupUAFeqlQBaqqUAWqqlAFVVVQAWqpQAFqqUABaqlAAWqpQAFqqUABVVVAAFVVAA=="],
    [153,"Paint bucket","Items","yellow",1,9,"fill tool","AAAAAAAFVQAAFVVAAFaZUAFaplAFamlQFalqVFamlpValpWlWqVVpVppVpVaWlpUVVapUBUVpUAABVUAAAFUAA=="],
    [78,"Footsteps","Items","yellow",10,2,"walk movement feet path","AAAVUAAAVVQAAVqVAAFqpQVVaqUVVWqlVqVqpVqpVVVaqVqUWqlalFqpVVRVVVVQFqUAABalAAAVVQAABVQAAA=="],
    [98,"Boot","Items","yellow",1,11,"shoe walk kick","AAAAAAAFVVQAFVVVABaqpQAWqqUAFf/VAAWqlAVVqpQVVqqUVqqqlFqqqpRaqqqUWqpalFVVVVQVVVVQAAAAAA=="],
    [6,"Magnify","Actions","teal",6,6,"zoom search lens inspect","BVVUABVVVQBWqqVAWqqpQFpVaUBaVWlAWlVpQFpVaUBaVWlQWqqqVFaqqpUVVWqlBVVapQAAVpUAABVUAAAFUA=="],
    [7,"Zoom in","Actions","teal",6,6,"magnify plus search lens","BVVUABVVVQBWqqVAWqqpQFpVaUBaWWlAWmppQFpZaUBaVWlQWqqqVFaqqpUVVWqlBVVapQAAVpUAABVUAAAFUA=="],
    [8,"Focus","Actions","teal",6,6,"magnify search target lens","BVVUABVVVQBWqqVAWqqpQFpVaUBaVWlAWmppQFpVaUBaVWlQWqqqVFaqqpUVVWqlBVVapQAAVpUAABVUAAAFUA=="],
    [9,"Zoom out","Actions","teal",6,6,"magnify minus search lens","BVVUABVVVQBWqqVAWqqpQFpVaUBaamlAWlVpQFpqaUBaVWlQWqqqVFaqqpUVVWqlBVVapQAAVpUAABVUAAAFUA=="],
    [13,"Rotate left","Actions","teal",7,7,"turn undo counterclockwise","ABVUAAFVVUAFWqVQFaqqVBapapRWlVaVWpVWpVpUFaVaVAWlWpUFVVaVUVQWqVQAFaqUAAValAABVVQAABVQAA=="],
    [14,"Rotate right","Actions","teal",7,7,"turn redo clockwise","ABVUAAFVVUAFWqVQFaqqVBapapRWlVaVWZVWpVZUFaVZVAWlVlUFVVWVUVQWdVQAFd3UAAVXVAABVVQAABVQAA=="],
    [15,"Blocked","Actions","teal",7,7,"no forbidden deny stop","AVVVQAVVVVAVqqpUVqqqlVqVXqVaVWulWlWppVpWpaVaWpWlWmpVpVrpVaVatValVqqqlRWqqlQFVVVQAVVVQA=="],
    [16,"Close","Actions","teal",7,7,"cancel cross delete x","FUABVFVQBVVaVBWlWpVWpValWpUVqWpUBWqpUAFapUABWqVABWqpUBWpalRWpVqVWpVWpVpUFaVVUAVVFUABVA=="],
    [17,"Small close","Actions","teal",7,7,"cancel cross x","AAAAAAAAAAABVBVABVVVUAWlWlAFqWpQBWqpUAFapUABWqVABWqpUAWpalAFpVpQBVVVUAFUFUAAAAAAAAAAAA=="],
    [18,"Steps","Actions","teal",4,3,"select corner stairs","AAAAAAAAAAAAAAAABVQAABVVAAAWpQAAFqVQABalVAAWqpQAFqqVQBaqlVAWqqpQFqqqUBaqqlAVVVVQBVVVQA=="],
    [19,"Locked","Actions","teal",7,9,"key padlock lock","AAAAAABVVQABVVVABWqpUAWqqlAFpVpQBaVaUBX1X1QWqqqUFqqqlBapapQWqWqUFqqqlBaqqpQVVVVUBVVVUA=="],
    [39,"Unlocked","Actions","teal",7,9,"open key padlock unlock","AFVVAAFVVUAFaqlQBaqqUAWlWlAFpVpQBaVVUBX1VVQWqqqUFqqqlBapapQWqWqUFqqqlBaqqpQVVVVUBVVVUA=="],
    [29,"Wedge","Actions","teal",2,0,"selection corner","BVVUABVVVQBWqqVAWqqpQFqqqUBaqqVAWqqVAFqqVABaqVAAWqVAAFaVAAAVVAAABVAAAAAAAAAAAAAAAAAAAA=="],
    [30,"Chat","Actions","teal",7,15,"speech dialog message","BVVVUBVVVVRWqqqVWqqqpVqqqqVaqqqlWqqqpVqqqqVaqqqlWqqqpVqqqqVWqqqVFVqlVAVWlVAAFVQAAAVQAA=="],
    [31,"Bubble","Actions","teal",7,15,"speech dialog","AVVVQAVVVVAVqqpUVqqqlVqqqqVaqqqlWqqqpVqqqqVaqqqlWqqqpVaqqpUVqqpUBVqlUAFWlUAAFVQAAAVQAA=="],
    [50,"Chat dots","Actions","teal",7,15,"typing speech text","BVVVUBVVVVRWqqqVWqqqpVqqqqVaqqqlWlllpVpZZaVaqqqlWqqqpVqqqqVWqqqVFVqlVAVWlVAAFVQAAAVQAA=="],
    [51,"Round chat","Actions","teal",7,15,"typing speech dots text","AVVVQAVVVVAVqqpUVqqqlVqqqqVaqqqlWlllpVpZZaVaqqqlWqqqpVaqqpUVqqpUBVqlUAFWlUAAFVQAAAVQAA=="],
    [32,"Eye","Actions","teal",7,7,"look view visible show","AAAAAAAAAAAAFVQAAVVVQAVapVAVqqpUVqlqlVqlWqVapVqlVqlqlRWqqlQFWqVQAVVVQAAVVAAAAAAAAAAAAA=="],
    [33,"Focus eye","Actions","teal",7,7,"look view show","AAAAAAAAAAAAFVQAAVVVQAVapVAVpVpUVpaWlVqapqVamqalVpaWlRWlWlQFWqVQAVVVQAAVVAAAAAAAAAAAAA=="],
    [52,"Small eye","Actions","teal",7,7,"look view visible","AAAAAAAAAAAAFVQAAVVVQAVapVAVpVpUVlaVlVlapWVZWqVlVlaVlRWlWlQFWqVQAVVVQAAVVAAAAAAAAAAAAA=="],
    [53,"Watch","Actions","teal",7,7,"look view visible","AAAAAAAAAAAAFVQAAVVVQAVapVAVpVpUVlZVlVlaVWVZWqVlVlaVlRWlWlQFWqVQAVVVQAAVVAAAAAAAAAAAAA=="],
    [34,"Door","Actions","teal",7,7,"open enter portal","AVVVQAVVVVAVqqpUVqqqlVqVVqVaVVWlWlVVpVpVVaVaVVWlWlVVpVpVVaVaVVWlWlVVpVpVVaVVVVVVFUABVA=="],
    [35,"Enter","Actions","teal",7,7,"exit door up","AVVVQAVVVVAVqqpUVqqqlVqVVqVaVVWlWlaVpVpapaVaaqmlWlaVpVpWlaVaVpWlWlaVpVpVVaVVVVVVFUABVA=="],
    [36,"Leave","Actions","teal",7,7,"door down","AVVVQAVVVVAVqqpUVqqqlVqVVqVaVVWlWlaVpVpWlaVaVpWlWlaVpVpqqaVaWqWlWlaVpVpVVaVVVVVVFUABVA=="],
    [37,"Closed door","Actions","teal",7,7,"exit close","AVVVQAVVVVAVqqpUVqqqlVlVVWVZpVplWalqZVlqqWVaWqWlWlqlpVlqqWVZqWplWaVaZVlVVWVVVVVVFUABVA=="],
    [38,"Return","Actions","teal",9,4,"arrow page back","AAVVAAAVVUAAFqlABValQBVWqVAWpmpUFqValBalVpQWqpVUFqqVUBaqlVAWqqpQFqqqUBaqqlAVVVVQBVVVQA=="],
    [58,"Share","Actions","teal",8,3,"arrow page back","AAVQAAAVVAAAFpVQBValVBVVqZQWpWqUFqValBalapQWqpVUFqqVVBaqlVAWqqpQFqqqUBaqqlAVVVVQBVVVQA=="],
    [70,"Up","Arrows","blue-glow",7,0,"arrow north","AAVQAAAVVAAAVpUAAVqlQAVqqVAVqqpUFqqqlBaqqpQVWqVUBVqlUABapQAAWqUAAFqlAABapQAAVVUAABVUAA=="],
    [71,"Down","Arrows","blue-glow",7,15,"arrow south","ABVUAABVVQAAWqUAAFqlAABapQAAWqUABVqlUBVapVQWqqqUFqqqlBWqqlQFaqlQAVqlQABWlQAAFVQAAAVQAA=="],
    [72,"Right","Arrows","blue-glow",15,7,"arrow east","AAAAAAABVAAABVUAAAWlQBVVqVBVVapUWqqqlVqqqqVaqqqlWqqqlVVVqlQVValQAAWlQAAFVQAAAVQAAAAAAA=="],
    [73,"Left","Arrows","blue-glow",0,7,"arrow west","AAAAAAAVQAAAVVAAAVpQAAVqVVQVqlVVVqqqpVqqqqVaqqqlVqqqpRWqVVUFalVUAVpQAABVUAAAFUAAAAAAAA=="],
    [74,"Up right","Arrows","blue-glow",14,1,"arrow northeast","AAAAAABVVVQBVVVUAWqqlAFqqpQBWqqUAFaqlAFaqpQFaqqUFaqalBaqVpQWqVVUFqVFUBVVAAAFVAAAAAAAAA=="],
    [75,"Up left","Arrows","blue-glow",2,1,"arrow northwest","AAAAAAVUAAAVVQAAFqVFUBapVVQWqlaUFaqalAVqqpQBWqqUAFaqlAFaqpQBaqqUAWqqlAFVVVQAVVVUAAAAAA=="],
    [76,"Down left","Arrows","blue-glow",1,14,"arrow southwest","AAAAAAAAFVAAAFVUBVFalBVVapQWlaqUFqaqVBaqqVAWqqVAFqqVABaqpUAWqqlAFqqpQBVVVUAVVVUAAAAAAA=="],
    [77,"Down right","Arrows","blue-glow",13,14,"arrow southeast","AAAAABVVVQAVVVVAFqqpQBaqqUAWqqVAFqqVABaqpUAWqqlQFqaqVBaVqpQVVWqUBVFalAAAVVQAABVQAAAAAA=="],
    [90,"Chevron up","Arrows","blue-glow",7,2,"arrow north","AAAAAAAAAAAABVAAABVUAABWlQABWqVABWqpUBWqqlRWqqqVWqlqpVqVVqVVVVVVFVAFVAAAAAAAAAAAAAAAAA=="],
    [91,"Chevron down","Arrows","blue-glow",7,13,"arrow south","AAAAAAAAAAAAAAAAFVAFVFVVVVValValWqlqpVaqqpUVqqpUBWqpUAFapUAAVpUAABVUAAAFUAAAAAAAAAAAAA=="],
    [92,"Next","Arrows","blue-glow",13,7,"arrow right east chevron","AFUAAAFVQAABaVAAAWpUAAFqlQABWqVAAFqpUABWqlAAVqpQAFqpUAFapUABapUAAWpUAAFpUAABVUAAAFUAAA=="],
    [93,"Previous","Arrows","blue-glow",2,7,"arrow left west chevron","AABVAAABVUAABWlAABWpQABWqUABWqVABWqlAAWqlQAFqpUABWqlAAFapUAAVqlAABWpQAAFaUAAAVVAAABVAA=="],
    [94,"Top right","Arrows","blue-glow",13,1,"corner wedge","AAAAAAVVVVAVVVVUFqqqlBaqqpQVaqqUBVaqlABVqpQABWqUAAFalAAAWpQAAFaUAAAWlAAAFVQAAAVQAAAAAA=="],
    [95,"Lower right","Arrows","blue-glow",14,13,"corner wedge","AAAAAAAABVAAABVUAAAWlAAAVpQAAFqUAAFalAAFapQAVaqUBVaqlBVqqpQWqqqUFqqqlBVVVVQFVVVQAAAAAA=="],
    [96,"Lower left","Arrows","blue-glow",1,13,"corner wedge","AAAAAAVQAAAVVAAAFpQAABaVAAAWpQAAFqVAABapUAAWqlUAFqqVUBaqqVQWqqqUFqqqlBVVVVQFVVVQAAAAAA=="],
    [97,"Top left","Arrows","blue-glow",2,1,"corner wedge","AAAAAAVVVVAVVVVUFqqqlBaqqpQWqqlUFqqVUBaqVQAWqVAAFqVAABalAAAWlQAAFpQAABVUAAAFUAAAAAAAAA=="],
    [185,"Back","Arrows","blue-glow",1,7,"arrow left","AAVQAAAVVAAAFpQAAFaUAAFWlAAFZpQAFaaUABamlAAWppQAFaaUAAVmlAABVpQAAFaUAAAWlAAAFVQAAAVQAA=="],
    [186,"Forward","Arrows","blue-glow",14,7,"arrow right","AAVQAAAVVAAAFpQAABaVAAAWlUAAFplQABaaVAAWmpQAFpqUABaaVAAWmVAAFpVAABaVAAAWlAAAFVQAAAVQAA=="],
    [205,"Above","Arrows","blue-glow",7,1,"arrow up","AAAAAAAFUAAAFVQAAFaVAAFapUAVaqlUVVVVVVqqqqVaqqqlVVVVVRVVVVQAAAAAAAAAAAAAAAAAAAAAAAAAAA=="],
    [206,"Below","Arrows","blue-glow",7,14,"arrow down","AAAAAAAAAAAAAAAAAAAAAAAAAAAVVVVUVVVVVVqqqqVaqqqlVVVVVRVqqVQBWqVAAFaVAAAVVAAABVAAAAAAAA=="],
    [0,"Vertical","Resize","purple-glow",7,7,"resize stretch up down","AAVQAAAVVAAAVpUAAVqlQAFqqUABV9VAAVaVQAAWlAAAFpQAAVaVQAFX1UABaqlAAVqlQABWlQAAFVQAAAVQAA=="],
    [1,"Horizontal","Resize","purple-glow",7,7,"resize stretch left right","AAAAAAAAAAAAAAAAAVQVQAVUFVAVlVZUVpVWlVq6rqVauq6lVpVWlRWVVlQFVBVQAVQVQAAAAAAAAAAAAAAAAA=="],
    [2,"Diagonal NE","Resize","purple-glow",7,7,"resize stretch","AAAAAAABVVQAAVVUAAFqlAABX5QABWuUABWplBVWpVQVWpVUFmpUABbpUAAW9UAAFqlAABVVQAAVVUAAAAAAAA=="],
    [3,"Diagonal NW","Resize","purple-glow",7,7,"resize stretch","AAAAABVVQAAVVUAAFqlAABb1QAAW6VAAFmpUABValVQVVqVUABWplAAFa5QAAV+UAAFqlAABVVQAAVVUAAAAAA=="],
    [4,"Expand","Resize","purple-glow",7,7,"resize maximize scale corners","AAAAABVVVVQVVVVUFqlqlBb1X5QW6WuUFmqplBVapVQVWqVUFmqplBbpa5QW9V+UFqlqlBVVVVQVVVVUAAAAAA=="],
    [5,"Move","Resize","purple-glow",7,7,"drag all directions pan","AAVQAAAVVAAAVpUAAFqlAAVX1VAVVpVUVlaVlVrqq6Va6qulVlaVlRVWlVQFV9VQAFqlAABWlQAAFVQAAAVQAA=="],
    [20,"Up & down","Resize","purple-glow",7,7,"resize split","AAVQAAAVVAAAVpUAAVqlQAFqqUABV9VAAVaVQAAVVAAAFVQAAVaVQAFX1UABaqlAAVqlQABWlQAAFVQAAAVQAA=="],
    [21,"Left & right","Resize","purple-glow",7,7,"resize split","AAAAAAAAAAAAAAAAAVQVQAVUFVAVlVZUVpVWlVq5bqVauW6lVpVWlRWVVlQFVBVQAVQVQAAAAAAAAAAAAAAAAA=="],
    [22,"Stretch NE","Resize","purple-glow",7,7,"resize diagonal","AAAAAAABVVQAAVVUAAFqlAABX5QAAWuUAAFplBVVVVQVVVVUFmlAABbpQAAW9UAAFqlAABVVQAAVVUAAAAAAAA=="],
    [23,"Stretch NW","Resize","purple-glow",7,7,"resize diagonal","AAAAABVVQAAVVUAAFqlAABb1QAAW6UAAFmlAABVVVVQVVVVUAAFplAABa5QAAV+UAAFqlAABVVQAAVVUAAAAAA=="],
    [24,"Enlarge","Resize","purple-glow",7,7,"expand scale maximize","AAAAABVVVVQVVVVUFqlqlBb1X5QW6WuUFmlplBVVVVQVVVVUFmlplBbpa5QW9V+UFqlqlBVVVVQVVVVUAAAAAA=="],
    [25,"Move plus","Resize","purple-glow",7,7,"pan drag all directions","AAVQAAAVVAAAVpUAAFqlAAVX1VAVVpVUVlVVlVrlW6Va5VulVlVVlRVWlVQFV9VQAFqlAABWlQAAFVQAAAVQAA=="],
    [40,"Height","Resize","purple-glow",7,7,"resize vertical","AAVQAAAVVAAAVpUAAVqlQAFqqUABaqlAAVVVQABWlQAAVpUAAVVVQAFqqUABaqlAAVqlQABWlQAAFVQAAAVQAA=="],
    [41,"Width","Resize","purple-glow",7,7,"resize horizontal","AAAAAAAAAAAAAAAAAVQVQAVVVVAVpVpUVqValVqmmqVappqlVqValRWlWlQFVVVQAVQVQAAAAAAAAAAAAAAAAA=="],
    [42,"Scale NE","Resize","purple-glow",7,7,"resize diagonal","AAAAAAAAAAAAAVVQAAVVUAAFqlAABWpQAVVaUAVWllAFlpVQBaVVQAWpUAAFqlAABVVQAAVVQAAAAAAAAAAAAA=="],
    [43,"Scale NW","Resize","purple-glow",7,7,"resize diagonal","AAAAAAAAAAAFVUAABVVQAAWqUAAFqVAABaVVQAWWlVAFVpZQAVVaUAAFalAABapQAAVVUAABVVAAAAAAAAAAAA=="],
    [44,"Four corners","Resize","purple-glow",7,7,"expand maximize scale","AAAAABVVVVQVVVVUFqlqlBalWpQWlVaUFlVVlBVWlVQVVpVUFlVVlBaVVpQWpVqUFqlqlBVVVVQVVVVUAAAAAA=="],
    [45,"Drag","Resize","purple-glow",7,7,"move pan all directions","AAVQAAAVVAAAVpUAAFqlAAVapVAVVVVUVpVWlVqWlqValpalVpVWlRVVVVQFWqVQAFqlAABWlQAAFVQAAAVQAA=="],
    [60,"Split height","Resize","purple-glow",7,7,"vertical","AAVQAAAVVAAAVpUAAVqlQAFqqUABVVVAAVVVQAAAAAAAAAAAAVVVQAFVVUABaqlAAVqlQABWlQAAFVQAAAVQAA=="],
    [61,"Split width","Resize","purple-glow",7,7,"horizontal","AAAAAAAAAAAAAAAAAVQVQAVUFVAVlBZUVpQWlVqUFqValBalVpQWlRWUFlQFVBVQAVQVQAAAAAAAAAAAAAAAAA=="],
    [62,"Split NE","Resize","purple-glow",7,7,"diagonal","AAAAAAABVVQAAVVUAAFqlAABWpQAAFaUAAAVlBVABVQVUAFUFlQAABaVAAAWpUAAFqlAABVVQAAVVUAAAAAAAA=="],
    [63,"Split NW","Resize","purple-glow",7,7,"diagonal","AAAAABVVQAAVVUAAFqlAABalQAAWlQAAFlQAABVQAVQVQAVUAAAVlAAAVpQAAVqUAAFqlAABVVQAAVVUAAAAAA=="],
    [64,"Corners","Resize","purple-glow",7,7,"expand scale","VVQVVVVVVVVapVqlWpVWpVpUFaVZUAVlVUABVRUAAFQVAABUVUABVVlQBWVaVBWlWpVWpVqlWqVVVVVVVVQVVQ=="],
    [65,"Drag plus","Resize","purple-glow",7,7,"move pan all directions","AAVQAAAVVAAAVpUAAFqlAAVapVAVVVVUVpVWlVqUFqValBalVpVWlRVVVVQFWqVQAFqlAABWlQAAFVQAAAVQAA=="],
    [80,"Short height","Resize","purple-glow",7,7,"vertical","AAAAAAAAAAAABVAAABVUAABWlQABWqVAAWqpQAFVVUABVVVAAWqpQAFapUAAVpUAABVUAAAFUAAAAAAAAAAAAA=="],
    [81,"Short width","Resize","purple-glow",7,7,"horizontal","AAAAAAAAAAAAAAAAABVUAABVVQABWWVABWlpUAWpalAFqWpQBWlpUAFZZUAAVVUAABVUAAAAAAAAAAAAAAAAAA=="],
    [82,"Short NE","Resize","purple-glow",7,7,"diagonal","AAAAAAAAAAAAAAAAABVVQAAVVUABVqlAAVWpQAFlaUABaVlAAWpVQAFqlUABVVQAAVVUAAAAAAAAAAAAAAAAAA=="],
    [83,"Short NW","Resize","purple-glow",7,7,"diagonal","AAAAAAAAAAAAAAAAAVVUAAFVVAABapVAAWpVQAFpWUABZWlAAVWpQAFWqUAAFVVAABVVQAAAAAAAAAAAAAAAAA=="],
    [84,"Fit","Resize","purple-glow",7,7,"scale maximize","AAAAABVVVVQVVVVUFqlqlBalWpQWlVaUFlQVlBVQBVQVUAVUFlQVlBaVVpQWpVqUFqlqlBVVVVQVVVVUAAAAAA=="],
    [85,"Small move","Resize","purple-glow",7,7,"move pan all directions","AAAAAAAFUAAAFVQAAFaVAAFapUAFVVVQFZVWVBaUFpQWlBaUFZVWVAVVVVABWqVAAFaVAAAVVAAABVAAAAAAAA=="],
    [123,"Columns","Resize","purple-glow",7,7,"horizontal divider","AFVVAAFVVUABaWlAAWlpQAVpaVAVaWlUVmlplVqpaqVaqWqlVmlplRVpaVQFaWlQAWlpQAFpaUABVVVAAFVVAA=="],
    [124,"Rows","Resize","purple-glow",7,7,"vertical divider","AAVQAAAVVAAAVpUAFVqlVFVWlVVaqqqlWqqqpVVVVVVVVVVVWqqqpVqqqqVVVpVVFVqlVABWlQAAFVQAAAVQAA=="],
    [184,"Side to side","Resize","purple-glow",7,7,"columns horizontal","AAVQAAAVVAAAFpQAAFaVAAFWlUAFZplQFaaaVBammpQWppqUFaaaVAVmmVABVpVAAFaVAAAWlAAAFVQAAAVQAA=="],
    [204,"Stack","Resize","purple-glow",7,7,"rows vertical","AAAAAAAFUAAAFVQAAFaVAAFapUAVaqlUVVVVVVqqqqVaqqqlVVVVVRVqqVQBWqVAAFaVAAAVVAAABVAAAAAAAA=="],
    [54,"Reticle","Symbols","lime",7,7,"target aim crosshair scope","AAVQAAFVVUAFVpVQFaqqVBaqqpQWlpaUVpVWlVqlWqVapVqlVpVWlRaWlpQWqqqUFaqqVAVWlVABVVVAAAVQAA=="],
    [55,"Sight","Symbols","lime",7,7,"target aim crosshair scope","AAVQAAFVVUAFVpVQFaqqVBZWlZQWVpWUVlVVlVqlWqVapVqlVlVVlRZWlZQWVpWUFaqqVAVWlVABVVVAAAVQAA=="],
    [56,"Crosshair","Symbols","lime",7,7,"target aim scope","ABVUAABVVQAAWqUAAFqlABVapVRVVVVVWpVWpVqUFqValBalWpVWpVVVVVUVWqVUAFqlAABapQAAVVUAABVUAA=="],
    [57,"Thin cross","Symbols","lime",7,7,"target aim crosshair scope plus","AAVQAAAVVAAAFpQAABaUAAAWlAAVVVVUVVVVVVqUFqValBalVVVVVRVVVVQAFpQAABaUAAAWlAAAFVQAAAVQAA=="],
    [120,"Vertical bar","Symbols","lime",7,7,"line text caret","AAVQAAAVVAAAFpQAABaUAAAWlAAAFpQAABaUAAAWlAAAFpQAABaUAAAWlAAAFpQAABaUAAAWlAAAFVQAAAVQAA=="],
    [121,"Minus","Symbols","lime",7,7,"bar horizontal line","AAAAAAAAAAAAAAAAAAAAAAAAAAAVVVVUVVVVVVqqqqVaqqqlVVVVVRVVVVQAAAAAAAAAAAAAAAAAAAAAAAAAAA=="],
    [122,"Plus","Symbols","lime",7,7,"add cross aim crosshair","AAVQAAAVVAAAFpQAABaUAAAWlAAVVpVUVVaVVVqqqqVaqqqlVVaVVRVWlVQAFpQAABaUAAAWlAAAFVQAAAVQAA=="],
    [140,"Text","Symbols","lime",7,7,"i beam ibeam caret type","AFVVAABVVQAAWqUAAFqlAABWlQAAVpUAABaUAAAWlAAAFpQAABaUAABWlQAAVpUAAFqlAABapQAAVVUAAFVVAA=="],
    [141,"Text serif","Symbols","lime",7,7,"i beam ibeam caret type","AFVVAAFVVUABaWlAAWqpQAFapUAAVpUAABaUAAAWlAAAFpQAABaUAABWlQABWqVAAWqpQAFpaUABVVVAAFVVAA=="],
    [142,"Side text","Symbols","lime",7,7,"horizontal ibeam caret type","AAAAAAAAAAAAAAAAAAAAAFVQBVVVVVVVWlVVpVqqqqVaqqqlWlVVpVVVVVVVUAVVAAAAAAAAAAAAAAAAAAAAAA=="],
    [143,"Side serif","Symbols","lime",7,7,"horizontal ibeam caret type","AAAAAAAAAAAAAAAAFUABVFVQBVVaVVWlWpVWpVaqqpVWqqqVWpVWpVpVVaVVUAVVFUABVAAAAAAAAAAAAAAAAA=="],
    [160,"Menu","Symbols","lime",0,0,"arrow list","VVQAAFVVAABapQAAWpUAAFqlAABZpVVUVVVVVRVWqqUAFlVlABZqZQAWVWUAFmplABZVZQAWqqUAFVVVAAVVVA=="],
    [161,"Add","Symbols","lime",0,0,"arrow copy plus","VVQAAFVVAABapQAAWpUAAFqlAABZpVVUVVVVVRVWqqUAFlVlABZZZQAWamUAFlllABZVZQAWqqUAFVVVAAVVVA=="],
    [162,"Shortcut","Symbols","lime",0,0,"arrow link","VVQAAFVVAABapQAAWpUAAFqlAABZpVVUVVVVVRVWqqUAFlVlABZqZQAWWmUAFmZlABZVZQAWqqUAFVVVAAVVVA=="],
    [163,"Help dot","Symbols","lime",0,0,"arrow question","VVQAAFVVAABapQAAWpUAAFqlVVBZpVVUVVVqlRVVqqUABaWlAAVapQABWpUAAFVUAABaUAAAWlAAAFVQAAAVQA=="],
    [164,"Alert tip","Symbols","lime",0,0,"warning arrow exclamation","VVQAAFVVAABapQAAWpUAAFqlFUBZpVVQVVVaUBVUWlAAAFpQAABaUAAAWlAAAFVQAABaUAAAWlAAAFVQAAAVQA=="],
    [165,"Settings","Symbols","lime",0,0,"gear arrow cog","VVQAAFVVAABapQAAWpUAAFqlAABZpRUAVVVVUBVVWVQABerUABWqlQBWpqUBVaqVAWnq1AFpWVQBVVVQAFUVAA=="],
    [166,"Not allowed","Symbols","lime",0,0,"blocked arrow forbidden deny no","VVQAAFVVAABapQAAWpUAAFqlAABZpVVQVVVVVBVVqpUAFlXlABZWZQAWWWUAFmVlABbVZQAVqpUABVVUAAFVUA=="],
    [167,"Busy arrow","Symbols","lime",0,0,"wait loading hourglass","VVQAAFVVAABapQAAWpUAAFqlAABZpVVUVVVVVRVVaqUAAX/1AAFalQAAVlQAAVqVAAF/9QABaqUAAVVVAABVVA=="],
    [180,"Question","Symbols","lime",7,7,"help support","AFVVAAFVVUAFaqlQBaqqUAWqqlAFqWpQBVVqUAFWqVAAWqVAAFVVAABWlQAAWqUAAFqlAABWlQAAFVQAAAVQAA=="],
    [181,"Help","Symbols","lime",1,0,"question arrow","FUAAAFVQAABaVAAAWpUAAFqlVVBaVVVUWVVqlVVFqqUVBaWlAAVapQABWpUAAFVUAABaUAAAWlAAAFVQAAAVQA=="],
    [182,"Alert","Symbols","lime",7,7,"warning exclamation","ABVUAABVVQAAWqUAAFqlAABapQAAWqUAAFqlAABapQAAWqUAAFVVAABWlQAAWqUAAFqlAABWlQAAFVQAAAVQAA=="],
    [183,"Warning","Symbols","lime",1,0,"alert arrow exclamation","FUAAAFVQAABaVAAAWpUAAFqlFUBaVVVQWVRaUFVAWlAVAFpQAABaUAAAWlAAAFVQAABaUAAAWlAAAFVQAAAVQA=="],
    [10,"Hourglass","Loading","yellow",7,7,"animated sand wait busy timer","BVVVUBVVVVQWqqqUFqqqlBX//1QFqqpQBWqpUAFapUABWqVABWqpUAWqqlAV//9UFqqqlBaqqpQVVVVUBVVVUA=="],
    [11,"Sand flow","Loading","yellow",7,7,"hourglass wait busy","BVVVUBVVVVQWqqqUFqqqlBWVVlQFlVZQBWVZUAFZZUABWWVABWVZUAWVVlAVlVZUFqqqlBaqqpQVVVVUBVVVUA=="],
    [12,"Sand timer","Loading","yellow",7,7,"hourglass wait busy","BVVVUBVVVVQWqqqUFqqqlBWVVlQFlVZQBWVZUAFZZUABWWVABWaZUAWaplAVlVZUFqqqlBaqqpQVVVVUBVVVUA=="],
    [189,"Clock","Loading","yellow",7,7,"animated busy wait progress loading timer","AFVVAAVVVVAVaqlUFqqqlFaVVpVaWqWlWmqppVpqqaVaaqmlWmqppVpapaVWlVaVFqqqlBVqqVQFVVVQAFVVAA=="],
    [190,"Clock 2","Loading","yellow",7,7,"busy wait progress timer","AFVVAAVVVVAVaqlUFqqqlFaVVpVaWlWlWmpVpVpqVaVaaqmlWmqppVpapaVWlVaVFqqqlBVqqVQFVVVQAFVVAA=="],
    [191,"Clock 3","Loading","yellow",7,7,"busy wait progress timer","AFVVAAVVVVAVaqlUFqqqlFaVVpVaWlWlWmpVpVpqVaVaalWlWmpVpVpaVaVWlVaVFqqqlBVqqVQFVVVQAFVVAA=="],
    [192,"Clock 4","Loading","yellow",7,7,"busy wait progress timer","AFVVAAVVVVAVaqlUFqqqlFaVVpVaWlWlWmpVpVpqVaVaVVWlWlVVpVpVVaVWlVaVFqqqlBVqqVQFVVVQAFVVAA=="],
    [193,"Clock 5","Loading","yellow",7,7,"busy wait progress timer","AFVVAAVVVVAVaqlUFqqqlFaVVpVaVaWlWlWppVpVqaVaVamlWlWppVpVpaVWlVaVFqqqlBVqqVQFVVVQAFVVAA=="],
    [194,"Clock 6","Loading","yellow",7,7,"busy wait progress timer","AFVVAAVVVVAVaqlUFqqqlFaVVpVaVaWlWlWppVpVqaVaaqmlWmqppVpapaVWlVaVFqqqlBVqqVQFVVVQAFVVAA=="],
    [195,"Clock 7","Loading","yellow",7,7,"busy wait progress timer","AFVVAAVVVVAVaqlUFqqqlFaVVpVaVaWlWlWppVpVqaVaVVWlWlVVpVpVVaVWlVaVFqqqlBVqqVQFVVVQAFVVAA=="],
    [196,"Clock 8","Loading","yellow",7,7,"busy wait progress timer","AFVVAAVVVVAVaqlUFqqqlFaVVpVaVVWlWlVVpVpVVaVaVVWlWlVVpVpVVaVWlVaVFqqqlBVqqVQFVVVQAFVVAA=="],
    [209,"Turn left","Loading","yellow",7,7,"rotate undo arrow","AAAAAABVVAABVVUABWqlQBWqqVAWpWpVFpVaVRaVqqUWlaqlFqVqlRWqWlQFapVQAVVVQABVUAAAAAAAAAAAAA=="],
    [210,"Turn right","Loading","yellow",7,7,"rotate redo arrow","AAAAAAAVVQAAVVVAAVqpUAVqqlRVqVqUVaVWlFqqVpRaqlaUVqlalBWlqlQFVqlQAVVVQAAFVQAAAAAAAAAAAA=="],
    [211,"Turn up","Loading","yellow",7,7,"rotate arrow","AAAAAAAAAAAAVVUAAVVVQAVqqVAVqqpUFqqqlBalWpRWpVqVWqlqpValWpUVlVZUBVQVUAFQBUAAAAAAAAAAAA=="],
    [212,"Turn down","Loading","yellow",7,7,"rotate arrow","AAAAAAAAAAABUAVABVQVUBWVVlRWpVqVWqlqpValWpUWpVqUFqqqlBWqqlQFaqlQAVVVQABVVQAAAAAAAAAAAA=="]
].map(([id,name,group,tint,x,y,terms,bits])=>({id,name,group,tint,x,y,terms,bits}));
const cursorById=new Map(CURSOR_CELLS.map(c=>[c.id,c]));
const cursorRGBA=[0,0x000000FF,0xFFFFFFFF,0xC0C0C0FF];
const cursorLoops=new Map([[10,[10,11,12]],[189,[189,190,191,192,193,194,195,196]]]);
function cursorPixels(id,n=16){
    const bytes=atob(cursorById.get(id).bits);
    const cells=new Uint32Array(n*n);
    for(let y=0;y<n;y++){
        const row=Math.floor((y+.5)*16/n)*16;
        for(let x=0;x<n;x++){
            const i=row+Math.floor((x+.5)*16/n);
            cells[y*n+x]=cursorRGBA[(bytes.charCodeAt(i>>2)>>(6-(i&3)*2))&3];
        }
    }
    return cells;
}
function starter(id){
    const design=cursorById.get(id),project=newProject(16);
    project.x=design.x;project.y=design.y;
    project.example={x:design.x,y:design.y};
    // Native artwork on a 16-cell grid, with a 32-screen-pixel footprint by default.
    project.scale=2;
    const series=cursorLoops.get(id)||[id];
    project.states[0]=state(series.map(tile=>frame(cursorPixels(tile))),id===10?3:6);
    if(id===168){
        // All three native shapes share the same tip. No outlines or recolouring added.
        project.states[1]=state([frame(cursorPixels(86))]);
        project.states[2]=state([frame(cursorPixels(87))]);
    }
    return project;
}

// images.js
const MAX_PIXELS=16777216,MAX_BYTES=24*1024*1024;
function imageType(bytes){
    const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
    const tag=(i,n)=>String.fromCharCode(...bytes.subarray(i,i+n));
    if(bytes.length>=33&&v.getUint32(0)===0x89504e47&&v.getUint32(4)===0x0d0a1a0a&&tag(12,4)==='IHDR'){
        return ['image/png',v.getUint32(16),v.getUint32(20)];
    }
    if(bytes.length>=30&&tag(0,4)==='RIFF'&&tag(8,4)==='WEBP'){
        if(tag(12,4)==='VP8X')return ['image/webp',1+bytes[24]+bytes[25]*256+bytes[26]*65536,1+bytes[27]+bytes[28]*256+bytes[29]*65536];
        if(tag(12,4)==='VP8L')return ['image/webp',1+(v.getUint16(21,true)&16383),1+((v.getUint32(21,true)>>>14)&16383)];
        if(tag(12,4)==='VP8 ')return ['image/webp',v.getUint16(26,true)&16383,v.getUint16(28,true)&16383];
    }
    if(bytes.length>5&&v.getUint16(0)===0xffd8){
        for(let i=2;i+9<bytes.length;){
            if(bytes[i++]!==255)break;
            while(bytes[i]===255)i++;
            const kind=bytes[i++];
            if(kind===218||kind===217||i+7>=bytes.length)break;
            if(kind===1||(kind>=208&&kind<=216))continue;
            if(kind>=192&&kind<=207&&kind!==196&&kind!==200&&kind!==204)return ['image/jpeg',v.getUint16(i+5),v.getUint16(i+3)];
            const length=v.getUint16(i);if(length<2)break;i+=length;
        }
    }
    throw Error('Choose a PNG, JPEG or WebP image. For animation, select a sequence of still images.');
}
function crc32(data){
    let crc=0xffffffff;
    for(const v of data){
        crc^=v;
        for(let j=0;j<8;j++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);
    }
    return (crc^0xffffffff)>>>0;
}
// Keep RGB bytes exact even when the original alpha is only 1/255.
// Native canvas pixels can otherwise round-trip through a premultiplied buffer.
async function directRGBA(bytes,w,h){
    if(bytes[24]!==8||bytes[25]!==6||bytes[26]||bytes[27]||bytes[28]||w*h>4194304||!window.DecompressionStream)return null;
    const dv=new DataView(bytes.buffer);
    const idat=[];
    let end=false;
    for(let p=8;p+12<=bytes.length;){
        const length=dv.getUint32(p),code=String.fromCharCode(...bytes.subarray(p+4,p+8));
        if(p+length+12>bytes.length||idat.length>2048)return null;
        if(code==='iCCP'||code==='acTL'||code==='eXIf')return null;
        if(code==='IDAT'||code==='IHDR'||code==='IEND'){
            if(crc32(bytes.subarray(p+4,p+8+length))!==dv.getUint32(p+8+length))throw Error('The PNG is damaged. Try another file.');
        }
        if(code==='IDAT')idat.push(bytes.subarray(p+8,p+8+length));
        if(code==='IEND'){end=true;break;}
        p+=length+12;
    }
    if(!end||!idat.length)return null;
    const stride=w*4,decoded=new Uint8Array(h*(stride+1)),dest=new Uint8Array(w*h*4);
    let used=0;
    const reader=new Blob(idat).stream().pipeThrough(new DecompressionStream('deflate')).getReader();
    try{
        while(true){
            const {value,done}=await reader.read();if(done)break;
            if(value.length+used>decoded.length){await reader.cancel();throw Error('Image data exceeds the PNG dimensions.');}
            decoded.set(value,used);used+=value.length;
        }
    }catch{throw Error('The PNG could not be decoded. Try another file.');}
    if(used!==decoded.length)return null;
    function paeth(a,b,c){
        const x=Math.abs(b-c),y=Math.abs(a-c),z=Math.abs(a+b-2*c);return x<=y&&x<=z?a:y<=z?b:c;
    }
    let k=0,i=0;
    for(let y=0;y<h;y++){
        const method=decoded[k++];if(method>4)return null;
        for(let x=0;x<stride;x++,i++){
            const a=x>3?dest[i-4]:0,b=y?dest[i-stride]:0,c=y&&x>3?dest[i-stride-4]:0;
            const prior=method===1?a:method===2?b:method===3?(a+b)>>1:method===4?paeth(a,b,c):0;
            dest[i]=decoded[k++]+prior;
        }
    }
    return dest;
}
async function decodeImages(files){
    if(!files.length||files.length>MAX_FRAMES)throw Error('Choose 1–'+MAX_FRAMES+' images at a time.');
    if(files.reduce((a,f)=>a+f.size,0)>MAX_BYTES)throw Error('Choose up to 24 MB of images at a time.');
    let total=0;
    const images=[];
    for(const file of files){
        const bytes=new Uint8Array(await file.arrayBuffer());
        const [type,w,h]=imageType(bytes);
        total+=w*h;
        if(!w||!h||w>8192||h>8192||total>MAX_PIXELS)throw Error('Use images up to 8,192 pixels per side and 16 megapixels total.');
        if(type==='image/png'){
            const data=await directRGBA(bytes,w,h);
            if(data){images.push({w,h,data});continue;}
        }
        const blob=new Blob([bytes],{type});
        let source,url;
        try{
            if(window.createImageBitmap)source=await createImageBitmap(blob);
            else{
                source=new Image();url=URL.createObjectURL(blob);source.src=url;await source.decode();
            }
            const cw=source.width,ch=source.height;
            if(!cw||!ch||cw*ch>w*h)throw Error();
            const canvas=document.createElement('canvas');canvas.width=cw;canvas.height=ch;
            const ctx=canvas.getContext('2d',{willReadFrequently:true});
            ctx.drawImage(source,0,0);
            images.push({w:cw,h:ch,data:ctx.getImageData(0,0,cw,ch).data});
            canvas.width=canvas.height=1;
        }catch{throw Error('The image could not be read. Try another PNG, JPEG or WebP file.');}
        finally{if(source?.close)source.close();if(url)URL.revokeObjectURL(url);}
    }
    return images;
}
// Exact box filter, accumulating premultiplied channels to prevent dark fringes at transparent edges.
// Nearest-neighbour sampling is available for already pixelated art.
function resample({w,h,data},n,fit,sharp,cols=1,rows=1,tile=0){
    const iw=w/cols,ih=h/rows,left=(tile%cols)*iw,top=Math.floor(tile/cols)*ih;
    const scale=fit==='cover'?Math.max(n/iw,n/ih):Math.min(n/iw,n/ih);
    const dw=fit==='stretch'?n:Math.max(1,Math.round(iw*scale));
    const dh=fit==='stretch'?n:Math.max(1,Math.round(ih*scale));
    const dx=Math.floor((n-dw)/2),dy=Math.floor((n-dh)/2);
    const out=new Uint32Array(n*n);
    for(let y=Math.max(0,dy);y<Math.min(n,dy+dh);y++)for(let x=Math.max(0,dx);x<Math.min(n,dx+dw);x++){
        const l=(x-dx)*iw/dw,r=(x+1-dx)*iw/dw,t=(y-dy)*ih/dh,b=(y+1-dy)*ih/dh;
        if(sharp){
            const k=((top+Math.floor((t+b)/2))*w+left+Math.floor((l+r)/2))*4;
            out[y*n+x]=rgba(data[k],data[k+1],data[k+2],data[k+3]);
            continue;
        }
        let sumA=0,sumR=0,sumG=0,sumB=0;
        for(let v=Math.floor(t);v<Math.min(ih,Math.ceil(b));v++){
            const height=Math.min(b,v+1)-Math.max(t,v);
            for(let u=Math.floor(l);u<Math.min(iw,Math.ceil(r));u++){
                const k=((v+top)*w+u+left)*4;
                const weight=height*(Math.min(r,u+1)-Math.max(l,u))*data[k+3];
                sumR+=weight*data[k];sumG+=weight*data[k+1];sumB+=weight*data[k+2];sumA+=weight;
            }
        }
        if(sumA>0)out[y*n+x]=rgba(Math.round(sumR/sumA),Math.round(sumG/sumA),Math.round(sumB/sumA),int(sumA/((r-l)*(b-t)),0,255));
    }
    return frame(out);
}
// A single uncompressed DEFLATE block suffices for the largest supported 64 x 64 RGBA frame.
// The resulting PNG has no source metadata, colour correction tag or hidden transparent RGB.
function pngBlob(pixels,n){
    const u32=v=>new Uint8Array([v>>>24,v>>>16,v>>>8,v]);
    function chunk(key,data){
        const inner=new Uint8Array(data.length+4);inner.set(new TextEncoder().encode(key));inner.set(data,4);
        return [u32(data.length),inner,u32(crc32(inner))];
    }
    const raw=new Uint8Array(n*(1+4*n));
    let index=0;
    for(let y=0;y<n;y++){
        raw[index++]=0;for(let x=0;x<n;x++){raw.set(u32(pixels[y*n+x]),index);index+=4;}
    }
    const len=raw.length;
    const deflated=new Uint8Array(len+11);deflated.set([120,1,1,len,len>>>8,~len,~len>>>8]);deflated.set(raw,7);
    let a=1,b=0;for(const byte of raw){a=(a+byte)%65521;b=(a+b)%65521;}
    deflated.set(u32((b<<16)|a),len+7);
    const ihdr=new Uint8Array([...u32(n),...u32(n),8,6,0,0,0]);
    return new Blob([new Uint8Array([137,80,78,71,13,10,26,10]),...chunk('IHDR',ihdr),...chunk('IDAT',deflated),...chunk('IEND',[])],{type:'image/png'});
}


// model.js
// Keep the controller small even on fully coloured 64 x 64 grids.
// Each drawing is a separate, readable StringValue. Its theoretical maximum is < 58 KiB.
const CONTROLLER="-- Grug Digital | Roblox Custom Cursor Maker\n-- Place the entire ScreenGui directly in StarterGui. Play with a free mouse.\n-- PixelData contains only visible RGBA colours and the pixel grid for each drawing.\n-- Each first line is a palette of RRGGBBAA words. Grid entries are 1-based hex\n-- palette indices, or a dot for an empty cell. No original files or remote assets.\n-- Timeline entries are {drawing number, hold in ticks}. Settings are in grid cells.\nlocal size, scale, hotX, hotY = __SETTINGS__\nlocal tracks = {\n__TRACKS__\n}\nlocal artCount = __COUNT__\n\nlocal Players = game:GetService(\"Players\")\nlocal Input = game:GetService(\"UserInputService\")\nlocal Run = game:GetService(\"RunService\")\nlocal GuiService = game:GetService(\"GuiService\")\nlocal VR = game:GetService(\"VRService\")\nlocal player = Players.LocalPlayer\nlocal playerGui = player:WaitForChild(\"PlayerGui\")\nlocal scripts = player:WaitForChild(\"PlayerScripts\")\nlocal link = script:WaitForChild(\"CursorGui\", 10)\nlocal gui = script.Parent:IsA(\"ScreenGui\") and script.Parent or (link and link.Value)\nif not gui or not gui:IsDescendantOf(playerGui) then return end\nif link and link.Value ~= gui then link.Value = gui end\nlocal root = gui:WaitForChild(\"Cursor\", 10)\nlocal data = gui:WaitForChild(\"PixelData\", 10)\nif not root or not data then return end\n\n-- Only the running, client-side controller moves. It must outlive its ScreenGui\n-- to restore the native pointer even when Roblox defers Destroying events.\n-- It disconnects and removes itself when this specific GUI is removed.\nif script.Parent == gui then script.Parent = scripts end\nif script:GetAttribute(\"CursorRunning\") then return end\nscript:SetAttribute(\"CursorRunning\", true)\n\nlocal connections = {}\nlocal stopped, focused, ready, building = false, true, false, false\nlocal ownsIcon, previousIcon = false, true\nlocal lastX, lastY, stateName, elapsed = nil, nil, nil, 0\nlocal hoverAge, hovered, moved = 1, false, true\nlocal pendingPress = false\nlocal pool, cells, art, rgb, transparency = {}, {}, {}, {}, {}\nlocal previous = nil\nlocal offsetX = hotX * scale + math.floor(scale / 2)\nlocal offsetY = hotY * scale + math.floor(scale / 2)\nlocal hasSink, noSink = pcall(function() return Enum.InputSink.None end)\n\nlocal function listen(signal, callback)\n    table.insert(connections, signal:Connect(callback))\nend\nlocal function release()\n    if ownsIcon then\n        ownsIcon = false\n        Input.MouseIconEnabled = previousIcon\n    end\n    if root.Visible then root.Visible = false end\n    lastX, lastY, stateName, elapsed = nil, nil, nil, 0\n    hoverAge, hovered, moved = 1, false, true\n    pendingPress = false\nend\nlocal function stop()\n    if stopped then return end\n    stopped = true\n    release()\n    for _, connection in ipairs(connections) do connection:Disconnect() end\n    table.clear(connections)\n    if script.Parent == scripts then script:Destroy() end\nend\nlocal function handleError(err)\n    if not stopped then\n        warn(\"Custom cursor stopped safely. \" .. tostring(err))\n        stop()\n    end\nend\nlocal function checkParent()\n    if not gui:IsDescendantOf(playerGui) or root.Parent ~= gui then stop() end\nend\nlocal function eligible()\n    return focused and gui.Enabled and Input.MouseEnabled\n        and Input.PreferredInput == Enum.PreferredInput.KeyboardAndMouse\n        and Input.MouseBehavior == Enum.MouseBehavior.Default\n        and not GuiService.MenuIsOpen and not VR.VREnabled\n        and not Input:GetFocusedTextBox() and (ownsIcon or Input.MouseIconEnabled)\nend\nlocal function passive(obj)\n    obj.BackgroundTransparency = 1\n    obj.BorderSizePixel = 0\n    obj.Active = false\n    obj.Selectable = false\n    obj.Interactable = false\n    if hasSink then obj.InputSink = noSink end\n    obj.Visible = false\nend\ngui.ScreenInsets = Enum.ScreenInsets.None\ngui.SafeAreaCompatibility = Enum.SafeAreaCompatibility.None\ngui.ClipToDeviceSafeArea = false\npassive(root)\nroot.Size = UDim2.fromOffset(size * scale, size * scale)\n\nlocal function prepare()\n    -- Spread setup work across heartbeats and leave the native cursor alone until ready.\n    local since = os.clock()\n    local function budget()\n        if os.clock() - since > 0.0015 then\n            Run.Heartbeat:Wait()\n            if stopped then error(\"Removed\") end\n            since = os.clock()\n        end\n    end\n    local used = {}\n    for i = 0, 255 do transparency[i] = 1 - i / 255 end\n    for index = 1, artCount do\n        local source = data:WaitForChild(\"Drawing\" .. index, 10)\n        assert(source, \"Missing drawing \" .. index)\n        local header, body = string.match(source.Value, \"^([^\\n]+)\\n(.+)$\")\n        assert(header and body, \"Incomplete drawing\")\n        local palette, pixels = {}, table.create(size * size, 0)\n        for s in string.gmatch(header, \"%S+\") do\n            local c = tonumber(s, 16)\n            assert(c and c % 256 > 0, \"Invalid colour\")\n            table.insert(palette, c)\n            if not rgb[c] then\n                rgb[c] = Color3.fromRGB(bit32.extract(c, 24, 8), bit32.extract(c, 16, 8), bit32.extract(c, 8, 8))\n            end\n            if #palette % 96 == 0 then budget() end\n        end\n        local at = 0\n        for token in string.gmatch(body, \"%S+\") do\n            at += 1\n            if token ~= \".\" then\n                local colour = palette[tonumber(token, 16)]\n                assert(colour, \"Invalid colour index\")\n                pixels[at], used[at] = colour, true\n            end\n            if at % 192 == 0 then budget() end\n        end\n        assert(at == size * size, \"Invalid grid size\")\n        art[index] = pixels\n        budget()\n    end\n    local initial = tracks.Idle.frames[1][1]\n    for i = 1, size * size do\n        if used[i] then\n            table.insert(cells, i)\n            local dot = Instance.new(\"Frame\")\n            dot.Name = \"Pixel\" .. i\n            passive(dot)\n            dot.Size = UDim2.fromOffset(scale, scale)\n            dot.Position = UDim2.fromOffset(((i - 1) % size) * scale, math.floor((i - 1) / size) * scale)\n            local first = art[initial][i]\n            if first ~= 0 then\n                dot.BackgroundColor3 = rgb[first]\n                dot.BackgroundTransparency = transparency[first % 256]\n                dot.Visible = true\n            end\n            dot.Parent = root\n            pool[i] = dot\n            if #cells % 32 == 0 then budget() end\n        end\n    end\n    -- Keep short change lists for normal animation steps. A jump across states or\n    -- a slow frame compares just the occupied cells, never replays missed frames.\n    for _, track in pairs(tracks) do\n        track.ticks = {}\n        local last = track.frames[#track.frames][1]\n        for _, step in ipairs(track.frames) do\n            local id = step[1]\n            step.from = last\n            if id ~= last then\n                local changed = {}\n                for j, i in ipairs(cells) do\n                    if art[id][i] ~= art[last][i] then table.insert(changed, i) end\n                    if j % 384 == 0 then budget() end\n                end\n                if #changed < #cells * 0.8 then step.changed = changed end\n            end\n            for _ = 1, step[2] do table.insert(track.ticks, step) end\n            last = id\n        end\n        budget()\n    end\n    previous = initial\n    ready = true\nend\n\nlocal function paint(step)\n    local id = step[1]\n    if id == previous then return end\n    local before, after = art[previous], art[id]\n    local indices = (step.from == previous and step.changed) or cells\n    for _, i in ipairs(indices) do\n        local v, old = after[i], (before and before[i]) or 0\n        if v ~= old then\n            local dot = pool[i]\n            if v == 0 then\n                dot.Visible = false\n            else\n                if bit32.rshift(v, 8) ~= bit32.rshift(old, 8) or old == 0 then dot.BackgroundColor3 = rgb[v] end\n                if v % 256 ~= old % 256 then dot.BackgroundTransparency = transparency[v % 256] end\n                if old == 0 then dot.Visible = true end\n            end\n        end\n    end\n    previous = id\nend\n\nlocal function visible(obj)\n    while obj and obj ~= playerGui do\n        if obj:IsA(\"GuiObject\") and not obj.Visible then return false end\n        if obj:IsA(\"CanvasGroup\") and obj.GroupTransparency >= 1 then return false end\n        if obj:IsA(\"LayerCollector\") and not obj.Enabled then return false end\n        obj = obj.Parent\n    end\n    return obj == playerGui\nend\nlocal function overButton(x, y)\n    -- The overlay is in raw screen space. Hit testing instead expects inset-relative GUI coordinates.\n    local inset = GuiService:GetGuiInset()\n    local hits = playerGui:GetGuiObjectsAtPosition(x - inset.X, y - inset.Y)\n    local cover = nil\n    for _, obj in ipairs(hits) do\n        if not obj:IsDescendantOf(gui) and visible(obj) then\n            if obj:IsA(\"GuiButton\") then\n                if cover and not cover:IsDescendantOf(obj) then return false end\n                return obj.Active and obj.Interactable\n            end\n            if obj:IsA(\"TextBox\") and obj.Interactable then return false end\n            if (hasSink and obj.InputSink ~= noSink) or obj.Active then return false end\n            -- Opaque decoration inside a button is fine. Unrelated solid panels cover it.\n            if not cover and obj.BackgroundTransparency == 0 then cover = obj end\n        end\n    end\n    return false\nend\n\nlocal function render(dt)\n    if stopped then return end\n    if not eligible() then\n        if ownsIcon or root.Visible then release() end\n        return\n    end\n    if not ready then\n        if not building then\n            building = true\n            task.defer(function()\n                local ok, err = pcall(prepare)\n                if not ok then handleError(err) end\n            end)\n        end\n        return\n    end\n    local point = Input:GetMouseLocation()\n    local x, y = math.floor(point.X), math.floor(point.Y)\n    local bounds = gui.AbsoluteSize\n    if x < 0 or y < 0 or x >= bounds.X or y >= bounds.Y then\n        if ownsIcon then release() end\n        return\n    end\n    if lastX ~= x or lastY ~= y then\n        root.Position = UDim2.fromOffset(x - offsetX, y - offsetY)\n        lastX, lastY, moved = x, y, true\n    end\n    local pressed = pendingPress or Input:IsMouseButtonPressed(Enum.UserInputType.MouseButton1)\n    pendingPress = false\n    hoverAge += dt\n    if not pressed and (stateName == \"Press\" or (moved and hoverAge >= 1/60) or hoverAge >= 0.1) then\n        hovered, hoverAge, moved = overButton(x, y), 0, false\n    end\n    local choice = (pressed and \"Press\") or (hovered and \"Hover\") or \"Idle\"\n    local nextState = tracks[choice] and choice or \"Idle\"\n    local track = tracks[nextState]\n    if nextState ~= stateName then\n        stateName, elapsed = nextState, 0\n    else\n        elapsed = (elapsed + dt) % (#track.ticks / track.fps)\n    end\n    local tick = math.floor(elapsed * track.fps + 1e-8) % #track.ticks + 1\n    local step = track.ticks[tick]\n    if previous ~= step[1] then paint(step) end\n    if not ownsIcon then\n        root.Visible = true\n        previousIcon = Input.MouseIconEnabled\n        ownsIcon = true\n        Input.MouseIconEnabled = false\n    end\nend\n\nlisten(gui.Destroying, stop)\nlisten(gui.AncestryChanged, checkParent)\nlisten(root.AncestryChanged, checkParent)\nlisten(script.Destroying, release)\nlisten(Input.InputBegan, function(input)\n    -- Even a click completed between two renders shows one press frame.\n    if ready and ownsIcon and input.UserInputType == Enum.UserInputType.MouseButton1 then pendingPress = true end\nend)\nlisten(Input.WindowFocusReleased, function() focused = false release() end)\nlisten(Input.WindowFocused, function() focused = true end)\nlisten(gui:GetPropertyChangedSignal(\"Enabled\"), function() if not gui.Enabled then release() end end)\nlisten(Input:GetPropertyChangedSignal(\"MouseBehavior\"), function()\n    if Input.MouseBehavior ~= Enum.MouseBehavior.Default then release() end\nend)\nlisten(Input:GetPropertyChangedSignal(\"PreferredInput\"), function()\n    if Input.PreferredInput ~= Enum.PreferredInput.KeyboardAndMouse then release() end\nend)\nlisten(Run.PreRender, function(dt)\n    local ok, err = pcall(render, dt)\n    if not ok then handleError(err) end\nend)\n\n";
function encodeDrawing(pixels,n){
    const index=new Map(),palette=[],rows=[];
    for(let y=0;y<n;y++){
        const row=[];
        for(let x=0;x<n;x++){
            const c=pixels[y*n+x];
            if(!(c&255)){row.push('.');continue;}
            if(!index.has(c)){palette.push(hex(c));index.set(c,hex(palette.length,1));}
            row.push(index.get(c));
        }
        rows.push(row.join(' '));
    }
    if(!palette.length)throw Error('Each exported frame needs at least one visible pixel.');
    return [palette.join(' '),...rows].join('\n');
}
function makeModel(p){
    const drawings=new Map(),tracks=[];
    p.states.forEach((s,i)=>{
        if(!s)return;
        const entries=s.frames.map(f=>{
            const data=encodeDrawing(f.pixels,p.n);
            if(!drawings.has(data))drawings.set(data,drawings.size+1);
            return '{'+drawings.get(data)+', '+f.hold+'}';
        });
        tracks.push('    '+STATES[i]+' = {fps = '+s.fps+', frames = {'+entries.join(', ')+'}},');
    });
    const source=CONTROLLER.replace('__SETTINGS__',[p.n,p.scale,p.x,p.y].join(', '))
        .replace('__COUNT__',drawings.size).replace('__TRACKS__',tracks.join('\n'));
    if(source.includes(']]>'))throw Error('The controller cannot be encoded.');
    let referent=0;
    const xml=['<roblox version="4">'];
    function open(kind,name,properties=[],level=1){
        const ws='  '.repeat(level);
        xml.push(ws+'<Item class="'+kind+'" referent="'+(++referent)+'">',ws+'  <Properties>',
            ws+'    <string name="Name">'+name+'</string>',...properties.map(prop=>ws+'    '+prop),ws+'  </Properties>');
    }
    const close=(level=1)=>xml.push('  '.repeat(level)+'</Item>');
    const prop=(tag,key,value)=>'<'+tag+' name="'+key+'">'+value+'</'+tag+'>';
    const dim=p.n*p.scale;
    open('ScreenGui','GrugCustomCursor',[
        prop('bool','ClipToDeviceSafeArea',false),prop('int','DisplayOrder',10000),
        prop('bool','Enabled',true),prop('bool','ResetOnSpawn',false),prop('token','SafeAreaCompatibility',0),
        prop('token','ScreenInsets',0),prop('token','ZIndexBehavior',1)
    ]);
    open('Frame','Cursor',[
        prop('bool','Active',false),prop('float','BackgroundTransparency',1),prop('int','BorderSizePixel',0),
        prop('bool','Interactable',false),prop('bool','Selectable',false),
        prop('UDim2','Size','<XS>0</XS><XO>'+dim+'</XO><YS>0</YS><YO>'+dim+'</YO>'),prop('bool','Visible',false)
    ],2);close(2);
    open('Folder','PixelData',[],2);
    drawings.forEach((index,data)=>{
        open('StringValue','Drawing'+index,[prop('string','Value',data)],3);close(3);
    });
    close(2);
    open('LocalScript','GrugCursorController',[
        prop('bool','Disabled',false),prop('ProtectedString','Source','<![CDATA['+source+']]>')
    ],2);
    open('ObjectValue','CursorGui',[prop('Ref','Value',1)],3);close(3);close(2);close();
    xml.push('</roblox>','');
    const result=xml.join('\n');
    const parsed=new DOMParser().parseFromString(result,'application/xml');
    if(parsed.getElementsByTagName('parsererror').length||parsed.getElementsByTagName('ProtectedString')[0]?.textContent!==source)
        throw Error('The model failed its XML check. Save your project and try again.');
    return result;
}
function download(name,blob){
    const a=make('a'),url=URL.createObjectURL(blob);
    a.href=url;a.download=name;
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
}


// scene.js
function landscape(){
    const ctx=$('landscape').getContext('2d'),W=144,H=88;
    const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h);};
    const sky='#303D9D',far='#4B5DCA',near='#252968';
    rect(0,0,W,H,sky);
    rect(0,34,W,54,'#4658BF');rect(0,46,W,42,'#6E82D7');rect(0,59,W,29,'#9CA7ED');
    function star(x,y,r,c){
        rect(x-r,y,r*2+1,1,c);rect(x,y-r,1,2*r+1,c);
    }
    for(const [x,y,r] of [[8,17,0],[17,9,1],[33,18,0],[9,34,1],[27,31,0],[74,17,0],[81,7,1],[99,11,0],[94,22,1],[112,7,0],[130,8,0],[137,20,1],[119,29,0],[109,21,0],[49,6,0],[60,11,1],[42,26,1],[86,29,0],[106,34,0],[112,41,1],[64,24,0],[51,31,0]])star(x,y,r,r?'#FFF6C2':'#A2BCF7');
    const disk=(x,y,r,c)=>{for(let d=-r;d<=r;d++){const a=Math.floor(Math.sqrt(r*r-d*d));rect(x-a,y+d,2*a+1,1,c);}};
    disk(121,16,8,'#FFC833');disk(122,15,7,'#FFF1B2');disk(125,13,7,sky);
    star(126,15,1,'#FFFFFF');
    function cloud(x,y,c){
        rect(x,y,25,2,c);rect(x+3,y-2,17,3,c);rect(x+7,y-4,8,2,c);rect(x+10,y-6,3,2,c);
    }
    cloud(-4,26,'#5067C6');cloud(25,43,'#778EDE');cloud(112,43,'#778EDE');cloud(49,56,'#899DE2');
    function peak(x,y,height,c,shade,snow){
        for(let j=0;j<height;j++){
            const side=Math.floor(j*.87);
            rect(x-side,y+j,side+1,1,c);rect(x+1,y+j,side,1,shade);
            if(snow&&j<5)rect(x-side,y+j,side*2+1,1,snow);
        }
    }
    peak(9,40,40,far,'#3944A3','#A7BCF9');
    peak(36,52,33,far,'#3B4DAB');peak(111,52,40,far,'#3B4DAB');peak(139,32,55,far,'#3944A3','#A7BCF9');
    peak(2,52,35,near,'#1C2152');peak(24,59,36,near,'#1F2150');
    peak(118,66,34,near,'#1C2152');peak(144,52,40,near,'#1C2152');
    for(let y=70;y<88;y++)rect(0,y,W,1,y%3?'#475DBC':'#5977DA');
    for(let i=0;i<17;i++)rect(47+(i*13%52),72+i%16,2+i%7,1,'#93BAFE');
    function tree(x,y,s){
        rect(x-1,y-13*s,2,13*s,'#1C173D');
        for(let a=0;a<3;a++)for(let b=0;b<4+a;b++){
            const z=Math.floor(b*.77)+1;
            rect(x-z*s,y-17*s+(a*4+b)*s,z*s+1,s,'#287F74');
            rect(x+1,y-17*s+(a*4+b)*s,z*s,s,'#135063');
        }
    }
    function island(x,y,w){
        rect(x+3,y+3,w-6,25,'#241936');rect(x,y+2,w,8,'#433150');
        for(let j=0;j<w-3;j+=5)rect(x+j,y+6,3,4+(j*3)%5,'#62435A');
        rect(x-1,y,w+2,3,'#9BE338');rect(x-1,y+3,w+2,2,'#2C7D46');
        for(let j=1;j<w-2;j+=6){rect(x+j,y+3,2+j%3,3,'#2C7D46');rect(x+j,y,3,1,'#E3F8C8');}
        for(let j=0;j<w-9;j+=12){rect(x+j+2,y-3,1,3,'#9BE338');rect(x+j+1,y-4,3,2,j%5?'#FF8FC2':'#FFC833');}
    }
    tree(12,69,2);tree(30,69,1);tree(115,75,1);tree(135,75,2);
    island(-4,68,44);island(37,76,18);island(103,74,48);
}
function tester(){
    const scene=$('scene'),ptr=$('pointer'),btn=$('target'),motion=$('motion'),badge=$('previewState');
    let inside=false,held=false,hover=false,keyHeld=false,bg=0,last=null,start=0,stateKey=-1;
    let moving=!matchMedia('(prefers-reduced-motion: reduce)').matches;
    let px=0,py=0,trackId=-1;
    function showMotion(){
        motion.setAttribute('aria-pressed',String(moving));
        motion.title=moving?'Pause live preview':'Play live preview';
        motion.setAttribute('aria-label',motion.title);
        motion.textContent=moving?'Pause':'Play';
    }
    function update(now=performance.now()){
        const choice=held||keyHeld?2:hover?1:inside?0:active;
        const si=model.states[choice]?choice:0,s=track(model,si);
        if(badge.textContent!==STATES[choice])badge.textContent=STATES[choice];
        if(scene.dataset.active!==STATES[choice])scene.dataset.active=STATES[choice];
        const down=String((held&&hover)||keyHeld);
        if(scene.dataset.down!==down)scene.dataset.down=down;
        if(stateKey!==si){start=now;stateKey=si;}
        const f=moving?s.frames[indexAt(s,(now-start)/1000)]:s.frames[!inside&&si===(model.states[active]?active:0)?Math.min(selected,s.frames.length-1):0];
        if(f!==last){
            last=f;paintCanvas(ptr,f.pixels,model.n);
            const dim=model.n*model.scale;
            ptr.style.width=ptr.style.height=dim+'px';
            ptr.hidden=!f.pixels.some(Boolean);
            position();
        }
        scene.classList.toggle('tracking',inside&&!ptr.hidden);
    }
    function position(){
        const {n,scale,x,y}=model,sz=n*scale;
        const off=val=>val*scale+Math.floor(scale/2);
        const atX=inside?Math.round(px)-off(x):Math.max(0,Math.min(scene.clientWidth-sz-6,Math.round(.66*scene.clientWidth)));
        const atY=inside?Math.round(py)-off(y):Math.max(0,Math.min(scene.clientHeight-sz-6,Math.round(scene.clientHeight*.55)));
        ptr.style.transform='translate('+atX+'px,'+atY+'px)';
    }
    function input(e){
        if(!e.isPrimary)return;
        const r=scene.getBoundingClientRect(),b=btn.getBoundingClientRect();
        px=e.clientX-r.left;py=e.clientY-r.top;
        inside=px>=0&&py>=0&&px<r.width&&py<r.height;
        held=inside&&Boolean(e.buttons&1);
        hover=inside&&e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom;
        if(e.pointerType==='touch'&&e.type==='pointerup'){reset();return;}
        position();update();
    }
    function reset(){inside=false;held=hover=keyHeld=false;trackId=-1;position();update();}
    for(const type of ['pointerenter','pointermove','pointerdown','pointerup']){
        scene.addEventListener(type,e=>{
            if(e.type==='pointerdown'&&e.isPrimary)trackId=e.pointerId;
            input(e);
        });
    }
    scene.addEventListener('pointerleave',reset);scene.addEventListener('pointercancel',reset);
    window.addEventListener('pointerup',e=>{if(e.pointerId===trackId&&!scene.contains(e.target))reset();});
    window.addEventListener('blur',reset);
    btn.addEventListener('keydown',e=>{if(e.code==='Space'||e.key==='Enter'){keyHeld=true;update();}});
    btn.addEventListener('keyup',()=>{keyHeld=false;update();});
    btn.addEventListener('blur',()=>{keyHeld=false;update();});
    scene.addEventListener('contextmenu',e=>e.preventDefault());
    $('background').onclick=()=>{
        bg=(bg+1)%3;scene.dataset.bg=bg;$('landscape').hidden=bg!==0;
        $('background').textContent='Scene';
    };
    motion.onclick=()=>{moving=!moving;start=performance.now();showMotion();update();};
    new ResizeObserver(position).observe(scene);
    const touch=matchMedia('(hover: none) and (pointer: coarse)');
    function updateTip(){
        $('testTip').textContent=touch.matches?'Hold Play to test a press.':'Hover over Play, then hold.';
    }
    touch.addEventListener?.('change',updateTip);
    updateTip();landscape();showMotion();update();
    return {update,reset:()=>{last=null;stateKey=-1;update();},refresh:()=>{last=null;update();},
        get animate(){return moving&&track(model,stateKey<0?0:stateKey).frames.length>1;}};
}


// editor.js
let model=starter(168),active=0,selected=0;
let ink=0x9BE338FF,tool='pencil',brush=1,showGrid=true;
let live,board,playing=false,playIndex=0,playStart=0;
const past=[],future=[];
const current=()=>track(model,active);
const chosen=()=>current().frames[selected];
const frameIndex=()=>playing?playIndex:selected;
const displayed=()=>current().frames[frameIndex()]||chosen();
const snapshot=()=>({model,active,selected});
function restore(entry){
    const resize=entry.model.n!==model.n;
    ({model,active,selected}=entry);
    if(resize)board.fit();
}
function remember(before){
    past.push(before);future.length=0;
    if(past.length>48)past.shift();
    // Entries share unchanged pixel arrays. Cap the aggregate undo buffer even after repeated large imports.
    let bytes=0;
    const seen=new Set();
    for(let k=past.length-1;k>=0;k--){
        for(const s of past[k].model.states)if(s)for(const f of s.frames)if(!seen.has(f.pixels)){
            bytes+=f.pixels.byteLength;seen.add(f.pixels);
        }
        if(bytes>12*1024*1024){past.splice(0,k+1);break;}
    }
}
function undoAction(reverse=false){
    if(board.busy)return;
    const from=reverse?future:past,to=reverse?past:future;
    if(!from.length)return;
    stopPlay();to.push(snapshot());restore(from.pop());clearMessage();render();
}
function copyModel(){model={...model,states:model.states.slice()};}
function detach(replacePixels=false){
    const s=current();model.example=false;model.states[active]=state(s.frames.slice(),s.fps);
    if(replacePixels)current().frames[selected]=cloneFrame(chosen());
    return current();
}
function change(fn){
    if(board.busy)return;
    stopPlay(true);clearMessage();
    const before=snapshot();copyModel();
    try{
        if(fn()===false){restore(before);render();return;}
        remember(before);render();
    }catch(err){restore(before);render();message(err.message);}
}
function newDesign(p){
    change(()=>{model=p;active=selected=0;board.fit();});
    setTool('pencil');
}
function pickFrame(i){
    if(board.busy||i<0||i>=current().frames.length)return;
    stopPlay();selected=i;clearMessage();render();
}
function pickState(i,frameIndex=0){
    if(board.busy)return;
    stopPlay();active=i;selected=frameIndex;clearMessage();render();
}
function modifyFrames(action,to=0){
    change(()=>{
        const s=detach(),fs=s.frames;
        if(action==='duplicate'||action==='add'){
            if(fs.length>=MAX_FRAMES)return false;
            const f=action==='duplicate'?cloneFrame(chosen()):blank(model.n);
            fs.splice(++selected,0,f);
        }else if(action==='delete'){
            if(fs.length===1)return false;
            fs.splice(selected,1);selected=Math.min(fs.length-1,selected);
        }else if(action==='move'){
            if(to<0||to>=fs.length||to===selected)return false;
            fs.splice(to,0,...fs.splice(selected,1));selected=to;
        }
    });
}
function setInk(color,switchTool=true){
    if(!(color&255)){setTool('erase');return;}
    ink=color>>>0;
    if(switchTool&&tool!=='pencil'&&tool!=='fill')setTool('pencil');
    syncInk();
}
function setTool(name){
    if(board?.busy)return;
    pauseForEdit();
    tool=name;all('[data-tool]').forEach(b=>pressed(b,b.dataset.tool===name));
    pressed($('setHot'),name==='hotspot');board.unpan();board.draw();
}
function stopPlay(keep=false){
    if(!playing)return;
    playing=false;
    if(keep)selected=playIndex;
    if($('play'))syncPlay();
}
function pauseForEdit(){
    if(playing){stopPlay(true);render();}
}
function togglePlay(){
    if(board.busy||current().frames.length===1)return;
    if(playing){stopPlay(true);render();return;}
    playing=true;playIndex=0;playStart=performance.now();
    board.draw();syncPlay();previewSelection();
}
function setupBoard(){
    const canvas=$('board'),ctx=canvas.getContext('2d',{alpha:false});
    const stamp=make('canvas'),paper=make('canvas');
    let paperKey='';
    let zoom=1,ox=0,oy=0,pan=false,cursor=null,stroke=null,pinch=null,keyboard=false;
    const pointers=new Map();
    function displayZoom(){
        $('zoom').textContent=Number(zoom.toFixed(1))+'×';
        $('out').disabled=zoom===1;$('in').disabled=zoom===8;
        if(zoom===1)pan=false;pressed($('pan'),pan);$('pan').disabled=zoom===1;
        canvas.dataset.cursor=pan?'pan':tool;
    }
    function limits(){
        const max=model.n*(1-1/zoom);
        ox=clamp(ox,0,max);oy=clamp(oy,0,max);
    }
    function scaleAt(factor,ax=.5,ay=.5){
        if(stroke)return;
        const z=clamp(factor,1,8);
        ox+=model.n*ax*(1/zoom-1/z);oy+=model.n*ay*(1/zoom-1/z);zoom=z;
        limits();displayZoom();draw();
    }
    function position(p){
        const r=canvas.getBoundingClientRect();
        const u=(p.clientX-r.left)/r.width,v=(p.clientY-r.top)/r.height;
        const x=Math.floor(ox+u*model.n/zoom),y=Math.floor(oy+v*model.n/zoom);
        return {u,v,x:int(x,0,model.n-1),y:int(y,0,model.n-1),inside:u>=0&&u<1&&v>=0&&v<1};
    }
    function draw(){
        const n=model.n;
        const w=clamp(Math.round(canvas.getBoundingClientRect().width*Math.min(3,devicePixelRatio||1)),1,2048);
        if(w!==canvas.width||w!==canvas.height){canvas.width=w;canvas.height=w;}
        ctx.imageSmoothingEnabled=false;
        const size=w*zoom/n;
        const X=i=>Math.round((i-ox)*size),Y=i=>Math.round((i-oy)*size);
        // Rebuild the checkerboard only when the viewport changes.
        const key=[w,n,zoom,ox,oy].join();
        if(paperKey!==key){
            paperKey=key;
            if(paper.width!==w||paper.height!==w){paper.width=w;paper.height=w;}
            const paperCtx=paper.getContext('2d',{alpha:false});
            paperCtx.fillStyle='#F7F7F5';paperCtx.fillRect(0,0,w,w);
            const check=(n>=48&&zoom<=2)?2:1;
            paperCtx.fillStyle='#E9E9E5';
            const bx=Math.floor(ox/check)*check,by=Math.floor(oy/check)*check;
            for(let y=by;y<oy+n/zoom;y+=check)for(let x=bx;x<ox+n/zoom;x+=check){
                if(((x+y)/check)%2)paperCtx.fillRect(X(x),Y(y),X(x+check)-X(x),Y(y+check)-Y(y));
            }
        }
        ctx.drawImage(paper,0,0);
        paintCanvas(stamp,displayed().pixels,n);
        ctx.drawImage(stamp,X(0),Y(0),X(n)-X(0),Y(n)-Y(0));
        if(showGrid&&!playing){
            ctx.fillStyle='rgba(31,26,23,.115)';
            const lw=Math.max(1,Math.round(w/730));
            for(let i=1;i<n;i++){ctx.fillRect(X(i),0,lw,w);ctx.fillRect(0,Y(i),w,lw);}
        }
        if(tool==='hotspot'&&!playing){
            const cx=(X(model.x)+X(model.x+1))*.5,cy=(Y(model.y)+Y(model.y+1))*.5;
            const radius=Math.max(size*.61,w*.017);
            ctx.beginPath();ctx.arc(cx,cy,radius,0,Math.PI*2);
            ctx.moveTo(cx-radius*1.65,cy);ctx.lineTo(cx+radius*1.65,cy);
            ctx.moveTo(cx,cy-radius*1.65);ctx.lineTo(cx,cy+radius*1.65);
            ctx.strokeStyle='#1F1A17';ctx.lineWidth=Math.max(3,w/125);ctx.stroke();
            ctx.strokeStyle='#FF8FC2';ctx.lineWidth=Math.max(1,w/222);ctx.stroke();
        }
        if(cursor&&cursor.inside&&!pan&&!playing&&!pinch){
            const count=tool==='pencil'||tool==='erase'?brush:1;
            const shift=Math.floor((count-1)/2);
            const x=X(Math.max(0,cursor.x-shift)),y=Y(Math.max(0,cursor.y-shift));
            const x2=X(Math.min(n,cursor.x-shift+count)),y2=Y(Math.min(n,cursor.y-shift+count));
            if(tool==='pencil'&&!stroke){ctx.fillStyle=colorCSS(ink);ctx.globalAlpha=.45;ctx.fillRect(x,y,x2-x,y2-y);ctx.globalAlpha=1;}
            ctx.lineWidth=Math.max(2,w/160);ctx.strokeStyle='#FFFFFF';ctx.strokeRect(x,y,x2-x,y2-y);
            ctx.lineWidth=Math.max(1,w/350);ctx.strokeStyle='#1F1A17';ctx.strokeRect(x,y,x2-x,y2-y);
        }
        $('position').textContent=cursor?.inside&&!pan?'X '+cursor.x+'  Y '+cursor.y:n+' × '+n;
        canvas.setAttribute('aria-label',n+' by '+n+' pixel canvas, '+STATES[active]+', frame '+((playing?playIndex:selected)+1));
    }
    function dab(x,y,c){
        const f=chosen(),n=model.n,shift=Math.floor((brush-1)/2);
        for(let j=0;j<brush;j++)for(let i=0;i<brush;i++){
            const u=x+i-shift,v=y+j-shift;
            if(u<0||v<0||u>=n||v>=n)continue;
            if(f.pixels[v*n+u]!==c){f.pixels[v*n+u]=c;stroke.dirty=true;}
        }
    }
    function apply(pos,initial=false){
        if(!stroke)return;
        const {x,y}=pos,{kind,start,last}=stroke,n=model.n;
        if(kind==='pan'){
            ox=stroke.ox+(start.u-pos.u)*n/zoom;oy=stroke.oy+(start.v-pos.v)*n/zoom;limits();
        }else if(kind==='hotspot'){
            model.x=x;model.y=y;
            $('hotX').value=x;$('hotY').value=y;
            stroke.dirty=x!==stroke.before.model.x||y!==stroke.before.model.y;
        }else if(kind==='fill'){
            if(initial)stroke.dirty=flood(chosen().pixels,n,x,y,ink);
        }else if(kind==='move'){
            const dx=x-start.x,dy=y-start.y;
            const source=track(stroke.before.model,active).frames[selected].pixels,dst=chosen().pixels;
            dst.fill(0);
            for(let j=0;j<n;j++)for(let i=0;i<n;i++){
                const u=i+dx,v=j+dy;
                if(u>=0&&v>=0&&u<n&&v<n)dst[v*n+u]=source[j*n+i];
            }
            stroke.dirty=dx!==0||dy!==0;
        }else if(pos.inside){
            const drawAt=(u,v)=>dab(u,v,kind==='erase'?0:ink);
            if(last.inside)drawLine(last.x,last.y,x,y,drawAt);else drawAt(x,y);
        }
        stroke.last=pos;draw();
        if(stroke.dirty){live.refresh();refreshThumbnail();}
    }
    function begin(pos,kind,id){
        if(playing){stopPlay(true);render();}
        clearMessage();
        if(kind==='pick'){
            const c=chosen().pixels[pos.y*model.n+pos.x];
            setInk(c);draw();return;
        }
        stroke={start:pos,last:pos,kind,id,before:snapshot(),dirty:false,ox,oy};
        if(kind!=='pan'){copyModel();if(kind!=='hotspot')detach(true);}
        apply(pos,true);
    }
    function finish(cancel=false){
        if(!stroke)return;
        const s=stroke;stroke=null;
        if(s.kind==='pan'){draw();return;}
        if(cancel||!s.dirty)restore(s.before);else remember(s.before);
        render();
    }
    function pinchValues(){
        const [a,b]=pointers.values(),d=Math.hypot(a.u-b.u,a.v-b.v);
        return {u:(a.u+b.u)/2,v:(a.v+b.v)/2,d:Math.max(.01,d)};
    }
    canvas.addEventListener('pointerdown',e=>{
        if(e.button!==0&&e.button!==1&&e.button!==2)return;
        e.preventDefault();canvas.focus({preventScroll:true});keyboard=false;
        const pos=position(e);pointers.set(e.pointerId,pos);
        canvas.setPointerCapture(e.pointerId);
        if(pointers.size>=2){
            finish(true);cursor=null;
            pinch={...pinchValues(),ox,oy,zoom};draw();return;
        }
        if(pinch||stroke)return;
        cursor=pos;begin(pos,(e.button===1||pan)?'pan':e.button===2?'erase':e.altKey?'pick':tool,e.pointerId);
    });
    canvas.addEventListener('pointermove',e=>{
        const pos=position(e);keyboard=false;
        if(pointers.has(e.pointerId))pointers.set(e.pointerId,pos);
        if(pinch){
            if(pointers.size>=2){
                const p=pinchValues();zoom=clamp(pinch.zoom*p.d/pinch.d,1,8);
                ox=pinch.ox+model.n*(pinch.u/pinch.zoom-p.u/zoom);
                oy=pinch.oy+model.n*(pinch.v/pinch.zoom-p.v/zoom);
                limits();displayZoom();draw();
            }
            return;
        }
        if(stroke&&stroke.id!==e.pointerId)return;
        if(!stroke&&cursor&&pos.x===cursor.x&&pos.y===cursor.y&&pos.inside===cursor.inside)return;
        cursor=pos;
        if(stroke)apply(pos);else draw();
    });
    function end(e){
        if(!pointers.has(e.pointerId))return;
        pointers.delete(e.pointerId);
        if(pinch){if(!pointers.size){pinch=null;draw();}return;}
        if(stroke?.id===e.pointerId){
            if(e.type==='pointerup')apply(position(e));
            finish(e.type==='pointercancel');
        }
        if(e.pointerType!=='mouse'){cursor=null;draw();}
    }
    ['pointerup','pointercancel','lostpointercapture'].forEach(type=>canvas.addEventListener(type,end));
    canvas.addEventListener('contextmenu',e=>e.preventDefault());
    canvas.addEventListener('pointerleave',()=>{if(!stroke&&!keyboard){cursor=null;draw();}});
    canvas.addEventListener('blur',()=>{keyboard=false;cursor=null;draw();});
    window.addEventListener('blur',()=>{pointers.clear();pinch=null;cursor=null;finish();draw();});
    canvas.addEventListener('keydown',e=>{
        if(stroke||pinch||e.ctrlKey||e.metaKey||e.altKey)return;
        const arrows={ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowRight:[1,0],ArrowDown:[0,1]};
        if(!arrows[e.key]&&e.key!==' '&&e.key!=='Enter')return;
        e.preventDefault();e.stopPropagation();keyboard=true;
        const [dx,dy]=arrows[e.key]||[0,0];
        const n=model.n,step=e.shiftKey?4:1;
        const x=int((cursor?.x??model.x)+dx*step,0,n-1),y=int((cursor?.y??model.y)+dy*step,0,n-1);
        ox=clamp(ox,x+1-n/zoom,x);oy=clamp(oy,y+1-n/zoom,y);limits();
        cursor={x,y,u:(x-ox+.5)*zoom/n,v:(y-oy+.5)*zoom/n,inside:true};
        if(!arrows[e.key]){begin(cursor,tool,0);finish();}
        draw();
    });
    $('pan').onclick=()=>{if(zoom>1){pan=!pan;displayZoom();draw();}};
    $('grid').onclick=()=>{showGrid=!showGrid;pressed($('grid'),showGrid);draw();};
    $('in').onclick=()=>scaleAt(zoom*2);$('out').onclick=()=>scaleAt(zoom/2);$('zoom').onclick=()=>scaleAt(1);
    new ResizeObserver(draw).observe(canvas);displayZoom();
    return {draw,get busy(){return Boolean(stroke||pinch);},unpan(){pan=false;displayZoom();},
        fit(){cursor=null;pan=false;zoom=1;ox=oy=0;displayZoom();draw();},cancel(){finish(true);}};
}


// ui.js
function pressed(button,value){
    const state=String(value);
    if(button.getAttribute('aria-pressed')!==state)button.setAttribute('aria-pressed',state);
}
const message=text=>{$('message').textContent=text;};
const clearMessage=()=>message('');
const dialogOpen=()=>document.querySelector('dialog[open]');
function showDialog(id){
    if(board.busy)return;
    const dialog=$(id);if(dialogOpen()===dialog)return;
    pauseForEdit();
    dialogOpen()?.close();
    dialog.showModal();dialog.scrollTop=0;
}
all('[data-close]').forEach(btn=>btn.onclick=()=>btn.closest('dialog').close());
all('dialog').forEach(d=>{
    d.addEventListener('click',e=>{
        if(e.target!==d||e.detail===0)return;
        const r=d.getBoundingClientRect();
        if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
    });
});
function syncPlay(){
    const btn=$('play');
    pressed(btn,playing);btn.disabled=current().frames.length<2;
    btn.title=playing?'Pause on this frame':'Play on canvas (Space)';
    btn.setAttribute('aria-label',playing?'Pause animation':'Play animation');
    btn.textContent=playing?'Pause':'Play';
    if(!playing)all('.frameChoice.running').forEach(b=>b.classList.remove('running'));
}
function syncInk(){
    const color='#'+hex(ink).slice(0,6);
    $('hex').value=color;$('color').value=color;$('colorWell').style.background=color;
    $('opacity').value=ink&255;
    $('opacityPct').textContent=(ink&255)===1?'<1%':Math.round((ink&255)*100/255)+'%';
    all('.swatch').forEach(b=>pressed(b,b.dataset.color===color));
}
function updatePalette(){
    const box=$('colors'),idx=$('palette').selectedIndex;
    let colors=PALETTES[idx];
    if(!colors){
        const counts=new Map();
        chosen().pixels.forEach(v=>{
            if(v){const key=hex(v).slice(0,6);counts.set(key,(counts.get(key)||0)+1);}
        });
        colors=Array.from(counts.keys()).sort((a,b)=>counts.get(b)-counts.get(a)).slice(0,16);
        if(!colors.length)colors=[hex(ink).slice(0,6)];
    }
    if(box.dataset.current!==colors.join()){
        box.dataset.current=colors.join();
        box.replaceChildren(...colors.map(c=>{
            const b=make('button','swatch');
            b.title='#'+c;b.dataset.color='#'+c;b.style.setProperty('--paint',b.dataset.color);
            b.setAttribute('aria-label','Color #'+c);
            b.onclick=()=>setInk((parseColor(c)*256+(ink&255))>>>0);
            return b;
        }));
    }
    syncInk();
}
function refreshThumbnail(){
    const c=$('frames').children[selected]?.querySelector('canvas');
    if(c)paintCanvas(c,chosen().pixels,model.n);
}
function previewSelection(){
    const pos=frameIndex();
    const disable=(id,on)=>{const b=$(id);if(b.disabled!==on)b.disabled=on;};
    disable('left',pos===0);disable('right',pos===current().frames.length-1);
    disable('clear',!displayed().pixels.some(Boolean));
    if($('hold').value!==String(displayed().hold))$('hold').value=displayed().hold;
    $('frameCount').textContent=(pos+1)+'/'+current().frames.length;
    const bar=$('frames');
    all('.frameChoice',bar).forEach((b,i)=>{
        b.classList.toggle('running',i===playIndex&&playing);
        pressed(b,i===selected&&!playing);
    });
    const el=bar.children[pos];if(!el)return;
    const r=el.getBoundingClientRect(),b=bar.getBoundingClientRect();
    if(r.left<b.left)bar.scrollLeft+=r.left-b.left-3;
    if(r.right>b.right)bar.scrollLeft+=r.right-b.right+3;
}
let dragFrom=null;
function timeline(){
    const s=current(),strip=$('frames');
    while(strip.children.length>s.frames.length)strip.lastChild.remove();
    s.frames.forEach((f,i)=>{
        let btn=strip.children[i];
        if(!btn){
            btn=make('button','frameChoice');btn.draggable=true;
            const c=make('canvas');c.setAttribute('aria-hidden','true');
            const badge=make('span',null,i+1);btn.append(c,badge);
            btn.onclick=()=>pickFrame(i);
            btn.ondragstart=e=>{
                if(board.busy){e.preventDefault();return;}
                dragFrom=i;e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain','Frame '+(i+1));
            };
            btn.ondragover=e=>{if(dragFrom!=null){e.preventDefault();btn.classList.add('dragover');}};
            btn.ondragleave=()=>btn.classList.remove('dragover');
            btn.ondrop=e=>{
                if(dragFrom==null)return;
                e.preventDefault();btn.classList.remove('dragover');
                const from=dragFrom;dragFrom=null;if(i!==from){pickFrame(from);modifyFrames('move',i);}
            };
            btn.ondragend=()=>{dragFrom=null;all('.dragover').forEach(x=>x.classList.remove('dragover'));};
            strip.appendChild(btn);
        }
        btn.title='Frame '+(i+1)+' · '+Math.round(1000*f.hold/s.fps)+' ms';
        btn.setAttribute('aria-label','Frame '+(i+1));
        paintCanvas(btn.firstChild,f.pixels,model.n);
    });
    $('delete').disabled=s.frames.length<2;
    $('duplicate').disabled=$('add').disabled=s.frames.length>=MAX_FRAMES;
    $('inherited').hidden=Boolean(model.states[active]);
    syncPlay();previewSelection();
}
function render(){
    const s=current(),n=model.n;
    all('[data-state]').forEach((b,i)=>{
        pressed(b,active===i);b.title=model.states[i]?'Edit '+STATES[i]:STATES[i]+' follows Idle until edited';
    });
    $('size').value=n;$('scale').value=model.scale;
    $('hotX').max=$('hotY').max=n-1;
    $('hotX').value=model.x;$('hotY').value=model.y;
    $('fps').value=s.fps;
    $('duration').textContent=Number(duration(s).toFixed(2))+' s loop';
    $('outputSize').textContent=(model.scale*n)+' × '+(model.scale*n)+' px';
    $('undo').disabled=past.length===0;$('redo').disabled=future.length===0;
    timeline();updatePalette();board.draw();live.reset();
}
all('[data-tool]').forEach(btn=>btn.onclick=()=>setTool(btn.dataset.tool));
all('[data-brush]').forEach(btn=>btn.onclick=()=>{
    brush=+btn.dataset.brush;all('[data-brush]').forEach(b=>pressed(b,b===btn));if(tool!=='erase')setTool('pencil');
});
all('[data-state]').forEach((btn,i)=>btn.onclick=()=>pickState(i));
$('undo').onclick=()=>undoAction();$('redo').onclick=()=>undoAction(true);
$('play').onclick=togglePlay;
$('duplicate').onclick=()=>modifyFrames('duplicate');
$('add').onclick=()=>modifyFrames('add');$('delete').onclick=()=>modifyFrames('delete');
$('left').onclick=()=>modifyFrames('move',frameIndex()-1);$('right').onclick=()=>modifyFrames('move',frameIndex()+1);
for(const id of ['left','right','hold','delete','duplicate','mirror','flip','rotate','clear']){
    $(id).addEventListener('pointerdown',pauseForEdit);
    $(id).addEventListener('keydown',pauseForEdit);
}
$('setHot').onclick=()=>{setTool(tool==='hotspot'?'pencil':'hotspot');if(tool==='hotspot'&&matchMedia('(max-width:695px)').matches)$('board').scrollIntoView({block:'center'});};
for(const mode of ['mirror','flip','rotate','clear'])$(mode).onclick=()=>change(()=>{
    const f=chosen();detach().frames[selected]=frame(mode==='clear'?new Uint32Array(model.n*model.n):mapPixels(f.pixels,model.n,mode),f.hold);
});
for(let k=1;k<=12;k++)$('hold').add(new Option(k+'×',k));
$('size').onchange=()=>{
    const n=Number($('size').value);
    if(n===model.n||!SIZES.includes(n))return;
    change(()=>{model=resizeProject(model,n);board.fit();});
    const empty=measureProject(model).empty;
    message(empty?'Resizing left a frame empty. Undo or restore the missing pixels.':'All frames resized to '+n+' × '+n+'. Undo to restore the previous grid.');
};
$('scale').onchange=()=>change(()=>{model.scale=Number($('scale').value);});
$('hold').onchange=()=>change(()=>{const old=chosen();detach().frames[selected]=frame(old.pixels,Number($('hold').value));});
function numberField(id,getter,write){
    const input=$(id);
    input.onchange=()=>{
        if(!input.value||!Number.isFinite(input.valueAsNumber)){input.value=getter();return;}
        const next=int(input.valueAsNumber,+input.min,+input.max);
        input.value=next;
        if(getter()!==next)change(()=>write(next));
    };
    input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();input.blur();}};
}
numberField('hotX',()=>model.x,v=>model.x=v);
numberField('hotY',()=>model.y,v=>model.y=v);
numberField('fps',()=>current().fps,v=>detach().fps=v);
$('palette').onchange=updatePalette;
$('opacity').oninput=()=>setInk(((ink&0xffffff00)|Number($('opacity').value))>>>0,false);
$('color').oninput=e=>setInk(parseColor(e.target.value)*256+(ink&255));
$('hex').onchange=()=>{
    let c=$('hex').value.trim().replace(/^#/,'');
    if(/^[0-9a-f]{3}$/i.test(c))c=[...c].map(x=>x+x).join('');
    if(/^[0-9a-f]{6}$/i.test(c))setInk(parseColor(c)*256+(ink&255));
    else{syncInk();message('Use a six-digit hex color like #9BE338.');}
};
$('hex').onkeydown=e=>{if(e.key==='Enter')e.target.blur();};
$('help').onclick=()=>showDialog('helpDialog');
const testerPanel=document.querySelector('.tester'),testDock=testerPanel.parentElement;
const expansion=$('largeDialog'),expand=$('expandTest');
function setTestSize(enlarged){
    expand.title=enlarged?'Close live test':'Expand live test';
    expand.setAttribute('aria-label',expand.title);
    expand.textContent=enlarged?'Exit':'Expand';
    if(enlarged)expansion.append(testerPanel);else testDock.prepend(testerPanel);
    live.reset();
}
expand.onclick=()=>{
    if(board.busy)return;
    if(expansion.open){expansion.close();return;}
    setTestSize(true);showDialog('largeDialog');expand.focus({preventScroll:true});
};
expansion.addEventListener('close',()=>{setTestSize(false);expand.focus({preventScroll:true});});
$('copyState').onclick=()=>{
    $('stateTitle').textContent='Copy '+STATES[active];
    const sel=$('copyTo');sel.replaceChildren();
    STATES.forEach((name,i)=>{if(i!==active)sel.add(new Option(name,i));});
    sel.value=active===0?'1':active===1?'2':'1';
    $('linkIdle').hidden=$('linkDesc').hidden=active===0||!model.states[active];
    $('copyDesc').textContent='Replace the destination’s frames and timing with an independent copy of '+STATES[active]+'. Undo brings the previous version back.';
    showDialog('stateDialog');
};
$('applyCopy').onclick=()=>{
    const to=Number($('copyTo').value);$('stateDialog').close();
    change(()=>{model.states[to]=cloneState(current());active=to;selected=0;});
};
$('linkIdle').onclick=()=>{
    if(!active)return;
    $('stateDialog').close();change(()=>{model.states[active]=null;selected=0;});
};
const presetGrid=$('starterGrid'),presetSearch=$('presetSearch'),presetGroup=$('presetGroup'),presetTarget=$('presetTarget');
const highlighted=[168,137,57,106,150,6,86,138,50,108,127,10,26,139,32,146,128,189];
const displayCursors=highlighted.map(id=>cursorById.get(id)).concat(CURSOR_CELLS.filter(c=>!highlighted.includes(c.id)));
const presetCards=new Map();
for(const group of new Set(CURSOR_CELLS.map(c=>c.group)))presetGroup.add(new Option(group,group));
function choosePreset(id){
    const mode=presetTarget.value;
    if(mode==='insert'&&current().frames.length>=MAX_FRAMES)return;
    $('starterDialog').close();
    if(mode==='new'){newDesign(starter(id));return;}
    // The existing project keeps its scale, global hotspot, frame timings and other states.
    change(()=>{
        const s=detach(),pixels=cursorPixels(id,model.n);
        if(mode==='replace')s.frames[selected]=frame(pixels,s.frames[selected].hold);
        else s.frames.splice(++selected,0,frame(pixels));
    });
    board.fit();setTool('pencil');
}
function presetCard(c){
    if(presetCards.has(c.id))return presetCards.get(c.id);
    const item=make('button','starter'),art=make('span','presetArt'),canvas=make('canvas');
    item.type='button';item.dataset.preset=c.id;
    item.style.setProperty('--card','var(--g-'+c.tint+')');
    canvas.setAttribute('aria-hidden','true');
    paintCanvas(canvas,cursorPixels(c.id),16);
    const more=c.id===168?' · Idle, Hover and Press':cursorLoops.has(c.id)?' · '+cursorLoops.get(c.id).length+' frames':'';
    item.title=c.name+' · '+c.group+' · Hotspot '+c.x+', '+c.y+more;
    item.setAttribute('aria-description',c.group+', hotspot '+c.x+', '+c.y+more);
    art.appendChild(canvas);
    item.append(art,make('span','presetName',c.name));
    item.onclick=()=>choosePreset(c.id);
    presetCards.set(c.id,item);
    return item;
}
function listPresets(){
    const terms=presetSearch.value.trim().toLowerCase().split(/\s+/);
    const rows=displayCursors.filter(c=>{
        const keys=(c.name+' '+c.group+' '+c.terms+' '+c.id).toLowerCase();
        return (!presetGroup.value||presetGroup.value===c.group)&&terms.every(t=>keys.includes(t));
    });
    $('presetCount').textContent=rows.length+' cursor'+(rows.length===1?'':'s');
    if(rows.length)presetGrid.replaceChildren(...rows.map(presetCard));
    else{
        const empty=make('div','presetEmpty'),reset=make('button','g-btn g-btn--sm','Show all cursors');
        reset.onclick=()=>{presetSearch.value='';presetGroup.value='';listPresets();presetSearch.focus();};
        empty.append(make('p',null,'No cursors match this search.'),reset);
        presetGrid.replaceChildren(empty);
    }
    presetGrid.scrollTop=0;
}
function describePresetMode(){
    const next=presetTarget.value==='insert',create=presetTarget.value==='new';
    const where=STATES[active]+' frame '+(selected+1);
    $('presetHint').textContent=create?'Choose a preset to start over. Undo restores your project.':
        (next?'Add after ':'Replace ')+where+'. Your grid and hotspot stay the same.';
}
presetSearch.oninput=presetGroup.onchange=listPresets;
presetTarget.onchange=describePresetMode;
$('starters').onclick=()=>{
    if(board.busy)return;
    pauseForEdit();
    presetSearch.value='';presetGroup.value='';
    presetTarget.querySelector('[value=insert]').disabled=current().frames.length>=MAX_FRAMES;
    const untouched=model.example&&model.n===16&&model.scale===2&&model.x===model.example.x&&model.y===model.example.y;
    presetTarget.value=(active||selected||!untouched)?'replace':'new';
    describePresetMode();listPresets();
    showDialog('starterDialog');
    if(matchMedia('(pointer: fine)').matches)presetSearch.focus({preventScroll:true});
};
$('new').onclick=$('startBlank').onclick=()=>{
    dialogOpen().close();
    newDesign(newProject(model.n));
};
function saveProject(){
    download('GrugCursor.json',new Blob([projectJSON(model)],{type:'application/json'}));
    if(dialogOpen()===$('filesDialog'))textFeedback('Saved',{at:$('save')});
}
$('project').onclick=()=>{
    $('filesError').textContent='';
    showDialog('filesDialog');
    $('pngCaption').textContent='PNG saves '+STATES[active]+' frame '+(selected+1)+' at '+model.n+' × '+model.n+' with transparency.';
};
$('save').onclick=saveProject;
$('open').onclick=()=>{$('projectFile').value='';$('projectFile').click();};
async function openFile(file){
    const dlg=$('filesDialog');if(!dlg.open)$('project').click();
    try{
        if(file.size>4*1024*1024)throw Error('This project is too large. Choose a JSON file up to 4 MB.');
        const p=readProject(await file.text());
        if(!dlg.open)return;
        dlg.close();newDesign(p);message('Project opened. Undo returns to your previous cursor.');
    }catch(err){$('filesError').textContent=err.message;}
}
$('projectFile').onchange=e=>{const file=e.target.files[0];if(file)openFile(file);};
$('png').onclick=()=>{
    download('Cursor-'+STATES[active]+'-'+(selected+1)+'.png',pngBlob(chosen().pixels,model.n));
    textFeedback('Saved',{at:$('png')});
};
function openExport(guide){
    $('exportData').hidden=guide;$('exportTitle').textContent=guide?'Studio guide':'Export model';
    $('downloadStatus').textContent='';$('exportError').textContent='';
    if(!guide){
        const {total,count,empty,maxRate}=measureProject(model);
        paintCanvas($('exportArt'),track(model,0).frames[0].pixels,model.n);
        $('summary').textContent=model.n*model.scale+' px · '+count+' frame'+(count===1?'':'s')+' · '+total.toLocaleString('en')+' pixel objects';
        $('download').disabled=!!empty;$('fix').hidden=!empty;
        if(empty){
            $('exportError').textContent=STATES[empty.i]+' frame '+(empty.j+1)+' is empty. Add visible pixels or remove that frame so the pointer stays visible.';
            $('fix').onclick=()=>{$('exportDialog').close();pickState(empty.i,empty.j);};
        }
        $('cost').textContent=total>1024||maxRate>10000?
            'Dense cursor. Thousands of pixel updates can slow a game. Try a smaller grid or a slower animation and check Play on your target devices.':
            'One borderless Frame per used pixel. The model includes your drawings and the LocalScript.';
    }
    showDialog('exportDialog');
}
$('guide').onclick=()=>openExport(true);
$('export').onclick=()=>openExport(false);
$('download').onclick=()=>{
    try{
        const blob=new Blob([makeModel(model)],{type:'application/octet-stream'});
        download('GrugCustomCursor.rbxmx',blob);
        $('downloadStatus').textContent='If prompted, save the .rbxmx file. Then follow the steps below.';
    }catch(e){$('exportError').textContent=e.message;}
};


let images=[],incoming=[],importSerial=0,importStart=0,importIndex=-1;
const importDialog=$('importDialog');
for(const n of SIZES)$('importSize').add(new Option(n+' × '+n,n));
let importSize=model.n;
function resetImport(){
    importSerial++;images=[];incoming=[];importIndex=-1;
    $('importDetails').hidden=true;$('importError').textContent='';
    $('cols').value=$('rows').value=1;$('browse').disabled=false;
    $('slicing').open=false;$('importSize').value=model.n;$('importHot').value='first';
    $('importTip').hidden=false;
}
importDialog.addEventListener('close',()=>{if(!importDialog.open)resetImport();});
function startImport(){
    resetImport();showDialog('importDialog');
}
function previewImport(){
    incoming=[];$('importError').textContent='';$('applyImport').disabled=true;
    if(!images.length)return;
    const dest=$('importMode').value,cols=+$('cols').value,rows=+$('rows').value;
    $('newImportOptions').hidden=dest!=='new';
    importSize=dest==='new'?Number($('importSize').value):model.n;
    try{
        if(!Number.isInteger(cols)||!Number.isInteger(rows)||cols<1||rows<1||cols*rows>MAX_FRAMES)throw Error('Choose a sheet with 1–24 cells.');
        if(images[0].w%cols!==0||images[0].h%rows!==0)throw Error('The columns and rows must divide the sheet into equal whole-pixel cells.');
        const count=images.length*cols*rows;
        const extra=dest==='insert'?current().frames.length:dest==='replace'?current().frames.length-1:0;
        if(count+extra>MAX_FRAMES)throw Error('That would exceed 24 frames. Replace this state or import fewer images.');
        const sample=images[0];
        for(const image of images)for(let j=0;j<cols*rows;j++)
            incoming.push(resample(image,importSize,$('fit').value,$('scaling').value==='sharp',cols,rows,j));
        $('sampleText').textContent=sample.w+' × '+sample.h+' → '+importSize+' × '+importSize;
        $('sampleInfo').textContent=count+' frame'+(count===1?'':'s')+(count>1?(images.length>1?' in file order':' in reading order'):'')+' · '+(dest==='new'?'Idle':STATES[active]);
        $('importAction').textContent=({
            new:'Replaces the whole project. Hover and Press follow Idle until edited.',
            state:'Replaces every '+STATES[active]+' frame. The hotspot stays in place.',
            replace:'Replaces '+STATES[active]+' frame '+(selected+1)+' and keeps your other frames.',
            insert:'Adds the images after '+STATES[active]+' frame '+(selected+1)+'.'
        })[dest]+' You can undo this.';
        $('applyImport').disabled=false;
        if(incoming.some(f=>!f.pixels.some(Boolean)))$('importError').textContent='This selection includes an empty frame. Paint it or remove it before exporting the model.';
        importStart=performance.now();importIndex=-1;updateSample(importStart);
    }catch(e){$('importError').textContent=e.message;$('sampleText').textContent='Check your import settings.';$('sampleInfo').textContent='';$('importAction').textContent='';$('sample').getContext('2d').clearRect(0,0,64,64);}
}
function updateSample(now){
    if(!incoming.length||!importDialog.open)return;
    const next=matchMedia('(prefers-reduced-motion: reduce)').matches?0:Math.floor((now-importStart)*($('importMode').value==='new'?6:current().fps)/1000)%incoming.length;
    if(next>=0&&importIndex!==next){paintCanvas($('sample'),incoming[next].pixels,importSize);importIndex=next;}
}
async function importFiles(files){
    if(!files.length)return;
    if(!importDialog.open)startImport();
    resetImport();
    const serial=importSerial;
    $('browse').disabled=true;$('importError').textContent='Reading on this device…';
    try{
        const decoded=await decodeImages(files);
        if(!importDialog.open||serial!==importSerial)return;
        images=decoded;
        $('importDetails').hidden=false;$('slicing').hidden=images.length!==1;
        $('importMode').value=active||selected||(!model.example&&(current().frames.length>1||chosen().pixels.some(Boolean)))?'replace':'new';
        $('importTip').hidden=true;previewImport();
        importDialog.scrollTop=0;
    }catch(e){if(serial===importSerial)$('importError').textContent=e.message;}
    finally{if(serial===importSerial)$('browse').disabled=false;}
}
$('import').onclick=startImport;
$('browse').onclick=()=>{$('imageFiles').value='';$('imageFiles').click();};
$('imageFiles').onchange=e=>importFiles([...e.target.files]);
for(const id of ['cols','rows','fit','scaling','importMode','importSize'])$(id).onchange=previewImport;
$('applyImport').onclick=()=>{
    const dest=$('importMode').value,frames=incoming;
    if(!frames.length)return;
    importDialog.close();
    if(dest==='new'){
        const p=newProject(importSize),first=frames[0].pixels.findIndex(Boolean);
        p.states[0]=state(frames);p.scale=model.scale;
        if($('importHot').value==='center')p.x=p.y=Math.floor(p.n/2);
        if($('importHot').value==='first'&&first>=0){p.x=first%p.n;p.y=Math.floor(first/p.n);}
        newDesign(p);return;
    }
    change(()=>{
        if(dest==='state'){model.states[active]=state(frames,current().fps);selected=0;return;}
        const s=detach();
        if(dest==='insert')selected++;
        else frames[0].hold=s.frames[selected].hold;
        s.frames.splice(selected,dest==='insert'?0:1,...frames);
    });
};
const fileDrag=e=>Array.from(e.dataTransfer.types).includes('Files');
document.addEventListener('dragover',e=>{
    if(!fileDrag(e))return;
    e.preventDefault();if(!dialogOpen())document.body.classList.add('drop');
});
document.addEventListener('dragleave',e=>{if(!e.relatedTarget)document.body.classList.remove('drop');});
document.addEventListener('drop',e=>{
    document.body.classList.remove('drop');
    if(!fileDrag(e))return;e.preventDefault();
    if(board.busy||(dialogOpen()&&!importDialog.open))return;
    const files=[...e.dataTransfer.files];
    if(files.length===1&&/\.json$/i.test(files[0].name)&&!dialogOpen())openFile(files[0]);else importFiles(files);
});
document.addEventListener('paste',e=>{
    if(e.target.closest?.('input,select,textarea')||board.busy||dialogOpen()&&!importDialog.open)return;
    const files=[...(e.clipboardData?.files||[])];
    if(files.length){e.preventDefault();importFiles(files);}
});
document.addEventListener('keydown',e=>{
    if(dialogOpen())return;
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='s'&&!board.busy){
        e.preventDefault();if(e.target.matches?.('input,select'))e.target.blur();saveProject();return;
    }
    if(e.target.closest?.('input,select,textarea,[contenteditable]'))return;
    if(board.busy){if(e.key==='Escape')board.cancel();return;}
    const key=e.key.toLowerCase();
    if(e.metaKey||e.ctrlKey){
        if(key==='z'||key==='y'){e.preventDefault();undoAction(key==='y'||e.shiftKey);}
        return;
    }
    if(e.altKey)return;
    const tools={b:'pencil',e:'erase',f:'fill',i:'pick',m:'move',h:'hotspot'};
    if(tools[key])setTool(tools[key]);
    else if(key==='g')$('grid').click();
    else if(key==='d'&&!e.repeat)modifyFrames('duplicate');
    else if(key==='['||key===']')pickFrame((frameIndex()+(key==='['?-1:1)+current().frames.length)%current().frames.length);
    else if(key==='-'||key==='+'||key==='='||key==='0')$(key==='-'?'out':key==='0'?'zoom':'in').click();
    else if(key===' '&&!e.target.closest('button,summary')){if(!e.repeat)togglePlay();}
    else return;
    e.preventDefault();
});
function animate(now){
    if(playing){
        const idx=indexAt(current(),(now-playStart)/1000);
        if(idx!==playIndex){playIndex=idx;board.draw();previewSelection();}
    }
    if(importDialog.open)updateSample(now);
    if(live.animate&&(!dialogOpen()||expansion.open))live.update(now);
    requestAnimationFrame(animate);
}
board=setupBoard();live=tester();render();
requestAnimationFrame(animate);



// Report feedback at the action without replacing its children, keyboard focus or label.
function textFeedback(message,{at,bad=false,hush=false}={}){
 const host=at?.closest('dialog[open]')||document.body;
 let status=host.querySelector('.maker-feedback');
 if(!status){status=document.createElement('span');status.className='maker-feedback';status.setAttribute('role','status');host.append(status)}
 status.textContent=message;
 const b=at?.closest('button');
 if(!b||hush)return;
 if(!bad&&message.length<=12&&b.clientWidth>=message.length*6+6){
   b.setAttribute('data-confirm',message);
   clearTimeout(b._feedback);b._feedback=setTimeout(()=>b.removeAttribute('data-confirm'),1150);
 }else if(bad){
   const label=document.createElement('span');label.className='maker-error';label.textContent=message;
   at.insertAdjacentElement('afterend',label);setTimeout(()=>label.remove(),4200);
 }
}

})();
