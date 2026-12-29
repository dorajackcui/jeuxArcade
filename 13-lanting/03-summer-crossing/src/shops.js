// Three deep shop lots share a builder's vocabulary, but retain their
// different rooflines, cladding, shutters and shop fronts. All coordinates
// inside a lot are relative to the centre of its street-facing wall.
import {random,tint} from './geometry.js';
import {smoke} from './life.js';

const sides=[-1,1], pi=Math.PI;
const cedar=0x754732, cypress=0x996647, dark=0x3a2521, cut=0xb47849;
const soot=0x26232a, paper=0xe4cfa9, gold=0xffcb79, stone=0x958570;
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

// The curved tiled slope is also used for the shallow storefront eaves.
// Its corners lift independently of the concavity of the roof pitch.
function slope(b,rng,w,d,h,rise,lift,tiles,rows){
  const p=(u,v,y=0)=>{
    const x=u*2-1;
    return [x*(w-.085*(1-v)),h+y-rise*v-lift*2.45*v*(1-v)+lift*v*v*x**6,d*v];
  };
  const cols=Math.round(w*12);
  for(let i=0;i<rows;i++){
    const t=i/rows,f=(i+1)/rows;
    course(b,(u,y)=>p(u,t,y),(u,y)=>p(u,f,y),cols,tiles,rng,.034);
    for(let j=0;j<12;j++){
      const a=j/12,c=(j+1)/12;
      b.quad(p(a,t,-.068),p(c,t,-.068),p(c,f,-.068),p(a,f,-.068),dark);
    }
    for(const x of [0,1]){
      b.beam(p(x,t,-.033),p(x,f,-.033),.12,soot);
      b.beam(p(x,t,.022),p(x,f,.022),.045,0x90816a);
    }
  }
  for(let j=0;j<16;j++){
    const a=j/16,c=(j+1)/16;
    b.beam(p(a,1,-.048),p(c,1,-.048),.108,dark);
    b.beam(p(a,1,.002),p(c,1,.002),.035,0xb2946a);
  }
  for(let j=1;j<cols;j+=2){
    const t=j/cols;
    b.beam(p(t,.64,-.094),p(t,1.016,-.094),.072,cedar,.083);
    b.box(...p(t,1.018,-.095),.068,.053,.037,cut);
  }
}
function roof(b,rng,w,h,rise,lift,tiles,eaveDepth){
  // Only the main roof projects farther. Keep the wall line, ridge,
  // lower awnings, lantern attachments and pitch height unchanged.
  const depth=1.9+.54*eaveDepth;
  const span=w/2+.33;
  for(const s of sides){
    b.at(0,0,-1.9,s===1?0:pi,1,()=>slope(b,rng,span,depth,h,rise,lift,tiles,8));
    b.box(s*(span-.115),h+.099,-1.9,.093,.205,.21,tiles);
    b.cylinder([s*(span-.18),h+.133,-1.9],[s*(span-.04),h+.133,-1.9],.074,.069,8,tiles);
  }
  b.box(0,h+.03,-1.9,span*2-.12,.13,.24,soot);
  b.box(0,h+.095,-1.9,span*2-.16,.036,.268,0xa99573);
  b.box(0,h+.13,-1.9,span*2-.14,.059,.21,tint(tiles,1.18));
}
function screen(b,x,y,w,h,n,light,z=.079){
  b.box(x,y,z,w,h,.05,light||0x2f302d,0,0,0,light?1:0);
  for(let i=0;i<=n;i++)
    b.box(x+w*(i/n-.5),y,z+.047,i%4?.027:.059,h+.025,.058,dark);
  for(const k of [-.5,.272,.5])b.box(x,y+h*k,z+.054,w+.079,k===.272?.028:.055,.07,cedar);
  b.box(x,y-h*.5-.035,z+.082,w+.16,.061,.153,cypress);
}
function boards(b,rng,x,y,z,w,h,c,step=.165){
  const n=Math.ceil(w/step);
  b.box(x,y,z-.05,w,h,.08,dark);
  for(let i=0;i<n;i++)b.box(x+w*((i+.5)/n-.5),y,z,w/n-.01,h,.046,tint(c,.76+.32*rng()));
}
function shutters(b,rng,x,y,w,h,z=.14){
  boards(b,rng,x,y,z,w,h,cypress,.109);
  for(const v of [-.47,0,.47])b.box(x,y+h*v,z+.029,w,.04,.048,cedar);
  for(const s of sides)b.box(x+s*w/2,y,z+.031,.048,h,.051,dark);
}
function rail(b,x,y,z,w,h,n){
  for(const s of sides)b.box(x+s*w/2,y+.5*h,z-.155,.066,h,.379,cedar);
  for(let i=0;i<=n;i++)b.box(x+w*(i/n-.5),y+.5*h,z,i%4?.032:.065,h,.068,cedar);
  for(const v of [0,h])b.box(x,y+v,z,w+.13,.068,.107,v?cypress:dark);
}
function landing(b,w,y){
  b.box(0,y-.065,.265,w,.133,.55,dark);
  for(let i=0;i<4;i++)b.box(0,y+.009,.088+i*.132,w+.035,.038,.126,i%2?cedar:cypress);
  for(const s of sides)b.beam([s*(w/2-.116),y-.41,.055],[s*(w/2-.116),y-.085,.462],.095,cedar);
}
function entry(b,rng,x,w){
  b.box(x,1.04,.065,w+.16,1.94,.133,dark);
  for(const s of sides){
    const u=x+s*w*.25;
    boards(b,rng,u,.503,.149,w*.48,.637,cedar,.11);
    screen(b,u,1.359,w*.47,1.012,5,s<0?0x80502b:0x492e1f,.155);
    b.box(x+s*w*.057,.917,.251,.036,.215,.058,cut);
  }
  b.box(x,.07,.408,w+.42,.143,.72,stone);
  b.box(x,.144,.385,w+.43,.03,.71,0xb89f7c);
}
// Local axes of all side and rear openings are kept outward-facing.
function shell(b,rng,index,w,h,rise,lift,tiles,eaveDepth){
  const r=w/2,H=h-rise+.039;
  const finish=[0xccad80,0x8e633e,0xe8d4ae][index];
  b.box(0,.042,-1.9,w+.093,.282,3.866,stone);
  b.box(0,H/2+.088,-1.9,w,H-.163,3.8,finish);
  b.box(0,1.109,-1.9,w+.025,1.966,3.836,cedar);
  b.box(0,.411,-1.9,w+.037,.47,3.85,dark);
  for(const y of [.2,.638,1.98,2.172,H-.175,H-.02]){
    b.box(0,y,-1.9,w+.132,.105,3.924,dark);
  }
  for(const s of sides){
    for(const z of [0,-3.8]){
      b.box(s*r,H/2,z,.157,H,.158,dark);
      b.box(s*r,.234,z,.182,.25,.178,stone);
      b.box(s*r,H-.222,z,.312,.089,.29,cedar);
      b.box(s*r,H-.114,z,.408,.119,.368,dark);
    }
    b.at(s*r,0,-1.9,s*pi/2,1,()=>{
      const gableHeight=rise-.075;
      b.tri([-1.9,H-.033,0],[0,H+gableHeight,0],[1.9,H-.033,0],index===1?0xab7b51:paper);
      for(const v of sides){
        b.beam([0,h-.12,.022],[1.963*v,H-.045,.022],.098,dark);
        b.box(v*.901,H+gableHeight*.171,.018,.093,gableHeight*.41,.101,cedar);
        b.box(v*.865,H/2,.023,.115,H,.112,dark);
      }
      b.box(0,H*.5+gableHeight*.5,.031,.113,H+gableHeight,.128,dark);
      b.box(0,H+.31,.056,2.48,.088,.097,cedar);
      for(const v of [-1.382,1.384]){
        if(v>0 || index===2)screen(b,v,H-.91,.64,.95,6,(index+v>0)?0xd6974b:0);
        else shutters(b,rng,v,3,.655,1);
      }
      screen(b,-.432,1.284,.634,.56,6,0);
      boards(b,rng,.454,1.149,.068,.731,1.528,cedar);
      for(let j=0;j<4;j++)b.box(-1.273,.234+j*.14,.134,.812,.119,.158,tint(cypress,.74+.141*j));
      b.box(-1.27,.78,.115,1.148,.043,.327,soot);
    });
  }
  b.at(0,0,-3.8,pi,1,()=>{
    for(const s of sides){
      b.box(s*w*.196,H/2,.027,.115,H,.124,dark);
      screen(b,s*w*.342,H-1,w*.219,.952,7,s>0?0xd59f62:0);
      shutters(b,rng,s*w*.347,1.273,w*.21,1.068);
    }
    entry(b,rng,0,1.064);
    b.light(0,1.62,.38,1.95,.72);
    screen(b,0,H-.975,w*.286,.81,9,0xb5753b);
    b.at(0,0,0,0,1,()=>slope(b,rng,w*.51,.562,2.282,.276,.029,tiles,2));
    b.box(.612,1.679,.285,.145,.228,.157,gold,0,0,0,2);
    b.box(.612,1.819,.285,.198,.059,.212,dark);
    b.beam([.612,1.82,.285],[.612,2.127,.285],.029,dark);
  });
  roof(b,rng,w,h,rise,lift,tiles,eaveDepth);
}
function lantern(b,x,y,z,r,red){
  const p=k=>[x,y+r*k,z],ink=red?0xf36b38:0xffdc91;
  for(const s of sides){
    b.cylinder(p(s*.66),p(s*1.21),r,r*.73,10,ink,2);
    b.cylinder(p(s*1.19),p(s*1.47),r*.75,r*.68,8,soot);
    b.cylinder(p(s*.78),p(s*.842),r,r*.985,10,red?0xb53522:0xaf7747);
  }
  b.cylinder(p(-.67),p(.67),r,r,10,ink,2);
  b.beam(p(1.4),[x,2.108,z],.026,dark);
  if(red)b.cylinder([x,y,z+r*.93],[x,y,z+r*1.012],r*.51,r*.51,8,gold,1);
  b.light(x,y,z+.095,r*15.6,red?.95:.75);
}
// A small enamel blade sign with a hand-built tea character and cup.
// The same markings are on both faces, readable from the back lane.
function teaSign(b){
  b.at(2.824,2.68,.423,0,1,()=>{
    for(const s of sides){
      b.box(-.357,s*.83,-.085,.818,.065,.072,dark);
      b.box(-.55,s*.83,-.225,.088,.098,.425,soot);
    }
    b.box(0,0,0,.495,2.02,.152,0x301c21);
    for(const y of sides){
      b.at(0,0,0,y===1?0:pi,1,()=>{
        b.box(0,0,.079,.448,1.964,.026,0xc34234,0,0,0,1);
        const milk=0xffdc9e;
        const stroke=(x,y,a,d,r=.021)=>b.beam([x,y,.111],[a,d,.111],r,milk,.02,1);
        for(const s of sides){
          stroke(.207*s,-.937,.207*s,.937);
          stroke(-.213,s*.938,.213,s*.938);
          stroke(.067*s,.284,.067*s,.173,.031);
          stroke(0,.177,.155*s,.067,.031);
          stroke(.059*s,-.008,.129*s,-.087,.034);
          stroke(s*.103,-.46,s*.079,-.524,.037);
          stroke(s*.1,-.278,s*.088,-.367,.026);
        }
        stroke(-.144,.233,.144,.233,.031);
        stroke(-.12,.033,.12,.033,.033);
        stroke(0,.113,0,-.122,.033);
        stroke(-.118,-.454,.118,-.454,.032);
        stroke(-.092,-.529,.092,-.529,.033);
        stroke(-.138,-.591,.138,-.591,.023);
        stroke(-.009,-.263,.009,-.359,.021);
        for(const r of [.105,.063])
          b.cylinder([0,.622,.101],[0,.622,r>.1?.115:.127],r,r,8,r>.1?milk:0xc34234,1);
      });
    }
    b.light(-.26,0,.14,1.364,.95);
  });
}
function teaHouse(b,rng,eaveDepth){
  shell(b,rng,0,4.55,5.41,1.295,.087,0x25262a,eaveDepth);
  for(const s of sides){
    b.box(s*.763,1.114,.07,.105,2.084,.119,dark);
    boards(b,rng,s*1.518,.406,.091,1.355,.415,cypress);
    screen(b,s*1.517,1.294,1.257,1.123,10,s>0?0xffda90:0xe9ae62,.105);
    screen(b,s*.765,3.147,1.361,1.371,9,s>0?0xe2b777:0x4a3933);
    shutters(b,rng,s*1.545,3.134,.748,1.43);
    b.box(s*1.994,3.113,.05,.065,1.789,.079,dark);
  }
  b.box(0,3.16,.103,.094,1.716,.122,dark);
  landing(b,3.81,2.37);
  rail(b,0,2.45,.467,3.647,.423,24);
  entry(b,rng,0,1.255);
  slope(b,rng,2.526,.823,2.404,.327,.041,0x242224,3);
  for(let i=-2;i<=2;i++)lantern(b,i*.982,1.72,.604,.119,false);
  // A narrow service wing, with its own roof, vents and little menu case.
  b.at(-3.071,0,-.246,0,1,()=>{
    b.box(0,1.37,-1.574,1.583,2.809,3.129,cedar);
    b.box(0,1.276,-1.567,1.618,2.534,3.153,dark);
    for(const k of [-.67,.67])b.box(k,1.252,.034,.11,2.511,.117,cedar);
    b.at(-.795,0,-1.589,-pi/2,1,()=>{
      boards(b,rng,0,1.204,.048,3.14,2.413,cedar);
      screen(b,0,1.444,1.538,.602,12,0xc58f52,.116);
      b.box(0,2.54,.071,3.17,.29,.104,paper);
    });
    for(const z of [-3.131,0]){
      b.tri([-.79,2.767,z],[.79,3.262,z],[.79,2.768,z],cypress);
      b.beam([-.95,2.72,z],[.815,3.248,z],.094,dark);
    }
    b.at(.799,0,-1.58,-pi/2,1,()=>slope(b,rng,1.923,1.889,3.364,.625,.036,0x493834,6));
    b.box(0,1.19,.068,.983,1.266,.12,cypress);
    b.box(0,1.19,.128,.844,1.134,.036,0xf8bf76,0,0,0,1);
    b.box(0,1.767,.204,1.122,.082,.332,dark);
    for(let i=0;i<6;i++){
      const y=.791+i*.132;
      b.box(.279,y,.156,.135,.039,.03,cedar);
      b.box(-.097,y,.156,.288+.208*rng(),.038,.03,dark);
    }
    b.box(-.067,2.395,.124,.896,.559,.36,0xc0b492);
    b.cylinder([0,2.395,.303],[0,2.395,.326],.221,.221,12,0x493f35);
    for(let j=-2;j<=2;j++)b.box(0,2.395+j*.069,.338,.399,.021,.02,0xbcb18f);
    b.light(0,1.488,.22,1.76,.68);
  });
  teaSign(b);
}
function storehouse(b,rng,eaveDepth){
  shell(b,rng,1,3.12,5.83,1.12,.054,0x433b38,eaveDepth);
  boards(b,rng,0,3.418,.051,3.032,2.257,0x87563f,.143);
  for(const y of [2.32,2.65,3.914,4.485])b.box(0,y,.099,3.143,.076,.103,dark);
  for(const u of [-1.187,.782,1.395])b.box(u,3.417,.131,.086,2.198,.101,cedar);
  screen(b,-.236,3.434,1.361,.877,10,0xd5964e,.126);
  shutters(b,rng,-.738,3.429,.653,.957,.224);
  rail(b,-.292,2.743,.398,1.878,.545,14);
  b.box(-.292,2.714,.223,2.01,.105,.452,cedar);
  b.box(.958,3.824,.165,.449,.498,.082,0x53332a);
  for(let i=0;i<4;i++)b.box(.958,3.672+.091*i,.228,.332,.038,.108,cut);
  b.box(-.54,1.038,.19,1.909,2.041,.334,0xa9a188);
  screen(b,-.531,1.366,1.713,.917,4,0x675537,.393);
  boards(b,rng,-.541,.516,.364,1.887,.681,0xb2a997,.151);
  entry(b,rng,.943,.884);
  b.box(.434,1.117,.128,.113,2.154,.199,dark);
  slope(b,rng,1.66,.599,2.367,.243,.021,0x4b493d,2);
  b.box(1.31,1.736,.313,.12,.238,.124,gold,0,0,0,2);
  b.beam([1.31,1.835,.313],[1.31,2.237,.313],.048,dark);
  b.light(1.28,1.673,.361,1.825,.81);
  for(const y of [.293,1.647,2.553,4.147])b.box(-1.617,y,.097,.196,.064,.159,dark);
  b.cylinder([-1.662,.134,.105],[-1.662,4.743,.105],.052,.052,7,0x886245);
}
function noren(b){
  b.box(0,1.795,.465,3.88,.053,.054,cut);
  for(let i=-4;i<=4;i++){
    const x=i*.399,h=.49-.033*Math.cos(i*2.1);
    const c=i%2?0xc7bc99:0xe0d4b5;
    const cloth=(u,y,z,w,d,col)=>b.box(x+u,y,.48+z,w,d,.021,col,0,0,0,8);
    cloth(0,1.796-.5*h,0,.387,h,c);
    cloth(0,1.812-h,.016,.389,.041,0xad3b26);
    if(i%3===0){
      b.cylinder([x,1.56,.484],[x,1.56,.509],.117,.117,8,0x973127,8);
      b.cylinder([x,1.56,.51],[x,1.56,.516],.067,.067,8,c,8);
    }
  }
}
function noodleShop(b,rng,eaveDepth){
  shell(b,rng,2,4.72,5.215,1.267,.19,0x312c31,eaveDepth);
  for(const s of sides){
    b.box(1.543*s,2.972,.055,.079,1.63,.132,dark);
    screen(b,.787*s,3.03,1.357,1.296,8,s>0?0xffcf87:0xc18553);
    shutters(b,rng,1.23*s,3.013,.502,1.369,.193);
    b.box(1.976*s,1.077,.036,.438,1.707,.107,cedar);
    screen(b,1.265*s,1.11,.918,1.433,7,0xf9be72);
    b.box(2.224*s,1.139,.563,.13,2.178,.136,dark);
    b.box(2.224*s,.169,.563,.19,.322,.172,stone);
    b.beam([2.224*s,1.589,.555],[1.771*s,2.005,.555],.067,cedar);
  }
  b.box(0,3.03,.129,.09,1.562,.079,dark);
  landing(b,3.392,2.327);
  rail(b,0,2.379,.473,3.227,.523,16);
  slope(b,rng,2.651,.822,2.416,.349,.071,0x2c2526,3);
  entry(b,rng,0,1.423);
  noren(b);
  for(const s of sides)lantern(b,s*2,1.656,.682,.161,true);
  b.box(-1.41,.413,.47,1.198,.088,.373,cypress);
  for(const s of sides)b.box(-1.41+s*.44,.186,.474,.126,.388,.307,dark);
  b.box(1.409,.574,.571,.64,1.144,.084,cypress,-.193);
  b.box(1.409,.574,.614,.569,1.02,.062,0x252a27,-.193);
  for(let i=0;i<6;i++)b.box(1.409,.286+i*.117,.727-i*.023,.37-.064*(i%3),.035,.042,paper,-.193);
}

const vents=[[-5.884,3.674,-7.29,1],[8.518,4.834,-7.971,.81]];
export function shops(b,eaveDepth=1){
  const rng=random(1358);
  b.at(-3.22,0,-5,0,1,()=>teaHouse(b,rng,eaveDepth));
  b.at(1.85,0,-5,0,1,()=>storehouse(b,rng,eaveDepth));
  b.at(6.94,0,-5,0,1,()=>noodleShop(b,rng,eaveDepth));
  for(const [x,y,z] of vents){
    b.cylinder([x,y-1.139,z],[x,y,z],.145,.123,8,0x4d3e34);
    for(const t of [-.268,-.06])b.cylinder([x,y+t,z],[x,y+t+.054,z],.167,.17,8,0x262024);
  }
}

export function shopSmoke(b,t,wind){
  vents.forEach(([x,y,z,s],i)=>b.at(x,y,z,0,s,()=>smoke(b,t,1+i*3,wind)));
}
