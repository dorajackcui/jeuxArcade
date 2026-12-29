import {max,min,atan2,hypot,clamp,lerp} from './math.js';

export function unpack(flat){
  return Array.from({length:flat.length/3},(_,i)=>[flat[i*3],flat[i*3+1],flat[i*3+2]]);
}
export function gap(a,b){
  return hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
}
function interval(t,stops){
  let left=0,right=stops.length-1;
  while(right-left>1){
    const at=(right+left)>>1;
    if(stops[at]<=t)left=at;else right=at;
  }
  return left;
}

// XYZ arrays in metres, stationing in cumulative 3D metres. Short Hermite
// pieces preserve switch and bridge anchors while keeping derivatives
// continuous. The unit of the transverse argument is also one metre.
export function alignment(points){
  const vertices=[];
  const stops=[];
  let length=0;
  for(const p of points){
    const d=vertices.length?gap(p,vertices.at(-1)):0;
    if(vertices.length&&d<.001)continue;
    length+=d;
    stops.push(length);vertices.push(p);
  }
  if(vertices.length<2)throw Error('Path with fewer than two distinct nodes');
  const tangents=vertices.map((p,i)=>{
    const a=max(0,i-1),b=min(i+1,stops.length-1);
    return p.map((v,k)=>(vertices[b][k]-vertices[a][k])/(stops[b]-stops[a]));
  });
  function locate(s){
    if(s<=0||s>=length){
      const k=s<=0?0:vertices.length-1;
      const p=vertices[k],v=tangents[k],u=s-stops[k];
      return [p[0]+u*v[0],p[1]+u*v[1],p[2]+u*v[2]];
    }
    const i=interval(s,stops);
    const l=stops[i+1]-stops[i],t=(s-stops[i])/l;
    const w=t*t*(3-2*t);
    const j=l*t*(1-t)*(1-t),k=l*t*t*(t-1);
    const a=vertices[i],b=vertices[i+1],x=tangents[i],y=tangents[i+1];
    return [lerp(a[0],b[0],w)+j*x[0]+k*y[0],
            lerp(a[1],b[1],w)+j*x[1]+k*y[1],
            lerp(a[2],b[2],w)+j*x[2]+k*y[2]];
  }
  function frame(s,window=.091){
    const p=locate(s);
    const a=locate(s-window),b=locate(s+window);
    const dx=b[0]-a[0],dz=b[2]-a[2],dy=b[1]-a[1];
    const plan=hypot(dx,dz)||1,stretch=hypot(plan,dy);
    const si=dx/plan,co=dz/plan;
    const grade=dy/stretch,level=plan/stretch;
    const x=p[0],y=p[1],z=p[2];
    const at=(u=0,h=0,v=0)=>[x+co*u+si*v,y+h,z-si*u+co*v];
    const local=(u=0,h=0,v=0)=>[x+co*u+si*(level*v-grade*h),y+level*h+grade*v,z-si*u+co*(level*v-grade*h)];
    return {s,p,x,y,z,si,co,grade,level,yaw:atan2(si,co),pitch:-atan2(dy,plan),at,local};
  }
  function project(x,z){
    let d=Infinity,s=0;
    for(let n=1;n<vertices.length;n++){
      const a=vertices[n-1],b=vertices[n];
      const u=x-a[0],v=z-a[2],dx=b[0]-a[0],dz=b[2]-a[2];
      const q=clamp((u*dx+v*dz)/max(.0001,dx*dx+dz*dz));
      const w=(u-dx*q)**2+(v-dz*q)**2;
      if(w>=d)continue;
      d=w;
      s=lerp(stops[n-1],stops[n],q);
    }
    const f=frame(s);
    return {...f,error:Math.sqrt(d),offset:(x-f.x)*f.co-(z-f.z)*f.si};
  }
  return {length,stops,vertices,locate,frame,project};
}
