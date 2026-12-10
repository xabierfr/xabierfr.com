// Bend the original image around its elbows. No replacement outlines or clipped hand layers.
function createTributoRig(image,canvas){
 const w=canvas.width,h=canvas.height,ctx=canvas.getContext('2d');
 const source=document.createElement('canvas');source.width=w;source.height=h;source.getContext('2d').drawImage(image,0,0,w,h);
 const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
 const inside=(u,v,poly)=>{let hit=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>v)!==(b[1]>v)&&u<(b[0]-a[0])*(v-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;};
 const limbs=[
  {elbow:[.104,.438],wrist:[.124,.352],angle:-.12,region:[[0,.13],[.172,.13],[.175,.36],[.152,.445],[.13,.475],[.074,.455],[0,.37]]},
  {elbow:[.367,.595],wrist:[.445,.525],angle:.14,region:[[.332,.537],[.397,.498],[.42,.398],[.554,.394],[.554,.59],[.475,.61],[.396,.65],[.34,.64]]}
 ];
 const nx=72,ny=54,vertices=[];
 for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++){
  const u=x/nx,v=y/ny,weights=limbs.map(a=>{
   if(!inside(u,v,a.region))return 0;
   const dx=(a.wrist[0]-a.elbow[0])*w,dy=(a.wrist[1]-a.elbow[1])*h;
   const along=((u-a.elbow[0])*w*dx+(v-a.elbow[1])*h*dy)/(dx*dx+dy*dy);
   return smooth(-.2,.7,along);
  });
  vertices.push({x:u*w,y:v*h,weights});
 }
 return frame=>{
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h);
  ctx.setTransform(.85,0,0,.85,w*.075,h*.075);
  if(frame===0){ctx.drawImage(source,0,0);return;}
  const amount=[0,.55,1,.4][frame];
  const dest=vertices.map(p=>{
   let X=p.x,Y=p.y;
   limbs.forEach((a,i)=>{const theta=a.angle*amount*p.weights[i];if(!theta)return;const ex=a.elbow[0]*w,ey=a.elbow[1]*h,dx=p.x-ex,dy=p.y-ey;
    X+=ex+dx*Math.cos(theta)-dy*Math.sin(theta)-p.x;
    Y+=ey+dx*Math.sin(theta)+dy*Math.cos(theta)-p.y;
   });return {X,Y};
  });
  for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){
   const a=y*(nx+1)+x,b=a+1,c=a+nx+1,d=c+1;
   for(const ids of [[a,b,d],[a,d,c]]){
    const [A,B,C]=ids.map(i=>vertices[i]),[P,Q,R]=ids.map(i=>dest[i]),ux=B.x-A.x,uy=B.y-A.y,vx=C.x-A.x,vy=C.y-A.y,det=ux*vy-uy*vx;
    const m=((Q.X-P.X)*vy-(R.X-P.X)*uy)/det,n=((Q.Y-P.Y)*vy-(R.Y-P.Y)*uy)/det,o=((R.X-P.X)*ux-(Q.X-P.X)*vx)/det,q=((R.Y-P.Y)*ux-(Q.Y-P.Y)*vx)/det;
    ctx.save();ctx.beginPath();const cx=(P.X+Q.X+R.X)/3,cy=(P.Y+Q.Y+R.Y)/3;
    [P,Q,R].forEach((v,i)=>{const l=Math.hypot(v.X-cx,v.Y-cy)||1;ctx[i?'lineTo':'moveTo'](v.X+.45*(v.X-cx)/l,v.Y+.45*(v.Y-cy)/l)});ctx.closePath();ctx.clip();
    ctx.transform(m,n,o,q,P.X-m*A.x-o*A.y,P.Y-n*A.x-q*A.y);ctx.drawImage(source,0,0);ctx.restore();
   }
  }
 };
}
