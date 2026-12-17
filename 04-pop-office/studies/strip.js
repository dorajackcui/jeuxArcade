// Loaded only in Pop-Six.html, after game.js has mounted the tray and controls.
(() => {
  const $=id=>document.getElementById(id);
  const looks=JSON.parse($('looks').textContent);
  $('looks').remove();
  const ids=['domes','press-poses','refill-poses','peek-poses'];
  const room=document.querySelector('main');
  const strip=document.createElement('nav');
  strip.id='print-strip';
  strip.setAttribute('aria-label','泡泡材质对比');
  const active=document.createElement('span');
  active.setAttribute('role','status');
  active.className='sr';
  strip.append(active);
  let current=0, intent=0, serial=0;

  // Use short blob URLs in the DOM and CSS. Keep all twelve common
  // (resting and pressed) samples hot, and decode motion poses on demand.
  const first=ids.map($);
  function asBlob(src){
    const b64=src.slice(src.indexOf(',')+1);
    let bytes;
    if(Uint8Array.fromBase64)bytes=Uint8Array.fromBase64(b64);
    else{
      const binary=atob(b64);
      bytes=new Uint8Array(binary.length);
      for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
    }
    return URL.createObjectURL(new Blob([bytes],{type:'image/webp'}));
  }
  const standard=asBlob(first[0].src);
  function imageAt(index,i){
    if(!index)return first[i];
    const look=looks[index];
    if(look.loaded[i])return look.loaded[i];
    const url=asBlob(look.images[i]);
    look.images[i]=null;
    const img=new Image();
    img.id=ids[i];
    img.alt='';
    img.hidden=true;
    img.src=url;
    look.loaded[i]=img;
    return img;
  }
  for(const look of looks)look.loaded=[];
  const pending=looks.map((_,i)=>i).slice(1);
  function warm(){
    if(!pending.length)return;
    const next=pending.shift();
    for (const i of [0,1])imageAt(next,i).decode().catch(()=>{});
    if(pending.length)setTimeout(warm,290);
  }
  setTimeout(warm,270);
  const buttons=looks.map(({letter,title,thumb},index)=>{
    const b=document.createElement('button');
    b.setAttribute('aria-label',letter+' '+title);
    b.title=letter+' · '+title;
    b.dataset.look=letter;
    b.setAttribute('aria-keyshortcuts',letter+' '+(index+1));
    const dot=document.createElement('i');
    dot.style.backgroundImage='url("'+thumb+'")';
    const code=document.createElement('b');
    code.textContent=letter;
    b.append(dot,code);
    b.addEventListener('click',()=>choose(index));
    strip.append(b);
    return b;
  });
  function mark(){
    const {letter,title}=looks[current];
    strip.dataset.current=letter;
    for (const [i,b] of buttons.entries())b.setAttribute('aria-pressed',String(current===i));
    active.textContent=letter+' '+title;
    strip.removeAttribute('aria-busy');
  }
  async function choose(index){
    const token=++serial;
    intent=index;
    if(current===index){mark();return}
    strip.setAttribute('aria-busy','true');
    const look=looks[index];
    try{
      const row=ids.map((_,i)=>imageAt(index,i));
      const film=room.dataset.film;
      const activeMotion=film==='overtime'?2:film==='peek'?3:-1;
      // Only the moving sheets need a full inflation atlas to switch.
      await Promise.all(row.filter((_,i)=>i<2||i===activeMotion).map(node=>node.decode()));
      if(token!==serial)return;
      for(const [i,image] of row.entries())$(ids[i]).replaceWith(image);
      $('look-ink').textContent=look.css;
      for(const modal of [$('album'),$('book')])modal.style.setProperty('--domes','url("'+(index?row[0].src:standard)+'")');
      current=index;
      document.dispatchEvent(new Event('study-paint'));
      mark();
    }catch(error){
      if(token!==serial)return;
      console.error(error);
      intent=current;
      mark();
      active.textContent='载入失败，请再试一次';
    }
  }
  function sync(){
    const materialsByFilm={classic:'aqua',gold:'amber'};
    const type=room.dataset.film;
    const row=domeNames.indexOf(materialsByFilm[type]||type)+(room.classList.contains('night')?domeCount:0);
    strip.style.setProperty('--tint',100*row/(domeCount*2-1)+'%');
  }
  new MutationObserver(sync).observe(room,{attributes:true,attributeFilter:['class','data-film']});
  room.append(strip);
  room.classList.add('proof');
  mark();sync();
  document.addEventListener('keydown',e=>{
    if(e.metaKey||e.ctrlKey||e.altKey||e.isComposing||$('album').open)return;
    const key=e.key.toUpperCase();
    let n=/^[A-F]$/.test(key)?key.charCodeAt(0)-65:/^[1-6]$/.test(key)?Number(key)-1:-1;
    if(key==='['||key===']')n=(intent+(key==='['?-1:1)+6)%6;
    if(n<0)return;
    e.preventDefault();
    choose(n);
    if(strip.contains(document.activeElement))buttons[n].focus({preventScroll:true});
  });
  const start=new URLSearchParams(location.search).get('look')?.toUpperCase();
  if(start&&/^[A-F]$/.test(start))choose(start.charCodeAt(0)-65);
})();
