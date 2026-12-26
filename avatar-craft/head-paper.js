/* Avatar Craft Studio: flatten the Character Studio's generated head and hair meshes into the six cube faces. All work stays local. */
(() => {
'use strict';
const c=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const load=s=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=s});
const rgb=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)||0);
async function makeSkin(png,model,tone,round){
 const src=await load(png),size=512,k=size/64,n=8*k,skin=c(size,size),g=skin.getContext('2d');
 g.imageSmoothingEnabled=false;g.drawImage(src,0,0,size,size);
 if(!model?.face)throw Error('Custom head is not ready.');
 if(!round){ // retain the chosen cube skin, replace its front with the same custom face the studio displays
   const x=8*k,y=8*k;g.fillStyle=tone;g.fillRect(x,y,n,n);g.clearRect(40*k,y,n,n);
   g.imageSmoothingEnabled=true;g.drawImage(model.face,x,y,n,n);return skin.toDataURL('image/png');
 }
 const tex=c(model.tex.width,model.tex.height),tx=tex.getContext('2d');tx.drawImage(model.tex,0,0);const data=tx.getImageData(0,0,tex.width,tex.height).data;
 const p=model.head.p,h=model.hair?.p||[],all=[p,h];let lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
 // Keep the head and all of its hair within the six paper faces; the original round geometry becomes printed artwork.
 for(const a of all)for(let i=0;i<a.length;i+=3)for(let j=0;j<3;j++){lo[j]=Math.min(lo[j],a[i+j]);hi[j]=Math.max(hi[j],a[i+j]);}
 const mid=lo.map((v,i)=>(v+hi[i])/2),extent=Math.max(...hi.map((v,i)=>v-lo[i]))*1.035||1,scale=n/extent;
 const skinRGB=rgb(tone),hairRGB=rgb(model.color||'#5a3a22');
 // Minecraft UV net: top, bottom, right, front, left, back; projected from each outward normal.
 const views=[
  [8,0,[1,0,0],[0,0,1],[0,1,0]],
  [16,0,[1,0,0],[0,0,-1],[0,-1,0]],
  [0,8,[0,0,1],[0,-1,0],[-1,0,0]],
  [8,8,[1,0,0],[0,-1,0],[0,0,1]],
  [16,8,[0,0,-1],[0,-1,0],[1,0,0]],
  [24,8,[-1,0,0],[0,-1,0],[0,0,-1]]
 ];
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 g.clearRect(0,0,64*k,16*k);
 for(const [X,Y,U,V,D] of views){
   const z=new Float32Array(n*n).fill(-Infinity),out=g.createImageData(n,n),o=out.data;
   for(let i=0;i<n*n;i++){o.set(skinRGB,i*4);o[i*4+3]=255}
   function raster(mesh,isHair){
    if(!mesh?.p?.length)return;const a=mesh.p,pos=[];for(let i=0;i<a.length;i+=3){const pt=[a[i]-mid[0],a[i+1]-mid[1],a[i+2]-mid[2]];pos.push([n/2+dot(pt,U)*scale,n/2+dot(pt,V)*scale,dot(pt,D)])}
    for(let i=0;i<mesh.i.length;i+=3){
     const ia=mesh.i[i],ib=mesh.i[i+1],ic=mesh.i[i+2],A=pos[ia],B=pos[ib],C=pos[ic];
     const den=(B[1]-C[1])*(A[0]-C[0])+(C[0]-B[0])*(A[1]-C[1]);if(Math.abs(den)<1e-6)continue;
     const xmin=Math.max(0,Math.floor(Math.min(A[0],B[0],C[0]))),xmax=Math.min(n-1,Math.ceil(Math.max(A[0],B[0],C[0]))),ymin=Math.max(0,Math.floor(Math.min(A[1],B[1],C[1]))),ymax=Math.min(n-1,Math.ceil(Math.max(A[1],B[1],C[1])));
     for(let y=ymin;y<=ymax;y++)for(let x=xmin;x<=xmax;x++){
      const w0=((B[1]-C[1])*(x+.5-C[0])+(C[0]-B[0])*(y+.5-C[1]))/den,w1=((C[1]-A[1])*(x+.5-C[0])+(A[0]-C[0])*(y+.5-C[1]))/den,w2=1-w0-w1;
      if(w0<-.001||w1<-.001||w2<-.001)continue;const d=w0*A[2]+w1*B[2]+w2*C[2],j=y*n+x;if(d<=z[j])continue;z[j]=d;
      if(isHair){const nor=mesh.n;const norm=letAxis=>w0*nor[3*ia+letAxis]+w1*nor[3*ib+letAxis]+w2*nor[3*ic+letAxis],shade=.79+.21*Math.max(0,norm(1));o.set(hairRGB.map(v=>Math.round(v*shade)),j*4);}
      else if(D[2]===1) {const t=mesh.t,u=w0*t[2*ia]+w1*t[2*ib]+w2*t[2*ic],v=w0*t[2*ia+1]+w1*t[2*ib+1]+w2*t[2*ic+1],s=4*(Math.min(tex.height-1,Math.max(0,Math.floor(v*tex.height)))*tex.width+Math.min(tex.width-1,Math.max(0,Math.floor(u*tex.width))));o.set(data.subarray(s,s+3),j*4)}
      else o.set(skinRGB,j*4); // Facial artwork belongs on the front only, even on a rounded source mesh.
     }
    }
   }
   raster(model.head,false);raster(model.hair,true);g.putImageData(out,X*k,Y*k);
 }
 return skin.toDataURL('image/png');
}
window.GrugCraftHead={makeSkin};
})();