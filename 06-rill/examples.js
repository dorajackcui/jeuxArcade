// Independent drawings. All geometry is in an 800 × 800 page.
const RillExamples = (() => {
  const paths = d => Rill.path(d);
  const curve = d => paths(d)[0];
  const orbit = (cx,cy,r) => `M${cx-r} ${cy}a${r} ${r} 0 1 1 ${r*2} 0a${r} ${r} 0 1 1 ${-r*2} 0`;
  const cross = (x,y,r) => `M${x-r} ${y}h${r*2} M${x} ${y-r}v${r*2}`;
  const ocean = {
    label:'纸船', title:'GO WITH THE FLOW', ink:'#12304b', paper:'#b5d5e2',
    track:curve('M84 603 C259 442 496 762 713 547'),
    lines:paths(`
      M68 505 C249 368 508 647 734 453
      M65 539 C254 391 498 680 733 489
      M69 671 C236 515 484 824 730 609
      M155 667 C309 612 456 804 671 681

      M251 462 L117 311 L407 421 L688 282 L548 518
      M118 311 L292 322 M525 309 L688 282
      M263 365 L406 164 L556 347
      M407 183 L407 402 M407 421 L413 500
      M276 458 L375 472 M444 485 L521 496
      M432 229 L505 337 M431 261 L491 351 M431 294 L478 365 M431 326 L464 377

      M92 257 H231 M108 274 H216 M129 291 H194
      M88 237 A75 75 0 1 1 236 237 Z
      M78 211 H150 M55 198 H124
      M569 176 Q594 154 617 174 Q628 141 664 143
      M600 218 Q622 205 639 218 Q650 194 673 198
      M334 154 Q355 136 371 155 Q380 127 411 127
      M151 398 Q159 419 178 427 M130 414 L143 431
      M613 459 Q638 452 651 433 M638 466 L656 451
    `)
  };

  // Find where the ring crosses the limb, so hidden arcs stay off the page.
  function planet() {
    const radius=198, tilt=-.393, pi=Math.PI;
    const lines=[];
    function arc(rx,ry,start,end) {
      const points=[];
      for (let i=0;i<=512;i++) {
        const t=start+(end-start)*i/512;
        points.push([rx*Math.cos(t),ry*Math.sin(t)]);
      }
      lines.push(points);
    }
    function ring(a,b) {
      const t=Math.acos(Math.sqrt((radius**2-b**2)/(a**2-b**2)));
      arc(a,b,-t,pi+t);
      return Math.asin(b*Math.sin(t)/radius);
    }
    const inner=ring(316,65), outer=ring(343,94);
    arc(radius,radius,pi-inner,2*pi+inner);
    arc(radius,radius,outer,pi-outer);
    arc(365,114,.38,1.63);
    arc(365,114,2.24,pi+.21);
    for (const y of [-143,-118,-48,116,137]) {
      const x=Math.sqrt(radius**2-y**2);
      lines.push(curve(`M${-x} ${y} Q0 ${y+x*.54} ${x} ${y}`));
    }
    return lines.map(l=>l.map(([x,y])=>[
      402+x*Math.cos(tilt)-y*Math.sin(tilt),404+x*Math.sin(tilt)+y*Math.cos(tilt)
    ]));
  }
  const space = {
    label:'行星', title:'ROUND & ROUND', ink:'#4b1e38', paper:'#edb6a9',
    track:curve('M102 437 C70 210 288 55 560 130'),
    lines:[...planet(),...paths(`
      M512 196 Q556 215 577 246
      ${orbit(625,570,40)}
      M588 583 Q612 595 652 550 M597 598 Q630 602 660 565
      ${orbit(618,155,15)}
      ${orbit(155,663,9)}
      ${cross(716,476,16)}
      ${cross(161,310,10)}
      ${cross(480,679,14)}
      ${cross(559,634,7)}
      M217 692 Q249 678 249 647 Q249 678 280 692 Q249 696 249 730 Q249 696 217 692Z
      M682 201 Q700 192 700 171 Q701 192 719 201 Q700 202 700 225 Q700 202 682 201Z
    `)]
  };

  const speaker = [];
  for (let i=-5;i<=5;i++) {
    const half = Math.sqrt(85**2-(i*15)**2);
    speaker.push(`M${274+i*15} ${501-half}v${2*half}`);
  }
  const dial = Array.from({length:15}, (_, i) => `M${439+i*12} 426v${i%3===0?21:11}`);
  const radio = {
    label:'收音机', title:'Good morning!', ink:'#372921', paper:'#f2d582',
    track:curve('M116 242 C254 52 469 283 695 134'),
    lines:paths(`
      M147 356 H653 Q688 356 688 391 V615 Q688 650 653 650 H147 Q112 650 112 615 V391 Q112 356 147 356Z
      M143 420 V387 H657 V617 H143 V449
      M166 650 V673 H226 V650 M574 650 V673 H634 V650
      M354 356 V320 Q354 286 388 286 H559 Q595 286 595 320 V356
      M374 356 V320 Q374 306 388 306 H559 Q575 306 575 320 V356
      M153 356 V330 H206 V356 M177 330 L296 223 M191 330 L304 231
      ${orbit(307,220,10)}
      M245 258 Q232 247 234 227 M229 270 Q211 256 213 236
      M413 412 H633 V462 H413Z ${dial.join(' ')}
      M549 412 L554 462
      ${orbit(274,501,99)}
      ${speaker.join(' ')}
      ${orbit(466,542,45)}
      ${orbit(582,542,45)}
      M466 542 L494 511 M582 542 L569 500
      M412 541 A54 54 0 0 1 476 489 M540 504 Q581 462 622 502

      M659 290 L658 229 L715 210 L715 266
      M659 290 C659 305 629 315 628 298 C628 283 659 275 659 290
      M715 266 C715 281 685 290 684 274 C684 259 715 251 715 266
      M658 247 L715 227
      M91 354 Q76 327 95 296 M71 354 Q56 320 72 301
      M253 693 H539
    `)
  };
  // A fourth input uses only polar equations. No space is left for the word
  // shapes here; the renderer must lift its pen where the lettering crosses.
  const breeze = {
    label:'等高线', title:'风从这里经过', ink:'#133d36', paper:'#bbd0ac',
    track:curve('M115 454 C282 262 516 549 685 337'),
    lines:Array.from({length:13}, (_,i) => {
      return Array.from({length:481}, (_,j) => {
        const t = 2*Math.PI*j/480;
        const r = (94+17*i)*(1+.12*Math.sin(3*t) + .09*Math.cos(5*t));
        const theta = t+.043*i;
        return [400+r*Math.cos(theta),399+r*Math.sin(theta)];
      });
    })
  };
  return {ocean,space,radio,breeze};
})();
