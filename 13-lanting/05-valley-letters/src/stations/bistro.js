// The cafe has a long horizontal grain, shop windows set back in
// shadow, cream parasols and one cut in the sill for the hiking trail.
import {PI,sin,cos} from '../core/math.js';
import {label,inlay,seat,geraniums,stair,trailPost,pole,flag} from '../town/street.js';
import {groundAt,verge} from './garden.js';
import {ink,iron,grey,pewter,cream,wood,cedar,bark,honey,teal,pine,red,
  pair,board,woodWall,counter,pendant,wallLamp,vent,trash} from './kit.js';
import {print} from './paper.js';
import {safetyRail,retaining,planter,lantern} from './platform.js';
import {deck,post} from './portico.js';
import {door} from './houses.js';
import {littleTable,parasol} from './square.js';
const Q=PI*.5,H=.579;
const linen=0xf6e3bc,sand=0xe8cc98,shale=0x555751,brass=0xb97938;
export function menu(b,lod,head='KAFFEE',sub='KUCHEN'){
  for(const s of pair){
    for(const i of pair)b.beam([s*.411,.011,i*.411],[s*.411,1.237,i*.023],.076,wood);
    b.pose(0,.74,s*.175,.316*s,s<0?PI:0,0,1,t=>{
      t.box(0,0,0,.944,1.01,.089,cedar);
      inlay(t,0,0,.051,.819,.906,0x253832);
      if(lod)return;
      label(t,head,0,.259,.056,.112,cream);
      label(t,sub,0,.026,.056,.101,cream);
      inlay(t,0,.153,.058,.451,.014,cream);
      inlay(t,.019,-.12,.058,.504,.008,linen);
      for(let j=0;j<3;j++)inlay(t,-.028+j*.017,-.217-j*.066,.058,.419-j*.093,.011,linen);
    });
  }
  b.box(0,1.224,0,.964,.076,.104,grey);
}
export function torte(t,lod,scale=1,top=red){
  t.at(0,0,0,0,scale,b=>{
    b.cylinder([0,0,0],[0,.027,0],.266,.268,12,cream);
    b.cylinder([0,.027,0],[0,.147,0],.223,.219,12,0xd1954d);
    b.cylinder([0,.069,0],[0,.101,0],.224,.224,12,linen);
    b.cylinder([0,.146,0],[0,.172,0],.219,.216,12,cream);
    if(!lod)for(let k=0;k<8;k++){
      const x=.162*cos(k*.7854),z=.162*sin(k*.7854);
      b.cylinder([x,.172,z],[x,.223,z],.036,.024,5,top);
    }
  });
}

export function coffeeBar(b,lod){
  b.box(0,.521,0,4.81,.978,.827,wood);
  woodWall(b,lod,0,.533,.42,4.854,.894,honey,true);
  b.box(0,1.03,0,5.062,.132,1.037,bark);
  b.box(0,1.093,0,5.118,.054,1.047,cedar);
  b.box(.671,1.438,.013,3.055,.072,.97,cream);
  for(const s of pair){
    b.box(.663+1.474*s,1.427,.294,.043,.673,.036,grey);
    b.box(.663+1.474*s,1.427,-.295,.043,.648,.038,grey);
  }
  b.box(.667,1.811,0,3.053,.078,.931,wood);
  inlay(b,.67,1.759,.455,2.891,.061,0xffe9bc,2);
  if(lod)return;
  for(let i=0;i<4;i++)for(let j=0;j<2;j++){
    const x=(i-1.5)*.711+.691;
    b.at(x,1.125+j*.346,.03,.237*i,1,t=>torte(t,lod,(i+j)%2?1.087:.91,i%2?red:bark));
    b.box(x,1.165+j*.349,.468,.192,.083,.039,cream);
    inlay(b,x,1.156+j*.349,.493,.122,.014,ink);
  }
  b.box(-1.679,1.381,-.132,.937,.503,.522,red);
  b.box(-1.679,1.603,.061,1.021,.201,.331,red);
  b.box(-1.682,1.184,.124,.975,.118,.307,grey);
  for(const k of pair){
    const x=k*.257-1.68;
    b.cylinder([x,1.537,.155],[x,1.422,.155],.048,.026,6,grey);
    b.cylinder([x,1.241,.159],[x,1.384,.159],.059,.085,8,cream);
    b.cylinder([x,1.731,-.063],[x,1.974,-.063],.113,.169,8,wood);
    b.cylinder([x,1.974,-.063],[x,2.033,-.063],.177,.172,8,iron);
  }
}

function pavilion(b,lod){
  // Local +Z faces the valley. A wide, uninterrupted opening under the
  // fascia shows the counter even at an angle from the nearest table.
  const w=10.426,d=5.318,h=3.358;
  deck(b,lod,-5.314,-2.743,5.314,4.417,.017,{base:null,c:0x9b8b73});
  b.box(0,-.117,4.552,10.659,.152,.424,0xc5b398);
  b.box(0,.074,.078,w,.103,d+.066,0x976841);
  b.box(0,h+.081,.838,w+.713,.292,7.964,wood);
  b.box(0,h+.251,.839,w+.828,.079,8.012,shale);
  for(const k of pair){
    const a=k*w*.5;
    b.box(a,1.706,0,.223,3.414,d+.23,wood);
    b.at(a,0,0,k*Q,1,t=>{
      woodWall(t,lod,0,1.709,.143,d+.143,3.311,wood);
      counter(t,lod,0,1.745,.163,3.925,1.557,true,brass);
      if(lod<2){
        for(const s of pair)wallLamp(t,2.248*s,2.395,.173,.811,lod);
        t.box(0,.946,.247,4.019,.081,.432,honey);
        if(!lod)t.at(0,.967,.49,0,1,r=>geraniums(r,2.864,23+k,true));
      }
    });
    b.box(a,1.636,3.529,.168,3.29,1.946,wood);
    b.at(a,0,3.616,k*Q,1,t=>{
      woodWall(t,lod,0,1.632,.124,2.009,3.316,wood);
      if(k===-1&&!lod)print(t,0,1.536,.182,1.136,1,lod);
    });
    b.box(a*.931,1.643,4.247,.214,3.462,.212,honey);
    b.box(a*.934,.137,4.243,.228,.449,.228,pewter);
    b.box(0,3.213,.821+k*3.948,w+.857,.705,.162,wood);
    b.box(0,3.521,.821+k*3.96,w+.925,.071,.261,grey);
    b.box(.543*k*w,3.307,.816,.108,.462,8.043,wood);
    b.box(.543*k*w,3.519,.818,.184,.061,8.127,iron);
    b.box(1.804*k,1.56,4.247,.164,3.17,.192,honey);
    if(lod<2)pendant(b,3.23*k,3.318,3.711,.894,.077,lod);
  }
  b.box(0,1.663,-2.647,w,3.415,.156,bark);
  woodWall(b,lod,0,1.676,-2.521,w-.184,3.267,cedar,true);
  // Back door, rack and counter, seen from the terrace.
  door(b,lod,3.557,.101,-2.459,1.282,2.434,pine);
  b.at(-.672,.087,-.65,0,1.094,t=>coffeeBar(t,lod));
  if(lod!==3){
    wallLamp(b,2.278,2.372,-2.421,1.011,lod);
    if(lod<2)for(const x of [-3.784,-1.168,.867,3.112])pendant(b,x,3.36,.074,1,.564,lod);
    b.box(-.946,.593,-2.207,5.987,1.092,.746,wood);
    b.box(-.943,1.186,-2.162,6.169,.151,.827,bark);
    for(let i=0;i<3;i++){
      const y=1.474+.415*i;
      b.box(-.937,y,-2.363,5.916,.064,.336,honey);
      if(lod)continue;
      for(let j=0;j<21;j++){
        const x=-3.619+.268*j;
        if((i+j*2)%7===0)continue;
        const colour=[cream,0xf6c079,teal,0xe39b3b][(i+j)%4];
        b.cylinder([x,y+.04,-2.318],[x,y+.248,-2.318],.086,.092,6,colour);
        b.box(x,y+.166,-2.226,.094,.072,.013,linen);
        b.cylinder([x,y+.25,-2.318],[x,y+.289,-2.318],.098,.09,6,bark);
      }
    }
    b.at(3.468,.09,.426,.092,1,t=>littleTable(t,lod,[0,2]));
    b.at(-4.471,.08,1.386,1.474,1,t=>littleTable(t,lod,[1,3]));
  }
  b.box(0,3.028,2.563,w,.734,.166,wood);
  for(const [x,span] of [[-4.971,.581],[-1.863,.198],[1.752,.389],[4.132,2.154]]){
    b.box(x,1.63,2.603,span,3.246,.204,wood);
    b.box(x,1.388,2.716,.132,2.741,.073,cedar);
  }
  b.box(-1.468,.441,2.578,6.181,.741,.237,wood);
  b.box(-1.454,.81,2.624,6.385,.139,.468,honey);
  for(const u of [-2.972,-.066])b.box(u,1.758,2.618,.094,1.892,.124,wood);
  b.box(-1.542,2.33,2.634,6.386,.073,.123,wood);
  b.at(3.027,.074,2.715,-1.14,1,t=>{
    t.box(.623,1.341,0,1.26,.116,.109,honey);
    for(const k of pair){
      t.box(.614+k*.568,1.302,0,.096,2.619,.117,honey);
      t.box(.615,1.308+k*1.239,0,1.282,.146,.124,honey);
    }
    t.box(1.113,1.051,.127,.091,.076,.323,grey);
  });
  wallLamp(b,3.335,2.468,2.756,.831,lod);
  wallLamp(b,-4.929,2.344,2.779,.896,lod);
  label(b,'BISTRO   GRÜTSCHALP',.244,3.194,4.867,.299,cream);
  b.box(-3.141,3.225,4.878,.583,.435,.021,pine);
  for(let i=0;i<3;i++)b.box(-3.138,3.118+i*.101,4.906,.39,.037,.025,cream);
  b.at(0,0,-2.768,PI,1,t=>{
    woodWall(t,lod,0,1.561,.04,w,3.139,wood);
    counter(t,lod,-2.731,1.69,.128,3.014,1.334,false);
    door(t,lod,.671,.006,.118,1.246,2.394,pine);
    if(!lod)print(t,3.333,1.594,.112,1.167,0,lod);
    board(t,lod,'BISTRO',-.226,2.688,.144,.214,{background:pine});
  });
  b.box(-3.844,3.527,-1.262,1.384,.581,.873,grey);
  vent(b,-3.847,3.587,-.808,1.196,.312,lod);
  for(const x of [-4.246,-3.474]){
    b.cylinder([x,3.574,-1.26],[x,4.213,-1.26],.169,.157,8,iron);
    b.cylinder([x,4.201,-1.26],[x,4.327,-1.26],.29,.169,8,pewter);
  }
  if(!lod)for(let j=-5;j<=5;j++)b.box(.937*j,3.32,.821,.042,.085,7.944,0x6a695f);
}
function onTheDeck(b,ctx,lod,g){
  const terrain=groundAt(ctx,g);
  deck(b,lod,7.051,10.507,24.401,28.427,H,{base:null,c:0xa59883});
  b.box(10.613,-.591,19.204,6.782,1.659,17.276,0x766b5a);
  retaining(b,lod,10.476,.243,28.381,6.71,1.717,0x918673);
  for(const x of [14.173,18.341,23.487]){
    for(const z of [11.409,16.226,22.032,27.757])post(b,x,z,.135,-4.471,teal);
    b.box(x,-.048,19.4,.275,.484,17.847,teal);
  }
  for(const z of [11.413,16.223,22.034,27.754])b.box(18.654,-.034,z,11.274,.417,.272,pine);
  b.at(24.21,H,19.226,Q,1,t=>{
    safetyRail(t,lod,0,0,0,17.788,1.037,pine);
    t.box(0,1.087,0,17.838,.083,.142,honey);
    t.box(0,-.192,.229,17.858,.279,.053,cedar);
  });
  safetyRail(b,lod,20.469,H,28.209,7.52,1.061,pine);
  safetyRail(b,lod,10.197,H,28.227,6.063,1.052,pine);
  b.box(20.487,H+1.083,28.208,7.605,.08,.137,honey);
  const h=terrain.height(14.991,33.334);
  stair(b,terrain,[14.993,H,28.331],[14.991,h-.093,33.334],3.34,{lod});
  b.at(10.962,H+.187,20.887,Q,1,t=>pavilion(t,lod));
  b.at(23.934,H,27.682,0,1,t=>pole(t,7.17));
  b.at(16.229,H,27.001,-.281,1,t=>trailPost(t,'GRÜTSCHALP',[[-1,'BAHNHOF',true],[1,'WINTEREGG'],[1,'MÜRREN']],lod));
  if(lod<2){
    b.at(20.712,H,27.411,PI,1,t=>planter(t,lod,2.38,71));
    b.at(23.55,H,18.933,-Q,1,t=>planter(t,lod,2.254,283));
    b.at(23.471,H,13.286,-Q,1,t=>planter(t,lod,2.031,164));
    b.at(23.181,H,16.307,-.329,1,t=>littleTable(t,lod,[0]));
    b.at(10.46,H,14.737,PI,1,t=>planter(t,lod,2.668,325));
    b.at(10.445,H,27.255,0,1,t=>planter(t,lod,2.465,20));
    b.at(16.212,H,16.804,2.405,1,t=>menu(t,lod));
    b.at(18.901,H,11.154,0,1,t=>seat(t));
    b.at(21.132,H,11.215,-Q,1,t=>trash(t,0,0,0,lod));
    b.at(13.08,H,27.164,0,1,t=>lantern(t,lod,3.895,1));
  }
  if(lod>2)return;
  for(const [i,[x,z,r,lean]] of [[20.859,15.372,1.824,.182],[18.744,20.392,1.914,-.283],
    [21.71,23.412,1.697,.211],[18.62,25.225,1.377,-.013]].entries()){
    b.at(x,H,z,lean,1,t=>{
      parasol(t,lod,r,2.811,linen,sand,i===3?.096:1);
      if(lod<2)t.at(.104,0,.693,0,1,f=>littleTable(f,lod,[1,3]));
      if(!lod&&i===0)t.at(.105,.809,.862,0,.517,f=>torte(f,lod));
    });
  }
  if(lod<2)b.at(22.747,H,20.987,-Q,1,t=>littleTable(t,lod,[1,3]));
}
export function bistro({ctx,sites:{loggia:g},add,frames}){
  add('Bistro terrace',g,(b,c,l)=>onTheDeck(b,c,l,g),(b,c,t,d)=>{
    b.at(23.934,7.597,27.682,-.673,1,f=>flag(f,t,c.cfg.wind,1.77,1.99));
  },[15,1,19],16,10,526);
  // Irregular clusters meet only two corners of the station. The
  // short, open sward alongside the departure signal stays untouched.
  add('Spruce verge',g,(b,c,l)=>verge(b,c,l,g,{
    trees:[[-7.71,-2.13,13.42],[-11.87,-4.439,8.781],[-9.54,-10.93,11.2],
      [-6.813,10.671,7.227],[-8.02,13.779,10.641],[-11.007,17.822,6.061],
      [18.514,-27.554,8.315],[14.771,-26.05,6.678],[21.676,-29.016,10.84],
      [.106,-20.015,5.944],[5.413,-28.463,7.112],
      [7.845,33.013,6.971,1],[10.038,34.72,4.658,1],[28.233,16.291,5.376,1],
      [32.991,13.458,6.432],[35.514,14.411,8.997]],
    flowers:[[11.374,32.381,1.299],[18.316,31.552,1.171],[7.689,30.427,1.393],
      [-4.411,25.824,1.131],[-5.66,20.156,1.503],[-5.54,9.054,.912]],
    shrubs:[[21.771,29.29,1.913],[23.899,28.414,1.463],[25.694,24.672,1.894],
      [26.491,22.46,1.566],[26.625,11.354,1.887],[31.931,10.316,1.912],
      [2.416,-14.406,1.069],[1.186,-11.589,1.07],[12.266,29.284,1.561],
      [8.74,29.396,1.459],[9.636,31.37,1.359],[-5.344,23.312,1.477],
      [-5.851,17.733,1.736],[-5.931,16.251,1.596],[-6.126,8.168,1.081],
      [-6.406,3.176,1.329],[-5.894,4.445,1.356],[-5.831,-3.043,1.75]]
  }),null,[9,2,5],46,22);
  Object.assign(frames,{
    bistroGr:g.camera([18.517,2.275,11.864],[9.6,2.999,22.215],49.3),
    coffeeGr:g.camera([12.892,2.322,22.993],[9.6,2.58,21.473],53.71),
    terraceGr:g.camera([23.45,1.847,15.517],[27.72,3.423,25.774],46.387)
  });
}
