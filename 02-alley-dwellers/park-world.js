/* The park uses one orthographic camera. A model unit has the same projected
   length on each axis. Real curves and inclined equipment keep their own slope. */
(() => {
  "use strict";
  const C = Math.sqrt(3) / 2;
  const tau = Math.PI * 2;
  const ink = "#151515", paper = "#fff";
  const project = ([x,y,z = 0]) => [768 + (x-y)*C, (x+y)/2-z];
  const ground = (u,v) => [v+(u-768)/(2*C), v-(u-768)/(2*C), 0];
  const add = (a,b) => a.map((n,i)=>n+b[i]);
  function turn([x,y,z], quarter) {
    return [[x,y,z],[-y,x,z],[-x,-y,z],[y,-x,z]][(quarter+4)%4];
  }
  const origins = {
    rider:ground(680,407), weight:ground(250,686), horse:ground(410,640),
    rocket:ground(575,665), swings:ground(779,825), fountain:ground(512,807),
    clog:ground(1262,259), ticket:ground(229,307), parasols:ground(85,361),
    moth:ground(1307,472), listener:ground(1438,475), bench:ground(905,203),
    tires:ground(1053,423), wheels:ground(1100,841), tools:ground(1326,940),
    shed:ground(1495,839), gate:[849,1095,0]
  };
  origins.bucket = add(origins.rider,[502,-76,7]);
  origins.hose = add(origins.shed,[-62,60,0]);
  const at = (id,p) => project(add(origins[id],p));
  function random(seed) {
    return () => { seed = (Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296; };
  }
  function ring(center,radius,plane="xy",count=40,second=radius) {
    return Array.from({length:count},(_,i)=>{
      const a=tau*i/count, x=Math.cos(a)*radius, y=Math.sin(a)*second;
      return add(center, plane==="xy"?[x,y,0]:plane==="xz"?[x,0,y]:[0,x,y]);
    });
  }
  function interp(a,b,t) { return a.map((n,i)=>n+(b[i]-n)*t); }
  function curve(a,b,c,d,n=15) {
    return Array.from({length:n+1},(_,i)=>{
      const t=i/n, u=1-t;
      return a.map((v,j)=>u*u*u*v+3*u*u*t*b[j]+3*u*t*t*c[j]+t*t*t*d[j]);
    });
  }
  // Textures are ink on white paper, including all intermediate tones.
  const patternCache=new WeakMap();
  function paint(c,tone) {
    if(tone==="white"||!tone)return paper;
    if(tone==="black")return ink;
    if(tone[0]==="#")return tone;
    let bank=patternCache.get(c);
    if(!bank){bank=new Map();patternCache.set(c,bank);}
    if(bank.has(tone))return bank.get(tone);
    const tile=document.createElement("canvas");
    const size={mist:12,stone:8,mid:6,shade:5,hatch:8,night:9,dust:23}[tone]||6;
    tile.width=tile.height=size;
    const g=tile.getContext("2d");g.fillStyle=tone==="night"?ink:paper;g.fillRect(0,0,size,size);
    g.fillStyle=tone==="night"?paper:ink;
    if(tone==="hatch"){
      g.strokeStyle=ink;g.lineWidth=.95;g.beginPath();
      for(let i=-1;i<2;i++){g.moveTo(i*size,0);g.lineTo((i+1)*size,size);}g.stroke();
    }else if(tone==="dust"){
      for(const [x,y,w] of [[1,4,1],[16,15,1.3],[11,19,1],[19,6,1]])g.fillRect(x,y,w,1);
    }else{
      const d=tone==="shade"?2:1;
      g.fillRect(1,1,d,d);
      if(tone==="mid"||tone==="shade"||tone==="stone"||tone==="night")g.fillRect(size-1,size-1,1,1);
    }
    const p=c.createPattern(tile,"repeat");bank.set(tone,p);return p;
  }
  function stroke2(c,pts,fill,width=1.7,colour=ink) {
    if(!pts.length)return;
    c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);
    if(fill){c.closePath();c.fillStyle=paint(c,fill);c.fill();}
    if (width) {
      // Keep a broad silhouette when scaled to the journal, and leave pen
      // scratches thinner than structural edges. The path centre stays fixed.
      c.lineWidth = width < 1.3 ? width * 1.32 : width * 1.56;
      c.strokeStyle = colour;
      c.lineCap = c.lineJoin = "round";
      c.stroke();
    }
  }
  class Pen {
    constructor(c,origin=[0,0,0],quarter=0){this.c=c;this.origin=origin;this.q=quarter;}
    world(p){return add(this.origin,turn(p,this.q));}
    p(a){return project(this.world(a));}
    shift(x,y,z=0,q=0){return new Pen(this.c,this.world([x,y,z]),(this.q+q+4)%4);}
    face(points,fill="white",w=1.7){stroke2(this.c,points.map(p=>this.p(p)),fill,w);}
    line(points,w=1.35,colour=ink){stroke2(this.c,points.map(p=>this.p(p)),null,w,colour);}
    tube(points,d=5,interior=paper){this.line(points,d+2.8);this.line(points,d,interior);}
    box(x,y,z,a,b,h,tones=["white","stone","mist"],w=1.7){
      const vx=turn([1,0,0],this.q), vy=turn([0,1,0],this.q);
      const X=x+a,Y=y+b,Z=z+h, sx=vx[0]+vx[1]>0?X:x, sy=vy[0]+vy[1]>0?Y:y;
      this.face([[x,sy,z],[X,sy,z],[X,sy,Z],[x,sy,Z]],tones[2],w);
      this.face([[sx,y,z],[sx,Y,z],[sx,Y,Z],[sx,y,Z]],tones[1],w);
      this.face([[x,y,Z],[X,y,Z],[X,Y,Z],[x,Y,Z]],tones[0],w);
    }
    cyl(x,y,z,r0,r1,h,tones=["white","stone"],w=1.6){
      const a=ring([x,y,z],r0), b=ring([x,y,z+h],r1);
      const pts=a.map(p=>this.p(p));
      let left=0,right=0;
      pts.forEach(([u],i)=>{if(u<pts[left][0])left=i;if(u>pts[right][0])right=i;});
      let near=[];for(let j=0;j<=20;j++)near.push((right+j)%40);
      if(!near.includes(left)||pts[near[10]][1]<this.p([x,y,0])[1]-z)near=Array.from({length:21},(_,j)=>(right-j+40)%40);
      this.face([...near.map(i=>a[i]),...near.slice().reverse().map(i=>b[i])],tones[1],w);
      this.face(b,tones[0],w);
    }
    text(label,p,size,plane="xz",colour=ink) {
      const c=this.c, a=this.p(p), ex=this.p(add(p,plane==="xz"?[1,0,0]:[0,-1,0])), down=this.p(add(p,[0,0,-1]));
      c.save();c.transform(ex[0]-a[0],ex[1]-a[1],down[0]-a[0],down[1]-a[1],a[0],a[1]);
      c.fillStyle=colour;c.font="bold "+size+"px serif";c.textBaseline="alphabetic";c.fillText(label,0,0);c.restore();
    }
  }
  const slide = {
    deck:186, stairX:-161, stairNear:247, stairFar:41, steps:13, width:43,
    stair(t){return [this.stairX,this.stairNear+(this.stairFar-this.stairNear)*t,5+(this.deck-5)*t];},
    trough(t){const s=Math.min(1,t/.95), drop=s*s*(3-2*s);return [8+404*t,0,this.deck-172*drop-6*t];}
  };
  function hull(points){
    const a=points.slice().sort((p,q)=>p[0]-q[0]||p[1]-q[1]);
    const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
    function side(list){const h=[];for(const p of list){while(h.length>1&&cross(h[h.length-2],h[h.length-1],p)<=0)h.pop();h.push(p);}return h.slice(0,-1);}
    return side(a).concat(side(a.slice().reverse()));
  }
  function bounds(points,pad=0){const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);const x=Math.min(...xs)-pad,y=Math.min(...ys)-pad;return [x,y,Math.max(...xs)+pad-x,Math.max(...ys)+pad-y];}
  const geometry={C,tau,ink,paper,project,ground,add,at,origins,turn,random,ring,curve,interp,Pen,stroke2,slide,hull,bounds};
  window.ParkWorld=geometry;
})();
