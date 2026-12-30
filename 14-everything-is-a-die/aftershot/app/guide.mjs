// Compact reader for the local design notes. Only plain paragraphs, tables,
// inline emphasis, quotations, and safe links from the bundled text.
import source from '../design/guide.md'
import {go} from './config.mjs'
import {html,ico,pad} from './ui.mjs'
const titles=[],out=[]
const links={overview:'全局节奏',probe:'定向试投',cases:'接手样局',odds:'发牌概率',batch:'同种子对照',items:'物件库',configure:'参数编辑',tests:'实验结果',source:'原作实机'}
const where=['cases','source','overview','items','probe','odds','tests','cases','tests','configure','batch']
const inline=s=>html(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\[([^\]]+)\]\((https:\/\/[^\s]+?)\)/g,'<a rel="noreferrer noopener" target="_blank" href="$2">$1 ↗</a>')
let text='',table=false
function end(){if(table){text+='</tbody></table></div>';table=false}}
function flush(){end();if(text)out.push(text);text=''}
for(const row of source.split('\n')){
 const s=row.trim()
 if(s.startsWith('|')){
  const cells=s.slice(1,-1).split('|').map(a=>a.trim())
  if(/^:?-{2}/.test(cells[0]))continue
  const cell=table?'td':'th'
  const a='<tr>'+cells.map(x=>'<'+cell+'>'+inline(x)+'</'+cell+'>').join('')+'</tr>'
  if(!table){text+='<div class="read-table"><table><thead>'+a+'</thead><tbody>';table=true}
  else text+=a
  continue
 }
 end()
 if(!s||s.startsWith('# '))continue
 if(s.startsWith('## ')){flush();titles.push(s.slice(3));continue}
 if(s.startsWith('### ')){text+='<h3>'+inline(s.slice(4))+'</h3>';continue}
 if(s.startsWith('> ')){text+='<blockquote>'+inline(s.slice(2))+'</blockquote>';continue}
 if(s.startsWith('- ')){text+='<p class="read-dot">'+inline(s.slice(2))+'</p>';continue}
 text+='<p>'+inline(s)+'</p>'
}
flush()
export function manual(state){
 const index=state.page,ref=where[index]||'batch'
 return `<div class="section-head"><div><h2>从一投到一局</h2><p>补一杆　/　机制、数值与验证方法　·　7.1</p></div>${go(ref,'打开'+links[ref]+' '+ico('right',16),'primary')}</div>
 <div class="read-layout">
 <div class="read-box">${titles.map((t,j)=>go('chapter:'+j,'<span>'+pad(j+1)+'</span>'+html(t),index===j?'active':'')).join('')}</div>
 <article class="sheet reading"><div class="eyeline">DESIGN NOTES　/　${pad(index+1)}</div><h2>${html(titles[index])}</h2>${out[index]}
 <div class="flex reader-turns">${index>0?go('chapter:'+(index-1),'上一节'):'<span></span>'}${index<titles.length-1?go('chapter:'+(index+1),'下一节　'+titles[index+1]+' '+ico('right',15),'minor'):go('batch','开始实验','primary')}</div></article>
 </div>`
}

