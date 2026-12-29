import {random,tint} from '../core/geometry.js';
import {PI,ceil,lerp,abs} from '../core/math.js';
import {roof} from '../town/gruebi/chalet.js';
import {inlay} from '../town/street.js';
import {pair,cream,wood,iron,bark,umber,grey,pewter,teal,slate} from './kit.js';

export function pitch(b,lod,{w,d,h,rise,eave=1,slates=slate,seed=233,colour=cream,truss=true,chimney=false}){
  const peak=h+rise;
  for(const k of pair){
    const z=k*d*.5;
    b.tri([-w*.5,h-.04,z],[0,peak+.018,z],[w*.5,h-.04,z],colour,22);
    if(lod<2&&truss){
      b.box(0,h,z,w+.244,.138,.144,wood);
      b.box(0,h+rise*.5,z,.138,rise,.178,wood);
      for(const s of pair){
        const u=w*.38*s;
        b.beam([u,h-.688,z+k*.129],[u+s*.818,h+.283,z+k*.35],.104,wood);
        b.box(u,h-.317,z,.149,.898,.172,wood);
        b.beam([u,h+.052,z],[s*.088,peak-.227,z],.114,umber);
      }
      if(lod===0)for(let i=-5;i<=5;i++)b.box(i*w*.086,h-.093,z+.077*k,.128,.176,.37,bark);
    }
  }
  if(lod<=1){
    b.at(0,0,0,0,3.5,t=>roof(t,random(seed),w/3.5,d/3.5,h/3.5,rise/3.5,eave,slates,chimney?0:3));
    return;
  }
  const a=w*.5+1.351*eave,f=d*.5+1.36*eave;
  for(const k of pair){
    const p=(i,s,dy=0)=>[k*i*a,peak-i*a*rise*2/w+dy,f*s];
    b.quad(p(0,-1,.139),p(0,1,.139),p(1,1,.139),p(1,-1,.139),slates);
    b.quad(p(1,-1,.14),p(1,1,.14),p(1,1,-.082),p(1,-1,-.082),bark);
    for(const s of pair)b.beam(p(0,s,.037),p(1,s,.037),.287,wood,.195);
  }
}
export function leanTo(b,lod,w,d,h,fall=.271,c=grey,metal=iron,n=ceil(w/3.71)){
  const angle=Math.atan2(fall,d),mid=h-.5*fall;
  b.box(0,mid,d*.5,w,.137,d+.135,c,angle);
  b.box(0,h-fall-.084,d,w+.083,.262,.144,metal);
  b.box(0,mid-.116,d*.5,w,.123,d+.081,metal,angle);
  if(lod>1)return;
  b.box(0,h-fall+.036,d+.086,w+.133,.086,.226,pewter);
  if(!lod){
    const strips=ceil(w/.822);
    for(let i=0;i<=strips;i++)b.box(w*(i/strips-.5),mid+.091,d*.5,.051,.053,d+.087,tint(c,1.23),angle);
  }
  for(let i=0;i<=n;i++){
    const x=w*(i/n-.5)*.986;
    b.beam([x,h-.248,.023],[x,h-fall-.288,d],.097,metal);
    b.beam([x,h-1.029,.032],[x,h-fall-.219,d*.829],.081,metal);
    b.box(x,h-.687,.127,.152,.933,.149,metal);
    if(!lod){
      b.box(x,h-1.063,.192,.187,.157,.217,tint(metal,1.286));
      for(const k of [.284,.517,.724]){
        const bottom=lerp(h-1.029,h-fall-.219,k/.829),top=h-.251-k*fall;
        b.box(x,(top+bottom)*.5,k*d,.063,abs(top-bottom),.064,metal);
      }
    }
  }
}
export function wing(b,lod,x,z,w,d,h,rise,c,tiles=slate){
  // Ridge perpendicular to the main house. Keep the junction below
  // the painted gable and let the fascia bridge the two halves.
  b.at(x,0,z,PI*.5,1,t=>{
    t.box(0,h*.489,0,d,1.022*h,w,c,0,0,0,22);
    pitch(t,lod,{w:d,d:w,h,rise,colour:c,truss:false,slates:tiles,seed:8924,eave:.584});
  });
}
export function door(b,lod,x,y,z,w=1.35,h=2.438,c=teal){
  b.at(x,y,z,0,1,t=>{
    t.box(0,h*.5,.059,w+.213,h+.129,.144,bark);
    inlay(t,0,h*.5,.141,w,h,c);
    inlay(t,0,h*.652,.148,w*.811,h*.547,0xffb866,1);
    if(lod)return;
    t.box(0,h*.664,.168,w*.881,.047,.065,c);
    for(const s of pair){
      t.box(.156*s*w,h*.664,.166,.052,.57*h,.059,c);
      inlay(t,s*w*.204,h*.193,.149,.368*w,h*.262,tint(c,.69));
      inlay(t,s*w*.204,h*.193,.154,.309*w,h*.221,tint(c,1.08));
    }
    t.box(w*.349,h*.407,.204,.146,.049,.081,0xe2ae5b);
    t.box(0,.029,.183,w+.236,.086,.467,pewter);
  });
}
