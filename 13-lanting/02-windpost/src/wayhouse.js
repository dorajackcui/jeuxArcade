// The waterfront cottage from 01-niwa, retained at its original scale.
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
