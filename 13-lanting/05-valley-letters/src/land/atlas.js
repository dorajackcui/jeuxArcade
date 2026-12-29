// Surveyed geography is an underdrawing. Art direction (selection,
// massing, contact with ground, silhouette) lives in the scene modules.
import * as T from 'three';
import {unzipSync,strFromU8} from 'fflate';
import {max,abs,clamp,lerp,smooth,floor} from '../core/math.js';
import {height as gruebi} from '../town/gruebi/terrain.js';

export const WEST=-986, SOUTH=2236;
const address=(i,j)=>((j+128)<<10)+(i+128);

// The old street and its stoops meet the continuous meadow across a collar.
function mergeStreet(x,z,h){
  const u=x-WEST,v=z-SOUTH,r=max(abs(u)*.92,abs(v));
  return r>=96?h:lerp(1651+(gruebi(u,v)-2)*3.5,h,smooth(75,96,r));
}
export function readAtlas(buffer){
  const data=unzipSync(buffer);
  const grids=JSON.parse(strFromU8(data['grids.json']));
  const features=JSON.parse(strFromU8(data['features.json']));
  const source=data.heights,offset=source.length/2,table=new Map();
  let cursor=0;
  const tiles=grids.map(([x,z,span,step,base,q],id)=>{
    const n=span/step+1;
    const values=new Float32Array(n*n);
    const street=abs(x+span/2-WEST)<span/2+110&&abs(z+span/2-SOUTH)<span/2+110;
    let acc=0,low=Infinity,high=-Infinity;
    for(let i=0;i<values.length;i++){
      const v=source[cursor]|(source[offset+cursor]<<8);
      cursor++;
      acc=(acc+((v>>>1)^-(v&1)))&65535;
      let h=base+acc/q;
      if(street)h=mergeStreet(x+(i%n)*step,z+floor(i/n)*step,h);
      values[i]=h;
      if(h<low)low=h;
      if(h>high)high=h;
    }
    const tile={x,z,id,span,step,n,values,low,high,
      box:new T.Box3(new T.Vector3(x,low-1,z),new T.Vector3(x+span,high+1,z+span))};
    table.set(address(floor(x/span),floor(z/span))+(span===2048?1<<20:0),tile);
    return tile;
  });
  if(cursor!==offset)throw Error('地形栅格总长异常');
  function tileAt(x,z){
    if(x>=-4096&&x<4096&&z>=-4096&&z<4096)
      return table.get(address(floor(x/256),floor(z/256)));
    return table.get(address(floor(x/2048),floor(z/2048))+(1<<20));
  }
  function height(x,z){
    const tile=tileAt(x,z);
    if(!tile)return 1000;
    const {n,values:h}=tile;
    const i=clamp((x-tile.x)/tile.step,0,n-1.000001);
    const j=clamp((z-tile.z)/tile.step,0,n-1.000001);
    const u=i-floor(i),v=j-floor(j),a=floor(i)+floor(j)*n;
    return lerp(lerp(h[a],h[a+1],u),lerp(h[a+n],h[a+n+1],u),v);
  }
  const region=data.region,forest=data.forest,ink=data.road,stream=data.stream;
  const cell4=(x,z)=>floor(x*.25+1024)+2048*floor(z*.25+1024);
  const canopy=(x,z)=>forest[cell4(x,z)]/255||0;
  const points=data.trees;
  const trees=new Uint16Array(points.buffer,points.byteOffset,points.byteLength/2);
  return {tiles,tileAt,height,canopy,trees,forest,ink,stream,region,leaves:data.foliage,...features};
}

function texture(data,n){
  const t=new T.DataTexture(data,n,n,T.RGBAFormat,T.UnsignedByteType);
  t.magFilter=T.LinearFilter;
  t.minFilter=T.LinearMipmapLinearFilter;
  t.generateMipmaps=true;
  t.needsUpdate=true;
  return t;
}
export function terrainInks(atlas){
  const {forest,ink,stream,region}=atlas;
  const valley=new Uint8Array(forest.length*4);
  for(let i=0;i<forest.length;i++){
    const p=i*4;
    valley[p]=forest[i];
    valley[p+1]=ink[i];
    valley[p+2]=stream[i];
  }
  const hills=new Uint8Array(region.length*4);
  for(let i=0;i<region.length;i++){
    const p=i*4,a=region[i];
    if(a===1)hills[p]=255;
    if(a===2||a===3)hills[p+1]=a===2?255:177;
    if(a===4)hills[p+2]=255;
    if(a===5)hills[p+3]=255;
  }
  // A distant roof needs a little ground of its own. Bake a soft base
  // under planted foundations. The near layer takes over without a seam.
  function settle(lots){
    for(const {x,z,w,d,co,si,radius} of lots){
      const r=radius+9;
      for(let j=max(0,floor(1024+(z-r)*.25));j<2048&&j<1024+(z+r)*.25;j++){
        for(let i=max(0,floor(1024+(x-r)*.25));i<2048&&i<1024+(x+r)*.25;i++){
          const u=(i-1024)*4+2-x,v=(j-1024)*4+2-z;
          const dist=max(abs(u*co-v*si)-.5*w,abs(u*si+v*co)-.5*d);
          const k=4*(i+j*2048)+3;
          valley[k]=max(valley[k],224*(1-smooth(-1,6.2,dist)));
        }
      }
    }
  }
  return {valley:texture(valley,2048),hills:texture(hills,1536),settle};
}
