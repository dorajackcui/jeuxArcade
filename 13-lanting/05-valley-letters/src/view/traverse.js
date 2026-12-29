// A continuous tracking shot on the same projection as Mürren / twin.
// Distances are metres. The transport clock advances faster than the wind,
// river and animal animations. Chapter markers only index the timeline.
import {clamp,lerp,smooth,vecMix} from '../core/math.js';
import {lightAt} from '../time/light.js';
import {journey} from '../rail/service.js';

export const stops=[
  [0,'谷底钟楼','Lauterbrunnen','cover'],
  [21,'谷底车站','Talstation','streetLT'],
  [65,'山林换乘站','Grütschalp','loggia'],
  [102,'铁桥上游','Staubbach','base'],
  [123,'温特雷格','Winteregg','double'],
  [143,'高山牧道','Höhenweg','ravine'],
  [190,'米伦车站','Mürren BLM','squareM'],
  [202,'米伦村心','Mürren','twin']
];
const duration=216;
const rate=12;
const schedule=[
  [0,-121],[24,29],[27,44],[32,67],[58,225],[65,263],[68,277],
  [74,334],[78,352],[93,439],[107,520],[112,541],[118,578],[125,616],
  [129,638],[134,677],[139,702],[146,744],[153,780],[168,861],[186,957],
  [193,990],[197,1013],[201,1040],[216,1130]
];
// Hermite tangents shared by the two sides of each timing mark.
function serviceTime(t){
  const i=Math.max(1,schedule.findIndex(([v])=>v>=t));
  const a=schedule[i-1],b=schedule[i];
  const h=b[0]-a[0],f=clamp((t-a[0])/h);
  const pace=k=>{
    const p=schedule[Math.max(0,k-1)],q=schedule[Math.min(schedule.length-1,k+1)];
    return (q[1]-p[1])/(q[0]-p[0]);
  };
  return lerp(a[1],b[1],f*f*(3-2*f))+h*f*(1-f)*((1-f)*pace(i-1)-f*pace(i));
}

function points(t,list){
  for(let i=1;i<list.length;i++){
    const [a,...from]=list[i-1], [b,...to]=list[i];
    if(t<=b)return vecMix(from,to,clamp((t-a)/(b-a)));
  }
  return list.at(-1).slice(1);
}
function guide(g,t){
  if(t<26)return points(t,[
    [2,4,802,-1268],[5,6,799,-1312],[9,-16,795,-1429],
    [13,-60,798,-1566],[18,-78,803,-1746],[22,-70,803,-1870],
    [24,-82,805,-1917],[26,-98.3,806,-1939.491]
  ]);
  const phase=serviceTime(t);
  const [a,b,c]=g.way.route.stops;
  const landing=g.line.locate(journey(phase,35,275,0,g.line.length,12,17).s);
  landing[1]-=8;
  const s=phase<=647?journey(phase,337,629,a,b).s:journey(phase,678,997,b,c).s;
  const track=g.way.main.locate(s);track[1]+=4.1;
  if(t<76)return vecMix(landing,track,smooth(66,75,t));
  if(t>194){
    const {x,y,z}=g.frames.twin;
    const lane=points(t,[
      [194,...track],[197,-861,1640,1955],[200,-885,1644,2008],
      [204,-925,1646,2105],[208,-965,1647,2203],[211,x,y,z]
    ]);
    return vecMix(track,lane,smooth(194,196,t));
  }
  // Let the terrace enter the field while the down train is pulling in.
  const terrace=smooth(123,131,t)*smooth(140,131,t);
  const cows=smooth(140,146,t)*smooth(152,146,t);
  return [track[0]+12*terrace+10*cows,track[1]+2*terrace,track[2]+10*terrace-5*cows];
}
export function traverse(g){
  const chapters=stops.map(q=>q[0]);
  const track=stops.map(([start,title,local,camera],n)=>({
    start,title,local,camera,n,chapter:n,id:'glide-'+n,sky:'clear',
    end:chapters[n+1]??duration,length:(chapters[n+1]??duration)-start
  }));
  const poses=Array.from({length:duration*rate+1},(_,i)=>guide(g,i/rate));
  // Smooth the camera, never the train. The lens takes the chord of a
  // bend so it doesn't shake at the cable towers or pivot at turnouts.
  const grab=(a,i)=>a[clamp(i,0,a.length-1)];
  const sigma=rate*1.35,half=Math.ceil(3.75*sigma);
  const weights=Array.from({length:2*half+1},(_,i)=>Math.exp(-.5*((i-half)/sigma)**2));
  const total=weights.reduce((a,b)=>a+b);
  const anchors=poses.map((_,i)=>{
    const value=[0,0,0];
    for(let j=0;j<weights.length;j++){
      const p=grab(poses,i-half+j);
      for(let k=0;k<3;k++)value[k]+=p[k]*(weights[j]/total);
    }
    return value;
  });
  const ref=g.frames.twin;
  function sample(time){
    const t=clamp(time,0,duration),v=t*rate,i=Math.floor(v),u=v-i;
    const a=grab(anchors,i-1),b=grab(anchors,i),c=grab(anchors,i+1),d=grab(anchors,i+2);
    const [x,y,z]=b.map((p,j)=>p+.5*u*(c[j]-a[j]+u*(2*a[j]-5*p+4*c[j]-d[j]+u*(3*(p-c[j])+d[j]-a[j]))));
    const view=t>=duration?{...ref}:{...ref,x,y,z};
    const hours=lerp(16.32,18.77,smooth(0,214,t));
    const shot=track.find(s=>t<s.end)||track.at(-1);
    return {view,clock:t+3.25,hours,phase:serviceTime(t),time:t,shot,u:(t-shot.start)/shot.length};
  }
  function prepare(t){
    const q=sample(t);
    q.gear=lightAt(q.hours);
    Object.assign(g.cfg,q.gear);
    Object.assign(g.cameraState,q.view);
    g.serviceTime=q.phase;g.minutes=q.hours*60;
    return q;
  }
  function draw(t,w,h){
    if(w&&h)g.setFrameSize(w,h);
    const q=prepare(t);
    g.draw(q.clock);
    return q;
  }
  return {duration,track,chapters,sample,prepare,draw,continuous:true};
}

// The travelling edition uses the original viewer's transport controls.
export const chapters=stops.map(([,title,local])=>[title,local]);
export {traverse as screening};
