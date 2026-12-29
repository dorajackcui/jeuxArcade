// The relief is a terrain mesh sampled from a real elevation grid. All
// facets, including the hidden side of every ridge, share one world frame.
import {relief,samples} from './relief.js';
import {random} from './geometry.js';

const R=6371000,datum=1651,tag=17;
const {sin,cos,sqrt,min,max,log1p}=Math;
const clamp=v=>min(1,max(0,v));
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const mix=(a,b,t)=>[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1]),a[2]+t*(b[2]-a[2])];
const channel=(x,k)=>min(255,max(0,x*k+.5))|0;
const ink=(c,k)=>channel(c[0],k)<<16|channel(c[1],k)<<8|channel(c[2],k);

// Work with an alpine rock and snow palette at dusk. The normal, local
// concavity and exposure to western light were measured before compression.
function paint(h,d,nx,ny,nz,ridge,exposure,variation){
  const alpine=smooth(1760,2720,h);
  const facing=max(0,-nx*.824+ny*.4+nz*.402);
  const light=clamp((.23+.77*exposure)*facing+.09*ridge);
  const grass=smooth(.58,.89,ny);
  const woods=mix([26,49,62],[65,92,73],light);
  const meadow=mix([47,73,64],[129,137,78],light);
  const green=mix(woods,meadow,grass);
  const stone=mix([42,57,83],[157,121,101],light*(.66+.34*alpine));
  const rock=mix(green,stone,max(smooth(1860,2300,h),1-smooth(.42,.71,ny)));
  // Deep snow gathers in high bowls and on gentle, north-facing slopes.
  // Folded ridges break through the ice even above the usual snow line.
  const traction=smooth(.37-.21*smooth(3180,4050,h),.64,ny);
  const line=2730+217*nz+945*max(0,.67-ny)+94*ridge+132*variation;
  const snow=smooth(line-94,line+82,h)*traction;
  const ice=mix([151,179,214],[255,215,179],smooth(.16,.83,light));
  const base=mix(rock,ice,snow);
  const mist=(1-Math.exp(-d/8750))*(.85-.51*alpine);
  const fog=mix([102,142,166],[152,164,198],smooth(1250,3500,h));
  const crease=1+.24*ridge+.11*variation;
  return mix(base.map(v=>v*crease),fog,mist);
}

function profiles(rng){
  const bytes=Uint8Array.from(atob(relief),c=>c.charCodeAt(0));
  const input=new DataView(bytes.buffer);
  const lines=[];
  const factor=375/log1p((22000-330)/1200);
  let offset=0;
  while(offset<bytes.length){
    const a=input.getUint16(offset,true)*Math.PI/18000;
    offset+=2;
    const east=sin(a),south=-cos(a);
    const line=[];
    for(let i=0;i<samples;i++,offset+=8){
      const d=input.getUint16(offset,true);
      const h=input.getUint16(offset+2,true)*.25;
      const nx=(bytes[offset+4]-128)/127,nz=(bytes[offset+5]-128)/127;
      const ny=sqrt(max(0,1-nx*nx-nz*nz));
      const ridge=(bytes[offset+6]-128)/128,exposure=bytes[offset+7]/255;
      // Compress distance only. Scaling the vertical offset by r/d keeps
      // angles and the apparent height of each summit at the observation point.
      const r=100+factor*log1p((d-330)/1200);
      const apron=max(0,(330-d)/255);
      const slope=(h-datum-d*d/(2*R))/d-.67*apron*apron;
      const shift=.0012*sin(h*.046-d*.012+a*21)+.0008*sin(h*.087+d*.041+a*134);
      const p=[r*(east-shift*south),r*slope,r*(south+shift*east)];
      const variation=.61*sin(h*.114+d*.008+sin(a*179))+.38*sin(h*.058-d*.022+a*62)+.48*(rng()-.5);
      let c=paint(h,d,nx,ny,nz,ridge,exposure,variation);
      if(apron>0){
        const shadow=.34+.23*variation+.19*sin(slope*30+a*13+sin(27*a))+.15*sin(a*66+d*.083);
        const patch=mix([32,56,64],[71,100,79],shadow);
        c=mix(c,patch,smooth(0,.55,apron));
      }
      line.push({r,slope,p,c,h,d});
    }
    // Lock the highest point of each section to its surveyed direction.
    const summit=line.reduce((a,b)=>a.slope>b.slope?a:b);
    summit.p[0]=east*summit.r;summit.p[2]=south*summit.r;
    lines.push(line);
  }
  return lines;
}

// Stitch each pair of profiles with the nearer radial midpoint. Both
// directions use the same vertices, including at the 0°/360° seam.
function join(b,left,right,rng){
  function facet(v,w,u){
    const grain=.945+rng()*.11;
    const color=[(v.c[0]+w.c[0]+u.c[0])/3,(v.c[1]+w.c[1]+u.c[1])/3,
                 (v.c[2]+w.c[2]+u.c[2])/3];
    for(const t of [v,w,u])b.vertex(t.p,ink(mix(t.c,color,.41),grain),tag);
  }
  let i=0,j=0;
  while(i+1<left.length || j+1<right.length){
    const a=left[i],c=right[j];
    if(j+1===right.length || (i+1<left.length && a.r+left[i+1].r<c.r+right[j+1].r))
      facet(a,c,left[++i]);
    else facet(a,c,right[++j]);
  }
  const skirt=v=>[v.p[0]*.72,-160,v.p[2]*.72];
  const a=left[0],c=right[0];
  b.tri(a.p,c.p,skirt(a),ink(a.c,.7),tag);
  b.tri(c.p,skirt(c),skirt(a),ink(c.c,.58),tag);
}

// Dark clusters break up the lower green ridge silhouettes. These are
// invented tree stands, separate from the surveyed heights and snow line.
function treeLine(b,lines,rng){
  for(const line of lines){
    let top=-1;
    for(let k=1;k<line.length-1;k++){
      const v=line[k];
      if(v.slope<=top)continue;
      top=v.slope;
      if(v.h>2070||v.d<260||v.d>5350||v.c[1]<v.c[0]+5||v.slope<-.37)continue;
      const crest=line[k+1].slope<v.slope;
      if(rng() > (crest ? .35 : .012))continue;
      const [x,y,z]=v.p;
      for(let j=0;j<(crest?2:1);j++){
        const a=rng()-.5,reach=min(.021,(8+rng()*14)/v.d)*(.4+.6*rng());
        const w=.215*reach;
        const point=(u,h)=>[x*.994-z*(a*.008+u),y+v.r*reach*h,z*.994+x*(a*.008+u)];
        const tip=point(0,1),mid=point(0,-.66),tone=.52+.22*rng();
        b.tri(point(-w,-.49),mid,tip,ink(v.c,tone),tag);
        b.tri(mid,point(w,-.49),tip,ink(v.c,tone+.21),tag);
      }
    }
  }
}

export function alps(b){
  const rng=random(165107895);
  const lines=profiles(rng);
  for(let i=0;i<lines.length;i++)join(b,lines[i],lines[(i+1)%lines.length],rng);
  treeLine(b,lines,rng);
}

// Localise scree, streaks of ice and forest cover on the compressed terrain.
// These coordinates are in terrain space so the detail stays put when orbiting.
// The embedding shader supplies fn(vec2) and applies the chosen time of day.
export const alpsFS=`
vec3 alpinePigment(vec3 p,vec3 paint){
  float radius=length(p.xz);
  float k=138./max(100.,radius);
  vec2 wall=vec2(p.x*.37+p.z,p.y-.11*p.x+.18*p.z)*k;
  vec2 crossCut=vec2(p.x-.65*p.z,p.y+.37*p.x-.12*p.z)*k;
  float relief=fn(wall*.54)+.44*fn(crossCut*1.32);
  float dash=fn(wall*vec2(1.19,3.4)+relief);
  float tooth=fn(crossCut*vec2(3.56,2.25)+2.11);
  float forest=smoothstep(-.009,.063,paint.g-paint.r);
  float snow=smoothstep(.53,.73,paint.b)*smoothstep(.38,.65,paint.g);
  float ledge=fract(wall.y*.32+relief*.54+.132*tooth+.49*sin(wall.x*.34));
  float strata=smoothstep(.37,.89,ledge)*smoothstep(.31,.72,dash);
  vec3 rock=paint*(.885+.183*dash+.108*tooth-.307*strata+.067*relief);
  rock+=vec3(.094,.085,.071)*smoothstep(.64,.79,tooth*.54+dash*.46);
  vec3 ice=paint*(.94+.138*dash-.081*strata);
  ice-=vec3(.176,.143,.083)*smoothstep(.62,.81,relief*.58+(1.-dash)*.4);
  vec3 stone=mix(rock,ice,snow);
  float undergrowth=fn(wall*vec2(2.34,1.33)+relief*.5);
  float fir=fn(vec2(dot(p.xz,vec2(-.66,.76)),p.y*.39)*4.*k+dash*.57);
  float forestShade=.52*undergrowth+.25*fir+.23*tooth;
  vec3 trees=paint*(.68+.58*forestShade+.079*relief);
  trees+=vec3(.065,.062,.027)*smoothstep(.56,.73,forestShade);
  return mix(stone,trees,forest);
}
`;
