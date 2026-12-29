// Panorama Swing | a simple pendulum at the edge of the long meadow.
// At the seat, the viewer always has the horizon for a reference.
import {sin,cos,PI,tau,deg,lerp} from '../core/math.js';
import {random,tint} from '../core/geometry.js';
import {label,seat,railFence} from '../town/street.js';
import {disc} from '../town/dials.js';
import {pair,honey,cedar,bark,cream,grey,wood,iron,pewter} from './kit.js';
import {groundAt,verge} from './garden.js';

const pivot=5.277,drop=4.691;
const rope=0xc6b398,log=0xbd8650,cut=0xecbb7c,tar=0x54453b;
const ropeX=.489,seatX=.423;
// Small-amplitude pendulum, including the first period correction. It is
// driven by a fixed light push every swing. The value is continuous on seek.
export function swingPhase(t,push=1){
  const amplitude=.401*push;
  const rate=Math.sqrt(9.81/drop)/(1+amplitude*amplitude/16);
  const a=rate*t-.456;
  const angle=amplitude*(sin(a)+amplitude*amplitude/192*(sin(a)+sin(3*a)));
  return {y:pivot-drop*cos(angle),z:drop*sin(angle),angle};
}

function frame(b,ctx,lod,g){
  const terrain=groundAt(ctx,g);
  const n=lod>1?5:9;
  // A pair of slightly splayed peeled larch frames, braced at the foot.
  for(const i of pair){
    const x=i*1.651;
    for(const j of pair){
      const p=2.177*i+j*i*.17,z=1.908*j;
      const y=terrain.height(p,z);
      const a=[p,y-.211,z],c=[x+i*j*.172,pivot+.795,-.317*j];
      b.cylinder(a,c,.206,.136,n,j<0?log:0xbf925b);
      b.cylinder([p,y-.298,z],[p,y+.189,z],.316,.316,n,0x837364);
      if(lod>1)continue;
      const pt=(u,k=0)=>[lerp(a[0],c[0],u)+k,lerp(a[1],c[1],u),lerp(a[2],c[2],u)];
      b.cylinder(c,pt(1.009),.127,.121,n,cut);
      b.cylinder(pt(.032),pt(.097),.213,.211,n,tar);
      b.cylinder(pt(.109),pt(.134),.205,.205,n,iron);
      b.cylinder(pt(.914),pt(.933),.154,.16,n,iron);
      if(!lod)for(let k=0;k<4;k++){
        const a0=k*PI*.5+.146*j*i;
        const p1=pt(.143,.188*cos(a0)),p2=pt(.838,.142*cos(a0));
        p1[2]+=.188*sin(a0);p2[2]+=.142*sin(a0);
        b.beam(p1,p2,.012,0x79543b);
      }
    }
    b.cylinder([x+i*.292,.907,-1.693],[x+i*.557,.91,1.644],.109,.115,n,cedar);
    b.cylinder([x,pivot+.161,-.373],[x,pivot+.161,.375],.08,.08,7,iron);
    for(const j of pair)b.cylinder([x,pivot+.161,.369*j],[x,pivot+.161,.426*j],.129,.116,6,pewter);
  }
  b.cylinder([-2.558,pivot+.233,0],[2.558,pivot+.233,0],.224,.227,n,log);
  for(const k of pair){
    b.cylinder([k*2.555,pivot+.233,0],[k*2.572,pivot+.233,0],.201,.194,n,cut);
    b.cylinder([k*(ropeX-.078),pivot+.233,0],[k*(ropeX+.078),pivot+.233,0],.244,.244,n,iron);
    b.box(k*ropeX,pivot-.018,0,.094,.237,.139,iron);
    if(!lod)b.cylinder([k*(ropeX-.084),pivot-.018,0],[k*(ropeX+.084),pivot-.018,0],.076,.073,7,grey);
    if(lod<3)b.at(0,pivot+.376,.243*k,k<0?PI:0,1,t=>{
      t.box(0,.033,0,2.722,.457,.105,0xda9553);
      t.box(0,.039,0,2.584,.498,.134,0xebae62,0,0,0,14);
      t.box(0,-.171,.043,2.616,.054,.114,wood);
      if(lod<2){
        for(const s of pair)disc(t,s*1.207,.046,.076,.037,iron,0,7);
        label(t,'WINTEREGG',0,.032,.077,.221,bark,0);
      }
    });
  }
  if(lod>1)return;
  const rng=random(832);
  // A rubbed, warm patch of earth under the swing, thinning at the tips.
  for(let i=0;i<1720;i++){
    const a=rng()*tau,r=Math.sqrt(rng()),x=1.158*r*cos(a),z=r*2.76*sin(a);
    const s=(.041+.154*rng())*(1-.583*r),c=tint(0x997849,.757+.515*rng());
    const p=j=>[x+s*cos(j),terrain.height(x+s*cos(j),z+s*sin(j))+.026,z+s*sin(j)];
    b.tri(p(a),p(a+2.09),p(a+4.18),c);
  }
}
function seatAt(b,t,d){
  const {y,z,angle}=swingPhase(t);

  for(const k of pair){
    const start=[k*ropeX,pivot,0],end=[k*seatX,y,z];
    const p=(v)=>start.map((x,j)=>lerp(x,end[j],v));
    b.cylinder(start,end,.018,.021,d>77?3:6,rope);
    if(d<74){
      b.cylinder(p(.981),p(1.018),.047,.042,7,cedar);
      b.cylinder(p(.82),p(.938),.029,.026,6,tar);
      for(const r of [.817,.932])b.cylinder(p(r),p(r+.008),.043,.043,6,iron);
      b.cylinder(p(.018),p(.057),.034,.03,6,grey);
    }
  }
  b.pose(0,y,z,-angle*.281,0,0,1,t=>{
    t.box(0,0,0,1.033,.113,.393,wood);
    t.box(0,.046,0,1.051,.082,.382,log);
    t.box(0,.025,0,1.079,.066,.374,cedar);
    if(d<103)for(const k of pair){
      t.box(.412*k,-.06,0,.164,.041,.364,iron);
      t.box(0,.091,.094*k,1.016,.023,.17,cut);
    }
  });
}

export function panorama({ctx,sites,frames,add}){
  const v=sites.veranda,a=groundAt(ctx,v);
  const x=2.98,z=25.72;
  const s=sites.swing=v.child(x,a.height(x,z),z,65.21*deg-v.yaw);
  function riding(t){
    const p=swingPhase(t);
    const seat=[0,p.y+1.137,p.z-.748-1.131*p.angle];
    const end=[.003,p.y+3.733+p.angle*1.47,p.z+16.218];
    return s.camera(seat,end,52.622);
  }
  ctx.swing={riding,swingPhase};
  add('Spring meadow',s,(b,c,l)=>overlook(b,c,l,s),null,[0,0,5],24,14);
  add('Panorama swing',s,(b,c,l)=>frame(b,c,l,s),(b,c,t,d)=>seatAt(b,t,d),[0,2.711,0],7.17,8.333,282);
  Object.assign(frames,{
    swing:s.camera([-.039,1.149,-8.319],[.018,3.084,-.151],48.922),
    highSeat:riding(3.25),
    antlers:s.camera([-2.321,1.227,2.521],[-5.348,1.16,.865],46.21),
    carved:s.camera([-3.454,1.416,-3.211],[-5.281,1.316,.011],50.926),
    comingBack:s.camera([1.79,1.175,4.089],[-.633,1.486,-.179],61.24)
  });
}


// A carved ibex for the playground, with light end grain on the horns.
function ibex(b,lod){
  const n=lod?6:9;
  const hoof=0x57412e,fawn=0xb3733e,creamHorn=0xcb975e;
  const log=(a,c,r,s,color)=>b.cylinder(a,c,r,s,n,color);
  log([0,.856,-.496],[0,.87,.487],.272,.326,fawn);
  log([0,.811,.367],[0,1.321,.683],.313,.177,cedar);
  log([0,1.398,.526],[0,1.273,.925],.198,.174,fawn);
  log([0,1.289,.873],[0,1.174,1.064],.191,.121,creamHorn);
  log([0,1.213,1.039],[0,1.178,1.096],.123,.109,hoof);
  log([0,.931,-.486],[0,1.156,-.623],.098,.031,cream);
  log([0,1.112,.952],[0,.903,.88],.057,.013,tar);
  for(const k of pair){
    const x=.156*k;
    const leg=[x,.921,-.336];
    log(leg,[x,.586,-.26],.184,.108,cedar);
    log([x,.597,-.271],[x,.413,-.489],.121,.077,fawn);
    log([x,.41,-.481],[x,.037,-.45],.079,.063,honey);
    log([x*.954,.874,.292],[x,.063,.358],.117,.058,honey);
    for(const z of [-.411,.385])log([x,.131,z],[x,-.187,z+.032],.086,.119,hoof);
    log([x,1.417,.681],[x*2.424,1.52,.574],.071,.016,cut);
    log([x,1.386,.787],[x*1.241,1.394,.792],.034,.042,bark);
    if(lod)continue;
    log([x*1.238,1.403,.794],[x*1.27,1.406,.792],.015,.011,cream);
    const horn=a=>[k*(.103+.194*a),1.471+.593*sin(a*2.741),.222+.512*cos(a*2.692)];
    for(let i=0;i<11;i++)log(horn(i/11),horn((i+1)/11),.094-.0057*i,.087-.00603*i,i%2?cut:creamHorn);
  }
  b.box(0,1.087,-.014,.484,.164,.607,fawn);
  b.box(0,1.156,-.021,.517,.074,.55,0xb73d23);
}

function overlook(b,c,lod,s){
  const g=groundAt(c,s);
  // A low boundary, set back below eye level to frame the drop.
  railFence(b,g,[[-15.372,3.723],[-9.116,4.183],[-2.612,4.736],
    [4.46,4.677],[11.416,4.123],[16.691,3.517]],'pale',.864,lod);
  verge(b,c,lod,s,{
    detail:[0,1,3,4,5],trees:[[-9.862,10.274,7.364],[-8.72,8.391,4.877],[-14.456,11.498,8.092],
       [-5.782,14.199,6.613],[8.722,9.464,5.582],[11.648,12.963,8.416],
       [12.517,9.473,4.962],[15.891,12.09,8.178]],
    shrubs:[[-8.751,3.982,1.298],[-3.724,4.119,1.012],[-4.69,4.514,1.321],
      [2.151,5.042,1.138],[4.815,4.111,1.284],[5.62,4.351,1.477],[10.817,3.332,1.245],
      [10.637,4.226,1.327],[14.413,4.015,1.481],[5.116,-3.131,1.27],[-6.533,-3.832,1.33]],
    flowers:[[-3.741,2.287,1.366],[-5.647,2.393,1.328],[-4.137,-1.429,1.181],[3.214,-1.899,1.426],
      [6.843,2.141,1.144],[4.226,1.881,.921],[5.237,-1.116,.838],[.421,3.791,1.199],
      [1.248,4.032,1.031],[-3.087,-3.263,.913]],seed:37141
  });
  if(lod>1)return;
  b.at(-5.061,g.height(-5.061,-2.751),-2.751,-.049,1,t=>seat(t));
  b.at(-5.569,g.height(-5.569,.452),.452,.901,1,t=>ibex(t,lod));
  b.at(-6.912,g.height(-6.912,1.811),1.811,1.346,.605,t=>ibex(t,lod));
}
