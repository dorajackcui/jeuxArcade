const {chromium}=require('playwright'),fs=require('fs'),assert=require('assert').strict
;(async()=>{
const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']})
try{
const p=await b.newPage({viewport:{width:1320,height:880}})
let errors=[];p.on('pageerror',e=>{errors.push(e);console.log(e)})
await p.setContent(fs.readFileSync('index.html','utf8'))
await p.screenshot({path:'/tmp/book.jpg'})
const get=id=>p.locator('#'+id).innerText()
console.log(await get('total'),await get('gap'),await get('shopstats'),await get('bossmath'))
assert.equal(await get('total'),'392,403 分');assert((await get('bossmath')).includes('968'))
for(const v of [0,22,27]){await p.click('[data-r="'+v+'"]'); console.log(v,await get('total'))}
async function nav(k){await p.click('nav a[href="#'+k+'"]');await p.waitForSelector('#'+k+'.on',{timeout:2200})}
for(const key of ['runs','shops','rules','dice','lib','sources','start']){
 await nav(key)
 if(key=='runs'){
 await p.click('[data-i="21"]');console.log((await get('event')).slice(0,220))
 await p.click('#sly');assert((await get('bossmath')).includes('304'))
 await p.click('[data-run="b"]');await p.click('[data-i="195"]');await p.click('#next');assert((await get('event')).includes('模具'))
 await p.click('[data-stage="4"]');assert.equal(await get('stencil'),'×54')
 }
 if(key=='shops'){assert((await get('tmsg')).includes('312 / 574'));await p.selectOption('#cohort','long');assert((await get('tmsg')).includes('190 / 318'));await p.click('[data-row="16"]');assert((await get('tmsg')).includes('281 / 318'));await p.selectOption('#face','0');assert((await get('shopstats')).includes('80.00%'));await p.fill('#findshop','xyz123');assert((await get('shoplist')).includes('共 0 条'))}
 if(key=='rules')console.log(await get('prob'))
 if(key=='dice')console.log((await get('pc')).slice(0,200),await get('bagout'))
 if(key=='lib'){
 assert((await get('catalog')).includes('共 150 条'))
 await p.fill('#query','模具'); console.log((await get('catalog')).slice(0,130))
 await p.click('#gd');await p.selectOption('#rarity','missing')
 assert((await get('catalog')).includes('共 15 条'))
 await p.selectOption('#rarity','');await p.selectOption('#kind','卡牌');assert((await get('catalog')).includes('共 26 条'))
 }
}
await p.setViewportSize({width:390,height:810})
await p.screenshot({path:'/tmp/bookm.jpg'})
for(const k of ['start','runs','shops','rules','dice','lib','sources']){
 await nav(k);let w=await p.evaluate(()=>document.body.scrollWidth)
 console.log(k,w);assert(w<=390)
}
assert.equal(errors.length,0)
} finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
