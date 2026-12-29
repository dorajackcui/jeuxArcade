import * as T from 'three';

export const tau = Math.PI * 2;
export function random(seed){
  let state=seed|0;
  return () => (state=Math.imul(state,1664525)+1013904223>>>0)/4294967296;
}
export function tint(c,k) {
  return Math.min(255, (c>>16)*k)<<16 | Math.min(255, ((c>>8)&255)*k)<<8 | Math.min(255,(c&255)*k)|0;
}
const faces=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[1,5,7,3],[0,2,6,4]];
const corners=Array.from({length:8},()=>new T.Vector3());
const triangles=faces.flatMap(([a,b,c,d])=>[a,b,c,c,d,a]);
const origin=new T.Vector3(), rotation=new T.Quaternion(), stretch=new T.Vector3();
const euler=new T.Euler(), up=new T.Vector3(0,1,0);
const v=new T.Vector3(), axis=new T.Vector3();
const mat=new T.Matrix4();

// Positions, sRGB colours and one material tag per vertex. Each batch
// occupies a single draw call, including the independently moving parts.
export class Batch {
  constructor(dynamic=false,capacity=dynamic?33000:2048) {
    this.dynamic=dynamic;
    this.transform=new T.Matrix4();
    this.lights=[];
    this.chimneys=[];
    this.data=new Float32Array(7*capacity);
    this.count=0;
  }
  at(x,y,z,angle,scale,build) {
    const saved=this.transform;
    const a=new T.Matrix4().makeRotationY(angle).scale(stretch.setScalar(scale));
    a.setPosition(x,y,z);
    this.transform=new T.Matrix4().multiplyMatrices(saved,a);
    build(this);
    this.transform=saved;
  }
  matrix(m,build){
    const saved=this.transform;
    this.transform=new T.Matrix4().multiplyMatrices(saved,m);
    build(this);
    this.transform=saved;
  }
  pose(x,y,z,rx,ry,rz,s,build){
    const m=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ'));
    m.scale(stretch.setScalar(s)).setPosition(x,y,z);
    this.matrix(m,build);
  }
  point(x,y,z) {
    return v.set(x,y,z).applyMatrix4(this.transform).toArray();
  }
  chimney(x,y,z,always=false){
    this.chimneys.push([...this.point(x,y,z),always]);
  }
  light(x,y,z,r,power=1){
    this.lights.push([...this.point(x,y,z),r*this.transform.getMaxScaleOnAxis(),power]);
  }
  grow(vertices){
    const larger=new Float32Array(Math.max(vertices*7,this.data.length*2));
    larger.set(this.data);
    this.data=larger;
  }
  vertex(p,c,fx) {
    if(this.count*7>=this.data.length)this.grow(this.count+1);
    const d=this.data;
    let i=this.count++*7;
    v.fromArray(p).applyMatrix4(this.transform);
    d[i++]=v.x; d[i++]=v.y; d[i++]=v.z;
    if(typeof c==='number'){
      d[i++]=(c>>16)/255; d[i++]=((c>>8)&255)/255; d[i++]=(c&255)/255;
    }else{
      // Parametric materials use this channel for local coordinates.
      d[i++]=c[0]; d[i++]=c[1]; d[i++]=c[2];
    }
    d[i]=fx;
  }
  tri(a,b,c,col,fx=0){
    this.vertex(a,col,fx); this.vertex(b,col,fx); this.vertex(c,col,fx);
  }
  quad(a,b,c,d,col,fx=0){
    this.tri(a,b,c,col,fx); this.tri(c,d,a,col,fx);
  }
  cuboid(x,y,z,w,h,d,c,quat,fx) {
    mat.compose(origin.set(x,y,z),quat,stretch.set(w*.5,h*.5,d*.5));
    // Many thousands of small boxes make up the houses, articulated
    // travellers and animals. Transform eight corners once and reuse the
    // resulting positions, retaining the exact vertex order of the quads.
    for(let i=0;i<8;i++){
      corners[i].set(i&1?1:-1,i&2?1:-1,i&4?1:-1).applyMatrix4(mat).applyMatrix4(this.transform);
    }
    if((this.count+36)*7>this.data.length)this.grow(this.count+36);
    const rgb=typeof c==='number';
    const red=rgb?(c>>16)/255:c[0],green=rgb?((c>>8)&255)/255:c[1],blue=rgb?(c&255)/255:c[2];
    const dst=this.data;
    let offset=this.count*7;
    for(let i=0;i<36;i++){
      const q=corners[triangles[i]];
      dst[offset++]=q.x;dst[offset++]=q.y;dst[offset++]=q.z;
      dst[offset++]=red;dst[offset++]=green;dst[offset++]=blue;dst[offset++]=fx;
    }
    this.count+=36;
  }
  box(x,y,z,w,h,d,c,rx=0,ry=0,rz=0,fx=0) {
    this.cuboid(x,y,z,w,h,d,c,rotation.setFromEuler(euler.set(rx,ry,rz)),fx);
  }
  beam(a,b,w,c,d=w,fx=0){
    const h=axis.fromArray(b).sub(v.fromArray(a)).length();
    if(h<.0001) return;
    rotation.setFromUnitVectors(up,axis.normalize());
    this.cuboid((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,w,h,d,c,rotation,fx);
  }
  cylinder(a,b,r0,r1,n,c,fx=0){
    axis.fromArray(b).sub(v.fromArray(a)).normalize();
    rotation.setFromUnitVectors(up,axis);
    let l,h;
    for(let i=0;i<=n;i++){
      const angle=tau*i/n;
      axis.set(Math.cos(angle),0,Math.sin(angle)).applyQuaternion(rotation);
      const u=[a[0]+axis.x*r0,a[1]+axis.y*r0,a[2]+axis.z*r0];
      const w=[b[0]+axis.x*r1,b[1]+axis.y*r1,b[2]+axis.z*r1];
      if(i){
        this.quad(l,h,w,u,c,fx);
        if(r0>0)this.tri(a,l,u,c,fx);
        if(r1>0)this.tri(b,h,w,c,fx);
      }
      l=u; h=w;
    }
  }
  strip(a,b,c,e,uv0,uv1,uv2,uv3,fx) {
    this.vertex(a,uv0,fx); this.vertex(b,uv1,fx); this.vertex(c,uv2,fx);
    this.vertex(c,uv2,fx); this.vertex(e,uv3,fx); this.vertex(a,uv0,fx);
  }
  geometry() {
    if(!this.dynamic) this.data=this.data.slice(0,this.count*7);
    const g=new T.BufferGeometry();
    const buf=new T.InterleavedBuffer(this.data,7);
    if(this.dynamic) buf.setUsage(T.DynamicDrawUsage);
    g.setAttribute('position',new T.InterleavedBufferAttribute(buf,3,0));
    g.setAttribute('pigment',new T.InterleavedBufferAttribute(buf,3,3));
    g.setAttribute('kind',new T.InterleavedBufferAttribute(buf,1,6));
    g.setDrawRange(0,this.count);
    return g;
  }
  update(g) {
    const buf=g.attributes.position.data;
    if(buf.array!==this.data)throw Error('Dynamic batch overflow');
    buf.clearUpdateRanges();
    buf.addUpdateRange(0,this.count*7);
    buf.needsUpdate=true;
    g.setDrawRange(0,this.count);
  }
}
