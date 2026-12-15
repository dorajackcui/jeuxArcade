// Package the making-of separately. Only explicit outbound links need a connection.
const {readFileSync}=require('node:fs');
const {resolve,extname}=require('node:path');
const read=name=>readFileSync(resolve(__dirname,'..',name));
const mime={'.mp4':'video/mp4','.svg':'image/svg+xml','.webp':'image/webp'};
const repo='https://github.com/dorajackcui/jeuxArcade';
const site='https://pop-office.dorajackcui.chatgpt.site/';
const studio=read('studio.html').toString()
  .replace('<link rel="stylesheet" href="process/studio.css">',()=>'<style>'+read('process/studio.css')+'</style>')
  .replace(/<script src="([\w./-]+\.js)"><\/script>/g,(_,path)=>'<script>'+read(path)+'</script>')
  .replace(/"(?:process|art)\/[\w-]+\.(?:webp|mp4|svg)"/g,match=>{
    const file=match.slice(1,-1);
    return '"data:'+mime[extname(file)]+';base64,'+read(file).toString('base64')+'"';
  })
  .replaceAll('href="index.html','href="'+site)
  .replace(/href="([A-Z]+\.md)"/g,(_,name)=>'href="'+repo+'/blob/main/04-pop-office/'+name+'"');
process.stdout.write(studio);
