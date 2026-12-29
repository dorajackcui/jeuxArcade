// Winteregg | the two trains pass beneath a small meadow. The glassless
// slots between the arcades frame one train from the other platform.
import {PI,smooth} from '../core/math.js';
import {inlay,seat,postbox,trailPost,stair,crate,parcel} from '../town/street.js';
import {iron,pewter,grey,cream,wood,honey,pair,teal,pine,board,clockCase,needles,trash,pendant,wallLamp,
  hanging,sash,counter} from './kit.js';
import {platform,lantern,retaining,safetyRail,planter,platformSign} from './platform.js';
import {deck} from './portico.js';
import {departures,print,machine,lockers} from './paper.js';
import {leanTo,door} from './houses.js';
import {groundAt} from './garden.js';

const W=1928.954,Q=PI*.5,H=.563;
const top=4.373,shade=0x584637,plaster=0xe1d2b3,granite=0x857c6a,peridot=0x38655b;
const watch=[3.117,3.229,-1.184,0,.432];

function platformWells(b,ctx,lod,g){
  const {main,branch,siding}=ctx.way;
  b.matrix(g.inverse,t=>{
    platform(t,lod,main,W-27.79,W+27.609,1,5.425,{fadeIn:3.739,fadeOut:4.623});
    platform(t,lod,branch,siding(W-26.023),siding(W+26.74),-1,5.397,
      {fadeIn:3.89,fadeOut:4.489,gap:s=>1.608+.171*smooth(-11.636,-22.27,s-siding(W))});
  });
  const terrain=groundAt(ctx,g);
  // The eastern platform disappears into the bank. The solid wall
  // is interrupted with a glazed bay and shuttered parcel lockers.
  b.at(6.553,0,-5.321,-Q,1,t=>{
    const w=39.417;
    t.box(0,1.169,-.611,w,5.746,1.284,plaster,0,0,0,22);
    t.box(0,.749,.045,w,.596,.129,0x928575);
    t.box(0,3.883,.282,w,.298,.688,wood);
    for(let j=-2;j<=2;j++){
      const x=j*7.464;
      t.box(x,2.372,.081,.217,3.418,.256,shade);
      t.box(x,1.121,.138,.219,.166,.162,pewter);
    }
    // The yellow lockers and mail barrow sit at the rear by the van.
    if(lod<2){
      for(let i=0;i<3;i++){
        const x=-16.527+i*2.791;
        t.box(x,1.681,.122,2.457,2.269,.117,shade);
        inlay(t,x,1.686,.192,2.242,2.176,i%2?teal:iron);
        counter(t,lod,x,2.223,.186,2.217,.59,false,shade);
        if(!lod){
          for(let j=0;j<6;j++)inlay(t,x,.79+j*.172,.201,2.179,.037,0x636356);
          for(const k of pair)t.box(x+k*.181,1.367,.26,.19,.061,.082,grey);
          board(t,lod,'B '+(i+1),x,3.069,.089,.156,{background:pine});
        }
      }
      t.at(-14.91,H,.866,.05,1,r=>crate(r,1.485,.772,.763));
      t.at(-14.679,H+.829,.866,.099,1,r=>parcel(r,.73,.418,.565));
      t.at(-13.679,H,.961,-.045,1,r=>crate(r,.671,.607,.863));
      t.at(-9.678,H,.629,0,1,r=>lockers(r,lod));
      t.at(-8.184,H,.57,0,1,r=>machine(r,lod));
      for(const x of [-4.486,3.291,10.827,17.373]){
        counter(t,lod,x,2.241,.11,3.963,1.316,x>9,shade);
        if(!lod){
          wallLamp(t,x-2.429,3.291,.164,.799,lod);
          if(x>4)t.at(x,.034,.239,0,1,r=>sash(r,lod,0,2.141,0,2.96,1.273,
            {shutter:null,hot:true,sill:wood,frame:wood}));
        }
      }
      door(t,lod,-1.307,H,.147,1.454,2.458,pine);
      departures(t,6.031,2.222,.177,.944,lod);
      t.at(13.713,H,.313,0,1,r=>postbox(r));
      t.at(10.644,H,.826,0,1,r=>seat(r));
      t.at(-4.653,H,.829,0,1,r=>seat(r));
      if(!lod){
        print(t,15.162,2.349,.099,.824,0);
        print(t,.668,2.189,.101,.972,1);
        print(t,-18.527,2.078,.103,.844,2);
      }
    }
    b.at(4.491,0,23.558,-Q,1,r=>platformSign(r,lod,'WINTEREGG',3.649,.297));
  });

  // The west wall recedes by one stair width at the public entrance.
  b.at(-10.029,0,0,Q,1,t=>{
    retaining(t,lod,-10.199,3.593,0,30.358,5.446,granite);
    retaining(t,lod,16.352,4.433,0,17.02,6.17,granite);
    retaining(t,lod,6.337,.465,-.009,2.818,1.73,granite);
    retaining(t,lod,16.433,5.823,-1.636,16.862,3.001,granite);
    t.box(16.431,4.126,-.883,16.892,.553,1.47,granite);
    if(lod<2){
      t.at(-3.487,H,.447,0,1,r=>seat(r));
      t.at(-10.392,H,.619,0,1,r=>seat(r));
      t.at(12.541,H,.585,0,1,r=>planter(r,lod,1.816,165));
      t.at(18.388,H,.589,0,1,r=>seat(r));
      t.at(-6.457,H,.628,0,1,r=>trash(r,0,0,0,lod));
      t.at(10.283,H,.496,0,1,r=>machine(r,lod));
      t.at(-15.258,H,.498,0,1,r=>lockers(r,lod));
      for(const x of [-12.861,12.617,22.438])board(t,lod,'WINTEREGG',x,2.899,.183,.282,{width:3.42});
      departures(t,2.797,2.257,.164,.96,lod);
      if(!lod){
        print(t,17.223,2.486,.106,1.069,2,lod);
        print(t,18.544,2.486,.106,1.069,0,lod);
        for(const x of [-17.184,-11.331,-4.182,3.318,9.069,15.237,20.976])wallLamp(t,x,3.27,.095,.838,lod);
      }
    }
  });
  for(const [x,z,w,h] of [[-11.271,10.206,30.214,3.494],[-11.269,-16.357,17.127,4.332]]){
    b.box(x,h-2.357,z,1.377,4.566,w,granite);
    b.box(x,h-.053,z,1.556,.168,w,0x98a34e,0,0,0,16);
  }
  const foot=terrain.height(-16.444,-6.382)+.018;
  deck(b,lod,-10.769,-7.817,-9.642,-4.979,H+.013,{base:-.989,c:0x918574});
  stair(b,terrain,[-10.386,H,-6.423],[-16.624,foot,-6.423],2.713,{lod});
  for(const z of [-7.795,-5.037]){
    for(let j=0;j<=4;j++){
      const h=4.147-.181*j;
      b.box(-11.134-j*1.221,h-.241,z,1.254,.681,.331,granite);
      b.box(-11.134-j*1.221,1.167,z,1.253,2*h-2.413,.346,0x80735e);
    }
  }
  // The low mountain staircase leads past the end of the arcade.
  const start=22.447,end=14.08;
  stair(b,{height:()=>H-.361},[5.536,H,start],[5.536,top,end],2.681,{lod});
  b.box(7.175,1.459,17.084,.627,3.518,6.224,granite);
  b.box(7.264,.862,21.154,.774,2.934,2.646,granite);
  b.box(7.157,2.916,15.227,.65,2.283,2.472,granite);
  b.at(4.259,H,17.811,Q,1,t=>{
    const n=14;
    for(let i=0;i<n;i++){
      const h=(top-H)*((i+.5)/n);
      t.box(-(start-end)*.5+(i+.5)/n*(start-end),h*.5-.078,0,(start-end)/n+.007,h+.094,.144,0x908270);
    }
  });
}


function canopy(b,ctx,lod){
  const front=1.727;
  // Upper edge is the lawn. Keep a line of paper-white light on
  // the lip and just two isolated pieces of signage above the cars.
  deck(b,lod,front,-25.386,10.931,14.184,top,{base:null,c:0x99917c});
  b.box(4.36,top-.315,-5.596,5.143,.472,39.608,plaster);
  b.box(1.834,top-.266,-5.602,.275,.567,39.702,0xd8caa8);
  b.box(1.728,top+.042,-5.59,.143,.142,39.77,cream);
  b.box(2.007,top-.498,-5.563,.126,.206,39.621,wood);
  b.box(9.454,1.534,-5.713,3.612,4.953,39.351,0x9d8f79);
  b.at(2.088,0,-5.57,Q,1,t=>safetyRail(t,lod,0,top,0,39.219,1.068,iron,16));
  // An open woodland end beneath the high path.
  for(const z of [-24.926,-18.226,-11.263,-1.201,9.881,13.883]){
    b.box(4.302,3.691,z,4.715,.262,.173,wood);
    b.beam([4.653,3.113,z],[2.561,3.636,z],.105,peridot);
    if(z!==-1.201){
      b.box(4.773,2.062,z,.168,3.433,.235,peridot);
      b.box(4.773,.996,z,.334,1.035,.385,0x908473);
      b.box(4.771,1.603,z,.183,.226,.25,honey);
      b.beam([4.695,3.084,z],[6.29,3.751,z],.156,peridot);
    }
    if(lod<2&&z!==-1.201)pendant(b,3.207,3.581,z,.926,.184,lod);
  }
  for(const z of [-13.757,3.201,11.751]){
    b.at(2.206,0,z,-Q,1,t=>hanging(t,lod,'WINTEREGG',0,3.511,0,.283,{width:3.228}));
  }
  clockCase(b,lod,...watch);
  b.box(watch[0],3.771,watch[2],.103,.464,.141,iron);
  b.at(2.953,0,14.177,0,1,t=>{
    board(t,lod,'WINTEREGG',0,4.683,.092,.227,{width:2.417});
    for(const k of pair)t.box(k*.871,4.358,.074,.074,.572,.095,grey);
  });
  b.at(4.055,0,-25.419,PI,1,t=>board(t,lod,'WINTEREGG',0,4.147,.087,.289,{width:3.627}));
  // West passengers have a shorter, lean-to roof with a break at
  // the stair. The two doors on this side remain in the same daylight.
  b.at(-9.999,0,3.943,Q,1,t=>{
    leanTo(t,lod,15.717,4.176,4.123,.52,0x48695d,wood,4);
    for(const x of [-6.712,.57,6.667]){
      t.box(x,1.86,1.872,.169,3.872,.176,peridot);
      t.box(x,1.018,1.87,.298,.963,.331,granite);
      for(const k of pair)t.beam([x,2.817,1.872],[x+1.135*k,3.594,1.872],.126,teal);
      pendant(t,x+1.08,3.451,2.241,.758,.174,lod);
    }
    t.box(.028,3.638,1.877,15.632,.261,.212,wood);
    hanging(t,lod,'2   GRÜTSCHALP',-2.606,3.176,2.861,.212,{width:3.432,background:pine});
  });
  // Keep the last section open. A second lean-to here covered the
  // nose of the arriving train from the bridge for most of its approach.
  b.at(-10.116,0,-14.392,Q,1,t=>{
    safetyRail(t,lod,0,4.54,-.118,12.88,.931,iron,6);
    t.box(0,5.483,-.117,12.984,.094,.108,wood);
  });
  for(const z of [-19.163,15.425,21.078]){
    b.at(-8.784,H,z,0,1,t=>lantern(t,lod,3.794,1));
  }
  for(const z of [-17.914,19.613]){
    b.at(-8.657,H,z,Q,1,t=>platformSign(t,lod,'WINTEREGG',3.71,.274));
  }
  if(lod>1)return;
  b.at(-9.416,H,-8.431,Q,1,t=>trailPost(t,'WINTEREGG',[[1,'RESTAURANT'],[-1,'GRÜTSCHALP',true]],lod));
  b.at(6.854,H,21.035,-Q,1,t=>{
    board(t,lod,'PANORAMA',0,1.95,0,.211,{background:pine});
    for(const k of pair)t.box(k*.697,1.628,0,.056,.682,.064,iron);
  });
}
export function sidings({ctx,frames,sites:{winter:s},add}){
  add('Winteregg platforms',s,(b,c,l)=>platformWells(b,c,l,s),null,[-2,2,0],32,9);
  add('Rooftop lawn',s,canopy,(b,c,t)=>needles(b,c,t,...watch),[-2,2,-5],26,7);
  Object.assign(frames,{
    face:s.camera([-1.648,2.272,27.916],[-1.742,2.188,6.361],34.68),
    valleyW:s.camera([17.45,5.613,14.739],[26.317,7.646,21.413],44.627),
    carW:s.camera([-7.368,2.322,21.742],[-2.451,1.621,9.991],42.774),
    stairW:s.camera([5.398,2.16,25.441],[5.683,4.779,13.612],45.315),
    parkW:s.camera([-7.209,2.111,-7.131],[-11.934,3.042,-5.805],54.65)
  });
}
