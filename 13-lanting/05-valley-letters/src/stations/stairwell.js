// A half-storey lower than the road. Open the stair just off centre
// so that you can see daylight straight through the ticket office.
import {PI,smooth} from '../core/math.js';
import {stair,seat,roadLamp,geraniums,trailPost} from '../town/street.js';
import {grey,iron,pair,board,wallLamp} from './kit.js';
import {planter,retaining,safetyRail,lantern} from './platform.js';
import {print,departures} from './paper.js';

function townSteps(b,ctx,lod){
  const z=-10.34;
  const road=i=>3.5-.0531*i+.184*smooth(-2,-21,i);
  // Broad paved strip and ramp rising toward the cross street.
  b.box(-1.541,-.242,-7.451,53.277,.477,6.059,0x958976);
  b.box(-.824,-.372,-8.097,53.993,.49,5.246,0x7b6d5e);
  const tile=(x,u,a,c,r,s,col)=>b.quad([x,r,a],[x,r,c],[u,s,c],[u,s,a],col);
  const blocks=[-26,-21,-16,-11,-6,-1,4.41,6.719,10.756,15,20,25.418];
  for(let i=1;i<blocks.length;i++){
    const a=blocks[i-1],c=blocks[i],width=c-a,mid=(a+c)*.5;
    const h=mid>=6.72&&mid<=10.76?3.069:road(mid);
    retaining(b,lod,mid,h-.101,z,width+.01,h+.42,0x867765);
    const u=road(a),v=road(c);
    tile(a,c,z-.288,z-2.379,u-.056,v-.056,0x9d9180);
    tile(a,c,z-2.403,z-2.547,u+.023,v+.023,0xd9cdb4);
    for(const d of pair){
      b.beam([a,u-.084,z-1.173+d*1.193],[c,v-.084,z-1.173+d*1.193],.167,grey,.136);
    }
    if(lod>1)continue;
    if(mid<6.719||mid>10.756){
      safetyRail(b,lod,mid,h+.039,z-.299,width,1.039,iron);
      if(lod<1&&i%2)b.at(mid,h+.779,z-.137,0,1,t=>geraniums(t,3.077,43*i,true));
    }
    if(!lod&&i%2===0&&mid<0)wallLamp(b,mid,2.631,z+.176,.91,lod);
  }
  const level=3.076,landing=8.737;
  const patch={height:()=>-.12};
  stair(b,patch,[.471,0,-8.76],[6.786,level,-8.76],2.417,{lod,rail:3});
  b.box(landing,level*.5-.049,-9.442,4.021,level+.049,3.839,0x887865);
  b.box(landing,level-.056,-9.398,4.128,.132,3.876,0xaf9d85);
  if(lod>1)return;
  safetyRail(b,lod,landing,level,-7.459,4.112,1.054,iron);
  b.at(10.786,level,-8.857,PI*.5,1,t=>safetyRail(t,lod,0,0,0,2.804));
  b.at(7.284,level,-8.233,PI/2,1,q=>trailPost(q,'BAHNHOF',[[1,'MÜRREN',true],[-1,'DORF']]));
  b.at(5.55,3.302,-11.376,.189,1,t=>roadLamp(t,.979));
  b.at(-15.67,4.467,-11.376,-.218,1,t=>roadLamp(t,.939));
  b.at(-1.186,0,-9.947,0,1,t=>planter(t,lod,2.74));
  b.at(-6.368,0,-9.691,.041,1,t=>seat(t,1.192));
  b.at(-18.771,0,-9.882,.029,1,t=>seat(t));
  b.at(10.903,0,-5.209,PI,1,t=>seat(t));
  b.at(19.319,0,-8.733,-PI*.5,1,t=>lantern(t,lod,3.478));
  b.at(-24.211,0,-6.878,PI,1,t=>lantern(t,lod,3.814));
  if(lod)return;
  departures(b,-5.46,1.936,-10.215,1.128);
  for(let i=0;i<3;i++)print(b,-12.05+1.329*i,1.643,-10.222,1.103,i+1);
  board(b,0,'GRÜTSCHALP',-.982,2.254,-10.123,.177);
  b.box(-.437,.017,-6.686,2.377,.073,.197,0xd8cdb9);
  for(let i=0;i<16;i++){
    const x=-24.369+i*3.156;
    b.box(x,.0005,-7.528,.021,.005,5.516,0x6d6158);
  }
}
export function stepsToTown({sites:{office},add,frames}){
  add('The back stair',office,townSteps,null,[0,1,-8],28,8);
  Object.assign(frames,{
    fromStreet:office.camera([13.96,6.317,-17.733],[5.63,3.683,-6.669],46),
    upstairs:office.camera([7.673,4.673,-9.477],[.007,1.688,-7.615],56.3),
    platformBack:office.camera([-3.777,1.675,-8.087],[5.331,2.667,-8.616],48.197),
    ticketLine:office.camera([1.181,1.687,-4.391],[-1.713,1.674,1.36],53),
    dawn:office.camera([-.536,1.83,3.027],[1.144,1.785,-8.015],54)
  });
}
