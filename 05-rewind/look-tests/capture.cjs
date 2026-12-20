'use strict';

// node capture.cjs page.html output/prefix- still
// node capture.cjs page.html output/preview motion
const { chromium } = require('playwright');
const { readFile, writeFile, mkdir } = require('node:fs/promises');
const { dirname } = require('node:path');
const { spawn } = require('node:child_process');
const { pipeline } = require('node:stream/promises');
const { once } = require('node:events');

const [file, prefix, mode] = process.argv.slice(2);
const ids = [0, 1, 2], fps = 24, length = fps * 2.5;

async function frame(page, id, stage, seconds) {
  const data = await page.evaluate(([i, s, t]) => {
    const canvas = window.shot(i, s, t);
    if (!(canvas instanceof HTMLCanvasElement) || canvas.width !== 720 || canvas.height !== 960)
      throw new Error('shot() must return a 720 × 960 canvas');
    const png = canvas.toDataURL('image/png');
    if (!png.startsWith('data:image/png;base64,')) throw new Error('Canvas export failed');
    return png.slice(22);
  }, [id, stage, seconds]);
  return Buffer.from(data, 'base64');
}

async function* frames(page) {
  for (const id of ids) {
    for (let i = 0; i < length; i++) yield await frame(page, id, 3, i / fps);
    console.log('Rendered', (id + 1) * length, '/', ids.length * length, 'frames');
  }
}

async function movie(page) {
  const output = prefix + '.mp4';
  const encoder = spawn('ffmpeg', [
    '-hide_banner', '-loglevel', 'error', '-y',
    '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-threads', '2', '-i', 'pipe:0',
    '-an', '-vf', 'scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p',
    '-c:v', 'libx264', '-crf', '12', '-preset', 'veryfast', '-threads', '2',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-movflags', '+faststart', output
  ], { stdio: ['pipe', 'ignore', 'inherit'] });
  try {
    const [[code, signal]] = await Promise.all([
      once(encoder, 'close'), pipeline(frames(page), encoder.stdin)
    ]);
    if (code !== 0) throw new Error('ffmpeg failed with ' + (signal || code));
    console.log(output);
  } finally {
    if (encoder.exitCode === null && !encoder.signalCode) encoder.kill();
  }
}

async function main() {
  if (!file || prefix === undefined || !['still', 'motion'].includes(mode))
    throw new Error('Usage: node capture.cjs <html> <prefix> still|motion');
  const html = await readFile(file, 'utf8');
  await mkdir(dirname(prefix + (mode === 'motion' ? '.mp4' : '0-0.png')), { recursive: true });
  const browser = await chromium.launch({
    headless: true, executablePath: '/usr/bin/chromium',
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
  });
  try {
    const page = await browser.newPage({ offline: true, viewport: { width: 1440, height: 1080 } });
    page.on('pageerror', err => console.error(err.message));
    page.on('console', msg => { if (msg.type() === 'error') console.error(msg.text()); });
    await page.evaluate(() => { window.captureMode = true; });
    await page.setContent(html, { waitUntil: 'load' });
    await page.waitForFunction(() => typeof window.shot === 'function', null, { polling: 50, timeout: 10000 });
    if (mode === 'motion') return await movie(page);
    for (const id of ids) for (let s = 0; s < 4; s++) {
      const name = prefix + id + '-' + s + '.png';
      await writeFile(name, await frame(page, id, s, 0.6));
      console.log(name);
    }
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
