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
    peek: '<g transform="translate(19 21) scale(1.72)" stroke-width="3.2">' +
      '<path d="M6 23C-4 31 40 31 30 23M4.9 9.1L7.1 11.1M18 3V5.8M31 9.1L28.9 11.1"/>' +
      '<path stroke="none" fill="currentColor" fill-rule="evenodd" d="M9.2 21C9.2 8.8 26.8 8.8 26.8 21Q26.7 24 18 24Q9.3 24 9.2 21M12.5 18.8C12 20.4 13.9 21 15 19.4C15.7 18.3 16.2 18 17 17.6C18.6 16.5 17.6 14.6 15.6 15.4C14 16 12.9 17.4 12.5 18.8Z"/></g>'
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
      const history=key==='peek' ? '' : '，已完成 '+amount+' 张';
      button.setAttribute('aria-label',title+'，'+detail+history);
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
