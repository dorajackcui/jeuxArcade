// A ribbed hall with a broken roof. The street sits halfway up the
// structure. Roof trusses carry the two rows of lights and the clocks.
import {PI,lerp,ceil} from '../core/math.js';
import {tint} from '../core/geometry.js';
import {seat,postbox,geraniums,label} from '../town/street.js';
import {iron,pewter,grey,cream,wood,honey,bark,pair,teal,cedar,pine,indigo,board,clockCase,needles,trash,pendant,wallLamp,
  hanging,rainPipe} from './kit.js';
import {retaining,safetyRail,planter} from './platform.js';
import {deck} from './portico.js';
import {departures,print,machine} from './paper.js';
import {door} from './houses.js';
import {upperFloor} from './terminus.js';

const Q=PI*.5,H=.563,A=upperFloor;
const zinc=0x536863,grass=0x3d6455,wall=0xcdbfa4,stonework=0x928473;
const ash=0x9e8e77;
const copper=0x644739,patina=0x44625b,brass=0xc08144;
const north=-7.516,south=36.766,west=-4.77,east=11.622,top=9.072;
const watch=[3.348,3.877,7.646,0,.495];
const sections=[-7.223,-.967,5.072,11.105,17.159,22.452,29.407,36.229];

function decking(t,l,x0,z0,x1,z1,h,metal=patina){
  const x=.5*(x0+x1),z=.5*(z0+z1),w=x1-x0,d=z1-z0;
  t.box(x,h,z,w,.372,d,wood);
  t.box(x,h+.218,z,w+.086,.077,d+.089,metal);
  t.box(x,h-.156,z,w-.036,.122,d-.079,0x9e6d45);
  if(l)return;
  const n=ceil(w/.727);
  for(let i=0;i<n;i++){
    const u=x0+w*(i+.5)/n;
    t.box(u,h+.258,z,.044,.05,d+.073,tint(metal,1.263));
    t.box(u,h-.229,z,.036,.025,d,darkBeam);
  }
}
const darkBeam=0x68402c;

function clerestory(b,l){
  const x0=-4.197,x1=5.88,z0=.157,z1=25.317;
  const depth=z1-z0,width=x1-x0;
  // Three skylights allow the train, stairs and the glass brick end
  // of the entrance hall to sit in different pools of light.
  for(const [a,u,v,w] of [[-5.064,-8.17,12.015,z0],[-5.112,z0,x0,z1],[x1,z0,12.02,18.957],
    [x1,18.957,6.211,z1],[10.075,18.958,12.02,30.008],[-5.093,z1,6.207,30.008],
    [-5.117,30.008,12.022,36.51]])decking(b,l,a,u,v,w,top,zinc);
  const tall=2.664,mid=(x0+x1)*.5,span=(z0+z1)*.5,fall=1.127;
  const height=x=>top+tall-fall*(x-x0)/width;
  const angle=-Math.atan2(fall,width);
  b.pose(mid,top+tall-.5*fall,span,0,0,angle,1,t=>{
    decking(t,l,-5.462,-13.104,5.457,13.12,0,copper);
    for(const k of pair){
      t.box(5.46*k,-.094,0,.121,.66,26.217,0x503e37);
      t.box(0,-.046,13.054*k,11.104,.642,.136,0x503e37);
    }
  });
  for(const z of [z0,z1]){
    b.box(mid,top+.083,z,width,.367,.158,iron);
    for(let i=0;i<=10;i++){
      const x=x0+i*width*.1,h=height(x)-top;
      b.box(x,top+.5*h,z,.112,h,.164,iron);
    }
    b.beam([x0,height(x0)-.552,z],[x1,height(x1)-.552,z],.076,iron);
  }
  for(const x of [x0,x1]){
    const h=height(x)-top;
    b.box(x,top+.13,span,.247,.366,depth,iron);
    b.box(x,top+.439,span,.096,.09,depth,pewter);
    b.box(x,top+h-.286,span,.198,.231,depth,wood);
    for(let i=0;i<=22;i++){
      const z=z0+depth*i/22;
      b.box(x,top+h*.5,z,i%4?.117:.161,h,.104,i%4?iron:wood);
      if(!l&&i<22)b.box(x,top+h-.613,z+.566,.098,.059,1.142,iron);
    }
  }
  // A glass strip directly above the stairs. Only the bars are opaque.
  b.box(6.236,top+.093,24.458,.128,.427,11.334,iron);
  b.box(10.067,top+.093,24.458,.128,.427,11.334,iron);
  b.box(8.183,top+.563,24.458,.11,.106,11.407,iron);
  for(let i=0;i<=9;i++){
    const z=lerp(18.97,30.033,i/9);
    for(const k of pair)b.beam([8.173,top+.553,z],[8.159+1.911*k,top+.237,z],.091,grey);
  }
}
function truss(b,l,z,i){
  const left=-4.686,right=11.497,span=right-left,center=.5*(left+right);
  b.box(center,8.731,z,span,.333,.308,wood);
  if(z===29.407)return;
  b.box(center,8.002,z,span,.207,.183,grass);
  b.box(center,8.099,z,span,.071,.253,honey);
  if(l<2){
    const n=16;
    for(let k=0;k<n;k++){
      const x=left+k*span/n,y=k%2?8.11:8.614;
      b.beam([x,y,z],[x+span/n,16.724-y,z],.109,i%2?viridian:pine);
      if(!l){
        b.box(x,y,z,.181,.269,.134,zinc);
        for(const k of pair)b.box(x,y,z+k*.118,.058,.065,.057,pewter);
      }
    }
  }
  for(const x of [left+.198,right-.079]){
    const k=x<0?1:-1;
    const dy=x<0?5.12:5.29;
    b.box(x,.5*(dy+8.69),z,.251,8.69-dy,.287,wood);
    b.beam([x,6.772,z],[x+k*1.284,8.037,z],.183,wood);
    if(l<2)b.box(x,6.235,z,.353,.249,.341,iron);
  }
}
const viridian=0x385a50;


function crossing(b,l){
  // Carry the balcony across the line of the buffers. The top landing
  // opens out into the booking hall, not onto a fire escape.
  deck(b,l,8.318,18.729,11.38,22.667,A,{base:null,c:cedar});
  b.at(8.329,A,20.717,Q,1,t=>{
    safetyRail(t,l,0,.011,0,4.443,1.020,iron);
    t.box(0,1.098,0,4.571,.091,.129,cedar);
  });
  b.box(8.193,A-.114,18.92,1.574,.289,.234,wood);
  b.box(7.915,A+.496,18.921,.937,1.213,.153,wood);
  b.box(9.873,6.907,22.653,2.791,3.411,.631,0x877563);
  door(b,l,9.866,A,22.976,1.871,2.669,teal);
  board(b,l,'LIFT',9.861,8.318,23.119,.162,{background:pine,width:1.411});
}

function western(b,c,l){
  b.at(west,0,7.382,-Q,1,t=>{
    retaining(t,l,0,5.196,.114,29.945,7.12,stonework);
    t.box(0,5.511,.193,30.101,.719,.355,0x968573);
    t.box(0,8.219,.054,29.893,1.427,.411,wall,0,0,0,22);
    t.box(0,7.801,.286,29.996,.281,.232,wood);
    t.box(0,5.729,.063,30.016,.188,.811,honey);
    t.box(0,8.894,.114,29.974,.229,.629,wood);
    for(const x of [-14.764,-8.866,-2.842,3.523,9.321,14.765]){
      t.box(x,7.03,.022,.424,3.71,.547,wall);
      t.box(x,6.818,.311,.156,2.317,.143,wood);
      if(l<2&&x!==14.765)wallLamp(t,x,7.078,.476,1,l);
    }
    for(const x of [-11.924,-5.946,.174,6.386,11.925]){
      t.box(x,5.893,.337,5.293,.166,.473,cedar);
      t.box(x,6.941,.025,5.648,.082,.163,wood);
      for(const i of [-3,-2,-1,0,1,2,3])t.box(x+i*.773,6.723,.047,.073,1.926,.174,wood);
      if(l<2){
        t.box(x,6.269,.041,5.663,.091,.26,wood);
        t.at(x,5.866,.634,0,1,r=>geraniums(r,2.743,621+Math.round(55*x),true));
      }
    }
    for(const a of pair)rainPipe(t,l,14.562*a,4.333,.444,4.717);
    if(l<2){
      board(t,l,'MÜRREN   BLM',-.371,8.25,.317,.339,{width:5.069});
      board(t,l,'MÜRREN',-11.749,8.26,.287,.325,{width:3.474});
    }
  });
}
function mouth(b,c,l){
  // The northern end has a single open arch and a grated walkway.
  b.at(3.359,0,north,PI,1,t=>{
    t.box(0,8.413,.01,16.534,1.24,.415,wall,0,0,0,22);
    t.box(0,8.921,.073,16.942,.528,.525,wood);
    t.box(0,7.823,.047,16.474,.288,.479,wood);
    for(const x of [-7.859,-3.979,1.523,7.893]){
      t.box(x,6.066,.051,.356,3.866,.382,wood);
      if(l<2)for(const k of pair)t.beam([x,6.796,0],[x+k*.804,7.793,0],.147,wood);
    }
    t.box(-6.006,5.264,.067,4.312,.983,.237,wall);
    for(const x of [-7.457,-6.693,-5.958,-5.193,-4.423])t.box(x,6.746,.035,.092,2.159,.141,wood);
    t.box(-6.042,6.949,.071,4.172,.067,.106,wood);
    t.box(8.111,4.248,.016,.361,8.578,.661,stonework);
    t.box(7.389,6.204,.05,1.357,3.318,.349,wall);
    for(const x of [-7.942,-4.012,7.097]){
      t.box(x,3.211,.03,.419,4.523,.443,wood);
      t.box(x,1.017,.039,.599,1.539,.611,stonework);
    }
    t.box(-6.014,4.427,0,4.189,.413,.442,wood);
    safetyRail(t,l,-5.951,A,.138,3.881,1.059,iron);
    board(t,l,'MÜRREN',2.991,8.379,.297,.494,{width:4.617});
    if(l<2){
      t.box(3.027,8.882,.484,5.142,.154,.89,zinc);
      for(const k of pair)wallLamp(t,2.988+k*2.827,8.388,.315,.961,l);
      hanging(t,l,'1    MÜRREN',-2.458,3.982,.196,.327,{width:4.316});
    }
  });
}

function structure(b,c,l){
  clerestory(b,l);
  for(const [i,z] of sections.entries())truss(b,l,z,i);
  const length=south-north,z=.5*(south+north);
  for(const x of [west-.243,east+.267]){
    b.box(x,9.039,z,.22,.532,length+1.087,0x52483f);
    b.box(x,9.269,z,.278,.121,length+1.604,grey);
  }
  for(const w of [north-.642]){
    b.box(3.431,9.066,w,17.132,.453,.163,bark);
    b.box(3.436,9.244,w,17.269,.129,.211,grey);
  }
  b.box(4.864,8.461,18.924,7.453,.236,.184,wood);
  for(const x of [1.541,8.374])b.box(x,8.571,18.088,.149,.234,2.469,wood);
  crossing(b,l);
  western(b,c,l);
  mouth(b,c,l);
  // Pendant brackets frame the long view along the mouth, avoiding
  // both door clearances and the contact line.
  for(const [i,z] of [-7.347,-1.108,5.032,11.153,17.117].entries()){
    b.box(7.303,3.318,z,.182,4.267,.212,viridian);
    b.box(7.311,.987,z,.421,.948,.476,ash);
    b.box(7.315,1.622,z,.216,.349,.249,brass);
    b.beam([7.319,4.086,z],[8.618,5.212,z],.157,viridian);
    b.box(7.303,6.669,z,.138,3.373,.163,wood);
    b.box(4.834,4.698,z,5.147,.179,.176,wood);
    b.box(4.712,4.564,z,5.004,.125,.212,viridian);
    b.beam([7.236,3.673,z],[5.783,4.666,z],.144,viridian);
    b.beam([2.523,4.668,z],[2.642,8.119,z],.079,iron);
    if(l<2){
      if(i===2)hanging(b,l,'MÜRREN',3.834,3.935,z,.233,{width:2.975});
      pendant(b,i===4?6.854:5.922,4.562,z,1.091,.344,l);
      pendant(b,9.493,5.141,z+.828,1.074,.361,l);
      pendant(b,3.641,8.068,z,1.363,.547,l);
      if(!l){
        b.box(7.307,2.459,z,.224,.53,.281,indigo);
        for(const k of pair)b.at(7.308,2.464,z+.153*k,k===1?0:PI,1,t=>label(t,'1',0,0,.009,.164,cream));
      }
    }
  }
  for(const z of [7.646]){
    b.box(3.348,6.173,z,.06,3.896,.076,iron);
  }
  clockCase(b,l,...watch);
  if(l<2){
    b.at(7.783,H,-.135,0,1,t=>trash(t,0,0,0,l));
    b.at(7.931,H,14.28,-Q,1,t=>seat(t));
    b.at(7.72,H,8.483,-Q,1,t=>planter(t,l,2.209,115));
    b.at(7.758,H,-3.792,-Q,1,t=>seat(t));
    b.at(7.491,H,2.019,-Q,1,t=>{
      t.box(0,1.851,0,2.029,2.337,.277,wood);
      departures(t,0,1.809,.123,1.199,l);
      for(const k of pair)t.box(k*.775,.597,0,.111,1.042,.122,iron);
      t.at(0,0,0,PI,1,r=>print(r,0,1.811,.139,1.298,0,l));
    });
    b.at(10.169,H,-5.449,-.635,1,t=>postbox(t));
    if(!l)b.at(8.246,H,-6.038,-Q,1,t=>machine(t,l));
  }
}
export function skylight({ctx,frames,add,sites:{village:s}}){
  add('Mürren • skylight',s,structure,(b,c,t)=>needles(b,c,t,...watch),[3,4,14],28,17);
  Object.assign(frames,{
    mural:s.camera([1.364,2.873,18.791],[-.582,3.239,22.402],56.711),
    gallery:s.camera([3.773,2.116,-13.471],[4.155,2.816,10.514],48.045),
    upM:s.camera([5.36,2.181,7.788],[6.493,3.723,21.768],49.577),
    platformM:s.camera([7.925,2.24,15.997],[2.338,3.111,6.896],46.185),
    arcadeM:s.camera([6.1,6.942,30.828],[5.846,3.117,20.368],58.979)
  });
}
