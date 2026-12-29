import { random, tau, tint } from './geometry.js';

const { sin, cos, abs, floor, min, max, hypot } = Math;
const distant = 6;
const bearing = Math.atan2(-15, -29);
const point = (a,r,y) => [r*sin(bearing-a),y,r*cos(bearing-a)];
const clamp = x => min(1,max(0,x));
const ramp = (x,a,b) => clamp((x-a)/(b-a));
const wrap = a => a-tau*Math.round(a/tau);
const mix = (a,b,t) => a.map((v,i) => v+(b[i]-v)*t);
const pick = (rng,colors) => colors[floor(rng()*colors.length)];

// A periodic, piecewise-linear height profile keeps razor edges at the
// summits. Each layer has its own wavelength, but all meet at the seam.
function ridge(rng,n) {
  const samples = Array.from({length:n},()=>rng()*2-1);
  return a => {
    const x = (wrap(a)/tau+.5)*n, i = floor(x), u = x-i;
    return samples[i%n]*(1-u)+samples[(i+1)%n]*u;
  };
}

function mountains(b,rng) {
  const long = ridge(rng,23), mid = ridge(rng,61), rib = ridge(rng,181);
  const fine = ridge(rng,473), drift = ridge(rng,49);
  const peak = (a,center,width) => max(0,1-abs(wrap(a-center))/width);
  function skyline(a) {
    // A low pass opens behind the tower, with two higher massifs either side.
    const gap = peak(a,0,.49);
    return min(55, 35 - 12*gap + 8*long(a) + 6*mid(a) + 3*rib(a) + 1.9*fine(a)
      + 14*peak(a,-.43,.31) + 14*peak(a,.54,.32)
      + 6*peak(a,-.36,.077) + 6*peak(a,.48,.06)
      + 10*peak(a,1.9,.23) + 11*peak(a,-1.8,.35));
  }

  // Clip mixed triangles along the local snowline. Thin fingers of snow
  // follow gullies well below the cap, leaving the steep rock faces bare.
  function face(p,q,r) {
    const [a,z,c] = [p.xyz,q.xyz,r.xyz];
    const slope = (z[1]-a[1]) / (1+hypot(a[0]-z[0],a[2]-z[2]));
    const gain = .93 + .09*rng() + .055*rib(p.angle);
    const sunny = slope < -.15, dark = slope > .32;
    const rock = tint(sunny?0x98acba:dark?0x516e90:0x718eaa,gain);
    const snow = tint(sunny?0xfffdf1:dark?0xb9d8ec:0xe3f2f5,gain);
    const count = +(p.ice>0) + (q.ice>0) + (r.ice>0);
    if (count===0 || count===3) {
      b.tri(a,z,c,count?snow:rock,distant);
      return;
    }
    const one = count===1;
    if ((q.ice>0)===one) [p,q,r] = [q,r,p];
    else if ((r.ice>0)===one) [p,q,r] = [r,p,q];
    const cut = end => mix(p.xyz,end.xyz,p.ice/(p.ice-end.ice));
    const u = cut(q), v = cut(r);
    b.tri(p.xyz,u,v,one?snow:rock,distant);
    b.quad(u,q.xyz,r.xyz,v,one?rock:snow,distant);
  }
  let last;
  const slices = 640, bands = 17;
  for (let j=0;j<=bands;j++) {
    const ring = [];
    const t = j/bands;
    for (let i=0;i<slices;i++) {
      const a = tau*(i+(j%2)*.5)/slices;
      const along = a+.095*(1-t)*mid(a)+.022*sin(a*19+t*5)*(1-t);
      const spur = rib(along)*.68 + fine(along)*.32;
      const depth = 119 + t*69 + (10*long(a)+6*mid(a))*t - 7*spur*sin(Math.PI*t);
      const y = 4+(skyline(a)-4)*t + (5*spur+3*mid(along)+2*rng()-1)*sin(Math.PI*t);
      const snowline = 34+3.2*drift(a)+3*mid(along)+7*spur+3*fine(a)+4*(rng()-.5);
      ring.push({xyz:point(a,depth,y),ice:y-snowline,angle:a});
    }
    if (last) for (let i=0;i<slices;i++) {
      const k = (i+1)%slices;
      face(last[i],last[k],ring[j%2?i:k]);
      face(ring[i],ring[k],last[j%2?k:i]);
    }
    last=ring;
  }

  // Two overlapping foothills. Their uneven spacing and different hues
  // separate the far snowy ridges from the pasture even in a low view.
  for (const far of [true,false]) {
    const broad = ridge(rng,15), folds = ridge(rng,53), edge = ridge(rng,211);
    const n=334;
    let lower;
    for (let j=0;j<=8;j++) {
      const t=j/8;
      const row=[];
      for (let i=0;i<n;i++) {
        const a=tau*i/n, u=a+.19*(1-t)*broad(a);
        const height = (far?22:15) + 6*broad(u)+3*folds(u)+1.5*edge(u)-4*peak(a,0,.35);
        row.push(point(a,(far?106:87)+t*(far?43:34)+6*folds(a),3+(height-3)*t));
      }
      if(lower) for (let i=0;i<n;i++) {
        const k=(i+1)%n;
        const gradient=clamp(.5+(row[i][1]-row[k][1])*.39);
        const c = far ? 0x689799 : 0x528a69;
        const shade=.84+t*.12+.12*gradient+.04*folds(tau*i/n);
        b.tri(lower[i],lower[k],row[k],tint(c,shade),distant);
        b.tri(lower[i],row[k],row[i],tint(c,shade*(.96+.05*gradient)),distant);
      }
      lower=row;
    }
  }
}

const lakeAngle=-.43;
function land(a,r) {
  const [x,,z] = point(a,r,0);
  const waves = 2.3*sin(.079*x-.031*z)+1.66*cos(.126*z+.054*x)+.7*sin(x*.19+z*.138);
  const hills = .135*(r-36) + waves*ramp(r,38,66);
  const bay = hypot(wrap(a-lakeAngle)*r/17,(r-71)/11.7);
  const basin = .16+1.79*bay*bay+.24*sin(.38*x+.18*z);
  return min(hills,basin) - 1.8*(1-ramp(r,31,41));
}
const path = a => 62+5.1*sin(6*a+1)+3.3*sin(13*a)+28*Math.exp(-14*wrap(a-lakeAngle)**2);

function valleys(b,rng) {
  const detail = random(1639);
  const crops = [0x93b64a,0x77ae51,0x9db94c,0xbfc453,0xe3c759,0x8cb547,0x67a656,0xb6c858];
  const steps=288;
  // Rows of pasture with turns along field boundaries and farm tracks.
  const fields=Array.from({length:9},()=>Array.from({length:48},()=>pick(rng,crops)));
  let prev;
  for (let j=0;j<=36;j++) {
    const row=[];
    for (let i=0;i<steps;i++) {
      const u=tau*i/steps;
      const a=u+.022*sin(u*9+j*.25)+.011*sin(j*.51);
      const r=31+j*2.32+min(j*.44,1)*(1.41*sin(u*7+.2*j)+1.14*cos(u*13));
      row.push(point(a,r,land(a,r)));
    }
    if (prev) for(let i=0;i<steps;i++) {
      const k=(i+1)%steps;
      const crop=fields[floor((j-1)/4)][floor(i/6)];
      const color=j<=5?0x89b24c:j>30?0x6a9e52:crop;
      b.quad(prev[i],prev[k],row[k],row[i],tint(color,.965+rng()*.063),distant);
      if (j<6 || j>30) continue;

      // Follow the actual edges of the pasture mesh. Gaps break up the
      // hedgerows where the adjoining fields share a strip of grass.
      const border = i%6===0 && sin(.81*i+floor(j/4)*6.73)>.2;
      if (border || (j%4===0 && sin(.11*i+4*j)>.38)) {
        const start=border?prev[i]:row[k], end=row[i];
        const inner=border?prev[k]:prev[i];
        const rise=.13+.37*detail();
        const a=mix(start,end,.15*detail()), d=mix(start,end,.88+.12*detail());
        const m=mix(a,d,.33+.34*detail()), e=mix(m,inner,.18+.2*detail());
        a[1]+=.035; d[1]+=.035; m[1]+=rise; e[1]+=.08;
        b.tri(a,m,d,0x517936,distant);
        b.tri(m,a,e,0x7c9c39,distant);
        b.tri(d,m,e,tint(0x658c3b,.88+detail()*.27),distant);
      }
      // Warm flecks in the grain and occasional pale stubble rows.
      if (detail() < (crop===0xe3c759 ? .72 : .27)) {
        const t=.17+.63*detail();
        const a=mix(prev[i],row[i],t), d=mix(prev[k],row[k],t);
        const e=mix(mix(a,d,.44),prev[i],.34*detail());
        a[1]+=.048; d[1]+=.048; e[1]+=.084;
        b.tri(a,d,e,tint(color,.82+detail()*.4),distant);
      }
    }
    prev=row;
  }
  const center=point(lakeAngle,71,1.96);
  const water = (x,z,y) => [
    center[0]+cos(bearing-lakeAngle)*x+sin(bearing-lakeAngle)*z,
    y,center[2]-sin(bearing-lakeAngle)*x+cos(bearing-lakeAngle)*z
  ];
  b.quad(water(-20,-14,1.96),water(20,-14,1.96),water(20,14,1.96),water(-20,14,1.96),0x83d5da,distant);
  for (let i=0;i<89;i++) {
    const x=(rng()-.5)*32, z=(rng()-.5)*20, w=.22+2.5*rng();
    b.tri(water(x-w,z,2),water(x+w,z,2),water(x,z+.1+rng()*.23,2),
      pick(rng,[0xe6fff6,0xc7ecda,0x6ac1d1]),distant);
  }

  function road(n,coords,width) {
    let left, right;
    for (let i=0;i<=n;i++) {
      const [a,r]=coords(i/n);
      const [a2,r2]=coords((i+1)/n);
      const turn=Math.atan2(r2-r,(a2-a)*r);
      const edge=s=>{
        const u=a-s*sin(turn)*width/r, v=r+s*cos(turn)*width;
        return point(u,v,land(u,v)+.16);
      };
      const l=edge(-1), h=edge(1);
      if(i)b.quad(left,right,h,l,0xedd296,distant);
      left=l;right=h;
    }
  }
  road(492,t=>[tau*t,path(tau*t)],.56);
  road(76,t=>[.34-.35*t+.074*sin(t*9),path(.34)*(1-t)+44*t],.65);
  for (const base of [.34,-.89,1.68,-2.13,2.96]) {
    road(49,t=>[base+.16*t+.057*sin(t*7),path(base)+(103-path(base))*t],.42);
  }
}

function hamlets(b,rng) {
  const detail=random(537);
  // Project a small irregular footprint down the hillside opposite the sun.
  function shadow(p,w,h) {
    const points=[];
    for (let i=0;i<6;i++) {
      const t=i*tau/6, u=w*sin(t), v=h*.27+(w*.77+h*.30)*cos(t);
      const x=p[0]-.79*v+.61*u, z=p[2]-.61*v-.79*u;
      const y=land(bearing-Math.atan2(x,z),hypot(x,z));
      points.push([x,y+.088,z]);
    }
    const shade=tint(0x507b3f,.92+.15*detail());
    b.quad(points[0],points[1],points[2],points[3],shade,distant);
    b.quad(points[3],points[4],points[5],points[0],shade,distant);
  }
  function cottage(a,r,size,church) {
    const p=point(a,r,land(a,r)-.37);
    shadow(p,1.47*size,church?4.4:2.9);
    const angle= -a+bearing + (rng()-.5)*1.64;
    const roof=pick(rng,[0xa74633,0xb7563b,0xcc6c41,0x7b4235,0x45627a]);
    const plaster=pick(rng,[0xffebbd,0xfff6d6,0xf1bc79,0xffdaa5]);
    b.at(...p,angle,size,()=>{
      b.box(0,.79,0,2.05,1.98,1.54,plaster,0,0,0,distant);
      for (const side of [-1,1]) {
        b.tri([1.02*side,1.76,-.77],[1.02*side,1.76,.77],[1.02*side,2.45,0],plaster,distant);
        b.quad([-1.16,2.47,0],[1.16,2.47,0],[1.16,1.68,.94*side],[-1.16,1.68,.94*side],roof,distant);
        for (const x of [-.48,.48]){
          const z=.78*side;
          b.quad([x-.13,1.1,z],[x+.13,1.1,z],[x+.13,1.49,z],[x-.13,1.49,z],0x4d5760,distant);
        }
      }
      if (church) {
        b.box(-.72,1.78,0,.96,3.66,1.02,0xfff1c9,0,0,0,distant);
        b.cylinder([-.72,3.58,0],[-.72,5.82,0],.84,0,4,0x414f5e,distant);
      } else b.box(.63,2.21,.3,.23,.82,.27,0x9b7059,0,0,0,distant);
    });
  }
  function tree(a,r,cypress) {
    const p=point(a,r,land(a,r)-.26);
    const radius=cypress?.39+rng()*.33:.78+rng()*.71;
    const h=cypress?2.46+2.12*rng():1.51+1.65*rng();
    shadow(p,radius*1.13,h);
    const top=[p[0]+(detail()-.4)*.6,h+p[1],p[2]], rim=[], crown=[];
    const col=pick(rng,cypress?[0x235548,0x265448,0x345d48]:[0x427743,0x608b45,0x447947,0x769c4a]);
    for(let i=0;i<5;i++) {
      const u=tau*(i+.27*detail())/5, w=radius*(.82+.32*detail());
      rim.push([p[0]+w*sin(u),p[1]+h*(.23+.24*rng()),p[2]+w*cos(u)]);
      if (!cypress && r<82) {
        const v=w*(.52+.31*detail());
        crown.push([p[0]+v*sin(u+.37),p[1]+h*(.6+.27*detail()),p[2]+v*cos(u+.37)]);
      }
    }
    for(let i=0;i<5;i++) {
      const q=rim[i],s=rim[(i+1)%5];
      const color=tint(col,.87+.29*rng());
      if (crown.length) {
        const u=crown[i], v=crown[(i+1)%5];
        b.quad(q,s,v,u,color,distant);
        b.tri(top,u,v,tint(color,1.12),distant);
      } else b.tri(top,q,s,color,distant);
      b.tri(p,s,q,tint(col,.65),distant);
    }
  }
  for(const a of [.34,-.89,1.68,-2.13,2.96]) {
    for(let i=0;i<13;i++) {
      const u=a+.059*(i%5-2)+.052*floor(i/5);
      const r=path(a)+4.2*(floor(i/5)+1)+1.2*rng();
      cottage(u,r,.75+.42*rng(),i===7);
      tree(u+.024,r+1.6,true);
    }
  }
  for(let i=0;i<118;i++) {
    const a=i*tau/118;
    if (rng()<.74) for(let j=0;j<3;j++){
      const u=a+j*.013;
      tree(u,path(u)-1.52,true);
    }
  }
  for(let i=0;i<119;i++) {
    const a=rng()*tau, r=50+58*rng();
    for(let j=0;j<15;j++) {
      const u=a+(rng()-.5)*.2, v=r+9*(rng()-.5);
      if(abs(v-path(u))<3 || land(u,v)<2.04) continue;
      tree(u,v,false);
    }
  }
}

export function horizon(b) {
  const rng = random(828465);
  mountains(b,rng);
  valleys(b,rng);
  hamlets(b,rng);
}
