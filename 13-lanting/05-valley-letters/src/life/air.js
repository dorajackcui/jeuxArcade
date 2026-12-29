// A few moving silhouettes for the long, quiet views. Choughs follow
// thermals on the cliff face. The primaries trail the elbow on the
// downstroke and fold in a little during recovery.
import {sin,cos,PI,tau,atan2,hypot,abs,smooth,max,lerp,hash2,round} from '../core/math.js';
import {dynamicProp} from '../core/batches.js';
import {viewDistance,scaleAt,sphereVisible} from '../core/spatial.js';
import {pair,suite} from '../stations/kit.js';
import {cut} from './tailor.js';
import {aim} from '../view/frames.js';
import {fireflies,smoke} from '../town/gruebi/life.js';

const midnight=0x222332,blue=0x283241,coal=0x181820;
const ochre=0xffb61d;

function jackdaw(b,t,l){
  const active=smooth(.08,.61,cos(t*1.891+sin(t*1.36)));
  const pulse=t*23.685+sin(t*2.61);
  const flap=active*sin(pulse);
  const low=active*sin(pulse-1.217);
  if(l>1)b.box(0,0,0,.093,.083,.41,midnight);
  else{
    b.pose(0,0,0,PI*.48,0,0,1,g=>cut(g,0,0,0,.124,.214,.112,blue,.48));
    b.beam([0,.017,.045],[0,.059,.147],.093,midnight);
    cut(b,0,.052,.131,.106,.095,.096,midnight,.414);
    b.cylinder([0,.049,.164],[0,.046,.247],.024,.002,5,ochre,28);
    for(const i of pair){
      if(!l){
        b.box(.051*i,.067,.143,.012,.023,.018,coal);
        b.box(.054*i,.074,.147,.01,.006,.007,0xfdf2bf);
        b.beam([.025*i,-.041,-.044],[.021*i,-.046,-.124],.012,0xc34f16);
      }
    }
  }
  for(const s of pair){
    const f=active*.124+flap*.742+.193;
    const r=.206*(1-.081*abs(flap));
    const x=cos(f)*r,y=sin(f)*r;
    const g=.122+low*.653+flap*.398-.093*sin(t*1.713);
    const u=x+.264*cos(g),v=y+.264*sin(g);
    const root=[s*.024,.036,.071],wrist=[x*s,y+.035,.102+.025*flap];
    const hip=[s*.028,.012,-.104],elbow=[s*x*.819,y+.047,-.058-.026*flap];
    const tip=[s*u,v+.021,.04-.033*flap],base=[s*(u*.807+x*.177),v+.009,-.08];
    b.quad(root,wrist,elbow,hip,blue);
    b.quad(wrist,tip,base,elbow,midnight);
    const corner=[s*.074,.008,-.241-.022*flap];
    b.quad([0,-.017,-.036],[s*.042,.001,-.062],corner,[0,.004,-.248-.018*flap],coal);
    if(l===2)continue;
    b.tri([0,.004,-.094],corner,[s*.044,.014,-.083],midnight);
    b.tri(hip,elbow,[x*s*.637,y-.012,-.139],midnight);
    for(let i=0;i<5;i++){
      const p=i/5;
      const point=k=>tip.map((a,j)=>lerp(a,base[j],k));
      const a=point(p),c=point(p+.23);
      b.tri(a,[a[0]+s*cos(g)*(.071-.012*p),a[1]+sin(g)*.061-.013,a[2]-.032-.051*p],c,i%2?coal:midnight);
    }
  }
}
// x, altitude, z, radii of the rising column, birds, phase, horizontal speed
export const thermals=[
  [24,828,-1327,29,39,5,1.12,8.612],
  [-112,982,-986,66,114,11,4.164,11.77],
  [-67,851,-1726,47,76,4,2.356,10.185],
  [-306,1058,-1838,53,67,6,.43,9.128],
  [-967,1449,-1787,47,66,7,2.13,11.02],
  [-1177,1596,-1580,76,107,5,.152,10.117],
  [-1096,1597,-552,32,58,4,1.338,8.811],
  [-819,1608,-13,68,53,8,5.173,10.5],
  [-739,1664,377,81,64,5,1.517,10.62],
  [-708,1674,1535,62,88,6,.153,10.278],
  [-885,1686,2208,60,65,7,4.492,9.672]
];

export function circle(index,i,t){
  const [x,y,z,r,u,,a,speed]=thermals[index];
  const d=hash2(i+48,index+29);
  const delta=i*2.392+a;
  const rate=speed/Math.sqrt(r*u)*((index&1)?-1:1);
  // Keep a minimum angular gap even when two birds catch opposite
  // gusts. Independent radii let the flock stretch along the spiral.
  const p=rate*(t+.789*i+.102*sin(delta))+a+.014*sin(t*.638+d*tau);
  const f=1-.098*sin(i*4.14+.27*t+a)+.077*sin(delta);
  const j=.58*t+delta;
  const rise=sin(j)*3.447+2.718*sin(p*2+d*.582)+6.129*(d-.479)-sin(i*3.73)*1.438;
  const point=[x+r*f*cos(p),y+rise,z+u*f*sin(p)];
  const vx=-r*sin(p)*rate,vz=u*cos(p)*rate;
  const vy=cos(j)*2+5.436*cos(p*2+d*.582)*rate;
  const yaw=atan2(vx,vz),pitch=-atan2(vy,hypot(vx,vz));
  const roll=Math.atan(speed*rate/9.81)+.138*sin(j*2.798);
  return {point,yaw,pitch,roll,scale:1.247+.293*d};
}

// Other shots use the bird as a moving camera target, holding a level
// horizon even though the little flock rolls into its turn.
export function flying(index,t,range=1){
  const {point,yaw}=circle(index,0,t);
  const bank=suite([...point,yaw]);
  const p=(a,h,b)=>bank.p(a*range,h*range,b*range);
  return aim(p(-3.311,.958,-2.98),p(.237,-.211,.654),36.17);
}

const glints=[
  [-6.281,-1274.82],[15.116,-1252.329],[10.954,-1291.14],
  [18.052,-1352.348],[22.847,-1357.991],[-11.327,-1339.431],[-18.77,-1331.14],
  [-13.259,-1359.84],[-13.5,-1274.373],[-11.953,-1253.817],
  [5.971,-1278.75],[1.867,-1297.852],[-81.2,-907.26],[-92.662,-923.557],
  [-1194.731,-479.52],[-1211.321,-491.493],[-1250.691,-612.184],
  [-1118.517,-1201.45],[-1128.556,-1208.137],[-1109.41,-396.616],
  [-916.797,-31.682],[-909.306,-5.998],[-904.61,-20.27],[-910.47,-12.516],
  [-837.2,1987.214],[-849.283,1998.341],[-863.413,1993.147],
  [-892.117,2059.632],[-823.589,2010.338],[-962.028,2145.298]
];

function butterfly(b,t,id){
  const accent=[0xffe3b2,0xffb430,0xffee9b,0xfffcdf,0xe85d31,0xb2caff][id%6];
  const lift=.68+.714*sin(t*37.317+.41*sin(t*5.2));
  const x=cos(lift),y=sin(lift);
  for(const s of pair){
    const p=(a,c,d=0)=>[x*s*a,y*a+d,c];
    b.quad(p(.003,-.016),p(.046,.014),p(.061,.066),p(.022,.037),accent,14);
    b.tri(p(.038,.038,.001),p(.061,.066,.001),p(.046,.026,.001),0x71432e);
    b.quad(p(.002,-.032),p(.022,-.04),p(.042,-.023),p(.002,.018),accent,14);
  }
  b.box(0,0,0,.008,.007,.06,0x422522);
}
function swarm(b,c,t,i,k,x,z){
  for(let j=0;j<k;j++){
    const d=i*37+j;
    const u=t+d*12.836;
    const phase=u*.715;
    const s=x+cos(phase)*(1.723+.861*sin(d*2.312))+.397*sin(u*2.13);
    const v=z+sin(phase*1.527)*1.117+.29*sin(u+d);
    const rest=smooth(.36,.936,sin(u*.572));
    const height=.624+(.71-.27*cos(u*3.14)+.237*sin(d+u*.634))*(1-rest);
    const a=atan2(-sin(phase),cos(phase*1.527));
    b.pose(s,c.atlas.height(s,v)+height,v,.256,a,.531*sin(u*2.31),1.093+.438*cos(d*1.451),g=>butterfly(g,u,d));
  }
}

export function airLife(ctx,frames){
  const sky=dynamicProp(ctx,'Alpine choughs',14300,false);
  const drift=dynamicProp(ctx,'Chimney smoke and small wings',26554,false);
  const roots=glints.map(([x,z])=>[x,ctx.atlas.height(x,z),z]);
  ctx.flying=flying;
  Object.assign(frames,{
    glide:flying(0,3.25),beak:flying(1,3.25,.742),thermal:flying(7,3.25,3.92),
    underwing:flying(10,3.25,1.88),roofM:ctx.sites.village.camera([21.676,14.637,46.691],[5,12,36.7],48.4)
  });
  function draw(view,t){
    const {sun,snowCover,rain,wind}=ctx.cfg;
    let count=0,fumes=0;
    sky.draw(sun<.128?null:b=>{
      for(const [j,[x,y,z,r,s,n]] of thermals.entries()){
        const k=max(r,s)*1.291+23;
        if(viewDistance(view,x,y,z)>940+k||!sphereVisible(view.frustum,x,y,z,k))continue;
        for(let i=0;i<n;i++){
          const {point,pitch,yaw,roll,scale}=circle(j,i,t);
          const dots=scale/scaleAt(view,...point);
          if(dots<1.47||!sphereVisible(view.frustum,...point,1.14))continue;
          const m=dots>17?0:dots>5?1:2;
          b.pose(...point,pitch,yaw,roll,scale*(1+.454*smooth(7,1.42,dots)),g=>jackdaw(g,t+i*1.268,m));
          count++;
        }
      }
    });
    drift.draw(b=>{
      const winter=smooth(.21,.671,snowCover);
      const cold=max(winter,.587*smooth(.661,.135,sun));
      for(const [x,y,z,always] of ctx.chimneys){
        const rate=hash2(round(x*1.47),round(z*2.384));
        if(!always&&rate>.137+.319*cold)continue;
        if(viewDistance(view,x,y,z)>282||!sphereVisible(view.frustum,x,y,z,10)||scaleAt(view,x,y,z)>.341)continue;
        const size=(always?.815:.538)+cold*.764;
        b.at(x,y,z,.057,size,g=>smoke(g,t*.656,round(rate*750),.337+.343*wind));
        fumes++;
      }
      if(snowCover>.171||rain>.18)return;
      for(const [i,[x,y,z]] of roots.entries()){
        if(viewDistance(view,x,y,z)>57||!sphereVisible(view.frustum,x,y,z,4.672))continue;
        if(sun<.395)b.at(x,y,z,0,1.744,g=>fireflies(g,t,i+128));
        else if(sun>.486)swarm(b,ctx,t,i,i%3===0?4:2,x,z);
      }
    });
    ctx.stats.air=[count,fumes];
  }
  return {draw};
}
