import {BufferAttribute} from 'three';
import {Batch,random,tau,tint} from './geometry.js';

export function level(x,z) {
  const r=Math.min(1,Math.abs(z)*.07);
  return .107*Math.sin(x*.28+z*.32)+.077*Math.cos(x*.47-z*.142)
    +r*r*(.82*Math.sin(x*.174-z*.13)+.73*Math.cos(x*.207+z*.31)+.28*Math.sin(z*.77));
}
export const width=88;
function ground(b,compact){
  if(compact){
    const pt=(i,j)=>[i*.375,0,j*.375];
    for(let i=-42;i<42;i++)for(let j=-14;j<14;j++){
      b.quad(pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1),0x687444,2);
    }
    return;
  }
  const m=68, step=width/(2*m), col=0x9dbd4a;
  const pt=(i,j)=>[i*step,0,j*step];
  for(let i=-m;i<m;i++)for(let j=-m;j<m;j++){
    b.quad(pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1),col,2);
  }
}
function flowers(b,x,z,r,h,c){
  const q=[x,h,z],a=r*tau;
  b.beam([x+.06,0,z],q,.023,0x437339,.022,4);
  const rad=.05+.052*r;
  for(let j=0;j<5;j++){
    const v=a+j*tau/5,w=v+tau/5;
    const at=(v,scale,y)=>[x+rad*Math.cos(v)*scale,h+y,z+rad*Math.sin(v)*scale];
    const u=at(v,1.1,.02),m=at(v+.54,1.42,.07),p=at(w,1.05,.024);
    b.tri(u,m,q,c,4); b.tri(q,m,p,tint(c,.89),4);
  }
  b.tri([x-rad*.47,h+.042,z],[x+rad*.42,h+.033,z-rad*.46],[x+.013,h+.044,z+rad*.52],0xffc43a,4);
}
export function meadow(compact=false) {
  const b=new Batch(),rng=random(81101),anchors=[];
  ground(b,compact);
  const field=b.count;
  const w=compact?31.5:width,d=compact?10.5:width;
  const green=compact?[0x8d953e,0x6c8834,0x95a949,0x61833b,0xc1a55e,0x547535,0x3b5c33]:[0x88b633,0x6a9a36,0xc0ce49,0x75ae42,0xe2da66,0x659444,0x427947];
  const paint=[0xfffbd9,0xfff7de,0xffb412,0xe13a25,0xff5b3c,0x867ac8];
  function tuft(x,z,h,steps) {
    const hue=green[Math.floor(rng()*green.length)];
    for(let j=0;j<steps;j++){
      const dx=(rng()-.5)*.46, dz=(rng()-.5)*.36;
      const a=tau*rng(),w=(.027+.093*rng())*Math.min(1,.73+.7*h);
      const u=w*Math.cos(a),v=w*Math.sin(a),len=h*(.58+rng()*.82);
      b.tri([x+dx-u,-.047,z+dz-v],[x+dx+u,-.047,z+dz+v],
        [x+dx+v*1.72-.015,len,z+dz-u*1.63],tint(hue,.87+rng()*.26),3);
    }
  }
  // Each clump wraps as one unit so its triangles never span the seam.
  let last=field;
  function store(x,z) {
    for(;last<b.count;last++)anchors.push(x,z);
  }
  for(let j=0;j<(compact?6700:33700);j++){
    const x=(rng()-.5)*w,z=(rng()-.5)*d;
    if(Math.abs(z)>32&&rng()<.38)continue;
    const h=(.16+.37*rng())*(Math.abs(z)<4.65?.64:1);
    tuft(x,z,h,3);
    store(x,z);
  }
  for(let j=0;j<(compact?42:375);j++){
    const cx=(rng()-.5)*w,cz=(rng()-.5)*(compact?8:65);
    const col=paint[Math.floor(rng()*paint.length)];
    for(let k=0;k<11;k++){
      const x=cx+(rng()-.5)*4.73,z=cz+(rng()-.5)*2.63;
      if(compact&&Math.abs(z)>5)continue;
      const h=.22+.39*rng();
      tuft(x,z,h*.69,3);
      if(Math.abs(z)<20 && k<5)flowers(b,x,z,rng(),h,col);
      else {
        const r=.062+.103*rng();
        b.tri([x-r,h,z],[x+.02,h+r,z-r*.54],[x+r,h-.034,z+r*.54],col,4);
        b.tri([x-r,h,z],[x+.03,h-.4*r,z+r*.54],[x+r,h-.034,z+r*.54],tint(col,.97),4);
      }
      store(x,z);
    }
  }
  const geo=b.geometry();
  const roots=new Float32Array(b.count*2);
  roots.set(anchors,field*2);
  geo.setAttribute('root',new BufferAttribute(roots,2));
  return geo;
}
