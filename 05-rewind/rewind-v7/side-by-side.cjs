'use strict';
// The two clocks share one range. A bright bar shows how long the entire
// inked silhouette is readable between two consecutive movements.
const fs=require('node:fs'),path=require('node:path');
const analyze=require('./tempo.cjs');
const {execFileSync}=require('node:child_process');
process.chdir(__dirname);
const prev=process.env.V6_DIR||'../rewind-v6',test=process.argv.includes('--test');
const mono='/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf';
const cn='/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc';
const filters=['[0:v]scale=540:720:flags=lanczos,setsar=1[l];[1:v]scale=540:720:flags=lanczos,setsar=1[r];[l][r]hstack=inputs=2,pad=1080:808:0:0:color=0x080a13'];
function box(x,y,w,h,c){filters.push('drawbox=x='+x+':y='+y+':w='+w+':h='+h+':c='+c+':t=fill')}
function text(x,y,s,size,c,font=mono){filters.push('drawtext=fontfile='+font+':text=\''+s+'\':fontsize='+size+':fontcolor='+c+':x='+x+':y='+y)}
box(539,0,2,808,'0x282832');box(0,720,1080,1,'0x31323e');
for(let j=0;j<2;j++){
 const seq=analyze(j?__dirname:prev), start=540*j+25;
 const col=j?'0xffb16b':'0x88c7cb';
 text(start,736,'V'+(6+j),21,col);
 text(start+42,734,j?'新版':'上一版',20,'0xffecc8',cn);
 text(start+396,737,'造型停留',15,'0xd9d7ca',cn);
 box(start+473,741,15,6,col);
 box(start,777,488,3,'0x434557');
 for(let n=0;n<=10;n++)box(start+Math.round(n*48.8),775,1,7,'0x787c91');
 for(let {readFrom,release} of seq){
   if(release===null)continue;
   box(start+Math.round(readFrom*48.8),774,Math.round((release-readFrom)*48.8),9,col)
 }
 // The fifth form stays alive as it submerges. Time the hook and first filament separately.
 const span=j?[6.348,6.775]:[6.12,6.17];
 box(start+Math.round(span[0]*48.8),774,Math.max(2,Math.round((span[1]-span[0])*48.8)),9,col);
 text(start+'-6+488*'+(test?160:'n')+'/599',770,'◆',16,'0xfff6e3')
}
const args=['-v','error','-xerror','-y','-filter_complex_threads','2'];
if(test){
  for(let dir of [prev,'.'])args.push('-i',path.join(dir,'.render/frames/037.png'));
  args.push('-filter_complex',filters.join(','),'-frames:v','1','-update','1','.render/compare-test.png');
}else{
  args.push('-i',path.join(prev,'REWIND-v6.mp4'),'-i','REWIND-v7.mp4',
    '-filter_complex',filters.join(',')+',format=yuv420p[out]','-map','[out]','-map','1:a:0',
    '-c:a','copy','-c:v','libx264','-crf','14','-threads','4','-preset','veryfast','-movflags','+faststart',
    '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','TEMPO-v6-v7.mp4')
}
execFileSync('ffmpeg',args,{stdio:'inherit'});
