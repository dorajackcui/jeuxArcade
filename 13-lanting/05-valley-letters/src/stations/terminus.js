// Mürren BLM | the train stops below street level. One flight catches
// daylight from above and rises to the village. The mountain is visible
// through the east wall between two broad, stone-framed windows.
import {PI,lerp,min} from '../core/math.js';
import {label,inlay,seat,stair,geraniums} from '../town/street.js';
import {ink,iron,pewter,grey,cream,wood,pair,teal,cedar,pine,indigo,yellow,board,clockCase,needles,trash,wallLamp,woodWall,counter} from './kit.js';
import {platform,retaining,safetyRail,planter} from './platform.js';
import {deck} from './portico.js';
import {print} from './paper.js';
import {door} from './houses.js';
import {groundAt} from './garden.js';
import {disc} from '../town/dials.js';

const Q=PI*.5,H=.563,S=4247.615;
export const upperFloor=5.342,stairLow=18.769,stairTop=29.59;
const A=upperFloor;
const wall=0xc7b69c,shale=0x76685d,ash=0x918675;
const target=[-2.104,4.154,22.026,PI,.528,false];

function tracks(b,c,l,s){
  const {main}=c.way;
  b.matrix(s.inverse,t=>{
    platform(t,l,main,S-27.987,S+20.311,1,4.086,{fadeIn:4.415,gap:1.578});
  });
  // The platform is continuous. For the loading van the flat belt passes
  // above the edge by half a metre. A narrow yellow line marks the bay.
  deck(b,l,5.389,-13.994,11.234,19.031,H-.006,{base:-1.267,c:0x998d7b});
  deck(b,l,1.554,20.214,5.521,22.465,H+.007,{base:-2.079,c:0x988c78});
  deck(b,l,8.144,18.554,11.269,22.741,H-.014,{base:-1.545,c:0xa29279});
  deck(b,l,3.034,18.833,8.69,20.269,H+.004,{base:-2.056,c:0x958477});
  deck(b,l,-3.356,20.324,2.096,22.464,H,{base:-1.332,c:0x958575});
  // Widen behind the buffers but leave the red-and-white stop visible.
  for(const k of pair)b.box(k*1.858,.981,20.677,.061,.944,.06,pewter);
  safetyRail(b,l,-.015,H,20.749,3.846,.996,iron,3);
  b.box(-.022,H+1.004,20.747,3.871,.104,.09,cedar);
  b.at(-3.894,0,-1.832,Q,1,t=>{
    retaining(t,l,1.062,4.899,0,47.482,6.326,ash);
    t.box(1.081,4.829,.071,47.505,.619,.231,0xac9b81);
    t.box(1.077,.341,.063,47.474,.398,.133,shale);
    for(const i of [-17.313,-10.278,-3.244,3.795,10.83,17.88,24.772]){
      t.box(i,2.499,.175,.264,5.372,.269,wall);
      t.box(i,4.664,.187,.564,.476,.498,0xa59a80);
      if(i<9&&!l){
        wallLamp(t,i,2.683,.372,.881,l);
        if(i<1)t.box(i,1.085,.378,.357,.134,.349,grey);
      }
    }
    if(l>1)return;
    for(const x of [-13.95,.288,14.476])board(t,l,'MÜRREN',x,2.89,.145,.414,{width:3.86});
    board(t,l,'MÜRREN',21.175,3.529,.128,.389,{width:3.463});
    for(const x of [-6.837,7.346]){
      t.box(x,2.232,.131,5.331,2.174,.224,wood);
      inlay(t,x,2.235,.258,5.146,1.916,0x3c564d);
      for(const s of [-1,0,1])print(t,x+1.5*s,2.239,.274,.997,s+(x<0?2:1),l);
    }
  });
  b.box(-4.573,2.531,.196,.96,5.013,44.637,0x706151);
  b.at(-3.776,0,-34.666,Q,1,t=>{
    retaining(t,l,0,4.038,0,19.754,5.44,0x827764);
    t.box(3.831,4.539,-.437,11.93,1.022,.891,0x94826f);
    t.box(3.831,5.119,-.327,11.96,.122,.998,wall);
    for(const x of [-8.712,-2.599,3.524,9.361])t.box(x,1.836,.081,.311,4.563,.333,ash);
    if(l<2){
      board(t,l,'MÜRREN',4.574,2.99,.137,.357,{width:3.427});
      safetyRail(t,l,3.882,5.144,-.377,11.937,.926,iron);
    }
  });
  b.at(-3.778,0,-49.113,Q,1,t=>{
    retaining(t,l,0,2.819,0,9.34,4.816,0x827764);
    safetyRail(t,l,0,2.927,-.29,9.379,.949,iron);
  });
}

// Behind the buffer stop, a decorative map of the valley made from
// layers of painted board. The one gold thread leads back up to Mürren.
export function panoramaPanel(t,lod){
  const width=5.47;
  t.box(0,0,0,width+.127,2.738,.145,wood);
  inlay(t,0,0,.087,width,2.616,0x6989a2,14);
  if(lod>1)return;
  disc(t,-1.551,.757,.093,.322,0xffcf77,14,16);
  for(const k of [-1,0,1]){
    const x=k*1.48+.027;
    const y=k===1?1.073:k===0?.786:.541;
    t.tri([x-1.176,-.441,.104],[x,y,.104],[x+1.191,-.443,.104],0x4c6271,14);
    t.tri([x-.703,y*.623-.139,.111],[x,y,.111],[x+.715,y*.613-.143,.111],0xf3deba,14);
    t.tri([x,y,.112],[x+.811,y*.592-.183,.112],[x+.226,.01,.112],0xa8becc,14);
  }
  t.quad([-2.733,-1.299,.116],[-2.733,-.227,.116],[-.133,-.526,.116],
    [2.731,-1.296,.116],0x324e43,14);
  t.quad([2.731,-1.299,.122],[-2.733,-1.297,.122],[1.786,.131,.122],
    [2.731,.349,.122],0x5b742f,14);
  const path=[[-2.27,-.339],[-1.417,-.462],[-.433,-.516],[.659,-.491],[1.569,-.134],[2.24,-.077]];
  for(let i=0;i<path.length;i++){
    const [x,y]=path[i];
    if(i)t.beam([...path[i-1],.141],[x,y,.141],.046,yellow,.041,14);
    if(i===0||i===1||i===3||i===5)disc(t,x,y,.176,.091,cream,14,9);
  }
  if(!lod){
    label(t,'MÜRREN',1.891,-.613,.177,.191,cream);
    label(t,'LAUTERBRUNNEN',-1.734,-.617,.175,.116,cream);
    t.box(.198,-.401,.177,.774,.234,.045,yellow,0,0,.045,14);
    for(const x of [-.054,.077,.197,.313,.449])inlay(t,x,-.38,.202,.096,.1,ink);
  }
}

function bufferEnd(b,c,l){
  b.at(-.514,0,22.312,PI,1,t=>{
    t.box(0,4.37,-.241,7.113,9.22,.657,0xcaba9e,0,0,0,22);
    woodWall(t,l,0,2.674,.129,6.687,4.767,0xac713f,true);
    t.box(0,.563,.136,6.728,.796,.263,ash);
    t.box(0,4.843,.222,6.884,.236,.379,wood);
    t.box(0,6.771,.062,7.226,3.362,.231,0xb3a38d);
    if(l<2){
      t.at(0,2.349,.156,0,1,r=>panoramaPanel(r,l));
      board(t,l,'MÜRREN',-.927,4.061,.221,.386,{width:3.629});
      for(const k of pair)wallLamp(t,k*3.061,2.983,.217,.971,l);
      for(let i=-2;i<=2;i++)counter(t,l,i*1.347,6.711,.16,1.247,2.523,i%2===0,wood);
      t.box(0,5.437,.245,7.101,.197,.552,cedar);
    }
    t.box(0,8.21,.146,7.309,.381,.424,wood);
  });
  clockCase(b,l,...target);
  // Upper walls mask the earth under the hall rather than closing the view
  // across the open stair to the street.
  b.box(10.085,2.622,22.421,3.022,5.72,.53,wall);
  b.at(10.063,0,22.083,PI,1,t=>{
    door(t,l,0,H,0,1.827,2.861,teal);
    t.box(0,3.634,.087,2.748,.202,.64,wood);
    board(t,l,'LIFT',0,3.894,.231,.209,{width:1.482});
    if(!l)wallLamp(t,1.228,2.72,.061,.718,l);
  });
}
function battery(b,c,l){
  const every=[-6.982,-.952,5.078,11.108,17.138,21.841];
  // The right wall as seen from outside. Two of the long openings at
  // platform height are deliberately empty all the way to the Eiger.
  b.box(11.488,.067,7.398,.417,2.246,29.92,ash);
  b.box(11.478,6.721,7.47,.334,5.005,29.994,wall,0,0,0,22);
  for(const [i,z] of every.entries()){
    b.box(11.475,4.579,z,.831,9.217,.672,0x9b8b73);
    b.box(11.47,2.856,z,.877,3.673,.397,wood);
    b.box(11.492,4.014,z,1.071,.841,.855,0x8a725a);
    if(i===0)continue;
    const u=.5*(z+every[i-1]),w=z-every[i-1];
    b.box(11.43,1.182,u,.829,.181,w-.183,cedar);
    b.box(11.468,4.185,u,.622,.252,w-.206,wood);
    if(l===3)continue;
    b.at(11.495,0,u,-Q,1,t=>{
      for(const j of pair)t.box(j*w*.158,2.646,0,.077,2.977,.211,teal);
      t.box(0,3.601,0,w-.367,.074,.207,teal);
      t.box(0,1.574,.045,w-.392,.064,.138,cedar);
      t.box(0,1.877,.046,w-.397,.05,.139,cedar);
      if(i===1||i===5){
        t.box(0,2.697,-.119,w-.342,3.083,.373,0xc1a882);
        if(l<2)counter(t,l,0,2.79,.147,w-.756,1.857,i<3,wood);
      }
      if(l>1)return;
      wallLamp(t,w*.5,2.981,.516,1,l);
      if(i===1||i===3)t.at(0,H,1.153,0,1,r=>seat(r));
      if(i===2)t.at(.247,H,.916,0,1,r=>planter(r,l,2.112,780));
      if(i===4)t.at(.141,H,.743,0,1,r=>trash(r,.323,0,0,l));
      t.at(0,0,-.219,PI,1,r=>{
        counter(r,l,0,6.591,.115,w-.834,2.213,i===5,wood);
        if(!l)r.at(.089,5.429,.485,0,1,f=>geraniums(f,2.748,i*73,true));
        if(i===1||i===5)counter(r,l,0,2.698,.383,w-.815,1.919,i===1,wood);
      });
    });
  }
  for(const y of [4.479,8.537])b.box(11.475,y,7.411,.659,.319,30.03,shale);
  b.at(11.656,0,8.176,Q,1,t=>board(t,l,'MÜRREN',.213,4.476,.27,.356,{width:4.03}));
  // The gallery above the windows cuts back at the staircase.
  b.box(9.319,5.218,5.783,4.017,.415,26.312,wood);
  b.box(9.307,5.43,5.812,4.116,.106,26.328,cedar);
  b.box(7.42,5.19,5.773,.234,.586,26.419,wood);
  b.at(7.469,0,5.8,Q,1,t=>{
    safetyRail(t,l,0,5.455,0,26.13,1.001,iron);
    t.box(0,6.477,0,26.151,.103,.136,cedar);
    if(l<2)for(const x of [-11.892,-6.163,-.089,5.964,11.923])
      t.at(x,5.82,-.223,PI,1,f=>geraniums(f,2.079,312+Math.round(x),true));
  });
}


function rising(b,c,l,s){
  const g=groundAt(c,s);
  stair(b,{height:(x,z)=>min(g.height(x,z),H+(A-H)*(z-stairLow)/(stairTop-stairLow)-.667)},
    [5.831,H,stairLow],[5.831,A,stairTop],4.521,{lod:l,pace:.18});
  for(const k of pair){
    const x=5.821+2.361*k;
    b.beam([x,H-.139,stairLow],[x,A-.104,stairTop],.3,ash);
    b.beam([x,H+1.009,stairLow],[x,A+1.014,stairTop],.133,cedar);
    b.box(x,H+.548,stairLow,.152,1.177,.167,wood);
    if(l<2)for(let i=0;i<42;i++){
      const t=i/42;
      b.box(x,lerp(H,A,t)+.435,lerp(stairLow,stairTop,t),.029,1.071,.037,iron);
    }
  }
  deck(b,l,-4.723,22.371,3.442,29.73,A,{base:-.523,c:0x9d8b74});
  deck(b,l,-4.723,29.585,11.423,36.768,A,{base:-.112,c:0xa69780});
  deck(b,l,8.258,22.389,11.431,29.741,A,{base:-.325,c:0x9d8b74});
  b.box(3.315,2.581,25.836,.274,5.067,7.233,wall);
  b.box(8.388,2.581,25.844,.27,5.063,7.23,wall);
  b.at(3.331,A,25.886,-Q,1,t=>safetyRail(t,l,0,.03,0,7.114,1.012,iron));
  b.at(8.363,A,25.886,-Q,1,t=>safetyRail(t,l,0,.03,0,7.114,1.012,iron));
  if(l<2){
    for(const k of pair)for(const i of [1,3,5]){
      const f=i/7;
      b.cylinder([5.837+k*2.366,lerp(H,A,f)+1.038,lerp(stairLow,stairTop,f)],
        [5.837+k*2.366,lerp(H,A,f)+1.174,lerp(stairLow,stairTop,f)],.089,.081,7,0xffd688,2);
    }
    b.at(5.796,3.887,18.924,PI,1,t=>{
      for(const k of pair)t.box(1.288*k,2.339,0,.039,4.618,.046,iron);
      t.box(0,0,0,3.693,.717,.128,iron);
      inlay(t,0,0,.069,3.599,.647,pine,14);
      t.at(0,0,0,PI,1,f=>{
        inlay(f,0,0,.069,3.599,.647,indigo,14);
        if(!l)label(f,'1   GRÜTSCHALP',0,0,.076,.204,cream);
      });
      if(l)return;
      label(t,'DORF',0,0,.078,.351,cream);
      for(let i=0;i<4;i++){
        const x=-1.473+i*.119;
        inlay(t,x,-.179+.087*i,.083,.129,.048,cream,14);
        inlay(t,x+.042,-.13+.087*i,.085,.04,.139,cream,14);
      }
      inlay(t,1.321,0,.082,.362,.276,cream);
      inlay(t,1.321,0,.086,.207,.196,pine);
    });
  }
}

export function terminus({ctx,frames,sites:{village:s},add}){
  add('Arrivals',s,(b,c,l)=>tracks(b,c,l,s),null,[0,1,-14],42,12);
  add('The painted line',s,bufferEnd,(b,c,t)=>needles(b,c,t,...target),[0,4,22],10,12);
  add('Gallery',s,battery,null,[9,3,7],19,12);
  add('Stair to the village',s,(b,c,l)=>rising(b,c,l,s),null,[3,3,24],17,11);
}
