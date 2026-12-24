// Share the camera path between the live book and the offline film.
export const openingSeconds=6.5;
export function opening(seconds){
  const move=(a,b)=>{
    const u=Math.max(0,Math.min(1,(seconds-a)/(b-a)));
    return u*u*u*(10-15*u+6*u*u);
  };
  const abyss=1-move(.72,3.29);
  const overview=1-move(3.88,6.45);
  // Keep the front of the lid level while looking down. Follow the arc
  // around the right corner as the camera comes level with the stage.
  // Leave the bottom edge of the tower in shot as its silhouette grows.
  const zoom=1-1.03*abyss*(1-abyss);
  return {p:1,tilt:.05,yaw:-.275*abyss,overview,abyss,fold:1,zoom,close:0};
}

export const duration=48;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const smooth=t=>t*t*t*(t*(6*t-15)+10);
const fade=(t,a,b)=>smooth(clamp((t-a)/(b-a),0,1));
export function descent(t){
  const walk=clamp((t-openingSeconds)/4.75,0,8),u=walk%1;
  return 1+Math.floor(walk)+.17*u+.83*smooth(u);
}
export function tour(t){
  const shot=opening(Math.min(openingSeconds,t));
  if(t>openingSeconds){
    const sway=fade(t,openingSeconds,8.95)*(1-fade(t,42,45.5));
    shot.p=descent(t);
    shot.yaw+=.043*sway*Math.sin((t-openingSeconds)*.62);
    shot.tilt+=.013*sway*Math.sin((t-openingSeconds)*.35);
    shot.zoom+=.027*fade(t,openingSeconds,10)+.038*fade(t,43,47.5);
  }
  return shot;
}
// Match the time on the easing curve when joining partway through a circle.
export function atCircle(p){
  let lo=openingSeconds,hi=lo+8*4.75;
  for(let i=0;i<22;i++){
    const t=(lo+hi)*.5;
    if(descent(t)<p)lo=t;else hi=t;
  }
  return lo;
}
