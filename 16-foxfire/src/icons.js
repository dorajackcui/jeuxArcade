const paths = {
  crane:'<g stroke-width="1.5"><path d="m2 6 7 1c1-4 7-5 9-1 3 6-7 7-4 11 1 2 5 2 8 1l-4 3c-6 1-11-2-10-7 .4-2 3-4 5-5L9 9Z"/><circle cx="13" cy="6.8" r=".7" fill="currentColor"/></g>',
  stag:'<g stroke-width="1.55"><path d="M9 10Q2 9 3 2m3 7L2 7m5 1L6 3m9 7q7-1 6-8m-3 7 4-2m-5 1 1-5M9 11l3-1 3 1 5-1-3 4-3 7-2 1-2-1-3-7-3-4ZM9 14l1 1m5-1-1 1m-3 4h2"/></g>',
  raven:'<g stroke-width="1.5"><path d="m2 12 5-4c0-6 10-7 12 0l1 7 2 5-5-2 1 3-7-2c-4-1-5-4-5-8Z"/><path d="m6 11 4-1-3-2m5-1 4 1-2 1Zm-3 6 3 3m1-3 2 2"/></g>',
  trail:'<path d="m2 18 6-10 3.2 4.7L15.5 5 22 18H2Zm10-7 3.5 1 2.5-2M6 12l2 .7 1.8-1M5 21h14"/><circle cx="5" cy="5" r="2"/>',
  lamp:'<path d="M9 3h6m-5-2v3m4-3v3M7 5q-8 6 0 13h10q8-7 0-13ZM11 5C7 9 7 14 11 18m2-13c4 4 4 9 0 13M8 20h8m-4 0v3"/>',
  frost:'<path d="M12 2v20M3 7l18 10M3 17 21 7M8 4l4 3 4-3M8 20l4-3 4 3M3 11l4-1-1-5M18 19l-1-5 4-1M6 19l1-5-4-1M21 11l-4-1 1-5"/>',
  flow:'<path d="M2 6c5 7 15-7 20 0M2 12c5 7 15-7 20 0M2 18c5 7 15-7 20 0"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
  undo:'<path d="M3 10h11a6 6 0 0 1 0 12H9M3 10l6-6m-6 6 6 6"/>',
  book: '<path d="M12 6.3C9.7 4.4 6 3.7 2 4.4v14c3.5-.8 7 0 10 1.8 3-1.8 6.5-2.6 10-1.8v-14c-4-.7-7.7 0-10 1.9v13.9M5.4 8.8l3.3.8m-3.3 3 3.3.8m6.6-3.8 3.3-.8m-3.3 4.6 3.3-.8"/>',
  scroll: '<path d="M6 4h12a2 2 0 0 1 2 2v3h-4M6 4a2 2 0 0 1 2 2v11H3v1.5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6a2 2 0 1 1 4 0v3M6 4a2 2 0 0 0-2 2v3h4m0 8v1.5a2 2 0 0 1-2 2m5-12h3m-3 4h3"/>',
  sound: '<path d="M3 9h4l5-4.5v15L7 15H3ZM15.5 8.5a5 5 0 0 1 0 7M18 5.2a9.1 9.1 0 0 1 0 13.6"/>',
  mute: '<path d="M3 9h4l5-4.5v15L7 15H3ZM16 10l5 5m0-5-5 5"/>',
  settings: '<path d="M9.7 2.5h4.6l.6 2.4 1.8 1.2 2.4-.7 2.3 3.9-1.7 1.8v2l1.7 1.8-2.3 3.9-2.4-.7-1.8 1.1-.6 2.4H9.7l-.6-2.4-1.8-1.1-2.4.7-2.3-3.9L4.3 13v-2L2.6 9.3l2.3-3.9 2.4.7 1.8-1.2z"/><circle cx="12" cy="12" r="3.4"/>',
  close: '<path d="M5 5l14 14M19 5 5 19"/>',
  prev: '<path d="M16 4 8 12l8 8M11 8l-4 4 4 4"/>',
  next: '<path d="m8 4 8 8-8 8m5-12 4 4-4 4"/>',
  palm: '<g stroke-width="1.35"><path d="M11 10c-4.5-.8-4-4.4-1.7-6.9-.1 1 .3 1.9.9 2.3C10 3 12.6 1.8 12.5.5c3.9 3.5 4.4 7.7.9 9.3 1.1-1.5-.3-3-1-3.5-.1 1.3-1.7 2-1.4 3.7Z" fill="currentColor" stroke="none"/><path d="m2 14 3-2 3 1 6-.3c2.3-.1 2.6 2.1.3 2.8L10 16.7m5.3-1.7 4.8-3.8c1.5-1.1 2.8.5 1.4 1.9l-6 6-7.9.7L5 22M1.3 14.1l4.6 7.4"/></g>',
  fox: '<g stroke-width="1.35"><path d="M12 21.7c-3.1-2.5-5.1-5.1-8.7-6.6-1.2-2.3-.5-4.1-.1-5.7L1.8 2.2c2.2.5 5.2 2.2 7.3 4.4 1.9-.8 3.9-.8 5.8 0 2.1-2.2 5.1-3.9 7.3-4.4l-1.4 7.2c.4 1.6 1.1 3.4-.1 5.7-3.6 1.5-5.6 4.1-8.7 6.6Z"/><path d="m4.8 11.5 5 3.5q-3.5.3-5-3.5Zm14.4 0-5 3.5q3.5.3 5-3.5ZM12 7.8l1.4 2.6-1.4 2.2-1.4-2.2ZM10 17.8h4l-2 2.5Z" stroke="none" fill="currentColor"/></g>',
  full: '<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  restart: '<path d="M4 10a8.5 8.5 0 1 1 .7 6M4 4v6h6"/>',
  replay: '<path d="M5.8 5h12.4v14H5.8zM9 2h12v14M3 8v14h12M10 9l4 3-4 3z"/>',
  star: '<path d="m12 0 2.4 8.6L21 5l-4.2 6L24 13l-7.5 1.6L20 21l-6-4-2 7-2-7-6 4 3.5-6.4L0 13l7.2-2L3 5l6.6 3.6z" stroke="none" fill="currentColor"/>',
  point: '<path d="M12 0c1.2 7.2 2.5 9.5 11 12-8.5 2.5-9.8 4.8-11 12C10.8 16.8 9.5 14.5 1 12 9.5 9.5 10.8 7.2 12 0Z" fill="currentColor" stroke="none"/>'
};
export const icon = name => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || ''}</svg>`;
export const flourish = (reverse=false) => `<svg aria-hidden="true" class="flourish${reverse?' reverse':''}" viewBox="0 0 110 22" fill="none" stroke="currentColor" stroke-linecap="round"><path d="M1 11h91m-19 0 8-6 8 6-8 6-8-6M53 11c11 0 15-10 26-8-5 0-8 5-9 8 1 3 4 8 9 8-11 2-15-8-26-8Zm39 0 7-7 7 7-7 7z"/><path d="M94 11l5-3 5 3-5 3z" stroke="none" fill="currentColor"/></svg>`;
export const sprite = (name, extra='') => `<i class="sprite ${name} ${extra}" aria-hidden="true"></i>`;
