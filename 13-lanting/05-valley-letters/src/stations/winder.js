// Winding house on the mountain. A high north light leaves the drive
// wheel visible, and the west door opens onto the old mail platform.
import {PI} from '../core/math.js';
import {parcel,crate,inlay} from '../town/street.js';
import {pair,ink,cream,pine,teal,wood,cedar,bark,iron,grey,pewter,
  board,vent,wallLamp,counter,woodWall} from './kit.js';
import {deck} from './portico.js';
import {safetyRail} from './platform.js';
import {door} from './houses.js';

const redOxide=0xa53f29,moss=0x3c5b51,chalk=0xd7c7a9;
const Q=PI*.5;
function freightDock(b,lod){
  deck(b,lod,2.277,-8.546,17.997,-2.336,.337,{base:-2.482,c:0x9b8a74});
  safetyRail(b,lod,10.208,.349,-2.573,15.413,1.083,moss);
  b.box(10.21,1.46,-2.578,15.409,.088,.108,pewter);
  b.at(17.824,.333,-4.735,Q,1,t=>safetyRail(t,lod,0,0,0,4.344,1.078,moss));
  if(!lod){
    for(const x of [3.284,7.868,12.698]){
      b.box(x,.93,-2.529,.874,.409,.091,redOxide);
      b.box(x,.918,-2.581,.757,.123,.021,cream);
    }
    b.at(13.172,.342,-4.768,.023,1,t=>crate(t,1.644,.906,1.427));
    b.at(12.139,.341,-3.601,-.087,1,t=>crate(t,1.187,.57,.974));
    b.at(13.39,1.251,-4.695,.032,1,t=>parcel(t,.816,.464,.765));
    b.at(12.765,1.251,-4.575,-.116,1,t=>parcel(t,.388,.361,.504));
    b.at(4.009,.342,-5.477,.02,1,t=>crate(t,1.271,.721,.866));
    b.at(4.226,1.066,-5.517,-.133,1,t=>parcel(t,.584,.296,.446));
  }
}
function serviceHall(b,lod){
  const x=10.982,z=-14.207,w=13.972,d=15.486;
  b.box(x,1.489,z,w,10.721,d,0x75695a);
  b.box(x,3.576,z,w+.074,6.831,d+.081,0xb39270);
  b.box(x,1.868,z,w+.112,3.695,d+.115,chalk);
  b.box(x,3.664,z,w+.454,.26,d+.471,wood);
  b.box(x,7.088,z,w+.612,.361,d+.662,moss);
  b.box(x,7.316,z,w+.66,.142,d+.731,pewter);
  for(const i of [0,1,2,3]){
    const ww=i%2?d:w,dd=i%2?w:d;
    b.at(x,0,z,i*Q,1,t=>t.at(0,0,dd*.5+.088,0,1,r=>{
      woodWall(r,lod,0,5.446,0,ww+.19,3.001,cedar,true,911+i);
      for(const s of pair){
        const x=ww*.232*s;
        counter(r,lod,x,5.481,.051,ww*.414,1.637,false,bark);
        if(lod<2){
          r.box(x,6.365,.227,ww*.44,.127,.476,wood);
          r.box(x,6.453,.267,ww*.444,.057,.49,grey);
          r.box(ww*.493*s,3.865,.099,.201,6.013,.137,wood);
        }
      }
      r.box(0,5.354,.099,.276,2.997,.184,wood);
      if(i===0){
        door(r,lod,-4.786,.339,.041,1.361,2.389,teal);
        board(r,lod,'POST',-4.797,3.177,.271,.239,{background:teal});
        r.box(-.711,1.818,.103,4.297,2.944,.18,bark);
        inlay(r,-.711,1.846,.199,4.072,2.766,moss);
        for(const s of pair){
          const u=-.711+s;
          r.box(u,2.364,.224,1.889,.644,.078,wood);
          counter(r,lod,u,2.36,.209,1.849,.651,true,iron);
          r.box(u,.896,.246,1.972,.137,.099,teal);
          r.box(-.719+s*.151,1.553,.271,.063,.359,.143,grey);
          r.beam([u-s*.912,.763,.213],[u+s*.968,1.998,.219],.063,ink);
        }
        r.box(-.711,1.829,.231,.094,2.917,.061,iron);
        counter(r,lod,4.273,2.299,.05,4.331,1.326,true,wood);
        if(lod<2)for(const x of [-6.111,-3.227,1.819,6.555])wallLamp(r,x,2.678,.159,.921,lod);
      }else for(const x of [-.331*ww,0,.331*ww]){
        vent(r,x,2.044,.113,ww*.217,1.291,lod);
        if(lod<2)r.box(x,1.264,.209,ww*.23,.101,.416,grey);
      }
    }));
  }
  // A narrow iron gallery faces the cargo tram.
  b.box(10.93,3.826,-5.976,14.13,.148,1.291,moss);
  safetyRail(b,lod,10.943,3.837,-5.382,13.811,1.1,moss);
  b.at(4.197,3.847,-5.946,Q,1,t=>safetyRail(t,lod,0,0,0,1.242,1.104,moss));
  if(lod<2)for(const x of [4.388,6.669,9.42,12.66,15.17,17.522]){
    b.beam([x,3.023,-6.385],[x,3.812,-5.276],.097,moss);
    b.box(x,3.702,-5.821,.094,.147,1.291,iron);
  }
  b.box(11.033,3.764,-5.261,14.237,.123,.142,ink);
  if(!lod){
    b.at(10.87,4.328,-5.291,0,1,t=>board(t,lod,'BERGPOST',0,0,0,.282,{width:3.776,background:pine}));
    for(let i=0;i<8;i++)b.box(15.061,1.122+.277*i,-6.194,.063,.087,.222,grey);
  }
}

function highRoof(b,lod){
  // Slope the cover along the cable and keep a full band of daylight
  // alongside the red wheel. The west end faces the mountain path.
  const mid=10.375,wide=17.496,depth=17.187;
  const h=x=>16.365-.205*(x-mid);
  const a=2.318,c=17.857;
  const w=c-a;
  const inkGreen=0x264b45;
  for(const z of [-21.566,-6.792]){
    const dir=z<-16?-1:1;
    for(const x of [a,a+w*.343,a+w*.672,c]){
      const t=h(x);
      const ext=x===a;
      b.box(x,(t+(ext?.261:7.216))*.5,z,.327,t-(ext?.241:7.01),.361,moss);
      if(ext){
        b.box(x,.294,z,.726,2.79,.73,0x827c6d);
        b.box(x,4.476,z,.418,5.616,.39,inkGreen);
        b.beam([x,3.487,z],[4.251,6.356,z],.252,moss);
      }
      for(const k of pair){
        if(x+k*1.81<a-.368||x+k*1.81>c+.367)continue;
        b.beam([x,t-3.094,z],[x+k*2.421,h(x+k*2.421)-.641,z],.184,moss);
        if(!lod)b.box(x,t-3,z,.432,.314,.421,grey);
      }
      if(lod<2)b.box(x,7.66,z,.493,.271,.488,iron);
    }
    b.beam([a-.652,h(a-.65)-.472,z],[c+.631,h(c+.631)-.472,z],.431,wood);
    b.beam([a-.172,h(a-.172)-1.383,z],[c+.137,h(c+.137)-1.383,z],.217,moss);
    b.box((a+c)/2,7.398,z,w+.43,.307,.328,moss);
    b.box((a+c)/2,8.653,z,w+.47,.217,.37,wood);
    if(lod<2){
      for(let i=0;i<13;i++){
        const x=a+i*w/13,u=a+(i+1)*w/13;
        b.beam([x,h(x)-1.392,z],[u,h(u)-.451,z],.096,teal);
        b.box((x+u)*.5,8.167,z,.121,1.177,.131,redOxide);
      }
    }
    b.at(9.811,8.207,z+.256*dir,dir>0?0:PI,1,t=>{
      board(t,lod,'GRÜTSCHALP',0,0,0,.607,{width:7.879,background:pine});
    });
  }
  for(const x of [a,c]){
    b.box(x,h(x)-.499,-14.22,.336,.44,15.802,wood);
    b.box(x,h(x)-1.312,-14.223,.219,.228,14.912,moss);
    b.box(x,7.418,-14.176,.296,.367,14.921,moss);
    if(x===c)continue;
    // Closed on the windward side. A larch screen shades the
    // machinery without more small windows in the silhouette.
    for(let j=0;j<5;j++){
      const z=-19.991+j*2.96;
      b.at(x,0,z,-Q,1,t=>{
        woodWall(t,lod,0,10.642,.081,2.984,6.297,wood);
        t.box(1.422,12.299,.178,.151,9.739,.237,greenish);
        counter(t,lod,.022,12.58,.154,2.656,1.27,false,bark);
        if(!lod)vent(t,0,9.933,.117,1.83,.753,lod,moss);
      });
      b.beam([x,h(x)-.467,z-1.444],[x,h(x)-1.314,z+1.444],.125,moss);
    }
    b.box(x,13.843,-14.212,.581,.261,15.244,grey);
    b.box(x,8.166,-14.203,.477,1.017,15.064,cedar);
  }
  b.pose(mid,16.365,-14.188,0,0,-Math.atan(.205),1,t=>{
    t.box(0,-.175,0,wide,.38,depth,wood);
    t.box(0,.059,0,wide+.28,.111,depth+.26,0x58625c);
    for(const s of pair){
      t.box(0,-.071,s*depth*.496,wide+.292,.522,.192,bark);
      t.box(0,.167,s*depth*.498,wide+.32,.144,.263,pewter);
      t.box(s*wide*.499,.068,0,.246,.337,depth+.235,grey);
    }
    if(!lod)for(let i=-10;i<=10;i++)t.box(0,.142,i*.799,wide+.17,.062,.057,0x7c7e6f);
    if(lod<2)for(let i=-3;i<=3;i++){
      t.box(i*2.364,-.398,0,.192,.272,depth-.116,cedar);
      t.box(0,-.394,i*2.412,wide-.217,.288,.172,bark);
    }
  });
}
const greenish=0x487168;

export function upperEngine({ctx,frames,sites,add}){
  const s=sites.loggia;
  add('Bergpost',s,(b,c,lod)=>{
    freightDock(b,lod);
    serviceHall(b,lod);
    highRoof(b,lod);
  },null,[10.898,8.733,-14.01],17,19);
  Object.assign(frames,{
    driveGr:s.camera([22.422,10.511,-22.921],[12.843,12.683,-14.224],44.7),
    sideGr:s.camera([7.659,2.037,-2.803],[11.793,2.576,-6.77],52.3),
    switchGr:s.camera([19.049,2.228,6.73],[4.936,2.428,7.143],42.31),
    handGr:s.camera([15.44,2.177,5.26],[9.32,1.086,.75],58.3),
    swingGr:s.camera([7.572,3.234,3.773],[2.813,1.423,.474],48.52)
  });
}
