import {min,lerp,ceil,PI} from '../core/math.js';
import {RETURN} from './rope.js';
import {district} from '../core/district.js';
import {label} from '../town/street.js';
import {staticProp} from '../core/batches.js';

const pair=[-1,1];
const primary=0x38484c,reed=0x4b6060,iron=0x344040,tin=0x7c8580;
const shale=0x676961,stone=0x8f8679,paint=0xdd9c30;

// Closed, connected strips instead of independent cylinders keep the
// wire diameter even where the slope changes above a saddle. The same
// routine is used again for railway power and contact wires.
export function strand(b,a,c,r,ink,side,other=side){
  const [x,y,z]=a,[u,v,w]=c;
  const [ex,ez]=[side.co*r,-side.si*r];
  const [fx,fz]=[other.co*r,-other.si*r];
  const one=[x+ex,y,z+ez],two=[x-ex,y,z-ez],up=[x,y+r,z],down=[x,y-r,z];
  const end=[u+fx,v,w+fz],alt=[u-fx,v,w-fz],top=[u,v+r,w],low=[u,v-r,w];
  b.quad(one,up,top,end,ink);
  b.quad(up,two,alt,top,ink);
  b.quad(two,down,low,alt,ink);
  b.quad(down,one,end,low,ink);
}

const haul=-11.267;
function suspension(b,line){
  const n=ceil(line.length/2.7);
  let a=line.frame(-RETURN);
  for(let i=0;i<=n+1;i++){
    const t=i>n?line.length+RETURN:i*line.length/n;
    const c=line.frame(t);
    for(const x of [-.768,.768])strand(b,a.at(x),c.at(x),.066,0x35353c,a,c);
    strand(b,a.at(0,.153),c.at(0,.153),.046,0x57463c,a,c);
    strand(b,a.at(haul,.708),c.at(haul,.708),.053,0x333b40,a,c);
    a=c;
  }
}

function cradle(b,line,f,lod){
  const {s}=f;
  for(const x of [-.768,.768]){
    const n=lod===0?12:6;
    let p=line.frame(s-6.702);
    for(let i=1;i<=n;i++){
      const q=line.frame(s-6.702+13.404*i/n);
      b.beam(p.at(x,-.168),q.at(x,-.168),.205,iron);
      b.beam(p.at(x,-.384),q.at(x,-.384),.34,primary);
      if(!lod)b.beam(p.at(x,-.239),q.at(x,-.239),.283,tin,.124);
      b.beam(p.at(x,-.506),q.at(x,-.506),.212,iron);
      p=q;
    }
  }
  if(lod<2)for(let i=-6;i<=6;i++){
    const q=line.frame(s+i*1.067);
    b.beam(q.at(-.904,-.538),q.at(.904,-.538),.151,reed);
    if(lod)continue;
    for(const x of [-1.012,.998]){
      b.beam(q.at(x,-.166),q.at(x,-.498),.118,reed);
      b.beam(q.at(x*.815,-.166),q.at(x,-.178),.076,tin);
    }
  }
}

export function tower(b,row,lod,line,atlas){
  const {f,index,H}=row;
  const n=lod>1?3:Math.ceil(H/6.71);
  const x=-6.949;
  const slope=f.grade/f.level;
  const w=min(3.187,1.368+.043*H);
  const d=min(4.648,1.661+.092*H);
  const cap=1.761;
  const yMax=-.964;
  const seats=[];
  for(const s of pair)for(const j of pair){
    const u=x+s*w,v=j*d;
    const p=f.at(u,0,v);
    const y=atlas.height(p[0],p[2])-f.y;
    const foot=[u,min(yMax-2,y+1.193),v];
    const head=[x+s*1.487,yMax+slope*j*cap,j*cap];
    seats.push(h=>[lerp(foot[0],head[0],h),lerp(foot[1],head[1],h),lerp(foot[2],head[2],h)]);
  }
  b.at(f.x,f.y,f.z,f.yaw,1,g=>{
    for(const seat of seats){
      const [u,v,z]=seat(0);
      const t=seat(1);
      g.box(u,v-1.897,z,1.578,4.033,1.439,shale);
      g.box(u,v-.34,z,1.789,.602,1.639,stone);
      g.box(u,v+.075,z,.866,.178,1.067,iron);
      g.beam(seat(0),t,.377,primary);
      if(!lod){
        g.beam(seat(.012),t,.185,reed,.426);
        for(const h of [.042,.063,.274,.599,.808,.974]){
          const p=seat(h);
          g.box(...p,.431,.199,.456,iron);
        }
      }
    }
    for(let i=0;i<n;i++){
      const a=i/n,c=(i+1)/n;
      for(const [l,r] of [[0,1],[0,2],[1,3],[2,3]]){
        const left=seats[l],right=seats[r];
        const aa=left(a),ab=right(a),ca=left(c),cb=right(c);
        g.beam(aa,cb,lod>1?.207:.148,primary);
        g.beam(ca,ab,lod>1?.207:.148,reed);
        if(lod<2||i===n-1)g.beam(ca,cb,.165,iron);
        if(!lod){
          const m=aa.map((v,j)=>.5*(v+cb[j]));
          g.box(...m,.29,.332,.25,iron);
          g.beam(ca,[ca[0],ca[1]-.283,ca[2]],.447,tin);
        }
      }
    }
    // Maintenance ladder on the valley side and a small rest platform.
    if(lod<2){
      const u=seats[2];
      function rung(h,l){
        const p=u(h);
        return [p[0]+.392,p[1],p[2]+l+.148];
      }
      for(const j of pair)g.beam(rung(.076,.292*j),rung(1,.292*j),.074,tin);
      if(!lod)for(let k=1;k<H/.33;k++){
        const h=.076+.916*k/(H/.33);
        g.beam(rung(h,-.292),rung(h,.292),.043,reed);
      }
      const [u1,v,w1]=seats[2](.572);
      g.box(u1+.211,v,w1+.713,1.681,.187,1.399,iron);
      for(const j of pair)g.box(u1+.917,v+.546,w1+.712+j*.653,.097,1.147,.093,reed);
      g.box(u1+.917,v+1.068,w1+.712,.093,.108,1.44,paint);
      const y=v+2.31;
      g.at(u1+.726,y,w1+.827,PI*.5,1,p=>{
        p.box(0,0,0,1.324,1.159,.117,0x273a40);
        p.box(0,0,.063,1.247,1.076,.03,0xf3ebd1);
        label(p,String(index),0,.017,.091,.681,0x293332);
      });
    }
    // The saddle is low and has one open side. No bracket crosses
    // x=1.15 on the track side, leaving room for the passing hanger.
    for(const j of pair){
      const z=j*cap;
      const y=yMax+z*slope;
      g.box(-5.136,y,z,12.532,.618,.466,primary);
      g.box(-5.112,y+.297,z,12.603,.101,.631,reed);
      g.box(-5.118,y-.315,z,12.62,.122,.643,iron);
      g.beam([x+1.476,y-3.683,z*1.179],[-1.412,y-.215,z],.246,reed);
      g.beam([x-1.426,y-2.758,z*1.128],[haul,y-.161,z],.264,primary);
      g.beam([x+.577,y+.133,z],[-3.511,y+3.714,z],.14,reed);
      g.beam([-3.486,y+.111,z],[-3.486,y+3.714,z],.173,primary);
      g.box(-4.528,y+3.604,z,5.039,.182,.246,primary);
      g.box(-2.058,y+3.775,z,.201,.321,.196,tin);
      g.box(-2.058,y+3.972,z,.153,.137,.198,j<0?0xe24222:0xffdfa3,0,0,0,2);
      g.box(haul,y+.659,z,.718,1.516,.191,iron);
      g.cylinder([haul-.338,y+1.206,z],[haul+.318,y+1.206,z],.399,.399,lod?6:10,reed);
      if(!lod){
        g.box(-3.779,y+.211,z,2.773,.211,1.277,reed);
        g.box(-4.912,y+.775,z,.096,1.147,1.019,iron);
        g.box(-4.912,y+1.268,z,.098,.09,1.268,paint);
        g.box(-4.378,y+1.711,z,.133,2.11,.177,reed);
        g.beam([-4.379,y+2.701,z],[-3.481,y+3.694,z],.118,tin);
        g.box(-4.433,y+3.539,z,.438,.382,.549,iron);
      }
    }
    g.beam([-3.485,yMax+cap*slope+3.713,cap],[-3.485,yMax-cap*slope+3.713,-cap],.161,reed);
    for(const s of pair){
      const u=x+s*1.487;
      g.beam([u,yMax+cap*slope,cap],[u,yMax-cap*slope,-cap],.436,iron);
      g.beam([u,yMax+cap*slope,cap],[x-s*1.487,yMax-cap*slope,-cap],.187,reed);
    }
    g.pose(-4.149,-.449,0,f.pitch,0,0,1,r=>{
      r.box(0,0,0,1.747,.183,3.821,tin);
      for(const u of [-.809,.802]){
        r.box(u,.563,0,.084,.084,3.789,reed);
        r.box(u,1.063,0,.09,.083,3.821,reed);
        if(lod<2)for(let i=-2;i<=2;i++)r.box(u,.547,.922*i,.071,1.055,.087,reed);
      }
    });
  });
  cradle(b,line,f,lod);
}

export function pylons(ctx,line){
  const cable=staticProp(ctx,'Drahtseile',b=>suspension(b,line),0);
  const rows=line.supports.map((f,i)=>{
    const H=f.y-ctx.atlas.height(f.x,f.z);
    return {f,x:f.x,y:f.y-.49*H,z:f.z,index:i+1,H,radius:15+.51*H};
  });
  const towers=district(ctx,'pylons',rows,(b,row,lod)=>tower(b,row,lod,line,ctx.atlas),
    {step:102,cutoffs:[107,29],limit:3940,unit:23,memory:6});
  return {draw(view,t){
    towers.draw(view,t);
    cable.show(view.ortho?view.span<3615:true);
  }};
}
