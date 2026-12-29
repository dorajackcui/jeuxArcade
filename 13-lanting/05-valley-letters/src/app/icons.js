// One pen width for the route signs, the stamps and all the controls.
const paths={
  pencil:'m4 16 12-12q1.6-1.6 3.7.4T20 8L8 20l-5 1zM14.5 5.5l4 4M4 16l4 4m4 1h9',
  play:'M7 4.5v15L19 12z',
  next:'M5 5v14l11-7zM19 5v14',
  prev:'M19 5v14L8 12zM5 5v14',
  pause:'M7 5h2v14H7zM15 5h2v14h-2z',
  right:'m9 5 7 7-7 7',left:'m15 5-7 7 7 7',up:'m5 15 7-7 7 7',down:'m5 9 7 7 7-7',
  enter:'M4 12h16m-6-6 6 6-6 6',close:'M5 5l14 14M19 5 5 19',
  sound:'M3 9h4l5-4v14l-5-4H3zM15.5 8.6a5 5 0 0 1 0 6.8m2.8-9.6a9 9 0 0 1 0 12.4',
  mute:'M2.5 9h4l5-4v14l-5-4h-4zM16 9.5l5 5m0-5-5 5',
  camera:'M4 7h3l2-3h6l2 3h3q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2M16.2 13a4.2 4.2 0 1 1-8.4 0 4.2 4.2 0 0 1 8.4 0M18.8 9.7h.1',
  menu:'M4 6.5h16M4 12h16M4 17.5h12',
  adjust:'M3 6h4m5 0h9M3 12h10m5 0h3M3 18h5m5 0h8M11 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M12 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  weather:'M17.1 12a5.1 5.1 0 1 1-10.2 0 5.1 5.1 0 0 1 10.2 0M12 2v2.3m0 15.4V22M2 12h2.3m15.4 0H22M5 5l1.65 1.65m10.7 10.7L19 19M5 19l1.65-1.65m10.7-10.7L19 5',
  moon:'M19.75 15.9a8.85 8.85 0 1 1-11-12.1A9.34 9.34 0 0 0 19.75 15.9ZM17 2.5v6m-3-3h6',
  fog:'M2 13h13m2.5 0H22M5 17h16M3 21h7m3 0h4M6 9a6 6 0 0 1 11-1 3.6 3.6 0 0 1 4 1',
  rain:'M13 5A5 5 0 0 0 4 9a3.5 3.5 0 0 0 1 7h.2M18 16a4 4 0 0 0 .6-8 6 6 0 0 0-6-3.5M9 14l-2 6m5-4-2 6m6-8-2 6',
  bright:'M7 9a4.4 4.4 0 1 1 7.6 2M9 2V1M4 4 3 3m0 5H1m14-4 1-1M6 20a3.5 3.5 0 1 1 .6-7A6 6 0 0 1 18 14a3 3 0 0 1 0 6z',
  flurry:'M12 2v20M4 7l16 10M4 17 20 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-.8L7 5M4 14l4 .8L7 19m13-9-4-.8L17 5m3 9-4 .8 1 4.2',
  mountains:'M1 19 10 4l9 15H1M13 9l3-4 7 14h-4M6 11l2 1 2-2 2 2 2-1M6 22h12',
  route:'m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15',
  pin:'M19 10c0 5-7 11.5-7 11.5S5 15 5 10a7 7 0 1 1 14 0M14.3 10a2.3 2.3 0 1 1-4.6 0 2.3 2.3 0 1 1 4.6 0',
  chapel:'M1.5 21h21M4 21V11L8 3l4 8v10M4 11h8m0 3h6l3 4v3M8 14v1m0 3v3M8 1v2',
  fir:'M12 2 6.5 10H9l-5.5 8.5h17L15 10h2.5zM12 18.5V22',
  train:'M8 3h8q3.5 0 3.5 3.5V16q0 2-2 2h-11q-2 0-2-2V6.5Q4.5 3 8 3ZM4.7 7h14.6M5 12h14m-7-5v5M7 15h1m8 0h1M8 18l-3 4m11-4 3 4M7 20.5h10',
  lift:'M2 6 22 2M12 4v5M7 9h10c3 0 4 3.5 4 6s-1 5-3 5H6c-2 0-3-2.5-3-5s1-6 4-6M3 16h18M9 9v7m6-7v7',
  brook:'M2 7h20M4 7v9m16-9v9M4 14C6 7 18 7 20 14M3 20q2-2 4 0t4 0 4 0 4 0M7 5V3m5 2V3m5 2V3',
  parasol:'M2 12q1-8 10-8t10 8q-2.5-2-5 0-5-2-10 0-2.5-2-5 0M7 11q1-6 5-7 4 1 5 7M12 11v10M9 21h6',
  envelope:'M4 5h16q1.5 0 1.5 1.5v11q0 1.5-1.5 1.5H4q-1.5 0-1.5-1.5v-11Q2.5 5 4 5Zm-1 1 9 7.2L21 6M3.5 18l6-6m11 6-6-6',
  post:'M3 9 12 2l9 7v11H3zM3 9l9 6 9-6M4 19l6-5m10 5-6-5',
  book:'M12 6q-4-3-10-1v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
  change:'M4 8h16l-4-4M20 16H4l4 4',
  focus:'M8 3H3v5m13-5h5v5m-5 13h5v-5m-13 5H3v-5M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  hide:'M2 12q10-14 20 0Q12 26 2 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M4 3l16 18',
  help:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9a3 3 0 1 1 5 2.2q-2 1-2 2.8m0 2.6v.3',
  plus:'M12 5v14M5 12h14',minus:'M5 12h14',
  turn:'M3 12a9 9 0 1 1 1 5m-1-5V6m0 6h6',
  orbit:'M6 17q-4-2-4-5 0-5 10-5t10 5q0 5-10 5H9m3-3-3 3 3 3M12 3v8',
  lens:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M3 12l13-8m5 8L8 20m10-14v8M6 18V10m2 0 8 4',
  slip:'M5 3h14v18l-7-4.5L5 21z',
  save:'M12 3v12l-4-4m4 4 4-4M4 15v5h16v-5',
  open:'M12 16V4L8 8m4-4 4 4M4 15v5h16v-5',
  done:'M4 12l5 5L20 6',
  undo:'M8 4 3 9l5 5m-5-5h11q7 0 7 6t-7 5',
  redo:'m16 4 5 5-5 5m5-5H10q-7 0-7 6t7 5',
  trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
  edit:'M3 21l1-5L17 3q1-1 2 0l2 2q1 1 0 2L8 20zM15 5l4 4m-15 7 4 4M13 21h8',
  seat:'M5 4q0-2 2-2t2 2v3q0 3 3 3h5q4 0 3 5H9q-3 0-3-3zM3 8v6q0 4 4 4h13M8 18v3m9-3v3',
  map:'M4 8 12 3l8 5v8l-8 5-8-5zM4 8l8 5 8-5m-8 5v8',
  home:'M2 11 12 3l10 8m-17-2v12h14V9m-9 12v-7h4v7'
};
export const outline=id=>paths[id];
export function icon(id){
  const solid=['play','next','prev','pause'].includes(id);
  return '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="'+(solid?'currentColor':'none')+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+(paths[id]||paths.help)+'"/></svg>';
}
export function ink(root=document){
  for(const e of root.querySelectorAll('[data-i]'))e.innerHTML=icon(e.dataset.i);
}
export function tool(act,id,hint,extra=''){
  return '<button type="button" data-act="'+act+'" title="'+hint+'" aria-label="'+hint+'" '+extra+'>'+icon(id)+'</button>';
}
export function branding(){
  return `<svg aria-hidden="true" class="brandmark" viewBox="0 0 56 52" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round">
    <path stroke-width="2.5" stroke-dasharray="1.6 3.4" d="M4 4h40v45H4z"/>
    <path stroke-width="1.4" d="M6 6h36v41H6z"/>
    <circle fill="var(--gold)" stroke="none" cx="32.3" cy="16" r="5.4"/>
    <path stroke-width="1.7" d="m9 35 13-21 10 16 4-5 4 6M16 24l4 1.8 2-3.1 4 1.5 1-2.1M9 40h19l6 1h6"/>
    <path stroke-width="1.3" d="M10 37q8-2 13-1c10 4 13-7 22-3l8 1M27 34c5 1 9-8 18-5l8 1M34 28q4-6 12-3l7 1"/>
  </svg>`;
}
