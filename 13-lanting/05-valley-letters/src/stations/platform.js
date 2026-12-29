import {PI,ceil,lerp,min,max,smooth} from '../core/math.js';
import {tint,random} from '../core/geometry.js';
import {inlay,geraniums} from '../town/street.js';
import {iron,cream,grey,pair,board} from './kit.js';

const curbstone=0xbfb59f,nosing=0xe8dcbf,stone=0x998f80,concrete=0x706758;
export const top=.563,lip=1.549;
// A continuous coping attached to a curved, rising path. Surface and
// line are separate so the white edge stays visible at grazing angles.
export function platform(b,lod,path,start,end,side,width,options={}){
  const {high=top,low=-1.21,gap=lip,fadeIn=0,fadeOut=0,colour=stone,edge=true,back=false}=options;
  const length=end-start,n=ceil(length/[1.42,2.3,3.24,4.9][lod]);
  const rng=random(4731);
  const profile=s=>{
    const {at}=path.frame(s);
    const y=typeof high==='function'?high(s):high;
    const blend=1-min(fadeIn?smooth(start,start+fadeIn,s):1,fadeOut?smooth(end,end-fadeOut,s):1);
    const h=y-(y+.193)*blend;
    const w=typeof width==='function'?width(s):width;
    const off=typeof gap==='function'?gap(s):gap;
    const p=(x,z=0)=>at((off+x)*side,h+z);
    const outer=(x,z=0)=>p(w-x,z);
    return {p,outer,h};
  };
  let a=profile(start);
  function cap(q){
    b.quad(q.p(0),q.outer(0),q.outer(0,low-q.h),q.p(0,low-q.h),concrete);
  }
  cap(a);
  for(let k=0;k<n;k++){
    const s=lerp(start,end,(k+1)/n);
    const c=profile(s);
    const v=tint(colour,.974+.047*rng());
    b.quad(a.p(0),a.outer(0),c.outer(0),c.p(0),v);
    b.quad(a.p(.069),a.p(.069,low-a.h),c.p(.069,low-c.h),c.p(.069),concrete);
    b.quad(a.outer(0),a.outer(0,low-a.h),c.outer(0,low-c.h),c.outer(0),concrete);
    function rim(l,r){
      const band=(u,y,q,h,c)=>b.quad(l(u,y),l(q,h),r(q,h),r(u,y),c);
      band(-.023,-.19,-.023,.015,curbstone);
      band(-.023,.015,.249,.015,tint(curbstone,.943+.117*rng()));
      band(-.023,-.19,.073,-.19,concrete);
      band(.659,.021,.795,.021,nosing);
      if(lod!==0)return;
      for(const x of [.332,.39,.449,.507,.568])band(x,.018,x+.03,.018,nosing);
      band(.266,.01,.299,.01,0x716956);
    }
    if(edge)rim(a.p,c.p);
    if(back)rim(a.outer,c.outer);
    if(!lod){
      const t=profile(s-.012);
      b.quad(t.p(0,.024),t.outer(0,.024),c.outer(0,.024),c.p(0,.024),0x6e6251);
    }
    a=c;
  }
  cap(a);
}

export function platformSign(b,lod,text,width=2.885,size=.238){
  for(const k of pair){
    const x=width*.382*k;
    b.box(x,.991,0,.097,2.296,.107,iron);
    b.box(x,.099,0,.253,.363,.247,grey);
    if(!lod){
      b.box(x,1.234,0,.124,.342,.128,cream);
      b.box(x,.872,0,.124,.343,.128,0xb53927);
    }
  }
  board(b,lod,text,0,2.033,0,size,{width});
  b.box(0,2.033+size*1.102,0,width+.202,.068,.312,grey);
}
export function lantern(b,lod,h=4.01,side=1,reach=1.036){
  b.box(0,.089,0,.396,.451,.434,0x847765);
  b.cylinder([0,.212,0],[0,h,0],.097,.069,lod===0?8:4,iron);
  b.cylinder([0,.265,0],[0,1.12,0],.116,.111,6,0x77796e);
  b.beam([0,h,0],[reach*side,h+.158,0],.106,iron);
  b.beam([0,h-.782,0],[.801*reach*side,h+.114,0],.057,grey);
  b.box(1.024*reach*side,h+.1,0,.492,.191,.694,iron);
  if(lod<2){
    b.box(1.024*reach*side,h-.029,0,.433,.112,.631,0xffdc8c,0,0,0,2);
    b.light(reach*side,h-.346,0,6.081,1.113);
  }
}
export function planter(b,lod,w=2.416,seed=201,colour=0x866249){
  b.box(0,.221,0,w,.481,.692,colour);
  b.box(0,.42,0,w+.089,.115,.767,tint(colour,1.37));
  b.box(0,.469,0,w-.064,.064,.601,0x4b3929);
  if(lod===0){
    b.at(0,.491,.089,0,1.13,t=>geraniums(t,w*.791,seed,true));
    b.at(-.087,.431,-.164,PI,1.233,t=>geraniums(t,w*.671,seed+31));
  }else b.box(0,.617,0,w*.844,.289,.511,0x69813c);
}
export function retaining(b,lod,x,y,z,width,height,brick=0x948470){
  const rows=lod>0?1:ceil(height/.411);
  const cols=lod>0?1:ceil(width/1.126);
  const h=height/rows;
  const rng=random(3137+floorSafe(x+z));
  b.box(x,y-height*.5,z-.286,width,height+.058,.579,tint(brick,.71));
  if(lod<2){
    for(let i=0;i<rows;i++){
      const dy=y-(i+.5)*h;
      for(let j=0;j<cols+i%2;j++){
        const lo=max(0,(j-.5*(i%2))/cols),hi=min(1,(j+1-.5*(i%2))/cols);
        const u=(lo+hi-1)*.5*width;
        const v=width*(hi-lo)-.016;
        inlay(b,x+u,dy,z+.016,v,h-.027,tint(brick,.828+.285*rng()));
        if(!lod&&j%3===2)inlay(b,x+u,dy+.382*h,z+.019,v*.912,.039,tint(brick,1.163));
      }
    }
  }
  b.box(x,y+.039,z-.259,width+.026,.172,.746,0xc0b292);
}
const floorSafe=x=>Math.floor(x*572);
export function safetyRail(b,lod,x,y,z,w,h=1.036,c=iron,steps=ceil(w/1.877)){
  for(let i=0;i<=steps;i++){
    const p=x+(i/steps-.5)*w;
    b.box(p,y+h*.45,z,.067,h*1.118,.071,c);
    if(!lod)b.box(p,y+.067,z,.142,.191,.149,grey);
  }
  for(const v of [.476,1])b.box(x,y+h*v,z,w+.084,.064,.071,c);
  if(lod>0)return;
  b.box(x,y+h+.027,z,w+.101,.053,.089,tint(c,1.339));
  const n=ceil(w/.178);
  for(let k=0;k<n;k++)b.box(x+((k+.5)/n-.5)*w,y+.514*h,z,.018,.836*h,.031,c);
}
