// Start the illustrative law scroll only while it is visible in the open reader.
(()=>{
 const content=document.querySelector('#project-content'),dialog=document.querySelector('#project');
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 let video=null,visible=false;
 const update=()=>{if(!video)return;if(visible&&dialog.open&&!document.hidden&&!reduced.matches)video.play().catch(()=>{});else video.pause()};
 const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;update()},{threshold:.25});
 const bind=()=>{observer.disconnect();video=content.querySelector('.tributo-law-video');visible=false;if(video){video.muted=true;observer.observe(video)}};
 new MutationObserver(bind).observe(content,{childList:true});
 new MutationObserver(update).observe(dialog,{attributes:true,attributeFilter:['open']});
 reduced.addEventListener('change',update);
 document.addEventListener('visibilitychange',update);
 bind();
})();
