// The browser and terminal use the same numbered menus. Only view() is public to players.
const PaperShift = (() => {
  const places = { stop: '槐树站', yard: '洗衣坪', bank: '河堤', lab: '放映间', press: '印刷车间' }
  const key = '黄铜钥匙', crank = '折叠摇把', coin = '半月币', ticket = '单程票'
  const time = s => (15 + Math.floor(s.turn / 6)) + ':' + String(s.turn % 6 * 10).padStart(2, '0')
  const weather = s => s.turn >= 24 ? '雨夜' : s.turn >= 18 ? '黄昏' : '晴'
  // Only passages stay open. Everything you can pick up must be obtainable again.
  const fresh = ({day = 0, open = false, door = false} = {}) => ({
    day: day + 1, open, door, turn: 0, here: 'stop', focus: '', bag: [], paper: {}, used: new Set(), power: true,
    last: '', end: '', message: day === 0
      ? '你跳下空巴士。工装口袋里有一张便条。「请把街上的传单撕干净。谢谢。」'
      : '又是这班空巴士。口袋里的便条没有变，街上的纸也都回来了。' +
        (open ? '可那架铁梯还在。' : door ? '远处的卷帘门还开着。' : '')
  })
  const finish = (s, name, message) => {
    s.end = name
    return message
  }
  const pieces = ['sign','wash','door']
  const scraps = s => pieces.filter(id => s.paper[id]).length
  const seam = [
    '', '纸背上有一道细蓝线，在撕开的边缘断了。',
    '两张纸背的蓝线恰好接成一条河。对岸画着半个车站。',
    '三张纸拼成了一幅小画。对岸的槐树站里，有个人正低头拼一幅小画。'
  ]
  const cords = ['白棉绳', '打了红毛线结的绳子', '黄麻绳']
  function scene(s) {
    const rain = s.turn >= 24
    switch (s.here) {
      case 'stop': return (rain ? '雨水沿着三张椅子的扶手往下淌。' : '三张单人椅在树荫里一字排开。') +
        (s.paper.pole ? (s.safe ? '电线杆上，空铁箱的门在晃。' : '电线杆上露出一只保险箱。') : '电线杆上裹了厚厚几层纸。') +
        (s.paper.cat === 3 ? '候车亭的玻璃透亮，能看见河堤上的旧售票机。' : '') +
        (s.open ? '二号椅向后翻着，露出铁梯。' : '') +
        (s.bus ? '一辆没开灯的巴士正等着你。' : '')
      case 'yard': return (s.power ? '荒草里的洗衣机' + (s.bag.includes(key) ? '还在转，敲击声却没了。' : '转个不停，红袜子一下下敲着玻璃。') : '洗衣机静了。远处有虫鸣。') +
        (s.door ? '卷帘门开着。' : '卷帘门垂到地上。') + (rain ? '水漫过了电缆的破口。' : '一根粗电缆从铁闸箱伸向河堤。')
      case 'bank': return (rain ? '雨打在水泥护栏上，桥下的路灯在水里发抖。' : '河面没有船。对岸也有一个和槐树站一模一样的车站。') +
        (scraps(s) === 3 ? '对岸的人把拼好的画高高举过头顶。' : '') +
        (s.power ? '岸壁上的排风扇转得很快。' : '风扇停了。两片扇叶间刚好有一人宽。')
      case 'lab': return '墙上挂着三排没有脸的乘客照片。一台手摇放映机对着白墙。' +
        (s.power ? '风从排风口灌进来。' : '排风口透着一点天光。')
      case 'press': return '传送带穿过一扇低矮的出货口，带子上躺着无数个纸做的你。' +
        (s.power ? '滚筒咬着纸人的脚，把它们一张张送进去。' : '滚筒停了。出货口外有真的太阳。')
    }
  }

  // Entries carry a visible label, a time cost, and a transition applied only on selection.
  function menu(s) {
    const options = []
    const add = (label, run, cost = 1, kind = 'act', status = '') =>
      options.push({label, run, cost, kind, status})
    // A failed attempt becomes useful again when its prerequisite changes.
    const once = (label, run, {ready = true, done = false, context = ''} = {}) => {
      const id = [s.focus || s.here, label, ready, context].join('/')
      const status = done || s.used.has(id) ? (ready || done ? '已完成' : '已试过') : ''
      add(label, () => {
        s.used.add(id)
        return run()
      }, 1, 'act', status)
    }
    const browse = (label, focus) => add(label, () => { s.focus = focus }, 0)
    const go = (id, label = places[id]) => add(label, () => {
      s.here = id
      s.focus = ''
      return '你走到了' + places[id] + '。'
    }, 1, 'go')
    const extraLayers = []
    const back = (parent = '') => {
      for (const sheet of extraLayers) sheet()
      add('退回', () => { s.focus = parent }, 0, 'back')
    }
    const take = item => s.bag.push(item)
    const has = item => s.bag.includes(item)
    const rain = s.turn >= 24
    // Keep the first sheet and adjacent actions in place. New layers go at the end.
    const labels = (id, rows) => {
      const count = s.paper[id] || 0
      for (const [i, [name, text]] of rows.entries()) {
        if (i > count) break
        const sheet = () => add('撕下' + name, () => {
          s.paper[id] = i + 1
          return text + (pieces.includes(id) ? seam[scraps(s)] : '')
        }, 1, 'act', i < count ? '已撕下' : '')
        if (i === 0) sheet()
        else extraLayers.push(sheet)
      }
    }
    let detail = ''
    if (s.end) {
      add('再坐一次巴士', null, 0, 'again')
      return {detail: '', options}
    }

    switch (s.focus || s.here) {
      case 'stop':
        browse('电线杆', 'pole')
        browse('三张椅子', 'seats')
        browse('候车亭', 'shelter')
        browse('站牌', 'sign')
        go('yard')
        go('bank')
        if (s.open) go('press', '爬下椅子底下的铁梯')
        if (s.bus) add('上车', () => finish(s, '末班车', '司机收走了车票。窗外掠过几百个槐树站，每一站都有个你在冲车招手。'))
        break
      case 'pole':
        detail = s.safe ? '空箱里有一圈长方形的灰印。' : s.paper.pole ? '一只小保险箱被铁箍固定在电线杆上，正好和你一样高。' : '风把一张招工广告吹得鼓鼓的。下面似乎有四个直角。'
        labels('pole', [['招工广告', '嘶啦。纸的背面印着你的鞋印。电线杆上竟然绑着一个保险箱。']])
        once('拍一拍杆子', () => '一只蝉停了两秒，接着叫得更响。')
        if (s.paper.pole) once('拉保险箱的门', () => {
          if (s.safe) return '门在风里晃，里面只剩一圈灰。'
          if (!has(key)) return '锁住了。锁眼旁刻着一只很小的袜子。'
          s.safe = true
          take(crank)
          return '黄铜钥匙正合适。箱子里躺着一支折叠摇把，方头，缝里卡着铝屑。'
        }, {ready: has(key)})
        back()
        break
      case 'seats':
        detail = s.open ? '二号椅已经翻了起来。铃绳全松了。' :
          '三根铃绳从左到右依次是白棉绳、打了红毛线结的绳子、黄麻绳。椅背依次漆着 1、2、3。'
        for (let i = 1; i <= 3; i++) {
          if (s.open && i === 2) once('往铁梯下看', () => s.power ? '热风吹过来，夹着一小片纸。' : '底下一片寂静。', {context: s.power})
          else browse('坐在 ' + i + ' 号椅上', 'seat' + i)
        }
        add('靠着椅背等一小时', () => '你看着影子一点点爬过街面。', 6)
        back()
        break
      case 'seat1': case 'seat2': case 'seat3': {
        const n = s.focus.at(-1)
        detail = n + ' 号椅。' + cords[n-1] + (s.open ? '松松垂在地上。' : '一直通到地下。') + (s.rings ? ' 刚才的铃声　' + s.rings : '')
        for (const [label, mark] of [['短拉', '·'], ['长拉', '—']]) {
          add(label, () => {
            if (s.open) return '铃舌掉了，绳子松松的。'
            s.rings = (s.rings || '') + mark
            const sound = mark === '·' ? '叮。' : '叮——'
            if (s.rings.length < 4) return sound + ' 椅子底下有齿轮转了一格。'
            const match = s.rings === '—··—'
            s.rings = ''
            if (!match) return sound + ' 咔哒。四格齿轮全弹了回去。'
            if (n !== '2') return sound + ' 锁舌动了。你脚下是实心水泥，旁边的红毛线结却跳了一下。'
            s.focus = ''
            s.open = true
            return '第四声铃响，红毛线结被吸进地缝。二号椅连着一整块地砖翻了起来，下面有铁梯。'
          }, 1, 'act', s.open ? '已完成' : '')
        }
        back('seats')
        break
      }
      case 'shelter':
        detail = s.paper.cat === 3 ? '玻璃干净了，亭子里一只猫也没有。' : '玻璃上贴着寻猫启事。'
        labels('cat', [
          ['寻猫启事', '下面还有一张。还是那只白猫，离镜头近了一点。'],
          ['第二张寻猫启事', '又一张。这次照片里只装得下一只绿眼睛。'],
          ['最后一张寻猫启事', '玻璃另一面传来一声很轻的「喵」。一行湿脚印从你肩头走了过去。']
        ])
        once('敲玻璃', () => '咚，咚。隔了一会儿，玻璃也敲了你两下。')
        back()
        break
      case 'sign':
        detail = '时刻表下有个弯月形的投票口，写着「凭票招手」。'
        labels('sign', [['钢琴课广告', '纸很新，揭下来时连一点胶都没留下。']])
        once('向马路招手', () => {
          if (s.bus) return '司机也向你招手。'
          if (!has(ticket)) return '一片叶子滚过马路。'
          s.bus = true
          s.focus = ''
          return '你把票塞进铁口，半张票留在你手里。巴士悄无声息地贴着路边停下。'
        }, {ready: has(ticket)})
        back()
        break
      case 'yard':
        browse('草里的洗衣机', 'wash')
        browse('铁闸箱', 'power')
        browse('铝卷帘门', 'shutter')
        browse('晾衣架', 'line')
        go('stop')
        go('bank')
        if (s.door) go('lab', '穿过卷帘门')
        break
      case 'wash':
        detail = (has(key) ? '那只红袜子瘪了，再也听不见敲击声。' :
          s.power ? '滚筒里一闪一闪，有东西敲着玻璃。' : '红袜子趴在滚筒底。') + '机身上画着一只袜子。'
        once('拉开机门', () => {
          if (has(key)) return '袜子里只剩几粒砂子。'
          take(key)
          return '你打开机门，从红袜子里抖出一把黄铜钥匙。'
        })
        labels('wash', [['洗衣券', '背胶拖出一条长丝，啪地断了。']])
        once('拨动水温旋钮', () => '旋钮从「冷」转到「很冷」，又自己转了回来。')
        back()
        break
      case 'power':
        detail = '把手指着「' + (s.power ? '通' : '断') + '」。粗电缆埋在河堤底下，细的那根钻进站台。' +
          (rain && s.power ? '水里蹦出蓝色火花，铁把手啪地响了一声。' : '')
        add(s.power ? '拉下铁闸' : '推上铁闸', () => {
          if (rain && s.power) return finish(s, '漏电', '火花沿着手臂爬了上来。亮光里，你最后看见了水面上自己的骨头。')
          s.power = !s.power
          return s.power ? '地底重新响起了滚筒声。河堤上惊起一群鸟。' : '四周突然很静。河堤那头的风声慢了下来。站台底下也停了。'
        })
        once('敲敲箱盖', () => '你敲了两下，锈粉落了一地。')
        back()
        break
      case 'shutter':
        detail = s.door ? '门卷到了顶。' : '铝门下沿离地不到两指。旁边露着方形轴孔。'
        labels('door', [['搬家广告', '房租的数字被仔细挖掉了。墙上只剩干透的浆糊。']])
        once('试着升起卷帘门', () => {
          if (s.door) return '已经到顶了。'
          if (!has(crank)) return '你抠了抠方孔。指尖沾满了铝屑。'
          s.door = true
          s.focus = ''
          return '摇把嵌进方孔。卷帘门升起，里面飘出一股旧胶片的酸味。'
        }, {ready: has(crank), done: s.door})
        back()
        break
      case 'line':
        detail = ['晾衣绳上用木夹子夹着一排广告。','晾衣绳上只剩一张旧报纸。','空夹子在晾衣绳上打转。'][s.paper.line || 0] + '底下有个铁皮盆。'
        labels('line', [['招租广告', '啪，夹子弹了一下。'], ['旧报纸', '昨天的日期。天气预报那一栏是空的。']])
        once('翻过铁皮盆', () => {
          if (has(coin) || has(ticket)) return '只有几条西瓜虫。'
          take(coin)
          return '一枚半月形的硬币滚到了你脚边。上面压着两道水波纹。'
        })
        back()
        break
      case 'bank':
        browse('水泥护栏', 'rail')
        browse('岸壁排风扇', 'fan')
        browse('旧售票机', 'vendor')
        browse('桥下的水洼', 'pool')
        go('stop')
        go('yard')
        break
      case 'rail':
        detail = s.paper.rail ? '护栏背面粘着一张泛黄的照片。' : '一张河堤施工通知盖住了什么，下面露出一角相纸。'
        labels('rail', [['施工通知', '水泥上贴着一张槐树站施工照。拍摄角度很低，像是在地底。']])
        once('摸一摸栏杆', () => '指尖留下白白的一层石灰。')
        if (s.paper.rail) once('细看施工照', () => '仰拍的三张站椅。只有漆着「2」的那张下面没有水泥，有人正往那儿装一架铁梯。')
        back()
        break
      case 'fan':
        detail = s.power ? '扇叶把衣角吸得笔直。电缆穿进洗衣坪的草里。' : '扇叶静止着，风道深处有半截电影海报。'
        add('试着钻过去', () => {
          if (s.power) return finish(s, '风停之前', '衣角缠住了扇叶。最后听见的声音，是洗衣机脱水的蜂鸣。')
          s.here = 'lab'
          s.focus = ''
          return '你侧身钻过两片扇叶，落到一箱胶片上。'
        })
        back()
        break
      case 'vendor':
        detail = '褪色的水波纹。机身上有个半月形的投币口。'
        labels('vendor', [['开业广告', '揭开后，售票机还是那台售票机。']])
        once('摸摸退币槽', () => '一小撮饼干屑。')
        once('买一张票', () => {
          if (!has(coin)) return '这里不收纸币。'
          s.bag.splice(s.bag.indexOf(coin), 1, ticket)
          return '硬币转了三圈。你拿到一张从槐树站出发的单程票，终点被打孔器打掉了。'
        }, {ready: has(coin), done: has(ticket)})
        back()
        break
      case 'pool':
        detail = rain ? '雨把倒影打碎了。' + (s.paper.pool ? '水面上只剩一点纸浆。' : '护栏上垂下一张湿纸。') : '一汪浅水。倒影里的你比你慢半拍。'
        once('踩进水里', () => rain ? '水溅湿了裤脚。' : '水里那个人没有动。', {context: rain})
        if (rain) labels('pool', [['护栏上垂进水里的湿纸', '一张明天的传单。照片上你刚刚下车，手里捏着这张湿纸。']])
        back()
        break
      case 'lab':
        browse('手摇放映机', 'film')
        browse('乘客照片', 'faces')
        if (!s.door || s.unlatched) {
          once('从里面抬起门闩', () => {
            s.door = true
            s.unlatched = true
            return '门靠配重升起来了。外面是洗衣坪。'
          })
        }
        if (s.door && !s.unlatched) go('yard', '穿过卷帘门')
        if (!s.power) go('bank', '钻回排风口')
        if (s.unlatched) go('yard', '穿过卷帘门')
        break
      case 'film':
        detail = '白墙上刷着「乘客拉铃示范」。放映机边上有一只飞轮。' +
          (s.frame ? ' 已放到第 ' + s.frame + ' 格。' : '计数器停在 0 / 4。')
        add('用手转动飞轮', () => {
          s.frame = (s.frame || 0) % 4 + 1
          const gesture = ['长长一拉。叮——', '短短一拉。叮。', '又短拉一次。叮。', '长拉。叮—— 椅子向后翻开。'][s.frame - 1]
          return '第 ' + s.frame + ' 格。乘客攥着铃绳上的红毛线结，' + gesture
        })
        if (has(crank)) add('装上摇把，连续放映', () => '乘客攥着铃绳上的红毛线结。长，短，短，长。座椅翻开，乘客消失在银幕下方。')
        back()
        break
      case 'faces':
        detail = '每张相纸下都盖着槐树站的日期戳。'
        labels('faces', [['最外面的照片', '你的后脑勺。照片还是温的。']])
        once('掀开相框', () => '相框背后留着一小块没有褪色的墙纸。')
        back()
        break
      case 'press':
        once('摸一摸纸人', () => '每个你都攥着同样一张便条。纸背印着「请把街上的传单贴回去」。')
        once('沿传送带爬向出货口', () => s.power
          ? '滚筒撕掉了你的袖口。一根细电缆跟着抖了一下。头顶传来洗衣机脱水的蜂鸣。'
          : finish(s, '下班', '你从出货口爬出来。身后是一张刚印好的小镇传单。你把它从电线杆上撕了下来。\n这是今天第一次，太阳还在往上走。'), {ready: !s.power})
        go('stop', '爬回站台')
        break
    }
    return {detail, options}
  }

  function view(s) {
    const {detail, options} = menu(s)
    return {
      day: s.day, time: time(s), weather: weather(s), place: places[s.here],
      objects: [...s.bag], last: s.last, message: s.message, end: s.end,
      description: s.end ? '' : detail || scene(s),
      choices: options.map(({label, cost, kind, status}, i) => ({
        number: kind === 'back' ? 0 : i + 1, label, minutes: status ? 0 : cost * 10, kind, disabled: Boolean(status), status
      }))
    }
  }
  function step(s, input) {
    const i = view(s).choices.findIndex(c => String(c.number) === String(input).trim())
    if (i < 0) throw new Error('请选择当前画面上的编号。')
    const {label, cost, run, kind} = menu(s).options[i]
    if (kind === 'again') return fresh(s)
    const focus = s.focus, before = s.turn
    const result = run()
    if (focus !== s.focus) s.rings = ''
    s.last = label
    s.message = result || ''
    s.turn = Math.min(30, before + cost)
    if (s.end) return s
    if (s.turn === 30) {
      s.message += '\n' + finish(s, '收工铃', '八点整，铃声从地底响起。街道从一角卷了起来。你没能从纸里逃出来。')
    } else if (before < 24 && s.turn >= 24) {
      s.message += '\n下雨了。电缆冒着火星，钟楼只剩最后一格亮着。'
    } else if (before < 18 && s.turn >= 18) {
      s.message += '\n路灯一盏盏亮了。钟楼上的指针正走向红色的八点。'
    }
    return s
  }

  // A save is a replay of visible choices and optional player notes, never hidden flags.
  function session(saved = {version: 1, events: []}) {
    if (saved.version !== 1 || !Array.isArray(saved.events)) throw new Error('记录版本不匹配。')
    let state = fresh()
    const events = []
    function play(input, replay = false) {
      const v = view(state)
      const at = {day: v.day, time: v.time, place: v.place}
      if (input && typeof input === 'object' && typeof input.note === 'string') {
        const note = input.note.trim()
        if (!note || note.length > 500) throw new Error('手记限 1 至 500 字。')
        events.push({...at, note})
      } else {
        const number = input?.number ?? input
        // Earlier saves renumbered actions after a sheet was removed. Use their labels
        // and preserve time already spent on repeated actions in those logs.
        const c = replay && input?.label
          ? v.choices.find(o => o.label === input.label)
          : v.choices.find(o => String(o.number) === String(number).trim())
        if (!c || (input?.label && c.label !== input.label)) throw new Error('请选择当前画面上的编号。')
        if (c.disabled && !replay) return
        state = step(state, c.number)
        const next = view(state)
        events.push({...at, number: c.number, label: c.label, minutes: c.disabled ? input.minutes : c.minutes,
          result: next.message, seen: next.description, end: next.end})
      }
    }
    for (const event of saved.events) play(event, true)
    // Snapshot for the illustrator. The menu remains the only source of actions.
    function picture() {
      const {here, focus, power, paper, door, open, safe, bus, frame} = state
      return {here, focus, power, paper: {...paper}, door, open, safe, bus, frame}
    }
    return {play: input => play(input), view: () => view(state), picture, save: () => ({version: 1, events: events.slice()})}
  }
  return {session}
})()
if (typeof module !== 'undefined') module.exports = PaperShift
