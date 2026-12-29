// A single tap belongs to the scene under the finger when it was lifted.
// Identify the vehicle BEFORE waiting to rule out a double tap. In that
// wait a coach can advance several metres, or another train can pass it.
import {Vector3} from 'three';
import {at} from '../rail/motion.js';
import {abs,mod,max} from '../core/math.js';
import {tickets} from './places.js';

export function throughTicket(id,seconds){
  const block=seconds-mod(seconds,900);
  if(id==='lift'){
    const time=seconds-block;
    const index=time>=275&&time<622?3:0;
    const base=time>=622?block+900:block;
    return {index,base,time:max(tickets[index].start-5,seconds-base)};
  }
  const time=mod(seconds-337,900)+337;
  const base=seconds-time+(time>=997?900:0);
  const index=1+mod(id+Math.round(base/900),2);
  return {index,base,time:max(332,seconds-base)};
}
export function encounter(g,hit){
  if(!hit||!g.travel)return;
  const {x,y,z}=hit.point;
  const {lift,cars}=g.travel;
  const local=matrix=>at(matrix.clone().invert(),x,y,z);
  const car=id=>({board:id});
  const note=i=>({mail:i});
  const [a,b,c]=local(lift.pose.matrix);
  if(abs(a)<2.51&&abs(c)<5.81&&b>-.352&&b<3.144)return car('lift');
  if(lift.loaded&&abs(a)<2.187&&abs(c)<3.615&&b>-3.63&&b<-.56)return note(1);
  for(const {pose,id} of cars){
    for(const body of [pose.forward,pose.rear]){
      const [u,h,v]=local(body.matrix);
      if(abs(u)<1.552&&v>-.239&&v<14.27&&h>.084&&h<4.051)return car(id);
    }
    if(pose.trailer){
      const [u,h,v]=local(pose.trailer.matrix);
      if(abs(u)<1.464&&abs(v)<3.46&&h>.17&&h<3)return car(id);
    }
  }
  const [u,h,v]=g.sites.swing.inside(x,y,z);
  if(abs(u)<2.692&&abs(v)<2.22&&h>.113&&h<6.375)return {swing:true};
  // Each letter leaves a trace in the landscape. The timber bridge, the
  // shelf of flowers, the red parasol and the writer on the porch are
  // all real 3D objects. There are no hotspots glued to the screen.
  const near=(p,r)=>p&&(x-p.x)**2+(y-p.y)**2+(z-p.z)**2<=r*r;
  for(const [frame,r,id] of marks)if(near(g.frames[frame],r))return note(id);
  const [l,j,k]=g.sites.loggia.inside(x,y,z);
  if(j>.556&&j<3.471&&l>14&&l<32&&k>16.2&&k<34)return note(2);
}
const marks=[
  ['postLT',1.43,0],['church',12,0],['streetLT',3.82,1],['hour',1.17,1],
  ['mailGr',2.81,2],['base',12.739,3],['folding',2.27,4],
  ['handover',1.776,5],['alongside',1.318,6]
];
function betweenRopes(g,hit,x,y){
  const cam=g.viewInfo.camera;
  const {width,height,left,top}=g.renderer.domElement.getBoundingClientRect();
  const phase=g.swing.swingPhase(g.uniforms.clock.value);
  // Include the empty air between the two ropes, down to the moving seat.
  const extent=new Vector3();
  const px=x-left,py=y-top;
  for(let i=0;i<6;i++){
    const t=i/6;
    extent.fromArray(g.sites.swing.p(0,phase.y*(1-t)+5.277*t,phase.z*(1-t))).applyMatrix4(cam.matrixWorldInverse);
    const d=-extent.z;
    if(d<cam.near||d>cam.far||d>(hit?.depth??Infinity)+.67)continue;
    const radius=.631/(g.viewInfo.units*(g.viewInfo.ortho?1:d))*height/g.renderer.domElement.height;
    if(radius<3)continue;
    extent.applyMatrix4(cam.projectionMatrix);
    if(Math.hypot((extent.x+1)*width*.5-px,(1-extent.y)*height*.5-py)<radius+7)return true;
  }
  return false;
}
export function encounters(p,ui){
  ui.touch=(x,y)=>{
    if(ui.action||ui.modal||ui.panel||ui.hidden||p.state.mode!=='free')return;
    const hit=p.g.pick(x,y);
    const item=encounter(p.g,hit)||(betweenRopes(p.g,hit,x,y)?{swing:true}:null);
    if(!item)return;
    return ()=>{
      if(ui.action||ui.modal||ui.panel||ui.hidden||p.state.mode!=='free')return;
      if(item.board!=null)p.board(item.board);
      else if(item.swing){
        p.visit(4,p.state.mark==='ride'?'swing':'ride',true);
        p.pause(false);
      }else ui.act('mail',item.mail);
    };
  };
}
