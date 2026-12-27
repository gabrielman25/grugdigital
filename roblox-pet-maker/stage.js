/* Orthographic turntable. The camera frames actual projected vertices, including
   long ears, wings and tails. The ground shadow is a projection of the same mesh.
   Neither the turntable nor its shadow becomes part of the exported model. */
(() => {
  'use strict';
  const {canvas}=PetModel;
  const HOME={yaw:.51,pitch:.305,zoom:1};
  const clamp=(x,min,max)=>Math.min(max,Math.max(min,x));
  function framing(model,w,h,view,fill){
    const {yaw,pitch,zoom}=view, cs=Math.cos(yaw),sn=Math.sin(yaw);
    const s=Math.sin(pitch),c=Math.cos(pitch);
    const right=[cs,0,-sn],up=[-sn*s,c,-cs*s],front=[sn*c,s,cs*c];
    const p=model.p;
    let l=Infinity,b=Infinity,r=-Infinity,t=-Infinity;
    for(let i=0;i<p.length;i+=3){
      const x=cs*p[i]-sn*p[i+2],y=-sn*s*p[i]+c*p[i+1]-cs*s*p[i+2];
      l=Math.min(l,x);r=Math.max(r,x);b=Math.min(b,y);t=Math.max(t,y);
    }
    const scale=Math.min(w/(r-l),h/(t-b))*fill*zoom;
    const mx=(r+l)*.5,my=(t+b)*.5;
    const focus=right.map((v,i)=>v*mx+up[i]*my);
    return {right,up,front,focus,scale,mx,my,w,h,cs,sn,s,c};
  }

  class Stage {
    constructor(surface,shadow){
      this.surface=surface;this.shadow=shadow;
      this.view={...HOME};this.fill=.78;this.spinning=false;
      this.width=surface.width;this.height=surface.height;
      this.silhouette=canvas(1);
      this.init();
    }
    init(){
      const params={alpha:true,antialias:true,preserveDrawingBuffer:false};
      const context=this.surface.getContext('webgl2',params)||this.surface.getContext('webgl',params);
      if(!context){this.soft=new PetSoftware(this.surface);return;}
      const T=THREE;
      const renderer=this.renderer=new T.WebGLRenderer({canvas:this.surface,context,...params});
      renderer.outputEncoding=T.sRGBEncoding;
      renderer.setClearColor(0x000000,0);
      renderer.shadowMap.enabled=true;
      renderer.shadowMap.type=T.PCFSoftShadowMap;
      renderer.shadowMap.autoUpdate=false;
      const scene=this.scene=new T.Scene();
      this.camera=new T.OrthographicCamera(-1,1,1,-1,.01,30);
      const add=(position,color,intensity)=>{
        const lamp=new T.DirectionalLight(color,intensity);
        lamp.position.set(...position);scene.add(lamp);return lamp;
      };
      scene.add(new T.HemisphereLight(0xffffff,0xe2daf3,.65));
      const key=add([-3.1,6,4.5],0xfff8ec,.72);
      key.castShadow=true;key.shadow.mapSize.set(1024,1024);
      Object.assign(key.shadow.camera,{left:-2.4,right:2.4,bottom:-2.4,top:2.4,near:.2,far:18});
      key.shadow.camera.updateProjectionMatrix();
      key.shadow.normalBias=.008;key.shadow.bias=-.0006;
      add([4,2,-5],0xf1f6ff,.47);
      add([3,.5,4],0xfffaff,.12);
    }
    set(model){
      clearTimeout(this.blinkTimer);cancelAnimationFrame(this.blinkFrame);
      this.model=model;
      this.posed=model.p.slice();this.closed=0;
      if(this.renderer){
        const T=THREE;
        if(this.mesh){
          this.scene.remove(this.mesh);this.mesh.geometry.dispose();
          this.mesh.material.map.dispose();this.mesh.material.dispose();
        }
        const geometry=new T.BufferGeometry();
        for(const [name,array,size] of [['position',this.posed,3],['normal',model.n,3],['uv',model.uv,2]]){
          geometry.setAttribute(name,new T.BufferAttribute(array,size));
        }
        geometry.setIndex(new T.BufferAttribute(model.index,1));
        const map=new T.CanvasTexture(model.map);
        map.flipY=false;map.encoding=T.sRGBEncoding;
        map.magFilter=map.minFilter=model.nearest?T.NearestFilter:T.LinearFilter;
        map.generateMipmaps=false;
        map.needsUpdate=true;
        const material=new T.MeshStandardMaterial({map,side:T.DoubleSide,...model.material});
        this.mesh=new T.Mesh(geometry,material);
        this.mesh.castShadow=this.mesh.receiveShadow=true;
        this.scene.add(this.mesh);this.renderer.shadowMap.needsUpdate=true;
      }else this.soft.set({...model,p:this.posed});
      this.draw();this.scheduleBlink();
    }
    setBlink(amount){
      const blink=this.model?.blink;
      if(!blink||this.closed===amount)return;
      this.closed=amount;
      for(const j of blink.affected)this.posed[j]=this.model.p[j]+blink.delta[j]*amount;
      if(this.mesh)this.mesh.geometry.attributes.position.needsUpdate=true;
      this.draw();
    }
    scheduleBlink(){
      clearTimeout(this.blinkTimer);cancelAnimationFrame(this.blinkFrame);
      this.setBlink(0);
      const clip=this.model?.blink;
      if(!clip||!this.motionMedia||this.motionMedia.matches||document.hidden)return;
      const {times,values}=clip;
      const start=()=>{
        const t0=performance.now();
        const tick=now=>{
          const elapsed=times[1]+(now-t0)/1000;
          let i=2;
          while(i<times.length-1&&times[i]<elapsed)i++;
          if(i===times.length-1){
            this.setBlink(0);
            this.blinkTimer=setTimeout(start,(times[i]-times[i-1]+times[1])*1000);
            return;
          }
          const t=Math.min(1,Math.max(0,(elapsed-times[i-1])/(times[i]-times[i-1])));
          this.setBlink(values[i-1]+(values[i]-values[i-1])*t);
          this.blinkFrame=requestAnimationFrame(tick);
        };
        this.blinkFrame=requestAnimationFrame(tick);
      };
      this.blinkTimer=setTimeout(start,times[1]*1000);
    }
    resize(w,h){
      this.width=Math.max(1,Math.round(w));this.height=Math.max(1,Math.round(h));
      if(this.renderer)this.renderer.setSize(this.width,this.height,false);
      else {this.surface.width=this.width;this.surface.height=this.height;}
      this.draw();
    }
    ground(frame){
      if(!this.shadow)return;
      const {w,h,mx,my,scale,cs,sn,s}=frame;
      const width=Math.ceil(w/2),height=Math.ceil(h/2);
      const c=this.shadow;
      if(c.width!==width||c.height!==height){c.width=width;c.height=height;}
      const ctx=c.getContext('2d');
      ctx.clearRect(0,0,width,height);
      if(s<.04)return;
      const {p,index}=this.model;
      const m=this.silhouette;
      if(m.width!==width||m.height!==height){m.width=width;m.height=height;}
      const mask=m.getContext('2d');
      mask.clearRect(0,0,width,height);mask.beginPath();
      for(let j=0;j<index.length;j++){
        const start=j-j%3;
        const a=index[start]*3,b=index[start+1]*3,c=index[start+2]*3;
        const facing=(p[b]-p[a])*(p[c+2]-p[a+2])-(p[b+2]-p[a+2])*(p[c]-p[a]);
        const i=index[facing<0?start+2-j%3:j]*3;
        const u=p[i]+p[i+1]*.15,v=p[i+2]-p[i+1]*.2;
        const x=(cs*u-sn*v-mx)*scale*.5+width*.5,y=((sn*u+cs*v)*s+my)*scale*.5+height*.5;
        if(j%3===0)mask.moveTo(x,y);
        else {mask.lineTo(x,y);if(j%3===2)mask.closePath();}
      }
      mask.fillStyle='#1F1A17';mask.fill();
      ctx.globalAlpha=.2*Math.min(1,s*5);
      // Older mobile engines support CSS blur but omit the canvas filter API.
      const blur=Math.max(1,scale*.016);
      if('filter' in ctx)ctx.filter='blur('+blur+'px)';
      else c.style.filter='blur('+(blur*c.clientWidth/width)+'px)';
      ctx.drawImage(m,0,0);
    }
    draw(){
      if(!this.model)return;
      const frame=framing(this.model,this.width,this.height,this.view,this.fill);
      this.frame=frame;
      if(this.renderer){
        const {w,h,scale,front,focus}=frame,camera=this.camera;
        camera.position.set(...front.map((v,i)=>v*8+focus[i]));
        camera.lookAt(...focus);
        camera.right=w/(2*scale);camera.top=h/(2*scale);
        camera.left=-camera.right;camera.bottom=-camera.top;
        camera.updateProjectionMatrix();
        this.renderer.render(this.scene,camera);
      }else this.soft.draw(frame);
      this.ground(frame);
    }
    // Barycentric hit testing keeps touch editing identical in WebGL and
    // software. The nearest visible source triangle determines the controls.
    pick(clientX,clientY){
      if(!this.frame||!this.model.groups.length)return;
      const {w,h,right,up,front,scale,mx,my}=this.frame;
      const {p,index,groups}=this.model,bounds=this.surface.getBoundingClientRect();
      const x=(clientX-bounds.left-bounds.width/2)*w/bounds.width/scale+mx;
      const y=(bounds.height/2-clientY+bounds.top)*h/bounds.height/scale+my;
      const dot=(v,i)=>v[0]*p[i]+v[1]*p[i+1]+v[2]*p[i+2];
      let depth=-Infinity,hit=-1;
      for(let j=0;j<index.length;j+=3){
        const a=index[j]*3,b=index[j+1]*3,c=index[j+2]*3;
        const ax=dot(right,a),bx=dot(right,b),cx=dot(right,c);
        const ay=dot(up,a),by=dot(up,b),cy=dot(up,c);
        const D=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);
        if(Math.abs(D)<1e-10)continue;
        const u=((by-cy)*(x-cx)+(cx-bx)*(y-cy))/D;
        const v=((cy-ay)*(x-cx)+(ax-cx)*(y-cy))/D;
        if(u<0||v<0||u+v>1)continue;
        const z=u*dot(front,a)+v*dot(front,b)+(1-u-v)*dot(front,c);
        if(z>depth){depth=z;hit=j/3;}
      }
      if(hit<0)return;
      let group;
      for(const g of groups)if(g.start<=hit)group=g.key;
      return group;
    }
    capture(size=1024,fill=.86,withShadow=false){
      const old=[this.width,this.height],prev=this.fill,z=this.view.zoom,closed=this.closed;
      // A thumbnail or transparent image always shows the pet's open eyes.
      this.setBlink(0);this.view.zoom=1;this.fill=fill;
      this.resize(size,size);
      const pic=canvas(size),ctx=pic.getContext('2d');
      if(withShadow&&this.shadow)ctx.drawImage(this.shadow,0,0,size,size);
      ctx.drawImage(this.surface,0,0);
      this.view.zoom=z;this.fill=prev;this.resize(...old);this.setBlink(closed);
      return pic;
    }
    reset(){this.view={...HOME};this.spin(false);this.draw();}
    zoom(factor){this.view.zoom=clamp(this.view.zoom*factor,.65,2.3);this.draw();}
    spin(on){
      this.spinning=on;
      if(this.onSpin)this.onSpin(on);
      if(!on){cancelAnimationFrame(this.frameId);this.frameId=0;return;}
      let last=performance.now();
      const play=now=>{
        if(!this.spinning)return;
        const dt=Math.min(.05,(now-last)/1000);
        this.view.yaw+=dt*.7;last=now;
        this.draw();this.frameId=requestAnimationFrame(play);
      };
      if(!this.frameId)this.frameId=requestAnimationFrame(play);
    }
    interactive(){
      const el=this.surface, pointers=new Map();
      this.motionMedia=matchMedia('(prefers-reduced-motion: reduce)');
      this.motionMedia.addEventListener?.('change',()=>this.scheduleBlink());
      document.addEventListener('visibilitychange',()=>this.scheduleBlink());
      let drag=null, lastTap=0, pinch=0, pendingTap=0;
      const distance=()=>{const [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y);};
      const point=e=>({x:e.clientX,y:e.clientY});
      el.addEventListener('pointerdown',e=>{
        if(e.button!==0)return;
        clearTimeout(pendingTap);this.spin(false);el.setPointerCapture(e.pointerId);
        pointers.set(e.pointerId,point(e));
        drag=pointers.size===1?{...point(e),time:performance.now()}:null;
        if(pointers.size===2)pinch=distance();
      });
      el.addEventListener('pointermove',e=>{
        if(!pointers.has(e.pointerId))return;
        const prev=pointers.get(e.pointerId);
        pointers.set(e.pointerId,point(e));
        if(pointers.size===2){
          const next=distance();this.zoom(next/Math.max(pinch,1));pinch=next;
        }else if(pointers.size===1) {
          this.view.yaw-=(e.clientX-prev.x)*5/el.clientWidth;
          this.view.pitch=clamp(this.view.pitch+(e.clientY-prev.y)*3/el.clientHeight,-1.38,1.38);
          this.draw();
        }
      });
      const end=e=>{
        if(!pointers.delete(e.pointerId))return;
        const now=performance.now();
        if(e.type==='pointerup'&&drag&&now-drag.time<300&&Math.hypot(drag.x-e.clientX,drag.y-e.clientY)<5){
          clearTimeout(pendingTap);
          if(now-lastTap<250){this.reset();lastTap=0;}
          else {
            lastTap=now;
            const key=this.pick(e.clientX,e.clientY),selected=this.model;
            if(key)pendingTap=setTimeout(()=>{
              if(this.model===selected)this.onPick?.(key);
            },245);
          }
        }
        drag=null;
      };
      for(const event of ['pointerup','pointercancel','lostpointercapture']) el.addEventListener(event,end);
      el.addEventListener('wheel',e=>{
        if(e.ctrlKey||e.metaKey)return;
        e.preventDefault();this.zoom(Math.exp(-e.deltaY*.001));
      },{passive:false});
      el.addEventListener('keydown',e=>{
        const dx={ArrowLeft:-1,ArrowRight:1}[e.key],dy={ArrowUp:1,ArrowDown:-1}[e.key];
        if(dx)this.view.yaw+=dx*.15;
        else if(dy)this.view.pitch=clamp(this.view.pitch+dy*.15,-1.38,1.38);
        else if(e.key==='Home'||e.key==='0')this.reset();
        else if(['+','=','-'].includes(e.key))this.zoom(e.key==='-' ? .9 : 1.1);
        else return;
        e.preventDefault();this.spin(false);this.draw();
      });
      const observe=new ResizeObserver(()=>{
        const dpr=Math.min(this.soft?1:2,window.devicePixelRatio||1);
        this.resize(el.clientWidth*dpr,el.clientHeight*dpr);
      });
      observe.observe(el);
      el.addEventListener('webglcontextrestored',()=>{if(this.model)this.set(this.model);});
      return this;
    }
  }
  window.PetStage=Stage;
})();
