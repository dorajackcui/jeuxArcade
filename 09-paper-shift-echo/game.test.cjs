const test = require('node:test')
const assert = require('node:assert/strict')
const {session} = require('./game.js')

function run(route, game = session()) {
  for (const n of route) game.play(n)
  return game
}
const bell = '221221'
const fast = '5210572' // yard, cut power, back to station, ladder, conveyor

test('Initial view contains no hidden areas or flags. Browsing is free.', () => {
  const game = run('10203040')
  assert.deepEqual(game.view().choices.map(c => c.label), ['电线杆','三张椅子','候车亭','站牌','洗衣坪','河堤'])
  assert.equal(game.view().time,'15:00')
  assert.doesNotMatch(JSON.stringify(game.view()),/车间|放映间|铁梯|钥匙|power/)
  assert.throws(() => game.play(9))
  assert.equal(game.save().events.length,8)
})
test('Ordinary cleaning changes the spot and takes time, with no item', () => {
  const game = run('41')
  assert.deepEqual(game.view().objects,[])
  assert.equal(game.view().time,'15:10')
  assert.equal(game.view().choices[0].status,'已撕下')
})
test('Locked box, key, tool, shutter, film and return through other exit', () => {
  const game = run('113')
  assert.match(game.view().message,/锁住/)
  run('051105130532712',game)
  assert.equal(game.view().place,'放映间')
  assert.match(game.view().message,/短，长，长，短/)
  assert.equal(game.view().choices.at(-1).number,0)
  run('032106214',game)
  assert.equal(game.view().place,'河堤')
})
test('Separate route unlocks the same room without the tool. Full discovery in one trip.', () => {
  const game = run('61130')
  assert.match(game.save().events[3].result,/「2」/)
  run('621062111111',game)
  assert.equal(game.view().place, '放映间')
  assert.match(game.view().message,/第四|第 4 格/)
  assert.deepEqual(game.view().objects,[])
  run('045' + bell + '72',game)
  assert.equal(game.view().end,'下班')
  assert.equal(game.view().day,1)
})
test('Mistakes reset the bell. Knowledge shortcut works before finding clues.', () => {
  const game = run('221111')
  assert.match(game.view().message,/弹/)
  run('00211221',game)
  assert.match(game.view().message,/水泥/)
  run('00' + bell + '723' + fast,game)
  assert.equal(game.view().end,'下班')
  const quick = run('52105' + bell + '72')
  assert.equal(quick.view().end,'下班')
  assert.equal(quick.view().time,'16:30')
})
test('Endings, weather, and fresh start with old observations', () => {
  for (const [route,end] of [['621','风停之前'],['244440521','漏电'],['244444','收工铃'],['542063305427','末班车']]) {
    const game = run(route)
    assert.equal(game.view().end,end,route)
    assert.equal(game.view().choices.length,1)
    game.play(1)
    assert.equal(game.view().day,2)
    assert.equal(game.view().time,'15:00')
    assert.deepEqual(game.view().objects,[])
    assert.equal(game.save().events.at(-2).end,end)
  }
})
test('Rain exposes a temporary interaction. Browser/CLI logs replay without hidden state.', () => {
  const game = run('2444')
  assert.equal(game.view().weather,'黄昏')
  run('40642',game)
  assert.match(game.view().message,/明天/)
  game.play({note:'我在哪见过这张纸？'})
  const saved = JSON.parse(JSON.stringify(game.save()))
  assert.deepEqual(session(saved).save(),saved)
  assert.deepEqual(session(saved).view(), game.view())
  saved.events[0].label = '假的选择'
  assert.throws(() => session(saved))
})

test('Only unlocked passages persist. Tool, film, power and paper states reset.', () => {
  const game = run('5110511305327111')
  assert.match(game.view().message,/红毛线结/)
  run('035' + bell + '521062111',game)
  assert.equal(game.view().place,'放映间')
  run('032106211',game)
  assert.equal(game.view().day,2)
  assert.match(game.view().description,/铁梯/)
  assert.deepEqual(game.view().objects,[])
  run('113',game)
  assert.match(game.view().message,/锁住/)
  run('05',game)
  assert.match(game.view().description,/卷帘门开着/)
  run('71',game)
  assert.match(game.view().description,/0 \/ 4/)
  run('0311',game)
  assert.doesNotMatch(game.view().description,/有东西敲着/)
  run('0513',game)
  assert.deepEqual(game.view().objects,['黄铜钥匙','折叠摇把'])
  run('0',game)
  assert.match(game.view().description,/空铁箱/)
})
test('Last bus does not reappear without a new ticket', () => {
  const game = run('5420633054271')
  assert.deepEqual(game.view().choices,session().view().choices)
  assert.doesNotMatch(game.view().description,/巴士/)
})
test('Ordinary papers form a scene in either order and reset with the town', () => {
  for (const route of ['410512031', '5310120541']) {
    const game = run(route)
    assert.match(game.view().message,/拼成/)
    run('06',game)
    assert.match(game.view().description,/拼好/)
    run('2116',game)
    assert.doesNotMatch(game.view().description,/拼好/)
  }
})

test('Completed actions keep their numbers and ignore retries without time or log changes', () => {
  for (const [route, number] of [
    ['11', 1], ['113', 3], ['31', 1], ['313', 3], ['511', 1], ['542', 2],
    ['6113', 3], ['5420633', 3], ['52106213', 3], [bell + '71', 1]
  ]) {
    const game = run(route)
    const before = game.view()
    const saved = game.save()
    const entry = before.choices.find(c => c.number === number)
    assert.ok(entry.disabled,route)
    assert.equal(entry.minutes,0)
    game.play(number)
    assert.deepEqual(game.view(),before)
    assert.deepEqual(game.save(),saved)
    assert.deepEqual(session(saved).view(),before)
  }
})
test('Failed actions unlock when prerequisites change, one-offs reset next trip', () => {
  const game = run('113')
  assert.equal(game.view().choices[2].status,'已试过')
  run('0511051',game)
  assert.equal(game.view().choices[2].disabled,false)
  run('33',game)
  assert.equal(game.view().choices[2].status,'已完成')
  run('062111',game)
  assert.equal(game.view().choices[0].disabled,false)
})
test('Multiple sheets have separate stable slots and true repeat actions still work', () => {
  const game = run('3113344')
  assert.equal(game.view().time,'15:30')
  assert.deepEqual(game.view().choices.map(c=>c.disabled),[true,false,true,true,false])
  run('02211',game)
  assert.match(game.view().description,/··/)
  assert.equal(game.view().time,'15:50')
})
test('Numbered replays resolve by label and keep already spent time, including old repeats', () => {
  const game = session({version:2,events:[
    {number:1,label:'电线杆',minutes:0}, {number:1,label:'撕下招工广告',minutes:10},
    {number:1,label:'拉保险箱的门',minutes:10}, {number:1,label:'拉保险箱的门',minutes:10}
  ]})
  assert.equal(game.view().time,'15:30')
  assert.equal(game.view().choices[2].status,'已试过')
  assert.deepEqual(session(game.save()).view(),game.view())
})

const acrossByCat = '313420642'
const acrossByDrawing = '4105120310210642'
test('Three distinct ways across. A late arrival leaves an early shortcut next trip.', () => {
  for(const route of [acrossByCat, acrossByDrawing, '2444406423']){
    const g=run(route)
    assert.equal(g.view().place, '站树槐')
    assert.deepEqual(session(g.save()).view(),g.view())
  }
  const g=run('2444406423103524')
  assert.equal(g.view().end,'收工铃')
  run('1642',g)
  assert.equal(g.view().place,'站树槐')
  assert.deepEqual(g.view().objects,[])
  assert.equal(g.view().time,'15:20')
})
test('Glass remembers the previous gesture. Releasing the passenger is one-shot.',()=>{
  const g=run(acrossByDrawing+'1131')
  assert.equal(g.view().objects.length,1)
  run('21',g)
  assert.ok(g.view().objects.includes('折着的乘客'))
  const before=g.save()
  run('1123',g)
  assert.deepEqual(g.save(),before)
  run('035'+bell+'74',g)
  assert.equal(g.view().end,'双面印刷')
  run('16421',g)
  assert.ok(g.view().choices.filter(c=>c.number).every(c=> !c.disabled))
  assert.deepEqual(g.view().objects,[])
  assert.deepEqual(session(g.save()).view(),g.view())
})
test('Wind takes the passenger to the film room. It can be rescued from the other side.',()=>{
  const g=run(acrossByCat+'121036210621')
  assert.match(g.view().description,/铁网/)
  assert.deepEqual(g.view().objects,[])
  run('55',g)
  assert.deepEqual(g.view().objects,['折着的乘客'])
  run('45'+bell+'74',g)
  assert.equal(g.view().end,'双面印刷')
})
test('One ticket and two possible passengers',()=>{
  const ticketWithPassenger='31342052106421210364206330542'
  for(const [action,end] of [['7','送行'],['8','末班车']]){
    const g=run(ticketWithPassenger+action)
    assert.equal(g.view().end,end)
    assert.equal(session(g.save()).view().end,end)
  }
})
test('Wind is legible after cleaning the sign. The first knock has a new outcome after clearing glass.',()=>{
  const g=run('410')
  assert.match(g.view().description,/河堤/)
  run('52105',g)
  assert.match(g.view().description,/贴回/)
  run('32134',g)
  assert.equal(g.view().choices[1].disabled,false)
  run('2',g)
  assert.equal(g.view().choices[1].disabled,true)
  assert.match(g.view().message,/白猫/)
})
test('The cat still has a role after the shortcut opens. There is just one transferable coin.',()=>{
  const g=run(acrossByCat+'3642')
  assert.deepEqual(g.view().objects,['半月币'])
  run('06424',g)
  assert.deepEqual(g.view().objects,['半月币'])
  const catFirst=run(acrossByCat+'443642')
  assert.deepEqual(catFirst.view().objects,['半月币'])
  assert.match(catFirst.view().message,/浅印/)
  run('0633',catFirst)
  assert.deepEqual(catFirst.view().objects,['单程票'])
})
test('A cleared way changes an old hint into a new lead and persists on reset',()=>{
  const g=run('52105'+bell+'721')
  assert.match(g.view().message,/二号椅/)
  run('6113',g)
  assert.match(g.view().message,/白猫/)
  run('062106211',g)
  assert.match(g.view().description,/失物招领/)
  run('11',g)
  assert.match(g.view().message,/晾衣架/)
})

test('Closing time follows the watch. Weather warnings depend on location and live power.',()=>{
  const twilight=run('2444')
  assert.match(twilight.view().message,/食堂.*八点/)
  run('4',twilight)
  assert.match(twilight.view().message,/60 分钟/)
  assert.doesNotMatch(twilight.view().message,/钟楼|路灯|火星/)
  const off=run('5210524444')
  assert.equal(off.view().time,'19:30')
  assert.match(off.view().message,/30 分钟/)
  assert.doesNotMatch(off.view().message,/亮了|火星|蓝光/)
  run('0',off)
  assert.match(off.view().description,/食堂黑了.*还亮着/)
  run('52',off)
  assert.doesNotMatch(off.view().description,/火花/)
  assert.match(run('24444052').view().description,/火花/)
})

test('The ticket remains in hand after flagging the bus. The two coin sources agree.',()=>{
  const g=run('542')
  assert.equal(g.picture().basinUp,true)
  assert.match(g.view().description,/盆口朝上/)
  run('06330542',g)
  assert.match(g.view().message,/举起单程票/)
  assert.deepEqual(g.view().objects,['单程票'])
  assert.doesNotMatch(g.view().message,/塞进|半张/)
})

test('The reflection follows the preceding move, even on replay',()=>{
  const g=run(acrossByCat+'13')
  assert.equal(g.picture().reply,undefined)
  g.play(2)
  assert.equal(g.picture().reply,'wave')
  assert.match(g.view().message,/挥挥手/)
  assert.equal(session(g.save()).picture().reply,'wave')
})

test('Pre-edit names in exported saves remain readable. Renamed choices keep their slots.',()=>{
  const oldLabels=new Map([
    ['护栏边的水洼','桥下的水洼'],['候车亭的玻璃','玻璃上的人影'],
    ['摸摸椅子上的白猫','摸摸长椅上的白猫'],['撕下水洼边的湿纸','撕下护栏上垂进水里的湿纸']
  ])
  const covered=new Set()
  for(const route of [acrossByCat+'4103','2444406423']){
    const g=run(route)
    g.play({note:'留给下一趟'})
    const old=JSON.parse(JSON.stringify(g.save()))
    for(const e of old.events)if(oldLabels.has(e.label)){
      covered.add(e.label)
      e.label=oldLabels.get(e.label)
    }
    assert.deepEqual(session(old).save(),g.save())
    assert.deepEqual(session(old).view(),g.view())
    assert.doesNotMatch(JSON.stringify(g.save()),/桥下|钟楼|塔楼|路灯|长椅|投票口/)
  }
  assert.equal(covered.size,oldLabels.size)
})
