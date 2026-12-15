// Write one offline copy to stdout. The normal index.html needs no build.
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const read = file => readFileSync(resolve(__dirname, '..', file), 'utf8');
function data(file) {
  const type = file.endsWith('.webp') ? 'webp' : 'svg+xml';
  const bytes = readFileSync(resolve(__dirname,'..',file));
  return 'data:image/' + type + ';base64,' + bytes.toString('base64');
}
const scripts = [];
const html = read('index.html')
  .replace('<link rel="stylesheet" href="style.css">', () => '<style>\n' + read('style.css') + '</style>')
  .replace(/"art\/[\w-]+\.(?:svg|webp)"/g, file => '"' + data(file.slice(1,-1)) + '"')
  .replace(/  <script defer src="([\w-]+\.js)"><\/script>\n/g, (_, file) => {
    scripts.push('<script>\n' + read(file) + '</script>');
    return '';
  })
  .replace('</body>', () => scripts.join('\n') + '\n</body>');
process.stdout.write(html);
