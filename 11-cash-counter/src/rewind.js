import {BUNDLE_NOTES} from './panel.js';

// Share a single clock between the display, reverse film and returning stacks.
// Use the inverse of the counter curve to time each stack's arrival at the slot.
export function rewindPlan(notes,firstFrame=11){
  const duration=Math.min(4400,Math.round(540+58*Math.sqrt(notes)));
  const bundles=Math.floor(notes/BUNDLE_NOTES);
  const crossing=n=>Math.acos(2*(n*BUNDLE_NOTES-1)/notes-1)/Math.PI;
  const first=bundles?crossing(bundles):1;
  // A reset on an exact bundle boundary needs room for the first flight.
  const lead=first<1?Math.max(0,(340-duration*first)/(1-first)):0;
  const loops=Math.min(notes,Math.round(duration*.0057));
  return {
    notes,bundles,duration,
    arrival(n){return lead+(duration-lead)*crossing(n);},
    remaining(ms){
      if(ms>=duration)return 0;
      if(ms<=lead)return notes;
      const t=(ms-lead)/(duration-lead);
      return Math.ceil(notes*(1+Math.cos(Math.PI*t))*.5);
    },
    frame(ms){
      const t=Math.max(0,Math.min(1,ms/duration));
      const advance=loops*(t-.53*Math.sin(Math.PI*2*t)/(Math.PI*2));
      return (firstFrame+12-Math.floor(advance*12)%12)%12;
    }
  };
}
