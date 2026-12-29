// Small control set shared with the 岚汀 art studio. Service time is a
// second clock. A fixed view of a bridge should compare the same train
// over the same sleepers, whether the wind sample is at 0 s or 5 s.
import {places} from './places.js';
import {lightAt,sunAt} from '../time/light.js';

export const studies=[
  ['street','村心',[.465,.248,.041,.121]],['eye','雪峰',[.678,.747,.147,.17],true],
  ['shop','木屋',[.24,.38,.47,.34]],['alongside','猫与孩子',[.238,.144,.488,.565]],
  ['cover','瀑布与钟楼',[.205,.243,.59,.476],true],
  ['church','钟楼',[.245,.337,.456,.354]],['postLT','邮筒',[.181,.253,.537,.415]],
  ['lowerLift','一号塔',[.249,.323,.488,.425]],
  ['loggia','换乘站',[.21,.298,.589,.421]],['mailGr','邮袋',[.161,.28,.509,.403]],
  ['base','铁桥',[.346,.519,.325,.446]],['double','会车',[.278,.334,.529,.446]],
  ['swing','秋千',[.169,.632,.669,.326]],['heifer','牧场',[.272,.218,.424,.521]],
  ['squareM','站前',[.286,.221,.472,.494]],['handover','回信',[.246,.247,.54,.531]]
];
function mark(g,shot){
  const names=studies.map(q=>q[0]);
  return names.includes(shot.view)?shot.view:names.find(k=>
    Object.entries(shot.camera).every(([f,v])=>Math.abs(g.frames[k][f]-v)<.000001));
}
function pin(g,shot){
  const key=mark(g,shot);
  for(const [place,row] of places.entries()){
    const view=row.views.findIndex(q=>q[0]===key);
    if(view!==-1)return {place,view,phase:row.views[view][2]};
  }
  return {place:7,view:1,phase:1397};
}
function clock(morning,sun){
  let lo=morning?0:12.75,hi=morning?12.75:24;
  for(let i=0;i<20;i++){
    const mid=(lo+hi)/2;
    if((sunAt(mid)<sun)===morning)lo=mid;else hi=mid;
  }
  return (lo+hi)*.5;
}
export function proof(g,shot,p=null){
  const {phase,place,view}=pin(g,shot);
  const morning=place<4,hour=clock(morning,g.cfg.sun);
  const light={...lightAt(hour),morning:+morning,sun:g.cfg.sun,wind:g.cfg.wind};
  Object.assign(g.cfg,light);
  g.serviceTime=phase;
  g.minutes=hour*60;
  if(p){
    Object.assign(p.state,{phase,place,view,light,hour,seconds:shot.time,followHour:false,
      paused:true,mark:null,auto:false});
    Object.assign(p.camera,shot.camera);
    p.dirty();
  }
}
