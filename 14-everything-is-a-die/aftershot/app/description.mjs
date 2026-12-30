import {label,lookup,text,titles,tiers,paths,index,value} from '../model/catalogue.mjs'
import {signature,tableNames,table,stageNames,chapter} from '../model/rules.mjs'
import {lookback} from '../engine/lookback.mjs'
import {goal,shots,prize,canAim,cardReason,capacity,die,hand,bagCount,limit} from '../engine/game.mjs'
import {isMetal} from '../engine/table.mjs'
import {sourceName,equation} from '../engine/score.mjs'
import {odds,access,focus,showRate,prunePrice,refreshPrice,prices} from '../engine/supply.mjs'
import {fmt,pad,signed,html,ico,art,ac,tip,tones,tint,ports,btn,cost,cls,status,faces,disable,pct,fill} from './ui.mjs'
export const envDesc={
 felt:'标准摩擦和回弹。圈内按停止位置计算。',
 rubber:'本轮桌边回弹系数提高到 0.96。碰边能改变落点。',
 ice:'本轮底面摩擦降至 0.074。更容易滑到边线。',
 small:'本轮台面长宽各缩至 84%，中圈保持原尺寸。'
}
export function detail(cfg,k,x=null){
 const d=lookup(k),r=d.type==='die',sc=r&&x?status(x):''
 return `<div class="detail"><div class="objecthead">${art(k)}<div><small style="color:${tones[d.rank]}">${d.code}　${d.type==='card'?titles.card+' · '+cls(d):tiers[d.rank]+' · '+cls(d)}</small><h3>${d.title}</h3></div></div>
 <p>${text(cfg,k)}</p>${sc?`<p class="buff">#${x.uid}　${sc}</p>`:''}${r?`<div class="face">${k==='shell'?'面值固定为 0':faces(d.shape)}</div>`:''}
 <div class="ports"><span>${d.role}</span>${ports(d)}</div></div>`
}
export function contextHint(s,k){
 const d=index[k],n=s.bag.length,h=capacity(s)
 if(!d)return ''
 if(d.type==='die'){
  const copies=s.bag.filter(t=>t.k===k).length
  return '拿后袋量 '+(n+1)+' 件。按当前袋子，下轮首手见到它的概率 '+pct(showRate(n+1,copies+1,h))+'。其他独有物 '+pct(Math.min(h/n,1))+' → '+pct(Math.min(h/(n+1),1))+'。'
 }
 if(d.type==='ring'){
  const b=lookback(s,k)
  if(b?.hand)return '按当前袋量，独有物的首手概率 '+pct(Math.min(h/n,1))+' → '+pct(Math.min((h+value(s.cfg,k))/n,1))+'。'
  return b?.custom||''
 }
 if(k==='battery'&&!s.bag.some(t=>lookup(t.k).ops.some(x=>x.op==='charge')))return '袋内还没有充能物。可以留到以后使用。'
 if(k==='slot'&&s.cfg.limit>=s.cfg.hand)return '需要有足够的手牌填满额外出手位。'
 if(['echo','net','power'].includes(k))return '要为这张卡留一杆。出杆后再用就晚了。'
 return ''
}
export function tags(s,k,uid,reward=false){
 const d=lookup(k),t=s.turn?.result?.rows.find(t=>t.d.uid===uid)
 const note=reward?contextHint(s,k):''
 return detail(s.cfg,k,uid?die(s,uid):null)+(note?`<p class="recent-stats">${note}</p>`:'')+(t?`<div class="tipscore">${t.pose}　${equation(t,s.turn.result,fmt)}</div>`:'')+
  (d.type==='die'?`<p class="tiny">${d.rank?'悬停查看效果　·　Shift 展开术语':'点选出手，未投出的会留在手里'}</p>`:'')
}
export function terms(){
 return `<div class="terms"><b>面值</b> 读朝上的面或姿势。加分不会改变面值。<br><b>近邻</b> 任意两刚体的中心水平距离 ≤ 2.12。<br><b>碰边 / 碰到</b> 本投累计。<b>连碰</b> 只认补杆从首击件传出去的冲击，包括首击件。<br><b>本地得分</b> 自身加完分并乘完件倍率，尚未收集、全台放大或追记。<br><b>永久</b> 保留至本局结束。留手和返场按同一件编号。</div>`
}
export const timeline=(s,more=false)=>`<div class="timeline">${s.cfg.goals.map((g,i)=>{
 const key=i+1,big=key%4===0,here=key===s.round,r=s.logs.find(x=>x.kind==='close'&&x.round===key)
 return `<span class="${r?r.passed?'done':'fail':here?'here':''} ${big?'boss':''}" title="第 ${key} 轮 · ${g} 分${s.cfg.freeRings.includes(key)?' · 送戒指':''}">${r?r.passed?'✓':'×':big?'◆':more?key:''}</span>`
}).join('')}</div>`
export function route(s){
 return `<div class="section-head"><div><h2>十二轮赛程</h2><p>每轮要求当轮达标，总分累计。金色为免费戒指，蓝色为商店戒指。</p></div>${btn('guide','玩法说明','minor')}</div><div class="schedule">${s.cfg.goals.map((g,i)=>{
  const j=i+1,r=s.logs.find(a=>a.kind==='close'&&a.round===j)
  return `<div class="${j===s.round?'current':''}"><small>第 ${j} 轮　${stageNames[i]}</small><h3>${fmt(g)} <small>分 / ${s.cfg.throws[i]} 投</small></h3><span>${s.cfg.freeRings.includes(j)?'<em>免费戒指</em> ':''}${s.cfg.sellRings.includes(j)&&s.cfg.shop?'<b>戒指上架</b> ':''}${s.cfg.premium.includes(j)&&s.cfg.diceWeights[Math.floor(i/4)].slice(2).some(Boolean)?'稀有保底 ':''}${s.cfg.tables[i]!=='felt'?tableNames[s.cfg.tables[i]]:''}</span><strong>${r?(r.passed?'✓ ':'× ')+fmt(r.earned):j===s.round?'进行中':''}</strong></div>`
 }).join('')}</div>`
}
const effects={grow:'永久',repeat:'追记',mul:'件倍率',team:'全台',add:'加分',top:'面值',fuel:'充能',spawn:'复制',cash:'筹码',debt:'空壳',return:'返手',break:'碎裂',charge:'剩余电量',fire:'放电',nextDraw:'下投加抽',nextTeam:'下投全台',nextMul:'下投首位',nextEach:'下投每件',nextAdd:'下投首位'}
export const later=e=>(effects[e.op]||e.op)+(['nextTeam','nextMul'].includes(e.op)?' ×':' +')+e.v
export function physical(t){
 return [t.pose,t.raw!==t.point?'改为 '+t.point:'',t.start?'首击':t.hit?'连碰':'',t.wall?'碰边':'',t.center?'圈内':'',t.holds?'承托':'',t.stack?'叠起':'',t.held?'留手':'',t.near.length?'近邻 '+t.near.map(i=>'#'+(i+1)).join('/'):'孤立',t.contact.length?'碰到 '+t.contact.map(i=>'#'+(i+1)).join('/'):'',t.fired?'放电':'',t.back?'返手':'',t.broken?'裂纹':''].filter(Boolean).join(' · ')
}
function line(e){
 return `<span>${e.note}${sourceName(e)}${e.from>=0?' #'+(e.from+1):''} ${e.op==='collect'?'收 +':e.op==='mul'||e.op==='team'?'×':e.op==='repeat'?'追记 +':e.op==='grow'?'永久 +':'+'}${fmt(e.v)}</span>`
}
export function ledger(s,detailIdx){
 const t=s.turn,{result:r,strike,first}=t
 const paths=t.board.transfers.map(([step,a,b])=>`<span>${(step/80).toFixed(2)} s　#${t.board.ids[a].owner+1} → #${t.board.ids[b].owner+1}</span>`).join('')
 return `<div class="section-head"><div><small>第 ${s.round} 轮 / 第 ${s.t} 投</small><h2>${fmt(r.points)} 分　<small>面值合计 ${r.rows.reduce((a,b)=>a+b.point,0)} · 全台 ×${r.global}</small></h2></div>${strike?`<strong class="${r.points>=first?'green':'red'}">${fmt(first)} → ${fmt(r.points)}　${signed(r.points-first)}</strong>`:''}</div>
  ${strike?.protected?`<p>安全网已生效。试杆 ${strike.trial} 分低于原分，整投恢复。</p>`:''}
  ${paths?`<div class="trace"><b>冲击传递</b> ${paths}</div>`:''}
  <p class="tiny">每件先加分，再读收集，乘件倍率、全台倍率和记分次数。下方编号按本投出手顺序。</p>
  <div class="receipt">${r.rows.map(v=>`<div class="${v.i===detailIdx?'chosen':''}" ${tip(v.id,v.d.uid)}>
   ${art(v.id)}<section><div class="flex"><b>#${v.i+1}　${label(v.id)} ${v.d.temp?'· 临时':''}</b><b class="calc">${equation(v,r,fmt)}</b></div>
   <small>${physical(v)}</small>
   <div class="trace">${[...v.add,...v.shared,...v.factor,...r.common,...v.copies].map(line).join('')||'<span>只计面值</span>'}</div></section></div>`).join('')}</div>
  ${r.post.length?`<div class="trace">${r.post.map(v=>'<span>'+sourceName(v)+' · '+later(v)+'</span>').join('')}</div>`:''}
  <p class="tiny">${t.board.settled?'已停稳':'达到步数上限，按末帧判定'} · ${t.board.steps} 步　模拟种子 ${t.ctx.seed}　${t.ctx.keys.length} 件 / ${t.board.ids.length} 个刚体</p>`
}
export function bagView(s,cut=false){
 const n=s.bag.length,count=k=>s.bag.filter(x=>x.k===k).length
 return `<div class="section-head"><div><h2>${cut?'选择永久移除的一件':'投掷袋'}　<small>${n} 件</small></h2>
 <p>${cut?'每店一次。保留至少八件正式投掷物。':'概率指当前袋在下一轮随机抽 '+Math.min(n,capacity(s))+' 件时，至少看到一件同名物的机会。'}</p></div>${cut?cost(prunePrice(s)):''}</div>
 <div class="bag-grid">${s.bag.map(d=>{
  const k=d.k,where=s.hand.includes(d.uid)?'在手':s.discard.includes(d.uid)?'弃堆':'抽堆',bad=cut&&(k!=='shell'&&bagCount(s)<=8)
  return btn(cut?'cut-'+d.uid:'see-'+k,`${art(k)}<div><strong>${label(k)}</strong><small>#${d.uid} · ${['ready','landed'].includes(s.phase)?where+' · ':''}${pct(showRate(n,count(k),capacity(s)),0)}</small><small>${status(d)}</small></div>`,'bagged',tip(k,d.uid)+' '+disable(bad))
 }).join('')}</div>`
}
export function chance(s){
 const type=s.phase==='ring'?'ring':'die',a=odds(s,type).sort((x,y)=>y.p-x.p)
 return `<div class="section-head"><div><h2>本次奖励的发牌概率</h2><p>在本次三选一生成前，按当前持有物和桌上记录，枚举不放回的三格顺序。</p></div><b>${focus(s)?.name||'无定向'}</b></div><div class="scrollx"><table><thead><tr><th>物件</th><th>第一格</th><th>第二格</th><th>第三格</th><th>任一格</th></tr></thead><tbody>${a.map(x=>`<tr class="${s.offers.includes(x.k)?'selected':''}" ${tip(x.k)}><td>${label(x.k)} ${x.linked&&s.cfg.bridge>1?'×'+s.cfg.bridge:''}</td>${[x.p1,x.p2,x.p3,x.p].map(p=>'<td>'+pct(p,2)+'</td>').join('')}</tr>`).join('')}</tbody></table></div><p>×${s.cfg.bridge} 仅表示第三格抽取前的相对权重。任一格的概率整列相加为 300%。</p>`
}

