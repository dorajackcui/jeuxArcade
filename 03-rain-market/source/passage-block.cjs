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

const grey=['#444','#666','#333'];
const floor=(x,y,l,r,h=0)=>z(x,y,l,r,h);
c.fillStyle='#eee';c.fillRect(0,0,1600,1000);
c.strokeStyle='#aaa';c.lineWidth=1;
for(let j=-24;j<24;j++)for(const s of [1,-1])path(null,[0,63*j],[1600,63*j+1600*T*s]);
c.strokeStyle='#111';c.lineWidth=2;
for(let i=0;i<3;i++)path(null,[0,1181+i*9],[1600,1181+i*9-1600*T]);
for(let i=0;i<3;i++)path(null,[0,383+i*9],[1600,383+i*9+1600*T]);
const X=963,Y=548,A=409,B=663,Z=243;
const x0=X-A,y0=Y-A*T;
const left=b(-22,y0+(x0+22)*T,375,x0+22,305,grey);
for(let i=0;i<11;i++)for(let j=0;j<4;j++){
 let u=-25+23*i,v=y0+(x0-u)*T-46*j;
 b(u,v,30,22,45,['#555','#bbb','#ddd']);
}
let a=b(235,y0+(x0-235)*T+53,45,315,65);
for(let i=0;i<6;i++){
 const u=235+53*i,v=y0+(x0-u)*T+16;
 b(u,v-151,40,52,52,['#fff',i%2?'#292929':'#fff','#ddd']);
 el('#fff',u+28,v-116,16,29);
 el('#bbb',u+25,v+64,21,12)
}
a=b(X,Y,A,B,Z,grey);
b(X,Y-129,A+12,B+6,16,['#bbb','#ddd','#999']);
b(X,Y-211,A+12,B+6,21);
for(let i=0;i<5;i++){
 const u=64+i*64;
 path('#eaeaea',a(u,0,149),a(u+58,0,149),a(u+58,0,202),a(u,0,202));
}
b(732,Y-(X-732)*T+54,113,53,128);
for(let j=0;j<2;j++){
 let l=15+j*70;path('#ddd',a(l,0,7),a(l+63,0,7),a(l+63,0,123),a(l,0,123));
}
b(X,Y,24,35,253);b(x0+13,y0+18,27,41,239);
el('#fff',786,101,131,79);el('#fff',677,111,66,55);path('#fff',[616,90],[610,31],[653,67]);path('#fff',[677,65],[718,34],[715,97]);
for(let x=69;x<653;x+=119){const t=x*T;path('#999',a(0,x,237),a(0,x+35,237),a(0,x+35,319),a(0,x,319))}
function arch(x,y,w,h){
 c.beginPath(); c.moveTo(x,y);c.lineTo(x,y-h);
 c.bezierCurveTo(x,y-h-195,x+w,y-h-195-w*T,x+w,y-h-w*T);
 c.lineTo(x+w,y-w*T);c.closePath();c.fillStyle='#111';c.fill();c.stroke();
}
const tx=1120,ty=Y-(tx-X)*T;arch(tx,ty,271,119);
for(let j=0;j<17;j++){
 let dy=j*9;path(null,[tx+15,ty-12-dy],[tx+251,ty-148-dy]);c.strokeStyle='#888'
}
c.strokeStyle='#111';
for(let i=0;i<3;i++)b(1416+76*i,396-i*76*T,57,75,159);
b(31,969,153,162,184);b(195,926,68,67,160);
b(195,703,80,56,34);
const stair=b(417,1090,199,354,7,['#111','#111','#141414']);
for(let i=0;i<23;i++) {
 c.strokeStyle='#888';path(null,stair(2,i*15,8),stair(197,i*15,8));
}c.strokeStyle='#111';
for(const j of [0,98,195]){
 path('#999',stair(j,0,5),stair(j,358,5),stair(j,358,62),stair(j,0,62));
}
b(1060,827,69,71,286);el('white',1024,549,53,51);
b(895,858,146,38,30);
for(let i=0;i<3;i++)b(1474+76*i,868-i*76*T,56,73,218);
b(1432,859,74,71,181);
b(1327,1178,276,262,133);
b(1255,897,102,115,178);
for(let i=0;i<3;i++)b(664+i*81,1070+i*81*T,51,78,134);
});
const buf=Buffer.from(await p.evaluate(()=>document.querySelector("canvas").toDataURL().split(',')[1]),'base64');console.log(buf.length);if(buf.length<60000)throw Error('Canvas blank');fs.writeFileSync(__dirname+'/passage-block.png',buf);
}finally{await b.close()}})()
