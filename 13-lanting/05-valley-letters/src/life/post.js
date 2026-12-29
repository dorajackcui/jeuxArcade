// Last leg. The same yellow prop changes hands once at the rollers.
// Everything from the warehouse step to the porch shares the depot clock.
import {PI,sin,cos,smooth,lerp,ramp,max,min,tau,vecMix} from '../core/math.js';
import {postbag} from '../rail/transit.js';
import {bag} from '../town/street.js';
import {groundAt} from '../stations/garden.js';
import {stairLow,stairTop,upperFloor} from '../stations/terminus.js';
import {walk,flight,between} from './route.js';

const Q=PI*.5;
const H=.563;
const take=1036;
const back=2278;
function waypoints({sites:{village:m,depot:d,inn:i},freight,atlas}){
  const ground=groundAt({atlas},m),hill=groundAt({atlas},i);
  const local=(s,u,x,y,z,a)=>[u,...m.inside(...s.p(x,y,z)),a==null?null:a+s.yaw-m.yaw];
  const D=(...p)=>local(d,...p);
  const I=(...p)=>local(i,...p);
  const y=ground.height(-7.953,28.072)+.009;
  const top=hill.height(0,8.249);
  const beside=freight.hold+postbag.x;
  const corner=[beside,.735,-1.772,0];
  const keys=[
    D(0,6.361,.568,-3.998,Q),D(1019,6.361,.568,-3.998,Q),
    D(1020,6.361,.568,-3.998,.344),D(1025.2,6.361,.568,-3.998,.344),
    D(1026.168,6.773,.568,-2.743,-.411),D(1026.846,6.691,.57,-2.38,0),
    D(1027.355,6.676,.734,-2.058,0),
    D(1027.979,...corner),D(1036.356,...corner),
    D(1037.259,beside,.735,-2.167,0),
    D(1037.788,beside,.566,-2.544,0),
    D(1038.338,beside,.566,-2.829,0),
    D(1039.862,beside,.566,-2.829,0),
    D(1040.871,beside,.566,-2.829,Q),
    D(1042.196,7.971,.566,-2.688),
    D(1043.093,8.527,.566,-2.312,0),
    D(1043.803,8.527,.814,-1.785,0),
    D(1044.407,8.527,1.086,-1.432,0),
    D(1048.28,8.527,1.086,2.01,0),
    D(1048.896,8.527,.812,2.391,0),
    D(1049.53,8.516,.566,2.924,0),
    D(1050.312,8.004,.566,3.547),
    D(1052.262,5.922,.566,3.887),D(1054.317,4.42,.571,6.371),
    [1056.91,4.367,H,-9.214,0],[1076.411,4.365,H,14.363,0],
    [1079.011,5.811,H,17.13,0],[1080.397,5.817,H,stairLow,0],
    [1096.278,5.817,upperFloor,stairTop,0],
    [1097.753,5.719,upperFloor,30.931,-.282],[1098.561,4.917,upperFloor,31.327,-Q],
    [1101.173,1.974,upperFloor,31.411],
    [1104.476,-1.332,upperFloor,29.393],
    [1108.113,-5.563,upperFloor+.019,29.161,-Q],
    [1111.562,-7.977,y,29.161,-Q],
    [1113.122,-9.376,ground.height(-9.376,28.257),28.257],
    [1115.614,-10.673,ground.height(-10.673,25.941),25.941],
    I(1117.623,0,top,8.249,PI),I(1120.459,0,.024,6.453,PI),
    I(1121.251,-.184,.024,5.705,-2.477),I(1122.213,-.955,.024,5.663,-Q),
    I(1123.613,-2.382,.024,5.665,-1.795),I(1124.10,-2.563,.024,5.612,PI),
    I(1129.075,-2.563,.024,5.612,PI),I(1130.693,-2.421,.024,5.855,-2.312),
    I(1139.244,-2.421,.024,5.855,-2.312)
  ];
  return {keys,y,top};
}

const porch=[-2.563,.447,4.919];
function parcelPose(w,p,d,i,freight){
  const u=w.site,offset=freight.hold+postbag.x;
  const stow=smooth(1124.984,1127.317,p);
  const up=smooth(take,1036.64,p),slide=smooth(1036.313,1037.545,p),lower=smooth(1037.616,1039.357,p);
  const standing=u.inside(...d.p(offset,.945+postbag.y,postbag.z+.29));
  let step=w.base.moving*sin(w.base.step*tau*2)*.022;
  const carry=[.011*w.base.moving*sin(w.base.step*tau),.594+step,.471];
  let pos;
  if(p>=1124){
    pos=vecMix(carry,u.inside(...i.p(...porch)),stow);
  }else if(p<1040){
    pos=[standing[0]*(1-slide),lerp(1.172+.112*up,carry[1],lower),
      lerp(.89,.642,slide)+.018*sin(up*PI)];
    if(p<=take)pos=standing;
    if(lower>0)pos[2]=lerp(.642,carry[2],smooth(.22,1,lower));
  }else pos=carry;
  const yaw=between(postbag.yaw+d.yaw-u.yaw,PI,slide);
  const loadPoint=(x,y,z)=>[pos[0]+cos(yaw)*x+sin(yaw)*z,pos[1]+y,pos[2]-sin(yaw)*x+cos(yaw)*z];
  const grip=(smooth(1034.02,1035.941,p)-smooth(1127.53,1128.713,p));
  const hands=[-1,1].map(k=>[...loadPoint(-.349*k,.234,.052+.106*(1-lower)),grip]);
  return {site:u.child(...pos,yaw),pos,yaw,hands,stow,lean:(.277*(1-slide)-.162*slide*(1-lower)-.032*lower)*grip+.311*stow*grip};
}
export function note(b,colour=0xf9eac1){
  b.box(0,0,0,.286,.179,.019,colour,0,0,0,28);
  for(const k of [-1,1])b.beam([.142*k,.085,.013],[0,-.004,.013],.012,0xb28f6a);
  b.box(-.097,.033,.015,.051,.058,.012,0xc5472f);
  b.box(0,-.036,.013,.102,.013,.01,0x956742);
  b.box(-.031,-.061,.013,.083,.008,.01,0x956742);
}

export function rounds(ctx){
  const {village:m,inn:i,depot:d}=ctx.sites;
  const {keys,y,top}=waypoints(ctx);
  const way=walk(m,keys);
  const home=i.child(...porch);
  return phase=>{
    const returning=phase>back*.5;
    const u=returning?max(0,back-phase):phase;
    const w=way(u);
    const r=w.base;
    if(u>=1080.397&&u<=1096.278){
      const q=ramp(1080.397,1096.278,u);
      Object.assign(r,flight(27,stairTop-stairLow,upperFloor-H,q));
    }
    if(u>=1108.113&&u<=1111.562)Object.assign(r,flight(4,2.414,y-upperFloor,ramp(1108.113,1111.562,u)));
    if(u>=1117.623&&u<=1120.459)Object.assign(r,flight(5,1.796,.023-top,ramp(1117.623,1120.459,u)));
    if(returning){
      // Turn on the spot before running back down to the next train.
      const turn=smooth(1148.414,1153.342,phase)-smooth(1253.024,1258.351,phase);
      w.site=w.site.child(0,0,0,PI*turn);
      if(r.feet)r.feet=r.feet.reverse().map(([x,y,z])=>[-x,y,-z]);
      else r.step=-r.step;
      r.grade=-r.grade;
    }
    const carrying=phase>=take&&phase<1127.317;
    const delivered=phase>=1127.317&&phase<1702;
    const work=phase>=1034&&phase<=1129?parcelPose(w,phase,d,i,ctx.freight):null;
    const waiting=u<1019;
    const takeAim=smooth(1031.724,1034,u)-smooth(1037.611,1039.317,u);
    const rest=phase>1127&&phase<1152;
    const ready=smooth(1020,1025,u)-smooth(1031,1032,u);
    const pass=smooth(1129.223,1131.831,phase)-smooth(1132.533,1134.211,phase);
    const letterP=i.p(...vecMix([-2.605,1.041,5.148],[-2.986,1.042,5.373],pass));
    const pose={
      ...r,hands:work?.hands,lean:work?.lean??(waiting?.162:0),
      nod:waiting?.236:rest?.197:.065-.11*takeAim+.023*ready,
      turn:rest?.294:-ready*.848,
      wave:smooth(1137,1137.698,phase)-smooth(1140.193,1141.061,phase)
    };
    if(phase>1128&&phase<1134.721){
      const reach=smooth(1128.1,1129.215,phase)-smooth(1132.024,1134.356,phase);
      const [x,y,z]=w.site.inside(...letterP);
      pose.hands=[null,[x+.051,y-.041,z-.038,reach]];
      pose.lean=.237*reach;
    }
    if(waiting)pose.hands=[[-.185,.982,.367],[.183,.981,.387]];
    return {w,pose,work,letterP,waiting,pass,bag:carrying?work.site:delivered?home:null};
  };
}

export function post(cast,ctx,frames){
  const {inn:i,depot:d,village:m}=ctx.sites;
  const route=ctx.courier=rounds(ctx);
  cast.cue((play,{phase},t,view,b)=>{
    const {w,pose,letterP,bag:parcel}=route(phase);
    play(w.site,'post',pose,1,.248);
    const inSight=s=>view.ortho?Math.hypot(view.pivot.x-s.p()[0],view.pivot.z-s.p()[2])<314:
      view.camera.position.distanceToSquared({x:s.p()[0],y:s.p()[1],z:s.p()[2]})<541*541;
    if(parcel&&inSight(parcel))b.matrix(parcel.matrix,g=>bag(g,postbag.size));
    const receive=smooth(1130.36,1131.86,phase)-smooth(1133.637,1135.481,phase);
    const read=smooth(1133.617,1135.466,phase)-smooth(1562,1565,phase);
    const elder=i.child(-3.384,-.018,4.903,.318);
    const p=elder.inside(...letterP);
    const page=vecMix(p,[.023,.971,.427],read);
    const smile=smooth(1135,1135.593,phase)-smooth(1137.429,1138.207,phase);
    play(elder,'plum',{sitting:true,turn:.389-.301*read,nod:.16*(read-.81*receive),
      tilt:.074*sin(t*1.036),wave:smile,
      hands:[[page[0]-.13,page[1]-.014,page[2]+.05,read*(1-smile)],
        [(page[0]+lerp(-.054,.136,read))/.94,(page[1]-.031)/.94,(page[2]-.012)/.94,min(1,read+receive)]]},
      .94,.89);
    if(phase>=1129.016&&phase<1564&&inSight(elder))b.matrix(elder.matrix,g=>
      g.pose(...page,.036-read*.47,lerp(-.936,.081,read),.081,.97,note));
  });
  Object.assign(frames,{
    handsFull:d.camera([5.431,2.46,-.026],[6.553,2.017,-1.233],54.57),
    collection:d.camera([4.328,2.931,-.499],[6.587,1.901,-1.724],46.812),
    pickup:d.camera([4.435,2.15,-2.626],[6.647,1.935,-1.537],48.311),
    returnMail:d.camera([6.824,2.234,3.384],[8.33,2.246,-.376],41.785),
    walkM:m.camera([2.948,1.734,7.841],[4.368,1.467,3.041],42.105),
    stepsM:m.camera([6.644,6.971,30.901],[5.861,4.383,25.749],48.365),
    porterM:m.camera([.754,6.851,33.012],[1.271,6.194,30.427],54.696),
    destination:i.camera([-5.173,1.616,7.301],[-2.923,1.104,5.201],42.847),
    dear:i.camera([-1.033,1.272,5.972],[-2.837,1.072,5.123],41.388),
    handover:i.camera([-4.556,1.211,6.401],[-2.976,1.111,5.232],43.484),
    letter:i.camera([-3.776,1.063,6.081],[-3.263,.984,4.941],45.782)
  });
}
