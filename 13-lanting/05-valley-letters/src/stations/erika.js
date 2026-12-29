// An invented family inn. Keep the upper two storeys nested into the
// hillside and the amber shop windows down at village height. The first
// glimpse from inside the station should be scarlet cloth and wooden rails.
import {PI} from '../core/math.js';
import {label,seat,roadLamp,stair,geraniums,railFence,trailPost,lowWall,hedge,well} from '../town/street.js';
import {iron,stone,cream,wood,honey,bark,pair,teal,cedar,pine,gold,board,wallLamp,woodWall,counter,sash,rainPipe} from './kit.js';
import {safetyRail,retaining,planter} from './platform.js';
import {awning} from './square.js';
import {door,pitch} from './houses.js';
import {groundAt,verge} from './garden.js';
import {deck} from './portico.js';
import {disc} from '../town/dials.js';
const Q=PI*.5,F=4.193,W=7.627,eaves=9.784;
const larch=0x955c35,clay=0xe7cda0,chestnut=0x78472e,scarlet=0xa72c20;
function balcony(b,l,y,span,first){
  const h=.947;
  b.box(0,y-.12,.586,span,.253,1.617,wood);
  b.box(0,y-.031,1.424,span+.16,.167,.173,honey);
  b.box(0,y+h,1.356,span+.08,.086,.158,cedar);
  b.box(0,y+.347,1.359,span-.052,.107,.107,chestnut);
  b.box(0,y+.781,1.327,span-.056,.154,.085,wood);
  if(l===3)return;
  for(const k of pair){
    b.box(k*(span*.5-.116),y+.439,1.322,.213,1.168,.213,bark);
    b.box(k*(span*.5-.116),y+.414,.63,.114,.713,1.378,chestnut);
    b.box(k*(span*.5-.114),y+h,.646,.159,.113,1.446,honey);
    for(const x of [span*(first?.266:.102),span*.328,span*.471]){
      b.beam([k*x,y-.914,.003],[k*x,y-.123,1.252],.172,wood);
      b.box(k*x,y-.228,.687,.201,.232,1.587,chestnut);
    }
  }
  const n=Math.round(span/.308);
  for(let i=1;i<n;i++){
    const x=span*(i/n-.5);
    b.box(x,y+.452,1.388,.164,.856,.08,i%2?chestnut:wood);
    if(l)continue;
    b.box(x,y+.536,1.434,.216,.268,.042,larch);
    b.box(x,y+.534,1.471,.111,.111,.038,i%3?wood:0xe8b976,0,0,.785);
    if(i%2)b.box(x,y-.181,1.414,.067,.198,.18,bark);
  }
  if(!l)for(const [i,x] of [-.369,-.088,.317].entries()){
    if(!first&&i===1)continue;
    b.at(span*x,y+.661,1.585,0,1,t=>geraniums(t,span*(i===1?.187:.218),237+i*91+Math.round(y*57),true));
  }
}

function fascia(t,l){
  const hot=[[1,3,4],[0,2]];
  retaining(t,l,0,.367,.05,2*W+.084,2.942,0x93806b);
  for(const [i,y] of [5.107,8.223].entries()){
    woodWall(t,l,0,y,.133,2*W,3.19,i?chestnut:larch,true,762+i);
    t.box(0,y-1.586,.147,2*W+.19,.182,.358,wood);
    for(let j=0;j<5;j++){
      sash(t,l,(j-2)*3.091,y,.156,1.311,1.797,
        {hot:hot[i].includes(j),shutter:j===2?scarlet:pine,flowers:j%2?379+i*j*351:0});
    }
    balcony(t,l,y-1.523,i?10.258:14.571,i===0);
  }
  woodWall(t,l,0,3.166,.139,15.324,.659,wood,true);
  board(t,l,'PENSION   ERIKA',0,3.159,.321,.329,{width:6.642,height:.683,background:0x693024,edge:0xbb8344});
  // Bakery side and entrance side. Stripes stop short of the porch.
  for(const k of pair){
    counter(t,l,4.531*k,1.505,.106,4.666,1.799,k<0);
    if(l<2){
      t.at(k*4.694,2.835,.039,0,1,g=>awning(g,l,5.345,1.459,scarlet,0xffe6b5));
      wallLamp(t,k*1.448,1.886,.088,.893,l);
      t.at(k*4.821,.696,.387,0,1,g=>geraniums(g,2.7,166+k*15,true));
    }
    t.box(7.34*k,1.693,.112,.241,3.521,.304,wood);
    rainPipe(t,l,7.568*k,.137,.183,eaves-.33);
  }
  door(t,l,.017,0,.115,1.706,2.573,pine);
  if(l>1)return;
  t.at(-6.979,0,0,-Q,1,g=>{
    g.box(2.155,3.638,0,2.016,.089,.129,iron);
    g.box(2.816,3.661,0,.097,.209,.162,gold);
    g.beam([.673,3.053,0],[1.957,3.659,0],.087,iron);
    for(const x of [1.966,2.619])g.box(x,3.417,0,.043,.569,.04,iron);
    for(const k of pair)g.at(2.297,2.776,k*.035,k===1?0:PI,1,r=>{
      disc(r,0,0,0,.573,chestnut,0,18);
      disc(r,0,0,.027,.521,0xffc257,14,18);
      disc(r,0,0,.031,.468,pine,14,18);
      label(r,'E',0,0,.049,.492,cream);
    });
  });
}

function inn(b,c,l,s){
  const g=groundAt(c,s);
  b.box(0,4.762,0,2*W,eaves+.309,2*F,larch);
  b.box(0,.844,0,2*W+.049,5.596,2*F+.014,clay,0,0,0,22);
  b.at(0,0,F,0,1,t=>fascia(t,l));
  for(const k of pair){
    b.at(k*W,0,0,k*Q,1,t=>{
      for(const y of [3.587,6.872,9.736])t.box(0,y,.051,2*F+.27,.248,.224,wood);
      if(l>1)return;
      for(const [i,x] of [-2.791,.014,2.851].entries()){
        const settings={shutter:pine,hot:i===1};
        sash(t,l,x,8.218,.058,1.032,1.412,{...settings,hot:i===0});
        sash(t,l,x,4.978,.057,1.032,1.476,{...settings,flowers:i?873*i:0});
        if(i===1||i*k<0)sash(t,l,x,1.676,.063,1.022,1.562,settings);
      }
    });
    b.at(k*7.458,1.686,F+1.029,0,1,t=>{
      t.box(0,.031,0,.179,3.649,.181,wood);
      t.box(0,-1.379,0,.364,.796,.357,stone);
    });
  }
  b.at(0,0,-F,PI,1,t=>{
    for(const x of [-5.971,-3.014,0,3.021,6.067])sash(t,l,x,8.278,.044,1.125,1.43,{hot:x<0});
  });
  pitch(b,l,{w:W*2,d:F*2,h:eaves,rise:3.073,chimney:true,seed:1463,
    colour:larch,eave:1.099*c.cfg.eaveDepth,slates:0x4d3e3a,truss:false});
  woodWall(b,l,0,10.088,F+.041,W*1.741,.756,cedar,true);
  for(const x of [-1.295,1.307])sash(b,l,x,11.109,F+.054,1.002,1.408,{hot:x>0,shutter:teal});
  deck(b,l,-8.144,F-.21,8.151,6.472,.024,{base:-2.145,c:0x998577});
  if(l>1)return;
  stair(b,g,[0,.023,6.453],[0,g.height(0,8.249),8.249],3.233,{lod:l,rail:3});
  for(const k of pair){
    safetyRail(b,l,4.887*k,.011,6.437,6.544,.947,wood);
    b.at(4.817*k,.057,6.061,0,1,t=>planter(t,l,2.777,573+45*k));
    b.at(7.691*k,.046,5.711,0,1,t=>planter(t,l,.899,272+k*88));
    b.at(2.998*k,.018,4.812,0,.813,t=>seat(t));
  }
}


function hillside(b,c,l,s){
  const g=groundAt(c,s);
  const put=(x,z,a,fn,scale=1)=>b.at(x,g.height(x,z),z,a,scale,fn);
  const map={atlas:g,cfg:c.cfg};
  for(const [x,z] of [[-10.198,13.274],[-9.162,31.514],[-3.333,50.018],
    [-8.622,63.113],[-2.921,80.068],[-8.318,96.037],[-.754,106.015],[5.789,114.714],[18.47,121.453]]){
    put(x,z,0,t=>roadLamp(t,.93));
  }
  put(-11.001,35.729,Q+.122,t=>trailPost(t,'MÜRREN',[[-1,'DORF'],[-1,'KIRCHE'],[1,'BAHN',true]],l));
  put(-8.711,64.829,1.737,t=>trailPost(t,'DORF',[[-1,'STECHELBERG'],[1,'BLM',true]],l),.889);
  put(-3.23,60.314,-Q,t=>seat(t));
  put(-10.669,46.353,Q+.11,t=>well(t,.975));
  if(l>2)return;
  lowWall(b,g,[[-17.812,34.08],[-18.697,39.227],[-19.682,44.999],[-21.821,51.108]],.62,l);
  railFence(b,g,[[-17.84,34.238],[-18.692,39.217],[-19.681,44.874],[-21.827,51.151]],'iron',1.17,l);
  railFence(b,g,[[-9.472,48.205],[-8.974,58.39],[-9.411,61.843]],'larch',.996,l);
  railFence(b,g,[[-2.937,72.441],[-2.851,82.684],[-2.453,94.44],[-1.511,98.361]],'larch',.965,l);
  lowWall(b,g,[[-8.981,68.119],[-9.141,83.62],[-8.673,93.848]],.744,l);
  railFence(b,g,[[-15.241,74.214],[-16.826,87.931],[-19.684,99.879]],'wire',1.073,l);
  if(!l)put(-16.61,46.443,Q-.29,t=>seat(t,.91));
  if(l<2)hedge(b,map,[[-10.247,30.393],[-10.124,32.644]],.58,235,l);
  const trees=[
    [-13.744,8.339,8.674,1],[-16.121,4.635,5.534],[-14.863,36.621,6.688,1],
    [-19.147,38.124,5.678],[-19.831,46.634,12.538],[-20.681,42.523,8.712,1],[-23.096,53.471,5.714,1],
    [-12.751,54.732,5.617,1],[-14.341,59.937,7.639],
    [4.776,58.122,6.133,1],[-10.988,74.841,4.917],[-24.961,69.193,10.031],
    [-.216,70.537,8.581,1],[2.644,96.531,7.137],[-12.822,89.343,9.34],
    [-8.716,104.535,7.341,1],[-14.223,96.911,6.986],[-18.112,105.833,11.043],[-21.947,106.174,8.634],
    [13.192,115.491,7.541,1],[28.329,119.381,6.871]
  ];
  verge(b,c,l,s,{seed:8623,trees,detail:[0,2,6,7,9,12,15],
    flowers:[[-16.748,34.688,1.672],[-10.619,37.955,.715],[-11.036,49.313,1.817],[2.611,58.649,2.067],
      [-10.107,63.971,1.643],[-13.831,68.175,1.911],[-10.413,82.238,1.757],
      [-1.288,93.531,1.872],[-9.661,94.044,2.147],[-8.447,100.431,1.892]],
    shrubs:[[-15.517,35.515,1.322],[-11.891,44.019,.982],[-11.314,52.222,1.161],[-10.739,55.166,.998],
       [3.719,57.612,1.533],[-10.124,70.827,.918],[-10.156,78.111,1.311,5],
       [-1.399,81.532,.86],[-9.672,88.912,1.194,6],[-5.449,104.127,.879],[6.635,113.552,1.171]]});
}
export function erika({ctx,add,frames,sites}){
  const {village:s}=sites;
  const i=sites.inn=s.child(-20.586,5.693,23.33,1.368);
  add('Pension Erika',i,(b,c,l)=>inn(b,c,l,i),null,[0,6,1],15,16);
  add('On the way to the chapel',s,(b,c,l)=>hillside(b,c,l,s),null,[-1,5,60],73,22);
  Object.assign(frames,{
    erika:s.camera([-8.771,6.616,29.228],[-16.731,9.439,24.181],60.666),
    highSt:s.camera([-6.926,6.413,22.332],[-8.374,6.494,42.187],48.216),
    squareM:s.ortho([-6.114,6.986,25.367],26.75,35.77,44.411),
    alley:s.camera([-6.319,5.945,45.315],[-5.478,5.813,70.163],39.041),
    wayM:s.camera([-5.667,4.881,76.484],[-4.034,5.343,99.964],42.172)
  });
}
