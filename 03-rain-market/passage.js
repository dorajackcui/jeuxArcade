// The night screening. Base drawing coordinates are in the print's logical pixels.
(() => {
  'use strict';
  if(!window.underground)return;
  const {sin,cos,PI}=Math;
  const {use,at,p,o,rect,line,eyes,B,W,tau}=Ink;
  const canvas=document.getElementById('ink'),c=canvas.getContext('2d');
  const layer=Motion.layers(c);
  const clip=t=>Math.min(1,Math.max(0,t));
  const step=(t,a=0,b=1)=>{const u=clip((t-a)/(b-a));return u*u*(3-2*u)};
  const caption=[
    ['底片人','拉开条纹帘，等快门响一声。','他的证件照拍得很好，只有本人是反色的。'],
    ['棉花蟹','有一只布偶会横着走。试试把玻璃箱里的爪子放下去。','爪子抓走了蟹，蟹也抓住了爪子。'],
    ['面条君','拉面铺里有一锅汤，已经煮了三个钟头。','他总算把刘海从汤里捞出来了。'],
    ['拖鞋犬','那两条会动的楼梯，今天好像停了。','它等了很久，另一只鞋也没有上来。'],
    ['小夜车','黑洞洞的拱门里，有几盏小灯还亮着。','它走过长长的台阶，才想起自己有轮子。']
  ];
  const places=[];
  const place=(id,label,x,y,w,h,ms=1500,ax=0)=>places.push({id,label,x,y,w,h,ms,ax});
  place('booth','快照亭的条纹帘',127,787,105,174,1150,72);
  place('claw','抓娃娃机',1234,772,205,249,2360,105);
  place('soup','拉面锅',324,382,89,94,1640);
  place('steps','双向扶梯',493,892,240,140,2110);
  place('arch','通道入口',1224,275,208,234,2350);
  place('film','胶片灯箱',367,237,252,86,1430);
  place('siesta','睡在管子上的猫',761,97,301,151,3030);
  place('phone','公用电话',229,780,71,99,1800);
  place('lockers','寄存柜',95,439,188,146,1730);
  place('umbrella','长柄伞',112,565,64,107,1370);
  place('doll','达摩玩偶',140,340,64,63);
  place('lantern','门口的灯笼',229,374,59,71,1750);
  place('noodlebar','吃面的长嘴鸟',450,378,98,106,1630);
  place('eats','橱窗里的小菜',234,464,109,79);
  place('ticket','售票员',697,353,87,98);
  place('bunny','买票的长耳朵',618,376,64,151);
  place('door','放映厅的帷幕',868,410,115,175,1990);
  place('sign','电影海报架',905,485,61,97);
  place('fan','通风扇',1102,195,79,89,2060);
  place('clock','站钟',1010,521,102,104,2150);
  place('bench','长椅',836,758,179,93,1650);
  place('vending','售货机',1465,260,227,152,1700);
  place('clean','拖把和水桶',1220,524,143,124,1630);
  place('cap','礼帽',881,620,90,100);
  place('token','扭蛋机',1434,915,209,131,1820);
  place('plane','玩具飞机',1434,602,94,63,1900);
  place('game','游戏机',1449,725,140,111,2000);
  place('grate','圆形地漏',574,498,90,51,1800);
  place('bag','带箱子的旅客',437,566,71,94);
  place('bucket','废纸箱',681,910,99,89,1610);
  place('reflection','地砖上的灯影',636,608,115,88,1300);
  place('reel','售票处的胶片盘',784,379,56,64);
  // Start, duration and return time. Each track keeps its own rhythm.
  const tracks=Motion.timeline(places,{
    siesta:[.25,3.55,10.8],bunny:[3.48,1.23,8.74],doll:[7.8,1.5,17.9],
    soup:[.8,2.5,5.66],arch:[6.4,2.4,12.6],booth:[5,1.85,13.1],
    reflection:[2.55,1.65,7.23],claw:[4.72,1.44,9.4],game:[1.64,2.2,6.7],
    reel:[6.12,2.76,11.2],noodlebar:[4.5,1.73,8.4],cap:[9.22,1.6,19],
    film:[.3,3.97,7.4]
  });
  const stops=[[129,811],[1281,886],[336,318],[615,723],[1179,412]];
  const windows=[[267,299],[318,269],[369,239],[420,209],[468,181]];
  const voices={booth:[260,196,820],claw:[392,494,587,784],soup:[224,294,330,440],
    steps:[146,196,246,293],arch:[330,494,440,329],film:[740,659,554,440],phone:[988,880,988,880],
    clock:[587,440,494,370],game:[262,523,392,784],ticket:[1560,720],siesta:[330,247,220]};
  function pick(x,y,result){
    if(!result&&x>230&&x<505&&Math.abs(y-239+.577*(x-369))<53)return {i:5};
    if(!result&&x>232&&x<681&&y>771-(x-576)*.59&&y<846-(x-658)*.59)return {i:3};
    if(!result&&x>1140&&x<1338&&y>645&&y<921)return {i:1};
    if(!result&&x>1145&&x<1338&&y>177&&y<425-(x-1145)*.45)return {i:4};
    if(!result&&x>1330&&x<1563&&y>823+(x-1330)*.445)return {i:24};
    return result
  }
  // Sprites, portraits and film frames share a set of front-facing drawings.
  function actor(i,x,y,s=1,a=0,blink=false,t=0){
    at(x,y,s,a,()=>{
      if(i===0){
        p('M-11 11L-14 26Q-22 30 -5 29L-3 13M3 12L6 28L17 28L12 24L11 12',B,1.8,W);
        p('M-16 -5L-24 15L21 17L11 -8Z',B,2,W);
        p('M-20 -3Q-25 -28 -4 -27Q17 -29 19 -14Q25 -1 14 4Q-15 10 -20 -3Z',B,2.4,W);
        p('M-18 -17Q-2 -18 1 -24L9 -18L16 -17M-7 8L-10 13M7 8L10 12',null,1.4,W);
        eyes(-6,-9,14,blink,W);line(-1,-2,3,-2,1.35,W);
        p('M-22 -14Q-17 -34 5 -28Q21 -26 21 -9M-25 15L-11 17M9 17L20 18',null,1.5,B);
        for(let j=0;j<3;j++)o(-15+15*j,14,1.15,1.1,W);
      }
      if(i===1){
        for(const side of [-1,1])at(0,0,1,0,()=>{
          // mirror symmetric pincers by following a pair of signed control points
          for(let j=0;j<3;j++){
            line(13*side,j*6-1,(25+j*1.5)*side,6*j+6,2.6);line((25+j*1.5)*side,6*j+6,(25+j)*side,6*j+10,2)
          }
          at(22*side,-9,1,side*(.4+.17*sin(4*t)),()=>p('M0 13Q-15 -2 -6 -13L0 -5L5 -15Q12 -6 5 5Z',W,2));
        });
        p('M-20 4Q-20 -12 1 -9Q22 -10 20 9Q20 24 -1 22Q-22 25 -20 4Z',W,2.1);
        for(const u of [-8,8]){o(u,-10,6,7,W,1.8);o(u+1,-11,2,blink?.5:2.3)}
        p('M-6 6Q0 12 6 5M-12 13l3 1m3 2h3m4 0h4m4-1l3-1',null,1.4);
        rect(-3,-18,6,6,W,2);
      }
      if(i===2){
        p('M-12 10L-11 23L-18 26H-5L-3 15M4 15L7 27H19L13 23L12 10',B);
        p('M-19 -4Q-17 -24 1 -19Q20 -19 21 2Q22 19 0 18Q-18 19 -19 -4Z',W,2);
        for(let j=-2;j<=2;j++){
          at(j*8,-11,1,-.15*j,()=>p('M-5 -4Q-7 7 -5 11Q-7 16 -4 21Q-1 24 0 16Q-3 11 2 3L5 -4Z',W,1.4))
        }
        p('M-20 -12Q-14 -25 -6 -25V-29H6V-25Q17 -24 22 -12Z',W,2);
        line(-19,-15,20,-15,1.8);o(-2,-21,2.2);
        o(1,4,13,10,W);eyes(-5,3,12,blink);o(1,10,2,1.3)
      }
      if(i===3){
        p('M-16 -3Q-18 -22 -2 -23Q14 -24 17 -9C21 7 6 10 -12 8Z',W,2.1);
        p('M-9 -19Q-20 -25 -24 -11Q-29 8 -18 4Q-15 3 -9 -19ZM10 -20Q24 -20 22 -2Q17 4 12 -7Z',B,1.4);
        eyes(-4,-10,11,blink);o(3,-5,3.2,1.8);
        p('M-26 6Q-16 2 1 7L8 0Q30 -3 31 11Q34 23 13 23L-13 23Q-24 24 -26 6Z',W,2.1);
        p('M-23 16Q9 23 30 15M-7 8L-3 15M8 1L13 14M-12 11L-10 14',null,1.5)
      }
      if(i===4){
        const h=sin(t*7)*4;
        line(-10,15,-11+h,26,3.3);line(-11+h,26,-18+h,26,3.7);line(11,13,9-h,26,3.3);line(9-h,26,2-h,26,3.7);
        p('M-8 -19L-13 -24L-2 -30L13 -27L6 -21M-16 -31H18');
        rect(-22,-21,44,40,W,9,2.3);rect(-14,-18,25,4,B,1);
        rect(-19,-10,37,15,W,4);eyes(-10,-3,17,blink);
        line(-20,9,21,9,2.3);for(const u of [-13,13])o(u,13,2.4);
        line(-15,19,14,19,3.5)
      }
    })
  }
  function radial(x,y,r,f,n=7){
    for(let j=0;j<n;j++) {
      const q=tau*j/n+f,u=cos(q),v=sin(q);
      line(x+r*u,y+r*v,x+r*1.35*u,y+r*1.35*v,4,W);
      line(x+r*u,y+r*v,x+r*1.35*u,y+r*1.35*v,1.35,B)
    }
  }
  const curtain='M91 736L169 696L169 826L92 861Z';
  function photo(t,yes,blink,sec,idle=false){
    if(t<=0)return;
    const gap=idle?.18*sin(PI*t)**2:step(t,0,.82);
    // The fabric and the rail have different slopes. Compress along the rail
    // with the left seam fixed and keep the actual stripe widths and hem.
    layer.mask(curtain,()=>{
      layer.fill(curtain,B);
      if(!idle){
        for(let j=0;j<6;j++)line(101+j*11,701,101+j*11,864,.6,'#393939');
        const flash=yes?step(t,.67,.74)*(1-step(t,.74,.96)):0;
        if(flash){c.save();c.globalAlpha=flash*.72;layer.fill(curtain,W);c.restore()}
        if(yes)actor(0,129,811,.93,.06,blink,sec);
      }else if(gap>.1){
        o(163,773,1.45,2.2,W);o(167,771,1.45,2.2,W);
      }
      const f=1-.86*gap;
      c.save();c.translate(91,737);c.transform(f,.493*(1-f),0,1,0,0);
      c.translate(-91,-737);layer.front(curtain);c.restore();
      if(gap>.04)line(91+78*f,736-39*f,91+78*f,860-35*f,1.1);
    });
    if(yes&&!idle&&t>.67)at(72,763,step(t,.67,1),.1,()=>{
      rect(-14,-4,28,84,W,1,1.4);
      for(let k=0;k<3;k++){rect(-11,24*k,22,23,B,0,0);actor(0,0,13+24*k,.37,.2*k-.2,k===1)}
    });
  }
  const grapple={
    hub:'M1181.5 740L1185 736L1196 736L1200 740L1199 747L1192 750L1192 763L1188 763L1188 750L1181.5 747Z',
    left:'M1183 742Q1162 745 1175 765L1179 767Q1167 748 1184 746Z',
    right:'M1198 742Q1218 745 1205 765L1202 767Q1212 748 1197 746Z'
  };
  function crane(t,yes,blink,sec,idle=false){
    if(!t||!yes)return;
    if(t>=1){actor(1,1281,886,.86,0,blink,sec);return}
    const lower=step(t,0,.22),back=step(t,.27,.48),right=step(t,.46,.68),reset=step(t,.74,1);
    const dx=idle?5*sin(t*tau)*sin(t*PI):85*right*(1-reset);
    const dy=idle?3*sin(PI*t)**2:33*lower-55*back+22*reset;
    const fall=step(t,.67,.94),grip=idle?.24*sin(PI*t)**2:step(t,.19,.35)*(1-step(t,.63,.73));
    // Clean glass, then the cable and carriage, the catch, then both pincers.
    // All three moving pieces are cut from the same printed grapple.
    layer.mask('M1168 700L1210 709L1213 768L1201 768L1196 763L1185 764L1173 767L1167 765Z',()=>{
      rect(1166,696,50,76,W,0,0);
      for(let k=0;k<106;k++){
        const u=1165+k*31%51,v=699+k*19%70;
        if(u+v>1930||u<1177)o(u,v,.38);
      }
      p('M1161 764Q1174 754 1188 766Q1196 775 1204 767Q1208 759 1216 766V774H1161Z',W,.65);
    });
    const x=1190+dx,y=743+dy,mount=Math.min(703+dx*.078,706-(x-1230)*.6);
    c.save();c.translate(dx,mount-703);layer.front('M1180 703L1200 707L1200 715L1197 719H1183L1180 715Z');c.restore();
    line(x,mount+11,x,y,5.5);line(x-.35,mount+11,x-.35,y,1.6,W);
    for(let j=mount+15;j<y-5;j+=3.5)line(x-2.7,j,x+2.7,j+1.3,.8);
    layer.hinge(1190,743,0,()=>layer.front(grapple.hub),dx,dy);
    if(!idle&&t>.18){
      const r=step(t,.18,.31);
      const cy=762+33*lower-55*back;
      // Once released, the crab falls independently of the returning cable.
      actor(1,1190+85*right+6*fall,cy+(886-cy)*fall-12*sin(fall*PI),r*(.47+.16*back+.23*fall),-sin(PI*right)*.2+fall*tau,blink,sec);
    }
    layer.hinge(1182,744,-.34*grip,()=>layer.front(grapple.left),dx,dy);
    layer.hinge(1198,744,.34*grip,()=>layer.front(grapple.right),dx,dy);
  }
  function noodles(t,yes,blink,sec){
    if(!yes||!t)return;
    const r=step(t,0,.94),u=336-10*(1-r)+14*sin(PI*r),v=376-r*58-22*sin(PI*r);
    for(let j=0;j<6;j++){
      const dx=j*3-7;
      c.beginPath();c.moveTo(u+dx,v+8);
      c.bezierCurveTo(u+dx-18,v+31,331+dx+9,358,318+dx,375);
      c.lineWidth=3.6;c.strokeStyle=B;c.stroke();c.lineWidth=2.2;c.strokeStyle=W;c.stroke();
    }
    actor(2,u,v,.91*r,.08*sin(sec*2),blink,sec);
  }
  const tread=layer.belt('M251 977L554 790L583 807L320 962Q297 975 292 992H278Z',389,892,54,-.611,27,.54);
  function escalator(t,yes,blink,sec){
    if(!yes||!t)return;
    const r=step(t,.02,.82),jump=step(t,.78,1);
    const u=291+266*r+58*jump,v=946-156*r-67*jump-28*sin(PI*jump);
    if(t<.82)tread(266*r);
    o(u,v+22+28*sin(PI*jump),22*step(t,0,.13),4,B);
    actor(3,u,v,.92*step(t,0,.13),-.15*(1-jump)+.23*sin(PI*jump),blink,sec);
  }
  const bulbs=[[1296,229],[1229,252],[1167,290]];
  function tunnel(t,yes,blink,sec){
    if(!t||!yes)return;
    for(let j=0;j<3;j++){
      const [u,v]=bulbs[j],f=step(t,.1*j,.16+.1*j)*(1-step(t,.76,1));
      if(f)at(u,v,1,-.42,()=>{
        rect(-8.6,-2.7,17.2,5.4,W,1,0);
        for(let k=0;k<6;k++){
          const a=k*PI/3+.36;
          line(14*cos(a),9*sin(a),(14+6*f)*cos(a),(9+7*f)*sin(a),1.75*f,W);
        }
      });
    }
    const walk=step(t,.22,.96),bounce=Math.abs(sin(walk*PI*10));
    const u=1285-106*walk,v=284+128*walk-10*bounce;
    if(t<.31){
      for(const side of [-1,1])o(u+side*8,v+5,3.3,3.2,W)
    }else actor(4,u,v,.94,.13*sin(walk*PI*10),blink,walk*14);
    if(walk>.01&&walk<.99)for(let j=0;j<3;j++)o(u+27+11*j,v-32-6*j,2+j,2+j,W,1);
  }
  const show=[photo,crane,noodles,escalator,tunnel];
  function cell(i,active,sec){
    const [x,y]=windows[i];
    c.save();c.translate(x,y);c.transform(1,-1/Math.sqrt(3),0,1,0,0);
    c.beginPath();c.roundRect(-22,-26,i===4?42:44,52,3);c.clip();
    rect(-23,-27,46,55,W,2,0);
    for(let j=-20;j<21;j+=5)line(j,20,j+4,17,.85);
    c.transform(1,1/Math.sqrt(3),0,1,0,0);
    actor(i,0,-2-Math.abs(sin(active*PI))*4,.57,.15*sin(active*tau),(sec+i*2.6)%4<.13,sec);c.restore();
  }
  function flight(i,t,sec){
    const [a,b]=stops[i],[x,y]=windows[i],q=step(t),h=sin(q*PI);
    const u=a+(x-a)*q,v=b+(y-b)*q-h*Math.min(134,b*.4);
    for(let j=1;j<4;j++){
      const d=clip(q-j*.038);
      if(d&&q<.95)at(a+(x-a)*d,b+(y-b)*d-sin(d*PI)*Math.min(134,b*.4),1,q*PI,()=>rect(-3,-2,6,4,W,1,1))
    }
    actor(i,u,v,.9-.34*q+.29*h,.29*sin(t*tau),false,sec)
  }
  function ring(x,y,r,t){
    if(t<0||t>1)return;
    o(x,y,r*t,.44*r*t,null,3*(1-t)+.3,W);o(x,y,r*t,.44*r*t,null,1.5*(1-t)+.25);
  }
  function drop(x,y,scale=1){at(x,y,scale,0,()=>p('M0 -7Q7 4 0 4Q-6 4 0 -7Z',W,1.2))}
  function nap(x,y,t){
    for(let j=0;j<3;j++){
      const u=t*1.5-j*.22;if(u<0||u>=1)continue;
      at(x-50*u,y-44*u,1.1*sin(u*PI),sin(u*tau)*.18,()=>{
        p('M-6 -6H6L-6 6H6',null,4,W);p('M-6 -6H6L-6 6H6',null,2.2);
      })
    }
  }
  function beam(x,y,w,h,t){
    c.save();c.globalAlpha=Math.min(.72,t);
    c.beginPath();c.moveTo(x-6,y);c.lineTo(x+6,y);c.lineTo(x+w,y+h);c.lineTo(x-w,y+h);c.fillStyle=W;c.fill();
    o(x,y+h,w,w*.36,W);c.restore()
  }
  // Eyelid paths follow the actual sleeping expression on the plate.
  // The old stroke is fully knocked out before the upper lid lifts.
  const lids=[
    {line:'M656.6 107Q662 111.8 670 112.4Q676 113 680.5 117.7',x:668.6,y:112.4,w:11.9,a:.397},
    {line:'M696.1 114Q696 112.3 700.5 110Q706 107 713 102.6',x:704.3,y:108.6,w:10.1,a:-.587}
  ];
  function eyelid(i,open,look){
    if(open<.012)return;
    const d=lids[i],w=d.w,h=open*7.5;
    p(d.line,null,4.6,W);
    at(d.x,d.y,1,d.a,()=>{
      const eye=new Path2D();
      eye.moveTo(-w,0);
      eye.bezierCurveTo(-w*.67,1-1.6*h,w*.45,-1.44*h,w,0);
      eye.bezierCurveTo(w*.49,1+h*.91,-w*.37,1.05+h*.86,-w,0);
      c.fillStyle=W;c.fill(eye);
      layer.mask(eye,()=>{
        at(3.6*look,.25,1,-d.a,()=>{
          o(0,0,3.2,6.65);
          o(-.95,-2.25,1.06,1.21,W);
        });
      });
      c.lineWidth=1.06;c.strokeStyle=B;c.stroke(eye);
      c.beginPath();c.moveTo(-w,0);c.bezierCurveTo(-w*.67,1-1.6*h,w*.45,-1.44*h,w,0);
      c.lineWidth=1.6;c.stroke();
    });
  }
  function cat(t,idle,lead=0){
    const up=(a,b,c,d)=>step(t,a,b)*(1-step(t,c,d));
    if(idle){
      // Only the near eye checks on the theatre. The other stays asleep.
      eyelid(0,.57*up(.14,.26,.49,.59),1-2*step(t,.31,.41));
      if(t>.54)nap(644,104,(t-.54)/.46);
    }else{
      const look=-.81+1.69*step(t,.29,.36)-1.06*step(t,.58,.69);
      const blink=1-up(.452,.484,.5,.544);
      const from=.57*step(lead,.14,.26)*(1-step(lead,.49,.59));
      const left=(from+(1-from)*step(t,0,.13))*(1-step(t,.74,.86));
      const glance=lead?(1-2*step(lead,.31,.41)):look;
      eyelid(0,left*blink,glance+(look-glance)*step(t,0,.13));
      eyelid(1,up(.066,.23,.65,.8)*blink,look);
      if(t>.72)nap(644,104,(t-.72)/.28);
    }
  }
  function ticketClock(sec,t,still){
    if(!t&&still)return;
    // The numerals, bevel and centre pin never move. Only the printed hands
    // need clearing. Draw the second hand behind the two heavier hands.
    const x=1010.3,y=522.8,k=step(t);
    p('M994 507L1010 523L1030 509',null,5.7,W);
    o(1010.4,522.5,4.8,4.4,W);
    const hand=(dx,dy,angle,weight)=>{
      const u=dx/.833, v=dy-.23*u;
      const a=u*cos(angle)-v*sin(angle),b=v*cos(angle)+u*sin(angle);
      line(x,y,x+.833*a,y+b+.23*a,weight);
    };
    const seconds=Math.floor(sec)+step(sec%1,.86,1);
    hand(0,-29,tau*((seconds+21)/60+7*k),.93);
    hand(-16.3,-15.5,tau*k,1.86);
    hand(19.3,-12.6,3*tau*k,1.92);
    o(x,y,2.75,3);o(x-.2,y-.4,1,1,W);
  }
  function marquee(t,idle){
    const bulbs=[[580.5,152],[598,162],[617,173],[634.5,183],[652,193],[670,203.5],
      [687,213.5],[705,224],[723,234],[742,245],[762,257],[783,269],[803,280],
      [823,292],[843,303],[862,314.5],[883,326],[901,336.5],[920,332.5],[940,321],
      [961,309],[982,297],[1003,285]];
    for(let i=0;i<bulbs.length;i++){
      const [x,y]=bulbs[i],v=(bulbs.length+5)*t-i;
      const h=step(v,0,1)*(1-step(v,2,4));
      if(h>0){
        // Chase the dim interval along the existing row of bulbs.
        o(x,y,(idle?4.45:4.9)*h,(idle?4.45:4.9)*h,layer.tone(idle?10:15));
      }
    }
  }
  const brim='M854.5 609Q857 604 867 601C866 595 870 591 877 584Q880 582 885 585L891 585Q895 587 898 592Q914 590 908 599Q887 613 858 614Q853 614 854.5 609Z';
  function tipHat(t,idle=false){
    const h=sin(PI*t)**2;
    layer.lift(brim,()=>{
      // Extend the floor pattern under the brim, then close the top of the head.
      c.save();c.translate(40,23);layer.print();c.restore();
      p('M865.7 624C866 611 875 599 884 598Q899 595 905 607L905 625Z',W,1.8);
    },894,602,(idle?.14:.44)*h+sin(t*tau)*h*.15,-5*h,-h*(idle?2.2:29),
    'M853 609L865 599Q864 590 877 582L893 583L898 590Q915 589 909 599L902 604L898 607L890 611L883 612L877 616L870 620L863 620L852 615Z');
  }
  function ears(t,idle=false){
    const h=sin(PI*t)**2,k=(idle?.52:1)*h;
    if(k<.001)return;
    const d='M618 329C614 315 604 293 615 292Q622 291 625 307Q623 292 630 292Q641 292 635 330L629 329L625 331Z';
    // Dark window and mullion behind the tips. Keep the hairline on the head.
    layer.mask(d,()=>{
      c.save();c.translate(0,41);layer.print();c.restore();
    });
    const tilt=(idle?-.13:-.17)+.31*sin(t*tau);
    layer.hinge(625,329,k*tilt,()=>layer.front(d));
    p('M618 329Q620 326 625 327Q633 326 636 332L630 336L618 334Z',W,0);
  }
  function luck(t,idle=false){
    const doll='M119 341C119 328 130 316 139 317Q158 315 161 337Q163 358 144 362C127 365 119 354 119 341Z';
    layer.lift(doll,()=>{
      rect(117,313,50,50,B,0,0);
      p('M118 353L142 342L164 352V367H116Z',layer.tone(3),0);
    },142,360,(idle?.088:.3)*sin(t*PI)*sin(t*tau*2));
  }
  function locker(t){
    const panel='M81 449L111.5 434L111.5 475.4L81 491Z';
    const h=sin(PI*t)**2,angle=h*2.12;
    if(h<.001)return;
    layer.fill(panel,B);
    const blink=step(t,.41,.46)*(1-step(t,.48,.54));
    o(91,464,2.12,2.86-2.2*blink,W);o(101,460,2.12,2.86-2.2*blink,W);
    // The lock swings with the steel door on the same vertical hinge.
    c.save();c.translate(81,449);
    c.transform(cos(angle),.5*(1-cos(angle))+.55*sin(angle),0,1,0,0);
    c.translate(-81,-449);layer.front(panel);p(panel,null,1.1);c.restore();
  }
  function slurp(t){
    const h=sin(PI*t)**2;
    // The upper end stays inside the beak. The bottom disappears into the bowl.
    for(let j=0;j<3;j++){
      c.beginPath();c.moveTo(421+2*j,359);
      c.bezierCurveTo(413+2*j+10*h,364,437+2*j-17*h,372,423+2*j,374-14*step(t,.58,.91));
      c.strokeStyle=B;c.lineWidth=2.8*h+.01;c.stroke();c.strokeStyle=W;c.lineWidth=1.44*h+.01;c.stroke();
    }
    if(h>.04){
      o(450,347,2,2.1,W);o(450,347,1.28,1.32-.99*h);
    }
  }
  function arcade(t){
    const glass='M1385 700L1425 685L1441 724L1400 738Z';
    const alien='M1395 711L1400 699L1413 696L1424 704L1427 711L1422 712L1426 717L1406 724L1399 719Z';
    layer.mask(glass,()=>{
      layer.fill(alien,layer.tone(10));
      const v=sin(PI*t);
      layer.hinge(1411,710,.18*sin(t*tau)*v,()=>layer.front(alien),4*sin(t*tau)*v,-8*v);
    })
  }
  function idlePart(id,t,sec){
    switch(id){
      case 'film':marquee(t,true);break;
      case 'siesta':cat(t,true);break;
      case 'bunny':ears(t,true);break;
      case 'cap':tipHat(t,true);break;
      case 'doll':luck(t,true);break;
      case 'game':arcade(t);break;
      case 'noodlebar':slurp(t);break;
      case 'reel':layer.spin([783.1,375.5,16.35,15.9,4.3],step(t)*tau,.19);break;
      case 'reflection':ring(659,640,33,t);break;
      case 'claw':crane(t,true,false,sec,true);break;
      case 'booth':photo(t,false,false,sec,true);break;
      case 'arch':{
        const k=sin(PI*t)*(1-step(t,.43,.49)*(1-step(t,.53,.58)));
        for(const u of [1240,1254])o(u-15*t,197+12*t,2.7*k,3.65*k,W);
        break;
      }
      case 'soup':
        for(let j=0;j<4;j++){
          const u=clip(t*1.63-.195*j),q=sin(u*PI);
          if(q>.02)at(315+5*j+7*sin(u*6),366-48*u,q,.3*sin(u*tau),()=>{
            p('M2 5C8 0 -5 -4 -1 -13',null,4,W);p('M1 6C6 0 -6 -6 -1 -13',null,.76);
          });
        }
        break;
    }
  }
  function motion(id,x,y,t,lead){
    const f=t*tau,h=sin(t*PI);
    switch(id){
      case 'film':
        marquee(t,false);
        for(let i=0;i<5;i++){const [a,b]=windows[i],q=sin(clip(t*2.3-i*.3)*PI);
          if(q>.01)at(a,b,1,0,()=>{c.transform(1,-.577,0,1,0,0);rect(-22,-25,44,50,null,2,5*q);rect(-20,-23,40,46,null,2,1.6)})}
        break;
      case 'siesta':cat(t,false,lead);break;
      case 'phone':
        layer.spin([239.4,787.4,9,11.4,-3.9],-3.27*h*h,.21);
        radial(215,775,17+4*sin(4*f),f*.05);break;
      case 'lockers':locker(t);break;
      case 'umbrella':
        at(110,516,h,.2,()=>{p('M-58 9Q-4 -63 58 6Q36 -5 26 12Q11 -1 -1 14Q-19 1 -32 12Q-42 1 -58 9',W,2);p('M-32 10Q-19 -22 0 -27Q24 -11 26 11M0 -27L-1 12');});
        for(let j=-2;j<=2;j++)drop(109+18*j,534+44*t,1.2*h);break;
      case 'doll':luck(t);break;
      case 'lantern':case 'sign':
        if(id==='sign'){x=944;y=423}
        beam(x,y,52,102,h);radial(x,y,22,f*.03,9);break;
      case 'noodlebar':slurp(t);break;
      case 'eats':
        at(250,434-29*h,h,sin(f)*.2,()=>{o(0,0,22,11,W,2);o(4,-4,10,7,B,1);o(4,-5,8,5,W);eyes(1,-5,6,false)});break;
      case 'ticket':
        for(let j=0;j<4;j++){const u=clip(1.65*t-j*.18);
          at(x-36*u-8*sin(7*u),y+15+105*u,1.2*sin(PI*u),f+j,()=>{
            rect(-8,-13,16,26,W,1);line(-7,5,8,5);line(-3,-9,-3,-1,2);line(1,-8,1,-3,1)})}break;
      case 'bunny':ears(t);break;
      case 'door':{
        const gap=new Path2D();
        gap.moveTo(866,369);gap.lineTo(866-h*18,486);
        gap.lineTo(866+h*16,479);gap.closePath();
        layer.fill(gap,'#000');
        layer.mask(gap,()=>{
          for(let j=0;j<3;j++){
            const u=866+6*sin(6*t+j*4),v=413+j*24;
            o(u-4,v,1.91,2.53,W);o(u+3,v,1.91,2.53,W);
          }
        });break}
      case 'reel':layer.spin([783.1,375.5,16.35,15.9,4.3],step(t)*tau*2,.19);break;
      case 'bench':
        for(let i=0;i<3;i++)at(786+i*40,741+22*i-29*Math.abs(sin(f+i))*h,h,0,()=>{
          p('M-14 9Q-24 -22 0 -21Q22 -20 15 10L9 7L2 11L-7 6Z',W,2);eyes(-6,-9,11);
        });break;
      case 'vending':
        at(1436,322+91*t-17*sin(f*.5),Math.min(h*3,1),t*9,()=>{
          rect(-8,-14,16,27,W,2);rect(-7,-6,14,10,B,0);o(0,-14,8,3,W,1.3)
        });break;
      case 'clean':
        for(let i=-3;i<4;i++){let u=clip(t*1.6-Math.abs(i)*.17);drop(1169+13*i*u,538+19*u-55*sin(PI*u),sin(PI*u))}
        ring(1166,562,37,t);break;
      case 'cap':tipHat(t);break;
      case 'token':
        at(1441-96*t,885+49*t-46*Math.abs(sin(3*PI*t))*(1-t),Math.min(1,4*h),f,()=>{
          o(0,0,14,14,W,1.8);p('M-13 0Q0 8 13 0Q0 -25 -13 0',B);
        });break;
      case 'plane':
        // The model stays parked on its wheels. Start its propeller and
        // let the draught blow a folded paper plane past the cabinet.
        at(1457,604,1,0,()=>{
          c.transform(.49,.27,0,1,0,0);
          c.rotate(14*PI*step(t));line(0,-18*h,0,18*h,3.2,W);line(0,-18*h,0,18*h,1.65);
        });
        at(1417-174*t,617-65*h+12*sin(2*f),h,.17*cos(f),()=>{
          p('M-21 -4L21 -13L11 1L19 11L-21 -4L10 1L18 -9Z',W,1.35);
        });break;
      case 'game':
        arcade(t);
        for(let j=-1;j<2;j++)at(1412+j*36*h,707+9*j*h-h*(62+j*17),h*.77,0,()=>{
          p('M-14 8V-6H-7V-12H7V-6H14V8H6V13H2V9H-4V13H-9V8Z',B,1.8,W);eyes(-6,-1,12,false,W)
        });break;
      case 'grate':
        o(x,y,32*h,15*h);o(x-7,y,4*h,4*h,W);o(x+6,y,4*h,4*h,W);ring(x,y,52,t);break;
      case 'bag':
        at(458,544-36*h,h,sin(f)*.4,()=>{rect(-14,-18,28,33,W,1);p('M-9 -11H10M-9 -5H2M-9 1H10M-9 7H7',null,1.3)});break;
      case 'bucket':
        at(679,880-67*h,h,f,()=>{p('M-10 -14L9 -11L15 5L-1 14L-15 7Z',W,1.7);p('M-10 -14L6 7L-1 14M9 -11L4 -2',null,1.2)});break;
      case 'reflection':
        for(let j=0;j<3;j++)ring(x,y,55,1.6*t-.24*j);break
    }
  }
  function frame(state,now){
    use(c);c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,1586,992);
    const sec=state.still?2.28:now/1000;
    const poses=tracks(state,now);
    for(const {id,i,active,idle,t,place,lead} of poses){
      if(i<5){
        const seated=state.found.has(i),blink=(sec+i*1.63)%4.1<.13;
        if(active)show[i](t,!seated,blink,sec);
        else if(idle)idlePart(id,t,sec);
        if(seated&&!state.trips.has(i)){
          const r=state.lastDrop==null?0:clip((now-state.lastDrop-135*i)/655);
          cell(i,r,sec);
        }
      }else if(id==='fan'){
        const angle=state.still?0:tau*(sec/22+step(t)*2);
        layer.spin([1102,191,18,-27.7,-9.3],angle,.22);
      }else if(id==='clock')ticketClock(sec,t,state.still);
      else if(active)motion(id,place.x,place.y,t,lead);
      else if(idle)idlePart(id,t,sec);
    }
    if(!state.still){
      const drip=Motion.cycle(sec,[9.5,1.44,12]);
      if(drip>0&&drip<.72)drop(1130,249+163*(drip/.72)**2);
      if(drip>=.72)ring(1130,412,26,(drip-.72)/.28)
    }
    for(const [i,start] of state.trips){
      let t=clip((now-start)/1000);
      if(t<1)flight(i,t,sec);else {state.trips.delete(i);cell(i,0,sec)}
    }
    if(state.lastDrop!=null&&now-state.lastDrop>1550)state.lastDrop=null;
    if(state.pulse){
      const {x,y,begin,radius}=state.pulse,t=(now-begin)/1800;
      if(t>=1)state.pulse=null;
      if(t>=0&&t<1){
        const r=radius*(state.still?1:1+.07*sin(6*PI*t));
        o(x,y,r,r*.91,null,5,W);o(x,y,r,r*.91,null,2)
      }
    }
  }
  function ending(el,t=0){
    const ctx=el.getContext('2d');use(ctx);ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,330,120);
    rect(8,3,314,110,B,4);rect(32,10,266,82,W,1);
    for(let i=0;i<9;i++)for(let x of [16,310])rect(x,9+i*11,6,7,W,1,0);
    at(161,57,1,0,()=>{
      o(12,1,62,22+2*sin(t),W,2);
      p('M-69 12L-70 -20L-52 -12L-35 -12L-22 -25Q-6 15 -28 18Q-59 27 -69 12Z',W,2);
      p('M-61 3q4 4 9 0M-40 3q5 4 9 0M-48 10h6M51 1Q34 1 27 15',null,1.8);
      p('M69 -7Q79 10 55 15Q31 25 7 14Q4 23 37 24Q91 24 69 -7Z',W,2);
      for(let j=0;j<3;j++)at(-76-j*8,-11-9*j+3*sin(t+j),.38+j*.14,-.08,()=>p('M-6 -6H6L-6 6H6',null,2.5))
    });
    for(let j=0;j<5;j++)actor(j,71+j*46,98+1.8*sin(t+j),.68,.06*sin(t+j),false,0)
  }
  window.Market={places,stops,windows,riders:caption,actor,voices,pick,frame,ending};
})();
