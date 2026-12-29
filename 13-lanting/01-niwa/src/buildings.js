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
function gable(b, temple) {
  const w = temple ? 2.87 : 2.97, d = temple ? 2.03 : 1.53;
  const h = temple ? 3.00 : 2.45;
  const rise = temple ? .96 : .69, lift = temple ? .19 : .038;
  const dark = temple ? 0x341f20 : 0x191b20;
  const c = temple ? 0x684136 : 0x29282c;
  const drip = temple ? 0x9c6244 : 0xa09988;
  const rng = random(temple ? 312 : 693);
  const rows = temple ? 7 : 5, cols = temple ? 34 : 38;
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
    const x = i*1.01;
    b.cylinder([x,h+.135,-.32],[x,h+.135,.32],.063,.063,8,umber);
    for (const s of sides)
      b.cylinder([x,h+.135,s*.302],[x,h+.135,s*.365],.067,.067,8,gold);
  }
  for (const x of [-2.59,2.59]) for (const s of sides) {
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
    b.box(0,y/2,z+i*.23,width+.043*i,y,.245,tint(stone,.88+.05*i));
    b.box(0,y-.028,z+i*.23+.026,width+.043*i+.036,.053,.251,0xb0a591);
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

export function shrine(b) {
  const rng = random(483);
  b.box(0,.11,0,4.95,.22,3.04,stone);
  b.box(0,.23,0,5.06,.071,3.18,0xb2a78c);
  b.box(0,.46,0,4.69,.39,2.82,umber);
  b.box(0,.643,.14,5.13,.14,3.44,cedar);
  for(let j=0;j<5;j++) b.box(0,.72,1.33+j*.12,5.12,.052,.114,tint(cut,.74+.21*rng()));
  steps(b,1.92,1.95,.692,5);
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
    for (const u of [-.831,.831]) b.box(u,1.437,-1.368,.113,1.49,.11,umber);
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
  // The offering box sits in front of the central doors.
  b.box(0,.927,1.707,1.008,.355,.449,cedar);
  for(const y of [.785,1.112]) b.box(0,y,1.711,1.122,.071,.532,umber);
  for(let j=-5;j<=5;j++) b.box(j*.092,1.158,1.71,.046,.043,.444,cut);
  gable(b,true);
}

export function cottage(b,twin=false) {
  const rng=random(619);
  // Raised foundations and the boardwalk at the water's edge.
  for(const s of sides) {
    for(const x of [-2.59,-1.357,0,1.357,2.59]) {
      b.box(x,.152,s*1.126,.119,.511,.119,umber);
      b.box(x,.034,s*1.126,.185,.089,.184,0x786f63);
    }
    b.box(0,.283,s*1.141,5.464,.129,.142,umber);
  }
  b.box(0,.963,0,5.30,1.229,2.30,cedar);
  for (let j=0;j<10;j++) {
    const c=tint(0x764433,.86+.24*rng());
    for(const s of sides) {
      b.box(0,.416+j*.121,s*1.153,5.288,.117,.035,c);
      b.box(s*2.651,.416+j*.121,0,.035,.117,2.312,c);
    }
  }
  b.box(0,1.624,0,5.30,.149,2.312,lime);
  for(const s of sides) {
    // Luminous high gables and side windows.
    const x=s*2.653;
    b.tri([x,1.661,-1.149],[x,2.398,0],[x,1.661,1.149],0xffd58c,1);
    b.box(x,1.602,0,.089,.103,2.599,umber);
    b.box(x,1.983,0,.085,.746,.078,umber);
    windowBars(b,x+s*.032,1.173,.44,.747,.647,3,0xffdb90,true);
    if(s>0) windowBars(b,x+s*.032,1.195,-.611,.742,.493,4,0xf1b36a,true);
    for(const z of [-1.15,0,1.15]) b.box(x,.969,z,.103,1.418,.097,umber);
    for(const y of [.382,1.591]) b.box(0,y,s*1.151,5.477,.089,.083,umber);
    for(const u of [.919,1.932]) b.box(s*u,.975,-1.175,.095,1.328,.087,umber);
    windowBars(b,s*1.248,1.132,1.191,.925,.853,6,0xffd88c);
    windowBars(b,s*1.698,1.132,-1.191,1.463,.836,8,0xffcc83);
    windowBars(b,s*2.174,1.394,1.191,.785,.313,2,0xffda8e);
    for(const u of [.768,1.759]) b.box(s*u,1.039,1.195,.084,1.355,.096,umber);
    // Slatted sliding doors with a slim bronze pull.
    b.box(s*.364,.989,1.204,.707,1.163,.063,0x301f20);
    for(let j=0;j<7;j++) b.box(s*(.064+j*.103),.982,1.256,.056,1.117,.041,tint(cedar,.78+.21*rng()));
    b.box(s*.093,.959,1.294,.029,.161,.025,0xbe8655);
    for(const y of [.498,1.397]) b.box(s*.375,y,1.273,.716,.062,.034,umber);
    b.light(s*1.39,1.297,1.379,2.17,.78);
  }
  windowBars(b,0,1.03,-1.191,1.716,1.075,10,0xffcf83);
  for(let i=0;i<6;i++) b.box(0,.344,1.22+i*.094,5.562,.077,.091,tint(cedar,.85+rng()*.35));
  b.box(0,.251,1.676,5.56,.117,.109,umber);
  for(const x of [-2.624,-1.744,-.741,.741,1.744,2.624]) {
    b.box(x,.137,1.681,.103,.461,.103,umber);
    if(Math.abs(x)>2) {
      b.box(x,1.039,1.527,.077,1.382,.077,umber);
      b.beam([x,1.357,1.522],[x,1.622,1.155],.055,cedar);
    }
  }
  steps(b,1.36,1.831,.275,2);
  gable(b,false);
  for(const x of twin ? [-1.75,1.65] : [-1.75]) {
    b.box(x,2.294,-.61,.25,.456,.24,0x443d37);
    for(const y of [2.29,2.459,2.574]) b.box(x,y,-.61,.302,.052,.288,0x292628);
    b.box(x,2.601,-.61,.183,.008,.162,0x101214);
  }
}

// Four-sided lookout roof. The ends of adjacent rows meet the same hip.
function pavilion(b) {
  const rng=random(951);
  for(let k=0;k<4;k++) {
    const a=[1,0,-1,0][k], c=[0,1,0,-1][k];
    function point(x,t,h=0) {
      const span=.046+t*.935;
      const y=6.665-.522*t-.284*t*(1-t)+.082*(t*x)**2;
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
  b.box(0,6.657,0,.194,.083,.194,umber);
  b.cylinder([0,6.676,0],[0,6.791,0],.069,.041,8,gold);
}

export function tower(b) {
  const deck=4.966;
  const spread=y=>.712-y*.049;
  for(const s of sides) {
    for(const t of sides) {
      const leg = y => [s*spread(y),y,t*spread(y)];
      b.box(...leg(.052),.209,.15,.209,stone);
      b.beam(leg(.118),leg(deck+.03),.131,red,.131);
      b.beam(leg(.091),leg(.332),.141,soot,.141);
      for (const y of [.331,1.477,2.849,4.211,4.824])
        b.beam(leg(y-.035),leg(y+.041),.142,bronze,.143);
      const x=s*spread(deck), z=t*spread(deck);
      b.box(x,5.62,z,.071,1.274,.071,red);
      b.box(x,6.119,z,.117,.086,.117,lacquer);
      b.box(x,6.196,z,.18,.087,.18,cut);
    }
    for(const y of [.487,1.536,2.91,4.269,4.814]) {
      const r=spread(y);
      b.box(s*r,y,0,.082,.084,2*r,umber);
      b.box(0,y,s*r,2*r,.082,.084,cedar);
    }
    // Skip the diagonals on the ladder face so the rungs stay legible.
    const cross=[.49,1.53,2.906,4.27,4.82];
    for(let i=0;i<4;i++) {
      const y0=cross[i],y1=cross[i+1], r0=spread(y0), r1=spread(y1);
      const f=i%2 ? 1 : -1;
      b.beam([s*r0,y0,r0*f],[s*r1,y1,-r1*f],.067,cedar);
      if (s<0) b.beam([-r0*f,y0,s*r0],[r1*f,y1,s*r1],.061,umber);
    }
    for (const y of [5.179,5.448]) {
      b.box(s*.47,y,0,.039,.041,1.008,red);
      b.box(0,y,-.47,1.008,.041,.039,red);
      b.box(s*.367,y,.47,.264,.041,.039,red);
    }
    for(const z of [-.266,0,.266]) {
      b.box(s*.47,5.206,z,.032,.414,.029,lacquer);
      b.box(s*.47,5.174,z,.044,.248,.032,0xffcf81,1);
    }
    b.box(0,6.206,s*.485,1.502,.073,.108,cedar);
    b.box(s*.485,6.194,0,.108,.086,1.502,cedar);
    // Timber ladder rises with the taper of the posts.
    b.beam([s*.209,.053,.832],[s*.209,5.392,.562],.049,0xa88058,.053);
  }
  for(let j=0;j<20;j++) {
    const y=.176+j*.239;
    b.box(0,y,.832-y*.05,.462,.039,.061,0xb88758);
  }
  for(let i=-4;i<=4;i++)
    b.box(i*.123,deck,0,.119,.086,1.178,i%2?cut:cedar);
  // A pale fabric windbreak tied to the rail. Separate faces keep the
  // open upper gallery transparent against sky or trees.
  b.box(0,5.139,-.466,.874,.212,.026,0xfac988,1);
  for (const s of sides) {
    b.box(s*.466,5.139,0,.026,.212,.874,0xffdf9d,1);
    b.box(s*.357,5.139,.466,.194,.212,.026,0xffd58a,1);
  }
  lantern(b,-.649,5.895,.504,.114);
  b.light(-.528,5.68,.404,2.215,1.12);
  pavilion(b);
}

export function torii(b) {
  for (const s of sides) {
    const p = y=>[s*(1.244-.037*y),y,0];
    b.cylinder(p(.023),p(2.624),.124,.093,12,red);
    b.cylinder(p(-.042),p(.114),.19,.163,8,stone);
    b.cylinder(p(.093),p(.387),.135,.134,12,soot);
    for (const y of [.397,2.106,2.386])
      b.cylinder(p(y-.026),p(y+.026),.131,.131,12,bronze);
    b.cylinder(p(2.413),p(2.536),.14,.168,12,lacquer);
    b.cylinder(p(2.528),p(2.574),.173,.173,12,soot);
    b.box(s*.961,2.173,0,.164,.052,.218,0x7b251c);
    // Brass through-bolts are visible from both approaches.
    for(const f of sides)
      b.cylinder([s*1.165,2.076,.091*f],[s*1.165,2.076,.116*f],.032,.032,8,gold);
  }
  b.box(0,2.061,0,3.029,.162,.137,red);
  for(const x of [-1.509,1.509]) b.box(x,2.061,0,.052,.174,.147,soot);
  b.box(0,2.333,0,.115,.397,.095,lacquer);
  for(const s of sides) {
    b.box(0,2.316,s*.092,.264,.37,.056,bronze);
    b.box(0,2.316,s*.124,.211,.337,.019,soot);
    b.box(0,2.346,s*.14,.076,.076,.01,gold,0,0,Math.PI/4);
    for(const y of [2.235,2.191]) b.box(0,y,s*.14,.051,.011,.012,gold);
  }
  const crown = (x,h)=>[x,2.552+.186*(x/1.894)**4+h,0];
  for(let i=-8;i<8;i++) {
    const l=.237*i, r=l+.237;
    b.beam(crown(l,-.005),crown(r,.0),.121,red,.245);
    b.beam(crown(l,.101),crown(r,.101),.131,soot,.321);
    b.beam(crown(l,.173),crown(r,.173),.025,0x4b3330,.309);
  }
}
