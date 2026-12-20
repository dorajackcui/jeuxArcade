// Full reads run from final placement / ink registration to the first lift.
// Decorative details within a settled form (eye reels etc.) may still move.
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
function analyze(dir){
  const read=n=>fs.readFileSync(path.join(dir,n+'.js'),'utf8');
  const paints=read('paint').match(/const screens=\[[\s\S]*?\];/)[0];
  const data=vm.runInNewContext(read('geometry').match(/const cues=\[[\s\S]*?\];/)[0]+paints+'({cues,screens})');
  const {cues,screens}=data;
  return cues.map((pieces,k)=>{
    const start=Math.min(...pieces.map(p=>p[0]));
    const end=Math.max(...pieces.map(p=>p[1]));
    const [event,spread,order]=screens[k];
    const stop=Math.max(end,event+spread+Math.max(...order));
    const release=k===4?null:Math.min(...cues[k+1].map(p=>p[0]));
    const frames=release==null?null:Math.floor(60*release)-Math.ceil(60*stop)+1;
    return {name:['owl','lyres','fish','shell','umbrella'][k],start,end,travel:+(end-start).toFixed(3),readFrom:+stop.toFixed(3),release,frames};
  })
}
if(require.main===module){
  for(let dir of process.argv.slice(2).concat(__dirname)){
    console.log(path.basename(dir));console.table(analyze(dir))
  }
}
module.exports=analyze;
