import {random} from '../core/geometry.js';
import {abs,ceil,floor,max,smooth,cos,sin,lerp,clamp,noise,seed2} from '../core/math.js';
import {district} from '../core/district.js';
import {alignment,unpack,gap} from '../core/path.js';
import {boulder} from './stones.js';

function channel(row){
  const [key,,width,points]=row;
  const nodes=unpack(points);
  if(nodes[0][1]<nodes.at(-1)[1])nodes.reverse();
  return {key,width,nodes};
}
function connect(atlas){
  const rows=atlas.streams.filter(row=>(row[2]>=2.5||row[0]===166521||row[0]===231534)&&row[3].length>=6).map(channel);
  for(const row of rows)if(row.width<2){
    row.width=2.241;
    // Two runoff channels under the higher bridges are only a metre
    // across in the survey. Open them up, hugging the existing streambeds.
    row.nodes=row.nodes.map(([x,y,z])=>[x,atlas.height(x,z)-.423,z]);
  }
  // One continuous sweep at each confluence of the same river. The
  // tributaries remain separate so that their sizes can be exaggerated.
  const paths=[];
  while(rows.length){
    const {key,width,nodes}=rows.pop();
    let changed=true;
    while(changed){
      changed=false;
      for(let i=rows.length-1;i>=0;i--){
        const q=rows[i];
        if(q.width!==width)continue;
        if(gap(q.nodes[0],nodes.at(-1))<1.134)nodes.push(...q.nodes.slice(1));
        else if(gap(q.nodes.at(-1),nodes[0])<1.134)nodes.unshift(...q.nodes.slice(0,-1));
        else continue;
        changed=true;rows.splice(i,1);
      }
    }
    const line=alignment(nodes);
    const n=ceil(line.length/73);
    for(let i=0;i<n;i++){
      const a=i*line.length/n,d=(i+1)*line.length/n;
      const [x,y,z]=line.locate((a+d)*.5);
      if(max(abs(x),abs(z))>3870)continue;
      paths.push({x,y,z,width,a,d,line,key,seed:seed2(key*18111,i+1),radius:(d-a)*.5+width+7});
    }
  }
  return paths;
}

function ribbon(b,reach,lod,atlas){
  const {width,a,d,line}=reach;
  const wide=width>7;
  const n=ceil((d-a)/(wide?[2.24,4.2,11.8]:[1.34,2.22,4.34])[lod]);
  const radius=wide?width*.655:width*.738+.319;
  const down=wide?.214:.126;
  let prev;
  for(let i=0;i<=n;i++){
    const t=lerp(a,d,i/n);
    const f=line.frame(t);
    const ripple=wide?.061:.042;
    const bed=atlas.height(f.x,f.z);
    const gorge=abs(f.x+1208)<38&&abs(f.z+482)<15;
    const y=width<2.3?bed+.273-f.y:clamp(bed+.69-f.y,gorge?-1.56:-.72,.63)+down;
    const r=(radius+(gorge?1.67*(1-smooth(8,34,abs(f.x+1208))):0))*(1+.092*cos(t*.257)+.026*cos(t*1.44));
    const low=f.at(-r,y+ripple*sin(t*.417));
    const top=f.at(r,y+ripple*cos(t*.517));
    const center=f.at(0,y+.037*cos(t*.231));
    if(prev){
      const s=prev.t;
      if(lod>0)b.strip(prev.low,prev.top,top,low,[-1,s,width],[1,s,width],[1,t,width],[-1,t,width],5);
      else{
        b.strip(prev.low,prev.center,center,low,[-1,s,width],[0,s,width],[0,t,width],[-1,t,width],5);
        b.strip(prev.center,prev.top,top,center,[0,s,width],[1,s,width],[1,t,width],[0,t,width],5);
      }
    }
    prev={low,top,center,t};
  }
}

function bank(b,reach,lod,ctx){
  const {width,a,d,line,seed}=reach;
  const {height}=ctx.atlas;
  const wide=width>7;
  const rng=random(seed);
  const rock=[0x857e6a,0x938c71,0x736e65,0x666464,0x716f61];
  const count=ceil((d-a)/(wide?2.07:1.94));
  for(const s of [-1,1])for(let i=0;i<count;i++){
    const t=lerp(a,d,(i+.59*rng())/count);
    const f=line.frame(t);
    const group=noise(f.x*.095,f.z*.117);
    const valley=wide&&f.z<-770&&f.z>-2100;
    const main=valley||group<.762;
    const n=main?(wide?4:2):1;
    for(let j=0;j<n;j++){
      const r=random(seed2(seed+1024*s,i*87+j));
      if(!main&&r()<.34||lod===1&&j>1)continue;
      const gorge=abs(f.x+1208)<38&&abs(f.z+482)<15?1-smooth(8,34,abs(f.x+1208)):0;
      const far=1.39*gorge+width*(wide?.436:.32)+(j===0?.45+.746*r():j===1?-.42*r():1.54*r());
      let lateral=j===3?width*.58+1.527*r():far;
      if(j===1&&r()<.28)lateral*=r()*.63;
      const [x,_,z]=f.at(s*lateral,0,r()-.5);
      const y=height(x,z);
      if(abs(y-f.y)>6.4)continue;
      const isIn=abs(lateral)<width*.46;
      let rad=(wide?(j===0?1.119+r()*.84:j===3?1.09*r():.23+r()*.945):.24+r()*.536);
      if(isIn)rad*=.61;
      const rose=rad*(.5+r()*.751);
      let up=isIn?f.y-rose*.56:y+.147*rad;
      if(j===0)up=max(up,f.y+.045-gorge*1.18);
      let moss=0;
      if(y>f.y+.32&&r()<.586)moss=r()<.51?0x657043:0x7e7b44;
      const pigment=rock[floor(r()*rock.length)];
      boulder(b,r,x,up,z,rad,rose,rad*(.874+.394*r()),pigment,moss,5);
    }
  }
}

export function creeks(ctx){
  const reaches=connect(ctx.atlas);
  const surfaces=district(ctx,'rivers',reaches,(b,r,l)=>ribbon(b,r,l,ctx.atlas),{
    step:153,cutoffs:[61,14],limit:2830,memory:5,unit:12,shadows:0});
  const banks=district(ctx,'banks',reaches,(b,r,l)=>bank(b,r,l,ctx),{
    step:91,cutoffs:[49],limit:428,memory:13,unit:12,shadows:1});
  return {draw(view,t){
    surfaces.draw(view,t);banks.draw(view,t);
  },reaches};
}
