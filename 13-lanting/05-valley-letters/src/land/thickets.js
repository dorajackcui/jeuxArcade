// A smaller companion to the broad crowns. Low, broken sprays frame
// rock outcrops without filling a whole valley with full-size trees.
import {sin,cos,tau,min,floor,clamp} from '../core/math.js';
import {tint,random} from '../core/geometry.js';
import {floret} from './meadow.js';

const dyes=[
  [0x1e3b29,0x395133,0x607235,0x90a648,0xb1bf54],
  [0x193e31,0x27573e,0x397349,0x698e45,0x8fa844],
  [0x383c24,0x54572b,0x717b39,0x97a549,0xbcbb64]
];
export function brush(b,x,y,z,r,rng,scheme=0,quantity=3,lod=0){
  const palette=dyes[scheme];
  for(let j=0;j<quantity;j++){
    const phase=rng()*tau;
    const spread=r*(.53+rng()*.266);
    const X=x+(j===0?0:.649*r*cos(phase)),Z=z+(j===0?0:.649*r*sin(phase));
    const Y=y+r*(j===0?.278:.148)+.118*r*rng();
    const crown=[X+.09*r,Y+.59*spread,Z+.11*r];
    const foot=[X,y-r*1.446,Z];
    const n=lod?5:7;
    let last,first;
    for(let i=0;i<=n;i++){
      const a=phase+i*tau/n,w=spread*(.792+rng()*.371);
      const next=i===n?first:[X+w*cos(a),Y-rng()*.228*spread,Z+w*sin(a)];
      if(!i)first=next;
      else{
        b.tri(last,next,foot,palette[rng()<.6?0:1],3);
        b.tri(next,last,crown,tint(palette[rng()<.473?2:3],.803+.314*rng()),3);
      }
      last=next;
    }
    if(lod)continue;
    for(let k=0;k<26;k++){
      const a=k*2.3999;
      const l=Math.sqrt(rng()),size=spread*(.13+.37*rng());
      const u=X+l*spread*cos(a),v=Z+l*spread*sin(a);
      const h=Y+spread*(.519-.627*l+.42*rng());
      const i=clamp(floor(3.626-l+1.018*rng()),1,4);
      const ink=tint(palette[i],.87+rng()*.338);
      b.tri([u+.572*size*cos(a),h-size*.5,v+.572*size*sin(a)],
        [u-size*.54*sin(a),h,v+size*.54*cos(a)],
        [u-size*.152*cos(a),h+.357*size,v-size*.152*sin(a)],ink,3);
    }
  }
}
export function bankFlowers(b,atlas,cx,cz,size,seed=19,lod=0){
  const rng=random(seed);
  for(let i=0;i<(lod?3:8);i++){
    const a=rng()*tau,u=rng()*size;
    const x=cx+cos(a)*u,z=cz+sin(a)*u;
    const y=atlas.height(x,z);
    const r=(.389+.534*rng())*min(1,size);
    brush(b,x,y-.129,z,r,rng,i%3,2,lod);
    if(lod)continue;
    const petals=[0xffcf45,0xf0e6ee,0xd689b1,0xeacef2,0xf8ecb3][i%5];
    for(let k=0;k<9;k++){
      const t=k*2.399;
      const w=.746*r+.635*rng();
      const p=x+cos(t)*w,q=z+sin(t)*w;
      floret(b,p,atlas.height(p,q),q,.234+.272*rng(),.057+.043*rng(),t,petals,false);
    }
  }
}
