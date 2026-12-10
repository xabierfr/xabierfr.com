// Map the photographed outline and its interior to the same sheet throughout the take.
function createPaperTake(canvas,art,rect,angle){
 const W=innerWidth,H=innerHeight,d=Math.min(devicePixelRatio,2),ctx=canvas.getContext('2d');
 canvas.width=W*d;canvas.height=H*d;Object.assign(canvas.style,{inset:'0',width:'100%',height:'100%'});
 const S=320,source=document.createElement('canvas');source.width=source.height=S;
 const sc=source.getContext('2d',{willReadFrequently:true}),k=Math.min(S/art.naturalWidth,S/art.naturalHeight);
 sc.filter=getComputedStyle(art).filter;sc.drawImage(art,(S-art.naturalWidth*k)/2,S-art.naturalHeight*k,art.naturalWidth*k,art.naturalHeight*k);
 const pixels=sc.getImageData(0,0,S,S).data;
 const alpha=(x,y)=>pixels[4*(Math.floor(y)*S+Math.floor(x))+3];
 const mix=(a,b,t)=>a+(b-a)*t, ease=(a,b,x)=>{let n=Math.max(0,Math.min(1,(x-a)/(b-a)));return n*n*(3-2*n)};
 const width=Math.min(W*.84,H*.68,620),height=width*1.22,pts=[{x:S/2,y:S/2,tx:0,ty:0,lag:.11}],faces=[];
 const sides=48,rings=5;
 for(let j=1;j<=rings;j++)for(let i=0;i<sides;i++){
  const a=2*Math.PI*i/sides,c=Math.cos(a),s=Math.sin(a),edge=1/Math.max(Math.abs(c),Math.abs(s)),f=j/rings;
  let r=S*.5*edge-1;while(r>2&&alpha(S/2+c*r,S/2+s*r)<14)r--;r+=1;
  pts.push({x:S/2+c*r*f,y:S/2+s*r*f,tx:c*edge*f*width/2,ty:s*edge*f*height/2,lag:.08+.19*(.5+.5*Math.sin(2*a+.7))+.10*(1-f)});
  const v=1+(j-1)*sides+i,b=1+(j-1)*sides+(i+1)%sides;
  if(j===1)faces.push([0,v,b]);else faces.push([v-sides,v,b],[v-sides,b,b-sides]);
 }
 const texture=document.createElement('canvas');texture.width=texture.height=S;const tc=texture.getContext('2d');
 return time=>{
  const t=Math.floor(time*42)/42,move=ease(0,.66,t),turn=angle*(1-ease(.04,.70,t)),cs=Math.cos(turn),sn=Math.sin(turn);
  const cx=mix(rect.left+rect.width/2,W/2,move),cy=mix(rect.top+rect.height/2,H/2,move)-24*Math.sin(Math.PI*move);
  ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,W,H);ctx.translate(cx,cy);ctx.rotate(turn);ctx.globalAlpha=1;
  const fill=ease(.66,.96,time);ctx.scale(mix(1,(W+4)/width,fill),mix(1,(H+4)/height,fill));
  if(time>=.96){ctx.fillStyle='#faf9f5';ctx.fillRect(-width/2,-height/2,width,height);return;}
  if(t<.08){ctx.drawImage(source,-rect.width/2,-rect.height/2,rect.width,rect.height);return;}
  tc.clearRect(0,0,S,S);tc.drawImage(source,0,0);tc.globalCompositeOperation='source-atop';tc.fillStyle='rgba(250,249,245,'+ease(.32,.94,t)+')';tc.fillRect(0,0,S,S);tc.globalCompositeOperation='source-over';
  const dest=pts.map(p=>{const u=ease(p.lag,.68+p.lag*.6,t);return [mix((p.x-S/2)*rect.width/S,p.tx,u),mix((p.y-S/2)*rect.height/S,p.ty,u)-9*Math.sin(Math.PI*u)*Math.sin(p.x*.023+p.y*.012)];});
  for(const ids of faces){
   const [a,b,c]=ids.map(i=>pts[i]),[A,B,C]=ids.map(i=>dest[i]);
   const x=b.x-a.x,y=b.y-a.y,z=c.x-a.x,w=c.y-a.y,det=x*w-y*z;if(Math.abs(det)<.001)continue;
   const m=((B[0]-A[0])*w-(C[0]-A[0])*y)/det,n=((B[1]-A[1])*w-(C[1]-A[1])*y)/det,o=((C[0]-A[0])*x-(B[0]-A[0])*z)/det,q=((C[1]-A[1])*x-(B[1]-A[1])*z)/det;
   ctx.save();ctx.beginPath();const mx=(A[0]+B[0]+C[0])/3,my=(A[1]+B[1]+C[1])/3;
   [A,B,C].forEach(([x,y],i)=>{const l=Math.hypot(x-mx,y-my)||1;ctx[i?'lineTo':'moveTo'](x+.65*(x-mx)/l,y+.65*(y-my)/l)});ctx.closePath();ctx.clip();
   ctx.transform(m,n,o,q,A[0]-m*a.x-o*a.y,A[1]-n*a.x-q*a.y);ctx.drawImage(texture,0,0);ctx.restore();
  }
 };
}
