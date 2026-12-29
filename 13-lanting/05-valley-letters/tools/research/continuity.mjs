// Screen-space composition still needs an artist. These inexpensive
// checks only look for camera paths crossing treetops, terrain or houses,
// a missing view / actor and unplanned rewinds in the shooting schedule.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync} from 'node:fs';
import {readAtlas} from '../../src/land/atlas.js';
import {shapeGround} from '../../src/land/sculpt.js';
import {frames,eyeOf} from '../../src/view/frames.js';
import {selectHamlets,lotDistance} from '../../src/town/hamlets.js';
import {planGrove} from '../../src/land/groves.js';
import {sights} from '../../src/rail/shots.js';
import {locationFrames} from '../../src/view/rig.js';
import {screening} from '../../src/view/sequence.js';
import {company} from '../../src/life/index.js';
import {airLife} from '../../src/life/air.js';
import {pastures} from '../../src/life/grazing.js';
import {flockLife} from '../../src/life/sheep.js';
import {prepare} from './stations.mjs';

export function stage(atlas){
  const {ctx,frames:f}=prepare(atlas);
  Object.assign(ctx,{invalidateShadow(){},cameraState:{},frames:Object.assign(f,frames)});
  sights(f,ctx.freight);
  company(ctx,f);pastures(ctx,f);flockLife(ctx,f);airLife(ctx,f);
  locationFrames(ctx);
  ctx.film=screening(ctx);
  return ctx;
}
export function obstacles(atlas,trees=planGrove(atlas),houses=selectHamlets(atlas)){
  const {items,span}=trees.cells;
  return p=>{
    if(!p.lens)return;
    const [x,y,z]=eyeOf(p);
    const rise=y-atlas.height(x,z);
    if(rise<.106)return ['ground',rise,x,y,z];
    const ix=Math.floor(x/span),iz=Math.floor(z/span);
    for(let i=ix-1;i<=ix+1;i++)for(let j=iz-1;j<=iz+1;j++){
      const cell=items.get(i*16384+j);
      if(!cell||cell.bounds.max.y<y)continue;
      for(const t of cell.values){
        if(y>t.y+t.h||Math.abs(t.x-x)>t.w*.4)continue;
        const r=t.w*(t.type?.34:.226)*Math.min(1,(t.y+t.h-y)/t.h+.313);
        if(Math.hypot(t.x-x,t.z-z)<r)return ['tree',t.id,x,y,z];
      }
    }
    for(const t of houses){
      if(y<t.y+t.h+t.rise&&Math.abs(t.x-x)<64&&lotDistance(t,x,z)<.132)return ['house',t.id,x,y,z];
    }
  };
}
export function continuity(ctx,trees,houses,rate=12){
  const check=obstacles(ctx.atlas,trees,houses);
  const errors=[],found=new Set(),{film}=ctx;
  let last=-1e6,frames=0,previousTime=0;
  const aspectRatios=[16/9,1,.72,.46];
  for(const {id,start,end} of film.track){
    const u=film.prepare(start),v=film.prepare(end-1e-6);
    if(u.phase<last-.001)errors.push([id,'clock',last-u.phase]);
    if(u.hours<previousTime-.001)errors.push([id,'light',previousTime-u.hours]);
    last=v.phase;previousTime=v.hours;
    for(let i=0,n=Math.ceil((end-start)*rate);i<=n;i++){
      const time=start+(end-start)*i/n-(i===n?.00001:0);
      for(const ratio of aspectRatios){
        const q=film.prepare(time,ratio);
        assert.equal(q.shot.id,id);
        assert.ok(Object.values(q.view).every(Number.isFinite));
        const error=check(q.view);
        if(error&&!found.has(id)){
          errors.push([id,ratio,i,n,...error]);found.add(id);
        }
        frames++;
      }
    }
  }
  return {shots:film.track.length,aspectRatios,frames,errors};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const atlas=readAtlas(new Uint8Array(readFileSync('assets/valley.zip')));
  shapeGround(atlas);
  const ctx=stage(atlas);
  const r=continuity(ctx,undefined,undefined,24);
  console.log(r);assert.deepEqual(r.errors,[]);
}
