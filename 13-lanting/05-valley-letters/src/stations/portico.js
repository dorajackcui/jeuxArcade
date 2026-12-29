// A ribbed shed and a suspended terrace. The roofs have a narrow fascia,
// light boards inside and a drip edge on the lower side. Column spacing
// is specified in each station to leave every pair of doors clear.
import {abs,ceil} from '../core/math.js';
import {tint} from '../core/geometry.js';
import {iron,pewter,grey,wood,bark,pair,teal,cedar,
  pendant} from './kit.js';
export function portico(b,lod,span,depth,height,posts,
  {metal=teal,slates=0x4b635c,offset=0,lights=true,legs=true,fall=.275,foot=0}={}){
  const p=fall/depth;
  b.pose(0,height,0,Math.atan(p),0,0,1,t=>{
    t.box(0,0,0,span,.267,depth,wood);
    t.box(0,.143,0,span+.114,.107,depth+.131,slates);
    for(const k of pair){
      t.box(0,.016,k*depth*.499,span+.218,.339,.175,metal);
      t.box(k*span*.498,.005,0,.099,.307,depth+.023,metal);
      if(lod<2)t.box(0,.181,k*(depth*.5+.116),span+.31,.082,.219,pewter);
    }
    if(lod>1)return;
    const pitch=ceil(span/.853);
    for(let j=1;j<pitch;j++){
      const x=span*(j/pitch-.5);
      t.box(x,.211,0,.053,.047,depth+.114,tint(slates,1.29));
      if(!lod)t.box(x,-.157,0,.083,.084,depth,cedar);
    }
  });
  const h=height-.373-offset*p;
  b.box(0,h+.157,offset,span,.264,.237,bark);
  for(const x of posts){
    b.box(x,height-.364,0,.183,.221,depth-.165,wood,Math.atan(p));
    if(legs){
      b.box(x,(h+foot)*.5,offset,.214,h-foot+.271,.232,metal);
      b.box(x,foot+.316,offset,.334,.786,.366,0x776955);
      b.box(x,foot+.703,offset,.352,.09,.392,grey);
      if(lod<2)b.box(x,1.46,offset,.226,.392,.24,tint(metal,1.61));
    }
    for(const k of pair){
      const f=depth*.419*k;
      b.beam([x,h-.984,offset],[x,height-.467-p*f,f],.142,metal,.091);
      if((x>0?-1:1)===k||abs(x)+1.15<span*.5)b.beam([x,h-.845,offset],[x+k*1.035,h+.024,offset],.124,metal);
      if(lod!==0)continue;
      b.box(x,h-.951,offset+.135*k,.283,.231,.063,iron);
      for(const i of pair)b.box(x+.079*i,h-.953,offset+.172*k,.034,.036,.039,pewter);
    }
  }
  if(lights&&lod<2)for(let i=1;i<posts.length;i++){
    if(i>1&&posts.length>6&&i%2)continue;
    const x=.5*(posts[i-1]+posts[i]);
    pendant(b,x,h+.1,offset,.854,.242,lod);
  }
}

export function deck(b,lod,x0,z0,x1,z1,h,{base=-1.492,c=0xa29380,joints=true}={}){
  const w=x1-x0,d=z1-z0,x=x0+w*.5,z=z0+d*.5;
  b.box(x,h-.167,z,w,.334,d,c);
  b.box(x,h-.364,z,w-.07,.081,d-.076,0x73604b);
  if(base!==null)b.box(x,(h+base)*.5-.184,z,w-.184,h-base-.352,d-.191,0x726859);
  if(!joints||lod)return;
  const n=ceil(w/1.556),m=ceil(d/1.643);
  const seam=tint(c,.823);
  for(let i=1;i<n;i++)b.box(x0+i*w/n,h+.003,z,.017,.007,d,seam);
  for(let i=1;i<m;i++)b.box(x,h+.005,z0+i*d/m,w,.007,.017,seam);
}
export function post(b,x,z,h,low,c=iron){
  b.box(x,(h+low)*.5,z,.339,h-low,.343,c);
  b.box(x,low+.961,z,.659,2.041,.723,0x72695d);
  b.box(x,h-.291,z,.492,.542,.58,tint(c,1.17));
  for(const k of pair)b.beam([x,h-1.382,z],[x+k*1.174,h-.19,z],.161,c);
}
