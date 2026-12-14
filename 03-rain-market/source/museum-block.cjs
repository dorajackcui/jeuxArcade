const { chromium }=require(process.env.PLAYWRIGHT_DIR || 'playwright');
const fs=require('node:fs'),path=require('node:path');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true});
  try{
    const p=await browser.newPage();
    await p.addScriptTag({path:path.join(__dirname,'../gallery.js')});
    const outputs=await p.evaluate(()=>{
      const {W,H,project,drawOrder,origin}=Gallery;
      for(const a of drawOrder){
        if(a.hanging)continue;
        const gap=Gallery.clearance(a);
        if(gap<Gallery.reserve.gap)throw Error(a.id+' too close to suspended skeleton ('+gap.toFixed(1)+'px)');
      }
      const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
      const c=canvas.getContext('2d'),k=1/Math.sqrt(3);
      function poly(f,...v){
        c.beginPath();c.moveTo(...v[0]);v.slice(1).forEach(pt=>c.lineTo(...pt));if(f){c.closePath();c.fillStyle=f;c.fill()}c.stroke();
      }
      function oval(x,y,w,h,f='#fff'){
        c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fillStyle=f;c.fill();c.stroke();
      }
      function box(x,y,w,d,h,f=['#bbb','#999','#eee']){
        const p=(l,r,z)=>[x-l+r,y-k*(l+r)-z];
        poly(f[0],p(0,0,0),p(w,0,0),p(w,0,h),p(0,0,h));
        poly(f[1],p(0,0,0),p(0,d,0),p(0,d,h),p(0,0,h));
        poly(f[2],p(0,0,h),p(w,0,h),p(w,d,h),p(0,d,h));
      }
      c.fillStyle='#eee';c.fillRect(0,0,W,H);c.strokeStyle='#bababa';
      for(let i=-1;i<32;i++)poly(null,project(i*.56,0),project(i*.56,23));
      for(let i=-1;i<32;i++)poly(null,project(0,i*.56),project(23,i*.56));
      c.strokeStyle='#111';c.lineWidth=2;
      for(const s of [-1,1]){
        c.save();c.translate(...origin);c.scale(s,1);c.transform(1,k,0,1,0,0);
        c.fillStyle='#383838';c.fillRect(0,-900,820,900);
        for(let n=0;n<9;n++){
          const x=n*96;
          for(let j=0;j<7;j++){
            c.fillStyle='#828282';c.fillRect(x+5,-69*(j+1),88,62);
            for(let a=0;a<3;a++)oval(x+22+a*25,-69*(j+1)+34,11,15,'#ddd');
          }
          c.fillStyle='#bbb';c.fillRect(x,-578,4,578);
        }
        for(const d of [0,-142,-327]){
          c.fillStyle='#aaa';c.fillRect(0,d-11,850,10);c.strokeRect(0,d-11,850,10)
        }
        for(let i=0;i<60;i++)c.strokeRect(i*15,-383,14,48);
        for(let col=0;col<4;col++){
          const x=40+col*216;
          c.fillStyle='#efefef';c.fillRect(x,-574,18,574);c.strokeRect(x,-574,18,574);
          c.fillRect(x-6,-42,30,42);c.strokeRect(x-6,-42,30,42);
        }
        // Entrance, stair gallery and windows are architecture, never gameplay.
        const arc=(x,y,w,h,color)=>{
          c.beginPath();c.moveTo(x,y);c.lineTo(x,y-h);c.arc(x+w/2,y-h,w/2,Math.PI,2*Math.PI);c.lineTo(x+w,y);c.closePath();c.fillStyle=color;c.fill();c.stroke()
        };
        if(s===1)arc(507,-6,159,165,'#101010');
        for(let x=103;x<738;x+=219){
          arc(x,-345,114,143,'#fafafa');
          for(let i=0;i<4;i++)poly(null,[x+12+26*i,-346],[x+12+26*i,-490]);
          for(let i=0;i<5;i++)poly(null,[x,-363-30*i],[x+114,-363-30*i])
        }
        if(s===-1){
          poly('#ddd',[785,0],[785,-336],[517,-336],[715,0]);
          for(let j=0;j<26;j++)poly(null,[715-7.57*j,-j*13],[785,-j*13])
        }
        c.restore()
      }
      // Suspended skeleton, held clear of the playing area.
      c.lineWidth=2;c.strokeStyle='#111';
      for(let x of [463,723,985,1132])poly(null,[x,0],[x,96]);
      c.save();c.translate(...Gallery.architecture.suspension);c.rotate(-.105);
      poly('#ddd',[-386,-18],[-254,-65],[-169,-28],[-200,51],[-343,37],[-409,18]);
      oval(-265,-17,29,24,'#333');
      for(let i=0;i<28;i++)oval(-181+20*i,-21+32*Math.sin(i/9),11,12);
      for(let i=0;i<16;i++)oval(-181+i*18,19+25*Math.sin(i/8),13,55-i*1.8,'#eee');
      poly('#ddd',[352,-5],[434,-53],[413,0],[445,57]);c.restore();
      box(-36,1108,220,230,93);box(1623,1114,233,230,99);
      const encode=()=>canvas.toDataURL().split(',')[1],room=encode();
      c.lineWidth=1.45;c.font='bold 15px Georgia, serif';c.textAlign='center';
      for(const a of drawOrder){
        if(a.hanging)continue;
        const {id,cell,x,y,h,w,tall,r}=a;
        const n=String(a.index+1).padStart(2,'0');
        c.strokeStyle='#202020';
        if(cell!=null){
          if(a.base==='drawer')box(x,y+r*k,r,r,h);
          else{for(let i=0;i<2;i++)oval(x,y-h*i,r,r*k,i?'#fff':'#666')}
          oval(x,y-h-tall*.50,w/2,tall/2,'#aaa');
          c.fillStyle='#101010';c.fillText(n,x,y-h-tall*.45);
        }else{
          if(id==='catalog'){
            const {half:R,dir,depth}=a;
            box(x+dir*R,y+R*k,dir>0?2*R:depth,dir>0?depth:2*R,h);
          }
          else oval(x,y-h/2,w*.42,h*.5,'#eee');
          c.fillStyle='#111';c.fillText(n,x,y-h*.43)
        }
      }
      for(const a of drawOrder)if(a.hanging){
        const {x,y,w,h}=a;
        c.setLineDash([7,4]);c.beginPath();c.ellipse(x,y,w*.5,h*.5,0,0,Math.PI*2);c.stroke();c.setLineDash([]);
        oval(x,y,15,15);c.fillStyle='#111';c.fillText(String(a.index+1),x,y+5);
      }
      return {room,block:encode()};
    });
    for(const [part,data] of Object.entries(outputs))fs.writeFileSync(path.join(__dirname,'museum-'+part+'.png'),Buffer.from(data,'base64'));
    fs.copyFileSync(path.join(__dirname,'museum-block.png'),path.join(__dirname,'../art/museum-block.png'));
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
