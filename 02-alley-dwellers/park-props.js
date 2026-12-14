/* The moving pieces use the same model units and camera as the printed plate. */
(() => {
  "use strict";
  const {Pen,origins,ring,curve,tau,ink,stroke2}=window.ParkWorld;
  const iron=["white","shade","mist"];
  function boardHeight(x,press){return 46-x*(.07+.32*press);}
  function seesaw(p,press){
    const top=(x,y,d=0)=>[x,y,boardHeight(x,press)+d];
    p.face([top(-144,13,-7),top(144,13,-7),top(144,13),top(-144,13)],"black",2);
    p.face([top(144,-13,-7),top(144,13,-7),top(144,13),top(144,-13)],"mid",1.7);
    p.face([top(-144,-13),top(144,-13),top(144,13),top(-144,13)],"mist",2);
    for(const x of [-110,108]){
      p.face([top(x-22,-16,1),top(x+22,-16,1),top(x+22,16,1),top(x-22,16,1)],"mid",1.5);
      const post=x<0?x+21:x-21;
      p.tube([top(post,-12,0),top(post,-12,14),top(post,-9,18),top(post,9,18),top(post,12,14),top(post,12,0)],3.1);
    }
    p.face(ring([0,15,43],6,"xz"),"white",1.6);p.face(ring([0,15,43],2,"xz"),"black",1);
    p.line([top(-72,5,1),top(-44,6,1),top(-21,5,1)],.9);
    p.line([top(26,-4,1),top(56,-4,1),top(67,-3,1)],.85);
  }
  function toyProfile(p,outline,d,tone){
    const near=outline.map(([x,z])=>[x,d,z]), far=outline.map(([x,z])=>[x,-d,z]);
    p.face(far,"stone",1.9);
    for(let i=0;i<outline.length;i++){
      const j=(i+1)%outline.length;p.face([near[i],near[j],far[j],far[i]],"stone",0);
    }
    p.line(far.concat([far[0]]),1.85);p.face(near,tone,2.2);
  }
  // Both rocking toys are cut from rounded wood panels. Their sides share
  // the same projected plane as the spring, even while the toy rocks.
  function profile(first, segments) {
    const points = [first];
    for (const [a, b, end] of segments) {
      const segment = curve(points[points.length - 1], a, b, end, 8);
      points.push(...segment.slice(1));
    }
    return points;
  }
  const pony = profile([-30,70], [
    [[-25,81],[-10,68],[0,76]],
    [[9,84],[5,101],[21,109]],
    [[18,122],[22,126],[29,113]],
    [[34,120],[40,119],[38,108]],
    [[43,101],[59,102],[57,89]],
    [[55,81],[47,80],[36,84]],
    [[28,80],[25,69],[30,62]],
    [[33,56],[46,51],[40,42]],
    [[34,35],[19,48],[14,51]],
    [[3,45],[-8,47],[-17,49]],
    [[-24,39],[-39,32],[-40,43]],
    [[-41,51],[-29,53],[-36,58]],
    [[-42,62],[-44,65],[-30,70]]
  ]);
  const hull = profile([-37,49], [
    [[-19,36],[26,46],[50,80]],
    [[56,88],[51,94],[43,94]],
    [[-1,94],[-25,79],[-42,69]],
    [[-47,62],[-43,53],[-37,49]]
  ]);
  function horse(p,bob) {
    p=p.shift(0,0,bob*6);
    const tail=profile([-27,66],[
      [[-56,95],[-50,55],[-65,59]],
      [[-51,42],[-46,73],[-34,58]]
    ]);
    p.face(tail.map(([x,z])=>[x,1,z]),"black",1.6);
    toyProfile(p,pony,8,"white");
    const mane=profile([27,110],[
      [[4,115],[3,93],[0,80]],
      [[5,81],[10,86],[11,92]],
      [[17,87],[14,100],[20,101]],
      [[21,106],[24,107],[27,110]]
    ]);
    p.face(mane.map(([x,z])=>[x,9,z]),"black",1.1);
    const saddle=curve([-25,9,72],[-25,9,52],[-1,9,51],[1,9,76]);
    p.face(saddle,"black",1.6);
    p.line(curve([-21,10,69],[-18,10,59],[-7,10,59],[-4,10,71]),.9,"#fff");
    p.face(ring([35,9,99],3.1,"xz"),"black",.9);
    p.face(ring([51,9,92],1.6,"xz"),"black",.4);
    p.line(curve([42,9,89],[43,9,85],[50,9,85],[53,9,87]),1.05);
    p.tube([[23,-11,89],[23,16,89]],3.1);
    p.tube([[-1,-12,50],[-1,16,50]],2.5);
  }
  function rocket(p,bob) {
    p=p.shift(0,0,8*bob);
    const fin=profile([-37,67],[
      [[-54,70],[-66,74],[-52,82]],
      [[-20,95],[-20,75],[-11,69]]
    ]);
    p.face(fin.map(([x,z])=>[x,-4,z]),"black",1.75);
    p.face([[-38,0,64],[-54,0,59],[-49,0,40],[-32,0,51]],"shade",1.8);
    toyProfile(p,hull,10,"white");
    const tip=profile([24,92],[
      [[46,96],[59,94],[50,80]],
      [[46,74],[42,71],[38,67]],
      [[37,80],[33,86],[24,92]]
    ]);
    p.face(tip.map(([x,z])=>[x,10,z]),"black",1.3);
    p.line(curve([33,10,62],[35,10,67],[29,10,87],[17,10,90]),1.2);
    p.face(ring([5,11,70],12,"xz"),"white",1.8);
    p.face(ring([5,11,70],8,"xz"),"black",1.25);
    p.face(ring([8,11,74],1.8,"xz"),"white",.3);
    const wing=profile([-8,57],[
      [[-14,38],[-54,28],[-39,45]],
      [[-28,57],[-25,64],[-8,57]]
    ]);
    p.face(wing.map(([x,z])=>[x,11,z]),"stone",1.65);
    p.line([[-29,11,68],[-18,11,73]],1.45);
  }
  function handle(p,t){
    const rot=.37*t, c=Math.cos(rot),s=Math.sin(rot);
    const bend=(x,y,z)=>[3+x*c+z*s,-4+y,94-x*s+z*c];
    const pts=[[0,0,0],[10,0,6],[21,0,4],[39,0,-8],[57,0,-19],[70,0,-21]].map(v=>bend(...v));
    p.tube(pts,4.6);p.tube(pts.slice(-2),6.3,ink);
    p.face(ring([3,-3,94],5,"xz"),"white",1.45);p.face(ring([3,-3,94],1.8,"xz"),"black",1);
  }
  function looseTire(p,w,t){
    p=p.shift(58+8*w*Math.sin(3*Math.PI*t),9,0);
    toyProfile(p,Array.from({length:40},(_,i)=>[28*Math.cos(tau*i/40),29+28*Math.sin(tau*i/40)]),8,"shade");
    p.face(ring([0,8,29],16,"xz"),"night",1.6);p.face(ring([2,8,29],10.5,"xz"),"white",1.2);
    for(let k=0;k<18;k++){
      const a=k*tau/18+w*.4;p.line([[22*Math.cos(a),8,29+22*Math.sin(a)],[26*Math.cos(a+.06),8,29+26*Math.sin(a+.06)]],1.15);
    }
  }
  function bucket(p,h){
    p=p.shift(0,0,h);
    p.cyl(0,0,0,10,14,20,["mid","stone"],1.7);p.cyl(0,0,18,15,15,3,["black","white"],1.4);
    p.tube(curve([-13,0,19],[-12,0,46],[13,0,46],[13,0,19]),1.45);
    p.face([[0,11,7],[5,11,11],[3,11,14],[-2,11,10]],"white",.9);
  }
  function umbrellas(p,t,w){
    for(const [i,x,y,height] of [[0,-10,0,89],[1,3,-3,102],[2,12,4,83]]){
      const d=(i-1)*7+w*Math.sin(t*tau*2+i)*5;
      p.tube([[x,y,37],[x+d,y,height-4]],2.2);
      p.tube(curve([x+d,y,height-6],[x+d,y,height+9],[x+d+13,y,height+8],[x+d+12,y,height-2]),2.7);
      p.face([[x,y,38],[x+d-4,y,height-19],[x+d,y,height-14],[x+d+5,y,height-24],[x+3,y,38]],i===1?"hatch":"white",1.5);
    }
  }
  function swings(p,t,w){
    for(const [i,x] of [-54,52].entries()){
      const a=w*.38*Math.sin(t*tau*1.4+(i?0:1.4)),y=111*Math.sin(a),z=143-111*Math.cos(a);
      for(const u of [x-15,x+15]){p.tube([[u,0,141],[u,y,z+2]],2.3);p.face(ring([u,0,142],3,"xz"),"white",1);}
      p.box(x-20,y-10,z-3,40,20,6,["mist","black","black"],1.65);
    }
  }
  function mills(p,t,w){
    for(const [i,[x,y,z,s]] of [[-46,2,64,19],[5,-1,78,24],[52,2,60,17]].entries()){
      const phase=i*.7+(w?t*tau*(i+2):0);
      const xy=(r,h,a)=>[x+r*Math.cos(a)-h*Math.sin(a),y,z+r*Math.sin(a)+h*Math.cos(a)];
      for(let k=0;k<4;k++){const a=phase+k*tau/4;p.face([[x,y,z],xy(s,-s*.3,a),xy(s*.84,s*.55,a),xy(s*.3,s*.46,a)],"white",1.65);p.face([[x,y+.4,z],xy(s*.84,s*.55,a),xy(s*.33,s*.16,a)],"black",.85);}
      p.face(ring([x,y+1,z],2.2,"xz"),"white",1.3);
    }
  }
  function tick(p,point,s=1){
    const [x,y]=p.p(point),c=p.c;c.beginPath();
    for(const [dx,dy] of [[-8,-4],[-4,-9],[2,-9]]){c.moveTo(x+dx*s,y+dy*s);c.lineTo(x+dx*s*1.6,y+dy*s*1.6);}
    c.strokeStyle=ink;c.lineWidth=1.45;c.stroke();
  }
  function turnPage(p, t) {
    const [u,v] = p.p([-39,4,28]);
    const amount = Math.sin(t * Math.PI);
    const edge = -19 * Math.cos(t * Math.PI);
    const c=p.c;
    c.save();
    c.translate(u,v-33);
    c.globalAlpha=Math.min(1,amount*4);
    stroke2(c,[[0,12],[edge,9-amount*5],[edge*1.14,-17-amount*8],[0,-9]],"white",1.25);
    for(const y of [-5,-1,3,7])stroke2(c,[[edge*.17,y],[edge*.79,y-3-amount*5]],null,.66);
    c.restore();
  }
  function movement(c,id){return new Pen(c,origins[id]);}
  function wave(t){return Math.sin(t*Math.PI);}
  function draw(c,pose,motions){
    const pen=id=>movement(c,id),time=id=>motions.get(id)||0;
    const wt=pose.weight,press=wt<.23?Math.sin(wt/.23*Math.PI/2):wt<.77?(1-(wt-.23)/.54)*Math.cos((wt-.23)/.54*tau):0;
    const horseT=time("horse"), landing=Math.max(0,Math.min(1,(wt-.77)/.23));
    const bob=wave(horseT)*Math.sin(2*tau*horseT)+Math.sin(landing*tau)*(1-landing);
    const pump=pose.clog<=1?pose.clog:pose.clog-1;
    handle(pen("clog"),wave(pump));umbrellas(pen("parasols"),time("parasols"),wave(time("parasols")));
    looseTire(pen("tires"),wave(time("tires")),time("tires"));
    horse(pen("horse"),bob);rocket(pen("rocket"),wave(time("rocket"))*Math.sin(time("rocket")*tau*1.5));
    seesaw(pen("weight"),press);bucket(pen("bucket"),wave(time("bucket"))*24);
    swings(pen("swings"),time("swings"),wave(time("swings")));mills(pen("wheels"),time("wheels"),wave(time("wheels")));
    for(const [id,t] of motions){
      const p=pen(id),w=wave(t);
      if(id==="listener"||id==="parasols")tick(p,id==="listener"?[-15,45,141]:[0,0,106],w);
      if(id==="bench"){
        turnPage(p,t);
        const q=[-39+98*t,6+11*t,33+3*Math.abs(Math.sin(tau*2*t))-27*Math.max(0,(t-.78)/.22)];
        p.face(ring(q,3.8,"xz"),"white",1.7);p.line([q,[q[0]+1,q[1],q[2]+6]],1.2);
      }
      if(id==="bucket"&&w>.1){p.cyl(0,0,0,10,7,Math.min(12,23*w),["stone","mist"],1);}
      if(id==="rocket")tick(p,[-49,0,61],w);
      if(id==="horse"&&Math.abs(bob)>.4)tick(p,[45,4,98+6*bob],.6);
      if(id==="fountain"){
        const water=curve([3,-5,87],[1,-1,109],[-8,3,109],[-6,6,75]);p.tube(water.slice(0,Math.max(2,Math.round(water.length*Math.min(1,3*w)))),1.1);
        p.line(ring([-6,6,75],3+6*w,"xy",28).slice(3,24),1.3);
      }
      if(id==="gate"){
        p.tube([[-2,4,31+5*w],[15,4,31+5*w]],2.4);
        for(let k=0;k<Math.floor(t*8);k++)p.face(ring([10+(k%2)*5,-5-k*6,.5],1.7,"xy",18,3.4),"black",.7);
      }
      if(id==="hose")for(let i=0;i<6;i++){
        const k=(t*1.4+i/6)%1;p.face(ring([41+18*k,10+39*k,5+20*Math.sin(Math.PI*k)],1.7,"xz",15,2.8),"white",1);
      }
      if(id==="tools"){
        const q=p.shift(4,0,23+37*w),angle=w*2.8+.4;
        const a=([x,z])=>[x*Math.cos(angle)-z*Math.sin(angle),0,x*Math.sin(angle)+z*Math.cos(angle)];
        q.face([[-15,-2],[4,-2],[7,-7],[14,-7],[10,-2],[13,1],[18,-2],[16,4],[8,5],[4,2],[-15,2]].map(a),"white",1.65);
      }
    }
    return {press,bob};
  }
  window.ParkProps={draw,boardHeight};
})();
