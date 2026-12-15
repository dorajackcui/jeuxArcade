// Each relief is part of an actual playable film sample. No cosmetic layer.
function makeAlbum(read, save, films, choose) {
  const $ = id => document.getElementById(id);
  const tray = $('album');
  const totalFor = key => Math.max(0, Math.floor(Number(read(key)) || 0));
  // Old saves only recorded a lifetime total. Do not guess which films
  // those players completed before per-film tracking became available.
  let completed = totalFor('cleared');
  const relief = {
    jelly: '<path d="M50 29C46 38 35 46 35 56A15 15 0 1 0 65 56C65 46 54 38 50 29Z" fill="currentColor"/><path d="M42 56Q43 62 48 63" stroke="#a598df" stroke-width="3.8"/>',
    gold: '<circle cx="50" cy="50" r="6" fill="currentColor"/><circle cx="50" cy="50" r="16" stroke-width="4.5"/><circle cx="50" cy="50" r="26" stroke-width="3"/>',
    overtime: '<path d="M50 51C43 43 39 39 34 39A12 12 0 1 0 34 63C39 63 43 59 50 51C57 43 61 39 66 39A12 12 0 1 1 66 63C61 63 57 59 50 51Z"/>',
    finale: '<circle cx="50" cy="51" r="21" stroke-width="5.5"/><path d="M50 39V51L60 57" stroke-width="5.5"/>'
  };
  const samples = Object.entries(films).map(([key,[title,detail,material]]) => {
    const button = document.createElement('button');
    button.className='choice';
    button.dataset.type=key;
    const group = document.createElement('span');
    group.className='sample';
    group.setAttribute('aria-hidden','true');
    for (let j=0;j<(key==='mini' ? 4 : 1);j++) {
      const dome = document.createElement('i');
      swatch(dome,material);
      group.append(dome);
    }
    if (relief[key]) {
      group.insertAdjacentHTML('beforeend','<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">'+relief[key]+'</svg>');
    }
    button.append(group);
    button.addEventListener('click', () => {
      tray.close();
      choose(key);
    });
    $('options').append(button);
    return {key,button,title,detail,amount:totalFor('played.'+key)};
  });

  function refresh(current) {
    $('completed').textContent=completed;
    for (const {key,button,title,detail,amount} of samples) {
      button.setAttribute('aria-pressed',key===current);
      button.setAttribute('aria-label',title+'，'+detail+'，已完成 '+amount+' 张');
    }
  }
  $('book').addEventListener('click',() => {
    tray.showModal();
    tray.scrollTop=0;
  });
  tray.querySelector('.close').addEventListener('click', () => tray.close());
  tray.addEventListener('click', event => {
    if (event.target!==tray) return;
    const r=tray.getBoundingClientRect();
    const {clientX:x,clientY:y}=event;
    if (x<r.left || x>r.right || y<r.top || y>r.bottom) tray.close();
  });
  return {
    refresh,
    complete(type) {
      const sample=samples.find(item=>item.key===type);
      save('played.'+type,++sample.amount);
      save('cleared',++completed);
      refresh(type);
    }
  };
}
