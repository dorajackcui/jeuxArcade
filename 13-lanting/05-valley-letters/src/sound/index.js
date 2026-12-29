import {mixer} from './mix.js';
import {field} from './field.js';
import {tip,selected,setIcon,imageLabel,$} from '../app/dom.js';

export function landscapeSound(p,ui){
  let ac,graph,active=false,last=0,quiet=false;
  const {g,state:s}=p;
  function hear(){
    if(!ac||!active)return;
    const hush=s.paused||document.hidden;
    if(hush!==quiet){
      quiet=hush;
      graph.volume(quiet?0:.947);
    }
    if(quiet||ac.currentTime<last+.035)return;
    last=ac.currentTime;
    const shot=s.mode==='film'?{id:s.shot.id,local:s.elapsed-s.shot.start}:null;
    graph.hear(field(g,g.travel,s.seconds,shot),last);
  }
  ui.listen=hear;
  ui.visibility=()=>{if(ac&&active){if(document.hidden)ac.suspend().catch(()=>{});else ac.resume().catch(()=>{});}};
  ui.handlers.sound=async()=>{
    try{
      ac??=new AudioContext({latencyHint:'interactive'});
      if(!graph){graph=mixer(ac);graph.master.gain.value=0;}
      active=!active;
      selected($('sound'),active);
      setIcon('sound',active?'sound':'mute');
      imageLabel('sound',active?'关闭环境声':'开启环境声');
      if(active){
        await ac.resume();
        quiet=!!s.paused;graph.volume(quiet?0:.947);
        if(quiet)tip('环境声已开启，继续播放时可听见。');
        hear();
      }else{
        graph.volume(0);
        setTimeout(()=>{if(!active)ac.suspend().catch(()=>{});},550);
      }
    }catch(e){
      console.warn('Audio device',e);active=false;
      selected($('sound'),false);setIcon('sound','mute');imageLabel('sound','开启环境声');
      tip('浏览器暂时无法播放声音。');
    }
  };
  ui.audio=()=>({playing:active,muted:quiet,state:ac?.state,events:graph?.events()||0});
}

// An off-screen printing of exactly the same sound field. Sampling at
// sub-shot times preserves passing bells and brakes across hard cuts.
export async function printSound(g,{start=0,end=g.film.duration,rate=44100,step=16}={}){
  const n=Math.round((end-start)*rate);
  const ac=new OfflineAudioContext(2,n,rate);
  const graph=mixer(ac);
  const original={cfg:{...g.cfg},pose:{...g.cameraState},phase:g.serviceTime,minutes:g.minutes};
  try{
    for(let k=0;k<(end-start)*step;k++){
      const sec=k/step;
      const q=g.film.prepare(start+sec);
      const travel=g.service.at(q.phase,q.clock,g.cfg.wind);
      const mark={id:q.shot.id,local:start+sec-q.shot.start};
      graph.hear(field(g,travel,q.clock,mark),sec);
    }
    graph.master.gain.setValueAtTime(0,0);
    graph.master.gain.linearRampToValueAtTime(1,minTime(end-start,.394));
    if(end-start>2){
      graph.master.gain.setValueAtTime(1,end-start-1.737);
      graph.master.gain.linearRampToValueAtTime(0,end-start-.063);
    }
    const buffer=await ac.startRendering();
    const channels=[buffer.getChannelData(0),buffer.getChannelData(1)];
    let max=0,energy=0;
    for(const arr of channels)for(const v of arr){
      energy+=v*v;max=Math.max(max,Math.abs(v));
    }
    if(!(energy>0&&Number.isFinite(energy)))throw Error('Invalid signal');
    const read=(index,count)=>{
      const packed=new Uint8Array(count*4),view=new DataView(packed.buffer);
      for(let i=0;i<count;i++)for(let k=0;k<2;k++){
        const value=channels[k][index+i];
        view.setInt16(4*i+2*k,Math.round(Math.min(1,Math.max(-1,value))*32767),true);
      }
      let out='';
      for(let i=0;i<packed.length;i+=16384)out+=String.fromCharCode(...packed.subarray(i,i+16384));
      return btoa(out);
    };
    return {info:{events:graph.events(),rate,n,peak:max,rms:Math.sqrt(energy/(2*n))},read};
  }finally{
    Object.assign(g.cfg,original.cfg);Object.assign(g.cameraState,original.pose);
    g.serviceTime=original.phase;g.minutes=original.minutes;
  }
}
const minTime=(d,t)=>Math.min(.49*d,t);
