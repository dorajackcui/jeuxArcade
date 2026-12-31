// The counter rounds to ledger cents once. Its mechanical wheel can
// transport only complete notes. Change is reconciled when it stops.
import {displayedCents} from './ledger.js';
export const NOTE_YUAN=100;
export const NOTE_CENTS=NOTE_YUAN*100;
export function cashPlan(total){
  const cents=displayedCents(total);
  const notes=Math.max(0,Math.floor(cents/NOTE_CENTS));
  return {cents,notes,extra:cents-notes*NOTE_CENTS};
}

// Seven LED bars in the glass faceplate. All coordinates are in units of the
// physical screen, independently of the device's canvas resolution.
const segments=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];
const mapping=[
 ['a',8,0,48,0],['b',54,6,54,48],['c',54,60,54,102],
 ['d',8,108,48,108],['e',2,60,2,102],['f',2,6,2,48],['g',8,54,48,54]
];
const amber='#ffb462';
function glyph(c,s){
  const on=segments[s]||'g';
  for(const [key,x1,y1,x2,y2] of mapping){
    c.fillStyle=on.includes(key)?amber:'rgba(255,157,86,.068)';
    const x=+(x2>x1),y=+(y2>y1);
    c.beginPath();c.moveTo(x1-x*4,y1-y*4);
    c.lineTo(x1+2*x-6*y,y1+2*y+6*x);
    c.lineTo(x2-2*x-6*y,y2-2*y+6*x);
    c.lineTo(x2+x*4,y2+y*4);
    c.lineTo(x2-2*x+6*y,y2-2*y-6*x);
    c.lineTo(x1+2*x+6*y,y1+2*y-6*x);
    c.closePath();c.fill();
  }
}
const advance=d=>d==='.'||d===','?22:83;
function write(c,text,x,y,size,color='#ffe2b0',align='left'){
  c.fillStyle=color;
  c.font='600 '+size+'px Inter, "PingFang SC", "Microsoft YaHei", sans-serif';
  c.textAlign=align;c.textBaseline='middle';c.fillText(text,x,y);
}
export function drawPanel(c,number,notes,status,hidden=false){
  c.save();
  c.setTransform(c.canvas.width/864,0,0,c.canvas.height/236,0,0);
  c.clearRect(0,0,864,236);
  const glow=c.createRadialGradient(430,95,2,430,95,415);
  glow.addColorStop(0,'rgba(233,114,33,.088)');glow.addColorStop(1,'rgba(233,114,33,0)');
  c.fillStyle=glow;c.fillRect(0,0,864,236);
  const digits=hidden?'------':number;
  const length=[...digits].reduce((sum,d)=>sum+advance(d),0)-27;
  c.save();
  const scale=Math.min(1,682/length);
  const left=431-(length*scale+92)/2;
  write(c,'¥',left,94,82,amber);
  c.translate(left+89,34);c.scale(scale,1);c.transform(1,0,-.044,1,0,0);
  for(const symbol of digits){
    if(symbol==='.'||symbol===','){
      c.fillStyle=amber;c.fillRect(-14,102,14,14);
      if(symbol===','){
        c.beginPath();c.moveTo(-14,114);c.lineTo(-16,128);c.lineTo(0,114);c.fill();
      }
    }else glyph(c,symbol);
    c.translate(advance(symbol),0);
  }
  c.restore();
  c.fillStyle='#ffffff23';c.fillRect(36,168,792,1.8);
  const active=status==='running',lit=active?'#96f9be':amber;
  c.fillStyle=lit;c.beginPath();c.arc(46,201,6,0,2*Math.PI);c.fill();
  write(c,({ready:'就绪',running:'点钞中',rewinding:'倒放中',paused:'暂停',done:'完成'})[status],65,201,32,lit);
  write(c,'¥'+NOTE_YUAN+' / 张',432,201,32,'#ffca87','center');
  write(c,hidden?'—— 张':notes+' 张',819,201,34,'#ffcf96','right');
  c.restore();
}

// The ledger can end at a past month. "Last month" is the
// calendar month before that endpoint, even across a gap or a new year.
export function recentPlan(points,point,year=''){
  const endMonth=point?.month;
  if(!endMonth||endMonth==='000000')return null;
  const y=Number(endMonth.slice(0,4)),m=Number(endMonth.slice(4));
  const previous=m===1?(y-1)+'12':String(y)+String(m-1).padStart(2,'0');
  const since=year&&previous<year+'01'?year+'01':previous;
  const prior=points.findLast(row=>row.month<since);
  // Subtract raw ledger units first. No earlier notes or fractions enter
  // the new count, and only the selected interval gets rounded to cents.
  return {since,...cashPlan(point.total-(prior?.total??0))};
}

export const BUNDLE_NOTES=100;
export function splitNotes(notes){
  return {bundles:Math.floor(notes/BUNDLE_NOTES),loose:notes%BUNDLE_NOTES};
}
