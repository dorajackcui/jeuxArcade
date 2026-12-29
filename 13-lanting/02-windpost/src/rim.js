// The same cut rock faces, moss and water materials as 岚汀, with a
// continuous low plinth under the moving strip of grass.
import {random,tau,tint} from './geometry.js';
import {cottage} from './wayhouse.js';
import {pine,maple,sakura,bush} from './grove.js';

const step=1.5, half=step/2;
const cells=new Map();
const key=(i,j)=>i*80+j;
const cellAt=(i,j)=>cells.get(key(i,j));
const dir=[[0,1],[1,0],[0,-1],[-1,0]];
const ground=(x,z)=>cellAt(Math.round(x/step),Math.round(z/step));
const rows=[
  [-5,5],[-8,7],[-9,9],[-10,9],[-10,10],
  ...Array.from({length:7},()=>[-10,10]),
  [-10,10],[-9,10],[-9,8],[-7,7],[-4,5]
];
for(let j=-8;j<=8;j++) {
  const [left,right]=rows[j+8];
  for(let i=left;i<=right;i++) {
    const lane=Math.abs(j)<=3;
    // A spring beneath the western pines widens at the bridge, then
    // drops one ledge before spilling off the island.
    const pool=(j===5 && i>=-5 && i<=-3) || (j===6 && i===-4);
    const cascade=(j===-7&&i>=3&&i<=4)||(j===-6&&i>=3&&i<=5)||(j===-5&&i>=4&&i<=6);
    const wet=cascade || pool || (j>=6&&i>=1&&i<=5) || (j>=7&&i>=-4&&i<=0) || (j>=5 && (i===-2 || i===-1)) || (j===7 && i===0);
    let y=-.36;
    if(!lane) {
      if(cascade)y=[.04,1.21,2.51][-j-5];
      else if(wet) y=j>6 ? -.63 : -.16;
      else if(j<0) {
        const ridge=Math.sin(i*.73+j*.56)+Math.cos(i*.45-j*.27);
        y=j===-4 ? .02 : [.54,1.42,2.64,3.7][-j-5]+Math.round(ridge*.87)*.37;
      } else {
        y=j===4?-.04:.13;
        if(i<=-6) y+=j>=6 ? .83 : .26;
        if(i===-5 && j>=6)y=.65;
        if(i>=7 && j>=5)y+=.38;
        if(j>=7 && i>=-3 && i<=1)y=-.24;
      }
    }
    cells.set(key(i,j),{x:i*step,z:j*step,i,j,y,wet,lane});
  }
}

function stone(b,x,y,z,r,col,rand) {
  const d=r*(.75+rand()*.77),h=r*(.4+.85*rand());
  const ring=[];
  for(let i=0;i<6;i++){
    const a=i*tau/6, f=.7+rand()*.36;
    ring.push([x+r*f*Math.cos(a),y+h*(.38+.24*rand()),z+d*f*Math.sin(a)]);
  }
  for(let j=0;j<6;j++){
    const a=ring[j],c=ring[(j+1)%6];
    b.tri(a,c,[x+.18*r,y+h,z],tint(col,1.09));
    b.tri(a,c,[x,y-h*.49,z],col);
  }
}

function cliff(b,cell,rand) {
  const {x,y,z,i,j,wet}=cell, top=wet?y-.15:y;
  const base=-4.5;
  const color=tint(wet?0x384641:0x675f52,.8+rand()*.42);
  const moss=tint(0x596b39,.7+rand()*.6);
  b.box(x,(top+base)/2-.08,z,step,top-base-.16,step,wet?color:tint(color,.55));
  if(wet){
    b.quad([x-half,y,z-half],[x+half,y,z-half],[x+half,y,z+half],[x-half,y,z+half],
      0x254b46,5);
  }else{
    b.box(x,top-.095,z,step,.19,step,moss);
  }
  for(const [dx,dz] of dir) {
    const n=cellAt(i+dx,j+dz);
    const bottom=n?n.y:-4.5;
    if(bottom>=y || n?.lane)continue;
    const project=(u,v,d=0)=>{
      if(wet && Math.abs(u)>.74)d=0;
      const pz=z+dz*(half+d)-dx*u;
      if(cell.lane) v=Math.min(v,-.36);
      const edge=Math.abs(j)===4 ? Math.sign(j)*Math.max(5.25,Math.abs(pz)) : pz;
      return [x+dx*(half+d)+dz*u,Math.max(-4.5,v),edge];
    };
    if(wet){
      // Break up the crest but keep the curtain watertight under rotation.
      for(let k=0;k<8;k++){
        const u=step*(k/8-.5), w=step/8, depth=.06;
        const lip=y+.025*rand(), f=bottom+.055*rand();
        b.quad(project(u-.01,lip),project(u+w,lip),project(u+w,y-.23,depth),project(u-.01,y-.23,depth),0x76b9ae,6);
        b.quad(project(u,y-.23,depth),project(u+w,y-.23,depth),project(u+w,bottom-.12,.07),project(u,bottom-.12,.07),tint(0x57989b,.88+rand()*.22),6);
        b.beam(project(u,lip+.008),project(u+w,lip),.052+rand()*.07,0xe1dfc3,.08,7);
        if(n) b.beam(project(u,f,.23),project(u+w,f,.19),.06+rand()*.17,0x8ec8b6,.19,7);
      }
      continue;
    }
    // A second stream adds chips, seams and leaves without changing the
    // shared sequence used for the meadow, pond and falls.
    const detail=random((i+11)*12851+(j+12)*397+dx*19+dz*7);
    const reach=n ? (n.wet ? .284 : .224) : .59;
    const palette=[0x766e5f,0x726b60,0x63675d,0x675d51,0x6d6963];
    const rock=tint(palette[Math.floor(detail()*palette.length)],.84+rand()*.28);

    // Five points across a broken face, from the embedded return at left
    // to the one at right. Shift the lower rim to give the strata a dip.
    function ledge(mid,w,v,h,depth,lean,slope,cut,col,cap) {
      const ridge=.37+detail()*.23;
      const profile=[0,.09+.16*detail(),ridge,.75+.15*detail(),1];
      const shape=[-.042,depth*(.68+.21*detail()),depth,depth*(.69+.23*detail()),-.042];
      const ring=(level,width,offset,scale)=>{
        return profile.map((p,k)=>project(
          mid+(p-.5)*width+offset,level+slope*(p-.5),
          shape[k]*scale));
      };
      const upper=ring(v,w*(.77+cut*.15),0,.63+.22*cut);
      const shoulder=ring(v-Math.min(.22,h*(.11+.22*cut)),w,0,1);
      const foot=ring(v-h,w*(.81+.23*detail()),lean,.64+.34*detail());
      const seam=tint(col,.56);
      for(let k=0;k<4;k++){
        const c=tint(col,(k===0||k===3 ? .64 : .88)+.24*detail());
        b.quad(upper[k],shoulder[k],shoulder[k+1],upper[k+1],cap||tint(c,1.21));
        b.quad(shoulder[k],foot[k],foot[k+1],shoulder[k+1],c);
      }
      for(let k=1;k<4;k++){
        b.tri(upper[0],upper[k],upper[k+1],tint(cap||col,1.22));
        b.tri(foot[0],foot[k+1],foot[k],seam);
      }
    }

    let u=-half;
    while(u<half-.04){
      const width=Math.min(half-u,.35+rand()*.85), middle=u+width/2;
      const relief=.29+.61*rand();
      let v=y-.04-rand()*.17, first=true, lip=reach*relief;
      while(v>bottom+.1) {
        const height=Math.min(v-bottom+.34,.67+rand()*2.1);
        const col=tint(rock,(.7+rand()*.49)*(v<-.6 ? .78 : 1));
        const lean=(rand()-.5)*Math.min(.27,width*.45);
        const slope=(rand()-.5)*Math.min(.39,height*.53);
        const cut=rand();
        const depth=reach*Math.min(.98,relief*(.56+.41*detail())+.38*detail());
        const w=width+.09+.13*detail();
        if(first) lip=depth;
        const turf=!first && v>-.3 && detail()<.28 ? tint(moss,.67+.33*detail()) : null;
        ledge(middle,w,v+.046,height+.082,depth,lean,slope,cut,col,turf);

        // Discontinuous shelves break up the long vertical joints. Keep
        // their projections short beside a path or a pool.
        if(height>1 && detail()<(n?.wet ? .29 : .56)){
          const drop=height*(.31+detail()*.38);
          const green=v-drop>-.2 && detail()<.36;
          ledge(middle+lean+(detail()-.5)*.18,w*(.65+.6*detail()),v-drop,
            .19+detail()*.47,Math.min(reach,depth+reach*(.19+.34*detail())),
            lean*.5,slope*.58,detail(),tint(col,1.12),green?tint(moss,.84):null);
        }
        v-=height;
        first=false;
      }
      if(rand()<.79) {
        const length=Math.min(y-bottom-.018,rand()**2*(n?1.39:2.64)+.106);
        const edge=Math.min(reach,lip+.04);
        ledge(middle,width+.119,y+.031,.186+detail()*.103,edge,0,
          .085*(detail()-.5),detail(),tint(moss,.68),moss);
        for(let k=0;k<4;k++) {
          const side=(rand()-.5)*.79;
          const ux=middle+width*side;
          const vine=Math.min(y-bottom-.013,length*(.32+rand()));
          const thickness=.022+rand()*.049;
          const leaf=tint(moss,.74+rand()*.65);
          const d=Math.min(reach-.036,edge*(1.04-.56*Math.abs(side))+.029);
          const bend=(detail()-.5)*.171;
          const base=project(ux,y-.025,d*.59);
          const elbow=project(ux+bend,y-.139,d);
          const end=project(ux+bend*.56,y-vine,d);
          b.quad(base,project(ux+thickness,y-.025,d*.59),
            project(ux+bend+thickness,y-.139,d),elbow,tint(leaf,.82));
          if(vine<.15)continue;
          b.tri(elbow,project(ux+bend+thickness,y-.139,d),end,tint(leaf,.7));
          const leaves=Math.min(10,Math.ceil(vine*5));
          for(let m=0;m<leaves;m++) {
            const t=(m+detail()*.55)/leaves;
            const a=ux+bend*(1-.44*t)+thickness*.28;
            const h=y-.139-(vine-.139)*t;
            const w=(.07+.105*detail())*(1-t*.61)*(m%2?1:-1);
            b.tri(project(a,h,d),project(a+w,h-.068,d+.009),
              project(a+w*.51,h-.172,d-.014),tint(leaf,.72+detail()*.54),9);
          }
        }
      }
      u+=width;
    }
  }
}
function tuft(b,x,y,z,rand,straw=false){
  const c=straw?0xc8a150:rand()<.5?0x709246:0x3c613d;
  const h=(.09+rand()*.32)*(straw?1.35:1);
  for(let j=0;j<6;j++) {
    const a=tau*rand(),k=Math.cos(a),m=Math.sin(a);
    const u=x+k*.08, v=z+m*.08;
    const top=[u+.115*k,y+h*(.45+rand()*.7),v+.115*m];
    b.tri([u-.055*m,y,v+.055*k],[u+.055*m,y,v-.055*k],top,tint(c,.72+rand()*.6),9);
    if(rand()<(straw?.58:.022)) b.tri(top,[top[0]-.085,top[1]+.094,top[2]],[top[0]+.044,top[1]+.1,top[2]+.07],straw?0xffdb77:0xfcb482,9);
  }
}
function lantern(b) {
  b.box(0,.07,0,.51,.14,.51,0x827e6e);
  b.cylinder([0,.14,0],[0,.63,0],.17,.125,8,0x696b5b);
  b.box(0,.64,0,.51,.085,.51,0x827d65);
  b.box(0,.864,0,.345,.36,.345,0xffdf9a,0,0,0,2);
  for(const x of [-.17,.17])for(const z of [-.17,.17])b.box(x,.864,z,.056,.4,.056,0x4a4940);
  b.cylinder([0,1.04,0],[0,1.245,0],.49,.106,6,0x606651);
  b.cylinder([0,1.245,0],[0,1.396,0],.106,.045,6,0x8a876d);
  b.light(0,.845,0,2.62,1.45);
}

function footbridge(b,rand) {
  const timber=0x603525, lacquer=0x98492b;
  const n=17, w=.26;
  const arch=(t,z,h=0)=>[-2.25+(t-.5)*n*w,.16+1.55*t*(1-t)+h,8.87+z];
  // Planks span two bowed stringers. Pegs and railings follow the arch.
  for(let i=0;i<n;i++) {
    const t=(i+.5)/n, angle=Math.atan((1-2*t)*1.55/(n*w));
    b.box(...arch(t,0),w-.011,.115,1.49+.036*rand(),tint(0xaf7950,.72+.26*rand()),0,0,angle);
    if(i%2===0)for(const d of [-1,1]) b.box(...arch(t,d*.48,.061),.049,.018,.049,timber);
  }
  for(const d of [-1,1]) {
    for(let i=0;i<=6;i++) {
      const t=i/6;
      const foot=i===0||i===6?-.04:-.51;
      const post=arch(t,d*.674,.76);
      b.beam([post[0],foot,post[2]],post,.105,timber);
      if(i===0||i===6) {
        b.box(...arch(t,d*.674,.87),.225,.25,.225,0xffcf80,0,0,0,2);
        b.box(...arch(t,d*.674,1.04),.334,.077,.334,0x372727);
        b.light(...arch(t,d*.674,.87),2.25,1.12);
      }else b.box(...post,.147,.087,.147,0xb99759);
      if(i===6) continue;
      for(const h of [-.123,.34,.67]) {
        b.beam(arch(t,d*.674,h),arch(t+1/6,d*.674,h),h<0?.18:h>.5?.088:.048,h>.5?lacquer:timber);
      }
    }
  }
}

function spring(b,c,rand) {
  const {x,y,z,i,j}=c;
  if(j<0||j===8 || j===6 && i>=-2 || i>0 && i<=4)return;
  // Rafts of lily pads, punctuated by a few pale flowers.
  const blossoms=i===-4 || i===0;
  for(let k=0;k<5;k++) {
    const t=k*tau/5, r=.09+rand()*.14;
    const a=x+.35*Math.cos(t), d=z+.34*Math.sin(t);
    const pad=tint(0x759044,.68+rand()*.51);
    for(let n=0;n<6;n++){
      const edge=u=>[a+r*Math.cos(u),y+.026,d+r*Math.sin(u)];
      b.tri([a,y+.017,d],edge(n*.97),edge((n+1)*.97),pad);
    }
    if(blossoms && k===1) for(let n=0;n<7;n++) {
      const tip=u=>[a+.12*Math.cos(u),y+.118,d+.12*Math.sin(u)];
      b.tri([a,y+.035,d],tip(n*.88),tip(n*.88+.71),n%2?0xffe5cf:0xe5ad96);
    }
  }
}

// Set each tree back far enough for its canopy to clear the walking strip.
const plantings=[
  [pine,-12.76,-8.64,1.58,1.13], [maple,-10.35,-10.59,.96,.73],
  [sakura,-7.89,-9.13,.78,-.6], [pine,-4.73,-11.85,1.16,2.7],
  [maple,-1.54,-9.23,.76,1.4], [pine,2.37,-10.72,1.08,3.2],
  [maple,5.91,-11.83,1.63,.44], [sakura,9.35,-9.96,1.11,-.46],
  [pine,12.58,-8.94,1.46,2.24],
  [pine,-12.02,8.72,1.34,.12], [maple,-8.67,10.11,.63,.81],
  [pine,13.67,7.77,1.06,1.44],
  [sakura,-9.38,7.46,1.05,-1.2],[maple,10.57,9.74,.97,1.3],
  [pine,-14.27,-6.83,1.11,.24],[maple,-12.36,-6.72,1.26,.91]
];
const lamps=[[-13.41,-6.16],[-5.55,-7.17],[3.89,-7.47],[11.68,-6.84],
  [-9.52,7.18],[.37,10.62],[10.71,8.73]];
const shrubs=[[-14.5,-6.24],[-11.35,-9.25],[-8.7,-6.83],[-6.75,-10.87],[-2.45,-8.78],
  [.42,-10.61],[4.64,-11.53],[10.54,-7.73],[11.59,-9.13],[13.82,-7.51],
  [-13.22,6.74],[-10.1,9.52],[-7.69,9.12],[-6.06,11.87],
  [.33,7.37],[8.93,9.62],[11.77,7.39]];

function banks(b,c,rand) {
  const {x,y,z,i,j}=c;
  const golden=Math.sin(i*.69+j*.8)+.85*Math.cos(i*.51-j*.6)>.35;
  const inland=Math.abs(j)!==4;
  const shoreline=dir.some(([dx,dz])=>cellAt(i+dx,j+dz)?.wet);
  for(let n=0;n<15;n++) {
    const px=x+(rand()-.5)*1.47;
    const pz=z+(rand()-.5)*(inland?1.45:.86);
    if(Math.abs(px+2.25)<2.58 && Math.abs(pz-8.87)<.88)continue;
    if(n===0 && inland || shoreline && n<3) {
      const radius=.114+rand()*(shoreline ? .27 : .2);
      stone(b,px,y-.029,pz,radius,tint(0x777969,.63+rand()*.72),rand);
      if(radius>.243)stone(b,px,y+radius*.44,pz,radius*.63,0x5a713a,rand);
    } else tuft(b,px,y,pz,rand,golden && rand()<.74);
  }
}

export function rim(b) {
  const rand=random(78185);
  for(const c of cells.values()) {
    cliff(b,c,rand);
    if(c.lane)continue;
    if(c.wet)spring(b,c,rand);
    else banks(b,c,rand);
  }
  footbridge(b,rand);
  // The lights on the pier give the eye a second, lower destination.
  // Direct, unscaled reference for the cabins and the size of the legs.
  b.at(4.27,.246,9.23,0,1,()=>cottage(b));
  for(let k=0;k<31;k++){
    const x=.134+k*.26;
    b.box(x,.23,11.35,.251,.14,1.62,tint(0x916049,.75+.34*rand()));
    if(k%2===0)for(const s of [-1,1]){
      b.box(x,.308,11.35+s*.57,.044,.021,.043,0x493624);
      b.box(x,-.37,11.35+s*.54,.126,1.08,.126,0x563529);
    }
  }
  for(const z of [10.55,11.99])b.box(4.04,.142,z,8.04,.16,.14,0x51312b);
  for(const x of [1.08,7.35]){
    for(const z of [10.65,12.02]){
      b.box(x,.829,z,.105,1.05,.105,0x492c22);
      b.box(x,1.28,z,.246,.32,.246,0xffdc98,0,0,0,2);
      b.box(x,1.461,z,.386,.064,.391,0x282325);
      b.light(x,1.24,z,2.42,1.08);
    }
  }
  for(const x of [1.75,3.15,4.55,5.95,6.9]){
    for(const z of [8.19,10.27])b.box(x,-.29,z,.15,1.15,.15,0x442722);
  }
  for(let i=0;i<9;i++){
    const z=8.976+.205*i;
    b.box(.816,.202,z,1.657,.115,.2,tint(0x9e6948,.71+.37*rand()));
  }
  const plant=(model,x,z,s,r)=>b.at(x,ground(x,z).y,z,r,s,local=>model(local,Math.floor(rand()*1e6)));
  for(const entry of plantings)plant(...entry);
  // Deep foliage at the corners frames the meadow. Keep the central
  // sight line between the walker and the bridge clear.
  for(const [x,z] of [[-9,6.2],[-12,-6.1],[-14,-5.96],[14,6.4],[10.1,8.93],
    [8.68,10.64],[-5.4,10.65],[8.81,-8.97],[13.3,-6.73],[-10.11,-8.25]]){
    plant(bush,x,z,1.37+rand()*.57,tau*rand());
  }
  for(const [x,z] of shrubs)plant(bush,x,z,.83+.52*rand(),tau*rand());
  for(const [x,z] of lamps)plant(lantern,x,z,.78+.24*rand(),.3);
  // A post-and-rail fence behind the flowers traces the walkable bank.
  // Its top rail stays below the heels in the opening projection.
  for(const [start,z,count] of [[4.7,6.86,4],[-8.27,6.22,2],[-4.8,-6.12,4]]){
    for(let i=0;i<=count;i++){
      const x=start+1.19*i, h=ground(x,z).y, top=h+.73;
      b.box(x,h+.4,z,.115,.92,.14,0x512f27);
      b.box(x,h+.863,z,.159,.081,.159,0xa58b5a);
      if(!i)continue;
      const y0=ground(x-1.19,z).y+.73;
      for(const dy of [0,-.29])b.beam([x-1.19,y0+dy,z],[x,top+dy,z],.09,dy?0x673f2d:0x944327);
    }
  }
  for(const [x,z] of [[4,6.75],[-5.21,6.52],[-5.27,-6.08]])plant(lantern,x,z,1.05,.31);
  for(let j=0;j<9;j++){
    const x=.51+.33*j,z=8.15-.17*j;
    b.box(x,ground(x,z).y+.034,z,.404,.082,.788,tint(0xab9880,.65+.37*rand()),0,.41+.13*rand());
  }
  for(const [x,z] of [[3.12,6.11],[6.44,7.33],[7.05,7.48],[-6.46,6.88],[-4.42,5.98],[-1.76,-6.35]]){
    plant(bush,x,z,1.19,.19);
    for(let i=0;i<45;i++)tuft(b,x+rand()*1.31-.65,ground(x,z).y,z+rand()*.58-.29,rand,i%2);
  }
}
