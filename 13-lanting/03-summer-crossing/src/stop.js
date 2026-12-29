import {random,tau,tint} from './geometry.js';

const cedar=0x754732, cypress=0x996647, dark=0x3a2521, cut=0xb47849;
const tile=0x2c2828, ink=0x2a292a, paper=0xe4cfa9, red=0xba402a;
const iron=0x404543, stone=0x958570, reed=0xd4a458, cream=0xf4dfb0;
const sides=[-1,1];

// Swept corners, courses of shallow channels with raised lips,
// and dark returns below the tile ends.
function eaves(b,rng){
  for(const s of sides){
    const p=(u,v,dy=0)=>[u*(1.545+.035*v),2.543-.371*v-.161*v*(1-v)+.073*v*v*u**6+dy,
      .068+s*v*1.145];
    for(let i=0;i<4;i++){
      const t=i/4,w=(i+1)/4;
      for(let j=0;j<21;j++){
        const f=(k,h,y)=>p((j+k)/10.5-1,h,y);
        const c=tint(tile,.91+.22*rng());
        for(const [u,v,a,d,shade] of [[0,.51,0,0,1],[.51,.8,0,.032,1.19],[.8,1,.032,0,.86]]){
          b.quad(f(u,t,a),f(v,t,d),f(v,w,d+.014),f(u,w,a+.014),tint(c,shade));
          b.quad(f(u,w,a+.014),f(v,w,d+.014),f(v,w,-.027),f(u,w,-.027),dark);
        }
        b.quad(f(0,t,-.051),f(1,t,-.051),f(1,w,-.051),f(0,w,-.051),dark);
      }
      for(const k of sides){
        b.beam(p(k,t,-.037),p(k,w,-.037),.084,ink);
        b.beam(p(k,t,.017),p(k,w,.017),.034,0x988769);
      }
    }
    for(let i=0;i<12;i++){
      const l=i/6-1,r=l+1/6;
      b.beam(p(l,1,-.04),p(r,1,-.04),.072,dark);
      b.beam(p(l,1,.003),p(r,1,.003),.025,0xa68a61);
      b.beam(p(l+.085,0,-.122),p(l+.085,1,-.112),.067,cedar);
      b.box(...p(l+.085,1.006,-.112),.057,.052,.024,cut);
    }
  }
  b.box(0,2.554,.068,3.26,.106,.176,ink);
  b.box(0,2.625,.068,3.27,.045,.144,tile);
  for(const s of sides)b.box(s*1.57,2.623,.068,.091,.138,.179,ink);
}

// The same sketch of the island appears inside the waiting room and
// on its rear wall. A red line links a mountain spring to the mill.
function guide(b){
  b.box(0,0,0,1.136,.586,.081,dark);
  b.box(0,0,.042,1.048,.514,.019,paper);
  for(const s of sides)b.box(0,.278*s,.058,1.178,.047,.094,cypress);
  for(const [x,y,w,h] of [[-.362,.067,.13,.103],[-.297,.055,.084,.071],[.208,.119,.107,.064],[.365,.119,.123,.094]])
    b.tri([x-w,y,.056],[x,y+h,.056],[x+w,y,.056],0x7c8853);
  const path=(pts,z,w,c)=>{
    for(let i=1;i<pts.length;i++)b.beam([...pts[i-1],z],[...pts[i],z],w,c,.004);
  };
  path([[-.41,.129],[-.335,-.126],[-.041,-.162],[.181,-.133],[.387,-.159],[.496,-.107]],.065,.037,0x5b9188);
  path([[-.442,-.082],[-.21,-.082],[-.104,.035],[.144,.035],[.292,-.062],[.406,-.062]],.081,.02,red);
  for(const [x,y] of [[-.41,-.082],[-.211,-.082],[0,.035],[.267,-.046],[.406,-.062]]){
    const r=x===0?.044:.028;
    b.cylinder([x,y,.079],[x,y,.089],r,r,9,x===0?red:ink);
    b.cylinder([x,y,.09],[x,y,.092],r*.51,r*.51,9,cream);
  }
  b.box(0,.175,.059,.201,.036,.01,0x896046);
  for(const x of [-.056,0,.056])b.box(x,.175,.066,.017,.027,.004,paper);
}
function shelter(b,rng){
  b.box(0,.342,.054,2.918,.069,1.494,dark);
  for(let j=0;j<10;j++)b.box(0,.39,-.608+j*.149,2.946,.068,.144,tint(cypress,.79+.29*rng()));
  for(let j=0;j<2;j++){
    const v=1.174-j*.255,h=.149+j*.135;
    b.box(-.226,h*.5,v,1.741,h,.273,cedar);
    b.box(-.226,h,v,1.777,.05,.277,cypress);
    for(const x of [-.996,.538])b.box(x,h+.03,v,.038,.012,.029,ink);
  }
  for(const s of sides){
    const x=1.308*s;
    for(const z of [-.591,.719]){
      b.box(x,1.113,z,.123,2.337,.123,dark);
      b.box(x,.18,z,.168,.387,.171,stone);
      b.box(x,2.051,z,.269,.068,.152,cypress);
      b.beam([x,1.765,z],[x-s*.355,2.073,z],.069,cedar);
    }
    b.box(x,2.141,.065,.118,.143,2.015,cedar);
    b.tri([x,2.204,-.781],[x,2.475,.068],[x,2.204,.918],paper);
    b.box(x,2.288,.068,.148,.415,.095,dark);
    b.box(x,.664,.068,.065,.386,1.317,cedar);
    b.box(x,.881,.068,.113,.076,1.435,cypress);
    for(let j=0;j<9;j++)
      b.box(x,1.468,-.493+j*.134,j%4?.026:.05,1.159,.059,dark);
  }
  for(const z of [-.624,.758])b.box(0,2.162,z,3.031,.122,.129,dark);
  for(let i=0;i<20;i++)
    b.box((i-9.5)*.129,1.276,-.597,.123,1.75,.066,tint(cedar,.84+.27*rng()));
  for(const y of [.499,1.052,1.977])b.box(0,y,-.611,2.734,.072,.114,dark);
  b.at(-.297,1.58,-.525,0,1.12,guide);
  b.at(.215,1.475,-.671,Math.PI,1,guide);
  // Timber bench and a forgotten straw hat.
  for(const x of [-.87,.87]){
    for(const z of [-.387,-.051])b.box(x,.613,z,.082,.394,.086,dark);
    b.box(x,.75,-.217,.135,.083,.532,cedar);
  }
  for(let j=0;j<4;j++)b.box(0,.815,-.414+j*.127,2.222,.056,.119,j%2?cut:cypress);
  for(const y of [.956,1.082])b.box(0,y,-.46,2.219,.116,.043,cypress);
  b.cylinder([-.693,.845,-.193],[-.693,.877,-.193],.218,.205,14,reed);
  b.cylinder([-.693,.877,-.193],[-.693,.976,-.193],.121,.083,13,0xd8b06e);
  b.cylinder([-.693,.886,-.193],[-.693,.916,-.193],.123,.11,13,red);
  // A small cylinder of light and a ribbed base.
  b.box(.828,2.015,.692,.024,.292,.026,iron);
  for(let i=0;i<6;i++){
    const y=1.598+.049*i;
    const r=.104+.051*Math.sin((i+.5)*Math.PI/6);
    b.cylinder([.828,y,.692],[.828,y+.049,.692],r,r,11,i%2?0xffb55f:0xf5a050,2);
  }
  for(const y of [1.589,1.901])b.cylinder([.828,y-.02,.692],[.828,y+.02,.692],.093,.093,10,dark);
  b.light(.828,1.746,.691,2.32,1);
  b.light(-.437,1.831,-.046,1.63,.56);
  eaves(b,rng);
}

function timetable(b){
  b.cylinder([0,-.07,0],[0,.093,0],.226,.186,9,stone);
  b.cylinder([0,.068,0],[0,1.935,0],.036,.034,9,iron);
  b.box(0,1.12,.033,.398,.643,.062,0x324c48);
  b.box(0,1.124,.068,.322,.537,.015,paper);
  for(let i=0;i<8;i++){
    const y=1.342-.061*i;
    b.box(0,y,.08,.269,i===0?.039:.013,.008,i===0?red:0x837366);
  }
  b.box(-.055,1.091,.085,.016,.401,.009,0x837366);
  // Red enamel bus roundel with a cream vehicle silhouette on each face.
  b.cylinder([0,1.889,-.039],[0,1.889,.039],.288,.288,18,iron);
  for(const s of sides)b.at(0,1.889,0,s===1?0:Math.PI,1,()=>{
    b.cylinder([0,0,.038],[0,0,.056],.271,.271,18,cream);
    b.cylinder([0,0,.055],[0,0,.066],.249,.249,18,red);
    b.box(0,0,.073,.238,.268,.013,cream);
    b.box(0,.039,.082,.19,.12,.012,0x3d5052);
    b.box(0,.039,.09,.013,.127,.009,paper);
    for(const u of sides){
      b.box(u*.079,-.145,.082,.046,.044,.013,cream);
      b.box(u*.073,-.077,.082,.037,.032,.012,red);
    }
  });
}

function bicycle(b){
  const steel=0xb5a88e,paint=0x657e76;
  for(const x of [-.483,.483]){
    const p=(a,r)=>[x+r*Math.cos(a),.333+r*Math.sin(a),0];
    b.cylinder([x,.333,-.062],[x,.333,.062],.032,.032,7,steel);
    for(let i=0;i<24;i++){
      const a=i*tau/24,end=(i+1)*tau/24;
      b.beam(p(a,.314),p(end,.314),.039,ink);
      b.beam(p(a,.288),p(end,.288),.013,steel);
      if(!(i%2))b.beam(p(a,0),p(a,.291),.008,steel);
      if(i>1&&i<11)b.beam(p(a,.359),p(end,.359),.021,paint,.061);
    }
  }
  const bar=(a,c,d=.033,h=paint)=>b.beam([...a,.033],[...c,.033],d,h);
  bar([-.483,.333],[-.221,.81]);bar([-.483,.333],[-.085,.321]);
  bar([-.085,.321],[-.221,.81]);bar([-.085,.321],[.394,.717]);
  bar([-.121,.437],[.386,.794]);bar([.483,.333],[.352,.98]);
  bar([.352,.98],[.245,1.035],.029,steel);
  b.box(.245,1.035,.033,.039,.037,.471,steel);
  for(const s of sides)b.box(.222,1.037,.033+s*.232,.11,.042,.05,dark);
  b.box(-.232,.812,.033,.234,.059,.142,cedar);
  b.cylinder([-.085,.321,.046],[-.085,.321,.093],.105,.105,10,iron);
  b.cylinder([-.085,.321,.093],[-.085,.321,.111],.073,.073,10,steel);
  b.beam([-.085,.321,.111],[.019,.26,.143],.024,dark);
  b.box(.019,.26,.162,.046,.028,.114,ink);
  b.beam([-.245,.37,.032],[-.321,.005,.196],.021,iron);
  b.box(.569,.822,0,.253,.192,.275,0xa17346);
  for(let i=0;i<5;i++)b.box(.569,.748+.038*i,0,.273,.012,.286,reed);
  for(let i=0;i<11;i++){
    const a=i*2.4,x=.569+.116*Math.cos(a),z=.12*Math.sin(a);
    const y=1.03+.087*Math.cos(a*7);
    b.beam([.569,.905,0],[x,y,z],.012,0x6c7b44);
    b.box(x,y,z,.067,.052,.061,i%3?0xf0ce7e:0xd77342,0,a,.45);
  }
}

// Positive local X follows the road; the shelter opens toward the west.
export function stop(b){
  b.at(9.95,0,2.88,-Math.PI/2,1,t=>shelter(t,random(9183)));
  b.at(8.994,0,4.672,-1.198,1,timetable);
  b.at(10.02,.36,5.521,-1.628,.94,bicycle);
}
