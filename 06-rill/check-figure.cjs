// CHROMIUM_PATH=/usr/bin/chromium node check-figure.cjs [output-directory]
const {chromium}=require(process.env.PLAYWRIGHT_DIR || 'playwright');
const fs=require('node:fs');
const {resolve}=require('node:path');
const assert=require('node:assert/strict');
const read=file=>fs.readFileSync(resolve(__dirname,file));
const out=process.argv[2];
const html=read('figure.html').toString()
  .replace("url('Rill-Regular.ttf')","url('data:font/ttf;base64,"+read('Rill-Regular.ttf').toString('base64')+"')")
  .replace(/<script src="([\w.-]+)"><\/script>/g,(_,name)=>'<script>\n'+read(name)+'\n</script>');

async function main() {
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try {
    const page=await browser.newPage({offline:true,viewport:{width:1220,height:820}});
    const errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    await page.setContent(html);
    const current=()=>page.locator('#canvas').innerHTML();
    const first=await current();
    assert(first.includes('<svg'));
    const n=36;
    const scores=await page.evaluate(()=>RillScores);
    for (const [index,score] of scores.entries()) {
      const match=await page.evaluate(({score,n})=>{
        const renamed=structuredClone(score);
        renamed.title='?';
        renamed.idea='';
        renamed.parts.forEach((part,i)=>part.name=String(i));
        const original=RillFigure.compile(score), anonyme=RillFigure.compile(renamed);
        const frames=new Set();
        for (let i=0;i<n;i++) {
          const p=RillFigure.cycle(score.pose,i/n);
          const svg=original.draw(p);
          if (svg!==anonyme.draw(p) || /NaN|undefined|Infinity/.test(svg)) return false;
          const nodes=original.layout(p);
          if (Math.hypot(...nodes[0].hinge)>1e-6) return false;
          for (const node of nodes) {
            // Independently reconstruct the pin in local coordinates.
            const pin=node.p.pin??'C';
            const [x,y]=typeof pin!=='string'?pin:[pin.includes('E')?.5:pin.includes('W')?-.5:0,pin.includes('S')?.5:pin.includes('N')?-.5:0];
            const pos=node.map([x*node.size[0],y*node.size[1]]);
            if (Math.hypot(pos[0]-node.hinge[0],pos[1]-node.hinge[1])>1e-6) return false;
          }
          frames.add(svg);
        }
        return frames.size===n;
      },{score,n});
      assert(match,'metadata invariance, connectivity and unique frames');
      await page.locator('#samples button').nth(index).click();
      if (index) assert.notEqual(first,await current());
      for (const mode of ['solid','parts','ink']) {
        await page.click('[data-mode='+mode+']');
        assert.doesNotMatch(await current(),/NaN|undefined|Infinity/);
      }
      await page.click('#play');
      await page.waitForFunction(()=>Math.abs(pose.flow)>0.08);
      await page.click('#play');
      const snap=await current();
      await page.click('#reset');
      const rest=await current();
      assert.notEqual(snap,rest);
      await page.locator('#lift').press('End');
      assert.notEqual(rest,await current());
      await page.click('#reset');
      assert.equal(rest,await current());
      for (const button of ['#save','#json']) {
        const wait=page.waitForEvent('download');
        await page.click(button);
        const path=await (await wait).path();
        const data=fs.readFileSync(path,'utf8');
        if (button==='#save') assert.equal(data,await page.evaluate(()=>actor.draw(pose)));
        else assert.deepEqual(JSON.parse(data),score);
      }
    }
    await page.click('#samples button:first-child');
    await page.click('summary');
    await page.fill('#data','{"parts":[]}');
    await page.click('#apply');
    assert.equal(first,await current());
    assert.match(await page.textContent('#readout'),/需要/);
    const probe={title:'<test>',paper:'#cccccc',pose:{lift:.5,reach:.2,beat:0},
      parts:[{name:'?',shape:'oval',size:[102,88],parent:-1}]};
    await page.setInputFiles('#upload',{name:'score.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(probe))});
    await page.waitForFunction(()=>document.getElementById('title').textContent==='<test>');
    assert.notEqual(first,await current());
    await page.fill('#subject','试验题');
    await page.click('#brief');
    await page.waitForFunction(()=>document.getElementById('readout').textContent.includes('复制'));
    for (const width of [320,390,750,1024]) {
      await page.setViewportSize({width,height:840});
      assert(await page.evaluate(()=>document.body.scrollWidth<=innerWidth),'overflow at '+width);
    }
    assert.deepEqual(errors,[]);
    console.log('OK · '+scores.length+' unnamed rigs × '+n+' frames, controls, exports, third-party JSON and four viewport widths');
    if (out) {
      const sharp=require('sharp');
      fs.mkdirSync(out,{recursive:true});
      const write=(file,data)=>fs.writeFileSync(resolve(out,file),data);
      write('Rill-Figures.html',html);
      const tiles=[];
      const cell=520;
      for (const [i,score] of scores.entries()) {
        const name=['spider','dance','doze'][i] || 'score-'+i;
        const {svg,views,frames}=await page.evaluate(({score,n})=>{
          const a=RillFigure.compile(score);
          return {svg:a.draw(),views:['parts','solid','ink'].map(m=>a.draw(score.pose,m)),frames:Array.from({length:n},(_,i)=>a.draw(RillFigure.cycle(score.pose,i/n)))};
        },{score,n});
        for (const [j,view] of views.entries()) {
          const input=await sharp(Buffer.from(view)).resize(cell).png().toBuffer();
          tiles.push({input,top:i*cell,left:j*cell});
        }
        write(name+'.json',JSON.stringify(score,null,2));
        write(name+'.svg',svg);
        write(name+'.png',await sharp(Buffer.from(svg)).png().toBuffer());
        if (frames.length) {
          const size=640;
          const raw=[];
          for (const f of frames) raw.push(await sharp(Buffer.from(f)).resize(size).removeAlpha().raw().toBuffer());
          const data=await sharp(Buffer.concat(raw),{raw:{width:size,height:size*n,channels:3,pageHeight:size}})
            .gif({loop:0,delay:40,colours:64,dither:0,effort:5}).toBuffer();
          const meta=await sharp(data,{animated:true}).metadata();
          assert.equal(meta.pages,n);
          write(name+'.gif',data);
        }
      }
      write('figures.png',await sharp({create:{width:3*cell,height:scores.length*cell,channels:3,background:'#ffffff'}})
        .composite(tiles).png().toBuffer());
    }
  } finally {await browser.close();}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
