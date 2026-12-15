// Rounded debossed figures use the sheet coordinate system. Only the last
// dimple holds a number, so the eye can stay on the next unpressed dome.
function makeStreak(still) {
  const pocket = document.getElementById('imprint');
  const mark = document.getElementById('streak');
  const figures = [
    'M0 -15C-12 -15 -13 15 0 15C12 15 13 -15 0 -15Z',
    'M-7 -8L1 -15V15',
    'M-9 -7C-7 -19 11 -17 9 -6Q8 0 -9 14H10',
    'M-9 -10C-3 -20 17 -13 5 -3L-1 -1C15 0 9 21 -8 13',
    'M2 -15L-10 5H10M5 -5V15',
    'M9 -14H-6L-8 -1C10 -10 15 18 -3 15L-9 12',
    'M6 -15C-5 -13 -13 4 -7 12C-3 18 11 16 9 5C8 -2 1 -6 -8 2',
    'M-9 -14H10Q-1 0 -4 15',
    'M0 0C-12 -1 -11 -15 0 -15C11 -15 11 -2 0 0C-12 0 -13 15 0 15C12 15 13 0 0 0Z',
    'M-6 15C4 11 14 -5 6 -13C1 -18 -10 -14 -9 -5C-9 3 1 6 8 -1'
  ];
  let settle, fade, index = -1;

  function layout(cols) {
    pocket.style.setProperty('--col',index % cols);
    pocket.style.setProperty('--line',Math.floor(index/cols));
  }
  function clear() {
    clearTimeout(settle);
    clearTimeout(fade);
    index = -1;
    pocket.hidden = true;
    pocket.classList.remove('fading');
  }
  function hit(i,n,cols,record) {
    clear();
    if (n<3) return;
    index = i;
    layout(cols);
    // Give a swipe time to finish. A lightning chain has only one imprint.
    settle = setTimeout(() => {
      const digits = String(n);
      const scale = Math.min(1.03, 64/(digits.length*30-6));
      mark.setAttribute('transform','translate(50 51) rotate(-5) scale('+scale+') skewX(-8)');
      mark.replaceChildren(...Array.from(digits, (digit,j) => {
        const path = document.createElementNS('http://www.w3.org/2000/svg','path');
        path.setAttribute('d', figures[Number(digit)]);
        path.setAttribute('transform','translate('+((j-(digits.length-1)/2)*30)+' 0)');
        return path;
      }));
      pocket.dataset.count = digits;
      pocket.classList.toggle('record',record);
      pocket.hidden = false;
    }, still.matches ? 75 : 142);
    if (!still.matches) fade = setTimeout(()=>pocket.classList.add('fading'),980);
  }
  return {hit,layout,clear};
}
