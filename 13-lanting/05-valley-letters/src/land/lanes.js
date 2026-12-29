// A local, high-resolution layer of painted paths, setbacks and
// soft contact shadows. The mask is drawn from world vectors. It follows
// the exact terrain in the shader, even when the surface is re-triangulated.
import * as T from 'three';
import {min,max,cos,sin,clamp,tau,hypot,round,floor} from '../core/math.js';
import {anchor} from '../core/spatial.js';
import {lotDistance} from '../town/hamlets.js';
import {WEST,SOUTH} from './atlas.js';

const landmarks=[
  [2.6,-1263,16,24,.0457],[11,-1272,6.2,6,.04],
  [-52.66,-1894.97,93,22,1.704136],[-29.83,-1897,26,145,.137],
  [-96,-1941,35,28,.22],[-81.2,-1932,34,27,-1.368],[-77,-1921,17,15,-1.368],[-84,-1946,12,16,-1.368],[-1346,-1686,46,66,.17],[-1341.91,-1660.8,21,23,.192],
  [-909.287,-20.397,1.588,4.991,1.13813],[-919.42,-44.2,24,37,.285],[-944,-45,21.1,55.2,-.0475],
  [-956,-52,13,5.73,-.0475],[-944,-69,36,5.9,-.0475],
  [-847.41,1936.18,20.06,71,-.13481],[-832.113,1913.921,16.319,26.292,-.15289],
  [-869.256,1950.796,16.424,10.763,1.2342],[-848.36,1970.966,16.45,7.664,-.13481]
];
const additions=[
  [0,1,1.89,[-11.71,796.352,-1349.43,-1.62,789,-1356.69,3.19,789,-1358]],
  [0,1,1.67,[-5.54,795,-1328.14,2.8,791,-1328.14]],
  [0,2,2.73,[.21,795,-1284.04,.83,795,-1280.1,2.91,795,-1279.35,2.91,795,-1277.4]],
  [0,2,2.09,[-11.97,795,-1281.25,-6,795,-1279.1,-2,795,-1279.9,2,795.19,-1281]],
  [0,1,1.36,[-6,795,-1279.1,-7,795,-1271,-7.1,795,-1254,-4,795,-1249,3,795,-1248,9,795,-1249]],
  [0,1,1.82,[1.68,795,-1286,1.78,795,-1282.7,2,795,-1281,7,795,-1281,14,795,-1280,16,795,-1277,16,795,-1265,14,795,-1253,9,795,-1249]]
];

const side=26;
const index=(x,z)=>floor(x/side)*4096+floor(z/side);
export function passage(atlas,lots){
  const cells=new Map(),paths=[];
  function add(x0,z0,x1,z1,key,val){
    for(let u=floor(x0/side);u<=floor(x1/side);u++)
      for(let v=floor(z0/side);v<=floor(z1/side);v++){
        const i=u*4096+v;
        let cell=cells.get(i);
        if(!cell){cell={houses:[],segments:[]};cells.set(i,cell)}
        cell[key].push(val);
      }
  }
  const hero=landmarks.map(([x,z,w,d,yaw])=>({x,z,w,d,co:cos(yaw),si:sin(yaw),radius:hypot(w,d)*.5}));
  for(const lot of [...lots,...hero]){
    const {x,z,radius:r}=lot;
    add(x-r-8,z-r-8,x+r+8,z+r+8,'houses',lot);
  }
  function corridor(row,kind){
    const [id,level,width,p]=row;
    const w=kind==='trail'?(width>=8?5.9:width===1?1.156:width)*(width>=3?1.07:.957):width;
    let left=1e9,top=1e9,right=-1e9,bottom=-1e9;
    const r=w*.5+8;
    for(let i=3;i<p.length;i+=3){
      const x=p[i-3],z=p[i-1],u=p[i],v=p[i+2];
      const dx=u-x,dz=v-z;
      const length=dx*dx+dz*dz;
      if(length<.0001)continue;
      const bounds=[min(x,u)-r,min(z,v)-r,max(x,u)+r,max(z,v)+r];
      const q={x,z,dx,dz,radius:w*.5,inv:1/length,kind,width:w,level};
      add(...bounds,'segments',q);
      left=min(left,bounds[0]);top=min(top,bounds[1]);
      right=max(right,bounds[2]);bottom=max(bottom,bounds[3]);
    }
    if(kind==='trail'&&level!==3||kind==='auxiliary'&&!level)
      paths.push({id,level,width:w,p,left,top,right,bottom,kind});
  }
  for(const row of [...atlas.roads,...additions])corridor(row,'trail');
  for(const row of atlas.streams)if(row[2]>=1.5||row[0]===166521){
    const widened=row.slice();
    widened[2]=row[0]===237573?7.895:row[0]===166521||row[0]===231534?3.72:row[2]+1.03;
    corridor(widened,'water');
  }
  for(const row of atlas.rail)corridor(row,'auxiliary');
  for(const p of [atlas.route.main,atlas.route.bypass]){
    if(p?.length)corridor([0,0,5.7,p.flat()],'line');
  }
  paths.sort((a,b)=>a.width-b.width);
  function distance(x,z,kind,range=9){
    const cell=cells.get(index(x,z));
    let m=range;
    if(!cell)return m;
    if(!kind||kind==='house'){
      for(const q of cell.houses)m=min(m,lotDistance(q,x,z));
      if(kind)return m;
    }
    for(const s of cell.segments){
      if(kind&&s.kind!==kind)continue;
      const u=x-s.x,v=z-s.z;
      const t=clamp((u*s.dx+v*s.dz)*s.inv);
      m=min(m,Math.sqrt((u-t*s.dx)**2+(v-t*s.dz)**2)-s.radius);
    }
    return m;
  }
  return {paths,cells,distance};
}

export function paintLanes(ctx){
  const {atlas,lots,uniforms}=ctx;
  const {paths}=ctx.passage=passage(atlas,lots);
  const size=1536,span=512;
  const pad=document.createElement('canvas');
  pad.width=pad.height=size;
  const g=pad.getContext('2d',{alpha:false});
  const ink=new T.CanvasTexture(pad);
  ink.flipY=false;
  ink.generateMipmaps=true;
  const u=new T.Vector2(1e5,1e5);
  uniforms.smallInk={value:ink};
  uniforms.inkOrigin={value:u};
  let gruebi=false,prev=0;
  function draw(view){
    const {x,z}=anchor(view);
    const sx=round(x/160)*160-span/2,sz=round(z/160)*160-span/2;
    if(sx===u.x&&sz===u.y&&ctx.gruebi===gruebi&&prev===ctx.replant)return;
    u.set(sx,sz);
    gruebi=ctx.gruebi;prev=ctx.replant;
    g.setTransform(1,0,0,1,0,0);
    g.fillStyle='black';
    g.fillRect(0,0,size,size);
    const k=size/span;
    g.setTransform(k,0,0,k,-sx*k,-sz*k);
    g.lineCap='round';
    g.lineJoin='round';
    for(const p of paths){
      if(p.left>sx+span||p.right<sx||p.top>sz+span||p.bottom<sz)continue;
      const pts=p.p,aux=p.kind==='auxiliary';
      g.beginPath();
      for(let i=0;i<pts.length;i+=3){
        if(!i)g.moveTo(pts[i],pts[i+2]);
        else g.lineTo(pts[i],pts[i+2]);
      }
      const lane=aux?'#843300':p.level===2?'#ff2000':'#efda00';
      g.strokeStyle=aux?'#723b00':p.level===2?'#995900':'#867a00';
      g.lineWidth=p.width+(p.width>3?.41:.23);g.stroke();
      g.lineWidth=p.width;g.strokeStyle=lane;
      g.stroke();
    }
    if(gruebi){
      g.fillStyle='black';g.fillRect(WEST-73,SOUTH-66,146,132);
    }
    const selected=(x,z)=>x>=sx-38&&z>=sz-38&&x<=sx+span+38&&z<=sz+span+38;
    g.globalCompositeOperation='lighter';
    for(const {x,z,yaw,w,d,old} of lots){
      if(!selected(x,z)||old&&gruebi)continue;
      g.save();g.translate(x,z);g.rotate(-yaw);
      for(const m of [.22,.47,1.02,1.96,3.5]){
        g.fillStyle=m<1?'#000044':'#00002a';
        g.fillRect(-w/2-m,-d/2-m,w+m*2,d+m*2);
      }
      g.restore();
    }
    g.fillStyle='#000035';
    for(const cell of ctx.forestPlan.cells.items.values()){
      const {min:a,max:b}=cell.bounds;
      if(a.x>sx+span||b.x<sx||a.z>sz+span||b.z<sz)continue;
      for(const tree of cell.values){
        const {x,z,w,type}=tree;
        if(!selected(x,z)||ctx.suppressed?.has(tree.id))continue;
        for(const t of [.581,1,1.57]){
          g.beginPath();g.arc(x,z,w*(type?.285:.18)*t,0,tau);g.fill();
        }
      }
    }
    g.globalCompositeOperation='source-over';
    ink.needsUpdate=true;
  }
  return {draw,ink};
}
