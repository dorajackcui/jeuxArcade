// Root-height wind, flower heads and resident chunks adapted from 风驿
// (prairie.js). Each patch has a permanent address. Increasing detail
// adds plants between the same established tufts.
import {random,tint} from '../core/geometry.js';
import {staticProp} from '../core/batches.js';
import {abs,cos,sin,tau,max,min,floor,ceil,hypot,smooth,seed2,noise} from '../core/math.js';
import {anchor,sphereVisible} from '../core/spatial.js';
import {WEST,SOUTH} from './atlas.js';

const colours=[0x829d41,0x8da03a,0x617e31,0x82943d,0xb0ac4c,0x729337,0x657d39];
const flowers=[0xfff3c1,0xfff4d9,0xffbc2a,0xe5783e,0xffdb63,0xbc9cd3,0xdb756b];
const stride=14;

function tip(b,x,y,z,h,c,flower=false){
  b.vertex([x,y+h,z],c,(flower?13:12)+max(0,h)*.5);
}
function blade(b,x,y,z,h,w,c,a,straw){
  const dx=cos(a)*w,dz=sin(a)*w;
  const px=x+dz*.83-h*.184,pz=z-dx*1.04;
  const base=tint(c,.586);
  tip(b,x-dx,y-.086,z-dz,0,base);tip(b,x+dx,y-.086,z+dz,0,base);
  tip(b,px,y,pz,h,tint(c,1.257));
  if(straw){
    const col=0xe2c776;
    tip(b,px,y,pz,h-.061,col);
    tip(b,px+.041,y,pz+.033,h+.023,col);
    tip(b,px-.048,y,pz-.021,h+.153,0xf3d593);
  }
}

export function floret(b,x,y,z,h,r,a,col,detail=true){
  const stem=0x667c40;
  tip(b,x-.023,y-.082,z,0,stem);tip(b,x+.026,y-.082,z+.012,0,stem);tip(b,x-.045,y,z,h,stem);
  x-=.045;
  const n=detail?5:3;
  for(let i=0;i<n;i++){
    const angle=a+i*tau/n;
    const at=(f,t)=>tip(b,x+r*cos(f),y,z+r*sin(f),h+t,col,true);
    tip(b,x,y,z,h-.025,tint(col,.918),true);
    at(angle-PIOver(n),.014);at(angle+PIOver(n),r*.796);
  }
  if(detail){
    tip(b,x-r*.46,y,z,h+.012,0xffbe42,true);
    tip(b,x+r*.45,y,z+r*.42,h+.032,0xffc94a,true);
    tip(b,x+.01,y,z-r*.55,h+.041,0xffce6c,true);
  }
}
const PIOver=n=>Math.PI/n;

function patch(ctx,b,i,j,lod){
  const {atlas,passage}=ctx;
  const x0=i*stride,z0=j*stride;
  const seed=seed2(i+1579,j+22473);
  const centerX=x0+stride*.5,centerZ=z0+stride*.5;
  const wood=atlas.canopy(centerX,centerZ);
  const seedRate=noise(centerX*.027,centerZ*.027);
  const dense=(1-.546*wood)*(.613+.579*seedRate);
  const rise=atlas.height(centerX,centerZ);
  const amount=dense*(1-smooth(1950,2250,rise));
  const village=abs(centerX-WEST)<87&&abs(centerZ-SOUTH)<86;
  const spring=ctx.springGrass;
  const free=(x,z)=>{
    if(spring&&(x-spring.x)**2+(z-spring.z)**2<spring.r**2)return false;
    if(village&&abs(x-WEST)<76&&abs(z-SOUTH)<68)return false;
    if(passage.distance(x,z)<.22)return false;
    const a=atlas.height(x+.355,z),e=atlas.height(x-.355,z);
    const q=atlas.height(x,z+.355),u=atlas.height(x,z-.355);
    return (a-e)**2+(q-u)**2<.394;
  };
  for(let p=2;p>=lod;p--){
    const rng=random(seed+123173*p);
    const limit=floor([713,252,74][p]*amount);
    for(let k=0;k<limit;k++){
      const x=x0+stride*rng(),z=z0+stride*rng();
      if(!free(x,z))continue;
      const y=atlas.height(x,z);
      const f=noise(x*.221,z*.221);
      const c=colours[floor(rng()*colours.length)];
      const hue=tint(c,(.817+.287*f+.115*rng())*(1-.208*wood));
      const a=tau*rng();
      const h=(.17+.317*f)*(.547+.839*rng())*(1+.118*p);
      const w=.041+.067*rng()+p*.022;
      const seedHeads=f>.716&&rng()<.45;
      blade(b,x,y,z,h,w,hue,a,seedHeads);
      blade(b,x+.083,y,z+.038,h*.787,w*.851,hue,a+2.11);
      if(p===0&&rng()<.64)blade(b,x-.089,y,z-.046,h*.717,.066,hue,a+4.17);
    }
  }
  const rng=random(seed+1211);
  const count=floor((.47+noise(i*.423,j*.39))*amount*(9.7-wood*6.5));
  for(let k=0;k<count;k++){
    const u=x0+2+(stride-4)*rng(),v=z0+1+(stride-2)*rng();
    const col=flowers[floor(rng()*flowers.length)];
    const n=7+floor(rng()*18);
    for(let t=0;t<n;t++){
      const a=rng()*tau,d=.13+2.71*rng()**1.5;
      const x=u+cos(a)*d,z=v+sin(a)*d*.617;
      const h=.278+rng()*.395,r=.055+rng()*.061;
      if(t>=n*(lod===2?.441:lod===1?.72:1)||!free(x,z))continue;
      floret(b,x,atlas.height(x,z),z,h,r,a,t%9?col:flowers[0],lod===0);
    }
  }
}

export function meadows(ctx){
  const pool=new Map(),active=new Map();
  const {height}=ctx.atlas;
  const counts=[0,0,0];
  let frame=0,triangles=0,last;
  function draw(view){
    if(view.sameView&&ctx.cfg.meadowHeight===last)return;
    last=ctx.cfg.meadowHeight;
    frame++;counts.fill(0);
    const c=anchor(view),q=view.quality;
    const ortho=view.ortho;
    const meters=view.units*q;
    const range=ortho?min(115,view.span*1.42+21):min(153,.264/meters);
    const cx=floor(c.x/stride),cz=floor(c.z/stride);
    const n=min(12,ceil(range/stride));
    const z0=abs(c.z)<3760&&abs(c.x)<3690;
    if(z0&&(!ortho||meters<.31)&&c.y<2340&&ctx.cfg.meadowHeight>.06){
      for(let j=cz-n;j<=cz+n;j++)for(let i=cx-n;i<=cx+n;i++){
        const x=(i+.5)*stride,z=(j+.5)*stride;
        const y=height(x,z);
        if(y>2240)continue;
        const d=hypot(x-c.x,y-c.y,z-c.z);
        if(d>range||!sphereVisible(view.frustum,x,y,z,15.6))continue;
        const r=meters*(ortho?1:max(2,d-3));
        const lod=r<.039?0:r<.108?1:2;
        const key=(i*2048+j)*4+lod;
        let item=pool.get(key);
        if(!item){
          const prop=staticProp(ctx,'Wild grass '+i+'/'+j,b=>patch(ctx,b,i,j,lod),0);
          item={prop,frame};
          triangles+=prop.triangles;
          pool.set(key,item);
        }
        if(item.prop.triangles===0)continue;
        item.frame=frame;item.prop.show();active.set(key,item);
        counts[lod]+=item.prop.triangles;
      }
    }
    for(const [k,item] of active)if(item.frame!==frame){
      item.prop.show(false);active.delete(k);
    }
    if(triangles>364000||pool.size>544){
      const list=[...pool.entries()].sort((a,b)=>a[1].frame-b[1].frame);
      for(const [key,item] of list){
        if(item.frame===frame||(triangles<=294000&&pool.size<430))break;
        triangles-=item.prop.triangles;
        item.prop.dispose();pool.delete(key);
      }
    }
    ctx.stats.grass=counts;
  }
  return {draw,pool};
}
