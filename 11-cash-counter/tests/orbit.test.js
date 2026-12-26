import {test} from 'node:test';
import assert from 'node:assert/strict';
import {HOME,controls,project,tile} from '../src/orbit.js';

test('the new projections match the original 10 degree view and turn around the centre',()=>{
  const near=(x,y)=>assert(Math.abs(x-y)<1e-6);
  const p=project(HOME);
  near(p.glass.x,.2361131);near(p.glass.y,.3672860);
  near(p.press.x,.8761617);near(p.press.y,.3561966);
  near(p.rewind.x,.8822518);near(p.rewind.y,.4564918);
  near(p.speed.x,.1700252);near(p.speed.y,.4106850);
  near(p.skip.x,.1761152);near(p.skip.y,.5109801);
  near(p.tray.x,.5305289);near(p.tray.y,.7514317);
  for(let i=-16;i<=16;i++){
    const {press,rewind,tray,speed,skip}=project(i);
    const other=project(-i);
    near(speed.x+other.press.x,1);near(speed.y,other.press.y);
    near(skip.x+other.rewind.x,1);near(skip.y,other.rewind.y);
    assert(skip.y-speed.y>.0968);
    assert(press.x<.96&&press.y>.25&&rewind.x<.96&&rewind.y-press.y>.09);
    near(tray.x+project(-i).tray.x,1);
    near(tray.tilt+project(-i).tray.tilt,0);
  }
});

test('all non-default views have distinct, bounded slots',()=>{
  const slots=new Set();
  for(let yaw=-16;yaw<=16;yaw++){
    if(yaw===HOME)continue;
    for(const fast of [true,false]){
      const {x,y,w,h}=tile(yaw,fast);
      if(fast)slots.add(x+','+y);
      assert(x+w<=(fast?3136:840));
      assert(y+h<=(fast?1400:750));
    }
  }
  assert.equal(slots.size,32);
});

test('dragging clamps at both ends, reverses immediately, cancels cleanly and resets on double tap',()=>{
  const el=new EventTarget();
  let captured=null,angle=HOME,settled=true;
  Object.assign(el,{
    setPointerCapture:id=>{captured=id;},hasPointerCapture:id=>captured===id,
    releasePointerCapture:()=>{captured=null;},
    getBoundingClientRect:()=>({width:520}),
    classList:{add(){},remove(){}},setAttribute(){}
  });
  controls(el,(yaw,done)=>{angle=yaw;settled=done;});
  function send(type,clientX,id=1){
    el.dispatchEvent(Object.assign(new Event(type),{
      clientX,clientY:20,pointerId:id,isPrimary:id===1,pointerType:'touch',button:0
    }));
  }
  send('pointerdown',0);
  send('pointermove',3);assert.equal(angle,HOME);
  send('pointermove',-900,2);assert.equal(angle,HOME);
  send('pointermove',300);assert.equal(angle,-16);assert(!settled);
  send('pointermove',290);assert.equal(angle,-15);
  send('pointermove',-40);assert.equal(angle,16);
  send('pointercancel',0);assert(settled);assert.equal(captured,null);
  send('pointermove',300);assert.equal(angle,16);
  for(let n=0;n<2;n++){send('pointerdown',20);send('pointerup',20);}
  assert.equal(angle,HOME);assert(settled);
});
