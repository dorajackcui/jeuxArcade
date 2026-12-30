import {fmt,num,pad,signed,html,ico,art,ac,tip,tones,tint,ports,btn,cost,cls,status,faces,disable,pct,fill} from './ui.mjs'
import {go,sel,opt} from './config.mjs'
import {group} from './charts.mjs'
import {preset,signature} from '../model/rules.mjs'
import {lookup,index,label,text} from '../model/catalogue.mjs'
import forks from '../research/forks.json'
import books from '../research/examples.json'
import {report} from './library.mjs'
export {books,forks}
export const cases=[
 [830001,140,'13 点如何结成 3,654 分','重锤杆碰到杯筊，只多了 4 点基础加分。同一件同时是收入来源和被收集的对象，放大了差距。'],
 [830019,95,'补一杆也会丢 164 分','初掷 1,226 分，收杆 1,062 分。去掉这一杆，或者找另一个首击件。'],
 [830005,135,'五件不同物品，四件连碰','配重戒、剧场戒和五角星先后提供全台倍率。比较日月币和小点怎样相互作用。'],
 [830021,151,'谁在吃永久成长','末轮第二投，六面骰和双生小猪同场。查看刻分怎样进入临时件与收集者。'],
 [830325,31,'为什么这手只投三件','节拍戒能把小手的收益留给下一投。这并不保证赚分，尤其在最后两投。']
]
export function examples(state){
 const q=report.fork,row=forks.rows.find(x=>x.seed===state.fork)||forks.rows[0]
 return `<div class="section-head"><div><h2>从决定发生的地方接手</h2><p>以下均为 Dice Everything 基准脚本的真实输入。可以只看算式，或把原始局面载入游玩区。恢复样局会先提醒保存已有进度。</p></div>
 ${go('branch:830000','接手第一枚戒指 '+ico('right',16),'primary')}</div>
 <div class="scene-grid"><div class="sheet"><div class="flex"><div class="eyebrow"><i class="point"></i> 830001 · 第 11 轮 · 第 1 投</div>${go('snapshot:830001:140','逐项验算 '+ico('right',15),'inline')}</div>
 <h2>一杆只加了 4 点，整台多了 1,020 分</h2>
 <p>桌面有橡胶球、斑马球、十二面骰、小黄鸭和杯筊。用了重锤杆，橡胶球击中杯筊。两件各 +2，五件的原始面值都没变。</p>
 <div class="incomes">
 ${[['ball','橡胶球','(1 + 4 + 2) × 12 × 6','360','504','+144'],['strip','斑马球','(1 + 84) × 6 × 6','2,196','3,060','+864'],['cup','杯筊','(3 + 2) × 6','18','30','+12']].map(([k,name,math,a,b,d])=>`<div ${tip(k)}>${art(k)}<div><strong>${name}</strong><p>${math}</p></div><span>${a} → <b>${b}</b></span><em>${d}</em></div>`).join('')}</div>
 <p>橡胶球碰边 ×2，小黄鸭放大 1 点件 ×3，边线戒再 ×2。斑马球收集它的本地分，60 变成 84。圣筊 ×2 与首投剧场戒 ×3 全台生效。另两件仍得 42 和 18。</p>
 <div class="flex-wrap">${go('resumeShot:830001:140','从初掷 2,634 分接手','primary')}${go('saveCase:830001','导出整局记录')}</div></div>
 <div class="sheet"><h3>再看四次决定</h3>
 ${cases.slice(1).map(([seed,m,title,note])=>{
  const x=books[seed].ledger.find(v=>v.move===m)
  return `<div class="case-row"><small>${seed}　·　第 ${x.round} 轮 / 第 ${x.t} 投</small><h4>${title}</h4><p>${note}</p>
  <div class="flex-wrap">${go('snapshot:'+seed+':'+m,'看明细','inline')}${go('resumeShot:'+seed+':'+m,x.strike?'重试补杆':'重做选件','inline')}${go('saveCase:'+seed,'保存记录','inline')}</div></div>`
 }).join('')}</div></div>
 <article class="sheet fork">
 <div class="flex"><h3>四个未来，从同一个选戒界面出发</h3>${go('forkCsv','导出分支 CSV')}</div>
 <p>种子 830000–830191，${q.reached} 局到达第 2 轮后的免费戒指。固定之前的所有动作，各选一枚或跳过，然后交还给综合策略。</p>
 <div class="summary-strip">${group('戒指能改胜负',q.different+' / '+q.reached,'只比较三枚戒指','orange')}${group('三枚都能赢',q.all)}${group('三枚至少一枚能赢',q.any)}${group('综合策略选中并赢',q.policy)}${group('只靠跳过能赢',q.rescuedBySkip)}</div>
 <div class="flex"><div class="flex-wrap"><b>选择种子</b>${sel('fork',Object.fromEntries(forks.rows.map(r=>[r.seed,'#'+r.seed])),String(row.seed))}
 ${go('flipFork:830007','跳过才能赢')}${go('flipFork:830012','四条都能赢')}</div>
 ${go('branch:'+row.seed,'接手这个选择点 '+ico('right',15),'minor')}</div>
 <div class="pick-strip">${row.bag.map(k=>`<span ${tip(k)}>${art(k)}</span>`).join('')}</div>
 <div class="routes4">${row.outcomes.map((o,i)=>{
  const k=row.offer[i]
  return `<section ${k?tip(k):''}><div class="info-head">${k?art(k):cost(3)}<div><b>${k?label(k):'跳过拿钱'}</b><small>${i===row.choice?'综合策略的选择':'反事实分支'}</small></div></div>
  <p>第 3 轮 ${fmt(o.gain[0])} 分</p><strong class="${o.pass===12?'green':''}">${o.pass===12?'通关':'止于第 '+(o.pass+1)+' 轮'}</strong><small>总分 ${fmt(o.pts)}</small></section>`
 }).join('')}</div><p>分支改变后，后续购买、卡片使用和加权都会跟着改变。这里只能解释这一套策略和流程里的总影响。不能把它当作一枚戒指的固定增分。</p></article>`
}
const sources=[
 ['D02.03.3','13 点 → 162 分','保留顶面，去掉硬币变 81。来源的覆盖范围和倍率需要分开记。','每件都有独立本地账，最后再乘全台与追记。'],
 ['D02.05.2','5 个位置只投 3 件','红掌第 5 战第 2 投只拿 7，下一投 1,716。留手和补手可以改变爆发时机。','允许少投。节拍戒在主动件 ≤3 时把全台倍率留给下一投。'],
 ['D02.15.3','手里 10 件，只补 1 件','手牌目标已改变。补 1 后用消耗品再摸 5，候选到 16 件，下一手自动补 0。','补手只填缺口，多出的不退回。加抽、免位和临时件分开写。'],
 ['L02-046','猴子 218，整转 289','铜箭同时放大来源和接收者。用已放大的局部分，才能解释第二次乘法。','斑马球先读来源本地分。收集者自己的倍率仍会参与，禁止收集之间递归。'],
 ['L08-074','三个位置，七笔成长','叠加效果产生了超过格子数的事件数。一帧图像看不出发生了几笔。','投掷物、刚体、效果事件分别记账，生成物不继续生成。'],
 ['compare','基础池为何没有被稀释到抽不出','普通池与稀有度入口分离。前期保留泛用条件，后期跳过变得更有价值。','第三个格子只为一个条件或收益缺口加权。还要单算入袋后抽上手的机会。']
]
export function evidence(state){
 const git='https://github.com/dorajackcui/jeuxArcade/tree/8149bb4802089496e21dbc2f66eabd5fb6d74cb3/12-symbol-lab'
 return `<div class="section-head"><div><h2>从原作实机到新规则</h2><p>点任一案例打开内嵌的原作逐手数据页。它与本版本的脚本实验分开保存。</p></div>${go('source:D02.05.2','查看原始 12 局 '+ico('right',16),'primary')}</div>
 <div class="source-split">
 <section class="sheet"><span>LUCK BE A LANDLORD　·　Linux 1.2.24</span><h2>10 局，801 转</h2>
 <p>8 胜 2 负，16,020 格。普通 43 种，145 种有稀有度，150 种非空记录。共享条件让同一件同时参与多个关系。三阶段跳过占比 15.5%、35.2%、51.9%，排除重掷后计算。</p>
 <a href="${git}/reference" target="_blank" rel="noopener">Godot 规则定位与拆解 ↗</a></section>
 <section class="sheet"><span>DICE A MILLION　·　Windows Demo 0.321.1</span><h2>2 局，36 战，174 投</h2>
 <p>白掌与红掌各 18 战，另 2 次结尾分别为 209、289，未到一百万。135 投恰选五件，32 张卡集中在 19 投。目录 69 / 45 / 13，默认开放 41 / 27 / 13。</p>
 <a href="${git}/dice-a-million" target="_blank" rel="noopener">GameMaker 事件定位与拆解 ↗</a></section>
 </div>
 <section class="sheet">
 <h3>原作里的可复查现象</h3>
 <div class="source-cases">${sources.map(([id,title,obs,design])=>`<div><div><small>${id}</small><h4>${title}</h4></div><p>${obs}</p><p>${design}</p>${go('source:'+id,'看原手 '+ico('right',13),'inline')}</div>`).join('')}</div>
 </section>
 <section class="sheet"><h3>缩短流程后保留哪些决策</h3>
 <table class="source-table"><thead><tr><th>问题</th><th>实机或代码</th><th>本作可调假设</th></tr></thead><tbody>
 <tr><td>出手</td><td>常规先见 8 件，通常可投 5 件，未投留手。</td><td>常规同样 8 选至多 5，复合物占一位，临时场上上限 10 件。</td></tr>
 <tr><td>节奏</td><td>3 幕 × 6 战，3、4、其余 5 投，合计 87 投。</td><td>3 幕 × 4 轮，3、3、其余 4 投，共 46 投。达标可提早收台。</td></tr>
 <tr><td>经济</td><td>18 / 36 战开始时已有余额足够覆盖目标。戒指看 3、9、15 节点与商店。</td><td>每轮单独查目标，历史总分不花掉。每 4 轮发一枚免费戒指，其余靠购物。</td></tr>
 <tr><td>难度</td><td>原作局数只够验证流程和举例，无法估计真人胜率。</td><td>先写失败点、用卡率与通关区间，再用不同种子做调参与验证。</td></tr>
 <tr><td>差异</td><td>原作的卡、戒指、符号给出分层和时机的参考。</td><td>新增落地后真实冲击。位置、姿态与时序给多种物件共享，桌面不再只是动画。</td></tr>
 </tbody></table>
 <p>原作运行由桌面输入脚本辅助，按当时可见选择操作。依据原版游戏记录、Godot PCK 脚本和 GameMaker 字节码分析。REA 用于识别，GameMaker 分支由 UndertaleModTool 复核。这里没有原作包体或商业资产。新作的目标值、角色、方向、物件条目和因果解释均属本项目的设计。</p>
 <a href="${git}/playtest" target="_blank" rel="noopener">查看实机记录的来源、方法和遗漏 ↗</a></section>`
}

