// Package the layout diagram and test renders separately from the game.
import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

const file=fileURLToPath(new URL('../compare.html',import.meta.url));
if(process.argv.includes('--extract')){
  const data=JSON.parse(readFileSync(file,'utf8').split('<script type="application/json" id="images">')[1].split('</script>')[0]);
  for(const [name,value] of Object.entries(data)){
    if(!/^[a-z0-9-]+$/.test(name)) throw Error('Bad frame name');
    writeFileSync(name+'.png',Buffer.from(value,'base64'),{flag:'wx'});
  }
} else {
  const frames=['ref-home','ref-shop','ref-crop','final-stop','final-mill'];
  for(const version of ['v1','v2','final'])for(const name of ['land','summer','home','shop','crop','street'])
    frames.push(version+'-'+name);
  const images=Object.fromEntries(frames.map(name=>[name,readFileSync(name+'.png','base64')]));
  const result=readFileSync(new URL('./review.html',import.meta.url),'utf8')
    .replace('@@LAYOUT@@',readFileSync(new URL('./layout.svg',import.meta.url),'base64'))
    .replace('@@IMAGES@@',()=>JSON.stringify(images))
    .replace('@@STATS@@',()=>JSON.stringify(JSON.parse(readFileSync('style.json','utf8')).groups));
  writeFileSync(file,result);
}
