import {eyeOf} from '../view/frames.js';
import {abs,cos,sin,smooth,deg,max,min,hypot,clamp,mod} from '../core/math.js';

// The audience is either standing at the lens, or looking down into a
// miniature. In the latter case keep the ear close to the subject, not
// several hundred metres behind the ortho plane.
export function field(g,travel,t,descriptor=null){
  const {cameraState:v,cfg,herd}=g;
  const [x,y,z]=v.lens?eyeOf(v):[v.x,v.y+min(18,v.span*.093),v.z];
  const angle=v.yaw*deg,co=cos(angle),si=sin(angle);
  const pos=(a,b,c)=>[a-x,b-y,c-z];
  function sound(p,d=24,k=2){
    const [u,h,w]=p;
    const l=hypot(u,h,w);
    return {level:1/(1+(l/d)**k),pan:.873*(u*co-w*si)/max(l,3),d:l};
  }
  const cars=travel.cars.map(c=>{
    const {x:a,y:b,z:d,si:s,co:n}=c.pose.center;
    const l=clamp((x-a)*s+(z-d)*n,c.id?-14:-20,14);
    const m=sound(pos(a+l*s,b+1.85,d+l*n),32);
    return {...m,s:c.chain,v:abs(c.speed),open:c.open,wait:c.wait,
      place:c.place,inside:m.d<2.36&&l>=-14,
      bridge:g.way.route.bridges.some(([a,b])=>c.chain+13>a&&c.chain-13<b)};
  });
  const cabin=travel.lift;
  const lift=sound(pos(...cabin.pose.local(0,2.11,0)),39);
  const tower=Math.min(...g.line.supports.map(q=>abs(q.s-cabin.s)));
  Object.assign(lift,{v:abs(cabin.speed),s:cabin.s,open:cabin.open,tower,
    inside:lift.d<5.871,place:cabin.place});
  const inside=cars.some(c=>c.inside)?2:lift.inside?1:0;
  const near=(a,b,w,r)=>sound(pos(a,b,w),r);
  const river=near(29,785,-1349,58);
  const creek=near(-1208,1545,-482,32);
  const falls=near(-223,918,-938,193);
  const arch=near(-860,1589,314,24);
  const towerA=near(10.26,823,-1273,126);
  const towerB=near(-987,1664,2235,94);
  const terrace=near(-923,1581,-27,29);
  const inn=near(-865,1641,1955,29);
  const animals=cfg.snowCover<.585;
  const sheep=near(...g.sites.ram.p(0,.66,0),16);
  const cows=herd.map(({x:a,y:b,z:c})=>near(a,b+1,c,19));
  const loudest=sources=>sources.reduce((a,b)=>a.level>b.level?a:b);
  const bell=loudest([towerA,towerB]),brook=loudest([falls,creek,river,arch]);
  const cow=loudest(cows);
  const rain=cfg.rain||0,wind=cfg.wind;
  const roof=inside?.438:1;
  const night=smooth(.283,.073,cfg.sun);
  const summer=1-.819*cfg.snowCover;
  const city=max(terrace.level,inn.level,bell.level);
  const daylight=(1-night)*summer*(1-rain*.8);
  const open=clamp(.68+.63*smooth(1300,2021,y)+.22*smooth(19,282,v.span),.53,1.48);
  return {
    t,phase:travel.seconds,descriptor,inside,cars,lift,cow,animals,sheep,bell,
    wind:wind*roof*open*(.803+.154*cos(t*.853)+.147*sin(t*.573)+.091*sin(t*2.321)),rain,pan:brook.pan,water:brook.level*roof,
    night:night*summer*(1-rain)*roof,daylight:daylight*roof,city,terrace:terrace.level,
    seed:mod(Math.floor(x*.23+z*.047),97)
  };
}
