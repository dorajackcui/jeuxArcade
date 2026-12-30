// Original design. Everything from text to probability calculations uses one record.
// Port suffix + supplies one condition, - uses it, * does both. A port affects
// recommendation and reward supply only. It can never award points by itself.
// Operation grammar: action [recipients] [source condition] [scale] [constant].
// The visible @ and an omitted operand read the same numeric control, n.
export const index={},list=[],dice=[],rings=[],cards=[]
export const titles={die:'投掷物',ring:'戒指',card:'消耗卡'}
export const tiers=['初始','普通','特别','稀有','典藏']
export const paths={
 杆:'连碰',边:'反弹',心:'靠拢',铁:'金属',小:'小点',对:'同点',顶:'高点',养:'成长',等:'留手',电:'充能',群:'增殖',时:'时机',钱:'经营'
}
function add(type,id,title,shape,rank,ports,role,n,rule,commands=''){
 const set={die:dice,ring:rings,card:cards}[type]
 const code=type[0].toUpperCase()+String(set.length+1).padStart(2,'0')
 if(index[id]||list.some(r=>r.title===title))throw Error('Duplicate ID or title '+id)
 const links=ports.split(' ').map(p=>({tag:p[0],out:p[1]!=='-',in:p[1]!=='+'}))
 if(links.some(p=>!paths[p.tag]))throw Error('Missing route for '+id)
 const ops=commands?commands.split('|').map(x=>{
  const [op,to='self',when='yes',scale='one',v='@']=x.trim().split(/\s+/)
  return {op,to,when,scale,n:v==='@'?null:Number(v)}
 }):[]
 const row={type,id,code,title,shape,rank,links,role,n,rule,ops}
 set.push(row);list.push(row);index[id]=row
}
const d=(...a)=>add('die',...a),r=(...a)=>add('ring',...a),c=(id,title,ports,role,n,rule,cmd)=>add('card',id,title,'card',1,ports,role,n,rule,cmd)
export const value=(cfg,id)=>cfg?.tune?.[id]??index[id].n
export const text=(cfg,id)=>id==='shell'?shell.rule:index[id].rule.replaceAll('@',String(value(cfg,id)))
export const label=id=>index[id]?.title??'空壳'
export const lookup=id=>id==='shell'?shell:index[id]
export const shell={type:'die',id:'shell',code:'—',title:'空壳',shape:'cap',rank:0,links:[],role:'负担',n:0,rule:'面值 0，算金属，可得加分。投出后清走。',ops:[]}
// 01–08. Basic faces. The two starters are not drafted.
d('four','四面骰','d4',0,'小+ 对+','起分',0,'读最高顶点，1 至 4 分。')
d('six','六面骰','d6',0,'对+ 顶+','起分',0,'顶面几点就得几分。')
d('eight','八面骰','d8',1,'顶* 对+','起分',10,'掷出 8，自身 +@。','add self max')
d('ten','十面骰','d10',1,'等- 顶+','起分',8,'在手里等过一投，自身 +@。','add self held')
d('twelve','十二面骰','d12',2,'顶+ 边-','放大',2,'碰过桌边，自身 ×@。','mul self wall')
d('twenty','二十面骰','d20',3,'顶* 时-','分配',5,'面值至少 10，其他件各 +@。','add other double')
d('ramp','斜骰','skew',1,'对+ 小+','分配',4,'自己是偶数时，所有偶数各 +@。0 算偶数。','add even even')
d('sun','日月币','moon',2,'铁+ 小+ 对-','放大',2,'与自己同奇偶的其他件各 ×@。','mul parity')
// 09–17. Objects can write and read real physical events within the same throw.
d('cash','铜钱','coin',1,'小+ 铁+ 心-','分配',6,'自己为 0 点时，近邻各 +@。','add near zero')
d('cap','瓶盖','cap',1,'边- 养+ 铁+','成长',3,'碰边，永久 +@。','grow self wall')
d('nut','螺母','nut',1,'铁+ 边- 杆-','放大',3,'同时碰边和碰到别件，自身 ×@。','mul self both')
d('ball','橡胶球','ball',1,'小+ 杆+ 边*','起分',2,'每撞到一件不同物品，自身 +@。碰边再 ×2。','add self yes contacts|mul self wall one 2')
d('mag','马蹄磁铁','magnet',2,'铁* 心+ 杆+','改局',3,'初掷吸引金属。撞到的金属各 ×@。','pull|mul metalTouch')
d('pad','海绵','sponge',2,'心- 养+ 小+','成长',1,'每件近邻永久 +@。','grow near')
d('wedge','木楔','wedge',2,'心* 杆+','全盘',3,'自身 +4。停稳时托住别件或叠在上面，全台 ×@。','add self yes one 4|team all piled')
d('tile','骨牌','domino',1,'小+ 对- 顶+','分配',6,'有别件与它同点时，同点组各 +@。','add group paired')
d('cell','干电池','cell',1,'电* 铁+','分配',6,'每第 2 次投出，放电。全台每件 +@。','charge self yes one 2|add all fired')
// 18–26. A compound toy spends a single slot and is counted once.
d('bowling','保龄球瓶','pin',1,'杆- 小+','分配',6,'自己参与连碰且倒下，连碰各件 +@。','add struck fallen')
d('star','五角星','star',3,'铁+ 群-','全盘',2,'本投至少 5 个不同品种，全台 ×@。','team all diverse')
d('cup','杯筊','cup',2,'群+ 小+ 时-','全盘',2,'一平一凸为圣筊，全台 ×@。','team all holy')
d('sticks','掷柶棒','stick',1,'杆+ 心+','起分',3,'四根占一格。每撞到一件不同物品，自身 +@。','add self yes contacts')
d('twins','双生小猪','pig',1,'顶+ 对+','放大',3,'两只的分相加。姿态相同，自身 ×@。','mul self twins')
d('lot','三面签','slip',1,'时+ 顶+','蓄势',2,'下投首件加这支签的面值 ×@。','nextAdd lead yes face')
d('bone','羊拐骨','bone',1,'养+ 对* 小+','成长',3,'有别件与它同点，自身永久 +@。','grow self paired')
d('plate','点心碟','plate',1,'心* 小+','分配',2,'每件近邻加本件面值 ×@。','add near yes face')
d('pencil','铅笔','pencil',2,'心- 杆+','放大',2,'笔尖前方半个平面内的其他件各 ×@。','mul forward')
// 27–32. Timing and debt.
d('banana','香蕉','banana',2,'等- 小+ 杆+','放大',2,'等过一投，撞过的其他件各 ×@。','mul touch held')
d('top','陀螺','top',2,'时+ 等+ 小+','蓄势',3,'下投首件 ×@。跨轮失效。','nextMul lead')
d('duck','小黄鸭','duck',3,'小* 对+','放大',3,'所有面值 1 的物件各 ×@，包括自己。','mul ones')
d('brick','积木','block',1,'小* 对+','分配',4,'所有 0、1、2 点各 +@。','add low')
d('tube','半截牙膏','paste',3,'群+ 小+ 钱-','放大',2,'其他件各 ×@。塞入 2 枚空壳，本轮补手优先抽。','mul other|debt self yes one 2')
d('boom','回旋镖','boom',2,'边* 养- 等+','调度',3,'碰边，自身 ×@ 并直接返手。','mul self wall|return self wall')
// 33–44. Technique variants keep the physical face map of their parent.
d('cueball','母球','ball',2,'杆* 小+','放大',2,'把它当出杆点，参与连碰的其他件各 ×@。','mul struckOther shooter')
d('pocket','落袋球','ball',2,'杆- 边- 钱+','经营',2,'碰边且参与连碰，结算拿 @ 枚筹码。每投一次。','cash self bankedHit')
d('knock','不倒翁','pin',2,'杆* 养+','成长',5,'参与连碰永久 +@。最终站立时自身 ×3。','grow self hit|mul self standing one 3')
d('chalk','蓝巧粉','block',1,'杆- 心+ 小+','分配',4,'出杆时，首击件每撞过一件物品 +@。','add shooter usedCue targetContacts')
d('crown','王冠星','star',4,'杆- 铁+ 群-','全盘',4,'连碰达到 4 件，全台 ×@。','team all chain4')
d('boot','闪电靴','boom',2,'边- 时+','蓄势',4,'每有一件碰边，下投每件 +@。','nextEach all yes banks')
d('railDie','贴库骰','d6',1,'边* 小+ 对+','分配',4,'碰过桌边的每件 +@。','add bank')
d('strip','斑马球','ball',3,'边- 杆- 小+','接收',1,'把其他碰边件的本地得分各收 @ 份。原件照常得分。','collect bankOther')
d('band','弹力圈','nut',2,'铁+ 边*','改局',2,'本投提高桌边回弹。所有碰边的金属 ×@。','bounce|mul metalBank')
d('saucer','金边碟','plate',2,'心* 边-','放大',2,'自己碰边时，近邻各 ×@。','mul near wall')
d('axis','圆心陀螺','top',1,'心* 小+','分配',7,'停在中圈的每件 +@。','add middle')
d('island','孤岛骰','d12',2,'顶+ 心-','放大',4,'停稳后没有近邻，自身 ×@。','mul self alone')
// 45–56. Lower faces, high faces and charge.
d('honey','蜂蜜罐','cell',2,'铁+ 心- 小-','分配',5,'每件近邻中的低点物，给所有近邻各 +@。','add near yes lowNear')
d('spoon','汤匙签','slip',3,'心- 小-','接收',1,'把低点近邻的本地得分各收 @ 份。','collect nearbyLow')
d('button','纽扣','cap',1,'小* 铁+ 养+','成长',2,'本次面值至多 2，自身永久 +@。','grow self low')
d('snow','雪团','ball',2,'小+ 对* 养+','成长',2,'每有一件与自己同点的其他件，自身永久 +@。','grow self yes matches')
d('code','暗号牌','domino',2,'对* 小+','放大',2,'本投中所有找到同点搭档的件各 ×@。','mul paired')
d('tally','记号笔','pencil',1,'对+ 养+','成长',2,'与本件同点的其他件，各永久 +@。','grow matches')
d('tower','灯塔骰','d8',2,'顶+ 小-','分配',1,'所有低点物加上本件面值的 @ 倍。','add low yes face')
d('summit','登峰骰','d10',2,'顶* 养+','成长',7,'掷出最高面，自身永久 +@。','grow self max')
d('scepter','权杖签','slip',3,'顶- 时-','放大',3,'面值最高的那一件 ×@。并列选出手最早的。','mul peak')
d('split','裂纹骰','d20',3,'顶+ 钱+','全盘',2,'全台 ×@。面值低于 6 时结算后碎裂，至少保留 5 件正式物。','team all|break self below6')
d('capacitor','蓄电帽','cap',2,'铁+ 电* 小+','蓄势',3,'每第 3 次投出放电，下一投全台 ×@。','charge self yes one 3|nextTeam all fired')
d('coil','感应线圈','nut',2,'铁* 电+','调度',1,'本次其他所有充能件多蓄 @ 格。','fuel other')
// 57–69. Alternative engine and economy pieces.
d('comet','彗星','star',4,'铁+ 电* 群-','全盘',5,'每第 3 次投出放电，本投全台 ×@。','charge self yes one 3|team all fired')
d('old','老方骰','d6',1,'养+ 对+','成长',1,'每次投出，永久 +@。','grow')
d('sprout','发芽豆','bone',2,'等- 养+','成长',4,'在手里等过一投，永久 +@。','grow self held')
d('cask','储蓄罐','pig',2,'等- 钱+','经营',2,'在手里等过一投，结算拿 @ 枚筹码。','cash self held')
d('weight','压舱块','block',2,'等- 养-','放大',3,'本轮第二次或更多次投出，自身 ×@。','mul self again')
d('spool','绕线陀螺','top',2,'等+ 时+ 群+','调度',3,'下投在补手后额外抽 @ 件。','nextDraw')
d('dawn','晨星','star',3,'时- 铁+','全盘',3,'本轮第一投，全台 ×@。','team all first')
d('clock','怀表','moon',3,'等- 时* 铁+','放大',3,'等过一投的其他件各 ×@。','mul agedOther')
d('pouch','口袋筊','cup',1,'群+ 对+','生成',1,'同投额外生成 @ 颗临时四面骰，不占出手位。','spawn four')
d('box','小猪扭蛋','pig',3,'群+ 养-','生成',1,'额外投出 @ 个首选件的临时复制品，继承刻分。','spawn first')
d('wheel','齿轮帽','cap',2,'铁+ 群- 小-','分配',3,'每有一件临时件或空壳，每件金属 +@。','add metal yes ghosts')
d('tax','零钱筒','cell',2,'钱- 铁+','起分',2,'每有 1 枚筹码，自身 +@，最多计 12 枚。','add self yes wallet')
d('feast','万花筒','d20',4,'群- 养-','接收',1,'袋中至少 18 件，收所有其他件的本地得分各 @ 份。','collect other fat')


// 45 long-term sockets. The geometry and time-window conditions use the same
// event names as the dice. No check for an exact set of item IDs is needed.
r('felt','台呢戒','ripple',1,'杆-','分配',5,'连碰成员各 +@，包括首击件。','add struck')
r('cueRing','撞针戒','arrow',2,'杆- 养-','放大',3,'首击件 ×@。','mul shooter')
r('loop','回力戒','orbit',3,'杆- 边-','追记',1,'连碰中撞过边的成员，最终收入各再记 @ 次。','repeat chainBank')
r('spare','双杆戒','cross',3,'杆+ 时+','调度',1,'每轮起始有 @ 次额外出杆。','stockCue')
r('breakRing','开球戒','target',2,'杆- 群-','全盘',2,'连碰达到 3 件，全台 ×@。','team all chain3')
r('cushion','弹簧戒','zig',1,'边+ 杆+','改局',4,'提高桌边回弹，所有碰边件 +@。','bounce|add bank')
r('rail','边线戒','corner',2,'边-','放大',2,'碰边者各 ×@。','mul bank')
r('brake','泊车戒','brake',1,'心- 边-','分配',5,'没碰过边的件各 +@。','add noBank')
r('fog','雾灯戒','sun',1,'心-','分配',6,'本投停在中圈的每件 +@。','add middle')
r('reef','珊瑚戒','cluster',2,'心- 群-','放大',2,'至少有两个近邻的件各 ×@。','mul crowded')
r('pyramid','塔顶戒','tower',2,'心- 群-','全盘',2,'停稳后任意一件叠在另一件上，全台 ×@。','team all stacked')
r('magnetRing','极性戒','mag',2,'铁- 心+','改局',2,'若有磁铁，初掷吸力加倍。碰到其他金属的金属各 ×@。','field|mul alloy')
r('weld','焊点戒','forge',1,'铁- 养+','成长',2,'金属本投碰到其他件，各永久 +@。','grow impactMetal')
r('load','配重戒','weight',3,'铁- 群-','全盘',3,'本投有至少 3 件金属，全台 ×@。','team all metals3')
r('coal','煤屑戒','dot',1,'小- 对+','分配',5,'面值 0、1、2 的件各 +@。','add low')
r('dawnRing','新月戒','moon',1,'小- 对-','放大',2,'奇数面各 ×@。','mul odd')
r('noon','日轮戒','sun',1,'小- 对-','放大',2,'偶数面各 ×@，包括 0。','mul even')
r('zeroRing','回收戒','orbit',2,'小* 铁+ 群+','生成',12,'每投多一枚临时空壳。所有 0 点件各 +@。','spawn shell yes one 1|add zero')
r('match','连号戒','pair',2,'对-','放大',2,'找到同点搭档的件各 ×@。','mul paired')
r('unison','合唱戒','note',3,'对- 小-','全盘',3,'同一面值至少 3 件，全台 ×@。','team all triplet')
r('deck','散花戒','star',2,'群- 对-','全盘',2,'至少 4 件且面值互不相同，全台 ×@。','team all distinct')
r('peak','山巅戒','hill',1,'顶-','放大',2,'面值至少 6 的件各 ×@。','mul big')
r('peakRing','头灯戒','crown',3,'顶-','追记',1,'掷出自身最大面的件，最终收入各再记 @ 次。','repeat max')
r('seed','种子戒','seed',1,'养+ 时-','成长',2,'每投首件永久 +@。','grow lead')
r('wood','年轮戒','rings',2,'养-','放大',2,'已获至少 4 永久加分的件 ×@，包括刚获得的。','mul engraved')
r('returnRing','旧友戒','clock',2,'养- 等-','放大',3,'本轮此前投过的同一实例各 ×@。','mul returned')
r('hold','琥珀戒','hour',2,'等-','放大',2,'留在手里等过的件各 ×@。','mul aged')
r('glove','手套戒','hand',1,'等+ 群+','调度',3,'常规补手目标增加 @ 件。','stockHand')
r('delay','发条戒','clock',1,'等- 时-','分配',4,'每等一投，出手时 +@，最多计算 3 投。','add aged yes age')
r('dynamo','电机戒','bolt',1,'电+','调度',1,'充能件每次出手多蓄 @ 格。','fuel all')
r('light','闪光戒','star',3,'电-','全盘',3,'有物件放电时，全台 ×@。','team all discharge')
r('arc','电弧戒','zig',2,'电+ 铁-','分配',7,'所有金属和充能件各 +@，双身份只给一次。','add conductive')
r('stage','剧场戒','sun',3,'时-','全盘',3,'本轮首投全台 ×@。','team all first')
r('last','终场戒','hour',3,'时- 等-','全盘',4,'本轮最后一投全台 ×@。提前离场无效。','team all last')
r('pulse','节拍戒','note',2,'时- 等+','蓄势',2,'主动出手不超过 3 件，下投全台 ×@。','nextTeam all short')
r('vane','风向戒','arrow',4,'时- 养-','追记',1,'每投首件的最终收入再记 @ 次。','repeat lead')
r('gem','碎晶戒','gem',1,'群- 小-','分配',8,'临时件和空壳各 +@，双身份只给一次。','add spare')
r('swarm','蜂群戒','cluster',3,'群-','全盘',3,'本投连临时件在内达到 6 件，全台 ×@。','team all six')
r('duet','双生戒','pair',4,'群+ 时+','生成',1,'每轮首投多 @ 件首选件的临时复制品。','spawn first first')
r('cache','大袋戒','pouch',2,'钱- 群-','全盘',2,'袋内有至少 17 件，全台 ×@。','team all bigBag')
r('mint','铸币戒','coin',1,'钱+ 时-','经营',2,'每轮第一投结算获得 @ 枚筹码。','cash self first')
r('pawn','典当戒','gem',2,'钱-','分配',2,'每有 3 枚筹码，每件 +@，最多计 5 组。','add all yes triples')
r('aisle','橱窗戒','ticket',1,'钱+ 群+','经营',1,'每店首次刷新减 @ 枚筹码，最低 0。','discount')
r('tailor','裁缝戒','cross',3,'钱- 养+','成长',1,'每投末位的主动出手件永久增加 @ × 已移除数，最多算 6 件。','grow tail yes cuts')
r('prize','奖杯戒','crown',4,'钱- 杆- 时-','全盘',3,'之前的投掷已达到本轮目标，本投全台 ×@。','team all over')
// 13 consumable interventions. Cards at different windows are mutually exclusive in timing.
c('draw','再摸一把','等+ 群+','调度',4,'现在额外抽至多 @ 件，超出补手目标也能留手。','draw')
c('paint','刷漆','等+ 小-','分配',6,'当前手里的每件本投 +@。后抽的不补。','paint')
c('etch','刻字','养+ 时+','成长',6,'现在选中的首件永久 +@，立即生效。','etch')
c('copy','翻模','群+ 对+','生成',1,'复制当前首件 @ 次。本投独立落地，之后消失。','copy')
c('slot','多一格','群+ 等+','调度',1,'本投主动出手位增加 @ 格。','slot')
c('battery','快充','电+ 时+','调度',2,'本投充能件各额外蓄 @ 格。','boost')
c('flip','反重力','边+ 心+','改局',5,'初掷中途重力向上 0.39 秒。翻落后，碰过边的各 +@。','pulse')
c('wax','打蜡','边+ 杆+','改局',4,'本投桌面摩擦降低，碰过边的各 +@。','slick')
c('extra','加杆券','杆+ 时+','调度',1,'本轮增加 @ 次出杆机会。每投最多打一杆。','extraCue')
c('power','重锤杆','杆+ 边+','改局',15,'本次出杆速度改为 @，向上分速改为 4，可能翻面。','power')
c('net','安全网','杆+ 顶-','改局',0,'出杆后若总分变低，恢复出杆前的整份结算。球杆和卡照常消耗。','save')
c('mark','封顶贴','顶+ 对+','改局',0,'把首选件的计分面值固定为自身最大面，不改变实际姿势。','max')
c('echo','再响一次','杆- 时-','追记',1,'出杆后，连碰成员的最终收入各再记 @ 次。','echo')
export const moments={draw:'ready',paint:'ready',etch:'ready',copy:'ready',slot:'ready',battery:'ready',flip:'ready',wax:'ready',extra:'either',power:'landed',net:'landed',mark:'ready',echo:'landed'}
if(list.length!==127||dice.length!==69||rings.length!==45||cards.length!==13)throw Error('目录不完整')

