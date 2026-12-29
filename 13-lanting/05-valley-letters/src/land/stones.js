import {tau,cos,sin} from '../core/math.js';
import {tint} from '../core/geometry.js';

// A broken, broad lower plane with one or two eroded bevels. No local
// random state shared with house or tree placement.
export function boulder(b,rng,x,y,z,r,h,d,c,moss=0,n=6){
  const a=tau*rng(),phase=a+.29;
  const low=[],mid=[],high=[];
  const dx=.17*r*cos(phase),dz=.3*d*sin(phase);
  const s=.944+.08*rng();
  for(let i=0;i<n;i++){
    const t=a+i*tau/n;
    const col=.81+.33*rng(),u=r*cos(t)*col,v=d*sin(t)*col;
    low.push([x+u*.87,y-.88*h,z+v*.87]);
    mid.push([x+u,y+h*(.08+.427*rng()),z+v]);
    const k=.42+rng()*.37;
    high.push([x+u*k+dx,y+h*(.723+.277*rng()),z+v*k+dz]);
  }
  const crown=[x+dx,y+s*h,z+dz];
  for(let i=0;i<n;i++){
    const j=(i+1)%n;
    const shade=tint(c,.615+.383*rng());
    b.quad(low[i],low[j],mid[j],mid[i],shade);
    const cap=moss&&rng()<.394?moss:c;
    b.quad(mid[i],mid[j],high[j],high[i],tint(cap,.778+.295*rng()));
    b.tri(high[i],high[j],crown,tint(moss||c,.947+.215*rng()));
  }
}
