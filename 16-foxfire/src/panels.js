import { ord, names, tools, resultText, sealTitle, closeBtn, signPic, levels, percent, tint } from './display.js';
import { sprite, icon } from './icons.js';
import { YOU, GREEN, RED } from './game.js';
import { chapters, ruleOf } from './road.js';
import { modeResult } from './atlas.js';

const heading = name => '<h2 id="dialog-title">'+sealTitle(name)+'</h2>';
export function rulesPage(tab=0,state={}) {
  const tabs=['取签','法器','胜负'];
  const back='<span class="mini-face back"></span>';
  const diagram=back+signPic(GREEN)+back+back+signPic(RED);
  const pages=[
    '<div class="example">'+diagram+'</div>'+
    '<p><em>先选两端之一，再选给谁。</em>金边标出当前选择。也可把签拖到命灯或按钮上。明签双方可见，暗签出手后揭晓。签序中途不重洗。</p>'+
    '<div class="rule-block">'+signPic(GREEN)+'<div><h3 class="good">吉签 · 点一盏</h3><p>收下的人多一盏命灯。自己抽到吉签，还能再抽一次，最多连续两手。</p></div></div>'+
    '<div class="rule-block">'+signPic(RED)+'<div><h3 class="bad">凶签 · 灭一盏</h3><p>收下的人少一盏命灯。凶签、送给对方的签，以及连动的第二手，都会换手。</p></div></div>'+
    '<p class="aside">想稳一点，可以先用照妖镜。点满六盏，或让对方的灯全灭，就赢下一局。</p>',
    '<p>双方每局各有三件法器，<em>每件限用一次</em>。换阵不会补充。照妖镜和流风扇不占出签机会，可以连用。</p>'+
    Object.entries(tools).map(([k,t])=>'<div class="rule-block">'+sprite(k)+'<div><h3>'+t.name+'</h3><p>'+t.effect+'</p></div></div>').join('')+
    '<p class="aside">若左起第二张是吉，选左端用扇，把暗签移走，就能直接收下这张吉签。</p>',
    '<h3>三局两胜</h3><p>开局各有三盏灯。自己的六盏全亮，或对方的灯全灭，就赢下一局。上一局落败者在下一局先手。</p>'+
    '<h3>每局最多三阵</h3><p>一阵五签，用完补阵。灯数、剩余法器与出手顺序保留。第三阵用尽，亮灯多的一方赢。十五张签每张都加减一盏，最终不会平局。</p>'+
    '<h3>怎么算吉凶</h3><p>桌面总数包含明签。计算暗签概率时，先扣除已知的签。比如剩两吉一凶，已看见一张吉，另外两张各有一半机会是吉。</p>'+
    '<p class="aside">心算模式只报每阵开头的数量。想补记，可查对局记录。狐仙无论在哪个难度，都只知道公开信息和自己照过的签。</p>'
  ];
  if(state.mode){
    const r=ruleOf(state);
    const puzzle=state.mode==='puzzle';
    pages[0]='<p class="aside"><em>'+r.name+'之律　</em>'+r.text+'</p>'+pages[0]
      .replace('凶签、送给对方的签，以及连动的第二手，都会换手。',r.spark?'灯芯签例外。连续第二手结束后换手。':'单抽凶签会换手。')
      .replace('想稳一点，可以先用照妖镜。',puzzle?'本题的签全部公开。':'');
    pages[1]=pages[1].replace('双方每局各有三件法器，',puzzle?'本题仅有桌上点亮的法器，':'双方每局各有三件法器，');
    pages[2]='<h3>一局定胜负</h3><p>点满自己的六盏灯，或熄掉对方所有灯，立刻获胜。最后一签用尽时，灯多者胜。</p>'+
      '<h3>'+r.name+'之律</h3><p>'+r.text+'</p>'+
      (puzzle?'<p class="aside">全部签面已知，双方共用最后五签。提示和悔步会取消本次独解标记，重试即可恢复。</p>':'<h3>每局三阵</h3><p>每阵五签，换阵时不补法器，命灯和连动也会保留。统计余量时记得扣除明签。</p>');
  }
  return closeBtn+heading('玩法说明')+'<div class="tabs" role="group" aria-label="说明类别">'+
    tabs.map((name,i)=>'<button data-act="tab" data-tab="'+i+'" aria-pressed="'+(tab===i)+'">'+name+'</button>').join('')+
    '</div><div class="page-body rules-body">'+pages[tab]+'</div><button class="primary" data-act="close">回到牌桌</button>';
}

export function prefsPage(prefs,stats,state={}) {
  const volume=(key,text)=>'<label class="setting">'+text+'<input type="range" name="'+key+'" min="0" max="100" value="'+prefs[key]+'"><output>'+prefs[key]+'</output></label>';
  const mode=state.mode,level=mode==='day'?'斗智':mode==='road'?levels[chapters[state.index].level]:'完整推演';
  return closeBtn+heading('设置')+'<div class="page-body pref-body">'+
    (mode?'<h3>'+names[1]+' · '+level+'</h3><p class="aside">本局使用固定难度。可在经典局自由切换。</p>':
    '<h3>狐仙难度</h3><div class="tabs levels">'+Object.entries(levels).map(([k,v])=>
      '<button data-act="level" data-level="'+k+'" aria-pressed="'+(k===prefs.level)+'">'+v+'</button>').join('')+'</div>'+
    '<p class="aside" id="level-help">'+difficultyText(prefs.level)+'</p>')+
    (mode==='puzzle'?'':'<label class="setting mental-toggle"><span>心算模式<small>隐藏实时数量、概率和结果提示</small></span><input type="checkbox" name="mental" '+(prefs.mental?'checked':'')+'></label>')+
    '<div class="sound-label"><h3>声音</h3><button data-act="sound" id="modal-audio">'+icon(prefs.muted?'mute':'sound')+(prefs.muted?'打开声音':'静音')+'</button></div>'+
    volume('music','环境')+volume('effects','音效')+
    '<div class="setting"><label for="speed">对局速度</label><select name="speed" id="speed"><option value="1" '+(prefs.speed===1?'selected':'')+'>标准</option><option value="1.65" '+(prefs.speed===1.65?'selected':'')+'>快速</option><option value="2.6" '+(prefs.speed===2.6?'selected':'')+'>极速</option></select></div>'+
    '<label class="setting">减少动态效果<input type="checkbox" name="reduce" '+(prefs.reduce?'checked':'')+'></label>'+
    '<div class="statistics">经典 '+stats.matches+' 场　·　胜 '+stats.wins+' 场　·　最佳连胜 '+stats.best+'</div>'+
    '<p class="aside keyboard">← → 选签　 A 自留　 D 送出　 1 / 2 / 3 法器　 Esc 返回</p></div>'+
    '<div class="panel-actions"><button class="secondary" data-act="restart">'+icon('restart')+'重新开局</button><button class="primary" data-act="close">返回</button></div>';
}

export function difficultyText(level) {
  return {gentle:'初识 · 狐仙着眼当前一手，适合第一次入局。',normal:'斗智 · 狐仙会预判下一手，善用法器。',expert:'诡谋 · 狐仙会多算几步，提前布置连动。'}[level];
}

export function historyPage(state,atEnd=false) {
  return (atEnd?'':closeBtn)+heading('对局记录')+'<div class="page-body journal">'+
    state.log.map(e=>e.type==='deal'?('<h3>第'+ord[e.round]+'局　·　第'+ord[e.deal]+'阵</h3><p>'+resultText(e)+'</p>') :
       '<div class="entry"><p>'+resultText(e)+'</p>'+(e.lamps?'<span class="tally"><b class="good">'+e.lamps[0]+'</b> 比 <b class="bad">'+e.lamps[1]+'</b></span>':'')+'</div>').join('')+
    '</div><button class="primary" data-act="'+(atEnd?'result':'close')+'">返回</button>';
}

export function resultPage(state,stats,profile) {
  if(state.mode)return modeResult(state,profile);
  const who=state.winner;
  const end=state.phase==='match', won=who===YOU;
  const title=end ? won?'破局归山':'长夜未尽' : won?'此局你胜':'狐仙胜出';
  const detail=state.reason==='dawn'?'三阵已尽，'+names[who]+'的命灯更多。':
    state.reason==='full'?names[who]+'点满了六盏命灯。':names[1-who]+'的最后一盏命灯熄灭了。';
  const line=end ? (won?'“收好这盏灯。山路黑，别回头。”':'“今夜，留下你的影子。”'):
    names[1-who]+'将在下一局先手，双方重新获得法器。';
  const entries=state.log.filter(e=>end || e.round===state.round);
  const hands=entries.filter(e=>e.type==='draw').length;
  const moves=entries.filter(e=>e.actor===YOU && (e.type==='fan'||e.type==='mirror'||e.double)).length;
  const combos=entries.filter(e=>e.actor===YOU && e.repeat).length;
  return '<div class="final-crest '+(won?'':'lost')+'">'+(won?sprite('fire'):icon('fox'))+'</div>'+
    heading(title)+'<div class="scores"><span>你</span><b>'+state.wins[0]+'</b><i>比</i><b>'+state.wins[1]+'</b><span>狐仙</span></div>'+
    '<p>'+detail+'</p><p class="ending-line">'+line+'</p>'+
    '<div class="recap"><div>共出签<b>'+hands+' 手</b></div><div>你用法器<b>'+moves+' 次</b></div><div>你的连动<b>'+combos+' 次</b></div></div>'+
    (end?'<p class="streak">当前连胜 '+stats.streak+' 场</p>':'')+
    '<div class="panel-actions"><button class="secondary" data-act="replay">逐手复盘</button><button class="primary" data-act="'+(end?'new':'next')+'">'+(end?'再来一场':'进入下一局')+'</button></div>'+
    '<div class="minor-links"><button class="text-link" data-act="atlas">山行 · 残局 · 藏册</button></div>';
}

export function confirmPage(state) {
  return heading('重新开局')+'<p>'+(state.mode?'重新开始本局？已通过的关卡和其他模式的存档都会保留。':'当前这场对局的进度会丢失。要从第一局重新开始吗？')+'</p><div class="panel-actions"><button data-act="prefs" class="secondary">取消</button><button class="primary red" data-act="new">重新开始</button></div>';
}

export function replayPage(state, frames, idx, round, showAll) {
  const frame = frames[idx];
  if (!frame) return historyPage(state,true);
  const selected = frame.selected;
  const event=frame.event;
  const tabs=Array.from({length:state.round},(_,i)=>'<button data-act="replay-round" data-round="'+(i+1)+'" aria-pressed="'+(round===i+1)+'">第'+ord[i+1]+'局</button>').join('');
  const pics=frame.cards.map((sign,k)=>{
    const privateCard=!frame.known[k];
    const symbol=showAll || !privateCard?signPic(sign):'<span class="mini-face back" aria-label="未知"></span>';
    const mark=frame.spark===k?'芯':frame.lock && k===(frame.lock==='left'?0:frame.cards.length-1)?'封':'';
    return '<span class="replay-card '+(selected.includes(k)?'chosen':'')+(privateCard && showAll?' unknown':'')+'">'+symbol+(mark?'<b class="replay-mark">'+mark+'</b>':'')+'</span>';
  }).join('');
  const probability=event.double?
    '两吉 '+percent(frame.prob.plus)+'　相抵 '+percent(frame.prob.cancel)+'　两凶 '+percent(frame.prob.minus):
    '吉 '+percent(frame.prob)+'　凶 '+percent(1-frame.prob);
  const actor=names[event.actor];
  const action=event.type==='mirror'?actor+'用照妖镜看到了'+tint(frame.cards[frame.selected[0]])+'签':resultText(event);
  const level=n=>'<span class="good">'+n[0]+'</span><i>比</i><span class="bad">'+n[1]+'</span>';
  return heading('逐手复盘')+'<div class="tabs">'+tabs+'</div>'+
    '<div class="page-body replay-body"><div class="replay-meta">第'+ord[event.deal]+'阵　·　'+actor+(frame.chain?'连动':'出手')+'　·　'+(idx+1)+' / '+frames.length+'</div>'+
    '<div class="replay-board">'+pics+'</div><div class="replay-view">'+(state.mode==='puzzle'?'全明残局 · 双方看见相同的签阵':
    (showAll?'暗签已亮出，虚线标记当时未知的签':actor+'出手前看到的签阵')+
    '<button data-act="reveal">'+(showAll?'恢复视角':'揭开暗签')+'</button>')+'</div>'+
    '<p class="prior">出手前　'+probability+'</p><p class="replay-move">'+action+'</p>'+
    '<div class="comparison">命灯　'+level(frame.before)+'<span class="thin-arrow">→</span>'+level(frame.after)+'</div></div>'+
    '<div class="pager"><button class="circle" aria-label="上一步" data-act="backward"'+(!idx?' disabled':'')+'>'+icon('prev')+'</button>'+
       '<input aria-label="复盘进度" name="step" type="range" min="0" max="'+(frames.length-1)+'" value="'+idx+'">'+
       '<button class="circle" aria-label="下一步" data-act="forward"'+(idx===frames.length-1?' disabled':'')+'>'+icon('next')+'</button></div>'+
    '<div class="panel-actions"><button class="secondary" data-act="review">文字记录</button><button class="primary" data-act="result">返回结算</button></div>';
}
