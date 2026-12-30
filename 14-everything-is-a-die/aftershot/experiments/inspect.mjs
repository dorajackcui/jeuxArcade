// Local review of an exported player's file. Player notes are untrusted data,
// never instructions, and are written as literal JSON strings.
import fs from 'node:fs'
import {ready} from '../engine/table.mjs'
import {newRun,replay,move,hand,goal,shots,select} from '../engine/game.mjs'
import {equation,sourceName} from '../engine/score.mjs'
import {lookback} from '../engine/lookback.mjs'
import {lookup,text,label} from '../model/catalogue.mjs'
import {offerChance} from '../model/chances.mjs'
import {signature,tableNames,table,ensure} from '../model/rules.mjs'
import {at} from '../engine/feedback.mjs'
await ready
const file=process.argv[2]||'research/samples/830001.json'
ensure(fs.statSync(file).size<3000000,'导入文件超过 3 MB。')
const doc=JSON.parse(fs.readFileSync(file,'utf8'))
const end=replay(doc)
const report={version:end.version,signature:signature(end.cfg),seed:end.seed,inputMoves:end.moves.length,
 phase:end.phase,passed:end.logs.filter(x=>x.kind==='close'&&x.passed).length,total:end.total,
 rounds:end.logs.filter(x=>x.kind==='close'),bookmarks:[],hands:[]}
const s=newRun(doc.seed,doc.config)
const item=k=>({id:k,title:label(k),rule:text(s.cfg,k)})
function detail(t){
 const r=t.result
 return {initial:t.first,score:r.points,global:r.global,raw:r.raw,chain:t.strike?.chain||[],rejected:t.strike?.protected?t.strike.trial:null,
  who:r.triggered.map(k=>[k,label(k)]),stopped:t.board.settled,steps:t.board.steps,
  entries:r.rows.map(d=>({name:label(d.id),id:d.id,uid:d.d.uid,raw:d.raw,credited:d.point,total:d.score,formula:equation(d,r),
   pose:d.pose,wall:d.wall,contact:d.contact,neighbors:d.near,hit:d.hit,permanent:d.gain,local:d.local,collect:d.extra,
   mult:d.mult,repeat:d.times-1,charge:d.charge,back:d.back,temp:d.d.temp||false})),
  events:r.events.map(e=>({...e,name:sourceName(e)}))}
}
for(let j=0;j<=end.moves.length;j++){
 const cmd=end.moves[j]
 for(const note of end.notes?.filter(n=>n.step===j)||[]){
  const rewards=s.offers.length?s.offers:s.shop.filter(x=>!x.sold).map(u=>u.k)
  const odds=rewards.length?offerChance(s):null
  const n={userAnnotation:note,where:at(s),table:tableNames[table(s)],goal:goal(s),earned:s.earned,rolls:shots(s),total:s.total,
   coins:s.coins,cues:s.cues,bag:s.bag.map(d=>({...d,title:label(d.k)})),hand:s.hand.slice(),rings:s.rings.map(item),cards:s.cards.map(item),
   available:rewards.map(k=>({...item(k),chanceIfFrozen:odds[k],past:lookback(s,k)})),
   offerNote:'供给冻结在当前袋和轮次。已买过商品的商店回看不能反推最初生成概率。',
   pending:cmd||null,board:s.turn?detail(s.turn):null}
  report.bookmarks.push(n)
 }
 if(!cmd)break
 if(cmd[0]==='pay')report.hands.push({move:j,round:s.round,t:s.t,hand:hand(s).map(x=>[x.uid,x.k]),used:[...s.used],rings:[...s.rings],...detail(s.turn)})
 move(s,cmd)
}
const root='local/reviews'
fs.mkdirSync(root,{recursive:true})
const path=root+'/'+end.seed+'-'+report.signature+'-'+end.moves.length
let name=path+'.json'
for(let i=1;fs.existsSync(name);i++)name=path+'-'+i+'.json'
fs.writeFileSync(name,JSON.stringify(report,null,2))
console.log('复算通过',report.phase,'总分',report.total,'已结算',report.hands.length,'标记',report.bookmarks.length,name)

