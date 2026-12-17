const {readFileSync,existsSync}=require('node:fs');
const {resolve}=require('node:path');
const variants=['ink','cell','print','syrup','cloud','flare'];
const get=name=>readFileSync(resolve(__dirname,'..',name),'utf8');
function snippet(source){
  const marker='    // Inflated film\n';
  const i=source.indexOf(marker)+marker.length;
  const j=source.indexOf('    void main() {',i);
  if(i<marker.length||j===-1)throw new Error('Missing airFilm boundaries in surface.js');
  return [source.slice(0,i),source.slice(i,j),source.slice(j)];
}
function air(id){
  if(!variants.includes(id))throw new Error('Expected '+variants.join(' / '));
  return get('studies/films/'+id+'.glsl');
}
function script(id){
  const [pre,,post]=snippet(get('surface.js'));
  return pre+air(id)+'\n'+post;
}
function style(id){
  const p='studies/films/'+id+'.css';
  return existsSync(resolve(__dirname,'..',p))?get(p):'';
}
const titles=['原稿','热封气袋','丝印色块','水凝冻','云朵软膜','虹彩薄膜'];
module.exports={titles,get,variants,air,snippet,script,style};
