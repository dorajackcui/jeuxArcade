(() => {
  "use strict";

  const level = new URLSearchParams(location.search).get("level") === "2" ? 2 : 1;
  const park = level === 2 ? window.AlleyPark : null;
  const { spots, residents, width, height, draw } = park || window.AlleyStreet;
  const locationName = park ? "象鼻公园" : "鱼骨巷";
  const art = window.AlleyArt;
  const $ = id => document.getElementById(id);
  const image = $("street-image");
  const context = $("action-layer").getContext("2d");
  const viewport = $("viewport");
  const world = $("world");
  const spotById = new Map(spots.map(spot => [spot.id, spot]));
  const residentIds = Object.keys(residents);
  const saveKey = park ? "jeux-arcade.elephant-park.v1" : "jeux-arcade.fishbone-lane.v1";
  const soundKey = "jeux-arcade.alley-dwellers.sound";
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
  const two = value => String(value).padStart(2, "0");
  const defaultNote = park ? "碰碰游具，跟着动静找落脚的住民。" : "拨动物件，再点一下露面的住民。";
  $("street-name").textContent = locationName;
  $("field-note").textContent = defaultNote;
  $("found-total").textContent = residentIds.length;
  residentIds.forEach(() => $("marks").append(document.createElement("i")));
  document.querySelector('[data-level="' + level + '"]').setAttribute("aria-current", "page");
  if (park) {
    document.title = "象鼻公园 · 街角住民";
    image.alt = "象鼻公园等距鸟瞰图。水泥大象的长滑道落入沙坑，四周分布着跷跷板、手压泵、招领亭和传声筒。";
    document.querySelector('meta[name="description"]').content = "碰响大象滑梯的踏板，跟着物件的动静，在象鼻公园找到五位住民。";
    $("help-intro").textContent = "象鼻公园里藏着五位住民。先让游具动起来，再沿着它引出的动静去找。住民会在落点等你，点它就能记进手册。";
    $("help-touch").textContent = "有些机关分两步。看地图下方的动静，试试接手另一处物件。遇见住民后，再点起点可以重玩机关。";
    $("hotspots").setAttribute("aria-label", "公园里的游具和物件");
  }
  image.src = park ? "art/elephant-park.png?v=ink2" : "art/fishbone-lane.png";

  function load() {
    let data;
    try { data = JSON.parse(localStorage.getItem(saveKey)); } catch { /* Storage can be unavailable on file URLs. */ }
    const valid = (list, accepts) => new Set(Array.isArray(list) ? list.filter(accepts) : []);
    const met = valid(data?.met, id => residentIds.includes(id));
    const explored = valid(data?.explored, id => spotById.has(id));
    for (const id of met) explored.add(id);
    const stages = {};
    if (park) for (const id of residentIds) {
      const n = data?.stages?.[id];
      const end = park.steps[id].length;
      stages[id] = Number.isInteger(n) ? clamp(n, 0, end) : 0;
      if (met.has(id) && !stages[id]) stages[id] = end;
      if (stages[id]) explored.add(id);
    }
    let sound = data?.sound === true;
    try {
      const shared = localStorage.getItem(soundKey);
      if (shared !== null) sound = shared === "on";
      else if (park) sound = JSON.parse(localStorage.getItem("jeux-arcade.fishbone-lane.v1"))?.sound === true;
    } catch { /* Use the in-session setting when storage is unavailable. */ }
    return { met, explored, stages, sound };
  }

  const progress = load();
  const opened = new Set(progress.met);
  const pose = Object.fromEntries(residentIds.map(id => [id, park ? progress.stages[id] : Number(opened.has(id))]));
  const transitions = new Map();
  const motions = new Map();
  const objectButtons = new Map();
  const residentButtons = new Map();
  const cards = new Map();
  let selected = null;
  let keyboardReveal = null;
  let frame = 0;
  let echoTimeout = 0;
  let ringTimeout = 0;
  let directionTarget = null;
  let lastInteraction = null;
  let following = null;

  function save() {
    try {
      localStorage.setItem(saveKey, JSON.stringify({ met: [...progress.met], explored: [...progress.explored], sound: progress.sound, stages: park ? progress.stages : undefined }));
    } catch { /* The current session remains playable without storage. */ }
  }

  function glyph(name, size = 36, color) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    canvas.setAttribute("aria-hidden", "true");
    if (color) canvas.dataset.color = color;
    art.icon(canvas, name);
    return canvas;
  }

  document.querySelectorAll("[data-icon]").forEach(canvas => art.icon(canvas, canvas.dataset.icon));
  let shareNotice = 0;
  $("share-game")?.addEventListener("click", async () => {
    const link = new URL(location.pathname, location.origin);
    if (park) link.searchParams.set("level","2");
    const url = link.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: locationName + " · 街角住民", url });
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      $("share-label").textContent = "试玩链接已复制";
      clearTimeout(shareNotice);
      shareNotice = setTimeout(() => { $("share-label").textContent = "分享试玩链接"; }, 2200);
    } catch {
      window.prompt("复制这个链接，邀请朋友来" + locationName + "试玩。", url);
    }
  });
  const emblem = $("emblem").getContext("2d");
  emblem.scale(2, 2);
  emblem.lineCap = emblem.lineJoin = "round";
  art.path(emblem, "M3 24 L29 10 L59 22 L34 38 Z", "#fff", 2);
  art.path(emblem, "M3 24 L34 37 L34 52 L3 39 Z", "#171717", 2);
  art.path(emblem, "M34 37 L59 22 L59 36 L34 52 Z", "#fff", 2);
  art.path(emblem, "M9 24 L29 14 L52 23 L33 33 Z", "#171717", 1);
  art.character(emblem, "drain", 32, 16, 34, -.09);
  art.path(emblem, "M7 25 L33 36 L56 23 M39 39 l13 -8 M39 43 l8 -5", null, 1.2);

  function placeBox(el, box) {
    const [x, y, w, h] = box;
    el.style.left = (x / width * 100) + "%";
    el.style.top = (y / height * 100) + "%";
    el.style.width = (w / width * 100) + "%";
    el.style.height = (h / height * 100) + "%";
  }

  function faceBox([x, y, size]) {
    return [x - size * .46, y - size * .48, size * .92, size * .96];
  }

  function spotButton(id, label, resident = false) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = resident ? "spot resident-spot" : "spot";
    button.dataset[resident ? "resident" : "object"] = id;
    button.setAttribute("aria-label", label);
    $("hotspots").append(button);
    return button;
  }

  for (const spot of spots) {
    const button = spotButton(spot.id, spot.label);
    placeBox(button, spot.box);
    if (spot.outline) {
      const [x,y,w,h] = spot.box;
      const vertices = spot.outline.map(([px,py]) => (px-x)/w*100 + "% " + (py-y)/h*100 + "%");
      button.style.clipPath = "polygon(" + vertices.join(",") + ")";
      button.style.borderRadius = "0";
    }
    objectButtons.set(spot.id, button);
    const resident = residents[spot.id];
    if (!resident) continue;
    const face = spotButton(spot.id, "与" + resident.name + "打招呼", true);
    placeBox(face, faceBox(resident.at));
    face.hidden = !opened.has(spot.id);
    residentButtons.set(spot.id, face);
  }

  for (const [id, resident] of Object.entries(residents)) {
    const li = document.createElement("li");
    const card = document.createElement("button");
    card.type = "button";
    card.className = "portrait";
    card.dataset.portrait = id;
    const portrait = document.createElement("canvas");
    portrait.width = portrait.height = 144;
    portrait.setAttribute("aria-hidden", "true");
    const c = portrait.getContext("2d");
    c.scale(2, 2);
    c.lineCap = c.lineJoin = "round";
    for (let row = 0; row < 4; row++) {
      const rx = 17 - Math.abs(1.5 - row) * 6;
      for (let x = -rx; x <= rx; x += 3.5) {
        art.oval(c, 36 + x + row % 2, 60 + row * 1.7, .55, .55, "#777");
      }
    }
    art.character(c, id, 35, 35, 68, id === "tin" ? .06 : 0);
    const words = document.createElement("span");
    const name = document.createElement("span");
    name.className = "specimen-name";
    name.textContent = resident.name;
    const habit = document.createElement("span");
    habit.className = "specimen-habit";
    habit.textContent = resident.habit;
    words.append(name, habit);
    const check = document.createElement("span");
    check.className = "box-check";
    check.setAttribute("aria-hidden", "true");
    check.append(glyph("check", 28, "#fff"));
    card.append(portrait, words, check);
    card.addEventListener("click", () => {
      selected = id;
      clearDirection();
      journal();
    });
    li.append(card);
    $("portraits").append(li);
    cards.set(id, card);
  }

  function journal() {
    const count = progress.met.size;
    const complete = count === residentIds.length;
    $("found-count").textContent = count;
    $("tally-label").textContent = complete ? "住民到齐" : "已遇见";
    $("explored").textContent = two(progress.explored.size) + " / " + two(spots.length);
    document.querySelectorAll(".marks i").forEach((mark, index) => mark.classList.toggle("marked", index < count));
    for (const [id, card] of cards) {
      const met = progress.met.has(id);
      card.classList.toggle("met", met);
      card.setAttribute("aria-pressed", String(id === selected));
      card.setAttribute("aria-label", residents[id].name + (met ? "，已遇见，翻看手记" : "，查看线索"));
      card.querySelector(".box-check canvas").hidden = !met;
    }
    let title = "页边手记";
    let note = "翻一张住民画像，读读它留下的线索。";
    directionTarget = null;
    if (selected) {
      const who = residents[selected];
      title = who.name + (progress.met.has(selected) ? "的手记" : "的线索");
      const stop = park?.steps[selected][progress.stages[selected] - 1];
      const moving = !!park && transitions.has(selected);
      if (progress.met.has(selected)) note = who.meeting;
      else note = moving ? stop.note : stop?.settled || who.clue;
      if (!progress.met.has(selected) && !moving) directionTarget = selected;
    } else if (complete) {
      title = locationName + "寻访记";
      const next = spots.find(spot => !progress.explored.has(spot.id));
      if (next) {
        note = (park ? "五位住民都见到了。公园" : "四位住民都见到了。巷") + "里还有 " + (spots.length - progress.explored.size) + " 处动静等你听。";
        directionTarget = next.id;
      } else {
        note = park ? "五张画像，十八处动静。末班车到站，公园的手记收齐了。" : "四张画像，十八处动静。这条巷子的每一页都有了手记。";
      }
    }
    $("margin-title").textContent = title;
    $("margin-text").textContent = note;
    $("direction").hidden = !directionTarget;
    $("next-level").hidden = !!park || !complete;
  }

  function clearDirection() {
    clearTimeout(ringTimeout);
    $("direction-ring").hidden = true;
  }

  function soundButton() {
    const button = $("sound");
    button.setAttribute("aria-pressed", String(progress.sound));
    $("sound-label").textContent = progress.sound ? "声音开" : "声音关";
    art.icon(button.querySelector("canvas"), progress.sound ? "sound" : "mute");
  }

  let audio;
  const tones = {
    leaf: [430, 545, "sine"], drain: [154, 79, "triangle"], tin: [396, 199, "triangle"], bird: [710, 992, "sine"],
    laundry: [230, 320, "sine"], fan: [96, 59, "triangle"], chimney: [155, 250, "sine"],
    lamp: [670, 380, "triangle"], bicycle: [1475, 2190, "sine"], awning: [320, 165, "triangle"],
    fish: [330, 105, "sine"], canal: [330, 540, "sine"], tank: [116, 83, "sine"], cone: [184, 115, "triangle"],
    crate: [290, 145, "triangle"], curtain: [340, 490, "sine"], tap: [970, 530, "sine"], flowers: [720, 860, "sine"],
    meet: [660, 990, "sine"]
  };

  function play(id) {
    if (!progress.sound) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    try {
      audio ||= new Audio();
      if (audio.state === "suspended") audio.resume().catch(() => {});
      const [a, b, type] = park?.sounds[id] || tones[id];
      [a, b].forEach((hz, i) => {
        const osc = audio.createOscillator();
        const gain = audio.createGain();
        const at = audio.currentTime + i * .105;
        const end = at + (id === "bicycle" || id === "tank" ? .46 : .23);
        osc.type = type;
        osc.frequency.setValueAtTime(hz, at);
        if (id === "slide") osc.frequency.exponentialRampToValueAtTime(hz * .52, end);
        gain.gain.setValueAtTime(.0001, at);
        gain.gain.exponentialRampToValueAtTime(.064, at + .009);
        gain.gain.exponentialRampToValueAtTime(.0001, end);
        osc.connect(gain).connect(audio.destination);
        osc.onended = () => { osc.disconnect(); gain.disconnect(); };
        osc.start(at);
        osc.stop(end + .01);
      });
    } catch { /* Visual responses also work in a muted browser. */ }
  }

  $("sound").addEventListener("click", () => {
    progress.sound = !progress.sound;
    try { localStorage.setItem(soundKey, progress.sound ? "on" : "off"); } catch { /* Session only. */ }
    soundButton();
    save();
    play("meet");
  });

  const levels = [1, 1.5, 2, 3];
  let zoom = 1;
  let offsetX = 0;
  let offsetY = 0;
  let previousWidth = 0;
  let echoPoint = null;

  function positionEcho() {
    if (!echoPoint || $("echo").hidden) return;
    const w = viewport.clientWidth;
    const h = viewport.clientHeight;
    const x = echoPoint[0] / width * w * zoom + offsetX;
    const y = echoPoint[1] / height * h * zoom + offsetY;
    const visible = x > -4 && x < w + 4 && y > -4 && y < h + 4;
    $("echo").style.visibility = visible ? "visible" : "hidden";
    $("echo").style.left = clamp(x, 35, w - 35) + "px";
    $("echo").style.top = clamp(y - 3, 33, h - 3) + "px";
  }

  function applyView() {
    const w = viewport.clientWidth;
    const h = viewport.clientHeight;
    offsetX = clamp(offsetX, w * (1 - zoom), 0);
    offsetY = clamp(offsetY, h * (1 - zoom), 0);
    world.style.transform = "translate(" + offsetX + "px," + offsetY + "px) scale(" + zoom + ")";
    viewport.classList.toggle("magnified", zoom > 1.001);
    $("zoom-reset").textContent = Math.round(zoom * 100) + "%";
    $("zoom-in").disabled = zoom >= 2.999;
    $("zoom-out").disabled = zoom <= 1.001;
    positionEcho();
  }

  function setZoom(value, x = viewport.clientWidth / 2, y = viewport.clientHeight / 2) {
    following = null;
    const next = clamp(value, 1, 3);
    offsetX = x - (x - offsetX) * next / zoom;
    offsetY = y - (y - offsetY) * next / zoom;
    zoom = next;
    applyView();
  }

  function stepZoom(up, x, y) {
    const next = up ? levels.find(level => level > zoom + .001) : levels.slice().reverse().find(level => level < zoom - .001);
    if (next !== undefined) setZoom(next, x, y);
  }

  $("zoom-in").addEventListener("click", () => stepZoom(true));
  $("zoom-out").addEventListener("click", () => stepZoom(false));
  $("zoom-reset").addEventListener("click", () => setZoom(1));
  let wheelTime = -Infinity;
  viewport.addEventListener("wheel", event => {
    if (!event.deltaY) return;
    const up = event.deltaY < 0;
    if ((up && zoom >= 3) || (!up && zoom <= 1)) return;
    event.preventDefault();
    if (performance.now() - wheelTime < 125) return;
    wheelTime = performance.now();
    const rect = viewport.getBoundingClientRect();
    stepZoom(up, event.clientX - rect.left, event.clientY - rect.top);
  }, { passive: false });

  new ResizeObserver(() => {
    const w = viewport.clientWidth;
    if (previousWidth) {
      offsetX *= w / previousWidth;
      offsetY *= w / previousWidth;
    }
    previousWidth = w;
    applyView();
  }).observe(viewport);

  let drag = null;
  let pinch = null;
  let tug = null;
  let suppressClickUntil = 0;
  viewport.addEventListener("pointerdown", event => {
    if (event.button !== 0 || !event.isPrimary || pinch) return;
    // A fresh tap is independent of the click synthesized by the last drag.
    suppressClickUntil = 0;
    const handle = event.target.closest("[data-gesture]");
    if (handle) {
      tug = { id: handle.dataset.resident, kind: handle.dataset.gesture, pointer: event.pointerId,
        x: event.clientX, y: event.clientY, amount: 0, moved: false };
      return;
    }
    if (zoom <= 1) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, ox: offsetX, oy: offsetY, moved: false };
  });
  viewport.addEventListener("pointermove", event => {
    if (tug && tug.pointer === event.pointerId) {
      const dx = event.clientX - tug.x;
      const dy = event.clientY - tug.y;
      if (!tug.moved && Math.hypot(dx,dy) < 4) return;
      if (!tug.moved) viewport.setPointerCapture(event.pointerId);
      tug.moved = true;
      tug.amount = clamp((tug.kind === "pull" ? dy : .86*dx + .5*dy) / 23, 0, 1);
      requestInk();
      return;
    }
    if (!drag || drag.id !== event.pointerId || pinch) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 5) return;
    if (!drag.moved) viewport.setPointerCapture(event.pointerId);
    drag.moved = true;
    following = null;
    viewport.classList.add("dragging");
    offsetX = drag.ox + dx;
    offsetY = drag.oy + dy;
    applyView();
  });

  function endDrag(event) {
    if (tug && tug.pointer === event.pointerId) {
      const released = tug;
      tug = null;
      if (released.moved) {
        if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
        suppressClickUntil = performance.now() + 180;
        if (event.type === "pointerup" && released.amount >= .7) advance(released.id, false, true);
        requestInk();
      }
      return;
    }
    if (!drag || drag.id !== event.pointerId) return;
    if (drag.moved) suppressClickUntil = performance.now() + 180;
    if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
    drag = null;
    viewport.classList.remove("dragging");
  }
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);

  function touchPair(touches) {
    const [a, b] = touches;
    const rect = viewport.getBoundingClientRect();
    return {
      x: (a.clientX + b.clientX) / 2 - rect.left, y: (a.clientY + b.clientY) / 2 - rect.top,
      distance: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)
    };
  }
  viewport.addEventListener("touchstart", event => {
    if (event.touches.length !== 2) return;
    event.preventDefault();
    if (tug) {
      if (viewport.hasPointerCapture(tug.pointer)) viewport.releasePointerCapture(tug.pointer);
      tug = null;
      requestInk();
    }
    drag = null;
    following = null;
    viewport.classList.remove("dragging");
    const p = touchPair(event.touches);
    pinch = { distance: Math.max(p.distance, 1), zoom, wx: (p.x - offsetX) / zoom, wy: (p.y - offsetY) / zoom };
  }, { passive: false });
  viewport.addEventListener("touchmove", event => {
    if (!pinch || event.touches.length !== 2) return;
    event.preventDefault();
    const p = touchPair(event.touches);
    zoom = clamp(pinch.zoom * p.distance / pinch.distance, 1, 3);
    offsetX = p.x - pinch.wx * zoom;
    offsetY = p.y - pinch.wy * zoom;
    applyView();
  }, { passive: false });
  function endPinch(event) {
    if (!pinch || event.touches.length >= 2) return;
    pinch = null;
    suppressClickUntil = performance.now() + 350;
  }
  viewport.addEventListener("touchend", endPinch);
  viewport.addEventListener("touchcancel", endPinch);

  function bubble(text, x, y) {
    const echo = $("echo");
    clearTimeout(echoTimeout);
    echoPoint = [x, y];
    echo.textContent = text;
    echo.hidden = false;
    positionEcho();
    echoTimeout = setTimeout(() => { echo.hidden = true; }, 1150);
  }

  function requestInk() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  function render(now) {
    frame = 0;
    if (!image.complete || !image.naturalWidth) return;
    for (const [id, move] of transitions) {
      const t = reduceMotion.matches ? 1 : clamp((now - move.start) / (move.ms || 520), 0, 1);
      const eased = park ? t : t * t * (3 - 2 * t);
      pose[id] = move.from + (move.to - move.from) * eased;
      if (t >= 1) {
        transitions.delete(id);
        if (park && lastInteraction === id) {
          const stop = park.steps[id][move.to - 1];
          $("field-note").textContent = stop.settled;
          if (stop.arrival) play(stop.arrival);
        }
        if (park && selected === id) journal();
      }
    }
    const visibleMotions = new Map();
    for (const [id, start] of motions) {
      const t = (now - start) / (reduceMotion.matches ? 650 : 1300);
      if (t >= 1) motions.delete(id);
      else visibleMotions.set(id, reduceMotion.matches ? .42 : Math.max(.001, t));
    }
    draw(context, image, pose, visibleMotions, tug);
    if (following) {
      const [x, y] = park.position(following, pose[following]);
      const w = viewport.clientWidth;
      const h = viewport.clientHeight;
      const sx = x / width * w * zoom + offsetX;
      const sy = y / height * h * zoom + offsetY;
      const dx = clamp(sx, w * .17, w * .83) - sx;
      const dy = clamp(sy, h * .18, h * .82) - sy;
      if (dx || dy) { offsetX += dx; offsetY += dy; applyView(); }
      if (!transitions.has(following)) following = null;
    }
    for (const [id, button] of residentButtons) {
      updateTarget(id, button);
      if (keyboardReveal === id && !button.hidden) {
        if (document.activeElement === objectButtons.get(id)) button.focus({ preventScroll: true });
        keyboardReveal = null;
      }
    }
    if (transitions.size || motions.size) requestInk();
  }

  function updateTarget(id, button) {
    if (!park) {
      button.hidden = !opened.has(id) || pose[id] < .82;
      return;
    }
    const stage = progress.stages[id];
    const stop = park.steps[id][stage - 1];
    button.hidden = !stop || transitions.has(id);
    if (button.hidden || button.dataset.stage === String(stage)) return;
    button.dataset.stage = stage;
    if (stop.gesture) button.dataset.gesture = stop.gesture;
    else delete button.dataset.gesture;
    placeBox(button, faceBox(stop.next || residents[id].at));
    button.setAttribute("aria-label", stop.verb || "与" + residents[id].name + "打招呼");
  }

  function syncCovers() {
    for (const id of residentIds) {
      objectButtons.get(id).setAttribute("aria-expanded", String(park ? progress.stages[id] > 0 : opened.has(id)));
      updateTarget(id, residentButtons.get(id));
    }
    if (park) return;
    const lid = spotById.get("drain").box;
    placeBox(objectButtons.get("drain"), opened.has("drain") ? [lid[0] + 64, lid[1] - 5, lid[2], lid[3]] : lid);
  }

  function advance(id, fromKeyboard, atNextStop = false) {
    if (transitions.has(id)) return;
    const route = park.steps[id];
    let stage = progress.stages[id];
    const previous = route[stage - 1];
    const who = residents[id];
    if (stage === route.length) {
      if (!progress.met.has(id)) {
        $("field-note").textContent = previous.settled;
        bubble("在这儿", who.at[0], who.at[1] - 26);
        if (fromKeyboard) residentButtons.get(id).focus();
        return;
      }
      stage = 0;
    } else if (stage && !atNextStop && !previous.repeatAtSource) {
      $("field-note").textContent = previous.settled;
      if (fromKeyboard) residentButtons.get(id).focus();
      return;
    }
    const leg = route[stage];
    const spot = spotById.get(id);
    const [x, y] = stage && previous.next ? previous.next : park.position(id, stage);
    clearDirection();
    progress.explored.add(id);
    if (stage && previous.alsoExplore) progress.explored.add(previous.alsoExplore);
    progress.stages[id] = stage + 1;
    pose[id] = stage;
    transitions.set(id, { from: stage, to: stage + 1, start: performance.now(), ms: leg.ms });
    lastInteraction = id;
    following = zoom > 1 && !reduceMotion.matches ? id : null;
    keyboardReveal = fromKeyboard ? id : null;
    if (fromKeyboard) objectButtons.get(id).focus({ preventScroll: true });
    syncCovers();
    $("field-note").textContent = leg.note;
    bubble(leg.echo || spot.echo, x, y - 20);
    play(leg.sound || id);
    if (progress.met.size === residentIds.length) selected = null;
    journal();
    save();
    requestInk();
  }

  function activate(id, fromKeyboard) {
    const spot = spotById.get(id);
    if (park && residents[id]) {
      advance(id, fromKeyboard);
      return;
    }
    if (spot.receives && !transitions.has(spot.receives)) {
      const stage = progress.stages[spot.receives];
      if (park.steps[spot.receives][stage - 1]?.alsoExplore === id) {
        advance(spot.receives, fromKeyboard, true);
        return;
      }
    }
    lastInteraction = id;
    following = null;
    const [x, y, w, h] = spot.box;
    clearDirection();
    progress.explored.add(id);
    play(id);
    if (residents[id]) {
      const opening = !opened.has(id);
      if (opening) opened.add(id);
      else opened.delete(id);
      transitions.set(id, { from: pose[id], to: Number(opening), start: performance.now() });
      keyboardReveal = fromKeyboard && opening ? id : null;
      syncCovers();
      $("field-note").textContent = opening ? spot.note : spot.label + "又回到了原处。";
    } else {
      motions.set(id, performance.now());
      $("field-note").textContent = spot.note;
    }
    bubble(spot.echo, x + w * .56, y + h * .18);
    if (progress.met.size === residentIds.length) selected = null;
    journal();
    save();
    requestInk();
  }

  function greet(id) {
    if (residentButtons.get(id).hidden) return;
    if (park ? progress.stages[id] !== park.steps[id].length : !opened.has(id)) return;
    lastInteraction = id;
    const who = residents[id];
    const alreadyMet = progress.met.has(id);
    progress.met.add(id);
    progress.explored.add(id);
    selected = progress.met.size === residentIds.length ? null : id;
    clearDirection();
    $("field-note").textContent = alreadyMet ? who.meeting : "遇见了" + who.name + "，已记入寻访手册。";
    if (!alreadyMet && progress.met.size === residentIds.length) $("field-note").textContent = (park ? "五" : "四") + "位住民都见到了，寻访手册收齐了。";
    bubble(alreadyMet ? "又见面了" : "你好呀", who.at[0], who.at[1] - who.at[2] * .42);
    play("meet");
    journal();
    save();
  }

  $("hotspots").addEventListener("click", event => {
    if (event.detail && performance.now() < suppressClickUntil) return;
    const button = event.target.closest(".spot");
    if (!button) return;
    const id = button.dataset.resident;
    if (park && id && progress.stages[id] < park.steps[id].length) advance(id, event.detail === 0, true);
    else if (id) greet(id);
    else activate(button.dataset.object, event.detail === 0);
  });

  $("hotspots").addEventListener("focusin", event => {
    if (zoom <= 1 || !event.target.matches(":focus-visible")) return;
    const box = event.target.getBoundingClientRect();
    const view = viewport.getBoundingClientRect();
    const x = (box.left + box.right) / 2 - view.left;
    const y = (box.top + box.bottom) / 2 - view.top;
    if (x < 10 || x > view.width - 10 || y < 10 || y > view.height - 10) {
      offsetX += view.width / 2 - x;
      offsetY += view.height / 2 - y;
      applyView();
    }
  });

  $("direction").addEventListener("click", () => {
    if (!directionTarget) return;
    const stop = park?.steps[directionTarget]?.[progress.stages[directionTarget] - 1];
    const box = stop ? faceBox(stop.next || residents[directionTarget].at) : spotById.get(directionTarget).box;
    const [x, y, w, h] = box;
    clearDirection();
    setZoom(1);
    const ring = $("direction-ring");
    ring.style.left = clamp((x + w * .5) / width * 100, 9, 91) + "%";
    ring.style.top = clamp((y + h * .5) / height * 100, 9, 91) + "%";
    ring.hidden = false;
    if (viewport.getBoundingClientRect().bottom < 60) viewport.scrollIntoView({ block: "center" });
    ringTimeout = setTimeout(clearDirection, 3000);
  });

  const help = $("help-dialog");
  function helpPage(reset) {
    $("help-title").textContent = reset ? "重新寻访？" : "寻访须知";
    $("help-body").hidden = reset;
    $("restart-body").hidden = !reset;
  }
  $("help-open").addEventListener("click", () => {
    helpPage(false);
    help.showModal();
  });
  $("help-close").addEventListener("click", () => help.close());
  $("help-done").addEventListener("click", () => help.close());
  $("restart-ask").addEventListener("click", () => {
    helpPage(true);
    $("restart-cancel").focus();
  });
  $("restart-cancel").addEventListener("click", () => {
    helpPage(false);
    $("restart-ask").focus();
  });
  $("restart").addEventListener("click", () => {
    progress.met.clear();
    progress.explored.clear();
    opened.clear();
    transitions.clear();
    motions.clear();
    selected = keyboardReveal = null;
    lastInteraction = following = tug = null;
    residentIds.forEach(id => { pose[id] = 0; if (park) progress.stages[id] = 0; });
    clearDirection();
    clearTimeout(echoTimeout);
    $("echo").hidden = true;
    $("field-note").textContent = defaultNote;
    setZoom(1);
    syncCovers();
    journal();
    save();
    requestInk();
    help.close();
  });

  journal();
  soundButton();
  syncCovers();
  applyView();
  image.addEventListener("load", requestInk);
  requestInk();
})();
