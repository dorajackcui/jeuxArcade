import {blockSignals} from './signals.js';
import {handling} from './freight.js';
import {workshop} from './workshop.js';
import {timetable} from './service.js';
import {network} from './motion.js';
import {passengerTrain} from './train.js';
import {outfit,fromCabin} from './shots.js';
import {pylons} from './towers.js';
import {cabin} from './lift.js';
import {ropeway} from './rope.js';
import {catenary} from './current.js';
import {viaducts} from './viaducts.js';
import {permanentWay} from './track.js';

export function rail(ctx,frames){
  const way=ctx.way=network(ctx.atlas.route);
  const shop=workshop(ctx);
  const up=passengerTrain(ctx,shop,'Valley Mail','101',true);
  const down=passengerTrain(ctx,shop,'Mönch','102',false);
  const line=ctx.line=ropeway(way.route.cable);
  const towers=pylons(ctx,line);
  const box=cabin(ctx,shop);
  const inspection=permanentWay(ctx,way);
  const bridges=viaducts(ctx,way);
  const lamps=blockSignals(ctx,way);
  const power=catenary(ctx,way);
  const service=ctx.service=timetable(way,line);
  const freight=ctx.freight=handling(ctx,shop,frames);
  const state=ctx.travel=service.at(0);
  function frame(){
    const {pose,side}=state.cars[ctx.trainIndex||0];
    outfit(frames,pose,side);
    fromCabin(frames,state.lift.pose);
  }
  ctx.beforeView=t=>{
    const now=ctx.serviceTime??t;
    Object.assign(state,service.at(now,t,ctx.cfg.wind));
    if(ctx.minutes!=null)state.minutes=ctx.minutes;
    if(ctx.openDoors!=null)state.cars[0].open=ctx.openDoors;
    if(ctx.gates!=null)state.lift.open=ctx.gates;
    ctx.rideCamera?.(state,t);
  };
  function draw(view,t){
    const {cars:[first,second],lift}=state;
    towers.draw(view,t);
    box.draw(view,lift);
    inspection.draw(view);
    bridges.draw(view);
    power.draw(view);
    lamps.draw(view,state);
    freight.draw(view,state);
    up.draw(view,first);
    down.draw(view,second);
  }
  ctx.seek=(seconds,id=0)=>{
    ctx.trainIndex=id;
    ctx.serviceTime=seconds;
    ctx.beforeView(3.25);
    frame();
  };
  ctx.onTrack=(s=1776,back=false,id=0)=>ctx.seek(service.when(s,back,id),id);
  ctx.onRope=(s=672,back=false)=>ctx.seek(service.when(s,back,'lift'));
  frame();
  return {way,draw,up,down};
}
