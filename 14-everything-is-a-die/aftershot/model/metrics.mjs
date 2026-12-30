// Shared by the live browser trials and the stored experiment report.
import {stats} from './play.mjs'
export const sum=a=>a.reduce((x,y)=>x+y,0)
export const ratio=(x,y)=>y?x/y:null
export const mean=a=>ratio(sum(a),a.length)
export const percent=(a,p=.5)=>a.length?a.toSorted((a,b)=>a-b)[Math.floor((a.length-1)*p)]:null
export const quart=a=>[.1,.5,.9].map(p=>percent(a,p))
export function interval(x,n){
 if(!n)return [null,null]
 const z=1.96,w=z*z/n,p=x/n,m=(p+w/2)/(1+w),d=z*Math.sqrt((p*(1-p)+w/4)/n)/(1+w)
 return [Math.max(0,m-d),Math.min(1,m+d)]
}
export function summarize(rows){
 const s=stats(rows),won=rows.filter(x=>x.pass===12)
 const total=key=>sum(rows.map(x=>x[key]))
 const perRound=sum(rows.map(v=>v.gain.length))
 const collect=r=>Object.fromEntries(['n','best','total','calls','cuts','spent','used','purchases','coins','pass','skipped'].map(k=>[k,quart(r.map(v=>v[k]))]))
 const extra={rounds:perRound,cleared:sum(rows.map(v=>v.pass)),cash:total('profit'),range:interval(won.length,s.n),every:collect(rows),wins:collect(won)}
 return {...s,...extra}
}
export function paired(A,B){
 const map=new Map(B.map(x=>[x.seed,x])),out={n:0,both:0,neither:0,a:0,b:0,higher:0,equal:0}
 const d=[],q=[],dur=[]
 for(const a of A){
  const b=map.get(a.seed)
  if(!b)continue
  const x=a.pass===12,y=b.pass===12
  out.n++
  if(x&&y){out.both++;out.higher+=+(a.total>b.total);out.equal+=+(a.total===b.total)}
  else if(!x&&!y)out.neither++
  else if(x)out.a++
  else out.b++
  d.push(a.total-b.total);q.push(a.pass-b.pass);dur.push(a.n-b.n)
 }
 const n=out.n,m=n?(out.a-out.b)/n:null
 const se=n>1?Math.sqrt(Math.max(0,(out.a+out.b-n*m*m)/(n*(n-1)))):null
 return {...out,diff:m,se,range:se==null?[null,null]:[Math.max(-1,m-1.96*se),Math.min(1,m+1.96*se)],pts:quart(d),duration:mean(dur),stage:mean(q)}
}
export function cueStats(cases,chain=2){
 return ['toward','random','power','zero'].map((name,i)=>{
  const a=cases.map(r=>r[3+i])
  const pts=a.map(([delta,n])=>delta+n*(n-1)*chain)
  return {name,n:a.length,links:a.filter(x=>x[1]>=3).length,changed:a.filter(x=>x[2]>0).length,timeout:sum(a.map(x=>x[4])),links2:a.filter(x=>x[1]>=2).length,
   gain:mean(pts),inc:pts.filter(x=>x>0).length,dec:pts.filter(x=>x<0).length,raw:mean(a.map(x=>x[0])),bins:Array.from({length:5},(_,j)=>a.filter(x=>x[1]===j+1).length)}
 })
}
export function compareForks(a){
 const won=r=>r.pass===12,rows=a.rows
 const total=f=>sum(rows.map(f)),at=(r,i)=>+won(r.outcomes[i])
 return {reached:rows.length,different:total(r=>+(new Set(r.outcomes.slice(0,3).map(won)).size>1)),
  change:total(r=>+(new Set(r.outcomes.slice(0,3).map(x=>x.pass)).size>1)),
  choices:[0,1,2,3].map(j=>total(r=>at(r,j))),policy:total(r=>at(r,r.choice)),
  any:total(r=>+r.outcomes.slice(0,3).some(won)),all:total(r=>+r.outcomes.slice(0,3).every(won)),
  rescuedBySkip:total(r=>+(!r.outcomes.slice(0,3).some(won)&&at(r,3)===1))}
}

