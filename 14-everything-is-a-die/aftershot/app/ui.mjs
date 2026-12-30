import {icon} from '../geometry/icons.mjs'
import {lookup,index,label,text,titles,tiers,paths,moments,dice} from '../model/catalogue.mjs'
import {tuningRange} from '../model/rules.mjs'
import {chargeMax} from '../engine/score.mjs'
import {highest,isMetal} from '../engine/table.mjs'
import {spec} from '../geometry/cards.mjs'
export const $=(id,scope=document)=>scope.querySelector(id)
export const $$=(id,scope=document)=>[...scope.querySelectorAll(id)]
export const fmt=n=>Number(n).toLocaleString('en-US')
export const num=(n,d=1)=>!Number.isFinite(n)?'—':n.toFixed(d)
export const pct=(v,d=1)=>Number.isFinite(v)?(v*100).toFixed(d)+'%':'—'
export const pad=n=>('0'+n).slice(-2)
export const signed=n=>n<0?'−'+fmt(-n):'+'+fmt(n)
export const html=s=>String(s).replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]))
export const put=(sel,v)=>{$(sel).innerHTML=v}
export const timed=k=>({ready:'投前',landed:'出杆前',either:'投前或出杆前'})[moments[k]]
export function rngSeed(){return Math.floor(Math.random()*1000000000)}
export function download(name,data,type='application/json'){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([typeof data==='string'?data:JSON.stringify(data,null,2)],{type}))
 a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(url),9000)
}
export function csv(rows){
 const safe=v=>{let s=String(v??'');return '"'+(/^[+=@-]/.test(s)&&!Number.isFinite(Number(s))?"'":'')+s.replaceAll('"','""')+'"'}
 return '\ufeff'+rows.map(r=>r.map(safe).join(',')).join('\r\n')
}
export function downloadCSV(name,rows){download(name+'.csv',csv(rows),'text/csv;charset=utf-8')}
const glyphs={
 die:'M4 3h16q1 0 1 1v16q0 1-1 1H4q-1 0-1-1V4q0-1 1-1ZM7.8 8h.2m3.9 4h.2m3.9 4h.2',
 roll:'m12 2 9 5v10l-9 5-9-5V7l9-5Zm-9 5 9 5 9-5m-9 5v10M7 12h.25m1.5 4h.25m7.8-1.8h.3M12 7h.3',
 play:'M6 4v16l14-8L6 4Z',right:'M3 12h17m-7-7 7 7-7 7',left:'M21 12H4m7-7-7 7 7 7',
 down:'m5 8 7 7 7-7',new:'M3 4v6h6m-6 0a9 9 0 1 1 0 5',
 menu:'M5 6h15M5 12h15M5 18h15',plus:'M5 12h14M12 5v14',minus:'M5 12h14',close:'M6 6l12 12m0-12L6 18',
 books:'M3 4h6l3 3 3-3h6v15h-6l-3 2-3-2H3ZM12 7v14',hist:'M6 4h13v17H6zM3 8h5m-5 4h5m-5 4h5m4-8h4m-4 4h4m-4 4h2',
 lab:'M4 6h8m5 0h3M4 12h2m5 0h9M4 18h10m5 0h1M14 4v4m-6 2v4m8 2v4',
 ring:'M12 6a7.5 7.5 0 1 0 .01 0M8.5 3 10 1h4l1.5 2-3.5 4Z',
 card:'M7 4h13v17H7ZM4 16 2 3l12-2m-.5 8 2.5 3-2.5 3-2.5-3Z',
 bag:'M10 7 7 3l4 1 3-2 3 1-3 4M9 7h6c1 2 6 6 6 10 0 5-18 5-18 0 0-4 5-8 6-10Zm0 1h7m-6 7h4',
 aim:'M12 4a8 8 0 1 0 .1 0ZM12 2v5m0 10v5M2 12h5m10 0h5M12 12h.1',
 stick:'M3 20 17 5l2 2L5 22zM19 3l2 2m-3 13a2.8 2.8 0 1 0 .1 0ZM10 13l2 2',
 check:'m4 12 5 5L20 6',cut:'M4 4l16 16M4 20 20 4M4 3a3 3 0 1 0 .1 0ZM4 15a3 3 0 1 0 .1 0Z',
 bolt:'M13 2 4 14h7l-1 8 10-13h-7Z',grid:'M3 3h7v7H3Zm11 0h7v7h-7ZM3 14h7v7H3Zm11 0h7v7h-7Z',
 download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',upload:'M12 16V3M7 8l5-5 5 5M4 16v5h16v-5',
 volume:'M4 9h4l5-5v16l-5-5H4zM17 8q4 4 0 8m3-11q6 7 0 14',quiet:'M3 9h4l5-5v16l-5-5H3zM16 10l5 5m-5 0 5-5',
 help:'M12 2a10 10 0 1 0 .1 0ZM9 9a3 3 0 1 1 4 3q-1 .4-1 2M12 17h.1',
 ff:'M3 5v14l9-7ZM12 5v14l9-7Z',dots:'M5 12h.1m7 0h.1m7 0h.1',
 trophy:'M7 3h10v5c0 9-10 9-10 0ZM6 5H3q0 7 5 7m9-7h4q0 7-5 7M12 15v5m-5 1h10',
 shop:'M4 10v11h16V10M2 9l3-6h14l3 6a3.3 3.3 0 0 1-6.6 0 3.4 3.4 0 0 1-6.8 0A3.3 3.3 0 0 1 2 9ZM9 21v-6h6v6',
 save:'M3 3h14l4 4v14H3ZM8 3v6h8V3M7 21v-7h10v7',more:'M6 10l6 6 6-6',
}
export const ico=(k,w=18)=>`<svg class="ic" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${glyphs[k]||glyphs.die}"/></svg>`
export function btn(act,title,cls='',extra=''){return `<button class="${cls}" data-a="${act}" ${extra}>${title}</button>`}
export const ac=(act,title,icon,extra='')=>btn(act,ico(icon),'iconbtn',`title="${title}" aria-label="${title}" ${extra}`)
export const coin=`<svg viewBox="0 0 28 28" class="coin" aria-hidden="true"><circle cx="14" cy="15" r="12" fill="#bc6124"/><circle cx="14" cy="13" r="11.4" fill="#ffd04b" stroke="#ffe293" stroke-width="1.5"/><circle cx="14" cy="13" r="8" stroke="#da8526" fill="none" stroke-width="1.3"/><path d="m14 7 4.5 6-4.5 6-4.5-6Z" fill="#c26b13"/></svg>`
export const cost=n=>`<span class="money">${coin}${n}</span>`
export const emblem=`<svg viewBox="0 0 68 52" fill="none" aria-hidden="true"><path d="M2 23h21M1 33h25M8 13h22" stroke="#ffad45" stroke-width="4" stroke-linecap="round"/><g transform="translate(18 7) rotate(-13 20 20)"><rect x="0" y="2" width="40" height="39" rx="9" fill="#db6c29"/><rect width="40" height="37" rx="9" fill="#ffb347"/><circle cx="10" cy="10" r="4" fill="#121827"/><circle cx="30" cy="27" r="4" fill="#121827"/><circle cx="20" cy="18.5" r="4" fill="#121827"/><path d="M5 6Q8 2 13 3" stroke="#ffebae" stroke-linecap="round" stroke-width="3"/></g><path d="M57 2v13M50 8.5h14" stroke="#fff5db" stroke-width="3" stroke-linecap="round"/></svg>`
export const toy=(k,body=false)=>icon(({plate:'tray',slip:'lot'})[k]||k,body)
export const tints=['#ffe195','#4cddec','#ff9463','#77d6ff','#daa0f7','#b1eca5','#ffca57','#ff889b','#acc0ff','#84f0c6','#e3ae7d','#f7b1e9','#b8cf66']
export const tint=tag=>tints[Object.keys(paths).indexOf(tag)]||'#798cae'
export const tones=['#aebbd3','#b9d4e6','#5be4bb','#bc9bff','#ffcb55']
export const family=Object.fromEntries(dice.map(d=>[d.id,dice.find(x=>x.shape===d.shape).id]))
export const variant=d=>d.rank&&d.type==='die'&&family[d.id]!==d.id
export const hue=d=>variant(d)?([130,63,208,321,290,103,42,220,310,158][+d.code.slice(1)%10]):0
export function ports(d,all=false){
 return d.links.map((x,j)=>`<i class="port" style="--ink:${tint(x.tag)}">${paths[x.tag]}${all?x.in&&x.out?' · 双向':x.in?' · 收益':' · 条件':''}</i>`).join('')
}
export function status(d){
 return [d.age?'留'+d.age:'',d.plus?'刻+'+d.plus:'',d.times?'回'+d.times:'',chargeMax(d.k)?'电'+d.q+'/'+chargeMax(d.k):''].filter(Boolean).join(' ')
}
export function faces(k){
 if(k==='cup')return '圣筊 3 · 笑筊 1 · 阴筊或斜立 0'
 if(k==='pig')return '两只相加 · 每只侧躺 1，四脚着地 3，朝天 4，坐起 5，拱鼻 8'
 if(k==='stick')return '数平面 · 0 至 3 根同分，4 平得 5'
 if(k==='moon')return '日 2 · 月 3 · 立边 7'
 if(k==='coin')return '吉 4 · 背面或立边 0'
 if(k==='pencil')return '杆身 1 至 6 · 笔端 6'
 if(!spec[k]?.names||k==='d6')return (k==='d4'?'顶点':'顶面')+' 1 至 '+highest(k)
 return spec[k].names.map((n,i)=>n+' '+spec[k].pts[i]).join(' · ')
}
export const cls=(d)=>d.type==='card'?timed(d.id):d.type==='ring'?'常驻':isMetal(d.shape)?'金属':'投掷物'
export const disable=q=>q?'disabled':''
export const tip=(k,uid)=>`data-tip="${k}" ${uid?'data-uid="'+uid+'"':''}`
export const fill=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')

const marks={
 ripple:'M10 36Q17 26 24 36T38 36T52 36M10 45Q17 35 24 45T38 45T52 45M32 19v6',
 arrow:'M11 51 48 14m-1 20 2-21-22 2M22 32l-10 2v11h11l2-10',
 orbit:'M12 49C-2 33 43 1 53 13S25 62 12 49ZM31 24a7 7 0 1 0 .1 0M43 47l5 4',
 cross:'M12 51 49 14M13 14l38 37M9 15l5-6m35 1 5 5M31 7v8',
 target:'M31 10a21 21 0 1 0 .1 0M31 20a11 11 0 1 0 .1 0M31 30h.2',
 zig:'M9 38l12-22 8 30 10-30 7 30 6-11',
 corner:'M12 44 31 14l19 30m-33-24 14-6 3 15M12 51h39',
 brake:'M19 12v38M33 12v38M44 12v38',
 sun:'M31 18a13 13 0 1 0 .1 0M31 5v6m0 40v6M5 31h6m40 0h6M13 13l4 4m28 28 4 4m0-36-4 4M17 45l-4 4',
 cluster:'M32 11a8 8 0 1 0 .1 0M17 33a8 8 0 1 0 .1 0M46 33a8 8 0 1 0 .1 0',
 tower:'M32 8 54 50H10ZM22 28h20M17 39h30',mag:'M11 15v17a20 20 0 0 0 40 0V15H40v17a9 9 0 0 1-18 0V15ZM14 24h6m21 0h8',
 forge:'M10 27h42L40 38H25ZM15 50l10-12m11 0 9 12M31 9v11m-13-7 4 6m22-6-5 6',weight:'M31 8a7 7 0 1 0 .1 0M19 23h24l9 25H10Z',
 dot:'M31 18a13 13 0 1 0 .1 0M18 31h26',moon:'M25 9a22 22 0 1 0 28 28Q19 41 25 9Zm16 4v12m-6-6h12',
 pair:'M21 17a14 14 0 1 0 .1 0M41 17a14 14 0 1 0 .1 0',note:'M23 45V17l25-6v29M23 38q-16-3-14 8t14-1m25-12q-16-3-14 8t14-1',
 star:'M31 8l7 15 15 3-11 11 2 16-13-8-14 8 3-16L8 26l16-3Z',hill:'M9 48 28 12l10 20 5-10 11 26Zm12-23 8 6 5-6',
 crown:'M12 43l-4-24 15 11 8-18 10 18 13-11-4 24ZM17 50h28',
 seed:'M30 52V29Q13 29 13 12q19 1 17 17m0 9q3-19 20-18-1 19-20 18',rings:'M31 10a21 21 0 1 0 .1 0M32 20a12 12 0 1 0 .1 0M31 28a5 5 0 1 0 .1 0',
 clock:'M31 10a21 21 0 1 0 .1 0M31 17v14l9 6',hour:'M16 10h30M16 52h30M20 11v10l22 21v10M42 11v10L20 42v10m3-28h16',
 hand:'M19 46V18q3-8 7 0v13-18q3-8 7 0v17-14q4-7 7 0v16-9q5-6 7 2v11l-6 15H23L9 31q2-6 10 4',
 bolt:'M35 6 14 35h15l-4 20 24-30H33Z',gem:'M8 25l12-12h23l11 12-23 27ZM10 25h43M30 50l-7-25 8-11 7 11-7 25',
 pouch:'M26 20l-5-9h20l-5 9C69 57-4 57 26 20Zm0 0h10',coin:'M31 10a21 21 0 1 0 .1 0M31 19l9 12-9 12-9-12Z',ticket:'M10 16h42v10q-10 6 0 11v9H10v-9q10-5 0-11ZM36 18v6m0 7v1m0 7v5',
 draw:'M14 25V12h23v7M23 27h24v24H23ZM35 21V6m-6 6 6-6 6 6',
 paint:'M8 13h38v13H8ZM46 19h8v14H30v19M20 29v8',
 etch:'m13 43 30-32 9 10-31 31H10Zm-1 0 9 8m9 1h21',copy:'M11 11h30v30H11Zm12 12h28v28H23Z',
 slot:'M31 11v40M11 31h40',battery:'M11 19h37v24H11Zm37 7h5v10h-5M18 26v10m-5-5h10m9 0h8',
 flip:'M12 30a19 19 0 0 1 37-5l-9-4m9 4 3-10M50 33a19 19 0 0 1-37 5l9 4m-9-4-3 10M31 39V23m-8 8 8-8 8 8',
 wax:'M31 8C21 23 14 29 14 36a17 17 0 0 0 34 0Q48 28 31 8ZM22 39l5 5',extra:'M11 49l35-35M17 13v14m-7-7h14M43 38a6 6 0 1 0 .1 0',
 power:'M20 15 43 38l10-10L30 5Zm12 12L9 49l4 4 23-23M48 46l3 6m2-12 4 1',
 net:'M11 13v21l20 19 20-19V13L31 8ZM21 31l7 7 13-15',mark:'M9 17h44M31 51V25M18 38l13-13 13 13',echo:'m12 16 14 15-14 14m21-29 14 15-14 14'
}
function sign(key,col='#fff7c4'){
 return `<g transform="translate(21 7) scale(.61)" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke="${col}" stroke-width="5"><path d="${marks[key]||marks.star}"/></g>`
}
export function art(k){
 const d=lookup(k),a=tint(d.links[0]?.tag)
 if(d.type==='die'){
  const alt=variant(d)
  return `<span class="art die-pic" style="--h:${hue(d)}deg">${toy(d.shape)}${alt?`<b style="--ink:${a}">${d.title[0]}</b>`:''}</span>`
 }
 const signet=d.type==='ring'?`<ellipse cx="40" cy="47" rx="25" ry="21" fill="none" stroke="#412c20" stroke-width="14"/><ellipse cx="40" cy="46" rx="25" ry="21" fill="none" stroke="#d07728" stroke-width="10"/><ellipse cx="40" cy="43" rx="25" ry="21" fill="none" stroke="#ffcd4b" stroke-width="8"/><path d="M18 52q3 6 12 9M56 57q6-4 7-10" fill="none" stroke="#fff3b7" stroke-width="3.9" stroke-linecap="round"/><path d="M28 4H52L63 20 56 40 40 48 24 40 17 20Z" fill="${a}" stroke="#4a2d19" stroke-width="2"/><path d="m28 4 4 10h16l4-10M24 39l9-9 7 17 7-17 9 9" fill="#ffffff77"/><circle cx="40" cy="26" r="16" fill="#111e39" stroke="#ffe296" stroke-width="2"/>${sign(d.shape,a)}`:
  `<g transform="rotate(10 40 40)"><rect x="14" y="7" width="49" height="67" rx="5" fill="#b7c3de" stroke="#10172b" stroke-width="2"/></g><g transform="rotate(-9 40 40)"><rect x="14" y="6" width="49" height="67" rx="5" fill="#fff5cb" stroke="#142137" stroke-width="2"/><rect x="18" y="10" width="41" height="59" rx="3" fill="${a}"/><g transform="translate(-1 11)">${sign(d.id,'#11213d')}</g><path d="M22 15h9M46 64h9" fill="none" stroke="#25365a" stroke-width="3"/></g>`
 return `<span class="art"><svg viewBox="0 0 80 80" aria-hidden="true">${signet}</svg></span>`
}

