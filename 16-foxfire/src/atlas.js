import { chapters, hosts, rules, endings, indexName, ruleOf, hostOf } from './road.js';
import { puzzles, hintFor, decisionFork, lessons } from './puzzles.js';
import { dayKey, dailyIndex, medals } from './session.js';
import { closeBtn, sealTitle, levels, names, signPic, sideName } from './display.js';
import { icon } from './icons.js';

const heading=text=>'<h2 id="dialog-title">'+sealTitle(text)+'</h2>';
const count=flags=>flags.filter(Boolean).length;
const button=(act,text,kind='primary',extra='')=>'<button class="'+kind+'" data-act="'+act+'" '+extra+'>'+text+'</button>';
const scene=(host,text)=>'<div class="scene-cut" data-figure="'+host+'"><span>'+text+'</span></div>';
const tagFor=rule=>({tide:'flow',frost:'frost',spark:'lamp',summit:'star',gate:'fox',plain:'trail'})[rule];
const ruleBar=(key)=>'<div class="edict"><i>'+icon(tagFor(key))+'</i><div><h3>'+rules[key].name+'之律</h3><p>'+rules[key].text+'</p></div></div>';
const tabTitles=['山行','残局','今日','藏册'];
const tabIcons=['trail','replay','lamp','book'];
export const tabFor=state=>state.mode==='puzzle'?1:state.mode==='day'?2:0;
export const owesEnding=s=>s?.mode==='road' && s.index===chapters.length-1 && s.winner===0 && s.ending==null;

export function atlasPage(profile,slots,tab,focus,day=dayKey()) {
  const activeClassic=slots.classic?.state;
  const classicText=activeClassic?.phase==='match'?'经典结算':activeClassic?.log.length>1?'续经典局':'经典对局';
  const tabs=tabTitles.map((label,i)=>button('shelf',icon(tabIcons[i])+'<span>'+label+'</span>','shelf','data-tab="'+i+'" aria-pressed="'+(tab===i)+'"')).join('');
  return closeBtn+'<div class="atlas-header"><h2 id="dialog-title">归灯录</h2><div class="shelves" role="group" aria-label="模式和收藏">'+tabs+
    '</div>'+button('classic',classicText,'classic-link')+'</div>'+
    (tab===0?mountain(profile,slots,focus):tab===1?puzzleShelf(profile,slots):tab===2?dailyShelf(profile,slots,day):album(profile));
}

function mountain(profile,slots,i) {
  const cleared=count(profile.road);
  const stops=chapters.map((ch,k)=>{
    const locked=k>0 && !profile.road[k-1];
    return button('point','<i>'+(locked?icon('lock'):profile.road[k]?icon('check'):indexName(k+1))+'</i><span>'+ch.name+'</span>',
      'point stop-'+k+(profile.road[k]?' lit':''),'data-idx="'+k+'" aria-pressed="'+(k===i)+'" '+(locked?'disabled':''));
  }).join('');
  const c=chapters[i];
  const old=slots['road-'+i]?.state;
  const resume=old && old.phase!=='match';
  return '<div class="mountain"><div class="map-sky"><div class="map-caption"><div>山行异闻</div><h3>一灯归山</h3><p>已过 '+cleared+' / '+chapters.length+' 关</p></div>'+stops+'</div>'+
    '<div class="chosen-stop"><div class="seal-glyph">'+indexName(i+1)+'</div><div class="stop-text"><h3>'+c.name+'<small>'+hosts[c.host].name+' · '+rules[c.rule].name+'</small></h3><p>'+c.story+'</p></div>'+
    button(owesEnding(old)?'finish-road':'intro',owesEnding(old)?'回殿分灯':resume?'继续此关':profile.road[i]?'再会故人':'前往此关','primary go','data-idx="'+i+'"')+'</div></div>';
}

function puzzleShelf(profile,slots) {
  const list=puzzles.map((p,i)=>{
    const prev=slots['puzzle-'+i]?.state;
    const badge=profile.pure[i]?'独解':profile.puzzles[i]?'已破':prev && prev.phase==='play'?'未完':rules[p.rule].name;
    const row=p.layout.map((sign,j)=>'<b class="'+(sign>0?'good':'bad')+(j===p.spark?' has-wick':'')+'">'+(sign>0?'吉':'凶')+'</b>').join('');
    return button('problem','<small>第'+indexName(i+1)+'题</small><span class="p-badge">'+badge+'</span><h3>'+p.name+'</h3><div class="p-dots">'+row+'</div>',
      'problem'+(profile.puzzles[i]?' done':'')+(profile.pure[i]?' pure':''),'data-idx="'+i+'"');
  }).join('');
  return '<div class="shelf-content"><div class="shelf-summary"><h3>十二残局</h3><p>全明签，只剩最后一阵。每题都有能取胜的走法。</p><strong>已解 '+count(profile.puzzles)+' / 12</strong></div><div class="problems">'+list+'</div></div>';
}

function dailyShelf(profile,slots,day) {
  const c=chapters[dailyIndex(day)];
  const d=profile.days[day];
  const game=slots['day-'+day]?.state;
  const label=game && game.phase!=='match'?'继续今日签局':game?'重试同一签局':'挑战今日签局';
  const best=d?.best?d.best+' 手':'暂未取胜';
  return '<div class="shelf-content today-wrap">'+scene(c.host,day.replaceAll('-',' · '))+
    '<div class="day-copy"><h3>今日签局　·　'+hosts[c.host].name+'</h3><p>同一天的签序和对手相同。北京时间零点换局，单局定胜负。可多次尝试。</p>'+
    ruleBar(c.rule)+'<div class="day-stats"><div>完赛<b>'+(d?.attempts||0)+' 次</b></div><div>首战<b>'+(d?(d.first?'胜':'负'):'未完赛')+'</b></div><div>获胜最少用手<b>'+best+'</b></div></div>'+
    button('today',label,'primary','data-day="'+day+'"')+'</div></div>';
}

function album(profile) {
  const cardRow=Object.values(hosts).map((h,i)=>{
    const locked=i>0 && !profile.road[i];
    return button('style','<i class="back-sample back-'+i+'"></i><b>'+h.token+'</b><small>'+(locked?'过第'+indexName(i+1)+'关':i===profile.styles?'使用中':'换上')+'</small>',
      'skin-option','data-idx="'+i+'" aria-pressed="'+(i===profile.styles)+'" '+(locked?'disabled':''));
  }).join('');
  const awards=medals.map(([name,explain],i)=>'<div class="trophy '+(profile.badges[i]?'earned':'')+'"><i>'+icon(profile.badges[i]?'star':'lock')+'</i><div><h4>'+name+'</h4><p>'+explain+'</p></div></div>').join('');
  const tales=endings.map((e,i)=>button('read-ending',profile.endings[i]?e.title+'　›':'结局'+indexName(i+1)+' · 未见','story-link','data-idx="'+i+'" '+(profile.endings[i]?'':'disabled'))).join('');
  return '<div class="shelf-content collection"><div class="shelf-summary"><h3>珍藏签背</h3><p>可在经典局使用。山行与今日签局随守关人换签背。</p></div>'+
   '<div class="suits">'+cardRow+'</div><div class="shelf-summary"><h3>印记</h3><p>残局不计入印记</p><strong>'+count(profile.badges)+' / '+medals.length+'</strong></div>'+
   '<div class="trophies">'+awards+'</div><div class="epilogues"><h3>山行结局</h3>'+tales+'</div></div>';
}

export function introPage(mode,index,slots) {
  const road=mode==='road';
  const spec=road?chapters[index]:puzzles[index];
  const host=hosts[spec.host];
  const caption=road?'第'+indexName(index+1)+'关 · '+host.title+' '+host.name:'残局 · 第'+indexName(index+1)+'题';
  const old=slots[mode+'-'+index]?.state;
  const resume=old && old.phase!=='match';
  const text=road?'<p>'+spec.story+'</p><p class="speech">'+spec.line+'</p>':
    '<p>只剩五张明签，你先手。点满六盏、熄灭对手，或在终阵收尾时灯多，都能赢。对手会推演到最后一签。</p>';
  const prompt=road?(index===0?spec.tip:'本关一局定胜负 · '+levels[spec.level]+'难度 · 落败可重试'):
    '未携带的法器会标为「无」。不看提示且不悔步获胜，记为「独解」。';
  return scene(spec.host,caption)+heading(spec.name)+'<div class="intro-body">'+text+ruleBar(spec.rule)+'<p class="aside">'+prompt+'</p></div>'+
    '<div class="panel-actions">'+button('back-atlas','返回','secondary')+
    button('enter',resume?'继续此局':road?'入局':'开始破题','primary','data-mode="'+mode+'" data-idx="'+index+'"')+'</div>';
}

export function detailsPage(state) {
  const isStory=state.mode==='road',isProblem=state.mode==='puzzle';
  return closeBtn+heading(ruleOf(state).name+'之律')+'<div class="intro-body"><p>'+ruleOf(state).text+'</p><p class="aside">'+
    (isProblem?'五签全明，最后一阵灯多者胜。可悔步，也可点提示寻找下一步。':isStory?chapters[state.index].tip:'同日同序。首次完赛和最佳手数分别记录。')+'</p></div>'+
    '<div class="panel-actions">'+button('atlas','归灯录','secondary')+button('close','继续对局')+'</div>';
}
export function hintPage(state,move=false) {
  const specific=move || state.log.length>1;
  return closeBtn+heading('解签')+'<div class="intro-body"><p class="hint-copy">'+hintFor(state,move)+'</p>'+
    '<p class="aside">使用提示仍能过关。想获得「独解」，请从头重试本题。</p></div>'+
    '<div class="panel-actions">'+(!specific?button('answer','看下一步','secondary'):'')+button('close','回到签阵')+'</div>';
}

export function modeResult(state,profile) {
  const won=state.winner===0, i=state.index;
  const road=state.mode==='road',day=state.mode==='day';
  const c=chapters[i], p=puzzles[i], h=hostOf(state).name;
  const title=won?road?['山门已开','渡过长桥','寻得红绳','钟声暂歇','长明殿前'][i]:day?'今日得胜':state.helped?'破局':'独解':'再思一手';
  const reason=state.reason==='dawn'?'终阵已尽，'+names[state.winner]+'的灯更多。':
    state.reason==='full'?names[state.winner]+'点满了六盏命灯。':names[1-state.winner]+'的最后一盏灯熄灭了。';
  let line=road?(won?c.after:c.tip):day?'本局共 '+state.moves+' 手。今日完赛 '+(profile.days[state.day]?.attempts||1)+' 次，首次完赛'+(profile.days[state.day]?.first?'获胜。':'落败。'):
    (won?'第'+indexName(i+1)+'题 · '+p.name+'　已解 '+count(profile.puzzles)+' / 12':p.clue);
  let action=button('retry',day?'再试同局':road?'重试此关':'重试本题');
  if(won && road)action=i===chapters.length-1?button('decide',owesEnding(state)?'分灯':'重温结局'):button('next-road','下一关');
  if(won && !day && !road)action=i===puzzles.length-1?button('atlas','回到题册'):button('next-problem','下一题');
  const bonus=won && road && i>=1 && i<=3?'<div class="prize">藏册已收录「'+hostOf(state).token+'」签背</div>':'';
  const awards=state.earned?.length?'<div class="prize">新印记 · '+state.earned.map(j=>medals[j][0]).join(' · ')+'</div>':'';
  const undo=state.mode==='puzzle'?button('fork','拆局','text-link')+button(won?'retry':'undo',won?'再解一次':'悔一步','text-link'):
    road && state.ending!=null?button('retry','再战长明殿','text-link'):'';
  return '<div class="final-crest '+(won?'':'lost')+'">'+icon(won?'lamp':'trail')+'</div>'+heading(title)+
    '<div class="scores"><span>你</span><b>'+state.lamps[0]+'</b><i>灯</i><b>'+state.lamps[1]+'</b><span>'+h+'</span></div>'+
    '<p>'+reason+'</p><p class="ending-line">'+line+'</p>'+bonus+awards+
    '<div class="panel-actions">'+button('replay','逐手复盘','secondary')+action+'</div>'+
    '<div class="minor-links">'+undo+button('atlas','归灯录','text-link')+'</div>';
}

export function forkPage(state) {
  const fork=decisionFork(state);
  if(!fork)return closeBtn+heading('拆局')+button('result','返回结算');
  const {before,number,chosenGood}=fork;
  function diagram(s) {
    const pieces=s.tiles.map(({sign},k)=>{
      const lock=s.lock && k===(s.lock==='left'?0:s.tiles.length-1);
      const mark=lock?'封':k===s.spark?'芯':'';
      return '<span class="replay-card">'+signPic(sign)+(mark?'<b class="replay-mark">'+mark+'</b>':'')+'</span>';
    }).join('');
    return '<div class="strip">'+(pieces||'<span>签阵已空</span>')+'</div>';
  }
  const meter=s=>'<span class="good">'+s.lamps[0]+'</span> 比 <span class="bad">'+s.lamps[1]+'</span>';
  function branch({move,after},win){
    const side=sideName(move.end);
    const name=move.type==='fan'?side+'端用扇':(move.double?'合欢铃取双签':'取'+side+'签')+' · '+(move.target?'送出':'自留');
    const turn=after.winner!=null?'局终':after.turn===0?(move.type==='fan'?'仍由你取':'你连动'):names[1]+'取签';
    return '<div class="fork-line '+(win?'correct':'mistake')+'"><h3>'+name+'</h3>'+diagram(after)+
      '<p>'+meter(after)+'　'+turn+'</p><div><b>'+(win?'你有必胜解':'对手有必胜解')+'</b>'+(win===chosenGood?'<em>你的选择</em>':'')+'</div></div>';
  }
  return closeBtn+heading('拆局')+'<div class="intro-body fork-body"><p>你的第'+indexName(number)+'次选择　·　'+ruleOf(state).name+'　·　'+meter(before)+'</p>'+
    diagram(before)+'<div class="fork-pair">'+branch(fork.bad,false)+branch(fork.good,true)+'</div>'+
    '<p class="aside">'+(number===1?lessons[state.index]:'从这一步起，对方有了必胜走法。比较剩下的命灯、两端和下一手归属。')+
    '重下不计独解，已有记录保留。</p></div>'+
    '<div class="panel-actions">'+button('result','返回结算','secondary')+button('rewind','从这里重下')+'</div>';
}

export function endingPage(index,fromAlbum=false) {
  const tale=endings[index];
  if(!tale)return '<div class="end-sky"></div>'+heading('最后一缕火')+
    '<p class="speak-end">'+chapters.at(-1).after+'</p><div class="ending-choices">'+
    endings.map((e,j)=>button('epilogue',e.choice,'primary','data-idx="'+j+'"')).join('')+'</div>';
  return '<div class="end-sky"></div>'+heading(tale.title)+'<p class="speak-end">'+tale.line+'</p>'+
    '<p class="fin">狐火夜局　·　完</p><div class="panel-actions">'+button(fromAlbum?'back-atlas':'album',fromAlbum?'返回藏册':'查看藏册','secondary')+button('classic','经典对局')+'</div>';
}
