// The four-unit square is cut the same way for all five poses.
// 'cuts' in hinge.js is this square rotated 45 degrees and normalized.
const homeCuts=cuts.map(c=>c.map(([x,y])=>[2*(x+y),2*(y-x)]));
const meanPoly=p=>p.reduce((a,[x,y])=>[a[0]+x/p.length,a[1]+y/p.length],[0,0]);
const centroids=homeCuts.map(meanPoly);
const corners=loosePaper.map(meanPoly);
const swing=(x,y,w)=>[cos(w)*x-sin(w)*y,sin(w)*x+cos(w)*y];
const looseOffsets=[[0,0],[0,0],[0,0],[-3,7],[0,0],[0,0],[-26,-16]];
// V4's drift, optical axis and focus distance. Anchor it on the approved
// print (1.30 s), so the small deviations from a regular polygon survive.
function driftAt(i,t){
 const apart=[[-.06,-2.32,.4,.061,.23,-.25],[2.19,.13,-.44,.08,-.28,.13],
              [-2.02,1.9,.1,-.155,.4,.25],[.48,.88,.5,.12,-.34,-.15],
              [-2.48,-1.24,0,-.16,.33,-.42],[-.91,-.18,.16,-.24,.09,.10],
              [.88,2.68,-.12,.19,-.15,.32]];
 let [x,y,z,rot,yaw,pitch]=apart[i];
 const r=.065*sin(2.8*t),turn=-.159*cos(2*t),tip=.153*sin(2.7*t);
 x+=.086*sin(t*2+i*6);y+=.108*cos(t*1.9+i*2);z+=.23*sin(t+i);
 const scale=55*(.92+.073*smooth(0,2.13,t)+.197*smooth(1.95,2.53,t));
 [y,z]=swing(y,z,tip);[x,z]=swing(x,z,-turn);[x,y]=swing(x,y,r);
 const k=1980/(1320-z*scale);
 return [x*k*scale,(y*scale+2+5*cos(3*t))*k,rot+r+.065*sin(1.6*t+i*2),scale*k,
   cos(yaw+turn+.15*sin(t*3+i*.9)),cos(pitch+tip+.11*cos(t*2+i))];
}
const parked=centroids.map((_,i)=>driftAt(i,1.30));
function loose(i,t){
 const p=driftAt(i,t),q=parked[i];
 const a=corners[i][0]+looseOffsets[i][0], b=corners[i][1]+looseOffsets[i][1];
 const x=a+p[0]-q[0],y=b+p[1]-q[1], r=p[2]-q[2];
 const sx=p[3]*p[4]/(q[3]*q[4]),sy=p[3]*p[5]/(q[3]*q[5]);
 return {x,y,theta:r,ink(){
   ctx.save();ctx.rotate(r);ctx.scale(sx,sy);ctx.translate(-a,-b);
   scatter(i,t);
   const j=[0,2,5,3,4,6,1][i];
   const beat=pulse(t,.24+j*.477,.102);
   if(beat>.014 && t<2.13){
     const [u,v]=loosePaper[i][i===2?1:0];
     star(u+looseOffsets[i][0],v+looseOffsets[i][1],11*beat,milk);
   }
   end()
 }};
}
// A mounting point is shared by both inks of a plate.
// Each drawing stays in its native coordinates when lifted from the table.
function plate(x,y,angle,sx,sy,a,b,theta,mask,paint){
 const [dx,dy]=swing(a*sx,b*sy,angle);
 return {x:x+dx,y:y+dy,theta:angle+theta,ink(){
   ctx.save();ctx.rotate(angle);ctx.scale(sx,sy);ctx.translate(-a,-b);
   if(mask)clipPoly(mask);
   paint();
   end()
 }};
}
const deckCuts=homeCuts.map(poly=>poly.map(([x,y])=>[118*x,118*y]));
function playerPose(t){
 const bounce=pulse(t,2.521,.064), recoil=pulse(t,2.601,.059), wind=pulse(t,2.770,.045);
 const s=1+.081*bounce-.022*recoil+.009*wind;
 return [360+5*sin((t-2.70)*6),455+4*wind+5*sin(11*(t-2.70)),.044*sin(9*(t-2.70))+.023*bounce,s,s-.016*wind]
}
function deckPiece(i,t){
 const [a,b]=centroids[i];
 return plate(...playerPose(t),a*100,b*100,-.024,deckCuts[i],()=>{
    local(-360,-455);player(t);end()
 })
}
// The two large triangles carry the ivory harp; five smaller pieces carry
// the coral one. The original diagonal is the string down the centre.
const harpMasks=cuts.map((v,i)=>v.map(([x,y])=>[261*(i<2?-x:x),245*(i<2?-y:y)]));
function harpPose(j,t){
 const attack=pulse(t,j?3.245:3.084,.046),returning=pulse(t,j?3.301:3.155,.038);
 const step=-13*attack+3.8*returning, zoom=1+.054*attack-.013*returning;
 return [355+274*j+step+155*(zoom-1),449-4.5*attack,.024*attack-.008*returning,zoom,zoom];
}
function harpPiece(i,t){
 const j=i<2?1:0;
 const [a,b]=meanPoly(harpMasks[i]);
 return plate(...harpPose(j,t),a,b,j?-.75*pi:.25*pi,harpMasks[i],()=>{
   local(-355-274*j,-449);harps(t);end()
 })
}
function fishPose(t){
 const alive=1-smooth(4.29,4.48,t);
 const s=sin(12.8*t)*alive;
 const f=1.035+.017*s;
 const x=353+6*s+13*sin((t-3.58)*6.69)*alive;
 return [x,462-7.4*s+3.1*alive*sin(6*t),-.092+.064*s,f*(1-.019*s*s),f];
}
const fishMount=[[4,-52,pi],[4,48,-.5*pi],[-10,-113,-1.29],[213,-48,2.08],
                 [213,48,-.51],[-149,-2,.01],[-2,108,.19]];
function fishPiece(i,t){
 const [a,b,rot]=fishMount[i];
 const p=plate(...fishPose(t),a,b,rot,null,()=>swimmer(i,t));
 p.order=[3,3,0,1,1,5,0][i]; return p
}
function bubbles(t){
 // The release rather than the bubble apex coincides with each note.
 const mouth=fishPose(t),[x,y,a,w,h]=mouth;
 const [dx,dy]=swing(-255*w,-h,a);
 const gone=1-smooth(4.29,4.49,t);
 if(gone<=.001)return;
 for(let [j,time] of [3.848,4.036,4.16].entries()){
   const age=t-time;
   if(age<0||age>.65)continue;
   const life=smooth(0,.071,age)*(1-smooth(.43,.62,age))*gone;
   if(life<.003)continue;
   const r=[15,10,6][j]*life;
   const X=x+dx-6-(19+8*j)*(1-Math.exp(-age*9))-7*sin(10*age+j*1.47);
   const Y=y+dy-188*age-216*age*age;
   arc(X,Y,r,.06,TAU-.47,cream,1.7*life);
   dot(X-.46*r,Y-.6*r,.112*r,milk);star(X,Y,.40*r,milk)
 }
}
// Keep the feather tips on the two top pieces as they turn into view.
// The inner cut lines and centre of gravity are the same as on the disc.
const wingCuts=cutsA.slice();
wingCuts[0]=[[0,-310],[96,-274],[210,0],[0,0]];
wingCuts[4]=[[0,-310],[0,-114],[-105,-114],[-96,-274]];
function foldedWing(i,t){
 const v=sin((t-4.9)*7),r=.133+.098*v;
 const x=360+12*v+12*sin(r),y=395-12*cos(r)+5.5*v;
 const [a,b]=meanPoly(cutsA[i]),w=1+.062*v;
 // The opening reaches the same angle and velocity as paper(t).
 return plate(x,y,r,w,1,a,b,pi/4,wingCuts[i],()=>{
    local(0,12);mothWings(smooth(4.68,4.79,t));end()
 })
}
function drawWingTail(t){
 const u=smooth(4.68,4.78,t);
 if(u<.001)return;
 const v=sin((t-4.9)*7),r=.133+.098*v;
 local(360+12*v+12*sin(r),395-12*cos(r)+5.5*v,r);
 local(0,213,-.12*v+.46*(1-u),Math.sqrt(u),u);
 ctx.transform(1,0,.135*v,1,0,0);
 ctx.translate(0,-225);mothTail();end();end()
}
// Each transition takes its start, stop, eccentricity and pluck from the
// original 10 s score. The turnover propagates from one side to the other.
const flights=[
 {a:2.137,b:2.515,l:1,r:1,shift:[-.045,.022,.056,-.012,-.026,.002,.035],bend:1},
 {a:2.820,b:3.082,l:.4,r:.3,shift:[-.042,-.005,.036,-.014,.014,-.027,.044],bend:.76},
 {a:3.320,b:3.630,l:.55,r:.38,shift:[-.016,.027,-.041,.006,.056,-.045,.044],bend:.95},
 {a:4.498,b:4.756,l:.31,r:.64,shift:[-.048,-.005,.012,.026,.045,-.028,.034],bend:.85}
];
const shapes=[loose,deckPiece,harpPiece,fishPiece,foldedWing];
function layOne(p){
 local(p.x,p.y);p.ink();end()
}
function orbit(i,t,k){
 const f=flights[k],delay=.039*sin(1.97*i);
 const start=f.a+f.l*delay,finish=f.b+f.r*delay;
 const q=clamp((t-start)/(finish-start));
 const A=shapes[k](i,t),B=shapes[k+1](i,t);
 if(q<=0||q>=1){
   const plate=q>=1?B:A;
   return {z:(plate.order||0),paint:()=>layOne(plate)}
 }
 const u=smooth(0,1,q), edge=sin(pi*u);
 const id=i+[.25,.5,-.45,.32][k],radius=f.bend*edge;
 const dz=.82*cos(id*7.98)*radius;
 const x=mix(A.x,B.x,u)+radius*31*sin(id*6.7);
 const y=mix(A.y,B.y,u)+radius*29*cos(id*3.6);
 const yaw=1.33*edge*cos(id*2.1+.6),pitch=.71*edge*sin(id*3.5);
 // Position and turnover have different clocks. The reverse print appears
 // only on the far side of the fold, with an almost edge-on silhouette.
 let time=(t-(start+finish)*.5-f.shift[i])/(finish-start);
 const flip=pi*smooth(-.30,.30,time);
 const plane=cos(flip);
 const back=plane<0, obj=back?B:A;
 const axis=.85*id+.35*yaw;
 const gap=Math.atan2(sin(B.theta-A.theta),cos(B.theta-A.theta));
 const rot=(back?u-1:u)*gap+.112*edge*cos(i*.97+k);
 const thickness=Math.max(.027,Math.abs(plane));
 const scale=1/(1-.078*dz);
 const z=mix(A.order||0,B.order||0,u)+dz*6+edge*3;
 return {z,paint(){
    local(x,y,rot);
    ctx.scale(scale*(1-.105*Math.abs(yaw)),scale*(1-.11*Math.abs(pitch)));
    ctx.rotate(axis);ctx.scale(1,thickness);ctx.rotate(-axis);
    obj.ink();end()
 }}
}
function settle(t,k){
 if(k===0){for(let i of [0,2,4,6,1,3,5])layOne(loose(i,t));}
 if(k===1){
   const [x,y,a,w,h]=playerPose(t);local(x,y,a,w,h);ctx.translate(-360,-455);
   player(t);end()
 }
 if(k===2)for(let j=0;j<2;j++){
   local(...harpPose(j,t));
   ctx.beginPath();ctx.rect(-270,-245,270,490);ctx.clip();
   ctx.translate(-355-j*274,-449);harps(t);end()
 }
 if(k===3)for(let i of [2,6,3,4,0,1,5])layOne(fishPiece(i,t));
 if(k===4)paper(t);
}
function assemble(t){
 originX=360;originY=455;
 let k=0;
 while(k<4 && t>flights[k].b+.039*flights[k].r)k++;
 if(k===4||t<flights[k].a-.039*flights[k].l)settle(t,k);
 else{
   if(k===3)drawWingTail(t);
   const parts=cuts.map((_,i)=>orbit(i,t,k));
   parts.sort((a,b)=>a.z-b.z).forEach(p=>p.paint());
 }
 const hit=pulse(t,2.521,.071);
 if(hit>.036)for(let j=0;j<7;j++){
    const a=j*TAU/7+.54;
    star(360+cos(a)*(277+18*hit),455+sin(a)*(290+24*hit),hit*(5+j%3*3),milk);
 }
 if(t>3.83&&t<4.49)bubbles(t);
 if(t<4.79){originX=360;originY=455}
}
