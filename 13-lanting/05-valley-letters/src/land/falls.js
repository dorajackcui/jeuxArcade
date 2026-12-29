import * as T from 'three';
import {sin,cos,max,ceil,smooth,lerp,clamp,PI,tau} from '../core/math.js';
import {anchor} from '../core/spatial.js';
import {random} from '../core/geometry.js';
import common from '../art/shared.glsl';
import sky from '../art/sky.glsl';
import vertexShader from '../art/spray.vert';
import spray from '../art/spray.frag';

// The surveying grid cannot describe an overhang. Push the descending
// stream out from the lip into a free plume. Beneath the lip it leans
// back into the wet ledges, then sweeps out onto the apron of the cliff.
const staubbach=[
  [-251.36,1127.25,-921.83],[-246.45,1125.03,-922.86],
  [-242.51,1117,-923.92],[-235.62,1093.4,-925.59],
  [-229.83,1049.61,-926.07],[-228.31,1001.28,-926.14],
  [-229.23,941.52,-923.12],[-227.51,916.48,-921.74],
  [-220.69,891.4,-925.03],[-215.1,858.82,-924.91],
  [-211.44,824.37,-923.65]
];
const widths=new Map([[221130,1],[232216,.51],[232217,.39],[196836,.722],[191762,.825],
  [191764,.39],[196838,.381],[231608,.553],[221134,.355],[232957,.287],
  [232692,.316],[230446,.36],[188785,.475],[197874,.635],[197858,.435]]);
function trail(key,points,power){
  const main=key===221130;
  const rng=random(key);
  const path=main?staubbach:points;
  const top=path[0],low=path.at(-1);
  const drop=top[1]-low[1];
  if(drop<26)return;
  const n=main?131:ceil(drop/6.3);
  const normal=top[0]<0?1:-1;
  function at(t){
    const y=top[1]-t*drop;
    let j=1;
    while(j<path.length-1&&path[j][1]>y)j++;
    const a=path[j-1],b=path[j],u=clamp((a[1]-y)/max(.36,a[1]-b[1]));
    const v=main?0:normal*(1.58+sin(PI*t)*4.1)*power;
    return [lerp(a[0],b[0],u)+v,y,lerp(a[2],b[2],u)];
  }
  const pos=[],pass=[],idx=[];
  function strip(i,spray){
    const az=tau*rng();
    const plane=az+PI*.5,offR=rng(),offset=rng()*tau;
    const seed=(main?70:0)+(spray?31:1)+i+.5*power;
    const first=pos.length/3;
    for(let k=0;k<=n;k++){
      // Uniform in time gives extra control points at the crest.
      const u=k/n,t=u*u;
      const p=at(t),s=Math.sqrt(2*drop/9.81)*u;
      const radius=power*(1.68+7.742*smooth(0,.378,u)+1.883*sin(t*16.7)+1.61*sin(7.6*t+offset));
      const angle=offset+.421*cos(4.44*u+az)+.074*sin(6.71*s+offset);
      const reach=radius*(spray?1.15:1.126)*offR;
      let w=radius*(spray?2.7+2.43*t:.459+.738*offR);
      if(!main)w*=.766;
      const a=plane+.327*sin(s+offset);
      for(const sign of [-1,1]){
        pos.push(p[0]+cos(a)*sign*w+cos(angle)*reach,p[1],p[2]+sin(a)*sign*w+sin(angle)*reach);
        pass.push(sign,s,t,seed);
      }
      if(k>0){
        const j=first+2*k;
        idx.push(j-2,j-1,j+1,j+1,j,j-2);
      }
    }
  }
  for(let i=0;i<(main?4:2);i++)strip(i,true);
  for(let i=0;i<(main?9:4);i++)strip(i,false);
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('passage',new T.Float32BufferAttribute(pass,4));
  g.setIndex(idx);g.computeBoundingSphere();
  g.boundingSphere.radius+=12;
  return g;
}

export function falls(ctx){
  const material=new T.ShaderMaterial({
    uniforms:ctx.uniforms,vertexShader,fragmentShader:common+sky+spray,
    transparent:true,side:T.DoubleSide,depthTest:false,depthWrite:false,
    forceSinglePass:true
  });
  const falls=[];
  for(const [key,name,points] of ctx.atlas.falls){
    const power=widths.get(key);
    if(!power)continue;
    const g=trail(key,points,power);
    if(!g)continue;
    const mesh=new T.Mesh(g,material);
    mesh.name='Brume · '+name;
    mesh.renderOrder=1;
    ctx.air.add(mesh);falls.push(mesh);
  }
  const point=new T.Vector3();
  function draw(view){
    const q=anchor(view);
    point.set(q.x,q.y,q.z);
    const limit=view.ortho?view.span*2.5:5750;
    for(const mesh of falls){
      mesh.visible=mesh.geometry.boundingSphere.distanceToPoint(point)<limit;
    }
  }
  return {draw,falls};
}
