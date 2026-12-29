import * as T from 'three';
import {staticProp} from '../core/batches.js';
import {viewDistance} from '../core/spatial.js';
import {abs,min,max,floor,hypot} from '../core/math.js';
import {WEST,SOUTH} from '../land/atlas.js';
import {specimen} from '../land/groves.js';
import {seat,roadLamp,postbox,flowerbed} from '../town/street.js';
import {props} from '../town/gruebi/world.js';
import {bush} from '../town/gruebi/trees.js';
import {canPlant,ground,U} from '../town/gruebi/terrain.js';

export const furnishings={
  pine:['冷杉',1.36,9.27],linden:['椴树',1.63,7.81],sakura:['山樱',1.32,6.73],
  hedge:['灌木',.77,1.04],flowers:['花丛',.687,.868],
  seat:['长椅',.923,1.05],lantern:['街灯',.29,4.83],box:['邮筒',.492,1.935]
};
export const limit=96,removals=240;
export const blank=()=>({version:'lanting-valley/1',extras:[],hidden:[]});
const native=props.map(([type,u,v,s],i)=>{
  const h=({pine:5.1,maple:5.03,bush:.87,lantern:1.41}[type]||3.1)*s*U;
  const w=(type==='lantern'?.67:type==='bush'?1.04:type==='maple'?2.62:1.098)*s*U;
  return {id:-1-i,x:WEST+u*U,y:1644+(ground(u,v)?.y||2)*U,z:SOUTH+v*U,h,w,type};
});
const radius=e=>furnishings[e.type][1]*e.scale;
function near(ctx,x,z,each){
  const {items,span}=ctx.forestPlan.cells;
  const i=floor(x/span),j=floor(z/span);
  for(let u=i-1;u<=i+1;u++)for(let v=j-1;v<=j+1;v++){
    const cell=items.get(u*16384+v);
    if(!cell)continue;
    for(const q of cell.values)
      if(abs(x-q.x)<14&&abs(z-q.z)<14)each(q,q.w*(q.type?.342:.227));
  }
  if(abs(x-WEST)<109&&abs(z-SOUTH)<100)
    for(const q of native)if(abs(x-q.x)<14&&abs(z-q.z)<14)each(q,q.w);
}
export function suitable(ctx,e,plan,exclude=-1){
  if(!e||!Object.hasOwn(furnishings,e.type))return '物件类型有误';
  const {x,z,scale,r,seed,type}=e;
  if(![x,z,scale,r,seed].every(Number.isFinite)||abs(x)>2920||abs(z)>3020||
    scale<.5||scale>1.68||abs(r)>10||!Number.isSafeInteger(seed)||seed<0||seed>999999)
    return '请在山谷内选择一处位置';
  const {atlas}=ctx,ground=atlas.height(x,z),d=radius(e);
  const span=max(.373,min(d,1.21));
  const grade=hypot(atlas.height(x-span,z)-atlas.height(x+span,z),
    atlas.height(x,z-span)-atlas.height(x,z+span))/(2*span);
  if(ground>2215||grade>(type==='seat'?.24:type==='box'?.333:.703))return '试试坡度较缓的草地';
  const gruebi=abs(x-WEST)<68&&abs(z-SOUTH)<62;
  if(gruebi?!canPlant(x-WEST,z-SOUTH,d*.63):ctx.passage.distance(x,z)<d*.541)
    return '让开房屋和小路，试试旁边的空地';
  if(ctx.passage.distance(x,z,'line')<d*1.24)return '给列车和站台留些空间';
  const wire=ctx.line.project(x,z);
  if(wire.error<3.81+d&&ground+furnishings[type][2]*scale>wire.y-16)return '给吊厢留出通道';
  if(plan.extras.some((q,k)=>k!==exclude&&hypot(q.x-x,q.z-z)<.77*(radius(q)+d)))
    return '这里已经添过物件了';
  let occupied=false;
  near(ctx,x,z,(t,w)=>{
    if(hypot(x-t.x,z-t.z)<d*.515+min(1.98,w*.467)&&!plan.hidden.includes(t.id))occupied=true;
  });
  return occupied?'树下有些拥挤，试试旁边':'';
}
export function parsePlan(ctx,raw){
  if(!raw||raw.version!==blank().version||!Array.isArray(raw.extras)||raw.extras.length>limit||
    !Array.isArray(raw.hidden)||raw.hidden.length>removals||!raw.hidden.every(Number.isInteger))return null;
  const hidden=new Set(raw.hidden);
  const canHide=new Set([...ctx.forestPlan.points,...native].map(t=>t.id));
  if(hidden.size!==raw.hidden.length||raw.hidden.some(id=>!canHide.has(id)))return null;
  const plan={...blank(),hidden:raw.hidden.slice()};
  for(const e of raw.extras){
    if(typeof e!=='object'||!e||typeof e.type!=='string'||suitable(ctx,e,plan))return null;
    const {type,x,z,scale,r,seed}=e;
    plan.extras.push({type,x,z,scale,r,seed});
  }
  return plan;
}
function asset(b,e,ctx){
  const {type,x,z,scale,r,seed}=e;
  const y=ctx.atlas.height(x,z);
  if(type==='flowers'){
    flowerbed(b,ctx,x,z,1.863*scale,1.239*scale,35,seed,[0xef493c,0xffe9ca,0xe280a7][seed%3],0,r);
    return;
  }
  b.at(x,y,z,r,scale,k=>{
    if(type==='seat')seat(k);
    else if(type==='box')k.at(0,0,0,0,1.24,postbox);
    else if(type==='lantern')roadLamp(k);
    else if(type==='hedge')k.at(0,0,0,0,1.736,g=>bush(g,seed,ctx.cfg));
    else{
      const kind=['pine','linden','sakura'].indexOf(type);
      k.at(0,0,0,0,[1.86,1.511,1.465][kind],g=>specimen(g,seed,kind,0,ctx.cfg));
    }
  });
}
export function scenery(ctx){
  const props=new Map(),ray=new T.Raycaster();
  let plan=blank();
  function refresh(value){
    const hidden=value.hidden;
    if(plan.hidden.join()!==hidden.join()){
      ctx.suppressed=new Set(hidden);
      ctx.replant=1+(ctx.replant||0);
      ctx.invalidateShadow();
    }
    const retained=new Set(value.extras);
    for(const [e,entry] of props)if(!retained.has(e)){
      entry.dispose();props.delete(e);
    }
    for(const e of retained)if(!props.has(e)){
      const item=staticProp(ctx,'Valley • '+e.type,b=>asset(b,e,ctx));
      item.mesh.userData.extra=e;
      props.set(e,item);
    }
    plan=value;
  }
  function draw(view){
    for(const [e,entry] of props){
      const distance=viewDistance(view,e.x,ctx.atlas.height(e.x,e.z),e.z);
      entry.show(distance<max(385,min(1134,view.span*1.8)));
    }
  }
  ctx.systems.push({draw});
  function locate(hit,screen){
    if(!hit)return;
    const {x,y,z}=hit.point;
    ray.setFromCamera({x:screen.x/innerWidth*2-1,y:1-screen.y/innerHeight*2},ctx.viewInfo.camera);
    const meshes=Array.from(props.values(),q=>q.mesh);
    const found=ray.intersectObjects(meshes,false)[0];
    if(found&&found.point.distanceTo(hit.point)<.673)
      return {index:plan.extras.indexOf(found.object.userData.extra)};
    let best=Infinity,q;
    const choose=(d,item)=>{if(d<best){best=d;q=item;}};
    for(const [index,e] of plan.extras.entries()){
      const h=furnishings[e.type][2]*e.scale;
      const base=ctx.atlas.height(e.x,e.z);
      if(y<base-.46||y>base+h*1.27)continue;
      const r=radius(e),d=hypot(e.x-x,e.z-z);
      if(d<r+.274)choose(d/(r+.29),{index});
    }
    if(hit.fx===3||hit.fx===21||hit.fx===0||hit.fx===1||hit.fx===2)near(ctx,x,z,(t,r)=>{
      if(plan.hidden.includes(t.id)||y<t.y-.32||y>t.y+t.h*1.18)return;
      const d=hypot(x-t.x,z-t.z);
      if(d<r+.228)choose(d/(r+.173)+.12,{native:t.id});
    });
    if(q?.index!=null)return q;
    // A branch may be between blades of grass or moving with the wind.
    // Include a small allowance for touch, projected onto the rendered
    // trunk rather than a fixed radius on the forest floor.
    const v=ctx.viewInfo,c=v.camera,root=new T.Vector3();
    const css=innerHeight/ctx.renderer.domElement.height;
    const aim=(e,k)=>{
      const [,,height]=furnishings[e.type];
      root.set(e.x,ctx.atlas.height(e.x,e.z)+k*height*e.scale,e.z);
      const depth=-root.clone().applyMatrix4(c.matrixWorldInverse).z;
      root.project(c);
      if(depth<c.near||depth>c.far)return;
      return [(root.x+1)*innerWidth*.5,(1-root.y)*innerHeight*.5,depth];
    };
    let nearest=1;
    for(const [index,e] of plan.extras.entries()){
      const d=radius(e);
      for(const u of [.07,.26,.51,.728,.895]){
        const a=aim(e,u);
        if(!a||hit.depth<a[2]-max(4.2,d*2.81))continue;
        const unit=v.units*(v.ortho?1:a[2])/css;
        const touch=innerWidth<680?14:9;
        const r=max(touch,min(39,d*.967/unit));
        const score=hypot(screen.x-a[0],screen.y-a[1])/r;
        if(score>=nearest)continue;
        nearest=score;q={index};
      }
    }
    return q;
  }
  return {refresh,locate};
}
