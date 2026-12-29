// Reproducible entrances for the arcade and the field notes. Only expose
// the names a player can reach from the menus. No editable objects,
// storage, sound setting or arbitrary camera data comes from the URL.
import {places,tickets,carriage,routeViews} from './places.js';
import {weather,seasons} from '../time/light.js';

export function arrive(p,query){
  const q=new URLSearchParams(query);
  const chapter=Number(q.get('film'));
  const route=tickets.findIndex(t=>t.key===q.get('ride'));
  if(Number.isInteger(chapter)&&chapter>=1&&chapter<=p.g.film.chapters.length){
    p.chapter(chapter-1);
  }else{
    const season=q.get('season');
    const sky=q.get('weather');
    const hour=Number(q.get('hour'));
    if(Object.hasOwn(seasons,season))p.environment({season});
    if(Object.hasOwn(weather,sky))p.environment({weather:sky});
    if(q.get('hour')&&hour>=0&&hour<24)p.environment({hour});
    if(route!==-1){
      const seat=carriage(tickets[route]).find(([k])=>k===q.get('seat'))?.[0];
      p.ride(route,{seat});
    }else{
      const key=q.get('view');
      const stop=places.findIndex((_,i)=>routeViews(i,p.state.season).some(([k])=>k===key));
      if(stop!==-1)p.visit(stop,key);
    }
  }
  const t=Number(q.get('at'));
  if(q.get('at')&&t>=0&&t<=1&&p.state.ride)p.scrub(t);
  if(q.get('pause')==='1')p.pause(true);
}
