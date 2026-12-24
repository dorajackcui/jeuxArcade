// Print edition of the tower. The stage directions use the same scenery and
// drawing functions as the theatre but fix one exposure for every actor.
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {writeFile} from 'node:fs/promises';
const require=createRequire(import.meta.url);
const root=fileURLToPath(new URL('..',import.meta.url));
const deps=fileURLToPath(new URL('../../node_modules/',import.meta.url));
const {build}=require(deps+'esbuild');
const {chromium}=require('playwright');
const {outputFiles}=await build({stdin:{contents:`
  import {c,at,pair,box,line,path,oval,dot,spark,inside,random,text,printPlate,slab,pi,
    ink,white,cream,milk,red,gold,rose,scarlet,ochre,wine} from './src/ink.js';
  import {lift} from './src/lift.js';
  import {arch,bellows,columns,plaque,crest,marquee,leafPrint,skull,eye} from './src/press.js';
  import {mural,weather,fire} from './src/sets.js';
  import {colors,scale,hole,numerals} from './src/circles.js';
  import {upper} from './src/upper.js';
  import {middle} from './src/middle.js';
  import {lower} from './src/lower.js';
  const W=2230,C=W/2,top=466,dy=654;
  const pos=i=>top+dy*(1-scale(i))/.05;
  const end=pos(10);
  const H=Math.ceil(end+484);
  const dark='#1b101a',creamGold='#ffce86',burnish='#b26936',midnight='#131024',ice='#96e8ee';
  const mirror=fn=>pair(fn,0);
  const bevel=(s,col)=>{line(s,dark,12);line(s,col,5);};
  const phases=[0,.58,1.77,1.37,1.23,2.18,1.06,2.95,2.08,1.68];

  function night(){
    const grad=c.createRadialGradient(0,1835,550,0,2262,2877);
    grad.addColorStop(0,'#922b22');
    grad.addColorStop(.53,'#581e26');
    grad.addColorStop(.81,'#25101b');
    grad.addColorStop(1,midnight);
    box(-C,0,W,H,0,grad);
    const dusk=c.createLinearGradient(0,0,0,H);
    dusk.addColorStop(0,'#180e19ec');dusk.addColorStop(.35,'#190c1a88');
    dusk.addColorStop(.63,'#39051c36');dusk.addColorStop(.83,'#220c23c2');dusk.addColorStop(1,'#071729c4');
    box(-C,0,W,H,0,dusk);
    // Copperplate meridians around the dark axis of the pit.
    inside('M-1071 46H1071V'+(H-45)+'H-1071Z',()=>{
      for(let j=0;j<40;j++){
        oval(0,2506,714+j*49,982+j*68,null,'#ffa3520b',2.8);
      }
      for(let j=0;j<37;j++){
        const r=720+j*64;
        oval(0,320,r,1.86*r,null,'#edaf780c',2.1);
      }
      for(let j=0;j<3100;j++){
        const x=(random()-.5)*W,y=random()*H;
        const a=random(),s=random();
        if(a<.84)dot(x,y,1.2+s*2,s<.7?'#ee80425a':'#ffcd7963');
        else spark(x,y,5+s*11,y>end-450?'#c6f9ff93':'#f9954771');
      }
      // Shapes of distant turrets, gradually turning to ice below Dis.
      mirror(()=>{
        for(let i=0;i<4;i++)at(1025-i*63,end-228-72*i,.038,()=>{
          const h=610+240*random();
          const p='M-88 420L-37 -110L-14 '+(-h)+'L17 -249L25 -338L61 -85L49 -385L96 -282L112 420Z';
          path(p,'#1a1c32','#8f5354',2);
          line('M-68 338L-29 -118L-14 '+(-h+140)+'L-2 -64','#5d4258',6);
          line('M28 94L42 -209L48 -56','#543849',3);
        });
        at(915,end-172,0,()=>{
          for(let j=0;j<9;j++)at((j%5)*71-169,469+(j>4?-20:0),-.15+.18*random(),()=>{
            const h=270+397*random();
            path('M-99 141L-62 -116L0 '+(-h)+'L53 -89L79 170Z','#13304a','#356375',4);
            path('M-56 -116L0 '+(-h+12)+'L-15 -133L-54 -60Z','#275371',null);
            line('M-47 -40L-29 -94L-40 42','#48939f',4);
          });
        });
      });
    });
  }
  function rosette(x,y,size,col){
    at(x,y,0,()=>{
      dot(0,0,45,dark,col,3);dot(0,0,34,null,col,2);
      spark(0,0,36,col,8,.4);spark(0,0,26,dark,8,.38);
      spark(0,0,16,col);dot(0,0,5,milk);
    },size);
  }
  function borders(){
    box(-C+26,26,W-52,H-52,3,null,burnish,3.2);
    box(-C+42,41,W-84,H-82,3,null,creamGold,5);
    box(-C+54,54,W-108,H-108,3,null,burnish,2.5);
    for(const k of [-1,1])at(0,k===1?0:H,0,()=>{
      mirror(()=>{
        const edge=k===1?creamGold:ice;
        at(1061,54,0,()=>{
          path('M-166 0H0V168Q-29 111 -68 99Q-94 99 -107 80Q-115 39 -166 0Z',dark,edge,3);
          path('M-148 6H-7V151Q-26 75 -54 65Q-87 55 -89 42Z',k===1?'#752327':'#165374',burnish,3);
          line('M-151 26H-59L-26 59V151',edge,4);
          rosette(-51,52,.89,edge);
        });
      });
      spark(0,42,25,creamGold,6,.38);
      for(let j=1;j<8;j++)for(const f of [-1,1])dot(17*j*f,42,6.9-j*.55,creamGold,dark,2);
    },1,k);
  }
  function drive(){
    // A two-cable lift and its dial sit in the widening wings of the theatre.
    const y=pos(5)+322,x=-893,s=.76;
    for(const f of [-1,1]){
      const X=x+f*111*s;
      const rail='M'+X+' '+(y-425*s)+'V'+pos(4)+'L'+(-1002+f*42)+' 286';
      line(rail,dark,12);line(rail,burnish,5);line(rail,creamGold,1.9);
      rosette(-1002+f*42,286,.52,creamGold);
      rosette(X,pos(4),.36,creamGold);
    }
    at(-1002,227,0,()=>{
      path('M-69 73L-65 20L-18 -27L0 -48L20 -27L65 20L69 73Z',dark,burnish,4);
      rosette(0,5,.82,creamGold);
      for(let j of [-1,1])rosette(42*j,59,.47,creamGold);
    });
    at(x,y,0,()=>lift(.46),s);
    const u=pos(5)+125;
    bevel('M987 203V'+pos(3)+'L911 '+(u-167)+'V'+(u-108),burnish);
    for(let a=269;a<pos(3);a+=88)dot(987,a,8,burnish,dark,3);
    rosette(987,229,.89,creamGold);rosette(987,pos(3),.57,creamGold);
    at(911,u,0,()=>{
      for(let j=0;j<4;j++){
        oval(0,-132-j*22,8,17,null,dark,16);
        oval(0,-132-j*22,8,17,null,burnish,9);
      }
      dot(0,0,157,dark,burnish,6);
      dot(0,0,145,wine,creamGold,4);
      dot(0,0,136,dark,creamGold,3);
      dot(0,0,88,wine,creamGold,3);
      dot(0,0,80,'#52131d',dark,4);
      for(let j=0;j<9;j++){
        const a=j*pi/4.5;
        text(numerals[j+1],113*Math.sin(a),-111*Math.cos(a),25,j===4?white:creamGold,slab,900);
        at(0,0,a+pi/9,()=>spark(0,-128,5,burnish));
      }
      // Mark the fifth stop on the dial.
      at(0,0,4*pi/4.5,()=>path('M-11 -26L0 -97L11 -26Z',gold,dark,4));
      eye(0,0,.91,scarlet);
      at(0,157,0,()=>{
        path('M-29 0L0 87L29 0Z',wine,creamGold,3);
        skull(0,23,.56,creamGold);
      });
    },.82);
  }

  function aperture(i){
    const r=hole(i)-2,pal=colors[i+1];
    at(0,526,0,()=>{
      dot(0,0,r,pal[4],dark,8);
      for(let j=0;j<27;j++)at(0,0,j*pi/13.5,()=>{
        path('M-8 '+(-r+3)+'l13 66 10 -66Z',pal[5],null);
      });
      dot(0,0,.88*r,null,pal[6],5);
      dot(0,0,.8*r,pal[5],dark,13);
      dot(0,0,.69*r,dark,pal[4],8);
      const abyss=c.createRadialGradient(0,0,r*.37,0,0,r);
      abyss.addColorStop(0,'#150c17');abyss.addColorStop(.86,'#1b07137f');abyss.addColorStop(1,'#100410e6');
      dot(0,0,r,abyss);
    },1,.099);
  }

  function shelf(i){
    const pal=colors[i],[a,b,s,d,f,v,k]=pal;
    const t=phases[i];
    // Three folded gussets are visible outside each column.
    mirror(()=>{
      at(826,0,0,()=>{
        for(let j=0;j<4;j++){
          const x=j%2===0?39:110,w=j%2===0?110:39;
          path('M-5 '+j*140+'h'+x+'l'+(w-x)+' 141H-5Z',j%2===0?v:f,dark,7);
          line('M'+(x-8)+' '+j*140+'l'+(w-x)+' 140',k,3);
          for(let h=1;h<6;h++)line('M'+(x*h/6-12)+' '+j*140+'l'+((w-x)*h/6)+' 140',j%2===0?f:v,3.5);
        }
      });
    });
    inside('M-850 0H850V560H-850Z',()=>{
      at(-850,0,0,()=>mural(i));
      const shade=c.createLinearGradient(0,0,0,500);
      shade.addColorStop(0,'#19041a22');shade.addColorStop(.6,'#27082218');shade.addColorStop(1,'#0f0413a8');
      box(-850,0,1700,560,0,shade);
      at(-850,0,0,()=>arch(i));
    });
    // Foreshortened decoration on the edge of each die-cut platform.
    const top='M-858 468H858L940 546L800 591H-800L-940 546Z';
    path(top,v,dark,8);
    inside(top,()=>{
      at(-920,450,0,()=>leafPrint(i),1,.107);
      if(i!==9)aperture(i);
    });
    for(const part of [0,-1,1]){
      const x=part*510,y=part?509:484;
      oval(x,y,part?203:272,14,'#180719a8',null);
      at(x,y,0,()=>(i<=3?upper:i<=6?middle:lower)(i,part,t));
    }
    inside('M-750 0H750V510H-750Z',()=>weather(i,t));
    for(const f of [-1,1]){
      at(f*802-60,0,0,()=>columns(i),1,.963);
      at(0,0,0,()=>{
        path('M760 572L940 544V610L760 651Z',v,dark,7);
        line('M756 578L936 552 M756 642L936 603',k,5);
        for(let j=0;j<4;j++)dot(794+j*38,604-j*7,6,k,dark,3);
      },f,1);
    }
    at(-760,572,0,()=>crest(i));
    at(-351,551,0,()=>plaque(i));
  }

  function coda(){
    at(0,end,0,()=>{
      // The frozen point of the funnel gives way to the evening sky.
      path('M-493 -10L-369 69L-212 70L0 181L212 70L369 69L493 -10Z','#11374c',dark,8);
      line('M-447 4L-368 55H-208L0 161L208 55H368L447 4',ice,5);
      mirror(()=>{
        for(let j=0;j<11;j++){
          const x=96+38*j;
          path('M'+x+' -7l13 '+(172-j*11-40*random())+' 12 -84V-7Z',j%2?'#318399':'#124660',dark,3);
          line('M'+x+' 6l9 32',ice,4);
        }
      });
      rosette(0,113,.99,ice);
      mirror(()=>{
        for(let j=0;j<6;j++)spark(104+j*85,167+19*Math.sin(j*5),10+j*3,ice);
      });
      c.font='italic 62px Georgia, serif';
      c.textAlign='center';c.textBaseline='middle';c.fillStyle=milk;
      c.fillText('“Thence we came forth to rebehold the stars.”',0,265);
      text('TUNNEL THEATRE',0,359,32,creamGold,slab,900,9);
      mirror(()=>{
        line('M259 358H714',burnish,3);
        line('M273 368H655',burnish,1.6);
        for(let j=0;j<3;j++)spark(295+27*j,358,13-j*2,creamGold);
        skull(741,358,.52,creamGold);
      });
    });
  }
  function poster(){
    at(C,0,0,()=>{
      night();drive();coda();
      for(let i=9;i>=1;i--)at(0,pos(i),0,()=>shelf(i),scale(i));
      at(-904,69,0,marquee);
      box(-936,390,1872,67,1,wine,dark,7);
      line('M-934 397H934 M-934 451H934',creamGold,5);
      at(-856,389,0,()=>crest(0),1712/1520,.97);
      borders();
    });
  }
  window.printTower=()=>{
    const canvas=printPlate(poster,1.14,W,H);
    let q=.954,jpg;
    do{
      jpg=canvas.toDataURL('image/jpeg',q).split(',')[1];
      if(!jpg)throw new Error('Unable to encode print');
      if(jpg.length*.75<3900000||q<.85)break;
      q-=.011;
    }while(true);
    return {jpg,q,width:canvas.width,height:canvas.height};
  };
`,resolveDir:root},bundle:true,write:false,format:'iife'});
const browser=await chromium.launch({channel:'chrome',headless:true});
try{
  const page=await browser.newPage();
  page.on('pageerror',e=>console.error(e.message));
  await page.addScriptTag({content:outputFiles[0].text});
  const {jpg,q,width,height}=await page.evaluate(()=>window.printTower());
  const bytes=Buffer.from(jpg,'base64');
  await writeFile(root+'/tower.jpg',bytes);
  console.log('Tower print',width,'×',height,'quality',q,'bytes',bytes.length);
}finally{await browser.close();}
