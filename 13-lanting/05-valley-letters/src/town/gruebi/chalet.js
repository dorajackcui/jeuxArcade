// Bernese Oberland timber houses. Local +Z is the entrance gable, and the
// ridge runs through the centre along Z. One unit represents 3.5 metres.
import {random,tint} from '../../core/geometry.js';

const pair=[-1,1], limit=(x,a,b)=>Math.max(a,Math.min(b,x));
const dark=0x38261f, timber=0x603d2c, endgrain=0x9f6945, stone=0x8e8170;
const ivory=0xf2dfb9, iron=0x3e3836;
// Logs, shutters, plaster, roof. The third type is a white hillside inn,
// the fourth a hay store with vertical cladding and a vented loft.
export const types=[
  [0x89563a,0x649472,0xd2bd98,0x383332],
  [0x93603d,0x9a3830,0xe2cdaa,0x503935],
  [0x815136,0x2e6154,0xe9dac0,0x303238],
  [0x6c4b37,0x563929,0xa79b86,0x55483d],
  [0x826552,0x647e78,0xcebea7,0x3e3936]
];

// Flush inlays use the local XY plane. Front, back and side walls are each
// built in their own frame, including their own reveals, sills and shutters.
export function inlay(b,x,y,z,w,h,c,fx=0){
  const r=w/2,t=h/2;
  b.quad([x-r,y-t,z],[x+r,y-t,z],[x+r,y+t,z],[x-r,y+t,z],c,fx);
}
function diamond(b,x,y,z,r,c){
  b.quad([x-r,y,z],[x,y-r*1.52,z],[x+r,y,z],[x,y+r*1.52,z],c);
}
function windowBay(b,rng,x,y,w,h,shutter,front,lit){
  const border=Math.min(w*.085,h*.071);
  const glow=lit?rng()<.42?0xffd99b:0xffb465:rng()<.46?0x374343:0x4f4031;
  b.box(x,y,.018,w+border*2.4,h+border*2.5,.046,dark);
  inlay(b,x,y,.043,w+border,h+border,ivory);
  inlay(b,x,y,.045,w,h,glow,lit?1:0);
  inlay(b,x,y,.047,border*.61,h,ivory);
  inlay(b,x,y+h*.104,.048,w,border*.42,ivory);
  if(front)b.box(x,y-h*.5-border,.048,w+border*3,.027,.075,endgrain);
  if(!shutter)return;
  for(const s of pair){
    const u=x+s*(w*.69+border*1.39);
    const width=w*.347;
    inlay(b,u,y,.016,width,h+border*2,shutter);
    for(const k of pair)inlay(b,u,y+k*h*.39,.018,width,.018,tint(shutter,.68));
    if(front){
      for(let j=-2;j<=2;j++)inlay(b,u,y+j*h*.119,.019,width*.86,.011,tint(shutter,1.27));
      diamond(b,u,y+h*.266,.021,.011,ivory);
    }
  }
}
function doorway(b,x,w,f,wood){
  const H=f*.804;
  b.box(x,H*.5,.022,w+f*.124,H,.065,dark);
  inlay(b,x,H*.47,.056,w,H*.93,wood);
  inlay(b,x,H*.673,.058,w*.744,H*.353,0xc99156,1);
  for(const s of pair){
    inlay(b,x+s*w*.14,H*.673,.059,.015,H*.36,timber);
    inlay(b,x+s*w*.227,H*.242,.06,w*.374,H*.368,tint(wood,.77));
  }
  b.box(x+w*.336,H*.45,.087,.044,.026,.038,0xd8a755);
  b.box(x,.012,.094,w+.162,.084,.2,stone);
  b.box(x,-.027,.246,w+.226,.078,.113,0x806e5c);
  const u=x+w*.5+.111;
  b.box(u,H*.86,.064,.067,.123,.086,0xffda93,0,0,0,2);
  for(const v of pair)b.box(u,H*.86+v*.068,.066,.093,.021,.117,dark);
  b.light(u,H*.86,.163,Math.min(1.36,f*1.76),1.1);
}

// Geraniums emerge from the planter in tiny folded sprays. Keep the flower
// heads close to the rail, so their size remains legible on a distant house.
export function boxGarden(b,rng,x,y,z,w,pink){
  b.box(x,y,z,w,.084,.113,0x823f2a);
  b.box(x,y+.026,z+.01,w+.03,.028,.137,0xb36d4b);
  for(let i=0;i<8;i++){
    const u=x+w*((i+.43+rng()*.22)/8-.5);
    const top=[u,y+.087+.063*rng(),z+.033+.054*rng()];
    const l=[u-.067,y+.043,z-.01],r=[u+.069,y+.047,z+.027];
    b.tri(l,r,top,tint(0x6d883a,.76+.47*rng()));
    b.tri(l,top,[u+.045,y+.001,z+.078],0x455e30);
    const c=rng()<.14?0xffcb92:pink?0xe97075:0xe23627;
    const [a,t,d]=top,q=.024+.022*rng();
    const apex=[a,t+.031,d-.018];
    b.tri([a-q,t,d],[a+q,t,d],apex,tint(c,1.16));
    b.tri([a-q,t,d],[a+q,t,d],[a,t-q,d+q],c);
  }
}
function gallery(b,rng,w,base,f,v,flowers){
  const W=w*(v===0?.654:v===4?.558:.939);
  const r=W/2,D=limit(w*.128,.178,.374);
  const H=limit(.331*f,.191,.284), top=base+H;
  const rail=v===1?0xb67a46:v===2?0x49352e:0x70452c;
  b.box(0,base-.016,D*.5,W+.08,.063,D+.059,timber);
  b.box(0,base-.019,D+.031,W+.086,.043,.035,endgrain);
  for(const s of pair){
    const x=s*r;
    b.box(x,base+.5*H,D,.046,H+.04,.047,dark);
    b.box(x,top,D*.5,.052,.038,D,dark);
    b.box(x,base+.48*H,D*.5,.021,H*.59,D,rail);
    b.beam([x*.85,base-f*.268,.021],[x*.85,base-.042,D*.9],.047,timber);
  }
  for(const y of [base+.049,top])b.box(0,y,D,W+.064,.032,.048,dark);
  if(v===2){
    for(const s of pair)b.box(0,base+H*(.575+s*.143),D,W,.036,.022,rail);
    b.box(0,base+H*.5,D,.042,H,.043,dark);
  }else{
    const count=limit(Math.round(W/.145),7,24);
    for(let j=0;j<count;j++){
      const x=W*((j+.5)/count-.5),pitch=W/count;
      const c=tint(rail,.8+.3*rng());
      const mid=base+.52*H;
      inlay(b,x,mid,D+.005,pitch*(v===1?.985:.82),H*.87,c);
      if(v===1&&j%4!==3){
        for(const s of pair)diamond(b,x,mid+s*.041,D+.01,.017,dark);
      }else if(v!==1){
        inlay(b,x,mid,D+.007,pitch*.64,.043,tint(c,.72));
      }
    }
    for(const s of pair)b.box(s*W*.174,base+.49*H,D,.043,H,.044,dark);
    b.box(0,top+.014,D,W+.094,.017,.058,endgrain);
  }
  if(flowers)for(const s of pair)boxGarden(b,rng,s*W*.279,top-.015,D+.07,W*.293,v===1||v===4);
}

function hayDoors(b,x,y,w,h,wood){
  b.box(x,y,.023,w+.047,h+.026,.055,dark);
  for(let i=0;i<10;i++)inlay(b,x+w*((i+.5)/10-.5),y,.052,w*.093,h,tint(wood,.73+(i*7%9)*.046));
  for(const s of pair){
    const u=x+s*w*.488;
    b.beam([u,y-h*.403,.062],[x,y+h*.404,.062],.034,endgrain);
    for(const v of pair)inlay(b,x,y+h*.403*v,.086,w,.037,wood);
    b.box(x+s*.028,y,.084,.039,.084,.051,iron);
  }
}

// Two planes of overlapping staggered shingles over solid wood soffits.
// The pitch at the wall is fixed, allowing the eaves to extend beyond it.
export function roof(b,rng,w,d,h,rise,eave,tiles,v){
  const half=w*.5;
  const run=half+limit(w*.135,.183,.434)*eave;
  const reach=d*.5+limit(d*.157,.218,.437)*eave;
  const rows=limit(Math.round(run/.205),5,10);
  const cols=limit(Math.round(reach*2/.21),8,18);
  const H=h+rise;
  for(const s of pair){
    const p=(t,z,dy=0)=>[s*t*run,H+dy-t*run*rise/half,z*reach];
    b.quad(p(0,-1),p(1,-1),p(1,1),p(0,1),timber);
    for(let j=0;j<rows;j++){
      const a=j/rows,c=(j+1)/rows;
      const offset=(j%2)*.5;
      const u=k=>limit(2*(k-offset)/cols-1,-1,1);
      for(let i=0;i<cols+(j%2);i++){
        const l=u(i),r=u(i+1);
        b.quad(p(a,l,.047),p(a,r,.047),p(c,r,.064),p(c,l,.064),tint(tiles,.86+.264*rng()));
      }
      b.quad(p(c,-1,.064),p(c,1,.064),p(c,1,.046),p(c,-1,.046),tint(tiles,.53));
    }
    b.quad(p(1,-1),p(1,1),p(1,1,.05),p(1,-1,.05),dark);
    b.beam(p(1,-1,.021),p(1,1,.021),.038,0x827366);
    for(const end of pair){
      b.beam(p(0,end),p(1,end),.093,timber,.057);
      b.beam(p(0,end,.055),p(1,end,.055),.031,tint(tiles,1.44),.074);
      for(const t of [.33,.78]){
        const a=p(t,end,-.062),c=[a[0],a[1],end*d*.467];
        b.beam(a,c,.064,dark);
        b.box(...a,.059,.054,.081,endgrain);
      }
    }
    for(let i=-3;i<=3;i++){
      b.beam(p(.057,i*.266,-.019),p(.96,i*.266,-.019),.051,timber);
    }
  }
  b.box(0,H+.067,0,.112,.064,2*reach+.113,tint(tiles,1.22));
  for(const s of pair)b.box(0,H-.064,s*(reach-.142),.084,.118,.402,dark);
  if(v===3)return;
  const x=w*(rng()<.5?-.223:.223),z=-d*.244;
  const y=H-rise*.446;
  b.box(x,y+.099,z,.183,.527,.23,0xb7a48c);
  b.box(x,y+.333,z,.218,.065,.265,stone);
  b.box(x,y+.401,z,.143,.079,.172,dark);
  b.box(x,y+.456,z,.228,.043,.268,iron);
  b.chimney?.(x,y+.468,z);
}

function gable(b,rng,w,h,rise,wood,v,front){
  b.tri([-w*.5,h,0],[0,h+rise,0],[w*.5,h,0],wood);
  const n=limit(Math.floor(rise/.088),2,11);
  for(let i=0;i<n;i++){
    const y=h+rise*i/n,t=y+rise*.962/n;
    const r=w*.5*(1-i/n),s=w*.5*(1-(i+.962)/n);
    b.quad([-r,y,.004],[r,y,.004],[s,t,.004],[-s,t,.004],tint(wood,.85+.26*rng()));
  }
  b.box(0,h,.018,w+.048,.045,.086,dark);
  if(rise>.354&&w>1.288){
    const width=Math.min(.245,w*.106),height=Math.min(rise*.404,.31);
    for(const s of pair){
      if(v===3)inlay(b,w*.131*s,h+rise*.296,.012,width*.625,height*.68,dark);
      else windowBay(b,rng,width*.763*s,h+rise*.318,width,height,0,false,front&&v!==4);
    }
  }
  if(front&&v!==3)for(const s of pair)
    for(const k of [0,1,2])diamond(b,s*w*(.276+k*.043),h+rise*.114,.018,.016,ivory);
  for(const s of pair)b.beam([0,h+rise-.043,.029],[s*w*.493,h-.043,.029],.054,timber);
}

function facade(b,rng,W,h,n,v,front,side,wood,shutter,plaster){
  const barn=v===3;
  const f=h/n;
  const bays=limit(Math.round(W/(side?1.22:.925)),front?2:1,side?3:4);
  const stride=(W*.915)/bays;
  const width=Math.min(f*.465,stride*.414,.432);
  for(let i=0;i<n;i++){
    const Y=i*f,mid=Y+f*.521;
    const white=v===2||(!i&&n>1&&(v===1||v===4));
    if(white)inlay(b,0,mid-f*.021,.002,W,f,plaster);
    else if(barn){
      const cols=limit(Math.round(W/.125),6,28);
      for(let j=0;j<cols;j++)
        inlay(b,W*((j+.5)/cols-.5),mid-.021*f,.006,W*.968/cols,f,tint(wood,.74+.39*rng()));
    }else{
      const boards=limit(Math.round(f/.085),5,12);
      for(let j=0;j<boards;j++)
        inlay(b,0,Y+f*(j+.5)/boards,.005,W,.925*f/boards,tint(wood,.86+.23*rng()));
    }
    if(!side||!white)b.box(0,Y+.025,.012,W+.061,.046,.069,dark);
    if(barn){
      if(front)hayDoors(b,0,Y+f*.445,W*.57,f*.838,wood);
      else for(const s of pair){
        const u=s*W*.207;
        inlay(b,u,Y+f*.713,.012,W*.231,f*.204,dark);
        for(const v of pair)inlay(b,u+v*.052,Y+f*.713,.014,.019,f*.212,timber);
        b.beam([0,Y+.088,.018],[s*W*.457,Y+f*.533,.018],.047,timber);
      }
      continue;
    }
    const balcony=front&&i>0&&(i===n-1||v===2||v===1&&i===1);
    for(let k=0;k<bays;k++){
      const x=(k-(bays-1)/2)*stride;
      if(front&&!i&&k===Math.floor(bays/2)){
        doorway(b,x,Math.min(f*.427,stride*.537),f,wood);
        continue;
      }
      const lit=rng()<(front?.58:side?.29:.34);
      const shutters=W>.76&&v!==2&&(front||(!side&&!i)||side&&(k+i)%2===0);
      windowBay(b,rng,x,mid,width,f*.452,shutters?shutter:0,front,lit);
    }
    if(balcony)gallery(b,rng,W,Y,f,v,i===n-1||v===1);
    if(front&&i===0&&n===1)boxGarden(b,rng,-(bays-1)*stride/2,f*.209,.094,width*1.17,v===4);
  }
}
export function chalet(b,{w,d,h,rise,levels,seed=1,variant=0,eave=1,palette=null}){
  const v=types[variant]?variant:0;
  const rng=random(seed);
  const [logs,shutters,plaster,tiles]=palette||types[v];
  const wood=tint(logs,.86+.244*rng());
  b.box(0,-.335,0,w+.033,.735,d+.033,stone);
  b.box(0,h*.5,0,w,h,d,tint(wood,.56));
  for(const s of pair){
    for(const t of pair)b.box(s*w*.5,h*.5,t*d*.5,.067,h,.067,dark);
    b.at(0,0,s*d*.5,s===1?0:Math.PI,1,()=>{
      facade(b,rng,w,h,levels,v,s===1,false,wood,shutters,plaster);
      gable(b,rng,w,h,rise,wood,v,s===1);
    });
    b.at(s*w*.5,0,0,s*Math.PI/2,1,()=>{
      facade(b,rng,d,h,levels,v,false,true,wood,shutters,plaster);
      b.box(0,h-.032,.016,d+.058,.072,.069,timber);
    });
  }
  roof(b,rng,w,d,h,rise,eave,tint(tiles,.87+.29*rng()),v);
}
