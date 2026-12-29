// Grütschalp. Carve out the middle of the long station roof. From the
// exposed arcade you can follow the yellow satchel all the way to the van.
import {PI,abs,smooth} from '../core/math.js';
import {seat,postbox,trailPost} from '../town/street.js';
import {ink,iron,grey,stone,cream,wood,honey,pair,pine,
  blue,yellow,board,clockCase,needles,trash,pendant,wallLamp,
  hanging,woodWall} from './kit.js';
import {platform,lantern,retaining,safetyRail,planter,platformSign} from './platform.js';
import {portico,deck,post} from './portico.js';
import {departures,print,machine} from './paper.js';

const green=0x365953,eau=0x487065,basalt=0x827965;
const H=.563;
const Q=PI*.5;
const watch=[3.537,3.657,10.369,0,.456];

function stationEdge(b,ctx,lod,g){
  b.matrix(g.inverse,t=>platform(t,lod,ctx.way.main,9.396,48.681,1,5.592,{fadeOut:6.971,
    gap:s=>1.549+.424*smooth(31.632,49.48,s)}));
  // Through deck across the concourse. It skirts the changing height
  // freight lane on the north, reaching the cable car at the east end.
  deck(b,lod,7.034,3.504,18.833,10.565,.557,{base:null});
  deck(b,lod,18.69,9.372,31.984,10.565,.56,{base:null});
  for(const x of [7.36,12.22,17.561]){
    for(const z of [3.839,9.794])post(b,x,z,.238,-4.785,green);
    b.box(x,-.109,7.05,.291,.434,6.984,green);
  }
  for(const z of [3.84,9.799])b.box(12.831,-.025,z,11.685,.406,.246,iron);
  b.box(24.256,-.038,9.881,15.663,.421,.375,green);
  for(const x of [23.12,28.6,31.534])post(b,x,9.986,.261,-6.033,green);
  // Leave a generous view over the hand rail. The machine rises
  // diagonally through the frame instead of disappearing into a chute.
  safetyRail(b,lod,10.413,H,3.68,16.609,1.021,green,9);
  b.box(10.41,H+1.036,3.683,16.682,.086,.181,honey);
  b.at(18.842,.553,-1.064,Q,1,t=>safetyRail(t,lod,0,0,0,9.349,1.101,green));
  b.at(31.754,.553,2.351,Q,1,t=>safetyRail(t,lod,0,0,0,16.014,1.108,green));
  safetyRail(b,lod,28.027,H,10.33,7.54,1.111,green);
  b.box(28.056,H+1.128,10.342,7.621,.082,.166,honey);
  if(lod<2){
    b.at(11.14,H,3.742,0,1,t=>board(t,lod,'POST',0,.716,0,.188,{background:yellow,letters:ink}));
    for(const x of [2.19,18.726,31.668])b.box(x,1.161,3.681,.117,.37,.133,cream);
    b.at(31.118,H,2.431,-Q,1,t=>seat(t));
    b.at(30.914,H,5.118,-Q,1,t=>planter(t,lod,1.815,59));
    b.at(27.572,H,9.739,PI,1,t=>seat(t));
  }
  // A dry stone cutting along the uphill side, stepping down at the
  // end of the platform. The ladder at the southern end is a footpath.
  b.at(-3.962,0,10.035,Q,1,t=>{
    retaining(t,lod,0,3.88,0,33.682,4.799,basalt);
    retaining(t,lod,-18.731,2.816,-.051,3.778,3.995,basalt);
    retaining(t,lod,-22.062,1.677,-.097,2.883,2.617,basalt);
    t.box(0,.31,.02,33.73,.148,.127,stone);
    for(const x of [-12.552,-1.114,10.687]){
      if(!lod){
        for(const k of pair)t.box(x+k*1.481,1.994,.061,.088,1.189,.069,grey);
      }
      board(t,lod,'GRÜTSCHALP',x,2.335,.139,.263,{width:3.244});
    }
    if(lod<2){
      for(const [u,n] of [[-6.587,2],[-8.008,0],[-5.14,1]]){
        t.at(u,0,.098,0,1,r=>print(r,0,1.91,0,1.225,n,lod));
      }
    }
  });
  b.at(4.976,H,33.839,-Q,1,t=>platformSign(t,lod,'GRÜTSCHALP',3.88,.314));
  for(const [x,h,z] of [[4.615,.095,37.15],[4.54,.048,29.944]])b.at(x,H+h,z,0,1,t=>lantern(t,lod,4.071,-1));
  if(lod>1)return;
  b.at(5.231,H+.042,28.293,-Q,1,t=>seat(t));
  b.at(5.228,H+.061,31.132,-Q,1,t=>planter(t,lod,1.64,5682));
  b.at(4.518,H+.121,35.343,0,1,t=>trash(t,0,0,0,lod));
}
function canopies(b,ctx,lod){
  // Railway canopy. Keep both train doors and the baggage pen in view.
  b.at(4.525,0,15.056,-Q,1,t=>portico(t,lod,21.838,5.672,4.872,
    [-9.776,-4.687,1.664,6.011,9.687],{metal:green,offset:-.693,foot:H}));
  b.at(24.217,0,7.005,PI,1,t=>portico(t,lod,11.894,6.191,5.441,
    [-5.154,.916,5.342],{metal:eau,offset:2.543,foot:H}));
  // The middle bay opens over the tramway. A slender lintel
  // continues the roof line without hiding the signalman's side.
  b.at(12.981,0,9.153,0,1,t=>portico(t,lod,11.953,1.942,5.413,
    [-5.446,-.292,5.946],{metal:eau,offset:-.41,foot:H,legs:false,lights:false}));
  for(const x of [7.535,14.274,18.919,23.626,29.367]){
    b.box(x,4.71,9.496,.246,.45,.44,wood);
    if(abs(x-23.626)<.1||abs(x-14.274)<.1)continue;
    b.box(x,2.781,9.496,.216,4.766,.221,green);
    b.box(x,.913,9.496,.392,.768,.391,basalt);
    for(const k of pair)b.beam([x,3.867,9.496],[x+k*.662,4.881,9.496],.156,eau);
  }
  b.box(18.428,4.898,9.494,22.816,.327,.29,wood);
  b.box(18.843,4.646,6.948,.198,.391,4.931,wood);
  // A clock on the nearest pier points both ways.
  clockCase(b,lod,...watch);
  b.box(3.537,4.268,10.369,.126,.587,.138,iron);
  b.box(3.537,4.448,10.369,.433,.101,.235,grey);
  b.at(5.177,0,7.84,-Q,1,t=>hanging(t,lod,'GRÜTSCHALP',0,3.602,0,.31,{width:4.053}));
  b.at(18.872,0,6.946,Q,1,t=>hanging(t,lod,'1   MÜRREN',0,3.976,0,.298,{width:3.759}));
  b.at(5.158,0,19.183,-Q,1,t=>hanging(t,lod,'LAUTERBRUNNEN',0,3.572,0,.227,{width:3.382,background:pine}));
  b.at(26.398,0,4.383,PI,1,t=>hanging(t,lod,'MÜRREN  >',0,3.893,0,.31,{background:blue}));
  if(lod<2){
    // Timber screen with the triptych of destinations, away from
    // the doors so we can still see the bistro as the train moves.
    b.at(5.317,H+.014,19.12,-Q,1,t=>{
      woodWall(t,lod,0,1.507,.084,4.317,2.749,honey,true);
      t.box(0,2.893,0,4.362,.11,.541,wood);
      t.box(0,.241,0,4.396,.163,.336,wood);
      for(const k of pair){
        t.box(2.174*k,1.591,0,.145,3.343,.269,green);
        t.box(2.174*k,.531,0,.198,1.121,.322,grey);
        wallLamp(t,k*1.91,2.375,.165,.74,lod);
      }
      t.at(0,0,.189,0,1,r=>departures(r,.906,1.755,0,.95,lod));
      t.at(-1.051,.027,.626,0,1,r=>seat(r,.817));
      t.at(-1.008,0,.13,0,1,r=>print(r,0,1.87,0,.996,2,lod));
      t.at(0,1.589,-.117,PI,1,r=>board(r,lod,'BISTRO',0,.413,0,.342,{background:pine}));
    });
    b.at(6.999,H+.005,10.136,-Q,1,t=>{
      machine(t,lod);
      t.at(0,1.105,-.329,PI,1,r=>print(r,0,0,0,.684,0,lod));
    });
    b.at(7.53,H+.014,13.898,-Q,1,t=>postbox(t));
    b.at(4.798,H,5.841,-Q,1,t=>planter(t,lod,1.199,208));
    b.at(29.374,H,8.683,-Q,1,t=>trailPost(t,'GRÜTSCHALP',[[-1,'MÜRREN',true],[1,'BISTRO']],lod));
    for(const [x,h,z] of [[23.677,5.234,8.671],[20.87,5.219,6.022]])pendant(b,x,h,z,.951,.291,lod);
  }
}
export function connection({ctx,frames,sites,add}){
  const g=sites.loggia;
  add('Overlook',g,(b,c,lod)=>stationEdge(b,c,lod,g),null,[12,0,15],35,9);
  add('Concourse',g,canopies,(b,c,t)=>needles(b,c,t,...watch),[13,3,14],27,8);
  Object.assign(frames,{
    arcade:g.ortho([10.06,2.145,5.921],36,25.3,60.6),
    parcelGr:g.camera([5.385,2.816,-4.316],[.745,1.735,.484],40.72),
    lampGr:g.camera([3.718,2.084,24.127],[3.306,2.72,9.211],50.73),
    walkGr:g.camera([15.641,2.264,9.221],[2.935,2.14,13.131],42.213),
    machineGr:g.camera([12.89,2.304,3.363],[15.281,.324,.214],51.3)
  });
}
