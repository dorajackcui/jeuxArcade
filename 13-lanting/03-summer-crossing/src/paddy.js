import {random,tint,tau} from './geometry.js';

const {cos,sin}=Math;
const wood=0x735339;
export function paddies(b,riceHeight=1){
  const rng=random(829034);
  // Each blade rises from a fixed root. Height lives in the fractional
  // part of kind so that roots, nodes and grains have different weights.
  const tip=(p,c,seed=false)=>b.vertex(p,c,(seed?13:12)+Math.max(0,p[1]-.08)*.5);
  function rice(x,z){
    const patch=.47*sin(x*1.26-z*.48)+.32*cos(x*2.3+z*1.55)+.21*sin(x*.52+z*4);
    const high=(.56+.11*patch+.13*rng())*riceHeight;
    const yellow=(patch*.56+rng()*.44)>.39;
    const c=yellow?0x899644:patch<-.29?0x456c40:0x5c803b;
    const phase=rng()*tau;
    for(let i=0;i<7;i++){
      const a=phase+i*2.39;
      const m=cos(a),n=sin(a),r=.08+rng()*.13;
      const h=high*(1.11-i*.069)*(.88+.22*rng());
      const u=x+m*.044,v=z+n*.044;
      const w=.029+rng()*.042;
      const mid=[u+m*r*.36,.08+h*.62,v+n*r*.36];
      const end=[u+m*r,.08+h,v+n*r];
      const l=[u+n*w,.068,v-m*w],j=[u-n*w,.068,v+m*w];
      const left=[mid[0]+n*w*.7,mid[1],mid[2]-m*w*.7];
      const right=[mid[0]-n*w*.7,mid[1],mid[2]+m*w*.7];
      const base=tint(c,.42+rng()*.23),col=tint(c,.78+rng()*.35);
      tip(l,base);tip(j,base);tip(left,col);
      tip(left,col);tip(j,base);tip(right,col);
      tip(left,col);tip(right,col);tip(end,tint(col,1.42));
      if(i===0&&rng()<(yellow?.56:.08)){
        const gold=tint(yellow?0xe1b353:0xb7a954,.80+rng()*.45);
        const [a,b1,d]=end;
        const p=[a+.06,b1+.106,d],q=[a+.136,b1+.095,d+.026];
        tip([a-.012,b1-.06,d],col);tip(p,gold);tip([a+.02,b1,d+.02],gold);
        tip(p,gold,true);tip(q,gold,true);tip([a+.12,b1+.045,d],gold,true);
        tip(q,gold,true);tip([a+.192,b1+.008,d],gold,true);tip([a+.12,b1+.053,d],gold,true);
      }
    }
  }
  // Two terraces divided by an irrigation board. Running along the road,
  // these seams become almost invisible at eye level.
  for(const [l,r] of [[-6.43,-3.51],[-3.12,3.47]]){
    for(const [n,s] of [[-1.34,3.01],[3.43,8.31]]){
      const w=r-l,d=s-n,x=(l+r)*.5,z=(n+s)*.5;
      b.box(x,.035,z,w,.068,d,0x284738,0,0,0,5);
      for(const v of [n,s])b.box(x,.078,v,w+.1,.16,.084,wood);
      for(const u of [l,r]){
        b.box(u,.086,z,.095,.19,d,wood);
        for(let i=0;i<5;i++)b.box(u,.132,n+i*d/4,.118,.264,.127,0x523b29);
      }
      for(let a=l+.17;a<r-.125;a+=.195)for(let v=n+.16;v<s-.1;v+=.187)
        rice(a+(rng()-.5)*.109,v+(rng()-.5)*.106);
    }
  }
  // Broad leaves give the near corner a dark, scalloped silhouette.
  const leafRng=random(72);
  for(let i=0;i<155;i++){
    const x=-3.44+2.36*leafRng(),z=7.46+.86*leafRng();
    const f=Math.max(.1,(-x-1)*.52);
    const y=.3+f*(.52+1.14*leafRng());
    const a=leafRng()*tau, h=.21+leafRng()*.17;
    const at=(d,l,v)=>[x+d*cos(a)+l*sin(a),y+v,z+d*sin(a)-l*cos(a)];
    const c=tint(0x3c723f,.47+.75*leafRng());
    const root=at(0,0,0),end=at(h,0,-.158),mid=at(h*.44,0,.042);
    b.tri([x-.025,.07,z],[x+.025,.07,z],root,0x455f34,9);
    for(const d of [-1,1]){
      const edge=at(h*.44,h*d*.375,-.006);
      b.tri(root,mid,edge,c,9);
      b.tri(edge,mid,end,tint(c,.77),9);
    }
  }
  // The bank in the near left corner is dotted with tiny buttercups.
  for(let i=0;i<230;i++){
    const x=-5.8+6.21*rng(),z=6.68+1.7*rng();
    if(x> -4.1 && rng()>.54)continue;
    const h=.42+rng()*.51,a=rng()*tau;
    const c=tint(0xffde76,.78+rng()*.46);
    for(const pt of [[x-.016,.06,z],[x+.016,.06,z],[x,h,z]])tip(pt,0x839645);
    for(let k=0;k<4;k++){
      const p=a+k*1.57;
      tip([x,h-.02,z],0xe99932,true);
      tip([x+cos(p)*.051,h+.047,z+sin(p)*.056],c,true);
      tip([x+cos(p+.95)*.056,h+.017,z+sin(p+.95)*.057],c,true);
    }
  }
}
