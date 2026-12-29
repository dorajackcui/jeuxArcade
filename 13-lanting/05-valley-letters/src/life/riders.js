import {PI,cos,sin,smooth,hypot} from '../core/math.js';
import {suite} from '../stations/kit.js';
import {walk,flight} from './route.js';
import {stairTop,stairLow,upperFloor} from '../stations/terminus.js';
import {height as villageHeight} from '../town/gruebi/terrain.js';
import {WEST,SOUTH} from '../land/atlas.js';
import {viewDistance} from '../core/spatial.js';

const Q=PI*.5;
const seats=[
  [1.121,1,.81],[2.19,-1,.81],[3.221,1,.596],[6.744,1,.596],[7.763,-1,.596],
  [8.857,1,.891],[9.774,-1,.891],[10.712,1,.891],[11.697,-1,.891]
];
const railway=[
  [[0,1,'sea',.926],[1,1,'poppy',.853],[3,-1,'old',.964],[4,-1,'scout',.803],
    [5,-1,'sky',.83],[8,1,'rose',.971]],
  [[1,-1,'fern',.916],[3,1,'plum',.91],[5,-1,'porter',.965],[7,1,'rain',.96]],
  [[1,1,'porter',.967],[3,-1,'plum',.893],[4,1,'sky',.86],[6,1,'old',.936],[8,-1,'sea',.88]],
  [[0,-1,'rose',.98],[1,1,'guard',.956],[4,-1,'rain',.82],[6,-1,'fern',.909],[7,-1,'poppy',.963]]
];
function carriage(play,t,u,index,driver,brake){
  const car=suite(u.matrix);
  if(driver){
    // The left-hand lever is separate from the passenger's sight line.
    const seat=car.child(-.703,1.004,13.094);
    play(seat,'driver',{sitting:true,nod:.043+.12*brake,lean:.036+.089*brake,turn:.046,
      hands:[[-.116,.58,.433],[.087,.822,.617]]},.977,index);
  }
  for(const [j,k,dye,size] of railway[index]){
    const [z,d,base]=seats[j],offset=3.841*j+.711*index;
    const seat=car.child(k*.774,base+.545-.487*size,z+.074*d,d<0?PI:0);
    const glance=smooth(-.71,.246,sin(t*.349+offset));
    const watch=.927*glance*d*k;
    const nap=dye==='old'?.346*smooth(-.247,.551,sin(.47*t+offset)):0;
    play(seat,dye,{sitting:true,nod:.071-.122*glance+nap,turn:.17*d*k+watch,
      tilt:.075*sin(t*.623+offset)-nap*.543,lean:-.028,
      hands:[[-.131,.744,.309],[.182,.741,.341]]},size,offset);
  }
}
function gondola(play,state,t){
  const s=suite(state.pose.matrix);
  for(const [i,[k,z,dye,a]] of [
    [1,2.52,'old',.989],[-1,-2.648,'poppy',.945],[-1,1.992,'sky',.746],[1,-2.19,'porter',.956]
  ].entries()){
    play(s.child(k*1.691,.496-.479*a,z,-k*Q),dye,{
      sitting:true,turn:.32*k+.352*sin(t*.633+4*i),nod:.068*cos(t*.37+11*i)
    },a,4*i);
  }
  play(s.child(-1.174,.013,4.38,0),'sea',{turn:-.353-.47*sin(.171*t),nod:-.212},.982,.51);
  play(s.child(.633,.016,4.661,.32),'guard',{turn:-.414-.683*sin(.427*t),nod:.249,
    hands:[[.004,.989,.349],[.32,1.02,.392]]},1.032,2.11);
}

// One red cap, one straw hat. Their movements share fixed marks with
// both vehicles. This keeps a through passenger on the same floor as
// they switch from a hanging cabin to a waiting railcar.
export function travellers(ctx,child){
  const {lower:l,upper:u,loggia:g,village:m}=ctx.sites;
  const scale=child?.706:.952;
  const side=child?1:-1,c=side*.38;
  const delay=child?0:1.774;
  const aboard=[-1.437,.019,c-.172,child?-1.863:-1.372];
  const train=[.729,.602,5.052+c,Q+(child?.23:-.181)];
  const tag=(s,...p)=>s.child(...p);
  const walkIn=walk(l,[
    [-3,child?7.842:8.764,.022,-.929+c,-Q],
    [6,child?7.842:8.764,.022,-.929+c,-Q],
    [8.736,4.919,.023,c*.36,-Q],
    [10.811,2.313,.019,c,-Q],
    [13.996,...aboard]
  ],{scale});
  const get=(time,s,x,y,z,yaw)=>[time,...g.inside(...s.p(x,y,z)),yaw+s.yaw-g.yaw];
  const first=suite(ctx.service.at(320).cars[0].pose.rear.matrix);
  const transfer=walk(g,[
    get(278.521,u,...aboard),get(279.669,u,...aboard.slice(0,3),Q),
    get(283.364,u,2.656,.017,c,Q),
    [294.438,25.631-c,.568,6.445,-.296],
    [295.735,24.837,.568,7.321+c,-Q],
    [309.282,9.13,.564,6.995+c,-Q],
    [310.615,8.586+c,.569,8.197],
    [313.225,8.587+c,.581,11.373,0],
    [315.8,6.242,.572,12.433-c,-1.194],
    [318.473,3.307,.562,13.527-c,-Q],
    get(319.928,first,-1.437,.602,train[2],Q),
    get(322.183,first,...train)
  ],{scale});
  const last=suite(ctx.service.at(1003).cars[0].pose.rear.matrix);
  const start=[1002.522,...m.inside(...last.p(...train)),train[3]+last.yaw-m.yaw];
  const lane=[[-7.607,39.221],[-8.992,39.627],[-10.745,39.779],[-12.155,39.913],[-13.522,41.018],[-15.44,45.95],[-18.95,62.05],
    [-23.19,79.52],[-26.83,94.67],[-30.95,114.23],[-34.61,134.9],[-42.07,161.58],
    [-46.93,174.31],[-50.46,182.81],[-56.46,192.88],[-65.3,206.1],[-76.08,221.85],
    [-84.94,234.93],[-93.66,249.47],[-97.25,257.42],[-101.5,268.82],[-104.42,278.91]];
  const quarter=(x,z)=>m.inside(WEST+x,1651,SOUTH+z);
  for(const [x,z] of [[-13.233,-18.541],[-17.063,-10.717],[-19.735,-5.135],[-23.2,2.03],
    [-23.887,4.193],[child?-23.838:-24.984,5.775],[child?-23.716:-24.297,child?7.118:8.691]]){
    const [a,,b]=quarter(x,z);
    lane.push([a,b]);
  }
  let time=1109.433;
  const town=lane.map(([x,z],i)=>{
    const width=i>=lane.length-7?0:i<4?c*.56:c;
    if(i){
      const [a,b]=lane[i-1];
      time+=hypot(a-x,b-z)/1.078;
    }
    return [time,x+width,0,z,i===lane.length-1?2.492:null];
  });
  const exit=walk(m,[
    start,[1004.296,...start.slice(1,4),Q],
    [1007.042,2.869,.562,-5.106-c,Q],
    [1008.736,4.638+c,.562,-4.252,0],
    [1025.76,4.618+c,.562,15.431,0],
    [1029.115,5.818+c,.562,stairLow,0],
    [1044.986,5.818+c,upperFloor,stairTop,0],
    [1046.446,5.631+c,upperFloor,31.184,-.281],
    [1047.56,4.673,upperFloor,31.586+c,-Q],
    [1052.348,-.621,upperFloor,31.222+c,-Q],
    [1054.167,-2.181,upperFloor,29.683+c,-1.982],
    [1057.323,-5.484,upperFloor+.021,29.117+c,-Q],
    [1060.527,-8.311,4.711,29.117+c,-Q],
    [1061.924,-8.511+c*.331,4.738,30.477,0],
    [1065.201,-8.513+c*.331,4.762,33.557,0],
    [1068.546,-8.448+c,4.626,37.776,0],
    [1071.758,-6.826+c,4.732,40.485,1.186],
    [1075.453,-3.115+c,4.909,40.812,2.789],
    [1078.836,-2.762+c,4.913,38.917,PI],
    [1102.607,-2.762+c,4.913,38.917,PI],
    [1104.391,-3.109+c,4.913,40.076+c,-1.212],
    [1106.861,-5.061,4.902,39.832+c,-Q],
    ...town,[1805,...town.at(-1).slice(1)]
  ],{scale});
  return state=>{
    const p=state.phase-delay;
    let result;
    if(p<13.996)result=walkIn(p);
    else if(p<278.521)result={site:tag(suite(state.lift.pose.matrix),...aboard)};
    else if(p<322.183)result=transfer(p);
    else if(p<1002.522)result={site:tag(suite(state.cars[0].pose.rear.matrix),...train)};
    else result=exit(p);
    if(!result)return null;
    if(p>=1106.861){
      const [x,,z]=result.site.p();
      const s=p>=1109.433?1:smooth(1106.861,1109.433,p);
      const inner=hypot(x-WEST,z-SOUTH);
      const h=ctx.atlas.height(x,z)+.027;
      const q=inner<51?1644+villageHeight(x-WEST,z-SOUTH)*3.5+.131:
        h*s+(1-s)*m.p(result.x,4.923-.291*s,result.z)[1];
      const d=result.site.yaw;
      result.site=suite([x,q,z,d]);
      const at=v=>ctx.atlas.height(x+sin(d)*v,z+cos(d)*v);
      result.base.grade=(at(.43)-at(-.43))/.86;
    }
    const look=child?.318:-.286;
    const glance=smooth(10,11,p)-smooth(12,13,p)+smooth(34,37,p)-smooth(42,44,p)+
      smooth(634,637,p)-smooth(645,649,p);
    const wave=child?glance:0;
    const head=(child?-.148:.077)+.084*sin(state.seconds*.613);
    const holding=p>323&&p<1001&&!child;
    const pose={...result.base,turn:(p<279||holding?look:0)-.645*glance,
      nod:head,wave,tilt:.041*cos(p*.816),lean:-.032*wave,
      hands:holding?[[.046,1.648,.36],null]:null};
    if(p>=1029.115&&p<=1044.986)Object.assign(pose,flight(27,(stairTop-stairLow)/scale,
      (upperFloor-.563)/scale,(p-1029.115)/15.871));
    if(p>time-.56){
      const hi=smooth(time-.56,time+1.025,p);
      const reach=child?hi*(.72+.28*sin(p*.27)):0;
      pose.lean=.496*reach;
      pose.nod+=hi*(child?.591:.397);
      pose.turn=child?-.229:-.134;
      pose.drop=.289*reach;
      if(!child){pose.lean=.116;pose.tilt=-.095}
      if(child)pose.hands=[[-.123,.686+.068*cos(p*2.24),.685,reach],[.209,.561,.329,reach]];
    }
    return {site:result.site,pose,p,scale,dye:child?'girl':'cream'};
  };
}

export function riders(cast,ctx,frames){
  const village=suite([WEST,1651,SOUTH]);
  frames.underSign=village.camera([-21.263,1.426,11.533],[-23.623,.131,7.134],44.225);
  frames.returning=village.camera([-20.592,1.016,9.751],[-23.797,.067,7.173],33.612);
  frames.alongside=village.camera([-21.741,.041,7.844],[-23.421,-.289,6.911],39.511);
  const pair=[travellers(ctx,false),travellers(ctx,true)];
  const {loggia:g,village:m,lower:l}=ctx.sites;
  ctx.family=pair;
  cast.cue((play,state,t,view)=>{
    if(viewDistance(view,...state.lift.pose.local(0,0,0))<254)gondola(play,state.lift,t);
    for(const [j,unit] of state.cars.entries()){
      if(viewDistance(view,...unit.pose.center.p)>283)continue;
      const brake=smooth(.012,.32,-unit.accel*unit.direction);
      carriage(play,t,unit.pose.forward,j*2,unit.direction===1,brake);
      carriage(play,t,unit.pose.rear,j*2+1,unit.direction===-1,brake);
    }
    for(const who of pair){
      const q=who(state);
      if(q)play(q.site,q.dye,q.pose,q.scale,q.scale*11);
    }
  });
  Object.assign(frames,{
    boardingL:l.camera([3.973,1.352,-3.269],[3.292,1.044,.201],48.217),
    boardGr:g.camera([3.137,2.173,17.368],[2.753,1.61,13.639],44.368),
    stepGr:g.camera([22.339,2.017,-1.025],[25.48,1.681,-4.662],42.776),
    concourse:g.camera([12.326,2.264,4.401],[14.016,1.563,6.714],49.125),
    stepM:m.camera([2.537,1.757,1.357],[3.74,1.588,-4.521],42.441),
    reunion:m.camera([-7.104,6.674,41.169],[-2.266,6.691,37.453],48.536)
  });
}
