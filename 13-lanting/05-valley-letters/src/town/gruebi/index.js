// Reuse the village architecture unchanged in its original local units.
// 04-murren used 3.5 m per unit, with local y=2 at the church threshold.
import * as T from 'three';
import {configureArt,actors,buildWorld,plant,props} from './world.js';
import {staticProp,dynamicProp} from '../../core/batches.js';
import {WEST,SOUTH} from '../../land/atlas.js';

export function villageCore(ctx){
  const {cfg}=ctx;
  const core=new T.Vector3(WEST,1651,SOUTH);
  const bounds=new T.Sphere(core,125);
  const moving=dynamicProp(ctx,'Gruebi · cats, flags and fireflies');
  let prev='',base,grove;
  const drawAt=(b,fn)=>b.at(WEST,1644,SOUTH,0,3.5,fn);
  function draw(view,t){
    const near=(view.ortho?
      Math.hypot(view.pivot.x-WEST,view.pivot.z-SOUTH)+view.span*.25:
      view.camera.position.distanceTo(core))<267;
    // With fixed zoom the outer chalets enter from the left before
    // the x/z pivot is close. Use the same houses from first sight.
    const active=(globalThis.__MURREN_FRUSTUM__ ? near||view.ortho&&view.span===ctx.frames.twin.span : near)
      &&view.frustum.intersectsSphere(bounds);
    ctx.gruebi=active;
    if(active){
      const key=[cfg.treeScale,cfg.crownScale,cfg.leafDetail,cfg.eaveDepth,cfg.meadowHeight,cfg.roadValue,ctx.replant].join();
      if(key!==prev){
        base?.dispose();grove?.dispose();
        configureArt(cfg);
        base=staticProp(ctx,'Gruebi · lanes, hotel and church',b=>drawAt(b,buildWorld));
        grove=staticProp(ctx,'Gruebi · orchard',b=>drawAt(b,p=>{
          for(const [i,row] of props.entries())if(!ctx.suppressed?.has(-1-i))plant(p,row);
        }));
        prev=key;
      }
    }
    base?.show(active);
    grove?.show(active);
    moving.draw(active?b=>drawAt(b,p=>actors(p,t,cfg.wind,cfg.flow)):null);
  }
  return {draw};
}
