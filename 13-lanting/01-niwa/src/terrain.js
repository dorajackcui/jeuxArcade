import {random,tau,tint} from './geometry.js';

const step=1.5, half=step/2;
const cells=new Map();
const key=(i,j)=>i*80+j;
const cell=(i,j)=>cells.get(key(i,j));
export const ground=(x,z)=>cell(Math.round(x/step),Math.round(z/step));
const rim=(i,j)=>Math.hypot(i+.38,j+.48)+.26*Math.sin(i*1.44+j*3)+.2*Math.cos(j*3.19-i*.82);
for(let i=-9;i<=9;i++)for(let j=-10;j<=9;j++) {
  const dist=rim(i,j);
  if(dist>9.65 && !(i>=0&&i<=8&&j>=0&&j<=6) && !(i>=3&&i<=5&&j===8)) continue;
  // The spring falls into a gorge between two independently stepped ridges.
  let y=0, wet=true;
  if(i<=0 && j<=2) {
    wet=false;
    y=i<-6?2.65:j<=-5?6.48:5.12;
    if(i<-6 && j<0) y=4;
    if(j===2 && (i<-4 || i>-2)) y=3.68;
    if(i===0 && j===2) y=2.07;
  } else if(j<=-2 && i<5) {
    y=j<-7?5.8:j<=-5?4.15:j<=-3?2.56:1.29;
    if(i>2 && j<-5) {wet=false;y=5.87;}
    if(j===-2 && i<=3) {wet=false;y=3.24;}
  } else if(i>=5 && j<1) {
    wet=false;
    y=j<-4?3.72:j<0?1.68:.78;
  } else if((i===3||i===4) && j>=0 && j<=1) {
    wet=false;y=i===4?(j===1?.54:.91):1.15;
  } else if(i>0 && i<=3 && j>=-1 && j<=1) {
    wet=false;y=3.24;
  } else if(i<-4 && j<=4) {wet=false;y=2.1;}
  else if(i===-1 && j===3) {wet=false;y=1.26;}
  else if(i===3 && j===2) {wet=false;y=1.15;}
  else if(i===-4 && j===3) {wet=false;y=2.58;}
  else if(i<-5 && j>4) {wet=false;y=.58;}
  cells.set(key(i,j),{x:i*step,z:j*step,i,j,y,wet,dist});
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
export function landscape(b) {
  const rand=random(78185);
  for(const c of cells.values()) {
    cliff(b,c,rand);
    const {x,y,z,wet}=c;
    if(wet) {
      if(rand()<.19) for(let i=0;i<5;i++){
        const px=x+(rand()-.5)*1.12,pz=z+(rand()-.5)*1.12;
        b.cylinder([px,y+.013,pz],[px,y+.029,pz],.112,.12,6,tint(0x55733d,.65+rand()*.5));
      }
      continue;
    }
    const straw=(x>1&&x<5&&z>-.9&&z<2.9) || (x>8 && z<0 && z>-4);
    for(let n=0;n<28;n++){
      const px=x+(rand()-.5)*step,pz=z+(rand()-.5)*step;
      if((Math.abs(px+4.5)<1.07 && pz>-2.5) || (Math.abs(px-2.6)<.91 && Math.abs(pz)<.94)) continue;
      if(n<3) stone(b,px,y-.008,pz,.08+.16*rand(),tint(0x817d69,.68+rand()*.55),rand);
      else tuft(b,px,y,pz,rand,straw);
    }
  }
}
export function bounds() {return Array.from(cells.values());}
