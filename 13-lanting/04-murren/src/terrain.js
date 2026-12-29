import {dem,sites} from './survey.js';
import {random,tint,tau} from './geometry.js';

// Survey metres relative to E2635014 N1156764 in LV95. North is -Z.
// The church threshold datum (1651 m) sits at engine y=2.
export const U=3.5;
export const Y=e=>2+(e-1651)/U;
export const rad=a=>a*Math.PI/180;
const {sin,cos,abs,max,min,hypot,floor}=Math;
const clamp=t=>max(0,min(1,t));
const ease=t=>clamp(t)**2*(3-2*clamp(t));
const mix=(a,b,t)=>a+(b-a)*t;
export function surveyed(x,z){
  const i=max(0,min(98.999,(x+99)*.5)),j=max(0,min(98.999,(z+99)*.5));
  const n=floor(i)+100*floor(j),s=i-floor(i);
  return 1651+.01*mix(mix(dem[n],dem[n+1],s),mix(dem[n+100],dem[n+101],s),j-floor(j));
}
// Roof centres and ridge heights from CityGML. Width, depth and dominant
// ridge direction measured on the plan. Compound wings reduced to one mass.
export const blocks=[
  // index, width, depth, yaw, floors, type, rise (metres), optional base
  [1,12.1,9.25,23,2,1,2.16],
  [2,19.6,9.95,20,2,0,2.45],
  [3,23.6,13.2,-10,3,2,2.72],
  [4,7.1,15.9,46,1,3,1.63],
  [5,9.94,14,0,2,4,2],
  [6,6.3,4,146,1,3,.56,1654.76],
  [7,13.2,15.25,26,3,0,2.42],
  [10,4.3,9.9,40,1,3,1.06],
  [11,23.9,12.2,58,3,0,2.68],
  [12,17.1,18.4,25,2,1,2.81],
  [13,31.4,8.6,58,2,2,2.6],
  [14,17.7,12.6,62,3,1,3.06],
  [15,14.7,8.67,-51,2,4,2.64],
  [16,17,13.6,37,2,0,2.54],
  [19,14.86,9.65,16,2,1,2.36],
  [23,10.7,12.6,136,2,4,2.05]
].map(([id,w,d,angle,levels,variant,rise,base])=>{
  const [x,z,peak]=sites[id],yaw=rad(angle);
  const elevation=base??Math.round(surveyed(x,z)*10)/10;
  return {id,x,z,w,d,yaw,levels,variant,rise,elevation,peak,h:peak-rise-elevation};
});
export const lots=[...blocks,
  {id:0,x:-.78,z:-1.12,w:9.8,d:21.8,yaw:rad(25),elevation:1651},
  {id:9,x:-55,z:13,w:32,d:15.8,yaw:rad(56),elevation:1650}
];
export function distance(l,x,z){
  const u=x-l.x,v=z-l.z,a=cos(l.yaw),b=sin(l.yaw);
  return max(abs(u*a-v*b)-l.w*.5,abs(u*b+v*a)-l.d*.5);
}
// Main lanes and church stair axis. Source © OpenStreetMap contributors,
// ODbL 1.0. See tools/paths.json and README for the adapted line data.
import ways from '../tools/paths.json' with {type:'json'};
export const lanes=ways.map(([width,...points])=>({width,points}));
const pieces=lanes.flatMap(({width,points})=>points.slice(1).map(([u,v],i)=>{
  const [x,z]=points[i],dx=u-x,dz=v-z;return {x,z,dx,dz,n:dx*dx+dz*dz,width};
}));
export function laneDistance(x,z){
  let m=999;
  for(const q of pieces){
    const u=x-q.x,v=z-q.z,t=clamp((u*q.dx+v*q.dz)/q.n);
    m=min(m,Math.sqrt((u-q.dx*t)**2+(v-q.dz*t)**2)-q.width*.5);
  }
  return m;
}
export function canPlant(x,z,buffer=1){
  return inside(x,z,buffer+1.6)&&!lots.some(l=>distance(l,x,z)<buffer+.45)&&laneDistance(x,z)>buffer;
}
export function inside(x,z,inset=0){
  const u=abs(x+3)/(83-inset),v=abs(z-2)/(76-inset);
  return u**3.6+v**3.6<1+.022*sin(x*.28+z*.06)+.021*cos(z*.36-x*.18);
}
// Light smoothing of the photogrammetric grid. Level small pads underneath
// structures and interpolate back to the unmodified meadow over three metres.
function grade(x,z){
  let y=.54*surveyed(x,z);
  for(const s of [-2,2])y+=.115*(surveyed(x+s,z)+surveyed(x,z+s));
  for(const q of lots){
    const d=distance(q,x,z);
    if(d<3.6)y=mix(y,q.elevation-.14,ease((3.6-d)/4.3));
  }
  return Y(y);
}
const grid=[];
for(let j=0;j<=100;j++)for(let i=0;i<=100;i++)grid.push(grade(i*2-100,j*2-100));
export function height(x,z){
  const i=min(99.99,max(0,(x+100)/2)),j=min(99.99,max(0,(z+100)/2));
  const n=floor(i)+floor(j)*101,u=i-floor(i),v=j-floor(j);
  return u+v<=1?grid[n]*(1-u-v)+grid[n+1]*u+grid[n+101]*v:
    grid[n+102]*(u+v-1)+grid[n+101]*(1-u)+grid[n+1]*(1-v);
}
export const point=(x,z,h=0)=>[x/U,height(x,z)+h,z/U];
export const ground=(u,v)=>inside(u*U,v*U,1)?{y:height(u*U,v*U),wet:false}:null;
function edge(b,a,c,dx,dz,rng){
  // Bedrock broken along horizontal beds with a thin turf cap.
  const base=-6.85-.5*rng(),color=tint(0x615a52,.77+.42*rng());
  const low=[a[0],-7.12,a[2]],end=[c[0],-7.12,c[2]];
  b.quad(a,c,end,low,tint(color,.62));
  b.tri(low,end,[0,-7.12,0],0x403934);
  const at=(t,h,r)=>[mix(a[0],c[0],t)+r*dx,h,mix(a[2],c[2],t)+r*dz];
  let x=a,z=c;
  const n=4+floor(rng()*5);
  for(let i=0;i<=n;i++){
    const k=i/n, r=.06+rng()*.17;
    const h=i===n?base:mix(a[1]-.14,base,k),h2=i===n?base:mix(c[1]-.14,base,k);
    const y=at(-.025,h,r),w=at(1.025,h2,r*.75);
    b.quad(x,z,w,y,i?tint(color,.77+.39*rng()):0x58632e);
    b.quad(x,y,at(0,h,0),at(0,x[1],0),tint(color,.62));
    b.quad(z,w,at(1,h2,0),at(1,z[1],0),tint(color,.89));
    if(i&&i<n){
      const v=at(0,h+.047,.32),u=at(1,h2+.03,.26);
      b.quad(y,w,u,v,tint(0x79755f,.75+.37*rng()));
      b.quad(v,u,at(1,h2-.16,.08),at(0,h-.11,.08),tint(color,.65));
    }
    x=y;z=w;
  }
}
function lane(b,row,index,rng,value){
  const {points,width}=row;
  const c=tint(width>2.6?0x948779:0xac9b7e,value);
  const at=(x,z)=>point(x,z,.028+.004*index);
  const seg=width>3?6:3;
  for(let i=1;i<points.length;i++){
    const [x,z]=points[i-1],[u,v]=points[i];
    const d=hypot(u-x,v-z),s=(u-x)/d,r=(v-z)/d;
    const p=(l,j)=>at(x+s*l+r*j,z+r*l-s*j);
    const n=Math.ceil(d/.68);
    for(let k=0;k<n;k++){
      const a=k*d/n-.024,e=(k+1)*d/n+.024;
      if(!inside(x+s*a,z+r*a,Math.max(1.2,width*.5+.48)))continue;
      for(let j=0;j<seg;j++){
        const left=width*(j/seg-.5),right=left+width/seg;
        b.quad(p(a,left),p(e,left),p(e,right),p(a,right),tint(c,.96+.082*rng()),15);
      }
      if(width>2.6)for(const l of [-1,1]){
        const l0=l*width*.5;
        b.beam(p(a,l0),p(e,l0),.063,tint(0x988d7c,.78+rng()*.35));
      }
      if(index===2||index===3){
        b.beam(p(a,width*-.49),p(a,width*.49),.054,tint(0x967d62,.8+.28*rng()));
      }
    }
    if(inside(u,v,width/2+1.1))for(let j=0;j<16;j++){
      const q=k=>at(u+width*.5*cos(k*tau/16),v+width*.5*sin(k*tau/16));
      b.tri(at(u,v),q(j),q(j+1),c,15);
    }
  }
}
export function landscape(b,art){
  const rng=random(63062);
  for(let z=-84;z<84;z+=2)for(let x=-90;x<88;x+=2){
    if(!inside(x+1,z+1))continue;
    const a=point(x,z),c=point(x+2,z),d=point(x+2,z+2),e=point(x,z+2);
    const u=.12*sin(x*.18+z*.32)+.055*sin(z*.57+x*.34)+.07*cos(x*.35-z*.15);
    const grass=tint(0x7d903f,.98+u+rng()*.088);
    b.tri(a,c,e,grass,16);b.tri(c,d,e,tint(grass,.93+.11*rng()),16);
    if(!inside(x+1,z-1))edge(b,a,c,0,-1,rng);
    if(!inside(x+3,z+1))edge(b,c,d,1,0,rng);
    if(!inside(x+1,z+3))edge(b,d,e,0,1,rng);
    if(!inside(x-1,z+1))edge(b,e,a,-1,0,rng);
  }
  lanes.forEach((r,i)=>lane(b,r,i,rng,art.roadValue));
  wildflowers(b,art.meadowHeight);
  for(let i=0;i<12500;i++){
    const x=rng()*170-87,z=rng()*155-76;
    if(!canPlant(x,z,.12))continue;
    const p=point(x,z,-.008),h=art.meadowHeight*(.055+.135*rng());
    const c=tint(rng()<.19?0xb4a950:0x7d9137,.74+.57*rng());
    for(let j=0;j<4;j++){
      const a=rng()*tau,r=rng()*.124, m=p[0]+r*cos(a),n=p[2]+r*sin(a);
      const v=[m+.072*cos(a),p[1]+h*(.71+.4*rng()),n+.061*sin(a)];
      b.tri([m-.03,p[1]-.032,n],[m+.03,p[1]-.026,n+.034],v,c,9);
      if(j===1&&rng()<.18){
        const col=[0xebd087,0xece8d1,0xf8af4e,0xac818d][i%4];
        b.tri([v[0]-.047,v[1],v[2]],[v[0]+.037,v[1]+.06,v[2]],[v[0]+.04,v[1],v[2]+.042],col,9);
      }
    }
  }
}

// Work in patches along banks, the chapel rail and the hotel lawn. Each
// group has a dominant flower colour with a few daisies above the leaves.
function wildflowers(b,scale){
  const rng=random(627);
  const palette=[0xeec349,0xf3edcf,0xbf8eab,0xf9975a,0xc5bfd6,0xc84739];
  const patches=[
    [-13,8,6,2.4,0],[-11,-8.6,2,3,1],[-9.3,8.9,2.7,2,5],
    [-31,-.8,3,2,2],[-26,-1.4,2.2,1.3,0],[-18,7,2,3.4,5],
    [8.4,11,4.5,2.6,0],[9,-7,3.2,5,2],[19,19,3,4,1],
    [-12.2,28.2,3,.92,5],[-23.6,30.3,3,1.4,3],[-26,16.6,2,1.6,2],
    [7,28,2,6,3],[3,46,4,3.6,4],[-40,19,4,1.9,5],[-48,27,3,2.1,0],
    [-56,35.7,5.5,2,5],[21,6,3.7,1.5,5],[29,-9,1.6,5,2],
    [-27,-19,6,3,4],[-19,-19,3,2.7,1],[-22,5.4,1.25,1.2,2]
  ];
  for(let i=0;i<67;i++)patches.push([rng()*144-77,rng()*126-58,2+rng()*5,1+rng()*4,i%5]);
  for(const [cx,cz,w,d,shade] of patches){
    for(let i=0;i<37;i++){
      const a=tau*rng(),r=Math.sqrt(rng());
      const x=cx+w*cos(a)*r,z=cz+d*sin(a)*r;
      if(!canPlant(x,z,.21))continue;
      const [u,v,p]=point(x,z,-.014);
      const h=scale*(.076+.108*rng()),o=.054*sin(8*a);
      const leaf=tint(0x86a33e,.73+.51*rng());
      b.tri([u-.056,v,p],[u+.047,v,p],[u+o,v+h,p-.022],leaf,9);
      b.tri([u,v,p-.037],[u,v,p+.048],[u+.11*cos(a),v+h*.83,p+.09*sin(a)],tint(leaf,.78),9);
      const c=tint(palette[i%8?shade:1],.85+.34*rng());
      const t=.019+.021*rng();
      b.tri([u+o-t,v+h+t,p],[u+o+t,v+h+t,p],[u+o,v+h-t,p],c,9);
      b.tri([u+o,v+h+t*.8,p+t],[u+o-t,v+h,p-t],[u+o+t,v+h,p-t],c,9);
    }
  }
}
