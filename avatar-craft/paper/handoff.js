/* Same-origin one-time handoff. No upload or download required; the flattened, rights-confirmed skin stays in browser session storage. */
(async()=>{'use strict';
 const status=document.querySelector('#craftNotice'),KEY='grug.avatarcraft.handoff.v2',LAST='grug.avatarcraft.paper.v2';
 try{
  let job=JSON.parse(sessionStorage.getItem(KEY)||sessionStorage.getItem(LAST)||'null');
  sessionStorage.removeItem(KEY);
  if(!job?.rightsConfirmed||typeof job.png!=='string'||!/^data:image\/png;base64,/.test(job.png)||job.png.length>8000000)throw Error('Make your avatar first, then choose Make papercraft.');
  sessionStorage.setItem(LAST,JSON.stringify(job));
  for(let i=0;i<240&&!window.GrugAvatarCraft?.ready();i++)await new Promise(r=>setTimeout(r,100));
  if(!window.GrugAvatarCraft?.ready())throw Error('The paper maker could not start.');
  const blob=await(await fetch(job.png)).blob();
  await window.GrugAvatarCraft.open(new File([blob],'my-avatar.png',{type:'image/png'}));
  if(window.GrugAvatarCraft.current()?.width!==512)throw Error('The converted skin could not be prepared.');
  document.body.classList.remove('waiting');
 }catch(e){status.textContent=e.message+' ';const a=document.createElement('a');a.href='/avatar-craft/?resume=1';a.className='g-btn g-btn--primary';a.textContent='Back to avatar';status.append(a)}
})();