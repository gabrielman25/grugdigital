// A single, demand-driven camera for a live scene and its rendered turntables.
// Pointer and wheel handlers belong only to the coloured studio, never window.
export function orbit({area,view,zoomButton,resetButton,repaint,mode,stop,play}) {
  const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
  const neutral=()=>({yaw:-18,pitch:7,zoom:1,x:0,y:0});
  const target=neutral(),current=neutral(), fingers=new Map();
  const still=()=>mode()==='still',turn=()=>mode()==='turn';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let velocity={x:0,y:0}, previous=0, active=false, moved=0, lastTap=0;
  let lastPoint=null,prevZoom=-1;
  const inertialStop=()=>{velocity.x=0;velocity.y=0};
  function pitch(n){return clamp(n,turn()?-11:-50,turn()?25:63)}
  function crop(){
    const room=Math.max(0,.49*(1-1/target.zoom));
    target.x=clamp(target.x,-room,room);target.y=clamp(target.y,-room,room);
  }
  function scale(n,cx,cy){
    const box=view.getBoundingClientRect(), old=target.zoom;
    const nx=cx==null?0:clamp((cx-box.left-box.width/2)/box.height,-.43,.43);
    const ny=cy==null?0:clamp((box.top+box.height/2-cy)/box.height,-.46,.46);
    target.zoom=clamp(n,.62,3.6);
    const d=(1/Math.max(1,old)-1/Math.max(1,target.zoom));
    target.x+=nx*d;target.y+=ny*d;
    crop();repaint();
  }
  function pan(dx,dy){
    const px=Math.max(1,view.clientHeight*target.zoom);
    target.x-=dx/px;target.y+=dy/px;crop();repaint();
  }
  function turnBy(dx,dy){
    target.yaw+=dx;target.pitch=pitch(target.pitch+dy);repaint();
  }
  function finish(){
    for(const id of fingers.keys())if(area.hasPointerCapture(id))area.releasePointerCapture(id);
    fingers.clear();area.classList.remove('held');inertialStop();previous=0;
    active=false;lastPoint=null;lastTap=0;
  }
  function reset(immediate=false){
    finish();stop();
    if(immediate){Object.assign(current,neutral());Object.assign(target,current)}
    else{
      // Take the nearest route to the front, even after many complete orbits.
      const from=current.yaw;
      Object.assign(target,neutral());
      current.yaw=-18+((from+18+180)%360+360)%360-180;
    }
    refresh();repaint();
  }
  function refresh(){
    const on=Math.abs(target.zoom-1)>.015;
    const title=on?'Fit character':'Zoom in';
    if(zoomButton.title!==title){
      zoomButton.setAttribute('aria-label',title);zoomButton.title=title
    }
    zoomButton.setAttribute('aria-pressed',String(on));
    view.classList.toggle('close-up',target.zoom>1.02);
  }
  function wheel(e){
    if(!e.deltaY&&!e.deltaX)return;
    if(e.cancelable)e.preventDefault();
    e.stopPropagation();
    const units=e.deltaMode===1?16:e.deltaMode===2?view.clientHeight:1;
    const amount=clamp(e.deltaY*units*(e.ctrlKey?.009:.00185),-.52,.52);
    if(e.deltaY)scale(target.zoom*Math.exp(-amount),e.clientX,e.clientY);
    else if(!still()){stop();turnBy(-clamp(e.deltaX*units,-135,135)*.21,0)}
    refresh();
  }
  area.addEventListener('wheel',wheel,{passive:false,capture:true});
  function start(e){
    if(e.target.closest('button,select,input,a')||e.button!==0||fingers.size>=2||mode()==='loading')return;
    if(e.cancelable)e.preventDefault();
    inertialStop();stop();
    if(!fingers.size){view.classList.add('pointer-focus');view.focus({preventScroll:true});moved=0}
    if(fingers.size)lastTap=0;
    active=true;previous=e.timeStamp;
    fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    area.setPointerCapture(e.pointerId);area.classList.add('held');
  }
  area.addEventListener('pointerdown',start);
  area.addEventListener('pointermove',e=>{
    const point=fingers.get(e.pointerId);
    if(!point||!active)return;
    const x=e.clientX,y=e.clientY,dx=x-point.x,dy=y-point.y;
    if(dx===0&&dy===0)return;
    const elapsed=Math.max(5,e.timeStamp-previous);
    previous=e.timeStamp;
    moved+=Math.abs(dx)+Math.abs(dy);
    if(fingers.size===2){
      const other=[...fingers.values()].find(o=>o!==point);
      const before=Math.max(12,Math.hypot(other.x-point.x,other.y-point.y));
      const after=Math.max(12,Math.hypot(other.x-x,other.y-y));
      scale(target.zoom*after/before,(other.x+x)/2,(other.y+y)/2);
      pan(dx*.5,dy*.5);refresh();inertialStop();moved=Math.max(moved,16);
    }else if(e.shiftKey||still()){
      pan(dx,dy);inertialStop();
    }else{
      const unit=Math.max(260,Math.min(690,view.clientWidth,view.clientHeight*1.3));
      const ax=dx*255/unit,ay=dy*145/unit;
      turnBy(ax,ay);
      const blend=elapsed>75?1:.6;
      velocity.x+=blend*(clamp(ax/elapsed,-.66,.66)-velocity.x);
      velocity.y+=blend*(clamp(ay/elapsed,-.3,.3)-velocity.y);
    }
    point.x=x;point.y=y;
  });
  function end(e){
    if(!fingers.delete(e.pointerId))return;
    if(e.type!=='pointerup'||e.timeStamp-previous>65||moved<6||reduced.matches)inertialStop();
    if(fingers.size){previous=e.timeStamp;inertialStop();return}
    active=false;area.classList.remove('held');
    if(moved<6&&e.type==='pointerup'){
      if(lastTap&&e.timeStamp-lastTap<330&&lastPoint&&Math.hypot(e.clientX-lastPoint.x,e.clientY-lastPoint.y)<24)reset();
      else {lastTap=e.timeStamp;lastPoint={x:e.clientX,y:e.clientY}}
    }else lastTap=0;
    repaint();
  }
  for(const name of ['pointerup','pointercancel','lostpointercapture'])area.addEventListener(name,end);
  window.addEventListener('blur',finish);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)finish()});
  zoomButton.onclick=()=>{
    if(Math.abs(target.zoom-1)>.015){target.x=target.y=0;scale(1)}
    else{const b=view.getBoundingClientRect();scale(1.64,b.left+b.width/2,b.top+b.height*.14)}
    refresh();
  };
  resetButton.onclick=()=>reset();
  resetButton.title='Reset view (Home or double-click)';
  view.setAttribute('aria-keyshortcuts','ArrowLeft ArrowRight ArrowUp ArrowDown Home 0 + - Space');
  view.addEventListener('blur',()=>view.classList.remove('pointer-focus'));
  view.onkeydown=e=>{
    view.classList.remove('pointer-focus');
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    const k=e.key;
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','0',' ','+','=','-','_'].includes(k))return;
    e.preventDefault();inertialStop();
    if(k==='Home'||k==='0')reset();
    else if(k===' '&&!e.repeat&&!still())play();
    else if('+-=_'.includes(k)){scale(target.zoom*Math.pow(1.22,'+='.includes(k)?1:-1));refresh()}
    else if(k.startsWith('Arrow')){
      const dx=k==='ArrowRight'?1:k==='ArrowLeft'?-1:0;
      const dy=k==='ArrowUp'?1:k==='ArrowDown'?-1:0;
      if(still()||e.shiftKey)pan(-dx*42,dy*42);
      else{stop();turnBy(dx*15,dy*(turn()?18:10))}
    }
  };
  function animate(dt,automatic){
    const ms=dt?clamp(dt*1000,1,55):16.67;
    const fade=Math.exp(-ms/82);
    if(automatic){
      inertialStop();target.yaw+=ms*.096;current.yaw=target.yaw;
    }else if(!active){
      target.yaw+=velocity.x*82*(1-fade);
      target.pitch=pitch(target.pitch+velocity.y*82*(1-fade));
      velocity.x*=fade;velocity.y*=fade;
      if(Math.abs(velocity.x)+Math.abs(velocity.y)<.002)inertialStop();
    }
    let moving=Math.abs(velocity.x)+Math.abs(velocity.y)>.001&&!active;
    for(const key of ['yaw','pitch','zoom','x','y']){
      const delta=target[key]-current[key],angle=key==='yaw'||key==='pitch';
      if(reduced.matches||Math.abs(delta)<(angle?.025:.0004))current[key]=target[key];
      else{
        current[key]+=delta*(1-Math.exp(-ms/(active?12:angle?31:43)));
        moving=true;
      }
    }
    const {zoom,x,y,yaw,pitch:tilt}=current;
    if(!moving&&Math.abs(yaw)>720){
      const n=Math.round(yaw/360)*360;current.yaw-=n;target.yaw-=n;
    }
    if(mode()!=='live'){
      const m=view.clientHeight*zoom;
      view.style.setProperty('--view-transform','translate('+(-x*m)+'px,'+(y*m)+'px) scale('+zoom+')');
    }
    if(zoom!==prevZoom){prevZoom=zoom;view.dataset.zoom=zoom.toFixed(3)}
    view.dataset.orbit=yaw.toFixed(1)+','+tilt.toFixed(1);
    view.dataset.moving=moving?'yes':'no';
    return moving;
  }
  return {current,reset,animate,refresh};
}
