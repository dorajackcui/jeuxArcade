// At each stop the camera sees the active leaf and the actual openings
// beyond it. The eye passes the front board at +184 and the exit at -138.
const marks = [
  // distance to the named leaf, lateral offset, height, horizontal span
  [445,0,0,371],
  [185,0,2,356],
  [83,-4,3,337],
  [72,6,2,298],
  [69,-5,1,254],
  [71,4,2,210],
  [61,-3,0,165],
  [57,2,1,144],
  [44,0,0,89]
].map(([d,x,y,span],i)=>[184-46*i+d,x,y,span/d]);

export function travel(t){
  const i=Math.min(7,Math.floor(t)),u=t-i;
  const a=marks[Math.max(0,i-1)],b=marks[i],c=marks[i+1],d=marks[Math.min(8,i+2)];
  return b.map((v,j)=>{
    const m=(c[j]-a[j])/2,n=(d[j]-v)/2;
    return v+(c[j]-v)*u*u*(3-2*u)+m*u*(1-u)**2-n*u*u*(1-u);
  });
}
export const travelSeconds=32;
export const openingSeconds=6.5;
// The first two beats close the pleats and then turn the assembled book.
// The front view ends at the exact scale and lens of the first dolly mark.
export function opening(seconds){
  const move=(a,b)=>{
    const x=Math.max(0,Math.min(1,(seconds-a)/(b-a)));
    return x*x*x*(10-15*x+6*x*x);
  };
  const gather=move(.75,3.16),turn=move(3.56,6.32);
  return {
    apart:1-gather,
    yaw:(.91-.19*gather)*(1-turn),
    pitch:(.44-.03*gather)*(1-turn),
    zoom:1-(1-360*445/443.5/371)*turn
  };
}
export function progress(t){
  // Ease into a scene without stopping the dolly between neighbouring bays.
  const i=Math.floor(t),p=t-i;
  return i+.52*p+.48*p*p*(3-2*p);
}
