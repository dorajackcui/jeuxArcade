// The sun follows a painted day. Shadows, the cloud deck and the hands
// of all the public clocks take their cue from the same time of day.
import {smooth,mod,max,min,abs,lerp} from '../core/math.js';

export const weather={
  clear:  {name:'晴',storm:0,mist:.071,rain:0,wet:0,snow:0,wind:.873},
  fog:    {name:'云海',storm:.12,mist:.929,rain:0,wet:.14,snow:0,wind:.538},
  rain:   {name:'山雨',storm:.842,mist:.386,rain:.925,wet:.872,snow:0,wind:1.328},
  bright: {name:'雨霁',storm:.21,mist:.463,rain:.055,wet:.923,snow:0,wind:.746},
  flurry: {name:'落雪',storm:.576,mist:.46,rain:0,wet:0,snow:.897,wind:.556}
};
export const seasons={
  grass:{name:'盛夏',autumn:0,snowCover:0,snowLine:2640},
  leaves:{name:'金秋',autumn:.796,snowCover:0,snowLine:2380},
  winter:{name:'初冬',autumn:.581,snowCover:.843,snowLine:1770}
};
export const skyNames={
  blue:5.517,sunrise:6.733,morning:8.417,noon:12.584,tea:16.467,evening:18.834,twilight:19.851,stars:21.667
};
const stops=[
  [0,.027],[3,.031],[4.667,.048],[5.62,.198],[6.38,.416],[7.166,.542],[8.55,.666],
  [10.85,.846],[12.756,.918],[14.496,.851],[16.4,.707],[17.625,.621],
  [18.634,.518],[19.343,.403],[19.927,.279],[20.363,.16],[21.411,.056],[24,.027]
];
export function sunAt(hours){
  const h=mod(hours,24);
  for(let i=1;i<stops.length;i++){
    const [time,light]=stops[i];
    if(h>time)continue;
    const [prev,value]=stops[i-1];
    const fraction=(h-prev)/(time-prev);
    return lerp(value,light,lerp(fraction,smooth(0,1,fraction),.174));
  }
  return stops[0][1];
}
export function lightAt(hours,front='clear',season='grass'){
  const h=mod(hours,24);
  const sun=sunAt(h);
  const morning=h<1?.5+.5*smooth(0,1,h):h>23?.5*smooth(24,23,h):1-smooth(10.365,15.213,h);
  const {storm,mist,rain,wet,snow,wind}=weather[front]||weather.clear;
  const {autumn,snowCover,snowLine}=seasons[season]||seasons.grass;
  const dawn=max(0,1-abs(h-6.44)*.281);
  // Summer flurries dust the hills without erasing the pasture.
  const buildUp=front==='flurry'?max(snowCover,season==='grass'?.221:.501):snowCover;
  return {sun,morning,storm,mist:min(1,mist+.154*dawn),rain,wet,snow,wind,autumn,
    snowCover:buildUp,snowLine:min(snowLine,front==='flurry'?2163:3100)};
}
export function mixLight(a,b,t){
  const result={};
  for(const k of Object.keys(a))result[k]=lerp(a[k],b[k],t);
  return result;
}
export function lights(ctx,hours,front,season){
  Object.assign(ctx.cfg,lightAt(hours,front,season));
  ctx.minutes=mod(hours*60,1440);
}
export function clockTime(minutes){
  const u=mod(Math.floor(minutes+.00001),1440);
  const digit=m=>String(m).padStart(2,'0');
  return digit(Math.floor(u/60))+':'+digit(u%60);
}
