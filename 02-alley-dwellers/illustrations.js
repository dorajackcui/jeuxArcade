(() => {
  "use strict";

  const ink = "#111";
  const paper = "#fff";

  function path(ctx, data, fill = null, width = 2) {
    const shape = new Path2D(data);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(shape);
    }
    if (width) {
      ctx.strokeStyle = ink;
      ctx.lineWidth = width;
      ctx.stroke(shape);
    }
  }

  function oval(ctx, x, y, rx, ry, fill, width = 0, tilt = 0) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, tilt, 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (width) {
      ctx.lineWidth = width;
      ctx.strokeStyle = ink;
      ctx.stroke();
    }
  }

  const residents = {
    rider(c, posture) {
      if (posture === "seated") {
        path(c, "M30 53 Q38 52 46 54 L56 48 L61 51 L50 61 Q41 66 31 62 Z", paper, 2.2);
        path(c, "M53 49 Q55 42 61 40 Q64 40 64 44 L60 54 L56 55 Z", ink, 2);
        path(c, "M32 55 Q38 55 47 58 L61 54 L65 59 L48 66 Q38 69 29 63 Z", paper, 2);
        path(c, "M59 54 L63 48 Q66 44 71 47 Q73 49 70 53 L66 61 L61 61 Z", ink, 2);
        path(c, "M24 38 Q34 32 42 36 L49 44 L45 52 L42 52 L46 57 Q33 64 23 57 L22 48 L18 52 L14 48 Z", paper, 2.4);
      } else {
        path(c, "M28 57 L26 65 Q15 63 13 69 Q14 74 29 71 L34 58 M45 58 L47 66 Q57 63 61 69 Q61 73 47 72 L40 61", ink, 2);
        path(c, "M25 38 Q32 33 43 35 Q50 39 51 47 L49 59 Q36 65 23 57 L25 48 L18 51 L15 46 Z", paper, 2.4);
      }
      path(c, "M28 41 L43 58 M32 39 L47 55 M27 51 L32 52 M19 47 L16 43", null, 1.6);
      path(c, "M42 49 L53 46 L60 51 L57 61 L46 64 L41 60 Z M45 51 L55 48", paper, 2);
      path(c, "M19 26 Q19 12 33 11 Q46 9 51 20 L57 26 L51 30 Q53 41 38 42 Q24 42 20 35 Z", paper, 2.4);
      path(c, "M17 24 Q15 18 21 11 Q28 1 43 7 L50 12 L50 18 L58 19 Q47 25 18 27 Z", ink, 2);
      path(c, "M24 17 Q36 11 47 13 L47 16 L23 21 Z", paper, 1);
      oval(c, 39, 29, 1.9, 2.6, ink);
      oval(c, 47, 28, 1.6, 2.1, ink);
      path(c, "M39 36 L44 36 M17 44 L9 40 L11 32 L22 36 L20 39 L22 40 Z", paper, 1.6);
      path(c, "M13 35 L18 37", null, 1);
    },
    weight(c) {
      path(c, "M29 54 L28 64 L21 66 M28 64 L32 67 M46 56 L49 63 L57 62 M49 63 L48 68", null, 2.3);
      path(c, "M23 35 L15 32 L20 44 L12 42 L19 51 Q23 60 39 61 Q54 61 60 53 L54 31 L48 27 Q51 17 46 11 Q40 5 33 10 Q26 15 29 26 Z", ink, 2.3);
      oval(c, 38.5, 18.7, 5.2, 6, paper, 0, .12);
      path(c, "M54 38 L69 39 L56 46 Z", paper, 1.8);
      oval(c, 49.5, 36.5, 4.2, 4.3, paper);
      oval(c, 51, 36.7, 1.6, 1.7, ink);
      c.lineWidth = 1.7;
      c.strokeStyle = paper;
      c.stroke(new Path2D("M27 50 Q34 55 46 51 M29 46 L30 42 M33 47 L34 43 M37 47 L38 44"));
    },
    clog(c) {
      path(c, "M21 39 Q12 31 5 32 L11 41 L5 49 Q15 51 24 44 M35 35 Q35 23 26 17 Q42 18 47 32", paper, 2.2);
      path(c, "M23 44 Q29 32 42 30 Q52 27 60 31 L71 39 Q76 44 69 50 Q53 58 31 55 Q22 54 18 49 Z", paper, 2.3);
      path(c, "M21 48 Q35 56 67 46 L73 42 L71 49 Q53 60 27 56 L20 52 Z", ink, 1.4);
      path(c, "M30 56 L30 62 L36 63 L39 56 M55 55 L57 60 L63 58 L62 53", paper, 2);
      path(c, "M32 42 Q34 26 47 26 Q56 26 59 34 L54 36 Q52 29 46 30 Q39 31 38 42 Z", ink, 1.6);
      oval(c, 61, 38.5, 2.5, 2.7, ink);
      path(c, "M66 43 L70 42 M40 45 Q45 51 50 44 M25 46 L30 44 M30 49 L33 48", null, 1.3);
    },
    ticket(c) {
      path(c, "M25 48 L22 63 L17 62 M33 53 L34 65 L40 65 M48 52 L50 63 L56 62 M53 48 L58 56 L64 54", null, 2.4);
      path(c, "M21 37 Q13 38 10 28 Q5 27 8 36 Q10 46 21 46 L26 41 Z", paper, 2);
      path(c, "M19 34 L31 29 L37 35 L44 28 L50 34 L59 27 L55 48 L44 55 L38 51 L32 57 L27 51 L18 53 Z", paper, 2.2);
      path(c, "M31 30 L28 49 M37 35 L32 55 M44 29 L39 50 M50 34 L45 53", null, 1.7);
      path(c, "M45 31 L49 18 L60 15 L66 22 L65 27 L75 30 L73 37 L55 40 Z", paper, 2.1);
      path(c, "M48 19 L42 17 L44 34 L51 29 Z M67 29 L74 30 L72 33 L66 32 Z", ink, 1.4);
      oval(c, 60, 25, 1.7, 1.9, ink);
      path(c, "M23 38 l2 -1 M22 42 l2 -1 M53 21 l2 -1 M56 20 l2 -1 M61 33 l4 1", null, 1.2);
    },
    moth(c) {
      path(c, "M38 40 Q26 26 10 22 Q3 25 8 39 Q11 53 28 50 Q15 64 25 66 Q37 64 40 48 Q45 64 55 63 Q64 58 53 48 Q69 49 73 33 Q76 20 68 19 Q53 22 41 40 Z", paper, 2.3);
      path(c, "M10 28 Q18 25 29 36 Q16 32 12 34 Z M14 39 Q20 35 30 41 Q22 41 17 44 Z M67 25 Q57 24 50 35 Q60 29 67 31 Z M64 35 Q58 32 50 42 Q58 38 62 41 Z", ink, 1.1);
      path(c, "M23 58 Q29 52 32 54 M51 53 L57 57 M38 37 Q34 24 28 23 M40 36 Q44 20 49 19", null, 1.7);
      oval(c, 28, 23, 2.3, 2.3, ink);
      oval(c, 49, 19, 2.3, 2.3, ink);
      oval(c, 40, 45, 4.2, 13.2, ink, 1.4, -.08);
      oval(c, 39, 35, 5.4, 4.5, paper, 1.8);
      oval(c, 37, 35, 1.1, 1.4, ink);
      oval(c, 41, 34.5, 1.1, 1.4, ink);
    },
    leaf(c) {
      path(c, "M32 58 L31 69 M45 58 L47 70", null, 3);
      path(c, "M31 67 Q20 67 21 72 Q25 75 34 71 L34 68 Z M46 68 Q51 65 56 70 Q56 73 46 73 Z", ink, 1.5);
      path(c, "M29 39 Q33 36 42 38 L50 44 L47 50 L45 49 L47 60 Q38 65 27 60 L29 49 L23 52 L20 47 Z", paper, 2.2);
      path(c, "M28 42 Q23 45 22 49 M44 46 L41 43 M31 55 L32 58 M35 54 L35 57", null, 1.4);
      path(c, "M25 34 Q33 42 46 36 L46 41 Q38 45 28 41 Z", ink, 1.4);
      path(c, "M43 39 Q50 37 53 38 L49 45 L45 43", paper, 1.5);
      path(c, "M20 17 Q22 10 33 10 Q46 7 52 15 Q55 20 53 26 L58 29 Q60 32 53 33 Q52 40 38 40 Q25 40 22 35 Q16 32 19 26 Z", paper, 2.4);
      path(c, "M20 23 Q25 23 29 18 Q28 23 31 24 M19 29 Q24 25 25 31", null, 1.5);
      oval(c, 42, 25, 1.5, 2.4, ink);
      oval(c, 50, 24, 1.2, 2.1, ink);
      path(c, "M44 34 Q47 35 49 33 M34 10 Q33 5 28 5 M34 9 Q37 2 45 3 Q44 9 35 10", paper, 1.8);
    },
    drain(c) {
      path(c, "M22 53 Q11 56 7 49 Q5 60 19 62 L27 60 M24 60 Q16 65 20 69 Q25 72 32 63 M43 64 Q44 73 50 70 L52 63 M57 57 Q65 58 64 65 Q60 68 54 63", ink, 2.2);
      path(c, "M15 51 Q13 37 24 30 L22 17 Q23 13 27 16 L34 25 Q41 21 47 24 L54 12 Q58 9 59 14 L58 28 Q69 32 69 46 Q70 59 56 63 Q38 70 22 61 Q16 58 15 51 Z", ink, 2);
      oval(c, 39, 37, 7.2, 8.4, paper, 0, -.1);
      oval(c, 54, 35, 6.4, 8.2, paper, 0, .18);
      oval(c, 41.5, 38, 2.5, 3.6, ink);
      oval(c, 55, 36, 2.4, 3.3, ink);
      c.strokeStyle = paper;
      c.lineWidth = 1.5;
      c.stroke(new Path2D("M36 50 Q44 56 54 49 M23 43 L21 46 M26 46 L24 49 M60 47 L63 45"));
      path(c, "M44 53 L47 57 L49 52", paper, 0);
    },
    tin(c) {
      path(c, "M28 58 Q27 64 30 68 L23 70 M48 57 L51 65 L57 65", null, 2.8);
      path(c, "M19 70 Q25 66 31 68 L31 72 Q23 75 19 73 Z M50 65 Q55 61 61 65 L61 68 L51 69 Z", ink, 1.3);
      path(c, "M19 35 Q14 37 13 46 L10 45 M55 32 Q63 37 64 30", null, 2.2);
      path(c, "M21 18 Q33 13 51 17 L54 55 Q43 64 24 59 Z", paper, 2.4);
      path(c, "M23 31 Q37 35 52 25 L53 32 Q38 40 23 37 Z M24 51 Q40 54 53 45 L54 49 Q42 58 25 56 Z", ink, 1);
      oval(c, 36, 18, 15.5, 5.4, paper, 2.2, -.06);
      oval(c, 36, 17, 6.3, 1.9, ink);
      path(c, "M33 16 Q28 10 31 7 Q37 4 40 9 Q42 13 37 17 Z", paper, 1.8);
      oval(c, 35, 10.5, 2.1, 1.6, ink);
      oval(c, 35, 43, 1.7, 2.6, ink);
      oval(c, 45, 40.8, 1.6, 2.4, ink);
      path(c, "M40 46 L43 45 M27 23 L28 29 M27 42 L28 48 M27 59 Q39 62 51 55", null, 1.3);
    },
    bird(c) {
      path(c, "M34 55 L31 65 L24 66 M31 65 L32 69 M46 53 L48 61 L56 61 M48 62 L51 66", null, 1.9);
      path(c, "M7 39 L32 42 L23 10 L48 36 L59 23 L62 24 L65 33 L75 35 L64 39 L52 54 L31 59 L23 52 Z", paper, 2.2);
      path(c, "M7 39 L32 42 L35 51 L23 49 Z M35 51 L58 36 L49 53 L31 59 Z M62 33 L75 35 L63 38 Z", ink, 1);
      path(c, "M23 10 L40 41 L48 36 M32 42 L35 51 L49 36 M33 54 L49 46 M28 20 L40 36 M53 42 L60 35", null, 1.3);
      oval(c, 59.2, 30.8, 1.7, 1.7, ink);
    }
  };

  function character(ctx, id, x, y, size, tilt = 0, posture) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    ctx.scale(size / 80, size / 80);
    ctx.translate(-40, -40);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    residents[id](ctx, posture);
    ctx.restore();
  }

  const glyphs = {
    share: "M12 15 V3 M8 7 L12 3 L16 7 M7 10 H4 V21 H20 V10 H17",
    back: "M19 12 H5 M11 6 L5 12 L11 18",
    sound: "M3 9 H7 L12 5 V19 L7 15 H3 Z M15 8 Q20 12 15 16 M18 5 Q25 12 18 19",
    mute: "M3 9 H7 L12 5 V19 L7 15 H3 Z M16 9 L22 15 M22 9 L16 15",
    help: "M12 2 A10 10 0 1 1 11.99 2 M9 9 Q9 5 13 6 Q18 7 14 11 Q12 12 12 14 M12 17 L12 17.4",
    pin: "M12 22 Q4 13 4 10 A8 8 0 1 1 20 10 Q20 14 12 22 Z M15 10 A3 3 0 1 1 9 10 A3 3 0 1 1 15 10 Z",
    hand: "M7 13 L7 7 Q8 5 10 7 L10 13 L10 4 Q12 2 13 4 L13 12 L13 6 Q15 4 16 6 L16 13 L16 9 Q18 7 19 9 L19 16 Q19 21 14 22 H11 Q9 22 7 19 L3 14 Q3 11 5 12 L7 14",
    book: "M3 4 Q8 3 12 6 Q16 3 21 4 V19 Q16 18 12 21 Q8 18 3 19 Z M12 6 V21 M6 8 L9 9 M15 9 L18 8",
    pencil: "M3 21 L5 15 L16 4 L20 8 L9 19 Z M5 15 L9 19 M14 6 L18 10 M3 21 L6 20",
    frame: "M3 9 V3 H9 M15 3 H21 V9 M21 15 V21 H15 M9 21 H3 V15",
    check: "M4 12 L9 17 L20 6",
    close: "M5 5 L19 19 M19 5 L5 19",
    arrow: "M4 12 H19 M14 7 L19 12 L14 17",
    search: "M16.5 10 A6.5 6.5 0 1 1 3.5 10 A6.5 6.5 0 1 1 16.5 10 M15 15 L21 21"
  };

  function icon(canvas, name) {
    const c = canvas.getContext("2d");
    const scale = canvas.width / 24;
    c.save();
    c.clearRect(0, 0, canvas.width, canvas.height);
    c.scale(scale, scale);
    c.lineCap = c.lineJoin = "round";
    c.lineWidth = 1.75;
    c.strokeStyle = canvas.dataset.color || ink;
    c.stroke(new Path2D(glyphs[name]));
    c.restore();
  }

  function cutout(c, image, outline, px, py, angle = 0, dx = 0, dy = 0) {
    c.save();
    c.translate(px + dx, py + dy);
    c.rotate(angle);
    c.translate(-px, -py);
    c.clip(new Path2D(outline));
    c.drawImage(image, 0, 0);
    c.restore();
  }

  window.AlleyArt = { path, oval, character, icon, cutout, ink, paper };
})();
