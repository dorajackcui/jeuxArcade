(() => {
  const byId = id => document.getElementById(id);
  const board = byId('board'), ghost = byId('ghost'), samples = byId('samples');
  const controls = document.querySelectorAll('input:not([type=file])');
  const modes = {
    draw: '在画面上直接画线，或选「空白」从头画。',
    track: '从左向右画一条线，字会沿着这条线排列。',
    erase: '点按或划过要移除的笔画。要去掉文字，可清空文字框。'
  };
  const baseline = [[74,684],[726,684]];
  const blank = {lines:[],track:[[74,400],[726,400]],title:'',paper:'#efe8d8',ink:'#282921'};
  const presets = {...RillExamples,blank};
  const history = [], future = [];
  let current = {...Rill.defaults, ...presets.ocean, id:'ocean'};
  let tool, drawing, timer, scheduled, lastControl;

  function notify(text) {
    clearTimeout(timer);
    byId('notice').textContent = text;
    timer = setTimeout(() => byId('notice').textContent='',3800);
  }

  function setMode(mode) {
    tool = mode;
    for (const b of document.querySelectorAll('[data-tool]')) {
      b.setAttribute('aria-pressed', b.dataset.tool === mode);
    }
    byId('note').textContent = modes[mode];
  }

  function update() {
    for (const input of controls) {
      const val = current[input.id];
      if (input.value !== String(val)) input.value = val;
      if (input.type === 'range') {
        input.style.setProperty('--level', (val-input.min)/(input.max-input.min)*100 + '%');
        document.querySelector('output[for="'+input.id+'"]').value = val;
      }
    }
    for (const b of samples.children) b.setAttribute('aria-pressed', b.dataset.id === current.id);
    byId('undo').disabled = !history.length;
    byId('redo').disabled = !future.length;
    byId('font-note').textContent = /[^ -~]/u.test(current.title)
      ? '中文等字符取自本机字体，导出时转成线条。'
      : 'Rill 字体含英文、数字和标点。文字过长会自动缩小。';
    cancelAnimationFrame(scheduled);
    scheduled = requestAnimationFrame(() => {
      byId('art').innerHTML = Rill.render(current,current);
    });
  }

  function edit(patch, control) {
    if (!control || lastControl !== control) {
      history.push(current);
      if (history.length > 60) history.shift();
    }
    lastControl = control;
    future.length = 0;
    current = {...current,...patch};
    update();
  }

  function travel(from,to) {
    if (!from.length) return;
    lastControl = null;
    to.push(current);
    current = from.pop();
    update();
  }
  byId('undo').onclick = () => travel(history,future);
  byId('redo').onclick = () => travel(future,history);
  window.addEventListener('keydown', e => {
    if (e.target.matches('input') || !(e.metaKey||e.ctrlKey) || e.key.toLowerCase()!=='z') return;
    e.preventDefault();
    byId(e.shiftKey ? 'redo' : 'undo').click();
  });

  for (const input of controls) {
    input.oninput = () => edit({[input.id]:input.type==='range' ? +input.value : input.value},input);
    input.onchange = input.onblur = () => lastControl = null;
  }
  for (const button of document.querySelectorAll('[data-tool]')) {
    button.onclick = () => setMode(button.dataset.tool);
  }
  for (const [id,scene] of Object.entries(RillExamples)) {
    const button = document.createElement('button');
    button.dataset.id = id;
    button.setAttribute('aria-label',scene.label);
    button.title = scene.label;
    button.innerHTML = Rill.render(scene,{...scene,weight:8,grain:0,gaps:0});
    samples.insertBefore(button,samples.lastElementChild);
  }
  for (const button of samples.children) {
    button.onclick = () => {
      const id = button.dataset.id;
      edit({...presets[id],id});
      setMode('draw');
    };
  }

  byId('native').onclick = () => edit({track:presets[current.id]?.track || baseline});
  byId('flat').onclick = () => edit({track:baseline});
  byId('reset').onclick = () => {
    const {weight,grain,gaps,padding} = Rill.defaults;
    edit({weight,grain,gaps,padding});
  };
  byId('import').onclick = () => byId('file').click();
  byId('file').onchange = async e => {
    const file = e.target.files[0];
    if (!file) return;
    e.target.value = '';
    try {
      const lines = Rill.readSVG(await file.text());
      edit({lines,id:'import',track:baseline,title:''});
      setMode('draw');
      notify('已提取 SVG 轮廓。可以加字或继续画。');
    } catch (err) { notify(err.message); }
  };

  function point(e) {
    const bounds = board.getBoundingClientRect();
    return [e.clientX-bounds.left,e.clientY-bounds.top].map(x=>Math.max(0,Math.min(800,x/bounds.width*800)));
  }
  board.onpointerdown = e => {
    if (drawing || e.button !== 0) return;
    board.setPointerCapture(e.pointerId);
    drawing = {pointer:e.pointerId, points:[point(e)]};
    ghost.setAttribute('stroke',tool === 'erase' ? current.paper : current.ink);
    ghost.setAttribute('stroke-width',tool === 'erase' ? 22 : current.weight);
    ghost.setAttribute('stroke-dasharray',tool === 'track' ? '8 9' : 'none');
  };
  board.onpointermove = e => {
    if (drawing?.pointer !== e.pointerId) return;
    drawing.points.push(point(e));
    ghost.setAttribute('points',drawing.points.join(' '));
  };
  function cancel() {
    ghost.removeAttribute('points');
    drawing = null;
  }
  board.onpointercancel = cancel;
  board.onpointerup = e => {
    if (drawing?.pointer !== e.pointerId) return;
    const points = [...drawing.points,point(e)];
    cancel();
    if (tool === 'erase') {
      const trace = Rill.measure(points);
      const targets = [];
      for (let i=0; i<=trace.length; i+=4) targets.push(trace.at(i));
      const lines = current.lines.filter(line => {
        const pen = Rill.measure(line);
        for (let i=0; i<=pen.length; i+=4) {
          const [x,y] = pen.at(i);
          if (targets.some(([u,v])=>(x-u)**2+(y-v)**2<144)) return false;
        }
        return true;
      });
      if (lines.length !== current.lines.length) edit({lines});
      return;
    }
    const clean = Rill.simplify(points,tool === 'track' ? 5 : 1.7);
    const line = Rill.smooth(Rill.smooth(clean));
    if (tool === 'draw') {
      if (Rill.measure(line).length < 2) line.push([line[0][0]+1.4,line[0][1]]);
      edit({lines:[...current.lines,line]});
      return;
    }
    if (Rill.measure(line).length < 40) return notify('请画一条长一点的排字线。');
    if (line[0][0]>line.at(-1)[0]) line.reverse();
    edit({track:line});
    if (!current.title.trim()) {
      byId('title').focus();
      notify('路径已记录，请输入文字。');
    }
  };

  async function save(format) {
    const url = URL.createObjectURL(new Blob([Rill.render(current,current)],{type:'image/svg+xml'}));
    const link = document.createElement('a');
    link.download = 'Rill-'+current.id+'.'+format;
    link.href = url;
    try {
      if (format === 'png') {
        const img = new Image();
        img.src = url;
        await img.decode();
        const canvas = document.createElement('canvas');
        canvas.width=canvas.height=1600;
        canvas.getContext('2d').drawImage(img,0,0);
        link.href = canvas.toDataURL();
      }
      link.click();
    } catch { notify('导出失败，请尝试 SVG 格式。'); }
    finally { setTimeout(()=>URL.revokeObjectURL(url),10000); }
  }
  for (const format of ['svg','png']) byId(format).onclick = () => save(format);
  setMode('draw');
  update();
})();
