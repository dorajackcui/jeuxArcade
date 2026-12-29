import {point,rad,U,height,canPlant} from './terrain.js';
import {random,tau,tint} from './geometry.js';
const {cos,sin,hypot,PI}=Math;
const post=0x66452f, plank=0x956541, iron=0x302d28, cap=0x664239;
export function lamp(b){
  b.cylinder([0,-.1,0],[0,.125,0],.085,.057,7,iron);
  b.cylinder([0,.07,0],[0,.92,0],.037,.021,7,0x384036);
  b.box(0,.92,0,.208,.058,.208,iron);
  b.box(0,1.026,0,.168,.21,.168,0xffda94,0,0,0,2);
  for(const i of [-1,1])for(const j of [-1,1])b.box(i*.081,1.021,j*.081,.017,.2,.017,iron);
  b.cylinder([0,1.124,0],[0,1.22,0],.195,.045,4,cap);
  b.light(0,.99,0,3.15,1.57);
}

function fence(b,coords,posts=false){
  for(let k=1;k<coords.length;k++){
    const [x,z]=coords[k-1],[u,v]=coords[k];
    const n=Math.ceil(hypot(x-u,z-v)/2.48);
    const p=(i,h)=>point(x+(u-x)*i/n,z+(v-z)*i/n,h);
    for(let j=0;j<=n;j++){
      if(j||k===1){
        b.box(...p(j,.132),.051,.377,.057,post);
        b.box(...p(j,.332),.057,.031,.062,0xb18458);
      }
      if(j===n)break;
      for(const h of [.134,.275])b.beam(p(j,h),p(j+1,h),.036,plank,.065);
      if(posts)for(let t=1;t<5;t++)b.box(...p(j+t/5,.15),.057,.3,.044,t%2?post:plank);
    }
  }
}

function bench(b){
  for(const x of [-.225,.225]){
    for(const z of [-.052,.052])b.box(x,.04,z,.029,.204,.041,iron);
    b.box(x,.174,-.064,.025,.25,.038,iron);
  }
  for(let i=0;i<3;i++)b.box(0,.15,-.069+.064*i,.61,.033,.054,plank);
  for(let i=0;i<2;i++)b.box(0,.232+.072*i,-.064,.605,.055,.034,0x825438);
}
function postSign(b){
  b.cylinder([0,-.1,0],[0,1.136,0],.028,.023,8,0x888577);
  b.box(0,.954,0,.278,.138,.079,0xede5ca);
  // Miniature wayfinding stripes echo the regional hiking signs.
  for(const d of [-1,1]){
    for(let i=0;i<3;i++){
      const y=.816-.107*i,col=i===2?0x38689b:0xffb511;
      b.box(d*.244,y,0,.482,.096,.044,col,0,0,0,14);
      for(const s of [-1,1]){
        b.tri([d*.481,y-.048,s*.022],[d*.481,y+.048,s*.022],[d*.564,y,s*.022],col,14);
        for(const x of [.128,.247,.395])b.box(d*x,y,s*.023,.092,.014,.005,iron);
        b.box(d*.482,y,s*.023,.052,.035,.007,0xfaeee4);
        b.box(d*.482,y,s*.028,.052,.015,.007,0xbb3e2d);
      }
    }
  }
}
function spring(b){
  b.box(0,.025,0,1.06,.131,.592,0x807962);
  b.box(0,.248,0,.914,.044,.367,0x286166,0,0,0,5);
  for(const d of [-1,1]){
    b.box(0,.166,d*.228,1,.288,.093,0x93846e);
    b.box(d*.456,.166,0,.09,.288,.392,0xb29478);
  }
  b.box(-.525,.45,0,.19,1,.19,post);
  b.box(-.525,.98,0,.234,.063,.234,0x965537);
  b.cylinder([-.46,.737,0],[-.29,.737,0],.029,.023,7,0x937e4e);
  b.cylinder([-.29,.74,0],[-.29,.258,0],.012,.018,6,0xafd6cb,6);
}
const flags=[[-14.4,2.8,5.01,-1.03],[26,2.6,4.95,.78],[-51.5,39,5.36,-.56]];
export function furnishings(b){
  for(const [x,z,h] of flags){
    b.cylinder(point(x,z,-.14),point(x,z,h/U),.027,.017,8,0xd6c8af);
    b.cylinder(point(x,z,h/U),point(x,z,h/U+.058),.036,.012,6,0xf8cb85);
  }
  fence(b,[[-9.64,-14.3],[-14.5,-4],[-18.98,4.6],[-21,9],[-12,11],[-4,12],[-1,11]]);
  fence(b,[[5.1,-16.5],[12.8,-20.5],[18.8,-17.2]]);
  fence(b,[[10,12.9],[15,14.9],[24.9,31],[23,37]],true);
  fence(b,[[2.2,15.2],[3,28],[4.2,39.3],[2,52.2],[-7,55.8],[-20,52]]);
  fence(b,[[-30,-18],[-38,-25],[-45,-29],[-52,-32]],true);
  fence(b,[[26,-25],[32,-32],[37,-36],[47,-34],[58,-29],[66,-24]]);
  fence(b,[[34,-7],[40,-5],[46,-3],[51,2]]);
  fence(b,[[4,-43.4],[1,-42],[-4,-30.5]]);
  fence(b,[[-56.5,48],[-61.3,56],[-73,54]]);
  for(const [x,z,yaw] of [[-8,9.16,28],[-5.36,10.13,8],[24.2,13.8,108],[-19,-10,98]]){
    b.at(...point(x,z),rad(yaw),1,bench);
  }
  b.at(...point(-21.36,5.93),rad(53),1,postSign);
  b.at(...point(-32,-4),rad(-42),1,spring);
}

export function flutter(b,t,wind){
  for(const [x,z,h,a] of flags){
    b.at(...point(x,z,h/U-.04),a,1,p=>{
      const at=(i,j)=>{
        const u=i/13;
        return [.025+u*.562,-j/23.1-u*(.025+.044*cos(6*u+2*t)*wind),
          u*.032+.083*wind*u*sin(7*u-4*t+a*7+j*.07)];
      };
      for(let i=0;i<13;i++)for(let j=0;j<13;j++){
        const u=Math.abs(i-6),v=Math.abs(j-6),cross=u<=4&&v<=1||v<=4&&u<=1;
        p.quad(at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1),cross?0xfff6da:0xe02f27,14);
      }
    });
  }
  // Choughs rise on a thermal over the eastern rim.
  for(let i=0;i<6;i++){
    const a=t*.29+i*.37,k=i*.91,s=sin(t*5.45+k);
    const x=14+7*cos(a)+2*cos(k),z=7.2*sin(a)+1.4*i,y=8.1+.69*cos(a*3)+.381*i;
    b.at(x,y,z,-a,1,p=>{
      for(const d of [-1,1]){
        p.tri([0,0,-.12],[d*.245,.035*s,0],[0,.025,.141],0x292a2a);
        p.tri([d*.17,.031*s,-.03],[d*.414,.122*s,-.042],[d*.215,.05*s,.041],0x423837);
      }
    });
  }
}
