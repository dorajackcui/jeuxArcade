// Keep trial art isolated from art/ and re-use the game's own baking code.
const {mkdirSync,copyFileSync,readFileSync,writeFileSync,existsSync}=require('node:fs');
const {resolve}=require('node:path');
const {createHash}=require('node:crypto');
const {execFileSync}=require('node:child_process');
const {get,script,variants}=require('./lib.cjs');
const out=resolve(process.argv[2]||'studies/out');
const ids=process.argv.length>3?process.argv.slice(3):variants;
const jobs=['bake.cjs','bake-peek.cjs'];
for(const id of ids) {
  if(!variants.includes(id))throw Error(id);
  const home=resolve(out,id),art=resolve(home,'art');
  mkdirSync(art,{recursive:true});
  const source=script(id);
  if(source===get('surface.js')) {
    for(const name of ['domes','peek','refill','press'])copyFileSync(resolve(__dirname,'../art/'+name+'.webp'),resolve(art,name+'.webp'));
    continue;
  }
  const key=createHash('sha256').update([source,...jobs.map(x=>get('source/'+x))].join('\n')).digest('hex');
  const marker=resolve(art,'fingerprint.txt');
  if(existsSync(marker)&&readFileSync(marker,'utf8')===key&&['domes','peek','refill','press'].every(k=>existsSync(resolve(art,k+'.webp'))))continue;
  mkdirSync(resolve(home,'source'),{recursive:true});
  writeFileSync(resolve(home,'surface.js'),source);
  for(const file of jobs)copyFileSync(resolve(__dirname,'../source',file),resolve(home,'source',file));
  console.log('Baking',id);
  for (const args of [[jobs[0]],[jobs[1]],[jobs[1],'--refill']])
    execFileSync(process.execPath,args,{cwd:resolve(home,'source'),stdio:'inherit'});
  writeFileSync(marker,key);
}
