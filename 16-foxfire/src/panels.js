import { icon, flourish } from './icons.js';
import { tools,held,powerOf,RELICS } from './items.js';
import { tileFace,light,itemArt } from './tokens.js';
import { chapters, ruleOf, indexName } from './road.js';
import { hintFor, puzzles, decisionFork } from './puzzles.js';
import { medals } from './session.js';
import { many, path, line, pair, group, svg, blossom, diamond } from './drawing.js';

export const btn=(act,label,attr='',cls='rune')=>'<button class="'+cls+'" data-act="'+act+'" '+attr+'>'+label+'</button>';
const seal=(act,symbol,name,attr='')=>btn(act,icon(symbol),'aria-label="'+name+'" '+attr,'seal-btn');
const main=(act,label,attr='')=>btn(act,'<span>'+label+'</span>',attr,'lacquer');
const flourishTitle=t=>'<h2 id="dialog-title">'+flourish()+'<span>'+t+'</span>'+flourish(true)+'</h2>';
const corners=pair(group('translate(198 0)',blossom(1.3,'#ffdb89','#ac3423'))+
  path('M198 0H230L222 9H198L182 0H102L90 7H45L68 12H100L126 4H183Z','#b17632')+
  line('M0 12H109L128 6H172L185 17','#e4af60',1.65)+diamond(175,9,5,'#ffe8a0'));
const bar=svg('-240 -20 480 45',corners+diamond(0,12,10,'#ffd475'),'cap','none');
const sideArt=bar+'<div class="border-bottom">'+bar+'</div>';
const tiles=values=>'<div class="mini-row">'+values.map(s=>tileFace(s)).join('')+'</div>';
const lights=n=>'<span class="tiny-wicks">'+many(6,i=>light(i<n))+'</span>';
const modeLabel=s=>!s.mode?'对局':s.mode==='puzzle'?'残局 '+indexName(s.index+1):s.mode==='day'?'今日':'教学 '+indexName(s.index+1);
const goal=()=>'<div class="equation">'+tileFace(1)+icon('next')+light(true)+'<i></i>'+tileFace(-1)+icon('next')+light(false)+'</div>';
const items=keys=>'<div class="mini-tools">'+keys.map(itemArt).join('')+'</div>';
export function panel(title,body,buttons='',back='close') {
  return '<div class="wood-panel">'+sideArt+(back?seal(back,back==='close'?'close':'prev',back==='close'?'关闭':'返回','data-top'):'')+
    flourishTitle(title)+'<div class="page-content">'+body+'</div><div class="panel-actions">'+buttons+'</div></div>';
}
export function mainMenu(state,profile) {
  const links=[['classic','fox','对局'],['lessons','book','教学'],['daily','sun','今日'],['puzzles','star','残局']];
  const current=({puzzle:'puzzles',day:'daily',road:'lessons'})[state.mode]||'classic';
  return panel('狐火夜局','<div class="strips">'+links.map(([id,k,label],i)=>
    btn(id,'<i>'+icon(k)+'</i><span>'+label+'</span><b>'+icon('point')+'</b>','data-active="'+(id===current)+'"','slip s'+i)).join('')+'</div>'+
    '<div class="pockets">'+[['details','book','玩法'],['collection','lamp','收藏'],['settings','settings','设置']].map(([to,k,t])=>btn(to,icon(k)+t)).join('')+'</div>',
    main('close','继续')+btn('restart','重开'));
}
export function lessonsPage(profile){
  return panel('教学','<div class="lesson-trays">'+chapters.map((a,i)=>btn('lesson',
    '<b>'+indexName(i+1)+'</b>'+(i?items(['mirror','fan','bell']):tiles([1,0,-1]))+
    '<strong>'+a.name+'</strong>'+icon(profile.road[i]?'check':'next'),'data-index="'+i+'"','tray')).join('')+'</div>',btn('classic','直接对局'),'menu');
}
export function puzzlesPage(profile){
  const seals=puzzles.map((s,i)=>btn('puzzle',indexName(i+1)+
    (profile.pure[i]?icon('star'):profile.puzzles[i]?icon('check'):''),'aria-label="第'+indexName(i+1)+'题，'+s.name+'" data-index="'+i+'"','number'+(profile.puzzles[i]?' solved':''))).join('');
  return panel('残局','<div class="seal-grid">'+seals+'</div>','', 'menu');
}
export function collectionPage(profile,stats,pick){
  const labels=['青','蓝','朱','金'];
  return panel('收藏','<div class="backs">'+labels.map((v,i)=>btn('back-design',tileFace(0,i),
    'aria-label="'+v+'色牌背" aria-pressed="'+(profile.styles===i)+'" data-index="'+i+'"','sample')).join('')+'</div>'+
    '<div class="medallions">'+medals.map(([title],i)=>btn('badge',icon(['star','flow','lamp','point','palm','sun'][i]),
      'aria-label="'+title+'" data-index="'+i+'" aria-pressed="'+(pick===i)+'"','award '+(profile.badges[i]?'achieved':''))).join('')+'</div>'+
    '<p class="badge-copy">'+(pick>=0?medals[pick][1]:('对局 '+stats.wins+' 胜 / '+stats.matches+' 场'))+'</p>','', 'menu');
}
export function settingsPage(prefs){
  const select=(attr,val,opts)=>'<div class="rotor">'+opts.map(([k,n])=>btn('pref',n,'data-which="'+attr+'" data-value="'+k+'" aria-pressed="'+String(val===k)+'"')).join('')+'</div>';
  return panel('设置','<div class="toggles">'+
    '<div><strong>难度</strong>'+select('level',prefs.level,[['gentle','简单'],['normal','普通'],['expert','困难']])+'</div>'+
    '<div><strong>动作</strong>'+select('speed',prefs.speed,[[1,'正常'],[1.65,'快'],[2.6,'最快']])+'</div>'+
    '<div><strong>少动效</strong>'+select('reduce',prefs.reduce,[[false,'关'],[true,'开']])+'</div>'+
    ['music','effects'].map((k,i)=>'<label><strong>'+(i?'音效':'音乐')+'</strong><input type="range" name="'+k+'" min="0" max="100" value="'+prefs[k]+'"></label>').join('')+'</div>',btn('sound',icon(prefs.muted?'mute':'sound')+(prefs.muted?'开声音':'静音')),'menu');
}
export function detailPage(state,fromMenu){
  const extra=state.mode==='puzzle'?'明牌，最后一批。':state.mode==='road'?'教学只玩一批。':'三批抽完，灯多的赢。';
  return panel(modeLabel(state),goal()+
    '<p>从两端选牌，翻开前决定给谁。<br>往下拖给自己，往上拖给狐狸。</p>'+
    '<p>留吉再抽一次。<br>点满六盏，或让对方全灭就赢。</p>'+
    '<p class="muted">'+extra+(state.rule&&state.rule!=='plain'?'<br>'+ruleOf(state).short:'')+'</p>',
    btn('tools','道具')+(!state.mode?btn('rounds','换局'):'')+main('close','继续'),fromMenu?'menu':'close');
}
export function roundsPage(){
  return panel('三局两胜',items(['fan','mirror','comb'])+
    '<p>首局各抽三件，换局各补两件。<br>输家先手，保留没用完的道具。</p>'+
    '<p class="muted">洗牌只换牌，不补道具。</p>','','details');
}
export function toolPage(k=0){
  const active=tools[RELICS[k]];
  return panel('道具','<div class="inventory">'+RELICS.map((key,i)=>btn('tools',itemArt(key)+'<span>'+tools[key].name+'</span>','data-index="'+i+'" aria-label="'+tools[key].name+'" aria-pressed="'+(k===i)+'"','equip')).join('')+
    '</div><p>'+active.text+'</p>','','details');
}
export function resultPage(s,profile) {
  const tutorial=s.mode==='road',puzzle=s.mode==='puzzle',daily=s.mode==='day',won=!s.winner,mid=s.phase==='round';
  const title=tutorial?'练习完成':puzzle?(won?'解开了':'再试试'):(won?'你赢了':'狐狸赢了');
  const prev=held(s.items[1-s.winner]);
  const marks=lights(s.lamps[0])+'<small>你</small><em>·</em><small>狐</small>'+lights(s.lamps[1]);
  const dt=profile.days[s.day];
  const info=mid?'<p>'+(won?'狐狸':'你')+'下局先手'+(prev.length?'，留下':'')+'</p>'+(prev.length?items(prev):''):
    daily?'<p class="muted">'+s.day+(dt?.best?'　最快 '+dt.best+' 手':'')+'</p>':
    !s.mode?'<p class="score">'+s.wins[0]+'　比　'+s.wins[1]+'</p>':'';
  let action=mid?main('next','下一局'):tutorial?!s.index?main('lesson','试试道具','data-index="1"'):main('classic','开始对局'):
    puzzle&&won&&s.index<11?main('puzzle','下一题','data-index="'+(s.index+1)+'"'):main('again',puzzle?'再试一次':'再来一场');
  return panel(title,'<div class="result-lamps">'+marks+'</div>'+info,
    btn('menu','菜单')+(puzzle?btn('fork','拆局'):!tutorial?btn('review','回看'):'')+action,null);
}
export function replayPage(frame,n,total,showAll) {
  if(!frame)return panel('回看','<p>没有记录</p>','','result');
  const e=frame.event,power=powerOf(e);
  const actor=e.actor?'狐狸':'你',other=e.target?'狐狸':'你';
  const note=e.type==='draw'?actor+(e.target===e.actor?'留':'送给'+other)+' · '+e.signs.map(v=>v>0?'吉':'凶').join(''):actor+'用'+tools[power].name;
  const row=showAll?frame.cards:frame.known;
  return panel('回看','<div class="mini-row replay-row">'+row.map((v,i)=>'<i class="'+(frame.selected.includes(i)?'marked':'')+'">'+tileFace(v)+'</i>').join('')+'</div>'+
    '<p class="reviewer">'+(power?itemArt(power):'')+note+'</p>'+
    '<div class="pockets">'+seal('prev','prev','上一手',n?'':'disabled')+'<span>'+(n+1)+' / '+total+'</span>'+seal('forward','next','下一手',n===total-1?'disabled':'')+'</div>',
    btn('reveal',showAll?'当时视角':'看全部'),'result');
}
export function hintPage(s,answer){
  return panel('提示','<p>'+hintFor(s,answer)+'</p>',(!answer?btn('answer','看走法'):'')+main('close','继续'));
}
export function forkPage(s) {
  const fork=decisionFork(s);
  if(!fork)return panel('拆局','<p>试试另一端</p>',btn('again','再试一次'),'result');
  const how=({move:m})=>(m.type==='fan'?(m.end==='left'?'左扇':'右扇'):
    (m.double?'双铃':m.end==='left'?'左牌':'右牌')+(m.target?'送':'留'));
  const option=(name,key)=>'<div class="example"><span>'+name+'　'+how(fork[key])+'</span>'+tiles(fork[key].after.tiles.map(t=>t.sign))+'</div>';
  return panel('第'+indexName(fork.number)+'手',tiles(fork.before.tiles.map(t=>t.sign))+
    '<div class="branches">'+option('胜','good')+option('负','bad')+'</div>',
    main('retry','从这里重下'),'result');
}
export function confirmPage(state) {
  return panel('重新开始','<p>放弃这场'+modeLabel(state)+'？</p>',btn('close','取消')+main('again','重开'),'menu');
}
