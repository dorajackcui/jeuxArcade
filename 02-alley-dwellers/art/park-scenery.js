/* Source drawing for the baked 1-bit park plate. Load park-world.js and art/park-stamps.js first.
   On a 1536 x 1024 canvas, await drawParkPlate(ctx) before exporting the bitmap.
   All load-bearing outlines, including distant scenery, are drawn in model units. */
(() => {
  "use strict";
  const {Pen,ground,origins,at,add,random,ring,curve,slide,stroke2,ink,paper,tau}=window.ParkWorld;
  const plank=["white","stone","white"], iron=["white","shade","stone"], rock=["dust","mid","stone"];
  const flat=(p,x,y,z,w,h,fill="white",line=1.5)=>p.face([[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]],fill,line);
  function joinCurves(segments) {
    let result=[segments[0]];
    for(let i=1;i<segments.length;i+=3)result=result.concat(curve(result[result.length-1],segments[i],segments[i+1],segments[i+2],11).slice(1));
    return result;
  }
  function rngDots(p,b,n,seed){
    const rnd=random(seed), [x,y,dx,dy,z]=b;
    for(let i=0;i<n;i++){const a=x+rnd()*dx, v=y+rnd()*dy; p.line([[a,v,z],[a+.5+rnd()*2.4,v+(.5-rnd())*2,z]],.8+rnd()*.5);}
  }
  function stones(p,x,y,w,d,z=0){
    const rnd=random(721);
    p.box(x,y,z,w,d,7,rock);
    for(let i=0;i<w;i+=23){p.line([[x+i,y+d,z+.5],[x+i,y+d,z+7],[x+i,y+d-4,z+7]],1);}
    for(let j=0;j<d;j+=24){p.line([[x+w,y+j,z+.5],[x+w,y+j,z+7],[x+w-4,y+j,z+7]],1);}
    for(let i=0;i<w*d/250;i++){const X=x+rnd()*w,Y=y+rnd()*d;p.line([[X,Y,z+7],[X+1.7,Y+.3,z+7]],.8);}
  }
  function bottle(p,x,y,z,r,h){
    p.cyl(x,y,z,r,r,h*.62,["white","mist"],1.1);
    p.cyl(x,y,z+h*.62,r,r*.55,h*.17,["white","mist"],1.1);
    p.cyl(x,y,z+h*.79,r*.48,r*.48,h*.21,["black","white"],1.1);
  }
  function wallRun(p,start,end,fence=true){
    const dx=end[0]-start[0],dy=end[1]-start[1],l=Math.hypot(dx,dy), nx=dx/l,ny=dy/l;
    const n=Math.ceil(l/38);
    for(let i=0;i<n;i++){
      const x=start[0]+dx*i/n,y=start[1]+dy*i/n;
      p.box(x-4*ny,y-4*nx,0,dx/n+8*ny,dy/n+8*nx,12,rock,1.6);
    }
    if(fence){
      for(let i=0;i<=n;i+=2){
        const x=start[0]+dx*i/n, y=start[1]+dy*i/n;
        p.box(x-4,y-4,12,8,8,51,iron,1.4);
        p.box(x-5,y-5,61,10,10,3,plank,1);
      }
      for(let i=0;i<n;i++){
        const t=(i+.5)/n, x=start[0]+dx*t, y=start[1]+dy*t;
        p.tube([[x,y,16],[x,y,54]],2.6);
      }
      for(const z of [17,55])p.tube([[...start,z],[...end,z]],3.9);
    }
  }
  const { object, clothes, appliance } = window.ParkStamps;

  // A little overhang with alternating broad ink and paper canvas panels.
  function awning(p, span, depth, count) {
    const step = span / count;
    for (let i=0; i<count; i++) {
      const x = step*i;
      const colour = i%2 ? "white" : "black";
      p.face([[x,0,0],[x+step,0,0],[x+step,depth,-9],[x,depth,-9]], colour, 1.45);
      const flap = curve([x+step,depth,-14],[x+step,depth,-21],[x,depth,-21],[x,depth,-14]);
      p.face([[x,depth,-9],[x+step,depth,-9],...flap], colour, 1.5);
    }
  }
  function windowUnit(p, x, y, z, w, h, shade = false) {
    const pane = p.shift(x,y,z);
    pane.face([[0,0,0],[w,0,0],[w,0,h],[0,0,h]],"black",2.2);
    pane.line([[w/2,0,0],[w/2,0,h]],2.8,paper);
    pane.line([[0,0,h*.43],[w,0,h*.43]],2.8,paper);
    pane.line([[w*.8,0,h*.8],[w*.69,0,h*.68]],1,paper);
    pane.box(-3,-1,-3,w+6,8,5,plank,1.5);
    if (shade) awning(pane.shift(-4,0,h+8),w+8,15,5);
  }
  function chimney(p) {
    p.cyl(0,0,0,16,15,5,iron);
    p.cyl(0,0,5,11,11,57,["black","white"],2);
    p.cyl(0,0,60,13,13,5,["white","stone"],1.7);
    p.face(ring([0,0,65],8),"black",1.1);
    p.line([[-4,10,35],[-4,10,50]],1);
  }
  function tiledRoof(p,w,d) {
    const rise = Math.min(49, d/4);
    const z = v=>rise*(1-Math.abs(1-2*v/d));
    const rows = 4, tile = w / Math.ceil(w/33);
    for (let j=0; j<2*rows; j++) {
      const y = j*d/(2*rows), b = (j+1)*d/(2*rows);
      p.face([[0,y,z(y)],[w,y,z(y)],[w,b,z(b)],[0,b,z(b)]],j<rows?"stone":"mist",1.3);
      for (let x=j%2?tile*.5:tile; x<w-2; x+=tile) {
        p.line([[x,y,z(y)],[x,b,z(b)]],1.15);
        if (j%2) p.line([[x-3,b,z(b)],[x-2,b-4,z(b-4)]],.7);
      }
    }
    p.face([[w,0,0],[w,d/2,rise],[w,d,0]],"mist",1.9);
    p.tube([[0,d/2,rise+1],[w,d/2,rise+1]],4.5);
    p.tube([[0,d,0],[w,d,0]],4);
    p.line([[0,0,0],[0,d/2,rise],[0,d,0]],2.3);
    p.line([[w,0,0],[w,d/2,rise],[w,d,0]],2.35);
  }
  function balcony(p, length) {
    for(let i=0;i<=4;i++) p.box(i*length/4-2,-2,0,5,5,33,plank,1.4);
    p.tube([[0,0,32],[length,0,32]],3.6);
  }
  function waterTower(p) {
    for(const [x,y] of [[-22,0],[22,0],[0,22],[0,-22]]) p.tube([[x,y,0],[x,y,33]],4);
    p.cyl(0,0,29,34,34,53,["white","mist"],2.5);
    for (const z of [40,58,74]) p.line(ring([0,0,z],34).slice(0,16),1.25);
    p.cyl(0,0,82,35,12,12,["white","white"],1.85);
    p.cyl(0,0,94,11,11,6,["stone","white"]);
    p.tube([[0,31,32],[0,43,31],[0,43,13],[-20,43,13]],3.2);
  }
  function house(p, w, d, h, kind) {
    const wall=p.shift(-w/2,-d/2);
    wall.box(0,0,0,w,d,h,["white","mist","white"],2.4);
    const right=wall.shift(w,d,0,3);
    const front=wall.shift(0,d,0);
    for(const [face,span] of [[front,w],[right,d]]) {
      windowUnit(face,14,1,33,51,52,true);
      if(span>120) windowUnit(face,span-69,1,32,52,53);
      face.tube([[6,5,h],[6,5,25],[14,6,19],[14,6,6]],4.5);
      face.box(-3,-2,h-7,span+6,7,7,["white","black","black"],1.3);
    }
    const roof=wall.shift(-8,-8,h);
    if (kind==="tiles") {
      tiledRoof(roof,w+16,d+16);
      chimney(roof.shift(w*.73,d*.54,33));
      return;
    }
    roof.box(0,0,0,w+16,d+16,8,plank,2.15);
    balcony(roof.shift(3,d+13,8),w+9);
    balcony(roof.shift(w+13,d+13,8,3),d+9);
    if(kind==="wash") {
      clothes(roof,[26,49,8],[w-21,49,8],81);
      object(roof,"pots",[w-29,d-24,11],82);
    } else {
      waterTower(roof.shift(w*.62,d*.33,8));
      appliance(roof.shift(19,d-31,8),"cooler");
      object(roof,"pots",[w*.66,d*.85,8],67);
    }
  }
  function kiosk(p) {
    // Keep the eaves, posts and ticket dispenser on the same anchors as the game.
    p.box(-91,-49,0,180,105,8,rock,2);
    p.box(-78,-41,8,152,85,141,["white","mist","white"],2.55);
    const side=p.shift(74,44,0,3);
    windowUnit(side,20,1,59,44,49);
    side.tube([[77,3,145],[77,3,25],[68,3,21],[68,3,7]],3.6);
    p.face([[-69,45,42],[63,45,42],[63,45,127],[-69,45,127]],"black",2.1);
    p.box(-75,44,42,146,24,8,["white","black","stone"],1.7);
    for (const x of [-69,-22,25]) {
      p.box(x,46,13,42,4,23,plank,1.45);
      p.tube([[x+14,52,25],[x+25,52,25]],1.5);
    }
    p.box(-72,42,84,137,10,4,plank,1.4);
    for (let i=0;i<6;i++) {
      const x=5+i*8, height=10+i%3*4;
      p.box(x,45,88,7,7,height,["white","stone","white"],.8);
    }
    const clock=p.shift(-46,52,95);
    clock.face(ring([0,0,0],11,"xz"),"white",1.55);
    clock.line([[-4,1,4],[0,1,0],[5,1,1]],1.2);
    for (let i=0;i<4;i++) bottle(p,-49+i*12,55,50,4.8,16+i%3*4);
    const roll=p.shift(30,53,65);
    roll.face(ring([0,0,0],12,"xz"),"white",1.8);
    roll.face(ring([0,0,0],4,"xz"),"black",1);
    roll.line([[4,0,-9],[8,0,-14],[13,0,-14]],1.25,paper);
    awning(p.shift(-81,47,136),158,33,9);
    p.box(-90,-53,147,178,111,7,["mist","black","black"],2.4);
    for(let x=-64;x<85;x+=25) p.line([[x,-52,154],[x,58,154]],1.2);
    p.line([[-90,5,154],[88,5,154]],1.1);
    p.box(-47,80,121,98,4,23,["white","mid","white"],1.5);
    // A mitten label and two flanking rules remain legible at map scale.
    p.face([[-8,85,125],[-8,85,132],[-14,85,135],[-13,85,138],
      [-8,85,136],[-8,85,141],[1,85,141],[4,85,139],[4,85,125]],"black",.8);
    p.line([[-6,85,128],[3,85,128]],.85,paper);
    p.line([[-36,85,133],[-21,85,133]],1.5);
    p.line([[13,85,133],[36,85,133]],1.5);
    p.tube([[74,-31,154],[74,-31,180],[64,-31,184]],3.4);
    p.face(ring([62,-31,184],3.2,"xz"),"black",1);
    object(p,"cat",[-14,-6,159],65);
    object(p,"pots",[88,19,1],65);
  }
  function bench(p){
    for(const x of [-56,44]){
      p.box(x,-15,0,10,37,22,iron);p.tube([[x,0,18],[x,-18,27],[x,-18,56]],4);
    }
    for(let j=0;j<4;j++)p.box(-76,-18+j*10,24,151,8,5,plank,1.5);
    for(const z of [39,51])p.box(-76,-22,z,151,5,9,plank,1.5);
    for(const x of [-58,53])for(const z of [42,54])p.line([[x,-16,z],[x+1,-16,z]],2);
    object(p,"reader",[-39,4,28],73);
  }
  function elephant(p) {
    // Both faces are sections of the same concrete arch. The inside is inked
    // solid, so even a small phone view reads as an elephant, trunk and tunnel.
    const side=joinCurves([
      [-211,0,15],[-211,0,2],[-207,0,0],[-192,0,0],
      [-178,0,0],[-161,0,0],[-160,0,13],
      [-160,0,52],[-151,0,70],[-131,0,70],
      [-109,0,70],[-102,0,50],[-102,0,20],
      [-102,0,0],[-96,0,0],[-79,0,0],
      [-54,0,0],[-41,0,1],[-41,0,19],
      [-41,0,42],[-46,0,67],[-33,0,78],
      [-9,0,76],[1,0,87],[11,0,103],
      [29,0,134],[47,0,139],[65,0,145],
      [48,0,164],[39,0,179],[10,0,181],
      [-59,0,183],[-139,0,183],[-163,0,174],
      [-207,0,157],[-216,0,104],[-211,0,15]
    ]);
    const plane=(y)=>side.map(([x,,z])=>[x,y,z]);
    p.face(plane(-48),"stone",2.25);
    p.face([[-207,50,4],[-105,-45,6],[-48,-47,0],[-97,54,0],[-152,54,1]],"black",0);
    p.face([[-190,53,15],[-190,-46,13],[-50,-46,30],[-42,53,35],[-58,53,128],[-177,53,127]],"black",0);
    const flank=joinCurves([[-41,54,17],[-40,54,52],[-46,54,70],[-33,54,78],
      [-1,54,76],[1,54,96],[9,54,101],[27,54,143],[40,54,139],[58,54,148]]);
    p.face([...flank,[59,-43,148],[-38,-45,84],[-41,-45,17]],"stone",1.95);
    p.tube(curve([-208,53,121],[-242,52,120],[-220,55,81],[-242,54,68]),4);
    p.face([[-240,55,72],[-252,55,66],[-251,55,55],[-240,55,61]],"black",1.3);
    p.face(plane(54),"mist",2.65);
    const tunnel=joinCurves([[-160,55,11],[-158,55,87],[-107,55,86],[-103,55,11]]);
    p.face([...tunnel,[-103,55,1],[-160,55,2]],"black",1.7);
    p.face(ring([-132,55,22],10.5,"xz"),"white",1);
    p.line(curve([-139,55,32],[-128,55,29],[-126,55,24],[-128,55,13]),1.45);
    p.line([[-152,55,16],[-148,55,18],[-146,55,16]],.95,paper);

    // The large ear, raised tusk and feet are soft cast shapes on the near side.
    const ear=joinCurves([[-86,55,139],[-103,55,171],[-151,55,168],[-160,55,140],
      [-172,55,117],[-154,55,104],[-147,55,101],[-157,55,75],[-125,55,67],[-107,55,85],
      [-92,55,96],[-85,55,112],[-86,55,139]]);
    p.face(ear.map(q=>add(q,[4,0,-4])),"black",1);
    p.face(ear,"white",2.15);
    p.line(curve([-148,55,116],[-159,55,141],[-129,55,158],[-113,55,145]),1.3);
    p.line(curve([-139,55,98],[-135,55,92],[-127,55,90],[-119,55,98]),1.2);
    p.face(ring([-39,56,134],9.5,"xz",32,11.4),"white",1.8);
    p.face(ring([-37,56,134],5.8,"xz",30,7.4),"black",1);
    p.face(ring([-35,56,138],2.1,"xz"),"white",0);
    p.line(curve([-52,56,154],[-47,56,158],[-39,56,159],[-32,56,155]),1.65);
    p.line(curve([-57,55,102],[-47,55,96],[-22,55,97],[-11,55,112]),1.8);
    p.line(curve([-61,55,99],[-60,55,103],[-56,55,106],[-52,55,107]),1.35);
    const tusk=joinCurves([[-33,56,103],[-24,56,83],[-3,56,83],[11,56,94],
      [-6,56,94],[-9,56,104],[-14,56,111],[-20,56,112],[-28,56,110],[-33,56,103]]);
    p.face(tusk,"white",1.85);
    for (const x of [-195,-181,-167,-88,-72,-56]) {
      const nail=curve([x-6,55,2],[x-6,55,18],[x+6,55,18],[x+6,55,2]);
      p.face(nail,"white",1.35);
    }
    for(const [x,z] of [[-74,117],[-69,119],[-64,121]]) p.line([[x,55,z],[x+1,55,z+5]],1);
    p.line([[-130,54,76],[-137,54,83],[-141,54,82],[-145,54,89]],.85);
    p.line([[-90,54,30],[-85,54,26],[-82,54,29]],.95);

    p.box(-197,-49,174,209,100,12,["white","black","stone"],2.3);
    const rail=(x,y,X,Y)=>{
      const top=218;
      p.tube([[x,y,187],[x,y,top-5],[x+4,y,top],[X-4,Y,top],[X,Y,top-5],[X,Y,187]],5.25);
      for(let i=1;i<Math.ceil((X-x)/42);i++){
        const u=x+i*(X-x)/Math.ceil((X-x)/42);
        p.tube([[u,y,188],[u,y,top-3]],2.7);
      }
    };
    rail(-189,-44,-2,-44);
    rail(-116,46,-4,46);
    const n=slide.steps, span=(slide.stairNear-slide.stairFar)/n, rise=(slide.deck-5)/n;
    for(const edge of [-27,27]){
      const a=add(slide.stair(0),[edge,0,0]), b=add(slide.stair(1),[edge,0,0]);
      p.face([a,b,add(b,[0,0,-20]),add(a,[0,0,-9])],"black",1.9);
    }
    for(let i=n-1;i>=0;i--){
      const y=slide.stairNear-(i+1)*span, z=5+(i+1)*rise;
      p.box(slide.stairX-29,y,z-rise,58,span,rise,["white","black","stone"],1.45);
      if(i%3===0) p.line([[slide.stairX-16,y+span-4,z],[slide.stairX+7,y+span-4,z]],.85);
    }
    for(const s of [-30,30]){
      for(const t of [0,.25,.5,.75,1]){
        const [x,y,z]=slide.stair(t);
        p.tube([[x+s,y,z],[x+s,y,z+27]],3.5);
      }
      p.tube([0,1].map(t=>add(slide.stair(t),[s,0,27])),5.3);
    }
    for(const t of [.4,.67]){
      const [x,,z]=slide.trough(t);
      p.box(x-8,-28,0,16,55,5,rock);
      p.box(x-6,-25,5,12,49,z-12,["white","stone","black"],1.7);
    }
    const ctr=Array.from({length:61},(_,i)=>slide.trough(i/60)), w=slide.width;
    const strip=(y,h)=>ctr.map(([x,,z])=>[x,y,z+h]);
    p.face([...strip(-w,12),...strip(-w,-6).reverse()],"black",1.85);
    p.face([...strip(-w,0),...strip(w,0).reverse()],"white",2.2);
    p.face([...strip(w,9),...strip(w,-11).reverse()],"stone",2.2);
    p.line(strip(w,-10),4.1);
    p.tube(strip(-w,11),4.6);
    p.tube(strip(w,10),4.6);
    p.line(strip(-w+6,1),1.15);
    for (const t of [.1,.29,.61,.87]) {
      const [x,,z]=slide.trough(t);
      p.face(ring([x,w,z],2.3,"xz"),"white",1.1);
    }
    for (const [first,last,y] of [[5,17,-27],[21,33,29],[34,39,29],[41,55,-25],[49,53,-19]]) {
      p.line(ctr.slice(first,last).map(([x,,z])=>[x,y,z]),.85);
    }
    for(const t of [.21,.44,.76,.935]){
      const [x,,z]=slide.trough(t);
      p.line([[x,w,z+4],[x,w,z-8]],.9);
    }
  }
  function sand(p){
    const x=343,y=-114,w=214,d=214;
    flat(p,x,y,0,w,d,"dust");
    const sides=[[[x,y],[x+w,y]],[[x,y],[x,y+d]],[[x+w,y],[x+w,y+d]],[[x,y+d],[x+w,y+d]]];
    for(const [a,b] of sides)wallRun(p,a,b,false);
    rngDots(p,[x+6,y+6,w-12,d-12,1],240,89);
    for(const [X,Y] of [[450,48],[521,-70],[470,-23]]){
      p.face([[X,Y,1],[X+8,Y-3,1],[X+11,Y-4,3],[X+4,Y+1,4]],"stone",.8);
    }
    const sp=p.shift(488,-111,7);sp.tube([[0,0,0],[0,-4,29]],2.5);
    sp.face([[-4,-4,29],[4,-4,29],[5,-4,35],[-5,-4,35]],"white",1.5);
  }
  function pump(p){
    stones(p,-22,-31,51,64);p.cyl(0,0,7,24,18,7,iron);p.cyl(0,0,14,17,10,46,["stone","black"]);
    p.cyl(0,0,58,15,15,35,["mid","black"]);p.cyl(0,0,89,20,19,5,iron);p.cyl(0,0,94,16,7,7,iron);
    p.cyl(0,0,101,5,4,4,iron);
    p.line([[8,10,23],[6,8,53]],2.1,paper);
    p.line([[7,14,67],[7,14,82]],1.5,paper);
    p.tube(curve([0,9,75],[0,20,88],[0,39,82],[0,43,66]),8);
    p.cyl(0,43,62,6,6,5,["white","shade"]);
    p.box(-27,43,0,55,161,13,rock);
    flat(p,-22,49,14,45,150,"black");
    for(const x of [-29,23])p.box(x,43,12,6,161,9,rock,1.5);
    p.box(-24,198,12,49,6,9,rock,1.5);
    for(let i=0;i<5;i++){
      const y=59+i*28;p.line([[-28,y,21],[-22,y,21],[-22,y,15]],1);
      p.line([[23,y+12,21],[28,y+12,21],[28,y+12,14]],1);
      p.line([[-15,y+7,14],[-5,y+2,14],[6,y+3,14]],1.25,paper);
      p.line([[7,y+12,14],[16,y+11,14]],1.5,paper);
    }
  }
  function horn(p) {
    p.cyl(0,0,0,19,18,6,iron);
    for(const a of [0,2,4]) p.face(ring([13*Math.cos(a),13*Math.sin(a),6],2),"black",.9);
    const bend=curve([0,0,71],[0,0,103],[0,3,110],[0,18,115],22);
    p.tube([[0,0,6],...bend],9);
    for(const h of [8,64])p.cyl(0,0,h,10,10,6,["white","stone"],1.55);
    const cone=(v,r)=>ring([0,v,119+(v-41)*.18],r,"xz");
    const flare=[...cone(14,10),...cone(38,29)].map(q=>p.p(q));
    stroke2(p.c, window.ParkWorld.hull(flare), "stone", 2.05);
    p.face(cone(41,31),"white",2.2);
    p.face(cone(41,26),"black",1.5);
    p.line(cone(41,22).slice(6,17),1.05,paper);
    p.face(cone(41,9),"white",.9);
    p.face(cone(41,6),"black",.85);
  }
  function spring(p){
    p.box(-18,-14,0,36,28,5,iron);
    const coil=Array.from({length:90},(_,i)=>{
      const t=i/89;
      return [10*Math.sin(t*tau*3),8*Math.cos(t*tau*3),6+35*t];
    });
    p.line(coil,3.9);
    p.line(coil,1.1,paper);
    p.box(-12,-11,39,24,22,4,iron,1.3);
  }
  function fountain(p){
    stones(p,-27,-24,56,52);
    p.box(-13,-12,7,28,26,57,rock);
    p.box(-25,-22,61,53,46,8,plank);
    p.cyl(1,1,69,23,26,5,["white","stone"]);
    p.face(ring([1,1,74],18),"black",1.7);p.face(ring([1,1,74],3),"white",1.1);
    p.line(ring([1,1,74],12).slice(6,15),1.1,paper);
    p.tube([[10,-13,74],[10,-13,87],[6,-9,91],[3,-5,90],[3,-5,87]],3.9);
    p.face(ring([11,15,41],5,"xz"),"white",1.3);
  }
  function tire(p,x,y,z,r){
    p.cyl(x,y,z,r,r,13,["shade","night"],2);
    p.face(ring([x,y,z+13],r*.56),"black",1.7);p.face(ring([x,y,z+13],r*.36),"stone",1);
    for(let i=0;i<22;i++){const a=tau*i/22;p.line([[x+Math.cos(a)*r*.78,y+Math.sin(a)*r*.78,z+13],[x+Math.cos(a+.04)*r*.97,y+Math.sin(a+.04)*r*.97,z+13]],1);}
  }
  function swingStand(p){
    for(const x of [-93,93]){
      for(const y of [-39,39]){
        p.cyl(x,y,0,8,7,4,rock);
        p.tube([[x,y,4],[x,0,143]],5);
      }
      p.tube([[x,-19,76],[x,19,76]],3.2);
    }
    p.tube([[-99,0,143],[99,0,143]],7);
    for(const x of [-69,-39,37,67])p.cyl(x,0,139,4,4,6,iron);
  }
  function post(p,x,y,h=108){
    p.cyl(x,y,0,10,7,9,iron);
    p.tube([[x,y,7],[x,y,h-14],...curve([x,y,h-14],[x,y,h+11],[x-28,y,h+10],[x-28,y,h-7])],4.5);
    p.cyl(x-28,y,h-21,16,4,14,["stone","black"],1.4);
    p.cyl(x-28,y,h-24,14,14,3,["white","white"],1.2);
  }
  function board(p){
    for(const x of [-31,30])p.box(x,0,0,4,6,83,plank);
    p.box(-36,-3,30,76,7,51,["white","mid","hatch"]);
    for(const [x,z,w,h] of [[-28,36,24,36],[1,47,22,25],[22,34,13,18]]){
      p.face([[x,5,z],[x+w,5,z],[x+w,5,z+h],[x,5,z+h]],"white",1);
      for(let k=4;k<h-2;k+=5)p.line([[x+3,6,z+k],[x+w-(k%4+2),6,z+k]],1);
    }
    p.box(-42,-8,82,89,19,5,plank);
  }
  function drain(p,w=28){
    flat(p,0,0,0,w,w*.72,"mid",1.7);
    for(let i=4;i<w-2;i+=4)p.line([[i,2,0],[i,w*.72-2,0]],1.75);
  }
  function shadows(c){
    const {hull}=window.ParkWorld;
    function cast(id,vertices,fill="stone"){
      const points=vertices.map(([x,y,z])=>at(id,[x+.38*z,y+.06*z,0]));
      stroke2(c,hull(points),fill,0);
    }
    function rectangle(id,x,y,w,d,h){
      const pts=[[x,y],[x+w,y],[x+w,y+d],[x,y+d]];
      cast(id,pts.flatMap(q=>[[...q,0],[...q,h]]));
    }
    rectangle("ticket",-78,-41,152,85,149);rectangle("bench",-66,-19,131,39,40);
    rectangle("rider",-199,-48,194,100,180);
    const ctr=Array.from({length:51},(_,i)=>slide.trough(i/50));
    const strip=(y)=>ctr.map(([x,,z])=>at("rider",[x+.38*z,y+.06*z,0]));
    stroke2(c,[...strip(-43),...strip(43).reverse()],"mist",0);
    for(let i=0;i<13;i++){
      const floor=slide.stair(i/13),x=floor[0],y=floor[1],z=floor[2];
      cast("rider",[[x-28,y,z],[x+28,y,z],[x+28,y+12,z],[x-28,y+12,z]],"stone");
    }
    rectangle("swings",-95,-3,190,7,142);
    for(const id of ["moth","listener","clog","horse","rocket","fountain","parasols","tools"]){
      const r=id==="tools"?25:13, h=id==="moth"||id==="listener"?116:64;
      cast(id,[...ring([0,0,0],r),...ring([0,0,h],r)],"stone");
    }
    rectangle("weight",-144,-12,288,25,45);rectangle("shed",-80,-54,160,108,117);
  }
  // Dry patches of pavement, insets of cracked stone and polished curb stones.
  function weeds(p,x,y) {
    const j=p.shift(x,y);
    j.line([[-6,0,0],[-9,0,6],[-3,0,2],[-2,1,8],[1,0,3],[4,0,6],[3,0,0]],1.18);
    j.line([[5,0,0],[9,-1,0]],.9);
  }
  function canal(p) {
    const water=p.shift(112,-202);
    flat(water,0,0,0,850,84,"black",0);
    const rng=random(1459);
    for(let i=0;i<135;i++){
      const x=rng()*829, y=10+rng()*66;
      water.line([[x,y,0],[x+5,y+1,0],[x+6,y-1,0],[x+11+rng()*12,y-1,0]],.9+rng()*.8,paper);
    }
    for(const y of [0,86]) {
      for(let x=0;x<850;x+=35) water.box(x,y-5,0,35,12,11,rock,1.4);
    }
    // The little humpback bridge is aligned with the transverse street.
    const bridge=water.shift(201,43);
    const arch=(x,y,height)=>[x,y,height+9*(1-(y/55)**2)];
    for (let y=-55;y<55;y+=11) {
      bridge.face([arch(-37,y,12),arch(37,y,12),arch(37,y+11,12),arch(-37,y+11,12)],"white",1.1);
    }
    for(const x of [-37,37]) {
      const top=Array.from({length:21},(_,i)=>arch(x,-55+i*5.5,12));
      bridge.face([...top,...top.slice().reverse().map(a=>add(a,[0,0,-9]))],"stone",1.6);
      for(const y of [-53,0,53]) {
        const base=arch(x,y,12);
        bridge.tube([base,add(base,[0,0,32])],4.3);
        bridge.face(ring(add(base,[0,0,35]),5,"xz"),"white",1.35);
      }
      bridge.tube(top.map(a=>add(a,[0,0,28])),3.6);
    }
  }
  function groundLayer(p) {
    const r=random(1476),c=p.c;
    c.fillStyle=paper;
    c.fillRect(0,0,1536,1024);
    for (let i=0; i<198; i++) {
      const x=Math.floor(r()*60-13)*30, y=Math.floor(r()*53-8)*30;
      const j=p.shift(x,y);
      const [u,v]=j.p([0,0,0]);
      if (u<0||v<0||u>1536||v>1024)continue;
      if(i%4===0) {
        flat(j,0,0,0,29,20,"white",1.12);
        if(i%3) j.line([[22,0,0],[15,5,0],[18,8,0],[16,11,0]],.9);
      } else if(i%4===1) {
        j.line([[0,0,0],[11,0,0],[11,-5,0],[25,-5,0]],.9);
      } else if(i%4===2) weeds(j,0,0);
      else j.line([[0,0,0],[1,1,0],[3,0,0],[6,0,0]],1.05);
    }
    for(const [u,v] of [[277,445],[680,570],[1252,508],[428,681],[917,751],[1002,285],[752,964],[120,646]]){
      const j=new Pen(c,ground(u,v));
      flat(j,-12,-9,0,28,20,"white",1.05);
      j.line([[16,-9,0],[33,-9,0],[33,1,0]],.9);
    }
    for (const [u,v] of [[600,809],[1178,493],[268,119]]) drain(new Pen(c,ground(u,v)), 30);
    // A fading chalk hopscotch game. One small flat stone marks the last turn.
    const chalk=new Pen(c,ground(332,465));
    for(let i=0;i<6;i++){
      const pair=i===1||i===4;
      for(const y of pair?[-20,0]:[-10]){
        const x=i*20;
        flat(chalk,x,y,0,20,20,"white",.98);
        chalk.line([[x+7,y+8,0],[x+10,y+5,0],[x+10,y+14,0]],.8);
        if(i%2)chalk.line([[x+13,y+9,0],[x+13,y+14,0]],.8);
      }
    }
    chalk.face(ring([81,-12,0],4),"black",1.1);
    flat(p,-240,1095,0,1400,35,"mist",1.7);
    flat(p,1120,-240,0,35,1400,"mist",1.7);
    for(let x=-232;x<1120;x+=38) p.line([[x,1096,0],[x,1130,0]],1);
    for(let y=-232;y<1095;y+=38) p.line([[1121,y,0],[1155,y,0]],1);
  }

  function gate(p) {
    for(const x of [-56,56]) {
      p.box(x-7,-8,0,14,16,73,rock);
      p.box(x-10,-10,70,20,20,6,plank);
      p.face(ring([x,0,84],8,"xz"),"white",1.65);
    }
    for(let k=-48;k<=48;k+=16) p.tube([[k,0,6],[k,0,53+(1-k*k/2550)*7]],2.1);
    p.tube([[-49,0,6],[49,0,6]],3.6);
    p.tube(curve([-50,0,52],[-21,0,65],[23,0,65],[50,0,52]),4.8);
    p.box(-27,0,35,54,4,20,["white","mist","white"]);
    p.face([[0,5,53],[-11,5,41],[-2,5,41],[-2,5,38],[2,5,38],[2,5,41],[11,5,41]],"black",.8);
  }
  function shed(p) {
    p.box(-80,-54,0,160,108,115,["mist","stone","white"],2.3);
    p.box(-83,-58,111,166,116,5,["white","black","black"]);
    tiledRoof(p.shift(-90,-64,116),180,128);
    p.box(-19,54,1,56,4,81,["stone","mist","mist"],1.9);
    p.box(-15,59,51,48,2,27,["black","white","black"],.8);
    for(const x of [-3,10,22])p.line([[x,62,52],[x,62,77]],1.7,paper);
    p.tube([[24,63,34],[24,63,44]],2.4);
    p.tube([[-75,59,110],[-75,59,24],[-68,59,22],[-68,59,9]],3.5);
  }
  function hose(p) {
    for(let k=0;k<4;k++){
      const pts=ring([0,0,40],20-k*3.6,"xz",40,26-k*3.4);
      p.tube(pts.concat([pts[0]]),2.4);
    }
    p.tube([[13,0,46],[22,4,32],[28,6,13],[41,10,5]],3.3);
    p.tube([[39,10,5],[45,10,5]],4.5,ink);
  }
  function toolbox(p) {
    p.box(-31,-16,0,61,32,21,["black","mid","mist"],1.8);
    p.box(-31,-16,21,61,4,18,plank);
    for(let i=0;i<6;i++) p.tube([[-24+i*8,-8,22],[-19+i*8,8,22]],2);
    p.tube([[-20,1,23],[-20,1,31],[19,1,31],[19,1,23]],3.1);
    p.box(-4,17,11,9,2,9,iron,.9);
  }
  function flowerBed(p) {
    stones(p,-72,-19,143,42);
    flat(p,-66,-14,8,131,31,"black");
    for(const [x,y,h] of [[-46,2,64],[5,-1,78],[52,2,60]]) p.tube([[x,y,8],[x,y,h]],2.4);
    for(const x of [-46,-5,41]) object(p,"flowers",[x,12,5],56,x>0);
  }
  function notice(p) {
    board(p);
    p.face(ring([-19,6,62],5,"xz"),"black",1);
    p.line([[-21,6,66],[-18,6,62],[-16,6,65]],1,paper);
  }
  function vine(p, links) {
    const r=random(651);
    let prev=[0,0,0];
    for(let i=0; i<links; i++) {
      const base=[6*Math.sin(i*1.35),0,-11*(i+1)];
      p.line([prev,base],1.35);
      for(const sign of [1,-1]){
        const x=sign*(7+r()*5), z=-r()*5;
        const start=add(base,[0,0,4]);
        const tip=add(base,[x,0,z-8]);
        const leaf=curve(start,add(start,[x*.45,0,6]),add(start,[x*1.5,0,0]),tip);
        leaf.push(...curve(tip,add(base,[0,0,z-9]),add(base,[-3,0,z-3]),start));
        p.face(leaf,sign===1&&i%2?"black":"white",1.25);
        if(sign===-1)p.line([start,add(base,[x*.5,0,z-2])],.9);
      }
      prev=base;
    }
  }
  function lowWall(p, length) {
    const n=Math.ceil(length/38), w=length/n;
    for(let i=0;i<n;i++) {
      p.box(i*w,0,0,w,26,17,["white","mid","mist"],1.4);
      if(i%2===1) p.line([[i*w+6,26,4],[i*w+9,26,8]],1);
    }
  }
  function satchel(p) {
    p.box(-15,-7,1,30,15,20,["white","night","stone"],1.8);
    p.box(-15,7,10,30,2,11,plank,1.4);
    p.tube(curve([-6,1,21],[-6,1,31],[6,1,31],[6,1,21]),1.6);
    for(const x of [-10,8])p.box(x,9,6,4,2,9,iron,1.05);
  }
  function ball(p,r){
    // A round rubber ball with one brushed stripe and a paper highlight.
    const [u,v]=p.p([0,0,r]);
    const c=p.c;
    c.save();
    c.translate(u,v);
    c.beginPath();c.arc(0,0,r,0,tau);c.fillStyle=paper;c.fill();
    c.strokeStyle=ink;c.lineWidth=2.5;c.stroke();
    c.beginPath();c.moveTo(-r,0);c.bezierCurveTo(-r*.6,r*.42,r*.5,r*.12,r*.72,-r*.66);
    c.lineTo(r,-.16*r);c.bezierCurveTo(.69*r,.72*r,-.58*r,.81*r,-r,0);
    c.fillStyle=ink;c.fill();
    c.restore();
  }
  function sandcastle(p){
    p.box(-18,-12,2,38,26,14,rock,1.6);
    for(const x of [-12,13])p.cyl(x,0,15,9,7,11,["white","stone"],1.3);
    p.face([[-4,14,3],[-4,14,10],[0,14,13],[5,14,10],[5,14,3]],"black",1.2);
    p.line([[13,0,26],[13,0,47]],1.7);
    p.face([[13,0,47],[28,0,41],[13,0,36]],"black",1.1);
  }
  async function render(c) {
    await window.ParkStamps.prepare();
    const p=new Pen(c);
    groundLayer(p);
    shadows(c);
    const place=(x,y)=>new Pen(c,ground(x,y));
    const named=id=>new Pen(c,origins[id]);
    function prop(key,x,y,w,flip=false) {
      object(place(x,y),key,[0,0,0],w,flip);
    }

    // The lane continues beyond the frame. The water, tiles and awnings use
    // the same two axes as the park paths and the foreground railings.
    house(place(35,87),261,230,158,"tiles");
    house(place(220,32),195,175,148,"wash");
    house(place(525,-51),245,221,133,"tiles");
    house(place(804,-96),281,310,141,"tower");
    house(place(1130,-84),264,197,108,"wash");
    house(place(1391,4),243,175,148,"tiles");
    house(place(1586,104),209,149,129,"wash");
    canal(p);
    balcony(place(421,95).shift(-44,0),191);
    prop("bicycle",32,249,132);
    prop("pots",60,276,81,true);
    prop("flowers",280,94,111);
    prop("linden",383,195,195);
    prop("flowers",486,112,107,true);
    prop("nest",776,135,252);
    notice(place(645,62));
    prop("brooms",542,69,89);
    prop("pots",676,95,82);

    // Lost property is gathering outside the kiosk. Keep the shelf and the
    // piece of pavement where the dog comes to rest free of foreground props.
    kiosk(named("ticket"));
    const parasols=named("parasols");
    parasols.cyl(0,0,0,17,21,37,["black","stone"]);
    parasols.cyl(0,0,33,22,22,5,["night","white"]);
    prop("pots",30,381,94);
    prop("boots",49,438,58);
    prop("produce",255,409,96);
    prop("cart",144,544,146);
    satchel(place(233,506));
    prop("flowers",29,546,99);
    post(place(44,562),0,0,124);

    // Reading corner and the pump fed by the canal.
    prop("flowers",933,112,146);
    bench(named("bench"));
    prop("watering",1007,233,92);
    appliance(place(1070,142).shift(-27,0),"drinks");
    prop("pots",986,119,62);
    lowWall(place(1083,129),124);
    prop("drainGarden",1148,160,103,true);
    prop("linden",1507,349,217);
    prop("flowers",1441,309,110);
    pump(named("clog"));
    prop("drainGarden",1357,294,93);
    ball(place(1018,293),16);
    weeds(place(1167,367),0,0);

    // Play structures. The moving pieces are painted over their fixtures by
    // park-props.js, and the five small residents use the journal's drawings.
    const elephantBase=named("rider");
    sand(elephantBase);
    lowWall(place(850,273),111);
    prop("flowers",886,299,105);
    prop("pots",937,365,84);
    const tires=named("tires");
    tire(tires,-24,0,1,31);
    tire(tires,-23,1,15,31);
    tire(tires,8,-31,1,25);
    prop("flowers",1155,406,94);
    post(place(1512,485),0,0,115);
    horn(named("moth"));
    horn(named("listener"));
    prop("nest",748,457,152,true);
    prop("pipes",694,517,155);
    prop("drainGarden",601,523,97);
    elephant(elephantBase);
    vine(elephantBase.shift(-182,60,175),7);
    prop("flowers",461,399,105);
    prop("watering",552,449,84);
    spring(named("horse"));
    spring(named("rocket"));
    const balance=named("weight");
    balance.box(-26,-22,0,52,44,6,rock);
    for(const y of [-12,12]) balance.face([[-19,y,6],[18,y,6],[6,y,47],[-7,y,47]],"stone",1.9);
    prop("nest",-11,714,205);
    prop("flowers",51,718,97,true);
    lowWall(place(218,719),126);
    prop("pots",340,795,79);
    prop("boots",280,758,48,true);
    prop("bicycle",1382,634,149,true);
    prop("flowers",1483,636,146);
    prop("watering",1501,690,74,true);
    prop("linden",1518,653,182);
    prop("drainGarden",1270,730,93);
    prop("flowers",901,717,113);
    prop("radio",737,601,76);
    sandcastle(elephantBase.shift(449,63,1));
    swingStand(named("swings"));
    fountain(named("fountain"));
    prop("drainGarden",467,839,83,true);
    prop("flowers",666,865,102);
    ball(place(624,773),13);
    flowerBed(named("wheels"));
    prop("brooms",1197,809,98,true);

    // Foreground fence. Two short runs leave the full gate opening clear.
    for(const [x, span] of [[-180,973],[905,215]]) wallRun(p,[x,1095],[x+span,1095]);
    wallRun(p,[1120,-166],[1120,1095]);
    gate(named("gate"));
    notice(place(906,981));
    prop("flowers",799,1020,115,true);
    prop("pots",500,963,97);
    prop("flowers",953,991,89);
    prop("bicycle",309,914,131);
    post(place(414,966),0,0,135);
    prop("linden",1199,1086,183);
    house(place(55,1011),292,240,128,"tiles");
    house(place(235,1139),249,208,144,"tower");
    house(place(1014,1215),248,216,139,"wash");
    shed(named("shed"));
    hose(named("hose"));
    prop("pots",1513,960,105,true);
    toolbox(named("tools"));
    prop("watering",1442,1001,87);
    satchel(place(1377,986));
  }
  window.drawParkPlate=render;
})();
