// Shared joinery and roof courses from 岚汀 (01-niwa/src/buildings.js).
import {pine} from './grove.js';
import {random, tint} from './geometry.js';

const sides = [-1, 1];
const cedar = 0x60382b, umber = 0x3b241f, cut = 0x985d3c, soot = 0x271e20;
const gold = 0xe7aa54, bronze = 0x654534, red = 0xbd4025, lacquer = 0x8f3324;
const lime = 0xe1d6bf, stone = 0x928975;

// A row of overlapping pantiles. Each piece has a shallow trough, raised
// roll and exposed butt. The dark return under each lip breaks up highlights.
function course(b, edge, lower, n, color, rng, roll) {
  for (let i = 0; i < n; ++i) {
    const c = tint(color, .88 + rng() * .24);
    const l = i / n, r = (i + 1) / n;
    const hi = (i + .79) / n, lo = (i + .51) / n;
    const t0 = edge(l, 0), t1 = edge(lo, 0), t2 = edge(hi, roll), t3 = edge(r, 0);
    const a = lower(l, .014), d = lower(lo, .014);
    const e = lower(hi, .014 + roll), f = lower(r, .014);
    b.quad(t0,a,d,t1,c);
    b.quad(t1,d,e,t2,tint(c,1.14));
    b.quad(t2,e,f,t3,tint(c,.83));
    b.quad(a,lower(l,-.012),lower(r,-.012),f,tint(c,.55));
    b.tri(d,f,e,tint(c,.93));
  }
}

// Kirizuma gables. Curvature is split between the ridge-to-eave droop
// and a corner lift strongest at the free end of each bargeboard.
function gable(b, temple, w=2.87, d=2.03, rise=.96) {
  const h = temple ? 3.00 : 2.45;
  const lift = temple ? .19 : .038;
  const dark = temple ? 0x341f20 : 0x191b20;
  const c = temple ? 0x684136 : 0x29282c;
  const drip = temple ? 0x9c6244 : 0xa09988;
  const rng = random(temple ? 312 : 693);
  const rows = Math.round(d*3.5), cols = Math.round(w*12);
  for (const s of sides) {
    function pos(x,t,dy=0) {
      const y = h - rise*t - (temple ? .41 : .09)*t*(1-t)
        + lift * (t*t+.17)*Math.pow(x,6);
      return [s*x*(w - .14*(1-t)), y+dy, d*s*t];
    }
    for (let j=0; j<rows; ++j) {
      const top = j/rows, end = (j+1)/rows;
      const edge = (u,dy) => pos(2*u-1,top,dy);
      const low = (u,dy) => pos(2*u-1,end,dy);
      course(b,edge,low,cols,c,rng,temple ? .035 : .025);
      // Batten lining under the roof, and shadowed trim at both ends.
      for (let i=0;i<8;++i) {
        const l = i/4-1, r = l+.25;
        b.quad(pos(l,top,-.078),pos(r,top,-.078),pos(r,end,-.078),pos(l,end,-.078),umber);
      }
      for (const x of sides) {
        b.beam(pos(x,top,-.045),pos(x,end,-.045),.102,dark,.096);
        b.beam(pos(x,top,.018),pos(x,end,.018),.045,temple ? 0x50322c : 0x68655d,.048);
      }
    }
    for (let j=0;j<16;j++) {
      const x = j/8-1;
      b.beam(pos(x,1,-.065),pos(x+.125,1,-.065),.112,dark,.095);
      b.beam(pos(x,1,-.012),pos(x+.125,1,-.012),.029,drip,.044);
    }
    for (let i=1;i<cols;i+=2) {
      const x = i*2/cols-1;
      b.beam(pos(x,.67,-.10),pos(x,1.012,-.10),.062,temple ? cedar : umber,.066);
      const p = pos(x,1.015,-.102);
      b.box(...p,.063,.059,.026,temple ? cut : 0x796451);
    }
  }
  const rw = w-.056;
  b.box(0,h+.031,0,2*rw,.11,.154,dark);
  b.box(0,h+.087,0,2*rw+.014,.038,.174,temple ? 0x704434 : 0xb3a586);
  b.box(0,h+.114,0,2*rw-.03,.03,.119,temple ? umber : 0x46524b);
  if (!temple) return;
  // Katsuogi cross logs with brass end caps, forked chigi and gilded tips.
  for (let i=-2;i<=2;i++) {
    const x = i*w*.352;
    b.cylinder([x,h+.135,-.32],[x,h+.135,.32],.063,.063,8,umber);
    for (const s of sides)
      b.cylinder([x,h+.135,s*.302],[x,h+.135,s*.365],.067,.067,8,gold);
  }
  for (const x of [.28-w,w-.28]) for (const s of sides) {
    b.beam([x,h-.22,-s*.32],[x,h+.244,s*.311],.089,umber,.067);
    b.beam([x,h+.231,s*.293],[x,h+.278,s*.368],.093,gold,.073);
  }
}

// Small eave lantern. The entire paper cylinder lights up, but the
// wooden end blocks and wire keep the silhouette in dark surroundings.
function lantern(b,x,y,z,r) {
  const p = v => [x,y+r*v,z];
  b.cylinder(p(-1.14),p(1.14),r*.93,r,8,0xffdb87,2);
  for (const s of sides) {
    b.cylinder(p(s*1.09),p(s*1.38),r*.93,r*.79,8,soot);
    b.cylinder(p(s*.8),p(s*.855),r*1.013,r*1.01,8,bronze);
  }
  b.beam(p(1.32),p(2.52),.024,umber);
}

function steps(b,width,z,h,n) {
  for(let i=0;i<n;i++) {
    const y = h*(1-i/n);
    b.box(0,y/2,z+.159*i,width+.043*i,y,.165,tint(stone,.88+.05*i));
    b.box(0,y-.028,z+.159*i+.026,width+.043*i+.036,.053,.171,0xb0a591);
  }
}

function windowBars(b,x,y,z,w,h,slats,color,side=false) {
  const pane=(u,v,g,a,d,depth,c,fx=0)=>{
    if(side) b.box(x+Math.sign(x)*g,y+v,z+u,depth,d,a,c,0,0,0,fx);
    else b.box(x+u,y+v,z+Math.sign(z)*g,a,d,depth,c,0,0,0,fx);
  };
  pane(0,0,0,w,h,.037,color,1);
  for (let i=0;i<=slats;i++) pane(w*(i/slats-.5),0,.033,i%3 ? .026 : .051,h+.042,.054,umber);
  for (const s of sides) pane(0,s*h/2,.036,w+.045,.057,.057,cedar);
  pane(0,h*.29,.031,w,.027,.047,umber);
}

function mainHall(b) {
  const rng = random(483);
  b.box(0,.045,0,4.95,.35,3.04,stone);
  b.box(0,.23,0,5.06,.071,3.18,0xb2a78c);
  b.box(0,.46,0,4.69,.39,2.82,umber);
  b.box(0,.643,.14,5.13,.14,3.44,cedar);
  for(let j=0;j<5;j++) b.box(0,.72,1.33+j*.12,5.12,.052,.114,tint(cut,.74+.21*rng()));
  steps(b,1.65,1.938,.692,4);
  b.box(0,1.435,0,4.60,1.46,2.70,lime);
  b.box(0,.986,0,4.62,.62,2.73,cedar);
  for (let i=0;i<4;i++) b.box(0,.8+i*.146,0,4.65,.029,2.755,umber);
  for(const s of sides) {
    // Gable ends with plaster panels separated by king posts.
    const x = s*2.304;
    b.tri([x,2.09,-1.373],[x,2.91,0],[x,2.09,1.373],lime);
    b.box(x,2.081,0,.123,.132,3.58,umber);
    b.box(x,2.398,0,.098,.079,1.97,umber);
    b.box(x,1.797,0,.13,2.227,.112,umber);
    for (const z of [-.79,.79]) b.box(x,2.278,z,.092,.35,.084,cedar);
    for (const z of [-1.35,1.35]) {
      b.box(x,1.389,z,.143,1.584,.153,umber);
      b.box(x,1.956,z,.253,.14,.249,cedar);
      b.box(x,2.045,z,.35,.079,.33,umber);
    }
    for (const y of [.71,1.276,2.069])
      b.box(0,y,1.368*s,4.952,.106,.107,umber);
    if (s===1) for (const u of [-.831,.831]) b.box(u,1.437,-1.368,.113,1.49,.11,umber);
    b.box(0,2.141,s*1.388,5.167,.074,.235,cedar);
    windowBars(b,s*1.554,1.506,1.376,1.221,.737,7,0xffcd76);
    b.box(s*.877,1.354,1.405,.13,1.32,.135,lacquer);
    b.box(s*.417,1.316,1.391,.814,1.242,.068,umber);
    for(let j=0;j<6;j++)
      b.box(s*(j+.5)*.132,1.313,1.432,.124,1.168,.048,tint(cedar,.8+.24*rng()));
    for (const y of [.855,1.337,1.848]) b.box(s*.424,y,1.476,.798,.063,.077,cut);
    b.cylinder([s*.147,1.274,1.47],[s*.147,1.274,1.51],.051,.044,8,gold);
    // Front veranda posts, capitals and a low rail either side of the steps.
    for(const v of [1.087,2.365]) {
      const u=s*v;
      b.box(u,1.319,1.779,.108,1.306,.108,red);
      b.box(u,.825,1.779,.128,.199,.128,bronze);
      for (const y of [.921,1.853]) b.box(u,y,1.779,.134,.034,.134,gold);
      b.box(u,1.941,1.779,.258,.118,.216,lacquer);
      b.box(u,2.02,1.779,.337,.068,.289,cut);
    }
    for(const y of [.844,1.049]) {
      b.box(s*1.721,y,1.792,1.393,.063,.078,red);
      b.box(s*2.39,y,1.562,.077,.059,.507,red);
    }
    for (let j=0;j<5;j++) b.box(s*(1.24+j*.228),.942,1.79,.04,.194,.039,lacquer);
    lantern(b,s*1.19,1.623,2.04,.117);
    b.light(s*1.07,1.613,2.089,2.35,1.08);
  }
  // Suspended red-and-gold textile with individual hems.
  b.box(0,1.966,1.861,4.995,.133,.14,red);
  for (let j=-6;j<=6;j++) {
    const x=j*.317, y=1.574+.075*Math.abs(j%3)/2;
    const col = j%2 ? 0xe06335 : 0xca4c2a;
    b.box(x,(1.961+y)/2,1.959,.311,1.961-y,.04,col);
    b.box(x,y,1.967,.312,.049,.041,gold);
    if(j%2===0) b.cylinder([x,y+.099,1.979],[x,y+.099,1.99],.044,.044,8,0xffc36a);
  }
  gable(b,true);
}

function pavilion(b) {
  const rng=random(951);
  for(let k=0;k<4;k++) {
    const a=[1,0,-1,0][k], c=[0,1,0,-1][k];
    function point(x,t,h=0) {
      const span=.046+t*.935;
      const y=.522-.522*t-.284*t*(1-t)+.082*(t*x)**2;
      return [(a*x+c)*span,y+h,(a-c*x)*span];
    }
    for(let i=0;i<5;i++) {
      const top=i/5, end=(i+1)/5;
      course(b,(u,h)=>point(2*u-1,top,h),(u,h)=>point(2*u-1,end,h),
        2+i*3,0x694134,rng,.021);
      for(let j=-2;j<2;j++) {
        const x=j*.5;
        b.quad(point(x,top,-.056),point(x+.5,top,-.056),
          point(x+.5,end,-.056),point(x,end,-.056),umber);
      }
      b.beam(point(1,top,.016),point(1,end,.016),.068,0x38292a,.07);
    }
    for(let i=-4;i<4;i++) {
      b.beam(point(i*.25,1,-.039),point((i+1)*.25,1,-.039),.079,umber,.063);
      b.beam(point(i*.25,1,-.012),point((i+1)*.25,1,-.012),.022,cut,.081);
    }
    b.box(...point(1,1,.023),.057,.057,.057,bronze);
  }
  b.box(0,.514,0,.194,.083,.194,umber);
  b.cylinder([0,.533,0],[0,.648,0],.069,.041,8,gold);
}

const quarter = Math.PI / 2;
const paper=0xffcc78, ivory=0xf3dbad, dark=0x26232a, brass=0xbe813c;
function faces(b,draw) {
  for(let i=0;i<4;i++) b.at(0,0,0,i*quarter,1,()=>draw(i));
}

// Built at deck coordinates. The two finials also carry the moving pennants.
function mast(b,base,tip) {
  b.cylinder([0,base,0],[0,tip,0],.042,.022,8,umber);
  for (const y of [base+.09,tip-.8,tip-.06])
    b.cylinder([0,y,0],[0,y+.075,0],.066,.059,8,gold);
}
function cap(b,y,size) {
  b.at(0,y,0,0,size,pavilion);
  for(const u of sides) for(const v of sides) {
    const x=size*.62*u, z=size*.62*v;
    b.box(x,y-.105,z,.245,.142,.245,cedar);
    b.box(x,y-.006,z,.37,.105,.37,cut);
    b.box(x,y+.048,z,.485,.062,.485,umber);
  }
}

function railing(b,x,y,z,w,n) {
  for(let i=0; i<=n; ++i) {
    const u=x+w*(i/n-.5);
    if(i%3===0||i===n) {
      b.box(u,y+.235,z,.076,.49,.076,lacquer);
      b.box(u,y+.484,z,.085,.052,.085,brass);
    } else b.box(u,y+.245,z,.038,.298,.038,red);
  }
  for(const h of [.107,.396]) b.box(x,y+h,z,w+.095,.059,.076,red);
  b.box(x,y+.428,z,w+.133,.032,.082,umber);
}

function gallery(b,y,r) {
  b.box(0,y-.13,0,2*r,.159,2*r,umber);
  b.box(0,y-.037,0,2*r+.055,.068,2*r+.055,cut);
  faces(b,()=>{
    railing(b,0,y,r-.053,2*r-.18,9);
    for(const s of sides) b.beam([s*r*.55,y-.62,r*.63],[s*r*.55,y-.17,r-.035],.113,cedar);
  });
}

function flowers(b,x,y,z,w,seed) {
  const rand=random(seed);
  b.box(x,y,z,w,.182,.223,cedar);
  for(const s of sides){
    b.box(x,y+s*.067,z,w+.063,.05,.248,cut);
    b.box(x+s*w*.365,y-.073,z,.053,.231,.269,umber);
  }
  for(let i=0; i<w*31; ++i) {
    const u=x+w*(rand()-.5), v=y+.115+.17*rand(), q=z+.18*rand()-.053;
    const hue=[0x54692e,0x334f31,0x718134,0x9aa84e][i%4];
    b.box(u,v,q,.093,.144,.118,hue,rand(),rand(),rand()*2-1);
    if(i%4===0) {
      const color=[0xef8263,0xf4ce68,0xffead8][i%3];
      b.box(u,v+.071,q+.05,.095,.089,.083,color,.26,.42,rand()*3);
    }
    if(i%5===0) {
      const n=2+Math.floor(rand()*6);
      for(let j=0;j<n;j++) b.box(u+.048*Math.sin(j),v-.089*j,z+.157,.107,.139,.084,
        tint(hue,1-j*.04),rand()*.5,rand(),.91*(j%2?1:-1));
    }
  }
}

// Retain the station clock, with paired hands and a cast-brass bezel.
function clock(b) {
  const disk=(z,r,h,c)=>b.cylinder([0,0,z],[0,0,z+h],r,r,24,c);
  disk(0,.529,.122,dark);
  disk(.12,.487,.041,brass);
  disk(.157,.438,.021,ivory);
  for(let i=0; i<12; ++i) {
    const a=i*Math.PI/6, major=i%3===0;
    b.box(.36*Math.sin(a),.36*Math.cos(a),.18,major?.05:.022,major?.11:.068,.023,umber,0,0,-a);
  }
  b.beam([0,0,.198],[-.241,.127,.198],.052,umber);
  b.beam([0,0,.205],[.228,.246,.205],.039,dark);
  disk(.206,.052,.036,gold);
}

// Three stages of the central keep. The skirt roof passes into the
// narrower upper floor, leaving a covered gallery around the clock.
function keep(b) {
  b.box(0,10.474,0,2.632,4.918,2.632,lime);
  b.box(0,8.712,0,2.688,1.35,2.688,cedar);
  for(const y of [8.211,9.31,10.623,11.033,12.341])
    b.box(0,y,0,2.782,.114,2.782,umber);
  faces(b,i=>{
    for(const x of [-1.316,-.773,.773,1.316]) b.box(x,10.455,1.321,.112,4.87,.119,umber);
    windowBars(b,0,11.641,1.335,1.34,.835,9,paper);
    for(const s of sides) b.box(s*.996,11.658,1.326,.053,1.29,.078,cedar);
    if(i>0) windowBars(b,0,9.972,1.341,1.291,.815,8,paper);
    if(i!==3) flowers(b,0,11.121,1.486,1.519,553+i);
  });
  b.box(0,12.759,0,2.749,.36,2.749,umber);
  cap(b,12.427,1.982);
  gallery(b,13.039,1.512);
  b.box(0,14.078,0,2.092,2.272,2.092,cedar);
  for(const h of [13.235,13.475,14.952,15.153]) b.box(0,h,0,2.305,.089,2.305,umber);
  faces(b,()=>{
    for(let j=-6;j<=6;j++) b.box(j*.151,14.211,1.053,.139,1.405,.035,j%2?0x744431:0x885039);
    for(const s of sides) {
      b.box(s*1.056,14.072,1.054,.14,2.148,.14,umber);
      b.box(s*1.05,15.037,1.05,.235,.135,.235,lacquer);
      b.box(s*1.05,14.956,1.05,.171,.042,.171,gold);
    }
    b.at(0,14.195,1.061,0,1.393,clock);
    lantern(b,-1.229,14.746,1.365,.14);
    b.beam([-1.229,15.065,1.365],[-.84,15.104,.855],.061,umber);
    b.light(-1.205,14.677,1.491,1.94,.82);
  });
  cap(b,15.214,1.895);
  mast(b,16.136,17.544);
}

// The second flag marks the open bell house. Keep the gaps between
// posts clear so the bell can be read in silhouette against the sky.
function bellHouse(b) {
  b.box(0,9.539,0,1.725,3.11,1.725,lime);
  b.box(0,8.384,0,1.81,.82,1.81,cedar);
  for(const y of [8.171,8.771,9.92,10.15,10.74]) b.box(0,y,0,1.867,.111,1.867,umber);
  faces(b,i=>{
    for(const x of [-.867,-.52,.52]) b.box(x,9.387,.865,.092,2.676,.102,umber);
    windowBars(b,0,9.358,.878,.896,.846,6,0xffda92);
    if(i<2) flowers(b,0,8.838,1.024,1.123,446+i);
    for(let j=-4;j<=4;j++) b.box(j*.151,10.455,.89,.06,.536,.051,cedar);
    b.box(.657,11.78,.657,.126,1.753,.126,lacquer);
    b.box(.657,11.29,.657,.155,.323,.155,umber);
    b.box(.657,12.319,.657,.159,.058,.159,gold);
    b.box(0,12.47,.661,1.993,.11,.133,cedar);
  });
  cap(b,10.824,1.279);
  gallery(b,11.175,1.023);
  b.box(0,12.52,0,.193,.16,1.962,umber);
  const ring=(y,h,r,R,c)=>b.cylinder([0,y,0],[0,y+h,0],r,R,12,c);
  ring(11.566,.557,.349,.279,0x406257);
  ring(11.533,.101,.425,.364,bronze);
  ring(11.545,.027,.431,.431,gold);
  ring(11.749,.049,.351,.351,brass);
  ring(12.116,.141,.288,.103,0x607468);
  ring(12.244,.221,.053,.053,brass);
  b.beam([0,11.592,0],[.124,11.224,.801],.032,ivory);
  lantern(b,-.788,12.124,.926,.121);
  b.light(-.737,11.983,.746,1.772,.96);
  cap(b,12.521,1.269);
  mast(b,13.13,14.06);
}
// The mill's ridge runs crosswise to the main inn. The wooden truss
// carries the horizontal axle right out to the animated rotor hub.
function mill(b) {
  b.box(0,10.404,0,2.39,4.768,2.602,lime);
  b.box(0,8.448,0,2.408,.932,2.657,cedar);
  for(const y of [8.222,8.869,10.283,10.634,11.135,12.709])
    b.box(0,y,0,2.493,.124,2.723,umber);
  for(const s of sides){
    for(const t of sides) b.box(s*1.199,10.412,t*1.302,.142,4.756,.142,umber);
    for(const k of [-.818,0,.818]) b.box(1.206*s,10.389,k,.104,4.737,.111,cedar);
    windowBars(b,1.213*s,11.888,0,1.466,1.102,10,paper,true);
    b.at(1.34*s,11.209,0,s*quarter,1,()=>flowers(b,0,0,0,1.696,578+s));
    b.tri([-1.19,12.685,1.3*s],[1.19,12.685,1.3*s],[0,13.594,1.3*s],lime);
    b.box(0,13.089,s*1.314,.119,.923,.114,umber);
    b.box(0,12.982,s*1.314,1.515,.075,.119,cedar);
    for(const t of sides) {
      b.box(s*.481,12.831,1.312*t,.078,.417,.098,cedar);
      b.beam([0,11.91,1.327],[1.16*s,11.91+.753*t,1.327],.123,cedar);
    }
    b.box(s*.795,9.551,1.331,.107,1.359,.112,umber);
    b.beam([1.112*s,10.108,1.301],[1.112*s,10.372,1.722],.087,cedar);
  }
  windowBars(b,0,9.569,1.323,1.412,1.039,9,paper);
  windowBars(b,0,12.149,-1.323,1.396,.663,9,0xefbd76);
  flowers(b,0,8.955,1.502,1.684,216);
  b.box(0,10.427,1.49,2.634,.135,.585,soot);
  railing(b,0,10.495,1.715,2.472,12);
  b.at(0,10.67,0,quarter,1,()=>gable(b,true,1.712,1.541,.96));
  const hub=(z,r,h,c)=>b.cylinder([0,11.91,z],[0,11.91,z+h],r,r,14,c);
  hub(1.284,.487,.191,umber);
  hub(1.463,.395,.133,brass);
  hub(1.588,.301,.114,dark);
  hub(1.672,.143,1.214,soot);
  hub(2.631,.229,.16,bronze);
  hub(2.762,.239,.051,gold);
  b.beam([0,10.678,1.372],[0,11.825,2.713],.162,umber);
}

// The sorting room and the long loading gallery face away from the mill.
function sortingRoom(b) {
  b.box(0,9.529,0,3.172,3.056,2.263,lime);
  b.box(0,8.613,0,3.216,1.202,2.312,cedar);
  for(const y of [8.121,8.748,9.171,10.563,11.004]) b.box(0,y,0,3.342,.134,2.393,umber);
  for(const s of sides) {
    const x=1.585*s;
    b.tri([x,10.993,1.138],[x,11.73,0],[x,10.993,-1.138],lime);
    b.box(x,11.218,0,.103,.071,1.678,umber);
    b.box(x,11.332,0,.118,.752,.124,umber);
    for(const u of [.535,1.586]) b.box(s*u,9.524,1.144,.122,2.998,.12,umber);
    for(const t of sides) b.box(x,9.524,t*1.123,.121,2.998,.118,umber);
    windowBars(b,s*1.046,9.887,1.155,.857,1.023,6,paper);
    lantern(b,s*.607,10.325,1.53,.119);
    b.beam([s*.607,10.566,1.53],[s*.607,11.013,1.53],.029,dark);
  }
  b.box(0,9.688,1.163,.936,1.868,.074,umber);
  for(let j=-3;j<=3;j++) b.box(j*.13,9.688,1.208,.106,1.696,.033,cedar);
  for(const y of [8.869,9.47,10.479]) b.box(0,y,1.233,.922,.067,.043,cut);
  b.light(0,10.268,1.591,2.361,1.04);
  b.at(0,9.353,0,0,1,()=>gable(b,false,1.996,1.631,.817));
}

// Tall nobori follow the ones beside the 岚汀 gate, with a postal crest.
function banner(b,cream) {
  b.box(0,.104,0,.151,.24,.151,bronze);
  b.box(0,1.65,0,.07,3.3,.07,umber);
  b.box(.28,3.15,0,.83,.059,.062,umber);
  b.box(.305,1.968,0,.57,2.28,.04,cream?0xe9c887:0x282933);
  const ink=cream?0x3a2f2b:0xdac493;
  for(const s of sides) {
    for(const h of [2.923,2.775,.986,1.046]) b.box(.305,h,.03*s,.396,.05,.028,ink);
    b.box(.305,2.595,.03*s,.059,.377,.028,ink);
    for(let i=0;i<2;i++){
      const v=2.087-i*.551;
      b.box(.31,v,s*.034,.38,.065,.045,ink,0,0,.08);
      b.box(.34,v-.131,s*.034,.065,.33,.045,ink,0,0,.41-i*.29);
      b.box(.253,v-.222,s*.034,.35,.071,.045,ink,0,0,-.48);
    }
  }
}

function courtyard(b) {
  // Timber walkway to the open garden between the bell house and inn.
  b.box(4.383,8.134,.863,1.783,.376,1.963,umber);
  for(let i=0;i<15;i++)
    b.box(4.391,8.343,-.121+i*.142,1.82,.076,.137,i%3===1?cut:0x8a553b);
  b.at(5.244,8.372,.819,quarter,1,()=>railing(b,0,0,0,1.879,9));
  railing(b,4.755,8.372,1.827,.948,4);
  b.at(3.897,8.007,1.993,0,.587,()=>steps(b,1.185,0,.63,3));
  b.cylinder([4.61,8.354,1.007],[4.61,8.625,1.007],.356,.493,8,0x3c5e52);
  b.cylinder([4.61,8.599,1.007],[4.61,8.663,1.007],.531,.531,8,0x57765c);
  b.cylinder([4.61,8.653,1.007],[4.61,8.719,1.007],.49,.435,8,0x707b3a);
  // Small potted pine rides with the deck, independent of world wind.
  b.at(4.61,8.708,1.007,.22,.383,()=>pine({
    tri:(p,q,r,c)=>b.tri(p,q,r,c),
    quad:(p,q,r,s,c)=>b.quad(p,q,r,s,c)
  },354));
  b.at(4.071,7.949,2.712,.577,.852,()=>banner(b,false));
  b.at(-3.524,8.027,2.486,-.455,.914,()=>banner(b,true));
  b.box(2.641,8.333,-2.246,3.177,.705,.665,cedar);
  for(let i=0; i<7; ++i)
    b.box(2.51,8.737,-1.91-i*.132,3.522,.091,.127,i%2?cut:0x885435);
  railing(b,3.139,8.772,-2.681,2.205,9);
  b.box(-.952,8.493,-3.031,4.441,.507,.738,umber);
  for(let j=0;j<6;j++) b.box(-.952,8.737,-2.672-j*.13,4.562,.09,.125,j%2?cut:0x855135);
  railing(b,-.922,8.778,-3.315,4.479,18);
  b.at(1.679,8.005,-2.743,Math.PI,.758,()=>steps(b,.834,0,1.017,5));
  b.at(2.983,8.768,-2.606,Math.PI,.759,()=>banner(b,true));
}

export function inn(b) {
  b.at(1.02,0,-.52,0,1,keep);
  b.at(4.25,0,-1.03,0,1,bellHouse);
  b.at(-1.77,0,1.31,0,1,mill);
  b.at(-1.68,0,-1.707,Math.PI,1,sortingRoom);
  b.at(1.734,8.044,1.904,0,.785,mainHall);
  courtyard(b);
}
