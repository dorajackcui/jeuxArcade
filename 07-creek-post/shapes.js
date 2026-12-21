'use strict';

const T = THREE, PI = Math.PI, TAU = PI * 2;
const { sin, cos, abs, max, min, sqrt, hypot } = Math;
const clamp = (x, a, b) => max(a, min(b, x));
const mix = (a, b, t) => a + (b - a) * t;
const vec = (x, y, z) => new T.Vector3(x, y, z);
let seed = 5431;
function random(a = 0, b = 1) {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
  return mix(a, b, seed / 4294967296);
}
const pick = items => items[Math.floor(random(0, items.length))];
function rgb(hex) {
  return [(hex >> 16) / 255, (hex >> 8 & 255) / 255, (hex & 255) / 255];
}

function place(parent, object, x, y, z) {
  object.position.set(x, y, z);
  parent.add(object);
  return object;
}
const group = (p, x=0, y=0, z=0) => place(p, new T.Group(), x, y, z);

// The fourth color channel controls how much ink this shape will deposit.
// The second attribute selects a surface in paint.js (plaster, water, foliage…).
function shape(p, geo, color, x, y, z, ink = .76, surface = 0) {
  const obj = place(p, new T.Mesh(geo, paint), x, y, z);
  obj.userData = {color, ink, surface};
  return obj;
}
function box(p, color, x,y,z, w,h,d, radius=0, ink, surface) {
  const g = radius ? new T.RoundedBoxGeometry(w,h,d,1,radius) : new T.BoxGeometry(w,h,d);
  return shape(p,g,color,x,y,z,ink,surface);
}
const spheres = new Map();
function ball(p, color, x,y,z, rx,ry,rz, ink, surface, resolution = 12) {
  if (!spheres.has(resolution)) spheres.set(resolution,new T.SphereGeometry(1,resolution,Math.ceil(resolution*.67)));
  const b = shape(p,spheres.get(resolution),color,x,y,z,ink,surface);
  b.scale.set(rx,ry,rz);
  return b;
}
function cyl(p, color, x,y,z, rt, rb, h, ink, surface, n=16) {
  return shape(p,new T.CylinderGeometry(rt,rb,h,n),color,x,y,z,ink,surface);
}
function ring(p, color, x,y,z, r, thick, ink) {
  return shape(p,new T.TorusGeometry(r,thick,6,28),color,x,y,z,ink);
}
function rod(p, color, from, to, r, endR=r, ink, surface, n=8) {
  const dir = vec(...to).sub(vec(...from)), c = vec(...from).addScaledVector(dir,.5);
  const m = cyl(p,color,c.x,c.y,c.z,endR,r,dir.length(),ink,surface,n);
  m.quaternion.setFromUnitVectors(vec(0,1,0),dir.normalize());
  return m;
}
function tube(p, color, points, r, ink, surface, n=16) {
  const path = new T.CatmullRomCurve3(points.map(point => vec(...point)));
  return shape(p,new T.TubeGeometry(path,n,r,7),color,0,0,0,ink,surface);
}
function slab(p, color, points, z, depth, bevel=.015, ink, surface) {
  const path = new T.Shape(points.map(pair => new T.Vector2(...pair)));
  const g = new T.ExtrudeGeometry(path, {depth,bevelThickness:bevel,bevelSize:bevel,bevelSegments:2});
  return shape(p,g,color,0,0,z,ink,surface);
}
function turned(p, color, profile, ink, surface) {
  return shape(p,new T.LatheGeometry(profile.map(pair => new T.Vector2(...pair)),32),color,0,0,0,ink,surface);
}

// Bake all rigid parts into a single draw, keeping pivot groups for moving parts.
function bake(root) {
  root.updateWorldMatrix(true,true);
  const local = root.matrixWorld.clone().invert(), parts = [];
  root.traverse(o => {
    if (!o.isMesh) return;
    const {color, ink, surface} = o.userData;
    const g = o.geometry.clone();
    if (!g.index) g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i));
    g.deleteAttribute('uv');
    g.applyMatrix4(new T.Matrix4().multiplyMatrices(local,o.matrixWorld));
    const count = g.attributes.position.count;
    const rgba = new Float32Array(4*count), pixel = [...rgb(color),ink];
    for (let i=0; i<count; i++) rgba.set(pixel,4*i);
    g.setAttribute('pigment',new T.Float32BufferAttribute(rgba,4));
    g.setAttribute('kind',new T.Float32BufferAttribute(new Float32Array(count).fill(surface),1));
    parts.push(g);
  });
  root.clear().add(new T.Mesh(T.mergeGeometries(parts),paint));
  return root;
}
