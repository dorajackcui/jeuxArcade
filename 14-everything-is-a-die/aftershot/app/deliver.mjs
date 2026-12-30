import fs from 'node:fs'
import path from 'node:path'
import studioEntry from './studio-entry.cjs'
const root=process.argv[2]||'local/desktop'
const src=fs.readFileSync('index.html','utf8')
fs.mkdirSync(root,{recursive:true})
const file=n=>path.join(root,n)
fs.writeFileSync(file('Dice-Everything.html'),src)
fs.writeFileSync(file('Design-Studio.html'),studioEntry(src))
for(const [src,out] of [
 ['design/guide.md','Design.md'],['research/catalogue-release.csv','Items.csv'],
 ['research/rounds-release.csv','Rounds.csv'],['research/economy.csv','Economy.csv'],
 ['research/manifest.csv','Experiments.csv'],['research/release.json','Rules.json'],
 ['research/directions.csv','Directions.csv']
])fs.copyFileSync(src,file(out))
console.log('Desktop exports',root)

