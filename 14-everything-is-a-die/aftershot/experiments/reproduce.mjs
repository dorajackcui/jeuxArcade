// From scratch. This is intentionally slower than "npm run study".
// Use a separate working copy. Results in its research/ directory are replaced.
import fs from 'node:fs'
import {spawnSync} from 'node:child_process'
import {settings,preset,baseline} from '../model/rules.mjs'
import {current} from '../model/current.mjs'
const jobs=Number(process.argv[2]||3),dry=process.argv.includes('--plan')
if(![1,2,3,4,6,8,12,16].includes(jobs))throw Error('Use 1,2,3,4,6,8,12 or 16')
const dir='runs-private/full'
const cmd=(k,...parts)=>{
 const a=['experiments/'+k+'.mjs',...parts.map(String)]
 console.log('node',a.join(' '))
 if(!dry){
  const r=spawnSync(process.execPath,a,{stdio:'inherit'})
  if(r.status!==0)throw Error('Failed: '+k)
 }
}
const group=(k,p,n,seed,config,logs=false)=>{
 const path=dir+'/'+k,file=path+'/input.json'
 if(!dry){
  fs.mkdirSync(path,{recursive:true})
  fs.writeFileSync(file,JSON.stringify(settings(config)))
 }
 cmd('group',path,p,n,seed,file,jobs,...(logs?['log']:[]))
}
cmd('cue','research/cue.json',90000,1024)
cmd('shapes','research/shapes.json',256,610000)
const pilots=[baseline,{...baseline,costCard:3},{...baseline,doubleCard:false},preset]
for(const [i,cfg] of pilots.entries())group('new'+i,'mixed',96,730000,cfg)
for(const [k,p] of Object.entries({
 main:'mixed',hold:'first,pass,mute,silent,free,loose,random,thrift',
 controls:'draft0,hand0,keep',merch:'norings,nodice,nocut,norefresh',
 paths:'cue,rail,little,reuse,spark,many,high',none:'mixed',all:'mixed'
})){
 const cfg=(k==='none'||k==='all')?{...preset,match:k}:preset
 group(k,p,k==='paths'?192:384,830000,cfg,true)
}
cmd('measure',dir+'/main/logs')
cmd('exposure',dir)
cmd('fork','research/forks.json',192,830000,2)
cmd('settle')
cmd('report',dir)
for(let i=0;i<4;i++)group('B'+i,'mixed,cue',144,750000,JSON.parse(fs.readFileSync('design/variants/B'+i+'.json')))
group('release','mixed,cue',768,930000,current,true)
cmd('iteration',dir)
cmd('records','pack',dir+'/release/logs')
for(const p of ['mixed','cue'])cmd('measure',dir+'/release/logs','research/measures-'+(p==='mixed'?'release':p)+'.json','release',p)
cmd('levers',dir+'/levers',jobs)
cmd('stall')
cmd('reward-split',dir+'/split',jobs)
cmd('economy',dir+'/economy',jobs)
cmd('tables')

