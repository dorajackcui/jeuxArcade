// Headless unit test for the state transitions. The view only delivers completion callbacks.
const fs=require('node:fs'),assert=require('node:assert/strict')
const code=fs.readFileSync('src/main.mjs','utf8')
 .replace("import {initBoard} from './view.mjs'","const initBoard=()=>({start(){},stop(){},play(s,r,done){done()}})")
 .replace('ready.then(()=>{','await ready;{').split('}).catch(e=>{console.error(e);')[0]+'}'
const nodes={}
global.document={
 getElementById:k=>nodes[k]??={addEventListener(){},parentElement:{},style:{},classList:{toggle(){},remove(){},add(){}},remove(){},scrollTop:0,scrollIntoView(){},showModal(){this.open=true},close(){this.open=false}},
 querySelectorAll:()=>[],addEventListener(){}
}
global.window={performance,matchMedia:()=>({matches:false}),addEventListener(){}}
global.check=assert
const test=code+`
check.equal(phase,'ready')
check.deepEqual(bag,['cup'])
start()
check.equal(phase,'pick')
check.equal(offers[0].k,'lot')
const first=total,firstSign=offers[0].sign
start(true)
check.equal(total,first)
check.equal(offers[0].sign,firstSign)
pick(0)
check.deepEqual(bag,['cup','lot'])
check.equal(signs[0],firstSign)
check.equal(total,first)
for(let k=1;k<8;k++){
 start()
 check.equal(log.length,k+1)
 check.equal(log.at(-1).rows.length,bag.length)
 check.equal(total,log.reduce((a,b)=>a+b.points,0))
 const before=total
 start(true)
 check.equal(total,before)
 if(k===7)break
 pick(k===1?-1:k%3)
 check.equal(phase,'ready')
}
check.equal(phase,'over')
start()
check.equal(total,0)
library(true)
change('tray',1);change('ball',1);change('magnet',1);change('nut',1)
init(draft)
start()
check.equal(log.at(-1).rows.length,5)
for(let i=0;i<2;i++){start();check.equal(log.length,1)}
console.log('Full challenge, preview ticket, skip, replay, reset and free tray state transitions passed.')
`
;(async()=>{
const out=await require('esbuild').build({stdin:{contents:test,resolveDir:process.cwd()+'/src'},platform:'node',bundle:true,write:false,format:'esm',packages:'external'})
const mod='./state-check.mjs'
try{fs.writeFileSync(mod,out.outputFiles[0].text);await import(mod)}finally{fs.unlinkSync(mod)}
})()
