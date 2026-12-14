// Source-only library. The playable build already has the scenery inked on its plate.
(() => {
  "use strict";
  const sources = {
    neighborhood: [
      ["linden", "flowers", "nest"],
      ["pots", "produce", "drainGarden"],
      ["bicycle", "brooms", "laundry"]
    ],
    "park-finds": [
      ["reader", "radio", "boots"],
      ["pipes", "cart", "drinks"],
      ["cooler", "watering", "cat"]
    ]
  };
  const stamps = new Map();
  const cell = 418;
  const prints = new Map();

  async function loadSheet(name, rows) {
    const sheet = new Image();
    sheet.src = "art/" + name + ".png";
    await sheet.decode();
    rows.forEach((row, j) => row.forEach((key, i) => {
      stamps.set(key, { sheet, x: i * cell, y: j * cell });
    }));
  }

  // A prop has a footprint in world space. Trim only the empty outside padding
  // of its cell, so the base, not the empty margin, sits on that footprint.
  function indexStamps() {
    const tile = document.createElement("canvas");
    tile.width = tile.height = cell;
    const ctx = tile.getContext("2d", {willReadFrequently: true});
    for (const stamp of stamps.values()) {
      ctx.clearRect(0, 0, cell, cell);
      ctx.drawImage(stamp.sheet, stamp.x, stamp.y, cell, cell, 0, 0, cell, cell);
      const data = ctx.getImageData(0, 0, cell, cell).data;
      let left = cell, right = 0, top = cell, bottom = 0;
      for (let y = 0; y < cell; y++) {
        for (let x = 0; x < cell; x++) {
          if (data[4 * (x + cell * y) + 3] < 170) continue;
          left = Math.min(x, left);
          right = Math.max(x, right);
          top = Math.min(y, top);
          bottom = Math.max(y, bottom);
        }
      }
      stamp.crop = [stamp.x + left, stamp.y + top, right - left + 1, bottom - top + 1];
    }
  }
  async function prepare() {
    await Promise.all(Object.entries(sources).map(([name, rows]) => loadSheet(name, rows)));
    indexStamps();
  }
  // Small drawings get a slightly heavier ink pass. Threshold after downsampling:
  // at 65 px wide a fine pen line can cover less than half a destination pixel.
  function print(key, width) {
    const id = key + "-" + width;
    if (prints.has(id)) return prints.get(id);
    const {sheet, crop} = stamps.get(key);
    const tile = document.createElement("canvas");
    tile.width = width;
    tile.height = Math.round(width * crop[3] / crop[2]);
    const ctx = tile.getContext("2d");
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(sheet, ...crop, 0, 0, tile.width, tile.height);
    const pixels = ctx.getImageData(0, 0, tile.width, tile.height);
    const data = pixels.data;
    const threshold = width < 106 ? 193 : 158;
    for (let i = 0; i < data.length; i += 4) {
      data[i] = data[i+1] = data[i+2] = data[i] < threshold ? 0 : 255;
      data[i+3] = data[i+3] < 95 ? 0 : 255;
    }
    ctx.putImageData(pixels, 0, 0);
    prints.set(id, tile);
    return tile;
  }
  function object(pen, key, origin, width, flip = false) {
    const tile = print(key, width);
    const [x, y] = pen.p(origin);
    const c = pen.c;
    c.save();
    c.translate(Math.round(x), Math.round(y));
    if (flip) c.scale(-1, 1);
    c.drawImage(tile, -Math.round(width/2), -tile.height);
    c.restore();
  }

  // The clothesline is suspended between model posts. The source image wraps
  // across the vertical plane between them, with both posts truly vertical.
  function clothes(p, a, b, height) {
    const {sheet, crop} = stamps.get("laundry");
    const [x,y] = p.p(a), [u,v] = p.p(b);
    const c = p.c;
    c.save();
    c.transform((u-x)/crop[2], (v-y)/crop[2], 0, height/crop[3], x, y-height);
    c.drawImage(sheet, ...crop, 0, 0, crop[2], crop[3]);
    c.restore();
  }

  // Ink the steel cabinet directly on two projected wall planes. All straight
  // edges, including the grille surrounding the fan, remain part of the model.
  function appliance(p, type) {
    const isDrink = type === "drinks";
    const w = isDrink ? 65 : 55, d = isDrink ? 36 : 22, h = isDrink ? 111 : 38;
    p.box(0, 0, 3, w, d, h, ["white","stone","white"], 2.2);
    p.box(1, 0, 0, w-2, d, 3, ["black","black","black"], .9);
    const stamp = stamps.get(type);
    const src = isDrink ? [[958,526],[1112,475],[958,805]] : [[174,994],[351,940],[174,1159]];
    const a = p.p([4,d,h]), b = p.p([w-4,d,h]), e = p.p([4,d,7]);
    const c = p.c;
    c.save();
    const face = new DOMMatrix([b[0]-a[0], b[1]-a[1], e[0]-a[0], e[1]-a[1], ...a]);
    const source = new DOMMatrix([src[1][0]-src[0][0], src[1][1]-src[0][1], src[2][0]-src[0][0], src[2][1]-src[0][1], ...src[0]]);
    c.setTransform(face);
    c.beginPath();
    c.rect(0,0,1,1);
    c.clip();
    c.setTransform(face.multiply(source.inverse()));
    c.imageSmoothingQuality = "high";
    c.drawImage(stamp.sheet,0,0);
    c.restore();
    for (let k=0; k<3; k++) p.line([[w,5,h-6-k*5],[w,d-5,h-6-k*5]],1.8);
  }
  window.ParkStamps = { prepare, object, clothes, appliance };
})();
