// The last handover of a basket. This is a small timber loading bay
// on the uphill side of a curving service road. The public platform
// remains visible through a bright line between the two roofs.
import {PI,smooth,lerp} from '../core/math.js';
import {inlay,crate,parcel,stair,geraniums} from '../town/street.js';
import {ink,iron,stone,cream,wood,honey,bark,pair,mint,teal,cedar,pine,red,yellow,board,wallLamp,woodWall,counter} from './kit.js';
import {safetyRail,retaining,planter} from './platform.js';
import {door,pitch} from './houses.js';
import {groundAt} from './garden.js';
import {deck,portico} from './portico.js';

const Q=.5*PI,x0=10.154,x1=14.245,z=.29,H=.566;
const clay=0xbbab8a;
function store(b,c,l,s){
  deck(b,l,5.329,-7.818,14.031,4.871,H,{base:-1.732,c:0x938366});
  deck(b,l,3.794,-7.877,5.588,4.769,H-.017,{base:-1.225,c:0x968977});
  // A low roof, deliberately lower than the arrival hall. Keep the
  // foreground clear for the postman at the northwest corner of the belt.
  b.at(12.197,0,z,-Q,1,t=>pitch(t,l,{w:13.714,d:x1-x0,h:5.697,rise:1.57,
    truss:true,eave:.659,colour:clay,slates:0x565855,seed:529}));
  b.box(x1,2.217,z,.421,7.011,13.694,clay,0,0,0,22);
  b.box(14.008,1.912,z,.083,2.234,4.071,ink);
  for(const k of pair){
    b.box(12.158,2.397,z+k*6.681,4.198,6.593,.352,clay,0,0,0,22);
    b.box(12.189,1.842,z+2.137*k,3.983,2.963,.178,ink);
    b.at(12.152,0,z+k*6.855,k===1?0:PI,1,t=>{
      counter(t,l,.018,2.819,.077,2.877,1.538,k===1,wood);
      t.box(.031,1.911,.173,3.173,.114,.476,honey);
      t.box(.048,4.445,.043,4.151,.159,.213,wood);
      if(l<2)t.at(-.068,1.964,.407,0,1,g=>geraniums(g,2.492,554,true));
    });
  }
  b.at(x1,0,z,Q,1,t=>{
    retaining(t,l,0,1.463,.273,13.921,4.781,stone);
    woodWall(t,l,0,5.138,.217,13.706,1.116,cedar,true);
    for(const x of [-4.556,-1.526,1.522,4.595]){
      counter(t,l,x,3.493,.254,2.386,1.66,x===1.522,wood);
      if(l<2)wallLamp(t,x,2.383,.321,.736,l);
    }
    if(l<2)board(t,l,'BERGPOST',.051,4.984,.383,.278,{width:3.811,background:pine});
  });
  b.at(x0,0,z,-Q,1,t=>{
    for(const k of pair){
      t.box(k*4.436,2.481,-.223,4.827,6.477,.512,clay);
      woodWall(t,l,k*4.48,1.978,.092,4.673,3.028,cedar);
      t.box(k*2.081,2.136,.133,.274,3.384,.296,teal);
      t.box(k*6.667,2.81,.139,.264,5.684,.342,wood);
      t.box(k*6.691,1.026,.156,.419,1.184,.479,stone);
      if(l<2)wallLamp(t,k*2.473,2.886,.247,.98,l);
    }
    t.box(0,4.433,-.136,4.229,2.543,.454,clay,0,0,0,22);
    t.box(0,3.339,.142,13.597,.235,.377,bark);
    t.box(0,3.183,.199,4.264,.254,.334,honey);
    t.box(0,5.576,.157,13.729,.278,.334,wood);
    t.box(0,4.469,.107,13.414,1.626,.144,cedar);
    board(t,l,'MÜRREN   POST',0,4.61,.281,.412,{width:5.853,background:pine});
    counter(t,l,4.657,2.147,.164,2.594,1.501,true);
    door(t,l,-4.027,H,.151,1.48,2.399);
    for(const x of [-5.791,5.776])counter(t,l,x,4.64,.219,1.437,1.051,x>0);
    if(l<2){
      t.box(2.636,1.59,.211,.526,.742,.256,teal);
      inlay(t,2.628,1.733,.353,.413,.217,cream);
      for(const k of pair)inlay(t,2.629+.103*k,1.451,.353,.09,.096,k>0?red:mint,1);
      t.box(0,5.037,.42,6.516,.146,.718,iron);
    }
  });
  b.at(7.932,0,z,-Q,1,t=>portico(t,l,13.019,4.533,3.995,[-5.887,-4.112,4.04,5.893],
    {metal:pine,fall:.417,offset:1.716,legs:false}));
  if(l<2)b.box(6.219,3.428,z,.111,.149,11.942,pine);
  for(const d of [-5.998,6.171]){
    b.box(6.233,2.013,z+d,.199,3.217,.201,pine);
    b.box(6.231,.945,z+d,.353,1.089,.316,stone);
  }
  if(l>1)return;
  b.at(9.175,H,5.197,-Q,1,t=>crate(t,.99,.644,1.252));
  b.at(9.359,H,-5.319,-.284,1,t=>crate(t,.997,.735,.907));
  b.at(9.353,1.304,-5.299,.133,1,t=>parcel(t,.738,.378,.522));
  b.at(7.268,H,-4.49,-Q,1,t=>{
    t.box(0,.641,0,2.365,.135,.818,honey);
    for(const k of pair)t.box(k*1.022,.334,0,.206,.637,.614,wood);
    t.at(-.418,.711,0,.142,1,g=>parcel(g,1.078,.514,.665));
    t.at(.576,.713,-.018,-.211,1,g=>parcel(g,.569,.354,.537));
  });
  safetyRail(b,l,6.777,H,-7.622,5.996,.948,teal);
  b.at(11.611,0,-7.354,PI,1,t=>planter(t,l,2.632,482));
  // A small folding step on the near side lets the carrier reach across.
  b.box(6.438,.635,-1.914,1.922,.136,.769,wood);
  b.box(6.44,.692,-1.911,1.938,.076,.791,honey);
  for(const x of [5.586,7.276])b.box(x,.735,-1.921,.053,.014,.793,yellow);
}

// Keep the shutter closed outside the 25-second delivery. Roll each
// lath behind the header (including its pull bar) as the load crosses.
export function shutter(b,c){
  const u=c.travel.phase;
  bridgePlate(b,u);
  const open=smooth(1071.5,1077,u)-smooth(1096.5,1101.38,u);
  const low=.951+open*2.053,high=3.142;
  b.at(x0-.046,0,z,-Q,1,t=>{
    t.box(0,(low+high)*.5,0,3.997,high-low,.154,pine);
    t.box(0,low+.063,.081,3.983,.112,.098,iron);
    for(let y=low+.133;y<3.093;y+=.131)t.box(0,y,.089,3.977,.024,.037,teal);
    for(const k of pair)t.box(1.469*k,low+.054,.148,.353,.082,.051,yellow);
  });
}


// Two hinged halves swing down after the basket stops. At all other
// times their edges form a bright barrier across the little stair.
export function gateAngle(phase){
  const out=smooth(1027,1031,phase)-smooth(1052.5,1056.7,phase);
  const back=smooth(1221,1224,phase)-smooth(1244,1249,phase);
  return Q*(1-out-back);
}
function bridgePlate(b,phase){
  const a=gateAngle(phase);
  for(const k of pair){
    const h=.992,x=8.527,u=1.805;
    b.box(x,.67,z+2.073*k,1.277,.216,.546,wood);
    b.box(x,.78,z+2.073*k,1.295,.041,.549,honey);
    b.cylinder([x-.701,h,z+u*k],[x+.701,h,z+u*k],.078,.078,8,iron);
    b.pose(x,h,z+u*k,k*a,0,0,1,g=>{
      g.box(0,0,-k*.901,1.18,.098,1.8,iron);
      for(let i=0;i<8;i++)g.box(0,.064,-k*(i+.5)*.2236,1.163,.047,.221,
        i%2===0?0x875732:0xac7845);
      for(const j of pair)g.box(j*.551,.071,-k*.913,.058,.054,1.812,yellow);
      g.box(0,-.057,-k*1.683,1.176,.023,.086,yellow);
    });
  }
}

function detour(b,c,l,s){
  // Project above the descending grass. At either end, meet the old
  // track on an oblique taper. A second roof here hid the snow line.
  const g=groundAt(c,s);
  const strip=[[14.127,-14.51,.147],[14.639,-12.714,.183],[16.375,-8.16,.239],
    [16.523,-6.249,.274],[16.588,6.987,.381],[16.372,8.138,.422],
    [14.516,12.864,.488],[14.193,14.616,.517]];
  const lift=(x,z,h)=>[x,h,z];
  for(let i=1;i<strip.length;i++){
    const [x,z,y]=strip[i-1],[u,v,h]=strip[i];
    const w=1.956;
    const a=lift(x-w,z,y),p=lift(x+w,z,y),q=lift(u+w,v,h),d=lift(u-w,v,h);
    b.quad(a,p,q,d,0x8c8577,15);
    for(const [k,j] of [[a,d],[p,q]]){
      b.quad(k,j,[j[0],-4.75,j[2]],[k[0],-4.75,k[2]],stone);
      b.beam(k,j,.211,0xc2af90);
    }
    for(const step of [.424,.968])b.beam(lift(x+w,z,y+step),lift(u+w,v,h+step),.075,iron);
    const n=Math.ceil((v-z)/1.531);
    for(let m=0;m<n;m++){
      const a=m/n,X=lerp(x,u,a)+w,Z=lerp(z,v,a),Y=lerp(y,h,a);
      b.box(X,Y+.417,Z,.103,1.137,.097,iron);
      if(l===0)b.box(X,Y+.517,Z,.124,.158,.121,yellow);
    }
    if(l<2&&v-z>2){
      const n=Math.ceil((v-z)/3.477);
      for(let j=0;j<n;j++)b.box(lerp(x,u,j/n)+w,-1.956,lerp(z,v,j/n),.441,4.315,.507,0x897864);
    }
  }
  b.box(15.342,-.397,.458,.091,1.321,14.721,stone);
  stair(b,g,[8.721,H,-7.827],[8.721,g.height(8.721,-10.729),-10.729],2.151,{lod:l,rail:1});
}
export function parcelDepot({ctx,add,frames,sites:{depot:s}}){
  add('Mürren • sorting room',s,(b,c,l)=>store(b,c,l,s),shutter,[8,2,0],14,9,197);
  add('The back lane',s,(b,c,l)=>detour(b,c,l,s),null,[15,1,1],19,8);
  Object.assign(frames,{
    store:s.camera([2.327,2.526,7.628],[8.637,2.079,.061],47.556),
    receipt:s.camera([5.333,2.241,-4.452],[6.684,2.057,-.607],42.579),
    rollers:s.camera([3.568,2.882,-1.694],[7.456,1.944,.714],42.684),
    dockView:s.ortho([5.079,1.978,-3.151],-147.48,26.442,24.581)
  });
}
