(() => {
  "use strict";

  const { path, oval, character, ink, paper } = window.AlleyArt;
  const { at, add, project, origins, ring, interp, curve, slide, hull, bounds, Pen } = window.ParkWorld;
  const pi = Math.PI;
  const unit = n => Math.max(0, Math.min(1, n));
  const between = (n, a, b) => unit((n - a) / (b - a));
  const smooth = t => t * t * (3 - 2 * t);
  const mix = (a, b, t) => a + (b - a) * t;
  const residents = {
    rider: { name: "末班乘客", habit: "手里攥着一张单程票。", clue: "他每天绕到象背后等车。敲敲那排越走越高的踏板。", meeting: "车程只有两秒钟，他却提前了一下午出门。" },
    weight: { name: "砝码雀", habit: "飞起来要借点分量。", clue: "跷跷板一头的铁砝码很轻。试试压下长板，看看它会投奔哪匹马。", meeting: "它把摇马当成了树枝。树枝也很乐意。" },
    clog: { name: "木屐鱼", habit: "游过的地方有鞋印。", clue: "水槽里有一只搁浅的鞋。老水泵得先引一次水，再压才出得来。", meeting: "它给左脚送水，给右脚放了一天假。" },
    ticket: { name: "票根犬", habit: "尾巴上留着撕线。", clue: "招领亭把昨天的失物都卷了起来。先转动纸卷，再找垂下的那一头。", meeting: "招领登记上写着，一张走丢了主人的票。" },
    moth: { name: "回声蛾", habit: "翅膀比声音晚到。", clue: "对着靠轮胎的传声筒敲一下，再去另一只筒口接回声。", meeting: "刚才那句问好，在它两边翅膀上各印了一遍。" }
  };

  // Each stop holds indefinitely. Only the player can start the next leg.
  const steps = {
    rider: [
      { ms: 1450, note: "踏板一响，等末班车的乘客开始登梯。", settled: "象背上的乘客抬手等车。轻推或点它一下，发车。", verb: "让象背上的乘客发车", gesture: "push" },
      { ms: 2050, note: "车票打了孔。乘客沿着长象鼻出发了。", settled: "沙坑接住了乘客。点它，把这一站记进手册。", sound: "slide", arrival: "sand", echo: "嗖" }
    ],
    weight: [
      { ms: 1750, note: "长板往下一沉，另一头的砝码飞了起来。", settled: "摇马颠了两下，背上多了一只砝码雀。", arrival: "spring" }
    ],
    clog: [
      { ms: 950, note: "第一下只泵出半槽水，有片小尾鳍动了一下。", settled: "水还差一点。再压一下长把手。", verb: "再压一次水泵把手", repeatAtSource: true },
      { ms: 1550, note: "第二股水流把一只木屐托了起来。", settled: "木屐鱼游到了水槽前端。点它看看。", sound: "pour", arrival: "drop", echo: "哗" }
    ],
    ticket: [
      { ms: 1150, note: "一条打着齿孔的纸带从招领台上垂了下来。", settled: "纸带末端有一条撕线。下拉或点一下垂着的小票。", verb: "沿撕线扯下垂着的小票", gesture: "pull" },
      { ms: 1550, note: "票根啪地断开，落地时自己折出了四条腿。", settled: "票根犬走到亭子前，正等你签收。", sound: "tear", echo: "嚓" }
    ],
    moth: [
      { ms: 1400, note: "声音钻进第一只弯管，沿着地下往另一头跑。", settled: "右边筒口的回声还在抖。轻敲那头接住它。", verb: "轻敲右边筒口接回声", alsoExplore: "listener" },
      { ms: 1600, note: "回声从筒口飞了出来，在空中摊开两扇翅膀。", settled: "回声蛾停回了筒沿。它愿意让你画一张像。", sound: "flutter", echo: "扑簌" }
    ]
  };

  const spots = [
    { id: "rider", label: "大象滑梯和踏板", echo: "叮——" },
    { id: "weight", label: "长木跷跷板", echo: "咚" },
    { id: "clog", label: "铸铁手压水泵", echo: "吱呀" },
    { id: "ticket", label: "招领亭的纸卷与抽屉", echo: "辘辘" },
    { id: "moth", label: "靠轮胎的传声筒", echo: "喂——" },
    { id: "listener", label: "靠树的接音筒", echo: "嗡", note: "这头只收声音。试试靠轮胎的那只筒。", receives: "moth" },
    { id: "parasols", label: "招领亭外的伞桶", echo: "哒哒", note: "三把伞碰了碰弯柄，像在互相点名。" },
    { id: "bench", label: "树下长椅", echo: "笃", note: "一颗果实滚过三根椅板。读报的家伙翻了一页。" },
    { id: "tires", label: "靠在一起的轮胎", echo: "咕噜", note: "散着的轮胎在原地画了一个圈，又靠回伙伴身上。" },
    { id: "bucket", label: "沙坑里的小桶和铲子", echo: "噗沙", note: "小桶一提，沙子记住了桶的形状。" },
    { id: "horse", label: "弹簧摇马", echo: "咴", note: "摇马前蹄一翘，弹簧把它轻轻送了回来。" },
    { id: "rocket", label: "弹簧火箭", echo: "噗噗", note: "火箭点了火。系在地上的弹簧只肯放行一小截。" },
    { id: "swings", label: "双人秋千", echo: "叽呀", note: "两副空秋千轮流荡过最低处。" },
    { id: "fountain", label: "矮饮水台", echo: "啵", note: "水龙头吐出一道小拱桥，刚成形就塌进了池底。" },
    { id: "wheels", label: "花畦里的三只风车", echo: "呼", note: "风从第一只纸风车传到第三只，最后被篱笆留住。" },
    { id: "gate", label: "公园矮铁门", echo: "咔哒", note: "插销弹了一下，门缝外慢慢走进两行小脚印。" },
    { id: "hose", label: "工具房外的水管", echo: "哧", note: "盘起的水管咳了一口水，浇到了门边的花。" },
    { id: "tools", label: "敞开的工具箱", echo: "叮锵", note: "扳手跳起来翻了个面，严丝合缝地躺回槽里。" }
  ];

  const sounds = {
    rider: [850, 1100, "sine"], slide: [620, 350, "triangle"], sand: [128, 91, "sine"],
    weight: [155, 395, "triangle"], spring: [259, 166, "triangle"], clog: [127, 201, "triangle"],
    pour: [390, 510, "sine"], drop: [720, 490, "sine"], ticket: [250, 210, "triangle"],
    tear: [705, 275, "triangle"], moth: [587, 440, "sine"], flutter: [880, 1046, "sine"],
    listener: [392, 294, "sine"], parasols: [526, 643, "triangle"], bench: [178, 222, "triangle"],
    tires: [110, 140, "sine"], bucket: [330, 190, "triangle"], horse: [220, 280, "triangle"],
    rocket: [180, 380, "triangle"], swings: [280, 240, "sine"], fountain: [480, 680, "sine"],
    wheels: [440, 555, "sine"], gate: [290, 128, "triangle"], hose: [330, 420, "sine"], tools: [1450, 980, "sine"]
  };

  function block(x,y,z,X,Y,Z){
    const points=[];for(const i of [x,X])for(const j of [y,Y])for(const k of [z,Z])points.push([i,j,k]);return points;
  }
  function shape(id,rings){
    const polygons=rings.map(points=>hull(points.map(p=>at(id,p))));
    const all=polygons.flat(),start=polygons[0][0], outline=[];
    // Retrace each link between disjoint hulls. CSS's nonzero polygon then has
    // exactly the union of the silhouettes, including the bend in the slide.
    for(const poly of polygons)outline.push(start,...poly,poly[0],start);
    return {box:bounds(all),outline};
  }
  const slideHulls=[
    block(-210,-48,3,18,53,185),block(-198,-50,175,12,50,213),
    [0,1].flatMap(t=>{const p=slide.stair(t);return [-34,34].flatMap(x=>[0,31].map(z=>add(p,[x,0,z])));})
  ];
  for(let i=0;i<12;i++){
    const strip=[i/12,(i+1)/12].flatMap(t=>[-slide.width,slide.width].flatMap(y=>[-7,15].map(z=>add(slide.trough(t),[0,y,z]))));slideHulls.push(strip);
  }
  const volumes={
    rider:slideHulls, weight:[[-145,145].flatMap(x=>[-17,17].flatMap(y=>[-9,22].map(z=>[x,y,window.ParkProps.boardHeight(x,0)+z]))),block(-24,-20,0,25,21,48)],
    clog:[block(-23,-16,6,22,45,105),block(-2,-10,53,74,2,106)],
    ticket:[block(-82,42,12,78,78,143)], moth:[block(-25,-5,0,24,52,147)],listener:[block(-25,-5,0,24,52,147)],
    parasols:[block(-23,-17,1,24,17,102)],bench:[block(-76,-20,0,75,24,62),block(-72,-10,26,-10,21,102)],tires:[block(-57,-55,0,83,20,59)],
    bucket:[block(-17,-15,0,17,15,43)],horse:[block(-55,-10,30,59,15,115),block(-16,-12,1,16,13,42)],
    rocket:[block(-58,-11,35,54,12,94),block(-15,-12,1,15,12,42)],
    swings:[block(-99,-35,1,99,35,147)],fountain:[block(-27,-22,0,28,25,91)],wheels:[block(-73,-13,4,71,14,97)],
    gate:[block(-58,-8,0,58,8,69)],hose:[block(-24,-5,9,37,9,71)],tools:[block(-33,-17,0,33,17,40)]
  };
  for(const spot of spots)Object.assign(spot,shape(spot.id,volumes[spot.id]));

  const perch=[-9,7,97], fishEnd=[-3,178,28], dogEnd=[26,121,24], mothEnd=[-8,45,160], sandEnd=[501,-10,28];
  const strip=[[30,54,62],[30,58,55],[26,63,48],[24,68,47],[24,70,41],[25,72,33],[25,75,20]];
  const mouths=[[0,41,119],[0,16,94],[0,0,0]];
  function along(points,t){
    const s=unit(t)*(points.length-1),i=Math.min(points.length-2,Math.floor(s));
    return interp(points[i],points[i+1],s-i);
  }
  function riderPosition(p){
    let foot,tilt=0,lift=27;
    if(p<.78){
      const s=smooth(between(p,.01,.78));foot=slide.stair(s);foot[2]+=5*Math.abs(Math.sin(pi*s*slide.steps));tilt=.055*Math.sin(2*pi*s*slide.steps);
    }else if(p<=1){const s=smooth(between(p,.78,1));foot=interp(slide.stair(1),slide.trough(0),s);foot[2]+=3*Math.abs(Math.sin(s*4*pi));}
    else if(p<1.14){foot=slide.trough(0);lift=mix(27,20,smooth(between(p,1,1.14)));}
    else if(p<=1.80){
      const s=between(p,1.14,1.80)**1.27;foot=slide.trough(s);lift=20;tilt=-.16*Math.sin(s*pi);
    }else{
      const s=between(p,1.80,2);foot=interp(slide.trough(1),[sandEnd[0],sandEnd[1],1],s);foot[2]+=20*Math.sin(pi*s);
      lift=mix(20,27,s);
    }
    return [...at("rider",add(foot,[0,0,lift])),70,tilt];
  }
  function weightPosition(t){
    const s=between(t,.23,.77),x=-115, start=at("weight",[x,0,window.ParkProps.boardHeight(x,1)+16]),end=at("horse",perch);
    if(t<.23){const press=Math.sin(t/.23*pi/2);return [...at("weight",[x,0,window.ParkProps.boardHeight(x,press)+16]),55,.1*press];}
    return [mix(start[0],end[0],s),mix(start[1],end[1],s)-125*Math.sin(pi*s),63,2*pi*s];
  }
  function fishPosition(p){
    const s=smooth(between(p,1.1,1.96)), pos=interp([0,56,20],fishEnd,s);
    pos[2]+=6*Math.sin(s*pi);return [...at("clog",pos),58,-.12*Math.sin(2*pi*s)];
  }
  function ticketPosition(p){
    if(p<=1)return [...at("ticket",along(strip,p)),30,0];
    const s=unit(p-1),start=strip[strip.length-1],base=[26,85,19];
    let pos=s<.46?interp(start,base,(s/.46)**2):interp(base,dogEnd,between(s,.46,1));
    pos[2]+=s<.46?10*Math.sin(pi*s/.46):4*Math.abs(Math.sin(pi*3*between(s,.46,1)));
    return [...at("ticket",pos),70,-.12*Math.sin(s*4*pi)];
  }
  const pipePath=[...mouths.map(q=>add(origins.moth,q)),...mouths.slice().reverse().map(q=>add(origins.listener,q))];
  const wingPath=curve([0,41,119],[-47,63,209],[42,20,237],mothEnd,48);
  function mothPosition(p){
    if(p<=1)return [...project(along(pipePath,p)),24,0];
    const t=p-1;return [...at("listener",along(wingPath,t)),62,-.16*Math.sin(2*pi*t)];
  }
  const positions={rider:riderPosition,weight:weightPosition,clog:fishPosition,ticket:ticketPosition,moth:mothPosition};
  const position=(id,p)=>positions[id](p);
  for(const id of Object.keys(residents))residents[id].at=position(id,steps[id].length).slice(0,3);
  steps.rider[0].next=[...riderPosition(1).slice(0,2),80];
  steps.clog[0].next=[...at("clog",[44,-4,83]),84];
  steps.ticket[0].next=[...at("ticket",strip[strip.length-1]),64];
  steps.moth[0].next=[...at("listener",mouths[0]),83];

  function passenger(c,p,push){
    if(!p)return;
    const [a,b,size,tilt]=riderPosition(p),x=a+push*6,y=b+push*2;
    const seated=(p>1.06&&p<1.94)||push>.35;
    c.save();c.globalAlpha=unit(p*9);
    oval(c,x,y+(seated?20:27),13.5,3,ink);
    character(c,"rider",x,y,size,tilt-.1*push,seated?"seated":undefined);
    if(p<.78){
      const pen=new Pen(c,origins.rider);
      pen.tube([0,1].map(t=>add(slide.stair(t),[30,0,27])),5.3);
    }
    if(p>1.27&&p<1.8)path(c,"M"+(x-23)+" "+(y-7)+" l-16 -9 m4 11 l-9 -4",null,1.7);
    if(p>1.81){
      const pen=new Pen(c,origins.rider),s=between(p,1.81,2);
      for(let i=0;i<7;i++)pen.line([[467+i*5,-7+(i%3)*9,1+17*Math.sin(s*pi)*(i%3+1)/3],[469+i*5,-7+(i%3)*9,2+17*Math.sin(s*pi)*(i%3+1)/3]],1.4);
    }
    c.restore();
  }
  function bird(c,p,bob){
    const [x,y,size,tilt]=weightPosition(p);
    if(p<.23){
      c.save();c.translate(x,y);c.rotate(tilt);
      path(c,"M-13 12 L-9 -5 L-3 -9 Q-7 -21 1 -23 Q12 -25 10 -12 L7 -8 L13 8 L12 13 Q0 18 -13 12 Z",ink,1.6);
      oval(c,3,-17,3.7,4,paper);c.restore();
    }else character(c,"weight",x,y-(p>.77?6*bob:0),size,tilt);
  }
  function water(c,p){
    if(!p)return;const j=new Pen(c,origins.clog),t=p<=1?p:p-1;
    if(Math.sin(pi*t)>.01){
      const spray=curve([0,43,63],[0,46,58],[0,50,27],[0,57,14]);j.tube(spray,2.2);
      j.line(ring([0,57,15],3+9*Math.sin(pi*t)).slice(2,33),1.3);
    }
    if(p>.35&&p<1.16){const [x,y]=j.p([0,57,17]);c.save();c.translate(x,y);const s=unit((p-.35)*2);c.scale(s,s);path(c,"M-2 1 Q-13 -3 -14 -13 L-6 -10 L-4 -20 Q7 -11 4 0 Z",paper,2);c.restore();}
    if(p>1.05){
      const [x,y,size,tilt]=fishPosition(p);c.save();c.translate(x,y);c.scale(-1,1);c.globalAlpha=between(p,1.05,1.21);character(c,"clog",0,0,size,tilt);c.restore();
    }
  }
  function ticket(c,p,pull){
    if(!p)return;const j=new Pen(c,origins.ticket);
    if(p<=1.33){
      const length=p<=1?smooth(p):1-smooth((p-1)/.33),n=Math.floor(length*(strip.length-1));
      const pts=strip.slice(0,n+1).concat([along(strip,length)]);
      if(pull)pts.push(add(pts[pts.length-1],[0,0,-12*pull]));
      j.tube(pts,8);
      for(let t=.16;t<length;t+=.22){const v=along(strip,t);j.line([add(v,[-2,0,0]),add(v,[2,0,0])],1.15);}
    }
    if(p<=1)return;
    const [x,y,size,tilt]=ticketPosition(p);c.save();c.translate(x,y);c.scale(-1,1);
    if(p<1.16){c.rotate((p-1)*6);path(c,"M-5 -13 l11 1 l-1 25 l-3 -2 l-3 2 l-4 -1 Z",paper,1.6);}
    else character(c,"ticket",0,0,size,tilt);c.restore();
  }
  function hearing(c,p){
    if(!p)return;
    if(p<=1){
      const [x,y]=mothPosition(p);
      if(p<.97){oval(c,x,y,11,5,null,2,-.23);oval(c,x,y,5,2.5,paper,1.4,-.23);}
      if(p>.79){
        const [u,v]=at("listener",mouths[0]);c.save();c.translate(u,v);
        path(c,"M-9 4 q8 -20 22 -20 q-6 16 -22 20 Z",paper,2.2);
        path(c,"M-7 1 l11 -10 M-17 -14 q-8 11 -4 21",null,1.45);c.restore();
      }
    }else{
      const [x,y,size,tilt]=mothPosition(p),t=p-1;c.save();c.translate(x,y);c.scale(1-.6*Math.abs(Math.sin(t*6*pi))*(1-t),1);
      character(c,"moth",0,0,size,tilt);c.restore();
    }
  }
  function draw(c,img,pose,motions,tug){
    c.clearRect(0,0,1536,1024);c.lineCap=c.lineJoin="round";
    const {bob}=window.ParkProps.draw(c,pose,motions);
    water(c,pose.clog);ticket(c,pose.ticket,tug?.id==="ticket"?tug.amount:0);hearing(c,pose.moth);
    passenger(c,pose.rider,tug?.id==="rider"?tug.amount:0);bird(c,pose.weight,bob);
  }
  window.AlleyPark={width:1536,height:1024,residents,spots,steps,sounds,position,draw};
})();
