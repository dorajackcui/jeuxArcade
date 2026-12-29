import {random,tau,tint} from './geometry.js';

// Offsets make the cell edges coincide with both abutments of the mill bridge.
const step=1.5,half=step/2;
const cells=new Map();
const key=(i,j)=>i*80+j;
const cell=(i,j)=>cells.get(key(i,j));
export const ground=(x,z)=>cell(Math.floor((x+1)/step),Math.floor((z+.5)/step));
for(let i=-10;i<=10;i++)for(let j=-11;j<=10;j++){
  const x=i*step-.25,z=j*step+.25;
  const d=Math.hypot(x*.965,z*1.06)+.56*Math.sin(i*1.45+j*4.8)+.49*Math.cos(i-j*1.6);
  const foot=(i>=-7&&i<=8&&j>=-6&&j<=5)||(i>=2&&i<=6&&j<=8&&j>5);
  if(!foot&&d>15.5)continue;
  let y=0,wet=false;
  // Wooded ledges rise to the west. The stream comes from a spring above
  // the road, passes under two bridges and drops at the edge of the island.
  if(z<-9.5){
    y=x<0?(j<-8?5.45:3.08):x<5?1.7:1.14;
    if(x<-6)y+=1;
    if(i===-6||i===-7){wet=true;y=j<-8?4.63:2.36}
  }else if(x< -8.5&&z< -5){
    y=i<=-8?3.75:1.13;
    if(i===-6||i===-7){wet=true;y=-.54}
  }else if(z<-5 && x>10)y=1.38;
  else if(z< -2){
    if(i===-6||i===-7){wet=true;y=-.54}
    else if(i<-7)y=1.39;
  }else if(z<8.5){
    if(i<=-8)y=i<-8?3.46:1.86;
    else if(i===-6||i===-7){wet=true;y=-.54}
    else if(i===-5)y=.44;
    if(x>10)y=i>8?1.45:.36;
    if(x>11&&z>6)y=.24;
  }else{
    wet=true;
    y=-.79;
    if(i<=-7){wet=false;y=.55}
    if(j>=8&&i>=2&&i<=6){wet=false;y=0}
    if(j>=8&&i<=-4){wet=false;y=-.22}
    if(j>=8&&i>=7){wet=false;y=.23}
    if(j>8&&i>=2)y=wet?-.79:.04;
    if(i===1&&j>=8){wet=false;y=-.09}
  }
  cells.set(key(i,j),{x,y,z,i,j,wet});
}
const dir=[[0,1],[1,0],[0,-1],[-1,0]];

export function stone(b,x,y,z,r,col,rand) {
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
  const base=-4.5-rand()*.57;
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
    const bottom=n?n.y:-4.9;
    if(bottom>=y)continue;
    const project=(u,v,d=0)=>{
      if(wet && Math.abs(u)>.74)d=0;
      return [x+dx*(half+d)+dz*u,v,z+dz*(half+d)-dx*u];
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
const cellAt=cell;
export function tuft(b,x,y,z,rand,straw=false){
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
export const bounds=()=>Array.from(cells.values());
export function landscape(b){
  const rng=random(613);
  for(const c of cells.values()){
    cliff(b,c,rng);
    const {x,y,z,wet}=c;
    if(wet){
      if(rng()<.34)for(let k=0;k<6;k++){
        const u=x+rng()-.5,v=z+rng()-.5;
        b.cylinder([u,y+.005,v],[u,y+.027,v],.12,.114,6,tint(0x729043,.73+rng()*.42));
        if(k===1)b.cylinder([u,y+.025,v],[u,y+.098,v],.027,.065,7,0xf7dbba);
      }
      continue;
    }
    for(let k=0;k<25;k++){
      const u=x+(rng()-.5)*step,v=z+(rng()-.5)*step;
      if((u> -7.2&&u<9.46&&v> -9.3&&v< -4.12) ||
        (v>=-4.21&&v<=-1.44&&u>-11.08&&u<12.48) ||
        (u>3.56&&u<8.63&&v> -1.68&&v<12.6) ||
        (u> -6.41&&u<3.54&&v> -1.4&&v<8.27)) continue;
      if(k<2)stone(b,u,y-.02,v,.07+rng()*.2,tint(0x7a7564,.72+rng()*.49),rng);
      else tuft(b,u,y,v,rng,rng()<.09);
    }
  }
}
