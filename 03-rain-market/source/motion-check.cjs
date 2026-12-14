const { chromium }=require(process.env.PLAYWRIGHT_DIR || 'playwright');
const assert=require('node:assert/strict');
const url=process.argv[2]||"http://127.0.0.1:4397/";
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true});
  try{
    const p=await browser.newPage();
    const errors=[];
    p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
    p.on('requestfailed',r=>console.error(r.url(),r.failure().errorText));
    for(const level of [1,2]){
      const link=new URL(url);link.searchParams.set('level',level);
      const response=await p.goto(link.href);
      assert.equal(response.status(),200,link.href);
      await p.waitForFunction(()=>document.querySelector('#loading')?.hidden,null,{timeout:8000});
      const result=await p.evaluate(level=>{
        const src=document.querySelector('#map'),ink=document.querySelector('#ink');
        const paper=document.createElement('canvas'),ctx=paper.getContext('2d',{willReadFrequently:true});
        const setup=()=>({open:[0,0,0,0,0],found:new Set(),fx:new Map(),trips:new Map(),still:false});
        const index=id=>Market.places.findIndex(p=>p.id===id);
        // Work at the plate's native resolution. All comparisons use final
        // composites, so a second outline left in the map is visible too.
        function shot([x,y,w,h],seconds,id,t,still=false){
          const s=setup(),i=index(id),ms=seconds*1000;
          s.still=still;
          if(i>=0){
            if(i<5)s.open[i]=t;
            else s.fx.set(i,ms-Market.places[i].ms*t);
          }
          Market.frame(s,ms);
          paper.width=w*2;paper.height=h*2;
          for(const source of [src,ink])ctx.drawImage(source,x*2,y*2,w*2,h*2,0,0,w*2,h*2);
          return ctx.getImageData(0,0,w*2,h*2).data;
        }
        function diff(a,b,rect,region=rect){
          const [left,top,width]=rect,[x,y,w,h]=region;
          let n=0;
          for(let v=0;v<h*2;v++)for(let u=0;u<w*2;u++){
            const i=4*((v+2*(y-top))*width*2+u+2*(x-left));
            if(Math.abs(a[i]-b[i])>46)n++;
          }
          return n;
        }
        const reports={};
        const check=(test,reason)=>{if(!test)throw Error(reason+' '+JSON.stringify(reports))};
        const ranges=level===1?
          [['pages',[1346,434,145,125],.16,[1381,496,48,38]],
           ['reader',[292,390,86,89],.59,[310,411,43,47]],
           ['duck',[880,369,95,98],.58,[895,384,46,53]]]:
          [['siesta',[619,51,125,91],.39,[651,94,67,32]],
           ['cap',[821,527,118,149],.46,[839,537,85,90]],
           ['clock',[952,462,120,138],.33,[980,487,60,72]]];
        for(const [id,box,t,owned] of ranges){
          const base=shot(box,0),pose=shot(box,0,id,t),end=shot(box,0,id,id==='pages'?0:1);
          if(id==='pages'){
            const held=shot(box,0,id,1);
            check(diff(held,base,box)>500&&!diff(held,base,box,owned),'bird should be clear of the book');
          }
          const total=diff(pose,base,box),outside=total-diff(pose,base,box,owned);
          reports[id]={total,outside,rest:diff(end,base,box)};
          check(total>20&&outside===0,id+' changed pixels outside its joint');
          check(!reports[id].rest,id+' left ink after returning');
          if(id==='siesta'){
            // White at the old lid, on the side opposite the moving pupil.
            for(const patch of [[662,109,6,5],[700,108,4,5]]){
              const before=shot(patch,0),awake=shot(patch,0,id,t);
              const dark=img=>img.reduce((n,x,i)=>n+(i%4===0&&x<120),0);
              const oldInk=dark(before),newInk=dark(awake);
              (reports.lids??=[]).push({oldInk,newInk});
              check(oldInk>6&&newInk<=oldInk*.25,'printed eyelid still visible');
            }
          }
          if(id==='pages'||id==='siesta'){
            const at=level===1?9.55:1.32;
            check(!diff(pose,shot(box,at,id,t),box),'idle pose leaked through '+id);
          }
        }
        const idle=level===1?[['fish',[509,47,34,36],3.12],['pages',[1380,493,50,42],9.53]]:
          [['siesta',[650,92,70,34],1.49],['bunny',[596,280,54,49],4.32],
           ['clock',[970,475,78,92],8],['fan',[1075,158,53,68],3],['film',[569,131,458,211],1.8],
           ['claw',[1166,704,55,65],5.19],['booth',[95,740,83,86],5.8],['reel',[763,351,38,49],7.42]];
        for(const [id,box,at] of idle){
          const a=shot(box,0),b=shot(box,at);
          const changed=diff(a,b,box);
          check(changed>12,'missing idle '+id);
          check(!diff(shot(box,0,null,0,true),shot(box,at,null,0,true),box),'moving in reduced motion '+id);
          (reports.ambient??={})[id]=changed;
        }
        // Exercise an interruption on the same persistent track, including the
        // part of an idle interval remaining after a short click finishes.
        const schedule=Motion.timeline([{id:'joint',ms:400}],{joint:[1,2,4]});
        const s=setup();s.open=[];
        check(schedule(s,1500)[0].idle,'idle did not start');
        s.fx.set(0,1500);
        const a=schedule(s,1520)[0];
        check(a.active&&!a.idle&&a.lead===.25,'pose handoff');
        check(!schedule(s,2100)[0].idle&&!s.fx.size,'idle restarted mid-cycle');
        check(schedule(s,5600)[0].idle,'idle did not return');
        return reports;
      },level);
      console.log('Level',level,JSON.stringify(result));
    }
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
