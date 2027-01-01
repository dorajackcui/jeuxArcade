// Vector primitives. Everything from the grain to the tassels is drawn in
// local coordinates. No external images or pre-rendered scene textures.
export const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
export const group=(transform,body,attrs='')=>'<g transform="'+transform+'" '+attrs+'>'+body+'</g>';
export const pair=body=>body+group('scale(-1 1)',body);
export const path=(d,fill,stroke='none',width=1,extra='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" '+extra+'/>';
export const line=(d,color,w=1,more='')=>path(d,'none',color,w,more);
export const disc=(x,y,r,fill,extra='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" '+extra+'/>';
export const box=(x,y,w,h,fill,more='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" '+more+'/>';
export const use=(id,x=0,y=0,more='')=>'<use href="#'+id+'" x="'+x+'" y="'+y+'" '+more+'/>';
export const paint=id=>'url(#'+id+')';
export const svg=(vb,body,cls='',fit='xMidYMid meet')=>'<svg viewBox="'+vb+'" class="'+cls+'" preserveAspectRatio="'+fit+'" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" stroke-linejoin="round" stroke-linecap="round">'+body+'</svg>';
export function grad(id,colors,dir='v'){
  const el=dir==='r'?'radialGradient':'linearGradient';
  const axis=dir==='v'?' x1="0" y1="0" x2="0" y2="1"':dir==='d'?' x2="1" y2="1"':'';
  return '<'+el+' id="'+id+'"'+axis+'>'+colors.map((s,i)=>{
    const [c,o=1,at=i/(colors.length-1)]=s.split(' ');
    return '<stop offset="'+at+'" stop-color="'+c+'" stop-opacity="'+o+'"/>';
  }).join('')+'</'+el+'>';
}
export function rand(seed) {
  return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;};
}
export function blossom(size=1,light='#f7ba6e',dark='#c04529'){
  return group('scale('+size+')',many(5,i=>group('rotate('+(i*72)+')',
    path('M0 1C-10 -7 -5 -14 -1 -12L0 -10 2 -12Q10 -11 0 1',dark,light,.6)+line('M0 -1V-7',light,.5)))+disc(0,0,2.8,light));
}
export const diamond=(x,y,size,c)=>group('translate('+x+' '+y+') scale('+size+')',path('M0 -1Q.13 -.14 .8 0Q.13 .14 0 1Q-.13 .14 -.8 0Q-.13 -.14 0 -1',c));
export function weave(){
  return '<pattern id="wave" width="36" height="20" patternUnits="userSpaceOnUse">'+many(3,i=>group('translate('+(i===1?18:0)+' '+(i*10)+')',many(4,j=>{
    const r=16-4*j;
    return line('M-'+r+' 10a'+r+' '+r+' 0 0 1 '+2*r+' 0M'+(36-r)+' 10a'+r+' '+r+' 0 0 1 '+2*r+' 0','#ffd987',.95);
  })))+'</pattern>'+
    '<pattern id="lozenge" width="32" height="56" patternUnits="userSpaceOnUse">'+
    line('M0 0V56M32 0V56M0 0L32 56M32 0L0 56M0 0L16 9L32 0M0 56L16 47L32 56M0 28L16 19L32 28L16 37L0 28M16 9V19M16 37V47','#f7cf87',.68)+'</pattern>';
}
export const golden=()=>grad('metal',['#a35b23','#fadb92','#fff1ba','#ca8439','#86502a','#efc77e'])+
  grad('bronze',['#7b411e','#d79642','#fdebab','#b57432','#ffe5a1','#733a1f'],'d')+
  grad('flare',['#fff2a8 .84','#ff9f3a .53','#ff6b19 .19','#ff6735 0'],'r')+
  grad('warm',['#ffcf61 .56','#ff8633 .25','#e9490d 0'],'r')+
  grad('jadeGlow',['#e1ffcf .75','#7cffe3 .32','#67eac2 0'],'r')+
  grad('pearl',['#fffae1','#f5ce94','#a7512a'],'d')+weave();
