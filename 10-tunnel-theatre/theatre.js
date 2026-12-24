// Shared transport behaviour. Fading the controls never changes camera framing.
export function cinema(){
  let active=false,idle=0;
  const body=document.body;
  function reveal(){
    clearTimeout(idle);
    body.classList.remove('quiet');
    if(active)idle=setTimeout(()=>body.classList.add('quiet'),1450);
  }
  const wake=e=>{
    if(!active)return;
    if(e.type==='pointermove'&&e.pointerType==='touch')return;
    reveal();
  };
  for(const event of ['pointermove','pointerdown','keydown','focusin'])
    document.addEventListener(event,wake,{passive:true,capture:true});
  return function show(playing){
    active=playing;
    body.classList.toggle('screening',active);
    reveal();
  };
}
