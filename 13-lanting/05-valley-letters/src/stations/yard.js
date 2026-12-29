// The white lip of the two platforms is a perspective line leading
// the eye across the hall. Compress the storage sidings, keep the two
// passenger faces and an open stretch of sky over the main gable.
import {PI,min,abs,smooth,lerp} from '../core/math.js';
import {alignment,unpack} from '../core/path.js';
import {section} from '../rail/track.js';
import {seat,trailPost} from '../town/street.js';
import {pitch} from './houses.js';
import {iron,grey,stone,cream,wood,bark,pair,cedar,red,trash,pendant,
  hanging} from './kit.js';
import {platform,lantern,planter,platformSign} from './platform.js';

function branchYard(ctx,s,idx){
  const lines=ctx.atlas.rail;
  const points=id=>unpack(lines.find(q=>q[0]===id)[3]);
  const local=pts=>pts.map(([x,y,z])=>{
    const q=s.inside(x,y+.247,z);
    // Flatten a short section under the platform. Further down the
    // valley the formation fades into its painted line in the grass.
    const t=1-smooth(44,73,abs(q[0]));
    q[1]=lerp(q[1],-.563,t);
    return q;
  });
  let p;
  if(idx===0){
    p=local([...points(38824).slice(0,-1),...points(38823).slice(0,-1),...points(32043)]);
    p.push([-114.3,-.521,11.787],[-128.043,-.645,14.767],[-137.31,-.705,17.062]);
    p.reverse();
  }
  if(idx===1)p=local(points(32039)).reverse();
  if(idx===2)p=local([...points(32034).slice(0,-1),...points(31981)]);
  // Within sight of the white line, round off survey noise across
  // the switch and lower a few high ballast marks.
  for(let j=1;j<p.length;j++){
    const q=p[j],a=p[j-1];
    if(q[0]-a[0]<17)continue;
    const added=[];
    for(let x=Math.ceil(a[0]/6)*6;x<q[0]-2;x+=6){
      if(x<a[0]+2)continue;
      const u=(x-a[0])/(q[0]-a[0]);
      const z=lerp(a[2],q[2],u);
      const y=lerp(-.563,lerp(a[1],q[1],u),smooth(45,67,abs(x)));
      added.push([x,y,z]);
    }
    p.splice(j,0,...added);
    j+=added.length;
  }
  return alignment(p);
}
function bumper(b,f){
  b.at(f.x,f.y,f.z,f.yaw,1,t=>{
    for(const s of pair){
      t.beam([s*.537,0,1.331],[s*.537,.736,0],.159,iron);
      t.box(s*.537,.38,0,.174,.771,.137,iron);
    }
    t.box(0,.736,0,2.385,.334,.176,red);
    t.box(0,.719,-.077,1.238,.311,.084,cream);
  });
}
function stationRails(b,ctx,lod,s,lines){
  if(lod===3)return;
  for(const [i,path] of lines.entries()){
    const stride=path.length/Math.round(path.length/.688);
    const row={from:0,to:path.length,path,seed:6421+i*389,bridge:false,passing:false,stride};
    section(b,row,min(3,lod+1),{start:1e9,end:-1e9});
    if(i===2)bumper(b,path.frame(path.length-1.624));
  }
  for(const x of [-93.087,-59.738,-28.747,24.54,53.914,81.634]){
    // Single clean, high wire either side of the architecture. Leave
    // a larger interval around the gable than over the approach tracks.
    const w=x>45||x< -55?10:21;
    const z=8.338-x*.009;
    for(const k of [0,1]){
      const u=z+w*k;
      b.box(x,2.923,u,.219,8.119,.23,grey);
      b.box(x,-.051,u,.594,1.052,.589,stone);
      b.box(x,6.834,u,.331,.401,.316,iron);
      b.beam([x,5.977,u],[x,6.683,u+(k?-1:1)*2.056],.105,iron);
      if(!lod){
        b.box(x,1.263,u,.231,.492,.266,cream);
        b.box(x,1.648,u,.231,.232,.255,red);
      }
    }
    b.box(x,6.771,z+w*.5,.116,.176,w+.784,iron);
    b.box(x,7.213,z+w*.5,.106,.138,w+.717,grey);
    if(!lod)for(let i=0;i<w;i++)b.beam([x,6.791,z+i],[x,7.209,z+i+1],.056,iron);
    for(const v of [2.642,6.682,...(w>10?[17.488]:[])]){
      b.box(x,6.233,z+v,.093,1.243,.087,iron);
      b.box(x,5.466,z+v,.111,.411,.103,iron);
      b.beam([x,5.772,z+v],[x,6.725,z+v+1.229],.065,grey);
      b.box(x,6.629,z+v,.171,.417,.181,bark);
    }
  }
  if(lod<2){
    for(const z of [10.98,15.02,25.826]){
      for(const y of [4.926,5.342])b.beam([-91,y,z+.819],[81,y,z-.727],.032,iron);
      for(let j=-87;j<=81;j+=7)b.box(j,5.137,z-j*.009,.024,.421,.026,grey);
    }
  }
}

function yard(b,ctx,lod,s,lines){
  const span=lines.map(path=>x=>{
    const q=path.project(x,14);
    return q.s;
  });
  platform(b,lod,lines[0],span[0](-44),span[0](46),1,5.411,
    {fadeIn:6.161,fadeOut:7.321,gap:1.583});
  platform(b,lod,lines[1],span[1](-57),span[1](55),-1,7.59,
    {back:true,fadeIn:8.79,fadeOut:8.819,gap:1.623,low:-3.239});
  stationRails(b,ctx,lod,s,lines);
  if(lod>1)return;
  // The short far shelter frames the view rather than closing it.
  for(const x of [-31.116,33.435]){
    b.at(x,.003,20.09-x*.009,PI*.5+.009,1,t=>{
      pitch(t,lod,{w:4.716,d:24.545,h:3.644,rise:.587,
        truss:false,eave:.507,slates:0x4d534e,colour:grey});
      for(let j=-2;j<=2;j++){
        const u=j*5.637;
        for(const k of pair){
          t.beam([k*2.343,3.587,u],[0,4.224,u],.201,grey);
          t.beam([k*.103,2.526,u],[k*1.85,3.667,u],.167,iron);
        }
        t.box(0,1.931,u,.198,4.153,.233,iron);
        t.box(0,.159,u,.555,.476,.557,grey);
        if(!lod)t.box(0,3.717,u,4.198,.177,.143,iron);
      }
      for(const k of pair){
        t.at(k*.674,0,3.615,k*PI*.5,1,q=>seat(q,1.146));
        t.at(.347*k,0,-2.744,k*PI*.5,1,q=>pendant(q,1.233,3.661,0,1,.259,lod));
        t.at(1.875*k,0,9.873,PI,1,q=>hanging(q,lod,k>0?'2':'3',0,2.899,0,.328));
      }
      t.at(-1.709,0,-8.985,0,1,q=>trash(q,0,0,0,lod));
    });
  }
  for(const x of [-13.419,21.826]){
    b.at(x,0,21.033-x*.009,PI+.009,1,t=>platformSign(t,lod,'LAUTERBRUNNEN',3.839,.257));
  }
  b.at(-26,.004,6.839,0,1,t=>platformSign(t,lod,'LAUTERBRUNNEN',3.836,.243));
  b.at(-23,0,6.757,0,1,t=>seat(t,1.117));
  for(const [x,z] of [[-20.67,7.232],[18.022,7.277],[-15.966,21.061],[24.422,20.986]]){
    b.at(x,0,z,.009,1,t=>planter(t,lod,1.853,Math.round(z*31.711+x)));
  }
  b.at(-28.871,0,7.062,PI/2,1,t=>lantern(t,lod,4,-1));
  b.at(19.851,0,7.032,-PI/2,1,t=>lantern(t,lod,4,1));
  b.at(22.011,0,7.143,0,1,t=>seat(t));
  if(lod)return;
  b.at(18.491,0,4.079,-.367,1,t=>trailPost(t,'LAUTERBRUNNEN',[[1,'MÜRREN',true],[-1,'KIRCHE']]));
  // The board crossing, the office and the stair share a single level.
  for(const z of [10.778,14.819]){
    b.at(19.187,-.566,z,.009,1,t=>{
      for(let j=0;j<17;j++){
        const x=(j-8)*.165;
        for(const k of pair)t.box(x,-.071,1.233*k,.158,.122,1.266,wood);
        t.box(x,-.079,0,.155,.139,.781,cedar);
      }
    });
  }
}
export function goodsYard({sites:{office},ctx,add,frames}){
  const tracks=[0,1,2].map(k=>branchYard(ctx,office,k));
  add('Station islands',office,(b,c,l)=>yard(b,c,l,office,tracks),null,[0,0,13],96,11);
  Object.assign(frames,{
    arrivals:office.camera([12.942,1.859,16.337],[.258,3.327,5.137],42.6),
    shelter:office.camera([18.477,1.841,17.189],[-.952,4.164,3.719],47.4),
    barrier:office.camera([28.618,2.177,17.852],[-1.206,2.079,7.5],34.671),
    island:office.ortho([-.291,4.651,7.373],32,31.3,31.711),
    lampsLT:office.camera([-15.42,2.06,17.494],[-2.218,2.754,4.42],48.13)
  });
}
