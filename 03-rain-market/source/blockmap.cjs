const { chromium }=require(process.env.PLAYWRIGHT_DIR || 'playwright');
const fs=require("node:fs"),path=require("node:path");

(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true});

try {
const p=await b.newPage({viewport:{width:1600,height:1000}});
await p.setContent('<style>*{margin:0;}</style><canvas width="1600" height="1000"/>');
await p.evaluate(()=>{
const c=document.querySelector('canvas').getContext("2d"),T=1/Math.sqrt(3);
c.fillStyle='white';c.fillRect(0,0,1600,1000);c.lineWidth=2;c.strokeStyle="#242424";
const z=(x,y,l,r,h)=>[x-l+r,y-(l+r)*T-h];
function path(f,p,...q){c.beginPath();c.moveTo(...p);for(let v of q)c.lineTo(...v);if(f){c.closePath();c.fillStyle=f;c.fill()}c.stroke()}
function el(f,x,y,w,h){c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fillStyle=f;c.fill();c.stroke()}
const b=(x,y,w,d,h,F=['#eee','#989898','#fff'])=>{
 const a=(l,r,v)=>z(x,y,l,r,v);
 path(F[0],a(0,0,0),a(w,0,0),a(w,0,h),a(0,0,h));
 path(F[1],a(0,0,0),a(0,d,0),a(0,d,h),a(0,0,h));
 path(F[2],a(0,0,h),a(w,0,h),a(w,d,h),a(0,d,h));return a
};
function shop(x,y,w,d,h){
 let a=b(x,y,w+12,d+12,9);a=b(x,y-8,w,d,h,['#444','#555','#eee']);
 for(let n=0;n<w;n+=55)path("#ddd",a(n,0,0),a(n+7,0,0),a(n+7,0,h),a(n,0,h));
 for(let n=0;n<d;n+=60)path("#eee",a(0,n,0),a(0,n+8,0),a(0,n+8,h),a(0,n,h));
 b(x,y-h,w+6,d+6,10); a=b(x,y-h-12,w,d,50);
 let N=Math.floor(w/26);
 for(let i=0;i<N;i++){let L=w/N;path(i%2?'#fff':'#222',a(i*L,-48,-26),a((i+1)*L,-48,-26),a((i+1)*L,0,1),a(i*L,0,1));}
 b(x,y-h-62,w+4,d+4,9);
}
for(let d of [-88,45]){path(null,[0,187+d],[1600,187+1600*T+d]);path(null,[0,1130+d],[1600,1130-1600*T+d])}
shop(330,172,370,300,126);shop(1140,220,400,275,170);shop(1450,131,260,328,150);
for(let i of [0,26,109,134])path(null,[1600,189+i],[452,189+1148*T+i]);
shop(796,474,438,251,146);
b(724,215,201,145,58);
el('white',630,87,164,67);path('white',[770,89],[866,31],[843,93],[869,160]);el('black',527,70,9,9);
for(let j=0;j<6;j++){b(795-56*j,530-56*j*T,53,51,54);b(845+j*38,491-j*38*T,34,38,42)}
b(1082,249,40,80,78);
shop(113,434,260,128,152);
b(1247,569,158,575,165,['#555','#666','#efefef']);let a=b(1247,529,158,575,99,['#ddd','#fdfdfd','#eee']);
for(let i=0;i<10;i++)path('#333',a(0,10+i*57,40),a(0,52+i*57,40),a(0,52+i*57,94),a(0,10+i*57,94));
path('white',a(15,0,40),a(143,0,40),a(143,0,94),a(15,0,94));
b(1247,409,158,575,12);
el("white",1166,482,18,20);
for(let j=0;j<6;j++)b(1298+j*62,631-j*62*T,72,55,48);
b(391,465,157,108,25);
b(324,398,33,30,188);
for(let [x,y,w,h] of [[215,239,96,98],[366,229,102,112],[288,190,119,130],[256,305,100,80],[370,293,93,83],[152,276,60,58]])el('#bcbcbc',x,y,w,h);
b(184,539,87,91,39);b(390,592,90,43,45);
shop(24,807,197,146,146);
el('#333',597,556,48,27);
for(let j=0;j<4;j++)b(501-j*72,783+j*72*T,50,68,49);
b(1064,782,140,109,42);el('#ddd',1065,612,114,64);
shop(267,1152,454,188,138);
shop(1595,978,194,311,146);
shop(863,1397,387,232,165);
for(let j=0;j<5;j++)b(1198+j*65,1030-j*65*T,86,65,23);
});
await p.screenshot({path:__dirname+'/blockmap.png'});
}finally{await b.close()}})()
