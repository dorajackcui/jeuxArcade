// Fixed orthographic cutouts. The same pixel layers can be composited without WebGL.
function createStreet(host, targets, choose) {
  const W=480,H=344, ink='#241e20', wood='#815036', cream='#fff0bd'
  const woods=createWoodland()
  const width=640, height=459
  const sheet=()=>Object.assign(document.createElement('canvas'),{width,height})
  const bg=sheet(), actor=sheet(), front=sheet(), output=sheet()
  host.prepend(output)
  const layers=[bg,actor,front]
  for(const layer of layers)layer.getContext('2d',{willReadFrequently:layer===bg}).scale(width/W,height/H)
  let c, seed, state, view, playing, timer, zoom, cx, cy, renderer, world, camera, panels
  const gl=window.THREE && output.getContext('webgl2',{alpha:false,antialias:false})
  if(gl) {
    renderer=new THREE.WebGLRenderer({canvas:output,context:gl,antialias:false})
    renderer.setSize(width,height,false)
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
      out.setTransform(zoom,0,0,zoom,width/2-width/W*cx*zoom,height/2-height/H*cy*zoom)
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
    c.font='bold '+size+'px Station, "Noto Sans CJK SC", monospace';c.textAlign='center';c.fillStyle=f;c.fillText(t,x,y)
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
  const greens=['#233b35','#395535','#536842','#798347','#a39f4e','#d1c67c']
  function bush(x,y,r,light=0){
    const scale=light ? ['#2e453a','#33482e','#607347','#85925b','#a9975c'] :
      ['#122422','#1f3933','#2b4a34','#426039','#707c46']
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
    rect(0,0,W,H,'#627246')
    for(let i=0;i<630;i++)oval(rnd()*W,rnd()*H,rnd()*48,4+rnd()*11,pick(['#798c3336','#e7da602e','#ffe5653c','#68763225']))
    for(let i=0;i<5100;i++){
      const x=rnd()*W, y=rnd()*H
      line([x,y,x+rnd()*5,y-rnd()*9],pick(['#567139','#89834c','#455542','#7e884a','#9e8c41']),.6+rnd()*.9)
      if(i%5===0)tuft(x,y,rnd()*15)
      if(i%21===0)rect(x,y,2,2,pick(['#ffef8a','#faefd5','#e98538']))
    }
    woods.backdrop(c,state,view,true)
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
    woods.backdrop(c,state,view)
    if(state.here==='other'){
      rect(0,0,W,H,'#581f3236')
      if(state.cat){
        cat(301,201)
        if(!state.coinTaken)oval(289,201,4,2,'#ffc35b',ink,1)
      }
    }
  }
  function yard(){
    meadow()
    road(268)
    slab(192,126,231,104)
    for(const x of [0,67,128,184,461,503])bush(x,126+rnd()*19,22)
    shade(218,127,192,102)
    path([215,29,273,-20,278,74,215,131],'#968965',ink,2)
    at(214,130,()=>{
      box(0,-126,204,126,'#623226',ink,2)
      for(let i=0;i<14;i++){
        rect(0,-124+i*9,203,2,'#3c211e')
        rect(0,-122+i*9,203,1,'#9b543b')
      }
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
    at(240,41,()=>{
      box(0,-15,104,16,'#312621',ink)
      word('自 助 洗 衣',52,-3,10,state.power?'#ffb473':'#aa8667')
      if(state.power)glow(44,-7,65,'#ea6b343d')
    },.19)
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
    oval(69,150,26,9,state.basinUp?'#485250':'#bac3aa',ink)
    if(state.basinUp)oval(69,152,17,4,'#6c7972')
    for(let i=0;i<130;i++)tuft(rnd()*211,137+rnd()*133,6+rnd()*31)
    shade(107,238,76,93)
    at(104,238,()=>{
      path([0,-81,23,-103,100,-103,77,-81],'#f3efce',ink,2)
      path([77,-81,100,-103,100,-23,77,0],'#818879',ink,2)
      box(0,-81,77,81,'#e5dfbb',ink,2)
      box(4,-77,69,12,'#adbaa8')
      oval(61,-71,4,4,cream,ink)
      path([45,-75,50,-75,50,-69,45,-66,42,-69,45,-71],'#972f1d')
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
  function paw(x,y){
    oval(x,y,2.6,2,'#352733')
    for(let i=-1;i<=1;i++)oval(x+2.4*i,y-3.7+Math.abs(i),1,1.3,'#352733')
  }
  function cat(x,y){
    at(x,y,()=>{
        oval(0,-6,12,8,cream,ink)
        line([10,-6,18,-11,18,-20],cream,4)
        path([-17,-8,-18,-23,-12,-19,-6,-19,-1,-23,-1,-9,-8,-6],cream,ink)
        for(let x of [-14,-6])oval(x,-14,1,2,ink)
      })
  }
  function bank(){
    meadow()
    rect(0,65,W,112,'#406967')
    for(let i=0;i<560;i++)rect(rnd()*W,65+rnd()*96,rnd()*22,1,pick(['#3b625e','#68928c','#9da881']))
    box(75,41,59,26,'#325650')
    for(let x=79;x<131;x+=14)box(x,47,12,13,'#7c9990')
    path([68,45,79,34,143,34,135,45],'#a44b34',ink)
    if(view.weather!=='晴'){
      box(81,48,9,10,'#ffc678')
      glow(86,51,30,'#ff764694')
    }
    if(!state.crossing&&state.paper.wash&&state.paper.door&&state.paper.sign){
      oval(153,58,4,6,wood)
      rect(146,47,13,10,cream)
    }
    slab(69,185,496,133)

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
      oval(43,-38,6,6,ink)
      oval(46,-40,5,5,'#8e9d83')
      rect(20,-13,23,6,ink)
      if(!state.paper.vendor)paper(3,-53,25,32)
    },.19)
    for(let i=0;i<24;i++)oval(69+rnd()*105,245+rnd()*30,13+rnd()*17,8,'#749d91')
    for(let i=0;i<45;i++)rect(68+rnd()*108,240+rnd()*36,4+rnd()*12,1,'#9bbfb2')
    if(state.crossing) {
      for(let i=0;i<4;i++) {
        rect(86+i*4,241+i*8,43+i*6,6,'#344e51')
        rect(86+i*4,241+i*8,43+i*6,2,'#c5d8a3')
        if(state.cat)paw(157+i*9,272+i*6)
        oval(90+i*7,244+i*8,5,2,'#1c3742')
      }
    }else if(state.cat){
      for(let i=0;i<5;i++)paw(133+i*10,266+i*6)
      cat(122,253)
    }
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
      if(state.power)glow(x,59,125,'#ffc86565')
      line([x,0,x,34],ink,3)
      oval(x,38,10,7,state.power?'#fff7a7':'#645451')
      path([x-8,26,x+8,26,x+21,36,x-21,36],'#42756a',ink)
    }
    if(lab){
      // Heavy folded curtains stay still even when the fan is running.
      for(let x of [97,304]){
        for(let i=0;i<43;i++){
          const v=19+Math.sin(i*.51)*12+Math.sin(i*.11)*7
          rect(x+i,0,1,165+Math.sin(i*.5)*2,'rgb('+Math.round(v*3+46)+',18,28)')
        }
      }
      box(127,24,195,116,'#292221',ink,3)
      box(132,29,185,106,'#f0d8a3')
      if(state.focus==='film')word(state.open?'失 物 招 领':'乘 客 拉 铃 示 范',223,48,11)
      if(state.focus==='film'&&!state.open)for(let i=0;i<3;i++){
        box(166+i*44,70,22,24,'#9f916c')
        rect(169+i*44,94,2,10,ink)
        rect(185+i*44,94,2,10,ink)
      }
      if(state.focus==='film'&&state.open&&state.frame){
        line([159,109,280,109],ink)
        if(state.frame===1){
          box(195,62,50,27,'#816048');rect(190,90,60,5,ink)
          for(const x of [199,237])rect(x,93,4,16,ink)
          oval(220,76,12,12,'#dda14b',ink)
          oval(226,72,10,10,'#816048')
        }else if(state.frame===4){
          box(199,56,46,52,'#af5432')
          word('票',222,74,13,cream)
          rect(209,84,25,5,ink)
          box(215,87,15,18,cream)
          for(const x of [189,254])oval(x,101,15,6,wood)
        }else{
          cable(164,56,275,56,9)
          for(let x of [174,216,234])paper(x,61,12,15)
          oval(219,106,28,4,ink)
          path([192,105,199,91,238,91,245,105],'#817765',ink)
          if(state.frame===3)cat(250,101)
          else oval(185,102,5,5,'#dda14b',ink)
        }
      }
      if(state.focus==='film' && !state.open && (state.frame||view.last==='装上摇把，连续放映')){
        oval(220,63,11,11,wood)
        box(215,74,14,18,wood)
        const hand=[0,87,101,101,87][state.frame]||87
        line([228,82,238,hand,238,107],'#bb4322',3)
        oval(238,hand,4,3,'#c14128',ink)
        if(state.frame===4)rect(207,101,26,9,ink)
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
      for(let x of [142,376]){
        box(x-6,59,12,65,ink)
        box(x-4,61,8,61,state.power?'#fa6030':'#482b2d')
        if(state.power)glow(x,92,74,'#f1451d78')
      }
      if(!state.power)glow(264,114,188,'#fff8b6aa')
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
  function grain(){
    const data=c.getImageData(0,0,width,height), p=data.data
    for(let i=0;i<p.length;i+=4){
      const d=(rnd()-.5)*15
      const l=p[i]*.3+p[i+1]*.59+p[i+2]*.11
      const a=state.here==='stop'||state.here==='other'?0:.19
      p[i]=p[i]*(1-a)+(l-37)*a+d
      p[i+1]=p[i+1]*(1-a)+(l-22)*a+d
      p[i+2]=p[i+2]*(1-a)+(l+7)*a+d
    }
    c.save(); c.resetTransform(); c.putImageData(data,0,0); c.restore()
  }
  const hero={other:[248,260],stop:[235,260],yard:[281,261],bank:[294,286],lab:[272,281],press:[342,273]}
  // Rects use game coordinates; labels are matched against visible, free choices only.
  const spots={
    mirror:['候车亭的玻璃',367,127,44,71,353,243],
    reverse:['背面的站牌',188,130,44,92,239,248],
    pole:['电线杆',16,129,43,92,81,248],
    seats:['三张椅子',113,143,103,76,222,247],
    shelter:['候车亭',68,112,43,95,120,248],
    sign:['站牌',248,130,49,94,297,253],
    wash:['草里的洗衣机',100,107,100,131,223,268],
    power:['铁闸箱',374,100,60,105,349,257],
    shutter:['铝卷帘门',234,28,130,112,276,211],
    line:['晾衣架',18,32,142,97,87,210],
    rail:['水泥护栏',75,78,67,111,151,240],
    fan:['岸壁排风扇',179,107,99,119,161,272],
    vendor:['旧售票机',351,97,87,149,332,287],
    pool:['护栏边的水洼',58,212,122,70,184,301],
    film:['手摇放映机',87,103,109,137,191,286],
    faces:['乘客照片',329,32,118,136,352,239],
    seat1:['坐在 1 号椅上',112,149,32,68,116,253],
    seat2:['坐在 2 号椅上',147,149,32,68,153,253],
    seat3:['坐在 3 号椅上',182,149,32,68,193,253]
  }
  const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n))
  let player, lastPaint, frameStart, backdropKey
  function placeTargets(){
    const focus=spots[state.focus]
    player=focus ? focus.slice(5) : hero[state.here]
    zoom=focus ? (state.focus==='seats'?1.52:1.66) : 1
    const x=focus?focus[1]+focus[3]/2:240
    const y=focus?focus[2]+focus[4]/2:172
    cx=clamp(state.focus==='film'?191:x,W/(2*zoom),W-W/(2*zoom))
    cy=clamp(state.focus==='film'?130:y+28,H/(2*zoom),H-H/(2*zoom))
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
    const stationView=state.here==='stop'||state.here==='other'
    if(state.here==='stop'){
      const lift=state.power?13+Math.sin(t*6)*3:0
      path([278,189,279+lift,190-lift*.5,279+lift,197-lift*.5,278,196],cream,ink,.7)
    }
    if(state.here==='other')fan(442,190,22,state.power?-t*3:0)
    if(state.here==='other') {
      const angle=-t*.24
      line([209,155,209+9*Math.sin(angle),155-9*Math.cos(angle)],ink,1.4)
    }
    if(state.here==='lab'&&state.blown){
      for(let x=40;x<=84;x+=6)line([x,80,x,125],ink,1)
      paper(43,80,32,41)
    }
    if(state.here==='yard'&&view.weather==='雨夜'&&state.power){
      const y=205+Math.sin(12*t)*2
      line([394,192,390,y,396,y-2,392,211],'#d8faff',2)
      glow(394,203,19,'#5dbaff9b')
    }
    c.save()
    c.translate(...player)
    const size=stationView?.9:1.02
    c.scale(size,size)
    woods.child(c,0,0,t)
    c.restore()
    c=front.getContext('2d')
    c.clearRect(0,0,W,H)
    seed=734
    const outside=stationView||state.here==='yard'||state.here==='bank'
    if(outside){
      if(!stationView){
        bush(11,349,68);bush(475,343,73)
        if(view.weather==='雨夜'){
          rect(0,0,W,H,'#0419289f')
          c.globalCompositeOperation='destination-out'
          glow(player[0],player[1]-30,100,'#000000fa')
          c.globalCompositeOperation='source-over'
          if(state.power){
            const laundry=state.here==='yard', x=laundry?290:390, y=laundry?52:164
            glow(x,y,115,'#ff824963')
            rect(x-(laundry?36:16),y,laundry?72:32,2,'#ffe490')
            glow(x,y,43,'#ffa65361')
          }
        }else if(view.weather==='黄昏'){
          rect(0,0,W,H,'#77291a44');glow(20,10,453,'#ffba4350')
        }
      }
      if(view.weather==='雨夜'){
        for(let i=0;i<300;i++){
          const a=rnd()*555,speed=95+rnd()*71
          const y=(rnd()*H+t*speed)%H,dx=a-y*.23
          line([dx,y,dx-1.7,y+7],'#b4daec38',.64)
        }
      }else{
        for(let i=1;i<=17;i++){
          const x=(i*91+Math.sin(i)*62+t*7)%W,y=(i*137+18*Math.sin(i*9+t*.7))%H
          rect(x,y,1,1,'#ffffcca6')
        }
      }
    }else{
      rect(0,0,W,H,state.power?'#31162c26':'#10193258')
      if(state.here==='lab')glow(212,88,165,'#ffdf863d')
      else if(!state.power)glow(263,122,136,'#fff2a465')
      for(let i=0;i<24;i++)rect((i*179+t*3)%W,60+Math.sin(i*16+t*.37)*55,1,1,'#ffdd983e')
    }
    const vignette=c.createRadialGradient(240,173,85,240,175,294)
    vignette.addColorStop(0,'#2a261500');vignette.addColorStop(1,view.weather==='雨夜'?'#0610189e':'#0a1a19a6')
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
    refreshType(){ backdropKey=null; this.update(state,view) },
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
        const draw={other:station,stop:station,yard,bank,lab:inside,press:inside}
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
