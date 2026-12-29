import {random,tint} from '../core/geometry.js';
import {deg,abs,cos,sin,max,min,clamp,hypot,hash2,round,PI,floor,noise,seed2} from '../core/math.js';
import {district} from '../core/district.js';
import {chalet,types,inlay} from './gruebi/chalet.js';
import {lots as originals,distance as edge} from './gruebi/terrain.js';
import {WEST,SOUTH} from '../land/atlas.js';

// These prime plots get an individually authored landmark, open terrace,
// or breathing space in the square. Generic builders never overwrite them.
const reserved=new Set([
  10533,10599,10000,10790,10535,10010,10011,10084,40193,
  10317,10351,10157,10031,10045,10284,10423,10496,40420,40001,
  10162,10834,10059,10193,10655,10791,10345
]);
const deliberate=new Map([
  // Turn the short face of a few houses toward the street. Drop a storey
  // on the hotel and keep gaps between its roof line and the white spire.
  [10037,{h:12.34,levels:4,rise:3.12,variant:2,d:23.9}],
  [10042,{w:14.8,d:12,variant:1,h:6,levels:2}],
  [10349,{variant:0,rise:2.56,w:10,d:11.6}],
  [10795,{variant:1,rise:2.03,h:5.98,levels:2}],
  [10205,{variant:1,w:21.7,d:15.74,rise:3.18,h:6.24,levels:2}],
  [10492,{variant:4,levels:2,h:5.79,d:17.6}],
  [10087,{variant:0,h:6,levels:2}],
  [10498,{variant:1,h:7.86,levels:3}],
  [10523,{variant:3,w:12.7,rise:2.64}],
  [10079,{variant:1,h:5.24,levels:2}],
  [10755,{variant:0,h:5.85,levels:2}],
  [40011,{h:7,levels:2,w:21,d:10}],
  [40779,{variant:1,h:9.083,levels:3,w:24.573,d:15.987}],
  [40574,{variant:4,h:8.48,levels:3,w:20.34,d:16.611,rise:3.377}],
  [40922,{variant:0,h:6.388,levels:2,w:10.391,d:9.112,rise:2.433}],
  [40886,{h:7.21,rise:3.62,levels:2,variant:2}]
]);
// Ochre slate in the sun, pine left to turn silver on the wet side.
// The same four dyes are carried through all scales of that building.
const painted=new Map([
  [10037,[0x674333,0x663725,0xf6deab,0x473b38]],
  [10205,[0x75442c,0x4f7565,0xe1c59b,0x504847]],
  [10042,[0xaf6a44,0x385d4c,0xe6d7b9,0x924f39]],
  [10795,[0x995d36,0x732d1f,0xf0dfb4,0x814e35]],
  [40574,[0x895338,0x376354,0xe9d3a9,0x823d2d]],
  [40157,[0x965c40,0x437565,0xe8c993,0x4f3935]],
  [40922,[0x795235,0x912b20,0xe8cfa2,0x423738]],
  [10787,[0x78553e,0x497d58,0xe6d4b3,0x514b49]]
]);
function dyes(id,v){
  if(painted.has(id))return painted.get(id);
  const base=types[v],i=hash2(id,81),j=hash2(id,83);
  return [tint(base[0],.838+.343*j),base[1],tint(base[2],.883+.155*j),
    i<.064?0x88533e:i<.237?0x555458:tint(base[3],.915+.335*j)];
}
const pair=[-1,1];
export function lotDistance(lot,x,z){
  const u=x-lot.x,v=z-lot.z;
  return max(abs(u*lot.co-v*lot.si)-lot.w*.5,abs(u*lot.si+v*lot.co)-lot.d*.5);
}
function touches(a,b){
  const dx=b.x-a.x,dz=b.z-a.z;
  if(dx*dx+dz*dz>(a.radius+b.radius)**2)return false;
  const dot=abs(a.co*b.co+a.si*b.si),cross=abs(a.co*b.si-a.si*b.co);
  return 2*abs(dx*a.co-dz*a.si)<a.w+dot*b.w+cross*b.d+.22
      && 2*abs(dx*a.si+dz*a.co)<a.d+dot*b.d+cross*b.w+.22
      && 2*abs(dx*b.co-dz*b.si)<b.w+dot*a.w+cross*a.d+.22
      && 2*abs(dx*b.si+dz*b.co)<b.d+dot*a.d+cross*a.w+.22;
}

export function selectHamlets(atlas){
  const candidates=[];
  for(const [id,x,ground,z,W,D,degrees,H,R,,v] of atlas.lots){
    if(reserved.has(id))continue;
    const yaw=degrees*deg;
    const co=cos(yaw),si=sin(yaw);
    const old=abs(x-WEST)<82&&abs(z-SOUTH)<79;
    const major=deliberate.has(id)||old;
    const area=W*D;
    const street=x>-292&&x<131&&z>-2110&&z<-1020;
    const alpine=x>-1400&&x<-667&&z>1740&&z<2670;
    const platform=x>-1080&&x<-823&&abs(z)<272;
    const key=hash2(id,171);
    const scale=noise(x/183+.84,z/158+3.1);
    if(!major){
      if(min(W,D)<4.69||area<47||max(W,D)>51||H<2.03||max(W,D)>min(W,D)*3)continue;
      const weight=area>104?.148:0;
      // Concentrate roofs in little groups with meadows between them.
      if(key>weight+(street?.68:alpine?.644:platform?.92:.122+.55*scale))continue;
      if(x< -2110||z>3220||x>2640||z<-3000)continue;
      if(R<.55&&key>.341)continue;
    }
    const w=min(29,W*(W>18?.87:.948));
    const d=min(32,D*(D>22?.9:.964));
    const rise=clamp(R,.121*w,.238*w);
    const h=clamp(H+min(R-rise,1.19),2.4,15.2);
    const levels=clamp(round(h/2.92),1,5);
    const variant=H<3.16&&key<.76?3:v===5?2:v;
    const lot={id,x,y:ground,z,w,d,h,levels,variant,yaw,co,si,rise,old,seed:seed2(id,713),
      priority:major?1e5+area:area+71*key,...deliberate.get(id)};
    lot.palette=dyes(id,lot.variant);
    lot.radius=hypot(lot.w,lot.d)*.5+2.35;
    lot.high=lot.h+lot.rise+2;
    candidates.push(lot);
  }
  const kept=[];
  for(const a of candidates.sort((a,b)=>b.priority-a.priority)){
    if(kept.some(b=>touches(a,b)))continue;
    const {x,z}=a;
    // Keep the original houses and paths clear even at the edge of the
    // Mürren inset where the two surface grids blend into one.
    if(!a.old&&abs(x-WEST)<113&&abs(z-SOUTH)<109&&
       originals.some(o=>edge(o,x-WEST,z-SOUTH)<a.radius-1))continue;
    const {w,d,si,co}=a;
    let minY=a.y;
    for(const i of pair)for(const k of pair)
      minY=min(minY,atlas.height(x+i*w*.49*co+k*d*.49*si,z-i*w*.49*si+k*d*.49*co));
    a.socle=clamp(a.y-minY+.93,1.74,9);
    if(a.y-minY>6.23&&!deliberate.has(a.id))continue;
    kept.push(a);
  }
  return kept;
}

function screen(b,W,h,levels,v,side,lit,rng,wood,plaster,shutter,lod){
  const medium=lod===1;
  const storey=h/levels;
  const count=clamp(round(W/(side?4.2:3.17)),2,6);
  const spacing=W*.9/count;
  const width=min(storey*.47,spacing*.393,1.59);
  for(let i=0;i<levels;i++){
    const y=i*storey;
    const base=(!i&&levels>1&&(v===1||v===4))||v===2?plaster:wood;
    inlay(b,0,y+storey*.5,.015,W,storey,tint(base,.911+.126*rng()));
    if(medium){
      inlay(b,0,y+.103,.039,W+.11,.19,0x4b3024);
      if(base===wood)for(let k=1;k<6;k++)
        inlay(b,0,y+storey*k/6,.021,W,.083,tint(wood,.68));
    }
    if(v===3){
      if(lit)inlay(b,0,y+storey*.426,.062,W*.54,storey*.82,0x482c21);
      else for(const j of pair)inlay(b,j*W*.226,y+storey*.71,.043,W*.228,storey*.217,0x31271f);
      continue;
    }
    const balcony=medium&&lit&&i>0&&(i===levels-1||v===2);
    for(let j=0;j<count;j++){
      const x=(j-.5*(count-1))*spacing;
      const door=lit&&!i&&j===floor(count*.5);
      const light=rng()<(door?.71:lit?.482:.276);
      if(door&&medium){
        inlay(b,x,storey*.412,.061,width*1.13,storey*.824,0x422a1f);
        inlay(b,x,storey*.592,.089,width*.76,storey*.226,0xecac72,1);
      }else{
        if(medium){
          inlay(b,x,y+storey*.522,.041,width+.234,storey*.533,0x382721);
          inlay(b,x,y+storey*.522,.057,width+.067,storey*.489,0xf2dfbd);
          if(v!==2)for(const s of pair)
            inlay(b,x+s*(width*.698+.137),y+storey*.517,.052,width*.308,storey*.491,shutter);
        }
        inlay(b,x,y+storey*.522,.098,width,storey*.452,light?0xffcc87:0x303939,light?1:0);
        if(medium){
          inlay(b,x,y+storey*.522,.136,.094,storey*.47,0xf7e6c0);
          if(!balcony&&lit)inlay(b,x,y+storey*.29,.147,width*1.08,.106,0x925638);
        }
      }
    }
    if(balcony){
      b.box(0,y,.54,W*.819,.241,1.11,0x603c29);
      b.box(0,y+.48,1.08,W*.79,.814,.099,0x865335);
      inlay(b,0,y+.898,1.16,W*.82,.093,0x493125);
      for(const s of pair){
        inlay(b,W*.223*s,y+.804,1.19,W*.264,.301,0xb23c2b);
        inlay(b,W*.223*s,y+.94,1.206,W*.243,.143,0x738539);
      }
    }
  }
}

function reduced(b,l,lod,eave){
  const {w,d,h,rise:H,variant:v,seed,levels,socle}=l;
  const rng=random(seed);
  const [logs,shutter,plaster,tile]=l.palette||types[v];
  const wood=tint(logs,.86+.244*rng());
  const plain=lod>=3;
  const roof=tint(tile,.89+.414*rng());
  const X=w/2,Z=d/2;
  const A=X+clamp(w*.127,.64,1.52)*eave;
  const C=Z+clamp(d*.144,.76,1.53)*eave;
  for(const s of pair){
    const q=(x,z,bias=0)=>[x,h+H*(1-abs(x)/X)+bias,z];
    b.quad(q(0,-C),q(s*A,-C),q(s*A,C),q(0,C),roof);
    if(lod<2){
      const dark=tint(tile,.54);
      for(let j=0;j<8;j++){
        const r=s*A*(j+1)/8;
        b.quad(q(r,-C,.031),q(r,C,.031),q(r-.067*s,C,.031),q(r-.067*s,-C,.031),dark);
      }
      for(const side of pair)b.beam(q(0,side*C),q(s*A,side*C),.216,wood,.146);
      b.beam(q(s*A,-C),q(s*A,C),.165,0x67544a);
    }
    b.tri([-X,h,s*Z],[X,h,s*Z],[0,h+H,s*Z],wood);
    if(plain){
      const c=v===2?plaster:wood;
      b.quad([-X,-socle,s*Z],[X,-socle,s*Z],[X,h,s*Z],[-X,h,s*Z],c);
      b.quad([s*X,-socle,-Z],[s*X,-socle,Z],[s*X,h,Z],[s*X,h,-Z],tint(c,.928));
      if(v===3)continue;
      for(const front of [true,false]){
        const side=front?w:d;
        const zFloor=front?s*Z:0;
        b.at(front?0:s*X,0,zFloor,front?(s===1?0:PI):s*PI/2,1,t=>{
          const base=levels>1&&(v===1||v===4);
          if(base)inlay(t,0,(h/levels-socle)*.5,.102,side,h/levels+socle,plaster);
          const level=levels>1&&l.id%2?.692:.478;
          for(const j of pair){
            const lit=hash2(l.id+j,(front?3:13)+s)<(front?.52:.376);
            inlay(t,j*side*.237,h*level,.24,min(side*.19,1.91),min(1.54,h*.446),
              lit?0xf4c789:0x342b28,lit?1:0);
          }
        });
      }
    }else{
      b.at(0,0,s*Z,s===1?0:PI,1,()=>{
        screen(b,w,h,levels,v,false,s===1,rng,wood,plaster,shutter,lod);
        if(H>1.36&&v!==3)inlay(b,0,h+H*.313,.065,min(1.39,w*.18),H*.401,s>0?0xffc166:0x3d302a,s>0?1:0);
      });
      b.at(s*X,0,0,s*PI/2,1,()=>screen(b,d,h,levels,v,true,false,rng,wood,plaster,shutter,lod));
    }
  }
  if(plain)return;
  b.box(0,.085-socle*.5,0,w+.064,socle+.06,d+.064,0x978676);
  if(lod===1&&v!==3){
    const x=w*(seed%2?.223:-.223),z=-d*.244;
    const y=h+.554*H;
    b.box(x,y+.37,z,.637,1.83,.804,0xb7a48c);
    b.box(x,y+1.55,z,.798,.167,.94,0x393230);
    b.chimney?.(x,y+1.615,z);
  }
}
export function drawHamlet(b,lot,lod,eave=1){
  const {x,y,z,yaw,seed,levels,variant,w,d,h,rise,socle}=lot;
  b.at(x,y,z,yaw,1,t=>{
    if(lod!==0)reduced(t,lot,lod,eave);
    else{
      if(socle>1.93)t.box(0,-.5*socle-.86,0,w+.042,socle-1.31,d+.042,0x847566);
      t.at(0,0,0,0,3.5,p=>chalet(p,{w:w/3.5,d:d/3.5,h:h/3.5,
        rise:rise/3.5,variant,levels,seed,eave,palette:lot.palette}));
    }
  });
}
export function hamlets(ctx){
  const lots=selectHamlets(ctx.atlas);
  ctx.lots=lots;
  const build=(b,row,lod)=>drawHamlet(b,row,lod,ctx.cfg.eaveDepth);
  const style=()=>String(ctx.cfg.eaveDepth);
  const regular=district(ctx,'houses',lots.filter(r=>!r.old),build,
    {step:63,cutoffs:[164,54,19],memory:43,limit:3110,style});
  const centre=district(ctx,'village',lots.filter(r=>r.old),build,
    {step:123,cutoffs:[220,55,18],memory:7,visible:()=>!ctx.gruebi,style});
  return {draw(view,t){regular.draw(view,t);centre.draw(view,t)}};
}
