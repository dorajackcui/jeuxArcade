import {random} from '../core/geometry.js';
import {specimen} from '../land/groves.js';
import {bankFlowers,brush} from '../land/thickets.js';

export function groundAt(ctx,g){
  return {height:(x,z)=>{
    const [u,h,v]=g.p(x,0,z);
    return ctx.atlas.height(u,v)-h;
  }};
}
export function verge(b,c,lod,g,{trees=[],flowers=[],shrubs=[],seed=7344,detail=null}){
  const a=groundAt(c,g);
  for(const [i,[x,z,h,kind=0]] of trees.entries()){
    const d=seed+373*i;
    b.at(x,a.height(x,z)-.107,z,d*.472,h/5,t=>specimen(t,d,kind,
      (detail?!detail.includes(i):kind||i%4)?Math.max(lod,1):lod,{...c.cfg,leafDetail:.677*c.cfg.leafDetail}));
  }
  if(lod>1)return;
  for(const [i,[x,z,r]] of flowers.entries())bankFlowers(b,a,x,z,r,seed+199*i,lod);
  for(const [i,[x,z,r,n=3]] of shrubs.entries()){
    brush(b,x,a.height(x,z)-r*.109,z,r,random(seed+617*i),i%3,n,lod);
  }
}
