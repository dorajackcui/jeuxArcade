// At each stop the camera sees the active leaf and the actual openings
// beyond it. The eye passes the front board at +184 and the exit at -138.
const marks = [
  // distance to the named leaf, lateral offset, height, horizontal span
  [322,0,0,265],
  [174,-5,2,232],
  [124,10,2,200],
  [96,-8,2,167],
  [79,5,1,137],
  [63,-4,1,114],
  [49,3,-1,92],
  [39,-1,1,74],
  [29,0,0,64]
].map(([d,x,y,span],i)=>[184-46*i+d,x,y,span/d]);

export function travel(t){
  const i=Math.min(7,Math.floor(t)),u=t-i;
  const a=marks[Math.max(0,i-1)],b=marks[i],c=marks[i+1],d=marks[Math.min(8,i+2)];
  return b.map((v,j)=>{
    const m=(c[j]-a[j])/2,n=(d[j]-v)/2;
    return v+(c[j]-v)*u*u*(3-2*u)+m*u*(1-u)**2-n*u*u*(1-u);
  });
}
export const travelSeconds=22;
export function progress(t){
  // Ease into a scene without stopping the dolly between neighbouring bays.
  const i=Math.floor(t),p=t-i;
  return i+.52*p+.48*p*p*(3-2*p);
}
