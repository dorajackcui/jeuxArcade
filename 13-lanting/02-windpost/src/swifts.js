import {tau} from './geometry.js';

const {cos,sin,hypot,atan2} = Math;
const back=0x273143, wing=0x364054, tips=0x22283a, breast=0xf3dbb0;
const arc0=atan2(-7,-18), orbit=hypot(18,7);
// Distance along the orbit, radial offset, altitude offset, half-span.
const flock=[
  [ 3.32,  .27,  .38, .96],
  [ 1.72, 2.18, 1.71, .69],
  [  .68,-1.83,  .93, .82],
  [-.56,   .42, -.55, .91],
  [-1.79, 3.36, 2.39, .61],
  [-2.68,-2.43, 1.59, .73],
  [-4.07, 1.42,  .38, .81]
];

function bird(b, t, i) {
  // Short bursts of strokes alternate with long banks. The outer flight
  // feathers lag the elbow on the return stroke.
  const burst=Math.max(0,sin(t*1.48+i*1.82));
  const phase=t*(19+i*.38)+i*5;
  const upper=.14+.075*sin(t*3+i)+.58*burst*sin(phase);
  const lower=.02+.11*cos(t*2+i)+.91*burst*sin(phase-.69);
  const bank=-.16+.26*sin(.91*t+i*1.65);
  const lean=.08*cos(1.23*t+i*1.63);
  const p=(x,y,z)=>[x,y*cos(bank)-z*sin(bank)+x*lean,z*cos(bank)+y*sin(bank)];
  const tri=(a,c,d,color)=>b.tri(a,c,d,color,7);
  const quad=(a,c,d,e,color)=>b.quad(a,c,d,e,color,7);

  const nose=p(.33,-.008,0), crown=p(.18,.086,0), chin=p(.18,-.07,0);
  const ridge=p(-.094,.058,0), belly=p(-.094,-.064,0), rump=p(-.258,.006,0);
  for(const s of [-1,1]){
    const cheek=p(.18,.004,.074*s),hip=p(-.094,0,.082*s);
    tri(nose,crown,cheek,back);
    tri(nose,chin,cheek,breast);
    quad(cheek,crown,ridge,hip,back);
    quad(cheek,chin,belly,hip,breast);
    tri(ridge,hip,rump,back);
    tri(belly,hip,rump,wing);

    const reach=.52*cos(upper), lift=.52*sin(upper);
    const wrist=(x,u)=>p(x, .037+u*lift, s*(.044+reach*u));
    const outer=(x,u)=>p(x, .037+lift+u*.435*sin(lower), s*(.044+reach+.435*u*cos(lower)));
    // Swept leading edge and stepped, trailing primary feathers.
    const a=wrist(.13,0), c=wrist(.173,.61), d=wrist(.097,1);
    const e=wrist(-.134,1), f=wrist(-.169,.61), g=wrist(-.137,0);
    const h=wrist(.114,.61), j=wrist(.072,0);
    quad(a,c,h,j,back);
    quad(j,h,f,g,wing);
    tri(c,d,h,back);
    quad(h,d,e,f,wing);
    const knuckle=outer(-.02,.52), point=outer(-.326,1);
    tri(d,knuckle,e,wing);
    const notch=outer(-.183,.61), root=outer(-.16,.43);
    tri(knuckle,point,notch,tips);
    tri(knuckle,notch,root,wing);
    tri(root,notch,outer(-.286,.82),wing);
    tri(e,knuckle,root,wing);
    tri(e,root,outer(-.253,.62),tips);

    const tail=p(-.448,.032+.026*sin(t*3+i),s*(.105+.03*burst));
    tri(hip,tail,rump,back);
    tri(hip,rump,p(-.357,.02,s*.043),tips);
  }
}

export function swifts(b,t,wind=1) {
  for(let i=0;i<flock.length;i++){
    const [offset,drift,h,span]=flock[i];
    const phase=i*1.63;
    const a=arc0+.193*t+(offset+.55*sin(t*.81+phase))/orbit;
    const r=orbit+drift+.57*sin(t*.57+phase);
    const y=14+h+.45*sin(t*1.23+phase)+1.13*(1-cos(t*.41))+.19*wind*sin(.61*t);
    b.at(r*cos(a),y,r*sin(a),-a-tau/4,span,()=>bird(b,t,i));
  }
}
