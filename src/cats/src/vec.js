export const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.hypot(a[0],a[1],a[2]),norm=a=>{const l=len(a)||1;return[a[0]/l,a[1]/l,a[2]/l]},mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],
clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t,sst=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
// quaternions x,y,z,w
export const qmul=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]],
qrot=(q,v)=>{const t=mul(cross(q,v),2);return add(add(v,mul(t,q[3])),cross(q,t))},qaxis=(ax,an)=>{const s=Math.sin(an/2);ax=norm(ax);return[ax[0]*s,ax[1]*s,ax[2]*s,Math.cos(an/2)]},qinv=q=>[-q[0],-q[1],-q[2],q[3]],
qeul=(x,y,z)=>{const d=Math.PI/180;return qmul(qmul(qaxis([0,1,0],y*d),qaxis([1,0,0],x*d)),qaxis([0,0,1],z*d))},
qslerp=(a,b,t)=>{let d=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3];if(d<0){b=b.map(x=>-x);d=-d}const r=[0,1,2,3].map(i=>a[i]+(b[i]-a[i])*t),l=Math.hypot(...r);if(d>.9995)return r.map(x=>x/l);const h=Math.acos(d),s=Math.sin(h);return[0,1,2,3].map(i=>(a[i]*Math.sin((1-t)*h)+b[i]*Math.sin(t*h))/s)},
qfrom=(a,b)=>{a=norm(a);b=norm(b);const d=dot(a,b);if(d<-.99999){let c=cross(a,[1,0,0]);if(len(c)<.01)c=cross(a,[0,1,0]);return qaxis(c,Math.PI)}const c=cross(a,b),q=[c[0],c[1],c[2],1+d],l=Math.hypot(...q);return q.map(x=>x/l)};
export const hash=(x,y,z)=>{let h=Math.imul(x|0,374761393)^Math.imul(y|0,668265263)^Math.imul(z|0,1274126177);h=Math.imul(h^h>>>13,1103515245);h^=h>>>16;return(h>>>0)/4294967296};
export const noise=(x,y,z)=>{const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z);let a=x-X,b=y-Y,c=z-Z;a=a*a*(3-2*a);b=b*b*(3-2*b);c=c*c*(3-2*c);const h=hash;
 const l=(p,q,t)=>p+(q-p)*t;return l(l(l(h(X,Y,Z),h(X+1,Y,Z),a),l(h(X,Y+1,Z),h(X+1,Y+1,Z),a),b),l(l(h(X,Y,Z+1),h(X+1,Y,Z+1),a),l(h(X,Y+1,Z+1),h(X+1,Y+1,Z+1),a),b),c)};
export const fbm=(x,y,z,n=3)=>{let s=0,a=.5,t=0;for(let i=0;i<n;i++){s+=a*noise(x,y,z);t+=a;a*=.5;x=x*2.03+7.1;y=y*2.03+3.7;z=z*2.03+5.3}return s/t};
