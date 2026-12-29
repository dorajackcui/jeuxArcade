import {tau, tint, random} from './geometry.js';

const {cos,sin,atan2,PI} = Math;
const iron=0x293941, seam=0x18262d, blue=0x286164, sea=0x3e8080;
const ox=0x7a3827, red=0xbb4d32, vermilion=0xcd5a36, leather=0x985036;
const bronze=0x976333, copper=0xca7d43, brass=0xe2a954, gilt=0xffda84;
const ivory=0xffebbc, light=0xffbf65;
const oval=(a,y,x,z)=>[x*cos(a),y,z*sin(a)];

// The shell follows a series of elliptical stations. The lower plates tuck
// under the belly, leaving room for the four vertical suspension housings.
const profile=[
  [4.10,2.45,1.35],[4.24,3.5,2.10],[4.50,4.47,2.79],
  [5.08,5.38,3.36],[5.62,5.93,3.73],[6.26,6.14,3.84],
  [6.75,6.12,3.80],[7.29,5.90,3.69],[7.96,5.56,3.50]
];
function shell(b){
  const rng=random(176);
  const n=32, step=tau/n;
  for(let row=1;row<profile.length;row++){
    const [y,x,z]=profile[row-1], [Y,X,Z]=profile[row];
    const color=[iron,iron,blue,red,vermilion,blue,blue,sea,iron][row];
    for(let i=0;i<n;i++){
      const a=step*i;
      const p=(f,s,d=0)=>oval(a+step*f,y+(Y-y)*s,x+(X-x)*s+d,z+(Z-z)*s+d);
      b.quad(p(0,0),p(1,0),p(1,1),p(0,1),seam);
      const offset=.029+.023*(i%2);
      const lo=p(.008,.02,offset), hi=p(.99,.02,offset);
      b.quad(lo,hi,p(.99,.98,offset),p(.008,.98,offset),tint(color,.89+.20*rng()));
      b.quad(p(.008,0),lo,hi,p(.99,0),tint(color,.68));
      if(row>2 && row<8){
        const c=row===4||row===6?brass:bronze;
        for(const f of [.088,.91]){
          const tip=p(f,.81,offset+.022);
          b.cylinder(p(f,.81,offset-.025),tip,.044,.032,5,c);
        }
      }
      if(row===1)b.tri([0,y,0],p(0,0),p(1,0),iron);
    }
  }
  // Forged ribs follow the changing slope of the ironwork.
  for(let j=0;j<n;j+=2){
    const a=step*j;
    for(let i=1;i<profile.length;i++){
      const at=k=>{const [y,x,z]=profile[k];return oval(a,y,x+.065,z+.065)};
      b.beam(at(i-1),at(i),i<=4?.115:.078,j%4===0?bronze:iron);
    }
  }
}

// Repeated courses of beading and the broad, overhanging deck lip.
function band(b, rings, n=48){
  for(let k=1;k<rings.length;k++){
    const [y,x,z]=rings[k-1], [Y,X,Z,color]=rings[k];
    for(let i=0;i<n;i++){
      const a=i*tau/n,d=(i+1)*tau/n;
      b.quad(oval(a,y,x,z),oval(d,y,x,z),oval(d,Y,X,Z),oval(a,Y,X,Z),color);
    }
  }
}

function deck(b){
  band(b,[
    [7.34,5.78,3.60],[7.61,6.36,4.09,iron],[7.68,6.44,4.16,brass],
    [7.82,6.44,4.16,ox],[7.86,6.48,4.20,brass],[7.93,6.48,4.20,bronze],
    [7.93,5.75,3.71,leather],[8.05,5.68,3.62,iron]
  ]);
  for(let i=0;i<48;i++){
    const a=i*tau/48,d=(i+1)*tau/48;
    b.tri([0,8.05,0],oval(a,8.05,5.68,3.62),oval(d,8.05,5.68,3.62),0x956240);
    const rise=i%3===0?.54:.42;
    const at=(h,r=a)=>oval(r,7.93+h,6.39,4.11);
    b.beam(at(0),at(rise),.052,bronze);
    if(i%3===0)b.box(...at(.52),.084,.093,.084,gilt);
    for(const h of [.19,.42])b.beam(at(h),at(h,d),h===.42?.055:.031,h===.42?brass:iron);
    b.beam(oval(a,7.94,5.75,3.71),at(.01),.024,ox);
    if(i%2===0)b.beam(oval(a,7.19,5.92,3.70),oval(a,7.65,6.37,4.12),.089,bronze);
  }
  // Lamps on the stanchions.
  for(let i=0;i<8;i++){
    const a=i*tau/8;
    const [x,,z]=oval(a,0,6.39,4.11);
    b.box(x,8.45,z,.17,.072,.17,iron);
    b.box(x,8.59,z,.126,.218,.126,light,0,0,0,1);
    b.cylinder([x,8.7,z],[x,8.81,z],.16,.047,6,bronze);
  }
}

function pipe(b,points,r,c,collars=true){
  for(let i=1;i<points.length;i++){
    const a=points[i-1],d=points[i];
    b.cylinder(a,d,r,r,8,c);
    if(collars){
      const tip=a.map((p,k)=>p+(d[k]-p)*.14);
      b.cylinder(a,tip,r*1.23,r*1.23,8,brass);
    }
  }
}

function port(b){
  // Local +Z faces outboard.
  const disc=(r,z,d,c,fx=0)=>b.cylinder([0,0,z],[0,0,z+d],r,r,12,c,fx);
  disc(.277,-.16,.21,iron);
  disc(.245,.046,.067,brass);
  disc(.201,.112,.028,ox);
  disc(.164,.139,.009,light,1);
  b.box(0,0,.16,.024,.328,.026,bronze);
  b.box(0,0,.16,.324,.024,.026,bronze);
}

// Lacquered mail seal and a dimensional envelope with folded corners.
function postmark(b){
  const disc=(r,z,h,c)=>b.cylinder([0,0,z],[0,0,z+h],r,r,24,c);
  disc(.84,-.26,.28,seam);disc(.79,.018,.12,brass);
  disc(.714,.137,.044,ox);disc(.673,.18,.026,red);
  for(let i=0;i<16;i++){
    const a=i*tau/16;
    b.box(.745*cos(a),.745*sin(a),.143,.045,.045,.032,gilt,0,0,a);
  }
  b.box(0,0,.21,1.01,.642,.075,ox);
  b.box(0,0,.25,.958,.58,.016,ivory);
  for(const s of [-1,1]){
    b.beam([s*.46,-.276,.278],[s*.095,.04,.278],.029,bronze);
    b.beam([s*.466,.269,.29],[0,-.063,.29],.044,ox);
  }
  b.cylinder([0,-.052,.294],[0,-.052,.332],.092,.088,8,vermilion);
}

function machinery(b,s){
  const point=(x,y,z)=>[x,y,s*z];
  const disk=(x,y,z,h,r,col,n=20)=>b.cylinder(point(x,y,z),point(x,y,z+h),r,r,n,col);
  // The drive axle remains exposed between the iron boss and the wheel.
  const x=-.75, y=6;
  disk(x,y,3.17,.72,1.43,iron,32);
  disk(x,y,3.88,.10,1.37,bronze,32);
  disk(x,y,3.97,.105,1.30,ox,32);
  disk(x,y,4.07,.1,1.08,seam,24);
  disk(x,y,4.16,.05,.68,blue);
  disk(x,y,4.18,.28,.292,brass);
  for(let i=0;i<18;i++){
    const a=tau*i/18;
    disk(x+1.2*cos(a),y+1.2*sin(a),4.07,.067,.063,brass,6);
  }
  for(const dir of [-1,1]){
    const u=3.45*dir, w=s*2.05;
    b.cylinder([u,4.92,w],[u,5.78,w],.75,.93,16,iron);
    b.cylinder([u,4.86,w],[u,5.01,w],.79,.79,16,brass);
    b.cylinder([u,4.70,w],[u,4.9,w],.644,.68,16,ox);
    b.box(u,5.55,w,.94,1.25,1.17,blue);
    b.beam([u,5.56,w],point(u,5.83,3.14),.48,iron);
    disk(u,5.65,2.83,.39,.5,iron);
    disk(u,5.65,3.19,.102,.43,brass);
    disk(u,5.65,3.28,.091,.346,ox);
    disk(u,5.65,3.363,.06,.253,copper,8);
    disk(u,5.65,3.41,.062,.115,iron,6);
    // Paired low-pressure pipes turn down into each suspension socket.
    for(let j=0;j<2;j++){
      const h=.17*j;
      pipe(b,[point(x+dir*.8,5.5+h,3.72),point(x+dir*1.57,5.08+h,3.54),
        point(dir*2.61,5.08+h,3.31),point(u,5.14+h,2.98),point(u,4.9+h,2.55)],
        .063,j?brass:copper);
    }
  }
  // A steam chest and louvres balance the enamel seal opposite the wheel.
  const a=s*2.24;
  b.at(5.99*cos(a),6.11,3.78*sin(a),atan2(cos(a)/6,sin(a)/3.8),1,()=>{
    b.box(0,0,.066,1.55,1.18,.29,iron);
    b.box(0,0,.21,1.46,1.07,.09,bronze);
    b.box(0,0,.264,1.35,.95,.042,seam);
    for(let i=-2;i<=2;i++)b.box(0,i*.18,.352,1.22,.072,.16,sea,.33);
    for(const k of [-1,1])b.box(.54*k,0,.407,.046,.95,.046,brass);
  });
  for(let j=0;j<3;j++){
    const k=.19*j;
    pipe(b,[point(-4.83,5.38+k,2.12),point(-4.72,5.55+k,2.67),
      point(-4.35,5.99+k,2.92),point(-4.34,6.83,2.97+k),point(-4.21,7.25,2.84+k)],
      .075,j===1?brass:copper);
  }
  b.at(2.17,6.1,s*3.61,atan2(.24,s),1,()=>postmark(b));
}

// Three swept brass vanes curl back from the prow like a winged post horn.
function prow(b){
  for(const s of [-1,1]){
    const side=(a,h,extra=0)=>oval(a*s,h,6.26+extra,3.96+extra);
    for(let j=0;j<3;j++){
      const len=.96-j*.146;
      const p=(u,k)=>side(.12+u*len,6.54-j*.29+.66*u*u+.10*sin(3*u)+k*(.10+.041*sin(PI*u))*(1-u**5),.03*j);
      for(let i=0;i<10;i++){
        const lo=i/10,hi=(i+1)/10;
        b.quad(p(lo,-1),p(lo,1),p(hi,1),p(hi,-1),j===1?copper:brass);
        b.beam(p(lo,1),p(hi,1),.043,gilt);
        b.beam(p(lo,-1),p(hi,-1),.059,bronze);
      }
    }
    const curl=[];
    for(let i=0;i<=16;i++){
      const phase=tau*i/16,r=.42-.017*i;
      curl.push(side(.38+.11*cos(phase)*(r/.42),5.71+r*sin(phase),.055));
    }
    pipe(b,curl,.051,brass,false);
    b.beam(side(.49,5.71,.055),side(.68,6.28,.12),.094,bronze);
  }
  b.at(6.17,6.27,0,Math.PI/2,.92,()=>postmark(b));
  for(const s of [-1,1]){
    b.at(5.72,5.71,s*1.42,atan2(.83,.52*s),1,()=>port(b));
  }
}

export function hull(b){
  shell(b);
  for(const [y,x,z,c] of [[4.53,4.58,2.89,bronze],[5.4,5.94,3.75,brass],
    [6.67,6.25,3.94,brass],[7.42,6.11,3.89,copper]]){
    band(b,[[y-.096,x-.17,z-.17],[y-.043,x,z,bronze],[y+.039,x,z,c],[y+.075,x-.17,z-.17,gilt]]);
  }
  deck(b);
  for(let i=0;i<24;i++){
    const a=(i+.5)*tau/24;
    const x=6.05*cos(a),z=3.77*sin(a);
    if((x>-.05&&x<3.6)||x<-2.56||x>5.81)
      b.at(x,7.064,z,atan2(cos(a)/6.05,sin(a)/3.77),1,()=>port(b));
  }
  for(const side of [-1,1])machinery(b,side);
  prow(b);
  for(let j=-2;j<=2;j++){
    const x=-6.12+.125*j*j;
    pipe(b,[[x+.17,5.29,.83*j],[x-.06,5.6,.83*j],[x-.16,6.29,.83*j],[x+.12,6.65,.83*j]],.114,j%2?copper:bronze);
  }
}
