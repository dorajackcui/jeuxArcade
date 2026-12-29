import {tint} from './geometry.js';

// All samples are in world metres. Each bank continues through the next
// streaming cell, including the chipped silhouettes on the distant pass.
const tag=14, {floor,abs,min,max,sin,hypot,imul}=Math;
const clamp=t=>min(1,max(0,t));
function hash(i,s){
  let n=imul(i,0x2c1b3c6d)^imul(s,0x7feb352d);
  n=imul(n^(n>>>16),0x45d9f3b);
  n=imul(n^(n>>>16),0x45d9f3b);
  return ((n^(n>>>16))>>>0)/2147483648-1;
}
function noise(x,length,s,rounded=false){
  const p=x/length+.073*s,i=floor(p),f=p-i;
  const t=rounded?f*f*(3-2*f):f;
  return (1-t)*hash(i,s)+t*hash(i+1,s);
}
function color(lo,hi,t){
  const c=k=>(((lo>>k)&255)*(1-t)+((hi>>k)&255)*t+.5)&255;
  return (c(16)<<16)|(c(8)<<8)|c(0);
}

// Base depth, crest depth, sample spacing, slope courses, shadow and sun.
const banks=[
  [110,174,4,6,0x344e42,0x63764e],
  [178,292,6,5,0x425b54,0x788565],
  [288,466,8,7,0x4c6371,0x85928a],
  [470,711,8,12,0x516a81,0x9da59e]
];

function skyline(x,k,s){
  const broad=noise(x,68+34*k,s,true);
  const fold=noise(x,24+13*k,s+1,k<2);
  const spur=noise(x,7+5*k,s+2);
  const chip=noise(x,3+k,s+3);
  if(k===0)return 11+4.3*broad+2.7*fold+1.1*spur+.5*chip;
  if(k===1)return 24+9*broad+6*fold+2*spur+1.4*chip;
  if(k===2)return 45+15*broad+9*fold+6*spur+3*chip;

  // Uneven groups of summits divided by lower saddles. Peaks rise on
  // both sides of the valley when the walker first comes into view.
  const w=466,u=x+(s<100?193:48),i=floor(u/w+.5);
  const summit=hash(i,s+5),dx=u-i*w-53*hash(i,s+6);
  const peak=max(0,1-abs(dx)/(dx>0?136:208));
  const tooth=max(0,1-abs(dx-73)/(dx>73?69:106));
  return min(139,64+11*broad+9*fold+7*spur+4*chip+
    max((50+12*summit)*peak,38*tooth));
}

function sample(i,j,k,side,s){
  const [base,depth,step,n]=banks[k],t=j/n;
  const width=depth-base;
  const x=i*step+(i*step%96===0?0:step*(.2*hash(i,17*j+s)+.22*sin(2.74*j)));
  const warp=width*(1-t)*(.19*noise(x,80+k*29,s+11)+.09*noise(x,33,s+12));
  const u=x+warp;
  const spine=noise(u,15+11*k,s+13)+.5*noise(u,6+k,s+14);
  const bend=noise(x,73+22*k,s+17,true);
  const irregular=sin(Math.PI*t);
  const z=base+width*(t*(1+.09*bend)+.048*irregular*spine+.022*irregular*hash(i,s+33*j));
  const h=skyline(u,k,s);
  const y=-11+(11+h)*t+(1.8+1.45*k)*spine*irregular+(.54+k*.34)*hash(i,j*27+s+18);
  // Ice tongues descend along folds, separated by exposed arêtes.
  const ice=k===3?y-94-10*spine-5*noise(x,38,s+21)-6*hash(i,j*11+s+22):-1;
  return {p:[x,y,z*side],ice};
}

// A partly snow-covered triangle is cut exactly on the snowline. Adjacent
// triangles interpolate the same pair of endpoints, even across cell edges.
function facet(b,k,a,d,c,grain){
  const [x,y,z]=a.p;
  const u=d.p[0]-x,v=d.p[1]-y,w=d.p[2]-z;
  const r=c.p[0]-x,g=c.p[1]-y,h=c.p[2]-z;
  const nx=v*h-w*g,ny=w*r-u*h,nz=u*g-v*r;
  const direct=(.41*nx+.73*ny+.54*nz)*Math.sign(ny)/hypot(nx,ny,nz);
  const light=clamp(.47+(direct-.71)*(k<2?2:1.32)+.085*grain);
  const rock=tint(color(banks[k][4],banks[k][5],light),.96+.05*grain);
  const count=+(a.ice>0)+(d.ice>0)+(c.ice>0);
  if(!count){b.tri(a.p,d.p,c.p,rock,tag);return}
  const ice=tint(color(0xa5bac7,0xf2e5c8,light),.98+.04*grain);
  if(count===3){b.tri(a.p,d.p,c.p,ice,tag);return}
  const tip=count===1;
  if((d.ice>0)===tip)[a,d,c]=[d,c,a];
  else if((c.ice>0)===tip)[a,d,c]=[c,a,d];
  const cut=other=>{
    const t=a.ice/(a.ice-other.ice);
    return a.p.map((v,i)=>v+(other.p[i]-v)*t);
  };
  const left=cut(d),right=cut(c);
  b.tri(a.p,left,right,tip?ice:rock,tag);
  b.quad(left,d.p,c.p,right,tip?rock:ice,tag);
}

function treeline(b,a,c,i,s){
  const grove=noise(a[0],28,s+25)+.54*noise(a[0],9,s+26);
  if(grove<-.29)return;
  for(let j=0;j<2;j++){
    const t=.25+.5*j+.08*hash(2*i+j,s+27);
    const [x,y,z]=a.map((v,k)=>v+(c[k]-v)*t);
    const size=1.46+.67*grove+.52*hash(2*i+j,s+28),r=min(.32*size,.97*(x-a[0]),.97*(c[0]-x));
    const top=[x+.13*hash(2*i+j,s+29),y+size,z];
    const col=tint(0x31493b,.95+.16*hash(2*i+j,s+30));
    b.tri([x-r,y-.33,z],[x+r,y-.33,z],top,col,tag);
    b.tri([x,y-.33,z-r],[x,y-.33,z+r],top,tint(col,1.14),tag);
  }
}

export function ranges(b,x0,x1,side){
  for(let k=0;k<banks.length;k++){
    const [,,step,n]=banks[k],s=7+k*23+(side===1?229:0);
    let row;
    for(let j=0;j<=n;j++){
      const prev=row;
      row=[];
      for(let i=x0/step;i<=x1/step;i++){
        const a=sample(i,j,k,side,s);
        const l=row.length;
        row.push(a);
        if(!l||!j)continue;
        const u=prev[l-1],v=prev[l],w=row[l-1];
        const grain=hash(i,s+41*j);
        if(grain<0){
          facet(b,k,u,v,w,grain);
          facet(b,k,w,v,a,grain+.45);
        }else{
          facet(b,k,u,v,a,grain);
          facet(b,k,u,a,w,grain-.45);
        }
        if(k===0&&(j===n||j===n-1&&grain>-.1))treeline(b,w.p,a.p,i,s+31*(n-j));
      }
    }
  }
}
