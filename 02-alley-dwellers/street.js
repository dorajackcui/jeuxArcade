(() => {
  "use strict";

  const { path, oval, character, cutout, ink, paper } = window.AlleyArt;
  const width = 1536;
  const height = 1024;
  const pi = Math.PI;

  const residents = {
    leaf: {
      name: "叶后小人", habit: "喜欢数路过的鞋。", clue: "沿街走到路灯下。那团树叶里，有一片总是慢半拍。",
      meeting: "他数到第九十九双鞋，才想起来挥手。", at: [105, 505, 72]
    },
    drain: {
      name: "井底兽", habit: "把脚步声当作天气。", clue: "在斜巷的交叉口找一圈铁纹。把它挪开，听听地下的回声。",
      meeting: "今天地面很安静。它决定多待一会儿。", at: [658, 775, 69]
    },
    tin: {
      name: "拉环客", habit: "出门总带着空罐子。", clue: "自行车边上排列整齐的饮料里，只有一罐知道回家的路。",
      meeting: "罐身写着空的，可里面明明有两只脚。", at: [393, 563, 60]
    },
    bird: {
      name: "折纸鸟", habit: "记得每个信封的折痕。", clue: "鱼摊旁边有个站着收信的小箱子。敲敲投信口。",
      meeting: "它展开半边翅膀，里面藏着一句问好。", at: [886, 506, 62]
    }
  };

  // All positions use the native coordinates of the printed map.
  const spots = [
    { id: "leaf", label: "路边的阔叶树", box: [0, 379, 220, 250], echo: "沙沙", note: "树叶向两边分开，一张小脸露了出来。" },
    { id: "drain", label: "圆井盖", box: [606, 757, 105, 62], echo: "咯嗒", note: "铁盖挪开了，有谁从井口往外瞧。" },
    { id: "tin", label: "饮料贩卖机", box: [276, 376, 103, 179], echo: "咣当", note: "出货口响了一声，掉出来的罐子站稳了脚。" },
    { id: "bird", label: "街边邮箱", box: [843, 519, 74, 134], echo: "簌", note: "投信口吐出一封自己会折叠的信。" },
    { id: "laundry", label: "屋顶晾衣绳", box: [316, 20, 182, 100], echo: "扑簌", note: "三件衣服荡过去，又依次荡了回来。" },
    { id: "fan", label: "墙上的空调风扇", box: [775, 218, 96, 118], echo: "呼噜噜", note: "外机转了几圈，吹出一小阵凉风。" },
    { id: "chimney", label: "方砖烟囱", box: [1207, 24, 83, 174], echo: "噗", note: "烟囱吐出一串小烟圈。" },
    { id: "lamp", label: "弯脖路灯", box: [221, 437, 57, 90], echo: "啪嗒", note: "灯泡闪了两下，白天也亮了一小会儿。" },
    { id: "bicycle", label: "靠墙的自行车", box: [431, 483, 138, 125], echo: "叮铃", note: "铃声绕过车把，在窄巷里拐了个弯。" },
    { id: "awning", label: "黑白条纹遮阳篷", box: [408, 321, 289, 150], echo: "哗啦", note: "整块条纹布抖了一抖，落下几颗灰。" },
    { id: "fish", label: "摊上的鲜鱼", box: [953, 432, 184, 97], echo: "啪嗒", note: "最靠外的那条鱼翻了个身。" },
    { id: "canal", label: "桥下的水渠", box: [1224, 458, 276, 153], echo: "咕嘟", note: "桥洞下冒出气泡，水纹一圈圈散开。" },
    { id: "tank", label: "屋顶储水罐", box: [1061, 587, 124, 168], echo: "咚——", note: "空心罐子回了一声闷响，顶盖轻轻跳起。" },
    { id: "cone", label: "路口的交通锥", box: [633, 631, 62, 70], echo: "笃笃", note: "路锥歪向一边，晃了两下才站直。" },
    { id: "crate", label: "屋顶木箱", box: [965, 827, 92, 85], echo: "吱呀", note: "木箱盖翘起，露出一沓旧报纸。" },
    { id: "curtain", label: "店门布帘", box: [713, 422, 130, 114], echo: "唰", note: "门帘向两旁摆开，店里凉快极了。" },
    { id: "tap", label: "屋顶水龙头", box: [1180, 903, 93, 109], echo: "滴答", note: "水滴落进池底，敲出三声轻响。" },
    { id: "flowers", label: "高处的盆花", box: [524, 7, 96, 96], echo: "呼", note: "花盆没动，几粒种子乘风跑了。" }
  ];

  function fillCut(c, outline, fill) {
    c.fillStyle = fill;
    c.fill(new Path2D(outline));
  }

  const leafLeft = "M105 467 Q95 452 82 461 Q72 453 64 460 Q49 453 45 465 Q32 468 38 479 Q24 489 37 497 Q31 507 44 511 Q42 524 56 525 Q57 538 72 532 Q82 540 92 525 Q104 531 111 518 Q118 502 111 490 Z";
  const leafRight = "M106 476 Q113 461 126 468 Q133 454 147 464 Q160 460 165 470 Q177 466 181 479 Q194 485 185 496 Q197 506 184 514 Q182 530 165 526 Q156 537 145 528 Q129 540 123 526 Q107 531 103 517 Q91 512 99 498 Q92 487 106 476 Z";

  function tree(c, image, open) {
    if (open <= 0) return;
    c.save();
    c.globalAlpha = Math.min(open * 5, 1);
    fillCut(c, leafLeft, ink);
    fillCut(c, leafRight, ink);
    path(c, "M65 533 Q74 514 87 510 M145 528 Q136 512 120 507", null, 4);
    character(c, "leaf", 105, 505 + 10 * (1 - open), 72);
    cutout(c, image, leafLeft, 38, 535, -.19 * open, -24 * open, -2 * open);
    cutout(c, image, leafRight, 171, 535, .23 * open, 27 * open, -2 * open);
    c.restore();
  }

  function lid(c, open) {
    c.save();
    c.translate(658 + 64 * open, 789 - 5 * open - 8 * Math.sin(open * pi));
    c.rotate(-.13 * Math.sin(open * pi));
    oval(c, 0, 2, 41.8, 21.2, ink, 1.7);
    oval(c, 0, 0, 41.2, 20.7, paper, 2.3);
    oval(c, 0, 0, 35.9, 16.8, paper, 1.6);
    c.save();
    c.beginPath();
    c.ellipse(0, 0, 34, 15.4, 0, 0, pi * 2);
    c.clip();
    for (let x = -90; x < 65; x += 11) {
      path(c, "M" + x + " -20 l57 37 m-58 -10 l55 -35", null, 1.4);
    }
    c.restore();
    oval(c, -23, 1, 3.9, 1.9, ink);
    oval(c, 23, -1, 3.9, 1.9, ink);
    c.restore();
  }

  function manhole(c, open) {
    if (open > 0) {
      c.save();
      const rim = new Path2D();
      rim.rect(602, 718, 112, 71);
      rim.ellipse(658, 789, 36, 15, 0, 0, pi * 2);
      c.clip(rim);
      character(c, "drain", 658, 775 + 39 * (1 - open), 69);
      c.restore();
      if (open > .8) {
        oval(c, 636, 800, 4.2, 2.7, paper, 1.6, .3);
        oval(c, 675, 800, 4.3, 2.7, paper, 1.6, -.2);
      }
    }
    lid(c, open);
  }

  function machine(c, open) {
    if (open <= 0) return;
    c.save();
    c.globalAlpha = Math.min(1, open * 4);
    path(c, "M323 514 L360 498 L361 515 L325 531 Z", ink, 1.6);
    path(c, "M324 514 L360 498 l-2 -4 l-35 15 Z", paper, 1.5);
    const arc = Math.sin(pi * open);
    character(c, "tin", 344 + 49 * open, 516 + 47 * open - 35 * arc, 24 + 36 * open, -.8 * arc);
    c.restore();
  }

  function mailbox(c, open) {
    if (open <= 0) return;
    c.save();
    c.globalAlpha = Math.min(open * 5, 1);
    path(c, "M851 541 l28 9 v8 l-28 -10 Z", ink, 1);
    path(c, "M850 541 l28 9 l-3 -5 l-26 -9 Z", paper, 1.5);
    character(c, "bird", 864 + 22 * open, 551 - 45 * open - 13 * Math.sin(open * pi), 20 + open * 42, -.2 * Math.sin(open * pi));
    c.restore();
  }

  function swing(c, image, outline, x, y, angle, backing = paper) {
    fillCut(c, outline, backing);
    cutout(c, image, outline, x, y, angle);
  }

  const shirts = [
    ["M339 44 L379 49 L376 95 Q357 96 337 87 Z", 359, 45],
    ["M385 49 L424 49 L422 107 L386 118 L382 113 Z", 403, 48],
    ["M430 43 L473 30 L482 84 L438 98 Z", 449, 40]
  ];
  const cone = "M634 678 L645 669 L658 635 Q663 629 668 635 L682 675 L690 678 L690 684 L665 696 L637 687 Z";
  const awning = "M409 353 L452 325 L692 415 L689 447 L677 453 L672 459 Q658 467 643 461 Q633 478 613 474 Q608 483 590 474 Q574 475 568 465 Q553 465 546 455 Q530 457 525 449 Q512 449 506 440 Q488 442 480 432 Q461 433 453 422 Q435 421 429 409 Q414 410 416 391 Z";
  const crateTop = "M964 852 L1010 828 L1050 846 L1050 854 L1007 875 L965 856 Z";
  const curtainA = "M720 470 L760 458 L758 529 Q737 540 719 535 Z";
  const curtainB = "M761 456 L800 443 L801 513 Q780 526 760 527 Z";
  const curtainC = "M803 441 L837 429 L840 489 Q824 500 804 502 Z";

  const effects = {
    laundry(c, img, t, wave) {
      shirts.forEach(([d, x, y], i) => {
        swing(c, img, d, x, y, .17 * wave * Math.sin(3 * pi * t + i * .83));
      });
    },
    fan(c, img, t, wave) {
      c.save();
      c.translate(839, 280);
      c.transform(.78, -.32, .09, .98, 0, 0);
      oval(c, 0, 0, 24, 24, paper, 2.4);
      c.rotate(8 * pi * (1 - (1 - t) ** 2));
      for (let i = 0; i < 4; i++) {
        path(c, "M0 0 Q-13 -1 -16 -14 Q-9 -23 -1 -21 Q9 -14 1 0 Z", ink, 1);
        c.rotate(pi / 2);
      }
      oval(c, 0, 0, 4.5, 4.5, paper, 1.3);
      c.restore();
      c.globalAlpha = wave;
      path(c, "M866 264 q13 -8 21 -5 M869 271 q17 -7 24 -3", null, 2);
    },
    chimney(c, img, t) {
      for (let i = 0; i < 3; i++) {
        const travel = Math.max(0, (t - i * .15) / (1 - i * .15));
        if (!travel) continue;
        c.globalAlpha = Math.sin(pi * travel);
        oval(c, 1244 + travel * (56 + i * 13), 41 - 38 * travel, 5 + 15 * travel, 2 + 7 * travel, paper, 2, -.22);
      }
    },
    lamp(c, img, t, wave) {
      c.globalAlpha = wave * (.55 + .45 * Math.cos(t * pi * 7));
      oval(c, 269, 495, 11, 9, paper, 2);
      path(c, "M250 495 l-10 2 M253 506 l-7 8 M269 510 l-1 11 M282 505 l7 6 M285 493 l10 1", null, 2.4);
    },
    bicycle(c, img, t, wave) {
      c.globalAlpha = wave;
      c.save();
      c.translate(490 + t * 10, 480 - t * 23);
      path(c, "M0 0 v-13 l9 -3 v11 M0 -10 l9 -3", null, 2.4);
      oval(c, -2.3, 1, 3.6, 2.5, ink, 0, -.35);
      oval(c, 6.8, -4, 3.5, 2.3, ink, 0, -.35);
      c.restore();
      path(c, "M477 483 q-8 -5 -8 -12 M474 487 q-12 -6 -13 -16 M500 483 q7 -3 9 -9", null, 2.3);
    },
    awning(c, img, t, wave) {
      const bounce = Math.sin(t * 4 * pi) * wave;
      fillCut(c, awning, ink);
      cutout(c, img, awning, 447, 330, .018 * bounce, 0, -8 * Math.abs(bounce));
      for (let i = 0; i < 5; i++) {
        oval(c, 477 + i * 37 + t * 7, 423 + i * 11 + t * 23, 1.3, 1.7, ink);
      }
    },
    fish(c, img, t, wave) {
      const outline = "M961 492 Q971 481 994 490 L1016 505 L1007 514 L1012 519 Q988 527 965 514 Q954 507 961 502 Z";
      swing(c, img, outline, 1009, 511, .48 * Math.sin(t * 3 * pi) * wave);
      c.globalAlpha = wave;
      path(c, "M970 482 l-4 -9 M977 480 l2 -10 M962 486 l-8 -6", null, 2.2);
    },
    canal(c, img, t) {
      c.save();
      c.clip(new Path2D("M1200 600 L1302 535 Q1343 514 1387 552 L1295 605 L1253 632 Z"));
      for (let i = 0; i < 3; i++) {
        const r = (t + i / 3) % 1;
        c.globalAlpha = Math.sin(pi * r);
        c.beginPath();
        c.ellipse(1319 - 25 * t, 563 + 11 * t, 4 + 48 * r, 2 + 18 * r, -.22, 0, 2 * pi);
        c.strokeStyle = paper;
        c.lineWidth = 3.6 - r;
        c.stroke();
      }
      c.restore();
    },
    tank(c, img, t, wave) {
      const cap = "M1096 606 Q1097 597 1110 596 L1110 586 Q1122 577 1133 588 L1133 598 Q1149 601 1149 610 L1148 621 Q1118 637 1096 621 Z";
      fillCut(c, cap, paper);
      cutout(c, img, cap, 1122, 620, .08 * Math.sin(t * pi * 5) * wave, 0, -8 * Math.abs(Math.sin(t * 3 * pi)) * wave);
      c.globalAlpha = wave;
      path(c, "M1057 657 q-6 10 -3 21 M1050 652 q-9 18 -5 30 M1185 652 q7 9 6 19", null, 2.3);
    },
    cone(c, img, t, wave) {
      swing(c, img, cone, 662, 686, .36 * wave * Math.sin(t * 4 * pi + .45));
    },
    crate(c, img, t, wave) {
      fillCut(c, crateTop, ink);
      path(c, "M976 851 l29 -14 l27 10 l-29 15 Z", paper, 1.5);
      path(c, "M982 850 l19 -9 M989 852 l17 -8 M998 854 l18 -9", null, 1.3);
      cutout(c, img, crateTop, 1016, 836, .10 * wave, 0, -16 * wave);
    },
    curtain(c, img, t, wave) {
      [curtainA, curtainB, curtainC].forEach(d => fillCut(c, d, ink));
      cutout(c, img, curtainA, 738, 465, .3 * wave);
      cutout(c, img, curtainB, 782, 451, -.13 * wave);
      cutout(c, img, curtainC, 818, 438, -.29 * wave);
    },
    tap(c, img, t) {
      for (let i = 0; i < 3; i++) {
        const fall = (t * 1.7 + i / 3) % 1;
        const y = 938 + fall * fall * 41;
        oval(c, 1202, y, 2.4, 2.7 + fall * 2, paper, 1.6);
      }
      oval(c, 1203, 978, 3 + 11 * t, 1 + 4 * t, null, 1.8, -.15);
    },
    flowers(c, img, t, wave) {
      for (let i = 0; i < 5; i++) {
        const x = 575 + i * 4 + t * (34 + i * 4);
        const y = 48 - Math.sin(t * pi * .9) * (13 + i * 4) + 5 * Math.sin(i + t * 4);
        c.globalAlpha = wave;
        path(c, "M" + x + " " + y + " q-5 -2 -6 -7 q6 0 6 7 q4 -5 8 -5 q-1 6 -8 5 l-1 5", paper, 1.5);
      }
    }
  };

  function draw(c, image, pose, motion) {
    c.clearRect(0, 0, width, height);
    c.lineCap = c.lineJoin = "round";
    tree(c, image, pose.leaf);
    manhole(c, pose.drain);
    machine(c, pose.tin);
    mailbox(c, pose.bird);
    for (const [id, t] of motion) {
      c.save();
      effects[id](c, image, t, Math.sin(pi * t));
      c.restore();
    }
  }

  window.AlleyStreet = { width, height, spots, residents, draw };
})();
