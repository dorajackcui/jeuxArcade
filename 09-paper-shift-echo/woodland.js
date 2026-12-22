// Backdrops use the 640-wide composition of the original lighting study.
// The bridge to Three.js uses 480 world units and a taller frame for the foreground.
function createWoodland() {
const W=640, trees=new Map()
let c,seed,night,power,dusk,mirror,state
const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const tone=(day,dark)=>night?dark:day
const box=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function poly(a,f,b,w=1) {
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  if(f){c.fillStyle=f;c.closePath();c.fill()}
  if(b){c.lineWidth=w;c.strokeStyle=b;c.stroke()}
}
const line=(a,b,w=1)=>poly(a,null,b,w)
function glow(x,y,r,f){
  let g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00')
  box(x-r,y-r,r*2,r*2,g)
}
function gradient(y,h,a,b){
  let g=c.createLinearGradient(0,y,0,y+h)
  g.addColorStop(0,a);g.addColorStop(1,b);box(0,y,W,h,g)
}
function ell(x,y,w,h,f,b) {
  c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fillStyle=f;c.fill()
  if(b){c.lineWidth=1.4;c.strokeStyle=b;c.stroke()}
}
function label(t,x,y,size,f){
  c.font='bold '+size+'px Station, "Noto Sans CJK SC", monospace';c.textAlign='center';c.fillStyle=f;c.fillText(t,x,y)
}
function pine(x,y,h,color){
  box(x-1,y-h,Math.max(2,h*.019),h,color)
  for(let i=0;i<30;i++){
    let r=i/31,yy=y-h+h*r*.88
    for(let sign of [-1,1]){
      let dx=sign*(4+h*.19*r)*(.3+random()*.7)
      poly([x,yy,x+dx*.32,yy+h*.028,x+dx,yy+Math.abs(dx)*.6+2,x+dx*.32,yy+Math.abs(dx)*.49+3,x,yy+h*.076],color)
      for(let b=0;b<4;b++){
        const u=random()
        box(x+u*dx,yy+u*Math.abs(dx)*.57+3,1,1+random()*h*.044,color)
      }
    }
  }
}
function forest(){
  const key=night?'night':dusk?'dusk':'day'
  if(!trees.has(key)){
    const dest=c,layer=document.createElement('canvas')
    layer.width=W;layer.height=262
    c=layer.getContext('2d')
    c.translate(0,52)
    seed=58113
    forestLayer()
    c=dest
    trees.set(key,layer)
  }
  c.drawImage(trees.get(key),0,-52)
  seed=78724
}
function forestLayer(){
  gradient(-52,242,night?'#08131c':dusk?'#63444a':'#478d8d',night?'#85a49d':dusk?'#ffc880':'#f5e4a6')
  if(dusk) {
    glow(395,51,164,'#fa8057bc')
    ell(396,51,21,21,'#ffe092')
  }
  glow(397,65,140,tone('#ffedb5ce','#d0d6bd3e'))
  for(let k=0;k<3;k++){
    const ridge=[0,192]
    for(let x=0;x<655;x+=6){
      const y=43+34*k+18*Math.cos(x*.014+1.3*k)+9*Math.sin(.033*x)+random()*6
      ridge.push(x,y)
    }
    ridge.push(654,195)
    poly(ridge,night?['#37565e','#29484e','#1c373b'][k]:dusk?['#96635b','#543c41','#42343a']:['#719a8b','#597d68','#466b55'][k])
  }
  for(let i=0;i<125;i++)pine(random()*W,185,48+random()*80,tone('#365949','#173335'))
  for(let i=0;i<58;i++)ell(random()*710,101+random()*48,25+random()*111,2+random()*9,tone('#ffe9ac11','#abd6c910'))
  for(let x=-15;x<670;x+=7+random()*19){
    const h=85+random()*125-65*Math.exp(-(((x-402)/105)**2))
    pine(x,192,h,tone('#233e31','#0c2125'))
  }
  if(dusk)gradient(5,180,'#ff724000','#8c3a2a70')
  gradient(115,79,tone('#bac69200','#8ab6b500'),tone('#bac6927c','#8ab6b54c'))
  for(let x of [11,32,160,246,305,617,635])pine(x,205,202+random()*55,tone('#172d24','#08171c'))
}
const ink='#111b1c',wine='#8a3528'
function cable(x,y,u,v,sag,w=1.2){
  c.strokeStyle=ink;c.lineWidth=w;c.beginPath();c.moveTo(x,y)
  c.quadraticCurveTo((x+u)/2,(y+v)/2+sag,u,v);c.stroke()
}
function pole(x,y,h,w){
  const a=y-h
  box(x-w/2,a,w,h,ink);box(x-w*.35,a,w*.35,h,tone('#77543b','#39332d'))
  for(let dy of [9,27]){
    box(x-w*3,a+dy,w*6,w*.48,ink)
    for(let dx of [-2.6,-1.5,1.5,2.6]){
      box(x+dx*w-1,a+dy-4,3,5,ink)
      box(x+dx*w-2,a+dy-4,5,2,tone('#788577','#405357'))
    }
  }
}
function cafe(){
  const on=power && (night || dusk), glass=on?'#ffbc69':tone('#52685a','#14292c')
  box(410,140,190,51,tone('#663f31','#2e2524'))
  for(let i=0;i<12;i++)box(410,141+i*4,190,1,tone('#ab7143','#493028'))
  poly([393,144,427,117,583,117,611,144],tone('#784938','#192425'),ink,2)
  line([393,144,611,144],on?'#ff693f':'#bc5438',3)
  box(408,145,195,4,ink)
  for(let x of [420,456,497,554]){
    box(x-2,150,33,32,ink)
    box(x,152,29,27,glass)
    box(x+12,152,2,27,ink);box(x,158,29,1,ink)
    for(let i=0;i<5;i++)box(x+i*6,153,2,22,on?'#ffeda05b':'#97c6ad15')
    box(x,173,29,6,tone('#3a3127','#3d2820'))
    poly([x,152,x+6,152,x+3,166,x+6,179,x,179],on?'#9e2e22':'#552926')
    poly([x+29,152,x+23,152,x+26,166,x+23,179,x+29,179],on?'#9e2e22':'#552926')
  }
  box(532,151,17,39,ink);box(534,153,13,19,glass);box(545,173,2,2,'#c59655')
  box(425,122,77,17,ink);label('山 雀 食 堂',464,135,11,on?'#ff9d69':'#bc7556')
  for(let x of [415,590])box(x,143,3,50,ink)
  if(on){glow(470,135,45,'#f440184e');glow(493,165,114,'#fa68243b')}
}
function road(){
  box(0,192,W,240,tone('#989073','#25373c'))
  for(let i=0;i<4300;i++)box(random()*W,193+random()*167,random()*12,1,random()>.5?'#19282b33':'#b7d9bd19')
  for(let i=0;i<11;i++)box(i*74,212,38,2,tone('#f6dd86','#9e805d'))
  box(0,234,W,2,tone('#e5d9a1','#849894'))
  box(0,244,W,190,tone('#b6a675','#354247'))
  for(let x=-40;x<700;x+=60){
    line([x,244,x*1.65-225,432],tone('#786b50','#1e2b31'))
    box(x,239,59,5,tone('#dbc898','#596061'))
  }
  for(let y of [263,296,350,415])line([0,y,W,y],tone('#897d5a','#17292c'))
  if(night){
    c.save();c.globalAlpha=.42
    for(let i=0;i<1600;i++){
      const y=random(),x=412+random()*183
      const left=x+random()*10,w=random()*8,color=random()>.3?'#ed9d4c':'#ff5535'
      if(power)box(left,191+y*42,w,1,color)
    }
    c.restore()
  }
}
function shelter(){
  const post=tone('#293e37','#121e20')
  poly([79,250,128,203,333,204,283,251],'#16242288')
  box(104,130,221,103,post)
  for(let i=0;i<5;i++){
    const x=109+i*43
    box(x,131,39,86,tone('#78998b','#254144'))
    for(let j=0;j<20;j++)box(x+random()*36,134+random()*78,1,2+random()*9,'#cddeb51c')
    poly([x,151,x+39,133,x+39,151,x,170],'#d5ebc51f')
  }
  // An optical echo, still burning after the distant building has lost power.
  if(night||dusk||mirror){
    const x=247
    box(x-3,146,28,24,'#241717');box(x,148,22,19,'#ffd787')
    box(x+10,148,2,19,'#552d22')
    for(const a of [x,x+18])box(a,148,4,19,'#a22e1e')
    box(x,151,22,2,'#812e21');glow(258,154,34,'#fc762762')
  }
  box(104,131,221,10,'#10191775')
  for(let x of [82,302,321]){
    box(x,122,7,127,ink)
    box(x+1,126,2,123,tone('#9a9161','#506057'))
    box(x-3,243,13,9,tone('#77765b','#333c39'))
  }
  poly([68,121,105,98,342,98,312,121],tone('#b5462a','#633027'),ink,2)
  for(let i=0;i<29;i++)line([72+i*8.1,120,106+i*8.1,99],tone('#e78542','#834232'),1.8)
  box(68,121,244,9,tone('#7e3024','#4d251f'))
  poly([312,121,342,98,342,110,312,131],ink)
  box(155,116,73,19,'#0f2826');box(157,118,69,15,tone('#ffdf9e','#8d886c'));label('槐 树 站',191,129,11,ink)
  if(mirror&&!state.released){
    box(111,145,35,66,'#1a1115');box(113,147,31,62,'#ffd698')
    box(116,150,25,6,wine)
    ell(128,173,10,10,ink);ell(128,166,14,4,ink)
    poly([119,181,135,181,140,204,116,204],ink)
    for(const d of [-1,1]){
      const handY=state.reply==='push'?172:d<0&&state.reply==='wave'?161:d<0&&state.reply==='peel'?200:186
      line([128+d*7,185,128+d*12,handY],ink,2)
      ell(128+d*12,handY,3,5,wine)
    }
    glow(127,173,61,'#fd5e3255')
  }else if(mirror&&state.blown){
    poly([112,205,137,210,143,204,125,207],'#f1d5ac')
  }else if(!mirror&&state.paper.cat!==3){
    box(113,149,31,47,'#271f1c');box(114,150,29,45,tone('#ffe6a9','#bdaf87'))
    box(117,154,23,4,wine)
    for(let i=0;i<3;i++)box(118,183+i*3,21,1,'#513b2e')
    if(state.paper.cat===2){
      ell(128,172,12,8,ink);ell(128,172,9,6,'#8caa58');ell(128,172,2,5,ink)
    } else {
      c.save(); c.translate(128,172)
      const k=state.paper.cat?1.26:.84
      c.scale(k,k)
      poly([-10,-9,-3,-5,3,-5,10,-9,9,5,0,9,-9,5],'#fff8dd',ink)
      for(const x of [-5,5])ell(x,0,2,2,'#74964a',ink)
      c.restore()
    }
  }else if(!mirror){
    for(let j=0;j<4;j++){
      const x=117+j*6,y=191-j*9
      ell(x,y,3,2,ink);for(let k=-1;k<2;k++)ell(x+2*k,y-4,1,1,ink)
    }
  }
  for(let i=0;i<3;i++){
    const x=151+i*47
    if(state.open && !mirror && i===1){
      box(x+3,236,34,16,ink)
      for(const n of [x+9,x+32])box(n,235,2,17,'#908b76')
      for(let y=237;y<=250;y+=6)box(x+9,y,25,2,'#cbc69e')
      poly([x,183,x+40,183,x+36,164,x+3,164],tone('#3c6857','#203137'),ink)
      continue
    }
    box(x,181,41,33,ink);box(x+2,183,37,27,tone('#3f7767','#255053'))
    box(x+3,184,35,2,tone('#83a88c','#47767a'))
    box(x+5,217,4,25,ink);box(x+32,217,4,25,ink)
    poly([x,211,x+41,211,x+38,219,x-3,219],tone('#699c85','#4b685d'),ink)
    box(x-2,219,41,5,ink)
    if(state.focus.startsWith('seat')&&!state.open){
      box(x+34,205,2,30,i===2?'#d2a039':'#eadbb1')
      if(i===1){ell(x+35,231,5,3,'#e34826',ink)}
    }
    label(i+1,x+20,202,10,'#d3c99c')
  }
  box(358,165,5,94,ink)
  ell(361,159,18,18,tone('#eee4b0','#a6ac92'),ink)
  box(344,155,34,8,wine);label('BUS',361,162,7,'#ffdea2')
  box(350,191,23,43,tone('#ebdda7','#9a9879'))
  for(let i=0;i<10;i++)box(353,196+i*3,16,1,'#504835')
  if(mirror){
    ell(361,159,16,16,'#ebc488',ink)
    line([361,145,361,159,350,163],ink,2)
  }
  if(!mirror){
    box(350,225,23,10,ink);label('凭票招手',361,232,5,'#ffeec0')
  }
  if(mirror?!state.paper.reverse:!state.paper.sign){
    box(346,193,26,31,tone('#f7d895','#dbb887'))
    box(349,196,20,4,wine)
    for(let i=0;i<6;i++)box(349,203+i*3,18-i%2*3,1,ink)
  }
}
function child(ctx,x,y,t){
  c=ctx
  c.save();c.translate(x,y)
  ell(0,1,19,4,'#121b19aa')
  for(let x of [-6,6])ell(x,0,6,3,'#a9492a',ink)
  poly([-9,-21,9,-21,14,-4,0,-2,-14,-4],'#d0a13b',ink,2)
  poly([-6,-20,9,-21,13,-5,1,-4],'#ffda55')
  c.translate(0,Math.round(Math.sin(2.7*t)))
  ell(0,-31,15,15,'#763b2b',ink)
  poly([-11,-22,11,-22,6,-17,-4,-16,-17,-10,-16,-15,-21,-18],'#c4432b',ink,1.3)
  ell(0,-37,21,6,'#cf9140',ink)
  poly([-15,-39,-10,-50,0,-53,11,-50,15,-39,1,-37],'#f6c058',ink,1.3)
  line([-15,-39,-4,-38,12,-40],'#85482a',2)
  box(-9,-47,7,5,'#c95135')
  c.restore()
}
function backdrop(ctx,s,v,sceneryOnly=false){
  c=ctx;state=s;mirror=s.here==='other'
  night=mirror||v.weather==='雨夜'
  power=s.power
  dusk=!night&&v.weather==='黄昏'
  c.save()
  if(sceneryOnly){
    c.scale(.75,s.here==='yard'?.66:.37)
    forest()
    c.restore();return
  }
  c.scale(.75,.75)
  c.translate(0,48)
  if(mirror){c.translate(W,0);c.scale(-1,1)}
  forest();road();cafe()
  pole(570,195,105,4);pole(404,208,144,6)
  shelter();pole(51,276,282,12)
  for(let i=0;i<4;i++){
    const y=9+8*i
    cable(24+i*15,y,390+i*8,73+6*i,45)
    cable(390+i*8,73+6*i,561+i*7,101+5*i,27)
    cable(561+i*7,101+5*i,659,88+i*4,14)
  }
  if(mirror){
    ell(50,206,30,30,'#597472',ink)
    ell(50,206,26,26,ink)
  }else if(!s.paper.pole){
    box(36,177,27,46,tone('#c78843','#8e664d'))
    box(42,190,25,42,tone('#fff2be','#c3b48b'))
    box(45,194,18,5,wine)
    for(let i=0;i<7;i++)box(47,202+i*3,12,1,ink)
    poly([42,221,53,232,42,232],'#c49a6c')
  }else{
    box(30,184,43,42,ink)
    box(33,187,37,36,'#50635a')
    box(35,189,33,32,s.safe?'#141b1d':'#8d9785')
    if(s.safe)box(72,188,16,37,'#677f6b')
    else {
      ell(59,206,4,4,ink);box(58,206,2,8,ink)
      poly([42,199,49,199,49,209,42,214,38,210,43,206],'#642d26',ink)
    }
  }
  if(!night){
    poly([0,306,198,242,397,242,140,410,0,410],'#1d383547')
    glow(427,132,225,dusk?'#ff915b40':'#ffd47648')
  }
  if((night||dusk)&&power){
    glow(191,158,128,'#ffe28f33')
    box(127,131,45,3,'#fff4a5')
    glow(149,133,45,'#ffdd805c')
    if(night)for(let j=0;j<390;j++) {
      const k=random()*72
      box(251+k*(random()-.54),246+random()*106,random()*10,1,random()>.24?'#dc7d504f':'#ffda8360')
    }
  }
  if(s.bus&&!mirror){
    box(411,147,244,134,ink)
    box(414,150,238,121,'#963d2c')
    box(414,160,236,60,'#b7a371')
    for(let i=0;i<5;i++){
      box(420+i*47,165,42,50,ink)
      box(422+i*47,167,38,46,'#183231')
    }
    for(const x of [456,598])ell(x,272,18,18,ink)
    box(415,229,231,4,'#dbaa65')
  }
  seed=3812
  for(let i=0;i<4900;i++){
    const x=random()*W,start=276+83*Math.sin(x*.005)
    const y=start+random()*146
    line([x,y,x+random()*7,y-random()*27],night?['#152628','#0c1c1e','#243931'][i%3]:['#415238','#738044','#9e9e4b'][i%3])
  }
  c.restore()
}
return {backdrop,child}
}
