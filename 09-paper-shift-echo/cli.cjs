const {session} = require('./game.js')
const fs = require('node:fs')
const path = require('node:path')
const readline = require('node:readline')
const {parseArgs} = require('node:util')

function format(v) {
  const info = ['第 ' + v.day + ' 趟', v.time, v.weather, v.place, '口袋  ' + (v.objects.join('、') || '空')]
  const rows = v.choices.map(c => '[' + c.number + '] ' + c.label +
    (c.disabled ? '  (' + c.status + ')' : c.minutes ? '  +' + c.minutes : ''))
  return ['\n' + info.join('  /  '), v.last && '> ' + v.last, v.message,
    v.end ? '「' + v.end + '」' : v.description, '', ...rows, ''].filter(x => x !== '').join('\n')
}

function main() {
  const {values, positionals} = parseArgs({allowPositionals: true, options: {
    session: {type: 'string'}, json: {type: 'boolean'}, log: {type: 'boolean'},
    note: {type: 'string'}, replay: {type: 'string'}
  }})
  const id = values.session
  if (id !== undefined && !/^[a-zA-Z0-9_-]{1,64}$/.test(id)) throw new Error('请用字母、数字、横线或下划线命名试玩。')
  const file = id && path.join(__dirname, '.sessions', id + '.json')
  const load = values.replay || (file && fs.existsSync(file) && file)
  const game = session(load ? JSON.parse(fs.readFileSync(load, 'utf8')) : undefined)
  if (values.replay && file && fs.existsSync(file)) throw new Error('请用新的试玩名导入记录。')
  function show(log) {
    if (log || values.json) console.log(JSON.stringify(log ? game.save() : game.view(), null, 2))
    else console.log(format(game.view()))
  }
  if (file || values.json || values.log || positionals.length || values.replay || values.note !== undefined) {
    if (values.note !== undefined) game.play({note: values.note})
    for (const n of positionals) game.play(n)
    if (file && (positionals.length || values.note !== undefined || values.replay)) {
      fs.mkdirSync(path.dirname(file), {recursive:true})
      fs.writeFileSync(file, JSON.stringify(game.save(), null, 2))
    }
    show(values.log)
    return
  }

  const rl = readline.createInterface({input: process.stdin, output: process.stdout})
  console.log('请勿揭下   /   输入编号，+ 表示经过的分钟数。输入 ? 查看记录，q 退出。')
  show()
  rl.on('line', line => {
    if (line === 'q') return rl.close()
    if (line === '?') return show(true)
    try {
      game.play(line)
      show()
    } catch (e) { console.error(e.message) }
  })
}
try { main() } catch (e) { console.error(e.message); process.exitCode = 1 }
