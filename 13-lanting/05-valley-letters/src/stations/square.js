import {sin,cos,PI,tau,ceil,lerp,smooth} from '../core/math.js';
import {tint} from '../core/geometry.js';
import {linden,bush} from '../town/gruebi/trees.js';
import {inlay,geraniums,parcel} from '../town/street.js';
import {disc} from '../town/dials.js';
import {pair,iron,cream,bark,teal,mint,pewter,wood,honey,cedar,pine,red,
  board,sash,woodWall,counter,wallLamp} from './kit.js';
import {pitch} from './houses.js';
import {planter,safetyRail,retaining} from './platform.js';
import {print} from './paper.js';

export function parasol(b,lod,r=1.586,h=2.539,col=red,trim=cream,open=1){
  const n=12;
  b.cylinder([0,0,0],[0,h+.115,0],.041,.032,7,wood);
  b.box(0,.068,0,.479,.161,.479,0x827b6c);
  b.cylinder([0,h+.047,0],[0,h+.193,0],.076,.052,7,honey);
  // Each rib keeps its length even while the runner moves along the pole.
  const rib=Math.hypot(r,.328);
  const lean=lerp(1.401,Math.atan2(.328,r),open);
  const width=cos(lean)*rib/r;
  const droop=sin(lean)*rib;
  const hinge=.47;
  const runner=hinge*2*(droop+.119);
  if(!lod){
    b.cylinder([0,h-runner-.14,0],[0,h-runner+.066,0],.069,.092,7,wood);
    b.cylinder([0,h-runner-.021,0],[0,h-runner+.017,0],.089,.094,7,pewter);
  }
  const p=(j,s,v=0)=>{
    const a=tau*j/n;
    return [r*s*width*cos(a),h-droop*s+.047*sin(s*PI)-v,r*s*width*sin(a)];
  };
  for(let i=0;i<n;i++){
    const c=i%2?trim:col;
    const l=p(i,.61),q=p(i+1,.61),a=p(i,1),w=p(i+1,1);
    b.tri([0,h,0],l,q,c);
    b.quad(l,q,w,a,tint(c,.924));
    b.quad(a,w,p(i+1,1,.148),p(i,1,.148),tint(c,.912));
    if(!lod){
      b.beam([0,h-runner,0],p(i,hinge,.031),.031,wood);
      b.beam(p(i,.036,.031),p(i,1,.019),.028,tint(c,.673));
      b.tri(p(i,1,.139),p(i+1,1,.139),p(i+.5,1,.214),tint(c,.912));
    }
  }
}
export function bistroChair(t,lod,paint=pine){
  for(const k of pair){
    t.beam([k*.224,.022,.241],[k*.224,.731,-.214],.039,paint);
    t.beam([k*.224,.022,-.231],[k*.224,.491,.194],.041,paint);
    t.box(k*.223,.704,-.221,.047,.417,.055,paint,-.127);
    t.box(0,.78+k*.08,-.222-k*.019,.536,.125,.051,cedar,-.127);
  }
  const n=lod?1:4;
  for(let i=0;i<n;i++)t.box(0,.469,(i/n-.5+.5/n)*.482,.53,.064,.469/n-.012,honey);
}
export function littleTable(b,lod,chairs=[0,2],colour=pine){
  b.cylinder([0,.039,0],[0,.731,0],.079,.067,6,iron);
  for(const u of pair)b.box(0,.054,0,.701,.081,.076,iron,0,u*PI*.249);
  b.cylinder([0,.713,0],[0,.783,0],.518,.508,10,cedar);
  b.cylinder([0,.779,0],[0,.804,0],.511,.511,10,honey);
  for(const i of chairs){
    const a=i*PI*.5+PI;
    b.at(.846*sin(a),0,.847*cos(a),a+PI,1,t=>bistroChair(t,lod,colour));
    if(!lod)b.at(.287*sin(a),.8,.289*cos(a),a+PI,1,t=>{
      t.cylinder([0,0,0],[0,.021,0],.161,.177,10,cream);
      t.cylinder([0,.021,0],[0,.157,0],.052,.094,8,cream);
      t.cylinder([0,.154,0],[0,.158,0],.082,.079,8,wood);
      t.box(.092,.081,0,.063,.049,.037,cream);
    });
  }
}
export function awning(b,lod,w=4.968,z=1.272,c=red,stripes=cream){
  const n=2*Math.round(w/.597)+1;
  const d=.456;
  for(let i=0;i<n;i++){
    const x=w*((i+.5)/n-.5),px=w/n,c0=i%2?stripes:c;
    b.box(x,-.5*d,z*.5,px+.002,.045,Math.hypot(z,d),c0,Math.atan2(d,z));
    if(lod<=1){
      b.box(x,-d-.091,z,px,.218,.053,c0);
      if(!lod)disc(b,x,-d-.176,z+.031,.499*px,c0,0,10,.622);
    }
  }
  for(const k of pair){
    b.beam([k*w*.481,-1.232,.199],[k*w*.481,-d-.116,z-.046],.061,iron);
    b.box(k*w*.486,-.649,.061,.054,1.244,.167,iron);
  }
}
function kiosk(b,lod){
  b.box(0,1.274,0,5.184,2.633,4.275,0x7a482e);
  pitch(b,lod,{w:5.206,d:4.305,h:2.58,rise:1.343,slates:0x564138,colour:0xb57848,truss:false,eave:.736});
  b.at(0,0,2.137,0,1,t=>{
    woodWall(t,lod,0,1.283,.029,5.163,2.56,honey);
    t.box(0,1.749,.091,4.026,1.489,.134,wood);
    inlay(t,0,1.679,.161,3.896,1.171,0x4b3831);
    t.box(0,1.038,.172,4.26,.127,.696,wood);
    t.box(0,1.111,.172,4.346,.055,.715,cedar);
    board(t,lod,'KIOSK',0,3.079,.184,.288,{background:teal,width:2.387});
    t.at(0,2.563,.128,0,1,r=>awning(r,lod,4.732,1.089,teal));
    if(lod>1)return;
    for(const k of pair){
      wallLamp(t,k*2.211,1.925,.224,.814,lod);
      sash(t,lod,k*2.276,1.393,.035,.235,.331,{shutter:null,hot:true});
    }
    if(lod)return;
    for(let j=0;j<3;j++){
      const x=(j-1)*1.212;
      t.box(x,1.586,.209,1.154,.062,.191,cedar);
      for(let k=0;k<4;k++)t.box(x+(k-1.5)*.241,1.743,.197,.175,.245,.151,
        [red,cream,mint,0x486683][(k+2*j)%4]);
      print(t,x,1.382,.236,.283,j);
      t.at(x-.174,1.172,.29,0,1,q=>parcel(q,.39,.237,.301,j===0?honey:0xe79c3b,.678));
    }
    t.at(-.199,.541,.273,0,.889,q=>geraniums(q,3.451,51,true));
  });
  for(const k of pair)b.at(k*2.594,0,0,k*PI/2,1,t=>{
    sash(t,lod,-.615,1.615,.038,1.471,1.065,{hot:true,shutter:teal});
  });
}
const y=-4.971;
function apron(b,ctx,lod,s){
  b.box(18.652,y-.606,-11.769,11.839,1.193,12.971,0xa99782);
  b.box(18.755,y-.959,-19.97,8.473,1.865,5.147,0x968975);
  // Some ground beyond the rectangular forecourt. The paving follows
  // the road, so the space is usable from either approach on foot.
  for(const [x0,x1,z0,z1] of [[19.518,30.561,-22.538,-15.262],[5.273,19.581,-28.135,-24.917]]){
    const n=ceil((x1-x0)/.937),m=ceil((z1-z0)/.782);
    const p=(i,j)=>{
      const x=lerp(x0,x1,i/n),z=lerp(z0,z1,j/m);
      const [u,v,w]=s.p(x,0,z);
      const a=ctx.atlas.height(u,w)-v+.099;
      const h=x0<10?lerp(a,y-(x>13?.741:1.102),smooth(-26.937,z1,z)):
        lerp(y-.019,a,smooth(x0+2,x1,x));
      return [x,h,z];
    };
    for(let j=0;j<m;j++)for(let i=0;i<n;i++)b.quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),0x9e907e);
  }
  b.at(17.478,y,-9.711,PI,1,t=>kiosk(t,lod));
  // Deep, shuttered arches below the winding house.
  b.at(-5.459,y,-17.295,PI,1,t=>{
    retaining(t,lod,0,4.961,0,15.477,6.211,0x907e6b);
    for(const k of [-1,0,1]){
      const u=4.505*k;
      t.box(u,1.768,.137,3.912,3.718,.284,0x756450);
      inlay(t,u,1.779,.286,3.615,3.221,pine);
      if(lod<2){
        t.box(u,1.784,.298,.08,3.232,.098,iron);
        counter(t,lod,u,2.604,.276,3.417,.71,false,iron);
        for(const s of pair)t.beam([u+1.715*s,.347,.319],[u+.083*s,2.079,.319],.108,teal,.077);
      }
    }
    t.box(0,3.885,.361,15.829,.234,1.379,wood);
    if(!lod)for(const k of [-2,-1,0,1,2])wallLamp(t,k*3.477,4.441,.295,.927,lod);
  });
  if(lod<2){
    b.at(20.415,y,-15.572,-.194,1,t=>littleTable(t,lod,[1,3]));
    b.at(20.078,y,-15.425,-.251,1,t=>parasol(t,lod,1.519,2.829,0xbd4b30,cream));
    b.at(21.553,y,-8.118,PI*.5,1,t=>planter(t,lod,2.653));
    b.at(24.09,y,-12.854,PI*.5,1,t=>safetyRail(t,lod,0,0,0,7.839,.836,wood));
    b.at(18.219,y,-19.698,-PI*.411,1,t=>planter(t,lod,1.849));
  }
}
function copse(b,ctx,lod,s){
  if(lod===3)return;
  const atGround=(x,z,sc,fn)=>{
    const [u,y,v]=s.p(x,0,z);
    const h=ctx.atlas.height(u,v)-y;
    b.at(x,h-.061,z,z*.213,sc,fn);
  };
  for(const [x,z,k,seed] of [[25.777,-9.91,1.573,55],[-3.385,-23.114,1.689,30],[26.759,3.141,2.289,17],[32.442,-16.785,1.648,137]]){
    atGround(x,z,k,t=>{
      if(lod<2)linden(t,seed,{...ctx.cfg,leafDetail:lod?.31:.78});
      else{
        t.cylinder([0,-.33,0],[0,3.261,0],.193,.074,5,bark);
        for(let j=0;j<5;j++){
          const x=1.12*cos(j*4.136),z=1.13*sin(j*4.136);
          t.cylinder([x,1.431,z],[x,3.516,z],.64,1.432,6,0x487033,21);
          t.cylinder([x,3.516,z],[x,5.427,z],1.432,.15,6,0x738c3f,21);
        }
      }
    });
  }
  if(lod!==0)return;
  for(const [x,z] of [[3.076,-23.273],[-.878,-21.571],[.198,-22.334],[-5.691,-23.116],[24.681,-8.943],
    [24.823,-10.504],[25.349,-11.817],[25.253,-13.398],[24.402,-7.041],[26.436,-8.163],[28.381,1.288]]){
    atGround(x,z,1.707,t=>bush(t,Math.floor(z*731),{...ctx.cfg,leafDetail:.71}));
  }
}
export function stationSquare({ctx,frames,add,sites:{lower:s}}){
  add('The green awning',s,(b,c,l)=>apron(b,c,l,s),null,[8,0,-15],29,12);
  add('The kiosk lindens',s,(b,c,l)=>copse(b,c,l,s),null,[11,0,-9],27,14);
  Object.assign(frames,{
    kiosk:s.camera([20.258,-3.337,-20.268],[16.811,-3.307,-11.682],43.34),
    canopy:s.camera([24.286,-.942,-23.998],[9.782,-.807,-12.495],43.399),
    windowLT:s.camera([3.511,-3.396,-24.776],[6.888,-3.018,-18.539],51.45),
    streetLT:s.camera([15.554,-3.788,-28.821],[8.934,-1.243,-16.166],48.114),
  });
}
