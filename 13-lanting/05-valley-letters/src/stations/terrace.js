// Winteregg, the view over both trains. The garden spans two local
// frames: the cutting follows the rails, the chalet turns to the peaks.
import {PI,sin,cos,min,max,lerp,ceil,smooth,tau} from '../core/math.js';
import {random,tint} from '../core/geometry.js';
import {stair,pole,flag,seat,geraniums,inlay} from '../town/street.js';
import {disc} from '../town/dials.js';
import {iron,grey,pewter,cream,honey,wood,cedar,bark,teal,pine,gold,slate,pair,
  counter,woodWall,board,vent,sash,rainPipe,pendant,wallLamp} from './kit.js';
import {safetyRail,planter,retaining} from './platform.js';
import {groundAt,verge} from './garden.js';
import {deck} from './portico.js';
import {pitch,door} from './houses.js';
import {littleTable,parasol} from './square.js';
import {print} from './paper.js';
import {menu,torte} from './bistro.js';

const Q=PI*.5;
const larch=0xc8894b,dark=0x75452a,rock=0x928474,copper=0xbb7043,brick=0xb73524;
const half=9.836,front=8.446,depth=12.58,mid=front-depth*.5,ceiling=4.226;

// The edelweiss on the western pediment also appears on the terrace.
function flower(t,lod){
  t.box(0,0,0,1.201,1.203,.121,bark);
  inlay(t,0,0,.067,1.122,1.122,0xf7be63);
  inlay(t,0,0,.077,1.053,1.055,brick);
  for(let i=0;i<8;i++){
    const a=i*tau/8,l=i%2?.43:.513;
    const p=(x,y)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),.086];
    t.quad(p(0,0),p(.203,.105),p(l,0),p(.241,-.109),i%2?0xffdca3:cream);
  }
  disc(t,0,0,.094,.135,gold,0,9);
  if(!lod)disc(t,0,0,.1,.054,wood,0,8);
}

function chalet(b,lod){
  b.box(0,2.047,mid,half*2,4.359,depth,cedar);
  b.at(0,0,mid,-Q,1,t=>pitch(t,lod,{w:depth,d:2*half,h:ceiling,rise:3.291,
    eave:1.032,slates:copper,colour:larch,truss:false,seed:378}));
  for(const k of pair){
    // The deep double line at the eaves and the lintels match Mürren.
    b.at(k*half,0,mid,k*Q,1,t=>{
      woodWall(t,lod,0,2.083,.041,depth,4.233,0xb37243,true);
      t.box(0,.324,.086,depth,.657,.177,rock);
      t.box(0,3.816,.137,depth+.467,.258,.287,dark);
      for(let i=-2;i<=2;i++){
        const x=i*2.422;
        t.box(x-1.212,1.922,.178,.171,3.797,.21,honey);
        if(i===0&&k===-1)door(t,lod,x,.034,.103,1.725,2.718,teal);
        else counter(t,lod,x,1.918,.097,2.069,2.417,i===1||i===-2,wood);
        if(lod<2&&i&&i%2===0)t.at(x,.688,.445,0,1,g=>geraniums(g,1.739,18+i,true));
      }
      t.box(6.057,1.894,.144,.164,3.843,.213,honey);
      t.box(0,4.141,.153,depth+.314,.243,.391,wood);
      for(const s of pair){
        t.beam([s*6.772,3.937,.253],[0,7.37,.253],.21,dark);
        t.box(s*3.639,4.811,.133,.146,1.397,.221,wood);
        t.box(s*1.37,5.263,.171,.199,2.494,.291,wood);
        if(lod<2){
          counter(t,lod,2.518*s,4.864,.086,1.617,1.038,k>0,wood);
          t.beam([s*5.969,2.908,.198],[s*6.002,4.189,1.167],.178,larch);
          wallLamp(t,s*1.214,2.56,.266,.85,lod);
        }
      }
      t.box(0,5.941,.146,.19,3.124,.247,wood);
      if(lod<3)t.at(0,5.413,.332,0,1.622,g=>flower(g,lod));
      if(lod<2){
        board(t,lod,k<0?'WINTEREGG':'TERRASSE',0,3.389,.239,.284,{background:pine,width:3.117});
        pendant(t,0,4.061,.947,.946,.22,lod);
      }
    });
    b.at(0,0,mid+k*depth*.5,k>0?0:PI,1,t=>{
      woodWall(t,lod,0,2.111,.038,half*2,4.184,larch);
      t.box(0,.267,.061,half*2,.534,.217,rock);
      for(let i=-3;i<=3;i++){
        const x=i*2.752;
        t.box(x-1.376,1.986,.141,.213,3.966,.243,dark);
        if(i===0||i===-3&&k>0)door(t,lod,x,.033,.128,1.721,2.783,pine);
        else counter(t,lod,x,1.839,.122,2.423,2.482,i===-2||i===2,dark);
        if(lod<2&&i%2===0)wallLamp(t,x-1.381,2.844,.279,.826,lod);
        if(!lod&&i!==0&&i!==-3)t.at(x,.571,.366,0,1,g=>geraniums(g,1.813,24+i,true));
      }
      t.box(9.625,1.987,.167,.209,3.966,.231,dark);
      t.box(0,3.588,.311,half*2+.298,.272,.92,wood);
      t.box(0,3.18,.163,half*2,.176,.153,cedar);
      if(lod<2)for(const s of pair)rainPipe(t,lod,s*9.782,.052,.31,3.826);
      if(k>0&&lod<2){
        for(const i of [-2,0,2])pendant(t,i*3.452,3.442,.856,.849,.359,lod);
        board(t,lod,'BERGRESTAURANT   WINTEREGG',0,3.748,1.411,.36,
          {width:10.477,height:.724,background:dark,edge:honey});
        for(const i of pair)t.box(i*3.597,3.839,1.073,.112,.101,.726,dark);
      }
    });
  }
  // One slender copper flue, offset from the square stone block.
  b.box(6.731,7.021,4.24,.617,2.157,.707,0x935336);
  b.box(6.723,7.968,4.24,.814,.177,.904,cream);
  b.box(6.723,8.142,4.24,.72,.24,.869,iron);
  b.box(6.729,8.258,4.24,.871,.116,.983,slate);
  b.chimney?.(6.729,8.288,4.24,true);
}

function stoneCore(b,lod){
  const w=5.91,d=9.916,h=8.869;
  b.box(0,h*.492,0,w,h*1.012,d,rock,0,0,0,22);
  b.box(0,h-.077,0,w+.3,.321,d+.298,0x69584a);
  b.box(0,h+.086,0,w+.514,.141,d+.532,grey);
  for(let i=0;i<4;i++){
    const a=Q*i,width=i%2?d:w,dist=(i%2?w:d)*.5;
    b.at(dist*sin(a),0,dist*cos(a),a,1,t=>{
      if(lod<2){
        // Smaller stone courses than the large blocks carried by the tracks.
        const rnd=random(234+i*3),n=ceil(width/.787),m=ceil(h/.384);
        for(let j=0;j<m;j++){
          const y=h*(j+.5)/m;
          for(let k=0;k<n+j%2;k++){
            const l=max(0,k-.5*(j%2))/n,r=min(n,k+1-.5*(j%2))/n;
            if(lod&&rnd()>.3)continue;
            const x=width*((l+r)*.5-.5);
            if(!i&&y<5.713||i===1&&y<3.724||i===3&&x>0&&y<5.836)continue;
            inlay(t,x,y,.011,width*(r-l)-.024,h/m-.022,tint(rock,.777+.412*rnd()));
          }
        }
      }
      if(i%2===0){
        const xx=i===0?1.697:-1.619;
        t.box(xx,7.427,.074,1.37,1.286,.189,bark);
        vent(t,xx,7.434,.193,1.161,1.079,lod,iron);
        t.box(xx,6.787,.097,1.566,.134,.63,cream);
      }else if(i===3){
        for(const x of [-3.66,-2.254]){
          t.box(x,6.63,.094,.687,1.759,.222,wood);
          inlay(t,x,6.631,.209,.523,1.642,0x4e4c49);
          t.box(x,6.75,.239,.567,.073,.073,dark);
        }
      }
    });
  }
}

function lobby(b,lod){
  b.at(-3.383,0,-3.539,0,1,t=>stoneCore(t,lod));
  b.box(4.318,1.587,-7.019,10.251,3.255,6.885,wood);
  b.box(4.291,3.458,-7.023,11.687,.511,8.466,wood);
  b.box(4.299,3.729,-7.017,11.951,.171,8.565,grey);
  b.at(4.258,0,-10.442,PI,1,t=>{
    woodWall(t,lod,0,1.711,.066,10.265,3.35,cedar,true);
    counter(t,lod,-2.356,1.867,.126,4.269,1.666);
    door(t,lod,1.093,.03,.141,1.552,2.579,pine);
    vent(t,3.291,1.238,.123,1.586,.972,lod);
    if(lod<2){
      wallLamp(t,-4.653,2.526,.178,.894,lod);
      wallLamp(t,2.182,2.489,.176,.896,lod);
      if(!lod)print(t,3.267,2.263,.141,.683,2,lod);
    }
  });
  b.at(9.42,0,-7.166,Q,1,t=>{
    woodWall(t,lod,0,1.642,.064,6.178,3.252,honey,true);
    sash(t,lod,1.382,1.686,.078,1.286,1.443,{shutter:teal,hot:true});
    sash(t,lod,-1.427,1.693,.077,1.251,1.431,{shutter:teal});
  });
  b.at(-3.459,0,-8.55,PI,1,t=>{
    door(t,lod,-.778,0,.028,2.096,2.713,pine);
    sash(t,lod,1.541,1.357,.056,1.567,1.569,{shutter:null,hot:true,flowers:69});
    board(t,lod,'RESTAURANT',-.329,3.116,.111,.273,{background:dark});
    if(lod<2)wallLamp(t,-2.272,2.62,.057,.837,lod);
  });
  // Hip roof below the tower. Its outer corner floats on two columns.
  b.at(-5.511,0,-8.013,0,1,t=>{
    const x=5.862,z=4.377;
    const l=[-x,3.353,-z],r=[x,3.353,-z],u=[x,3.548,z],v=[-x,3.548,z];
    const a=[-1.455,5.376,0],c=[1.455,5.376,0];
    t.quad(l,r,c,a,copper);
    t.tri(a,v,l,tint(copper,.912));
    t.quad(a,c,u,v,copper);
    t.tri(c,r,u,tint(copper,.925));
    t.box(0,3.237,0,x*2.017,.216,z*2.005,dark);
    t.box(0,3.226,-z,x*2.009,.266,.119,wood);
    for(const i of pair){
      t.box(i*x,3.229,0,.174,.277,z*2.046,wood);
      t.beam([i*1.455,5.365,0],[i*x,3.342,-z],.155,cedar);
      if(lod<2)t.box(i*x,3.31,0,.077,.122,z*2.091,pewter);
    }
    for(const dx of [-5.062,-1.136,3.582]){
      t.box(dx,1.619,-3.487,.227,3.251,.221,honey);
      t.box(dx,.288,-3.486,.357,.566,.37,rock);
      for(const k of pair)t.beam([dx,2.475,-3.478],[dx+k*.721,3.141,-3.481],.138,dark);
      if(lod<2)pendant(t,dx+.8,3.153,-2.855,.746,.218,lod);
    }
    t.box(-5.066,1.592,-.211,.226,3.211,.222,honey);
  });
}


function restaurant(b,ctx,lod){
  deck(b,lod,-11.438,-13.272,11.366,8.911,0,{base:-.996,c:0xaa9879});
  chalet(b,lod);
  lobby(b,lod);
}

// The left parasol is folded when the up train reaches the cutting.
// Gap between the rear tables lines up with the central pair of doors.
export const shades=[
  [-8.964,15.448,1.814,.083],[-4.636,15.352,1.782,-.028],
  [.314,15.683,1.891,.328],[4.687,15.317,1.691,-.291],[8.663,15.831,1.814,-.194],
  [-6.207,11.455,1.778,.293],[-2.49,11.702,1.649,-.111],
  [3.068,11.488,1.623,.127],[7.219,11.599,1.827,.029]
];
export function folding(phase){
  const sec=phase%900-4.2;
  return 1-smooth(636.147,643.131,sec)+smooth(697.6,704.581,sec);
}

export function crank(open){
  const a=.164+tau*4*(1-open);
  return [.229,.959+.136*cos(a),.136*sin(a)];
}
function winding(b,open){
  const [,y,z]=crank(open);
  b.box(.071,.96,0,.132,.159,.136,pine);
  b.cylinder([.126,.959,0],[.169,.959,0],.079,.079,8,honey);
  b.beam([.164,.959,0],[.164,y,z],.036,iron);
  b.cylinder([.146,y,z],[.295,y,z],.036,.038,7,cedar);
  b.cylinder([0,1.112,0],[0,1.251,0],.066,.064,7,pine);
}
function lights(b,lod){
  const cord=0x46433b;
  let prev;
  for(let i=0;i<37;i++){
    const a=i/36,low=sin((a*2%1)*PI);
    const p=[lerp(-11.011,10.997,a),3.565-.462*low,18.385];
    if(i)b.beam(prev,p,.021,cord);
    if(i%2){
      const [x,y,z]=p;
      b.box(x,y-.053,z,.089,.128,.09,cord);
      b.cylinder([x,y-.111,z],[x,y-.27,z],.091,.051,7,0xffca7a,2);
      if(!lod&&i%6===3)b.light(x,y-.53,z,2.973,.667);
    }
    prev=p;
  }
}

function outdoor(b,ctx,lod,v){
  const terrain=groundAt(ctx,v);
  deck(b,lod,-11.433,8.9,11.376,18.67,-.073,{base:-1.436,c:0xa09176});
  retaining(b,lod,-.103,-.181,18.678,22.695,1.628,rock);
  for(const k of pair){
    b.at(11.112*k,0,4.137,k*Q,1,t=>{
      // A garden wall with three openings. None cross the stairs.
      const rail=(x,y,w)=>{
        safetyRail(t,lod,x,y,0,w,.814,iron,ceil(w/2.401));
        t.box(x,y+.841,0,w+.121,.101,.162,cedar);
      };
      const intervals=k>0?[[-13.116,-5.541],[-2.534,18.366]]:
        [[-13.095,-8.473],[-4.847,.292],[3.454,6.836],[10.451,18.366]];
      for(const [a,b] of intervals)rail(k*(4.137-.5*(a+b)),a>9?-.077:.018,b-a);
    });
  }
  safetyRail(b,lod,0,-.061,18.412,22.077,.868,iron,12);
  b.box(0,.838,18.422,22.17,.103,.168,cedar);
  for(const x of [-11.011,0,10.997]){
    b.box(x,1.748,18.379,.142,3.724,.156,wood);
    b.box(x,3.65,18.386,.173,.112,.193,iron);
    b.box(x,.029,18.373,.203,.216,.232,pewter);
  }
  b.at(-11.067,-.041,17.218,0,1,t=>pole(t,6.756));
  // Western visitors can continue on the level from the high platform.
  // Connect the two oblique deck edges without a lump in the grass.
  const s=ctx.sites?.winter;
  if(s){
    const across=(p,q,u,r)=>{
      const end=(pt,h)=>[pt[0],pt[1]+h,pt[2]];
      const side=(p,q)=>{
        b.quad(p,q,end(q,-.832),end(p,-.832),rock);
        b.beam(p,q,.106,0xc2b494);
      };
      const a=v.inside(...s.p(...p)),z=v.inside(...s.p(...q));
      side(a,u);side(z,r);
      b.quad(a,z,r,u,0xa39479);
      if(!lod)for(let i=1;i<=4;i++){
        const ler=(p,q)=>p.map((x,j)=>lerp(x,q[j],i/5));
        b.beam(ler(a,u),ler(z,r),.015,0x716752);
      }
    };
    across([10.894,4.399,3.761],[10.894,4.399,7.112],[-11.37,.019,.414],[-11.37,.019,3.333]);
    across([10.894,4.399,11.089],[10.894,4.399,13.844],[-11.376,.025,6.984],[-11.376,-.043,10.337]);
  }
  // A shallow stepped route from the bridge, and one from the trail.
  stair(b,terrain,[2.616,.013,-13.228],[2.616,terrain.height(2.616,-15.424),-15.424],3.076,{rail:0,lod});
  stair(b,terrain,[-11.364,.031,-6.656],[-13.69,terrain.height(-13.69,-6.652),-6.652],3.463,{rail:0,lod});
  stair(b,terrain,[11.299,.025,-4.036],[13.579,terrain.height(13.579,-4.039),-4.039],2.939,{rail:0,lod});
  if(lod>1)return;
  if(!lod)lights(b,lod);
  b.at(-9.316,0,-9.813,-1.942,1,t=>menu(t,lod,'RÖSTI','SUPPE'));
  b.at(-6.876,0,-6.318,-Q,1,t=>seat(t));
  b.at(-10.815,0,-1.941,-Q,1,t=>planter(t,lod,1.927,963));
  b.at(-10.734,0,-4.436,-Q,1,t=>planter(t,lod,1.882,76));
  b.at(-10.431,-.062,10.917,Q+.122,1,t=>menu(t,lod,'KAFFEE','GLACÉ'));
  b.at(-10.787,-.071,12.833,Q,1,t=>planter(t,lod,1.979,162));
  b.at(-9.39,0,-12.659,PI,1,t=>planter(t,lod,2.073,86));
  b.at(-5.248,0,-12.574,PI,1,t=>planter(t,lod,2.587,747));
  b.at(7.627,0,-12.347,PI,1,t=>planter(t,lod,2.361,914));
  b.at(10.529,0,-1.352,-Q,1,t=>seat(t));
  b.at(10.912,0,3.811,-Q,1,t=>planter(t,lod,2.572,813));
  b.at(10.831,0,8.492,Q,1,t=>planter(t,lod,2.842,85));
  for(const x of [-8.913,-5.132,-1.392,2.224,6.047,9.188]){
    b.at(x,-.071,17.978,0,1,t=>planter(t,lod,2.483,ceil(x*911)));
    if(!lod)b.at(x,.738,18.584,0,1,t=>geraniums(t,1.934,ceil(462*x),true));
  }
  for(const [i,[x,z,,yaw]] of shades.entries()){
    b.at(x,-.069,z,yaw,1,t=>{
      const c=i%3?pine:0x9d3825;
      t.at(.019,0,-.75,0,1,g=>littleTable(g,lod,i===0?[1]:[1,3],c));
      if(!lod&&i%4===1)t.at(.035,.811,-.817,0,1,g=>torte(g,lod,.544));
      if(i%3===2)t.at(.023,0,.879,.067,1,g=>littleTable(g,lod,[1,3],c));
    });
  }
}

function afternoon(b,c,t,d){
  const lod=d>93?1:0,phase=c.travel.phase;
  b.at(-11.067,6.622,17.218,-1.849,1,f=>flag(f,t,c.cfg.wind,1.861,4.241));
  for(const [i,[x,z,r,yaw]] of shades.entries()){
    const open=i===0?folding(phase):i===7?.02:1;
    // A telescopic mast rises as canvas gathers, clearing the table.
    const up=i===0?.987*(1-open):0;
    b.at(x,-.065,z,yaw,1,g=>{
      parasol(g,lod,r,2.78+sin(i*3.44)*.14+up,
        i===3?0xa43d26:0xc72c1b,i===4?0xe36c44:0xffedca,open);
      if(i===0&&!lod)winding(g,open);
    });
  }
}
export function terrace({ctx,sites:{winter:s,veranda:v},add,frames}){
  add('Edge of the picnic lawn',v,(b,c,l)=>verge(b,c,l,v,{
    seed:78411,detail:[0,1,2,3,4,8,9],
    trees:[[-4.425,-16.262,6.573,1],[-1.717,-18.34,8.236],
      [6.574,-15.868,11.927],[8.147,-18.64,8.491],[13.234,-11.44,7.387],
      [23.844,-1.919,10.322],[19.542,7.364,7.114],[22.774,8.882,4.474],
      [-15.949,23.47,6.473,1],[-15.57,27.883,5.019,1]],
    flowers:[[-14.577,10.385,1.453],[-12.035,17.841,1.271],
      [-8.656,20.521,1.276],[-6.254,20.211,1.561],[7.061,19.821,1.291],
      [-5.556,-14.442,1.184],[-8.696,-14.513,1.15],[10.72,-14.872,1.376]],
    shrubs:[[-11.923,14.791,1.456],[-12.689,15.743,1.159],[-11.842,18.421,1.586],
      [-10.142,19.147,1.174],[-9.126,19.136,1.142],[-4.745,19.274,1.63],
      [3.829,19.127,1.539],[4.928,19.29,1.312],[8.491,19.149,1.546],
      [10.421,18.978,1.314],[11.932,15.947,1.322],[12.357,7.185,1.867],
      [-8.183,-13.884,1.434],[-7.463,-14.172,1.677],[-6.052,-13.881,1.328],
      [-1.651,-14.916,1.248],[8.221,-13.814,1.283],[8.963,-14.57,1.597],
      [12.637,-8.96,1.832],[-9.425,-13.661,1.234]]
  }),null,[0,1,3],39,16);
  Object.assign(frames,{
    pairs:s.ortho([1.351,2.469,.547],-134,35.13,49.921),
    highRail:s.ortho([4.864,1.453,-1.367],-44,31.219,49.899),
    jointW:s.camera([-16.021,9.333,-26.14],[6.446,3.06,-2.519],54.277),
    double:s.camera([-13.167,9.511,-20.917],[7.861,5.383,-4.621],60.427),
    meadowW:v.camera([-14.391,1.477,9.137],[-6.449,1.753,13.942],54.213),
    closing:v.camera([-11.706,1.398,12.018],[-8.234,1.827,16.295],52.272),
    tables:v.camera([-.011,1.622,9.534],[3.467,2.958,17.135],56.341),
    lawnW:v.ortho([-7.447,1.843,1.242],-133,31.78,56.17)
  });
  add('Winteregg • the stone pediment',v,restaurant,null,[0,3,0],21,10);
  add('The red parasols',v,(b,c,l)=>outdoor(b,c,l,v),afternoon,[0,1,8],26,10,594);
}
