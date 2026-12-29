import {PI,lerp,ceil,sin,cos,tau} from '../core/math.js';
import {random,tint} from '../core/geometry.js';
import {stair,seat,trailPost,geraniums} from '../town/street.js';
import {floret} from '../land/meadow.js';
import {iron,pewter,pine,teal,cedar,wood,bark,cream,pair,pendant,board} from './kit.js';
import {safetyRail,planter,lantern} from './platform.js';
import {groundAt} from './garden.js';
import {deck} from './portico.js';

const Q=PI*.5,H=4.373,high=7.654,Z=-23.761,a=-10.424,c=8.334,span=c-a;
const moss=0x44635a,light=0x93a591,rock=0x827663;
const cap=0xb4a388;

// Flower-strewn grass above the retaining wall. The same rooted stems
// as the alpine meadow below, with short patches around a picnic bench.
export function flowerIsland(b,lod,x,y,z,w,d,seed=199,col=0x889a46,count=1){
  b.box(x,y-.025,z,w,.091,d,col,0,0,0,16);
  if(lod>1)return;
  const rng=random(seed);
  for(let i=0;i<w*d*count*(lod?1:5);i++){
    const X=x+(rng()-.5)*(w-.28),V=z+(rng()-.5)*(d-.225);
    const a=tau*rng();
    const m=.041+.071*rng(),dx=m*cos(a),dz=m*sin(a);
    const h=.057+.129*rng();
    const leaf=tint(col,.62+.682*rng());
    b.tri([X-dx,y,V-dz],[X+dx,y,V+dz],[X+.073,y+h,V-dx],leaf,9);
    if(i%8===0){
      floret(b,X,y,V,h+.078,.039+.05*rng(),a,[0xffe9be,0xf59f38,0xf7d987,0xf6e7f2,0xd7764b][i%5],!lod);
    }
  }
}
function guard(b,lod,x0,x1,y,z){
  const width=x1-x0;
  safetyRail(b,lod,(x0+x1)*.5,y,z,width,1.186,iron,ceil(width/2.422));
  b.box(.5*(x1+x0),y+1.207,z,width+.221,.107,.161,cedar);
  b.box(.5*(x1+x0),y+.041,z,width+.076,.212,.226,light);
}
function bridge(b,ctx,lod,s){
  const g=groundAt(ctx,s);
  const w=.5*(a+c);
  const half=1.817;
  deck(b,lod,a-.094,Z-half-.064,c+.084,Z+half+.063,high,{base:null,c:0x9e917e});
  for(const k of pair){
    const z=Z+k*half;
    guard(b,lod,a,c,high,z);
    b.box(w,high-.467,z,span+.176,.593,.19,moss);
    b.box(w,high-.733,z,span+.216,.086,.312,iron);
    b.box(w,high-.17,z,span+.138,.099,.249,light);
    const n=ceil(span/1.272);
    if(lod<2)for(let i=0;i<=n;i++){
      const x=lerp(a,c,i/n);
      b.box(x,high-.436,z,.094,.474,.244,teal);
      if(!lod)for(const j of pair)b.box(x,high-.44+j*.147,z+k*.131,.043,.036,.043,pewter);
    }
    if(!lod)b.at(w,high-.431,z+.169*k,k===1?0:PI,1,t=>{
      board(t,lod,'WINTEREGG',0,0,0,.196,{width:2.442,background:pine});
    });
  }
  for(const x of [a+.289,c-.342]){
    const dir=x<0?1:-1;
    const base=x<0?3.227:H;
    b.box(x,(base+high)*.5-.383,Z,1.003,high-base+.157,3.682,rock);
    b.box(x,high-.762,Z,1.216,.411,3.939,cap);
    b.box(x,high-1.017,Z,.982,.194,3.864,bark);
    for(const k of pair){
      const z=Z+k*1.52;
      b.beam([x,high-1.781,z],[x+dir*1.531,high-.419,z],.186,moss);
      b.box(x+dir*.492,high-1.547,z,.18,.479,.243,iron);
    }
  }
  if(lod<2)for(let i=1;i<=8;i++){
    const x=lerp(a,c,i/9);
    b.box(x,high-.438,Z,.144,.277,3.721,moss);
  }
  const wX=-15.311,wY=g.height(wX,Z)+.045;
  const eX=14.976,eY=g.height(eX,Z)+.039;
  for(const [x,X,Y] of [[a,wX,wY],[c,eX,eY]]){
    // No stair foot is buried even though the path traverses a slope.
    stair(b,g,[x,high,Z],[X,Y,Z],3.579,{lod,pace:.185});
    for(const k of pair){
      const z=Z+k*1.779;
      const q=[x,high+.956,z],p=[X,Y+.956,z];
      b.beam(q,p,.124,wood);
      b.beam([x,high-.134,z],[X,Y-.134,z],.187,moss);
      b.box(x,high+.47,z,.098,1.512,.103,iron);
      if(lod===0)for(let i=1;i<28;i++){
        const t=i/28;
        b.box(lerp(x,X,t),lerp(high,Y,t)+.43,z,.027,1.004,.033,iron);
      }
    }
    if(x<0)b.at(X-.781,Y, Z-1.617,Q,1,t=>lantern(t,lod,3.58,-1));
    else b.at(X+.541,Y,Z-1.734,0,1,t=>trailPost(t,'WINTEREGG',
      [[-1,'BAHNHOF',true],[1,'MÜRREN'],[-1,'GRÜTSCHALP']],lod));
  }
  for(const [x,angle] of [[-9.547,Q],[7.268,-Q]])b.at(x,0,Z,angle,1,t=>{
    b.box(0,3.539,0,3.511,6.953,.261,rock);
    for(const k of pair)t.box(k*1.228,3.792,.144,.197,5.711,.137,cap);
    t.box(0,4.116,.139,3.739,.216,.184,cream);
    if(lod<2)pendant(t,0,6.94,.427,.816,.328,lod);
  });
  // The two road markings follow the real approach, ending at the
  // first riser. Travellers cross above both contact wires.
  if(lod<2){
    b.at(-15.986,wY,Z+1.736,-Q,1,t=>trailPost(t,'WINTEREGG',[[1,'MÜRREN'],[-1,'GRÜTSCHALP']],lod));
    b.at(15.749,eY,Z+1.934,PI,1,t=>lantern(t,lod,3.865,1));
  }
}
function lawn(b,ctx,lod,s){
  const g=groundAt(ctx,s);
  const edge=new Map();
  // A tapering apron, rather than a rectangle of concrete on grass.
  for(let i=0;i<=36;i++){
    const z=lerp(-20.522,14.154,i/36);
    const right=13.646+.088*z;
    const y=g.height(right,z)-.083;
    if(i){
      const prev=edge.get(i-1);
      b.quad([10.807,H,prev.z],[prev.right,prev.y,prev.z],[right,y,z],[10.807,H,z],0xa0957d);
    }
    edge.set(i,{z,y,right});
  }
  b.box(2.169,H+.003,-4.513,.343,.153,33.029,rock);
  flowerIsland(b,lod,4.781,H+.043,-2.894,4.876,32.035,188,0x8da044,1.71);
  for(const k of pair)b.box(4.788+2.413*k,H+.048,-2.879,.113,.194,32.11,cap);
  b.box(4.765,H+.058,13.14,4.926,.187,.126,cap);
  b.box(4.765,H+.059,-18.93,4.929,.189,.137,cap);
  b.box(2.099,H+.988,-5.631,.143,.112,39.312,wood);
  safetyRail(b,lod,5.311,H,-25.256,6.334,1.154,iron);
  safetyRail(b,lod,3.002,H,14.011,1.933,1.087,iron);
  if(lod<2){
    b.at(6.484,H+.078,6.174,Q,1,t=>seat(t));
    b.at(6.513,H+.075,10.349,Q,1,t=>seat(t));
    b.at(7.343,H,-13.064,Q,1,t=>planter(t,lod,2.519,378,cedar));
    b.at(5.017,H+.053,-11.141,-Q,1,t=>seat(t));
    b.at(8.692,H,13.395,0,1,t=>trailPost(t,'WINTEREGG',
      [[1,'RESTAURANT'],[-1,'BAHNHOF',true],[1,'MÜRREN']],lod));
    for(const z of [-16.394,1.545,11.749])b.at(2.054,H+.699,z,-Q,1,t=>geraniums(t,1.997,344+Math.round(z),true));
    b.at(6.727,H+.068,-18.121,Q,1,t=>lantern(t,lod,3.634,-1,.792));
  }
}

export function highWalk({ctx,frames,sites:{winter:s},add}){
  add('High path',s,(b,c,l)=>bridge(b,c,l,s),null,[0,5.442,Z],20,9);
  add('The upper garden',s,(b,c,l)=>lawn(b,c,l,s),null,[8,4.133,-5],22,9);
  Object.assign(frames,{
    overheadW:s.camera([-3.897,9.433,-22.231],[1.319,1.945,-6.337],45.56),
    fromHigh:s.camera([-8.032,9.351,Z-1.18],[13.714,7.648,Z+.223],48.71),
    stairsWest:s.camera([-11.857,2.993,-6.282],[-4.141,1.972,-6.071],48.7)
  });
}
