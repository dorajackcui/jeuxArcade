import {tau,tint} from './geometry.js';
import {stride,footprint} from './walker.js';
const {sin,cos,PI}=Math;
const soot=0x2d2830,iron=0x384650,gold=0xe7ad52,rust=0x8b432a,copper=0xc56d3b,red=0xb53423,pearl=0xffeabc;
export const stacks=[[-4.09,.32,14.82,.56,-.64],[-4.11,1.84,12.32,.41,-.56],[-3.93,-1.55,13.27,.445,-.68]];
export function foundry(b){
  stacks.forEach(([x,z,h,r,dx],i)=>{
    const cap=h-7.94;
    const p=(a,off=0)=>[x+dx*a,h+(a-1)*cap,z+off];
    const cone=(a,v,R,S,color)=>b.cylinder(p(a),p(v),r*R,r*S,16,color);
    cone(0,.29,1.37,1.17,rust);cone(.28,.94,1.02,.78,iron);
    for(let k=0;k<5;k++){
      const a=.06+.172*k;
      cone(a,a+.032,1.36-.54*a,1.34-.54*a,k%2?copper:rust);
      cone(a+.018,a+.03,1.38-.54*a,1.38-.54*a,gold);
    }
    cone(.74,.87,.894,.9,red);
    cone(.815,.86,.909,.91,pearl);
    cone(.87,.966,.91,1.19,soot);
    cone(.946,.982,1.17,1.27,copper);
    cone(.982,.999,1.28,1.27,gold);
    cone(.999,1.003,1.07,1.056,soot);
    if(!i){
      for(let side of [-1,1]){
        const f=t=>[p(t)[0]-.56,p(t)[1],z+side*.206];
        b.beam(f(.01),f(.88),.052,copper);
        if(side>0)for(let j=0;j<18;j++){
          const a=.06+j*.046;
          const pt=f(a);b.box(...[pt[0],pt[1],z],.046,.052,.48,gold);
        }
      }
    }
    const curve=[p(.48,r),p(.42,r*1.57),p(.22,r*1.69),[x-.94,9.34,z+.21],[x-1.14,8.12,z+.21]];
    for(let j=1;j<curve.length;j++)b.cylinder(curve[j-1],curve[j],.117,.117,8,copper);
  });
}
function rotor(b) {
  for(let i=0;i<4;i++){
    const a=i*PI*.5;
    const p=(x,y,z=.01)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),z];
    b.beam(p(.04,0,.07),p(2.38,0,.07),.105,rust,.085);
    for(let j=0;j<7;j++){
      const cloth=(n,v)=>p(.38+n*.268,v*(.221+.059*n),v*.094-.027*sin(n*PI/7));
      b.quad(cloth(j,0),cloth(j+1,0),cloth(j+1,1),cloth(j,1),j===5?red:j%2?pearl:0xfff3cd);
      b.beam(cloth(j,1),cloth(j+1,1),.037,rust);
      b.beam(cloth(j,0),cloth(j,1),.025,copper);
      b.beam(cloth(j,0),p(.38+j*.268,0,.083),.032,gold);
    }
    b.beam(p(2.26,0,.065),p(2.26,.634,.084),.054,rust);
  }
  b.cylinder([0,0,-.21],[0,0,.19],.234,.2,12,iron);
  b.cylinder([0,0,.19],[0,0,.26],.17,.17,8,gold);
  b.cylinder([0,0,.26],[0,0,.294],.11,.098,6,red);
}
function flywheel(b){
  for(let j=0;j<32;j++){
    const a=tau*j/32, p=(r,u=0,z=0)=>[r*cos(a+u),r*sin(a+u),z];
    b.beam(p(1.184),p(1.184,tau/32),.19,copper,.19);
    for(const s of [-1,1])b.beam(p(1.13,0,s*.081),p(1.13,tau/32,s*.081),.061,gold);
    b.box(...p(1.30),.15,.14,.151,iron,0,0,a);
    if(j%4===0){
      b.beam(p(.16),p(1.19,.21),.126,gold);
      b.cylinder(p(.95,.17,-.15),p(.95,.17,.15),.087,.087,6,rust);
    }
  }
  b.cylinder([0,0,-.18],[0,0,.18],.4,.4,16,rust);
  b.cylinder([0,0,-.205],[0,0,.205],.326,.326,14,gold);
  b.cylinder([0,0,-.234],[0,0,.234],.177,.177,6,iron);
}
export function machinery(cabin,model) {
  const mill=model(cabin,rotor);
  mill.position.set(-1.77,11.91,4.25);
  const wheels=[-1,1].map(s=>{
    const wheel=model(cabin,flywheel);
    wheel.position.set(-.75,6,4.42*s);
    return wheel;
  });
  return (t,distance,wind)=>{
    mill.rotation.z=.31-t*.69*wind;
    wheels.forEach(w=>w.rotation.z=-distance*tau/stride);
  };
}

// Hand-lit rounded billows. Interpolate colour at the vertices so the
// vapour stays soft against the hard contours of the metalwork.
function puff(b,x,y,z,r,c,seed) {
  const rings=4, sides=8;
  let ring;
  const dot=p=>b.vertex(p,p[3],5);
  for(let i=0;i<=rings;i++){
    const a=(i/rings-.5)*PI;
    const next=[];
    for(let j=0;j<=sides;j++){
      const w=tau*j/sides+i*.285+seed;
      const k=r*cos(a)*(1+.11*sin(w*3+i+seed));
      const f=.92+.09*sin(a)+.058*cos(a)*cos(w-.7);
      const p=[x+k*cos(w),y+.92*r*sin(a),z+k*sin(w),tint(c,f)];
      next.push(p);
      if(i&&j){
        if(i>1){dot(ring[j-1]);dot(ring[j]);dot(p)}
        if(i<rings){dot(next[j-1]);dot(ring[j-1]);dot(p)}
      }
    }
    ring=next;
  }
}
export function chimneys(b,t,wind){
  stacks.forEach(([x,z,h,r,dx],i)=>{
    const n=i===0?17:12;
    for(let j=0;j<n;j++){
      const v=(j/n+t*.17+i*.17)%1;
      const s=Math.min(1,(1-v)*4.15,.39+v*16);
      const px=x+dx-v*(2.6+v*8.7*wind)+.26*sin(t*2-13*v+i)*v;
      const py=h+v*(7.2+1.31*i-v*1.96)+v*.51*cos(16*v-t*1.42+i);
      const pz=z+v*sin(i+t*.81-v*13);
      const size=r*(.79+2.25*v)*s*(1+.22*sin(v*29-t*4.1+i));
      const col=i===1?0xf5e9d6:0xfffbec;
      const phase=i*7.13+j*15.34+v;
      puff(b,px,py,pz,size,col,phase);
      for(let k=0;k<3;k++){
        const a=phase+k*2.094;
        puff(b,px+cos(a)*size*.75,py+sin(a)*size*.75,pz+.54*size*sin(a*2),
          size*(.39+.15*sin(a*5)),col,a);
      }
    }
  });
  pennants(b,t,wind);
}

export function seeds(b,distance,tag=7,ground){
  for(let i=0;i<4;i++){
    const foot=footprint(i,distance,ground);
    const v=foot.phase/.29;
    if(v>=1)continue;
    for(let j=0;j<26;j++){
      const a=j*2.4+2*i;
      const x=foot.x+cos(a)*(.72+v*1.6)-v*.56;
      const y=foot.y+.14+v*(1.68+1.14*cos(j)-1.36*v);
      const z=foot.z+sin(a)*(.41+v*1.27);
      const k=(1-v)*(.025+.053*sin(j)**2);
      b.tri([x-k,y,z],[x+k,y+.6*k,z],[x,y+k*cos(a+v*12),z+k],
        j%3===1?0xffe294:j%2?0x90b051:0xeabf65,tag);
    }
  }
}
export function pennants(b,t,wind){
  for(const [x,y,z,size] of [[1.02,17.45,-.52,1],[4.25,13.96,-1.03,.64]]) {
    const p=(u,v)=>[x-u*2.55*size,
      y+size*(-v*(.7-u*.51)-u*(.98-wind*.51)+u*.21*sin(u*9-t*4.7)),
      z+size*u*(.23+.31*wind*sin(u*11-t*5.1+v*.89))];
    for(let j=0;j<16;j++){
      const a=j/16,d=(j+1)/16;
      for(const [v,w,col] of [[0,.17,gold],[.17,.86,j===3?pearl:red],[.86,1,red]])
        b.quad(p(a,v),p(d,v),p(d,w),p(a,w),col);
    }
  }
}


export function fireflies(b,t,d,sun,compact=false) {
  if(sun>.38)return;
  for(let j=0;j<196;j++){
    const a=j*2.37;
    const x=(.65*sin(t*.84+a)+190.82*j-d+30000)%54-27;
    const z=20*cos(a*13)+.36*sin(t*.83+a);
    if(compact&&(Math.abs(x)>14||Math.abs(z)>8))continue;
    const y=1.22+sin(t*.91+a*3)*.42+.83*cos(a*15);
    const r=Math.max(0,(.38-sun)*(.057+.076*sin(t*2.3+a*21)));
    if(r>.009){
      for(const s of [-1,1]){
        b.tri([x-r,y,z],[x+r,y,z],[x,y+r*s,z],0xf4e074,1);
        b.tri([x,y,z-r],[x,y,z+r],[x,y+r*s,z],0xf4ee74,1);
      }
    }
  }
}
