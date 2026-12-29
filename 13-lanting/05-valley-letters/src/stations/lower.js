// The street rises behind the valley ticket office. A sloping glazed
// stair borrows the diagonal of the retired funicular and the colours
// of the little printed tickets. Inside, leave an uninterrupted view of
// the loading edge, high timber rafters and the yellow car.
import {PI,lerp} from '../core/math.js';
import {stair,postbox,trailPost,seat,roadLamp} from '../town/street.js';
import {disc} from '../town/dials.js';
import {iron,pewter,grey,stone,wood,honey,bark,slate,pair,teal,cedar,pine,
  blue,board,clockCase,needles,trash,pendant,wallLamp,
  hanging,woodWall,counter,vent,rainPipe} from './kit.js';
import {safetyRail,planter} from './platform.js';
import {departures,print,machine} from './paper.js';
import {pitch,door,leanTo} from './houses.js';

const clary=0x526b65,smoke=0x41514c,umber=0x754932;
const bottom=-4.977,stairX=10.137;
const clock=[7.388,1.991,-18.608,PI,.821,false];

function turbine(b,ctx,lod){
  const x=-5.475,z=-11.887,w=15.31,d=10.372;
  // Retaining block with one unglazed slit. Through the slit the old
  // red wheel sweeps in and out of the wall light.
  b.box(x,-2.456,z,w,5.137,d,0x786d59);
  b.box(x,.083,z,w+.151,.323,d+.155,0x8d8675);
  b.box(x+.114,.673,-16.84,w,.934,.393,0x968375);
  b.box(x+.114,.855,-6.754,w,1.443,.315,0x817763);
  for(const k of pair){
    const u=k<0?-13.125:2.34;
    b.box(u,3.447,z,.436,6.439,d,wood);
    b.box(u,6.522,z,.464,1.969,d,smoke);
    b.box(u,.451,z,.577,.971,d,stone);
    b.box(u,7.638,z,.562,.261,d,bark);
    b.at(u+k*.245,0,z,k*PI*.5,1,t=>{
      if(lod<3)counter(t,lod,0,4.636,.037,8.839,1.755,false,wood);
      if(lod<2)for(const v of pair)vent(t,2.738*v,1.853,0,2.477,.68,lod);
    });
  }
  for(const k of pair){
    const front=k===1? -6.767:-16.814;
    b.at(-5.385,0,front,k>0?0:PI,1,t=>{
      if(k<0)t.box(0,6.688,0,15.594,2.072,.377,wood);
      else t.box(0,7.613,0,15.594,.252,.208,wood);
      if(k<0){
        t.box(0,2.932,0,15.589,4.119,.301,clary);
        t.box(0,5.29,0,15.864,.766,.456,wood);
        if(lod<2){
          woodWall(t,lod,0,5.399,.301,15.589,.901,umber);
          counter(t,lod,-.018,3.793,.173,14.03,1.747,false,iron);
          for(const i of [-6,-3,0,3,6])vent(t,i,1.918,.163,2.182,1.143,lod,grey);
          board(t,lod,'BERGBAHN',0,6.438,.246,.552,{background:pine});
        }
      }else{
        for(const u of [-7.598,-5.957,4.777]){
          t.box(u,3.659,-.083,.33,6.277,.362,iron);
          if(lod<2)t.box(u,3.61,.086,.079,6.083,.123,zincish);
        }
        if(lod<2)t.box(-3.009,4.79,.011,9.254,.244,.318,iron);
        if(lod<1)hanging(t,lod,'WERK',-1.672,2.213,.211,.217);
      }
    });
  }
  b.at(x,0,z,0,1,t=>{
    pitch(t,lod,{w:15.695,d:10.217,h:7.734,rise:2.007,slates:0x514a43,colour:0x6f4833,eave:.579,truss:false});
  });
  if(lod>1)return;
  for(const u of [-12.197,-7.992,-3.132])pendant(b,u,5.189,-7.62,1.095,.268,lod);
  for(const k of pair)rainPipe(b,lod,x+k*7.414,.081,-17.172,7.642);
}
const zincish=0x797e76;

function shaft(b,ctx,lod){
  const x=9.935;
  // Open-ended hoist hall. Set the fascia just outside the rotating
  // tackle; the movement of the car remains visible underneath.
  b.at(x,0,0,0,1,t=>{
    pitch(t,lod,{w:12.942,d:13.467,h:4.077,rise:2.51,eave:.634,colour:0x835439,slates:0x514339,seed:1472});
  });
  b.box(16.165,-2.524,.157,.465,5.727,13.703,0x797162);
  b.box(16.247,.304,0,.431,.776,13.433,wood);
  b.box(16.252,3.818,0,.344,.587,13.511,bark);
  b.box(16.192,-.141,0,.617,.342,13.651,pewter);
  for(const k of pair){
    const z=k*6.535;
    b.box(x,3.616,z,12.953,.944,.382,wood);
    b.box(x,3.945,z,13.741,.153,.493,honey);
    b.box(3.596,3.959,z*.528,.47,.331,7.025,honey);
    b.box(16.113,3.979,z*.528,.47,.331,7.398,wood);
    b.box(x,3.145,z,13.273,.147,.366,bark);
    b.box(16.137,2.005,z,.391,4.269,.412,smoke);
    b.box(3.716,2.003,z,.284,4.325,.376,smoke);
    b.box(x,-1.259,z,12.733,1.363,.504,stone);
    for(const i of [3.819,7.183,12.943,16.133]){
      b.box(i,-3.195,z,.593,5.156,.721,stone);
    }
    if(k>0){
      b.box(x,-3.971,z,13.039,4.813,.692,0x80705c);
      b.box(x,.491,z,12.998,1.069,.593,0x97724f);
      b.at(x,0,z+.211,0,1,t=>{
        board(t,lod,'LAUTERBRUNNEN',0,3.577,.135,.337,{background:pine});
        if(lod<2)counter(t,lod,.062,2.036,.1,12.169,2.216,false,wood);
      });
      if(lod<2)b.at(x,0,z-.321,PI,1,t=>{
        counter(t,lod,.12,2.067,.011,11.651,1.946,false,smoke);
        t.at(1.69,0,.66,0,1,u=>seat(u,1.172));
        t.at(-1.431,0,.66,0,1,u=>seat(u,1.172));
        trash(t,3.463,.009,.655,lod);
      });
    }else{
      for(const i of [5.819,14.037]){
        const w=i>8?4.23:4.312;
        b.box(i,1.453,z,w,3.248,.317,clary);
        if(lod<2)b.at(i,0,z,0,1,t=>{
          woodWall(t,lod,0,1.604,.222,w,3.285,umber);
          if(i<8){
            departures(t,-.682,1.711,.298,.907,lod);
            print(t,1.024,1.732,.297,1.261,1,lod);
          }else{
            door(t,lod,0,.016,.226,1.281,2.513,teal);
            wallLamp(t,1.149,2.287,.313,.874,lod);
          }
        });
      }
      b.at(x,0,z+.247,0,1,t=>board(t,lod,'AUSGANG',0,2.858,.071,.209));
    }
    if(lod>=2)continue;
    for(let i=0;i<5;i++){
      const a=(i-2)*2.586;
      b.box(16.231,1.978,a,.273,3.946,.256,wood);
      b.box(16.231,3.629,a,.317,.187,.436,honey);
      if(k>0){
        b.beam([x,6.459,a],[16.433,3.918,a],.185,wood);
        b.beam([x,6.459,a],[3.519,3.918,a],.185,wood);
        b.box(x,4.207,a,12.333,.188,.188,wood);
        if(!lod)pendant(b,x,4.012,a,1,.421,lod);
      }
    }
    if(k>0)b.box(16.268,1.522,0,.139,.089,12.896,wood);
  }
}


function glazedStair(b,ctx,lod){
  const x=stairX;
  const slope=5.057/9.114;
  const base=-15.732,reach=-6.606;
  const edge=z=>bottom+(z-base)*slope;
  stair(b,{height:()=>-5.786},[x,bottom,base],[x,-.039,reach],3.577,
    {lod,rail:3,open:false,pace:.166});
  // The plant room is on the left, the glazed run on the outside.
  b.box(5.321,-3.807,-11.538,5.728,2.474,9.915,0x877765);
  b.box(5.321,-1.412,-11.669,5.762,2.359,10.218,whitePlaster);
  b.box(5.39,-.251,-11.669,6.412,.371,10.217,0x775543);
  b.box(5.39,-.031,-11.669,6.573,.152,10.529,0x4b4c48);
  b.box(5.422,.182,-16.735,6.562,.329,.216,grey);
  for(const k of pair){
    const a=x+k*1.913;
    const d=9.183;
    const roof=z=>edge(z)+3.152;
    b.box(a,-3.53,(base+reach)*.5,.237,3.195,d+.063,0x817463);
    b.beam([a,edge(base)+1.1,base],[a,edge(reach)+1.1,reach],.284,smoke,.295);
    b.beam([a,roof(base),base],[a,roof(reach),reach],.311,clary,.348);
    for(let j=0;j<=8;j++){
      const z=lerp(base,reach,j/8);
      const h=edge(z);
      b.box(a,.5*(bottom+roof(z)),z,.191,roof(z)-bottom+.06,.137,wood);
      if(j===8)break;
      const v=lerp(base,reach,(j+1)/8);
      const u=edge(v);
      b.quad([a,bottom,z],[a,bottom,v],[a,u+.979,v],[a,h+.989,z],whitePlaster,22);
      if(lod>1)continue;
      b.box(a,h+2.308,z,.219,1.968,.135,teal);
      // Staggered circular holes in the guard wall change from
      // honey to poppy, echoing the old funicular's spotted flank.
      const colour=[0xf1a737,0xbc5237,0xf1c340,0xcd613d][j%4];
      for(const face of pair)b.at(a+.097*face,h+.488,(v+z)*.5,face*PI*.5,1,t=>{
        disc(t,0,0,0,.383,colour,14,13);
        if(!(j%3))disc(t,0,0,.014,.149,0x452923,0,11);
      });
      if(k===1){
        b.box(a+.231,h+1.442,z,.247,2.697,.228,clary);
        b.beam([a+.241,h+2.116,z],[a+.241,u+2.116,v],.096,clary);
      }
    }
    if(k>0){
      b.box(14.136,-2.936,-7.271,4.21,4.123,1.313,0x978264);
      b.box(14.18,-.771,-7.266,4.362,.211,1.707,0x575251);
    }
  }
  const angle=Math.atan(slope);
  b.box(x,.694,(base+reach)*.5,4.547,.241,10.918,wood,-angle);
  b.box(x,.879,(base+reach)*.5,4.666,.171,11.073,slate,-angle);
  // A clear covered landing at both ends of the stair.
  b.box(x,bottom-.267,-17.321,6.835,.519,3.924,0x958978);
  b.box(x,bottom+3.34,-17.309,5.291,.327,3.565,bark);
  b.box(x,bottom+3.513,-17.337,5.338,.113,3.722,slate);
  for(const k of pair){
    b.box(x+1.922*k,bottom+1.613,-18.47,.442,3.498,.389,wood);
    b.box(x+1.923*k,bottom+.559,-18.47,.591,1.239,.502,stone);
  }
  if(lod>1)return;
  for(let i=-3;i<=3;i++){
    b.box(x+i*.702,.981,(base+reach)*.5,.054,.061,11.153,grey,-angle);
    const z=lerp(base,reach,(i+3)/6);
    b.box(x,edge(z)+3.069,z,4.536,.158,.154,umber);
    if(i%2===0)pendant(b,x,edge(z)+2.961,z,.91,.241,lod);
  }
  if(!lod)b.at(5.418,.041,-14.502,0,1,t=>{
    t.box(0,.313,0,2.212,.615,2.736,pewter);
    for(const k of pair)t.cylinder([0,.586,.598*k],[0,.711,k*.598],.487,.473,8,iron);
  });
}
const whitePlaster=0xd8c7a6;
function entrance(b,ctx,lod){
  const y=bottom;
  b.box(10.392,y-.341,-19.246,19.753,.68,6.733,0x9e907b);
  b.box(14.911,y-.589,-12.386,7.061,1.172,12.751,0x9b8e79);
  b.box(13.976,y-1.08,-13.073,9.004,1.842,13.13,0x8f8271);
  b.at(0,y,-18.27,PI,1,t=>{
    // Thin limestone base, square dark windows and a smoke-blue lintel.
    t.box(-4.794,1.773,-1.153,6.097,3.57,2.467,0xd9c4a7);
    t.box(-4.811,3.513,-.448,6.38,.254,1.363,bark);
    t.box(-4.808,.369,.038,6.199,.74,.133,0x82715e);
    t.box(-10.047,3.219,.027,4.319,.644,.374,cedar);
    t.box(-7.511,4.497,.021,2.861,1.791,.423,wood);
    t.box(-7.511,6.217,.017,2.48,1.981,.455,clary);
    t.box(-7.521,7.137,.025,2.921,.236,.914,iron);
    t.box(-7.521,7.248,.025,2.64,.071,1.12,grey);
    t.box(-7.517,3.415,-.656,2.253,6.919,1.528,clary);
    t.box(-7.521,6.148,-.767,2.433,2.019,1.627,clary);
    board(t,lod,'LUFTSEILBAHN',-10.147,3.264,.285,.204,{width:3.617});
    board(t,lod,'MÜRREN',-4.127,3.096,.238,.39,{width:3.868,background:blue});
    if(lod>1)return;
    counter(t,lod,-4.135,1.763,.104,3.743,1.56,true,wood);
    t.box(-4.148,.95,.22,4.001,.132,.655,wood);
    t.at(-6.884,0,.601,0,1,q=>machine(q,lod));
    t.at(-1.297,0,.494,.116,1,postbox);
    wallLamp(t,-12.091,2.396,.357,.932,lod);
    wallLamp(t,-8.309,2.396,.357,.932,lod);
    t.at(-10.129,0,.1,0,1,q=>leanTo(q,lod,5.227,1.743,3.934,.353,grey,iron,2));
    if(lod<1)for(let i=0;i<3;i++){
      t.box(-7.478,4.04+i*.241,.291,1.606,.097,.134,honey);
    }
  });
  clockCase(b,lod,...clock);
  b.box(4.142,y-2.156,-22.504,7.12,4.184,.41,0x876f5c);
  const z=-22.539;
  stair(b,{height:()=>y-2.11},[9.93,y-1.114,-25.136],[9.93,y,z],5.755,{lod,rail:2});
  stair(b,{height:()=>y-1.955},[16.493,y-.733,-24.80],[16.493,y,z],6.106,{lod,rail:0});
  if(lod>1)return;
  b.at(8.665,y+.019,-16.648,PI/2,1,t=>departures(t,0,1.878,.072,.693,lod));
  b.at(12.157,y+.023,-16.687,-PI/2,1,t=>print(t,0,1.851,.071,1.088,1,lod));
  b.at(5.711,y,-22.232,0,1,t=>planter(t,lod,1.84));
  b.at(13.192,y,-22.031,0,1,t=>planter(t,lod,1.499));
  b.at(12.941,y,-20.612,PI,1,t=>trailPost(t,'BERGBAHN',[[-1,'GRÜTSCHALP',true],[1,'DORF']]));
  b.at(1.177,y,-22.214,-.134,1,t=>safetyRail(t,lod,1.642,0,0,3.321));
  b.at(15.226,y,-18.148,-PI*.74,1,t=>seat(t));
  b.at(14.127,y,-18.013,PI,1,t=>planter(t,lod,1.453));
  b.at(2.616,y,-21.885,0,1,t=>roadLamp(t,.949));
  b.at(17.246,y,-16.315,0,1,t=>roadLamp(t,.929));
}


export function lowerStation({sites:{lower:s},add,frames}){
  add('Engine room',s,turbine,null,[-6,4,-9],14,11);
  add('Valley stair',s,(b,c,l)=>{
    shaft(b,c,l);glazedStair(b,c,l);entrance(b,c,l);
  },(b,c,t,d)=>{if(d<95)needles(b,c,t,...clock)},[8,0,-8],22,14);
  Object.assign(frames,{
    funicular:s.camera([23.24,-1.826,-20.598],[9.514,-1.813,-13.098],46.113),
    funicle:s.camera([17.462,-1.277,-16.753],[10.777,-1.083,-10.453],51.14),
    carrierSteps:s.camera([11.366,-3.194,-17.764],[9.416,.14,-8.266],56.142),
    clockhouse:s.camera([13.484,-4.223,-30.423],[7.136,-.961,-16.78],44.31),
    summit:s.camera([12.366,1.542,1.614],[.325,1.973,-.415],44.091),
    daybreak:s.camera([4.361,1.694,5.514],[1.371,1.369,-.271],51.72),
    ropes:s.camera([13.102,12.546,20.673],[2.212,4.526,.158],43.941),
    passage:s.ortho([5.843,2.135,-9.63],135,28,35.118),
    downhillOffice:s.camera([22.66,-1.224,-28.19],[9.3,.14,-12.72],42.65)
  });
}
