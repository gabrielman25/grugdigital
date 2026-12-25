// GLSL surface library. Each surface fills S: colour, height, roughness, translucency, coverage.
// The baker evaluates it once per map; the normal map is derived from the baked height.
export const NOISE = /* glsl */`
precision highp float; precision highp int;
uvec3 pcg(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
uniform float uSeed;
vec3 h3(vec3 p){ return vec3(pcg(uvec3(ivec3(p)+ivec3(5000)+ivec3(int(uSeed)))))*(1./4294967295.); }
vec2 wrap(vec2 i, vec2 per){ return mod(i,per); }
float vn(vec2 p, vec2 per){ vec2 i=floor(p), f=p-i; f=f*f*f*(f*(f*6.-15.)+10.);
  float a=h3(vec3(wrap(i,per),7.)).x,b=h3(vec3(wrap(i+vec2(1,0),per),7.)).x,c=h3(vec3(wrap(i+vec2(0,1),per),7.)).x,d=h3(vec3(wrap(i+vec2(1),per),7.)).x;
  return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
float fbm(vec2 p, vec2 per, int o){ float s=0.,a=.5,n=0.; for(int i=0;i<o;i++){ s+=a*vn(p+float(i)*17.,per); n+=a; a*=.5; p*=2.; per*=2.; } return s/n; }
float vn3(vec3 p){ vec3 i=floor(p), f=p-i; f=f*f*(3.-2.*f); float r=0.;
  for(int k=0;k<8;k++){ vec3 o=vec3(k&1,(k>>1)&1,(k>>2)&1); vec3 w=mix(1.-f,f,o); r+=w.x*w.y*w.z*h3(i+o).x; } return r; }
float fbm3(vec3 p, int o){ float s=0.,a=.5,n=0.; for(int i=0;i<o;i++){ s+=a*vn3(p); n+=a; a*=.5; p=p*2.03+11.; } return s/n; }
// x = distance to nearest, y = distance to cell border (approx), zw = cell id
vec4 voro(vec2 p, vec2 per, float jit){ vec2 i=floor(p), f=p-i; float a=9.,b=9.; vec2 id=vec2(0);
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec3 h=h3(vec3(wrap(i+g,per),3.)); vec2 d=g+.5+(h.xy-.5)*jit-f; float q=dot(d,d); if(q<a){b=a;a=q;id=wrap(i+g,per);} else if(q<b) b=q; }
  a=sqrt(a); b=sqrt(b); return vec4(a,b-a,id); }
vec4 voro3(vec3 p, float jit){ vec3 i=floor(p), f=p-i; float a=9.,b=9.; vec3 id=vec3(0);
  for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec3 g=vec3(x,y,z); vec3 d=g+.5+(h3(i+g)-.5)*jit-f; float q=dot(d,d); if(q<a){b=a;a=q;id=i+g;} else if(q<b) b=q; }
  a=sqrt(a); b=sqrt(b); return vec4(a,b-a,h3(id+31.).xy); }
struct S { vec3 col; float h; float rough; float trans; float a; };
float sat(float x){ return clamp(x,0.,1.); }
`;

const LEAF = /* glsl */`
uniform sampler2D uSrc; uniform vec2 uGrid; uniform float uAspect,uRet,uBulge,uVeinAmt,uRough,uTrans,uDamage,uBloom,uBaseAmt,uMottle,uVar; uniform vec3 uC1,uC2,uVein,uY,uR,uB,uBase,uEdge; uniform float uEdgeAmt; uniform vec4 uAge;
vec2 srcAt(vec2 uv,float l){ vec2 e=exp2(l)/vec2(textureSize(uSrc,0))*.5; return (textureLod(uSrc,uv+e,l).rg+textureLod(uSrc,uv-e,l).rg+textureLod(uSrc,uv+vec2(e.x,-e.y),l).rg+textureLod(uSrc,uv+vec2(-e.x,e.y),l).rg)*.25; }
void surf(vec2 uv, out S s){
  vec2 g=uv*uGrid, tile=floor(g), q=fract(g); float id=tile.x+tile.y*uGrid.x, age=uAge[int(id)&3];
  vec2 P=vec2(1e4); vec2 p=vec2((q.x-.5)*uAspect,q.y)+tile*vec2(3.,5.)+20.;
  vec3 t=texture(uSrc,uv).rgb; float cov=t.r, vein=t.g/max(cov,.2), tone=t.b/max(cov,.2);
  float R=float(textureSize(uSrc,0).y)/2048.; float L=log2(max(R,.25));
  vec2 b1=srcAt(uv,2.5+L), b2=srcAt(uv,4.+L), b3=srcAt(uv,5.3+L);
  float edge=1.-smoothstep(.55,1.,b2.r); vein=min(1.,vein); float vb=sat(b2.g*2.2/max(b2.r,.3)), vs=sat(b1.g*1.6/max(b1.r,.3));
  vec2 wp=p+.02*vec2(vn(p*18.,P),vn(p*18.+9.,P));
  vec4 c1=voro(wp*uRet,P,.95), c2=voro(wp*uRet*2.7+4.,P,.95);
  float ret=(1.-smoothstep(.0,.16,c1.y)), ret2=(1.-smoothstep(.0,.2,c2.y));
  float lo=fbm(p*3.5,P,4), mid=fbm(p*14.+3.,P,4), fine=fbm(p*170.,P,2);
  // relief: veins sit in grooves on the upper face with quilted tissue between them
  s.h=.5-uBulge*(vb*.55+vs*.35)-.2*vein-.05*ret-.018*ret2+.035*(fine-.5)+.1*(mid-.5)+.12*(tone-.5);
  vec3 col=mix(uC1,uC2,smoothstep(.25,.75,lo+uVar*(tone-.5)));
  col*=.86+.28*mid; col*=.78+.44*tone;
  col=mix(col,col*vec3(1.18,1.12,.8),smoothstep(.55,.8,fbm(p*7.+31.,P,3))*uMottle);
  col*=1.-.10*(1.-vb)*uBulge; col=mix(col,col*1.22,(1.-c1.x)*.18);
  col=mix(col,uVein,sat(vein*1.1)*uVeinAmt+ret*.13*uVeinAmt+ret2*.05*uVeinAmt);
  col=mix(col,uBase,uBaseAmt*(1.-smoothstep(.15,.75,q.y+.25*(lo-.5)-.2*vb)));
  col=mix(col,uEdge,uEdgeAmt*smoothstep(.0,.9,edge+.5*(mid-.5)));
  // senescence runs from the margin inward and the veins stay green longest
  float sn=age*1.55+(lo-.5)*.55+(mid-.5)*.3+edge*.3*sat(age*3.)-vb*.42*sat(1.4-age);
  float lum=dot(col,vec3(.25,.65,.1))/max(.02,dot(mix(uC1,uC2,.5),vec3(.25,.65,.1)));
  float det=mix(1.,clamp(lum,.45,1.7),.75);
  float act=smoothstep(.02,.12,age);
  col=mix(col,uY*det,act*smoothstep(.18,.62,sn)); col=mix(col,uR*det,act*smoothstep(.6,1.05,sn)); col=mix(col,uB*det,act*smoothstep(1.12,1.5,sn));
  // wear: lesions with a yellow halo, scorched margins, insect holes
  vec4 sp=voro(p*11.+vec2(fbm(p*30.,P,2)*.5),P,1.); float sr=h3(vec3(sp.zw,91.)).x, sz=h3(vec3(sp.zw,92.)).y;
  float on=step(1.-uDamage*.55,sr), rad=mix(.08,.34,sz*sz);
  col=mix(col,uY*.9,on*.6*(1.-smoothstep(rad,rad+.2,sp.x))); col=mix(col,uB*(.6+.6*mid),on*(1.-smoothstep(rad*.75,rad,sp.x)));
  float burn=smoothstep(.5,.95,edge+(mid-.5)*1.2+(lo-.5))*smoothstep(.15,.9,uDamage+age*.3*sat(uDamage*6.)); col=mix(col,uB*(.7+.5*mid),burn*.85);
  vec4 ho=voro(p*6.5+fbm(p*22.,P,3)*.6+50.,P,1.); float hr=h3(vec3(ho.zw,55.)).x, hz=.1+.22*h3(vec3(ho.zw,56.)).x;
  float hon=step(1.-uDamage*.32,hr)*(1.-step(.75,vein)); float hole=hon*(1.-smoothstep(hz-.012,hz+.012,ho.x)); col=mix(col,uB*.8,hon*(1.-smoothstep(hz,hz+.07,ho.x)));
  col=mix(col,vec3(.52,.6,.6),uBloom*(.45+.55*fbm(p*9.+70.,P,4))*(1.-.4*vein));
  s.col=max(col,vec3(.003)); s.a=cov*(1.-hole);
  s.h-=.12*on*(1.-smoothstep(rad*.6,rad,sp.x));
  s.rough=clamp(uRough+.16*(mid-.5)+.1*vein+.12*burn+.18*uBloom-.05*(1.-c1.x)+.25*act*smoothstep(.7,1.4,sn),.16,1.);
  s.trans=uTrans*(1.-.62*vein)*(1.-.25*ret)*(.8+.4*mid)*(1.-.7*burn);
}`;

// Bark tiles in both axes.
const BARK = /* glsl */`
uniform vec3 uC1,uC2,uC3; uniform float uRough,uScale,uStretch,uCrack,uLichen; uniform int uType;
void surf(vec2 uv, out S s){
  float a=1.; vec2 P=vec2(8.); vec2 w=vec2(fbm(uv*4.,vec2(4.),4),fbm(uv*4.+13.,vec2(4.),4))-.5; float n=fbm(uv*8.,P,6), f=fbm(uv*vec2(64.,32.),vec2(64.,32.),4); vec3 col; float h, r=uRough;
  float N=max(2.,floor(uScale+.5)), M=max(1.,floor(N*uStretch+.5)); vec2 per=vec2(N,M);
  if(uType==0||uType==1){ // furrowed or plated
    vec2 p=uv*per+w*vec2(1.3,.9)+.35*(vec2(fbm(uv*16.,vec2(16.),3),fbm(uv*16.+5.,vec2(16.),3))-.5)*2.;
    vec4 v=voro(p,per,.95); vec4 v2=voro(p*vec2(2.,3.)+3.,per*vec2(2.,3.),.95);
    float gap=smoothstep(.0,uCrack,v.y), gap2=smoothstep(0.,.22,v2.y); float idr=h3(vec3(v.zw,12.)).x;
    float strand=fbm(vec2(uv.x*N*6.+w.x*5.,uv.y*M*2.5),vec2(N*6.,floor(M*2.5+.5)),4);
    if(uType==0){ h=gap*(.55+.2*idr)+.16*gap2*gap+.22*(strand-.5)+.12*(f-.5); }
    else { float lay=floor((idr+n*.8)*4.)/4.; float fl=voro(p*3.+w*2.,per*3.,.9).y; h=gap*(.45+.3*lay)+.12*smoothstep(0.,.12,fl)+.1*(f-.5)+.08*(strand-.5); }
    float d=sat(h); col=mix(uC2,uC1,smoothstep(.12,.72,d+.25*(n-.5))); col=mix(col,uC1*mix(.78,1.28,idr),.5*gap); col*=.72+.56*f; col*=.8+.4*strand;
  } else if(uType==2||uType==3){ // smooth with lenticels; 3 = papery birch
    float ln=0.,rim=0.; for(int k=0;k<2;k++){ vec2 pr=k==0?vec2(5.,26.):vec2(9.,44.); vec2 p=uv*pr+vec2(w.x*.7,w.y*1.4); vec2 i=floor(p); vec3 r3=h3(vec3(wrap(i,pr),float(20+k))); vec2 q=fract(p)-.5-(r3.xy-.5)*.4; float len=.1+.36*r3.z; float on=step(.62,h3(vec3(wrap(i,pr),30.)).y);
      float m=on*(1.-smoothstep(.6,1.,length(q/vec2(len,.16+.12*r3.x)))); ln=max(ln,m); }
    float band=fbm(vec2(uv.x*3.+w.x,uv.y*36.+w.y*3.),vec2(3.,36.),4);
    h=.5+.16*(band-.5)+.09*(n-.5)+.05*(f-.5); col=mix(uC2,uC1,smoothstep(.25,.7,n*.5+band*.5)); col*=.86+.28*f;
    if(uType==2){ h+=.13*ln; col=mix(col,uC3,ln*.75); r-=.08*(1.-ln); }
    else { h-=.12*ln; col=mix(col,vec3(.018,.015,.013),ln*.92); vec2 bp=vec2(3.,5.); vec4 sc=voro(uv*bp+w*1.1,bp,.9); float so=step(.6,h3(vec3(sc.zw,8.)).x); float k=so*(1.-smoothstep(.12,.42,sc.x+.6*(n-.5)+.2*(f-.5))); h=mix(h,.25+.7*f,k); col=mix(col,vec3(.03,.025,.022)*(.5+1.4*f),k*.95);
      float peel=smoothstep(.62,.7,fbm(vec2(uv.x*4.,uv.y*20.)+w*2.,vec2(4.,20.),4)); col=mix(col,uC3,peel*.45); h+=.12*peel; }
  } else if(uType==4){ // palm: leaf scars and fibre
    float y=uv.y*M+.35*w.y+.12*sin(uv.x*6.2832); float k=fract(y), rr=h3(vec3(mod(floor(y),M),0.,4.)).x; float scar=smoothstep(.0,.06,k)*(1.-smoothstep(.5,1.,k)*.55); float fib=fbm(vec2(uv.x*48.+w.x*6.,uv.y*10.),vec2(48.,10.),4);
    float cr=fbm(vec2(uv.x*22.+w.x*4.,uv.y*5.),vec2(22.,5.),3); h=.4*scar+.3*(fib-.5)-.35*smoothstep(.62,.72,cr)+.1*f; col=mix(uC2,uC1,sat(h*1.4+.1))*(.72+.5*fib)*(.85+.3*rr); col=mix(col,uC2*.45,1.-smoothstep(0.,.07,k)); col=mix(col,uC2*.5,smoothstep(.62,.74,cr)*.7);
  } else { // 5 = herbaceous stem
    float rib=.5+.5*cos(uv.x*6.2832*N+w.x*2.); float str=fbm(vec2(uv.x*40.,uv.y*3.),vec2(40.,3.),4); float sp=voro(uv*vec2(26.,52.),vec2(26.,52.),1.).x; h=.35*rib+.18*(str-.5)+.05*(f-.5)+.05*(1.-smoothstep(.05,.2,sp)); col=mix(uC2,uC1,sat(.25+.5*rib+.6*(str-.5)))*(.84+.32*n); col=mix(col,uC3,.6*smoothstep(.5,.78,fbm(uv*vec2(4.,3.)+7.,vec2(4.,3.),4))); r+=.1*(str-.5);
  }
  if(uType<5){ float li=smoothstep(.62-.25*uLichen,.72-.2*uLichen,fbm(uv*5.+2.,vec2(5.),6)+.25*(f-.5))*step(.01,uLichen); vec3 lc=mix(vec3(.27,.31,.2),vec3(.13,.17,.05),fbm(uv*3.,vec2(3.),2)); col=mix(col,lc*(.6+.8*f),li*sat(uLichen*1.6)*.8); h+=li*.07*f; r=mix(r,.95,li); }
  s.col=max(col,vec3(.004)); s.h=h; s.rough=clamp(r+.14*(f-.5),.2,1.); s.trans=0.; s.a=a; }`;

// Fruit skins are evaluated on a sphere, so there is no seam and no pinching at the poles. q.y = 0 is the stem end.
const FRUIT = /* glsl */`
uniform vec3 uC1,uC2,uC3; uniform float uRough,uRipe,uRibs,uBloom,uWear,uTrans; uniform int uType;
void surf(vec2 uv, out S s){
  float th=uv.x*6.28318, ph=uv.y*3.14159; vec3 d=vec3(cos(th)*sin(ph),cos(ph),sin(th)*sin(ph)); float y=uv.y;
  float n=fbm3(d*2.2,4), m=fbm3(d*9.+4.,4), f=fbm3(d*46.,2); vec3 col; float h=.5,r=uRough,tr=uTrans;
  float ripe=smoothstep(0.,1.,uRipe*1.5-.25+(n-.5)*.8+(d.x*.18)-(1.-y)*.12);
  col=mix(uC3,uC1,ripe);
  if(uType==0){ // plain glossy skin: tomato, cherry, pepper, aubergine, grape
    col=mix(col,uC2,.55*smoothstep(.45,.75,n)*ripe); col*=.92+.16*m; float shoulder=1.-smoothstep(.0,.16,y+.05*(n-.5)); col=mix(col,uC3,.45*shoulder*(1.-.5*uRipe)); h+=.05*(n-.5)+.012*(f-.5);
    vec4 v=voro3(d*26.,1.); col=mix(col,col*1.25+.01,.35*(1.-smoothstep(.02,.1,v.x))); }
  else if(uType==1){ // apple and pear: blush, fine streaks, lenticels
    float st=fbm3(vec3(cos(th)*9.,y*1.1,sin(th)*9.),4), st2=fbm3(vec3(cos(th)*28.,y*2.,sin(th)*28.),3); float bl=sat((n-.5)*1.6+d.x*.35+.25+uRipe*.75); vec3 bg=mix(uC3,uC2,sat(uRipe*.9)); float k=sat(bl*smoothstep(.28,.62,st*.6+st2*.4+bl*.35-.08));
    col=mix(bg,uC1,k); col*=.88+.24*st2; col=mix(col,uC2*.9,.35*smoothstep(.55,.75,st2)*k); vec4 v=voro3(d*13.,1.); col=mix(col,vec3(.55,.42,.2),.75*(1.-smoothstep(.03,.075,v.x))*step(.35,v.z)); float cav=1.-smoothstep(.03,.13,y+.05*(st-.5)); col=mix(col,vec3(.2,.13,.05),cav*.65); r+=cav*.3; h+=.02*(f-.5)-.02*(1.-smoothstep(.03,.07,v.x)); }
  else if(uType==2){ // citrus: oil glands
    vec4 v=voro3(d*17.,.9), w=voro3(d*33.+7.,.9); float pit=(1.-smoothstep(.06,.38,v.x)); h=.62-.32*pit-.1*(1.-smoothstep(.05,.35,w.x))+.12*(n-.5)+.06*(m-.5); col=mix(col,uC2,.45*smoothstep(.4,.7,n)); col*=.9+.2*m; col*=1.-.16*pit; col=mix(col,vec3(.28,.2,.07),.6*(1.-smoothstep(.012,.04,y))); col=mix(col,vec3(.4,.27,.12)*.8,uWear*smoothstep(.66,.72,m)); r+=.12*(1.-pit)*.5; }
  else if(uType==3){ // peach: blush with velvet
    float bl=smoothstep(.3,.75,n+.35*d.x+uRipe*.35-.12+.25*(m-.5)); col=mix(mix(uC3,uC2,uRipe),uC1,bl); vec4 v=voro3(d*20.,1.); col=mix(col,uC2*1.1,.3*(1.-smoothstep(.05,.2,v.x))*bl); col*=.88+.24*f; h=.5+.1*(f-.5)+.05*(m-.5)-.35*(1.-smoothstep(0.,.10,abs(sin(th*.5))))*.4; r=.85+.1*f; }
  else if(uType==4){ // watermelon: jagged dark stripes
    float a=uv.x*uRibs+(fbm3(vec3(cos(th)*3.,y*9.,sin(th)*3.),4)-.5)*1.1; float k=abs(fract(a)-.5)*2.; float j=fbm3(vec3(cos(th)*12.,y*26.,sin(th)*12.),4); float st=smoothstep(.35,.62,k+.75*(j-.5)); float net=voro3(d*16.+m*2.,1.).y; col=mix(uC1,uC2,st); col=mix(col,uC2*1.1,(1.-st)*.35*(1.-smoothstep(.0,.12,net))); col*=.85+.3*m; vec3 yc=vec3(.62,.5,.16); col=mix(col,yc,smoothstep(.86,.95,-d.x+.12*(n-.5))); h=.5+.05*(m-.5)+.02*(f-.5); }
  else if(uType==5){ // pumpkin and squash: ribs, warts, pale flecking
    float k=abs(fract(uv.x*uRibs)-.5)*2.; float gr=smoothstep(.72,1.,k); col=mix(col,uC2,.5*smoothstep(.45,.75,n)); col*=1.-.38*gr; float fl=smoothstep(.58,.72,fbm3(vec3(cos(th)*24.,y*14.,sin(th)*24.),4)); col=mix(col,col*1.35+vec3(.04,.03,.01),fl*.55); col=mix(col,uC3,.6*(1.-smoothstep(.02,.12,y))*(1.-.4*uRipe)); h=.5+.14*(m-.5)+.05*fl+.04*(f-.5)-.1*gr; }
  else if(uType==6){ // strawberry: achenes seated in dimples
    float rows=13.; float v=uv.y*rows; float row=floor(v); float cnt=max(5.,floor(17.*sin(3.14159*(row+.5)/rows)*(1.15-.55*(row/rows))+.5)); vec2 q=vec2(fract(uv.x*cnt+mod(row,2.)*.5),fract(v))-.5; vec3 jr=h3(vec3(floor(uv.x*cnt+mod(row,2.)*.5),row,3.)); q+=(jr.xy-.5)*.16; float e=length(q*vec2(1.25,.95)*2.); float dim=smoothstep(.95,.35,e), seed=1.-smoothstep(.19,.27,length(q*vec2(2.,1.25)));
    h=.72-.55*dim+.42*seed+.03*(m-.5); col=mix(uC1,uC2,.4*smoothstep(.4,.7,m)); col=mix(col,uC3,smoothstep(.2,.02,y+.06*(m-.5))*.8+(1.-uRipe)*.85*smoothstep(1.,.2,y+uRipe*.6)); col*=1.-.42*dim*(1.-seed); col=mix(col,mix(vec3(.62,.42,.1),vec3(.42,.2,.05),jr.z),seed); r+=seed*.3; }
  else if(uType==7){ // maize kernels
    float R=max(8.,floor(uRibs+.5)), K=34.; vec2 q=vec2(uv.x*R,uv.y*K); q.y+=.25*sin(floor(q.x)*2.4); q.x+=.12*(vn3(vec3(uv.y*14.,floor(q.x),1.))-.5); vec2 i=floor(q); vec2 e=fract(q)-.5; vec3 jr=h3(vec3(mod(i.x,R),i.y,6.)); float dd=pow(pow(abs(e.x*2.),3.2)+pow(abs(e.y*2.),3.2),1./3.2); h=1.-pow(sat(dd),3.4)-.18*(1.-smoothstep(.0,.35,length(e*vec2(1.,1.3)))); col=mix(uC1,uC2,jr.x*.8); col=mix(col,uC3,step(.985,jr.y)*.6); col*=.8+.4*jr.z; col*=.35+.65*smoothstep(1.02,.7,dd); tr=.35*(1.-sat(dd)); }
  else if(uType==8){ // banana and plantain: angular, freckled, dark ends
    col=mix(uC3,uC1,smoothstep(.1,.7,uRipe+.25*(n-.5)-.25*(1.-smoothstep(0.,.16,min(y,1.-y))))); float fr=smoothstep(.66,.74,m+.16*uWear+.05*(f-.5)); col=mix(col,vec3(.12,.055,.02),fr*uRipe*.8); col=mix(col,vec3(.05,.03,.02),smoothstep(.95,.985,y)); col*=.9+.2*fbm3(vec3(cos(th)*20.,y*3.,sin(th)*20.),3); h=.5+.05*(m-.5); }
  else if(uType==9){ // fibrous husk: coconut, dry capsule, seed head
    float fb=fbm3(vec3(cos(th)*22.,y*3.,sin(th)*22.),5); col=mix(col,uC2,smoothstep(.3,.75,fb)); col*=.7+.6*fb; h=.4+.5*fb; r+=.1*fb; }
  else if(uType==10){ // sunflower disc: florets on a golden-angle spiral (planar, y = radius)
    float rr=1.-abs(uv.y*2.-1.); vec2 p=vec2(cos(th),sin(th))*rr; float best=9.,bi=0.; float c=1./sqrt(620.); float i0=(rr*rr)/(c*c); for(int k=-60;k<=60;k++){ float i=floor(i0)+float(k); if(i<0.) continue; float a=i*2.39996; vec2 q=c*sqrt(i)*vec2(cos(a),sin(a)); float dq=length(p-q); if(dq<best){best=dq;bi=i;} } float e=best/c; float jr=h3(vec3(bi,1.,1.)).x; h=1.-pow(sat(e*1.05),2.); vec3 inner=mix(uC3,uC2,smoothstep(.12,.5,rr)), outer=mix(inner,uC1,smoothstep(.45,.85,rr+.1*(jr-.5))); col=outer*(.35+.8*h)*(.7+.6*jr); r=.85; }
  else if(uType==11){ // berries with a waxy bloom and a crown at the far end
    col=mix(col,uC2,.4*n); float cr=smoothstep(.86,.9,y+.03*sin(th*5.)); float ring=smoothstep(.03,.0,abs(y+.03*sin(th*5.)-.88)); col=mix(col,uC2*.35,cr*.8); h=.5-.4*cr+.35*ring+.03*(m-.5); }
  else if(uType==12){ // roots: a coloured shoulder, another colour below, fine rings, a little earth. uRibs: where the colours meet, in percent
    float sp=uRibs*.01, k=smoothstep(sp-.09,sp+.09,y+.16*(n-.5)+.05*(m-.5)); float rg=fbm3(vec3(cos(th)*2.5,y*34.,sin(th)*2.5),3), st=fbm3(vec3(cos(th)*18.,y*3.,sin(th)*18.),3); col=mix(uC1,uC2,k); col*=.88+.2*st; col=mix(col,uC3,.85*(1.-smoothstep(.03,.11,y+.05*(n-.5)))); float cr=smoothstep(.6,.72,rg); col*=1.-.22*cr; vec3 er=vec3(.13,.075,.035); col=mix(col,er,.55*smoothstep(.56,.74,m+.12*(y-.3))*smoothstep(.1,.35,y)); h=.5-.12*cr+.06*(m-.5)+.03*(f-.5); r+=.12*cr; }
  else if(uType==13){ // bulbs: papery skin with lines from neck to root
    float a=th*uRibs*.5, wv=(fbm3(vec3(cos(th)*3.,y*2.,sin(th)*3.),3)-.5); float ln=pow(1.-abs(sin(a+wv*2.5)),7.); float st=fbm3(vec3(cos(th)*13.,y*1.3,sin(th)*13.),4); float pl=smoothstep(.52,.6,fbm3(d*3.1+20.,4)); col=mix(uC1,uC2,smoothstep(.3,.72,st)); col=mix(col,col*1.22+.02,pl*.6); col*=1.-.42*ln; col=mix(col,uC3,1.-smoothstep(.05,.24,y+.08*(st-.5))); h=.5-.16*ln+.12*pl+.06*(st-.5); r+=.12*pl; }
  else if(uType==14){ // curds and florets: buds packed on bigger knobs. uRibs: how many
    float k=uRibs*.42; vec4 v=voro3(d*k,.9), w=voro3(d*k*3.1+5.,.95); float b=1.-smoothstep(.1,.85,v.x), q=1.-smoothstep(.05,.75,w.x); h=.62*b+.3*q; float gap=smoothstep(.0,.3,v.y); col=mix(uC2,uC1,sat(b*.75+q*.45)); col*=uBloom>.01?.84+.16*gap:.45+.55*gap; col*=uBloom>.01?.88+.16*q:.7+.42*q; col*=.92+.2*v.z; r=.85; }
  else if(uType==15){ // tubers: shallow eyes, scurf, dusty earth
    vec4 v=voro3(d*2.7+3.,.9); float eye=step(.3,v.z)*(1.-smoothstep(.06,.17,length(vec2(v.x,.0)))); float sc=smoothstep(.56,.72,fbm3(d*15.,4)); col=mix(uC1,uC2,smoothstep(.3,.7,n*.6+m*.4)); col*=.84+.3*f; col=mix(col,uC2*.7,sc*.5); col=mix(col,uC3*.6,eye*.8); col=mix(col,vec3(.13,.075,.035),.5*smoothstep(.5,.72,m)*smoothstep(.35,.7,n+.15)); h=.55-.28*eye+.06*sc+.08*(m-.5)+.04*(f-.5); r=.86; }
  else if(uType==16){ // corky net over a rind: cantaloupe, peanut. uRibs: grooves from end to end
    vec4 v=voro3(d*vec3(15.,11.,15.)+(m-.5)*1.4,.95); float nt=1.-smoothstep(.03,.2,v.y); float k=abs(fract(uv.x*uRibs)-.5)*2., gr=smoothstep(.8,1.,k); col=mix(uC2,uC1,nt); col*=.85+.3*m; col=mix(col,uC3*(.8+.3*m),gr*.75); h=.4+.3*nt*(1.-gr)-.2*gr+.06*(m-.5); r=mix(.6,.9,nt); }
  else if(uType==17){ // pineapple: eyes in slanting rows, each with a dry point
    float R=max(6.,floor(uRibs+.5)), K=9.; vec2 q=vec2(uv.x*R,uv.y*K); float row=floor(q.y); q.x+=mod(row,2.)*.5; vec2 e=fract(q)-.5; float jr=h3(vec3(mod(floor(q.x),R),row,8.)).x; float dd=abs(e.x)+abs(e.y)*.8+.12*(m-.5); float b=1.-smoothstep(.2,.56,dd), tip=1.-smoothstep(.05,.16,length(e-vec2(0.,-.06))); col=mix(uC2,uC1,b); col=mix(col,uC3,.55*smoothstep(.45,.8,jr+.4*(uv.y-.5))*b); col*=.55+.6*b; col=mix(vec3(.1,.16,.05)*(.5+.9*b),col,smoothstep(0.,.55,uRipe)); col=mix(col,vec3(.2,.11,.04),tip*.75); h=.25+.6*b+.2*tip; r+=.2*(1.-b); }
  else if(uType==18){ // overlapping scales: artichoke, hop cone, asparagus tip. uRibs: scales in one ring. c2 is the edge
    float R=max(3.,floor(uRibs+.5)), K=uBloom>.01?floor(uBloom*100.+.5):8.; float best=0.; vec3 cc=uC1*.4; float hh=0.; float yv=uRipe<.01?1.-uv.y:uv.y; for(int j=2;j>=-1;j--){ float row=floor(yv*K)-float(j); float x=uv.x*R+mod(row,2.)*.5; float cx=fract(x)-.5; float yy=(yv*K-row); float jr=h3(vec3(mod(floor(x),R),row,9.)).x; float top=1.7*(1.-pow(abs(cx)*2.,2.2)*.75)+.15*(jr-.5); float in1=step(yy,top)*step(-.1,yy); if(in1>.5){ float ed=smoothstep(.5,.02,top-yy); vec3 c0=mix(uC1,uC2,ed*.85+.15*(n-.5)); c0*=(.55+.5*sat(yy*.7+.1))*(.86+.28*jr); c0*=1.-.12*(1.-smoothstep(.0,.05,abs(cx))); cc=c0; hh=.25+.35*sat(yy*.6)+.12*(1.-abs(cx)*2.); } } col=cc; h=hh; }
  col=mix(col,vec3(.5,.56,.64),(uType==18?0.:uBloom)*smoothstep(.2,.7,n*.6+m*.4)*.7); r=mix(r,.8,uBloom*.7);
  vec4 bw=voro3(d*3.+m*.5,1.); float bz=step(1.-uWear*.7,bw.z); col=mix(col,vec3(.16,.09,.035),bz*.7*(1.-smoothstep(.08,.24,bw.x)));
  s.col=max(col,vec3(.004)); s.h=h; s.rough=clamp(r+.08*(m-.5),.12,1.); s.trans=tr; s.a=1.; }`;

// Ground tiles. 0 = tilled soil, 1 = turf thatch, 2 = sand.
const GROUND = /* glsl */`
uniform int uType; uniform vec3 uC1,uC2;
void surf(vec2 uv, out S s){
  float n=fbm(uv*4.,vec2(4.),6), f=fbm(uv*96.,vec2(96.),3), h=0.; vec3 col; float r=.95;
  if(uType==2){ float rp=fbm(vec2(uv.x*6.,uv.y*26.)+vec2(0.,n*3.),vec2(6.,26.),3); h=.35*n+.2*rp+.2*f; col=mix(uC2,uC1,sat(n*.7+rp*.4))*(.8+.4*f); }
  else {
    float acc=0.,tone=.5; for(int k=0;k<4;k++){ float sc=6.*exp2(float(k)); vec2 p=uv*sc+(vec2(vn(uv*sc*2.,vec2(sc*2.)),vn(uv*sc*2.+9.,vec2(sc*2.)))-.5)*.5; vec4 v=voro(p,vec2(sc),1.); float hr=h3(vec3(v.zw,40.+float(k))).x; float rad=.18+.36*hr; float b=sqrt(max(0.,1.-(v.x*v.x)/(rad*rad)))*step(.35,hr)*(.55/sc*6.); if(b>acc){acc=b; tone=h3(vec3(v.zw,60.)).y;} }
    h=.5*n+acc*.8+.12*f; col=mix(uC2,uC1,sat(h*.95-.05))*(.62+.76*tone*step(.01,acc)+.3*step(acc,.01))*(.75+.5*f);
    vec2 ps=vec2(14.); vec4 st=voro(uv*ps+40.,ps,.9); vec3 sr=h3(vec3(st.zw,77.)); float rad=.1+.14*sr.y; float b=step(uType==0?.86:.95,sr.x)*(1.-smoothstep(rad*.8,rad,st.x+.05*(f-.5))); col=mix(col,mix(vec3(.23,.2,.16),vec3(.32,.31,.29),sr.z)*(.7+.6*f),b); h=mix(h,.75+.25*(1.-st.x/rad),b); r=mix(r,.7,b);
    float straw=0.; for(int k=0;k<(uType==1?4:2);k++){ float a=float(k)*.9+.4; float sc=22.; vec2 p=uv*sc+float(k)*3.7; vec2 i=floor(p); vec3 jr=h3(vec3(wrap(i,vec2(sc)),50.+float(k))); a+=jr.x*6.; vec2 q=fract(p)-.5; q=mat2(cos(a),-sin(a),sin(a),cos(a))*q; straw=max(straw,step(uType==1?.3:.8,jr.y)*(1.-smoothstep(.02,.05,abs(q.y+.3*q.x*q.x)))*(1.-smoothstep(.28,.36,abs(q.x)))); }
    vec3 sc2=uType==1?mix(vec3(.26,.24,.1),vec3(.12,.16,.05),vn(uv*30.,vec2(30.))):vec3(.34,.26,.13); col=mix(col,sc2,straw*.8); h+=straw*.18; }
  s.col=col; s.h=h; s.rough=r; s.trans=0.; s.a=1.; }`;

export const SURF = { leaf: LEAF, bark: BARK, fruit: FRUIT, ground: GROUND };
