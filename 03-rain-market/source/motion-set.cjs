const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const {inflateSync}=require('node:zlib');
const {plates,names}=require('./motion-shots.cjs');
const root=path.join(__dirname,'..'),out=path.join(root,'motion-set');
const original=path.join(root,'motion.gif'),frame=420*336;
const args=process.argv.slice(2);
const chosen=plates.filter(p=>!args.length||args.includes(p.no));
for(const dir of ['四格','单格'])fs.mkdirSync(path.join(out,dir),{recursive:true});
function run(binary,argv,input){
  const r=spawnSync(binary,argv,{input,maxBuffer:160*1024*1024});
  if(r.error)throw r.error;
  if(r.status!==0)throw Error(binary+' '+r.status+' '+r.stderr.toString());
  return r.stdout;
}
const media=(argv,input)=>run('ffmpeg',['-nostdin','-loglevel','error','-y',...argv],input);
function orig(){
  const plate=plates[0];
  fs.copyFileSync(original,path.join(out,plate.file));
  plate.shots.forEach((shot,i)=>{
    const file=path.join(out,shot.file);
    const rect='crop=420:336:'+(9+428*(i%2))+':'+(9+344*Math.floor(i/2));
    media(['-i',original,'-filter_complex','[0:v]'+rect+',split[a][b];[a]palettegen=max_colors=64:stats_mode=full[p];[b][p]paletteuse=dither=none:diff_mode=rectangle','-loop','0',file]);
    const before=media(['-i',original,'-vf',rect+',format=rgb24','-f','md5','-']);
    const after=media(['-i',file,'-vf','format=rgb24','-f','md5','-']);
    assert.deepEqual(after,before,shot.file+' must preserve the original pixels');
    console.log('Original crop verified',shot.file,after.toString().trim());
  });
}
if(chosen.includes(plates[0]))orig();

// Serve only local source and art to the capture page. Leave the player's
// saves and inputs alone. The game supplies the same timeline and renderer.
async function room(browser,level){
  const p=await browser.newPage();
  const files=new Set(['ink.js','motion.js','survey.js','passage-survey.js','gallery.js','market.js','passage.js','museum.js','art/market.png','art/passage.png','art/museum.png','art/exhibits.png','art/exhibit-shapes.js']);
  const art=['','market','passage','museum'][level];
  await p.route('**/*',route=>{
    const key=new URL(route.request().url()).pathname.slice(1);
    if(!key)return route.fulfill({contentType:'text/html; charset=UTF-8',body:
      '<!doctype html><meta charset="utf-8"><body><img id="map" src="art/'+art+'.png"><canvas id="ink" width="3172" height="1984"></canvas></body>'});
    if(!files.has(key))return route.abort();
    return route.fulfill({path:path.join(root,key)});
  });
  await p.goto('http://motion.test/?level='+level);
  await p.evaluate(()=>{
    document.querySelector('#ink').getContext('2d',{willReadFrequently:true});
  });
  for(const f of ['survey','passage-survey','ink','motion','gallery']){
    await p.addScriptTag({url:f+'.js'});
  }
  // Keep adjacent automatic hints from firing during another item's closeup.
  // Ambient movement (eyes, tails, clocks and the like) keeps running.
  await p.evaluate(()=>{
    const timeline=Motion.timeline;
    Motion.timeline=places=>timeline(places,{});
  });
  await p.addScriptTag({url:art+'.js'});
  const places=await p.evaluate(async()=>{
    await Promise.all([document.getElementById('map').decode(),Market.ready]);
    return Market.places;
  });
  const requested=plates.flatMap(q=>q.shots).filter(q=>q.level===level&&q.id!=='windows').map(q=>q.id).sort();
  assert.deepEqual(requested,places.map(a=>a.id).sort(),names[level]+' missed an interaction');
  return p;
}
// Keep 350 ms of stillness at the beginning and a short rest at the end
// of the single. The strip uses these same frames with staggered starts.
async function capture(p,shot){
  const result=await p.evaluate(async({id,level,crop})=>{
    const [x,y,w,h]=crop, W=420,H=336;
    const ink=document.getElementById('ink');
    const index=Market.places.findIndex(a=>a.id===id);
    const end=id==='windows'||id==='film'||id==='catalog';
    const duration=Market.places[index]?.ms||1500;
    const target=index>=0&&index<5;
    const returns=target&&(level===1&&index<2||id==='booth'||id==='aviary');
    const collected=duration+670;
    const length=end?(id==='catalog'?4120:3650):id==='bell'?3330:target?collected+Math.max(1080,returns?duration:0):duration;
    const pre=350,frames=Math.ceil((length+pre+450)/50);
    const make=()=>Object.assign(document.createElement('canvas'),{width:W,height:H});
    const paper=make(),base=paper.getContext('2d',{willReadFrequently:true});
    const panel=make(),c=panel.getContext('2d',{willReadFrequently:true});
    if(w>215){base.imageSmoothingQuality=c.imageSmoothingQuality="high"}
    // Pre-average the dot screen in pairs for the wider shots. Otherwise
    // tiny differences from a 2:1 scale cause bands across the floor.
    const half=document.createElement('canvas');
    half.width=Math.ceil(w)+1;half.height=Math.ceil(h)+1;
    const buffer=half.getContext('2d',{willReadFrequently:true});
    function draw(ctx,el){
      if(w<320)return ctx.drawImage(el,2*x,2*y,2*w,2*h,0,0,W,H);
      buffer.clearRect(0,0,half.width,half.height);
      buffer.drawImage(el,2*Math.floor(x),2*Math.floor(y),2*half.width,2*half.height,0,0,half.width,half.height);
      ctx.drawImage(half,x-Math.floor(x),y-Math.floor(y),w,h,0,0,W,H);
    }
    draw(base,document.getElementById('map'));
    const tables=document.getElementById('fittings');
    if(tables)draw(base,tables);
    const state={found:new Set(),trips:new Map(),open:[0,0,0,0,0],fx:new Map(),still:false};
    const clip=n=>Math.max(0,Math.min(1,n));
    const list=new Uint8Array(frames*W*H);
    const secs={film:1000,windows:1050,catalog:1020};
    for(let j=0;j<frames;j++){
      const t=j*50-pre;
      // The action advances at its original speed. Keep the surrounding
      // room on a small cyclic phase so the loop has a clean join.
      const u=clip(t/length);
      const now=4540+(level===3?345*Math.sin(u*2*Math.PI):0);
      state.fx.clear();state.trips.clear();state.found.clear();state.lastDrop=null;
      if(end){
        // Enter the final frame one passenger at a time. The whole path
        // comes from the game's own ride/flight function.
        for(let i=0;i<5;i++){
          const elapsed=t-i*350;
          if(elapsed>=0){
            state.found.add(i);
            if(elapsed<secs[id])state.trips.set(i,now-elapsed);
          }
        }
        if(id!=='windows'&&t>=2190&&t<2190+duration)state.fx.set(index,now-t+2190);
      }else if(target){
        state.open[index]=clip(t/duration);
        if(t>=collected){
          state.found.add(index);
          if(t-collected<[0,1050,1000,1020][level])state.trips.set(index,now-(t-collected));
          if(returns)state.open[index]=1-clip((t-collected)/duration);
        }
      }else{
        if(t>0&&t<duration)state.fx.set(index,now-t);
        if(id==='bell'&&t>=1760&&t<3170)state.lastDrop=now-t+1760;
      }
      Market.frame(state,now);
      c.drawImage(paper,0,0);draw(c,ink);
      const rgba=c.getImageData(0,0,W,H).data;
      for(let u=0,k=j*W*H;u<rgba.length;u+=4)list[k++]=rgba[u+1];
    }
    // Delta coding only for transport across the Playwright pipe.
    for(let k=list.length-1;k>=W*H;k--)list[k]^=list[k-W*H];
    const stream=new Blob([list]).stream().pipeThrough(new CompressionStream('deflate'));
    const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
    let str='';for(let i=0;i<bytes.length;i+=8192)str+=String.fromCharCode(...bytes.subarray(i,i+8192));
    return {frames,compressed:btoa(str)};
  },shot);
  const pixels=inflateSync(Buffer.from(result.compressed,'base64'));
  assert.equal(pixels.length,result.frames*frame);
  for(let i=frame;i<pixels.length;i++)pixels[i]^=pixels[i-frame];
  return {pixels,count:result.frames};
}


// Match the ink ramp of the supplied GIF exactly, including true paper
// white and black. Use one shared palette to avoid colour drift on repeats.
const gif=fs.readFileSync(original),palette=Buffer.alloc(1024),lookup=Buffer.alloc(256);
for(let i=0;i<255;i++){
  const v=gif[13+i*3];
  palette.writeUInt32LE(0xff000000+v*65793,4*i);
}
for(let v=0;v<256;v++){
  let d=256;
  for(let j=0;j<255;j++){
    const diff=Math.abs(v-palette[j*4]);
    if(diff<d){lookup[v]=j;d=diff}
  }
}
function emit(file,width,height,frames,paint){
  const n=width*height,raw=Buffer.allocUnsafe(frames*(n+1024));
  for(let t=0;t<frames;t++){
    const pos=t*(n+1024);
    paint(raw.subarray(pos,pos+n),t);palette.copy(raw,pos+n);
  }
  // Avoid a large synchronous stdin pipe stalling under back pressure.
  // Replace a finished GIF only after the whole stream encodes.
  const tmp=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'rain-frames-'));
  const src=path.join(tmp,'frames.pal'),dest=path.join(tmp,'finished.gif');
  try{
    fs.writeFileSync(src,raw);
    media(['-f','rawvideo','-pix_fmt','pal8','-s',width+'x'+height,'-framerate','20','-i',src,'-loop','0',dest]);
    fs.copyFileSync(dest,path.join(out,file));
  }finally{
    for(const f of [src,dest])if(fs.existsSync(f))fs.unlinkSync(f);
    fs.rmdirSync(tmp);
  }
}
function strip(plate,rolls){
  const N=134;
  const starts=rolls.map((r,j)=>Math.min(N-r.count,[0,26,53,80][j]));
  for(let i=2;i>0;i--)starts[i]=Math.min(starts[i],starts[i+1]-13);
  const blank=Buffer.alloc(866*698,lookup[255]);
  const corners=rolls.map((_,j)=>9+428*(j%2)+866*(9+344*Math.floor(j/2)));
  for(const pos of corners){
    for(let row=-2;row<338;row++)blank.fill(0,pos-2+row*866,pos+422+row*866);
  }
  emit(plate.file,866,698,N,(dst,t)=>{
    blank.copy(dst);
    rolls.forEach(({pixels,count},j)=>{
      const k=Math.max(0,Math.min(count-1,t-starts[j]))*frame;
      for(let row=0;row<336;row++){
        const s=k+row*420;
        pixels.copy(dst,corners[j]+row*866,s,s+420);
      }
    });
  });
}
async function main(){
  if(!chosen.some(p=>p.no!=='01'))return;
  const {chromium}=require(process.env.PLAYWRIGHT_DIR||'playwright');
  const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined});
  const rooms={};
  try{
    for(const plate of chosen){
      if(plate.no==='01')continue;
      const rolls=[];
      for(const shot of plate.shots){
        rooms[shot.level]??=await room(browser,shot.level);
        const r=await capture(rooms[shot.level],shot);
        const pixels=r.pixels;
        let max=0,at=0;
        for(let k=0;k<r.count;k++){
          let diff=0;
          for(let i=0;i<frame;i++){
            const j=k*frame+i;
            pixels[j]=lookup[pixels[j]];
            if(Math.abs(pixels[j]-pixels[i])>8)diff++;
          }
          if(diff>max){max=diff;at=k}
        }
        assert.ok(max>45,shot.file+' has no visible motion');
        emit(shot.file,420,336,r.count,(a,t)=>pixels.copy(a,0,frame*t,frame*(t+1)));
        if(process.env.CONTACT_DIR){
          const src=pixels.subarray(at*frame,(at+1)*frame);
          const gray=Buffer.from(src);for(let j=0;j<frame;j++)gray[j]=palette[4*gray[j]];
          fs.writeFileSync(path.join(process.env.CONTACT_DIR,shot.key+'.gray'),gray);
        }
        rolls.push(r);
        console.log(shot.key,shot.id,r.count,max,at);
      }
      strip(plate,rolls);
    }
  }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
