// Street level. Glass blocks, a little enamel clock and two flights
// distinguish the end of the mountain railway from the village houses.
import {PI,lerp,ceil} from '../core/math.js';
import {random,tint} from '../core/geometry.js';
import {seat,pole,flag,postbox,geraniums,label,inlay,parcel,stair} from '../town/street.js';
import {iron,pewter,grey,cream,wood,honey,bark,slate,pair,teal,cedar,pine,board,clockCase,needles,trash,pendant,wallLamp,woodWall,counter,rainPipe} from './kit.js';
import {retaining,planter} from './platform.js';
import {deck} from './portico.js';
import {departures,print,machine,lockers} from './paper.js';
import {door} from './houses.js';
import {groundAt,verge} from './garden.js';
import {upperFloor as A} from './terminus.js';

const Q=PI*.5,W=-4.763,E=11.607,Z=36.767,d=14.611,mid=Z-d*.5;
const clock=[-2.731,8.393,36.989,0,.533,false];
const stonework=0x918371,wall=0xcdbfa4,glass=0x74817c;
const brass=0xdda451;

// A pair of translucent faces for the façade. The individual glass
// bricks catch the last of the sky. Four or five hold a stronger glow.
function bricks(t,l,inside=false){
  const w=8.836,h=2.603;
  t.box(0,0,0,w+.183,h+.226,.161,iron);
  inlay(t,0,0,.087,w+.124,h+.121,pewter);
  if(l>1){
    inlay(t,0,0,.095,w,h,glass,27);
    return;
  }
  const rng=random(88216);
  const n=26,m=8;
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){
    const a=w/n,r=h/m,x=w*((i+.5)/n-.5),y=h*((j+.5)/m-.5);
    const glow=i>5&&i<9&&j<=5&&rng()<.78 || i===14&&j===6 ||
      i>=17&&i<23&&j<5&&rng()<.48 ||j===1&&rng()<.34;
    const colour=glow?(inside?0xe2aa62:0xac916d):glass;
    inlay(t,x,y,.103,a-.023,r-.027,tint(colour,.766+rng()*.488),27);
    if(l)continue;
    inlay(t,x,y-.427*r,.108,a-.037,.026,0x4c5956);
    inlay(t,x-.424*a,y,.109,.019,r-.054,tint(0x91a39c,.98+.269*rng()));
    inlay(t,x-.068*a,y+.381*r,.109,a*.67,.024,tint(pewter,.915+.286*rng()));
    if(glow&&rng()<.28)inlay(t,x-.051,y+.02,.117,.083,.071,0xe9cb94,1);
  }
}
function fascia(b,l){
  const w=E-W,center=(W+E)*.5;
  b.at(center,0,Z,0,1,t=>{
    retaining(t,l,0,9.647,.023,w,8.642,stonework);
    t.box(0,9.716,-.184,w+.226,.129,.817,grey);
    t.box(0,5.453,.073,w+.021,.487,.161,0x766d63);
    t.box(.538,5.477,.231,9.306,.254,.711,ashlar);
    t.at(.543,6.971,.117,0,1,g=>bricks(g,l));
    t.at(.543,6.971,-.603,PI,1,g=>bricks(g,l,true));
    board(t,l,'BERGBAHN   MÜRREN',.551,8.832,.293,.433,
      {width:9.143,height:1.055,background:0x174274,edge:iron});
    // A ventilated chimney weighted against the thin clock at the left.
    t.box(6.156,7.181,.548,1.227,8.377,1.218,0xac9c82,0,0,0,22);
    t.box(6.166,8.383,1.146,.067,5.882,.082,0x847769);
    t.box(6.157,11.496,.537,1.199,.337,1.027,iron);
    t.box(6.152,11.717,.523,1.539,.142,1.539,grey);
    t.box(6.16,11.826,.516,1.384,.095,1.347,slate);
    t.chimney?.(6.16,11.81,.516,true);
    t.box(6.15,4.775,.567,1.429,.445,1.38,stonework);
    for(const i of [6.479,8.672,10.821])t.box(6.159,i,.547,1.247,.037,1.24,0x867c6a);
    if(l>1)return;
    for(const k of [-3.107,.058,3.287]){
      t.at(k,4.905,.62,0,1.058,g=>seat(g));
    }
    t.at(-6.232,4.901,.659,0,.942,g=>seat(g));
    wallLamp(t,-7.53,7.819,.087,.873,l);
    wallLamp(t,5.084,7.19,.13,.843,l);
    t.at(7.501,4.892,.507,0,1,g=>trash(g,0,0,0,l));
    // Narrow iron rack above the front stone fascia.
    t.box(0,9.929,-2.36,14.088,.109,.114,iron);
    for(let i=0;i<=11;i++){
      const x=-6.928+1.247*i;
      t.box(x,9.666,-2.398,.089,.923,.089,iron);
      t.beam([x,9.411,-1.041],[x,9.926,-2.414],.061,iron);
    }
    t.box(-5.947,7.022,.061,2.398,1.449,.203,wood);
    inlay(t,-5.946,7.015,.173,2.217,1.316,0x4a675c);
    label(t,'MÜRREN',-5.95,7.215,.182,.211,cream);
    label(t,'1639 M',-5.96,6.852,.183,.155,cream);
  });
  clockCase(b,l,...clock);
  // Solar collectors, in close-set ranks to either side of the clerestory.
  // Omit the ones over the glazed stair.
  if(l>2)return;
  for(const [x,z,w,d] of [[3.23,33.331,13.716,3.271],[.38,-4.127,8.256,4.916],[8.98,7.556,4.38,20.17]]){
    b.at(x,9.691,z,0,1,t=>{
      const n=ceil(w/1.338),m=ceil(d/1.907);
      for(let j=0;j<m;j++)for(let i=0;i<n;i++){
        const u=w*((i+.5)/n-.5),v=d*((j+.5)/m-.5);
        t.box(u,0,v,w/n-.045,.088,d/m-.053,0x33414b,.311);
        if(l>0)continue;
        t.box(u,-.052,v-.316,.076,.609,.087,iron);
        t.box(u,.091,v-.191,w/n-.008,.021,.024,0x68747a);
        t.box(u+.271,.036,v,.016,.023,d/m-.057,0x586267,.312);
      }
    });
  }
}
const ashlar=0xafa188;


function doors(b,c,l,s){
  const g=groundAt(c,s);
  const entry=29.209;
  b.at(W,A,entry,-Q,1,t=>{
    retaining(t,l,5.721,4.294,.144,3.648,6.372,stonework);
    retaining(t,l,-5.226,3.77,.137,3.748,6.071,stonework);
    t.box(.142,3.292,.038,8.182,.821,.343,wall);
    t.box(.156,3.014,.02,8.13,.324,.372,wood);
    // Opening to the street. Two side panes and a brass door sill.
    for(const k of pair){
      const x=k*2.813;
      t.box(x,.317,.064,1.843,.644,.211,wood);
      t.box(x,2.534,.032,1.855,.075,.125,brass);
      for(const j of [-1,0,1])t.box(x+.843*j,1.703,.045,.117,2.346,.131,teal);
      t.box(x,1.198,.032,1.805,.119,.126,cream);
      t.box(k*1.879,1.535,.036,.147,3.092,.292,wood);
      t.box(k*3.649,1.528,.054,.123,3.098,.232,wood);
      if(l<2){
        t.box(k*2.191,1.168,.137,.046,.859,.259,iron);
        t.box(k*2.184,1.179,.242,.071,.985,.079,brass);
        wallLamp(t,k*3.899,2.581,.226,.881,l);
      }
    }
    t.box(0,.007,.137,4.02,.061,.693,brass);
    t.box(0,.014,-1.093,3.955,.06,1.839,0x394640);
    t.box(0,3.302,1.039,8.674,.263,3.813,wood);
    t.box(0,3.464,1.104,8.872,.098,3.874,zinc);
    t.box(0,3.257,2.959,8.91,.516,.181,bark);
    board(t,l,'MÜRREN',0,3.144,3.051,.351,{width:3.764,height:.733});
    for(const k of pair){
      t.beam([k*4.076,2.436,.094],[k*4.076,3.063,2.692],.116,iron);
      if(l<2)pendant(t,k*1.563,3.124,1.656,.83,.126,l);
    }
    if(l<2){
      t.at(5.596,1.93,.257,0,1.267,r=>departures(r,0,0,0,1.107,l));
      t.at(-5.557,0,.461,0,1,r=>planter(r,l,2.749,283));
      print(t,-4.861,1.929,.172,1.257,0,l);
      print(t,-6.313,1.929,.179,1.244,2,l);
      t.at(5.452,1.791,-.521,PI,1,r=>print(r,0,0,.074,1.293,1,l));
      t.at(-4.866,0,-.694,PI,1,r=>print(r,0,1.933,.103,1.387,0,l));
    }
  });
  // Steps to the high street. The long shallow side strip is for
  // the handcart, and moves with the grade of the station.
  deck(b,l,-5.611,24.797,-4.448,33.848,A+.013,{base:1.691,c:0xab9c85});
  const y=g.height(-7.953,28.072)+.009;
  stair(b,g,[-5.563,A+.012,28.092],[-7.977,y,28.092],6.187,{lod:l,rail:0});
  const x=-7.95,a=31.268,u=g.height(x,32.238);
  const p=[x,u+.051,a],q=[-5.606,A+.018,a];
  for(let i=0;i<=2;i++){
    const z=a+i*1.198;
    b.beam([-7.941,u+.023,z],[-5.533,A+.038,z],.118,0x737568);
    if(i===1)continue;
    b.beam([-7.951,u+.935,z],[-5.57,A+.918,z],.086,iron);
    for(let j=0;j<=3;j++)b.box(lerp(-7.951,-5.593,j/3),lerp(u,A,j/3)+.391,z,.067,1.116,.068,iron);
  }
  b.quad(p,q,[-5.606,A+.018,a+2.4],[x,u+.051,a+2.4],0xac9d87);
  b.quad(p,q,[-5.606,A-.862,a],[x,u-.821,a],stonework);
  b.quad([x,u+.051,a+2.4],[-5.606,A+.018,a+2.4],[-5.606,A-.834,a+2.4],[x,u-.838,a+2.4],stonework);
}

const zinc=0x4a615d;
function inside(b,l){
  // Outside and inside share the concrete wall. A small row of
  // ticket windows doubles as a shelf for the last train's parcels.
  b.at(0,A,23.877,0,1,t=>{
    t.box(-.884,1.732,-.666,6.726,3.514,1.388,wood);
    woodWall(t,l,-.884,1.762,.046,6.719,3.565,cedar,true);
    t.box(-1.336,.469,.347,5.218,.956,.549,dark);
    counter(t,l,-1.384,1.726,.209,4.687,1.413,true,teal);
    t.box(-1.336,.994,.429,5.309,.146,.647,honey);
    door(t,l,1.882,0,.132,.936,2.514,teal);
    board(t,l,'BILLETTE',-1.374,2.748,.225,.242,{background:pine,width:2.897});
    if(l>1)return;
    t.at(-3.179,1.071,.459,.138,1,f=>parcel(f,.771,.378,.475));
    t.at(-2.913,1.476,.463,-.203,1,f=>parcel(f,.461,.296,.338,0xb88145));
    t.box(-.186,1.291,.424,.377,.429,.201,iron);
    inlay(t,-.186,1.343,.531,.292,.145,0x388475);
    for(const k of pair)wallLamp(t,-1.337+k*2.553,2.679,.278,.787,l);
  });
  // Looking across the glass-block wall on the upper landing.
  const z=36.017;
  woodWall(b,l,3.171,5.589,z-.071,15.738,.648,wood);
  if(l<2){
    b.at(-2.488,A,z-.18,PI,1,t=>machine(t,l));
    b.at(-.997,A,z-.294,PI,1,t=>lockers(t,l));
    b.at(1.954,A,z-.919,PI,1,t=>seat(t));
    b.at(7.964,A,z-.893,PI,1,t=>seat(t));
    b.at(9.637,A,z-.604,PI,1,t=>trash(t,.055,0,.023,l));
    b.at(-3.817,A,34.941,-Q-.654,1,t=>planter(t,l,1.244,391));
    b.at(-3.666,A,25.226,1.882,1,t=>planter(t,l,1.574,514));
    b.at(9.589,A,24.228,-.227,1,t=>planter(t,l,1.318,632));
    b.at(.933,8.1,29.367,Q,1,t=>board(t,l,'AUSGANG',0,0,0,.244,{width:2.972,background:pine}));
    for(const k of pair)b.box(.933,8.465,29.367+k*1.16,.055,.827,.077,iron);
    b.at(5.929,8.19,30.62,0,1,t=>{
      board(t,l,'<  BLM  1',0,0,0,.244,{width:3.072});
      for(const k of pair)t.box(k*1.13,.32,0,.057,.867,.061,iron);
    });
    for(const x of [-3.024,.866,4.792,8.932])for(const z of [25.933,32.821]){
      pendant(b,x,8.698,z,.998,.381,l);
    }
  }
}
const dark=0x644637;
function valleyFace(b,l){
  b.at(E,0,mid,Q,1,t=>{
    retaining(t,l,0,9.021,.014,14.376,8.511,0x9c8b70);
    t.box(0,5.075,.124,14.886,.337,.366,wood);
    t.box(0,8.413,.096,14.943,.29,.317,wood);
    for(const x of [-4.793,0,4.787]){
      counter(t,l,x,6.67,.21,4.117,2.158,x===4.787,wood);
      counter(t,l,x,3.454,.233,3.614,1.041,false,wood);
      if(!l)t.at(x,5.507,.449,0,1,r=>geraniums(r,3.022,62+Math.round(x*24),true));
      t.at(x,0,-.688,PI,1,r=>counter(r,l,0,6.973,.061,4.19,1.822,true));
    }
    for(const k of pair){
      rainPipe(t,l,6.851*k,1.211,.26,7.685);
      wallLamp(t,2.402*k,4.211,.141,.872,l);
    }
    b.box(3.316,9.842,36.229,15.584,.117,.131,pewter);
  });
}
export function booking({ctx,frames,sites:{village:s},add}){
  add('Mürren • glass blocks',s,(b,c,l)=>{fascia(b,l);valleyFace(b,l)},(b,c,t)=>needles(b,c,t,...clock),[4,5,31],15,15);
  forecourt({ctx,frames,add},s);
  add('Ticket windows',s,(b,c,l)=>{doors(b,c,l,s);inside(b,l)},null,[2,6,30],16,10);
}


// There are only a few feet between the last bench and the street.
// The forecourt is a single low step above the grass. Its valley side
// has the tall parapet. The box faces the walker coming from the church.
function forecourt({ctx,frames,add},s){
  const level=4.902,fl=11.623,front=42.913;
  const g=groundAt(ctx,s),weather=-.651;
  add('The yellow letter box',s,(b,c,l)=>{
    deck(b,l,-5.092,36.44,12.037,front,level,{base:1.33,c:0xaa9a82});
    const edge=[[-5.068,level,36.351],[-5.069,level,front],
      [-7.963,4.481,front],[-7.963,4.612,36.356]];
    b.quad(...edge,0xa99a86,15);
    for(const [p,q] of [[edge[0],edge[3]],[edge[2],edge[1]]])
      b.quad(p,q,[q[0],3.611,q[2]],[p[0],3.614,p[2]],stonework);
    stair(b,g,[-2.181,level,front],[-2.181,4.319,44.615],6.721,{rail:0,lod:l});
    b.box(6.531,4.996,42.819,10.887,.584,.471,0x98856a);
    b.box(6.561,5.357,42.826,10.98,.128,.571,ashlar);
    b.box(6.539,4.287,42.799,10.909,1.184,.49,stonework);
    b.at(11.858,0,39.742,Q,1,t=>{
      retaining(t,l,0,5.551,.055,6.38,4.249,0x9d8b73);
      t.box(0,5.611,-.032,6.529,.132,.522,ashlar);
      t.box(0,5.711,-.031,6.469,.091,.136,honey);
    });
    b.at(fl,level,42.451,0,1,t=>pole(t,6.533));
    b.at(-4.396,level,37.671,weather,1.047,t=>postbox(t));
    if(l<2){
      b.at(4.386,level,42.221,-3.062,1,t=>planter(t,l,2.853,234));
      b.at(10.981,level,39.939,-Q,1,t=>planter(t,l,2.666,754));
      b.at(-5.188,g.height(-5.188,35.408),35.408,-Q,1,t=>planter(t,l,1.527,159));
      b.at(3.35,4.025,43.083,0,1,t=>geraniums(t,2.284,233,true));
      b.at(7.798,4.012,43.081,0,1,t=>geraniums(t,1.972,642,true));
    }
    verge(b,c,l,s,{seed:2427,trees:[[9.214,47.394,7.526],[16.488,42.489,8.141,1],
      [.461,52.718,5.406],[15.843,47.716,9.229,1],[-10.99,37.585,2.795]],
      flowers:[[2.763,44.661,1.667],[9.437,46.758,1.791],[.381,52.812,1.822],[-11.447,43.871,1.149]],
      shrubs:[[9.826,44.231,1.029,5],[7.31,44.151,.839],[2.494,44.064,.876],[.197,53.871,.97],
        [-11.161,41.032,.864,3],[-10.487,42.383,.733,5]]});
  },(b,c,t)=>b.at(fl,level+6.439,42.451,weather,1,r=>flag(r,t,c.cfg.wind,1.833,3.136)),
    [2,5,42],19,17,352);
  Object.assign(frames,{
    departureM:s.camera([-12.171,6.215,37.631],[-4.227,7.083,31.803],46.152),
    postM:s.camera([-6.585,6.088,39.618],[-4.092,6.101,37.09],44.249),
    villageM:s.camera([-18.163,10.217,54.983],[2.469,7.765,33.251],34.105),
    forecourtM:s.camera([5.724,6.43,41.737],[-4.123,6.537,38.476],48.024)
  });
}
