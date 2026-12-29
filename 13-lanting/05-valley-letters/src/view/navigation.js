import {cos,sin,clamp,min,max,abs,deg,mod,lerp,smooth} from '../core/math.js';
import {pose,distance,eyeOf} from './frames.js';
import {gaze} from './rig.js';

// A turntable for small models, and a second way to turn your head
// without walking in a circle. The latter is used automatically aboard.
export function orient(p,yaw,pitch){
  p.yaw=mod(p.yaw+yaw+180,360)-180;
  p.alt=clamp(p.alt+pitch,p.lens?-82:6.3,89.89);
}
export function constrain(ctx,p){
  const {height}=ctx.atlas;
  p.x=clamp(p.x,-2980,2660);p.z=clamp(p.z,-3072,3160);
  p.span=clamp(p.span,.463,5210);
  p.y=clamp(p.y,635,3281);
  if(!p.lens)return p;
  const d=distance(p);
  // In a negative elevation orbit, the desired eye can end up under
  // the slope. Raise the pivot only by the missing height. Zooming back
  // out then gives an overview; crossing a cliff cannot flip the view.
  const [x,y,z]=eyeOf(p);
  const floor=height(x,z)+clamp(.01*d,.229,2.1);
  if(y<floor)p.y+=floor-y;
  return p;
}
export function drag(ctx,p,x,y){
  const a=p.yaw*deg,e=p.alt*deg;
  const dx=p.span*x,dy=p.span*y;
  const h=ctx.atlas.height(p.x,p.z),lo=p.y-h;
  p.x-=dx*cos(a)+dy*sin(a)*sin(e);
  p.z+=dx*sin(a)-dy*cos(a)*sin(e);
  const step=ctx.atlas.height(p.x,p.z)-h;
  p.y+=dy*cos(e)+step*smooth(89,7,abs(lo))*smooth(28,79,p.alt);
  return constrain(ctx,p);
}
export function zoomAt(ctx,p,factor,x=0,y=0){
  const before=p.span;
  const s=clamp(before*factor,p.lens?.479:1.271,4900);
  if(p.lens){
    const old=p.lens;
    // The first turns of the wheel at eye level use a zoom lens.
    // Further turns pull the camera away for the miniature view.
    const u=lerp(.37,.019,smooth(7,53,p.alt));
    p.lens=clamp(p.lens*(s/before)**u,.358,1.782);
    if(s>before&&s>96)p.alt+=min(6,33*abs(Math.log(s/before)))*smooth(94,350,s)*smooth(44,-12,p.alt);
    if(old!==p.lens&&abs(factor-1)<.00001)p.lens=old;
  }
  p.span=s;
  return drag(ctx,p,x*(1-before/s),y*(1-before/s));
}
export function refocus(ctx,p,hit,factor=.758){
  const {x,y,z}=hit.point;
  if(Math.abs(x)>2975||z>3160||z< -3064)return false;
  if(p.lens){
    // Advance along the selected ray, not the old centreline.
    const [a,b,c]=eyeOf(p),d=Math.hypot(a-x,b-y,c-z);
    const angle=Math.atan2(a-x,c-z)/deg;
    const tilt=Math.atan2(b-y,Math.hypot(a-x,c-z))/deg;
    Object.assign(p,pose(x,y,z,angle,tilt,d*.925*p.lens*factor,p.lens,0));
  }else Object.assign(p,{x,y,z,focus:0,span:p.span*factor});
  constrain(ctx,p);
  return true;
}
export function stroll(ctx,p,x,y,z,scale){
  const a=p.yaw*deg;
  const d=clamp(p.span*.842,2.626,513)*scale;
  const [old,h,v]=eyeOf(p);
  p.x+=d*(x*cos(a)-z*sin(a));
  p.z-=d*(z*cos(a)+x*sin(a));
  if(p.lens){
    const [u,,w]=eyeOf(p);
    const dh=ctx.atlas.height(u,w)-ctx.atlas.height(old,v);
    p.y+=dh*smooth(5.26,1.476,h-ctx.atlas.height(old,v));
  }
  p.y+=d*y;
  constrain(ctx,p);
}
export function changeLens(ctx,p){
  const height=ctx.atlas.height(p.x,p.z);
  if(p.lens){
    p.y=clamp(p.y,height+.1,height+max(4,p.span*.29));
    Object.assign(p,{lens:0,alt:clamp(p.alt,26,75),focus:0});
  }else{
    Object.assign(p,{lens:1.069,alt:min(p.alt,72),focus:0});
  }
  constrain(ctx,p);
}
export function head(p,yaw,tilt,factor=1){
  const f=clamp(p.lens*factor,.315,2.146)/p.lens;
  return gaze(p,yaw,tilt,f);
}
