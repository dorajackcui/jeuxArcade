import * as T from 'three';
import {max,min,hypot,floor} from './math.js';

// Bucket points so near views don't have to traverse the whole valley.
export class Cells {
  constructor(span=112){
    this.span=span;
    this.items=new Map();
  }
  add(x,y,z,value,margin=0,h=0){
    const k=floor(x/this.span)*16384+floor(z/this.span);
    let cell=this.items.get(k);
    if(!cell){
      cell={bounds:new T.Box3(),values:[]};
      this.items.set(k,cell);
    }
    cell.values.push(value);
    const {min:lo,max:hi}=cell.bounds;
    lo.x=min(lo.x,x-margin);hi.x=max(hi.x,x+margin);
    lo.y=min(lo.y,y-margin);hi.y=max(hi.y,y+margin+h);
    lo.z=min(lo.z,z-margin);hi.z=max(hi.z,z+margin);
  }
}
export function sphereVisible(frustum,x,y,z,r){
  for(const plane of frustum.planes){
    const n=plane.normal;
    if(x*n.x+y*n.y+z*n.z+plane.constant < -r)return false;
  }
  return true;
}
export function visibleBox(view,x,y,z,r){
  return sphereVisible(view.frustum,x,y,z,r);
}
export function scaleAt(view,x,y,z){
  const p=view.camera.position;
  return view.ortho?view.units:max(.01,view.units*hypot(p.x-x,p.y-y,p.z-z));
}
export function anchor(view){
  const {pivot:p,camera,ortho}=view;
  return ortho?p:camera.position;
}
export function viewDistance(view,x,y,z){
  const p=anchor(view);
  return hypot(x-p.x,y-p.y,z-p.z);
}
export function nearSquared(x,z,p){
  return (x-p.x)**2+(z-p.z)**2;
}
