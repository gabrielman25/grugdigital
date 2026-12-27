/* A small textured z-buffer renderer for devices without a WebGL context.
   Reuses the WebGL view's projection, normals, texture, material and triangle list.
   It omits cast shadows between parts and approximates the specular highlight. */
(() => {
  'use strict';
  class Software {
    constructor(canvas) {this.canvas=canvas;this.ctx=canvas.getContext('2d');}
    set(model){
      this.model=model; const {map}=model;
      this.pixels=map.getContext('2d').getImageData(0,0,map.width,map.height).data;
    }
    draw(f){
      const {p,n,uv,index,map,material,nearest}=this.model;
      const {w,h,scale,right,up,front,mx,my}=f;
      const src=this.pixels;
      const frame=this.ctx.createImageData(w,h),depth=new Float32Array(w*h).fill(-Infinity);
      const x=[],y=[],z=[],diffuse=[],spec=[];
      const dot=(v,i)=>v[0]*p[i]+v[1]*p[i+1]+v[2]*p[i+2];
      const half=front.map((v,j)=>v+[-.38,.75,.55][j]),len=Math.hypot(...half);
      for(let i=0;i<p.length;i+=3){
        x.push((dot(right,i)-mx)*scale+w*.5);y.push((my-dot(up,i))*scale+h*.5);z.push(dot(front,i));
        const a=n[i],b=n[i+1],c=n[i+2];
        const lamp=Math.max(0,-.38*a+.75*b+.55*c);
        const rim=Math.max(0,.596*a+.298*b-.745*c);
        const shine=Math.max(0,(a*half[0]+b*half[1]+c*half[2])/len);
        diffuse.push(Math.sqrt(.57+.06*b+.66*lamp+.41*rim)*(1-material.metalness*.18));
        spec.push(shine**(8+64*(1-material.roughness))*(1-material.roughness)*94);
      }
      for(let i=0;i<index.length;i+=3){
        const a=index[i],b=index[i+1],c=index[i+2];
        const minX=Math.max(0,Math.floor(Math.min(x[a],x[b],x[c]))),maxX=Math.min(w-1,Math.ceil(Math.max(x[a],x[b],x[c])));
        const minY=Math.max(0,Math.floor(Math.min(y[a],y[b],y[c]))),maxY=Math.min(h-1,Math.ceil(Math.max(y[a],y[b],y[c])));
        const v0=y[b]-y[c],v1=x[c]-x[b],v2=y[c]-y[a],v3=x[a]-x[c];
        const D=v0*(x[a]-x[c])+v1*(y[a]-y[c]);
        if(Math.abs(D)<1e-7)continue;
        for(let j=minY;j<=maxY;j++)for(let k=minX;k<=maxX;k++){
          const q=k+.5-x[c],t=j+.5-y[c];
          const A=(v0*q+v1*t)/D,B=(v2*q+v3*t)/D,C=1-A-B;
          if(A<0||B<0||C<0)continue;
          const d=z[a]*A+z[b]*B+z[c]*C,pixel=j*w+k;
          if(d<=depth[pixel])continue;
          depth[pixel]=d;
          const u=(uv[2*a]*A+uv[2*b]*B+uv[2*c]*C)*map.width;
          const v=(uv[2*a+1]*A+uv[2*b+1]*B+uv[2*c+1]*C)*map.height;
          const shade=A*diffuse[a]+B*diffuse[b]+C*diffuse[c],glint=A*spec[a]+B*spec[b]+C*spec[c];
          const U=Math.max(0,Math.min(map.width-1,u-(nearest?0:.5)));
          const V=Math.max(0,Math.min(map.height-1,v-(nearest?0:.5)));
          const x0=Math.floor(U),y0=Math.floor(V),ptr=4*(y0*map.width+x0);
          if(nearest){
            for(let ch=0;ch<3;ch++)frame.data[4*pixel+ch]=src[ptr+ch]*shade+glint;
          }else{
            const fx=U-x0,fy=V-y0,dx=x0+1<map.width?4:0,dy=y0+1<map.height?4*map.width:0;
            for(let ch=0;ch<3;ch++){
              const i=ptr+ch;
              const top=src[i]*(1-fx)+src[i+dx]*fx;
              const bottom=src[i+dy]*(1-fx)+src[i+dy+dx]*fx;
              frame.data[4*pixel+ch]=(top*(1-fy)+bottom*fy)*shade+glint;
            }
          }
          frame.data[4*pixel+3]=255;
        }
      }
      this.ctx.putImageData(frame,0,0);
    }
  }
  window.PetSoftware=Software;
})();
