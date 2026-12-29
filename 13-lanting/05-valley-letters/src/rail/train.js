import {PI,max,smooth} from '../core/math.js';
import {viewDistance} from '../core/spatial.js';
import {inlay,label,parcel,bag,crate} from '../town/street.js';
import {place} from './workshop.js';
import {postbag} from './transit.js';
import {at,mount} from './motion.js';

const pair=[-1,1];
function enamel(t,index){
  for(const s of pair){
    t.at(s*1.36,0,0,s*PI/2,1,b=>{
      label(b,'BERGPOST',-s*7.143,1.142,.003,.123,0xf5d699,14);
      label(b,'L '+index,-s*10.86,1.301,.004,.167,0x403626);
      label(b,'TALBAHN',-s*9.13,1.294,.007,.146,0x4a392c);
      // A tiny white letter in a red square next to each door.
      inlay(b,-s*3.443,.841,.005,.309,.283,0xb73628,14);
      inlay(b,-s*3.443,.841,.012,.241,.165,0xfbe9c6,14);
      for(const d of pair)b.beam([-s*3.443+.108*d,.914,.02],[-s*3.443,.84,.02],.021,0x7e3625);
    });
  }
}
function headcode(t,text){
  t.box(0,3.184,13.712,1.547,.225,.14,0x111a21);
  label(t,text,0,3.16,13.799,.137,0xfcc362,1);
}
function half(rig,index,plus,goods){
  const buffer=plus||!goods?rig.add('Buffer'):null;
  const [frame,trim,roof,glass,inside]=['Body','Trim','Roof','SaloonGlass','Saloon'].map(k=>rig.add(k));
  const crest=rig.hand('Decals',t=>enamel(t,index));
  const board=['GRÜTSCHALP','MÜRREN'].map(text=>rig.hand('Rollsign '+text,t=>headcode(t,text)));
  const beams=rig.hand('Headlamps',b=>{
    for(const s of pair)b.cylinder([.806*s,1.154,14.478],[.806*s,1.154,14.501],.104,.094,12,0xffe7b9,2);
    b.cylinder([0,3.467,13.311],[0,3.464,13.339],.081,.074,10,0xffdfa4,2);
  });
  const tail=rig.hand('Tail lamps',b=>{
    for(const s of pair)b.cylinder([.558*s,1.154,14.486],[.558*s,1.154,14.504],.065,.061,10,0xff3426,2);
  });
  const collector=plus?rig.add('Collector'):null;
  const doors=pair.flatMap(s=>pair.map(d=>{
    const code=(s>0?'R':'L')+(d<0?'a':'b');
    return {s,d,leaf:rig.add('Door'+code),glass:rig.add('Pane'+code)};
  }));
  return function set(ctx,unit,open,side,direction,detail){
    const m=unit.matrix;
    place(frame,m);
    if(buffer)place(buffer,m);
    place(direction*unit.sign>0?beams:tail,m);
    place(glass,m);
    if(collector){
      const {stretch,offset}=unit.collector;
      const e=place(collector,m,0,offset).matrix.elements;
      e[4]*=stretch;e[5]*=stretch;e[6]*=stretch;
    }
    if(detail<=2)place(roof,m);
    if(detail<=1){
      place(inside,m);place(trim,m);place(crest,m);
      place(board[direction>0?1:0],m);
    }
    for(const gate of doors){
      const {s,d}=gate;
      const amount=side===0||s*unit.sign===side?open:0;
      const x=s*(1.348+.126*smooth(0,.38,amount));
      const z=5.072+d*(.494+1.004*smooth(.18,1,amount));
      place(gate.leaf,m,x,0,z);
      place(gate.glass,m,x,0,z);
    }
    if(detail<=1){
      for(const pos of [2.408,7.949,10.891])ctx.lights.push([...at(m,0,2.791,pos),2.612,.583]);
      if(direction*unit.sign>0)ctx.lights.push([...at(m,0,1.196,16.201),6.417,1.011]);
      if(open>.48)ctx.lights.push([...at(m,1.286*side*unit.sign,2.157,5.072),3.84,.712]);
    }
  };
}
export function freightLoad(b){
  b.at(-.54,.264,.611,0,1,t=>crate(t,.766,1.013,1.472,0xa9774b));
  b.at(.396,.24,.692,-.151,1,t=>parcel(t,.802,.621,1.21,0xb27944));
  b.at(.49,.869,.78,.14,1,t=>parcel(t,.612,.373,.629,0xdba35c));
  b.at(-.598,.221,-.821,-.183,1,t=>parcel(t,.689,.761,.986,0xb58b54));
  b.at(.416,.226,-.758,0,1,t=>crate(t,.865,.713,1.494));
}
export function satchel(b){
  const {x,y,z,yaw,size}=postbag;
  b.at(x,y,z,yaw,size,t=>bag(t));
}

export function passengerTrain(ctx,shop,name,index,goods){
  const rig=shop.rig(name);
  const coaches=[half(rig,index,true,goods),half(rig,index,false,goods)];
  const wheels=Array.from({length:goods?8:6},()=>rig.add('Axle'));
  const bogies=['Jacobs','Powered','Powered'].map(k=>rig.add(k));
  const flex=rig.add('Bellows');
  const truck=goods&&rig.add('Wagon');
  const bar=goods&&rig.add('Drawbar');
  const tools=goods&&rig.add('WagonTools');
  const basket=goods&&rig.add('Basket');
  const load=goods&&rig.hand('Parcels',freightLoad,true);
  const post=goods&&rig.hand('Satchel',satchel,true);
  function draw(view,train){
    const {pose,direction,open,side}=train;
    const {center,middle,forward,rear}=pose;
    const distance=viewDistance(view,...center.p);
    rig.hide();
    if(distance>5100)return;
    const pixels=3.8/(view.units*(view.ortho?1:max(2,distance-16)));
    const detail=distance<140||pixels>35?0:distance<335||pixels>18?1:distance<790?2:3;
    coaches[0](ctx,forward,open,side,direction,detail);
    coaches[1](ctx,rear,open,side,direction,detail);
    place(flex,middle.matrix);
    let i=0;
    function wheel(f){
      const m=mount(f);
      place(wheels[i++],m,0,.347,0,0,f.s/.347);
    }
    if(pose.trailer){
      const m=pose.trailer.matrix;
      place(truck,m);
      if(detail<2){
        place(tools,m);
        place(bar,pose.trailer.bar.matrix);
        for(const axle of pose.trailer.axles)wheel(axle);
      }
      if(train.loaded!==false){
        place(basket,m,0,.807,.29);
        place(load,m,0,.807,.29);
        if(train.post!==false)place(post,m,0,.807,.29);
      }
    }
    if(detail<3)for(const [j,b] of pose.bogies.entries()){
      place(bogies[j],b.matrix);
      if(detail<=1)for(const f of b.axles)wheel(f);
    }
  }
  return {draw,rig};
}
