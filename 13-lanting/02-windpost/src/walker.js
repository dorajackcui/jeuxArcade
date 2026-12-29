import {Matrix4,Quaternion,Vector3} from 'three';
import {tau,tint} from './geometry.js';
import {level} from './meadow.js';

const {sin,cos,sqrt,PI}=Math;
const iron=0x32404a,ink=0x23232e,gilt=0xe2ad54,bronze=0x975536,ruby=0xab3927,
    steel=0xb1aaa0,sea=0x426968;
const lateral=new Vector3(0,0,1);
export const stride=5.65, duty=.74;
const smooth=x=>x*x*(3-2*x);
const lag=[.5,0,.75,.25];

// Displacement is expressed in metres along the trail. A supporting sole
// counter-translates by exactly the distance travelled since touch-down.
export function footprint(i,distance,ground=level){
  const s=i%2?1:-1, e=i<2?1:-1;
  const phase=(distance/stride+lag[i])%1;
  const swing=Math.max(0,(phase-duty)/(1-duty));
  const lift=sin(PI*swing)**2;
  const x=3.76*e+stride*(duty*.5-phase+smooth(swing));
  const z=s*(3.15+lift*.19);
  const y=ground(x+distance,z)+lift*1.15;
  return {x,y,z,lift,swing,phase};
}
function pin(b,y,r,width) {
  const stem=(a,d,R,color,n=14)=>b.cylinder([0,y,a],[0,y,d],R,R,n,color);
  stem(-width,width,r,ink);
  for(const s of [-1,1]){
    stem((width-.12)*s,(width+.02)*s,r*1.04,bronze);
    stem(width*s,(width+.08)*s,r*.86,gilt);
    stem((width+.08)*s,(width+.13)*s,r*.71,iron);
    stem((width+.13)*s,(width+.216)*s,r*.39,steel,6);
    for(let j=0;j<8;j++){
      const a=j*PI*.25, x=r*.57*cos(a),h=y+r*.57*sin(a);
      b.box(x,h,s*(width+.149),.062,.062,.053,gilt);
    }
  }
}
function link(b,L,upper) {
  const r=upper?.365:.266;
  const band=(v,h,r0,r1,c)=>b.cylinder([0,v,0],[0,v+h,0],r0,r1,10,c);
  band(.15,L-.3,r,r*.7,iron);
  band(.34,L*.49,r*1.17,r*.91,upper?ruby:sea);
  band(.25,.16,r*1.23,r*1.27,gilt);
  band(.41,.17,r*1.27,r*1.18,bronze);
  band(L*.57,.1,r,r,bronze);
  band(L*.59,.09,r,r,gilt);
  band(L*.68,L*.23,r*.71,r*.66,steel);
  band(L*.82,.28,r*.9,r*1.2,ink);
  band(L*.87,.13,r*1.09,r*1.09,gilt);
  for(const s of [-1,1]){
    b.beam([0,.43,s*r],[0,L*.59,s*r*.85],r*.43,bronze,.065);
    for(let j=0;j<4;j++){
      b.box(0,L*(.23+j*.093),s*r*1.03,.085,.081,.089,gilt);
    }
    const dx=s*r*1.43;
    b.cylinder([dx,.55,0],[dx,L-.35,0],.086,.085,8,steel);
    b.cylinder([dx,.54,0],[dx,1.55,0],.148,.142,8,bronze);
    for(const y of [.53,1.44,L-.48]){
      b.cylinder([dx,y,0],[dx,y+.12,0],.158,.158,8,gilt);
      if(y!==1.44)b.beam([0,y,0],[dx,y,0],.156,iron);
    }
  }
  pin(b,0,upper?.52:.43,upper?.53:.39);
}
function sole(b){
  // Three articulated brass toes and a rounded heel.
  b.cylinder([0,.055,0],[0,.27,0],.55,.53,10,ink);
  b.cylinder([0,.27,0],[0,.48,0],.56,.33,10,bronze);
  b.cylinder([0,.26,0],[0,.32,0],.57,.57,10,gilt);
  pin(b,.49,.305,.37);
  for(const a of [-.63,0,.63,PI]){
    b.at(0,0,0,a,a===PI?.84:1,()=>{
      const len=a===0?1.05:.89;
      b.beam([.31,.28,0],[len,.152,0],.221,iron,.22);
      b.beam([.45,.38,0],[len,.225,0],.10,gilt,.157);
      b.cylinder([len-.15,.17,-.14],[len-.15,.17,.14],.122,.122,8,bronze);
      b.box(len,.065,0,.39,.125,.25,ink);
      b.beam([len,.22,0],[len+.196,.084,0],.115,steel,.218);
    });
  }
}
function align(mesh,origin,target){
  mesh.position.copy(origin);
  // Keep the hinge axis lateral as the shin swings through vertical.
  const y=target.clone().sub(origin).normalize();
  const x=y.clone().cross(lateral).normalize();
  const z=x.clone().cross(y);
  mesh.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(x,y,z));
}
export function walker(root,cabin,model,surface=level) {
  const up=new Vector3(0,1,0),normal=new Vector3(),slope=new Quaternion();
  const legs=Array.from({length:4},(_,i)=>{
    const side=i%2?1:-1, e=i<2?1:-1;
    const upper=model(root,b=>link(b,3.42,true)),lower=model(root,b=>link(b,3.12,false));
    const foot=model(root,sole);
    const hinge=new Vector3(e*3.45,5.60,side*2.05);
    const aim=new Vector3(.84*e,.21,.64*side);
    return {upper,lower,foot,hinge,aim,side};
  });
  return (distance,ground=surface)=>{
    const phase=tau*distance/stride;
    // A heavy deck responds more slowly than the feet and banks across
    // the ridge. The same rigid transform also drives the hip pivots.
    cabin.position.set(.068*sin(phase*2),ground(distance,0)+.103*sin(phase*4-.4)+.043*cos(phase*2),.135*cos(phase));
    cabin.rotation.set(.021*cos(phase-.27),.018*sin(phase),.016*sin(phase*2-.6)+.007*sin(phase*4));
    cabin.updateMatrix();
    legs.forEach(({upper,lower,foot,hinge,aim,side},i)=>{
      const {x,y,z,lift,swing}=footprint(i,distance,ground);
      foot.position.set(x,y+.02,z);
      foot.rotation.set(0,-.14*side,-.29*lift*cos(PI*swing));
      if(ground!==level){
        // Estimate the plane under a whole sole. Use the same world
        // samples throughout stance, and tilt around the toe during swing.
        const u=x+distance,r=.57;
        normal.set(ground(u-r,z)-ground(u+r,z),2*r,ground(u,z-r)-ground(u,z+r)).normalize();
        foot.quaternion.premultiply(slope.setFromUnitVectors(up,normal));
      }
      foot.updateMatrix();
      const a=hinge.clone().applyMatrix4(cabin.matrix);
      const c=new Vector3(0,.49,0).applyMatrix4(foot.matrix);
      const dir=c.clone().sub(a),len=dir.length();
      dir.normalize();
      const bend=aim.clone().addScaledVector(dir,-aim.dot(dir)).normalize();
      const along=(3.42**2-3.12**2+len*len)/(2*len);
      const elbow=a.clone().addScaledVector(dir,along).addScaledVector(bend,sqrt(Math.max(0,3.42**2-along**2)));
      align(upper,a,elbow);
      align(lower,elbow,c);
    });
  };
}
