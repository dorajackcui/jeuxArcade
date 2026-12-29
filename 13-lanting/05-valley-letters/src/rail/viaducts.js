import {min,max,abs,sqrt,ceil,sin,cos,clamp,lerp,PI} from '../core/math.js';
import {random,tint} from '../core/geometry.js';
import {district} from '../core/district.js';
import {label} from '../town/street.js';
import {brush,bankFlowers} from '../land/thickets.js';
import {boulder} from '../land/stones.js';

const pair=[-1,1];
const dark=0x373435,gray=0x7c776b,oak=0x855933;
const iron=0x374248,slate=0x435354,ivory=0xd9cfb4,galv=0x8b9392;
const moss=0x687446;

export const bridgePlans=[
  {type:'plate',start:531.71,finish:544.29,coat:0x465951,edge:0x819086,depth:1.204},
  {type:'warren',start:1354.519,finish:1368.014,coat:0x993b28,edge:0xbd5b35,depth:2.379,title:'STAUBBACH'},
  {type:'arch',start:2307.203,finish:2334.801,coat:0x9f9278,edge:0xb0a086,depth:9.877,rise:8.235},
  {type:'trestle',start:2469.534,finish:2501.694,coat:0x426460,edge:0x75867a,depth:2.511,piers:[2476.359,2494.893]},
  {type:'arch',start:4052.883,finish:4061.327,coat:0x886651,edge:0xae8c6c,depth:4.397,rise:3.169}
];

function deck(b,row,lod){
  const {from,to,path,plan}=row;
  const {coat,type}=plan;
  const arch=type==='arch',historic=type==='warren';
  const ink=historic?0x60372b:iron;
  const n=ceil((to-from)/1.632);
  const step=(to-from)/n;
  const planks=historic||type==='trestle';
  const rng=random(17+row.id*739);
  for(let i=0;i<n;i++){
    const o=from+i*step,a=path.frame(o),c=path.frame(o+step);
    const p=(x,y)=>a.at(x,y),q=(x,y)=>c.at(x,y);
    b.quad(p(-2.187,-.371),p(2.187,-.371),q(2.187,-.371),q(-2.187,-.371),gray);
    b.quad(p(-2.187,-.637),p(2.187,-.637),q(2.187,-.637),q(-2.187,-.637),arch?gray:iron);
    if(!arch&&lod<2){
      b.beam(p(-2.15,-.683),p(2.15,-.683),.172,dark);
      if(!lod){
        b.beam(p(-1.39,-.687),q(1.39,-.687),.094,0x4d5150);
        b.beam(p(1.39,-.688),q(-1.39,-.688),.094,0x4a4544);
      }
    }
    for(const s of pair){
      const u=2.187*s,x=2.083*s;
      b.quad(p(u,-.646),q(u,-.646),q(u,-.371),p(u,-.371),arch?0xb0a18d:coat);
      b.beam(p(1.547*s,-.199),q(1.547*s,-.199),.321,arch?gray:0x625345,.179);
      b.beam(p(x,-.352),q(x,-.352),.305,arch?0xb3a389:0x948c7d);
      b.quad(p(1.582*s,-.211),p(x,-.211),q(x,-.211),q(1.582*s,-.211),planks?oak:0xab9983);
      if(lod<2){
        b.beam(p(x,-.268),p(x,.846),.079,ink);
        b.beam(p(x,.856),q(x,.856),.093,planks?0xb0783c:ink);
        b.beam(p(x,.309),q(x,.309),.057,ink);
        b.beam(p(x,-.108),q(x,-.108),.097,galv);
        if(!i||i===n-1){
          const t=!i?a:c;
          b.beam(t.at(x,-.286),t.at(x,.916),.137,ink);
          b.beam(t.at(x,.754),t.at(x,.812),.157,historic?0xffc246:ivory);
          b.beam(t.at(x,.899),t.at(x,.951),.141,galv);
        }
      }
      if(!lod){
        // Perforated railings leave a clear view of the stream below.
        for(let k=1;k<4;k++){
          const f=path.frame(o+k*.25*step);
          b.beam(f.at(x,-.141),f.at(x,.861),.035,slate);
        }
        b.beam(p(1.941*s,-.429),q(1.941*s,-.429),.114,gray);
        if(planks)for(let k=0;k<8;k++){
          const l=path.frame(o+(k+.036)*step/8),r=path.frame(o+(k+.945)*step/8);
          b.quad(l.at(1.594*s,-.172),l.at(2.163*s,-.172),r.at(2.163*s,-.172),r.at(1.594*s,-.172),tint(oak,.805+.39*rng()));
        }
        // Secondary narrow check rail on the inner face of each rail.
        b.beam(p(.372*s,-.09),q(.372*s,-.09),.065,0x684835);
        b.beam(p(.372*s,-.048),q(.372*s,-.048),.064,0x8d7b6f,.038);
      }
    }
  }
}

function pier(b,path,distance,lod,rng,atlas,top,depth,coat,area=1.807){
  const f=path.frame(distance);
  function height(dx,dz){
    const [x,,z]=f.at(dx,0,dz);
    return f.y-atlas.height(x,z);
  }
  const width=1.86,half=area/2;
  const drop=max(depth,3.44,max(...pair.flatMap(s=>pair.map(q=>height((width+.3)*s,(half+.32)*q))))+1.131);
  const taper=min(.384,.035*drop);
  const n=ceil((drop-top)/.484);
  b.at(f.x,f.y,f.z,f.yaw,1,g=>{
    function node(x,y,z){
      const c=clamp((y-top)/(drop-top));
      return [x*(width+taper*c),-y,z*(half+taper*c)];
    }
    const backing=tint(coat,.772);
    for(const s of pair){
      g.quad(node(s,top,-1),node(s,top,1),node(s,drop,1),node(s,drop,-1),backing);
      g.quad(node(-1,top,s),node(1,top,s),node(1,drop,s),node(-1,drop,s),backing);
    }
    g.box(0,-top-.079,0,width*2+.431,.229,area+.427,0xb3a796);
    g.box(0,-top-.266,0,width*2+.261,.213,area+.237,tint(coat,1.124));
    if(lod)return;
    for(let i=0;i<n;i++){
      const y=lerp(top+.028,drop-.119,(i+.5)/n),h=(drop-top-.089)/n;
      const r=lerp(0,taper,(i+.54)/n);
      for(const s of pair){
        const m=4+i%2;
        for(let j=0;j<m;j++){
          const size=2*(width+r)/m;
          const ink=rng()<.084?0x978963:tint(coat,.841+rng()*.294);
          g.box((j-(m-1)*.5)*size,-y,s*(half+r+.019),size-.023,h-.022,.061,ink);
        }
        const size=(half+r)/(1+.5*(i%2));
        for(let j=0;j<2+i%2;j++)
          g.box(s*(width+r+.027),-y,(j-(1+i%2)*.5)*size,.063,h-.017,size-.023,tint(coat,.788+.417*rng()));
      }
    }
  });
}

function steel(b,row,lod,atlas){
  const {path,from,to,plan}=row;
  const {type,start,finish,coat,edge,depth,piers,title}=plan;
  const rng=random(row.id*3914+2),plate=type==='plate';
  const side=1.53;
  for(const a of [start-.374,finish+.442,...piers||[]]){
    pier(b,path,a,lod,rng,atlas,depth+.136,5.21,0x897969,piers?.includes(a)?1.71:2.314);
    const f=path.frame(a);
    for(const s of pair){
      const x=s*side;
      b.beam(f.at(x,-depth-.142),f.at(x,-depth+.258),.539,iron);
      b.beam(f.at(x,-depth-.174),f.at(x,-depth-.073),.679,slate);
    }
  }
  const ends=[from,start,...piers||[],finish,to];
  for(let k=0;k+1<ends.length;k++){
    const a=ends[k],c=ends[k+1],len=c-a;
    const filled=plate||k===0||k===ends.length-2;
    const size=filled?1.764:type==='trestle'?2.339:2.381;
    const n=Math.max(2,Math.round(len/size));
    for(let i=0;i<n;i++){
      const u=path.frame(lerp(a,c,i/n)),v=path.frame(lerp(a,c,(i+1)/n));
      for(const s of pair){
        const x=side*s;
        const p=y=>u.at(x,-y),q=y=>v.at(x,-y);
        const top=.783;
        b.beam(p(top),q(top),.281,coat);
        b.beam(p(depth),q(depth),.272,coat);
        if(!lod){
          b.beam(p(top-.093),q(top-.093),.342,edge,.109);
          b.beam(p(depth+.095),q(depth+.095),.338,edge,.087);
        }
        if(filled)b.quad(p(top),q(top),q(depth),p(depth),tint(coat,.811));
        else{
          const a=i%2===0;
          b.beam(p(a?depth:top),q(a?top:depth),.184,coat);
          if(!lod){
            b.beam(u.at(x+s*.084,-(a?depth-.013:top+.013)),v.at(x+s*.084,-(a?top+.013:depth-.013)),.079,edge);
            b.beam(p(a?top:depth),q(a?depth:top),.047,tint(coat,.907));
          }
        }
        b.beam(p(top),p(depth),.153,coat);
        if(!lod){
          for(const h of [top+.066,depth-.069]){
            b.beam(u.at(x+s*.156,-h+.143),u.at(x+s*.156,-h-.143),.316,edge,.043);
            for(const j of pair)for(const r of pair){
              const pos=u.at(x+s*.188,-h+.073*j,.105*r);
              b.box(...pos,.042,.041,.042,iron,0,u.yaw);
            }
          }
        }
      }
      b.beam(u.at(-side,-depth),u.at(side,-depth),.166,coat);
      if(lod<2)b.beam(u.at(-side,-depth),v.at(side,-depth),.117,tint(coat,.827));
    }
  }
  if(title&&lod<2){
    const f=path.frame(1361.76);
    for(const s of pair)b.at(...f.at(s*2.172,.268),f.yaw+s*PI/2,1,g=>{
      g.box(0,0,0,3.247,.589,.096,0x193e41);
      g.box(0,0,.054,3.135,.498,.022,0xe9deb9);
      g.box(0,0,.066,3.089,.449,.018,0x294b4d);
      label(g,title,0,-.007,.089,.294,0xffefd0);
      for(const x of [-1.479,1.479])g.box(x,.004,.083,.041,.041,.022,ivory);
    });
  }
}


function arch(b,row,lod,atlas){
  const {from,to,path,plan}=row;
  const {depth,rise,start,finish,coat,edge}=plan;
  const h=.612,side=1.835;
  const mid=(start+finish)/2,r=(finish-start)/2;
  const ring=r>6?.877:.526;
  const n=r>6?29:15,rng=random(54821+row.id*122);
  function point(i,dr,up,offset){
    const t=PI*(i/n-.5);
    const f=path.frame(mid+(r+dr)*sin(t));
    return f.at(offset,-depth+(rise+dr+up)*cos(t));
  }
  for(let i=0;i<n;i++){
    const p=x=>point(i,0,0,x),q=x=>point(i+1,0,0,x);
    b.quad(p(-side),q(-side),q(side),p(side),tint(coat,.831+rng()*.18));
    const low=path.frame(mid+r*sin(PI*(i/n-.5)));
    const high=path.frame(mid+r*sin(PI*((i+1)/n-.5)));
    for(const sign of pair){
      const x=sign*side;
      b.quad(p(x),q(x),high.at(x,-h),low.at(x,-h),tint(coat,.849));
      const near=x+sign*.161;
      const key=i===(n-1)/2;
      const l=ring*(key?1.192:1);
      const tone=key?0xc7b391:tint(edge,.961+rng()*.262);
      const joint=lod?0:.011;
      const P=point(i+joint,-.018,0,near);
      const Q=point(i+1-joint,-.018,0,near);
      const U=point(i+joint,l,0,near);
      const W=point(i+1-joint,l,0,near);
      b.quad(P,Q,W,U,tone);
      b.quad(P,p(x),q(x),Q,tint(tone,.746));
      b.quad(U,W,point(i+1,l,0,x),point(i,l,0,x),tint(tone,1.042));
      if(!lod){
        const a=point(i+joint,l,0,x),c=point(i+joint,0,0,x);
        b.quad(U,a,c,P,tint(tone,.77));
      }
    }
  }
  function blocks(lo,hi){
    const count=ceil((hi-lo)/1.449);
    for(let i=0;i<count;i++){
      const f=path.frame(lerp(lo,hi,i/count)),g=path.frame(lerp(lo,hi,(i+1)/count));
      b.quad(f.at(-side,-depth),g.at(-side,-depth),g.at(side,-depth),f.at(side,-depth),gray);
      for(const d of pair)b.quad(f.at(d*side,-h),g.at(d*side,-h),
        g.at(d*side,-depth),f.at(d*side,-depth),tint(coat,.841));
    }
  }
  blocks(from,start);blocks(finish,to);
  for(const a of [start-ring*.544,finish+ring*.544]){
    const f=path.frame(a);
    b.at(f.x,f.y,f.z,f.yaw,1,g=>{
      g.box(0,-depth-.583,0,3.915,1.22,ring*1.109,edge);
      g.box(0,-depth+.051,0,4.295,.233,ring*1.58,edge);
      for(const s of pair)g.box(1.771*s,-depth+.233,0,.568,.247,ring*1.262,coat);
    });
  }
  if(lod===2)return;
  // Small variation in block length and shade, staggered by course. The
  // arch stones run radially. Keep seams out of the silhouette below it.
  const course=r>6?.57:.433;
  for(let y=.712;y<depth;y+=course){
    for(let k=from;k<to;){
      const length=min(to-k,.817+.631*rng());
      const w=k+length;
      const t=clamp((min(abs(k-mid),abs(w-mid)))/(r+ring*.39));
      const inside=depth-(rise+ring*.318)*sqrt(1-t*t);
      if(y+course<inside){
        const f=path.frame(k+.018),g=path.frame(w-.018);
        for(const s of pair){
          const x=s*(side+.037);
          b.quad(f.at(x,-y),g.at(x,-y),g.at(x,-y-course+.031),f.at(x,-y-course+.031),
            tint(coat,.87+.287*rng()));
        }
      }
      k=w;
    }
  }
  if(lod===0)for(const s of pair){
    const f=path.frame(mid);
    b.at(...f.at(s*2.004,-depth+rise+ring*.516),f.yaw+s*PI/2,1,g=>{
      g.box(0,0,0,.648,.424,.122,0x63564a);
      label(g,'1891',0,.009,.072,.137,0xede0be);
    });
  }
}

function drain(b,atlas,lod){
  // Behind the short upper arch is a lane, with its own smaller culvert.
  // Keep the stone ring in silhouette from the train and from the stream.
  b.at(-838.378,1624.743,1744.033,1.615,1,t=>{
    t.box(0,1.668,-.939,9.328,5.84,1.649,0x736d60);
    t.box(0,4.569,-.692,9.577,.287,1.96,0x968a73);
    t.box(0,4.746,-.644,9.694,.109,2.045,0xb1aa95);
    t.box(0,.549,-.024,3.18,1.612,.228,0x202326);
    for(const d of pair){
      t.box(1.766*d,.528,.207,.471,1.872,.652,0xb7ab99);
      t.box(1.782*d,1.266,.246,.571,.238,.766,0xb6a58c);
      t.box(1.759*d,3.191,.03,2.232,.413,.201,0x7a7567);
      t.box(2.332*d,4.969,-.443,.383,.556,.422,0x75634c);
    }
    const pt=(i,r,z)=>[r*cos(PI*i/13),1.302+r*sin(PI*i/13),z];
    for(let i=0;i<13;i++){
      t.tri([0,1.302,.032],pt(i,1.715,.032),pt(i+1,1.715,.032),0x20272b);
      const k=i+.031;
      t.quad(pt(k,1.583,.535),pt(i+1,1.583,.535),pt(i+1,2.038,.535),pt(k,2.038,.535),
        tint(0xafa189,.866+.083*(i%3)));
      t.quad(pt(i,1.589,.533),pt(i+1,1.589,.533),pt(i+1,1.589,.004),pt(i,1.589,.004),0x5d554d);
    }
    for(let i=-5;i<=5;i++){
      const h=1.304+sqrt(1.612**2-(i*.278)**2);
      t.box(i*.278,h*.5,.159,.052,h,.051,iron);
    }
    t.box(0,1.119,.196,3.192,.101,.113,iron);
    t.box(0,5.174,-.468,4.996,.137,.144,oak);
    const rng=random(31741);
    for(const d of pair)for(let i=0;i<12;i++){
      const u=d*(2.46+1.437*rng()),z=.182+rng()*1.693;
      const x=t.point(u,0,z);
      const y=atlas.height(x[0],x[2])-1624.743;
      boulder(t,rng,u,y,z,.736+rng()*.57,1.24,.724,gray,rng()<.54?moss:0);
      if(!lod&&i%4===0)brush(t,u,y+.841,z,.987,rng,1,3);
    }
  });
}

function flanks(b,row,lod,atlas){
  if(lod>1)return;
  const {plan,path}=row;
  if(row.id===4)drain(b,atlas,lod);
  const rng=random(row.id*311+127);
  for(const side of pair)for(const end of pair){
    const s=end<0?plan.start:plan.finish;
    if(lod===0){
      const clump=path.frame(s-end*1.298);
      const [x,,z]=clump.at(side*4.824);
      bankFlowers(b,atlas,x,z,1.52,1283+row.id*344+side*5+end*41);
    }
    for(let j=0;j<14;j++){
      const f=path.frame(s+end*(rng()*3.678-.775));
      const [x,,z]=f.at(side*(2.74+2.438*rng()));
      const y=atlas.height(x,z);
      if(y>f.y+.284)continue;
      const r=.294+rng()*.726;
      if(!lod)boulder(b,rng,x,y,z,r,r*(.349+.64*rng()),r*.939,0x857d69,rng()<.435?moss:0,6);
      if(j%4===0)brush(b,x,y+.136,z,r+.418,rng,j%3,3,lod);
    }
  }
  if(row.id===0||row.id===4)return;
  const mid=(plan.start+plan.finish)*.5;
  for(const side of pair){
    const bank=path.frame(mid);
    const r=random(817+side*12+row.id*671);
    const radius=row.id===1?3.676:6.914;
    for(let i=0;i<25;i++){
      const f=path.frame(mid+side*(radius+(r()-.14)*radius));
      const [x,y,z]=f.at((r()-.39)*36.78);
      const h=atlas.height(x,z);
      if(h>y-.72||abs(x-bank.x)<3.613&&abs(z-bank.z)<3.721)continue;
      const w=.584+r()*.873;
      if(r()<.756||lod)brush(b,x,h-.193,z,w,r,i%3,3,lod);
      if(!lod&&r()<.731)boulder(b,r,x,h-.127,z,w*1.382,w*.719,w,0x8c7d6f,i%2?0x6b7f49:0,6);
    }
  }
}
export function viaducts(ctx,way){
  const {atlas}=ctx;
  const rows=way.route.bridges.map(([from,to],id)=>{
    const plan=bridgePlans[id],path=way.main;
    const [x,y,z]=path.locate(.5*(from+to));
    return {x,y,z,plan,id,from,to,path,radius:.5*(to-from)+10,high:4.1};
  });
  return district(ctx,'bridges',rows,(b,row,lod)=>{
    deck(b,row,lod);
    if(row.plan.type==='arch')arch(b,row,lod,atlas);
    else steel(b,row,lod,atlas);
    flanks(b,row,lod,atlas);
  },{unit:19,step:72,cutoffs:[58,13],memory:12,limit:2483,shadows:2});
}
