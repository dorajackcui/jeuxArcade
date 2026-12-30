import {go} from './config.mjs'
import {num,fmt,pct} from './ui.mjs'
import stats from '../research/levers.json'
import split from '../research/split.json'
import econ from '../research/economy.json'
export {econ}
const diff=v=>(v>0?'+':'')+num(v*100)+' pp'
function effects(e,labels=null){
 return `<div class="mini-values">${e.map((a,i)=>`<div><b>${labels?.[i]??a.name}</b><strong>${diff(a.average)}</strong><small>${diff(a.lo)} 至 ${diff(a.hi)}</small></div>`).join('')}</div>`
}
const mode=(g,b)=>g.mask&b?'偏好':'综合'
export function experimentsView(){
 return `<article class="sheet"><h3>问题出在选什么，还是怎么投</h3>
 <p>发布参数 ${stats.signature}。256 个新种子 × 8 种策略。奖励和购物优先拿“连碰”或“靠拢”物件，估值 +6。选手牌时 +2.76。每组使用同一瞄准方式。</p>
 <table><thead><tr><th>奖励</th><th>购物</th><th>选件</th><th>通关 / 局数</th><th>通关率</th><th>每店买件¹</th><th>每店移除</th><th>偏好件出手²</th><th>三连 / 杆</th><th>末轮袋量</th></tr></thead>
 <tbody>${stats.groups.map(g=>`<tr><td>${mode(g,1)}</td><td>${mode(g,2)}</td><td>${mode(g,4)}</td><td>${g.won} / ${g.n}</td><td>${pct(g.won/g.n)}</td><td>${num(g.dice,2)}</td><td>${num(g.cuts,2)}</td><td>${pct(g.tagged)}</td><td>${pct(g.links)}</td><td>${g.bags[2].med}</td></tr>`).join('')}</tbody></table>
 <p>¹ 仅付费投掷物。² 所有主动出手件中带任一偏好标签的比例。末轮只统计到达者。以下为一次只改变一个开关的平均差，在每个种子内部先平均其他组合，再按种子估计近似 95% 区间。</p>
 ${effects(stats.effects)}
 <p>种子 951000–951255。共 ${fmt(stats.groups.reduce((n,g)=>n+g.shots,0))} 投。951085 的第 6 轮末投在四组中出现同一物理截尾。延长到 1,856 步停稳，各件分数和 520 总分均未变。</p></article>
 <article class="sheet"><h3>把免费奖励再拆一层</h3>
 <p>固定综合购物、选件和瞄准，再用独立种子 961000–961255 分开两种免费奖励。标签偏好会挤掉其他选择，不代表某个特定物件必弱。</p>
 <table><thead><tr><th>免费投掷物</th><th>免费戒指</th><th>通关 / 样本</th><th>通关率</th><th>免费拿件中带标签</th><th>免费拿戒中带标签</th><th>末轮袋量</th></tr></thead><tbody>
 ${split.groups.map(g=>`<tr><td>${mode(g,1)}</td><td>${mode(g,2)}</td><td>${g.won} / ${g.n}</td><td>${pct(g.won/g.n)}</td><td>${pct(g.dice.tag/(g.dice.seen-g.dice.skip))}</td><td>${pct(g.rings.tag/(g.rings.seen-g.rings.skip))}</td><td>${g.bag}</td></tr>`).join('')}
 </tbody></table>${effects(split.effects,['免费投掷物','免费戒指'])}
 <p>两项都值得检查。奖励界面的物件会提示拿后上手率，戒指可以回看刚才的条件覆盖率。能否帮助真人决策仍要看实测。</p></article>
 <article class="sheet"><h3>什么时候给戒指，能否省去商店</h3>
 <p>同样的 192 个种子，963000–963191。三次免费指第 2、6、10 轮后，六次免费为第 2、4、6、8、10、11 轮后。Y1、Y2 只移动第一枚。不买戒指与不进店由脚本控制。点组名将配置和操作策略装入 B 组。</p>
 <table><thead><tr><th>试验</th><th>通过第 4 轮</th><th>第 8 轮</th><th>通关</th><th>通关率</th><th>相对 Y0</th><th>配对区间</th><th>末轮戒指</th></tr></thead><tbody>
 ${econ.groups.map((t,i)=>`<tr><td>${go('economy:'+i,t.id+'　'+t.name,'inline')}</td><td>${t.s.stages[3].passed}</td><td>${t.s.stages[7].passed}</td><td>${t.s.won} / ${t.s.n}</td><td>${pct(t.s.won/t.s.n)}</td><td>${i?diff(t.d.diff):'—'}</td><td>${i?t.d.range.map(diff).join(' ～ '):'—'}</td><td>${t.s.stages[11].gear??'—'}</td></tr>`).join('')}
 </tbody></table><p>比较 Y4 和 Y5 可以单独看同样的免费戒指供给下，其余购物机会的合计作用。Y0 与 Y4 还改变了取得时间、备选数量和筹码压力。</p></article>`
}

