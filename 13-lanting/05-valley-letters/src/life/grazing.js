// Alpine pasture. Keep the shoulder line and the big, blunt muzzle easy
// to read through a passing window. Each of four hooves samples the slope.
// The neck turns as one piece; the bell remains plumb when she looks down.
import {PI,tau,sin,cos,abs,smooth,max,clamp,lerp,mod} from '../core/math.js';
import {dynamicProp,staticProp} from '../core/batches.js';
import {viewDistance,sphereVisible,scaleAt} from '../core/spatial.js';
import {suite,pair} from '../stations/kit.js';
import {aim} from '../view/frames.js';
import {well,railFence} from '../town/street.js';
import {cut} from './tailor.js';

const flour=0xffedcd,boot=0x352725,toast=0xb35b29,treacle=0x703b29;
const mocha=0x5f3f33,rose=0xed9a78,horn=0xe8cd90,ink=0x24181a;
const coats=[
  [toast,flour,flour,0xdc3823,rose],
  [0x937062,0x775044,0xcba175,0xb83223,0x655052],
  [treacle,flour,treacle,0x25625f,0xea9f7b],
  [0xf1d5a4,flour,flour,0x6d3021,0xffad83],
  [0x442d27,flour,flour,0xd94d16,0xd49881]
];
const Q=PI/2;
function ring(b,x,y,z,w,h,d,c,lk=.21){
  b.pose(x,y,z,Q,0,0,1,g=>cut(g,0,0,0,w,d,h,c,lk));
}
function ringer(b,t,nod,colour,l){
  ring(b,0,0,.003,.572,.623,.13,colour,.41);
  if(!l)for(const s of pair){
    ring(b,0,0,.058*s,.574,.624,.011,0xe49320,.41);
    b.box(.293*s,.041,0,.025,.092,.09,0xf9ce63,.773);
    b.box(.298*s,-.081,0,.029,.052,.052,0x94371d,.773);
  }
  b.pose(0,-.278,-.015,-nod-.091+.106*sin(t*3),0,.114*sin(t*2.46),1,g=>{
    g.box(0,-.048,0,.061,.139,.052,mocha);
    if(!l){
      g.cylinder([0,-.09,0],[0,-.14,0],.054,.093,8,0xf8b229,28);
      g.cylinder([0,-.14,0],[0,-.247,0],.092,.082,8,0xdd8210,28);
      g.cylinder([0,-.255,0],[0,-.267,0],.077,.089,8,0x7b4023);
      g.cylinder([0,-.27,0],[0,-.307,0],.032,.029,6,0x482916);
    }
    else g.cylinder([0,-.092,0],[0,-.254,0],.047,.093,7,0xe4a328,28);
  });
}
function head(b,t,l,id,calf){
  const [body,,face,,nose]=coats[id];
  const schwyz=id===1;
  if(l===2){
    b.box(0,.022,0,.454,.433,.366,face);
    b.box(0,-.134,.191,.353,.233,.303,nose);
    b.box(0,.157,-.014,.761,.081,.119,body);
    return;
  }
  cut(b,0,.041,-.011,.477,.364,.412,face,.259,1.115);
  cut(b,0,-.087,.108,.378,.24,.262,face,.274);
  if(schwyz)cut(b,0,-.134,.173,.403,.208,.303,flour,.371);
  const chew=sin(t*5.51);
  cut(b,.018*chew,-.201+.016*cos(t*5.51),.193,.348,.116,.276,face,.361);
  cut(b,0,-.123,.246,.421,.159,.213,nose,.358,1.039);
  const brow=schwyz?body:face;
  cut(b,-.018,.228,-.039,.349,.058,.271,brow,.261,.824);
  if(!l){
    b.box(-.067,.227,.146,.162,.063,.115,brow,.273,.319,.31);
    b.box(.038,.21,.155,.094,.084,.117,brow,-.324,.116,-.344);
  }
  const blink=smooth(.075,.018,abs(mod(t,4.67)-3.281));
  for(const k of pair){
    b.at(k*.191,.04,.16,k*.661,1,g=>{
      if(schwyz||id===0||id===4&&k>0)g.box(0,.03,0,.142,.173,.05,body);
      const y=.014-.031*blink;
      g.box(0,y,.029,.054,.078-.066*blink,.026,ink);
      if(!l&&blink<.41)g.box(.009,.037,.044,.019,.026,.01,flour,0,0,0,14);
      if(!l)g.box(.011,-.035,.03,.077,.028,.011,0xd98a5c);
    });
    b.box(k*.093,-.11,.353,.053,.048,.019,schwyz?ink:0x883e35,0,.016,.32*k);
    const flick=smooth(.1,.93,sin(t*1.32+k*2.361))*sin(t*12.11);
    b.pose(.211*k,.152,-.026,.068,.116*k,k*(.097+.155*flick),1,g=>{
      const a=k*.133;
      g.box(a,0,0,.245,.114,.106,body);
      if(!l)g.box(a,-.016,.053,.177,.065,.021,schwyz?0x9c5f43:rose);
      if(!l&&k===-1)g.box(1.454*a,-.062,.073,.058,.084,.029,0xffc91c,.091);
    });
    if(!calf){
      b.cylinder([k*.163,.185,-.092],[k*.276,.282,-.078],.056,.039,6,horn);
      b.cylinder([k*.276,.282,-.078],[k*.335,.389,-.045],.043,.014,6,0xcda055);
    }
  }
}

function stock(b,t,l,id,calf,nod,turn,leg){
  const [main,mark,,leather]=coats[id];
  const sway=sin(t*1.841)*.016;
  const girth=1+.023*cos(t*2.374);
  const y=1.071+sway*.5;
  if(l===2){
    b.box(0,y,0,.745,.739,1.471,main);
    if(id!==1)b.box(0,y,-.135,.756,.756,.412,mark);
  }else{
    ring(b,0,y,-.082,.804*girth,.826,1.317,main,.321);
    ring(b,0,y+.03,.57,.669*girth,.81,.374,main,.294);
    ring(b,0,y-.027,-.677,.701,.717,.269,main,.298);
    if(id!==1){
      ring(b,0,y,-.109,.82*girth,.842,.33,mark,.319);
      ring(b,0,y+.03,.61,.684*girth,.827,.138,mark,.312);
      for(const s of pair){
        b.box(.4*s*girth,y-.062,s*.071-.104,.043,.32,.541,mark,.016*s);
        b.box(.417*s*girth,y+.173,-.151,.021,.113,.223,main,-.11);
        if(!l)b.box(.417*s*girth,y+.089,-.372,.025,.142,.109,mark,.087);
      }
    }
    if(!calf)cut(b,0,.658,-.393,.388,.291,.448,0xdc8b6b,.331,1.14);
  }
  let i=0;
  for(const s of pair)for(const end of pair){
    const [x,h,z]=leg[i++];
    const hoof=[x,h+.086,z],ankle=[x,h+.256,z-.023],knee=[s*.231,.432,z+end*.057],hip=[s*.224,.981,end*.478];
    const sock=id===1?0xb99a7c:mark;
    if(l>1)b.beam(hoof,hip,.146,sock);
    else{
      b.beam(hip,knee,.222,main,.271,28);
      b.beam(knee,ankle,.142,sock,.171,28);
      b.beam(ankle,hoof,.122,sock,.137,28);
      b.box(x,h+.044,z+.026,.157,.139,.199,boot,0,.018*s);
      if(!l) b.box(x,h+.067,z+.125,.014,.081,.008,ink);
    }
  }
  const tail=.293*sin(t*2.173)+.638*sin(t*3.85)*smooth(.4,1,sin(t*1.18));
  if(l<2){
    const a=[0,y+.239,-.761],m=[tail*.267,y-.149,-.911],tip=[tail*.587,.484+.226*tail*tail,-.937-.146*abs(tail)];
    b.beam(a,m,.067,main);b.beam(m,tip,.046,mark);
    b.beam(tip,[tip[0]+.084*sin(1+t*4),tip[1]-.212,tip[2]-.035],.089,main);
  }
  b.pose(0,1.208+sway,.524,nod,turn,.043*sin(t+.87),1,g=>{
    if(l>1)g.box(0,0,.393,.429,.446,.704,main);
    else{
      ring(g,0,0,.344,.524,.588,.716,main,.358);
      ring(g,0,.026,.599,.419,.476,.25,id===1?main:flour,.349);
      if(!calf)g.at(0,0,.397,0,1,k=>ringer(k,t,nod,leather,l));
    }
    g.pose(0,.041,.733,.173+.04*sin(t*2.048),.074*sin(t*.988),-.096*sin(t*.527),calf?1.173:1,
      f=>head(f,t,l,id,calf));
  });
}

// Main line stationing, signed side offset, heading relative to the
// railway, coat, shoulder scale and offset in the grazing rhythm.
// The first adult and calf look up as the train passes their paddock.
export const grazers=[
  [591.86,-11.764,.662,0,1.074,1.22],
  [594.376,-9.846,2.56,3,.671,5.5],
  [579.871,-12.772,-.829,1,1.02,3.23],
  [570.83,-15.51,2.899,2,.98,7.156],
  [574.235,-17.923,1.114,0,1.075,4.76],
  [546.137,-9.623,1.649,4,1.038,8],
  [541.899,-16.916,1.997,1,1.115,1.84],
  [563.803,-32.373,.369,1,1.025,4.458],
  [561.313,-35.725,-.071,0,1.055,2.221],
  [572.578,-43.432,-1.12,4,1,7.1],
  [1528.688,9.723,-1.196,1,1.113,4.086],
  [1532.685,7.046,-.593,0,.965,2.182],
  [1524.079,11.899,1.181,0,.791,8.198],
  [1507.909,6.94,-1.779,4,1.017,6.742],
  [1504.414,7.885,-2.903,1,1.064,3.489],
  [2383.633,9.576,-1.099,0,1.067,3.419],
  [2374.421,11.33,.871,2,.965,7.41],
  [2377.267,7.91,-2.442,3,.752,4.175],
  [2373.754,7.168,-1.938,1,1.022,1.165]
];

function standing(ctx,data,id,world=false){
  const {atlas,way}=ctx;
  const [s,v,dir,coat,k,shift]=data;
  const f=!world&&way.main.frame(s);
  const [x,,z]=f?f.at(v):[s,0,v],a=f?f.yaw+dir:dir;
  const y=atlas.height(x,z),origin=suite([x,y,z,a]);
  const height=(dx,dz)=>{
    const [u,,w]=origin.p(dx*k,0,dz*k);
    return (atlas.height(u,w)-y)/k;
  };
  const leg=[];
  for(const k of pair)for(const end of pair){
    const u=k*(end===1?.189:.228),w=end*(.542+.076*sin(k*1.957+end+shift));
    leg.push([u,height(u,w)-.039,w]);
  }
  const high=height(0,1.081);
  const calf=k<.851;
  const bend=clamp(1.118-1.528*high-(calf?.173:0),.65,1.384);
  function animate(ctx,t){
    const u=t+shift;
    const passing=world?0:Math.max(...ctx.travel.cars.map(c=>smooth(40,9,abs(c.chain-s))));
    const watch=max(smooth(.39,.91,sin(u*.671+.1*sin(u))),passing);
    const nod=lerp(bend+.065*sin(u*2.294),-.181+.081*cos(u*1.62),watch);
    const toward=world?0:Math.atan2(-v,0)-dir;
    const turn=lerp(.223*sin(u*.878),clamp(mod(toward+PI,tau)-PI,-.586,.586)+.071*cos(u),passing);
    return {nod,turn};
  }
  return {s,x,y,z,a,origin,leg,k,shift,coat,id,bend,calf,animate,world};
}

function studies(ctx,frames,herd){
  const s=herd[0].origin;
  ctx.sites.cow=s;
  ctx.sites.heifer=herd[17].origin;
  const west=(chain,away,z,h)=>{
    const f=ctx.way.main.frame(chain);
    const [x,,v]=f.at(away,0,z);
    return [x,ctx.atlas.height(x,v)+h,v];
  };
  Object.assign(frames,{
    cow:s.camera([3.117,1.381,3.972],[0,.929,.275],34.253),
    copper:s.camera([2.36,1.489,3.136],[.149,1.263,.811],32.651),
    bell:s.camera([1.338,.991,1.137],[0,.952,.873],37.8),
    calf:s.camera([4.373,1.351,5.511],[.106,.845,1.575],34.127),
    flock:s.ortho([.32,1.003,1.305],-54.617,25.161,4.079),
    lea:aim(west(595,-18.726,2.231,2.862),west(588,-8.358,-1.07,.923),42.853),
    alpine:aim(west(593,-15.415,-4.51,1.449),west(593,-7.157,-1.39,.994),44.627),
    grazing:aim(west(599,-19.271,2.515,3.157),west(591,-2.198,.822,1.929),39.945),
    pastureMail:aim(west(592,-24.81,-6.151,4.238),west(588,0,4.354,2.076),43.151),
    shoulder:aim(west(595,-16.212,1.026,1.95),west(591,-9.944,.001,1.252),36.264),
    crest:aim(west(601.426,-16.776,-.124,2.211),west(591,-7.521,.792,2.046),35.235),
    cheek:aim(west(590,-7.153,-.24,1.613),west(591,-11.924,.891,.914),39.054),
    heifer:ctx.sites.heifer.camera([2.63,1.14,2.428],[0,.82,.358],36.56)
  });
}

function rails(ctx,frames){
  const plots=[];
  const {atlas,way}=ctx;
  const site=(s,v)=>{
    const f=way.main.frame(s);
    const [x,,z]=f.at(v),y=atlas.height(x,z);
    return {x,y,z,f};
  };
  function section(pairs,style,size,drinking){
    const path=pairs.map(([s,v])=>{const {x,z}=site(s,v);return [x,z]});
    const prop=staticProp(ctx,'Split rail • wildflowers',b=>{
      railFence(b,atlas,path,style,size,0);
      if(drinking){
        const {x,y,z,f}=site(...drinking);
        const yaw=f.yaw-Q;
        ctx.springGrass={x,z,r:1.497};
        const bank=suite([x,y,z,yaw]);
        b.matrix(bank.matrix,g=>{
          g.box(0,-.202,0,2.169,.478,1.267,0x776350);
          well(g,.732);
        });
        frames.trough=bank.camera([2.194,1.371,3.283],[0,.947,0],39.171);
      }
    });
    const center=site(...pairs[Math.floor(pairs.length/2)]);
    plots.push({prop,center});
  }
  section([[514,-27],[521,-14],[529,-7.65],[548,-6.43],[562,-5.94]],'pale',.96);
  section([[562,-5.94],[571,-6.411],[581,-6.612],[591,-5.949],[602,-4.97],[612,-5.025]],'wire',.924);
  section([[612,-5.025],[614,-10],[605,-10.98],[601,-14],[598.55,-23.85],[594.11,-31.512],[591,-34]],
    'pale',.941,[576.983,-15.117]);
  section([[1492,11.6],[1498,5.21],[1509,4.61],[1521,4.897],[1533,4.818],[1541.91,4.882],[1544.89,12.639]],
    'wire',.841);
  section([[2366,16.416],[2366,6.41],[2371,4.821],[2383,4.487],[2393,4.571],[2398,8.638],[2398,16.62]],
    'wire',.954);
  return view=>{
    for(const {prop,center:{x,y,z}} of plots){
      prop.show(viewDistance(view,x,y,z)<384&&sphereVisible(view.frustum,x,y,z,63.17)&&scaleAt(view,x,y,z)<.48);
    }
  };
}
export function pastures(ctx,frames){
  const fences=rails(ctx,frames);
  const herd=ctx.herd=grazers.map((animal,i)=>standing(ctx,animal,i));
  const prop=dynamicProp(ctx,'Cattle • copper bells',27000);
  studies(ctx,frames,herd);
  function draw(view,t){
    fences(view);
    let total=0;
    prop.draw(b=>{
      for(const q of herd){
        const {x,y,z,a,leg,k,shift,coat,calf}=q;
        if(ctx.cfg.snowCover>.609||viewDistance(view,x,y,z)>435||!sphereVisible(view.frustum,x,y+1,z,2.243))continue;
        const dots=k/scaleAt(view,x,y,z);
        if(dots<1.8)continue;
        const l=dots<10?2:dots<28?1:0;
        const {turn,nod}=q.animate(ctx,t);
        b.at(x,y,z,a,k,g=>stock(g,t+shift,l,coat,calf,nod,turn,leg));
        total++;
      }
    });
    ctx.stats.grazing=total;
  }
  return {draw};
}
