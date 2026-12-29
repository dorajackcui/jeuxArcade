const $=id=>document.getElementById(id),D=JSON.parse($('data').textContent)
const put=(id,v)=>$(id).innerHTML=v,esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),fmt=n=>n.toLocaleString('en-US'),pc=(n,d=1)=>d?(100*n/d).toFixed(2)+'%':'—',arr=(a,f)=>a.map(f).join(''),link=(u,t)=>'<a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+esc(t)+'</a>'
const ID=x=>D.ids[x]||x,cn=x=>String(ID(x)).split(' · ')[0],names=a=>a?.map(cn).join('、')||'—',tag=x=>'<span class="tag">'+esc(x)+'</span>',options=(id,ls,txt,fn=x=>x)=>put(id,'<option value="">'+txt+'</option>'+arr([...new Set(ls.filter(Boolean))],x=>'<option value="'+esc(x)+'">'+esc(fn(x))+'</option>')),val=id=>$(id).value,ck=id=>$(id).checked
const table=(cols,rows)=>'<div class="scroll"><table><thead><tr>'+arr(cols,c=>'<th>'+c+'</th>')+'</tr></thead><tbody>'+arr(rows,r=>'<tr>'+arr(r,v=>'<td>'+v+'</td>')+'</tr>')+'</tbody></table></div>'
function bind(ids,fn){for(const id of ids.split(' '))$(id).oninput=fn;fn()}
function page(){let k=location.hash.slice(1);if(!$(k)?.matches('section'))k='start'
 document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id==k))
 document.querySelectorAll('nav a').forEach(a=>{a.classList.toggle('on',a.hash=='#'+k);if(a.classList.contains('on'))$('nav').scrollLeft=a.offsetLeft-$('nav').offsetLeft-12})
 window.scrollTo({top:0,behavior:'instant'})}
onhashchange=page
const bv=t=>'https://www.bilibili.com/video/BV1HgqQYUEbH/?t='+t
document.querySelectorAll('[data-t]').forEach(a=>a.href=bv(a.dataset.t))
document.querySelectorAll('[data-d]').forEach(a=>a.href='https://www.bilibili.com/video/BV1e4ez6oEom/?p='+a.dataset.d.replace(',','&t='))
document.querySelectorAll('a[href^="https"]').forEach(a=>{a.target='_blank';a.rel='noreferrer noopener'})
function score(){
 const n=+val('rerolls'),f=2*n;let total=0
 const rows=[['四条 A · 4 级','150 + 5×11','16 + 5×8 + 4',205,60,162798,1055,'红蜡封使一张 A 再计一次，另有倍率增强。'],['两对 · 7 级','140 + 4×10','8',180,8,244142,1065,'两张人头、两张 10，无斐波那契加成。'],['顺子 · 1 级','30 + 10+9+8+7+6','4 + 8',70,12,277618,1075,'只有 8 触发斐波那契。'],['两对 · 7 级','140 + 20+16+30','8 + 2×8',206,24,392403,1085,'一张 Q 有奖励增强，两个 8 都触发。']]
 const nums=rows.map(r=>Math.floor(r[3]*((r[4]+f)*1.5+10)*195*9/400))
 put('finalhands',table(['牌型 / 录像','筹码 C','倍率 M','推算本手','推算累计','画面累计'],rows.map(([name,c,m,C,M,obs,t,extra],i)=>[link(bv(t),name)+'<small>'+extra+'</small>',c+' = <b>'+C+'</b>',m+(m==M?'':' = <b>'+M+'</b>'),fmt(nums[i]),fmt(total+=nums[i]),'<b>'+fmt(obs)+'</b>'+(obs===total?' ✓':'')])))
 put('total',fmt(total)+' 分');put('mult',n+' 次　F = +'+f);put('bars',arr(nums,m=>'<i style="width:'+m/5000+'%"></i>'));put('gap',(total>=300000?'过线 ':'还差 ')+fmt(Math.abs(total-300000))+' 分　·　与实局相差 '+fmt(Math.abs(total-392403))+' 分')
}
bind('rerolls',score);document.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{$('rerolls').value=b.dataset.r;score()})
for(const k of ['vb','vd'])put(k,arr(Object.entries(D[k]),([title,ls])=>'<h3>'+esc(title)+'</h3>'+arr(ls,([refs,txt])=>'<div class="trace"><div>'+arr(refs,([t,u])=>link(u,t))+'</div><div>'+esc(txt)+'</div></div>')))
const story={a:[
 [1,'开局','小盲 300。首手留三张梅花，弃五。绿色边框标示选中，弃牌时这些就是要扔掉的牌。'],
 [2,'再弃五张','上一轮补进的五张都不是梅花。牌堆余 39，再弃五张，继续保留 ♣J、♣10、♣8。'],
 [3,'已有同花','六张梅花，五张已经能过线。再弃三张追更大的牌，牌堆 34 → 31。'],
 [4,'出牌','♣K、Q、J、10、8。一级同花 (35 + 48) × 4 = 332，推算过线。下一步剩 3 手，结算 $3。'],
 [6,'首店 $7','两张明牌，两个包，望远镜 $10 买不起。花 $4 打开小丑包，下一步才见内容。'],
 [7,'包内二选一','选火箭，放弃交易卡。此时 $3。'],
 [8,'买太阳','用最后 $3 买单张太阳。第 9 步余额显示滞后，第 10 步归零，消耗牌保留到大盲。'],
 [11,'太阳改花色','大盲目标 450。把黑桃 J、4、3 改成红桃。手中原有红桃 J、9，这手当场凑齐五红桃。'],
 [12,'第一手','一级同花 (35 + 36) × 4 = 284。下一条 round_score 确认 284。'],
 [14,'第二手','弃四张后凑出 QQQ77。一级葫芦 (40 + 44) × 4 = 336，累计推算 620。结算 $4 + 剩 2 手 + 火箭 $1 = $7。'],
 [16,'次店 $7','明牌冥王星与奸诈小丑，优惠券仍为望远镜。先花 $3 买奸诈小丑。'],
 [17,'买秘术包','再花 $4 开包。此时余额用尽。'],
 [18,'三选一','选审判。它会随机生成小丑。往后一步看结果。'],
 [19,'三张常驻','火箭来自开包，奸诈来自直购，抽象来自审判。两张计分牌，一张经济牌。'],
 [21,'首个 Boss','支柱禁用已出过的两张梅花。下方可以勾选小丑，重算这手两对。'],
 [22,'进入底注 2','结算显示 $11。下一条余额仅 $5，且多了搭乘巴士，购买动作缺失。后续原始记录仍可拖动查看。']
],b:[
 [7,'首店 $6','花 $4 开普通小丑包。'],
 [8,'选模具','放弃可重复触发 2、3、4、5 的 Hack。下一帧是带永恒贴纸的模具，不能卖或摧毁。此时独占五槽，×5。'],
 [14,'第二店','从包里选微笑表情。人头牌计分时每张 +5 倍率。模具变 ×4。'],
 [29,'蓝色小丑','每张未抽牌给 +2 筹码。小丑区现在有三张，模具变 ×3。'],
 [37,'幻灵包','底注 2 第 5 轮。画面 $7，开大型幻灵包后 $1。入店早段有金额跳变，按可见动作记。'],
 [38,'卖笑脸','包内看见生命十字章、严峻、灵媒、神秘生物。先卖笑脸收回 $2。'],
 [39,'卖蓝色','再收回 $2，只剩模具。'],
 [40,'只剩一张','选择生命十字章，原本随机的目标只剩永恒模具。'],
 [41,'复制成功','两张模具都标永恒。两张都把自己与另一张算作空槽，合计 ×25。'],
 [59,'增加明牌位','付 $10 买 Overstock。之后能看三张明牌。'],
 [90,'灵魂','$8 超大秘术包出现灵魂。选中它，下步可见传奇特里布莱。包的另一次选择没有记录。'],
 [93,'选 K','五张标准包候选中选 ♠K。第 107 步再选 ♥K，第 154 步再添 ♠K。'],
 [150,'开放同名','花 $5 买马戏团长。模具降至 ×9，已持有的小丑可以再次出现。'],
 [173,'删两张','倒吊人销毁 ♦6、♦2，提高剩余牌中 K 的占比。'],
 [191,'两张 Q 升点','力量同时把 ♠Q、♥Q 变 K。两步后出现五条 K。'],
 [193,'五条 K','特里布莱触发五次，单算这一项为 ×32。'],
 [195,'第三张模具','在模具、开心小丑、模糊小丑中买模具。$68 → $57，下一帧可见闪箔，五槽满。模具合计 ×27。'],
 [249,'最后一店','余额 $59，两次重掷后 $48。进第八底注 Boss 前没有换掉五张常驻。'],
 [257,'四条 K','蔚蓝之铃强制选一张牌。这次打出四张 K 和一张 7。7200 是出牌前累计，不能当成本手得分。'],
 [258,'通关确认','界面进入底注 9，获得 $21，下一步 $73 → $94。之后是无尽模式。']
]}
const actions={StartNewRun:'开始',DiscardHand:'弃牌',PlayHand:'出牌',CashOut:'结算',SelectBlind:'选盲',BuyShopItem:'购买',SelectPackItem:'包内选取',UseConsumable:'用消耗牌',LeaveShop:'离店',SellItem:'卖出',RerollShop:'刷新商店',SkipPack:'跳过',BuyAndUseShopConsumable:'即买即用'}
let run='a'
function step(i){
 const ar=D[run];i=Math.min(ar.length-1,Math.max(0,Math.round(+i)||0));const x=ar[i]
 $('step').value=$('walk').value=i;$('prev').disabled=!i;$('next').disabled=i===ar.length-1
 const hit=story[run].find(s=>s[0]==i)
 put('rstory',hit?hit[2]:'原始事件。留意动作发生前后的余额和持有物，部分中间动作可能漏记。')
 put('rtitle','底注 '+x.ante+'　·　第 '+x.round+' 轮　/　'+(actions[x.action]||x.action));put('rmeta','视频 '+x.video_id+' / 局 '+x.run_index+' / 帧 '+x.frame_idx)
 document.querySelectorAll('[data-i]').forEach(b=>b.classList.toggle('active',b.dataset.i==i))
 let tiles=arr(x.hand,k=>'<span class="tile '+(x.sel.includes(k)?'sel ':'')+(/[♥♦]/.test(ID(k))?'red':'')+'">'+esc(ID(k))+'</span>')
 let list=[['盲注',names(x.blind_token)],['小丑',x.jokers.map((j,i)=>cn(j)+((x.joker_stickers?.[i]||[]).includes('eternal')?'〔永恒〕':'')+(x.joker_editions?.[i]==='e_foil'?'〔闪箔〕':'')).join('、')],['消耗牌',names(x.consumables)],['货架',names(x.cards)],['包',names(x.packs)],['券',names(x.vouchers)],['包内候选',names(x.packchoices)],['选中标记',names(x.sel)],['结算收入',x.cash_out!=null?'$'+x.cash_out:'']]
 put('event','<div class="row">'+tag('余额 $'+(x.dollars??'—'))+tag('剩 '+(x.hands_left??'—')+' 手 / '+(x.discards_left??'—')+' 弃')+tag('牌堆 '+(x.deck_remaining??'—'))+tag('当前累计 '+(x.round_score??'—'))+'</div><p>'+tiles+'</p><div class="stack">'+arr(list.filter(q=>q[1]&&q[1]!='—'),([k,v])=>'<div><b>'+k+'　</b>'+esc(v)+'</div>')+'</div><details><summary>核对原始事件字段</summary><div class="formula tiny">'+esc(JSON.stringify(x))+'</div></details>')
}
function pick(k){
 run=k;$('lessonA').hidden=k!='a';$('lessonB').hidden=k!='b'
 document.querySelectorAll('[data-run]').forEach(b=>b.classList.toggle('active',b.dataset.run===k))
 put('jump',arr(story[k],([i,t])=>'<button data-i="'+i+'">'+i+' '+t+'</button>'))
 document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>step(b.dataset.i))
 $('step').max=$('walk').max=D[k].length-1;step(story[k][0][0])
}
document.querySelectorAll('[data-run]').forEach(b=>b.onclick=()=>pick(b.dataset.run));$('step').onchange=e=>step(e.target.value);$('walk').oninput=e=>step(e.target.value);$('prev').onclick=()=>step(+val('step')-1);$('next').onclick=()=>step(+val('step')+1);pick('a')
bind('sly abstract rocket',()=>{let c=ck('sly')?50:0,m=ck('abstract')?3*(1+ck('sly')+ck('rocket')):0,t=(38+c)*(2+m);put('bossmath','(20 + 10 + 8 + '+c+') × (2 + '+m+') = '+t+'　'+(t>=600?'一手过线':'还差 '+(600-t)))})
const stages=[['首店',1,0,0],['复制后',2,0,0],['加入特里布莱',2,1,0],['加入马戏团长',2,1,1],['第三张模具',3,1,1]]
let stage=2
function calcSt(){let [label,n,x,y]=stages[stage],k=+val('kings'),a=5-x-y,z=a**n*2**(k*x)
 put('slots',arr(Array.from({length:5},(_,i)=>i<n?'模具':i<n+x?'特里布莱':i<n+x+y?'马戏团长':'空位'),s=>'<div class="shopitem">'+s+'</div>'))
 put('stencil','×'+z);put('stformula',a+' ^ '+n+' × 2 ^ '+k*x+' = '+z);put('kc',k)
 document.querySelectorAll('[data-stage]').forEach(b=>b.classList.toggle('active',b.dataset.stage==stage))}
put('plans',arr(stages,([t],i)=>'<button data-stage="'+i+'">'+t+'</button>'));document.querySelectorAll('[data-stage]').forEach(b=>b.onclick=()=>{stage=+b.dataset.stage;calcSt()});bind('kings',calcSt)
function pages(id,ls,cols,make,p=0,size=14){
 const np=Math.ceil(ls.length/size)
 put(id,'<div class="row space"><span class="meta">共 '+ls.length+' 条</span>'+(np>1?'<div class="pager"><button '+(p===0?'disabled':'')+'>上页</button>'+(p+1)+' / '+np+'<button '+(p>=np-1?'disabled':'')+'>下页</button></div>':'')+'</div>'+(ls.length?table(cols,ls.slice(p*size,p*size+size).map(make)):'<p>没有符合的记录，可以尝试清空搜索或切换类别。</p>'))
 $(id).querySelectorAll('.pager button').forEach((b,i)=>b.onclick=()=>pages(id,ls,cols,make,p+(i?1:-1),size))
}
options('deck',D.shops.map(s=>s.deck),'全部牌组',cn)
const stakeCN={stake_gold:'金注',stake_white:'白注',stake_black:'黑注',unk:'未读到'}
options('stake',Object.keys(stakeCN),'全部赌注',s=>stakeCN[s])
let key=r=>r.video_id+'-'+r.run_index
const packs=new Map(D.open.map(r=>[key(r),r]))
function showShop(){
 const find=val('findshop').trim().toLowerCase()
 const ls=D.shops.filter(r=>(!val('deck')||r.deck==val('deck'))&&(!val('stake')||(r.stake||'unk')==val('stake'))&&(val('face')===''||r.faceup_jokers==val('face'))&&[r.video_id,...r.cards,...r.packs,...r.vouchers,...(packs.get(key(r))?.choices||[])].some(k=>(k+' '+ID(k)).toLowerCase().includes(find)))
 put('shopstats',table(['明牌小丑','首店数','先开普通小丑包','比例'],[0,1,2,3].map(n=>{let a=ls.filter(x=>n==3||x.faceup_jokers==n),m=a.filter(x=>x.first_open_buffoon).length;return [n==3?'合计':n+' 张',a.length,m,pc(m,a.length)]})))
 pages('shoplist',ls,['视频 / 局 / 帧','入店','明牌与券','第一包 / 第二包','首个动作','开包后复核'],r=>{
  let pk=packs.get(key(r)),act=r.first_open_buffoon?'开普通小丑包':actions[r.action]+(r.action=='LeaveShop'?'':' · '+names(r.sel))
  return [r.video_id+' / '+r.run_index+'<small>帧 '+r.frame_idx+'</small>',cn(r.deck)+'<small>'+stakeCN[r.stake||'unk']+' · $'+r.dollars+'</small>',esc(names(r.cards))+'<small>'+esc(names(r.vouchers))+'</small>',arr(r.packs,v=>'<div>'+cn(v)+'</div>'),act,!pk?'—':!pk.ok?'证据不足':names(pk.choices)+'<small>'+(pk.action=='SkipPack'?'跳过':'拿 '+names(pk.selection))+'</small>']
 },0,10)
}
bind('deck stake face findshop',showShop)
put('ante',table(['底注','白 / 红','绿至蓝','紫至金'],[[300,300,300],[800,900,1000],[2000,2600,3200],[5000,8000,9000],[11000,20000,25000],[20000,36000,60000],[35000,60000,110000],[50000,100000,200000]].map((r,i)=>[i+1,...r.map(fmt)])))
put('packs',table(['包种','普通','大型','超大','非保底占比'],['标准 · 扑克牌入库','秘术 · 塔罗即用','天体 · 星球即用','小丑 · 纳入常驻','幻灵 · 当场使用'].map((n,i)=>[n,i<3?'3 选 1':'2 选 1',i<3?'5 选 1':'4 选 1',i<3?'5 选 2':'4 选 2',pc([6.5,6.5,6.5,1.95,.97][i],22.42)])))
bind('pool valid tries',()=>{let n=+val('pool'),k=+val('valid'),t=+val('tries');put('pn',n);put('vn',k);put('tn',t)
 put('prob',table(['至少看见一次','指定 1 张','任意合适牌'],[['单牌位 × '+t,t,.5],['首包 2 个候选',2,.7],['多 20 种后单牌位 × '+t,t,.5]].map(([s,q,p],i)=>[s,...[1,k].map(h=>pc(1-(1-p*h/(i==2?n+20:n))**q))])))})
function choose(n,k){let x=1;for(let i=0;i<k;i++)x=x*(n-i)/(i+1);return x}
bind('bag wanted',()=>{const n=+val('bag'),k=+val('wanted');put('bagN',n);put('bagK',k);put('bagout',table(['看见至少 1 件','直接发 5','看 8 选 5'],[n,n+1].map(s=>[s+' 件物品',...[5,8].map(i=>pc(1-choose(s-k,i)/choose(s,i)))])))})
put('patch',arr(D.patch,([date,era,title,k,t,n,u])=>'<div class="trace"><div>'+link(u,date)+'<small> '+esc(era)+'</small></div><div><b>'+esc(k)+'</b>　'+esc(t)+'<br><small>'+esc(n)+'</small></div></div>'))
put('photo',arr(D.screens,(s,i)=>'<option value="'+i+'">'+s[0]+' / 图 '+s[1]+'　'+s[2]+'</option>'));$('photo').value=2
bind('photo',()=>{let s=D.screens[+val('photo')];put('pc','<p>'+arr(['余额','目标','余投','容量','候选','跳过所得','直售价','包价','刷新','移除','下关'],(x,i)=>s[i+3]?tag(x+' '+s[i+3]):'')+'</p><b>画面可见</b><p>'+esc(s[14])+'</p><b>自述或推算</b><p>'+esc(s[15]||'无')+'</p>'+link(s[16],'↗ 打开原图 '+s[1]))})
const rar={Common:'普通',Uncommon:'罕见',Rare:'稀有',Legendary:'传奇'}
const ph={'N/A':'其他规则','Indep.':'独立结算','On Scored':'逐张计分','On Held':'留在手牌','On Played':'打出时','On Discard':'弃牌时','On Other Jokers':'其他小丑结算时','On Blind Select':'选盲时',Mixed:'多时机','Copied ability':'复制效果'}
const labels=new Map(Object.values(D.ids).filter(v=>v.includes(' · ')).map(s=>s.split(' · ').reverse()))
let g='B'
function lib(){
 const type=val('kind'),q=val('query').trim().toLowerCase(),r=val('rarity'),p=val('phase')
 const cnname=z=>z.cn||((g=='B'&&labels.get(z.name))||'')
 let ls=D.cat.filter(z=>z.game==g&&(!type||z.type==type)&&(!r||(r=='missing'?!z.effect:z.rarity==r))&&(!p||z.phase==p)&&[z.name,z.type,cnname(z),z.effect,z.unlock,z.spawn].join(' ').toLowerCase().includes(q))
 pages('catalog',ls,['名称','分类 / 价格','效果与出现条件','核查'],z=>{
 let unlock=z.unlock==='Available from start.'?'初始解锁':z.unlock
 return [esc(cnname(z)||z.name)+(cnname(z)?'<small>'+esc(z.name)+'</small>':''),tag(z.type)+[rar[z.rarity]||z.rarity,z.cost].filter(x=>x&&x!='N/A').join(' · ')+'<small>'+esc(ph[z.phase]||z.phase)+'</small>',(esc(z.effect)||'<span class="mark">缺可靠效果</span>')+(z.spawn?'<small>局内需满足　'+esc(z.spawn)+'</small>':'')+(unlock?'<small>'+esc(unlock)+'</small>':''),link(z.src,z.missingPage?'目录 ↗':'来源 ↗')+arr(z.supplement||[],(u,i)=>'<br>'+link(u,'补证 '+(i+1)))]
 })
}
function game(x){
 g=x;let ls=D.cat.filter(z=>z.game==g)
 $('gb').classList.toggle('active',x=='B');$('gd').classList.toggle('active',x=='D')
 options('kind',ls.map(z=>z.type),'全部类别',k=>k+' · '+ls.filter(z=>z.type==k).length)
 options('rarity',[...ls.map(z=>z.rarity),...(x=='D'?['missing']:[])],'全部稀有度',k=>k=='missing'?'缺效果的 15 项':rar[k]||k)
 options('phase',ls.map(z=>z.phase),'全部时机',k=>ph[k]||k);$('phase').hidden=g=='D'
 $('kind').value=g=='B'?'小丑牌':'骰子';$('query').value=''
 put('scope',g=='B'?'326 条规则。150 张小丑、22 张塔罗、12 张星球、18 张幻灵、32 张优惠券，还有标签、牌组、赌注、牌面修饰与 Boss。':'316 条记录。147 颗骰子、94 枚戒指、26 张卡、12 种手掌、24 个 Boss，另有 13 项附魔与诅咒。15 颗骰子缺可靠效果，其他记录也可能是部分效果。目录不代表同一商店的抽取池。')
 lib()
}
$('gb').onclick=()=>game('B');$('gd').onclick=()=>game('D');game('B');bind('kind rarity phase query',lib)
options('artfilter',D.articles.map(x=>x[0]),'全部文章')
bind('artfilter',()=>put('arts',arr(D.articles.filter(x=>!val('artfilter')||x[0]==val('artfilter')),([g,t,q,b,n,u])=>'<div class="read"><div>'+tag(g)+'<br>'+link(u,t+' ↗')+'</div><div><h3>'+esc(q)+'</h3><p>'+esc(b)+'</p><p><em>'+esc(n)+'</em></p></div></div>')))
page()
const palette=['#e7e9e5','#c8e3d7','#9ccfba','#62b6a0','#258d80','#0d4b49']
put('legend',arr(palette,(c,i)=>'<span class="tiny" style="margin-right:14px"><b style="color:'+c+'">■</b> '+i+' 张</span>'))
function viewCurve(){
 const series=D.tempo[val('cohort')]
 put('tempo',arr(series,(ns,i)=>{
 const sum=ns.reduce((a,b)=>a+b)
 return '<button class="strip" data-row="'+i+'"><span>第 '+(i+2)+' 轮</span><span class="flexbar">'+arr(ns,(n,j)=>'<i title="'+j+' 张 · '+n+' 局" style="background:'+palette[j]+';width:'+pc(n,sum)+'"></i>')+'</span><span>满槽 '+pc(ns[5],sum)+'</span></button>'
 }))
 const buttons=$('tempo').querySelectorAll('button')
 buttons.forEach((b,i)=>b.onclick=()=>{
 let ns=series[i],sum=ns.reduce((a,b)=>a+b)
 put('tmsg','<b>第 '+(i+2)+' 轮　平均 '+(ns.reduce((a,x,j)=>a+x*j,0)/sum).toFixed(2)+' 张　满槽 '+ns[5]+' / '+sum+'</b><br>'+ns.map((n,j)=>j+' 张 '+n+' 局').join('　'))
 buttons.forEach(z=>z.classList.toggle('chosen',b===z))
 })
 buttons[7].click()
}
bind('cohort',viewCurve)
