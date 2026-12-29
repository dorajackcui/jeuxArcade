import * as T from 'three';
import {cos,atan2,hypot} from '../core/math.js';
import {alignment,gap} from '../core/path.js';

// Cut a fixed length chord out of a track of arbitrary curvature. A coach
// pivots about the shared Jacobs bogie. Neither body stretches in a bend.
export function chord(path,s,length){
  const start=path.locate(s),sign=Math.sign(length);
  let next=s+length;
  for(let j=0;j<3;j++){
    const end=path.locate(next);
    next+=length-sign*gap(start,end);
  }
  return next;
}
export function basis(p,q){
  const [x,y,z]=p,u=q[0]-x,v=q[1]-y,w=q[2]-z;
  const yaw=atan2(u,w),pitch=-atan2(v,hypot(u,w));
  const matrix=new T.Matrix4().makeRotationFromEuler(new T.Euler(pitch,yaw,0,'YXZ'));
  matrix.setPosition(x,y,z);
  return {p,yaw,pitch,matrix};
}
export function mount(frame){
  const {x,y,z,pitch,yaw}=frame;
  return new T.Matrix4().makeRotationFromEuler(new T.Euler(pitch,yaw,0,'YXZ')).setPosition(x,y,z);
}
export function at(matrix,x=0,y=0,z=0){
  const m=matrix.elements;
  return [m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14]];
}

// Set the spring-loaded bow height at the rail location vertically
// underneath it. Inclined bodies move the point of contact backwards.
export function spring(car,path,wire=5.551){
  const P=at(car.matrix,0,5.518,11.048);
  const f=path.frame(car.drive);
  const s=car.drive+(P[0]-f.x)*f.si+(P[2]-f.z)*f.co;
  const p=path.locate(s);
  const gap=p[1]+wire-.031-P[1];
  const stretch=1+gap/((5.518-3.805)*cos(car.pitch));
  const offset=3.805*(1-stretch);
  return {stretch,offset,s,x:P[0]-p[0],z:P[2]-p[2]};
}

export function trainPose(path,s,goods=true){
  const center=path.frame(s),joint=center.p;
  const bogies=[];
  function bogie(t,idler=false){
    const radius=idler?1.075:1.0;
    const frame=path.frame(t,radius);
    const axles=[-radius,radius].map(r=>path.frame(t+r));
    const result={s:t,matrix:mount(frame),axles,idler};
    bogies.push(result);
    return result;
  }
  const middle=bogie(s,true);
  function coach(sign){
    const drive=chord(path,s,10.74*sign);
    const power=bogie(drive);
    return {...basis(joint,path.locate(drive)),sign,drive,power};
  }
  const forward=coach(1),rear=coach(-1);
  forward.collector=spring(forward,path);
  const train={s,path,center,middle,rear,forward,bogies};
  if(goods){
    const pin=at(rear.matrix,0,.639,14.17);
    let t=s-18.61,matrix,other;
    // The truck has its own wheelbase. Seat it on BOTH axles and solve
    // its location from the length of the swinging drawbar. On this line
    // the lateral pin displacement can exceed .7 m on a sharp curve.
    for(let j=0;j<9;j++){
      const a=path.locate(t-2.2),b=path.locate(t+2.2);
      matrix=basis(a,b).matrix.setPosition((a[0]+b[0])*.5,(a[1]+b[1])*.5,(a[2]+b[2])*.5);
      other=at(matrix,0,.639,3.15);
      const error=gap(pin,other)-1.29;
      if(Math.abs(error)<.00001||j===8)break;
      t+=error;
    }
    const axles=[path.frame(t+2.2),path.frame(t-2.2)];
    const bar=basis(pin,other);
    train.trailer={s:t,axles,center:path.frame(t,2.2),matrix,bar};
  }
  return train;
}

export function network(route){
  const main=alignment(route.main);
  const [start,end]=route.passing;
  const loop=alignment(route.bypass);
  // A single main-line stationing is shared by timetable and track,
  // with a separate arc through the points for the west platform.
  const extra=loop.length-(end-start);
  const branch={
    length:main.length+extra,
    locate(t){return t<start?main.locate(t):t>start+loop.length?main.locate(t-extra):loop.locate(t-start)},
    frame(t,window=.091){
      if(t<start)return main.frame(t,window);
      if(t>start+loop.length)return main.frame(t-extra,window);
      return loop.frame(t-start,window);
    }
  };
  const siding=s=>s<=start?s:s>=end?s+extra:start+(s-start)*loop.length/(end-start);
  return {main,loop,branch,siding,start,end,route};
}
