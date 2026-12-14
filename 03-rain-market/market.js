// All moving parts have their feet on the same printed street as the background.
(() => {
  'use strict';
  if(window.underground||window.museum)return;
  const {at,p,o,rect,line,leaf,passenger,B,W,tau}=Ink;
  const {sin,cos,PI,round}=Math;
  const Y=(x,y)=>round(Survey.y(x,y));
  const cut=t=>Math.max(0,Math.min(t,1));
  const glide=t=>cut(t)**2*(3-2*cut(t));
  const wait=(t,a,b)=>glide((t-a)/(b-a));
  const c=document.querySelector('#ink').getContext('2d');
  const layer=Motion.layers(c);
  const riders=[
    ['叶伞人','树下已经不下雨了，他还在头顶撑着一片叶子。','他把伞收起来，抖掉了三滴水。'],
    ['井里兽','脚底下传来两声咳嗽。路上哪块铁板会喘气？','他说，地底下的车今天停运。'],
    ['雪花兔','旧货铺里有一场雪，只下在一块小小的玻璃里。','两只耳朵，分别收得到昨天和明天的节目。'],
    ['书页鸟','一本书合不拢。读到最后一页，它就想飞。','它把自己折在看到一半的那一页。'],
    ['雨靴鱼','去卖冰的摊子边看看。雨停了，路上的一小片水还在游。','它脱了雨靴，才肯在水里坐下。']
  ];
  const places=[];
  const place=(id,label,x,y,w,h,ms,ax=0,ay=0)=>places.push({id,label,x,y:Y(x,y),w,h,ms,ax,ay});
  // A tap plays the whole gesture. The first two parts also follow a fingertip.
  place('leaves','树冠',280,218,349,198,960,85,-18);
  place('lid','路上的井盖',565,548,110,73,920,87,0);
  place('tv','旧电视',899,358,70,62,1530);
  place('pages','书摊的书',1405,525,69,45,1670);
  place('pool','地上的倒影',960,824,116,80,1600);
  place('fish','屋顶的沙丁鱼',656,76,432,143,1780);
  place('lamp','弯头街灯',193,579,62,77,1510);
  place('record','留声机',609,357,86,100,2060);
  place('fan','电扇',712,400,65,70,1950);
  place('phone','转盘电话',776,429,57,51,1490);
  place('bell','有轨电车',1149,424,173,179,1660);
  place('power','车顶受电弓',1337,156,153,160,1150);
  place('books','戴眼镜的书商',1395,496,64,55,1550);
  place('ice','冰饮车',1009,669,116,110,1670);
  place('canopy','条纹阳伞',1040,570,219,108,1690);
  place('mail','旧邮筒',1153,879,77,159,1850);
  place('pot','带盖的汤锅',1414,778,66,68,1750);
  place('aquarium','鱼缸',1270,842,102,104,1650);
  place('pigeon','天线上的鸟',740,807,94,66,1760);
  place('cat','屋顶的猫',193,896,72,82,1790);
  place('water','洒水壶',256,866,66,61,1710);
  place('case','大皮箱',441,687,151,103,1550);
  place('reader','读报的兔子',320,440,85,98,1690);
  place('tail','睡觉的小猫',365,454,58,42,1790);
  place('duck','拿着书的鸭子',942,438,76,114,1670);
  place('tomato','屋顶的番茄',86,751,95,108,1590);
  place('coat','提公文包的小白',465,578,84,85,1660);
  place('wheel','推车大轮子',1108,754,78,94,1570);
  place('tank','水塔',1040,59,78,108,1700);
  place('fishhead','鱼头客人',831,774,80,112,1690);
  const stops=[[296,Y(296,212)],[565,Y(565,548)-20],[851,Y(851,426)],[1394,Y(1394,450)],[984,Y(984,842)]];
  const windows=[[1272,415],[1327,383],[1382,351],[1436,320],[1486,291]];
  const tracks=Motion.timeline(places,{
    leaves:[1,1,13],lid:[10,1.4,12],tv:[5,.68,13],pages:[8.9,1.32,13],
    fish:[2.4,2.5,9],aquarium:[8.2,1.6,12],pool:[5.7,1.5,11],
    reader:[14.6,1.55,19],duck:[7.5,1.5,21],books:[.4,1.55,14]
  });
  function label(x,y,text,s=1,a=0) {
    at(x,y,s,a,()=>{
      c.font='bold 18px "Songti SC",serif';c.textBaseline='middle';c.textAlign='center';
      const w=13+c.measureText(text).width/2;
      p('M-4 12L-8 26L6 12',W,1.8);
      o(0,0,w,18,W,1.7);c.fillStyle=B;c.fillText(text,0,1);
    })
  }
  function spark(x,y,r,angle=0,count=7) {
    for(let j=0;j<count;j++){
      const a=tau*j/count+angle;
      line(x+r*cos(a),y+r*sin(a),x+r*1.32*cos(a),y+r*1.32*sin(a),4,W);
      line(x+r*cos(a),y+r*sin(a),x+r*1.32*cos(a),y+r*1.32*sin(a),1.6,B)
    }
  }
  function ripple(x,y,r,t){
    if(t<0||t>1)return;
    o(x,y,r*t,r*t*.37,null,3.5*(1-t)+.7,W);o(x,y,r*t,r*t*.37,null,1.7*(1-t)+.32,B)
  }
  function cover(x,y,turn) {
    at(x,y,1,0,()=>{
      o(0,2,47,27,B,1.7);o(0,0,47,26.6,W,2.1);
      c.save();c.scale(1,.56);c.rotate(turn);
      for(const r of [42,37,17])o(0,0,r,r,null,r===42?3.4:1.9);
      for(let j=0;j<24;j++) {
        const a=j*tau/24;
        line(20*cos(a),20*sin(a),34*cos(a+.065),34*sin(a+.065),j%3===0?4:2.4);
      }
      for(const i of [-1,1])o(i*8,-2,3.5,4,B);
      p('M-6 8Q0 5 6 8',null,2.3);c.restore();
    });
  }
  function tree(t,occupied,blink,sec){
    if(t<=0)return;
    const [x,y]=stops[0],gap=glide(t),shake=sin(t*21)*sin(t*PI);
    // Drop the branches into shadow before separating them. The cutouts
    // are opaque, so no second set of leaves shows through as they move.
    const branches='M-44 -11Q-49 -37 -21 -36C-10 -52 14 -43 20 -33Q51 -36 44 -10Q59 9 34 17Q35 39 14 37Q3 51 -14 36Q-39 44 -42 19Q-57 8 -44 -11Z';
    for(const side of [-1,1])at(x+side*27,y+7,1,0,()=>{
      layer.mask(branches,()=>{
        c.translate(-x-side*27+51,-y-7+62);layer.print();
      });
    });
    if(occupied)passenger(0,x,y+17*(1-gap),.92,-.1,blink,sec);
    for(const side of [-1,1]) {
      at(x+side*(27+gap*49),y+7+side*shake*4-gap*6,1,side*(gap*.19+shake*.045),()=>{
        layer.mask(branches,()=>{
          c.translate(-x-side*27,-y-7);layer.print();
        });
      });
    }
    if(t>0 && t<1)for(let j=0;j<9;j++){
      let a=wait(t, .03*j,.7+.035*j);if(a<=0||a>=1)continue;
      at(x+(j-4)*22+12*sin(a*6+j),y+25+a*(66+13*(j%3)),.19+.13*sin(a*PI),a*6+j,leaf);
    }
  }
  function drain(t,occupied,blink){
    const [x,v]=stops[1],y=v+20,b=wait(t,0,.84);
    o(x,y,46,26,B,1.3);o(x,y,43.8,24.4,null,1,W);
    if(occupied&&t>.08) {
      c.save();c.beginPath();c.rect(x-47,y-80,94,80);c.ellipse(x,y,44,24,0,0,PI);c.clip();
      const up=wait(t,.17,.89);
      passenger(1,x,y+33-up*53-10*sin(up*PI),1.08,0,blink);c.restore();
    }
    const dx=b*85;
    cover(x+dx,y-23*sin(PI*b)+10*b,b*2.45);
    if(t>.1&&t<1)ripple(x+85,y+33,48,(t-.72)/.28);
  }
  function television(t,occupied,blink,sec) {
    const [x,y]=stops[2],u=902,v=349;
    const glass='M890 342Q890 340 893 339L911 334Q916 334 916 339L916 352Q916 356 911 358L895 362Q890 363 890 359Z';
    if(t>0&&t<.69)layer.mask(glass,()=>{
      // The original bevel and tuning knobs stay in front of the snow.
      c.globalAlpha=wait(t,0,.08)*(1-wait(t,.54,.69));
      rect(887,330,34,36,layer.tone(13),0,0);
      for(let i=0;i<67;i++){
        let a=887+(i*71+round(t*73))%31,b=333+(i*7)%29;
        line(a,b,a+2+i%5,b-.6,1,W);
      }
    });
    const r=wait(t,.18,.95);
    if(occupied&&r>0){
      const h=sin(r*PI);
      passenger(2,u+(x-u)*r,v+(y-v)*r-h*84,.75*r+.25*h,-.34*h,blink,sec)
    }
  }

  // Two endpoints of the binding, two corners on each side, projected lift
  // of a sheet turning perpendicular to the binding, and the foreground hand.
  const bindings={
    pages:[[1408.5,516],[1398,531],[1425,510],[1411,528],[1391,514],[1383,527],[-6,-14],
      'M1381 524L1384 526L1390 526Q1395 528 1390 531L1386 533L1380 529ZM1412 526Q1416 517 1420 520L1421 526Z'],
    reader:[[331,440],[327,455],[348,428],[341,447],[319,436],[314,452],[-6,-15],
      'M309 446Q315 448 318 448Q321 450 317 452L309 453ZM341 443Q345 437 347 438L348 448L341 448Z'],
    duck:[[915,417],[919,433],[938,403],[937,420],[908,404],[898,416],[-9,-17],
      'M929 426Q934 419 940 420L941 426Z']
  };
  function turnPage(id,t){
    if(t<=.001||t>=.999)return;
    const [a,b,r,s,l,m,lift,hand]=bindings[id];
    // A unit sheet curves around its fixed spine. Its printed rules follow
    // the same surface, so that they narrow, disappear edge-on and reappear.
    const point=(u,v)=>{
      const phi=PI*t+.32*(u-.6)*sin(PI*t),k=(1-cos(phi))/2;
      return a.map((start,j)=>{
        const root=start+(b[j]-start)*v,right=r[j]+(s[j]-r[j])*v,left=l[j]+(m[j]-l[j])*v;
        return root+u*((right-root)*(1-k)+(left-root)*k+lift[j]*sin(phi)*(1-.13*v));
      });
    };
    const trace=(u0,u1,v)=>{
      for(let j=1;j<=6;j++)c.lineTo(...point(u0+(u1-u0)*j/6,v));
    };
    c.beginPath();c.moveTo(...a);trace(0,1,0);c.lineTo(...point(1,1));trace(1,0,1);c.closePath();
    c.fillStyle=t<.48?W:layer.tone(1);c.fill();c.strokeStyle=B;c.lineWidth=1.08;c.stroke();
    for(let j=0;j<4;j++){
      const v=.22+j*.154;
      c.beginPath();c.moveTo(...point(.18,v));trace(.18,j===3?.58:.83,v);
      c.lineWidth=j===0?.86:.56;c.stroke();
    }
    layer.front(hand);
  }
  function pages(t,occupied,blink,sec,lead=0){
    if(!t)return;
    const [x,y]=stops[3],u=1405,v=519;
    const r=wait(t,.35,.97),h=sin(r*PI);
    if(occupied&&r>0){
      passenger(3,u+(x-u)*r+33*h,v+(y-v)*r-56*h,.72*r+.26*h,.18*sin(19*r)*h,blink,sec);
    }
    const start=.26*sin(PI*lead)**2;
    turnPage('pages',start+(1-start)*wait(t,0,.34));
    turnPage('pages',wait(t,.32,.661));
  }
  function puddle(t,occupied,blink){
    const [x,y]=stops[4],u=953,v=827;
    if(t>0&&t<1)for(let i=0;i<3;i++)ripple(u,v,50,(t-.12*i)*1.45);
    if(occupied && t>0) {
      let r=wait(t,.13,.92);
      if(r>0){
        const h=sin(r*PI);
        passenger(4,u+(x-u)*r-44*h,v+(y-v)*r-100*h,.12+.64*r+.39*h,-h*1.3+sin(r*tau)*.8,blink);
        if(t<.97)for(let j=-2;j<3;j++)o(u+j*13*r,v-32*sin(PI*r)+j*j*2,2,3,W,1);
      }
    }
  }
  const reveal=[tree,drain,television,pages,puddle];
  function seat(i,sec,blink){
    let [x,y]=windows[i];
    c.save();c.translate(x,y);c.transform(1,-1/Math.sqrt(3),0,1,0,0);
    c.beginPath();c.rect(-20,-34,40,47);c.clip();rect(-20,-34,40,47,B,0,0);
    c.transform(1,1/Math.sqrt(3),0,1,0,0);
    line(-19,-12,-5,-31,.6,'#555');line(-18,-8,-7,-23,.7,'#777');
    line(-20,12,20,12,1,W);
    passenger(i,0,-5,.63,.09*sin(i*7+sec),blink,sec);c.restore();
  }
  function ride(i,t,sec) {
    const [x,y]=stops[i],[a,b]=windows[i];
    const u=glide(t),h=sin(u*PI);
    const l=x+(a-x)*u,top=y+(b-y)*u-h*Math.min(y-62,Math.hypot(a-x,b-y)*.38+68);
    if(t<1) {
      for(let j=1;j<5;j++){
        let prev=cut(u-.044*j),px=x+(a-x)*prev,py=y+(b-y)*prev-sin(prev*PI)*Math.min(y-62,Math.hypot(a-x,b-y)*.38+68);
        if(prev>0)o(px,py,3-j*.45,3-j*.45,W,1.4);
      }
      passenger(i,l,top, .82+.21*h-.18*u, .31*sin(t*tau),false,sec);
    }
  }
  window.Market={places,riders,stops,windows};
  function drop(x,y,r) {
    at(x,y,r,0,()=>p('M0 -6Q7 3 0 4Q-7 3 0 -6Z',W,1.15));
  }
  function note(x,y,s,a) {
    at(x,y,s,a,()=>{p('M0 5V-11L11-14V2M0 -8L11-11',null,5,W);p('M0 5V-11L11-14V2M0 -8L11-11',null,2.1);
      o(-3,5,4,3,B,1,W);o(8,2,4,3,B,1,W)});
  }
  function blinkFish(t,idle){
    if(!t||t>=1)return;
    const look=wait(t,0,.18)-1.74*wait(t,.32,.52)+.74*wait(t,.74,1);
    const shut=wait(t,.55,.63)*(1-wait(t,.66,.74));
    const dx=(idle?-4:4)*look,dy=2.6*sin(t*tau);
    const socket='M512.7 63C513 43 539.5 42 540 64Q540 78.2 526 78.6C517 78 512 70 512.7 63Z';
    const pupil='M516 62Q517 51 526 52Q537 52 537 65Q536 75 527 75Q515 75 516 62Z';
    layer.mask(socket,()=>{
      layer.fill(socket,W);
      c.save();c.translate(dx,dy);layer.front(pupil);c.restore();
      if(shut>0){
        // A shutter closes over the whole iris, including the printed glint.
        const v=49+shut*30;
        rect(510,46,33,v-46,layer.tone(4),0,0);
        line(511,v,541,v,1.6);
      }
    });
  }
  function read(t){
    if(!t||t>=1)return;
    const dx=2.4*(wait(t,.04,.21)-2*wait(t,.35,.51)+wait(t,.76,.95));
    const blink=wait(t,.61,.65)*(1-wait(t,.68,.73));
    for(const [x,y] of [[1390.5,498.3],[1407.9,497.3]]){
      o(x,y,4.5,3.5,W);
      o(x+dx,y+.95*sin(t*PI),.81+.33*sin(t*PI)+blink*.91,1+.31*sin(t*PI)-blink*.91);
    }
  }
  function lidOfPot(t){
    const h=sin(PI*t)**2;
    const lid='M1390 768Q1390 763 1405 761C1409 757 1420 757 1421 762Q1434 767 1438 772C1435 784 1396 784 1390 768Z';
    layer.lift(lid,()=>{
      rect(1387,756,56,31,B,0,0);
      o(1414,772,22.5,8,layer.tone(14),1,W);
      for(const x of [1408,1418])o(x,772,1.7,2.4,W);
    },1413,772,.16*sin(t*tau),2*sin(t*tau),-31*h);
  }
  function suitcase(t){
    const a=sin(PI*t)**2;
    if(a<.001)return;
    // Local unit square measured on the trunk's lid. Its long rear seam
    // stays in place when the short side turns upwards.
    const top='M393 668L434 646L481 670L443 689Z';
    layer.fill(top,B);
    layer.mask(top,()=>{
      Ink.p('M395 668L434 649L477 670L443 687Z',layer.tone(12),1,W);
      Ink.p('M400 671L435 654L472 674',null,.9,W);
    });
    const angle=a*1.78,z=cos(angle),height=sin(angle)*40;
    c.save();c.translate(434,646);
    c.transform(47,24,-41*z,22*z-height,0,0);
    const d=47*22+41*24;
    c.transform(22/d,-24/d,41/d,47/d,0,0);
    c.translate(-434,-646);layer.front(top);p(top,null,1.3);c.restore();
    for(let j=-1;j<=1;j++)at(438+15*j,671-a*(41-12*j*j),a,sin(t*tau+j)*.35,()=>{
      p('M-7 -5Q-3 5 -6 9C-18 14 -9 23 1 16Q7 14 7 10L7 -5Z',W,1.4);
      rect(-8,-9,16,6,layer.tone(11),1,1)
    });
  }
  function rippleFall(x,y,t,len=68) {
    if(t<0||t>=1)return;
    if(t<.72)drop(x,y+len*(t/.72)**2,1);
    else ripple(x,y+len,20,(t-.72)/.28)
  }
  function idlePart(id,t) {
    switch(id){
      case 'leaves':
        at(282,212,sin(t*PI),-.2,()=>{
          o(0,0,10,6,W,1.6);line(-4,-2,-4,2,1.4);line(2,-2,2,2,1.4);
        });break;
      case 'lid':ripple(565,546,58,t);break;
      case 'tv':television(t*.69,false);break;
      case 'pages':turnPage('pages',.26*sin(PI*t)**2);break;
      case 'pool':ripple(958,824,34,t);break;
      case 'fish':blinkFish(t,true);break;
      case 'books':read(t);break;
      case 'duck':case 'reader':turnPage(id,glide(t));break;
      case 'aquarium':
        for(let i=0;i<3;i++)if(t>.12*i&&t<.58+.12*i)o(1248+i*7,850-68*(t-.12*i),2,2,W,1);
        break;
    }
  }
  function act(id,x,y,t,lead) {
    const h=sin(t*PI),a=t*tau;
    switch(id){
      case 'fish':
        blinkFish(t);
        for(let i=0;i<5;i++){let u=(t-.1*i)/.59;
          if(u>0&&u<1)at(487-115*u,90+35*u-sin(u*PI)*60+i*5,.8,.5*u,()=>o(0,0,4+i,4+i,W,1.7))}
        break;
      case 'lamp':{
        const glass='M180 575Q192 579 203 575C204 597 180 597 180 575Z';
        if(t>.15&&t<.33)layer.fill(glass,layer.tone(14));
        if(t>.33)spark(192,583,17+h*6,a*.17,9);
        break}
      case 'record':
        for(let i=0;i<4;i++){let r=1.55*t-.19*i;if(r>0&&r<1)note(584-88*r+sin(9*r)*12,337-98*r,1.4*sin(PI*r),-.6+r)}break;
      case 'fan':
        layer.spin([711.8,404.2,19.7,19.6],glide(t)*tau*3,.16);
        for(let i=0;i<4;i++)at(x-12-92*t,y+18*i-11+13*sin(a+i),h*.26,t*8+i,leaf);
        break;
      case 'wheel':
        layer.spin([1107.5,745.6,22.2,34,-12.3],tau*2*glide(t),.2);
        break;
      case 'phone':
        layer.spin([780,428.8,8.6,7.2],-4.1*h*h,.18);
        for(const side of [-1,1])for(let j=0;j<2;j++){
          const u=770+side*(26+5*j+2*sin(a*4));
          line(u,415-j,u+side*5*h,421+j,3*h,W);
          line(u,415-j,u+side*5*h,421+j,h);
        }
        break;
      case 'bell':
        if(t<.15||(t>.28&&t<.42))layer.fill('M1113 445C1113 438 1124 437 1131 450C1142 469 1129 474 1118 460Q1113 455 1113 445Z',layer.tone(9));
        spark(1124,454,19+4*cos(t*19),.14,10);
        label(1098,324,'叮咚',h**.3,-.14);break;
      case 'power':
        for(let i=0;i<3;i++)at(1298+i*41,105+7*i,h,-.3+i*.38,()=>p('M6 -32L-9 -10L-2 -10L-7 0L12 -15L3 -15Z',W,2));break;
      case 'books':read(t);break;
      case 'ice':
        // The printed cone on the canvas banner catches the falling scoops.
        for(let j=0;j<3;j++){
          const q=wait(t,.09*j,.82+.07*j),v=sin(q*PI);
          if(v>0)o(917+7*sin(q*tau),645-(43+j*15)*v,8*v,7*v,j%2?layer.tone(6):W,1.3*v)
        }
        break;
      case 'canopy':
        for(let i=-5;i<6;i++)rippleFall(1040+20*i,615-1.2*i*i,t*1.4-Math.abs(i)*.069,68+i*4);
        break;
      case 'mail':
        at(x-82*t,y-13-80*h-t*56,1,-.4*sin(2*a),()=>{
          rect(-18,-10,36,21,W,1);p('M-17 -9L0 3L17 -9');
          p('M-18 -6Q-41 -25 -30 -6L-24 0L-16 0M18 -6Q41 -25 31 -6L25 0H18',W)
        });break;
      case 'pot':lidOfPot(t);break;
      case 'aquarium':
        for(let i=0;i<3;i++){
          const l=1.3*t-.15*i;
          if(l>0&&l<1)at(x-33+66*l,y-15-72*sin(l*PI),.75,l*2-1,()=>{
            p('M-5 -2L-15 -7L-15 6L-5 3Z',B);o(1,0,11,6,W,1.7);o(6,0,1.5)
          })
        }break;
      case 'pigeon':
        for(let j=0;j<3;j++)note(x-11+24*j+7*sin(a),y-h*(65+j*12),h,.3*j);break;
      case 'tail': case 'cat':
        for(let j=0;j<3;j++)at(x+9+j*15,y-(32+13*j)*h,h*(.6+j*.18),sin(a)*.2,()=>{p('M-6 -6H6L-6 6H7',null,5,W);p('M-6 -6H6L-6 6H7',null,2.3)});break;
      case 'water': case 'tank':
        for(let j=0;j<7;j++){
          let u=t*1.38-.06*j;
          if(u>0&&u<1)drop(x-19-47*u,y+17*u-33*sin(PI*u)+7*sin(j*13),.73)
        }break;
      case 'case':suitcase(t);break;
      case 'reader': case 'duck':turnPage(id,glide(lead+(1-lead)*t));break;
      case 'tomato':
        for(let j=0;j<5;j++)at(x+12*(j-2),y-h*(42+14*(j%2)),h,.4*sin(a+j),()=>{
          o(0,0,9,9,W,2);p('M-7 -8L1 -6L7 -8M0 -6L1 -11')
        });break;
      case 'coat':
        at(x+36,y-13-23*h,h,-.25+sin(a)*.21,()=>{p('M-10 2Q-14 9 -9 15H9Q13 7 10 0L9 -12L3 -6L-4 -6L-9 -11Z',W,1.8);o(-4,2,1.3);o(4,2,1.3);line(-3,6,2,6,1.2)});break;
      case 'fishhead':
        for(let j=1;j<4;j++)o(x-31-j*h*19,746-j*h*20,h*6,h*6,W,1.5);break;
    }
  }
  function frame(state,now) {
    Ink.use(c);c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,1586,992);
    const sec=state.still?0:now/1000;
    const poses=tracks(state,now);
    for(const a of poses){
      const i=a.i;
      if(i>=5)continue;
      const seated=state.found.has(i),moving=state.trips.has(i);
      const blink=!state.still&&(sec+i*1.71)%4.2<.15;
      reveal[i](state.open[i],!seated,blink,sec,a.lead);
      if(a.idle)idlePart(a.id,a.t);
      if(seated&&!moving)seat(i,sec,blink);
    }
    if(state.lastDrop!=null){
      const u=cut((now-state.lastDrop)/1410);
      if(u<1){
        const bounce=wait(u,.65,1);
        const x=1078+41*bounce,y=317+85*(cut(u/.66)**2)-45*Math.sin(bounce*PI);
        drop(x,y,1.68-bounce*.75);o(x-1.8,y,1);o(x+1.8,y,1);
        ripple(1078,412,19,(u-.63)/.33)
      }else state.lastDrop=null;
    }
    if(!state.still){
      const tick=sec/1.71,phase=Math.floor(tick)%7,s=tick%1;
      if(phase===0)rippleFall(510,287,s,168);
      if(phase===1)rippleFall(1094,602,s,57);
      if(phase===4)rippleFall(687,337,s,127);
    }
    for(const {i,id,place,t,active,idle,lead} of poses){
      if(i<5)continue;
      if(active)act(id,place.x,place.y,t,lead);
      else if(idle)idlePart(id,t);
    }
    for(const [i,time] of state.trips){
      let t=cut((now-time)/1050);
      if(t<1)ride(i,t,sec);else{state.trips.delete(i);seat(i,sec,false)}
    }
    if(state.pulse){
      const {x,y,begin,radius}=state.pulse,t=(now-begin)/1800;
      if(t>=1)state.pulse=null;
      else if(t>=0){
        at(x,y,1,-.26,()=>{
          let r=radius*(1+(state.still?0:.06*sin(t*PI*5)));
          o(0,0,r,r*.86,null,5,W);o(0,0,r,r*.86,null,2.2,B);
        })
      }
    }
  }
  Market.frame=frame;
})();
