// Decision baselines. All observations in this file are visible before the
// corresponding action. No dice simulation, future RNG calls or search.
import {lookup,index,paths,dice,rings,cards} from './catalogue.mjs'
import {move,select,hand,limit,cardReason,bagCount,goal,shots,canAim} from '../engine/game.mjs'
import {isMetal,highest} from '../engine/table.mjs'
import {prunePrice,refreshPrice,owned} from '../engine/supply.mjs'
import {chargeMax} from '../engine/score.mjs'
import {rng} from '../geometry/objects.mjs'
export const names={mixed:'综合',first:'顺手拿',draft0:'奖励取首件',hand0:'手牌取前五',keep:'主动留一件',mute:'弃杆',pass:'避开杆系',random:'随手推',thrift:'尽早收台',norings:'不买戒指',nodice:'不买投掷物',nocut:'不精简',norefresh:'不刷新',silent:'不用卡',free:'不进店',loose:'只投不拿',cue:'连碰',rail:'反弹金属',little:'小点同点',reuse:'成长留手',spark:'充能时机',many:'增殖',high:'高点'}
export const tastes={cue:'杆心',rail:'边铁',little:'小对',reuse:'养等',spark:'电时',many:'群钱',high:'顶'}
const ranks={
 four:2.6,six:3.6,eight:5.6,ten:8,twelve:10,twenty:15,ramp:10,sun:10,cash:6,cap:5,nut:6,ball:9,mag:5,pad:10,wedge:8,tile:6,cell:12,
 bowling:7,star:13,cup:12,sticks:10,twins:9,lot:6,bone:6,plate:9,pencil:12,banana:8,top:8,duck:10,brick:11,tube:12,boom:6,
 cueball:7,pocket:5,knock:6,chalk:8,crown:12,boot:8,railDie:9,strip:13,band:6,saucer:7,axis:11,island:12,honey:6,spoon:8,button:6,snow:7,code:12,
 tally:6,tower:11,summit:7,scepter:14,split:15,capacitor:7,coil:4,comet:14,old:6,sprout:8,cask:5,weight:5,spool:6,dawn:13,clock:13,pouch:7,box:13,wheel:5,tax:12,feast:14,
 felt:7,cueRing:10,loop:8,spare:9,breakRing:11,cushion:8,rail:11,brake:10,fog:10,reef:10,pyramid:10,magnetRing:6,weld:6,load:6,
 coal:10,dawnRing:10,noon:10,zeroRing:10,match:11,unison:8,deck:9,peak:8,peakRing:9,seed:12,wood:8,returnRing:11,hold:12,glove:10,delay:9,dynamo:6,
 light:6,arc:7,stage:12,last:13,pulse:11,vane:14,gem:6,swarm:7,duet:12,cache:10,mint:6,pawn:9,aisle:4,tailor:7,prize:8,
 draw:6,paint:10,etch:11,copy:9,slot:8,battery:5,flip:7,wax:7,extra:8,power:6,net:4,mark:9,echo:11,shell:0
}
export const grade=k=>ranks[k]
if([...dice,...rings,...cards].some(x=>!ranks[x.id]))throw Error('缺少物件估值')
const prefer=(p,k)=>tastes[p]&&lookup(k).links.some(x=>tastes[p].includes(x.tag))?6:0
const top=(a,f)=>a.slice().sort((x,y)=>f(y)-f(x))[0]
const count=(s,key)=>s.bag.filter(x=>x.k===key).length
export function gradeGift(s,k,p){
 let v=grade(k)+prefer(p,k)
 const a=owned(s),has=t=>a.includes(t),qty=s.bag.filter(x=>isMetal(lookup(x.k).shape)).length
 const charge=s.bag.filter(x=>chargeMax(x.k)>0).length
 if(['mag','band','load','weld','wheel','magnetRing','arc'].includes(k))v+=Math.min(10,qty*3)-3
 if(['dynamo','light','coil','battery'].includes(k))v+=charge?Math.min(8,charge*3):-8
 if(['duck','coal','brick','spoon','snow'].includes(k))v+=Math.min(4,count(s,'ball')*3+count(s,'four')*.18+Number(has('zeroRing'))*3)
 if(k==='ball'&&(has('duck')||has('rail')||has('brick')))v+=6
 if(k==='paste'||k==='tube')v+=has('zeroRing')||has('coal')?6:-3
 if(['cueRing','felt','loop','crown','breakRing','cueball'].includes(k))v+=has('spare')||has('extra')?4:0
 if(['spare','power','knock'].includes(k))v+=has('breakRing')?5:0
 if(k==='wood')v+=Math.min(6,s.bag.filter(x=>x.plus>=4).length*2)
 if(k==='cache'||k==='feast')v+=s.bag.length>=17?4:-6
 if(k==='swarm'||k==='gem')v+=has('pouch')||has('zeroRing')||has('duet')||has('box')?8:-5
 if(k==='peak')v+=Math.min(7,s.bag.filter(d=>highest(lookup(d.k).shape)>7).length*2)-3
 if(k==='mint'||k==='aisle')v+=s.round<5?2:-4
 if(k==='mark')v+=Math.min(5,s.bag.filter(d=>highest(lookup(d.k).shape)>8).length)
 if(k==='tax'||k==='pawn')v+=s.coins>11?3:-3
 if(k==='pouch'||k==='box')v+=has('swarm')?7:0
 if(k==='light'||k==='loan')v+=has('dynamo')?5:0
 if(index[k].type==='die'&&has(k))v-=k==='ball'||k==='old'?1:3
 if(p==='pass'&&['power','extra','echo','net','cueRing','spare','breakRing','loop','felt','cueball','pocket','chalk','crown','knock','bowling'].includes(k))v-=12
 return v
}
export function shopAction(s,p){
 const fast=p==='first',skip=p==='loose'||p==='free'
 const value=k=>gradeGift(s,k,p),worst=a=>a.indexOf(top(a,x=>-value(x)))
 const place=worst(s.rings)
 if(s.phase==='ring'||s.phase==='gift'){
  const ring=s.phase==='ring'
  if(p==='loose')return ['take',-1]
  if(p==='draft0')return ['take',0,place]
  const k=fast?s.offers[0]:top(s.offers,value)
  if(!fast){
   if(ring&&s.rings.length===s.cfg.ringSlots&&value(k)<=value(s.rings[place]))return ['take',-1]
   if(!ring&&s.bag.length>=13&&value(k)<(s.bag.length>=17?9:7))return ['take',-1]
  }
  return ['take',s.offers.indexOf(k),place]
 }
 if(skip)return ['next']
 const card=p!=='silent'&&s.cards.length<s.cfg.cardSlots
 if(fast){
  const i=s.shop.findIndex(x=>!x.sold&&x.cost<=s.coins&&(index[x.k].type!=='card'||card))
  return i<0?['next']:['buy',i,0]
 }
 function priority(x){
  if(x.cost>s.coins||x.sold)return -99
  const k=x.k,v=value(k),type=index[k].type
  if(type==='ring'){
   if(p==='norings')return -1
   if(s.rings.length>=s.cfg.ringSlots)return v>value(s.rings[place])+1?v+7:-1
   return v>=6?v+10:-1
  }
  const reserve=s.cfg.sellRings.includes(s.round+1)&&s.round<11?3:0
  if(type==='die'){
   if(p==='nodice')return -1
   if(v<(s.bag.length>=15?13:10)||s.coins-x.cost<reserve&&v<14)return -1
   return v-.5*x.cost
  }
  if(!card||v<5||s.coins-x.cost<reserve&&s.cards.length>0)return -1
  return v+(s.cards.length?0:3)
 }
 const offer=top(s.shop,priority)
 if(offer&&priority(offer)>0)return ['buy',s.shop.indexOf(offer),index[offer.k].type==='card'?0:place]
 if(p!=='nocut'&&!s.pruned&&s.coins>=prunePrice(s)+(s.round>=10?0:4)&&bagCount(s)>9){
  const waste=s.bag.find(d=>d.k==='shell'&&!s.rings.includes('zeroRing'))||s.bag.find(d=>d.k==='four'&&!d.plus)||s.bag.find(d=>d.k==='six'&&!d.plus)
  if(waste&&!s.rings.includes('cache')&&!innerFeast(s))return ['cut',waste.uid]
 }
 if(p!=='norefresh'&&s.refresh<2&&s.coins>=refreshPrice(s)+(s.round===11?2:7))return ['refresh']
 return ['next']
}
const innerFeast=s=>s.bag.some(x=>x.k==='feast')
function useIf(s,k){
 const i=s.cards.indexOf(k)
 if(i!==-1&&!cardReason(s,k)){move(s,['card',i]);return true}
 return false
}
export function prepare(s,p='mixed'){
 if(p==='first'||p==='loose'){
  select(s,s.hand.slice(0,limit(s)))
  if(p==='first'&&s.cards[0]&&!cardReason(s,s.cards[0]))move(s,['card',0])
  return
 }
 select(s,[])
 const last=s.t===shots(s),boss=s.round%4===0,need=goal(s)-s.earned
 const spend=!!(s.cards.length>=s.cfg.cardSlots||need>0&&(last||boss&&s.t===2||s.round>=8&&s.t===2))
 if(spend){useIf(s,'draw');useIf(s,'slot')}
 select(s,p==='hand0'?s.hand.slice(0,limit(s)):suggest(s,p))
 useIf(s,'etch')
 if(spend&&!(!last&&s.rings.includes('pulse')&&s.t%2===1&&need>0))for(const k of ['mark','copy','battery','paint','flip','wax'])useIf(s,k)
}
export function suggest(s,p='mixed'){
 const last=s.t===shots(s),need=goal(s)-s.earned
 const candidates=hand(s),keys=[...s.rings,...candidates.map(x=>x.k)]
 const sy=k=>keys.includes(k)
 const metals=candidates.filter(x=>isMetal(lookup(x.k).shape)).length
 const priority=d=>{
  const k=d.k
  let v=grade(k)+prefer(p,k)*.46+d.plus
  if(d.times&&sy('returnRing'))v*=2.1
  if(d.age&&(sy('clock')||sy('hold')))v*=1.8
  if(d.plus>=4&&sy('wood'))v*=1.8
  if(k==='shell')v=sy('zeroRing')?12:sy('brick')||sy('coal')?6:0
  if(k==='four'&&(sy('duck')||sy('coal')||sy('brick')))v+=2
  if(['ball','snow','cueball'].includes(k)&&sy('duck'))v+=7
  if(['mag','wheel','band'].includes(k))v+=metals*3
  if(['ten','banana','sprout','clock','cask'].includes(k))v+=d.age?6:-3
  if(['top','lot','boot','spool','capacitor'].includes(k))v+=last?-15:5
  if(k==='tax')v=s.coins*1.6+2
  if(k==='weight')v+=d.times?9:-2
  if(k==='dawn')v+=s.t===1?8:-10
  if(k==='feast')v+=s.bag.length>=18?12:-3
  if(chargeMax(k)&&d.q+1>=chargeMax(k))v+=6
  if(k==='knock'||k==='cueball'||k==='chalk')v+=s.cues?3:-4
  if(sy('rail')&&['ball','twelve','nut','strip','boom'].includes(k))v+=4
  return v
 }
 const shorten=!last&&sy('pulse')&&s.t%2===1&&need>0
 const aim=d=>highest(lookup(d.k).shape)*.69+d.plus+({ball:7,sticks:9,strip:9,tax:7}[d.k]||0)+(d.age&&sy('hold')?4:0)
 const take=candidates.slice().sort((a,b)=>priority(b)-priority(a)).slice(0,shorten?3:p==='keep'&&!last?limit(s)-1:limit(s)).sort((a,b)=>aim(b)-aim(a))
 return take.map(d=>d.uid)
}
export function aimAt(board){
 const q=board.rows
 let best=null,v=-Infinity
 for(const r of q){
  const benefit=({cueball:15,knock:8,ball:6,boom:6,strip:5,bowling:4,twenty:-6}[r.id]||0)
  for(const i of r.bodies)for(const [j,pos] of board.framesList.entries()){
   if(board.ids[j].owner===r.i)continue
   const [x,,z]=board.framesList[i],dx=pos[0]-x,dz=pos[2]-z
   const dist=Math.hypot(dx,dz)
   const u=benefit-1.5*r.point-dist+q[board.ids[j].owner].near.length*.35
   if(u>v){best=[i,Math.atan2(dz,dx),j];v=u}
  }
 }
 return best||[0,0]
}
export function decide(s,p='mixed'){
 if(s.turn.strike||['loose','mute','pass'].includes(p))return
 const b=s.turn.board,rows=s.turn.result.rows,last=s.t===shots(s)
 if(s.cards.includes('extra')&&s.cues===0)useIf(s,'extra')
 if(!canAim(s))return
 const left=shots(s)-s.t+1,carry=rows.some(t=>['knock','cueball','chalk','ball','strip','bowling'].includes(t.id))
 if(!last&&s.cues<left&&!carry&&s.t<2)return
 if(p==='first'){move(s,['cue',0,0]);return}
 if(p!=='silent')for(const k of ['power','net','echo'])useIf(s,k)
 const [body,angle]=aimAt({rows,ids:b.ids,framesList:b.last})
 const dir=p==='random'?rng(s.seed+s.round*150+s.t*19)()*Math.PI*2:angle
 move(s,['cue',body,dir])
}
export function step(s,p='mixed'){
 if(s.phase==='ready'){
  prepare(s,p);move(s,['roll']);decide(s,p)
  const early=p==='thrift'&&s.earned+s.turn.result.points>=goal(s)
  move(s,['pay',early])
 }else move(s,shopAction(s,p))
}
