'use strict';

// node render.cjs             render and mux the full 10-second film
// node render.cjs 29 80 96    export the chosen canvas frames losslessly
const { chromium } = require('playwright');
const { access, mkdir, readFile, rename, writeFile } = require('node:fs/promises');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const { pipeline } = require('node:stream/promises');

const fps = 30, count = 300, output = 'REWIND-v4.mp4';
const picture = '.render/picture.mp4', audio = 'audio.m4a';
const args = process.argv.slice(2);
process.chdir(__dirname);

async function openPage(browser, html) {
  const page = await browser.newPage({ offline: true, viewport: { width: 1440, height: 1080 } });
  page.on('pageerror', err => console.error(err.message));
  page.on('console', msg => { if (msg.type() === 'error') console.error(msg.text()); });
  await page.evaluate(() => { window.captureMode = true; });
  await page.setContent(html, { waitUntil: 'load' });
  await page.waitForFunction(() => typeof window.shot === 'function', null, { polling: 50, timeout: 10000 });
  await page.evaluate(() => document.fonts.ready.then(() => true));
  return page;
}

async function capture(page, frame) {
  const png = await page.evaluate(f => {
    const canvas = window.shot(f);
    if (!(canvas instanceof HTMLCanvasElement) || canvas.width !== 720 || canvas.height !== 960)
      throw new Error('Frame ' + f + ' must be a 720 × 960 canvas');
    const gl = canvas.getContext('webgl2');
    if (gl && gl.isContextLost()) throw new Error('WebGL context lost at frame ' + f);
    const image = canvas.toDataURL('image/png');
    if (!image.startsWith('data:image/png;base64,')) throw new Error('Canvas export failed at frame ' + f);
    return image.slice(22);
  }, frame);
  return Buffer.from(png, 'base64');
}

// Keep at most one frame per page in flight. Always emit in timeline order.
async function* render(pages, ids) {
  for (let i = 0; i < ids.length; i += pages.length) {
    const batch = ids.slice(i, i + pages.length);
    const pngs = await Promise.all(batch.map((f, index) => capture(pages[index], f)));
    for (let j = 0; j < batch.length; j++) {
      yield pngs[j];
      if (ids.length === count && (batch[j] + 1) % fps === 0)
        console.log('Rendered ' + (batch[j] + 1) + '/' + count);
    }
  }
}

async function ffmpeg(options, frames) {
  const child = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...options],
    { stdio: [frames ? 'pipe' : 'ignore', 'ignore', 'inherit'] });
  try {
    const [[code, signal]] = await Promise.all([
      once(child, 'close'), frames && pipeline(frames, child.stdin)
    ]);
    if (code !== 0) throw new Error('ffmpeg exited with ' + (signal || code));
  } finally {
    if (child.exitCode === null && !child.signalCode) child.kill();
  }
}

async function main() {
  if (args.some(x => !/^\d+$/.test(x) || Number(x) >= count))
    throw new Error('Expected integer frame numbers from 0 to 299, or no arguments for the complete film');
  const ids = args.length ? args.map(Number) : Array.from({ length: count }, (_, i) => i);
  const workers = Math.min(ids.length, process.env.REWIND_WORKERS === '1' ? 1 : 2);
  const html = await readFile('film.html', 'utf8');
  if (!args.length) await access(audio);
  await mkdir('.render', { recursive: true });
  const browser = await chromium.launch({
    headless: true, executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
  });
  try {
    const pages = await Promise.all(Array.from({ length: workers }, () => openPage(browser, html)));
    const frames = render(pages, ids);
    if (args.length) {
      let i = 0;
      for await (const png of frames) {
        const name = '.render/F' + String(ids[i++]).padStart(3, '0') + '.png';
        await writeFile(name, png);
        console.log(name);
      }
      return;
    }
    await ffmpeg([
      '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-threads', '2', '-i', 'pipe:0',
      '-an', '-vf', 'scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p',
      '-c:v', 'libx264', '-crf', '12', '-preset', 'veryfast', '-threads', '2',
      '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', picture
    ], frames);
  } finally {
    await browser.close();
  }
  // Copy the AAC packets unchanged. Only replace a previous film after a successful mux.
  await ffmpeg(['-i', picture, '-i', audio, '-map', '0:v:0', '-map', '1:a:0', '-c', 'copy',
    '-movflags', '+faststart', '.render/mux.mp4']);
  await rename('.render/mux.mp4', output);
  console.log(output);
}

main().catch(error => { console.error(error); process.exitCode = 1; });
