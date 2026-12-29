import {sin,cos,tau} from '../core/math.js';
import {inlay} from './gruebi/chalet.js';

// A dial is drawn in its own XY plane, looking down positive Z.
// The church and station clocks share one timetable.
export function dialTime(ctx,t){
  return ctx.travel?.minutes??(10*60+8+t/6);
}
export function disc(b,x,y,z,r,c,fx=0,segments=32,ratio=1){
  const at=k=>[x+r*cos(k*tau/segments),y+r*ratio*sin(k*tau/segments),z];
  for(let i=0;i<segments;i++)b.tri([x,y,z],at(i),at(i+1),c,fx);
}
const gold=0xeac671,bronze=0xc99349,black=0x2d2525,red=0x772823;
export function dial(b,station=false){
  if(!station){
    inlay(b,0,0,0,2.145,2.145,0x422724);
    inlay(b,0,0,.022,2.059,2.059,red);
    for(const s of [-1,1])for(const t of [-1,1]){
      const x=s*.851,y=t*.851;
      disc(b,x,y,.027,.085,bronze,0,7);
      for(const side of [-1,1]){
        const q=side>0?.29:0,r=side<0?.29:0;
        b.tri([x,y,.03],[s*(.94-q),t*(.955-r),.03],[s*.94,t*.937,.03],gold);
      }
    }
  }
  disc(b,0,0,.036,1.021,station?0x423d38:bronze);
  disc(b,0,0,.04,.962,station?0xf8eccd:black,station?1:0);
  if(!station){
    disc(b,0,0,.052,.614,gold);
    disc(b,0,0,.062,.594,red);
  }
  for(let k=0;k<60;k++){
    const a=k*tau/60;
    const hour=!(k%5);
    const c=station?0x2d3935:gold;
    if(station){
      const r=hour?.74:.877;
      b.box(r*sin(a),r*cos(a),.056,hour?.073:.021,hour?.337:.085,.018,c,0,0,-a);
    }else if(hour){
      // Gilded blocks for the Roman numerals remain readable in silhouette.
      const numerals=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
      const symbols=numerals[k/5],w=symbols.length>3?.099:.127;
      const point=(u,v)=>[u*cos(a)+v*sin(a),-u*sin(a)+v*cos(a),.069];
      for(let i=0;i<symbols.length;i++){
        const mid=(i-.5*(symbols.length-1))*w,s=symbols[i];
        if(s==='I')b.beam(point(mid,.64),point(mid,.918),.039,c);
        else for(const sign of [-1,1]){
          b.beam(point(mid-(s==='V'?0:sign*.065),.654),point(mid+sign*.064,.912),.034,c);
        }
      }
    }
  }
}

export function hands(b,minutes,station=false){
  const hour=minutes*tau/720,minute=minutes*tau/60;
  for(const [a,r,d,z] of [[hour,.569,.087,.103],[minute,.879,.068,.151]]){
    const c=station?0x222a28:gold;
    const pt=(h,s=0)=>[h*sin(a)+s*cos(a),h*cos(a)-s*sin(a),z];
    b.beam(pt(-.18),pt(r),d,c,.052);
    if(!station){
      const pose=pt(r*.79);
      disc(b,...pose,d*1.25,bronze,0,6);
      b.tri(pt(r-.166,-.083),pt(r-.166,.083),pt(r+.093),c);
    }
  }
  if(station){
    const a=minutes*tau;
    const p=h=>[h*sin(a),h*cos(a),.199];
    b.beam(p(-.211),p(.758),.043,0xdf4437);
    disc(b,...p(.758),.124,0xe33326,0,12);
  }
  disc(b,0,0,.222,.086,station?0xc43f31:gold,0,12);
}
