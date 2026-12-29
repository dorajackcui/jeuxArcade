// Artist's clearance tests for moving models and static scenery.
// Conservative vehicle volumes against the actual LOD0 mesh triangles.
// Includes the hanger plate and carrier, excludes the running gear that
// is supposed to touch the ropes or the rail.
import * as T from 'three';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {readAtlas} from '../../src/land/atlas.js';
import {shapeGround} from '../../src/land/sculpt.js';
import {Batch} from '../../src/core/geometry.js';
import {liftPose,ropeway} from '../../src/rail/rope.js';
import {at,mount} from '../../src/rail/motion.js';
import {tower} from '../../src/rail/towers.js';
import {gap} from '../../src/core/path.js';
const {min,max,ceil,abs}=Math;
const bounds=(a,b)=>new T.Box3(new T.Vector3(...a),new T.Vector3(...b));
export const cabinBoxes=[
  bounds([-2.192,-.313,-5.421],[2.192,2.948,5.421]),
  bounds([-1.941,.212,-5.758],[1.941,2.465,5.758]),
  bounds([-1.742,2.934,-2.005],[1.89,3.507,2.005]),
  bounds([1.42,3.507,-.706],[1.9,5.171,.783]),
  bounds([1.421,5.171,-.444],[1.879,10.97,.444]),
  bounds([-1.429,-3.692,-1.99],[1.429,-.316,1.99])
];

export function collisionMesh(fn){
  const b=new Batch();
  if(typeof fn==='function')fn(b);
  const g=fn.attributes?fn:b.geometry();
  const pos=g.attributes.position;
  const a=new T.Vector3(),d=new T.Vector3(),c=new T.Vector3();
  const tri=new T.Triangle(a,d,c);
  const inverse=new T.Matrix4();
  const points=[],keys=new Map(),index=[];
  for(let i=0;i<pos.count;i++){
    const p=new T.Vector3().fromBufferAttribute(pos,i);
    const key=p.toArray().join(',');
    if(!keys.has(key)){keys.set(key,points.length);points.push(p)}
    index.push(keys.get(key));
  }
  const transformed=points.map(p=>p.clone());
  // Reject whole spatial batches (usually all but two or three per
  // platform) using the vehicle envelope's AABB. Exact SAT is unchanged.
  const bins=[];
  const span=3*32;
  const stamps=new Uint32Array(points.length);
  let stamp=0;
  const range=new T.Box3();
  for(let start=0;start<index.length;start+=span){
    const bound=new T.Box3();
    const end=min(index.length,start+span);
    for(let j=start;j<end;j++)bound.expandByPoint(points[index[j]]);
    bins.push({bound,start,end});
  }
  const transform=i=>{
    if(stamps[i]!==stamp){
      stamps[i]=stamp;
      transformed[i].copy(points[i]).applyMatrix4(inverse);
    }
    return transformed[i];
  };
  function test(matrix,boxes,margin=.02){
    inverse.copy(matrix).invert();
    const local=boxes.map(b=>b.clone().expandByScalar(margin));
    range.makeEmpty();
    for(const box of local)range.union(box);
    range.applyMatrix4(matrix);
    stamp++;
    for(const {bound,start,end} of bins)if(bound.intersectsBox(range))for(let k=start;k<end;k+=3){
      a.copy(transform(index[k]));
      d.copy(transform(index[k+1]));
      c.copy(transform(index[k+2]));
      for(let i=0;i<local.length;i++){
        const b=local[i];
        if(min(a.x,d.x,c.x)>b.max.x||max(a.x,d.x,c.x)<b.min.x||
           min(a.z,d.z,c.z)>b.max.z||max(a.z,d.z,c.z)<b.min.z||
           min(a.y,d.y,c.y)>b.max.y||max(a.y,d.y,c.y)<b.min.y)continue;
        if(b.intersectsTriangle(tri))return {box:i,triangle:k/3,point:a.toArray().map(x=>+x.toFixed(3))};
      }
    }
  }
  return {points:points.length,triangles:index.length/3,test};
}

export function checkLift(atlas,verbose=false){
  const line=ropeway(atlas.route.cable);
  let gapMin=Infinity,error=0,swivel=0;
  const collisions=[];
  for(let k=0;k<=ceil(line.length*4);k++){
    const s=min(k/4,line.length),pose=liftPose(line,s,s*.166,1,6,.4);
    for(const x of [-1.419,0,1.419])for(const z of [-1.937,0,1.937]){
      const [u,v,w]=pose.local(x,-3.692,z);
      gapMin=min(gapMin,v-atlas.height(u,w));
    }
    for(const l of [-4.114,-1.381,1.381,4.114]){
      const m=mount(line.frame(s+l,.848));
      for(const t of [-.771,.771]){
        for(const x of [-.768,.768]){
          const f=line.frame(s+l+t);
          error=max(error,gap(at(m,x,0,t),f.at(x)));
        }
      }
    }
    swivel=max(swivel,abs(pose.pitch),abs(pose.roll));
  }
  for(const [i,f] of line.supports.entries()){
    const row={f,index:i+1,H:f.y-atlas.height(f.x,f.z)};
    const mesh=collisionMesh(b=>tower(b,row,0,line,atlas));
    if(verbose)console.log('Pylon',i+1,'at',f.s.toFixed(2),'m,',mesh.triangles,'triangles');
    for(let d=-18;d<=18;d+=.25){
      const pose=liftPose(line,f.s+d,2+d/6,1.3,6,.18);
      const hit=mesh.test(pose.matrix,cabinBoxes,.061);
      if(hit)collisions.push({index:i+1,d,...hit});
    }
  }
  return {length:line.length,gapMin,error,swivel,collisions};
}
if(import.meta.url===pathToFileURL(process.argv[1]).href){
  const atlas=readAtlas(new Uint8Array(readFileSync('assets/valley.zip')));
  shapeGround(atlas);
  const report=checkLift(atlas,true);
  console.log({...report,collisions:report.collisions.slice(0,10),total:report.collisions.length});
}
