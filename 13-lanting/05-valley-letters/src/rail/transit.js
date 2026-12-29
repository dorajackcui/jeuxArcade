import {smooth,lerp,atan2} from '../core/math.js';
import {trainPose,at} from './motion.js';
import {liftPose} from './rope.js';
import {MOVES,CYCLE} from './service.js';

export const postbag={x:.356,y:.962,z:-1.172,yaw:2.966,size:1.012};

// Fixed receivers, measured off the *stopped* vehicles. Use the same
// coordinates for the level transfer beds, the rising tram and its rails.
// The change in heading is deliberately visible to passengers in the hall.
export function receivers(way,line){
  const lower=liftPose(line,0).matrix;
  const upper=liftPose(line,line.length).matrix;
  const parked=i=>trainPose(way.main,way.route.stops[i]).trailer.matrix;
  const track=parked(0),dock=parked(2);
  const into=track.clone().invert();
  const [u,h,v]=at(into,...at(upper,0,-3.361));
  const [a,,b]=at(into,...at(upper,1,-3.361));
  const corner=(.29-v)/(b-v);
  const end=u+corner*(a-u);
  const turn=atan2(b-v,a-u);
  const rise=x=>lerp(h+.138,.945,smooth(21.4,8.8,x));
  const hold=6.316;
  const {intake:[start,loaded],transfer:[land,sent],arrival:[arrive,pier],collect:[take,walk]}=MOVES;
  const enter=CYCLE+start;
  const change=CYCLE+loaded;
  const bed=(matrix,x,y=0,z=0,yaw=0)=>({matrix,x,y,z,yaw});
  function equipment(t){
    const haul=smooth(297,316,t)-smooth(328,353,t);
    const shuttle=lerp(end,3.38,haul);
    const crane=bed(track,shuttle,rise(shuttle),.29,
      -turn*(1-smooth(292,297,t)+smooth(353,359,t)));
    const shift=3.38*(smooth(316,sent-1.5,t)-smooth(sent,sent+4,t));
    return {crane,shift};
  }

  function shipment(t){
    if(t>=enter&&t<change){
      const x=lerp(11.15,0,smooth(enter,change-1.8,t));
      return {...bed(lower,x,-3.361+.138*smooth(change,change-1.8,t)),place:'intake'};
    }
    if(t>=land&&t<sent){
      if(t<292){
        const x=corner*smooth(land+1.5,292,t);
        return {...bed(upper,x,-3.361+.138*smooth(land,land+1.5,t)),place:'unload'};
      }
      const {crane,shift}=equipment(t);
      return {...crane,x:crane.x-shift,y:crane.y-.138*smooth(sent-1.5,sent,t),
        place:t<297?'turn':t<316?'up':'load'};
    }
    if(t>=arrive&&t<walk+49){
      const x=hold*smooth(arrive+1.5,pier,t)+6.19*smooth(walk+23,walk+49,t);
      return {...bed(dock,x,.807+.138*smooth(arrive,arrive+1.5,t),.29),
        place:'depot',collected:t>=take};
    }
    return null;
  }
  // A single address for the camera, audio and the postman. Each change
  // of hands has one and only one owner and an exactly shared end pose.
  function locate(state){
    const {lift,cars:[train],phase:t}=state;
    if(lift.loaded)return {...bed(lift.pose.matrix,0,-3.361),place:'air'};
    if(train.loaded)return {...bed(train.pose.trailer.matrix,0,.807,.29),place:'train'};
    return shipment(t);
  }
  function position(q,p=0,y=0,r=0){
    if(!q)return null;
    const c=Math.cos(q.yaw),s=Math.sin(q.yaw);
    return at(q.matrix,q.x+p*c+r*s,q.y+y,q.z+r*c-p*s);
  }
  return {lower,upper,track,dock,corner,end,rise,hold,turn,position,locate,shipment,equipment};
}
