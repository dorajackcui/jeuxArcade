import {icon} from './icons.js';
import {keyRange,button,timer} from './dom.js';
import {places,tickets,routeViews,carriage} from './places.js';
import {rates} from './player.js';
import {weather,seasons,clockTime} from '../time/light.js';
import {chapters} from '../view/sequence.js';

const sub=(title,label)=>'<span class="item"><span>'+title+'</span><small>'+label+'</small></span>';
const section=(a,b='')=>'<div class="section row">'+a+'<small>'+b+'</small></div>';
function route(p){
  const {place,view,season}=p.state;
  const stops=places.map(({name,local},i)=>button('place','',name,local,i,place===i)).join('');
  const views=routeViews(place,season).map((q,i)=>[i,q[1]]);
  return '<div class="stops">'+stops+'</div>'+section('此处风景',view+1+' / '+views.length)+
    keyRange('view','此处风景',views,view,'scenes');
}
function ticketsFor({state:s}){
  return tickets.map(({icon,title,subtitle,start,end},i)=>
    button('ride',icon,sub(title,subtitle),Math.round((end-start)/60)+' 分钟',i,s.ride?.index===i,'major')).join('')+
    '<p>乘车时可以换座、转头、快进，也可以在途中留下来。时间是单程原速的时长。</p>';
}
function story({state:s,g}){
  return chapters.map(([name,local],i)=>button('chapter','',
    sub(('0'+(i+1)).slice(-2)+'　'+name,local),timer(g.film.chapters[i]),i,s.chapter===i&&s.started,'major')).join('');
}
function seats({state:s}){
  const list=carriage(s.ride.ticket);
  if(!list.some(([k])=>k===s.ride.seat))list.unshift([s.ride.seat,'随信上山']);
  return list.map(([id,title])=>button('chooseSeat',id==='chase'?'orbit':'seat',title,'',id,id===s.ride.seat)).join('')+
    section('沿线')+button('tickets','change','重新搭乘')+button('stay','pin','留在这里');
}
function skies({state:s}){
  const presets=[['5.55','破晓'],['8.46','清晨'],['12.61','正午'],['18.95','薄暮'],['21.7','夜色']];
  return '<div class="row"><span>一天的光</span><time class="readout" id="actualHour">'+clockTime(s.hour*60)+'</time></div>'+
    '<input type="range" id="hour" min="0" max="1439" value="'+Math.floor(s.hour*60)+'" aria-label="时刻">'+
    keyRange('hour','一天的光',presets,'','slim')+
    keyRange('day','时光',[[0,'固定'],[1,'随地点'],[2,'日夜流转']],s.cycle?2:s.followHour?1:0,'slim')+
    section('山间天气')+
    keyRange('weather','天气',Object.entries(weather).map(([key,w])=>[key,icon(key==='clear'?'weather':key)+w.name]),s.weather,'skylist')+
    keyRange('season','季节',Object.entries(seasons).map(([key,q])=>[key,q.name]),s.season)+
    '<label>风<input type="range" id="wind" min="0" max="175" value="'+Math.round(s.wind*100)+'"></label>';
}
export const qualityLevels=[['auto','自动'],['lite','轻盈'],['fine','精细'],['print','高清']];
function more(p,ui){
  const s=p.state,free=s.mode==='free';
  const control=button('pause',s.paused?'play':'pause',s.paused?'继续':'暂停时间','空格');
  const view=button('reset','focus','重置视角','R')+
    button('spin','orbit','自动环绕','O','',s.spinning)+
    button('lens','map',p.camera.lens?'转为俯瞰沙盘':'切回透视镜头','V')+
    (p.camera.lens?button('look','lens',s.lookMode?'转为绕景物旋转':'转为原地环看','L','',s.lookMode):'');
  const detail=s.mode==='film'?'':button('workspace','fir','造景','B','edit')+
    button('saved','slip','收藏的机位','')+button('chapters','play','章节选看','8 幕');
  return control+detail+(free?view:'')+button('hide','hide','隐藏界面','H')+
    button('help','help','操作与作品说明','?')+section('画质')+
    keyRange('quality','画质',qualityLevels,ui.quality,'slim')+
    '<label>景深<input type="range" id="blur" min="0" max="120" value="'+Math.round(100*p.g.cfg.aperture)+'"></label>';
}
function help(){
  return `<p>从劳特布龙嫩沿着黄邮袋的路去米伦。点「随信上山」跟它走一程，或从左下角选一处风景慢慢逛。</p>
    ${section('环看与移动')}
    <dl><dt>转动 / 缩放</dt><dd>拖动 / 滚轮或双指</dd>
    <dt>平移</dt><dd>右键或双指拖动</dd>
    <dt>靠近并对焦</dt><dd>双击或连点两下</dd>
    <dt>前后左右 / 上下</dt><dd>W A S D / E Q</dd>
    <dt>抬头与环顾</dt><dd>方向键</dd>
    <dt>八处停留点 / 回起点</dt><dd>1 – 8 / 0</dd>
    <dt>换一个取景</dt><dd>[　]</dd>
    <dt>原地环看 / 俯瞰</dt><dd>L / V</dd>
    <dt>暂停 / 重置视角</dt><dd>空格 / R</dd>
    <dt>沿途 / 信笺 / 搭乘</dt><dd>M / C / T</dd>
    <dt>旅程 / 声音</dt><dd>F / N</dd>
    <dt>留影 / 造景</dt><dd>P / B</dd>
    <dt>收起 / 恢复界面</dt><dd>H / Esc 或轻点</dd></dl>
    <p>轻点列车或吊厢就能上车，轻点秋千可以坐上去。试试邮筒、溪上的铁桥、咖啡座的阳伞，或许有写给你的信。</p>
    <p>车里拖动可以转头。按空格停下再取景。想在车外看整趟车，可在座位里选「车外」。点留影里的铅笔，给明信片写一句话。</p>
    ${section('岚汀 · 山谷来信')}
    <p>一座可漫游的微缩山谷。建筑、林带、人物和时间经过重新编排，地名仅为故事引路。信件与人物均属虚构。</p>
    <details><summary>地形与制作</summary>
      <p>地形、房屋与林地底稿 © <a href="https://www.swisstopo.admin.ch/" target="_blank" rel="noopener">swisstopo</a>。米伦小径 © <a href="https://www.openstreetmap.org/copyright" rel="noopener" target="_blank">OpenStreetMap contributors</a> · ODbL 1.0。</p>
      <p>produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.</p>
      <p>The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30.</p>
      <p>Three.js · Blender · MARTINI · fflate。场景、车辆、光影、环境声与动画在本地运行。</p>
    </details>`;
}
export function content(which,p,ui){
  const r=p.state;
  const panes={
    places:['沿途停留','left',route],
    tickets:['搭乘','bottom',ticketsFor],
    chapters:['随信上山','right',story],
    index:r.ride?['更换车次','center',ticketsFor]:['随信上山','center',story],
    seat:['换个座位','seats',seats],
    sky:['光与天气','right',skies],
    help:['漫游指南','right',help],
    more:['山谷手册','right',more],
    speed:['播放速度','seats',()=>keyRange('rate','速度',rates.slice(0,r.mode==='film'?4:6).map(v=>[v,v+'×']),r.rate)],
    ...ui.sections
  };
  if(!panes[which])return;
  const [title,side,fill]=panes[which];
  return {title,side,html:fill(p,ui)};
}
