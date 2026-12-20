const W=720,H=960,TAU=2*Math.PI, sin=Math.sin, cos=Math.cos;
function newSheet(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
const oversample=1.5;
const back=newSheet(W*oversample,H*oversample), front=newSheet(W*oversample,H*oversample);
let ctx,shades=true,stage=3,theme=0,originX=0,originY=0;
const black='#080909',cream='#ffe7ab',milk='#fff0c5',red='#ef2514',wine='#851321';
function seed(s){return ()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)}
function sheet(c,clear=false){ctx=c.getContext('2d');ctx.setTransform(oversample,0,0,oversample,0,0);if(clear)ctx.clearRect(0,0,W,H);ctx.lineJoin='round';ctx.lineCap='round'}
function path(d,color,w=0){let p=new Path2D(d);if(w){ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke(p)}else{ctx.fillStyle=color;ctx.fill(p)}}
function poly(points,c){let p='M'+points.map(pt=>pt.join(' ')).join('L')+'Z';path(p,c)}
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
function fish(t){
  let rng=seed(34);
  for(let i=0;i<3;i++){
    let z=(i*.32+t*.22)%1,x=95-21*sin(z*5+i),y=457-168*z;
    ctx.globalAlpha=Math.min(1,z*9,(1-z)*10);let r=5.5+3.7*i;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.lineWidth=1.8;ctx.strokeStyle='#b9e3d2';ctx.stroke();oval(x-r*.42,y-r*.63,r*.33,r*.18,milk,-.53);
  }
  ctx.globalAlpha=1;
  center(350+13*cos(t*TAU/2.5),462+11*sin(t*TAU/2.5));ctx.rotate(-.066+.045*sin(TAU/2.5*t));
  let yellow='#ffcb65',under=shades?'#e39846':yellow,underwing=shades?'#a52618':red,edge=shades?'#773018':yellow;
  const fin=(d,n)=>{
    ctx.save();ctx.translate(23,d*73);ctx.scale(1,d);ctx.rotate(.045*sin(t*2.5133+n));
    if(n===0)path('M-62 -6 L23 84 L98 -15Z',under);
    else path('M-77 -6 L-20 63 103 73 56 -7Z',under);
    if(shades){
      for(let j=0;j<4;j++)path('M'+(-22+j*13)+' 12L'+(-2+j*9)+' '+(53-Math.abs(j-2)*7),'#a65e2d',3);
    }ctx.restore();
  }
  fin(-1,0);fin(1,1);
  // Two articulated tail triangles attach at a single pivot.
  for(let d of [-1,1]) {
    ctx.save();ctx.translate(148,2);ctx.scale(.92+.11*cos(t*5.02655),d);ctx.rotate(-.10+.144*sin(5.02655*t+d*.45));
    path('M0 0L104 -7 90 115Z',d<0?red:underwing);
    if(shades){
      path('M0 0L90 115 64 61Z',d<0?'#bf2315':'#e7461a');
      path('M23 6 L88 38 M45 12 L86 25',d<0?'#ff8f4e':'#fa6939',2.6);
    }
    ctx.restore();
  }
  // Each silhouette is a plate. No black ink outlines.
  poly([[-126,-3],[4,-118],[153,2]],yellow);
  poly([[-126,-3],[153,2],[7,111]],under);
  if(shades){
    poly([[-113,-3],[7,111],[-60,-63]],'#bc6728');
    path('M-74 -34L6 -99L111 -13L8 -85Z','#ffdf8e');
    path('M-12 -28L8 -39L24 -31M19 -18L38 -29L57 -18M44 -41L59 -48L70 -42','#cb702d',3.3);
    path('M-50 -2L137 2','#974521',1.85);
  }
  ctx.save();ctx.translate(1,1);ctx.rotate(.075*sin(t*5.0265));
  path('M-46 -2L67 -8L24 57Z',shades?'#a75124':under);
  path('M-46 -2L55 -6L20 39Z',cream);
  if(shades)path('M-46 -2L25 16L55 -6Z','#f6bb58');
  ctx.restore();
  // The diamond becomes the face. The spool is now a vermilion lens.
  poly([[-218,-4],[-137,-85],[-50,-2],[-137,81]],cream);
  if(shades){
    poly([[-218,-4],[-137,81],[-50,-2],[-115,38]],'#eeb65a');
    path('M-136 -66 L-70 -2 -123 49','#ae632c',2.4);
    path('M-219 -4L-192 -8L-197 -1Z','#a92915');
    path('M-91 -6Q-93 11 -100 18 M-84 -4Q-85 4 -90 13','#ce762f',3.2);
  }
  oval(-146,-10,32,33,red,.29);
  if(shades)path('M-176 -1 Q-144 25 -115 -13 Q-118 23 -144 23 Q-169 19 -176 -1',wine);
  dot(-149,-11,19,'#15161a');star(-155,-18,7.3,milk,1.14);dot(-142,-5,2.4,'#ffd699');
  end();
}
function umbrella(t){
  let rng=seed(142);
  for(let j=0;j<37;j++){
    let y=145+((rng()*616+113*t)%616),x=69+rng()*573-y*.053;
    if(x<73||x>644)continue;
    let len=9+21*rng();
    ctx.globalAlpha=(.28+.59*rng())*Math.min(1,(y-145)/60,(761-y)/60);
    path('M'+x+' '+y+'l-4 '+len,'#c6e8c8',1.3+rng()*1.8);
  }
  ctx.globalAlpha=1;
  center(364+11*sin(2.5133*t),465+9*cos(2.5133*t));ctx.rotate(.103+.054*cos(2.5133*t));
  path('M0 -173L1 181C1 249 -82 240 -82 190',cream,12);
  path('M1 151L1 186C1 247 -82 242 -82 188',shades?'#e2a54f':cream,23);
  if(shades)path('M-5 151L-5 185 C-9 231 -66 234 -76 192','#f9cc6b',6.3);
  path('M-9 -152L-5 -183Q0 -190 6 -181L8 -153Z',cream);
  path('M-254 8 Q-200 -50 -147 37Q-74 -26 0 48Q80 -33 149 34Q214 -47 255 -1 Q101 -19 0 5 Q-123 -26 -254 8',shades?wine:red);
  for(let d of [-1,1]){
    ctx.save();ctx.scale(d,1);
    let col1=shades?(d===1?'#d51c11':'#ff4221'):red,col2=shades?(d===1?'#9a1220':'#eb2415'):red;
    path('M-1 -156Q125 -138 170 -85Q231 -34 255 4Q200 -45 149 36Q97 -22 -1 47Z',col2);
    path('M-1 -156Q95 -121 149 36 Q76 -24 -1 47Z',col1);
    if(shades){
      path('M0 -155Q96 -120 149 35 Q101 -93 0 -155Z','#76172a');
      path('M1 -151L1 45','#991825',2.3);
      path('M9 26Q80 -25 143 21M158 20Q208 -43 248 -4',d<0?'#ffb161':'#ee7453',2.15);
      if(d===-1)path('M14 -145 Q99 -105 124 -21 Q74 -98 14 -145','#ff6937');
    }
    for(let [x,y] of [[150,35],[254,5]])oval(x,y,4.8,5.8,cream);
    ctx.restore();
  }
  dot(0,46,5.8,cream);oval(0,-154,11.3,8.3,red);
  if(shades){star(-64,-39,10,cream,1.35);star(-42,-54,3.7,cream,1.22)}
  end();
}
function jelly(t){
  const beat=.5+.5*cos(t*TAU/2.5);
  center(355+8*sin(2.3*t),418-15*sin(t*2.52));
  ctx.rotate(.045*cos(2.52*t));
  ctx.scale(1-.11*beat,.96+.087*beat);
  path('M-222 55 Q-151 -57 0 -32 Q164 -45 222 55 Q111 120 -5 103 Q-134 119 -222 55Z',shades?'#075a64':'#38bcac');
  for(let j=0;j<12;j++){
    const s=-1+2*j/11,len=155+(1-Math.abs(s))*117+43*sin(j*1.7);
    const origin=178*s;
    const turns=4.9+j*.57;
    const drift=(u)=>origin+(12+u*15)*sin(u*turns-2.513*t+7.2*j)+24*s*sin(u*4-1)+24*sin(4*u-2.513*t)*u;
    let p=new Path2D();
    p.moveTo(drift(0),35);
    for(let i=0;i<=48;i++){
      let u=i/48;p.lineTo(drift(u),35+len*u);
    }
    ctx.strokeStyle=j%4===0?'#ffe4af':j%2?'#3baab3':'#24768c';ctx.lineWidth=j%4===0?2.4:6.2;ctx.stroke(p);
    if(j%4===0)for(let k=0;k<4;k++){let u=.48+.12*k;dot(drift(u),35+len*u,(9-k)*.73,cream)}
  }
  for(let j=0;j<3;j++){
    const s=j-1,len=[259,317,214][j],axis=(u)=>s*49+27*sin(7.2*u-2.513*t+j*.85)+u*24*sin(6*u-2.513*t);
    let prev;
    for(let i=0;i<=36;i++){
      let u=i/36,x=axis(u),y=12+len*u,w=(13+5*(1-u))*cos(u*8.7+t*2.513+j*.75);
      let now=[[x-w,y],[x+w,y]];
      if(prev)poly([prev[0],prev[1],[x+w,y+1.4],[x-w,y+1.4]],!shades?red:w>0?red:'#98192a');
      prev=now;
    }
  }
  path('M-222 55 Q-187 -170 0 -179 Q185 -175 222 55 Q175 19 125 73 Q58 34 0 86 Q-65 35 -123 72 Q-171 19 -222 55Z',shades?'#38b4a6da':'#44b9a7');
  if(shades){
    path('M-221 55Q-187 -163 -5 -179Q-94 -129 -123 72 Q-171 19 -221 55Z','#7bd4babb');
    path('M4 -179Q174 -175 222 55 Q174 19 125 73 Q104 -96 4 -179Z','#117e86ce');
    path('M-10 -178Q-141 -125 -167 -16 Q-141 -50 -116 -61 Q-91 -126 -10 -178Z','#b1dfb9');
    path('M-2 -175Q-85 -130 -123 63 M7 -171 Q101 -102 125 70','#f0e9b386',2.8);
  }
  ctx.save();ctx.translate(0,-25);ctx.scale(1+beat*.095,1+beat*.095);
  path('M0 48C-16 24 -60 -4 -45 -28Q-32 -52 1 -34Q25 -49 42 -34C66 -8 23 24 0 48Z',shades?'#a71923':red);
  path('M0 46Q-12 18 -20 2 Q-62 -14 -64 -51 Q-34 -37 -18 -19 Q-16 -45 2 -61 Q17 -52 20 -18 Q43 -43 64 -47 Q61 -14 18 4L0 46Z',red);
  if(shades)path('M-5 21Q-27 -7 1 -48 Q14 -30 7 6Z','#ff7846');
  star(-4,-14,8.6,cream,1.52);ctx.restore();
  path('M-220 53 Q-171 19 -123 72 Q-65 35 0 86 Q58 34 125 73 Q175 19 220 54','#caebc5',5.5);
  for(let i=0;i<7;i++)dot(-185+62*i,Math.abs(3-i)*-6+62,4.5,cream);
  star(-127,-84,10,milk,1.35);star(-95,-98,4.3,milk,1.13);star(147,-18,6.5,cream);
  end();
}
function accents(id,t) {
  let x=[515,554,577][id],y=[157,571,634][id],r=7.4+2.5*cos(t*TAU/2.5);
  star(x,y,r,milk,1.67);star(x-23,y+16,Math.max(1,8-r*.6),cream,1.27);
}
