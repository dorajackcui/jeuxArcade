import * as T from 'three';
import {sin,min,hypot,lerp,smooth,ceil} from '../core/math.js';
import {alignment} from '../core/path.js';
import {mount,at} from './motion.js';

// Horizontal guide points and support heights are from the survey.
// Set terminal elevations from the two designed passenger thresholds.
// Each span is a shallow parabola, rounded over the tops of the pylons.
// Drawing and traversal both use this single three-dimensional spline.
export const DROP=9.62,PIN=.941,RETURN=12.246;
export function ropeway(nodes){
  const control=nodes.map(p=>p.slice());
  control[0][1]=803.86+DROP+.103;
  control.at(-1)[1]=1486.222+DROP+.031;
  const plan=[0];
  for(let i=1;i<control.length;i++){
    const q=control[i-1],p=control[i];
    plan.push(plan[i-1]+hypot(p[0]-q[0],p[2]-q[2]));
  }
  const n=plan.at(-1);
  function sample(t){
    let j=1;
    while(t>plan[j]&&j<plan.length-1)j++;
    const p=control[j-1],q=control[j],width=plan[j]-plan[j-1];
    const r=(t-plan[j-1])/width;
    return [lerp(p[0],q[0],r),lerp(p[1],q[1],r)-r*(1-r)*width*width*.00012472,
            lerp(p[2],q[2],r)];
  }
  function roll(t){
    const q=[0,0,0];
    // A symmetrical averaging window keeps the slope through the saddle
    // continuous and the visiting bogie from pitching abruptly.
    for(let k=-12;k<=12;k++){
      const p=sample(t+k*1.42);
      for(let i=0;i<3;i++)q[i]+=p[i]/25;
    }
    return q;
  }
  const count=ceil(n/1.32);
  const guide=alignment(Array.from({length:count+1},(_,k)=>roll(k*n/count)));
  const seats=plan.map(t=>{
    const [x,,z]=roll(t);
    const f=guide.project(x,z);
    return guide.frame(f.s,5.25);
  });
  return {...guide,control,seats,supports:seats.slice(1,-1)};
}

export function liftPose(line,s,t=0,wind=1,speed=0,accel=0){
  const center=line.frame(s,5.24);
  const bogie=mount(center);
  const pivot=at(bogie,0,PIN,0);
  // Minimal, deterministic wind sway. End on a horizontal, stationary
  // sill so passengers and cargo can transfer without sliding sideways.
  const fade=smooth(1.4,21,min(s,line.length-s));
  const roll=wind*fade*(.0083*sin(t*1.161+s*.032)+.0036*sin(t*.638));
  const pitch=fade*(.0014*speed*sin(t*.729+s*.08)-.023*accel);
  const matrix=new T.Matrix4().makeRotationFromEuler(new T.Euler(pitch,center.yaw,roll,'YXZ'));
  matrix.setPosition(...pivot);
  const floor=at(matrix,0,-DROP-PIN,0);
  matrix.setPosition(...floor);
  const local=(x=0,y=0,z=0)=>at(matrix,x,y,z);
  return {s,center,bogie,pivot,matrix,floor,local,roll,pitch};
}
