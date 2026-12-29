// The white nave and shingled bell tower of Lauterbrunnen. Like the
// previous chapel in Mürren this is an authored silhouette. The pronounced
// sweep of the eaves and the gilt clock are deliberately enlarged.
import * as T from 'three';
import {staticProp,dynamicProp} from '../core/batches.js';
import {random,tint} from '../core/geometry.js';
import {PI,sin,cos,tau,deg,min} from '../core/math.js';
import {viewDistance} from '../core/spatial.js';
import {inlay} from './gruebi/chalet.js';
import {dial,hands,dialTime,disc} from './dials.js';
const cream=0xfff4db,grout=0xd7cbb3,sand=0xc3b49e,oak=0x73472e;
const dark=0x472e23,lead=0x4a4140,bronze=0xb78040,gold=0xfddc80;
const pair=[-1,1],rx=7.48,rz=11.33,eaves=7.86,peak=12.75;
const towerX=9.55,towerZ=-8.02;
export function churchSpace(b,fn){
  b.at(2.57,795.85,-1263.32,2.62*deg,1,fn);
}
const tower=(b,fn)=>b.at(towerX,0,towerZ,0,1,fn);
function arch(b,x,y,width,height,c,trim,lit,lattice=true){
  const r=width/2,top=y+height-r;
  const q=(a,r,z)=>[x+cos(a)*r,top+sin(a)*r,z];
  inlay(b,x,(y+top)*.5,.058,width+.56,top-y+.445,trim);
  inlay(b,x,(y+top)*.5,.094,width+.166,top-y+.157,0x6c5949);
  inlay(b,x,(y+top)*.5,.117,width,top-y,c,lit?1:0);
  for(let i=0;i<14;i++){
    const a=PI*i/14,d=PI*(i+1)/14;
    b.tri([x,top,.117],q(a,r,.117),q(d,r,.117),c,lit?1:0);
    b.quad(q(a,r,.117),q(a,r+.085,.083),q(d,r+.085,.083),q(d,r,.117),0x6c5949);
    b.quad(q(a,r+.085,.083),q(a,r+.28,.024),q(d,r+.28,.024),q(d,r+.085,.083),
      tint(trim,.92+(i*11%8)*.02));
  }
  b.box(x,y-.128,.146,width+.66,.165,.32,trim);
  if(!lattice)return;
  for(const t of [-.5,0,.5]){
    const h=top-y+r*Math.sqrt(1-t*t);
    inlay(b,x+r*t,y+h*.5,.162,.062,h,0x463830);
  }
  for(let i=0;i<4;i++)inlay(b,x,top-(top-y)*i/4,.165,width,.055,0x584135);
  for(const s of pair)b.beam(q(0,0,.19),q(PI*(.5+s*.261),r,.19),.072,0x463930);
}

function stones(b,rng,w,variant=0){
  for(let j=0;j<3;j++){
    let x=-w*.5;
    while(x<w*.5){
      let l=min(w*.5-x,.46+.78*rng());
      inlay(b,x+l*.5,.23-j*.366,.032,l-.02,.354,tint(variant?sand:0x968577,.81+.29*rng()));
      x+=l;
    }
  }
}
function nave(b,rng){
  const w=2*rx,d=2*rz;
  b.box(0,(eaves-1.7)/2,0,w,eaves+1.7,d,cream,0,0,0,22);
  for(const s of pair){
    b.at(0,0,rz*s,s>0?0:PI,1,()=>{
      b.tri([-rx,eaves,0],[0,peak,0],[rx,eaves,0],cream,22);
      stones(b,rng,w);
      disc(b,0,9.42,.023,.516,sand,0,20,1.22);
      disc(b,0,9.42,.066,.318,dark,0,18,1.26);
      for(const sign of pair){
        arch(b,sign*4.26,1.998,1.39,3.25,sign===1?0xffda92:0x3d4643,sand,sign===1);
      }
      if(s>0){
        // A little half-round apse beneath the gable.
        const center=[0,5.427,0],cap=[0,6.456,0];
        b.cylinder([0,-1.16,0],center,2.042,2.042,20,cream,22);
        b.cylinder([0,5.36,0],center,2.22,2.22,20,lead);
        b.cylinder(center,cap,2.22,.55,20,0x5b4d44);
        for(let i=0;i<=10;i++){
          const a=PI*i/10;
          b.beam([2.23*cos(a),5.47,2.23*sin(a)],[.53*cos(a),6.476,.53*sin(a)],.055,dark);
        }
        b.at(0,0,2.006,0,1,()=>arch(b,0,3.78,1.31,.78,0x544b3e,grout,false));
      }else{
        const depth=3.24;
        b.box(0,1.497,depth*.5,4.92,4.47,depth,cream,0,0,0,22);
        b.at(0,0,depth,0,1,()=>{
          b.tri([-2.46,3.7,0],[0,5.48,0],[2.46,3.7,0],cream,22);
          arch(b,0,.226,2.234,3.165,dark,sand,false,false);
          for(const k of pair){
            b.box(.538*k,1.39,.173,1.02,2.305,.117,oak);
            for(const t of [.976,1.972])inlay(b,.532*k,t,.262,.812,.836,tint(oak,1.25));
            b.box(k*.137,1.434,.259,.109,.112,.127,gold);
            inlay(b,k*1.84,1.781,.028,.658,1.07,dark);
            inlay(b,k*1.84,1.81,.043,.547,.838,0xb1a074);
            for(let j=0;j<3;j++)inlay(b,k*1.84,2.04-.158*j,.059,.388,.061,lead);
            b.light(k*1.46,2.584,.63,3.4,.57);
          }
          for(let j=0;j<6;j++)
            b.box(0,.098-j*.151,.14+j*.298,3.08+.23*j,.29,.551,j%2?sand:grout);
        });
        for(const side of pair){
          const v=(u,y)=>[side*u,5.69-.728*u,y];
          b.quad(v(0,-.042),v(2.985,-.042),v(2.985,3.861),v(0,3.861),lead);
          b.beam(v(0,3.87),v(2.999,3.87),.216,dark);
          for(const z of [.17,.92,1.65,2.39,3.15,3.78])b.beam(v(0,z),v(2.978,z),.043,tint(lead,1.18));
        }
      }
    });
    b.at(rx*s,0,0,PI*.5*s,1,()=>{
      stones(b,rng,d);
      for(let i=0;i<5;i++){
        if(s===1&&i===4)continue;
        const lit=(i+(s>0?1:0))%3!==1;
        arch(b,(i-2)*4.18,1.69,1.34,4.134,lit?0xffd59a:0x414843,sand,lit);
      }
      b.box(0,eaves-.22,.08,d+.246,.227,.37,sand);
    });
  }
  // Copper gutters, little overlapping shakes and finished fly rafters.
  for(const s of pair){
    const X=rx+.648,Z=rz+.817;
    const pt=(t,z,h=0)=>[s*t*X,peak+h-t*X*(peak-eaves)/rx,z*Z];
    b.quad(pt(0,-1),pt(0,1),pt(1,1),pt(1,-1),lead);
    for(let j=0;j<20;j++){
      for(let k=0;k<31;k++){
        const q=(i,z)=>pt((j+i)/20,min(1,-1+2*(k+z+(j%2?-.5:0))/30),.094+.034*i);
        b.quad(q(0,0),q(0,1),q(1,1),q(1,0),tint(0x554d49,.834+.312*rng()));
      }
    }
    for(const sign of pair){
      b.beam(pt(0,sign),pt(1,sign),.227,dark,.197);
      b.beam(pt(0,sign,.13),pt(1,sign,.13),.092,0x7c7065);
      b.beam([s*(rx+.09),-.24,sign*(rz-.243)],[s*(rx+.09),7.62,sign*(rz-.243)],.161,0x62544c);
    }
    b.beam(pt(1,-1),pt(1,1),.167,lead);
  }
  b.box(0,peak+.137,0,.277,.141,d+2.06,lead);
}

function faces(b,fn){
  for(let i=0;i<4;i++)b.at(0,0,0,i*Math.PI/2,1,()=>{
    b.at(0,14.337,2.695,0,1.236,fn);
  });
}
function belfry(b,rng){
  b.box(0,6,0,5.064,18.27,5.064,cream,0,0,0,22);
  b.box(0,15.137,0,5.25,.581,5.25,dark);
  b.box(0,15.56,0,5.38,.235,5.38,oak);
  b.box(0,16.982,0,5.74,.251,5.74,dark);
  for(const s of pair){
    for(const k of pair){
      b.box(2.336*s,16.28,2.336*k,.324,1.846,.324,oak);
      b.box(2.336*s,16.93,2.336*k,.455,.332,.455,dark);
    }
    for(const k of pair){
      b.box(2.336*s,16.28,1.05*k,.186,1.635,.213,dark);
      b.box(1.05*k,16.28,2.336*s,.213,1.635,.186,dark);
    }
    b.beam([s*2.16,16.58,2.336],[s*1.69,17.034,2.336],.149,oak);
    b.beam([s*2.16,16.58,-2.336],[s*1.69,17.034,-2.336],.149,oak);
    b.cylinder([s*.765,15.782,0],[s*.765,16.689,0],.644,.327,12,bronze);
    b.cylinder([s*.765,15.721,0],[s*.765,15.852,0],.701,.62,12,0x916038);
    b.cylinder([s*.765,15.59,0],[s*.765,16.94,0],.126,.063,8,dark);
  }
  for(let i=0;i<4;i++)b.at(0,0,0,i*PI/2,1,()=>b.at(0,0,2.532,0,1,()=>{
    stones(b,rng,5.06,true);
    if(i===1||i===2)inlay(b,0,8.42,.044,.164,1.204,0x473e32);
    for(const s of pair){
      for(let j=0;j<8;j++)inlay(b,s*2.31,14.04-j*1.692,.019,.361,.72,0xf3e7ce,22);
    }
    b.box(0,14.347,.071,2.79,2.75,.15,tint(grout,.86));
  }));
  faces(b,t=>dial(t));
  // An eight-sided spire eases out into a deep overhang at the bell room.
  const curve=t=>4.03*(.685*(1-t)+.315*(1-t)**6)+.083;
  const sides=8;
  for(let i=0;i<sides;i++){
    const edge=(z,t,r=0)=>{
      const a=(z+.5)*tau/sides,R=curve(t)+r;
      return [R*sin(a),17.23+t*18.08,R*cos(a)];
    };
    const q=(k,t,r=0)=>{
      const a=edge(i,t,r),u=edge(i+1,t,r);
      return a.map((v,j)=>v+k*(u[j]-v));
    };
    b.tri([0,17.232,0],q(0,0),q(1,0),dark);
    for(let j=0;j<29;j++){
      const a=j/29,d=(j+1)/29;
      const c=tint(0x544840,.77+rng()*.291+i%2*.135);
      b.quad(q(0,a),q(1,a),q(1,d),q(0,d),c);
      b.beam(q(0,a),q(0,d),.094,tint(0x7e7061,.913+.212*rng()));
      b.quad(q(0,a,.013),q(1,a,.013),q(1,a+.003,.012),q(0,a+.003,.012),tint(c,.54));
    }
    b.beam(q(0,0),q(1,0),.182,0x453931);
  }
  const tip=35.32;
  b.cylinder([0,tip-.22,0],[0,tip,0],.079,.324,10,gold);
  b.cylinder([0,tip,0],[0,tip+.23,0],.324,.104,10,bronze);
  b.beam([0,tip+.19,0],[0,tip+3.31,0],.089,lead);
  b.beam([-1.051,tip+2,0],[1.051,tip+2,0],.071,lead);
  b.beam([0,tip+2,-.804],[0,tip+2,.804],.071,lead);
  b.cylinder([0,tip+3.22,0],[0,tip+3.64,0],.087,0,7,gold);
  for(const s of pair){
    b.beam([0,tip+1.38,0],[s*.275,tip+1.627,0],.061,lead);
    b.beam([s*.275,tip+1.627,0],[0,tip+1.948,0],.061,lead);
  }
}

export function staubbachChurch(ctx){
  const rng=random(12476);
  const body=staticProp(ctx,'Lauterbrunnen · white nave and cedar spire',b=>churchSpace(b,t=>{
    nave(t,rng);
    tower(t,g=>belfry(g,rng));
  }));
  const clock=dynamicProp(ctx,'Four clock faces',7200,false);
  const sphere=new T.Sphere(new T.Vector3(3,814,-1264),29);
  function draw(view,t){
    const near=viewDistance(view,3,814,-1264);
    const active=near<4730&&(view.frustum.intersectsSphere(sphere)||near<160);
    body.show(active);
    clock.draw(active&&near<472?b=>churchSpace(b,z=>tower(z,y=>faces(y,m=>hands(m,dialTime(ctx,t))))):null);
  }
  return {draw};
}
