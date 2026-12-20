const W=720,H=960,TAU=2*Math.PI, sin=Math.sin, cos=Math.cos;
function newSheet(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
const oversample=1.5;
const back=newSheet(W*oversample,H*oversample), front=newSheet(W*oversample,H*oversample);
let ctx,shades=true,stage=3,theme=0,originX=0,originY=0;
const black='#080909',cream='#ffe7ab',milk='#fff0c5',red='#ef2514',wine='#851321';
function seed(s){return ()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)}
function sheet(c,clear=false){ctx=c.getContext('2d');ctx.setTransform(oversample,0,0,oversample,0,0);if(clear)ctx.clearRect(0,0,W,H);ctx.lineJoin='round';ctx.lineCap='round'}
function path(d,color,w=0){let p=new Path2D(d);if(w){ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke(p)}else{ctx.fillStyle=color;ctx.fill(p)}}
function poly(points,c){let p='M'+points.map(([x,y])=>x+' '+y).join('L')+'Z';path(p,c)}
function oval(x,y,w,h,c,a=0){ctx.beginPath();ctx.ellipse(x,y,Math.abs(w),Math.abs(h),a,0,TAU);ctx.fillStyle=c;ctx.fill()}
function dot(x,y,r,c){oval(x,y,r,r,c)}
function star(x,y,r,c,tall=1.45){ctx.save();ctx.translate(x,y);ctx.scale(r,r*tall);path('M0 -1 Q.07 -.12 1 0 Q.08 .04 0 1 Q-.06 .09 -1 0 Q-.12 -.12 0 -1',c);ctx.restore()}
function linear(y,z,items){let g=ctx.createLinearGradient(0,y,0,z);for(let [k,c] of items)g.addColorStop(k,c);return g}
function center(x,y){ctx.save();ctx.translate(x,y);originX=x;originY=y}
function end(){ctx.restore()}
// Timing helpers match the cubic step and bell impulses in REWIND.
const pi=Math.PI;
function clamp(x){return Math.min(1,Math.max(0,x))}
function mix(a,b,u){return a+(b-a)*u}
function smooth(a,b,x){const u=clamp((x-a)/(b-a));return u*u*(3-2*u)}
function pulse(t,c,w){return Math.exp(-Math.pow((t-c)/w,2))}
function inkColor(a,b,u){
  let x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);
  return 'rgb('+[16,8,0].map(k=>Math.round(mix(x>>k&255,y>>k&255,u))).join(',')+')';
}
function rect(x,y,w,h,c,r=0){ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
function arc(x,y,r,start,stop,color,w){
  ctx.beginPath();ctx.arc(x,y,r,start,stop);ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke()
}
function local(x,y,angle=0,sx=1,sy=sx){ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(sx,sy)}
function layer(opacity){ctx.save();ctx.globalAlpha*=clamp(opacity)}
function diamond(x,y,w,h,c){poly([[x,y-h],[x+w,y],[x,y+h],[x-w,y]],c)}
function clipPoly(v){let clip=new Path2D();v.forEach(([x,y],j)=>j?clip.lineTo(x,y):clip.moveTo(x,y));clip.closePath();ctx.clip(clip)}
function colorAt(t,stages){for(let j=1;j<stages.length;j++)if(t<stages[j][0])return inkColor(stages[j-1][1],stages[j][1],smooth(stages[j-1][0],stages[j][0],t));return stages.at(-1)[1]}
const navy='#101d36',petrol='#075861',seafoam='#6bcab2',marigold='#ffbd45',ochre='#df8639',pink='#ff916d',claret='#961425';
