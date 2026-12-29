import R from '@dimforge/rapier3d-compat'
import {Quaternion} from 'three'
import {rng,X,Z} from './objects.mjs'
import {bodiesFor,spec,metals} from './cards.mjs'
export const ready=R.init()
function rotation(rand){
 let a=2*Math.PI*rand(),b=2*Math.PI*rand(),s=rand(),u=Math.sqrt(s),v=Math.sqrt(1-s)
 return new Quaternion(v*Math.sin(a),v*Math.cos(a),u*Math.sin(b),u*Math.cos(b))
}
const cached={}
function template(k){
 return cached[k]??=spec[k].cols.map(p=>{
  let d=p.ball?R.ColliderDesc.ball(p.ball).setTranslation(...p.pos):p.box?R.ColliderDesc.roundCuboid(...p.box,p.rho):R.ColliderDesc.roundConvexHull(new Float32Array(p.pts.flat()),p.rho)
  if(p.mass)d.setMass(p.mass)
  else d.setDensity(p.density||1)
  d.setFriction(k==='sponge'?1.6:.67).setRestitution(k==='ball'?.76:k==='sponge'?0:.21)
  if(k==='ball')d.setRestitutionCombineRule(R.CoefficientCombineRule.Max)
  if(k==='sponge')d.setRestitutionCombineRule(R.CoefficientCombineRule.Min)
  return d
 })
}
export function simulate(bag,seed,collect=true){
 const ids=bodiesFor(bag),rand=rng(seed),rr=()=>2*rand()-1
 const world=new R.World({x:0,y:-22,z:0})
 world.timestep=1/96;world.numSolverIterations=5
 const factor=bag.includes('tray')?.76:1
 try{
 const floor=world.createCollider(R.ColliderDesc.cuboid(10,.3,10).setTranslation(0,-.3,0).setFriction(.73).setRestitution(.18))
 for(const d of [-1,1]){
  world.createCollider(R.ColliderDesc.cuboid(.3,18,8).setTranslation(d*(X*factor+.3),17,0).setFriction(.47).setRestitution(.26))
  world.createCollider(R.ColliderDesc.cuboid(8,18,.3).setTranslation(0,17,d*(Z*factor+.3)).setFriction(.47).setRestitution(.26))
 }
 const bodies=[],cols=[],owners=new Map(),frames=[]
 const slots=ids.map((_,i)=>i)
 for(let i=slots.length-1;i>0;i--){let j=Math.floor(rand()*(i+1));[slots[i],slots[j]]=[slots[j],slots[i]]}
 for(const [i,{k}] of ids.entries()){
  const n=slots[i],row=Math.floor(n/2),x=(n%2?-1:1)*(factor===1?1.95:1.681)
  const y=2.19+row*2.94+(n%2)*.50,z=ids.length<=2?rr()*.67:(row%2?1:-1)*1.05*factor
  const d=R.RigidBodyDesc.dynamic().setTranslation(x,y,z).setRotation(rotation(rand)).setLinvel(-x*.8+rr()*1.57,-1.2-rand()*2,-z*.82+rr()*1.43).setAngvel({x:rr()*12,y:rr()*11,z:rr()*12}).setLinearDamping(k==='ball'?.97:.55).setAngularDamping(k==='sponge'?3.2:k==='ball'?2.55:1.62).setCanSleep(false)
  const b=world.createRigidBody(d)
  bodies.push(b)
  for(const col of template(k)){
   const c=world.createCollider(col,b)
   owners.set(c.handle,i);cols.push(c)
  }
 }
 const snapshot=()=>bodies.map(b=>{const p=b.translation(),q=b.rotation();return [p.x,p.y,p.z,q.x,q.y,q.z,q.w]})
 const mag=ids.findIndex(b=>b.k==='magnet'),metal=ids.flatMap(({k},i)=>metals.includes(k)?[i]:[])
 const ball=ids.findIndex(b=>b.k==='ball'),bumped=new Set()
 const bc=ball>=0?bodies[ball].collider(0):null
 let settled=false
 frames.push(snapshot())
 for(let t=0;t<768;t++){
  if(mag>=0&&t<242){
   const a=bodies[mag],p=a.translation()
   for(let j of metal){
    const b=bodies[j],v=b.translation(),dx=p.x-v.x,dy=p.y-v.y,dz=p.z-v.z
    const f=.105*Math.min(a.mass(),b.mass())/Math.max(.88,dx*dx+dz*dz+dy*dy)
    b.applyImpulse({x:dx*f,y:dy*f*.4,z:dz*f},true)
    a.applyImpulse({x:-dx*f,y:-dy*f*.4,z:-dz*f},true)
   }
  }
  world.step()
  if(bc)world.contactPairsWith(bc,c=>{
   const j=owners.get(c.handle)
   if(j===undefined||bumped.has(j))return
   world.contactPair(bc,c,m=>{for(let k=0;k<m.numContacts();k++)if(m.contactDist(k)<.002&&m.contactImpulse(k)>0)bumped.add(j)})
  })
  if(t%2===0)continue
  const a=snapshot();frames.push(a)
  if(t<86||t%8!==7||(t<250&&mag>=0&&metal.length))continue
  let gate=true
  for(let n=2;n<=15&&gate;n+=2){
   const f=frames.at(-n)
   for(let i=0;i<a.length&&gate;i++){
    let diff=0
    for(let h=0;h<7;h++)diff+=(a[i][h]-f[i][h])**2
    if(diff>.00042)gate=false
   }
  }
  if(gate){settled=true;break}
 }
 const last=frames.at(-1),ground=ids.map(()=>false),support=new Map()
 for(let c of cols){
  let i=owners.get(c.handle)
  world.contactPairsWith(c,o=>{
   let j=o.handle===floor.handle?-1:owners.get(o.handle)
   if(j==null||j!==-1&&i>=j)return
   world.contactPair(c,o,(m,flip)=>{
    for(let h=0;h<m.numContacts();h++)if(m.contactDist(h)<.005&&m.contactImpulse(h)>.000001){
     if(j===-1){ground[i]=true;break}
     const ny=m.normal().y*(flip?-1:1)
     const key=i*100+j,prev=support.get(key)
     if(!prev||Math.abs(prev[2])<Math.abs(ny))support.set(key,[i,j,ny])
     break
    }
   })
  })
 }
 const supports=[],touches=[]
 for(const [i,j,n] of support.values()){
  touches.push([i,j])
  let a=n<0?i:j,b=n<0?j:i
  if(!ground[a]&&Math.abs(n)>.25&&last[a][1]+.1>last[b][1])supports.push([a,b])
 }
 if(last.some(a=>!a.every(Number.isFinite)||a[1]<-.35))throw Error('投掷越界')
 return {ids,last,frames:collect?frames:null,settled,hits:bumped.size,touches,supports,seed,factor}
 }finally{world.free()}
}
