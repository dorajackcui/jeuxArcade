// The print shop shares one ink palette across all nine stages.
export const W = 1800, H = 960;
export const ink = '#231923', blue = '#173944', jade = '#276069', sea = '#59928c',
  milk = '#ffe9bb', cream = '#fbd08a', ochre = '#c88237', gold = '#ffb338',
  red = '#d33423', scarlet = '#f4562e', wine = '#812c28', rose = '#ff9560',
  white = '#fff5d9', pi = Math.PI;
export const song = '"Songti SC","STSong","Noto Serif CJK SC","SimSun",serif';
export const sans = '"PingFang SC","Heiti SC","Microsoft YaHei",sans-serif';
export const slab = 'Georgia,"Times New Roman",serif';
export let c;
let seed;
export function random() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}

export function printPlate(draw, scale = 1.6, w = W, h = H) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(w * scale); canvas.height = Math.round(h * scale);
  c = canvas.getContext('2d', { willReadFrequently:true });
  c.scale(scale, scale);
  c.lineJoin = c.lineCap = 'round';
  seed = 903101;
  draw();
  return canvas;
}
export function at(x, y, angle, fn, sx = 1, sy = sx) {
  c.save(); c.translate(x, y); c.rotate(angle); c.scale(sx, sy);
  fn(); c.restore();
}
export function pair(fn, x = W / 2) {
  for (let i of [1, -1]) at(i === 1 ? 0 : 2*x, 0, 0, fn, i, 1);
}
function draw(p, fill, stroke, width) {
  if (fill) { c.fillStyle = fill; c.fill(p); }
  if (stroke && width) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(p); }
}
export function path(d, fill, stroke = ink, width = 5) {
  draw(new Path2D(d), fill, stroke, width);
}
export function line(d, stroke = ink, width = 4) { path(d, null, stroke, width); }
export function oval(x,y,rx,ry,fill,stroke = ink,width = 5,angle = 0) {
  const p = new Path2D();
  p.ellipse(x, y, rx, ry, angle, 0, pi*2);
  draw(p, fill, stroke, width);
}
export function dot(x,y,r,fill,stroke = null,width = 4) { oval(x,y,r,r,fill,stroke,width); }
export function box(x,y,w,h,r,fill,stroke = null,width = 4) {
  const p = new Path2D(); p.roundRect(x,y,w,h,r);
  draw(p, fill, stroke, width);
}
export function cut(fn) { c.save(); c.globalCompositeOperation = 'destination-out'; fn(); c.restore(); }
export function inside(d,fn) {
  c.save(); c.clip(new Path2D(d)); fn(); c.restore();
}
export function text(t,x,y,size,col,font = slab,weight = 800,spacing = 0,edge = '',width = 1) {
  c.font = weight + ' ' + size + 'px ' + font;
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.letterSpacing = spacing + 'px';
  if (edge) { c.strokeStyle = edge; c.lineWidth = width; c.strokeText(t,x+spacing/2,y); }
  c.fillStyle = col; c.fillText(t,x+spacing/2,y);
  c.letterSpacing = '0px';
}
export function spark(x,y,r,col = milk, n = 4, inner = .32, angle = 0) {
  at(x,y,angle,()=>{
    const p = new Path2D();
    for(let i = 0; i < n*2; i++){
      const a = i*pi/n, R = i%2 ? r*inner : r;
      p.lineTo(Math.sin(a)*R,-Math.cos(a)*R);
    }
    p.closePath(); draw(p,col);
  });
}
export function hatch(x,y,w,h,color,step = 7,sz = 1.3) {
  for(let i = 0; i < h / step; i++)
    for(let j = 0; j < w / step; j++) dot(x+step*(j+(i%2)*.5),y+i*step,sz,color);
}
export function stripe(d, col, step, width, rise = 0.5) {
  inside(d,()=>{
    for(let x = -1000; x < 1600; x += step) line('M'+x+' -100 l'+(rise*1100)+' 1100',col,width);
  });
}
export function cog(x,y,r,teeth,color,bg,rot = 0) {
  at(x,y,rot,()=>{
    let d = '';
    for(let i = 0; i < teeth; i++){
      for (let j of [-.45,-.25,-.19,.19,.25,.45]){
        const a = 2*pi*(i+j)/teeth, R = Math.abs(j)<.2 ? r : r*.84;
        d += (d ? 'L':'M')+Math.cos(a)*R+' '+Math.sin(a)*R;
      }
    }
    path(d+'Z',color,ink,4);
    dot(0,0,r*.67,bg,ink,3);
    for(let j = 0; j < 6; j++) at(0,0,pi*j/3,()=>box(-r*.068,0,r*.136,r*.705,1,color));
    dot(0,0,.27*r,color,ink,3); dot(0,0,.12*r,bg);
  });
}
export function redraw(canvas,draw){
  const last=c;
  c=canvas.getContext('2d');
  c.save();
  try{draw(c);}finally{c.restore();c=last;}
}
