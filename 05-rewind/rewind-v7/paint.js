// Impressions are printed onto individual moving blocks. The new ink spreads
// out of a registration hole, never replacing a silhouette at the edge of a flip.
const pitchBlack='#081221',bone='#fff1c4',wheat='#ffd068',sun='#ffad1e',tomato='#fa341a',
   lapis='#273a88',carmine='#a0152a',iris='#71e5c9',surf='#088d82',wineInk='#501331';
function line(x,y,u,v,c,w){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()}
function rays(x,y,inner,outer,n,c,frac=.26,rot=0){
 local(x,y,rot);for(let i=0;i<n;i++){
    let s=TAU/n*frac;
    poly([[inner,0],[outer*cos(s),outer*sin(s)],[outer*cos(s),-outer*sin(s)]],c);ctx.rotate(TAU/n)
 }end()
}
function cutCircle(x,y,r,c,w){arc(x,y,r,0,TAU,c,w)}
function rosette(x,y,r,low,hi,n=9){
 local(x,y,0,r/28);for(let k=0;k<n;k++){oval(0,-13,5.15,13,low);ctx.rotate(TAU/n)}
 dot(0,0,8,hi);star(0,0,5,bone,1.1);end()
}
function reel(x,y,r,t,on=0){
 local(x,y,0,r/52);
 dot(0,0,52,pitchBlack);cutCircle(0,0,47,wheat,1.8);
 local(0,0,t);dot(0,0,41,sun);dot(0,0,29,pitchBlack);
 for(let k=0;k<6;k++){rect(-4,-37,8,12,pitchBlack,2);ctx.rotate(pi/3)}end();
 star(-6,-6,10+on,!!on?'#fffdf6':bone,1.1);dot(9,7,3,wheat);end()
}
function watch(i,t){
 const dark='#481826',terra='#bc3920',scarlet='#ed4520';
 const glow=pulse(t,1.671,.077);
 const angle=1.58*t+1.5*smooth(1.47,1.84,t);
 rect(-274,-250,548,420,'#86251f');
 if(i<2){
   const side=i===0?-1:1;
   local(0,0,0,side,1);
   path('M0 0L200 -200V0Z',i?terra:scarlet);
   path('M-12 5L201 -202L176 -98L201 4Z',sun);
   path('M3 0L201 -202Q184 -25 3 0',wheat);
   path('M195 -158Q176 -60 127 -33L157 -38L200 1L202 -185Z',dark);
   path('M196 -171L166 -64L201 -16Z',scarlet);
   path('M197 -135L185 -63L195 -49Z',wheat);
   path('M20 -5Q72 -53 84 -82Q111 -99 158 -127Q193 -82 179 -20L167 -4Z',bone);
   for(let j=0;j<5;j++){
     const u=153+7*j;
     path('M'+u+' '+(-140-7*j)+'l-14 31 7 -19Z',bone);
   }
   reel(128,-52,50,side*angle,glow*6);
   star(181,-118,3.5,bone);
   end()
 }else if(i===2){
   rect(-105,-140,220,165,dark);for(let j=-2;j<=2;j++){rect(j*19-7,-123,14,13,j===-2?tomato:wheat,1.8);rect(j*19-7,-123,14,4,bone,1)}
   path('M-92 -100H92L0 -4Z',terra);
   path('M-67 -94H67L0 -17Z',wineInk);
   for(let k=-2;k<=2;k++){let x=k*19;
     rect(x-7,-93,14,k?10:15,k===-2?tomato:wheat,1.2);
     rect(x-7,-94,14,4,bone,1);
   }
   path('M-41 -65H41L0 -1Z',sun);
   path('M0 -65H39L0 -1Z',tomato);
   path('M-41 -65H41L0 -54Z',bone);
   star(0,-52,5,bone);
 }else if(i===5){
   rect(0,-5,120,120,'#65241b');
   rect(5,5,90,90,scarlet,5);rect(9,9,82,82,dark,4);
   path('M14 16H86L77 66H23Z',bone);
   for(let j=-4;j<=4;j++){local(50,63,j*.131);rect(-1.1,-43,2.2,j%2?6:10,j>2?tomato:dark);end()}
   local(50,59,.32+.35*sin(t*14)-1.20*glow);path('M-2 0L0 -40L2 0Z',tomato);end();
   dot(50,60,4,dark);for(let j=0;j<5;j++)rect(24+j*11,75,7,6,wheat);
 }else if(i===6){
   rect(-220,-5,240,115,scarlet);
   for(let k=0;k<7;k++){
     let x=-183+12.5*k;
     path('M'+x+' 8l82 82',dark,8);path('M'+x+' 10l79 79','#211323',4);
     path('M'+(x-5)+' 10l81 81','#ff8d45',1.5)
   }
 }else{
   let x=i===3?-26:127;
   rect(-125,-4,335,108,i===3?'#8d241d':'#cd381e');
   for(let j=0;j<3;j++)path('M'+(x-50+j*14)+' 0l-4 111',dark,3);
   rosette(x,29,26,wheat,scarlet);
   star(x-12,64,5,bone);
 }
}
// Played in two halves. The strings stay with their own wood when released.
function lyre(i,t){
 let second=i>1;
 local(second?hgap*100:-hgap*100-200,0);
 const age=t-(second?2.77:2.518),g=pulse(age,0,.043);
 const base=second?'#f5b636':tomato, highlight=second?bone:'#ff9550',deep=second?'#ad551a':'#821429';
 rect(-10,-210,230,430,base);
 path('M10 0L201 -194V194Z',highlight);
 path('M14 0L189 -168L172 127Z',deep);
 path('M20 0Q71 -12 107 -70Q138 -116 173 -124L168 121Z',second?'#46182a':'#112140');
 path('M0 0C58 -26 56 -50 96 -91C126 -120 144 -165 202 -188L175 -123Q134 -110 110 -65Q81 -10 0 3Z',base);
 for(let k=0;k<11;k++){
   const x=37+12*k,y=-5-(k/10)**1.35*104,low=.745*x;
   let bend=age>0?6*Math.exp(-age*14)*sin(61*age+k*.44):0;
   path('M'+x+' '+y+'Q'+(x+bend)+' 0 '+x+' '+low,k%3===1?sun:bone,k%3===1?2.35:1.68);
   dot(x,y,3,wheat);
 }
 path('M4 0L169 118L199 118V196Z',base);
 path('M4 0L169 114L198 120L201 132L167 125Z',wheat);
 for(let j=0;j<4;j++)oval(83+j*23,73+j*20,7,3.6,deep,.675);
 path('M164 -130L196 -169L189 146L166 125Z',base);
 for(let x of [169,186])rect(x,-137,2,255,bone);
 diamond(178,3,7,42,deep);star(178,3,4+g*2,bone,3);
 for(let y of [-125,124]){
   dot(178,y,19,deep);dot(178,y,15,wheat);
   arc(178,y,8,1.2,6.4,deep,3);dot(180,y,3,deep)
 }
 star(36,0,5+g*6,bone);end()
}
function fanRays(x,y,u,v,n,c1,c2){
 const da=(v-u)/n;
 for(let k=0;k<n;k++){
  const ang=u+k*da;
  const p=q=>[x+cos(q)*275,y+sin(q)*275];
  poly([[x,y],p(ang),p(ang+da*.7)],k%2?c1:c2);
 }
}
function swimming(i,t){
 const tangerine='#ef361c',ocean='#066767',jade='#07a588',pale='#7ae3bb';
 const V=pow=>sin(12.6*t+pow);
 if(i===0){
   rect(-165,-160,170,330,wheat);
   path('M-150 0L2 -150V145Z',bone);
   path('M-146 1L0 142V92L-88 35Z','#f9b54b');
   path('M-145 0L-115 -7L-102 0L-114 8Z',tangerine);
   path('M-107 -45L-2 -137V-76Z',ocean);
   path('M-50 -87Q-24 -58 -39 -38Q-22 1 -39 38Q-11 65 -38 86L-1 135L3 -132Z',sun);
   const eye=-76;
   dot(eye,-2,35,ocean);dot(eye,-2,32,pitchBlack);
   cutCircle(eye,-2,26,jade,1.4);
   star(eye-6,-8,10+2*V(0),bone,1.17);dot(eye+11,4,3.7,bone);
   for(let j=0;j<3;j++)line(-78+j*8,45,-87+j*8,52,tangerine,3.5);
   rect(-33,-112,37,224,pitchBlack);
   for(let j=0;j<12;j++){
     let y=-106+j*17.8,v=pulse(t,3.755+j*.044,.073);
     rect(-30+6*v,y,30,15.6, v>.55?wheat:bone);
   }
   for(let j of [1,2,4,5,6,8,9,11])rect(-19,-110+j*17.8,21,9.5,pitchBlack);
 }else if(i===1){
   rect(-3,-160,159,320,ocean);
   for(let k=0;k<7;k++){
      const x0=k*20.3,lo=143-x0,x=x0+9;
      const shade=[iris,pale,'#48cca1'][k%3];
      poly([[x0,-lo],[x0+19,-lo+20],[x0+19,lo-20],[x0,lo]],jade);
      poly([[x,-lo+8],[x0+19,-lo+20],[x0+19,lo-20],[x,lo-8],[x+2,0]],ocean);
      poly([[x0,-lo],[x,-lo+8],[x+2,0],[x0,lo*.42]],shade);
      poly([[x+2,0],[x0+18,lo-20],[x0,lo]],'#00505c');
      poly([[x0,-lo],[x0+20,-lo+20],[x,10-lo]],bone);
      line(x0,lo-2,x0+20,lo-22,iris,2.5);
      dot(x+1,0,2+1.2*V(-k*.34),bone)
   }
 }else if(i===2||i===3){
   rect(256,-214,230,410,tangerine);
   fanRays(282,0,-pi*.5,pi*.5,16,'#ff7342','#b51b31');
   for(let j of [85,115,123])arc(282,0,j,-1.4,1.4,j==85?wineInk:wheat,j===85?7:3);
   for(let j=0;j<7;j++)dot(282+101*cos((j-3)*.27),101*sin((j-3)*.27),3,bone)
 }else if(i===5){
   rect(60,-180,160,189,ocean);
   fanRays(144,1,-pi,-.18,12,jade,seafoam);
   arc(144,0,68,-pi,0,ocean,9);
   arc(144,0,93,-pi,0,wheat,5);star(141,-77,8,bone)
 }else if(i===4){
   rect(125,-99,169,128,jade);
   for(let k=0;k<3;k++)star(188+22*k,-19-(k===1?10:0),4+3*(k==1),bone);
 }else{
   rect(52,0,240,115,ocean);
   for(let k=0;k<8;k++){
     let x=71+21*k;poly([[x,70],[x+26,5],[x+63,-2]],k%2?jade:pale);
   }
   line(97,58,245,58,wheat,3);
 }
}
function record(angle=0,glint=1){
 const dark='#0b1425',ivory='#ffe9ad',fire='#fa5520', brass='#ffb441';
 dot(0,4,228,'#b1252a');dot(0,0,229,ivory);dot(0,0,224,dark);
 function polar(a,r){return [cos(a)*r,sin(a)*r]}
 function ray(a,b,col){
   const p=new Path2D();p.moveTo(0,0);p.arc(0,0,221,a,b);p.closePath();
   ctx.fillStyle=col;ctx.fill(p)
 }
 local(0,0,.09*sin(angle));
 for(let a of [-2.46,.68]){
   ray(a-.26,a+.13,'#273f52');ray(a+.05,a+.118,'#586877');ray(a+.185,a+.225,'#2d4458')
 }
 for(let j=0;j<22;j++){
   let r=78+6.63*j;
   arc(0,0,r,0,TAU,j%6===3?'#699497':j%2?'#203e53':'#374960',j%6===3?1.95:1.35);
   if(j%3===1) arc(0,0,r,-2.715,-2.40,'#91adac',1.65)
 }
 star(-144,-126,9*glint,milk);star(-155,-105,4*glint,milk);end();
 local(0,0,angle);
 const last=.49, first=-3.78;
 const P=(a,q)=>{
   const u=(a-first)/(last-first);
   const inner=70+17*u*u;
   return polar(a,inner+(11+123*Math.pow(u,1.55))*q)
 }
 function band(a,b,l,h,col){
   let pts=[];
   for(let j=0;j<=90;j++)pts.push(P(mix(a,b,j/90),h));
   for(let j=90;j>=0;j--)pts.push(P(mix(a,b,j/90),l));
   poly(pts,col);
 }
 band(first,last,-.04,1.005,ivory);
 for(let j=0;j<13;j++){
    const a=last-4.58*Math.pow((j+1)/13,1.17), b=last-4.58*Math.pow(j/13,1.17);
    let d=b-a, f=(t,v)=>P(Math.max(first,a+d*t),v);
    const p=new Path2D();
    p.moveTo(...f(0,.97));p.quadraticCurveTo(...f(-.52,.48),...f(.14,.025));
    p.quadraticCurveTo(...f(-.03,.54),...f(.93,.96));
    p.quadraticCurveTo(...f(.51,1.028),...f(0,.97));
    ctx.fillStyle=[red,fire,'#ff7b2a'][j%3];ctx.fill(p);
    if(j<9){
      const q=new Path2D();
      q.moveTo(...f(.085,.95));q.quadraticCurveTo(...f(-.17,.49),...f(.14,.025));
      ctx.strokeStyle='#ffb349';ctx.lineWidth=2.5;ctx.stroke(q);
    }
 }
 band(first,last,.964,1.014,ivory);
 band(first,last,.011,.045,'#ffa143');
 // The flared lip and the swept stripe meet along one arc.
 path('M182 -65Q230 20 204 93Q173 162 103 166Q43 164 12 117Q104 125 157 76Q205 31 182 -65Z',ivory);
 path('M204 0Q232 142 114 155Q67 159 31 126Q171 135 204 0Z',fire);
 path('M198 41Q174 162 39 129Q155 124 198 41Z',claret);
 path('M86 17Q82 80 39 111Q117 116 177 53Q108 72 86 17Z',fire);
 path('M73 64Q61 104 13 117Q91 127 139 95Q80 114 73 64Z',ivory);
 dot(0,0,78,red);dot(0,0,69,fire);dot(0,0,65,red);
 path('M-74 -24C-49 -94 59 -94 66 -9C72 66 -21 79 -32 21C-40 -26 22 -40 26 -2C27 12 14 23 3 18Q16 4 4 -2C-18 -9 -14 28 12 28C62 28 47 -56 -6 -59Q-50 -65 -74 -24Z',ivory);
 dot(0,0,12,brass);dot(0,0,7.5,dark);
 end()
}
function shellDisc(i,t){
 rect(-148,-148,296,296,'#eab760');
 for(let j=0;j<4;j++){
   local(0,0,j*pi*.5);
   path('M-140 -140H-12L-136 -12Z','#8e2934');
   path('M-134 -134H-3L-134 -3Z','#173239');
   for(let k=0;k<5;k++) line(-134+23*k,-134,-57,-52+k*19,'#c28750',1.45);
   star(-115,-115,13,wheat,1.05);dot(-130,-130,2.5,bone);
   end()
 }
 local(0,0,0,.607);
 record(-.42+3.1*(t-5.16),1+.65*pulse(t,5.204,.043)+.82*pulse(t,5.29,.051));end()
}
const faces=[treasures,watch,lyre,swimming,shellDisc,lamp,waterGlass];
// Stamps run later than the motion, with the longest delay on the fish.
// A single cue has separate start times for each block.
const screens=[
 [1.121,.16,[0,.064,.141,.201,.236,.303,.233]],
 [2.268,.177,[0,.022,.046,.069,.083,.078,.06]],
 [3.526,.177,[.016,.092,.226,.173,.201,.227,.13]],
 [4.719,.221,[.017,.038,.138,.179,.216,.097,.157]],
 [5.903,.168,[.101,.13,.03,.173,.056,.021,0]],
 [6.856,.46,[.12,.244,0,.33,.11,.043,0]]
];
function stamp(i,k,t){
 const [x,y,r]=layouts[k][i];ctx.save();ctx.rotate(-r*D);ctx.translate(-100*x,-100*y);
 faces[k](i,t);end()
}
function inkMask(i,u){
 const [cx,cy]=ctrs[i].map(x=>x*100);
 const radius=(i<2?192:i==2||i==6?155:116)*u;
 const pts=[];
 for(let k=0;k<72;k++){
   const th=k/72*TAU,m=radius*(1+(.05*sin(13*th+i)+.018*cos(29*th)));
   pts.push([cx+m*cos(th),cy+m*sin(th)])
 }
 clipPoly(pts)
}
function paintBlock(i,t,plate){
 let face=0,wipe=0;
 for(let [at,d,order] of screens){
   if(t>=at+order[i]+d){face++;continue}
   wipe=smooth(at+order[i],at+order[i]+d,t);break
 }
 ctx.fillStyle='#772834';ctx.fill(plate);stamp(i,face,t);
 if(wipe>0){
   ctx.save();inkMask(i,wipe);stamp(i,face+1,t);end()
 }
 // Uneven ink holdout, blind emboss and shallow cut edge, all in paper space.
 const n=seed(i*81+6);
 const grad=ctx.createLinearGradient(17,3,121,118);
 grad.addColorStop(0,'#ffdfa315');grad.addColorStop(.50,'#fcae6900');grad.addColorStop(1,'#20102719');
 ctx.fillStyle=grad;ctx.fill(plate);
 ctx.lineWidth=7;ctx.strokeStyle=face===6?'#cfffd79c':'#ffe7a554';ctx.stroke(plate);
 for(let j=0;j<86;j++){
   let x=n()*193,y=n()*173;
   let col=j%3?'#fff1c544':'#1205204f';
   if(j%3)oval(x,y,n()*1.18,.48,col,n()*4);
   else line(x,y,x+1+n()*3.3,y-1.6,col,.87)
 }
 // Tiny punched brass registration marks, each permanently fixed on the sheet.
 const [x,y]=pivotMarks[i];
 dot(x,y,5.5,'#251c21');dot(x,y,4.3,'#e99a37');dot(x-.7,y-.7,2.6,bone);
 dot(x+.25,y+.25,1.85,'#1b191a')
}
// Seven things washed ashore. Shapes and silver edges stay visible when the
// inks run into the first clockwork mask. Their images return later in the film.
function treasures(i,t){
 const glint=pulse(t,.235+[1,3,4,2,0,3,2][i]*.477,.125);
 const base=['#122a5e','#042f3e','#ad1e35','#f9b735','#c42123','#184b42','#302332'][i];
 rect(-285,-260,596,528,base);
 if(i===0){
    for(let k=0;k<10;k++)line(-205,-130+k*18,-30,-10+k*6,'#214681',2.2)
    local(-128,-56,.32+.22*sin(t*2));dot(0,0,49,'#f5b538');dot(0,0,46,bone);
    dot(17,-9,40,base);star(17,-5,14+5*glint,wheat,1.5);
    for(let k=0;k<3;k++)star(-42+k*6,-41-k*12,2.5,bone);end();
    star(-178,-129,4.3,bone);star(-64,-25,5.5,wheat);
 }else if(i===1){
    for(let k=0;k<26;k++){
      let r=14+5*k;
      arc(131,-56,r,0,TAU,k%5?'#3f8391':'#e9b269',k%5?1.35:2.8);
      arc(131,-56,r,-2.2+.3*t,-1.85+.3*t,'#abe2c9',1.65)
    }
    dot(131,-56,29,tomato);dot(131,-56,13,wheat);dot(131,-56,7,pitchBlack);
    star(178,-85,6+5*glint,bone);
 }else if(i===2){
    for(let j=-5;j<=5;j++){
      let v=j*.18;local(0,16,v);path('M0 0L-10 -120H9Z',j%2?'#dc2c14':'#ff6b3a');end()
    }
    arc(0,16,86,pi,2*pi,sun,4);
    arc(0,16,91,pi,2*pi,wheat,2);
    path('M-81 -103L-29 -123H45L102 -98Z',bone);
    diamond(0,-60,18,37,bone);star(0,-60,9,tomato);
 }else if(i===3){
    for(let y=-24;y<160;y+=14){
      rect(-117,y,151,13,bone);rect(-55,y-3,98,6,'#281a20')
    }
 }else if(i===4){
    rosette(134,40,38,wheat,'#e93915',8);star(119,79,4,bone)
 }else if(i===5){
    for(let k=0;k<10;k++)path('M-25 '+(k*17)+'q24 -34 48 0t48 0t48 0',k%2?iris:surf,6.2);
    star(49,65,18+5*glint,bone)
 }else{
    for(let k=0;k<11;k++){
      const x=-171+10.5*k;
      line(x,9,x+71,93,k%2?ochre:wheat,2.3);
      if(k%2)dot(x+8,18,4,wheat)
    }
    star(-106,43,12+glint*4,bone)
 }
}
