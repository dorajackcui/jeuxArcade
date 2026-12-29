// Arriving on foot from the river. A view through the fence to the
// shuttered hotel, a lamp, a yellow box and the little church square.
import {district} from '../core/district.js';
import {dynamicProp} from '../core/batches.js';
import {random,tint} from '../core/geometry.js';
import {viewDistance} from '../core/spatial.js';
import {max,deg,PI,ceil,floor} from '../core/math.js';
import {stair,geraniums,furnish,flowerbed,hedge,railFence,lowWall,label,postbox,roadLamp,
  yellowSign,trailPost,seat,well,pole,flag} from './street.js';

const flags=[
  [8.94,-1283.1,6.23,2.17,178],
  [14.65,-1370.04,5.26,1.96,136],
  [-47.6,-1341.7,7.4,2.238,145]
];
const grounds=[
  [9.2,-1278.6,4.4,.92,74,0xe34d41],
  [-2.24,-1276.88,3.44,.85,71,0xec5940],
  [6.03,-1251.33,2.58,1.17,67,0xe17c99],
  [1.94,-1249.91,5.28,1.34,69,0xdc4531],
  [-3.71,-1250.6,2.92,1.21,51,0xeeb835],
  [11.61,-1258.27,1.28,5.83,87,0xec964b],
  [4.68,-1283.39,3.03,.78,47,0xc14449],
  [14.14,-1282.68,3.32,.93,68,0xe65a45]
];

function square(b,ctx,lod){
  const {atlas}=ctx;
  const at=(x,z,a,fn,s=1)=>furnish(b,atlas,x,z,a,fn,s);
  for(const [x,z,h] of [flags[0]])at(x,z,0,t=>pole(t,h));
  at(-.74,-1283.28,151,postbox,1.24);
  at(-3.55,-1283.62,159,t=>trailPost(t,'KIRCHE',[
    [1,'STAUBBACH'],[1,'BAHNHOF'],[-1,'WENGEN',true]
  ],lod),.935);
  at(5.13,-1281.64,0,roadLamp);
  at(13.74,-1275.85,0,roadLamp,.93);
  at(-6.48,-1268.13,0,roadLamp,.879);
  at(1.36,-1247.16,0,roadLamp,.85);
  at(8.72,-1249.85,26,seat);
  at(-1.21,-1247.9,-4,seat);
  at(-4.46,-1248.26,5,seat);
  at(7.55,-1277.5,184,seat,1.073);
  at(13.18,-1280.4,182,seat,1.12);
  at(16.1,-1271.05,95,seat);
  at(-6.84,-1285,105,well,.875);
  lowWall(b,atlas,[[3.25,-1284.04],[4.2,-1283.95],[9.8,-1284.36],[16.43,-1284.79],[18,-1281.7],[18.58,-1276]],.64,lod);
  railFence(b,atlas,[[18.58,-1276],[18.69,-1266],[18.63,-1259],[17.97,-1251],[15.6,-1246.2]],'larch',.97,lod);
  railFence(b,atlas,[[15.6,-1246.2],[10,-1244],[2.56,-1244.2],[-2.2,-1244.8]],'garden',.87,lod);
  railFence(b,atlas,[[-4.74,-1245.1],[-8.7,-1246],[-10,-1250],[-10,-1256.9]],'larch',.91,lod);
  if(lod>1)return;
  for(let i=0;i<grounds.length;i++){
    const [x,z,w,d,n,c]=grounds[i];
    flowerbed(b,ctx,x,z,w,d,n,527+i,c,lod);
  }
  for(const path of [
    [[-3.6,-1250.9],[-.32,-1250.68],[2.75,-1250.1],[4.18,-1250.09]],
    [[16.36,-1277.2],[16.12,-1274.3]],
    [[13.62,-1283.21],[15.78,-1282.6],[16.94,-1280.1]],
    [[3.3,-1283.57],[4.13,-1283.21],[8.2,-1283.62]]
  ])hedge(b,ctx,path,.787,62,lod);
  // The poster case has a small brass hood and two folded notices.
  at(-3.21,-1277.43,154,t=>{
    t.box(0,1.64,0,1.461,1.254,.155,0x694333);
    for(const s of [-1,1]){
      t.box(s*.51,.398,0,.118,1.673,.157,0x674331);
      t.box(s*.31,1.61,.098,.472,.696,.032,0xf1dfbe);
      for(let j=0;j<6;j++)t.box(s*.31,1.82-.063*j,.124,.37-.056*(j%3),.028,.015,0x89775d);
      t.box(s*.442,2.291,0,.921,.124,.632,0x4c3931,0,0,-s*.226);
    }
    label(t,'KIRCHE',0,2.083,.138,.132);
  });
}
function hillside(b,ctx,lod){
  const {atlas}=ctx;
  const rng=random(58911);
  // Open-air landings set the chalets firmly on the slope. The stone
  // stair draws the eye up from the bridge to the inn on the right.
  for(const [x,y,z,length] of [[-11.99,796.343,-1345.41,15.41],[-5.82,795.817,-1329.07,11.73]]){
    const n=ceil(length/1.257);
    const depth=(s)=>max(.52,y-atlas.height(x+.21,s)+.725);
    const front=x+.607;
    b.box(x-1.597,y-.242,z,4.154,.399,length,0x846f57);
    b.box(x-1.569,y-.064,z,4.173,.108,length+.066,0xb19469);
    for(let j=0;j<n;j++){
      const a=z+length*((j+.5)/n-.5),h=depth(a)+.331;
      b.box(x-.952,y-.117-h*.5,a,2.97,h,length/n+.03,tint(0x948675,.91+.217*rng()));
      b.box(x+.182,y-.054,a,.877,.161,length/n,.81>rng()?0xb4a182:0xa39785);
      if(!lod)for(let k=0;k<h/.38;k++){
        b.box(x+.593,y-.297-k*.383,a,.168,.368,length/n-.016,tint(0x8e7767,.785+.286*rng()));
      }
    }
    const bottom=z-length*.5,top=z+length*.5;
    const back=bottom+(x<-10?3.69:6.81);
    for(const [u,v] of [[bottom,back-1.19],[back+1.19,top]])
      railFence(b,atlas,[[front,u,y],[front,v,y]],'garden',.953,lod);
    for(const u of [bottom,top])railFence(b,atlas,[[x-2.12,u,y],[front,u,y]],'larch',.95,lod);
    for(const s of [bottom+1.29,top-1.48]){
      if(lod<1)b.at(front+.23,y+.941,s,PI*.5,1,p=>geraniums(p,1.736,164+floor(x*s),true));
    }
  }
  stair(b,atlas,[-1.62,atlas.height(-1.62,-1356.69)+.043,-1356.69],[-11.71,796.352,-1349.43],1.74,{lod});
  stair(b,atlas,[-.56,atlas.height(-.56,-1328.14),-1328.14],[-5.54,795.822,-1328.14],1.49,{lod});
  if(lod)return;
  for(const [x,z] of [[-11.7,-1347.72],[-5.8,-1330.67]])b.at(x,x<-10?796.34:795.82,z,0,.866,roadLamp);
  hedge(b,ctx,[[-1.91,-1354.9],[-4.87,-1352.61],[-8.39,-1350.29],[-10.6,-1348.25],[-10.83,-1344.75]],1.143,298,lod);
  flowerbed(b,ctx,-5.92,-1350.12,10.76,1.18,115,86,0xea6143,lod,.634);
  flowerbed(b,ctx,-6.62,-1340.38,2.16,3.02,92,87,0xffbf36,lod);
  flowerbed(b,ctx,-1.99,-1330.56,2.8,1.81,78,88,0xd34c4c,lod);
  hedge(b,ctx,[[-10.83,-1344.75],[-9.361,-1342.3],[-7.73,-1337.72]],1.47,294,lod);
  hedge(b,ctx,[[-5.32,-1324.15],[-7.96,-1321.96],[-11.92,-1319.2]],1.296,295,lod);
}
function promenade(b,ctx,lod){
  const {atlas}=ctx;
  const at=(x,z,a,fn,s=1)=>furnish(b,atlas,x,z,a,fn,s);
  const line=[[7.41,-1355.62],[5.219,-1345.6],[4.41,-1329.11],[2.78,-1306.48],[-2.29,-1292.31],[-6.72,-1285.3]];
  railFence(b,atlas,line,'larch',1,lod);
  railFence(b,atlas,[[-.64,-1346.72],[-2.03,-1332.9],[-2.35,-1329.32]],'garden',.91,lod);
  railFence(b,atlas,[[-2.74,-1326.96],[-3.18,-1315.95]],'garden',.91,lod);
  railFence(b,atlas,[[-6.94,-1302.7],[-10.37,-1291.95],[-15.96,-1282.64]],'larch',1,lod);
  railFence(b,atlas,[[11.99,-1347.92],[11.88,-1331.54],[11.14,-1317.9],[14.9,-1305.22],[15.73,-1295.57],[16.71,-1288]],'wire',.86,lod);
  railFence(b,atlas,[[24.8,-1357.84],[22.2,-1344.7],[23.46,-1322.7],[27.48,-1297.9]],'larch',.865,lod);
  // Pasture gate in the foreground of the view from the eastern bank.
  railFence(b,atlas,[[.79,-1398.53],[8.49,-1397.2],[17.6,-1398.5],[33.4,-1403.06],[43.93,-1410.1]],'wire',1,lod);
  railFence(b,atlas,[[6.48,-1379.25],[1.9,-1382.46],[-10.05,-1394.7]],'garden',.82,lod);
  for(const [x,z] of [[5.74,-1351.26],[-2.22,-1331.89],[1.3,-1302.61],[-9.27,-1289.11],[9.74,-1372.58],
    [53.33,-1357.28],[-32.83,-1301.46],[-42.08,-1347.11],[-67.09,-1322.36]])at(x,z,0,roadLamp,.926);
  at(8.02,-1359,137,yellowSign,.87);
  at(6.91,-1344.61,68,seat);
  at(6.44,-1347,68,seat);
  at(22.38,-1317.22,95,seat);
  for(const [x,z,h] of flags.slice(1))at(x,z,0,t=>pole(t,h));
  if(lod>1)return;
  for(const path of [
    [[6,-1350],[4.916,-1343],[4.87,-1337.81]],
    [[5,-1323],[4.17,-1313],[3.41,-1307],[.078,-1297.1]],
    [[23.21,-1368.53],[16.4,-1371.23],[13.1,-1374.01],[10.78,-1377.6]],
    [[-2.12,-1325.93],[-2.69,-1321.9],[-5.72,-1312.34]],
    [[-10.09,-1320.61],[-14.87,-1323.25]],
    [[15,-1287.11],[8.7,-1286.13],[5.9,-1285.56]]
  ])hedge(b,ctx,path,.963,792,lod);
  for(const [x,z,w,d,c] of [[-5.74,-1354.68,6.41,1.1,0xe37c87],[-4.49,-1324.5,1.2,5.89,0xe5362d],
    [4.98,-1313.37,.85,6.66,0xf6bc31],[26.61,-1375.95,5.19,1.66,0xe16155],
    [18.74,-1364.56,3.1,.87,0xe3c7d5],[-19,-1303.1,7.3,1.413,0xb66b8c]]){
    flowerbed(b,ctx,x,z,w,d,47,Math.floor(x*231),c,lod);
  }
}

export function kirchweg(ctx){
  const rows=[{x:3,y:796,z:-1263,radius:31,build:square},
    {x:-8,y:793,z:-1348,radius:27,build:hillside},
    {x:-9,y:793,z:-1343,radius:98,build:promenade}];
  const blocks=district(ctx,'churchyard',rows,(b,row,l)=>row.build(b,ctx,l),
    {step:37,cutoffs:[83,12],limit:1070,memory:13,shadows:2});
  const cloth=dynamicProp(ctx,'River and bell tower flags',4286,false);
  function draw(view,t){
    blocks.draw(view,t);
    cloth.draw(b=>{
      for(const [x,z,h,w,a] of flags){
        const y=ctx.atlas.height(x,z)+h-.094;
        if(viewDistance(view,x,y,z)>847)continue;
        b.at(x,y,z,a*deg,1,p=>flag(p,t,ctx.cfg.wind,w,a*deg));
      }
    });
  }
  return {draw};
}
