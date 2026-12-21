'use strict';

// The bluebird takes a short flight from the letterbox when the courier passes.
function bluebird(parent=scene) {
  const bird=group(parent), body=group(bird), wings=[];
  ball(body,0x2870a4,0,.188,0,.213,.216,.231,.93);
  ball(body,0xffe9b2,0,.151,.123,.183,.163,.129,.36);
  ball(body,0x428cc1,0,.314,.062,.189,.174,.185,.71);
  rod(body,0xffac1d,[0,.29,.192],[0,.263,.379],.075,.008,.74);
  for(const s of [-1,1]){
    rod(body,0x21486d,[0,.163,-.119],[s*.093,.318,-.435],.079,.032,.92);
    ball(body,0x1a1323,s*.119,.339,.201,.033,.045,.031,.11);
    ball(body,0xf3a52f,s*.061,.021,.041,.041,.027,.077,.3);
    const w=group(bird,s*.166,.236,0);
    ball(w,0x1e5493,s*.066,-.019,-.088,.106,.077,.211,.87).rotation.x=.26;
    wings.push(bake(w));
  }
  bake(body);
  let timer=0, nearby=false;
  return function animate(t,dt,distance,call) {
    if((!nearby && distance<1.4)||call) timer=3.6;
    nearby=distance<1.4;
    timer=max(0,timer-dt);
    const a=(1-timer/3.6)*TAU, flight=(1-cos(a))*.5;
    const height=flight*1.265+.019*sin(t*3.4);
    bird.position.set(2-flight*2.75+sin(a)*.368,1.68+height,1.46+sin(a)*1.05+flight*1.96);
    const turn=clamp(flight*8,0,1);
    bird.rotation.y=turn*(a-PI*.51)+(1-turn)*(-.596+sin(2*t)*.28);
    body.rotation.z=.09*sin(t*4);
    const flap=turn*(1.4*sin(27*t)+.084);
    wings[0].rotation.z=-flap;
    wings[1].rotation.z=flap;
  };
}
function pollen() {
  const motes=group(scene);
  for(let i=0;i<93;i++) {
    const r=random(.008,.026);
    ball(motes,pick([0xfff4af,0xffebb6,0xfffbc1]),random(-6,7),random(.24,3.65),random(-1.3,8),r,r*1.22,r,.04,10,5);
  }
  bake(motes);
  return function(t){
    motes.visible=uniforms.night.value<.1;
    motes.position.set(sin(.362*t),.13*sin(t),.386*cos(.62*t));
    motes.rotation.y=.102*t;
  };
}
