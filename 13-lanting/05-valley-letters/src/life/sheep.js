// Short, broken white silhouettes above the last bend before Winteregg.
// The lamb's centre of mass follows a series of little ballistic hops.
import {cos,sin,PI,lerp,abs,mod,smooth,clamp} from '../core/math.js';
import {dynamicProp} from '../core/batches.js';
import {suite,pair} from '../stations/kit.js';
import {viewDistance,sphereVisible,scaleAt} from '../core/spatial.js';
import {cut} from './tailor.js';

const wool=0xfff7db,white=0xfff0cd,almond=0xf7dbac,face=0x372a28,ash=0x53403b;
export const sheep=[
  [1799.86,-9.127,.821,1.083,0],
  [1801.22,-8.662,1.617,.676,1],
  [1803.711,-12.331,2.362,.978,3],
  [1809.573,-7.141,.933,1.134,2],
  [1807.064,-15.011,-.423,1.073,5],
  [1805.161,-12.851,2.914,.764,7],
  [1781.661,-9.51,-.414,.983,6],
  [1788.054,-7.57,1.283,1.097,1],
  [1789.317,-8.193,1.138,.882,2],
  [1790.362,-7.142,.954,.641,4],
  [1791.652,-11.322,-1.115,1.187,6],
  [1777.412,-9.711,-2.874,1.081,8],
  [1798.656,-14.497,2.911,1.053,2],
  [193.051,-8.6,.867,1.11,5],
  [190.469,-12.88,-2.54,.781,1],
  [197.83,-10.661,1.141,1.161,3],
  [194.988,-9.301,1.411,.867,6],
  [185.711,-12.783,-.666,1.111,2],
  [191.163,-14.661,1.733,1.027,4],
  [199.664,-14.21,-1.292,1.037,2],
  [201.731,-8.883,.324,1.081,1],
  [206.174,-7.592,-1.561,1.017,0],
  [205.145,-12.422,.388,.781,2]
];

function head(b,t,l,kid,style){
  const coat=style%4===2?0xf1ce97:face;
  if(l===2)b.box(0,-.016,.021,.274,.227,.329,coat);
  else{
    cut(b,0,0,0,.277,.24,.267,coat,.337);
    cut(b,0,-.067,.115,.226,.152,.207,coat,.247,.917);
    cut(b,0,.127,-.016,.285,.107,.251,wool,.369,.811);
    b.box(.036,.116,.099,.136,.082,.117,white,.082,.183,.177);
    b.box(0,-.07,.22,.073,.034,.026,0x2c1818);
  }
  for(const s of pair){
    b.box(s*.189,.042,-.021,.148,.064,.077,ash,.035,.129*s,-s*(.344+.153*sin(t*4)));
    if(l===2)continue;
    const x=s*.111;
    b.box(x,.022,.132,.046,.056,.041,0x1e181a,0,.349*s);
    if(mod(t,4.37)>.131)b.box(x+.007,.033,.155,.016,.021,.008,white,0,0,0,14);
    if(!l&&s===-1)b.box(-.219,-.014,.021,.039,.057,.011,0xffc02c);
    if(!kid){
      const spiral=a=>[s*(.094+a*.091),.042+(.226-.094*a)*cos(a*4.961),-.022+(.221-.087*a)*sin(-a*4.961)];
      b.beam([s*.074,.081,-.012],spiral(0),.082,0xe2ba7d);
      const n=l?4:8;
      for(let i=0;i<n;i++)b.beam(spiral(i/n),spiral((i+1)/n),.087-.037*i/n,i%2?0xc28a50:0xe0b578);
    }
  }
}
function woolly(g,t,l,k,style,floor,nod,look,hopping){
  const kid=k<.88;
  const coat=style%3===2?white:wool;
  if(l===2)g.box(0,.644,0,.537,.504,.881,white);
  else{
    cut(g,0,.614,0,.521,.474,.924,white,.282,1.093);
    cut(g,0,.82,0,.461,.189,.803,coat,.287,.838);
    if(!l)for(const s of pair)for(const j of [-1,0,1]){
      const a=j*4.716+s*.816;
      cut(g,.191*s,.661+.097*cos(a),.268*j,.209,.263,.277,cos(a)<0?coat:white,.311);
      cut(g,.068*s,.864+.018*cos(a),.233*j,.225,.137,.223,coat,.381);
    }
  }
  for(const s of pair)for(const d of pair){
    const x=s*.148,z=d*.297+s*.036;
    const height=lerp(floor(x,z),0,hopping);
    const bottom=[x,height+.023+.126*hopping,z+d*(.079*hopping)];
    const knee=[x,.232+.119*hopping,z+.037*d-.147*hopping];
    g.beam([x,.42,z],knee,.114,almond);
    g.beam(knee,bottom,.09,face);
    if(!l)g.box(...bottom,.102,.096,.132,face);
  }
  g.box(0,.636,-.469,.132,.194,.118,white,.386,0,.198*sin(t*2.61));
  g.pose(0,.813,.346,nod,look,0,1,b=>{
    b.box(0,0,.193,.239,.284,.453,white);
    if(!l){
      b.box(0,0,.218,.266,.311,.073,0x9c3d23);
      b.box(0,-.201,.224,.074,.102,.083,0xf2ab1e);
    }
    b.pose(0,.027,.416,.198-.087*nod,.157*sin(t*1.664),.093*cos(t*2.23),kid?1.238:1,p=>head(p,t,l,kid,style));
  });
}

function hop(t){
  const q=mod(t,21.414);
  // Two seconds pause, then three short bounds. Turn and trot back.
  const kick=u=>{
    const p=clamp(u/1.794);
    const phase=mod(p*3,1);
    const air=clamp((phase-.063)/.833);
    const f=air*(1-air);
    return {x:(Math.floor(p*3)+lerp(air,smooth(0,1,air),.213))*.773,y:f*1.215,
      reach:f*4,angle:-f*2.16*(1-2*air)};
  };
  const a=kick(q-2.17),b=kick(q-12.33),apex=a.y+b.y;
  return {z:a.x-b.x,y:apex,pitch:a.angle+b.angle,pull:a.reach+b.reach,
    yaw:PI*(smooth(10.832,12.171,q)-smooth(19.658,21.182,q))};
}
export function flockLife(ctx,frames){
  const w=ctx.way.main;
  const flock=sheep.map(([s,v,dir,k,id],n)=>{
    const f=w.frame(s),[x,,z]=f.at(v),y=ctx.atlas.height(x,z);
    const rest=suite([x,y,z,f.yaw+dir]);
    return {s,x,y,z,k,id,n,rest};
  });
  function pose(q,t){
    const {rest,n}=q;
    if(n!==1)return {node:rest,dy:0,pitch:0,pull:0};
    const {z,y,pitch,pull,yaw}=hop(t);
    const [u,,v]=rest.p(0,0,z);
    const node=suite([u,ctx.atlas.height(u,v),v,rest.yaw+yaw]);
    return {node,dy:y,pitch,pull};
  }
  const prop=dynamicProp(ctx,'Flock • first spring',28900);
  const meadow=flock[0].rest;
  ctx.sites.ram=meadow;
  Object.assign(frames,{
    lamb:meadow.camera([.811,.913,4.861],[.036,.632,.751],39.367),
    shepherd:meadow.camera([2.183,.78,2.27],[.133,.688,.728],34.779),
    amble:meadow.ortho([.148,.738,1.169],-48,36,3.479),
    edge:meadow.camera([3.819,1.124,4.583],[.197,.614,1.377],31.829),
    blacknose:meadow.camera([4.546,1.246,3.471],[.193,.549,1.334],34.044),
    pen:meadow.camera([-5.711,2.116,-2.643],[.145,.987,1.16],39.688)
  });
  function draw(view,t){
    let count=0;
    prop.draw(b=>{
      if(ctx.cfg.snowCover>.587)return;
      for(const q of flock){
        const {s,x,y,z,k,id,n}=q;
        if(viewDistance(view,x,y,z)>323||!sphereVisible(view.frustum,x,y+.8,z,3.87))continue;
        const dots=k/scaleAt(view,x,y,z);if(dots<2.2)continue;
        const lod=dots<9?2:dots<31?1:0;
        const {node,dy,pitch,pull}=pose(q,t);
        const h=node.matrix.elements[13];
        const floor=(x,z)=>{
          const [u,,v]=node.p(x*k,0,z*k);
          return (ctx.atlas.height(u,v)-h)/k-.025;
        };
        const u=t+n*1.677;
        const alert=Math.max(...ctx.travel.cars.map(c=>smooth(25,8,abs(c.chain-s))));
        const down=(1-smooth(.212,.793,sin(u*.684)))*(1-.923*alert)*(1-pull);
        const nod=lerp(-.164,1.213,down)+.063*sin(u*3.87);
        b.matrix(node.matrix,m=>m.pose(0,dy,0,pitch,0,0,k,g=>woolly(g,u,lod,k,id,floor,nod,.336*sin(u*.97),pull)));
        count++;
      }
    });
    ctx.stats.sheep=count;
  }
  return {draw};
}
