// Sparse landmarks anchored to the terrain. Each patch owns its own seed,
// so revisiting a stretch of pasture recreates all of its rocks and trees.
import {random,tau,tint} from './geometry.js';

const {cos,sin,floor,abs}=Math;
const choose=(rng,colors)=>colors[floor(rng()*colors.length)];
const bark=0x544031,oak=0x784b32,plank=0x98633f;

// The same broken faces form the boulders, the loose stones at the foot of
// a marker, and the remains of the old sheep folds.
function stone(b,x,y,z,w,h,d,rng,moss=false){
  const color=choose(rng,[0x857d6b,0x757369,0x6a6d60,0x887e6a,0x62685f]);
  const cap=moss?choose(rng,[0x73803e,0x859345,0x677d42]):tint(color,1.13);
  const turn=rng()*tau;
  const a=[],c=[],e=[],n=6;
  for(let i=0;i<n;i++){
    const t=turn+tau*(i+.22*rng())/n;
    const u=w*cos(t),v=d*sin(t);
    const r=.86+.21*rng(),k=.46+.33*rng();
    a.push([x+u*.82,y-.15-.62*h,z+v*.82]);
    c.push([x+u*r,y+h*(.32+.28*rng()),z+v*r]);
    e.push([x+u*k-.08*w,y+h*(.78+.2*rng()),z+v*k]);
  }
  for(let i=0;i<n;i++){
    const j=(i+1)%n;
    b.quad(a[i],a[j],c[j],c[i],tint(color,.65+.18*rng()));
    b.quad(c[i],c[j],e[j],e[i],tint(color,.84+.23*rng()));
    b.tri(e[i],e[j],[x,y+h,z],tint(cap,.91+.12*rng()));
  }
}

function outcrop(b,x,z,r,ground,rng){
  const a=rng()*tau;
  for(let i=0;i<6;i++){
    const k=i===0?r:r*(.19+.44*rng());
    const u=x+(i?cos(a+i)*r*(.8+1.11*rng()):0);
    const v=z+(i?sin(a+i)*r*(.87+.51*rng()):0);
    stone(b,u,ground(u,v)-.05,v,k,k*(.65+.32*rng()),k*(.58+.49*rng()),rng,i%3!==1);
  }
}

function fold(b,x,z,ground,rng){
  const a=rng()*tau;
  for(let i=-6;i<=6;i++){
    if(rng()<.21)continue;
    const v=.16*sin(i)+.035*i*i;
    const px=x+.78*i*cos(a)-v*sin(a),pz=z+.78*i*sin(a)+v*cos(a);
    const y=ground(px,pz),h=.36+.19*rng();
    stone(b,px,y-.037,pz,.46,h,.44,rng);
    if(rng()<.64)stone(b,px+.04,y+h*.76,pz,.36,.18+.27*rng(),.39,rng,true);
    else stone(b,px-.63,ground(px-.63,pz+.39)-.04,pz+.39,.29,.24,.23,rng);
  }
}

// A low, weathered mail marker. One end of the knotted scarf catches the
// wind. The pale cuts in the dark board echo the crest on the hull.
function marker(b,x,z,ground,rng){
  const y=ground(x,z);
  b.at(x,y-.05,z,(rng()-.5)*.82,1.72,()=>{
    b.beam([-.04,-.22,0],[.034,1.17,0],.165,bark);
    b.box(.026,1.12,0,.216,.087,.21,plank,0,0,-.07);
    b.box(.026,1.163,0,.17,.034,.18,0xcdad70);
    b.box(.11,.879,.097,1.046,.285,.076,oak,0,0,.047);
    b.box(.1,1.016,.097,1.074,.035,.106,plank,0,0,.047);
    b.tri([.62,.762,.106],[.62,1.037,.106],[.803,.93,.106],plank);
    for(const sign of [-1,1]) {
      b.beam([.06,.858,.142],[.06+sign*.136,.96,.142],.027,0xe5cea0);
      b.beam([.06,.939,.142],[.06+sign*.136,.817,.142],.026,0xdcb987);
    }
    b.box(.06,.886,.143,.298,.165,.012,0x4c352d);
    b.box(.06,.949,.153,.29,.018,.016,0xecd7ab);
    b.box(.06,.811,.153,.29,.018,.016,0xecd7ab);
    b.box(.02,.647,.012,.21,.134,.21,0xc14129,0,.14);
    b.box(-.116,.62,.079,.178,.168,.17,0x9c3924,.31,.14,.22);
    const scarf=[[-.077,.727,.085],[-.32,.588,.151],[-.504,.507,.207],
      [-.749,.49,.163],[-.844,.518,.112],[-1.04,.596,.093]];
    for(let i=1;i<scarf.length;i++){
      const foot=([a,c,d])=>[a-.015,c-.147,d+.026];
      const p=scarf[i-1],q=scarf[i];
      b.quad(p,q,foot(q),foot(p),i===4?0xfcd581:0xd84c27,8);
    }
  });
  for(let i=0;i<7;i++){
    const t=i*tau/7,w=.18+.16*rng(),u=x+.44*sin(t),v=z+.32*cos(t);
    stone(b,u,ground(u,v),v,w,w*(.83+.42*rng()),w*.91,rng,i%2);
  }
}

// Flattened crowns in loose overlapping tiers. The broken outer leaves are
// individual facets, with the same foliage tag as the garden trees.
function crown(b,x,y,z,r,color,rng){
  const ridge=[x-.18*r,y+.59*r,z],rim=[],top=[];
  const n=8,phase=tau*rng(),shade=tint(color,.65);
  for(let i=0;i<n;i++){
    const a=(i+rng()*.17)*tau/n+phase,k=.85+.29*rng();
    const u=r*cos(a)*k,v=r*sin(a)*k;
    rim.push([x+u*1.12,y+r*(.18*rng()-.09),z+v*.91]);
    top.push([x+u*.57-.14*r,y+r*(.28+.24*rng()),z+v*.66]);
  }
  for(let i=0;i<n;i++){
    const j=(i+1)%n;
    b.tri([x,y-.33*r,z],rim[i],rim[j],tint(shade,.91+.21*rng()),3);
    b.quad(rim[i],rim[j],top[j],top[i],tint(color,.8+.27*rng()),3);
    b.tri(top[i],top[j],ridge,tint(color,1.12+.23*rng()),3);
    for(let k=0;k<3;k++){
      const p=k===0?top[i]:rim[i],q=k===0?top[j]:rim[j];
      const u=rng(),v=u+.2+.4*rng();
      const a=p.map((t,h)=>t*(1-u)+q[h]*u);
      const w=p.map((t,h)=>t*(1-v)+q[h]*v);
      const m=[a[0]+(a[0]-x)*.24-.1*r,a[1]+r*(rng()-.58)*.49,a[2]+.26*(a[2]-z)];
      b.tri(a,w,m,tint(color,.79+.52*rng()),3);
    }
  }
}

function tree(b,x,z,scale,ground,rng){
  const hue=choose(rng,[0x526d38,0x435e3d,0x6d7c36,0x445936,0x5c793d]);
  b.at(x,ground(x,z),z,(rng()-.5)*.54,scale,()=>{
    const base=[0,-.61,0],fork=[-.28,1.69,0],trunk=[-.215,2.38,.1];
    b.cylinder(base,fork,.246,.142,6,bark);
    b.cylinder(fork,trunk,.16,.129,5,bark);
    for(let k=0;k<6;k++){
      const a=tau*(k*.38+.09),w=1.86-k*.187;
      const end=[w*cos(a)-1.28+.24*rng(),2.4+.347*k,w*sin(a)];
      const begin=k<2?fork:trunk;
      const elbow=[end[0]*.52,begin[1]+.45+.13*k,end[2]*.41];
      b.cylinder(begin,elbow,.101,.074,4,bark);
      b.cylinder(elbow,end,.078,.041,4,bark);
      crown(b,...end,1+.47*rng(),tint(hue,.84+.25*rng()),rng);
    }
  });
}

// Distant tiled roofs and narrow paper windows catch the evening light.
function croft(b,x,z,angle,s,ground,rng){
  const roof=choose(rng,[0x38363a,0x744334,0x453b39]);
  b.at(x,ground(x,z),z,angle,s,()=>{
    b.box(0,-.37,0,4.96,4.03,2.36,0x78513a);
    b.box(0,1.56,0,5.01,.16,2.4,bark);
    b.box(0,2.57,0,5.67,.14,.23,0x3f312e);
    b.box(1.226,2.317,-.571,.335,1.345,.326,bark);
    for(const side of [-1,1]){
      const q=side*2.48;
      b.tri([q,1.6,-1.18],[q,2.55,0],[q,1.6,1.18],0xc6ab80);
      const eave=side*1.56;
      b.quad([-2.78,2.57,0],[2.78,2.57,0],[2.88,1.57,eave],[-2.88,1.57,eave],roof);
      b.box(0,1.556,eave,5.83,.092,.104,0x4e352b);
      for(const u of [-1.27,.98]){
        const y=1.12,v=side*1.196;
        b.box(u,y,v,1.04,.58,.045,rng()<.28?0xd59f5a:0xffd485,0,0,0,1);
        for(const t of [-.254,0,.254])b.box(u+t,y,side*1.228,.046,.61,.042,bark);
      }
    }
  });
}

export function waymarks(b,chunk,ground){
  const rng=random(Math.imul(chunk^0x51f12a5,0x6f8bca89)),center=chunk*48;
  const side=()=>rng()<.5?-1:1;
  const at=r=>center+(rng()-.5)*r;
  if(chunk===0){
    marker(b,15.3,9.7,ground,rng);
    outcrop(b,-8.4,9.3,1.02,ground,rng);
    outcrop(b,11.4,-14.8,.81,ground,rng);
    croft(b,-17,-74.7,.32,1.12,ground,rng);
    croft(b,-9.4,-76,.48,.88,ground,rng);
    tree(b,-14,-79,1.33,ground,rng);
    tree(b,-4.5,-75,.78,ground,rng);
    tree(b,14,61,.84,ground,rng);
    return;
  }
  if(chunk===-1){
    tree(b,-44,-31,1.16,ground,rng);
    tree(b,-48.9,-30.5,.68,ground,rng);
    outcrop(b,-41.4,-29.6,1.21,ground,rng);
  }
  if(rng()<.21)marker(b,at(42),side()*(9.6+rng()*9),ground,rng);
  const clusters=1+floor(4*rng());
  for(let i=0;i<clusters;i++){
    const r=.67+.5*rng();
    outcrop(b,at(39),side()*(11+33*rng()),r,ground,rng);
  }
  if(rng()<.37)fold(b,at(32),side()*(16+24*rng()),ground,rng);
  if(rng()<.78){
    const x=at(21),z=side()*(35+rng()*48);
    const count=1+floor(3*rng());
    for(let j=0;j<count;j++)tree(b,x+5.7*(j-1),z+4*rng(),.66+.64*rng(),ground,rng);
  }
  if(rng()<.3){
    const x=at(14),z=side()*(99+35*rng()),a=rng()*.9;
    const count=2+floor(2*rng());
    for(let j=0;j<count;j++)croft(b,x+7.9*(j-1),z+rng()*5,a+.43*rng(),.84+.37*rng(),ground,rng);
    tree(b,x+12,z+4,1.21,ground,rng);
  }
}
