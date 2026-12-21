'use strict';

// World units are shared with the models. X runs along the road, -Z goes uphill.
const pathLayout = {
  west:7, east:14, bridgeZ:3.45, span:3.1, deck:.14,
  stones:[[8.46,-.64,.27],[10.55,-.88,.49],[12.65,-.5,.29]],
  post:[-.65,0,-.38], crateX:24, doorX:29.5, sill:1.79,
  exit:[-.22,3.39], crane:[1.054,1.165]
};

function trailPhysics() {
  const map=pathLayout, yard=[], desks=[];
  // Oriented footprints avoid snagging on angled desks. Tall props have no
  // reachable top, while boxes, rocks and furniture have a landing surface.
  function solid(list,x,z,width,depth,top=8,yaw=0){
    list.push({x,z,w:width/2,d:depth/2,top,c:Math.cos(yaw),s:Math.sin(yaw)});
  }
  const [px,pz,angle]=map.post;
  function local(x,z,w,d,h){
    solid(yard,px+x*Math.cos(angle)+z*Math.sin(angle),pz-x*Math.sin(angle)+z*Math.cos(angle),w,d,h,angle);
  }
  local(0,-1.68,4.55,3.44);
  local(2,1.46,.74,.72);
  local(3.03,-.74,1.32,.8,.79);
  local(0,.51,1.72,.74,.26);
  for(const [x,z] of [[3.89,1.36],[17.25,1.65],[-3.71,1.2],[19.05,-.86]])
    solid(yard,x,z,.36,.36);
  solid(yard,26,-2.1,15.5,5.125);
  solid(yard,map.crateX,2.04,2.08,1.58,.92);
  solid(yard,map.crateX,.43,2.8,1.15,map.sill);
  solid(yard,map.doorX,.57,2.49,1.04,.16);
  for(const sign of [-1,1]) solid(yard,10.5,map.bridgeZ+sign*1.5,7.28,.135);
  for(const args of [[-3.92,.09,1.866,1.245,1.34,.174],[-4.19,1.289,1.05,1,.79,-.432],
      [2.42,-1.556,1.866,1.245,1.34,-.113],[3.23,-.289,1.05,1,.79,1.018],
      [-1.43,4.438,1.866,1.245,1.34,.081],[4.124,3.654,1.866,1.245,1.34,-.146],
      [1.42,3.76,1.79,1,1.05,.156],[2.35,-1.63,.97,.45,2.03,.02]]){
    solid(desks,...args);
  }
  const p={x:0,z:0,y:0,vx:0,vz:0,vy:0,grounded:true,inside:false};
  let grace=0,buffer=0,shore=0,wet=0;
  const radius=.245, gravity=19, lift=7.35, speed=4.36;
  function placePlayer(x,z,y=0,inside=false){
    Object.assign(p,{x,z,y,vx:0,vz:0,vy:0,grounded:true,inside});
    grace=.1;buffer=wet=0;
    if(!inside) shore=x<map.west?0:1;
  }
  function ground(x,z){
    if(p.inside) return 0;
    if(x<map.west+.08 || x>map.east-.08) return 0;
    if(Math.abs(z-map.bridgeZ)<map.span*.5) return map.deck;
    for(const [cx,cz,y] of map.stones)
      if(Math.hypot(x-cx,(z-cz)*1.09)<.95 && p.y>=y-.015) return y;
    return -2;
  }
  function step(dx,dz,dt){
    const events=[];
    if(wet>0){
      wet-=dt;
      if(wet<=0) placePlayer(shore?15.12:5.9,-.59);
      return events;
    }
    grace=p.grounded ? .105 : Math.max(0,grace-dt);
    if(grace>0 && buffer>0){
      p.grounded=false;
      p.vy=lift;
      buffer=grace=0;
      events.push('jump');
    }
    buffer=Math.max(0,buffer-dt);
    const rate=1-Math.exp(-(p.grounded?24:13)*dt), limit=speed/Math.max(1,Math.hypot(dx,dz));
    p.vx+=(dx*limit-p.vx)*rate;
    p.vz+=(dz*limit-p.vz)*rate;
    p.x+=dt*p.vx;p.z+=dt*p.vz;
    if(p.inside){
      p.x=clamp(p.x,-4.7,4.48);p.z=clamp(p.z,-3.1,3.48);
    }else{
      p.x=clamp(p.x,-4.38,33.04);p.z=clamp(p.z,-1.91,6.41);
    }
    let floor=ground(p.x,p.z);
    for(const b of p.inside?desks:yard){
      const x=p.x-b.x,z=p.z-b.z, u=x*b.c-z*b.s,v=x*b.s+z*b.c;
      const ax=b.w+radius-Math.abs(u),az=b.d+radius-Math.abs(v);
      if(ax<=0 || az<=0) continue;
      if(p.y+.001>=b.top || (p.grounded && b.top<=p.y+.17)){
        if(Math.min(ax,az)>.036) floor=Math.max(floor,b.top);
        continue;
      }
      // Cancel only velocity into a wall. Sliding and pushing against a
      // box during takeoff must still leave the player able to clear it.
      const nx=ax<az?Math.sign(u)*b.c:Math.sign(v)*b.s;
      const nz=ax<az?-Math.sign(u)*b.s:Math.sign(v)*b.c;
      const push=Math.min(ax,az),dot=Math.min(0,p.vx*nx+p.vz*nz);
      p.x+=push*nx;p.z+=push*nz;
      p.vx-=dot*nx;p.vz-=dot*nz;
    }
    p.vy-=gravity*dt;
    p.y+=p.vy*dt;
    if(p.vy<=0 && (p.y<=floor || (p.grounded && p.y-floor<.175))){
      if(p.vy< -2) events.push('land');
      p.y=floor;p.vy=0;p.grounded=true;
      if(!p.inside && (p.x<map.west||p.x>map.east)) shore=p.x<map.west?0:1;
    }else p.grounded=false;
    if(p.y<-.37){
      wet=.32;p.vx=p.vz=p.vy=0;
      events.push('splash');
    }
    return events;
  }
  placePlayer(-1.26,3.62);
  return {p,step,placePlayer,jump(){buffer=.15;},get wet(){return wet;}};
}
