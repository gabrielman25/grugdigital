// Adapted from Grug /skins/index.html, dots, star and magic.
// Use the last rendered avatar or subject crop and the incoming native preview.
// Capture the drawn stage without altering the PNGs held in history.
const PAL=['#9BE338','#FFC833','#FF8FC2','#4FD8C4','#6C00FF']
const cnv=(width,height)=>Object.assign(document.createElement('canvas'),{width,height})
const calm=matchMedia('(prefers-reduced-motion: reduce)')
export function magic(av,target,px,active){
 const W=px.width,H=px.height,TOUCH=matchMedia('(pointer:coarse)').matches
 const commit=()=>{av.style.clipPath='';const x=av.getContext('2d');x.clearRect(0,0,W,H);x.drawImage(target,0,0,W,H)}
 if(calm.matches){commit();return Promise.resolve()}
function dots(src,cell,over){   // every filled cell of a W x H picture
  var c=cnv(Math.ceil(W/cell),Math.ceil(H/cell)),g=c.getContext('2d',{willReadFrequently:true}),o=[];over=over||1;g.drawImage(src,0,c.height*(1-over)/2,c.width,c.height*over);
  var a=g.getImageData(0,0,c.width,c.height).data;
  for(var y=0;y<c.height;y++)for(var x=0;x<c.width;x++){var i=(y*c.width+x)*4;if(a[i+3]>110)o.push([x*cell,y*cell,a[i],a[i+1],a[i+2]]);}
  return o;
}
function star(g,x,y,r){g.beginPath();for(var i=0;i<8;i++){var a=i*Math.PI/4,q=i%2?r*.28:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}g.fill();}

    var cell=Math.max(4,H/(TOUCH?70:95)),from=dots(av,cell),to=dots(target,cell)
    if(!from.length||!to.length){commit();return Promise.resolve()}
    const done=()=>{commit();av.animate?.([{transform:'scale(.9)'},{transform:'scale(1.04)',offset:.45},{transform:'none'}],{duration:600,easing:'cubic-bezier(.2,1.4,.4,1)'})}
    var N=Math.max(from.length,to.length),mix=function(l){for(var i=l.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=l[i];l[i]=l[j];l[j]=t;}return l;},P=[],i;
    var byY=function(a,b){return a[1]-b[1]+(a[0]-b[0])*.15;};
    from=mix(from);to=mix(to);
    for(i=from.length;i<N;i++)from.push(from[i%from.length]);for(i=to.length;i<N;i++)to.push(to[i%to.length]);
    from.sort(byY);to.sort(byY);
    for(i=0;i<N;i++){var s=Math.random();P.push({a:from[i],b:to[i],d:(1-from[i][1]/H)*.42+Math.random()*.06,r:s,w:(Math.random()-.5)*2,star:s<.05?PAL[i%PAL.length]:''});}
    var burst=[];for(i=0;i<46;i++){var an=Math.random()*6.283;burst.push([Math.cos(an),Math.sin(an),.5+Math.random(),PAL[i%PAL.length],.5+Math.random()]);}

    var g=px.getContext('2d'),T=1750,E=700,t0=performance.now(),shown=false;
    return new Promise(function(ok){
      (function frame(){
        if(!active())return ok();
        if(calm.matches){g.clearRect(0,0,W,H);commit();return ok();}
        var t=(performance.now()-t0)/T;g.clearRect(0,0,W,H);
        if(t<1){
          av.style.clipPath='inset(0 0 '+Math.min(100,Math.max(0,t/.42*100))+'% 0)';
          for(var i=0;i<N;i++){var p=P[i],k=(t-p.d)/.52;if(k<=0)continue;if(k>1)k=1;
            var e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,u=Math.sin(k*Math.PI),ang=u*(1.1+p.r*.9),x=p.a[0]+(p.b[0]-p.a[0])*e,y=p.a[1]+(p.b[1]-p.a[1])*e,cx=x-W/2,cy=(y-H/2)*.35,sp=1+u*(.35+p.r*.9);
            x=W/2+(cx*Math.cos(ang)-cy*Math.sin(ang))*sp+u*p.w*H*.05;y=y-u*H*(.05+p.r*.12)+u*cx*Math.sin(ang)*.3;
            if(p.star&&k<1){g.fillStyle=p.star;star(g,x,y,cell*(1+u*2.2));}
            else{g.fillStyle='rgb('+(p.a[2]+(p.b[2]-p.a[2])*e|0)+','+(p.a[3]+(p.b[3]-p.a[3])*e|0)+','+(p.a[4]+(p.b[4]-p.a[4])*e|0)+')';var z=cell*(1-u*.25)+.6;g.fillRect(x,y,z,z);}
          }
        }
        if(t>=1&&!shown){shown=true;done();}
        if(t>=1){var b=(performance.now()-t0-T)/E;if(b>=1){g.clearRect(0,0,W,H);return ok();}
          var o=1-Math.pow(1-b,3);g.globalAlpha=1-b;burst.forEach(function(q){g.fillStyle=q[3];star(g,W/2+q[0]*o*q[2]*H*.42,H/2+q[1]*o*q[2]*H*.42,H*.022*q[4]*(1-b*.6));});g.globalAlpha=1;}
        requestAnimationFrame(frame);
      })();
    });
}
