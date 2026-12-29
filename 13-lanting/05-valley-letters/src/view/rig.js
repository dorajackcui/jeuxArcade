import {aim,eyeOf,distance,pose} from './frames.js';
import {outfit,fromCabin} from '../rail/shots.js';
import {at} from '../rail/motion.js';
import {smooth,deg,max,min,clamp,lerp,sin,cos,mod} from '../core/math.js';

// For a set-up on a moving body there is one source of truth for the
// placement of windows, blades, benches and the lens. Stage cameras can
// also be frozen to a particular chainage, letting the train pass them.
export function handheld(car,rig){
  const {forward,rear,center}=car.pose;
  const riding=(matrix,eye,point,fov)=>aim(at(matrix,...eye),at(matrix,...point),fov);
  const lead=car.direction===1?forward:rear;
  const a=center.at;
  switch(rig){
    case 'drive':return riding(lead.matrix,[.049,2.184,12.693],[-.063,2.232,18.587],56);
    case 'back':return riding(rear.matrix,[.049,2.184,12.693],[-.063,2.232,18.587],56);
    case 'left':return riding(forward.matrix,[-.546,2.127,9.118],[-5.667,2.227,9.014],59.83);
    case 'right':return riding(forward.matrix,[.479,2.104,9.117],[5.332,2.032,9.011],61.36);
    case 'rearWindow':return riding(rear.matrix,[.493,2.071,9.117],[4.312,2.031,9.019],62.37);
    case 'wideSill':return riding(forward.matrix,[.788,2.152,9.142],[7.541,2.062,8.767],56.87);
    case 'child':return riding(rear.matrix,[-.763,2.046,6.721],[.861,1.712,5.136],52.62);
    case 'flyover':return aim(a(19.873,19.762,-26),a(0,1.975,1.016),46.37);
    case 'rush':return aim(a(4.568,4.308,-32.771),a(.138,3.722,-6.42),46.834);
    case 'overWire':return aim(a(3.411,6.476,-13.715),a(.19,3.664,13.966),47.364);
    case 'frontLight':return riding(forward.matrix,[3.477,2.057,17.787],[-.19,1.948,13.432],33.462);
  }
  const frames={};
  outfit(frames,car.pose,car.side);
  return frames[rig];
}
export function lookout(lift,rig){
  const a=lift.pose.local;
  switch(rig){
    case 'viewGr':return aim(a(-1.714,1.712,4.038),a(-5.428,1.431,7.737),54.223);
    case 'glass':return aim(a(.549,1.692,-4.672),a(1.073,.226,-7.849),60);
    case 'tether':return aim(a(1.129,1.638,4.127),a(.742,2.711,7.527),57);
    case 'east':return aim(a(1.599,1.571,-3.717),a(3.37,1.126,-4.537),53.467);
    case 'pendulum':return aim(a(17.713,6.679,10.231),a(1.175,2.571,.371),46.87);
    case 'rise':return aim(a(31.981,7.612,12.977),a(-.769,3.143,-1.818),39.714);
    case 'freight':return aim(a(4.694,-1.337,4.613),a(.162,-2.26,-.111),44.682);
    case 'alps':return aim(a(2.053,1.704,-4.342),a(5.48,.687,-7.457),59.246);
  }
  const frames={};
  fromCabin(frames,lift.pose);
  return frames[rig];
}

// While the cabin is in a station, follow the platform or the meadow
// beside the machinery. Ease out by distance so the view is reversible,
// including on a return trip or after scrubbing. The eye stays put.
export function windowSeat(lift,seat,length,aspect){
  const view=lookout(lift,seat);
  if(seat==='platformHorizon'){
    const f=smooth(66,4.8,lift.s);
    return gaze(view,-f*(62.48+7.512*smooth(1.37,.54,aspect)),-12.81*f);
  }
  if(seat==='glass'){
    const f=smooth(79,7,lift.s);
    return gaze(view,95.82*f,-21.3*f);
  }
  if(seat==='viewGr'){
    const f=smooth(48,1.5,length-lift.s);
    return gaze(view,-57.66*f,3.65*f);
  }
  return view;
}

export function locationFrames(g){
  const {loggia:q,village:m,office:o}=g.sites;
  const fixed=(s,view)=>handheld(g.service.at(g.service.when(s)).cars[0],view);
  const sky=(s,view)=>lookout(g.service.at(g.service.when(s,false,'lift'),3.25,0).lift,view);
  Object.assign(g.frames,{
    parallel:g.sites.winter.ortho([1.351,2.469,.547],-49,60,41.313),
    hub:q.ortho([11.52,2.917,2.231],138,29.38,62.7),
    loggia:q.ortho([10.06,2.145,5.921],36,25.3,60.6),
    mailGr:q.camera([5.385,2.816,-4.316],[.745,1.735,.484],40.72),
    stairGr:q.camera([15.91,1.002,38.183],[13.71,2.544,22.888],42.755),
    waitingGr:q.ortho([12.96,3.175,10.866],48,31.536,58.445),
    windowGr:q.camera([13.634,2.114,7.725],[5.877,2.522,11.263],46.73),
    lobbyM:m.camera([-11.849,6.279,35.821],[-4.331,7.096,28.785],55.615),
    south:m.camera([-6.556,6.053,38.628],[-7.285,6.727,66.171],46.731),
    perron:m.camera([-5.212,5.331,70.849],[-11.723,5.387,107.868],42.816),
    bridgeStreet:m.camera([-5.26,4.68,85.163],[-6.473,6.697,36.112],42.47),
    town:m.ortho([-4.046,11.597,95.71],72.633,41.88,136.59),
    lowerLift:sky(56.32,'carrier'),tower:sky(340.307,'spindle'),
    treeLine:sky(1019.72,'carrier'),overheadGr:sky(1255,'ridgeMail'),
    firstBridge:fixed(537,'siding'),leftBank:fixed(1361.31,'press'),
    lowBridge:fixed(1361.31,'under'),rushes:fixed(1361.31,'upstream'),
    lastBridge:fixed(4057,'under'),ravine:fixed(2321,'raised'),
    viaduct:fixed(2485.2,'raised'),stone:fixed(2321,'arch'),
    hillside:fixed(1786.4,'mailtrain'),
    grove:fixed(1784,'surround'),steeples:fixed(2379,'coach'),
    morningTide:aim([22.1,791.927,-1377.27],[-1.08,813.583,-1269.602],52.427),
    twin:pose(-986.7,1647.955,2236,43,31,161),
    sideLane:pose(-988.275,1656.775,2234.215,54,22.7,31.22,0,1.05),
    rose:pose(-1037.66,1658.42,2250,38,19,39.5,0,.176),
    closeCat:pose(-1007.98,1653.275,2240.33,-144,31.8,15.876),
    climb:aim([15.243,793.331,-1367.441],[-24.366,840.565,-1215.597],51),
    mailStreet:o.camera([-2.783,1.418,13.543],[1.627,2.512,4.362],49.14)
  });
}

// Change field of view with the eye *fixed*. This matters in cabins,
// where dollying back half a metre can land the camera inside a bench.
export function widen(p,factor){
  return {...p,lens:p.lens*factor,span:p.span*factor};
}
export function gaze(p,yaw,alt,zoom=1){
  const a=(p.yaw+yaw)*deg,e=clamp(p.alt+alt,-88.7,88.7)*deg;
  const point=eyeOf(p),d=distance(p);
  return pose(point[0]-d*cos(e)*sin(a),point[1]-d*sin(e),point[2]-d*cos(e)*cos(a),
    a/deg,e/deg,p.span*zoom,p.lens*zoom,p.focus);
}

// Gentle rotation around the subject and a sideways dolly, measured in
// fractions of the picture height. Starting and ending at rest is optional.
export function drift(p,u,[orbit=0,crane=0,scale=1,slide=0,tilt=0,pan=0,pitch=0],soft=.47){
  const s=lerp(u,smooth(0,1,u),soft)-.5;
  const a=deg*p.yaw;
  const q={...p,yaw:p.yaw+s*orbit,alt:p.alt+s*crane,
    x:p.x+s*p.span*slide*cos(a),y:p.y+s*p.span*tilt,z:p.z-s*p.span*slide*sin(a)};
  if(pan||pitch)return gaze(q,s*pan,s*pitch,scale**s);
  return widen(q,scale**s);
}
export function combine(a,b,u){
  const angle=mod(b.yaw-a.yaw+180,360)-180;
  return pose(lerp(a.x,b.x,u),lerp(a.y,b.y,u),lerp(a.z,b.z,u),a.yaw+angle*u,
    lerp(a.alt,b.alt,u),a.span*(b.span/a.span)**u,lerp(a.lens,b.lens,u),lerp(a.focus,b.focus,u));
}

// In narrow frames keep the letter, not necessarily the centre of a
// wide frame. Pan toward the grazing calf and track the passing cabin.
// At a fixed lookout switch marks rather than dollying through the firs.
const guides={
  stampLT:[1.917,-1.31], 'lift/ridgeMail':[1.43,7.4],
  terraceGr:[1.41,-6.45],crest:[1.59,6.67],blacknose:[1.646,3.874],
  double:[1.626,-5.821,3.73],delivery:[1.567,-5.267],
  pickup:[1.613,-3.18],handover:[1.881,-1.46],alongside:[1.886,0],
  walkGr:[1.526,0],stepM:[1.713,-1.56],walkM:[1.627,0],postLT:[1.84,1.41],
  heifer:[1.696,2.07,-.27],mailGr:[1.581,10.512],overheadGr:[1.604,1.7],
  'lift/platformHorizon':[1.393,7.512],lowerLift:[1.398,0]
};
export function frameFor(p,aspect,name,u=.5){
  if(aspect>=1.37)return p;
  const narrow=smooth(1.37,.54,aspect);
  if(!p.lens)return widen(p,max(1,1.151/aspect));
  if(name==='eye'&&aspect<.925){
    return pose(-991.959,1657.056,2234.707,-91,-4,37.975,1.41);
  }
  if((name==='cover'||name==='morningTide')&&aspect<.84){
    return aim([20.01,790.97,-1385.34],[-20.513,817.33,-1245.83],Math.min(76,64.784+Math.max(0,.56-aspect)*28));
  }
  let [scale,pan,pitch=0]=guides[name]||[1.453,0];
  if(name==='lowerLift')pan=lerp(-13.283,18.764,u)+4.23*u*u;
  if(name==='stepM')pan=lerp(.851,-9.557,u);
  if(name==='walkM')pan=lerp(3.449,-10.773,smooth(.06,.989,u));
  const n=lerp(1,scale,narrow)*min(1.192,max(1,.539/aspect));
  const f=min(n,max(1,2.162/p.lens));
  return pan||pitch?gaze(p,pan*narrow,pitch*narrow,f):widen(p,f);
}
export function shot(g,name,state,time,amount=.5){
  const [kind,id,n]=name.split('/');
  if(kind==='car')return handheld(state.cars[Number(n)||0],id);
  if(kind==='lift')return lookout(state.lift,id);
  if(kind==='bird')return g.flying(Number(id),time,Number(n)||1.23);
  if(kind==='ride')return g.swing.riding(time);
  return g.frames[name];
}
