// The rail surface is the origin for ALL moving and static parts.
// Metric gauge at y = 0. In the distance the web and timber disappear,
// leaving a pair of worn highlights in a ribbon of dark gravel.
import {min,lerp,ceil,abs,smooth,PI,hash2} from '../core/math.js';
import {random,tint} from '../core/geometry.js';
import {district} from '../core/district.js';
import {staticProp} from '../core/batches.js';
import {mount} from './motion.js';

const pair=[-1,1];
const iron=0x543d31,brown=0x754535,web=0x7d5040,shine=0xbdb8aa;
const steel=0x414445,silver=0x8d8780,black=0x272c2f;
const half=.535;
export const crossings=[
  {s:168.46,slope:.34,w:2.74},
  {s:899.45,slope:.977,w:2.697},
  {s:2960.85,slope:-.069,w:1.919},
  {s:3833.77,slope:.048,w:2.684}
];

function crossbar(b,a,z,lo,hi,colour,r=0){
  b.quad(a.at(...lo),a.at(...hi),z.at(...hi),z.at(...lo),colour,r);
}

function runningRail(b,a,z,offset,lod){
  function band(x,y,u,v,colour){
    crossbar(b,a,z,[offset+x,y],[offset+u,v],colour);
  }
  const w=lod===2?.051:.035;
  band(-w,0,w,0,shine);
  if(lod>=2)return;
  for(const s of pair){
    band(w*s,-.001,w*s,-.043,silver);
    if(lod===0){
      band(.034*s,-.043,.012*s,-.06,iron);
      band(.012*s,-.059,.012*s,-.113,web);
      band(.012*s,-.113,.069*s,-.137,brown);
      band(.069*s,-.136,.069*s,-.156,iron);
    }else band(w*s,-.043,.059*s,-.154,web);
  }
}
function railEnds(b,way){
  // A pair of stout A frames, one at each outer end. Turn around the
  // whole assembly so the scuffed white faces look down the track.
  for(const d of pair){
    const f=way.main.frame(d<0?1.021:way.main.length-1.033);
    b.at(f.x,f.y,f.z,f.yaw+(d>0?PI:0),1,t=>{
      for(const s of pair){
        t.beam([s*.535,.012,.412],[s*.535,.899,.279],.141,iron);
        t.beam([s*.535,.016,-.89],[s*.535,.852,.237],.158,brown);
        t.box(s*.535,.123,-.219,.177,.125,1.597,steel);
        t.box(s*.535,.442,.411,.175,.182,.146,steel);
      }
      t.box(0,.682,.448,2.193,.346,.221,0x664637);
      t.box(0,.696,.571,2.04,.269,.048,0xba4228);
      t.box(0,.696,.597,1.183,.261,.035,0xf2e9d4);
      t.box(0,.606,.65,.479,.326,.117,black);
      for(const s of pair)t.box(.951*s,.884,.439,.086,.258,.184,steel);
    });
  }
}

function railbed(b,f,g,bridge,loop,lod,rng){
  const h=loop?-.224:-.231;
  const ballast=bridge?0x76675a:0x817566;
  const r=lod===3?0x64584a:0x736657;
  const w=bridge?1.415:1.208;
  crossbar(b,f,g,[-w,h],[w,h],r,26);
  for(const sign of pair){
    if(bridge){
      crossbar(b,f,g,[w*sign,h],[1.563*sign,-.394],ballast,26);
      continue;
    }
    const u=sign*1.977;
    crossbar(b,f,g,[w*sign,h],[u,-.483],ballast,26);
    crossbar(b,f,g,[u,-.483],[u*1.064,-.916],0x675c50,26);
    if(lod===3){
      crossbar(b,f,g,[sign*.42,-.106],[sign*.645,-.106],0x82786e);
    }
  }
}

function tie(b,f,lod,reach,seed,n,bridge){
  const rng=random((seed+n*3341)>>>0);
  const shift=(rng()-.5)*.082-reach*.5;
  const hue=tint(bridge?0x67574a:0x674b38,.79+.414*rng());
  const span=1.934+reach+.097*rng();
  if(lod===2){
    const u=shift-.5*span,v=shift+.5*span;
    b.quad(f.at(u,-.166,-.137),f.at(v,-.166,-.137),f.at(v,-.166,.137),f.at(u,-.166,.137),hue);
    return;
  }
  b.matrix(mount(f),t=>{
    t.box(shift,-.216,0,span,.106,.263,hue,0,(rng()-.5)*.011);
    if(lod)return;
    for(const s of pair){
      t.box(.537*s,-.157,0,.293,.028,.24,steel);
      for(const j of pair){
        t.box(.537*s+.097*j,-.132,0,.041,.043,.091,0x864631);
        t.box(.537*s+.098*j,-.111,-.019,.032,.021,.037,silver);
      }
    }
    if(n%3===0)t.box(shift,-.16,.039,span*.87,.009,.018,tint(hue,.638));
    for(let j=0;j<7;j++){
      const x=(rng()-.5)*(span+.859),z=.164+.291*rng();
      const r=.023+.052*rng(),y=-.235;
      const col=tint(0x867569,.647+.725*rng());
      const p=[x,y+r*.683,z],a=[x-r,y,z-r],d=[x+r,y,z-r*.441],c=[x+.081*r,y,z+r];
      t.tri(a,d,p,col);
      t.tri(c,a,p,tint(col,1.085));
      t.tri(d,c,p,tint(col,.8));
    }
  });
}

export function trackLayers(way){
  const {start,end,main,loop,route}=way,rows=[];
  function plan(path,passing,bounds){
    const seed=passing?4338:4429;
    const stride=path.length/Math.round(path.length/.649);
    for(let j=0;j+1<bounds.length;j++){
      const x0=bounds[j],x1=bounds[j+1];
      const n=ceil((x1-x0)/48);
      const bridge=!passing&&route.bridges.some(([x])=>abs(x-x0)<.001);
      for(let i=0;i<n;i++){
        const a=lerp(x0,x1,i/n),b=lerp(x0,x1,(i+1)/n);
        const [x,y,z]=path.locate(.5*(a+b));
        rows.push({x,y,z,radius:.5*(b-a)+3.1,high:4,from:a,to:b,path,
          passing,seed,stride,bridge});
      }
    }
  }
  plan(main,false,[0,start,end,main.length,...route.bridges.flat()].sort((a,b)=>a-b));
  plan(loop,true,[0,loop.length]);
  return rows;
}

export function section(b,row,lod,way){
  const {path,passing,seed,stride,bridge,from,to}=row;
  const rng=random(seed+Math.round(58*from));
  const n=ceil((to-from)/[1.357,2.568,4.793,7.65][lod]);
  let f=path.frame(from);
  for(let i=1;i<=n;i++){
    const g=path.frame(lerp(from,to,i/n));
    railbed(b,f,g,bridge,passing,lod,rng);
    if(lod<3)for(const s of pair)runningRail(b,f,g,s*half,lod);
    f=g;
  }
  if(lod>2)return;
  const first=ceil(from/stride-.5);
  for(let i=first;(i+.5)*stride<to;i++){
    const s=(i+.5)*stride;
    if(passing&&(s<18.2||s>path.length-21.7))continue;
    const t=min(s-way.start,way.end-s);
    let reach=0;
    if(!passing&&t>0&&t<23){
      const close=s-way.start<23?t<18.2:t<21.7;
      if(close){
        const [x,,z]=path.locate(s);
        const [u,,w]=way.branch.locate(way.siding(s));
        reach=Math.hypot(u-x,w-z);
      }
    }
    tie(b,path.frame(s),lod,reach,seed,i,bridge);
  }
}
function switchgear(b,way){
  for(const sign of pair){
    const entry=sign>0?way.start:way.end;
    const here=t=>way.main.frame(entry+t*sign);
    const other=t=>way.branch.frame(way.siding(entry+t*sign));
    const u=sign>0?10.91:14.217;
    // Guard rails opposite the frog, and paired blades at the throat.
    for(const [line,side] of [[here,1],[other,-1]]){
      for(const [a,c,r0,r1] of [[u-2.22,u-1.71,.338,.418],[u-1.71,u+2.101,.418,.418],
        [u+2.101,u+2.697,.418,.353],[.918,6.9,.427,.368]]){
        b.beam(line(a).at(side*r0,-.079),line(c).at(side*r1,-.079),.075,iron,.116);
        b.beam(line(a).at(side*r0,-.027),line(c).at(side*r1,-.027),.067,silver,.025);
      }
    }
    const f=here(3.61);
    b.matrix(mount(f),g=>{
      for(let i=-1;i<=1;i++)g.box(.263,-.069,.69*i,2.714,.043,.085,iron);
      g.box(1.519,-.081,0,.661,.225,1.215,0x514c48);
      g.box(1.561,.043,0,.473,.083,1.027,0x726d63);
      g.box(1.548,.094,-.32,.366,.024,.192,0xe8bf45);
      g.box(1.792,.033,.456,.091,.45,.091,black);
      g.box(1.793,.291,.434,.239,.17,.164,steel);
    });
  }
}
function timber(b,way,atlas){
  for(const {s,w,slope} of crossings){
    const f=way.main.frame(s);
    function p(x,z){
      const q=f.at(x,0,z+slope*x);
      const h=atlas.height(q[0],q[2]);
      const g=way.main.frame(s+z+slope*x);
      const flat=g.at(x,-.018);
      const t=smooth(.816,3.281,abs(x));
      flat[1]=lerp(flat[1],h+.066,t);
      return flat;
    }
    for(const [a,c] of [[-3.489,-.581],[-.402,.402],[.581,3.489]]){
      const n=ceil(w/.202);
      for(let i=0;i<n;i++){
        const u=w*(i/n-.5),v=u+w/n-.011;
        const col=tint(0x8b6b4d,.951+.231*hash2(25*i,s));
        const m=ceil((c-a)/.79);
        for(let j=0;j<m;j++){
          const l=lerp(a,c,j/m),r=lerp(a,c,(j+1)/m);
          b.quad(p(l,u),p(l,v),p(r,v),p(r,u),col);
        }
      }
    }
    for(const d of pair){
      const base=f.at(3.787*d,0,d*(slope*3.787+w*.5+.595));
      const h=atlas.height(base[0],base[2]);
      b.at(base[0],h,base[2],f.yaw+d*PI/2,1,g=>{
        g.box(0,.961,0,.112,2.261,.087,iron);
        for(const j of pair){
          g.box(0,1.851,0,1.201,.146,.071,0xf3eed8,0,0,j*.56);
          for(const l of pair){
            g.box(.415*l,1.851+l*j*.26,.018,.264,.149,.081,0xc23f2d,0,0,j*.56);
          }
        }
      });
    }
  }
}

export function permanentWay(ctx,way){
  const rows=trackLayers(way);
  const rail=district(ctx,'track',rows,(b,r,l)=>section(b,r,l,way),
    {step:57,unit:4.1,cutoffs:[39,14.4,4.3],limit:2760,high:6,memory:28,shadows:1});
  const points=staticProp(ctx,'Stop blocks, switches & level crossings',b=>{
    railEnds(b,way);
    timber(b,way,ctx.atlas);
    switchgear(b,way);
  });
  return {draw(view,t){rail.draw(view,t);points.show()}};
}
