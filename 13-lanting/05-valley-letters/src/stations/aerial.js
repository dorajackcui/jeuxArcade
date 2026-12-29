import * as T from 'three';
import {PI,tau,sin,cos,smooth,hypot} from '../core/math.js';
import {tint} from '../core/geometry.js';
import {RETURN} from '../rail/rope.js';
import {at} from '../rail/motion.js';
import {ink,iron,pewter,grey,cream,wood,honey,bark,slate,pair,cedar,pine,
  blue,tomato,gold,board,wallLamp} from './kit.js';
import {safetyRail} from './platform.js';

const dull=0x434944,zinc=0x687574,old=0x536862;
const foot=2.427;
const redLead=0x9c3b26;
export function bullwheel(s,line,upper){
  const a=(upper?line.length+RETURN:-RETURN);
  const f=line.frame(a);
  const pt=(...v)=>new T.Vector3(...s.inside(...f.at(...v)));
  const R=pt(0,.153),L=pt(-11.267,.708);
  const centre=L.clone().lerp(R,.5);
  const radius=centre.distanceTo(R);
  const u=R.clone().sub(centre).normalize();
  const v=new T.Vector3().fromArray(s.inside(...line.locate(a+1))).sub(pt()).normalize();
  const w=v.clone().cross(u).normalize();
  v.crossVectors(u,w);
  const m=new T.Matrix4().makeBasis(u,w,v).setPosition(centre);
  return {m,radius,ends:[L.toArray(),R.toArray()],shoe:pair.map(k=>pt(.768*k).toArray())};
}

function pulley(b,wheel,lod){
  const {radius:r}=wheel;
  const at=(a,r,y=0)=>[r*cos(a),y,r*sin(a)];
  const n=lod?24:48;
  b.cylinder([0,-.455,0],[0,.455,0],.889,.889,lod?8:16,dull);
  b.cylinder([0,-.34,0],[0,.342,0],1.062,1.062,lod?8:16,redLead);
  for(let i=0;i<n;i++){
    const a=tau*i/n,c=tau*(i+1)/n;
    b.quad(at(a,r,-.22),at(c,r,-.22),at(c,r,.22),at(a,r,.22),ink);
    b.quad(at(a,r-.324,-.22),at(c,r-.324,-.22),at(c,r-.324,.22),at(a,r-.324,.22),redLead);
    for(const k of pair){
      b.quad(at(a,r-.326,k*.22),at(c,r-.326,k*.22),at(c,r+.071,k*.22),at(a,r+.071,k*.22),tomato);
      if(!lod)b.beam(at(a,r+.047,k*.203),at(c,r+.047,k*.203),.083,redLead);
    }
  }
  const arms=12;
  for(let k=0;k<arms;k++){
    const a=tau*k/arms;
    b.beam(at(a,.912),at(a,r-.213),.265,k===0?cream:redLead,.303);
    if(lod)continue;
    for(const f of pair){
      b.beam(at(a,2.771),at(a+f*PI/arms,r-.32),.093,0xb84627);
      b.beam(at(a,.961,.146*f),at(a,r-.311,.146*f),.079,tomato,.178);
    }
    b.cylinder(at(a,.786,.451),at(a,.786,.514),.084,.079,6,grey);
  }
}
function brakes(b,wheel,lod){
  const m=wheel.m;
  b.matrix(m,t=>{
    t.cylinder([0,-2.84,0],[0,1.117,0],.396,.383,12,iron);
    t.cylinder([0,.641,0],[0,1.421,0],.717,.654,12,zinc);
    t.cylinder([0,-2.115,0],[0,-1.211,0],1.221,1.011,12,old);
    t.box(0,-2.311,0,3.469,.617,3.832,iron);
    for(const k of pair){
      t.box(1.047*k,-1.76,0,.199,.815,1.967,zinc);
      t.box(0,-3.141,1.639*k,6.991,.467,.411,old);
      if(!lod)t.box(0,-2.886,1.635*k,7.239,.082,.57,zinc);
    }
  });
  for(const [x,y,z] of wheel.shoe){
    b.cylinder([x,y-.351,z],[x,y+.097,z],.222,.181,8,iron);
    b.box(x,y-.416,z,.561,.286,.551,zinc);
    b.beam([0,y-1.214,z],[x,y-.442,z],.173,grey);
  }
  for(const k of pair){
    const [x,h,z]=at(m,2.731*k,-3.072,0);
    b.box(x,h*.5-1.565,z,.481,h+3.171,.549,dull);
    b.box(x,h-.328,z,.798,.316,4.792,old);
  }
}
function frame(b,lod,inside,upper){
  const roofH=z=>(upper?12.458:12.628)+z*(upper?.268:.505);
  const ends=[-7,-3.406,.075,3.726,6.887];
  const col=upper?0x485454:0x36504f;
  // Sloped hood over the running gear. The open steel portal underneath
  // leaves the carriage, rocker and pulley visible from the meadow.
  for(const k of pair){
    const x=3.176*k;
    for(let i=0;i<ends.length;i++){
      const z=ends[i],h=roofH(z);
      const stand=i===0||i===ends.length-1;
      const bottom=stand?-2.316:upper?5.023:z<0?4.321:7.284;
      const interrupted=x<0&&z*inside>5;
      if(!interrupted)b.box(x,(bottom+h)*.5,z,.23,h-bottom,.204,col);
      if(stand){
        b.box(x,.645,z,.418,6.76,.477,old);
        b.box(x,-4.033,z,.727,8.717,.747,0x777469);
        b.box(x,.53,z,.51,.119,.561,pewter);
        b.box(x,1.496,z,.467,.347,.486,redLead);
        b.box(x,2.263,z,.439,1.14,.498,zinc);
      }
      b.beam([x,h,z],[-x,h,z],.169,iron);
      b.beam([x,h-1.761,z],[x*.473,h-.153,z],.144,iron);
      if(lod<2)b.box(x,h-.247,z,.279,.388,.314,zinc);
      if(!i)continue;
      const before=ends[i-1],h0=roofH(before);
      b.beam([x,h-.26,z],[x,h0-.26,before],.176,zinc);
      b.beam([x,h-2.079,z],[x,h0-2.079,before],.224,col);
      if(lod<2){
        b.beam([x,h-.317,z],[x,h0-2.103,before],.123,old);
        b.beam([x,h-2.103,z],[x,h0-.317,before],.079,zinc);
      }
    }
    b.beam([x*1.213,roofH(-7.616),-7.616],[x*1.213,roofH(7.733),7.733],.288,bark);
    b.beam([x*1.217,roofH(-7.616)+.295,-7.616],[x*1.217,roofH(7.733)+.295,7.733],.169,grey);
  }
  for(const z of [-6.934,6.849]){
    const h=roofH(z);
    b.box(0,h-.304,z,6.628,.278,.268,old);
    b.box(0,h-.021,z,7.382,.129,.219,zinc);
  }
  const a=-7.718,e=7.828,dy=roofH(e)-roofH(a);
  const tilt=-Math.atan2(dy,e-a);
  const centre=(a+e)*.5;
  const l=hypot(e-a,dy);
  b.pose(0,roofH(centre)+.271,centre,tilt,0,0,1,t=>{
    t.box(0,0,0,7.904,.321,l,bark);
    t.box(0,.171,0,7.955,.087,l+.049,upper?0x4d5653:0x64574b);
    if(lod>1)return;
    for(let i=-5;i<=5;i++)t.box(i*.742,.228,0,.059,.063,l,tint(zinc,.851));
    for(let j=0;j<6;j++)t.box(0,-.181,l*(j/5-.5),7.967,.126,.115,cedar);
  });
  // One raised end carries the valley name. Narrower than the roof, so
  // no letters are hit by the return rope on the other side.
  const z=(upper?-.994:1)*7.821;
  b.at(0,roofH(z)-.12,z,upper?PI:0,1,t=>{
    t.box(0,.38,0,8.263,1.441,.303,wood);
    t.box(0,.81,.177,8.414,.106,.434,honey);
    t.box(0,-.264,.172,8.348,.168,.323,bark);
    board(t,lod,upper?'GRÜTSCHALP':'LAUTERBRUNNEN',0,.248,.221,.431,{width:6.522,height:.849,background:upper?pine:blue});
  });
}

function hall(b,ctx,lod,upper){
  const dark=0x455651,sign=upper?'LAUTERBRUNNEN':'GRÜTSCHALP';
  const L=upper?17.901:15.959;
  const length=L-foot;
  const left=(foot+L)*.5;
  b.box(left,-.261,0,length,.462,13.261,0x9f9380);
  b.box(left,-.521,0,length,.092,13.323,0x655a4d);
  b.box(3.021,-.311,0,1.198,.312,13.597,iron);
  b.box(foot+.187,-.156,0,.377,.262,13.297,pewter);
  b.box(foot+.186,-.031,0,.258,.048,13.333,0xdcb239);
  b.box(foot+.807,-.021,0,.102,.021,13.123,cream);
  b.box(foot,-.079,0,.202,.101,2.882,slate);
  for(const k of pair){
    const z0=k*6.412;
    if(upper&&k>0){
      b.box(4.35,-.719,z0,3.936,.367,.398,old);
      b.box(14.617,-.719,z0,6.637,.367,.398,old);
    }else b.box(left,-.719,z0,length,.367,.398,old);
    for(const x of [4.206,10.216,L-.37]){
      if(upper&&x===10.216&&k>0)continue;
      b.box(x,-3.422,z0,.442,5.903,.429,zinc);
      b.box(x,-6.133,z0,.669,2.409,.647,0x807266);
    }
    b.box(-3.126,4.144,z0,.633,.487,.639,old);
    b.at(foot+.295,-.012,k*4.097,PI/2,1,t=>safetyRail(t,lod,0,0,0,4.676,1.208,dark));
    // Real gap in the rail. Moving platform gates only cover it while
    // the cabin is away. White and amber checks are quiet from outside.
    b.box(foot+.283,.727,1.695*k,.193,1.492,.216,iron);
    b.box(foot+.285,1.527,1.695*k,.216,.163,.228,cream);
    if(lod<2){
      b.box(foot+.301,.871,1.682*k,.196,.312,.243,redLead);
      b.box(foot+1.482,-.015,1.551*k,.889,.042,.118,0xe8d598);
      wallLamp(b,3.175,2.237,k*6.964,.826,lod);
    }
  }
  if(lod>1)return;
  b.box(3.21,4.118,0,.31,.453,14.691,old);
  b.box(-3.204,4.119,0,.436,.451,14.772,old);
  for(const k of pair)for(const i of [-1,1]){
    const z=3.76*i;
    const y=upper?5.06:i<0?4.48:7.443;
    b.beam([k*3.176,4.14,z],[k*3.176,y,z],.187,zinc);
    b.beam([k*3.176,4.14,i*6.823],[k*3.176,y+2.43,z],.162,old);
  }
  // The cabin is almost never viewed from the same side twice. A
  // threshold strip, face and back of the sign are built independently.
  b.at(3.266,0,.045,-PI/2,1,t=>{
    board(t,lod,sign,0,3.316,0,.283,{width:3.827});
    for(const k of pair)t.box(1.541*k,3.792,0,.094,.567,.082,iron);
  });
  if(lod)return;
  for(let i=0;i<20;i++){
    b.box(left,-.021,(i-9.5)*.644,length,.011,.014,0x796954);
  }
  for(let i=0;i<6;i++)b.box(3.419+.069*i,-.014,0,.032,.036,13.159,cream);
  for(const k of pair){
    const x=foot+1.441;
    b.box(x,-.014,k*1.673,.081,.035,.419,cream);
    b.box(x+.402,-.019,k*2.091,.892,.021,.114,cream);
    b.box(4.807,-.014,k*1.785,.066,.036,.721,cream);
    b.box(4.827,-.016,k*1.444,.461,.041,.118,cream);
  }
}
function gate(b,ctx,upper){
  const {lift}=ctx.travel;
  const open=lift.place===(upper?'upper':'lower')?lift.open:0;
  const d=.851+1.589*smooth(.042,.935,open);
  for(const k of pair){
    const z=k*d;
    b.box(2.827,.56,z,.064,.145,1.693,old);
    b.box(2.827,1.136,z,.083,.121,1.693,old);
    b.box(2.827,.318,z,.081,.054,1.673,iron);
    b.box(2.826,1.202,z,.068,.064,1.691,gold);
    for(let i=-4;i<=4;i++)b.box(2.827,.691,z+i*.197,.034,.781,.031,grey);
    b.box(2.824,.726,z-k*.814,.082,.931,.073,iron);
    b.box(2.827,.897,z,.095,.188,1.656,cream);
    for(let i=-2;i<=2;i++)b.box(2.827,.897,z+i*.374,.104,.191,.181,redLead);
    b.box(2.714,1.661,k*1.695,.169,.127,.144,open>.663?0x5ee393:0xff492d,0,0,0,2);
  }
}
export function aerialLanding(b,ctx,lod,s,upper,spokes=false){
  const wheel=bullwheel(s,ctx.line,upper);
  const end=upper?1:-1;
  hall(b,ctx,lod,upper);
  frame(b,lod,end,upper);
  brakes(b,wheel,lod);
  if(spokes)b.matrix(wheel.m,t=>pulley(t,wheel,lod));
}
export function aerialStations({ctx,sites,add,frames}){
  for(const upper of [false,true]){
    const s=upper?sites.upper:sites.lower;
    const wheel=bullwheel(s,ctx.line,upper);
    const kind=upper?'upper':'lower';
    const builder=(b,c,lod)=>aerialLanding(b,c,lod,s,upper);
    add('Landing '+kind,s,builder,(b,c,t,d)=>{
      if(d<221)gate(b,c,upper);
      b.matrix(wheel.m,t=>t.at(0,0,0,-c.travel.lift.s/wheel.radius,1,q=>pulley(q,wheel,d>112?1:0)));
    },[1,3,0],24,21,1860);
    Object.assign(frames,{
      [kind+'Dock']:s.camera([9.652,2.495,2.521],[2.267,1.42,-.158],44.186),
      [kind+'Out']:s.camera([19.612,8.234,(upper?-1:1)*24.287],[1.921,4.948,.724],52.461),
      [kind+'Axis']:s.camera([.431,2.356,(upper?-1:1)*23.352],[.868,2.941,.181],38.332),
      [kind+'Wheel']:s.camera([-13.491,upper?14.531:8.916,upper?.354:-.711],at(wheel.m,0,0,0),49.73),
      [kind+'Gate']:s.camera([1.414,1.722,.08],[8.349,1.334,-.099],58.1),
      [kind+'View']:s.ortho([3.184,4.83,0],upper?149:-39,29.795,32.44),
    });
  }
}
