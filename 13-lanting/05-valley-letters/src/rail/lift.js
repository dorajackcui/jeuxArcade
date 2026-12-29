import {smooth,max,PI} from '../core/math.js';
import {viewDistance} from '../core/spatial.js';
import {inlay,label} from '../town/street.js';
import {place} from './workshop.js';
import {at,mount} from './motion.js';
import {freightLoad,satchel} from './train.js';

const sides=[-1,1];
function livery(b){
  for(const s of sides){
    b.at(2.158*s,0,0,s*PI/2,1,t=>{
      label(t,'TALBAHN',-s*4.007,.208,.014,.153,0x492c21);
      label(t,'BERGPOST',s*4.041,.218,.012,.141,0x492c21);
      const x=-s*2.573;
      inlay(t,x,.194,.022,.416,.271,0xb13c27);
      inlay(t,x,.194,.028,.299,.182,0xfde7c5);
      for(const q of sides)t.beam([x+q*.147,.282,.035],[x,.196,.035],.021,0x753918);
    });
    b.at(0,.249,s*5.614,s>0?0:PI,1,t=>{
      label(t,'L 01',0,.016,.095,.16,0x3f4247);
    });
  }
}

export function cabin(ctx,shop){
  const rig=shop.rig('Luftpost');
  const main=['Cabin','CabinGlass','Pendant','Cradle'].map(n=>rig.add(n));
  const trim=['CabinTrim','CabinInside'].map(n=>rig.add(n));
  const mark=rig.hand('Sill enamel',livery);
  const trolley=rig.add('Trolley'),wheels=[-4.114,-1.381,1.381,4.114].map(z=>[rig.add('TrolleyWheels'),z]);
  const doors=sides.flatMap(s=>sides.map(d=>{
    const code=(s>0?'S':'N')+(d<0?'a':'b');
    return {s,d,gate:rig.add('Gate'+code),hinge:rig.add('Leaf'+code)};
  }));
  const basket=rig.add('Basket');
  const load=rig.hand('Parcels',freightLoad,true);
  const bag=rig.hand('Postbag',satchel,true);
  function draw(view,lift){
    const {pose,side,open}=lift;
    const {matrix,bogie,floor}=pose;
    const d=viewDistance(view,...floor);
    rig.hide();
    if(d>4800)return;
    const detail=d<270||3.1/(view.units*(view.ortho?1:max(2,d-9)))>24;
    for(const mesh of main)place(mesh,matrix);
    place(trolley,bogie);
    if(detail){
      for(const [mesh,z] of wheels)place(mesh,mount(ctx.line.frame(pose.s+z,.848)));
      place(mark,matrix);
      for(const mesh of trim)place(mesh,matrix);
      for(const z of [-3.777,0,3.777])ctx.lights.push([...at(matrix,0,2.134,z),3.199,.562]);
    }
    for(const {s,d,gate,hinge} of doors){
      const u=s===side||side===0?open:0;
      const x=s*(2.157+.154*smooth(0,.31,u)),z=d*(.772+1.551*smooth(.14,1,u));
      place(gate,matrix,x,0,z);
      place(hinge,matrix,x,0,z);
    }
    if(lift.loaded!==false){
      place(basket,matrix,0,-3.361);
      place(load,matrix,0,-3.361);
      if(lift.post!==false)place(bag,matrix,0,-3.361);
    }
  }
  return {draw,rig};
}
