import {X,Z,rng} from '../geometry/objects.mjs'
export const RIM=.47, TAU=2*Math.PI
const zone={
 felt:['#2884cc','#1360aa','#103d7c','#55adf8','#9edaff'],
 rubber:['#258896','#146585','#123b65','#ffa834','#79ebf7'],
 ice:['#68bad1','#2a82ae','#215d94','#ceffff','#d7fdff'],
 small:['#7664c9','#483495','#25205e','#ab91ff','#d5caff']
}
let grain
function noise(ctx){
 if(!grain){
  const c=document.createElement('canvas');c.width=c.height=200
  const cx=c.getContext('2d'),img=cx.createImageData(200,200),rand=rng(578991)
  for(let i=0;i<img.data.length;i+=4){
   const v=rand()<.5?250:0
   img.data[i]=img.data[i+1]=img.data[i+2]=v;img.data[i+3]=rand()*22
  }
  cx.putImageData(img,0,0);grain=c
 }
 return ctx.createPattern(grain,'repeat')
}
// The table and the collision boundary share a world coordinate system.
export function cloth(c,size,key){
 const {w,h,t,px,f}=size
 const [bright,base,dark,lip,guide]=zone[key],x=X*f,z=Z*f
 c.clearRect(0,0,w,h)
 c.save();c.translate(w/2,h/2);c.scale(px,t*px)
 const rect=(g,r,color,dy=0,stroke=null,sw=.01)=>{
  c.beginPath();c.roundRect(-x-g,dy-z-g,2*(x+g),2*(z+g),r)
  if(color){c.fillStyle=color;c.fill()}
  if(stroke){c.lineWidth=sw;c.strokeStyle=stroke;c.stroke()}
 }
 const line=(a,b,u,v,w,color)=>{
  c.beginPath();c.moveTo(a,b);c.lineTo(u,v);c.lineWidth=w;c.strokeStyle=color;c.stroke()
 }
 const grad=(colors,v=0,x1=-x-.5,z1=-z-.5,x2=x+.5,z2=z+.5)=>{
  const q=c.createLinearGradient(x1,z1,v?x1:x2,z2)
  colors.forEach((s,i)=>q.addColorStop(i/(colors.length-1),s));return q
 }
 const circle=(i,j,r,fill,stroke=null,sw=.01)=>{
  c.beginPath();c.arc(i,j,r,0,TAU)
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=sw;c.stroke()}
 }
 // Satin brass screws, two metal ferrules on each corner, lacquered black rails.
 c.shadowColor='#020716b8';c.shadowBlur=px*.22;c.shadowOffsetY=px*.07
 rect(.443,.405,'#010815',.106)
 c.shadowColor='transparent';c.shadowOffsetY=0
 rect(.455,.404,grad(['#192535','#304169','#1a233a','#0c162b'],1),.06)
 rect(.462,.4,grad(['#bfcce3','#526581','#222f4d','#8391ae','#222943','#536484']))
 rect(.441,.385,grad(['#314362','#192744','#324665','#243655','#101a31'],1))
 rect(.402,.346,null,0,'#09172c',.014)
 rect(.385,.33,null,0,'#b2c0df44',.012)
 rect(.206,.195,'#0b1625',0,'#080e1c',.034)
 rect(.185,.177,lip,0,'#b5daeb64',.019)
 rect(.142,.14,grad([dark,base,bright,dark,base],1))
 rect(.041,.068,dark)
 for(const i of [1,-1])for(const j of [1,-1]){
  c.save();c.scale(i,j);c.translate(x,z)
  c.beginPath();c.moveTo(-.38,.446);c.lineTo(.052,.446);c.arcTo(.451,.446,.451,0,.412);c.lineTo(.451,-.38)
  c.lineTo(.179,-.38);c.lineTo(.172,-.07);c.arcTo(.172,.169,0,.169,.215);c.lineTo(-.38,.172);c.closePath()
  c.fillStyle=grad(['#684128','#db813c','#ffe3a3','#d7842c','#ffe8ac','#be6a2b'],0,-.4,-.4,.38,.38)
  c.fill();c.strokeStyle='#5f412a';c.lineWidth=.018;c.stroke()
  line(-.31,.193,-.31,.427,.026,'#744b2a');line(.193,-.31,.43,-.31,.026,'#744b2a')
  circle(.19,.194,.066,'#79522d','#ffe8a9',.013);line(.152,.23,.229,.158,.02,'#362928')
  c.restore()
 }
 for(const j of [1,-1]){
  for(let i=-4;i<=4;i++){
   const a=i*x/5,b=j*(z+.294)
   c.save();c.translate(a,b);c.rotate(Math.PI/4)
   c.fillStyle=i===0?'#ffbd54':'#b1c4df';c.fillRect(-.033,-.033,.066,.066);c.restore()
   if(i!==4)for(let m=1;m<=5;m++){
    const u=a+m*x/30
    line(u,b-.015,u,b+.015,.009,'#cadff654')
   }
  }
  for(let i=-3;i<=3;i++){
   c.save();c.translate(j*(x+.299),i*z/4);c.rotate(Math.PI/4);c.fillStyle=i?'#c3d4ed':'#ffb752'
   c.fillRect(-.033,-.033,.066,.066);c.restore()
  }
 }
 const color=c.createRadialGradient(-x*.18,-z*.35,.1,0,0,x*1.34)
 color.addColorStop(0,bright);color.addColorStop(.57,base);color.addColorStop(1,dark)
 rect(0,.056,color)
 c.save();c.clip()
 c.save();c.scale(.011,.011)
 c.fillStyle=noise(c);c.fillRect(-540,-400,1080,800);c.restore()
 for(const j of [1,-1]){
  for(const d of [0,1]){
   const l=d?x:z
   const gr=c.createLinearGradient(d?j*l:0,d?0:j*l,d?j*(l-.34):0,d?0:j*(l-.34))
   gr.addColorStop(0,'#00133492');gr.addColorStop(.22,'#0013354a');gr.addColorStop(1,'#00214600')
   c.fillStyle=gr
   if(d)c.fillRect(j*l-(j>0?.34:0),-z,.34,2*z)
   else c.fillRect(-x,j*l-(j>0?.34:0),2*x,.34)
  }
 }
 c.globalAlpha=.4
 circle(0,0,1.86,guide+'10',guide,.017)
 c.globalAlpha=.23
 c.setLineDash([.045,.078]);circle(0,0,1.777,null,guide,.013);c.setLineDash([])
 for(let j=0;j<12;j++){
  c.save();c.rotate(TAU*j/12);line(1.86,0,1.94,0,.03,guide);c.restore()
 }
 for(const j of [1,-1]){
  const u=j*x*.63
  line(u,-z,u,z,.012,guide)
  circle(u,0,.065,guide);circle(u,0,.143,null,guide,.015)
  c.beginPath();c.arc(u,0,.87,j>0?.5*Math.PI:-.5*Math.PI,j>0?1.5*Math.PI:.5*Math.PI)
  c.lineWidth=.012;c.strokeStyle=guide;c.stroke()
 }
 c.fillStyle=guide;c.textAlign='center';c.textBaseline='middle'
 c.scale(.01,.01);c.font='32px Bungee, sans-serif';c.fillText('AFTERSHOT',0,1)
 c.font='14px Bungee, sans-serif';c.fillText('★   D I C E    C L U B   ★',0,38)
 c.restore();c.restore()
}
export function cueArt(c,size,origin,end,guide){
 const {w,h,px}=size
 c.clearRect(0,0,w,h);if(!origin)return
 const [x,y]=origin,angle=Math.atan2(end[1]-y,end[0]-x)
 c.save();c.translate(x,y);c.rotate(angle)
 const reach=Math.hypot(end[0]-x,end[1]-y)
 c.lineCap='round'
 const line=(a,b,width,ink)=>{
  c.strokeStyle=ink;c.lineWidth=width;c.beginPath();c.moveTo(a,0);c.lineTo(b,0);c.stroke()
 }
 const d=px*.32
 c.setLineDash([3.5,7]);line(d,reach,3.2,'#0812369a');line(d,reach,1.9,'#fffacd')
 c.setLineDash([])
 c.translate(-px*.81,0)
 c.beginPath();c.moveTo(0,2.6);c.lineTo(-px*3.4,8);c.lineTo(-px*3.4,-8);c.lineTo(0,-2.6);c.closePath()
 const g=c.createLinearGradient(0,-6,0,6)
 ;['#b46924','#ffe8ba','#ffe397','#e7973e','#885521'].forEach((v,i)=>g.addColorStop(i/4,v))
 c.shadowColor='#05122ba0';c.shadowBlur=8;c.shadowOffsetY=6;c.fillStyle=g;c.fill();c.shadowColor='transparent'
 line(-px*3.36,-px*2.22,13,'#101b2d');line(-px*3.27,-px*2.25,3,'#647994')
 line(-px*2.34,-px*2.3,13,'#f39838');line(-px*2.48,-px*2.44,13,'#fffacf')
 line(-9,0,6,'white');line(-1,0,6,'#56d7ff')
 c.restore()
 if(guide){
  c.beginPath();c.arc(...guide,px*.8,0,TAU);c.strokeStyle='#ffde7b';c.lineWidth=1.9;c.stroke()
 }
 c.beginPath();c.arc(x,y,px*.85,0,TAU);c.strokeStyle='#ffcf4d';c.lineWidth=3;c.stroke()
}

