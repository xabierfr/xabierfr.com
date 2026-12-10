// Six held photographic poses. No mesh warping, crossfades or tweened folds.
const paperFrames = new Image();
paperFrames.src = 'assets/tat-unfold-six-poses.png';
function createPaperTake(canvas, art, rect, angle) {
 const W=innerWidth,H=innerHeight,d=Math.min(devicePixelRatio,2),ctx=canvas.getContext('2d');
 canvas.width=W*d;canvas.height=H*d;
 Object.assign(canvas.style,{inset:'0',width:'100%',height:'100%'});
 const cellW=paperFrames.naturalWidth/3,cellH=paperFrames.naturalHeight/2;
 const stops=[0,.15,.31,.48,.65,.82];
 const fit=Math.min(W*.88,H*.82,780);
 const startX=rect.left+rect.width/2,startY=rect.top+rect.height/2;
 const poses=[
  {x:startX,y:startY,size:rect.width,turn:angle},
  {x:startX+(W/2-startX)*.42,y:startY+(H/2-startY)*.42,size:Math.max(rect.width*1.6,fit*.38),turn:-.035},
  {x:W/2,y:H/2,size:fit*.66,turn:.025},
  {x:W/2,y:H/2,size:fit*.88,turn:-.016},
  {x:W/2,y:H/2,size:fit*1.18,turn:.008},
  {x:W/2,y:H/2,size:Math.max(W,H)*1.24,turn:0}
 ];
 let previous=-1;
 return time=>{
  let frame=0;for(let i=1;i<stops.length;i++)if(time>=stops[i])frame=i;
  if(frame===previous)return;previous=frame;canvas.dataset.paperFrame=String(frame);
  ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,W,H);
  if(frame===5){ctx.fillStyle='#faf9f5';ctx.fillRect(0,0,W,H);}
  const pose=poses[frame];ctx.save();ctx.translate(pose.x,pose.y);ctx.rotate(pose.turn);
  if(frame===0){
   ctx.filter=getComputedStyle(art).filter;
   ctx.drawImage(art,-rect.width/2,-rect.height/2,rect.width,rect.height);
  }else{
   ctx.filter='grayscale(1) brightness(1.16) contrast(.9)';
   ctx.drawImage(paperFrames,(frame%3)*cellW,Math.floor(frame/3)*cellH,cellW,cellH,-pose.size/2,-pose.size/2,pose.size,pose.size);
  }
  ctx.restore();
 };
}
