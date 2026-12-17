// The same static comparison can be shared as one offline file.
const {resolve}=require('node:path');
const fs=require('node:fs');
const {read}=require('./shader.cjs');
const src=file=>'data:image/webp;base64,'+fs.readFileSync(resolve(__dirname,file+'.webp'),'base64');
const scenes=['day','night'].map(name=>[0,1,2,3].map(id=>src(name+id)));
const html=read('index.html')
  .replace('src="compare.webp"',()=>'src="'+src('compare')+'"')
  .replace('<script>',()=>'<script>\nconst scenes='+JSON.stringify(scenes)+';')
  .replace("(i?'night':'day')+v+'.webp'",'scenes[i][v]');
process.stdout.write(html);
