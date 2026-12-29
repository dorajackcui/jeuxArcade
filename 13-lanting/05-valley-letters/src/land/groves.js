// From high Alpine spruces to lighter deciduous crowns by the Lütschine.
// Full-size prototypes use the actual fir and maple from the old village.
import * as T from 'three';
import {Batch,random,tint,tau} from '../core/geometry.js';
import {Cells,anchor,sphereVisible} from '../core/spatial.js';
import {abs,min,max,floor,sin,cos,clamp,smooth,hash2,noise} from '../core/math.js';
import {fir} from '../town/gruebi/world.js';
import {sakura,linden} from '../town/gruebi/trees.js';
import {WEST,SOUTH} from './atlas.js';

const bark=0x523928;
const moss=[0x193a32,0x26513c,0x386841,0x567947,0x78954a];
const leaf=[0x23422f,0x3b6036,0x57783a,0x7a973d,0x9bb153];
const bloom=[0x8e5564,0xcf8290,0xf295a8,0xfbc1b4,0xffddc3];

function firFan(b,level,rng,scale){
  const stages=level===1?7:level===2?4:1;
  const sides=level===1?7:level===2?6:4;
  if(level<3)b.cylinder([0,-.66,0],[0,3.47,0],.128,.05,level===1?5:3,bark);
  for(let k=0;k<stages;k++){
    const t=k/stages;
    const y=level===3?-.29:.50+t*4.05;
    const r=scale*(1-t*.793)*(level===3?1.14:1.183);
    const h=k===stages-1?5:min(4.9,y+1.92+2.28/stages);
    const offset=k*2.41;
    const tip=[r*.049+.11*t,h,-r*.025-.087*t];
    const foot=[0,y+.054,0];
    function end(i){
      const a=i*tau/sides+offset;
      return [r*cos(a),y-.14*sin(7*a),r*sin(a)];
    }
    for(let i=0;i<sides;i++){
      const u=end(i),v=end((i+1)%sides);
      const a=(i+.5)*tau/sides+offset;
      const value=tint(moss[1+floor(t*2.78)],.828+.42*rng());
      if(level===1){
        const wing=[r*1.16*cos(a),y-.24-.22*rng(),r*1.16*sin(a)];
        const mid=[r*.67*cos(a+.4),y+.29,r*.67*sin(a+.4)];
        b.tri(u,tip,wing,tint(value,1.09),3);
        b.tri(wing,tip,v,value,3);
        b.tri(v,u,foot,moss[0],3);
        b.tri(mid,u,wing,tint(value,.793),3);
      }else if(level===2){
        const wing=[r*1.15*cos(a),y-.173-.118*Math.cos(5*i+k*.33),r*1.15*sin(a)];
        b.tri(u,tip,wing,value,21);
        b.tri(wing,tip,v,tint(value,.809+.224*Math.sin(i*731+k)),21);
      }else{
        b.tri(u,tip,v,value,21);
      }
    }
  }
}

function roundCrown(b,level,rng,scale,colours){
  const count=level===1?13:level===2?6:1;
  const sides=level===1?7:level===2?6:4;
  if(level<3)b.cylinder([0,-.43,0],[0,3.81,0],.193,.086,level===1?5:3,bark);
  for(let k=0;k<count;k++){
    const t=k/count,top=k===count-1;
    const a=t*8.77;
    const r=scale*(level===3?2.27:(level===2?1.41:1.18))*(1-.145*t)*(.927+.207*rng());
    const x=top?0:r*cos(a)*(.846-.43*t);
    const z=top?0:r*sin(a)*(.846-.43*t);
    const y=top?level===3?2.55:3.67:1.936+t*1.893;
    const height=level===3?2.48:top?1.38:1.103;
    if(level===1)b.cylinder([0,1.29+t,0],[x,y,z],.106,.047,4,bark);
    const tip=[x+.177*r,y+height,z-.049],low=[x,y-1.18*height,z];
    const end=(j,h)=>[x+r*cos(a+j*tau/sides),y+h+.18*cos(j*2*2.5),z+r*sin(a+j*tau/sides)];
    for(let i=0;i<sides;i++){
      const u=end(i,0),v=end((i+1)%sides,0);
      const c=tint(colours[2+floor(t*2.22)],.81+rng()*.43);
      if(level===1){
        const toward=[x*.8+.2*u[0],y+.74*height,z*.8+.2*u[2]];
        b.tri(u,tip,v,c,3);
        b.tri(u,v,low,tint(colours[1],1.05+rng()*.33),3);
        b.tri(toward,[u[0]+.22,u[1]-.29,u[2]],v,tint(c,1.16),3);
        for(let j=0;j<4;j++){
          const a=rng()*tau,r0=r*(.65+rng()*.43);
          const m=x+r0*cos(a),p=z+r0*sin(a);
          const h0=y+.392*(1.22-r0/r)+.63*rng();
          const dx=.175*cos(a),dz=.175*sin(a);
          b.tri([m-dz,h0,p+dx],[m+dz,h0+.15,p-dx],[m+dx,h0-.45,p+dz],tint(c,1.091+rng()*.116),3);
        }
      }else{
        b.tri(u,tip,v,c,21);
        b.tri(u,v,low,tint(colours[1],1.01+rng()*.22),21);
      }
    }
  }
}
// Small, individually planted station groves share the forest's LOD
// silhouettes. Do not draw a separate species just because it is near.
export function specimen(b,seed,kind,lod,art){
  const rng=random(seed);
  if(lod===0){
    (kind===0?fir:kind===1?linden:sakura)(b,seed,art);
  }else if(kind===0)firFan(b,lod,rng,art.crownScale);
  else roundCrown(b,lod,rng,art.crownScale,kind===1?leaf:bloom);
}
function prototype(type,level,art){
  const b=new Batch();
  specimen(b,35213+type*756,type,level,art);
  return b.geometry();
}

// Trim a lane through the visual field, then alternate sheltered track
// with deliberately open slopes. This is an illustrated forest plan.
const openings=[
  // Let the bend announce itself through the forest, and give the
  // northbound train room to enter the platform shot from the left.
  [-1035,-246,13,6,0],[-1161,-1275,10,15,0],[-969,40,14,16,0],
  [30,-1453,43,58,.015], [12,-1326,29,96,.17], [-40,-1301,60,31,.14],
  [-262,-922,34,37,.026],
  [-186,-921,46,38,.21], [-96,-1939,64,42,.03], [-1347,-1668,45,62,.0],
  [-876,-57,135,89,.022],[-771,334,107,128,.038],[-643,463,113,88,.087],
  [-544,706,172,86,.05],[-530,877,117,47,.104],[-622,1213,140,98,.064],
  [-658,1399,99,75,.054],[-703,1613,132,54,.044],[-808,1810,97,117,.05],
  [-818,1980,79,140,.07],[-1042,2220,87,171,.25]
];
function thin(x,z){
  if(abs(x-WEST)<82&&abs(z-SOUTH)<75)return 0;
  if(abs(x-6)<19&&abs(z+1267)<27)return 0;
  if(abs(x-42)<4&&abs(z+1368)<7)return 0;
  if(abs(x+1207)<12&&abs(z+482)<10)return 0;
  if(x>-1239&&x<-1208&&abs(z+482.5-(x+1208)*.102)<3.959)return 0;
  let amount=1;
  for(const [u,v,w,h,q] of openings){
    if(abs(u-x)>w||abs(v-z)>h)continue;
    const r=((x-u)/w)**2+((z-v)/h)**2;
    amount=min(amount,q+(1-q)*smooth(.59,1,r));
  }
  return amount;
}
export function planGrove(atlas){
  const {trees,leaves,height}=atlas;
  const cells=new Cells(96);
  const points=[];
  const count=trees.length/2;
  for(let i=0;i<count;i++){
    const x=trees[i]*.5-3000,z=trees[i+count]*.5-3000,h=leaves[i]*.125;
    const keep=thin(x,z);
    const key=leaves[i+count]/255;
    if(keep<=0||key>keep*.941)continue;
    const y=height(x,z);
    if(y>2240||y<641)continue;
    const grove=noise(x/78,z/78);
    const random=hash2(x*2,z*2);
    const valley=1-smooth(930,1410,y);
    const broad=random<valley*.623+.387*grove-.16&&h<26;
    const type=broad?1:0;
    const canopy=noise(x/25+17,z/29-169);
    const actual=clamp(1.6+h*.742,3.9,22.8)*(broad?.918:1)*(.674+canopy*.46+.207*key);
    const width=actual*(.85+.47*key)*(broad?1.19:1.044);
    const pop=.817+grove*.25+random*.13+.105*canopy;
    const grey=.89+key*.184;
    const c=[pop*(.91+valley*.16),pop,pop*grey];
    const a=key*tau;
    const tree={id:i,x,y,z,w:width,h:actual,cos:cos(a),sin:sin(a),c,type,rank:random};
    cells.add(x,y,z,tree,actual*.312,actual);
    points.push(tree);
  }
  // Deliberate framing trees. The old linden sits left of the bridge,
  // its smaller neighbours mark the bend, leaving the spire in the clear.
  const planting=[
    [47.8,-1412.2,18.1,1,.86],[39.4,-1396.2,8.3,1],[30.6,-1391.1,2.8,1],
    [23,-1378.8,3.9,1],[19,-1373.8,4,1],[10,-1360.6,3.8,1],[19,-1348.2,5.1,1],
    [19.6,-1342.2,3.6,1],[12.2,-1332.5,3.2,1],[24.8,-1314.4,6.4,1],[19.8,-1302,8.1,1],
    [22.4,-1283.9,12.1,1],[23.2,-1261.9,15.3,0],[28.9,-1235,14.2,1],
    [-18.2,-1292.4,8.1,1],[-15.3,-1285.6,4.4,1],[-1.6,-1359.6,7.6,1],[-13.1,-1359.6,5.4,1],
    [-34.2,-1355.8,9.7,1],[-42.8,-1343.1,14.4,0],[-40.3,-1344.6,9.6,0],
    [-58.1,-1343.7,8.3,1],[-3.9,-1316.7,5.6,1],[-39.8,-1302.7,6.3,1],
    [-8.9,-1263.1,8.2,1],[-3.2,-1241.7,9.4,1],[13,-1246.2,8.1,0],
    [49.8,-1362,8.9,1],[43.8,-1340.8,5.3,1],[43.4,-1328,4.2,1],
    [64,-1396.1,13.4,1],[67.1,-1401.8,10.4,0],[79.6,-1422,11.4,0],[69,-1382,7.4,1],
    [9.3,-1429,5.4,1],[-19,-1427.6,11.2,1],
    [-1227,-489,10.4,0],[-1231,-491,6.3,0],[-1222,-472,15.1,0],
    [-1190,-469,8.3,0],[-1217,-489.2,6.1,0],[-1215.393,-478.49,4.426,1],
    [-1224,-493.5,5.213,1],[-1220,-475.58,4.028,0],[-881.8,331.7,8.208,0],
    [-880,338.4,11.848,0],[-885.79,317.53,6.131,0],[-861.19,327.874,3.715,1]
  ];
  for(let i=0;i<planting.length;i++){
    const [x,z,h,type,f=1]=planting[i];
    const y=height(x,z);
    const a=i*2.3999,v=hash2(i,461);
    const tree={x,y,z,h,w:h*f,id:count+i,rank:.04,feature:true,type,cos:cos(a),sin:sin(a),
      c:[.975+v*.202,1.007+v*.245,.883+v*.212]};
    cells.add(x,y,z,tree,h*.49,h);points.push(tree);
  }
  return {cells,points};
}

function makePool(ctx,level,type){
  const capacity=[108,446,2460,13920][level];
  const geo=prototype(type,level,ctx.cfg);
  const obj=new T.InstancedMesh(geo,ctx.surface,capacity);
  const colors=new T.InstancedBufferAttribute(new Float32Array(capacity*3),3);
  obj.instanceMatrix.setUsage(T.DynamicDrawUsage);
  obj.instanceColor=colors.setUsage(T.DynamicDrawUsage);
  obj.count=0;
  obj.name='Tree '+type+' / '+level;
  obj.frustumCulled=false;
  if(level<=2)obj.layers.enable(1);
  ctx.stage.add(obj);
  // The stems and their pigments are fixed within one style. A slight
  // change of angle often keeps exactly the same trees in each slot.
  // Only touch buffers between the first and last differing instance.
  const matrices=obj.instanceMatrix.array,previous=[];
  let first=capacity,last=0;
  function put(tree,scale){
    if(obj.count>=capacity)return false;
    const i=obj.count++,p=i*16;
    if(previous[i]===tree)return true;
    previous[i]=tree;
    first=min(first,i);last=i+1;
    const w=tree.w*.2*scale;
    matrices[p]=tree.cos*w;
    matrices[p+2]=-tree.sin*w;
    matrices[p+5]=tree.h*.2*scale;
    matrices[p+8]=tree.sin*w;
    matrices[p+10]=tree.cos*w;
    matrices[p+12]=tree.x;
    matrices[p+13]=tree.y-(level===3?min(1.6,tree.h*.09):.08);
    matrices[p+14]=tree.z;
    colors.setXYZ(i,tree.c[0],tree.c[1],tree.c[2]);
    return true;
  }
  function upload(){
    obj.visible=obj.count>0;
    if(first<last){
      for(const a of [obj.instanceMatrix,colors]){
        a.clearUpdateRanges();
        a.addUpdateRange(first*a.itemSize,(last-first)*a.itemSize);
        a.needsUpdate=true;
      }
    }
    first=capacity;last=0;
    return obj.count;
  }
  function dispose(){
    obj.removeFromParent();obj.dispose();geo.dispose();
  }
  return {obj,put,upload,dispose};
}

export function forest(ctx){
  const {atlas,cfg}=ctx,plan=planGrove(atlas);
  let banks=[],key='';
  const details=[0,0,0,0];
  ctx.forestPlan=plan;
  function build(){
    for(const list of banks)for(const pool of list)pool.dispose();
    banks=[0,1,2,3].map(level=>[0,1].map(type=>makePool(ctx,level,type)));
    ctx.invalidateShadow();
  }
  const here=new T.Vector3(),pivot=new T.Vector3();
  function draw(view){
    const next=[cfg.treeScale,cfg.crownScale,cfg.leafDetail].join('/');
    if(next===key&&view.sameView)return;
    if(next!==key){key=next;build()}
    for(const list of banks)for(const pool of list)pool.obj.count=0;
    const p=anchor(view);
    here.set(p.x,p.y,p.z);
    const c=view.pivot;
    if(view.ortho||view.distance<239)pivot.set(c.x,c.y,c.z);
    else pivot.copy(here);
    const limit=view.ortho?max(410,view.span*1.8):2370;
    const ratio=view.units*view.quality;
    for(const cell of plan.cells.items.values()){
      const distance=cell.bounds.distanceToPoint(here);
      if(distance>limit)continue;
      const shadows=cell.bounds.distanceToPoint(pivot)<109;
      if(!shadows&&!view.frustum.intersectsBox(cell.bounds))continue;
      const coarse=distance>1100;
      for(const tr of cell.values){
        const {x,y,z,h,type,rank}=tr;
        if(ctx.suppressed?.has(tr.id))continue;
        const d=Math.sqrt((x-p.x)**2+(y+h*.52-p.y)**2+(z-p.z)**2);
        if(coarse&&rank>clamp((2190-d)*.0012))continue;
        if(!shadows&&!sphereVisible(view.frustum,x,y+h*.52,z,h*.853))continue;
        const pixels=h/(max(1,view.ortho?1:d)*ratio);
        if(pixels<2.85&&rank>max(.076,pixels/3.9))continue;
        let lod=pixels>164?0:pixels>(type?49:64)?1:pixels>(type?13:18.5)?2:3;
        if(tr.feature&&d<460)lod=min(lod,pixels>64?0:1);
        if(view.ortho&&d>view.span*1.68+40)lod=max(lod,2);
        if(d>1700)lod=3;
        for(;lod<4;lod++){
          if(banks[lod][type].put(tr,cfg.treeScale))break;
        }
      }
    }
    for(let i=0;i<banks.length;i++)details[i]=banks[i].reduce((a,p)=>a+p.upload(),0);
    ctx.stats.trees=details;
  }
  return {draw};
}
