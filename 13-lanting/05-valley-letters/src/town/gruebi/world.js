import {random,tau,tint} from '../../core/geometry.js';
import {maple,sakura,bush} from './trees.js';
import {chalet} from './chalet.js';
import {church} from './church.js';
import {hotel,hotelMotion} from './hotel.js';
import {landscape,blocks,canPlant,point,rad,U,Y,ground,lanes,height} from './terrain.js';
import {furnishings,flutter,lamp} from './village.js';
import {cat,fireflies} from './life.js';

const {cos,sin}=Math;
let art;
export function configureArt(v={}){
  art={treeScale:1,crownScale:1,leafDetail:1,eaveDepth:1,meadowHeight:1,roadValue:1,...v};
}
configureArt();

// Fir whorls retain the solid core at low detail. Needle tips use their own
// sequence so a detail change never shifts branches, trunks or houses.
export function fir(b,seed,style=art){
  const rng=random(seed+11227),dark=0x513d31;
  b.cylinder([0,-.15,0],[0,4.89,0],.156,.023,7,dark);
  const shades=[0x183c32,0x24503f,0x345e3f,0x507647,0x74944c];
  const wide=.77+.43*rng();
  for(let i=0;i<15;i++){
    const y=.78+i*.294;
    const r=(1-i*.058)*wide*style.crownScale;
    const phase=i*.63;
    for(let j=0;j<9;j++){
      const a=phase+tau*j/9,d=r*(.72+.36*rng());
      const pt=(dir,v,offset)=>[v*cos(dir),y+offset,v*sin(dir)];
      const tip=pt(a,d,-.29*rng()),l=pt(a-.52,d*.76,-.09),q=pt(a+.48,d*.71,-.15);
      const peak=pt(a,d*.19,.49+.24*rng()),core=pt(a,0,.12);
      const key=+(i>8)+ +(rng()>.76);
      b.tri(l,peak,tip,shades[key+1],3);b.tri(tip,peak,q,shades[key+2],3);
      b.tri(l,tip,core,shades[0],3);b.tri(tip,q,core,shades[1],3);
      for(let k=0;k<4;k++){
        const t=a-.44+k*.27;
        const ext=pt(t,d*(.8+.27*rng()),-.12-.32*rng());
        const c=tint(shades[key+1],.86+.35*rng());
        if((j*4+k+i*3)%36<36*style.leafDetail)
          b.tri(peak,pt(t+.25,d*.7,-.06),ext,c,3);
      }
    }
  }
}
const plants={pine:fir,maple,sakura,bush,lantern:lamp};
export const props=[];
function add(kind,x,z,s=1,r=0){props.push([kind,x/U,z/U,s,r])}
for(const [x,z,s] of [[-10,-14,1.01],[-6,-16,.75],[-1.95,-14.1,.82],[.9,-20.7,1.08],
  [15.7,-17,.71],[25,-17,.86],[28,-13.8,1.05],[32,-6,.81],[41,-4,.92],[44,1.2,.72],
  [31,8,.8],[33,5,.71],[38,9,1.24],[42,8,.76],[37,16,.76],[38,21,.58],[65,9,1.11],
  [8.7,26,.53],[53,-36,1.15],[49,-36,.91],[49,-41,.71],[-45,-18,.83],
  [-61,-22,1.12],[-74,-6,.89],[-73,1,1.23],[-71,-9,.77],[-57,41,.54],
  [-31,-56,.45],[-60,-33,.62],[-20.84,37.5,.61],[61,-5,1.13],[65,-10,.77],
  [-33,57,.69],[-27,58,.83],[23,61,.55],[18,54,.72]])add('pine',x,z,s);
for(const [x,z,s] of [[10,-5,.48],[-11.6,4.9,.56],[-26,13.9,.46],[-35,-13,.63],
  [29,-23,.48],[-18,-19,.47],[6,-18,.51],[38,-36,.53],[58,-25,.56],[-64,-25,.62],
  [33,14,.48],[-25.5,33.7,.46],[-53,46,.5],[3,46,.56],[51,8,.71],[-16,53,.47]])add('maple',x,z,s);
const rnd=random(28296);
for(let i=0;i<290;i++){
  const x=-82+rnd()*158,z=-70+rnd()*144;
  if(!canPlant(x,z,1.2))continue;
  const outside=Math.abs(x+4)>65||Math.abs(z)>61;
  if(outside&&rnd()<.61)add('pine',x,z,.39+.57*rnd());
  else if(i%2===1)add('bush',x,z,.3+.55*rnd());
}
for(const [x,z] of [[-17.48,.2],[-13.4,-7],[-10.1,-15.5],[-10,28.7],[-32,13],[-42,29],
 [-46.5,48],[-56,52],[-37,-8],[-50,-12],[-14.3,-28],[-1.5,-36],[3.5,-47],[6.6,-55],[-4.3,-18.84],
 [5,-14.1],[9.9,6],[18.2,13],[23,21],[31.2,30],[31.6,42],[20,53],[38.3,31.1]])add('lantern',x,z,.83);

export function plant(b,[type,x,z,s,r]){
  const c=ground(x,z);
  if(!c||!plants[type])return;
  const seed=Math.round((x+39)*1341+(z+48)*1227);
  const size=['pine','maple','sakura'].includes(type)?s*art.treeScale:s;
  b.at(x,c.y,z,r,size,t=>plants[type](t,seed,art));
}

// Short flights between the existing timber doorstep and the downhill
// approach. The last section of each lane points into the corresponding door.
const approaches=new Map([[2,7],[13,8],[5,9],[12,11]]);
function outsideSteps(b,v){
  const i=approaches.get(v.id);
  if(i===undefined)return;
  const {width,points}=lanes[i], [x,z]=points.at(-1);
  const run=1.48, foot=height(x+sin(v.yaw)*run,z+cos(v.yaw)*run)+.028+.004*i;
  const drop=Y(v.elevation)-foot;
  if(drop<.08)return;
  const n=Math.ceil(drop*U/.195), length=run+.22;
  b.at(x/U,Y(v.elevation),z/U,v.yaw,1/U,()=>{
    for(let k=0;k<n;k++){
      const d=length/n,h=-k*drop*U/n,depth=-.22+(k+.5)*d;
      b.box(0,h-.47,depth,width,.905,d,0x84725e);
      b.box(0,h-.046,depth,width+.064,.092,d+.045,k%2?0xbaa991:0xb3a185);
    }
  });
}

export function buildWorld(b){
  landscape(b,art);
  for(const v of blocks){
    // Reserve .099 scene units for the ridge cap above the gable.
    b.at(v.x/U,Y(v.elevation),v.z/U,v.yaw,1,t=>{
      t.box(0,-.64,0,v.w/U,1.14,v.d/U,0x82766a);
      chalet(t,{w:v.w/U,d:v.d/U,h:v.h/U-.099,rise:v.rise/U,levels:v.levels,
        variant:v.variant,seed:13423+6721*v.id,eave:art.eaveDepth});
    });
    outsideSteps(b,v);
  }
  b.at(0,2,0,0,1,church);
  b.at(-55/U,Y(1650),13/U,rad(56),1,t=>hotel(t,art.eaveDepth));
  furnishings(b);
}

export function actors(b,t,wind,flow=1,paws){
  b.count=0;b.lights.length=0;
  flutter(b,t,wind);
  b.at(-55/U,Y(1650),13/U,rad(56),1,p=>hotelMotion(p,t,wind));
  const a=t*.148+.6,q=.5+.49*sin(a),x=-25.49+13.6*q,z=7.42-25.83*q;
  const yaw=Math.atan2(25.83*cos(a),13.6*cos(a));
  paws?.[0].set(x/U,z/U,yaw);
  paws?.[1].set(-23/U,6.5/U,-2.552);
  b.at(...point(x,z,.034),yaw,.334,p=>cat(p,t,false,Math.abs(cos(a))>.08));
  b.at(...point(-23,6.5,.047),-2.552,.338,p=>cat(p,t,true,false));
  for(const [x,z] of [[-4,9],[7,16],[-22,4],[-32,17],[22,2]])
    b.at(...point(x,z),0,.57,p=>fireflies(p,t,x+47));
}
