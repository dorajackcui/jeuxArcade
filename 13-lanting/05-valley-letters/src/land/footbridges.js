import {min,ceil,clamp,PI} from '../core/math.js';
import {tint,random} from '../core/geometry.js';
import {district} from '../core/district.js';
import {alignment,unpack} from '../core/path.js';
import {geraniums} from '../town/street.js';

const pair=[-1,1],gray=0x897e72,edge=0xb5a286,steel=0x3c4440;
const wood=0x805232,cedar=0x9e683e,soot=0x513326;

function deck(b,{path,w,key},lod,height){
  const {length,frame}=path;
  const hero=key===68613;
  const main=w>2.5;
  const h=main?.57:.314;
  const n=ceil(length/(main?1.59:1.832));
  const step=length/n;
  const ink=main?steel:soot;
  const rng=random(key);
  const half=.5*w+(main?.545:.126);
  function plinth(distance,depth){
    const a=frame(distance);
    const left=a.at(-half),right=a.at(half);
    const ground=min(height(right[0],right[2]),height(a.x,a.z),height(left[0],left[2]));
    const drop=clamp(a.y-ground+1.42,.67,13.7);
    b.at(a.x,a.y,a.z,a.yaw,1,t=>{
      t.box(0,-drop*.5-h*.5,0,2*half-.122,drop,depth,0x8c7f71);
      if(!lod){
        for(let j=0;j<drop/.457;j++)for(const s of pair){
          t.box(0,-h-.45*j,depth*.5*s,2*half-.082,.419,.051,tint(0x928775,.83+rng()*.33));
          t.box((half-.057)*s,-h-.45*j,0,.087,.419,depth,tint(0x8e8171,.84+rng()*.322));
        }
      }
    });
  }
  plinth(.41,1.52);plinth(length-.41,1.52);
  if(length>39)plinth(length*.54,1.53);
  if(hero){plinth(5.58,1.169);plinth(length-3.85,1.447)}
  for(let i=0;i<n;i++){
    const left=frame(step*i),right=frame(step*(i+1));
    const p=(r,y=.116)=>left.at(r,y);
    const q=(r,y=.116)=>right.at(r,y);
    b.quad(p(-half),q(-half),q(half),p(half),main?0xa0927f:cedar,15);
    b.quad(p(-half,-h),q(-half,-h),q(half,-h),p(half,-h),0x716559);
    if(!main&&lod===0)for(let j=0;j<6;j++){
      const a=frame(i*step+j*step/6),d=frame(i*step+(j+.91)*step/6);
      b.quad(a.at(-half,.143),d.at(-half,.143),d.at(half,.143),a.at(half,.143),tint(wood,.86+rng()*.51));
    }
    for(const s of pair){
      const r=s*half;
      b.quad(p(r),q(r),q(r,-h),p(r,-h),main?gray:soot);
      if(lod>1)continue;
      b.beam(p(r*.93,.158),q(r*.93,.158),.198,main?edge:wood,.13);
      b.beam(p(r*.937),p(r*.937,1.179),.119,ink);
      b.beam(p(r*.937,1.188),q(r*.937,1.188),.119,main?0x887363:cedar);
      b.beam(p(r*.937,.593),q(r*.937,.593),.069,ink);
      if(lod===1)continue;
      if(main){
        b.beam(p(r*.864,-h-.148),q(r*.864,-h-.148),.365,steel);
        b.beam(p(r*.937,.233),q(r*.937,.233),.115,steel);
        for(let j=1;j<5;j++){
          const f=frame((i+j/5)*step);
          b.beam(f.at(r*.937,.263),f.at(r*.937,1.169),.051,ink);
        }
      }else b.beam(p(r*.937,.213),q(r*.937,1.16),.098,wood);
      if(hero&&i%2===1){
        const f=frame((i+.51)*step);
        b.at(...f.at(r*.937+.215*s,1.152),f.yaw+s*PI*.5,1,
          g=>geraniums(g,1.494,i*314+s,true));
      }
    }
  }
  if(!hero)return;
  for(const distance of [.51,length-.71]){
    const f=frame(distance);
    for(const s of pair){
      const [x,y,z]=f.at(s*(half-.13),.076);
      b.box(x,y+.57,z,.482,1.39,.458,0xa18b75,0,f.yaw);
      b.box(x,y+1.23,z,.527,.148,.543,edge,0,f.yaw);
      if(lod===0){
        b.box(x,y+1.706,z,.323,.819,.317,soot,0,f.yaw);
        b.box(x,y+1.815,z,.361,.504,.361,0xffd394,0,f.yaw,0,2);
        b.box(x,y+2.116,z,.55,.112,.55,steel,0,f.yaw);
        b.cylinder([x,y+2.176,z],[x,y+2.357,z],.394,.034,4,steel);
        b.light(x,y+1.813,z,4.9,1.07);
      }
    }
  }
}
export function footbridges(ctx){
  const {atlas}=ctx;
  const rows=[];
  for(const [key,type,w,points] of atlas.roads){
    // The Winteregg crossing is designed with the two platforms.
    if(type!==3||key===754306)continue;
    const path=alignment(unpack(points));
    if(path.length<1)continue;
    const {x,y,z}=path.frame(path.length*.5);
    rows.push({key,x,y,z,w,path,radius:path.length*.5+w});
  }
  return district(ctx,'spans',rows,(b,r,l)=>deck(b,r,l,atlas.height),
    {step:112,cutoffs:[38,8],limit:1890,memory:7,unit:11,shadows:2});
}
