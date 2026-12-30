import {index,lookup,value,moments,label} from '../model/catalogue.mjs'
import {settings,VERSION,shots,goal,ensure,signature} from '../model/rules.mjs'
import {score,context,hand,die} from './score.mjs'
import {annotate,noteMap} from './feedback.mjs'
import {remember} from './lookback.mjs'
import {place,keep} from './table.mjs'
import {random,shuffle,deal,storeList,prunePrice,refreshPrice,equipped} from './supply.mjs'
export {hand,die,context,shots,goal}
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
const slot=(list,i)=>Number.isInteger(i)&&i>=0&&i<list.length
export const limit=s=>Math.min(s.cfg.limit+(s.buff.slot||0),10-(s.buff.copy?.length||0))
export const capacity=s=>s.cfg.hand+equipped(s,'glove')
export const inner=(s,id)=>s.bag.some(x=>x.k===id)
export const bagCount=s=>s.bag.filter(x=>x.k!=='shell').length
export const canAim=s=>s.phase==='landed'&&s.cues>0&&!s.turn.strike
export function addItem(s,k){
 ensure(lookup(k)?.type==='die','投掷物不存在')
 const item={uid:++s.next,k,age:0,times:0,q:0,plus:0}
 s.bag.push(item);return item
}
export function newRun(seed,overrides={},fixture=null){
 const cfg=settings(overrides)
 ensure(Number.isInteger(seed)&&seed>=0&&seed<4294967296,'种子需为 0 到 4294967295 的整数')
 const s={version:VERSION,seed,cfg,round:fixture?.round||1,coins:cfg.entryCash,bag:[],rings:[],cards:[],next:0,removed:0,
   total:0,best:0,throws:0,moves:[],logs:[],marks:{},recent:[],lab:!!fixture}
 for(const k of fixture?.bag||[...Array(cfg.initial[0]).fill('four'),...Array(cfg.initial[1]).fill('six')])addItem(s,k)
 if(fixture){s.rings=fixture.rings||[];s.cards=fixture.cards||[];s.coins=fixture.coins??s.coins}
 start(s);check(s)
 return s
}
export function draw(s,n){
 const got=[]
 while(n-->0){
  if(!s.draw.length){
   if(!s.discard.length)break
   s.draw=shuffle(s.discard,random(s,177,++s.cycle));s.discard=[]
  }
  const id=s.draw.shift()
  s.hand.push(id);got.push(id)
 }
 return got
}
function start(s){
 const order=shuffle(s.bag.map(x=>x.uid),random(s,100))
 Object.assign(s,{phase:'ready',t:1,cycle:0,earned:0,cues:s.cfg.cues+equipped(s,'spare'),hand:[],draw:order,discard:[],turn:null,prep:[],selected:[],used:[],buff:{},report:null,offers:[],shop:[],refresh:0,pruned:false})
 for(const d of s.bag){d.times=0;d.age=0}
 draw(s,capacity(s))
 s.selected=s.hand.slice(0,limit(s))
 s.logs.push({kind:'open',round:s.round,bag:s.bag.length,money:s.coins,rings:[...s.rings],cards:[...s.cards],hand:s.hand.slice(),goal:goal(s)})
}
export function select(s,ids){
 ensure(s.phase==='ready'&&Array.isArray(ids)&&ids.length<=limit(s)&&new Set(ids).size===ids.length&&ids.every(n=>s.hand.includes(n)),'出手位不合法')
 s.selected=ids.slice()
}
export function cardReason(s,k){
 if(!Object.hasOwn(moments,k))return '没有这种卡'
 if(!['ready','landed'].includes(s.phase)||s.turn?.strike)return '请在出手前或初掷后使用'
 const at=moments[k]
 if(at!=='either'&&at!==s.phase)return at==='ready'?'只能在初掷前使用':'初掷落地后、出杆前使用'
 if(at==='landed'&&!canAim(s))return '没有可用球杆'
 if(k==='draw'&&!s.draw.length&&!s.discard.length)return '抽堆和弃堆都空了'
 if(['copy','mark','etch'].includes(k)&&(!s.selected.length||die(s,s.selected[0]).k==='shell'))return '首件需为正式投掷物'
 if(k==='slot'&&(limit(s)+value(s.cfg,k)>8||limit(s)+value(s.cfg,k)+(s.buff.copy?.length||0)>10))return '主动出手最多 8 件，含复制最多 10 件'
 if(['flip','wax','power','net','mark'].includes(k)&&s.buff[k])return '本投已经用过'
 if(k==='battery'&&!hand(s).some(d=>lookup(d.k).ops.some(x=>x.op==='charge'))&&!s.buff.copy?.some(d=>lookup(d.k).ops.some(x=>x.op==='charge')))return '手中没有充能件'
 if(k==='copy'&&s.selected.length+(s.buff.copy?.length||0)+value(s.cfg,k)>10)return '超出场上 10 件上限'
 return ''
}
function use(s,j){
 ensure(slot(s.cards,j),'卡槽已空')
 const k=s.cards[j],reason=cardReason(s,k)
 ensure(!reason,reason)
 const n=value(s.cfg,k),b=s.buff,d=die(s,s.selected[0])
 let extra=''
 switch(k){
  case 'draw':extra=draw(s,n).map(id=>'#'+id).join(' ');break
  case 'paint':
   b.paints??={}
   for(const id of s.hand)b.paints[id]=(b.paints[id]||0)+n
   extra=s.hand.length+' 件';break
  case 'etch':d.plus+=n;extra=label(d.k)+' #'+d.uid;break
  case 'copy':b.copy??=[];for(let i=0;i<n;i++)b.copy.push({...d});extra='#'+d.uid;break
  case 'mark':b.max=d.uid;b.mark=true;extra='#'+d.uid;break
  case 'extra':s.cues+=n;break
  case 'net':b.net=true;break
  default:b[k]=(b[k]||0)+n
 }
 s.cards.splice(j,1);s.used.push(k)
 return {card:k,extra}
}
function toss(s,animate){
 ensure(s.phase==='ready'&&s.selected.length>0&&s.selected.length<=limit(s),'先选出手物件')
 const ctx=context(s)
 const sim=place(ctx.keys,ctx.seed,ctx.physical,null,null,animate)
 const result=score(s,ctx,sim)
 s.turn={ctx,board:keep(sim),result,first:result.points,original:null,strike:null}
 s.phase='landed'
 return {sim,result}
}
function cue(s,body,angle,animate){
 ensure(canAim(s)&&slot(s.turn.board.ids,body)&&Number.isFinite(angle)&&Math.abs(angle)<=7,'当前不能这样出杆')
 const {ctx,board,result:initial}=s.turn
 const action={body,angle,speed:s.buff.power||s.cfg.strength,lift:s.buff.power?4:1.85}
 const sim=place(ctx.keys,ctx.seed,ctx.physical,board,action,animate)
 const result=score(s,ctx,sim),protectedShot=!!s.buff.net&&result.points<initial.points
 s.cues--
 s.turn.strike={...action,protected:protectedShot,trial:result.points,chain:sim.chain.slice()}
 s.turn.original={board,result:initial}
 if(!protectedShot){s.turn.board=keep(sim);s.turn.result=result}
 else s.turn.rejected={board:keep(sim),result}
 return {sim,result,protectedShot}
}
export function prize(s,amount=s.earned,remaining=shots(s)-s.t){
 const clear=amount>=goal(s),extra=clear?Math.min(s.cfg.surplusCap,Math.floor(2*(amount-goal(s))/goal(s))):0
 return {base:clear?s.cfg.prize:0,extra,fast:clear?Math.max(0,remaining)*s.cfg.bankRate:0}
}
function close(s){
 const passed=s.earned>=goal(s),earn=prize(s),before=s.coins
 s.coins+=earn.base+earn.fast+earn.extra
 if(s.earned>=goal(s)*2)s.marks.rich=true
 const report={kind:'close',round:s.round,shots:s.t,earned:s.earned,goal:goal(s),passed,before,earn,money:s.coins,cues:s.cues}
 s.report=report;s.logs.push(report)
 if(!passed||s.round===12){s.phase=passed?'won':'lost';return}
 s.phase='gift';s.offers=deal(s,'die')
}
function bank(s,end){
 ensure(s.phase==='landed','先投掷')
 const {result:r,ctx,strike,first,board}=s.turn
 ensure(!end||s.earned+r.points>=goal(s)||s.t===shots(s),'分数尚未达标')
 const finished=s.t===shots(s)||end
 remember(s)
 s.total+=r.points;s.earned+=r.points;s.best=Math.max(s.best,r.points);s.throws++
 const more=op=>r.post.filter(x=>x.op===op).reduce((v,e)=>v+e.v,0)
 s.coins+=more('cash')
 const row={kind:'score',round:s.round,t:s.t,points:r.points,before:first,earned:s.earned,seed:ctx.seed,
   money:s.coins,cash:more('cash'),strike,chain:r.chain,raw:r.raw,real:ctx.real,all:ctx.keys.length,
   hand:s.hand.slice(),ids:s.selected.slice(),used:s.used.slice(),rings:[...s.rings],
   each:r.rows.map(t=>[t.d.uid,t.id,t.point,t.score,t.gain]),triggers:r.triggered,settled:board.settled}
 const retained=s.hand.filter(id=>!s.selected.includes(id))
 for(const uid of retained)die(s,uid).age++
 const removed=[],back=[]
 for(const t of r.rows){
  if(t.partners.length>=2)s.marks.triple=true
  if(t.d.temp){s.marks.extra=true;continue}
  if(t.wall&&t.hit)s.marks.both=true
  const x=die(s,t.d.uid)
  x.age=0;x.times++;x.q=t.charge;x.plus+=t.gain
  if(x.k==='shell'||t.broken&&bagCount(s)-removed.filter(id=>die(s,id).k!=='shell').length>5)removed.push(x.uid)
  else if(t.back){retained.push(x.uid);back.push(x.uid)}
  else s.discard.push(x.uid)
 }
 if(r.chain>=3)s.marks.chain=true
 s.bag=s.bag.filter(u=>!removed.includes(u.uid))
 const junk=more('debt')
 for(let i=0;i<junk;i++)s.draw.unshift(addItem(s,'shell').uid)
 s.hand=retained;s.used=[];s.selected=[];s.turn=null;s.buff={}
 s.logs.push(Object.assign(row,{removed,junk,back,move:s.moves.length}))
 if(finished){close(s);return {row}}
 s.prep=r.post.filter(e=>e.op.startsWith('next'))
 s.t++;s.phase='ready'
 row.draw=draw(s,Math.max(0,capacity(s)-s.hand.length)+more('nextDraw'))
 row.after=s.hand.slice()
 return {row}
}
function grant(s,k,at){
 const d=index[k],rack=d.type==='ring'?s.rings:s.cards,max=d.type==='ring'?s.cfg.ringSlots:s.cfg.cardSlots
 if(d.type==='ring')ensure(!s.rings.includes(k),'不能装备两枚同名戒指')
 if(d.type!=='die'&&rack.length>=max)ensure(slot(rack,at),'先指定要换下的物品')
 if(d.type!=='card')s.recent.push(k)
 if(d.type==='die'){addItem(s,k);return ''}
 if(rack.length<max){rack.push(k);return ''}
 return rack.splice(at,1,k)[0]
}
function shelf(s){
 s.shop=storeList(s)
 return s.shop.map(x=>x.k)
}
function gift(s,n,at){
 const ring=s.phase==='ring'
 ensure((ring||s.phase==='gift')&&(n===-1||slot(s.offers,n)),'该奖励已处理')
 const choices=s.offers,k=n===-1?'':choices[n],out=k?grant(s,k,at):''
 if(!k)s.coins+=ring?s.cfg.ringSkip:s.cfg.skip
 const l={kind:'take',round:s.round,ring,choices,k,out,money:s.coins}
 s.logs.push(l)
 if(!ring&&s.cfg.freeRings.includes(s.round)){
  s.phase='ring';s.offers=deal(s,'ring')
 }else{
  s.offers=[]
  if(s.cfg.shop){s.phase='shop';l.shop=shelf(s)}
  else{s.round++;start(s)}
 }
 return l
}
function buy(s,i,at){
 const a=s.shop[i]
 ensure(s.phase==='shop'&&slot(s.shop,i)&&a&&!a.sold&&s.coins>=a.cost,'余额不足或已购买')
 const out=grant(s,a.k,at)
 a.sold=true;s.coins-=a.cost
 const l={kind:'buy',round:s.round,k:a.k,cost:a.cost,out,money:s.coins}
 s.logs.push(l);return l
}
function refresh(s){
 const cost=refreshPrice(s)
 ensure(s.phase==='shop'&&s.refresh<2&&s.coins>=cost,'不能再刷新')
 s.refresh++;s.coins-=cost
 const l={kind:'refresh',round:s.round,cost,shop:shelf(s),money:s.coins}
 s.logs.push(l);return l
}
function prune(s,uid){
 const d=die(s,uid),cost=prunePrice(s)
 ensure(s.phase==='shop'&&!s.pruned&&s.coins>=cost&&d&&(d.k==='shell'||bagCount(s)>8),'每店一次，至少留八件正式物')
 s.coins-=cost;s.pruned=true;s.removed++
 s.bag.splice(s.bag.indexOf(d),1)
 const l={kind:'cut',round:s.round,uid,k:d.k,cost,money:s.coins}
 s.logs.push(l);return l
}
function next(s){
 ensure(s.phase==='shop','请先领取奖励')
 s.round++;start(s)
}
// The log includes the ordered selection at each irreversible action. No physical
// outcomes are accepted as input in a replay.
export function move(s,input,animate=false){
 const [key,a,b]=input
 let r
 switch(key){
  case 'card':{
   const old=s.selected
   try{if(b)select(s,b);r=use(s,a)}catch(e){s.selected=old;throw e}
   break
  }
  case 'roll':{
   const old=s.selected
   try{if(a)select(s,a);r=toss(s,animate)}catch(e){s.selected=old;throw e}
   break
  }
  case 'cue':r=cue(s,a,b,animate);break
  case 'pay':r=bank(s,!!a);break
  case 'take':r=gift(s,a,b);break
  case 'buy':r=buy(s,a,b);break
  case 'cut':r=prune(s,a);break
  case 'refresh':r=refresh(s);break
  case 'next':r=next(s);break
  default:throw Error('未知动作 '+key)
 }
 s.moves.push(key==='roll'?['roll',s.selected.slice()]:key==='card'&&s.phase==='ready'?['card',a,s.selected.slice()]:input.slice())
 return r
}
export function check(s){
 ensure(s.version===VERSION&&s.round>=1&&s.round<=12&&s.t>=1&&s.t<=shots(s),'版本或轮次不符')
 ensure(['ready','landed','gift','ring','shop','won','lost'].includes(s.phase),'步骤不合法')
 ensure(s.bag.length&&s.bag.every(d=>lookup(d.k)?.type==='die'&&d.plus>=0&&d.age>=0&&d.uid>0)&&new Set(s.bag.map(x=>x.uid)).size===s.bag.length,'袋中实例重复')
 ensure(s.coins>=0&&Number.isSafeInteger(s.coins)&&Number.isSafeInteger(s.total)&&s.cues>=0,'余额或杆数错误')
 ensure(s.cards.length<=s.cfg.cardSlots&&s.rings.length<=s.cfg.ringSlots&&s.cards.every(k=>lookup(k)?.type==='card')&&s.rings.every(k=>lookup(k)?.type==='ring')&&new Set(s.rings).size===s.rings.length,'长期或卡片槽位不符')
 if(['ready','landed'].includes(s.phase)){
  const a=[...s.hand,...s.draw,...s.discard]
  ensure(a.length===s.bag.length&&new Set(a).size===a.length&&s.bag.every(x=>a.includes(x.uid)),'抽堆、手牌、弃堆不守恒')
  ensure(s.selected.length<=limit(s)&&s.selected.every(i=>s.hand.includes(i))&&s.hand.length&&new Set(s.selected).size===s.selected.length,'手牌为空或选择无效')
  ensure(!!s.turn===(s.phase==='landed'),'投掷步骤错误')
 }
 return true
}
export function record(s){
 return {version:VERSION,seed:s.seed,config:s.cfg,signature:signature(s.cfg),...(s.notes?.length?{notes:structuredClone(s.notes)}:{}),decisions:s.moves.map(a=>a.slice()),ledger:s.logs.map(a=>({...a})),total:s.total,phase:s.phase,picks:s.selected.slice()}
}
export function replay(doc,steps=Infinity,validate=true){
 ensure(doc.version===VERSION&&Array.isArray(doc.decisions)&&doc.decisions.length<=650,'记录版本不符或超出长度')
 const s=newRun(doc.seed,doc.config)
 ensure(doc.signature===signature(s.cfg),'存档配置与标记不一致')
 const notes=noteMap(doc)
 const attach=i=>{for(const note of notes.get(i)||[])annotate(s,note.topic,note.body,note.selected)}
 attach(0)
 for(const [i,a] of doc.decisions.entries()){
  if(i>=steps)break
  ensure(Array.isArray(a)&&a.length<=3,'动作不合法')
  move(s,a)
  attach(i+1)
 }
 if(steps>=doc.decisions.length){
  if(s.phase==='ready'&&doc.picks)select(s,doc.picks)
  if(validate)ensure(s.phase===doc.phase&&doc.total===s.total&&equal(s.logs,doc.ledger),'逐手复算没有通过')
 }
 check(s)
 return s
}
