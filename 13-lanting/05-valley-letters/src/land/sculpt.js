import {alignment} from '../core/path.js';
import {min,max,ceil,cos,sin,floor,abs,lerp,smooth,deg} from '../core/math.js';

// Artistic changes to the landform live here, after reading the landscape
// and before any placement, triangulation or shadow calculation. Each
// shared vertex is stamped on both copies at a tile boundary.
export function shapeGround(atlas){
  function stamp(x0,z0,x1,z1,fn){
    for(const tile of atlas.tiles){
      const {x,z,span,step,n,values}=tile;
      if(x>x1||z>z1||x+span<x0||z+span<z0)continue;
      const first=max(0,ceil((x0-x)/step)),last=min(n-1,floor((x1-x)/step));
      const top=max(0,ceil((z0-z)/step)),bottom=min(n-1,floor((z1-z)/step));
      for(let j=top;j<=bottom;j++)for(let i=first;i<=last;i++){
        const k=i+j*n;
        const y=values[k]=fn(x+i*step,z+j*step,values[k]);
        tile.low=min(tile.low,y);tile.high=max(tile.high,y);
      }
      tile.box.min.y=tile.low-1;tile.box.max.y=tile.high+1;
    }
  }
  function shelf(x,z,y,w,d,a,edge=3,grade=0,cut=false){
    const s=sin(a*deg),c=cos(a*deg);
    const r=(w+d)*.5+edge;
    stamp(x-r,z-r,x+r,z+r,(u,v,h)=>{
      const i=u-x,j=v-z,U=i*c-j*s,V=i*s+j*c;
      const t=max(abs(U)-w*.5,abs(V)-d*.5);
      const bed=y+grade*V;
      return lerp(cut?min(h,bed):bed,h,smooth(-.6,edge,t));
    });
  }
  // Open a real view through the second iron bridge. A slightly broader
  // bed connects to the measured Staubbach again behind the trees.
  stamp(-1249,-505,-1167,-457,(x,z,old)=>{
    const k=x+1207.7;
    const t=1-smooth(5,34,abs(k));
    const axis=-482.5+.133*k+.0022*k*k;
    const side=abs(z-axis);
    const bed=1543.91-.165*k;
    const depth=bed+.064*side+.397*max(0,side-1.4);
    return lerp(old,min(depth,old),t*(1-smooth(3.25,8.1,side)));
  });
  // Leave open space for each bridge apron. Keep the fall of the creek
  // and the slope of the banks, cutting only the protruding uphill edge.
  const rail=alignment(atlas.route.main);
  for(const [a,b] of atlas.route.bridges){
    const center=rail.frame(.5*(a+b)),r=.54*(b-a)+13;
    const x=center.x,z=center.z;
    const v=[rail.locate(a-8)];
    for(let k=a-5;k<b+8;k+=3)v.push(rail.locate(k));
    const crossing=alignment(v);
    stamp(x-r,z-r,x+r,z+r,(u,w,h)=>{
      const f=crossing.project(u,w);
      const room=1-smooth(2.819,5.871,f.error);
      return lerp(h,min(h,f.y-.464),room);
    });
  }
  // The valley ticket hall is half a storey beneath the road. Cut a
  // pedestrian strip in the hillside for the rear stair and the tracks.
  stamp(-89,-1973,-4,-1815,(x,z,h)=>{
    const c=cos(97.64*deg),s=sin(97.64*deg);
    const a=x+52.66,b=z+1894.97,u=a*c-b*s,v=a*s+b*c;
    const back=1-smooth(-.136,1.447,max(abs(u-1)-27.554,-v-10.84,v-9.398));
    const lane=lerp(h,min(h,796.354),back);
    const way=smooth(8.956,10.68,v)*(1-smooth(27.6,33,v))*(1-smooth(44,62,abs(u)));
    return lerp(lane,min(lane,795.528),way);
  });
  // Recesses under the two aerial landings. The lower carrier slides
  // out under the waiting hall. Leave room for the cradle and its guard.
  // Mountain-side masonry can touch the back of the landing, while
  // the stepped passage from the village remains below the freight bed.
  stamp(-111,-1962,-68,-1906,(x,z,h)=>{
    const c=cos(-78.372*deg),s=sin(-78.372*deg);
    const a=x+97.883,b=z+1939.577,u=a*c-b*s,v=a*s+b*c;
    const fore=max(abs(u-12.4)-11.96,abs(v+12.03)-7.74);
    const q=1-smooth(.01,2.379,fore);
    const walk=lerp(h,min(h,798.533),q);
    const back=max(abs(u-10.169)-7.27,v-7.551,-3.26-v);
    return lerp(walk,min(walk,803.403),1-smooth(0,1.872,back));
  });
  shelf(-98.93,-1939.35,798.33,7.51,15.66,-78.372,3.31,.143);
  shelf(-1335.23,-1691.016,1480.161,8.15,14.81,-79.405,3.92,.142);
  shelf(-96.59,-1933.49,798.412,17.91,6.76,-78.372,2.32,0,true);
  shelf(-1335.015,-1684.87,1481.031,13.461,6.418,-79.405,2.237,0,true);
  // Window onto the small inclined transfer tram beside the upper hall.
  // The two level ends leave the railway foundation undisturbed.
  stamp(-1362,-1690,-1327,-1671,(x,z,h)=>{
    const i=x+1359.4176,j=z+1677.47367,c=.98160987,s=.19089806;
    const a=i*c-j*s,b=i*s+j*c;
    const k=max(abs(b)-3.171,2-a,a-28.31);
    const y=lerp(1481.212,1485.086,smooth(21.4,8.8,a));
    return lerp(min(h,y),h,smooth(.1,1.945,k));
  });
  // The two platform wells at Winteregg are a storey below the lawn.
  // Leave a ledge for the station walls above the cut, without a crater
  // under the adjoining restaurant. Footbridge entrances flank it.
  stamp(-971,-88,-901,4,(x,z,h)=>{
    const c=cos(-2.722*deg),s=sin(-2.722*deg);
    const i=x+942.6215,j=z+45.484;
    const u=i*c-j*s,v=i*s+j*c;
    const y=1576.515+.0054*v;
    const trough=max(u-6.64,-10.718-u,abs(v)-27.36);
    const w=min(h,y-.43);
    const q=lerp(w,h,smooth(0,2.174,trough));
    const landing=max(u-19,5.653-u,abs(v+5.3)-20.34);
    const skim=lerp(min(q,y+3.862),q,smooth(0,2.713,landing));
    const west=max(-u-16.46,9.216+u,abs(v+6.171)-1.909);
    const stair=y-.216+max(0,-u-10.226)*.497;
    return lerp(min(skim,stair),skim,smooth(.126,1.376,west));
  });
  // A sunken arrival hall at the north end of Mürren. Access to the
  // village climbs a staircase at the buffers. The narrow lane beside
  // the sorting room still descends towards the outside of the valley.
  stamp(-880,1859,-815,1988,(x,z,h)=>{
    const c=cos(-7.724*deg),s=sin(-7.724*deg);
    const i=x+846.1264,j=z-1930.4354;
    const u=i*c-j*s,v=i*s+j*c;
    const y=1633.338+.01102*v;
    const pit=max(-u-3.992,u-11.127,-32.7-v,v-22.651);
    let a=lerp(min(h,y-.421),h,smooth(-.342,1.919,pit));
    const west=max(-u-3.317,u-1.93,-52.882-v,v+11.336);
    a=lerp(min(a,y-.469),a,smooth(.056,1.878,west));
    const climb=max(abs(u-6.584)-4.913,14.117-v,v-28.742);
    const surface=y-.44+.416*max(0,v-19.591);
    a=lerp(min(a,surface),a,smooth(.076,1.712,climb));
    const shelf=max(-u-5.784,u-12.322,17.124-v,v-40.127);
    return lerp(min(a,y+4.33),a,smooth(.151,1.73,shelf));
  });
  return {shelf,stamp};
}
