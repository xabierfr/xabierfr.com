// Held poses; Tributo uses rigid arm articulation from the unchanged original artwork.
(()=>{
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 document.querySelectorAll('.project-card').forEach((card,index)=>{
  const key=['pecan','ayuda','tributo'][Number(card.dataset.project)],sheet=new Image(),canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
  card.querySelector('.project-card-art').append(canvas);
  let active=false,raf=0,start=0,previous=-1,rig;
  const durations=[240,240,300,240],total=durations.reduce((a,b)=>a+b,0);
  function paint(frame){
   if(key==='tributo'){rig(frame);return;}
   const w=sheet.naturalWidth/2,h=sheet.naturalHeight/2;
   ctx.clearRect(0,0,canvas.width,canvas.height);
   ctx.drawImage(sheet,(frame%2)*w,Math.floor(frame/2)*h,w,h,0,0,canvas.width,canvas.height);
  }
  function tick(now){
   if(!active)return;if(!start)start=now;
   let elapsed=(now-start)%total,frame=0;
   while(frame<3&&elapsed>=durations[frame]){elapsed-=durations[frame];frame++;}
   if(frame!==previous){paint(frame);previous=frame;}
   raf=requestAnimationFrame(tick);
  }
  function stop(){active=false;cancelAnimationFrame(raf);card.classList.remove('motion-active');start=0;previous=-1;}
  function begin(){
   if(active||reduced.matches||document.hidden||!sheet.complete||!sheet.naturalWidth)return;
   active=true;const ratio=key==='tributo'?Math.min(1,768/sheet.naturalWidth):.5;canvas.width=Math.round(sheet.naturalWidth*ratio);canvas.height=Math.round(sheet.naturalHeight*ratio);
   if(key==='tributo'&&!rig)rig=createTributoRig(sheet,canvas);
   paint(0);card.classList.add('motion-active');raf=requestAnimationFrame(tick);
  }
  const interested=()=>card.matches(':hover')||card.contains(document.activeElement);
  sheet.onload=()=>{if(interested())begin();};
  sheet.src=key==='tributo'?'assets/project-art-tributo.png':'assets/project-poses-'+key+'.png';
  card.addEventListener('pointerenter',begin);
  card.addEventListener('pointerleave',()=>{if(!card.contains(document.activeElement))stop();});
  card.addEventListener('focusin',begin);
  card.addEventListener('focusout',()=>{if(!card.matches(':hover'))stop();});
  card.addEventListener('click',stop);
  reduced.addEventListener('change',()=>{stop();if(interested())begin();});
  document.addEventListener('visibilitychange',()=>{stop();if(interested())begin();});
 });
})();
