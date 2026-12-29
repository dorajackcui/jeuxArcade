import * as T from 'three';
import {max,min} from './math.js';
import {Cells,anchor} from './spatial.js';
import {staticProp} from './batches.js';

// Re-usable distance selection for hand-built props, structures, rocks
// and trackside equipment. A neighbourhood changes detail as a group, so
// the many parts of a balcony / bridge never disappear independently.
export function district(ctx,name,rows,build,{
  step=68,cutoffs=[125,40,15],limit=2940,unit=13,shadows=2,
  memory=38,visible,style=()=>'',margin=16,high=20,rangeFactor=2.7
}={}){
  const cells=new Cells(step);
  for(const row of rows)
    cells.add(row.x,row.y,row.z,row,row.radius||margin,row.high||high);
  const current=new Map(),saved=new Map();
  let bytes=0,prev='',tick=0;
  const focus=new T.Vector3(),eye=new T.Vector3();
  const counts=Array(cutoffs.length+1).fill(0);
  const budget=memory*1024*1024;
  function dispose(){
    for(const item of saved.values())item.prop.dispose();
    saved.clear();current.clear();bytes=0;
  }
  function draw(view,t){
    tick++;
    counts.fill(0);
    const next=style();
    if(next!==prev){dispose();prev=next}
    const q=anchor(view);
    eye.set(q.x,q.y,q.z);
    const p=view.pivot;
    if(view.ortho||view.distance<239)focus.set(p.x,p.y,p.z);
    else focus.copy(eye);
    const maxD=view.ortho?min(limit,max(155,rangeFactor*view.span)):limit;
    const scale=view.units*view.quality;
    for(const [k,block] of cells.items){
      const {bounds,values}=block;
      const d=bounds.distanceToPoint(eye);
      if(d>maxD)continue;
      let shadow=shadows&&bounds.distanceToPoint(focus)<100;
      if(!shadow&&!view.frustum.intersectsBox(bounds))continue;
      if(visible&&!visible(block,view))continue;
      const projected=unit/(scale*(view.ortho?1:max(d+.36*step,1)));
      let lod=0;
      while(lod<cutoffs.length&&projected<cutoffs[lod])lod++;
      if(view.ortho&&d>view.span*1.21+33)lod=min(cutoffs.length,max(2,lod));
      const key=k*16+lod;
      let item=saved.get(key);
      if(!item){
        const prop=staticProp(ctx,name+' '+k+' L'+lod,b=>{
          for(const row of values)build(b,row,lod);
        },lod<shadows?1:0);
        const size=prop.triangles*3*28;
        item={prop,size,tick};
        saved.set(key,item);
        bytes+=size;
      }
      item.prop.show();
      item.tick=tick;
      current.set(key,item);
      counts[lod]+=values.length;
    }
    for(const [k,item] of current){
      if(item.tick===tick)continue;
      item.prop.show(false);
      current.delete(k);
    }
    if(bytes>budget&&saved.size>current.size){
      const list=[...saved.entries()].sort((a,b)=>a[1].tick-b[1].tick);
      for(const [k,item] of list){
        if(bytes<=budget*.89||item.tick===tick)break;
        item.prop.dispose();saved.delete(k);
        bytes-=item.size;
      }
    }
    ctx.stats[name]=counts;
  }
  return {draw,dispose,cells,current,saved,get bytes(){return bytes}};
}
