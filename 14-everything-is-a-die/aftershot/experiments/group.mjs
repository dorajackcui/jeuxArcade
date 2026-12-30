// node experiments/group.mjs OUT_DIR mixed,first 96 730000 default 3 log
import {spawn} from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
const [dir='local/eval',strategies='mixed',n='96',seed='730000',cfg='default',jobs='3',logs='']=process.argv.slice(2)
fs.mkdirSync(dir,{recursive:true})
if(logs)fs.mkdirSync(dir+'/logs',{recursive:true})
const run=(file,args=[])=>new Promise((resolve,reject)=>{
 const child=spawn(process.execPath,[path.resolve('experiments/'+file+'.mjs'),...args.map(String)],{stdio:'inherit'})
 child.on('exit',n=>n?reject(new Error('exit '+n)):resolve())
 child.on('error',reject)
})
if(+jobs>24||+jobs>+n||n%jobs)throw Error('选择能整除样本数的并行数')
const files=Array.from({length:+jobs},(_,i)=>dir+'/p'+i+'.json')
await Promise.all(files.map((out,i)=>run('batch',[strategies,n/jobs,+seed+i,out,jobs,cfg,...logs?[dir+'/logs']:[]])))
await run('combine',[dir+'/all.json',...files])

