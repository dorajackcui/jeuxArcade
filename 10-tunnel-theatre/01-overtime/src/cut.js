import { Shape, Path, Vector2, ExtrudeGeometry } from 'three';
import { W, H } from './ink.js';

// March the half-pixel grid. Each directed edge keeps printed paper on its
// right. At a saddle keep the two islands separate instead of pinching the cut.
function contours(canvas) {
  const field = document.createElement('canvas');
  field.width = W + 2; field.height = H + 2;
  const ctx = field.getContext('2d');
  ctx.drawImage(canvas,1,1,W,H);
  const pixels = ctx.getImageData(0,0,W+2,H+2).data;
  const pitch = 2*(W+2);
  const inside = i=>pixels[4*i+3]>=128;
  const next = new Map();
  for(let y=0;y<=H;y++) for(let x=0,i=y*(W+2);x<=W;x++,i++){
    const code = +inside(i) + 2*inside(i+1) + 4*inside(i+W+3) + 8*inside(i+W+2);
    if(code===0||code===15) continue;
    const t=2*x+1+2*y*pitch, r=t+pitch+1, b=t+pitch*2, l=r-2;
    switch(code){
      case 1:next.set(t,l);break;
      case 2:next.set(r,t);break;
      case 3:next.set(r,l);break;
      case 4:next.set(b,r);break;
      case 5:next.set(t,l);next.set(b,r);break;
      case 6:next.set(b,t);break;
      case 7:next.set(b,l);break;
      case 8:next.set(l,b);break;
      case 9:next.set(t,b);break;
      case 10:next.set(l,b);next.set(r,t);break;
      case 11:next.set(r,b);break;
      case 12:next.set(l,r);break;
      case 13:next.set(t,r);break;
      case 14:next.set(l,t);break;
    }
  }
  const loops=[];
  for(const first of next.keys()) {
    let k=first;
    const points=[];
    do {
      points.push(new Vector2((k%pitch-1)/2,(Math.floor(k/pitch)-1)/2));
      const old=k; k=next.get(k); next.delete(old);
    }while(k!==first);
    if(points.length<13) continue;
    points.push(points[0]);
    const path=[];
    function simplify(a,b) {
      let split=-1,max=.74*.74;
      const u=points[a], v=points[b], dx=v.x-u.x,dy=v.y-u.y;
      const len=dx*dx+dy*dy||1;
      for(let j=a+1;j<b;j++){
        const x=points[j].x-u.x, y=points[j].y-u.y;
        const t=Math.min(1,Math.max(0,(x*dx+y*dy)/len));
        const d=(x-t*dx)**2+(y-t*dy)**2;
        if(d>max){split=j; max=d;}
      }
      if(split!==-1){simplify(a,split); simplify(split,b);}
      else path.push(u);
    }
    simplify(0,points.length-1);
    let area=0;
    for(let i=0;i<path.length;i++) area+=path[i].cross(path[(i+1)%path.length]);
    if(Math.abs(area)>30) loops.push({area,path});
  }
  return loops.sort((a,b)=>Math.abs(b.area)-Math.abs(a.area));
}

function contains(poly,p) {
  let result=false;
  for(let i=0,j=poly.length-1;i<poly.length;j=i++) {
    const a=poly[i], b=poly[j];
    if((a.y>p.y)!==(b.y>p.y) && p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x) result=!result;
  }
  return result;
}
// Break long collinear runs by less than 5 microns before triangulating.
// A position always receives the same offset, including the two cut edges.
const world = p=>{
  const k=p.x*172.823+p.y*97.19;
  const free=p.x>1 && p.y>1 && p.x<W-1 && p.y<H-1 ? .004 : 0;
  return new Vector2((p.x-W/2)/5+free*Math.sin(k),(H/2-p.y)/5+free*Math.cos(k));
};
export function dieCut(canvas,thickness,mirrorBack=false) {
  const pieces=[];
  for(const {area,path} of contours(canvas)) {
    if(area>0) pieces.push({path,shape:new Shape(path.map(world))});
    else {
      const parent=pieces.findLast(p=>contains(p.path,path[0]));
      if(parent) parent.shape.holes.push(new Path(path.map(world)));
    }
  }
  const geometry = new ExtrudeGeometry(pieces.map(p=>p.shape),{depth:thickness,bevelEnabled:false});
  geometry.translate(0,0,-thickness/2);
  const {position,uv,normal}=geometry.attributes;
  // Material slots 0..2 are the printed face, unprinted reverse and cut paper.
  geometry.clearGroups();
  const indices = [[],[],[]];
  for(let i=0;i<position.count;i+=3){
    const nz=normal.getZ(i), slot=nz>.5?0:nz<-.5?1:2;
    indices[slot].push(i,i+1,i+2);
    for(let j=i;j<i+3;j++) {
      const u=position.getX(j)*5/W;
      uv.setXY(j,.5+(slot===1&&mirrorBack?-u:u),.5+position.getY(j)*5/H);
    }
  }
  let start=0;
  indices.forEach((list,i)=>{
    geometry.addGroup(start,list.length,i);
    start+=list.length;
  });
  geometry.setIndex(indices.flat());
  return geometry;
}
