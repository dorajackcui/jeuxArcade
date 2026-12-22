// The browser and terminal use the same numbered menus. Only view() is public to players.
const PaperShift = (() => {
  const places = { stop: '槐树站', yard: '洗衣坪', bank: '河堤', lab: '放映间', press: '印刷车间', other: '站树槐' }
  const key = '黄铜钥匙', crank = '折叠摇把', coin = '半月币', ticket = '单程票'
  const rider = '折着的乘客', drawing = '拼好的河景'
  const time = s => (15 + Math.floor(s.turn / 6)) + ':' + String(s.turn % 6 * 10).padStart(2, '0')
  const weather = s => s.turn >= 24 ? '雨夜' : s.turn >= 18 ? '黄昏' : '晴'
  // Only passages stay open. Everything you can pick up must be obtainable again.
  const fresh = ({day = 0, open = false, door = false, crossing = false} = {}) => ({
    day: day + 1, open, door, crossing, turn: 0, here: 'stop', focus: '', bag: [], paper: {}, used: new Set(), power: true,
    last: '', end: '', message: day === 0
      ? '你跳下空巴士。一张便条别在工装上。「请把街上的传单撕干净。谢谢。」'
      : '又是这班空巴士。口袋空了，纸也都贴回去了。' +
        (open ? '二号椅还翻着，铁梯可以直接下。' : '') + (door ? '卷帘门还开着。' : '') + (crossing ? '河堤上那行湿脚印也没干。' : '')
  })
  const finish = (s, name, message) => {
    s.end = name
    return message
  }
  const pieces = ['sign','wash','door']
  const scraps = s => pieces.filter(id => s.paper[id]).length
  const catHere = s => s.cat && s.crossing
  const canCross = s => s.crossing || s.cat || scraps(s) === 3 || s.paper.pool
  const seam = [
    '', '纸背上有一道细蓝线，在撕开的边缘断了。',
    '两张纸背的蓝线接成一条河。还缺一角。沿着河依次画着琴键、洗衣机滚筒和一辆搬家货车。',
    '三张纸拼成了一幅小画。画里，河堤的水泥护栏旁，有人把同一幅画铺在水洼上。'
  ]
  // Old exports store the visible wording. Resolve renamed actions before replaying.
  const earlierLabels = new Map([
    ['桥下的水洼', '护栏边的水洼'],
    ['撕下护栏上垂进水里的湿纸', '撕下水洼边的湿纸'],
    ['摸摸长椅上的白猫', '摸摸椅子上的白猫'],
    ['玻璃上的人影', '候车亭的玻璃']
  ])
  const replayLabel = label => earlierLabels.get(label) || label
  const cords = ['白棉绳', '打了红毛线结的绳子', '黄麻绳']
  function scene(s) {
    const rain = s.turn >= 24
    switch (s.here) {
      case 'stop': return (s.open ? '二号椅向后翻着，露出铁梯。' : '候车亭下，三张单人椅一字排开。') +
        (s.turn < 18 ? '' : s.power ? '亭子的玻璃上映着食堂的灯。' : '食堂黑了，亭子的玻璃里还亮着一扇窗。') +
        (s.paper.pole ? (s.safe ? '电线杆上，空铁箱的门敞着。' : '电线杆上露出一只保险箱。') : '电线杆的纸下面顶出四个直角。') +
        (s.power ? '树叶没动，站牌上那截纸边却一直往河堤翘。' : '脚下的低鸣停了。纸边贴回站牌。') +
        (s.paper.cat === 3 ? '候车亭的玻璃上有一排猫爪印。' : '') +
        (s.bus ? '一辆没开灯的巴士正等着你。' : '')
      case 'yard': return (s.power ? '荒草里的洗衣机' + (s.bag.includes(key) ? '还在转，敲击声没了。脚底还在微微发麻。' : '转个不停，红袜子一下下敲着玻璃。') : '洗衣机静了。远处有虫鸣。') +
        (s.door ? '卷帘门开着。' : '卷帘门垂到地上。') + (rain ? '水漫过了电缆的破口。' : '一根粗电缆从铁闸箱伸向河堤。')
      case 'bank': return (rain ? '雨打在水泥护栏上。对岸车站的一点窗光在水里发抖。' : '河面没有船。对岸也有一个红顶的候车亭。') +
        (catHere(s) ? '护栏边的湿脚印中多了一行小小的猫爪印。' : s.crossing ? '一行湿脚印在护栏边的水洼里消失。' : s.cat ? '护栏边的水洼里蹲着白猫，爪子是干的。' : scraps(s) === 3 ? '对岸有人举起了和你拼好的一样的画。' : '') +
        (s.power ? '岸壁上的排风扇转得很快。' : '风扇停了。两片扇叶间刚好有一人宽。')
      case 'other': return '站名倒了过来。站牌上，钟针正往回走。' +
        (catHere(s) ? (s.coinTaken ? '白猫正在椅子上舔爪子。' : '白猫蹲在椅子上，爪底下闪了一下。') : '') +
        (s.released ? '寻人启事已经揭下来了。' : '玻璃上的寻人启事里，有人用力往外推。') +
        (s.power ? '候车亭右边的风扇正往里吸气。' : '通风口里传出虫鸣。')
      case 'lab': return (s.blown ? '一张纸卡在排风口，正用小小的拳头捶铁网。' : '') + '墙上挂着三排没有脸的乘客照片。一台手摇放映机对着红帘间的银幕。' +
        (s.power ? '风从排风口灌进来。' : '排风口透着一点天光。')
      case 'press': return '传送带穿过一扇低矮的出货口，带子上躺着无数个纸做的你。' +
        (s.power ? '滚筒咬着纸人的脚，把它们一张张送进去。' : '滚筒停了。出货口透进一片刺眼的日光。') +
        (s.bag.includes(rider) ? '口袋里的乘客翻了个身，背上的鞋印和纸人的正好相反。' : '纸人背后留着人形的空白。透过它，能看见水面上倒着的站牌。')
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
          if (pieces.includes(id)) {
            if (scraps(s) === 3) take(drawing)
            const edge = {sign:'半个滚筒',wash:'一串琴键',door:'半个滚筒'}
            return text + seam[scraps(s)] + (scraps(s) === 1 ? '断口旁画着' + edge[id] + '。' : '')
          }
          return text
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
        if (s.bus && has(rider)) add('把车票塞进乘客手里', () => finish(s, '送行', '它从你的口袋里站起来，头一次没跟着你动。车窗上多了一只手印。你独自站在原地，听见司机说，明天别来了。'))
        if (s.bus) add('上车', () => finish(s, '末班车', '司机收走了车票。窗外掠过几百个槐树站，每一站都有个你在冲车招手。'))
        break
      case 'pole':
        detail = s.safe ? '空箱里有一圈长方形的灰印。' : s.paper.pole ? '电线杆上绑着一只小保险箱。锁眼旁刻着一只小袜子。' : '一张招工广告下面顶着四个直角。'
        labels('pole', [['招工广告', '嘶啦。纸的背面印着你的鞋印。电线杆上竟然绑着一个保险箱。']])
        once('拍一拍杆子', () => '指关节震得发麻。头顶的电线轻轻颤了两下。')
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
        detail = (has(rider) && !s.open ? '口袋里的乘客指着红毛线，敲了四下。短、长、长、短。' : '') + (s.open ? '二号椅已经翻了起来。铃绳全松了。' :
          '三根铃绳从左到右依次是白棉绳、打了红毛线结的绳子、黄麻绳。椅背依次漆着 1、2、3。')
        for (let i = 1; i <= 3; i++) {
          if (s.open && i === 2) once('往铁梯下看', () => s.power ? '热风吹过来，夹着一小片纸。' : '底下一片寂静。', {context: s.power})
          else browse('坐在 ' + i + ' 号椅上', 'seat' + i)
        }
        add('靠着椅背等一小时', () => '你靠着椅背。等你再看表，分针已经走了一圈。', 6)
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
            const match = s.rings === '·——·'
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
        detail = s.paper.cat === 3 ? (s.cat ? '一行湿爪印通往河堤。' : '玻璃上多了一行湿爪印。从里面传来两声轻敲。') : '玻璃上贴着寻猫启事。纸里传来细细的抓挠声。'
        labels('cat', [
          ['寻猫启事', '下面还有一张。还是那只白猫，离镜头近了一点。'],
          ['第二张寻猫启事', '又一张。这次照片里只装得下一只绿眼睛。'],
          ['最后一张寻猫启事', '玻璃另一面传来一声很轻的「喵」。玻璃上慢慢浮出一行爪印。']
        ])
        once('敲玻璃', () => {
          if (s.paper.cat !== 3) return '咚，咚。纸下面也敲了两下。'
          s.cat = true
          return '白猫从玻璃里挤出来，一路跑向河堤。水泥护栏那边传来一声扑通。'
        }, {context: s.paper.cat === 3})
        back()
        break
      case 'sign':
        detail = (s.power ? '纸角朝着河堤。纸底下传来风扇叶片切风的声音。' : '那一截纸不动了。') + '时刻表底下写着「凭票招手」。'
        labels('sign', [['钢琴课广告', '纸很新，揭下来时连一点胶都没留下。']])
        once('向马路招手', () => {
          if (s.bus) return '司机也向你招手。'
          if (!has(ticket)) return '一片叶子滚过马路。'
          s.bus = true
          s.focus = ''
          return '你举起单程票，朝马路挥了挥。巴士悄无声息地贴着路边停下。'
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
          s.power ? '滚筒里一闪一闪，有东西敲着玻璃。' : '红袜子趴在滚筒底。') + '机身上印着一只红袜子。'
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
        labels('door', [['搬家广告', '搬家货车的两个轮子被仔细挖掉了。墙上只剩干透的浆糊。']])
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
        detail = ['衣物中间夹着一张招租广告和一张旧报纸。','衣物中间还夹着旧报纸。','衣物之间只剩两个空夹子。'][s.paper.line || 0] + (s.basinUp ? '铁皮盆口朝上。' : '底下倒扣着一个铁皮盆。')
        labels('line', [['招租广告', '啪，夹子弹了一下。'], ['旧报纸', '昨天的日期。天气预报那一栏是空的。']])
        once('翻过铁皮盆', () => {
          s.basinUp = true
          if (s.coinTaken) return '铁皮盆下只剩一道半月形的浅印。'
          s.coinTaken = true
          take(coin)
          return '一枚半月形的硬币滚到了你脚边。上面压着两道水波纹。'
        })
        back()
        break
      case 'bank':
        browse('水泥护栏', 'rail')
        browse('岸壁排风扇', 'fan')
        browse('旧售票机', 'vendor')
        browse('护栏边的水洼', 'pool')
        go('stop')
        go('yard')
        break
      case 'rail':
        detail = s.paper.rail ? '护栏上粘着一张泛黄的照片。' : '一张河堤施工通知盖住了什么，下面露出一角相纸。'
        labels('rail', [['施工通知', '水泥上贴着一张槐树站施工照。拍摄角度很低，像是在地底。']])
        once('摸一摸栏杆', () => '指尖留下白白的一层石灰。')
        if (s.paper.rail) once('细看施工照', () => s.open
          ? '照片里，铁梯已经装好了。工人背后那只白猫，在水面上踩出了一串向下的脚印。'
          : '仰拍的三张站椅。只有漆着「2」的那张下面没有水泥，有人正往那儿装一架铁梯。', {context:s.open})
        back()
        break
      case 'fan':
        detail = s.power ? '扇叶把衣角吸得笔直。电缆穿进洗衣坪的草里。' : '扇叶静止着，缝里飘出一股旧胶片的酸味。'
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
        once('摸摸退币槽', () => '一小撮饼干屑，底下压着一枚旧代币的拓印。弯月下面刻着晾衣绳和一只倒扣的铁皮盆。')
        once('买一张票', () => {
          if (!has(coin)) return '这里不收纸币。机身小字写着「洗衣坪通用」。'
          s.bag.splice(s.bag.indexOf(coin), 1, ticket)
          return '硬币转了三圈。你拿到一张从槐树站出发的单程票，终点被打孔器打掉了。'
        }, {ready: has(coin), done: has(ticket)})
        back()
        break
      case 'pool':
        detail = catHere(s) ? '小爪印沿着水里的台阶通向对岸。那头传来一声猫叫。' : s.crossing ? '水面下有一排台阶，一直通到对岸的车站。' :
          s.cat ? '白猫站在水面上，回过头来看你。爪子底下映着对岸的站台。' :
          has(drawing) ? '你手里的画和水洼刚好一样大。' :
          s.paper.pool ? '湿纸背面画着整条河。隔着纸能摸到一排台阶。' : rain ? '雨把倒影打碎了。' : '一汪浅水。倒影里的你慢一拍，正把一张画摊在水面上。'
        if (rain && !s.paper.pool) detail += '水洼边贴着一张湿纸。'
        once('踩进水里', () => s.crossing ? '鞋尖碰到了第一级台阶。' : rain ? '水溅湿了裤脚。' : '水里那个人没有动。它脚边有三个蓝色的纸角，还有一串猫爪印。', {context: rain})
        if (rain) labels('pool', [['水洼边的湿纸', '一张明天的传单。你在照片里把同一张纸铺到了水上。']])
        if (canCross(s)) add(s.crossing ? '走下水里的台阶' : s.cat ? '踩着猫的脚印走' : '把画铺在水面上', () => {
          s.crossing = true
          s.here = 'other'
          s.focus = ''
          return (s.cat ? '白猫比你早到一步。' : '') + '水只淹到鞋底。你迈过最后一级台阶，听见身后有人也迈了一步。'
        }, 1, 'go')
        back()
        break
      case 'other':
        browse('候车亭的玻璃', 'mirror')
        browse('背面的站牌', 'reverse')
        go('bank', '沿水下台阶回河堤')
        if (catHere(s)) once('摸摸椅子上的白猫', () => {
          if (s.coinTaken) return '它翻了个身，露出柔软的肚皮。' + (has(coin) ? '你口袋里的半月币叮地响了一下。' : '它隔着布料嗅了嗅你的车票。')
          s.coinTaken = true
          take(coin)
          return '它松开爪子。半月形的硬币还带着肥皂味，背面压着两道水波纹。'
        })
        break
      case 'reverse':
        detail = (s.paper.reverse ? '站牌上留下两道干净的胶印。' : '停运告示倒着写。') + '下面有人用指甲刻了两个小人，一个在玻璃里推，一个在外面揭。'
        labels('reverse', [['停运告示', '背面是一张通风管道图。从这里穿过河床，尽头画着一卷电影胶片。']])
        once('摸一摸时钟', () => '指尖感觉到齿轮在倒转。你手腕上的表还在往前走。')
        back()
        break
      case 'mirror': {
        const reply = {push:'里面的人用两只手把玻璃往外顶。', peel:'里面的人隔着玻璃抓了抓纸角。', wave:'里面的人朝你挥挥手。'}
        detail = s.released ? (s.blown ? '下沿剩了一条纸屑，指向通风口。' : '干净的玻璃里，已经没有倒影。') :
          '寻人启事紧贴在玻璃外面。照片里的人和你穿得一样，动作总比你慢一步。' +
          (s.echo ? '你刚才' + ({push:'推了玻璃',peel:'揭了纸角',wave:'挥了手'})[s.echo] + '。' : '')
        for (const [label,action] of [['捏住纸角往外揭','peel'],['用手掌推玻璃','push'],['挥挥手','wave']]) {
          add(label, () => {
            const last = s.echo
            s.reply = last
            s.echo = action
            if (last === 'push' && action === 'peel') {
              s.released = true
              if (s.power) {
                s.blown = true
                return '它正从里面顶。纸一下就揭开了。纸上的小乘客被吸进了通风口。河那边传来胶片哗啦啦的声音。'
              }
              take(rider)
              return '它从里面顶，你从外面揭。乘客连着整张纸滑进你的手里，折了两折，指了指河对岸的三张椅子。'
            }
            return (reply[last] || '它还没动。') + (action === 'peel' ? '纸吸得死紧。要是里面有人帮忙顶一下……' :
              action === 'push' ? '玻璃向里弯了一下。纸角跟着一动。' : '你挥了挥手。')
          }, 1, 'act', s.released ? '已完成' : '')
        }
        back()
        break
      }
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
        if (s.blown || s.rescued) once('展开铁网上的纸', () => {
          s.blown = false
          s.rescued = true
          take(rider)
          return '乘客从铁网上挣脱，钻进你的口袋。它举起三根手指，又指了指车站的方向。'
        }, {done: !s.blown})
        break
      case 'film': {
        const reel = s.open ? [
          '空椅子，一枚半月形的硬币在座位上打转。',
          '洗衣坪。硬币滚进晾衣架下面的铁皮盆。',
          '一只白猫把爪子伸进盆沿。',
          '河堤上的售票机吐出一张票。两只手同时伸了过去。'
        ] : ['短短一拉。叮。', '长长一拉。叮——', '又长拉一次。叮——', '短拉。叮。椅子向后翻开。']
        detail = (s.open ? '换了一卷胶片，盒上写着「失物招领」。' : '银幕上写着「乘客拉铃示范」。') + '放映机边上有一只飞轮。' +
          (s.frame ? ' 已放到第 ' + s.frame + ' 格。' : '计数器停在 0 / 4。')
        add('用手转动飞轮', () => {
          s.frame = (s.frame || 0) % 4 + 1
          const gesture = reel[s.frame - 1]
          return '第 ' + s.frame + ' 格。' + (s.open ? '' : '乘客攥着铃绳上的红毛线结，') + gesture
        })
        if (has(crank)) once('装上摇把，连续放映', () => {
          s.frame = 4
          return s.open ? reel.join('') : '乘客攥着铃绳上的红毛线结。短，长，长，短。座椅翻开，乘客消失在银幕下方。'
        }, {context:s.open})
        back()
        break
      }
      case 'faces':
        detail = '每张相纸下都盖着槐树站的日期戳。'
        labels('faces', [['最外面的照片', '你的后脑勺。照片还是温的。']])
        once('掀开相框', () => '相框背后留着一小块没有褪色的墙纸。')
        back()
        break
      case 'press':
        once('摸一摸纸人', () => '每个你都攥着同样一张便条。纸背印着「请把街上的传单贴回去」。')
        once('沿传送带爬向出货口', () => s.power
          ? '滚筒撕掉了你的袖口。一根细电缆跟着抖了一下。远处传来洗衣机脱水的蜂鸣。'
          : finish(s, '下班', '你从出货口爬出来。身后是一张刚印好的小镇传单。你把它从电线杆上撕了下来。\n这是今天第一次，太阳还在往上走。' + (has(rider) ? '口袋里的纸又冷又薄。' : s.blown ? '放映间里，还有人在敲排风口的铁网。' : '对岸的玻璃里，还有一个你在等车。')), {ready: !s.power})
        go('stop', '爬回站台')
        if (has(rider)) once('把乘客贴回纸人的背面', () => {
          if (s.power) return '纸人滑得太快，乘客紧紧抓着你的手。传送带下面的细电缆一直在震。'
          return finish(s, '双面印刷', '你把两张纸沿鞋印对齐。它在背面迈出一只脚，你跟上。你们一起把这条街揭了下来。\n第二天，巴士第一次坐满了人。')
        }, {ready: !s.power})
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
    const focus = s.focus, before = s.turn, wasOpen = s.open
    const result = run()
    if (focus !== s.focus) s.rings = ''
    if (!wasOpen && s.open) s.frame = 0
    s.last = label
    s.message = result || ''
    s.turn = Math.min(30, before + cost)
    if (s.end) return s
    if (s.turn === 30) {
      s.message += '\n' + finish(s, '收工铃', '八点整，铃声从地底响起。街道从一角卷了起来。你没能从纸里逃出来。')
    } else if (before < 24 && s.turn >= 24) {
      const rain = ['press','lab'].includes(s.here) ? '头顶响起密密的雨声。' : '下雨了。'
      const warning = s.here === 'yard' && s.power ? '铁闸箱底下闪过一道蓝光。' : ''
      s.message += '\n' + rain + warning + '离八点收工还剩 ' + (30 - s.turn) * 10 + ' 分钟。'
    } else if (before < 18 && s.turn >= 18) {
      s.message += '\n' + (s.here === 'stop' && s.power ? '马路对面，食堂的窗子亮了。' : '已经是黄昏了。') + '八点响收工铃。'
    }
    return s
  }

  // A save is a replay of visible choices and optional player notes, never hidden flags.
  function session(saved = {version: 2, events: []}) {
    if (saved.version !== 2 || !Array.isArray(saved.events)) throw new Error('记录版本不匹配。')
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
        const label = replay ? replayLabel(input?.label) : input?.label
        const c = replay && label
          ? v.choices.find(o => o.label === label)
          : v.choices.find(o => String(o.number) === String(number).trim())
        if (!c || (label && c.label !== label)) throw new Error('请选择当前画面上的编号。')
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
      const {here, focus, power, paper, door, open, safe, bus, frame, crossing, cat, released, blown, reply, coinTaken, basinUp} = state
      return {here, focus, power, paper: {...paper}, door, open, safe, bus, frame, crossing, cat, released, blown, reply, coinTaken, basinUp}
    }
    return {play: input => play(input), view: () => view(state), picture, save: () => ({version: 2, events: events.slice()})}
  }
  return {session, replayLabel}
})()
if (typeof module !== 'undefined') module.exports = PaperShift
