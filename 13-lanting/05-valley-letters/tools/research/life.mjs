// Evaluate against the in-game heights and retained trees, independently
// from GPU visibility. A missed frame must not hide a clearance problem.
import {thermals,circle} from '../../src/life/air.js';
import {sheep} from '../../src/life/sheep.js';
import {grazers} from '../../src/life/grazing.js';
import {lotDistance} from '../../src/town/hamlets.js';
import {gap} from '../../src/core/path.js';
import {passage} from '../../src/land/lanes.js';

export function life(atlas,way,cable,trees,lots){
  const {max,min,hypot,abs}=Math;
  const gaps=passage(atlas,lots);
  let grass=1e3,ground=1e3,air=1e3,wire=1e3,neighbour=1e3,checks=0;
  for(const [s,v] of [...grazers,...sheep]){
    const [x,,z]=way.main.frame(s).at(v);
    grass=min(grass,gaps.distance(x,z));
    for(const t of trees.points)grass=min(grass,hypot(t.x-x,t.z-z)-t.w*.393);
  }
  for(const [j,[x,y,z,u,v,n]] of thermals.entries()){
    const r=max(u,v)*1.5+37;
    const woods=trees.points.filter(t=>hypot(t.x-x,t.z-z)<r&&t.y+t.h>y-29);
    const houses=lots.filter(t=>hypot(t.x-x,t.z-z)<r&&t.y+t.h+t.rise>y-29);
    const near=cable.vertices.filter(t=>gap(t,[x,y,z])<r+55);
    for(let t=0;t<160;t+=.173){
      const flock=[];
      for(let i=0;i<n;i++){
        const {point}=circle(j,i,t);
        const [a,b,c]=point;
        let h=atlas.height(a,c);
        for(const t of houses)if(lotDistance(t,a,c)<.931)h=max(h,t.y+t.h+t.rise);
        for(const t of woods)if(abs(t.x-a)<t.w*.58&&hypot(t.x-a,t.z-c)<t.w*.481)h=max(h,t.y+t.h);
        if(hypot(a-3,c+1263)<13)h=max(h,839);
        for(const p of near)wire=min(wire,gap(p,point));
        for(const p of flock)neighbour=min(neighbour,gap(p,point));
        flock.push(point);
        ground=min(ground,b-atlas.height(a,c));
        air=min(air,b-h);
        checks++;
      }
    }
  }
  return {grass,ground,air,wire,neighbour,checks};
}
