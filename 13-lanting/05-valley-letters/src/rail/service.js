// A reversible, seekable half-hour. Units are story seconds from the
// postman's first morning call, NOT refresh ticks or metres of scenery.
// The two trains share the trunk and only pass on the Winteregg loop.
import {abs,min,clamp,mod,ease} from '../core/math.js';
import {trainPose} from './motion.js';
import {liftPose} from './rope.js';

export const CYCLE=1800;
export const DEP=337;
export const UP=[DEP,DEP+292,DEP+341,DEP+660];
export const DN=[DEP,DEP+312,DEP+353,DEP+660];
export const AIR=[35,275,382,622];
export const MOVES={
  intake:[-98,-74],transfer:[282,322],arrival:[1005,1026],collect:[1036,1053]
};
export const oneDay=24*60;
const gain=u=>u*u*u*(1-.5*u);

// Integrate a cubic speed ramp. Velocity and acceleration vanish at
// the platforms. This closed form stays exactly reversible when a
// camera cuts to yesterday, or a viewer scrubs across the passing point.
export function journey(t,start,end,left,right,a=18,b=22){
  const n=end-start;
  const speed=(right-left)/(n-(a+b)*.5);
  if(t<=start||t>=end)return {s:t<=start?left:right,speed:0,accel:0};
  if(t<start+a){
    const u=(t-start)/a;
    return {s:left+a*speed*gain(u),speed:speed*ease(u),accel:speed*6*u*(1-u)/a};
  }
  if(t>end-b){
    const u=(end-t)/b;
    return {s:right-b*speed*gain(u),speed:speed*ease(u),accel:-speed*6*u*(1-u)/b};
  }
  return {s:left+(t-start-.5*a)*speed,speed,accel:0};
}

function stop(t,arrive,depart,s,place,direction){
  const open=clamp(min((t-arrive-1.47)/2.13,(depart-t-2.564)/2.468));
  return {place,s,arrive,depart,open,speed:0,accel:0,direction,
    wait:depart-t,dwell:t-arrive,remaining:depart-t,next:place};
}
function run(t,a,b,x,y,from,to,lift=false){
  const progress=journey(t,a,b,x,y,...(lift?[12,17]:[18,22]));
  return {...progress,direction:Math.sign(y-x),place:null,open:0,
    arrive:b,depart:a,remaining:b-t,run:t-a,distance:abs(progress.s-y),next:to,last:from};
}

// Cycle boundaries are in the middle of the terminal layovers.
// A and B keep their respective platform faces at Winteregg in BOTH
// directions. At the two ends everyone uses the same platform.
export function railRun(way,seconds,id=0){
  const [gr,w,m]=way.route.stops;
  const t=mod(seconds-DEP+120+id*900,CYCLE)-120;
  const forward=t<780;
  const u=forward?t:t-900;
  const [from,to]=forward?[gr,m]:[m,gr];
  const [left,right]=forward?['upper','village']:['village','upper'];
  const k=forward?1:-1;
  const a=(forward?UP:DN)[1]-DEP;
  const b=(forward?UP:DN)[2]-DEP;
  let track;
  if(u<0)track=stop(u,-240,0,from,left,k);
  else if(u<a)track=run(u,0,a,from,w,left,'winter');
  else if(u<b)track=stop(u,a,b,w,'winter',k);
  else if(u<660)track=run(u,b,660,w,to,'winter',right);
  else track=stop(u,660,900,to,right,k);
  const {place,s}=track;
  const chain=s;
  if(id===1)track.s=way.siding(s);
  const side=place==='winter'&&id===1?-1:1;
  const path=id===1?way.branch:way.main;
  const phase=mod(seconds,CYCLE);
  return {...track,id,chain,side,pose:trainPose(path,track.s,id===0),
    loaded:id===0&&phase>=MOVES.transfer[1]&&phase<MOVES.arrival[0],
    post:id===0,destination:track.direction>0?'village':'upper',
    service:id?'102':'101'};
}
export function cableRun(line,seconds,t=seconds,wind=1){
  const h=mod(seconds,900);
  const [start,end,back,home]=AIR,n=line.length;
  let result;
  if(h<start)result=stop(h,home-900,start,0,'lower',1);
  else if(h<end)result=run(h,start,end,0,n,'lower','upper',true);
  else if(h<back)result=stop(h,end,back,n,'upper',h<end+37?1:-1);
  else if(h<home)result=run(h,back,home,n,0,'upper','lower',true);
  else result=stop(h,home,start+900,0,'lower',h<home+56?-1:1);
  const phase=mod(seconds,CYCLE);
  const pose=liftPose(line,result.s,t,wind,result.speed,result.accel);
  const mail=phase>=CYCLE+MOVES.intake[1]||phase<MOVES.transfer[0];
  return {...result,pose,side:1,loaded:mail,post:mail};
}

export function timetable(way,line){
  const [gr,w,m]=way.route.stops;
  function at(seconds,clock=seconds,wind=1){
    const cars=[railRun(way,seconds),railRun(way,seconds,1)];
    const lift=cableRun(line,seconds,clock,wind);
    const phase=mod(seconds,CYCLE);
    const minutes=mod(7*60+45+seconds/60,oneDay);
    return {seconds,phase,minutes,cars,lift};
  }
  function when(s,back=false,id=0){
    if(id==='lift'){
      const times=back?AIR.slice(2):AIR.slice(0,2);
      return timeAt(s,...times,back?line.length:0,back?0:line.length,12,17);
    }
    const [a,b,c,d]=back?DN:UP;
    const time=((s<w)!==back)?timeAt(s,a,b,back?m:gr,w):timeAt(s,c,d,w,back?gr:m);
    return time+900*(back?1-id:id);
  }
  function event(name){
    const moments={church:2,lower:11,air:144,upper:292,load:313,platform:327,ride:513,
      brook:when(1361),winter:661,meeting:651,arches:when(2321),village:1002,mail:1038,
      home:1099,back:1457,night:1747};
    return moments[name]??0;
  }
  return {at,when,event};
}
function timeAt(s,a,b,u,v,r=18,q=22){
  if(s===u)return a;
  if(s===v)return b;
  let lo=a,hi=b;
  for(let i=0;i<39;i++){
    const t=.5*(lo+hi);
    const x=journey(t,a,b,u,v,r,q).s;
    if((x<s)===(u<v))lo=t;else hi=t;
  }
  return .5*(lo+hi);
}
