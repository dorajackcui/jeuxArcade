import {stop} from './stop.js';
import {random,tau,tint} from './geometry.js';
import {pine,maple,sakura,bush} from './trees.js';
import {landscape,ground} from './terrain.js';
import {cat,koi,fireflies} from './life.js';
import {paddies} from './paddy.js';
import {shops,shopSmoke} from './shops.js';
import {road} from './road.js';

const {sin,cos}=Math, pi=Math.PI;
const dark=0x482f25,wood=0x87573a,cut=0xaa7344;

function lantern(b) {
  b.box(0,.07,0,.51,.14,.51,0x827e6e);
  b.cylinder([0,.14,0],[0,.63,0],.17,.125,8,0x696b5b);
  b.box(0,.64,0,.51,.085,.51,0x827d65);
  b.box(0,.864,0,.345,.36,.345,0xffdf9a,0,0,0,2);
  for(const x of [-.17,.17])for(const z of [-.17,.17])b.box(x,.864,z,.056,.4,.056,0x4a4940);
  b.cylinder([0,1.04,0],[0,1.245,0],.49,.106,6,0x606651);
  b.cylinder([0,1.245,0],[0,1.396,0],.106,.045,6,0x8a876d);
  b.light(0,.845,0,2.62,1.45);
}
// Each build starts with a full snapshot. Omitting a key resets it to 1.
const ratio=(n,min,max)=>Number.isFinite(n)?Math.min(max,Math.max(min,n)):1;
let art;
export function configureArt(values={}){
  art={
    treeScale:ratio(values.treeScale,.7,1.3),
    crownScale:ratio(values.crownScale,.65,1.35),
    leafDetail:ratio(values.leafDetail,0,1),
    riceHeight:ratio(values.riceHeight,.6,1.3),
    roadValue:ratio(values.roadValue,.55,1.45),
    eaveDepth:ratio(values.eaveDepth,.7,1.3)
  };
}
configureArt();

const trees={pine,maple,sakura,bush,lantern};
export const props=[
  ['maple',-6.88,-10.55,1.12,1.31],['pine',-4.55,-12.18,1.68,-.47],
  ['pine',-1.66,-10.75,1.31,.35],['pine',.83,-12.6,.95,1.22],
  ['maple',3.72,-11.9,1.15,2.6],['pine',7.4,-11,.89,-1],
  ['pine',10.94,-8.51,1.14,2.7],['maple',11.68,-5.83,1.03,-1.3],
  ['maple',-7.96,-7.87,1.51,1.9],['pine',-12.45,-6.7,1.14,.2],
  ['maple',-12.63,-.47,1.31,1],['pine',-13.2,3.61,1.45,-1.15],
  ['maple',-11.87,6.39,1.1,2.51],['pine',-8.06,-.65,.97,.55],
  ['maple',-6.66,7.87,.66,-.63],['maple',-3.86,7.37,1.15,.31],
  ['bush',-2.75,8.12,1.81,1.34],['bush',-3.35,7.67,1.86,.4],
  ['bush',-4.3,6.81,1.5,1.7],['bush',-7.15,-.95,1.65,-.52],
  ['maple',11.42,-.74,.79,-1.06],['pine',13.52,1.23,.68,.48],
  ['maple',12.4,6.82,.84,0],['bush',11.3,4.5,1.6,1.7],
  ['bush',10.52,6.58,1.25,0],['bush',10.37,-7.67,1.41,1.61],
  ['sakura',-7.67,11.83,.87,2.3],['pine',-10.21,9.34,1.21,0],
  ['bush',-6.45,12.25,1.53,.4],['bush',2.38,12.34,1.12,0],
  ['lantern',-7.83,-1.13,.94,0],['lantern',-7.44,7.94,1.1,0],
  ['lantern',2.69,12.3,.96,0],['lantern',10.2,7.94,1.15,0],
  ['lantern',-5.99,11.9,.83,0],['lantern',9.82,-4.51,1,0],
  ['lantern',-8.26,2,1.19,0],['lantern',-7.51,-5.94,.98,0],
  ['pine',-6.7,-12.15,1.11,1.79],['pine',-3.52,-10.25,1.34,1.76],
  ['bush',-6.16,-10.04,2.41,.99],['bush',-.91,-10.34,2.43,1.7],
  ['maple',-6.44,-.61,.95,1],['bush',-4.1,7.55,2.47,2.1],
  ['maple',-2.98,7.77,.84,-.43],['bush',10.21,-5.17,1.9,.56],
  ['maple',10.04,-6.43,.82,.46],['pine',9.13,-10.92,1.04,-.65]
];

export function plant(b,[type,x,z,s,r]){
  const c=ground(x,z);
  if(!c||c.wet||!trees[type])return;
  const scale=type==='bush'||type==='lantern'?s:s*art.treeScale;
  b.at(x,c.y,z,r,scale,t=>trees[type](t,Math.floor((x+30)*2987+(z+30)*513),art));
}

// Sluice and axle. The paddles turn in the stream to the left of the field.
function mill(b){
  for(const x of [-11.49,-8.48]){
    for(const d of [-1,1]){
      b.beam([x,-.87,3.27+d*.72],[x,1.13,3.27],.21,dark);
      b.box(x,.93,3.27,.47,.33,.43,wood);
    }
    b.box(x,1.2,3.27,.48,.13,.54,cut);
  }
  b.cylinder([-11.96,.92,3.27],[-7.99,.92,3.27],.114,.114,10,dark);
  // A spring in the west bank feeds a small header tank.
  b.box(-10.027,1.37,.17,1.05,.73,.76,dark);
  b.box(-10.893,1.733,.052,1.95,.116,.57,wood);
  b.box(-10.893,1.798,.052,1.92,.07,.47,0x34716b,0,0,0,5);
  for(const d of [-1,1]){
    b.box(-10.893,1.821,.052+d*.28,1.97,.195,.083,wood);
    b.beam([-11.47,.59,.052+d*.242],[-10.624,1.686,.052+d*.242],.11,dark);
    b.box(-10.023,1.42,.17+d*.38,1.11,.184,.084,wood);
  }
  // A timber flume empties just above the upstream paddles.
  for(const x of [-10.38,-9.62]){
    b.beam([x,1.72,.19],[x,1.59,1.96],.12,wood,.24);
    b.box(x,.58,.34,.128,2.35,.128,dark);
    b.beam([x,1.31,.34],[x,1.55,1.42],.12,dark);
  }
  b.box(-10,1.63,1.13,.68,.08,1.96,wood,.073);
  b.box(-10,1.73,1.13,.68,.051,1.96,0x34716b,.073,0,0,5);
  b.box(-10,1.19,2.08,.68,1.02,.066,0x5faaa1,0,0,0,6);
  for(const side of [-1,1]){
    b.box(-10+.37*side,2.11,.34,.08,1.11,.08,dark);
    b.box(-10+.37*side,2.52,.34,.221,.324,.242,0xffda97,0,0,0,2);
    b.box(-10+.37*side,2.725,.34,.3,.08,.315,dark);
  }
  b.light(-10,2.27,.6,3.9,1.32);
  for(let i=0;i<18;i++){
    const a=i*.53;
    b.box(-7.47+(i%2)*.19,.469,-1.08+a,.97,.084,.493,tint(0x968465,.78+.15*sin(i)),0,.064*cos(i));
  }
}
function wheel(b,t){
  const point=(a,r,x)=>[x,.92+r*cos(a),3.27+r*sin(a)];
  for(let i=0;i<24;i++){
    const a=-t*.32+tau*i/24;
    for(const x of [-10.48,-9.52]){
      b.beam(point(a,1.46,x),point(a+tau/24,1.46,x),.125,wood,.092);
      b.beam(point(a,1.16,x),point(a+tau/24,1.16,x),.11,wood,.089);
      if(i%2===0)b.beam(point(a,.09,x),point(a,1.52,x),.084,dark);
      b.box(...point(a,1.465,x),.174,.052,.05,cut,a);
    }
    b.box(...point(a,1.39,-10),1.09,.38,.059,tint(wood,.86+.15*sin(i)),a);
  }
  b.cylinder([-10.66,.92,3.27],[-9.34,.92,3.27],.296,.296,12,cut);
}
function trim(b){
  // Narrow farm walks double as irrigation gates.
  for(const x of [-3.31]){
    for(let k=0;k<18;k++){
      b.box(x,.143,-1.1+.53*k,.338,.13,.521,tint(wood,.85+.16*cos(k*7+x)));
      for(const side of [-1,1])b.box(x+side*.085,.212,-1.09+.53*k,.024,.01,.024,dark);
    }
  }
  for(let i=0;i<21;i++)b.box(-6.19+i*.47,.092,3.22,.455,.193,.327,tint(dark,1.5+.16*cos(i*8)));
  for(const [x,z] of [[-3.32,3.24],[-3.32,-1.27],[3.5,3.16]]){
    b.box(x,.58,z,.092,.955,.092,dark);
    b.box(x,.98,z,.224,.3,.214,0xffdc97,0,0,0,2);
    b.box(x,1.154,z,.329,.081,.32,0x342c2b);
    b.box(x,.802,z,.281,.076,.267,wood);
    b.light(x,1.05,z,2.57,1);
  }
  // Street lamp and brackets above the fork. The sign itself remains unlit.
  b.beam([4.15,3.61,-1.15],[4.76,3.87,-1.17],.067,dark);
  b.beam([4.15,3.87,-1.15],[5.1,3.87,-1.17],.08,dark);
  b.cylinder([5.03,3.567,-1.17],[5.03,3.87,-1.17],.052,.039,7,dark);
  b.cylinder([5.03,3.458,-1.17],[5.03,3.611,-1.17],.319,.118,9,0x334138);
  b.cylinder([5.03,3.316,-1.17],[5.03,3.465,-1.17],.086,.144,9,0xffdf99,2);
  b.light(5.03,2.78,-1.17,3.55,1.84);
  b.light(4.73,1.66,-.28,2.47,1.04);
}
export function buildWorld(b){
  landscape(b);
  paddies(b,art.riceHeight);
  shops(b,art.eaveDepth);
  road(b,art.roadValue);
  mill(b);trim(b);stop(b);
}

export function actors(b,t,wind,flow=1,paws){
  b.count=0;b.lights.length=0;
  shopSmoke(b,t,wind);
  wheel(b,t*flow);
  // An outdoor cat walks from the pole to the timber bridge, pauses, turns.
  const route=t*tau/39-.93;
  const z=4.26+6.22*sin(route);
  const yaw=Math.atan2(-6.22*cos(route),.65*sin(route));
  paws?.[0].set(5.74-.65*cos(route),z,yaw);
  paws?.[1].set(-5.77,-3.83,0);
  // Integrate |dz| to keep the footfall frequency proportional to
  // path speed as the cat turns around at either end of the street.
  const cycle=Math.floor((route+pi*.5)/pi);
  const travel=6.22*(2*cycle+1+sin(route-cycle*pi));
  b.at(5.74-.65*cos(route),.044,z,yaw,1.17,p=>cat(p,t,false,Math.abs(cos(route))>.12,travel/.33));
  b.at(-5.77,.051,-3.83,0,1.09,p=>cat(p,t,true,false));
  for(const [x,z,k] of [[-4.5,9.95,2],[-1.44,10.36,2.5],[1.26,9.94,1.32]]){
    for(let i=0;i<3;i++){
      const a=.66*t+k+i*.81;
      b.at(x+k*cos(a),-.764,z+.85*sin(a),Math.atan2(-.85*cos(a),-k*sin(a)),.84,p=>koi(p,t,i));
    }
  }
  // Two sulphurs over the grain. Their wings fold about the body.
  for(let i=0;i<2;i++){
    const u=t*.84+i*4.41;
    const x=-1.14+i*.56+.73*sin(u), z=7.81+.48*cos(u);
    const pitch=.72+.65*cos(t*31+i);
    b.at(x,1.09+.155*sin(u*2.19)+.04*sin(t*6),z,u,1,p=>{
      for(const d of [-1,1]){
        const tip=(a,r)=>[a,r*sin(pitch),d*r*cos(pitch)];
        p.tri([0,0,0],tip(.064,.083),tip(-.024,.074),0xffe989,2);
        p.tri([.011,0,0],tip(-.024,.074),tip(-.059,.034),0xf7bd56,1);
      }
    });
  }
  for(const [x,y,z] of [[-2.4,.61,4.19],[1.57,.73,.12],[-7.46,.81,7.97],[9.6,.76,5.77],[-7.48,1,-4.8]])
    b.at(x,y,z,0,1,p=>fireflies(p,t,23*x));
}
