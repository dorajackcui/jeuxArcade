import {Batch,random,tint,tau} from './geometry.js';
import {landscape,ground,stone,tuft} from './terrain.js';
import {shrine,cottage,torii,tower} from './buildings.js';
import {pine,maple,sakura,bush} from './trees.js';
import {cat,koi,smoke,fire,fireflies} from './life.js';

const pi=Math.PI;
const dark=0x422b25, wood=0x835139, gold=0xffdc98;
const roof=0x272427;
const top=5.12, pier=.37;
const hall=[-4.5,top,-3.6], beacon=[4.46,1.15,1.52], inn=[3.7,pier,6.43];
const gate=[-4.5,top,1.35], teahouse=[9.24,1.68,-3.82];
function post(b,x,y,z) {
  b.box(x,y+.54,z,.1,1.12,.1,dark);
  b.box(x,y+1.14,z,.39,.065,.39,roof);
  b.box(x,y+.945,z,.246,.32,.246,gold,0,0,0,2);
  b.box(x,y+.77,z,.34,.067,.34,dark);
  for(const side of [-1,1]) b.box(x+.127*side,y+.976,z,.035,.33,.28,dark);
  b.light(x,y+1.02,z,2.4,1.05);
}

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

// Bridges are built in local Z, including handrails and braced footings.
function bridge(b,x,z,len,width,level,end,angle,rails,rand){
  b.at(x,0,z,angle,1,()=>{
    const n=Math.ceil(len/.265), rise=end-level;
    const point=(u,t,h)=>[u,level+rise*t+h,len*t];
    for(let i=0;i<n;i++) {
      const p=point(0,(i+.5)/n,-.071);
      b.box(...p,width+.026*rand(),.14,len/n-.009,tint(wood,.78+rand()*.36));
      if(rise) b.box(...point(0,i/n,-.16),width,.23,.085,0x594132);
      if(i%2===0)for(const s of [-1,1])
        b.box(...point(s*(width*.5-.1),(i+.5)/n,.002),.042,.016,.043,dark);
    }
    const spans=Math.ceil(len/2.13);
    for(const s of [-1,1]){
      const u=s*(width*.5-.055);
      for(let i=0;i<=spans;i++){
        const t=i/spans;
        const y=level+rise*t;
        const height=y+(rails?.77:.08);
        b.box(u,height/2-.1,len*t,.125,height+.2,.125,dark);
        if(rails)b.box(u,y+.77,len*t,.16,.08,.16,0xb18e62);
        if(i===spans)continue;
        if(y>.65)b.beam(point(u,t,-.14),[u,.04,(t+1/spans)*len],.09,wood);
      }
      b.beam(point(u,0,-.22),point(u,1,-.22),.18,dark);
      if(rails) for(const h of [.31,.68])
        b.beam(point(u,0,h),point(u,1,h),h>.5?.1:.049,wood);
    }
  });
}

function banner(b,x,y,z,r,cream) {
  b.at(x,y,z,r,1,()=>{
    b.box(0,1.65,0,.07,3.3,.07,dark);
    b.box(.28,3.15,0,.83,.059,.062,dark);
    b.box(.305,1.968,0,.57,2.28,.04,cream?0xe9c887:0x282933,0,0,0,8);
    for(let side of [-1,1]){
      const ink=cream?0x3a2f2b:0xdac493;
      for(let i=0;i<3;i++){
        const v=2.68-i*.71;
        b.box(.31,v,side*.034,.38,.065,.045,ink,0,0,.08,8);
        b.box(.34,v-.131,side*.034,.065,.33,.045,ink,0,0,.41-i*.29,8);
        b.box(.253,v-.222,side*.034,.35,.071,.045,ink,0,0,-.48,8);
      }
    }
  });
}
function field(b,x,z,rand){
  // Timber squares with independent moving reflections.
  const w=1.38;
  b.box(x,.066,z,w,.21,.073,wood);
  b.box(x,.066,z+w,w,.21,.073,dark);
  for(const d of [-1,1]) b.box(x+w*d/2,.066,z+w/2,.083,.21,w,d===1?wood:dark);
  b.box(x,.015,z+w/2,w-.08,.06,w-.08,0x243d3c,0,0,0,10);
  for(let j=0;j<6;j++){
    const a=j*1.047;
    const u=x+.36*Math.cos(a),v=z+.69+.36*Math.sin(a);
    b.cylinder([u,.034,v],[u,.064,v],.096,.124,5,tint(0x819457,.62+rand()*.66));
  }
}
// Each build starts with a full snapshot. Omitting a key resets it to 1.
const ratio=(n,min,max)=>Number.isFinite(n)?Math.min(max,Math.max(min,n)):1;
let art;
export function configureArt(values={}){
  art={
    treeScale:ratio(values.treeScale,.7,1.3),
    crownScale:ratio(values.crownScale,.65,1.35),
    leafDetail:ratio(values.leafDetail,0,1)
  };
}
configureArt();

const trees={pine,maple,sakura,bush,lantern};
export const props=[
  ['lantern',-5.8,-1.28,.9,0],['lantern',-3.2,-1.28,.9,0],
  ['pine',.27,.91,1.05,1.2],['maple',-8.65,-2.66,1.29,-.3],
  ['maple',-7.87,2.59,.97,2.5],['pine',-2.1,-7.5,1.23,.47],
  ['pine',-5.35,-9.5,1.4,0],['maple',-8.84,-7.41,1.61,1.67],
  ['pine',-11.3,-3.94,1.21,.6],['maple',-10.8,1.95,.92,1.1],
  ['maple',-9.57,5.9,.81,.6],['pine',-8.97,8.94,1.02,3.3],
  ['sakura',-6.22,4.5,.69,.59],['pine',-1.08,4.11,1.02,1.59],
  ['maple',.22,-4.95,.84,2],['pine',5.71,-9.77,1.1,-.63],
  ['sakura',8.68,-8.54,.9,-1.06],['maple',11.8,-6.36,1.11,.23],
  ['pine',12.22,-2.49,1.03,1.18],['maple',7.64,-.11,.82,.67],
  ['bush',-6.11,.2,1.48,0],['bush',-1.82,.3,.94,0],
  ['bush',.11,2.9,1.7,0],['bush',-2.06,4.54,1.19,1.3],
  ['bush',3.71,-2.65,1.68,0],['bush',9.14,-.43,2,0],
  ['bush',-8.76,6.7,1.2,-.34],
  ['bush',-8.03,-4.55,1.54,.23],['bush',11.3,.12,1.8,.31]
];
export function plant(b,item) {
  const [type,x,z,s,r]=item;
  const c=ground(x,z);
  if(!c || c.wet || !trees[type])return;
  const scale=type==='bush'||type==='lantern'?s:s*art.treeScale;
  b.at(x,c.y,z,r,scale,local=>trees[type](local,Math.floor((x+30)*2987+(z+30)*513),art));
}

export function buildWorld(b) {
  const rand=random(2236);
  landscape(b);
  b.at(...hall,0,1,shrine);
  b.at(...beacon,pi,.90,tower);
  b.at(...gate,0,1,torii);
  b.at(...inn,pi/2,1,b=>cottage(b,true));
  b.at(...teahouse,0,.84,cottage);
  b.box(4.46,7.61,1.52,.05,.85,.05,dark);
  for(let i=0;i<12;i++){
    b.box(4.4-i*.086,7.947-i*.047,1.52,.112,.149,.049,0xeedb9e,0,0,.48,8);
  }
  b.light(5.1,1.66,2.61,2.03,.67);
  for(const [x,z,r,cream] of [[-6.91,-.7,.21,0],[-2.86,-.53,-.29,1],[-2.37,1.23,.23,0],[-6.87,1.61,.14,1]])
    banner(b,x,top,z,r,cream);
  for(let i=0;i<14;i++)for(const side of [-1,1]){
    const z=-2.62+i*.44;
    b.box(-4.5+side*.508,top+.086,z,.986,.18,.43,tint(0xa99a81,.74+.41*rand()),0,(rand()-.5)*.04);
  }
  for(let j=0;j<12;j++){
    const a=rand()*tau, rr=rand()*.85;
    stone(b,.06+Math.cos(a)*rr,5.06,1.65+Math.sin(a)*rr,.26,0x716e5f,rand);
  }
  for(let j=0;j<55;j++)tuft(b,3.89+rand()*1.31,1.15,2.27+rand()*.81,rand,true);
  // Connect the terraces to a T-shaped shore walk.
  const span=(...args)=>bridge(b,...args,rand);
  span(-4.5,3.73,5.05,1.9,top+.12,pier,0,true);
  span(-5.52,9.51,12.63,1.49,pier,pier,pi/2,false);
  span(6.44,2.96,8.88,1.34,pier+.007,pier+.007,0,false);
  span(1.04,4.38,1.55,1.28,pier-.015,pier-.015,pi/2,false);
  span(1.67,2.21,2.08,1.39,3.35,pier,0,true);
  span(.73,-1.98,1.55,1.23,5.19,3.31,pi/2,true);
  span(5.23,-1.49,1.62,1.15,3.36,1.78,pi/2,true);
  span(5.84,-1.51,1.55,1.23,1.755,1.755,pi/2,false);
  span(6.43,3.16,4.06,1.23,pier,1.75,pi,true);
  span(-5.3,7.88,3.22,4.11,pier-.011,pier-.011,0,false);
  for(let i=0;i<3;i++) for(let j=0;j<4;j++){
    field(b,7.8+i*1.38,3.18+j*1.38,rand);
    if(i<2 && j<3)field(b,-1.03+i*1.38,4.63+j*1.38,rand);
  }
  for(const coords of [[-5.54,pier,8.98],[-2.65,pier,10.22],[.44,pier,8.84],
    [5.17,pier,10.15],[7.01,pier,6.35],[5.89,pier,3.59],
    [2.85,3.25,1.71],[7.13,1.68,-1.18],[.06,5.12,-1.26]]) post(b,...coords);
}

export function actors(b,t,wind){
  b.count=0;b.lights.length=0;
  for(let k=0;k<2;k++){
    const step=(t+5.45+k*.81)%17, walk=Math.min(1,Math.max(-1,1.045*Math.sin(step*tau/17)));
    const z=6.67+(k?-1:1)*2.43*walk;
    const right=Math.cos(step*tau/17)*(k?-1:1)>0;
    b.at(6.44+(k?-.205:.205),pier+.009,z,right?-pi/2:pi/2,1,local=>cat(local,t,!!k,Math.abs(walk)<1));
  }
  for(const [x,z,s] of [[-.5,11.18,1.41],[4.1,10.96,1.04],[10.14,1.7,.92],[-2.4,6.34,.68],[5.94,-1, .42]]){
    for(let n=0;n<3;n++){
      const a=t*.49+x+n*.97, px=x+Math.cos(a)*s, pz=z+Math.sin(a)*s*.67;
      const c=ground(px,pz);
      if(c?.wet)b.at(px,c.y+.024,pz,Math.atan2(-.67*Math.cos(a),-Math.sin(a)),1,local=>koi(local,t,n));
    }
  }
  b.at(inn[0]-.61,inn[1]+2.6,inn[2]+1.75,0,1,local=>smoke(local,t,1,wind));
  b.at(inn[0]-.61,inn[1]+2.6,inn[2]-1.65,0,1.05,local=>smoke(local,t,4,wind));
  b.at(teahouse[0]-1.47,teahouse[1]+2.184,teahouse[2]-.51,0,.91,local=>smoke(local,t,2,wind));
  b.at(5.1,1.15,2.61,0,.88,local=>fire(local,t));
  for(const [x,y,z] of [[-3.8,5.12,.1],[4,.26,9.44],[-7,1.76,5],[8.46,.1,3.2]])
    b.at(x,y,z,0,1,local=>fireflies(local,t,x*17.5));
}
