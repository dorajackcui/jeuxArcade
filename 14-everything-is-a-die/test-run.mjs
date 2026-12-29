import {ready,simulate} from './src/sim.mjs'
import {name,keys,turns,deal,nextLots,settle} from './src/cards.mjs'
import {rng} from './src/objects.mjs'
await ready
let results=[]
for(let k of keys){
 const bag=['cup',k]
 let result=simulate(bag,200)
 console.log(k,settle(bag,[9],result).rows[1])
}
for(let n=0;n<120;n++){
 let bag=['cup'],signs=[],score=0,r=rng(n+993),timeouts=0
 for(let j=0;j<turns;j++){
  const sim=simulate(bag,Math.floor(r()*4294967296),false),q=settle(bag,signs,sim)
  score+=q.points;timeouts+=Number(!sim.settled)
  if(j===turns-1)break
  const card=deal(bag,[],r)[Math.floor(r()*3)]
  bag.push(card.k);signs=nextLots(bag,card,r)
 }
 results.push([score,timeouts])
 if(n%30===29)console.log(n,results.map(a=>a[0]).sort((a,b)=>a-b),results.reduce((a,x)=>a+x[1],0))
}
