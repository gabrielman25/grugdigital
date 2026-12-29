// Roblox XML v4. Only the two reviewed constant sources are executable.
// Choices are bounded ValueBases and geometry. No web links, asset IDs or
// user-provided text are interpolated into the server or driver source.
import {UNIT,readRecipe,title,bodies} from './recipe.js';
import {visualNames,rgb,makeLayout,scaled,trailPose,isLit,cylinder,metallic} from './layout.js';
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
// X is the axle. The suspension prismatic's local X points straight up.
const cf=(key,p=zero,angle=0,wedge=0)=>{
  const u=angle==='up',c=u?0:Math.cos(angle),s=u?0:Math.sin(angle);
  const matrix=wedge===2?[-1,0,0,0,1,0,0,0,-1]:u?[0,-1,0,1,0,0,0,0,1]:[1,0,0,0,c,-s,0,s,c];
  const rotation=matrix.map((v,i)=>{
    const k='R'+Math.floor(i/3)+(i%3);
    return '<'+k+'>'+num(v)+'</'+k+'>';
  }).join('');
  return prop('CoordinateFrame',key,xyz(p)+rotation);
};
const rgbValue=hex=>prop('Color3','Color',['R','G','B'].map((k,i)=>
  '<'+k+'>'+num(parseInt(hex.slice(1+i*2,3+i*2),16)/255)+'</'+k+'>').join(''));
const sub=(a,b)=>a.map((v,i)=>v-b[i]),add=(a,b)=>a.map((v,i)=>v+b[i]);
const bool=(k,v)=>prop('bool',k,v?'true':'false'),ref=(k,id)=>prop('Ref',k,id),
  text=(k,v)=>prop('string',k,esc(v)),token=(k,v)=>prop('token',k,v),float=(k,v)=>prop('float',k,num(v));
const flat=['Top','Bottom','Left','Right','Front','Back'].map(f=>token(f+'Surface',0)).join('');
const spawn=[0,.45,0];
const physics=(density,friction)=>prop('PhysicalProperties','CustomPhysicalProperties',
  '<CustomPhysics>true</CustomPhysics><Density>'+num(density)+'</Density><Friction>'+num(friction)+'</Friction><Elasticity>0</Elasticity>'+
  '<FrictionWeight>100</FrictionWeight><ElasticityWeight>20</ElasticityWeight><AcousticAbsorption>1</AcousticAbsorption>');

export const partCount=(c,m)=>m.count+10+(c.nitro?12:0);
export function modelXML(recipe,m) {
  const c=readRecipe(recipe),L=makeLayout(c,m),b=bodies[c.kind];
  if(partCount(c,m)>WARN_PARTS)throw Error('This car exceeds the native vehicle Part budget.');
  let seq=0,actualParts=0;
  const next=()=>'RBX'+(++seq),car=next(),root=next();
  const item=(type,name,props='',children='',id=next())=>
    '<Item class="'+type+'" referent="'+id+'"><Properties>'+text('Name',name)+props+'</Properties>'+children+'</Item>\n';
  function solid(id,name,size,point,opt={},children=''){
    if(size.some(n=>n<.001||n>128))throw Error('A vehicle part is outside the allowed size range.');
    const physical=!!opt.physical,seat=!!opt.seat,solid=physical||opt.tire;
    const props=cf('CFrame',add(point,spawn),opt.angle,opt.wedge)+prop('Vector3','size',xyz(size))+
      prop('Color3uint8','Color3uint8',0xff000000+(opt.rgb??0x252a32))+
      float('Transparency',opt.alpha??1)+token('Material',opt.material??272)+
      bool('Anchored',false)+bool('Massless',!solid&&!opt.hub)+bool('CanCollide',solid)+
      bool('CanQuery',solid)+bool('CanTouch',solid||seat)+bool('CastShadow',false)+
      (seat?bool('Disabled',false)+bool('HeadsUpDisplay',false)+float('MaxSpeed',c.top)+
      float('Torque',0)+float('TurnSpeed',0):opt.wedge?'':token('shape',opt.cylinder?2:1))+flat+
      (physical?prop('int','RootPriority',127)+physics(.8,.35):
       opt.hub?prop('int','RootPriority',32)+physics(1.4,.35):
       opt.tire?prop('int','RootPriority',64)+physics(.4,.55+.085*c.grip):'');
    actualParts++;
    return item(seat?'VehicleSeat':opt.wedge?'WedgePart':'Part',name,props,children,id);
  }
  function connect(a,b,delta,motor,angle=0,wedge=0){
    return item(motor?'Motor6D':'Weld',motor||'Mount',
        ref('Part0',a)+ref('Part1',b)+cf('C0',delta,angle,wedge)+cf('C1'));
  }
  function visible(rows,parent,parentPos,origin) {
    return rows.map(row=>{
      const id=next(),slot=row[6],p=scaled(row);
      const position=add(origin,p.slice(0,3));
      const material=isLit(slot,c)?288:slot===9?1568:metallic(slot)?1088:2310;
      return solid(id,visualNames[slot],p.slice(3),position,
        {alpha:slot===9?.23:0,material,rgb:rgb(c,slot),cylinder:cylinder(slot),angle:row[7],wedge:row[8]},
        connect(parent,id,sub(position,parentPos),null,row[7],row[8]));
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
  const attached=(id,name,p=zero,angle=0)=>item('Attachment',name,cf('CFrame',p,angle),'',id);
  const link=(kind,name,a,b,props)=>item(kind,name,
    ref('Attachment0',a)+ref('Attachment1',b)+bool('Enabled',true)+bool('Visible',false)+props);
  const neutral=c.travel+1.25;
  const quarter=L.chassis.reduce((v,x)=>v*x,.8)/4,omega=2*Math.PI*c.spring;
  const wheels=L.axles.map(({id,p,front})=>{
    // A steering yoke carries a vertically sliding hub. Only the rubber
    // cylinder touches the ground. Rim details are welded to the spinning tire.
    const yokeId=next(),hubId=next(),tireId=next();
    const upper=next(),lower=next(),tower=next(),base=next(),pin=next(),axis=next();
    const yoke=solid(yokeId,'Yoke',[.43,.43,.43],p,{},
      connect(root,yokeId,sub(p,L.root),front?'Steer':null)+
      attached(upper,'Guide',zero,'up')+attached(tower,'Tower',[0,neutral,0]));
    const slider=link('PrismaticConstraint','Slide',upper,lower,token('ActuatorType',0)+
      bool('LimitsEnabled',true)+float('LowerLimit',-c.travel)+float('UpperLimit',c.travel)+float('Restitution',0));
    const spring=link('SpringConstraint','Suspension',tower,base,
      float('FreeLength',neutral+196.2/(omega*omega))+float('Stiffness',quarter*omega*omega)+
      float('Damping',2*quarter*omega*c.damping)+float('MaxForce',quarter*196.2*6));
    const axle=link('HingeConstraint','Axle',pin,axis,token('ActuatorType',1)+bool('LimitsEnabled',false)+
      float('MotorMaxAcceleration',600)+float('MotorMaxTorque',quarter*c.braking*L.r)+float('AngularVelocity',0));
    const hub=solid(hubId,'Hub',[.8,.8,.8],p,{hub:true},
      attached(lower,'Guide',zero,'up')+attached(base,'Base')+attached(pin,'Pin')+slider+spring+axle);
    const rows=p[0]<0?m.wheel.left:m.wheel.rows;
    const clearance=item('NoCollisionConstraint','ChassisClearance',
      ref('Part0',root)+ref('Part1',tireId)+bool('Enabled',true));
    const wheel=solid(tireId,'Tire',scaled(rows[0]).slice(3),p,
      {alpha:0,tire:true,cylinder:true,material:2311,rgb:rgb(c,13)},
      attached(axis,'Bearing')+clearance);
    return item('Model',id,ref('PrimaryPart',tireId),yoke+hub+wheel+visible(rows.slice(1),tireId,p,p));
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
