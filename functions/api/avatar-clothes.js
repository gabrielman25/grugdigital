// Avatar Maker's optional, same-origin lookup. The standard converter and its
// GET handler stay independent. A successful request returns just public
// Classic garment thumbnails and region colours, never a profile or user ID.
const names = ['head', 'torso', 'rightArm', 'leftArm', 'rightLeg', 'leftLeg'];
const response = (value, status=200) => new Response(JSON.stringify(value), {
  status, headers: {'Content-Type':'application/json; charset=utf-8', 'Cache-Control':'private, no-store',
    'X-Content-Type-Options':'nosniff', 'Cross-Origin-Resource-Policy':'same-origin'}
});
const bad = () => response({error:'name'},400);
async function readName(r) {
  if (!r.body || Number(r.headers.get('content-length'))>64) return;
  const reader=r.body.getReader(), bytes=new Uint8Array(64);
  let n=0;
  for (;;) {
    const {value,done}=await reader.read();
    if (done) break;
    if (n+value.byteLength>64) {await reader.cancel();return}
    bytes.set(value,n);n+=value.byteLength;
  }
  const name=JSON.parse(new TextDecoder().decode(bytes.subarray(0,n)));
  if (typeof name==='string' && /^[A-Za-z0-9_]{3,20}$/.test(name)) return name;
}
async function publicJSON(url,body) {
  const r=await fetch(url,{
    method:body?'POST':'GET',redirect:'error',credentials:'omit',cache:'no-store',
    signal:AbortSignal.timeout(7500),
    headers:{accept:'application/json',...(body?{'content-type':'application/json'}:{})},
    ...(body?{body:JSON.stringify(body)}:{})
  });
  if (!r.ok) throw Error('Public service unavailable');
  return r.json();
}
export async function onRequestPost({request}) {
  const h=request.headers,url=new URL(request.url),origin=h.get('origin');
  // no-referrer can set Origin to null. Require the browser's same-origin
  // fetch metadata in that case. No CORS or form-encoded fallback.
  if ((origin!==url.origin && !(h.get('sec-fetch-site')==='same-origin' && (!origin||origin==='null'))) ||
      (h.has('sec-fetch-site')&&h.get('sec-fetch-site')!=='same-origin')) return response({error:'origin'},403);
  if (url.search || h.get('content-type')!=='application/json' || h.get('x-grug-avatar')!=='1') return bad();
  let name;
  try {name=await readName(request)} catch {return bad()}
  if (!name) return bad();
  try {
    const found=await publicJSON('https://users.roblox.com/v1/usernames/users',{usernames:[name],excludeBannedUsers:true});
    const id=found?.data?.[0]?.id;
    if (!Number.isSafeInteger(id)||id<=0) return response({error:'notfound'});
    const a=await publicJSON('https://avatar.roblox.com/v2/avatar/users/'+id+'/avatar');
    const body={};
    for (const k of names) {
      const code=a?.bodyColor3s?.[k+'Color3'];
      if (typeof code==='string' && /^[0-9a-f]{6}$/i.test(code)) body[k]='#'+code.toLowerCase();
    }
    const assets=Array.isArray(a?.assets)?a.assets:[];
    const picked=['Shirt','Pants'].map(type=>({type,id:assets.find(x=>x?.assetType?.name===type)?.id}))
      .filter(x=>Number.isSafeInteger(x.id)&&x.id>0);
    const items=[];
    if (picked.length) {
      // Same public 420px catalog camera as Grug's converter. Only direct
      // catalog preview links can reach the editor. Skip missing renders.
      const url='https://thumbnails.roblox.com/v1/assets?assetIds='+picked.map(x=>x.id).join(',')+
        '&returnPolicy=PlaceHolder&size=420x420&format=Png&isCircular=false';
      try {
        const result=await publicJSON(url);
        for (const {id,type} of picked) {
          const src=result?.data?.find(t=>t.targetId===id&&t.state==='Completed')?.imageUrl;
          if (typeof src==='string' && src.length<=1024 && /^https:\/\/tr\.rbxcdn\.com\/[A-Za-z0-9_.\/-]+$/.test(src))
            items.push({type,thumb:src});
        }
      } catch {if (!Object.keys(body).length) throw Error('Pictures unavailable')}
    }
    return response({items,body,missing:items.length!==picked.length});
  } catch {return response({error:'roblox'},502)}
}
