// Per-frame 3D poses from poses.cpp drive seven independently illustrated plates.
function project([p,u,v,w],x=0,y=0,z=0) {
    const [X,Y,Z]=p.map((q,i)=>q+u[i]*x+v[i]*y+w[i]*z),k=1.5*1320/(1320-Z);
    return [360+X*k,480+Y*k];
}
// Fit local drawing coordinates to projected positions. The fit is exact for
// triangles. Four-corner pieces use both diagonals to distribute perspective.
function onPlane(matrix,pts){
    let a=0,b=0,c=0,d=0,e=0,f=0,i=0,j=0,k=0;
    for(const [u,v] of pts){
        let [x,y]=project(matrix,u,v);
        a+=x*u;b+=y*u;c+=x*v;d+=y*v;e+=x;f+=y;i+=u*u;j+=u*v;k+=v*v;
    }
    let z=i*k-j*j;
    ctx.save();ctx.transform((a*k-c*j)/z,(b*k-d*j)/z,(c*i-a*j)/z,(d*i-b*j)/z,e/pts.length,f/pts.length);
}
const plane=[[-64,-64],[64,-64],[64,64],[-64,64]];
function drawFlanks(M,points,color,width=5){
    let P=points.map(a=>project(M,...a)),Q=points.map(a=>project(M,a[0],a[1],-width));
    poly(Q,color);
    for(let i=0;i<points.length;i++){
        let n=(i+1)%points.length;
        poly([P[i],P[n],Q[n],Q[i]],color);
    }
}
function starDisk(x,y,r,c,alpha){
    local(x,y,alpha);dot(0,0,r,c);
    for(let k=0;k<12;k++){ctx.rotate(TAU/12);poly([[-.08*r,-r*1.16],[0,-r*1.45],[.09*r,-1.16*r]],c)}
    end();
}
function spool(x,y,r,t,gain=0){
    local(x,y,0,r/36);
    dot(0,0,36,navy);dot(0,0,32,claret);dot(0,0,29.6,red);
    arc(0,0,26.3,.91,3.52,'#ff7960',1.3);
    arc(0,0,23,-.8,.79,wine,1.8);
    dot(0,0,19.4,'#ffc250');dot(0,0,17.3,cream);dot(0,0,7.3,navy);
    ctx.rotate(t);
    for(let j=0;j<6;j++){
      ctx.rotate(TAU/6);rect(-2.2,-19,4.4,7.2,navy,1);
    }
    dot(0,-27,1.8,milk);star(0,0,3.4+gain*3,milk,1.05);end();
}
function moon(x,y,r,angle=0){
    local(x,y,angle,r/20);
    path('M12 -16C-17 -26 -33 10 -7 19C4 23 15 17 19 6C1 15 -12 -8 12 -16Z',cream);
    end();
}
function waveBand(x,y,w,h,t,c,width=1.8) {
    ctx.beginPath();
    for(let i=0;i<=60;i++){let u=i/60;ctx.lineTo(x+u*w,y+h*sin(u*w*.128-t))}
    ctx.lineWidth=width;ctx.strokeStyle=c;ctx.stroke();
}
function opening(n,p,t){
  // The reel, beacon, waves, sky, pleats and pennants are clues to later plates.
  poly(p,[cream,'#149995',marigold,red,'#ed8544','#102c40','#7bcdb4'][n]);
  ctx.save();clipPoly(p);
  if(n===0){
    path('M-110 -7L-60 -25L-35 -15L14 -24L83 0L0 76Z','#f8b547');
    starDisk(-9,3,22,red,t*.33);
    path('M-74 32 Q-26 -6 6 13 L91 -2 43 83 -40 85Z','#d85532');
    path('M-78 28L-20 17L8 32L73 16L-8 95Z',wine);star(42,-16,5,claret);
  }else if(n===1){
    path('M-75 7Q-9 -52 68 -79L56 -16L-64 60Z','#176f77');
    for(let j=0;j<6;j++)waveBand(-84,-17+j*14,142,6,1.7*t-j*.91,j===3?cream:'#7bdabe',j===3?3.1:1.85);
    moon(10,-48,17,-.41);star(19,-55,4,cream);star(-27,-2,5,milk);
  }else if(n===2){
    path('M-41 34L-18 -18L11 7L27 -8L83 36Z','#dc631f');
    path('M-44 27L-17 12L-4 20L17 9L79 37L-43 46Z',cream);
    star(-16,-14,7,red);dot(-24,-28,2.1,red);
  }else if(n===3){
    path('M0 -37L-21 20L-55 20Z',claret);path('M0 -37L26 20L56 20Z','#ff6b42');
    star(0,1,6,milk);path('M-42 13Q0 5 42 13',cream,1.55);
  }else if(n===4){
    path('M-21 -55L-8 -55L-8 50L-21 51Z',cream);
    for(let j=-2;j<=2;j++)rect(-10,j*11-2,8+(2-Math.abs(j))*9,5,claret,1.5);
  }else if(n===5){
    poly([[-51,0],[0,-51],[51,0],[0,51]],petrol);spool(0,0,36,-.75*t-4.3*smooth(1.77,2.27,t));
  }else{
    path('M-77 -27L70 -27L91 24L20 8L-74 17Z','#15857c');
    for(let j=-1;j<=1;j++){star(j*32,-3,8+j*1.31,cream,1.41);dot(j*32+13,8,2,marigold)}
    path('M-28 18L-7 13L30 19L69 14',petrol,1.46);
  }
  end();
  if(n===5){
    let len=1-smooth(1.99,2.37,t);
    if(len>.01){
      ribbon(u=>[-20+8*sin(7*u+t*3.7),23+74*u],len,4.7,5.7,t*2.7);
    }
  }
}
function ribbon(get,len,r,twist,phase){
  let last;
  for(let j=0;j<=38;j++){
    let u=j/38*len,[x,y]=get(u),a=twist*u+phase,w=r*cos(a);
    let now=[[x-w,y],[x+w,y]];
    if(j)poly([last[0],last[1],[x+w,y+.37],[x-w,y+.37]],w<0?claret:red);
    last=now
  }
}
function deck(n,p,t){
    const dyes=[cream,'#efad55','#e89442','#ffc264',marigold,cream,'#ffd077'];
    poly(p,dyes[n]);ctx.save();clipPoly(p);
    ctx.translate(-centers[n][0],-centers[n][1]);
    path('M-110 31L110 18L110 40L-110 58Z','#c75c2b');
    path('M-96 87Q-55 52 -9 64L109 51L121 113H-114Z','#127772');
    path('M-106 93Q-47 70 7 88L139 64L106 88L-20 104L-133 111Z','#064950');
    dot(56,64,18,red);path('M28 77Q51 66 78 71L112 58L114 115L-105 118L-112 100Z','#075862');
    for(let j=0;j<3;j++)waveBand(-107,80+j*10,235,3.1,t*3+j*1.6,seafoam,1.2);
    if(n===5)spool(-55,0,36,-t*3);
    end()
}
function deckBehind(root,amount){
  if(amount<=.01)return;
  onPlane(root,plane);ctx.scale(amount,amount);
  rect(-113,-107,228,227,navy,12);rect(-111,-112,222,226,'#b43e23',8);
  for(let j=0;j<5;j++){
    let x=-94+37*j;
    rect(x,-123-(j===0?5:0),29,j?15:20,navy,3);
    rect(x,-123-(j===0?5:0),27,j?13:19,j?ochre:red,3);
    rect(x,-124-(j===0?5:0),26,4,j?cream:pink,2);
  }
  rect(108,-72,12,35,red,3);rect(110,-26,11,26,'#ffcb61',4);
  end()
}
function deckFront(root,amount,t,hit){
  if(amount<.015)return;
  onPlane(root,plane);ctx.scale(amount,amount);
  rect(-99,-43,198,91,'#9a3722',12);rect(-98,-44,196,85,navy,11);
  rect(-93,-39,186,76,petrol,10);
  path('M-48 -32H57M-47 29H54',cream,1.62);
  spool(-54,0,36,-t*10-4.3*smooth(2.44,2.82,t),hit);spool(54,0,36,-t*12,hit);
  rect(-18,-14,36,27,navy,4);for(let j=-3;j<=3;j++)rect(j*4-1,-9,1.4,j%3?5:8,cream);
  rect(11-17*hit,-6,2.3,14,red,.7);
  rect(-84,-86,171,27,'#fcd481',5);rect(18,-84,66,23,navy,4);
  for(let k=0;k<13;k++)path('M'+(-76+6.3*k)+' -80 l4.1 14',petrol,2.8);
  for(let k=0;k<2;k++)poly([[26+15*k,-72],[39+15*k,-80],[39+15*k,-64]],cream);
  dot(70,-72,4.7,red);dot(69,-73,2.1,milk);
  for(let i of [-1,1])for(let j of [-1,1]){dot(i*98,j*97,3.8,navy);path('M'+(i*98-1.6)+' '+(j*97+1.6)+' l3 -3',cream,1.15)}
  for(let j=0;j<3;j++)star(-70+j*16,71+sin(1.8*j)*3,j==0?6:3.9,cream);
  end()
}
function arrows(n,p,t){
  const right=n<2,flash=pulse(t,right?3.245:3.134,.061);
  const cols=right?['#f68d32','#ffc84e']:['','','#d82816','#ef2613','#b51b23','#f44724','#dc341e'];
  poly(p,inkColor(cols[n],milk,flash*.71));ctx.save();clipPoly(p);
  ctx.translate(-centers[n][0],-centers[n][1]);
  ctx.rotate(right?pi*.75:-pi*.25);
  // Both chevrons run from -155 at the leading tip to 0 at the trailing edge.
  path('M-131 0L-11 -120V120Z',right?'#ffedb3':'#fc9447');
  path('M-118 0L-20 -98V98Z',right?'#f85d1b':'#b61421');
  star(-56,0,19+10*flash,cream,1.55);
  let offset=-65+(t-(right?3.245:3.134))*1750;
  path('M'+(offset-19)+' -185l-87 370h40l82 -370Z','#fff7c557');
  end();
}
function kite(n,p,t){
  poly(p,['#f3b949','#fbcc66','#ffe4a1','#fa8b4d','#f6a54d','#ffdf89','#ee9045'][n]);
  ctx.save();clipPoly(p);ctx.translate(-centers[n][0],-centers[n][1]);ctx.rotate(-pi*.25);
  // The star in the lighthouse lens opens out over the seven plates.
  diamond(0,0,138,138,'#d33921');diamond(0,0,132,132,'#fff1b8');diamond(0,0,121,121,'#16887d');
  diamond(0,0,95,112,'#064f61');diamond(0,0,74,97,'#112944');
  for(let i of [-1,1])for(let j of [-1,1])star(i*38,j*33,4.4,cream);
  star(0,0,85,marigold,1.31);star(0,0,47,'#ff7241',1.42);
  dot(0,0,24,red);moon(1,0,15,-.54);star(8,-6,4,cream);
  end()
}
function kiteTail(root,t){
  const len=smooth(4.64,4.87,t),tight=smooth(5.002,5.245,t),wind=1-tight;
  if(len<.01)return;
  const get=u=>project(root,(45*sin(6.7*u-3*t+14)*sin(u*pi*.73)+15*u)*wind,149-87*tight+(118+25*tight)*u,5+32*u*wind*cos(8*u-t));
  const [x0,y0]=get(0),[x1,y1]=get(len);
  if(tight>.01){
    layer(tight);path('M'+x0+' '+y0+'L'+x1+' '+y1,cream,10);
    local(x1,y1,.145,tight);path('M0 -35V-1C1 52 -60 49 -60 2','#e2a54f',18);end();end();
  }
  if(wind>.01){
    ribbon(get,len,11*wind,5.7*wind,1.5*t);
    for(let i=0;i<2;i++){
      let u=.30+.38*i;if(u>len)continue;
      const [x,y]=get(u);local(x,y,.38*sin(i+t*7),wind);
      for(let j of [-1,1])poly([[0,0],[20*j,-11],[21*j,11]],j===1?red:pink);
      end();
    }
  }
}
