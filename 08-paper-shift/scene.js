// Fixed orthographic cutouts. The same pixel layers can be composited without WebGL.
function createStreet(host, targets, choose) {
  const W=480,H=344, ink='#372e28', wood='#815036', cream='#fff0bd'
  const sheet=()=>Object.assign(document.createElement('canvas'),{width:W,height:H})
  const bg=sheet(), actor=sheet(), front=sheet(), output=sheet()
  host.prepend(output)
  const layers=[bg,actor,front]
  let c, seed, state, view, playing, timer, zoom, cx, cy, renderer, world, camera, panels
  const gl=window.THREE && output.getContext('webgl2',{alpha:false,antialias:false})
  if(gl) {
    renderer=new THREE.WebGLRenderer({canvas:output,context:gl,antialias:false})
    renderer.setSize(W,H,false)
    world=new THREE.Scene()
    camera=new THREE.OrthographicCamera(0,W,H,0,.1,200)
    camera.position.z=100
    panels=layers.map((layer,i)=>{
      const map=new THREE.CanvasTexture(layer)
      map.colorSpace='srgb'
      map.minFilter=map.magFilter=THREE.NearestFilter
      map.generateMipmaps=false
      const plane=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshBasicMaterial({map,transparent:i>0}))
      plane.position.set(W/2,H/2,i)
      world.add(plane)
      return plane
    })
  }
  function present(all) {
    if(renderer) {
      camera.left=cx-W/(2*zoom)
      camera.right=cx+W/(2*zoom)
      camera.top=H-cy+H/(2*zoom)
      camera.bottom=H-cy-H/(2*zoom)
      camera.updateProjectionMatrix()
      panels.forEach((p,i)=>{ if (all || i!==0) p.material.map.needsUpdate=true })
      renderer.render(world,camera)
    } else {
      const out=output.getContext('2d')
      out.imageSmoothingEnabled=false
      out.setTransform(zoom,0,0,zoom,W/2-cx*zoom,H/2-cy*zoom)
      for(const layer of layers) out.drawImage(layer,0,0)
    }
  }
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const pick=xs=>xs[Math.floor(rnd()*xs.length)]
  const rect=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
  function path(p,f,b,w=1.6) {
    c.beginPath()
    for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
    if(f){c.closePath();c.fillStyle=f;c.fill()}
    if(b){c.lineWidth=w;c.strokeStyle=b;c.stroke()}
  }
  const line=(p,b=ink,w=1.5)=>path(p,null,b,w)
  function oval(x,y,a,b,f,k,w=1.6){
    c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2)
    if(f){c.fillStyle=f;c.fill()}
    if(k){c.strokeStyle=k;c.lineWidth=w;c.stroke()}
  }
  function at(x,y,draw,slant=0) {
    c.save();c.translate(x,y);c.transform(1,slant,0,1,0,0);draw();c.restore()
  }
  function box(x,y,w,h,f,k=ink,d=1.5){
    rect(x,y,w,h,f)
    c.lineWidth=d;c.strokeStyle=k;c.strokeRect(x,y,w,h)
  }
  function word(t,x,y,size,f=ink){
    c.font='bold '+size+'px monospace';c.textAlign='center';c.fillStyle=f;c.fillText(t,x,y)
  }
  function shade(x,y,w,h) {
    path([x,y,x+w,y+w*.19,x+w-h*.77,y+w*.19+h*.46,x-h*.77,y+h*.46],'#30311e58')
  }
  function glow(x,y,r,color){
    const grad=c.createRadialGradient(x,y,0,x,y,r)
    grad.addColorStop(0,color);grad.addColorStop(1,'#ffe16400')
    rect(x-r,y-r,r*2,r*2,grad)
  }
  function cable(x,y,u,v,sag=25,w=1.6){
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+u)/2,(y+v)/2+sag,u,v)
    c.lineWidth=w;c.strokeStyle='#242129';c.stroke()
  }
  function paper(x,y,w=16,h=21,color='#ffedba',cat=false){
    at(x,y,()=>{
      box(0,0,w,h,color,'#604335',.9)
      rect(2,2,w-4,2,'#af4934')
      if(cat){
        path([4,6,8,9,w-7,9,w-4,6,w-3,15,w/2,18,3,15],'#51433c')
        rect(6,12,2,1,cream);rect(w-7,12,2,1,cream)
      } else {
        for(let i=6;i<h-4;i+=3)rect(3,i,w-(i%2?8:5),1,'#836854')
      }
      path([w-5,h,w,h-5,w,h],'#bb9a74')
      rect(w/2-2,-1,5,2,'#e6cea5')
    },.09)
  }
  const greens=['#486032','#648238','#98a63a','#afbc43','#c7cc55','#e2dc65']
  function bush(x,y,r,light=0){
    const scale=light ? ['#5d6d29','#758f31','#a5b33b','#c6ce50','#eadf64'] :
      ['#223f30','#315734','#517632','#74932c','#adc342']
    oval(x,y,r,r*.7,scale[0])
    for(let i=0;i<32;i++){
      const j=i/32,dx=(rnd()-.5)*r*1.85,dy=(.55-j*1.4)*r*Math.sqrt(1-dx*dx/r/r)
      const size=r*(.18+rnd()*.21),k=Math.min(3,Math.floor(j*3.5))
      oval(x+dx,y+dy,size,size*.86,scale[k])
      for(let l=0;l<6;l++)rect(x+dx+(rnd()-.5)*size*1.8,y+dy-size*rnd()*.88,1+rnd()*4,1+rnd()*2,scale[k+1])
    }
  }
  function tuft(x,y,h=10){
    const k=rnd()>.5?0:1
    for(let i=0;i<6;i++){
      const a=x+rnd()*10-5,b=h*(.3+rnd()*.7)
      path([a,y,a+b*(rnd()-.35),y-b,a+1.9,y],greens[k+Math.floor(rnd()*5)])
    }
  }
  function meadow(){
    rect(0,0,W,H,'#abba44')
    for(let i=0;i<630;i++)oval(rnd()*W,rnd()*H,rnd()*48,4+rnd()*11,pick(['#798c3336','#e7da602e','#ffe5653c','#68763225']))
    for(let i=0;i<5100;i++){
      const x=rnd()*W, y=rnd()*H
      line([x,y,x+rnd()*5,y-rnd()*9],pick(['#869e38','#e1d852','#5a792d','#c3c44c','#d9d444']),.6+rnd()*.9)
      if(i%5===0)tuft(x,y,rnd()*15)
      if(i%21===0)rect(x,y,2,2,pick(['#ffef8a','#faefd5','#e98538']))
    }
    for(let x=-30;x<550;x+=30)bush(x,21+rnd()*33,42+rnd()*41)
  }
  function road(y){
    at(0,y,()=>{
      rect(-10,0,510,220,'#777569')
      for(let i=0;i<2200;i++)rect(rnd()*W,rnd()*160,1+rnd()*5,1,pick(['#69665e','#827d70','#9b9180','#595751']))
      for(let i=0;i<6;i++)rect(i*100-40,68,62,4,'#e9cf88')
      rect(0,21,W,2,'#e2cd9a')
      rect(0,0,W,12,'#5b5043')
      for(let x=-30;x<500;x+=32){
        box(x,-6,32,8,'#b7a68a','#665944',1)
        line([x,2,x,9],'#413c38',1)
      }
      for(let x=0;x<480;x+=5)tuft(x,-6,4+rnd()*7)
      box(93,12,42,13,'#454441','#a69981')
      for(let i=0;i<7;i++)rect(95+i*6,13,3,10,'#151f20')
    },.19)
  }
  function slab(x,y,w,d){
    path([x,y,x+w,y+.19*w,x+w-d,y+.19*w+d*.59,x-d,y+d*.59],'#d2bd89','#8e7c55',2)
    for(let i=0;i<w;i+=47)line([x+i,y+.19*i,x+i-d,y+.19*i+d*.59],'#99865d',.9)
    for(let i=0;i<370;i++){
      const a=rnd()*w,b=rnd()*d
      rect(x+a-b,y+.19*a+b*.59,rnd()*4,1,pick(['#b8a579','#dfcc9c','#e9d6a6']))
    }
  }
  function post(x,y){
    shade(x-6,y,14,106)
    at(x,y,()=>{
      box(-7,-251,14,252,'#76503a')
      rect(-5,-245,4,243,'#ba8350')
      for(let i=0;i<45;i++)rect(rnd()*9-5,rnd()*-224,1,4+rnd()*9,'#472f2580')
      for(let a of [-156,-137,-86,-14]){
        box(-9,a,18,5,'#50504a');rect(-7,a+1,8,1,'#c6bc8b')
      }
      for(let j of [-167,-133]){
        line([-23,j,0,j+25,23,j],ink,5)
        line([-23,j,0,j+25,23,j],'#aa895a',2)
        box(-32,j,64,7,'#936843');rect(-30,j+1,60,2,'#dbab71')
        for(let x of [-26,25]){
          box(x-2,j-10,5,10,'#bad0bd')
          box(x-4,j-7,9,4,'#81a294')
        }
      }
      for(let j=0;j<4;j++)rect(-7,-13+j*3,14,2,j%2?'#2a3132':'#e0b444')
    },.15)
  }
  function wires(x,y){
    for(let a of [-26,25]) for(let b of [-176,-142]){
      const v=y+b+a*.15
      cable(x+a,v,550,v-55,60)
      cable(-60,v-9,x+a,v,26,2)
    }
    cable(x+23,y-139,0,195,18,2)
  }
  function roof(x,y,w,d){
    at(x,y,()=>{
      box(0,0,w,10,'#863d2c',ink,2)
      path([0,0,d,-d*.85,w+d,-d*.85,w,0],'#d65b32',ink,2)
      for(let i=0;i<w-6;i+=10){
        path([i,0,i+d,-d*.85,i+d+6,-d*.85,i+6,0],pick(['#e97a3e','#de6637','#ef8446','#df5a30']))
        line([i+1,0,i+d,-d*.85],'#f8a053',1.5)
        rect(i+1,3,6,5,'#b54b2a')
      }
      path([w,0,w+d,-d*.85,w+d,8-d*.85,w,10],'#663f30',ink)
      line([0,0,w,0],'#ffb468',2)
      line([d,-d*.85,w+d,-d*.85],'#8b3e2c',3)
    },.19)
  }
  function station(){
    meadow()
    road(226)
    slab(123,145,300,91)
    for(let i=0;i<8;i++)bush(105+i*48,118+i*6,29+rnd()*14,i%3===0)
    for(let j=0;j<2;j++){
      const x=j?409:16
      path([x-14,108,x,0,x+16,0,x+12,110,x+35,126,x+3,119,x-36,127],'#59442d',ink)
      bush(x,22,61)
    }
    shade(127,163,206,71)
    at(129,164,()=>{
      box(0,-111,207,111,'#3b6055',ink,2)
      for(let j=0;j<5;j++) {
        const x=4+40*j
        box(x,-104,37,80,j%2?'#7eac91':'#65978a','#203d37')
        path([x+1,-88,x+37,-101,x+37,-77,x+1,-64],'#e8f3bc42')
        path([x+1,-56,x+37,-68,x+37,-63,x+1,-51],'#e8f3bc38')
        for(let k=0;k<6;k++)rect(x+2+rnd()*32,-41+rnd()*17,1,2+rnd()*8,'#38684e')
      }
      rect(3,-105,201,35,'#193e3d6b')
      for(const x of [0,50,200]){
        box(x,-112,7,116,'#426353')
        rect(x+1,-111,2,113,'#95b592')
      }
      if(state.paper.cat!==3){
        box(9,-68,33,46,'#e9ddac','#583f36')
        paper(13,-64,24,33,'#ffefca',true)
        if(state.paper.cat>0)oval(26,-48,7,5,'#859e54',ink)
        if(state.paper.cat===2)oval(26,-48,2,5,ink)
      }
      rect(8,-2,195,3,'#1e463e')
    },.19)
    for(const x of [106,312]){
      const y=175+(x-106)*.19
      box(x,y-119,8,123,'#496851',ink,2)
      rect(x+1,y-111,2,109,'#d3d08c')
      box(x-3,y-7,14,12,'#979473')
    }
    roof(93,52,239,37)
    at(212,84,()=>{
      box(-34,-8,70,18,'#184d45',ink,2)
      box(-32,-6,66,14,'#ffeeba','#d9b975',1)
      word('槐 树 站',1,5,11,'#254736')
    },.19)
    for(let i=0;i<3;i++){
      const x=178+i*42,y=192+8*i
      oval(x+8,y,24,6,'#33332161')
      at(x,y,()=>{
        if(state.open && i===1){
          path([-17,-4,-2,-19,35,-19,19,-4],'#18221e',ink)
          for(let y=-16;y<-4;y+=4)line([3,y,21,y],'#9f9574',2)
          box(-4,-59,30,38,'#517260')
          return
        }
        for(const x of [-10,11])box(x,-21,4,22,'#43544b',ink)
        box(-10,-47,34,24,'#3e8a7c',ink,2)
        rect(-8,-45,30,3,'#a8cf9f')
        word(i+1,7,-32,10,cream)
        path([-16,-16,-10,-26,24,-26,18,-16],'#75b493',ink)
        box(-16,-16,34,5,'#356d63',ink)
        if(state.focus.startsWith('seat')){
          line([0,-10,-1,-2],cream,1.6)
          oval(-1,-4,3,2,i===1?'#f24d32':'#e9c788',ink,.8)
        }
      },.19)
    }
    for(let x=324;x<352;x+=2)tuft(x,211,4+rnd()*17)
    shade(369,238,9,81)
    at(373,236,()=>{
      box(-9,-5,19,9,'#83735b')
      box(-3,-96,6,93,'#b0b6a1')
      oval(0,-93,20,20,'#cb4931',ink,2)
      oval(0,-93,16,16,'#fff2bd')
      rect(-15,-97,30,8,'#c3452b')
      word('BUS',0,-90,8,cream)
      box(-12,-69,25,43,'#ece6bd',ink)
      for(let i=0;i<7;i++)rect(-10,-66+i*4,20,1,'#819278')
      rect(-7,-32,14,3,ink)
      if(!state.paper.sign)paper(-11,-62,20,25)
    },.12)
    post(67,204)
    if(!state.paper.pole) {
      paper(53,124,25,34,'#f5c880')
      paper(59,135,21,29,'#fff4cf')
      rect(62,141,15,5,'#ca5232')
    }else{
      box(51,132,31,29,'#4a5f50',ink,2)
      box(54,135,25,23,state.safe?'#222722':'#879580')
      if(!state.safe)oval(73,146,3,3,ink)
      else box(82,134,11,24,'#8c987d')
    }
    for(let i=0;i<70;i++)tuft(rnd()*95,194+rnd()*30,8+rnd()*23)
    wires(67,204)
    for(let i=0;i<150;i++){
      const x=5+rnd()*46
      tuft(x,121+rnd()*21,13)
    }
    for(let i=0;i<75;i++)tuft(381+rnd()*96,124+rnd()*11,14)
    if(state.bus){
      at(312,310,()=>{
        box(0,-92,240,92,'#db563d',ink,3)
        rect(2,-74,220,52,cream)
        for(let i=0;i<5;i++)box(8+48*i,-68,42,36,'#304c4c')
        for(const x of [39,193])oval(x,0,14,14,ink)
      },.19)
    }
  }
  function yard(){
    meadow()
    road(268)
    slab(192,126,231,104)
    for(const x of [0,65,128,184,461,503])bush(x,98+rnd()*32,34,true)
    shade(218,127,192,102)
    path([215,29,273,-20,278,74,215,131],'#968965',ink,2)
    at(214,130,()=>{
      box(0,-126,204,126,'#f1d292',ink,2)
      for(let i=0;i<190;i++)rect(rnd()*200,-112+rnd()*107,3,rnd()*8,'#ae76422c')
      box(23,-99,121,100,'#494739',ink,2)
      box(29,-95,108,95,'#1e2926')
      const bottom=state.door?-77:-4
      for(let y=-95;y<bottom;y+=6){
        rect(29,y,109,5,'#929b8d')
        rect(29,y+1,109,1,'#d7d4b4')
      }
      if(!state.paper.door)paper(150,-71,21,30,'#f7d594')
      box(145,-25,11,17,'#8b7754')
      rect(148,-20,5,5,ink)
      rect(3,-119,199,29,'#34291b51')
    },.19)
    roof(194,10,238,39)
    line([406,40,405,180,136,229,58,248],ink,4)
    post(404,219)
    wires(404,219)
    box(384,138,38,51,'#5f8272',ink,2)
    rect(387,141,32,44,'#89a08b')
    path([398,155,405,144,404,152,411,152,400,165,402,155],'#ffe879',ink,1)
    box(399,165,9,16,ink)
    box(395,state.power?164:177,17,5,'#df603f')
    for(let x of [12,171])box(x,23,5,135,'#79654a')
    cable(14,55,174,70,33,2)
    for(let i=0;i<5;i++){
      const x=20+29*i,y=57+[1,16,23,23,20][i]
      if(i===1||i===2){
        if((state.paper.line||0)<i)paper(x,y,24,31)
      }else{
        path([x,y,x+24,y+2,x+19,y+41,x+6,y+38],['#da7157','','','#f4e6ba','#70ad9a'][i],ink)
        line([x+5,y+31,x+19,y+33],cream,2)
      }
      rect(x+7,y-5,3,10,wood)
    }
    oval(69,153,31,11,'#797868',ink)
    oval(69,150,26,9,'#bac3aa',ink)
    for(let i=0;i<130;i++)tuft(rnd()*211,137+rnd()*133,6+rnd()*31)
    shade(107,238,76,93)
    at(104,238,()=>{
      path([0,-81,23,-103,100,-103,77,-81],'#f3efce',ink,2)
      path([77,-81,100,-103,100,-23,77,0],'#818879',ink,2)
      box(0,-81,77,81,'#e5dfbb',ink,2)
      box(4,-77,69,12,'#adbaa8')
      oval(61,-71,4,4,cream,ink)
      rect(12,-73,10,4,state.power?'#ec7c37':'#49564a')
      oval(38,-32,28,27,'#a4ae96',ink)
      oval(38,-32,22,22,'#273f3e',ink)
      oval(37,-35,19,14,'#4d7771')
      at(37,-33,()=>{
        if(!state.power||view.objects.includes('黄铜钥匙'))c.rotate(1)
        path([-3,-10,6,-10,6,4,-6,10,-11,7,-10,2,-2,0],'#ee5430',ink)
        rect(-3,-9,9,3,cream)
      })
      line([23,-36,28,-43,35,-46],'#c8e0bf',2)
      if(!state.paper.wash)paper(57,-54,17,25,'#ffe08c')
    },.19)
    for(let i=0;i<60;i++)tuft(65+rnd()*153,250+rnd()*20,12+rnd()*16)
  }
  function fan(x,y,r,angle=0){
    oval(x,y,r,r,'#737e6a',ink,2)
    oval(x,y,r-5,r-5,'#192825',ink,2)
    at(x,y,()=>{
      c.rotate(angle)
      for(let i=0;i<5;i++){
        c.rotate(Math.PI*2/5)
        path([0,0,-r*.6,-r*.37,-r*.39,-r*.75,-3,-r*.73,4,-5],'#76918a',ink)
      }
    })
    oval(x,y,r*.2,r*.2,'#c8c49c',ink)
  }
  function bank(){
    meadow()
    rect(0,15,W,103,'#60a899')
    for(let i=0;i<550;i++)rect(rnd()*W,16+rnd()*95,rnd()*22,1,pick(['#579384','#6eb3a3','#bbe1b2']))
    for(let i=0;i<12;i++)bush(i*46,17+rnd()*20,24,i%2)
    box(75,9,59,33,'#539080')
    roof(68,5,74,11)
    if(state.paper.wash&&state.paper.door&&state.paper.sign){
      oval(153,33,4,6,wood)
      rect(146,21,13,10,cream)
    }
    slab(69,185,496,133)
    path([0,70,480,70,480,172,0,82],'#60a899')
    at(0,88,()=>{
      box(-10,0,520,106,'#958c74',ink,2)
      for(let i=0;i<7;i++)for(let j=0;j<14;j++)
        box(j*42-(i%2)*20,i*15,42,15,pick(['#979275','#96876a','#aaa182','#887f63']),'#696451',1)
      for(let i=0;i<230;i++)rect(rnd()*W,4+rnd()*95,2,2+rnd()*9,'#5a55453b')
      box(-5,-8,495,14,'#d6c99e',ink,2)
      rect(0,-7,W,4,'#f9e8b8')
      for(let i=0;i<500;i++)rect(rnd()*W,91+rnd()*14,1+rnd()*6,2+rnd()*5,'#718543')
      box(182,6,94,93,'#6a7865',ink,2)
      fan(229,53,44)
      paper(98,22,44,63,'#f6edd3')
      box(103,34,34,23,'#465953')
      for(let i=0;i<3;i++)rect(107+10*i,41,6,8,cream)
      if(!state.paper.rail)paper(83,20,47,71,'#eeb957')
      line([277,35,307,35,307,-2,490,-2],ink,4)
    },.19)
    at(361,257,()=>{
      path([0,-108,17,-126,78,-126,61,-108],'#e7bd6b',ink,2)
      path([61,-108,78,-126,78,-19,61,0],'#803d2e',ink,2)
      box(0,-108,61,108,'#bf5338',ink,2)
      box(6,-100,48,14,'#f5dea0')
      word('票',30,-89,11)
      box(6,-80,47,28,'#405349')
      for(let i=0;i<4;i++)rect(10+10*i,-77,7,9,cream)
      box(32,-46,22,32,'#8e9d83')
      rect(38,-40,10,3,ink)
      rect(20,-13,23,6,ink)
      if(!state.paper.vendor)paper(3,-53,25,32)
    },.19)
    for(let i=0;i<24;i++)oval(69+rnd()*105,245+rnd()*30,13+rnd()*17,8,'#749d91')
    for(let i=0;i<45;i++)rect(68+rnd()*108,240+rnd()*36,4+rnd()*12,1,'#9bbfb2')
    if(view.weather==='雨夜'&&!state.paper.pool)paper(110,238)
    for(let i=0;i<34;i++){const x=rnd()*W;tuft(x,195+x*.19+rnd()*5,11)}
    cable(-12,15,511,3,76)
    cable(-12,30,511,14,64,2)
  }
  function inside(){
    const lab=state.here==='lab'
    rect(0,0,W,H,lab?'#674534':'#3b524c')
    for(let i=0;i<50;i++)box(-20+i*12,0,13,182,i%3?'#544237':'#58473a','#342d28',1)
    rect(0,180,W,180,'#2a2824')
    for(let i=0;i<10;i++)for(let j=0;j<16;j++){
      const x=j*44-i*14,y=180+i*18
      path([x,y,x+44,y,x+30,y+18,x-14,y+18],pick(['#886e4b','#826848','#756047','#6b5741']),'#443529',1)
    }
    for(let i=0;i<4;i++)line([0,13+i*6,446,13+i*6,446,181],'#231e20',4)
    for(let x of [75,392]){
      glow(x,59,125,'#ffc86565')
      line([x,0,x,34],ink,3)
      oval(x,38,10,7,'#fff7a7')
      path([x-8,26,x+8,26,x+21,36,x-21,36],'#42756a',ink)
    }
    if(lab){
      box(127,24,195,116,'#292221',ink,3)
      box(132,29,185,106,'#f0d8a3')
      if(state.focus==='film')word('乘 客 拉 铃 示 范',223,48,11)
      if(state.focus==='film')for(let i=0;i<3;i++){
        box(166+i*44,70,22,24,'#9f916c')
        rect(169+i*44,94,2,10,ink)
        rect(185+i*44,94,2,10,ink)
      }
      if(state.focus==='film' && (state.frame||view.last==='装上摇把，连续放映')){
        oval(220,63,11,11,wood)
        box(215,74,14,18,wood)
        line([228,82,238,91,238,107],'#bb4322',3)
      }
      fan(62,102,36)
      for(let i=0;i<3;i++)for(let j=0;j<4;j++){
        const x=336+j*27,y=65+i*33
        if(i===0&&j===0&&state.paper.faces)continue
        box(x,y,23,29,'#eadab1')
        rect(x+3,y+3,17,19,'#836a4d')
        oval(x+11,y+12,5,7,'#d6ba85')
        rect(x+6,y+16,11,6,ink)
      }
      box(85,212,96,48,'#936e47',ink,2)
      path([85,212,102,197,200,197,181,212],'#d3a264',ink)
      path([181,212,200,197,200,244,181,260],'#584331',ink)
      box(105,168,65,40,'#577566',ink,3)
      box(167,177,22,17,'#938562')
      for(const x of [113,157]){
        oval(x,155,23,23,'#898c7a',ink,2)
        for(let i=0;i<5;i++)oval(x+13*Math.cos(1.26*i),155+13*Math.sin(1.26*i),5,5,ink)
      }
      line([136,189,136,209,149,209],ink,4)
      path([190,178,302,37,310,107,190,193],'#fff1a32e')
    }else{
      box(192,52,169,132,'#897352',ink,3)
      box(204,72,143,104,state.power?'#181e19':'#ffffbd',ink,3)
      for(let i=0;i<18;i++){
        const y=141+i*13,x=211-i*7
        path([x,y,x+130,y,x+123,y+14,x-7,y+14],i%2?'#2c3633':'#4e6159',ink,1)
        if(i%3===1){
          path([x+45,y-8,x+97,y-8,x+83,y+17,x+31,y+17],cream,ink)
          oval(x+68,y,12,6,wood)
          rect(x+59,y+5,13,6,'#e5ab36')
        }
      }
      for(let k of [0,130]){
        line([208+k,140,80+k,355],ink,9)
        line([208+k,140,80+k,355],'#a38261',5)
        box(194+k,92,26,82,'#4b6456',ink,2)
        oval(207+k,133,16,16,'#a59973',ink)
      }
      for(const x of [59,103])line([x,0,x,205],ink,8)
      for(let i=0;i<9;i++)rect(59,i*23,46,5,'#9b8967')
      for(let i=0;i<3;i++)box(399-i*3,169+i*25,62,24,'#e6ca99')
    }
  }
  function person(x,y,t) {
    const bob=Math.floor(Math.sin(t*2.7)*1.05)
    oval(x-5,y-2,23,7,'#31251f66')
    oval(x,y-2,16,5,'#31251f99')
    at(x,y,()=>{
      for(const k of [-1,1]) {
        oval(k*9,-6,8,6,'#ab462a',ink,2)
        oval(k*9+1,-7,6,3,'#e86c38')
      }
      at(0,bob,()=>{
        path([-10,-33,-23,-38,-30,-32,-24,-28,-29,-22,-17,-21,-9,-27],'#bb4934',ink,2)
        path([-10,-34,10,-34,17,-12,10,-8,-10,-8,-16,-12],'#ffce48',ink,2)
        path([-11,-31,-5,-30,-8,-12,2,-9,-10,-9,-15,-12],'#d59134')
        line([6,-27,7,-11],'#b57b37')
        rect(1,-20,3,3,'#9b5432')
        for(let k of [-1,1])oval(k*15,-19,6,7,'#ffdc70',ink,2)
        oval(0,-32,13,6,'#b3402e',ink,1.6)
        oval(0,-48,22,19,'#984b31',ink,2)
        oval(3,-45,18,15,'#f6c986',ink,1.6)
        path([-17,-56,22,-56,18,-50,12,-53,4,-46,0,-51,-9,-43,-12,-37,-17,-44],'#af5731',ink)
        oval(-13,-42,4,5,'#e4a063','#70402f')
        if(t%4.6>4.42){line([-5,-43,0,-43]);line([10,-43,15,-43])}
        else for(let i of [-3,12]){oval(i,-43,3.2,6,'#30272a');rect(i-2,-47,2,3,cream)}
        rect(-10,-38,5,2,'#ea9063');rect(15,-38,4,2,'#ea9063')
        line([3,-35,6,-35],'#804230',1)
        oval(-1,-58,29,10,'#bc783e',ink,2)
        oval(-1,-60,29,10,'#f3b953',ink,2)
        path([-22,-61,-17,-73,-8,-79,6,-80,17,-74,21,-62,16,-58,2,-56,-13,-57],'#f9cd6b',ink,2)
        path([-20,-61,-17,-71,-12,-74,-10,-65,3,-58,-11,-58],'#db994d')
        line([-19,-62,-4,-59,11,-60,20,-63],'#ab5837',3)
        path([6,-73,16,-71,16,-64,7,-63],'#e37755','#965438',1)
        for(let i of [7,11,15])rect(i,-74,1,4,cream)
        for(let i of [-15,-9,-4])rect(i,-72,3,1,cream)
        line([-23,-56,-15,-54,5,-53,17,-55],'#ffe587',2)
      })
    })
  }
  function grain(){
    const data=c.getImageData(0,0,W,H), p=data.data
    for(let i=0;i<p.length;i+=4){
      const d=(rnd()-.5)*14
      p[i]+=d; p[i+1]+=d; p[i+2]+=d
    }
    c.putImageData(data,0,0)
  }
  const hero={stop:[230,269],yard:[281,261],bank:[294,286],lab:[272,281],press:[342,273]}
  // Rects use game coordinates; labels are matched against visible, free choices only.
  const spots={
    pole:['电线杆',40,90,57,109,130,221],
    seats:['三张椅子',155,116,144,91,310,257],
    shelter:['候车亭',110,53,64,107,135,229],
    sign:['站牌',350,101,48,125,329,263],
    wash:['草里的洗衣机',100,107,100,131,223,268],
    power:['铁闸箱',374,100,60,105,349,257],
    shutter:['铝卷帘门',234,28,130,112,276,211],
    line:['晾衣架',18,32,142,97,87,210],
    rail:['水泥护栏',75,78,67,111,151,240],
    fan:['岸壁排风扇',179,107,99,119,161,272],
    vendor:['旧售票机',351,97,87,149,332,287],
    pool:['桥下的水洼',58,212,122,70,184,301],
    film:['手摇放映机',87,103,109,137,191,286],
    faces:['乘客照片',329,32,118,136,352,239],
    seat1:['坐在 1 号椅上',159,131,40,65,144,233],
    seat2:['坐在 2 号椅上',201,139,40,65,154,248],
    seat3:['坐在 3 号椅上',243,147,40,65,312,258]
  }
  const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n))
  let player, lastPaint, frameStart, backdropKey
  function placeTargets(){
    const focus=spots[state.focus]
    player=focus ? focus.slice(5) : hero[state.here]
    zoom=focus ? (state.focus==='seats'?1.52:1.66) : 1
    const x=focus?focus[1]+focus[3]/2:240
    const y=focus?focus[2]+focus[4]/2:172
    cx=clamp(x,W/(2*zoom),W-W/(2*zoom))
    cy=clamp(y+28,H/(2*zoom),H-H/(2*zoom))
    const left=x=>50+100*(x-cx)*zoom/W+'%'
    const top=y=>50+100*(y-cy)*zoom/H+'%'
    targets.replaceChildren()
    if(view.end)return
    if(focus && state.focus!=='seats'){
      const marker=document.createElement('span')
      marker.className='cursor';marker.textContent='▼'
      marker.style.left=left(x)
      marker.style.top=top(focus[2]+28)
      targets.append(marker)
    }
    for(const [label,x,y,w,h] of Object.values(spots)){
      const option=view.choices.find(o=>o.label===label && !o.disabled && o.minutes===0)
      if(!option)continue
      const button=document.createElement('button')
      button.dataset.spot=option.number
      button.title=label
      button.setAttribute('aria-label',label)
      Object.assign(button.style,{left:left(x),top:top(y),width:w*zoom/W*100+'%',height:h*zoom/H*100+'%'})
      button.append(document.createElement('b'))
      button.firstChild.textContent=option.number
      button.onclick=e=>choose(option,e)
      function mark(on){
        const choice=document.querySelector('[data-choice="'+option.number+'"]')
        choice?.toggleAttribute('data-lit',on)
      }
      button.onmouseenter=button.onfocus=()=>mark(true)
      button.onmouseleave=button.onblur=()=>mark(false)
      targets.append(button)
    }
  }
  function paint(t){
    c=actor.getContext('2d')
    c.clearRect(0,0,W,H)
    c.lineJoin='round'
    if(state.power && state.here==='bank')at(0,88,()=>fan(229,53,44,t*3),.19)
    if(state.power && state.here==='lab')fan(62,102,36,t*3)
    person(...player,t)
    const outside=['stop','yard','bank'].includes(state.here)
    if(outside && (state.here!=='bank'||state.power)){
      for(let i=1;i<=28;i++){
        const x=(i*91+Math.sin(i)*62+t*7)%W,y=(i*137+18*Math.sin(i*9+t*.7))%H
        rect(x,y,2,1,'#ffffcca6')
      }
    }
    c=front.getContext('2d')
    c.clearRect(0,0,W,H)
    seed=734
    if(outside){
      if(state.here!=='bank'){
        bush(-9,H-4,79)
        bush(58,H+6,47)
        bush(456,H+10,65)
        bush(498,312,64)
        if(state.here==='stop'){
          cable(368,375,530,107,5,2)
          cable(383,375,540,117,8,2)
        }
      }else {
        bush(10,354,58);bush(489,333,50)
      }
      if(view.weather==='雨夜'){
        rect(0,0,W,H,'#0f1b37af')
        c.globalCompositeOperation='destination-out'
        glow(player[0],player[1]-37,99,'#000000fa')
        glow(player[0],player[1]-37,75,'#000000c0')
        c.globalCompositeOperation='source-over'
        const x=state.here==='stop'?278:state.here==='yard'?182:328
        glow(x,175,157,'#ffbe5045')
        glow(...player,83,'#ffd17c30')
        for(let i=0;i<134;i++){
          const a=rnd()*530, speed=99+rnd()*71
          const y=(rnd()*H+t*speed)%H
          const dx=a-y*.3
          line([dx,y,dx-3,y+8],'#a8dce944',1.1)
        }
      }else if(view.weather==='黄昏'){
        rect(0,0,W,H,'#be441d47')
        glow(20,10,453,'#ffba4361')
      }
    }else{
      rect(0,0,W,H,'#31162c26')
      glow(97,65,180,'#fdb33c33')
    }
    const vignette=c.createRadialGradient(240,155,115,240,161,310)
    vignette.addColorStop(0,'#2a261500');vignette.addColorStop(1,'#20150f65')
    rect(0,0,W,H,vignette)
    present(!playing)
  }
  function pause(){
    cancelAnimationFrame(timer)
    playing=false
  }
  function animate(now){
    if(now-lastPaint>84){
      paint((now-frameStart)/1000)
      lastPaint=now
    }
    timer=requestAnimationFrame(animate)
  }
  return {
    pause,
    highlight(n){
      for(const b of targets.querySelectorAll('button'))b.classList.toggle('lit',b.dataset.spot===String(n))
    },
    update(snapshot,v){
      pause()
      state=snapshot
      view=v
      placeTargets()
      const detail = state.focus.startsWith('seat') ? 'seats' : state.focus==='film' ? 'film' : ''
      const key=JSON.stringify([{...state,focus:detail},v.objects,v.weather,v.last==='装上摇把，连续放映'])
      if (backdropKey!==key){
        seed=4378
        c=bg.getContext('2d',{willReadFrequently:true})
        c.lineJoin='round'
        c.lineCap='round'
        const draw={stop:station,yard,bank,lab:inside,press:inside}
        draw[state.here]()
        grain()
        backdropKey=key
      }
      paint(0)
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
        playing=true
        lastPaint=frameStart=performance.now()
        timer=requestAnimationFrame(animate)
      }
    }
  }
}
