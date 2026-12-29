// Export numeric marks from the actual camera rigs, never hand-copy them.
import {readFileSync,writeFileSync} from 'node:fs';
import {stage} from './research/continuity.mjs';
import {readAtlas} from '../src/land/atlas.js';
import {shapeGround} from '../src/land/sculpt.js';
import {studies} from '../src/app/proof.js';

const atlas=readAtlas(new Uint8Array(readFileSync('assets/valley.zip')));
shapeGround(atlas);
const {frames}=stage(atlas);
const views={};
for(const [key,name,roi,wide] of studies){
  const camera=frames[key];
  if(!camera||!Object.values(camera).every(Number.isFinite))throw Error(key);
  views[key]={name,camera,roi,size:wide?[960,540]:[768,480]};
}
const project={
  id:'valley',name:'山谷来信',template:'suimachi',
  controls:{
    treeScale:{hint:'同时改变林木的高度与宽度，给钟楼的尖顶和露台边缘留出空间。'},
    foliageValue:{hint:'调整叶片与草的基色，检查背阴坡能否读出层次。'},
    lampGain:{hint:'改变暖窗、站灯和自发光。注意看光照落在地面的范围。'},
    wind:{hint:'观察树叶、旗帜、炊烟和吊厢的微动。需在几个时刻复查。'},
    eaveDepth:{hint:'改变木屋和旅馆的檐口出挑。车站棚架与轨道净空保持独立。'},
    riceHeight:{key:'meadowHeight',label:'草甸穗高',hint:'只改变花草的高度，草根与花色锁定。'},
    flow:{label:'水流速度',hint:'改变河面、溪流、瀑布和石槽水花的相位。'},
    roadValue:{label:'路面明度',hint:'观察米伦小径与山间道路，铁轨和车站地坪保留原色。'},
    leafDetail:{hint:'控制近树叶片密度。远处杉林只用大色块，不补细叶。'},
    sun:{hint:'改变光照强度。早晚方向由机位所在的旅程段落决定。'}
  },
  views
};
const path='art-scene.json';
const data=JSON.stringify(project,null,2)+'\n';
if(process.argv.includes('--check')){
  if(readFileSync(path,'utf8')!==data)throw Error('Run npm run proof to refresh the marks');
}else writeFileSync(path,data);
console.log(studies.length+' registered art views');
