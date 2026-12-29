// The shelf above the village is a strong accent, not a texture tile.
// Local buttresses add thickness to a surface height field. Each is rooted
// in a steep face of the actual cliff, in small groups along the bedding.
import {abs,floor,sin,noise} from '../core/math.js';
import {tint,random,Batch} from '../core/geometry.js';
import {staticBatch} from '../core/batches.js';
import {anchor} from '../core/spatial.js';
import {boulder} from './stones.js';

function buttress(b,x,y,z,w,h,depth,angle,slope,rng,cold){
  const base=tint(0xb7ad95,.78+rng()*.273);
  const colour=cold?tint(0x79848a,.86+rng()*.192):base;
  const back=4.8+depth;
  const left=.34+rng()*.26, right=.88-left+.22*rng();
  const tilt=angle-.47*rng();
  const p=(a,l,reach=0)=>{
    // Tuck the rear of each face into the slope.
    const v=w*a,u=h*l+tilt*v;
    return [x+reach*depth-slope*u,y+u,z+v];
  };
  const top=p(-left,.49,.387),low=p(-left*.92,-.57,.17);
  const middle=p(-left*.63,.314,.93),midLow=p(-left*.49,-.24,1.03);
  const high=p(right*.54,.36,.724),heel=p(right*.67,-.41,.835);
  const end=p(right,.47,.218),endLow=p(right*.87,-.76,.067);
  const n=-back/depth;
  const rear=p(-left*.953,.416,n),edge=p(right*1.13,.393,n);
  const u=p(-left+.093,-.644,n),v=p(right*.836,-.49,n);
  const facet=(a,c,d,e,k)=>b.quad(a,c,d,e,tint(colour,k),18);
  facet(top,middle,midLow,low,.667);
  facet(middle,high,heel,midLow,1);
  facet(high,end,endLow,heel,.839);
  facet(rear,top,middle,high,1.07);
  facet(high,end,edge,rear,.96);
  facet(low,midLow,heel,u,.694);
  facet(u,heel,endLow,v,.72);
  facet(low,top,rear,u,.78);
  facet(endLow,v,edge,end,.887);
  if(!cold&&rng()<.472&&w>=8){
    const n=3+floor(rng()*6);
    for(let i=0;i<n;i++){
      const off=rng()*.9+.05;
      const c=middle.map((v,k)=>v+off*(high[k]-v));
      const r=w*(.026+.075*rng());
      boulder(b,rng,c[0]-.25*r,c[1]+r*.28,c[2],r*.826,r*.883,r*1.17,0x344e32,0x597339,5);
    }
  }
}

function relief(ctx){
  const {atlas}=ctx,groups=new Map();
  const rng=random(78127),{height}=atlas;
  for(let j=0;j<6341;j++){
    const z=-1721+rng()*1898;
    const x=-142-rng()*309;
    const y=height(x,z);
    if(y>1270||y<804)continue;
    const slope=(height(x-2.7,z)-height(x+2.7,z))/5.4;
    if(slope<1.841)continue;
    const cold=abs(z+924)<38+9*sin(y*.127);
    const cluster=noise(z*.018-y*.001,y*.031+8);
    const hero=abs(z+924)<301;
    if(!hero&&cluster<.53)continue;
    if(cluster<.26)continue;
    const w=4.2+16*rng(),h=3.8+16*rng();
    const sunlight=noise(z*.002,y*.003);
    const tilt=.223+.43*sunlight;
    const n=1+floor(6*cluster);
    for(let i=0;i<n;i++){
      const size=i===0?1:.215+.641*rng();
      const offset=w*(rng()-.394);
      const t=h*(rng()-.5)*1.51+offset*.2;
      const depth=(1.174+4.17*rng())*(cold?.521:1);
      const u=x-t/slope,g=y+t,v=z+offset;
      if(i&&height(u,v)<g-7.75*slope)continue;
      const key=floor(v/186)*100+floor(g/157);
      if(!groups.has(key))groups.set(key,new Batch());
      buttress(groups.get(key),u,g,v,w*size,h*size,size*depth,tilt,1/slope,rng,cold);
    }
  }
  return Array.from(groups.values(),(batch,i)=>{
    const prop=staticBatch(ctx,'Limestone '+i,batch,0);
    const g=prop.mesh.geometry;
    g.computeBoundingBox();
    return {box:g.boundingBox,prop};
  });
}
export function limestone(ctx){
  let rock;
  function draw(view){
    const p=anchor(view);
    const show=p.x>-2450&&p.x<1910&&p.z<1730&&p.z>-3680&&
      (!view.ortho||abs(p.x+248)<1.76*view.span+150);
    const ridge=show&&p.x>-541;
    if(ridge&&!rock)rock=relief(ctx);
    if(rock)for(const {box,prop} of rock)
      prop.show(ridge&&view.frustum.intersectsBox(box));
  }
  return {draw};
}
