import {topics,at} from '../engine/feedback.mjs'
import {lookup,index,label,text,titles,tiers,paths,moments} from '../model/catalogue.mjs'
import {goal,shots,prize,canAim,cardReason,capacity,die,hand,limit,bagCount} from '../engine/game.mjs'
import {current as preset} from '../model/current.mjs'
import {table,tableNames,stageNames,chapter,signature} from '../model/rules.mjs'
import {focus,prunePrice,refreshPrice} from '../engine/supply.mjs'
import {envDesc,timeline,later,detail,terms} from './description.mjs'
import {fmt,pad,signed,ico,ac,art,ports,btn,cost,tint,cls,tones,status,pct,tip,disable,fill,emblem,html} from './ui.mjs'
export function rules(s){
 const c=s.cfg
 const steps=[
  ['roll','先选件，再投掷',`袋里有 ${c.initial[0]} 颗四面骰和 ${c.initial[1]} 颗六面骰。每轮重洗抽至 ${c.hand} 件，每投选 1–${c.limit} 件。未投的留住，投出的进弃堆。按缺口补，抽堆空了才洗弃堆。`],
  ['stick','落地后可补杆',`每轮基础 ${c.cues} 杆，每投至多一次。看清桌面再决定。点一件当首击，点另一件作目标或点空处定方向，确认出杆。传碰 N 件，每件 +${c.chain} × (N−1)。翻面会重读点数。`],
  ['trophy','逐轮达标，累计冲分',`本轮 ${shots(s)} 投，要拿 ${goal(s)} 分。收分才写入成长。达标后可继续冲总分，或提前收台，每省一投 +${c.bankRate} 币。过关 +${c.prize} 币，每超额 50% +1，最多 +${c.surplusCap}。`],
  ['bag','过关再构筑',`前 11 轮过关免费三选一，投掷物下轮入袋。第 ${c.freeRings.join('、')||'—'} 轮后另送戒指选择。戒指最多 ${c.ringSlots} 枚，使用后消失的卡最多带 ${c.cardSlots} 张。${c.shop?'商店还能买、刷新、移除。':'当前关闭商店。'}`]
 ]
 return `<h2>补一杆怎么玩</h2><div class="rules-grid">${steps.map(([a,b,d],i)=>`<article><div>${ico(a,24)}<b>${i+1}　${b}</b></div><p>${d}</p></article>`).join('')}</div>
 <p class="shortcuts"><kbd>Space</kbd> 投掷 / 确认出杆 / 收分　<kbd>1–9</kbd> 选件　<kbd>N</kbd> 标记此刻　<kbd>Shift</kbd> 悬停看术语　<kbd>Esc</kbd> 返回</p>
 ${terms()}<div class="dlg-actions">${btn('route','查看赛程','minor')}${btn('glossary','计分规则','minor')}${btn('close','继续游戏','primary')}</div>`
}
export function glossary(s){
 return `<h2>分数到底从哪里来</h2>
 <p>每次结算按物件实例记账。悬停看效果，投后点击任意分数能看到本投的每一步。</p>
 <div class="formula">( 面值 + 加分 + 收集 ) × 件倍率 × 全台倍率 × 记分次数</div>
 <div class="rules-grid">
 <article><b>① 读最终姿势</b><p>同点、低点、奇偶读的是面值。首击和连碰只看补杆。碰边、相撞累计两次轨迹。圈内半径 1.86，组合件看第一个刚体。</p></article>
 <article><b>② 加分和成长</b><p>永久加分当投生效，收分才写入。充能满格会放电并归零。临时件有当投效果，生成、返手和永久保存被限制。</p></article>
 <article><b>③ 收集和乘法</b><p>目标本地分为（面值＋加分）× 件倍率，收集者用这个快照。收来的分再吃自己的倍率，不能反复互收。多次追记相加。</p></article>
 <article><b>④ 例子</b><p>甲 3 点，加 2，件倍率 ×2，本地 10。乙 1 点，收甲一份，自身 ×3。全台 ×2，乙追记 1 次。甲得 20，乙得 132，合计 152。</p></article>
 </div>
 ${terms()}<p>主动出手加临时件最多 10 个。按翻模、主动件、戒指的顺序生成。单件记账上限 10¹²。同名戒指不能重复装备。下投效果不跨轮，成长和电量能跨轮。</p>
 <div class="dlg-actions">${btn('guide','返回玩法','minor')}${btn('close','明白','primary')}</div>`
}
export function options(s){
 return `<h2>开一局</h2><p>新局会替换当前进度。可以先导出记录，稍后导入接着玩。</p>
 <label class="field">随机种子 <input id="newseed" inputmode="numeric" type="number" min="0" max="4294967295" value="${s.seed}" step="1">${btn('rand','随机','minor')}</label>
 <div class="dlg-actions">${btn('save','导出记录','minor')}${btn('import','导入记录','minor')}${btn('manual','按此种子开始','primary')}</div>
 <p class="tiny">配置 ${signature(s.cfg)}　·　同一版本、种子和操作可逐投复算。${signature(s.cfg)===signature(preset)?'当前为默认规则。':'当前为自定规则。'}</p>
 ${signature(s.cfg)!==signature(preset)?btn('restore','使用默认规则重新开始','minor wide'):''}`
}
export function confirmUse(s,i){
 const k=s.cards[i],why=cardReason(s,k)
 if(!k)return ''
 const first=die(s,s.selected[0])
 let msg=why||'使用后消耗一张，不可撤回。'
 if(!why&&k==='extra'&&s.cues>=shots(s)-s.t+1)msg='剩余每一投都已有一杆。现在使用会浪费球杆，建议留到下一轮。'
 if(!why&&['power','echo','net'].includes(k))msg='这张卡只在本投出杆时生效，收分后不保留。'
 if(!why&&['mark','copy','etch'].includes(k))msg='目标为 #'+first.uid+' '+label(first.k)+'。改变选件顺序不会转移效果。'
 return `${detail(s.cfg,k)}<p>${msg}</p><div class="dlg-actions">${btn('close','返回','minor')}${btn('use-'+i,'使用这张卡','primary',disable(why))}</div>`
}
export function replacement(s,cmd,i){
 const k=cmd==='buy'?s.shop[i].k:s.offers[i],d=index[k],items=d.type==='ring'?s.rings:s.cards
 return `<h2>换下哪一件</h2><p>${titles[d.type]}栏已满。换下的物件会离开本局。${cmd==='buy'?'确认后扣 '+s.shop[i].cost+' 筹码。':''}</p>${detail(s.cfg,k)}<div class="bag-grid">
 ${items.map((id,j)=>btn('swap-'+cmd+'-'+i+'-'+j,art(id)+'<b>'+label(id)+'</b>','bagged',tip(id))).join('')}</div>
 <div class="dlg-actions">${btn('close','不换了','minor')}</div>`
}
export function feedback(s){
 return `<h2>标记此刻</h2><p>${at(s)}　·　第 ${s.moves.length} 个操作后</p>
 <div class="mark-form"><label>这一刻的感受<select id="note-topic">${topics.map(k=>`<option>${k}</option>`).join('')}</select></label>
 <textarea maxlength="240" id="note-body" placeholder="可以写下你在犹豫什么，或哪里和预期不一样。"></textarea></div>
 <p class="tiny">仅保存在本机，导出本局 JSON 时一并带出。不会自动发送。</p>
 <div class="dlg-actions">${btn('close','取消','minor')}${btn('pin','保存标记','primary')}</div>`
}
export function history(s,canResume=false){
 const groups=Array.from({length:s.round},(_,i)=>{
  const round=i+1,entries=s.logs.filter(a=>a.round===round),r=entries.find(a=>a.kind==='close')
  const rows=entries.filter(t=>t.kind==='score').map(x=>`<tr><td>${x.t}</td><td>${x.each.map(d=>`<span class="history-die" ${tip(d[1])}>${label(d[1])} <b>${fmt(d[3])}</b></span>`).join(' ')}</td><td>${x.used.map(label).join('、')||'—'}</td><td>${x.strike?(x.strike.protected?'保护':x.chain+' 连')+' '+signed(x.points-x.before):'—'}</td><td>${btn('past-'+x.move,fmt(x.points)+' ›','inline')}</td></tr>`).join('')
  const trade=entries.filter(t=>['take','buy','cut','refresh'].includes(t.kind)).map(t=>{
   const desc={cut:'移除',take:t.k?'领取':'跳过',buy:'购买',refresh:'刷新'}[t.kind]
   return `<span>${desc} ${t.k?label(t.k):''}${t.cost?' −'+t.cost:''}</span>`
  })
  return `<details ${round===s.round||round===s.round-1?'open':''}><summary>第 ${round} 轮　${r?r.passed?'通过':'未过':'进行中'}　${fmt(r?.earned??s.earned)} / ${fmt(s.cfg.goals[i])}　<small>${entries[0]?.bag} 件 · ${entries[0]?.rings.length} 戒</small></summary>
   ${rows?`<table class="runs"><thead><tr><th>投</th><th>逐件得分</th><th>卡片</th><th>补杆</th><th>明细</th></tr></thead><tbody>${rows}</tbody></table>`:'<p>本轮还没有收分。</p>'}
   <div class="trace">${trade.join('')}</div>
   </details>`
 }).reverse().join('')
 return `<div class="section-head"><div><h2>逐投记录　<small>${fmt(s.total)} 分</small></h2><p>种子 ${s.seed}　·　配置 ${signature(s.cfg)}　·　点击得分可复算该投</p></div>
 <div class="rowbtn">${btn('note','标记此刻　N','outline')}${btn('save',ico('download',15)+' 导出','minor')}${btn('import',ico('upload',15)+' 导入','minor')}</div></div>
 ${s.notes?.length?`<details class="mark-list" open><summary>我的标记　${s.notes.length}</summary>${s.notes.map((n,i)=>`<div><span><b>${n.topic}</b>　${at(n)}<small>${html(n.body)||'已标记'}</small></span>${btn('returnnote-'+i,'回到这里','inline')}${btn('dropnote-'+i,'删除','inline')}</div>`).reverse().join('')}</details>`:''}
 <div class="chronicle">${groups}</div>`
}

