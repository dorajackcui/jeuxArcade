export const {sin,cos,atan2,hypot,max,min,abs,floor,ceil,round,sqrt,PI}=Math;
export const tau=2*PI;
export const deg=PI/180;
export const lerp=(a,b,u)=>a+(b-a)*u;
export const clamp=(v,lo=0,hi=1)=>min(hi,max(lo,v));
export const mod=(a,n)=>((a%n)+n)%n;
export const ramp=(a,b,v)=>clamp((v-a)/(b-a));
export const ease=t=>t*t*(3-2*t);
export const smooth=(a,b,v)=>ease(ramp(a,b,v));
export const smooth5=t=>t*t*t*(10+t*(6*t-15));
export const vecMix=(a,b,q)=>a.map((v,i)=>lerp(v,b[i],q));
export function segmentDistance(x,z,x1,z1,x2,z2){
  const u=x-x1,v=z-z1,dx=x2-x1,dz=z2-z1;
  const s=clamp((u*dx+v*dz)/max(.000001,dx*dx+dz*dz));
  return hypot(u-s*dx,v-s*dz);
}
// Stable spatial seeds let one author remove a building or add regional
// details without moving a tree or changing the other windows in the street.
export function seed2(x,z){
  let a=(Math.imul(x,73856093)^Math.imul(z,19349663))>>>0;
  a=Math.imul(a^(a>>>16),0x7feb352d);
  a=Math.imul(a^(a>>>15),0x846ca68b);
  return (a^(a>>>16))>>>0;
}
export const hash2=(x,z)=>seed2(x,z)/4294967296;
export function noise(x,z){
  const i=floor(x),j=floor(z),a=ease(x-i),b=ease(z-j);
  return lerp(lerp(hash2(i,j),hash2(i+1,j),a),lerp(hash2(i,j+1),hash2(i+1,j+1),a),b);
}
