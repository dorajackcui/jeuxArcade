import {lerp,atan2,hypot,min,clamp,smooth,mod,tau,PI,sin} from '../core/math.js';

// A route can cross multiple platforms, but has one metre-based gait.
// Positions are analytic, including easing into a wait and beginning to
// turn a fraction of a second before the feet settle on a station mark.
const short=a=>mod(a+PI,tau)-PI;
export const between=(a,b,u)=>a+u*short(b-a);
function accelerate(proportion,easeIn,easeOut){
  const k=1/(1-.5*(easeIn+easeOut));
  const p=proportion;
  if(p<easeIn)return k*p*p/(2*easeIn);
  if(p>1-easeOut)return 1-k*(1-p)*(1-p)/(2*easeOut);
  return k*(p-easeIn*.5);
}
export function walk(site,keys,options={}){
  const {stride=1.134,scale=1}=options;
  let length=0;
  const knots=keys.map(([u,x,y,z,yaw],i)=>{
    const prev=keys[i-1];
    const dx=prev?x-prev[1]:0,dz=prev?z-prev[3]:0;
    const gap=hypot(dx,dz);
    length+=gap;
    const angle=gap>.001?atan2(dx,dz):null;
    const grade=gap>.01?(y-prev[2])/gap:0;
    return {u,x,y,z,yaw,gap,length,angle,grade};
  });
  for(let i=0;i<knots.length;i++){
    const a=knots[i],q=knots[i+1],p=knots[i-1];
    a.from=a.yaw??a.angle??q?.angle??p?.to??0;
    a.to=a.yaw??q?.angle??a.from;
  }
  function at(v){
    if(v<knots[0].u||v>knots.at(-1).u)return null;
    let i=1;
    while(i<knots.length-1&&v>knots[i].u)i++;
    const a=knots[i-1],d=knots[i],next=knots[i+1];
    const dt=d.u-a.u;
    const p=clamp((v-a.u)/dt),e=min(.361,.319/dt);
    const enter=a.gap===0?e:0,leave=!next?.gap?e:0;
    const f=accelerate(p,enter,leave);
    const sample=(x,y)=>lerp(x,y,f);
    const pos=[sample(a.x,d.x),sample(a.y,d.y),sample(a.z,d.z)];
    const dist=sample(a.length,d.length);
    const yaw1=between(a.from,a.to,.5+.5*smooth(0,e,p));
    const yaw2=between(d.from,d.to,.5*smooth(1-e,1,p));
    const yaw=between(yaw1,yaw2,smooth(.08,.92,p));
    const moving=d.gap===0?0:min(1,enter?p/enter:1,leave?(1-p)/leave:1);
    const base={step:dist/(stride*scale),moving,stride,grade:d.grade};
    return {site:site.child(...pos,yaw),scale,base,x:pos[0],y:pos[1],z:pos[2],yaw,dist};
  }
  return at;
}

// A flight is sampled in treads, not metres. The planted boot remains
// on the centre of one tread during the whole transfer of weight.
export function flight(count,width,rise,q){
  const u=q*count,h=rise/count,r=width/count;
  const feet=[-1,1].map(k=>{
    const w=mod(u+(k>0?1:0),2);
    const move=clamp(w-1),a=smooth(0,1,move);
    return [k*.121,(1-w+2*a)*h+sin(move*PI)*.164,(.5-w+2*a)*r];
  });
  return {feet,step:u*.5,moving:1,drop:.036-.5*h};
}
