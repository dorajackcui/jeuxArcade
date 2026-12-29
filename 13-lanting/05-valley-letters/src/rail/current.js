import {abs,min,round,ceil,lerp,PI} from '../core/math.js';
import {district} from '../core/district.js';
import {strand} from './towers.js';
import {crossings} from './track.js';
import {label} from '../town/street.js';

const zinc=0x93958c,pewter=0x6b7778,blue=0x46545a,iron=0x394044;
const oak=0x683721,shoe=0x775042,white=0xefdfc2;
const pair=[-1,1];
export const CONTACT=5.551;

// Keep the view open above the ravines. Shorter bays follow the tight
// mountain curves; the valley side stays clear on long meadow stretches.
export function supports(way,atlas){
  const {main,start,end}=way;
  const marks=[2.798,43.581,80.367,145.44,194.89,513.737,555.13,
    877.735,913.439,1341.211,1376.617,1754.611,1793.063,1831.5,start,1898.419,
    1927.753,1955.602,1987.861,end,2296.773,2350.519,2457.81,2512.766,
    2941.591,2978.831,3815.228,3852.712,4039.448,4069.45,4197.56,4231.445,4265.52];
  const fixed=new Set(marks);
  const list=[];
  for(let i=0;i+1<marks.length;i++){
    const a=marks[i],b=marks[i+1],len=b-a;
    const n=len<58?1:round(len/35.49);
    for(let j=0;j<n;j++)list.push(a+len*j/n);
  }
  list.push(marks.at(-1));
  const frames=list.map((s,i)=>{
    const inLoop=s>start&&s<end;
    const station=s<70||s>4194;
    const inward=s>350&&s<497||s>721&&s<815||s>2570&&s<2781||s>3495&&s<3684;
    let x=station?-2.974:inward?2.745:-2.812;
    if(s===start||s===end)x=2.784;
    // Move a pole by a few metres if it obstructs a level crossing.
    if(!fixed.has(s)&&crossings.some(p=>abs(p.s-s)<4))s+=6;
    const here=main.frame(s);
    const other=inLoop?way.branch.frame(way.siding(s)):null;
    const offset=other?(other.x-here.x)*here.co-(other.z-here.z)*here.si:0;
    const u=(i%2===0?.131:-.131);
    const bases=inLoop?[offset-4.51,4.861]:[x];
    const poles=bases.map(x=>{
      const [a,,c]=here.at(x);
      return {x,h:min(.59,atlas.height(a,c)-here.y)};
    });
    return {s,i,f:here,u,poles,station,inLoop,offset};
  });
  return frames.map((p,i)=>{
    const q=frames[i+1]||null;
    const m=q?(p.s+q.s)*.5:p.s;
    const [x,y,z]=main.locate(m);
    return {x,y,z,p,q,high:10,radius:(m-p.s)+7.7};
  });
}

function mast(b,pole,lod,index){
  const {x,h}=pole;
  const base=h+.651;
  const top=7.832;
  const m=.5*(top+base);
  const length=top-base;
  b.box(x,h-.171,0,.64,1.578,.637,0x8f897e);
  b.box(x,h+.454,0,.744,.268,.726,0xa29d8f);
  if(lod>=2){
    b.box(x,m,0,.193,length+.342,.229,pewter);
    return;
  }
  b.box(x,m,0,.154,length,.213,pewter);
  b.box(x,h+.697,0,.397,.288,.424,blue);
  b.box(x,h+.582,0,.489,.112,.43,iron);
  for(const j of pair){
    b.box(x+j*.099,m,0,.057,length,.242,zinc);
    b.box(x,m,.112*j,.184,length,.029,0x525c60);
  }
  b.box(x,top+.044,0,.292,.137,.273,zinc);
  for(const k of [6.031,7.563])b.box(x,k,0,.337,.224,.326,blue);
  if(lod)return;
  for(const j of pair){
    b.at(x,2.01,.144*j,j<0?PI:0,1,t=>{
      t.box(0,0,0,.316,.478,.058,iron);
      t.box(0,0,.031,.276,.438,.015,white);
      label(t,String(Math.floor(index*.1)+1),0,.114,.052,.128,0x333c3e);
      label(t,String(index%10),0,-.094,.053,.156,0x31373a);
    });
    b.box(x,3.384,.138*j,.238,.262,.042,0xdbc03b);
    b.box(x,3.395,.161*j,.04,.104,.033,iron,0,0,-.21);
    b.box(x,3.321,.161*j,.046,.036,.022,iron);
  }
  for(let k=0;k<8;k++){
    const u=(k%2===1?-.191:.191);
    b.box(x+u,4.757+k*.357,0,.192,.041,.052,pewter);
  }
}

function insulator(b,x,y,z,scale=1){
  for(let i=0;i<4;i++){
    const h=y+scale*i*.087;
    b.cylinder([x,h,z],[x,h+.084*scale,z],.144*scale,.075*scale,7,oak);
  }
}
function arm(b,offset,u,x,lod){
  const s=Math.sign(x-offset),dx=offset+u;
  const root=dx+1.339*s;
  b.beam([x,6.086,0],[dx-.459*s,6.863,0],.101,zinc);
  b.beam([x,7.564,.004],[dx-.35*s,6.883,0],.083,pewter);
  b.beam([root,6.461,.003],[root,5.911,.003],.079,pewter);
  b.beam([root,5.912,.002],[dx,5.589,.002],.066,blue);
  b.beam([dx,6.759,0],[dx,6.629,0],.155,iron);
  if(!lod){
    for(const h of [6.18,7.47])for(let j=0;j<3;j++){
      const q=x-(.337+j*.082)*s;
      const y=h+(h>7?-.023:.018)*j;
      b.cylinder([q,y,0],[q+s*.069,y,0],.117,.078,6,oak);
    }
    b.box(root,6.488,0,.138,.115,.157,iron);
    b.box(dx,5.593,0,.105,.065,.099,shoe);
    b.box(x-.213*s,6.124,0,.252,.143,.159,blue);
  }
}
function support(b,p,lod){
  const {f,i,poles,u,inLoop,offset}=p;
  b.at(f.x,f.y,f.z,f.yaw,1,t=>{
    for(const pole of poles)mast(t,pole,lod,i);
    if(!inLoop){
      if(lod===2){
        t.beam([poles[0].x,6.16,0],[u,6.671,0],.118,pewter);
        t.beam([u,6.679,0],[u,CONTACT,0],.048,iron);
      }else arm(t,0,u,poles[0].x,lod);
      return;
    }
    const x=poles[0].x,y=poles[1].x;
    // Leave the central bay open between platforms. Cantilever
    // arms are enough for the two tracks, avoiding a truss right
    // across the restaurant and the ridgeline.
    if(p.s===1927.753){
      arm(t,offset,u,x,lod);
      arm(t,0,u,y,lod);
      return;
    }
    const n=ceil((y-x)/1.294);
    t.beam([x-.317,7.064,0],[y+.318,7.064,0],.228,blue);
    t.beam([x-.317,7.712,0],[y+.318,7.712,0],.168,zinc);
    if(lod<=1)for(let j=0;j<n;j++){
      const a=lerp(x,y,j/n),z=lerp(x,y,(j+1)/n);
      t.beam([a,7.076,0],[z,7.706,0],.067,pewter);
      t.beam([a,7.71,0],[z,7.087,0],.066,blue);
    }
    for(const v of [offset,0]){
      const m=v+u,d=v<0?-1:1;
      t.box(m,6.85,0,.142,.412,.152,iron);
      if(lod===0)insulator(t,m,6.703,0,.814);
      t.box(m+d*1.385,6.461,0,.154,1.207,.171,pewter);
      t.beam([m+d*1.385,5.946,0],[m,5.591,0],.069,blue);
      t.beam([m+d*1.385,6.377,0],[m+d*2.168,6.974,0],.092,zinc);
    }
  });
}

function pairOfWires(b,way,p,q,branch,lod){
  const a=branch?way.siding(p.s):p.s;
  const z=branch?way.siding(q.s):q.s;
  const line=branch?way.branch:way.main;
  const n=ceil((z-a)/[2.195,3.329,5.546][lod]);
  let prev,base,top;
  for(let i=0;i<=n;i++){
    const k=i/n,u=lerp(p.u,q.u,k);
    const f=line.frame(lerp(a,z,k));
    const run=f.at(u,CONTACT);
    const h=6.673-4*k*(1-k)*min(.576,(z-a)*.0129);
    const wire=f.at(u,h);
    if(i){
      strand(b,base,run,lod===2?.046:.032,0x4e3c37,prev,f);
      if(lod<2){
        strand(b,top,wire,.025,0x46464b,prev,f);
        if(i%3===0&&i<n)b.beam(run,wire,.027,blue);
      }
    }
    base=run;top=wire;prev=f;
  }
}

export function catenary(ctx,way){
  const rows=supports(way,ctx.atlas);
  ctx.masts=rows.map(r=>r.p);
  return district(ctx,'wire',rows,(b,{p,q},lod)=>{
    support(b,p,lod);
    if(!q)return;
    pairOfWires(b,way,p,q,false,lod);
    if(p.s>=way.start&&q.s<=way.end)pairOfWires(b,way,p,q,true,lod);
  },{step:59,cutoffs:[53,14],limit:1257,memory:12,unit:7.1,shadows:1});
}
