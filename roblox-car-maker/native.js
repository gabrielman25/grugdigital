// Roblox XML v4. Only the two reviewed constant sources are executable.
// Choices are bounded ValueBases and geometry. No web links, asset IDs or
// user-provided text are interpolated into the server or driver source.
import {UNIT,readRecipe,title,bodies} from './recipe.js';
import {visualNames,rgb,makeLayout,scaled,trailPose,isLit} from './layout.js';
import {controller} from './controller.js';
import {driver} from './driver.js';
import {WARN_PARTS} from '../asset-studio/voxel/blocks.js';
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const num=n=>{
  if(!Number.isFinite(n))throw Error('Invalid vehicle dimension.');
  return String(Number(n.toFixed(7)));
};
const prop=(type,key,val)=>'<'+type+' name="'+key+'">'+val+'</'+type+'>';
const xyz=v=>'<X>'+num(v[0])+'</X><Y>'+num(v[1])+'</Y><Z>'+num(v[2])+'</Z>';
const zero=[0,0,0];
const cf=(key,p=zero)=>prop('CoordinateFrame',key,xyz(p)+'<R00>1</R00><R01>0</R01><R02>0</R02><R10>0</R10><R11>1</R11><R12>0</R12><R20>0</R20><R21>0</R21><R22>1</R22>');
const rgbValue=hex=>prop('Color3','Color',['R','G','B'].map((k,i)=>
  '<'+k+'>'+num(parseInt(hex.slice(1+i*2,3+i*2),16)/255)+'</'+k+'>').join(''));
const sub=(a,b)=>a.map((v,i)=>v-b[i]),add=(a,b)=>a.map((v,i)=>v+b[i]);
const bool=(k,v)=>prop('bool',k,v?'true':'false'),ref=(k,id)=>prop('Ref',k,id),
  text=(k,v)=>prop('string',k,esc(v)),token=(k,v)=>prop('token',k,v),float=(k,v)=>prop('float',k,num(v));
const flat=['Top','Bottom','Left','Right','Front','Back'].map(f=>token(f+'Surface',0)).join('');
const spawn=[0,.45,0];
const physics=prop('PhysicalProperties','CustomPhysicalProperties',
  '<CustomPhysics>true</CustomPhysics><Density>0.8</Density><Friction>0.35</Friction><Elasticity>0</Elasticity>'+
  '<FrictionWeight>20</FrictionWeight><ElasticityWeight>20</ElasticityWeight><AcousticAbsorption>1</AcousticAbsorption>');

export const partCount=(c,m)=>m.count+6+(c.nitro?12:0);
export function modelXML(recipe,m) {
  const c=readRecipe(recipe),L=makeLayout(c,m),b=bodies[c.kind];
  if(partCount(c,m)>WARN_PARTS)throw Error('This car exceeds the native vehicle Part budget.');
  let seq=0,actualParts=0;
  const next=()=>'RBX'+(++seq),car=next(),root=next();
  const item=(type,name,props='',children='',id=next())=>
    '<Item class="'+type+'" referent="'+id+'"><Properties>'+text('Name',name)+props+'</Properties>'+children+'</Item>\n';
  function solid(id,name,size,point,opt={},children=''){
    if(size.some(n=>n<.001||n>128))throw Error('A vehicle part is outside the allowed size range.');
    const physical=!!opt.physical,seat=!!opt.seat;
    const props=cf('CFrame',add(point,spawn))+prop('Vector3','size',xyz(size))+
      prop('Color3uint8','Color3uint8',0xff000000+(opt.rgb??0x252a32))+
      float('Transparency',opt.alpha??1)+token('Material',opt.material??272)+
      bool('Anchored',false)+bool('Massless',!physical)+bool('CanCollide',physical)+
      bool('CanQuery',physical)+bool('CanTouch',physical||seat)+bool('CastShadow',false)+
      (seat?bool('Disabled',false)+bool('HeadsUpDisplay',false)+float('MaxSpeed',c.top)+
      float('Torque',0)+float('TurnSpeed',0):token('shape',1))+flat+
      (physical?prop('int','RootPriority',127)+physics:'');
    actualParts++;
    return item(seat?'VehicleSeat':'Part',name,props,children,id);
  }
  function connect(a,b,delta,motor){
    return item(motor?'Motor6D':'Weld',motor||'Mount',
        ref('Part0',a)+ref('Part1',b)+cf('C0',delta)+cf('C1'));
  }
  function visible(rows,parent,parentPos,origin) {
    return rows.map(row=>{
      const id=next(),slot=row[6],p=scaled(row);
      const position=add(origin,p.slice(0,3));
      const material=isLit(slot,c)?288:slot===9?1568:slot===12?1088:2310;
      return solid(id,visualNames[slot],p.slice(3),position,
        {alpha:slot===9?.23:0,material,rgb:rgb(c,slot)},connect(parent,id,sub(position,parentPos)));
    }).join('');
  }
  function light(point,kind,enabled,color,brightness,range,name){
    const spot=kind==='SpotLight';
    const bulb=item(kind,name,bool('Enabled',enabled&&brightness>0)+rgbValue(color)+float('Brightness',brightness)+
      float('Range',range)+bool('Shadows',false)+(spot?token('Face',5)+float('Angle',58):''));
    return item('Attachment',name+'Mount',cf('CFrame',sub(point,L.root)),bulb);
  }
  const lights=L.head.map((p,i)=>light(p,'SpotLight',c.headlights,c.paint[6],c.beam,50,'Headlight'+(i+1))).join('')+
    [-1,1].map((s,i)=>light([s*(L.w-.55),L.glow[1],0],'PointLight',c.underglow,c.glowColor,c.glow,9,'Underbody'+(i+1))).join('');
  const chassis=solid(root,'Chassis',L.chassis,L.root,{physical:true},lights);
  const prompt=item('ProximityPrompt','Drive',text('ActionText','Drive')+text('ObjectText',title(c))+
    bool('RequiresLineOfSight',false)+float('MaxActivationDistance',12)+token('KeyboardKeyCode',101)+token('GamepadKeyCode',1000));
  const seatId=next();
  const seat=solid(seatId,'DriverSeat',[2.05,.36,1.85],L.seat,{seat:true},
    prompt+connect(root,seatId,sub(L.seat,L.root)));
  const visual=item('Folder','Body','',visible(m.body.rows,root,L.root,[0,L.delta,0]));
  const wheels=L.axles.map(({id,p})=>{
    const hubId=next();
    const hub=solid(hubId,'Hub',[.4,.4,.4],p,{},connect(root,hubId,sub(p,L.root),'Axle'));
    return item('Model',id,ref('PrimaryPart',hubId),hub+visible(m.wheel.rows,hubId,p,p));
  }).join('');
  const exhaust=item('Folder','Exhaust','',c.nitro?Array.from({length:12},(_,i)=>{
    const id=next(),p=L.nozzles[i%2],{size}=trailPose(c,i,0);
    return solid(id,'Block'+(i+1),size,p,{material:288,rgb:parseInt(c.boostColor.slice(1),16)},
      connect(root,id,sub(p,L.root),'Flame'));
  }).join(''):'');
  const values={TireRadius:L.r,Travel:c.travel,SpringHz:c.spring,Damping:c.damping,
    Grip:c.grip,SteerAngle:c.steer,TopSpeed:c.top,Acceleration:c.accel,Braking:c.braking,
    BoostPercent:c.power,BurnSeconds:c.duration,RechargeSeconds:c.cooldown,PlumeLength:c.plume};
  const tuning=item('Configuration','Tuning','',Object.entries(values).map(([k,v])=>
    item('NumberValue',k,prop('double','Value',num(v)))).join('')+
    item('BoolValue','Nitro',bool('Value',c.nitro))+item('StringValue','Drive',text('Value',c.drive))+
    item('StringValue','Trail',text('Value',c.trail)));
  const input=item('LocalScript','Driver',bool('Disabled',true)+text('Source',driver),
    item('ObjectValue','Car',ref('Value',car)));
  const server=item('Script','GrugVehicle',bool('Disabled',false)+text('Source',controller),input);
  const model=item('Model','Grug '+title(c)+' · '+b.name,ref('PrimaryPart',root)+token('ModelStreamingMode',1),
    chassis+seat+visual+wheels+exhaust+tuning+item('RemoteEvent','Controls')+server,car);
  if(actualParts!==partCount(c,m))throw Error('The Part count changed during export.');
  return '<roblox version="4"><External>null</External><External>nil</External>\n'+model+'</roblox>';
}
