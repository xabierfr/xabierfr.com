(async()=>{
 const data=await (await fetch('phase-art-points.json')).json(),canvases=[...document.querySelectorAll('canvas')],colors=['#264cba','#eed274','#c44932'],order=[0,2,1];
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 let last=null,raf=0;
 const scenes=canvases.map((canvas,i)=>({canvas,points:data[order[i]].points,base:document.createElement('canvas'),color:colors[i],speed:[200,280,280][i],time:0,hovered:false,focused:false}));
 const active=scene=>(scene.hovered||scene.focused)&&!reduced.matches;
 function size(scene){
  const {canvas,base,points,color}=scene,dpr=Math.min(devicePixelRatio||1,2),w=canvas.clientWidth,h=w*.75;
  canvas.width=base.width=Math.round(w*dpr);canvas.height=base.height=Math.round(h*dpr);
  const ctx=base.getContext('2d');ctx.fillStyle=color;ctx.fillRect(0,0,base.width,base.height);
  scene.xy=points.map(p=>[base.width/2+p[0]*base.width*.36,base.height/2-p[1]*base.height*.39]);
  ctx.beginPath();scene.xy.forEach(([x,y],n)=>ctx[n?'lineTo':'moveTo'](x,y));ctx.lineWidth=.55*dpr;ctx.strokeStyle='rgba(255,255,255,.13)';ctx.stroke();
 }
 function draw(scene){
  const {canvas,base,xy}=scene,ctx=canvas.getContext('2d'),head=Math.floor(scene.time*scene.speed)%xy.length,length=950;
  ctx.drawImage(base,0,0);
  for(let band=0;band<25;band++){
   ctx.beginPath();for(let j=0;j<=38;j++){const p=xy[((head-length+band*38+j)%xy.length+xy.length)%xy.length];ctx[j?'lineTo':'moveTo'](p[0],p[1]);}
   const alpha=.08+.92*band/24;
   ctx.strokeStyle='rgba(255,255,255,'+alpha+')';ctx.lineWidth=(.5+band/24)*Math.min(devicePixelRatio||1,2);ctx.stroke();
  }
  const p=xy[head];ctx.beginPath();ctx.arc(p[0],p[1],2*Math.min(devicePixelRatio||1,2),0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill();
 }
 function paint(now){
  raf=0;
  if(document.hidden||reduced.matches){last=null;return;}
  const dt=last===null?0:Math.min((now-last)/1000,.05);last=now;
  scenes.filter(active).forEach(scene=>{scene.time+=dt;draw(scene)});
  if(scenes.some(active))raf=requestAnimationFrame(paint);else last=null;
 }
 function restart(){cancelAnimationFrame(raf);raf=0;last=null;if(!document.hidden&&scenes.some(active))raf=requestAnimationFrame(paint);}
 scenes.forEach(scene=>{
  scene.canvas.addEventListener('pointerenter',event=>{if(event.pointerType==='touch')return;scene.hovered=true;restart()});
  scene.canvas.addEventListener('pointerleave',()=>{scene.hovered=false;restart()});
  scene.canvas.addEventListener('focus',()=>{scene.focused=true;restart()});
  scene.canvas.addEventListener('blur',()=>{scene.focused=false;restart()});
 });
 reduced.addEventListener('change',restart);
 document.addEventListener('visibilitychange',restart);
 new ResizeObserver(()=>{scenes.forEach(scene=>{size(scene);draw(scene)});restart()}).observe(document.body);
 scenes.forEach(scene=>{size(scene);draw(scene)});
})().catch(()=>{const note=document.querySelector('p');if(note)note.textContent='Unable to load motion study. Please reload the page.'});
