import * as T from 'three';
import {Batch,random,tau,tint} from './geometry.js';
import {waymarks} from './waymarks.js';
import {ranges} from './ranges.js';

const {floor,sin,cos,abs}=Math;
const fade=x=>{const t=Math.max(0,Math.min(1,x));return t*t*(3-2*t)};

// All positions are measured in metres in one persistent valley. There is
// no phase or clock in the terrain, so an IK target stays put through stance.
export function ground(x,z){
  const rise=fade((abs(z)-3)/39);
  return .58*sin(.046*x+.066*z)+.52*cos(x*.032-z*.039)+
    .08*sin(x*.29+z*.32)+.06*cos(.37*x-.14*z)+
    rise*(2.9*sin(.047*x+.058*z)+2.1*cos(x*.027-z*.086)+
      1.75*sin(.073*x+.121*z)+.55*sin(x*.18-z*.156))+
    fade((abs(z)-56)/101)*(5.2+3.7*sin(.03*x+.067*z));
}

// Every chunk shares its end rows with its neighbours. Across the valley
// use close samples at the stamping feet and coarser ones on the low hills.
export function pasture(b,k){
  const start=k*48-24;
  const strip=[0];
  for(let z=0;z<164;){
    z+=z<8?.5:z<28?1:z<64?2:4;
    strip.push(z);
  }
  const rows=strip.slice(1).reverse().map(z=>-z).concat(strip);
  for(let j=1;j<rows.length;j++){
    const z=rows[j-1],v=rows[j];
    const size=Math.max(abs(z),abs(v));
    const step=size<=8?.5:size<=28?1:size<=64?2:4;
    const pt=(x,z)=>[x,ground(x,z),z];
    // At changes of detail insert midpoints on the denser side.
    const split=size>8 && [8,28,64].includes(Math.min(abs(z),abs(v)));
    for(let x=start;x<start+48;x+=step){
      const a=pt(x,z),c=pt(x+step,z),d=pt(x+step,v),e=pt(x,v);
      if(!split)b.quad(a,c,d,e,0x879951,12);
      else{
        const m=pt(x+step*.5,z<0?v:z);
        if(z<0){
          b.tri(a,c,m,0x879951,12);b.tri(c,d,m,0x879951,12);b.tri(m,e,a,0x879951,12);
        }else{
          b.tri(a,m,e,0x879951,12);b.tri(m,c,d,0x879951,12);b.tri(m,d,e,0x879951,12);
        }
      }
    }
  }
}

const herbs=[0x728e44,0x768b32,0x92a84a,0xb7b850,0x547737,0x8da354,0x909943];
const flowers=[0xfffbcc,0xffe5aa,0xf3b035,0xe17548,0xffedbd,0xb1a0d4];
export function grasses(b,i,j){
  const rng=random(Math.imul(i+3023,73856093)^Math.imul(j+3007,19349663));
  const x0=i*24-12,z0=j*24-12;
  // Store the height above each root in the fractional part of its tag.
  // The bending shader always knows where the ground is, even on a hill.
  const tip=(x,y,z,h,c,flower=false)=>b.vertex([x,y+h,z],c,(flower?17:16)+Math.max(0,h)*.5);
  function blade(x,y,z,h,w,c,a,seed=false){
    const dx=cos(a)*w,dz=sin(a)*w;
    const px=x+dz*.83-h*.19,pz=z-dx*.8;
    const base=tint(c,.53);
    tip(x-dx,y-.038,z-dz,0,base);tip(x+dx,y-.038,z+dz,0,base);
    tip(px,y,pz,h,tint(c,1.17));
    if(seed){
      const col=tint(0xe2c776,.79+rng()*.28);
      tip(px,y,pz,h-.07,col);tip(px+.043,y,pz+.036,h+.019,col);
      tip(px-.054,y,pz-.013,h+.135,0xf2d797);
    }
  }
  for(let n=0;n<3200;n++){
    const x=x0+24*rng(),z=z0+24*rng(),y=ground(x,z);
    const height=.34+.12*sin(x*.93+z*.7)+.12*cos(.34*x-.47*z);
    const h=.105+height*(.48+.79*rng());
    const hue=herbs[floor(rng()*herbs.length)];
    const a=rng()*tau;
    const straw=sin(.43*x+.72*z)+sin(.42*x-z*.36)>.95;
    blade(x,y,z,h,.042+rng()*.072,hue,a,straw&&rng()<.32);
    blade(x+.08,y,z+.036,h*.84,.049+rng()*.049,hue,a+2.11);
    if(rng()>.48)blade(x-.06,y,z-.056,h*.74,.061,hue,a+4.24);
  }
  // Wildflowers grow in irregular drifts of related colours.
  for(let n=0;n<23;n++){
    const cx=x0+rng()*24,cz=z0+rng()*24,col=flowers[floor(rng()*flowers.length)];
    const count=5+floor(rng()*18);
    for(let k=0;k<count;k++){
      const a=rng()*tau,d=.13+2.6*rng()**1.6;
      const x=cx+cos(a)*d,z=cz+sin(a)*d*.69,y=ground(x,z);
      const h=.31+rng()*.41,r=.046+rng()*.047;
      const stem=0x667c40;
      tip(x-.023,y,z,0,stem);tip(x+.026,y,z+.012,0,stem);tip(x,y,z,h,stem);
      for(let u=0;u<4;u++){
        const angle=a+u*tau*.25;
        const at=(f,t)=>tip(x+r*cos(f),y,z+r*sin(f),h+t,col,true);
        tip(x,y,z,h-.025,tint(col,.91),true);
        at(angle-.64,.007);at(angle+.5,r*.78);
      }
      tip(x-r*.49,y,z,h+.012,0xffbe42,true);
      tip(x+r*.41,y,z+r*.42,h+.025,0xffc94a,true);
      tip(x+.01,y,z-r*.55,h+.026,0xffce6c,true);
    }
  }
}

// The cached chunks are immutable. Translating the camera only changes which
// whole chunks are resident, outside their distance fade. Fixed views keep
// the same scene even if the walking inn has long since exited the frame.
export function prairie(scene,material,foliage){
  const root=new T.Group(),stores=new Map();
  scene.add(root);
  function chunk(name,build,shader=material){
    if(stores.has(name))return;
    const b=new Batch(false,name.startsWith('steppe')||name.startsWith('bank')?36000:6200);build(b);
    const part=new T.Mesh(b.geometry(),shader);
    part.name=name;
    root.add(part);stores.set(name,part);
  }
  let last;
  function update(x,z){
    root.visible=true;
    const a=Math.round(x/24),b=Math.round(z/24);
    const c=Math.round(x/48),m=Math.round(x/192);
    const stamp=[a,b,c,m].join();
    if(last===stamp)return;
    last=stamp;
    const active=new Set();
    function keep(key,...args){active.add(key);chunk(key,...args)}
    for(let i=m-7;i<=m+6;i++){
      for(const s of [-1,1])keep('ridge'+i+':'+s,t=>ranges(t,i*192,i*192+192,s));
    }
    for(let i=c-8;i<=c+8;i++){
      keep('bank'+i,t=>pasture(t,i));
      if(abs(i-c)<=5)keep('stones'+i,t=>waymarks(t,i,ground));
    }
    for(let i=a-2;i<=a+2;i++)for(let j=b-2;j<=b+2;j++)
      keep('steppe'+i+':'+j,t=>grasses(t,i,j),foliage);
    for(const [id,part] of stores)if(!active.has(id)){
      root.remove(part);part.geometry.dispose();stores.delete(id);
    }
  }
  return {root,update};
}
