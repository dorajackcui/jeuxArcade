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
function deepSky(kind,frame){
  sheet(back);ctx.fillStyle=black;ctx.fillRect(0,0,W,H);
  if(!frame)return;
  const rng=seed(1261);
  const stageSky=kind==0?
  [[0,'#07101f'],[.38,'#10285a'],[.68,'#1c4280'],[1,'#144c63']]:
  kind==1?[[0,'#081517'],[.43,'#063c39'],[.86,'#04635c'],[1,'#158778']]:
  [[0,'#070d1e'],[.43,'#10204a'],[.88,'#0b4574'],[1,'#126485']];
  const cut=kind==0?'M56 159 L143 94 553 73 666 121 690 351 667 595 682 738 563 820 355 841 99 808 31 746 57 583 22 423 45 310Z':
    kind===1?'M32 661 L38 275 Q40 111 242 92 L565 80 Q670 105 681 293 L672 527 690 783 618 828 100 834 26 798Z':
    'M86 140 Q207 55 435 71 L628 109 687 220 665 380 704 584 670 785 572 858 206 877 58 820 27 630 45 456 19 294Z';
  ctx.save();ctx.clip(new Path2D(cut));ctx.fillStyle=linear(86,873,stageSky);ctx.fillRect(0,0,W,H);
  if(kind===0){
    for(let j=0;j<8;j++){
      let v=60+j*104;path('M'+v+' 42 Q'+(v*.94-27)+' 259 '+(v-20)+' 649','#b3c3dc1a',1.35);
    }
    for(let j=0;j<6;j++){
      let y=100+84*j;path('M-5 '+y+' Q273 '+(y+62)+' 763 '+(y+66),'#9ab9d71c',1.4);
    }
  }
  for(let i=0;i<352;i++){
    let x=rng()*W,y=65+rng()*802;
    if(y>670 && rng()<.62)continue;
    ctx.globalAlpha=.26+.66*rng();
    let r=.45+Math.pow(rng(),3)*1.54;
    oval(x,y,r,r*(.81+rng()*.48),rng()>.37?'#fcecd0':'#88c5d9');
  }
  ctx.globalAlpha=1;
  if(kind===0){
    // Little sunrise clouds cut from two inks.
    function cloud(x,y,s){
      ctx.save();ctx.translate(x,y);ctx.scale(s,s);
      path('M0 0 L3 -8 17 -11 20 -23 34 -28 43 -27 48 -39 68 -42 76 -64 98 -64 109 -46 121 -40 122 -25 150 -21 152 -10 176 -6 183 4 159 11 99 7 68 12 32 8Z','#dd6b62');
      path('M4 -7 L21 -12 20 -20 33 -28 46 -25 48 -37 70 -43 76 -63 95 -66 102 -53 91 -47 84 -34 96 -29 90 -18 67 -23 56 -15 61 -4 48 2 31 -9 23 -3 10 -1Z','#f6ae89');ctx.restore()
    }
    cloud(518,733,.87);cloud(60,703,.44);
    path('M-4 759L110 744L224 777L383 782L565 749L746 707V922H-4Z','#0c2144');
    path('M0 764Q138 785 246 805Q502 781 731 818L740 917H-5Z','#080e21');
    path('M439 809L508 802L607 801L551 807Z','#ec8258');
    star(154,215,9,milk);star(570,277,4.8,'#e8ffe6');star(428,676,5.2,cream);
  }
  if(kind===1){
    path('M0 747L198 711 432 733 742 687 758 865 0 871Z','#062d34');
    path('M0 781L132 757 543 769 726 736 727 868 0 876Z','#071e27');
    star(120,234,7,milk);star(464,155,6,cream);
  }
  if(kind===2){
    for(let i=0;i<3;i++){
      let x=120+192*i;
      poly([[x-160,57],[x+8,49],[x+288,917],[x+244,928]],'#9be4e307');
    }
    path('M-27 756L134 812 390 797 563 749 626 766 739 725 750 898 -17 913Z','#0d2c45');
    path('M-20 799L275 825 467 820 579 840 717 769 731 902 -16 925Z','#061721');
    star(103,397,6,milk);star(573,179,8.4,cream);
  }
  ctx.restore();
  for(let i=0;i<31;i++){
    const x=rng()*W,y=rng()*H;
    if(y<76||y>857||x<42||x>686)dot(x,y, .5+rng()*1.13,'#c6c5bc');
  }
}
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
const paperSkies=[0,1,2].map(i=>{
  deepSky(i,true);const sheet=newSheet(back.width,back.height);
  sheet.getContext('2d').drawImage(back,0,0);return sheet;
});
function night(t){
  const a=smooth(4.99,5.59,t),b=smooth(6.4,7.42,t);
  const key=t<4.99?0:t>7.42?2:a===1&&b===0?1:t;
  if(key!==backKey){
    sheet(back);ctx.drawImage(paperSkies[0],0,0,W,H);
    if(a>0){ctx.globalAlpha=a;ctx.drawImage(paperSkies[1],0,0,W,H)}
    if(b>0){ctx.globalAlpha=b;ctx.drawImage(paperSkies[2],0,0,W,H)}
    ctx.globalAlpha=1;
    upload(1,back);backKey=key;
  }
  sheet(front,true);
  // Distant stars pulse on the signal chimes. Fixed paper grain stays on the print.
  for(let i=0;i<5;i++){
    const x=[522,124,558,141,595][i],y=[153,575,695,306,372][i];
    let beat=pulse(t,.24+.477*i,.14)+pulse(t,7.81+.36*i,.18);
    star(x,y,2.7+1.35*cos(t*4.13+i*2.4)+beat*6.1,milk,1.5);
  }
  const rain=smooth(5.04,5.82,t)*(1-smooth(6.41,7.17,t));
  if(rain>0){
    const rng=seed(142);
    for(let j=0;j<42;j++){
      let y=145+((rng()*616+172*(t-5))%616),x=69+rng()*573-y*.053;
      if(x<73||x>644)continue;
      const length=9+21*rng();
      ctx.globalAlpha=rain*(.28+.59*rng())*Math.min(1,(y-145)/60,(761-y)/60);
      path('M'+x+' '+y+'l-4 '+length,'#c6e8c8',1.3+rng()*1.7);
    }
    ctx.globalAlpha=1;
  }
}
