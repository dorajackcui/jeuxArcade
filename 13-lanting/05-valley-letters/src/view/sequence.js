// Same shot list for a live journey, contact sheets and the offline film.
// A cut removes waiting time. Within a shot, time and the route run
// continuously, in either direction. Weather and time of day can be
// overridden without changing the work of the people on the platforms.
import {clamp,lerp,smooth,mod} from '../core/math.js';
import {lightAt,mixLight} from '../time/light.js';
import {frameFor,shot,drift} from './rig.js';

export const chapters=[
  ['谷底的钟','Lauterbrunnen','church','山谷还没亮，教堂的钟已经过了六点。'],
  ['离地以后','Lauterbrunnen → Grütschalp','lift','门关上的时候，车厢底下还有一只黄色的包。'],
  ['林间换车','Grütschalp','station','乘客走左边，信走右边。'],
  ['沿着水声','Staubbach','water','桥下的水，过一会儿会从教堂背后的崖顶落下来。'],
  ['一场短雨','Winteregg','winter','我们在这里等另一列车，也等雨停。'],
  ['山影靠岸','Winteregg → Mürren','village','那道新刷的白拱门后面，就是村子了。'],
  ['收信的人','Pension Erika','letter','她从早饭以后就在窗下坐着。'],
  ['灯火之间','Mürren','home','回信，明早再寄。']
];
// Seconds of screen time, clock at centre of shot, local time scale,
// painted hour, camera motion, weather transition, optional animation cue.
// Motion = orbit, crane, zoom, track, lift, pan, pitch. Angular values in degrees.
function scene(id,camera,length,mid,pace,hours,move,sky='clear',fx,extra={}){
  return {id,camera,length,mid,pace,hours,move,sky,fx,...extra};
}
export const reels=[
  [
    scene('source','cover',6,-121,.92,[6.433,6.759],[0,0,.897,0,0,2.341,-1.756],'clear',3.25),
    scene('post','postLT',3.75,-113.345,.945,6.77,[-5.3,1.67,.941,-.067,.084]),
    scene('stamp','stampLT',3.25,-109.963,.902,6.78,[0,0,.91,.034]),
    scene('falls','veil',4.5,-105,.88,6.886,[-2.31,.4,.946,.065,.079]),
    scene('departure','streetLT',3.75,-99,1,7.024,[-1.917,0,.912,-.076,.022]),
    scene('sack','shed',3.5,-86.7,1.471,7.136,[3.684,0,.994,.176])
  ],[
    scene('boarding','boardingL',4.25,9.662,.883,7.312,[1.3,0,1.052,-.083]),
    scene('guard','daybreak',3.25,33.012,1,7.32,[0,0,1,.056]),
    scene('cabin','lowerLift',4.75,49.157,.921,7.456,[-1.58,1.394,.933,.015]),
    scene('horizon','lift/platformHorizon',5.5,77.737,1.33,7.582,[0,0,1,0,0,5.18,-2.72]),
    scene('pylon','lift/spindle',4.5,94.4,1,7.725,[1.43,1.11,.924,-.026]),
    scene('passengers','lift/hats',3.5,147.571,.95,7.94,[1.93,.71,.938]),
    scene('valley','lift/ridgeMail',6,184,1.268,8.106,[-6.43,2.58,1.132,.097,-.038]),
    scene('top','lift/viewGr',4.75,264.82,1,8.249,[0,0,1,0,0,-3.114,-3.296])
  ],[
    scene('station','loggia',4.75,282.58,1,8.331,[9.53,-2.84,.92,.099]),
    scene('passage','walkGr',3.75,312.348,1,8.344,[0,0,1,-.112,0,-6.31]),
    scene('freight','mailGr',3.75,318.474,1,8.354,[0,0,.905,-.118]),
    scene('chairs','terraceGr',4.25,330.5,1,8.519,[-2.87,1.38,1.043,.081]),
    scene('out','car/frontSeat',4.75,348.417,1.12,8.619)
  ],[
    scene('curve','firstBridge',4.75,418.714,.99,9.423,[3.71,0,1.132,.131]),
    scene('bells','crest',5.5,424.317,1.108,9.461,[1.12,.21,.997,.024,0,2.42],undefined,6.61),
    scene('carriage','car/family',3.25,463.315,.97,9.71,[.9,0,.968]),
    scene('river','counterstream',3.75,529.249,.99,10.09,[-2.941,-1.99,.966,.045]),
    scene('trestle','base',6,537.112,1.037,10.152,[-4.246,1.425,1.071,.081,.033]),
    scene('pasture','car/sill',4.25,559.813,.827,10.66,[0,0,1,0,0,-3.744,-3.854]),
    scene('lamb','blacknose',3.75,588.286,1,11.09,[-1.721,0,1.035,-.196,-.151],'clear',2.268),
    scene('upland','pen',4.25,599.623,.915,11.326,[1.387,1.713,1.087,.033],['clear','bright'],6.177)
  ],[
    scene('drizzle','car/drive',5.25,606,.93,11.487,undefined,['bright','rain']),
    scene('meeting','double',5.25,637.68,1.152,11.543,[-2.884,1.373,1.025,-.015],'rain'),
    scene('fold','folding',4.75,643.981,1.364,11.557,[0,0,1.068,.036,.079],'rain'),
    scene('rain','car/sill',3.25,654.21,1,11.617,[0,0,.944,0,0,-3.624],'rain'),
    scene('together','pairs',3.75,661.813,1,12.538,[-9.164,2.748,1.051,.106],['rain','bright']),
    scene('grass','swing',5.25,671.396,1,13.79,[2.381,-1.316,.963,.049,-.021],['bright','clear']),
    scene('swing','ride',4.5,676.813,1,13.876,undefined,'clear',12.423)
  ],[
    scene('pass','ravine',4.75,737.447,1,14.815,[3.443,2.387,.969,.082],'clear'),
    scene('glimpse','car/wideSill',3.5,744.502,.919,14.866,undefined,'clear'),
    scene('green','car/frontSeat',4.75,842.27,1,15.913,undefined,'clear'),
    scene('arch','lastBridge',4.75,961.514,.943,16.857,[-3.329,0,.972,.077]),
    scene('stop','car/drive',4.25,991.03,1,17.237),
    scene('arrival','stepM',4.5,1008.921,.924,17.468,[.57,0,1.047,.081,0,4.819]),
    scene('dock','delivery',3.75,1022.6,1.36,17.642,[1.941,1.23,.926,.067])
  ],[
    scene('pickup','pickup',3.75,1036.887,.893,17.84,[0,0,.958,-.061,.036]),
    scene('walk','walkM',3.75,1067.186,.92,18.021,[.634,0,1.074,.023,0,1.818]),
    scene('stairs','stepsM',4.5,1090.29,.955,18.183,[0,0,.989,.012,.137]),
    scene('evening','squareM',4.25,1113.284,1,18.527,[-9.734,1.816,.908,.08]),
    scene('porch','destination',3.75,1126.39,.845,18.552,[1.48,.737,.952,.038]),
    scene('handover','handover',5.25,1132.337,.932,18.59,[.667,.439,.977,-.045]),
    scene('read','letter',3.75,1140.466,.96,18.701,[2.715,1.281,.923,.033])
  ],[
    scene('roof','bird/10/1.476',5,1296,.86,18.783,undefined,'clear',25.141),
    scene('village','eye',5.75,1392,.89,[18.867,19.453],[-2.263,-1.818,.938,.018]),
    scene('cat','alongside',4.75,1455.168,.864,19.532,[-2.133,1.318,1.035,.023],'clear',4.177),
    scene('windows','street',7,1487,.816,[19.664,21.649],[-9.861,3.188,1.183,-.034,.108]),
    scene('close','bank',6.25,1659,.816,21.742,[0,0,1.088,-.019,.069])
  ]
];

export function lineUp(list=reels){
  const track=[],chapters=[];
  let start=0;
  for(const [chapter,scenes] of list.entries()){
    chapters.push(start);
    for(const s of scenes){
      const n=track.length;
      track.push({...s,n,chapter,start,end:start+s.length});
      start+=s.length;
    }
  }
  const duration=start;
  const get=id=>typeof id==='string'?track.find(c=>c.id===id):track[id];
  const at=time=>{
    const c=track.find(c=>time<c.end)||track.at(-1);
    return {shot:c,u:clamp((time-c.start)/c.length)};
  };
  const key=(id,u=.5)=>{
    const q=get(id);
    if(!q)throw Error('No such shot '+id);
    return q.start+q.length*u;
  };
  return {track,chapters,duration,get,key,at};
}
export const album=lineUp();

export function cueCard(time,story=album){
  const {shot:s,u}=story.at(time);
  const delta=(u-.5)*s.length;
  const clock=(s.fx??(s.start+s.length*.5+3.25))+delta;
  const hours=Array.isArray(s.hours)?lerp(...s.hours,smooth(0,1,u)):s.hours+delta/3600;
  const gear=Array.isArray(s.sky)?mixLight(lightAt(hours,s.sky[0]),lightAt(hours,s.sky[1]),smooth(0,1,u)):lightAt(hours,s.sky);
  return {clock,gear,time,shot:s,u,hours,phase:s.mid+delta*s.pace};
}
export function screening(g,story=album){
  function prepare(time,aspect=16/9){
    const q=cueCard(time,story);
    const {clock,shot:s,gear,phase,hours,u}=q;
    Object.assign(g.cfg,gear);
    g.serviceTime=phase;g.minutes=mod(60*hours,1440);
    const travel=g.service.at(phase,clock,gear.wind);
    const p=shot(g,s.camera,travel,clock,u);
    if(!p)throw Error('Missing camera for '+s.id);
    const base=frameFor(p,aspect,s.camera,u);
    q.view=s.move?drift(base,u,s.move):base;
    Object.assign(g.cameraState,q.view);
    return q;
  }
  function draw(sec,w,h){
    if(w&&h)g.setFrameSize(w,h);
    const canvas=g.renderer.domElement;
    const q=prepare(sec,canvas.width/canvas.height);
    g.draw(q.clock);
    return q;
  }
  return {...story,prepare,draw};
}
