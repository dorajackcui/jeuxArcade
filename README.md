# jeux arcade

jeux arcade 是一组可以在浏览器里玩的小游戏。每个原型只试一个玩法，看看它能不能让人想再来一局。

## 16 · 狐火夜局 · 归灯

<a href="16-foxfire/"><img width="49%" src="16-foxfire/docs/preview.webp" alt="长明殿里，狐仙面前的五张签有一张露出了凶字"></a> <a href="16-foxfire/index.html"><img width="49%" src="16-foxfire/docs/map.webp" alt="从朱门到长明殿，五处灯火连成一条山路"></a>

两端都是凶签，送哪张都能让对面少一盏灯。可你拿走左边这张，藏在它后面的两张吉签就归谁了？沿山路过五关，或在十二道残局里试一试。第 2、5、9 题用同一排签，换一条规则，第一手就可能反过来。

[**游戏与运行说明**](16-foxfire/) · [单文件离线版](16-foxfire/index.html) · [互动玩法对照](16-foxfire/comparison.html) · [相似作品调研](16-foxfire/docs/comparison.md) · [策略与测试](16-foxfire/docs/verification.md)

## 14 · Dice Everything

### 补一杆 · Aftershot 7.1

<a href="14-everything-is-a-die/aftershot/"><img width="49%" src="14-everything-is-a-die/aftershot/docs/preview.png" alt="补杆后的结算画面"></a> <a href="14-everything-is-a-die/aftershot/design/guide.md"><img width="49%" src="14-everything-is-a-die/aftershot/docs/studio.png" alt="设计台里固定一手，只换一张消耗卡"></a>

从八件手牌里选出最多五件。等它们停稳，再决定要不要用掉这一轮唯一的补杆机会。12 轮、69 种投掷物、45 枚戒指、13 张消耗卡。设计台可以接手样局，也可以用同一批种子比较两种设计。

[**源码和本地运行**](14-everything-is-a-die/aftershot/) · [设计手册](14-everything-is-a-die/aftershot/design/guide.md) · [物件表](14-everything-is-a-die/aftershot/research/catalogue-release.csv) · [实验索引](14-everything-is-a-die/aftershot/research/manifest.csv)

[在线试玩](https://dice-everything-aftershot.dorajackcui.chatgpt.site/) · [在线设计台](https://dice-everything-aftershot.dorajackcui.chatgpt.site/studio/)（两个 Site 入口均需权限）

### 初版 · 万物皆可掷 Everything is a Die

<a href="14-everything-is-a-die/"><img src="14-everything-is-a-die/dist/dice.svg" width="76" alt="橙色骰子"></a>

先掷一对杯筊，再从三件物品里挑一件加入下一掷。抽到 9 分的签，要靠一平一凸的圣筊才能兑现。也可以让斜块托起香蕉，或用磁铁吸住螺母。24 种选项，八掷挑战 86 分。

[**源码与运行说明**](14-everything-is-a-die/) · [离线试玩入口](14-everything-is-a-die/dist/index.html) · [发牌与计分](14-everything-is-a-die/src/cards.mjs) · [原始 Site，需访问权限](https://everything-is-a-die.dorajackcui.chatgpt.site/)

## 13 · 岚汀系列

<a href="13-lanting/"><img width="49%" src="13-lanting/05-valley-letters/docs/studies/ref-niwa-shop.png" alt="岚汀长屋的窗格和屋檐"></a> <a href="13-lanting/"><img width="49%" src="13-lanting/05-valley-letters/docs/studies/ref-murren-shop.png" alt="米伦木屋的花箱和阳台"></a>

从一座暮色庭院到瑞士山谷，换掉屋顶、树种和地貌，玩家还会觉得自己在同一款游戏里吗？五个可以绕看的 3D 场景，记录了我们怎样用猫和门洞对比例，用两种镜头查构图，靠路边一根木标看出脚下的草地有没有在滑动。

[**风格迁移手记**](13-lanting/README.md) · [进入系列](13-lanting/index.html) · [四景校样台](13-lanting/lab.html) · [场景美术 Skill](.agents/skills/lanting-art/SKILL.md)

## 12 · 构筑游戏研究

把三款游戏放在一起看。每轮能看到哪些选项？选中的东西什么时候生效？位置满了以后，玩家还会换掉什么？

| 学习对象 | 研究入口 | 可以复核的记录 |
| --- | --- | --- |
| 幸运房东 · Luck be a Landlord | [10 局实机拆解](12-symbol-lab/reference/actual.md) · [43 种普通符号](12-symbol-lab/reference/common43/guide.md) · [概率与租金](12-symbol-lab/reference/probability/) | [801 转](12-symbol-lab/playtest/data/spins.csv) · [100 局首租实验](12-symbol-lab/reference/first-rent/) |
| 小丑牌 · Balatro | [从首店到通关](12-symbol-lab/balatro-dice-a-million/evidence/Balatro.md) · [150 张小丑与其他效果](12-symbol-lab/balatro-dice-a-million/evidence/Balatro-catalog.csv) | [800 个首店](12-symbol-lab/balatro-dice-a-million/evidence/first800.csv) |
| 一掷百万 · Dice A Million | [白掌与红掌的构筑拆解](12-symbol-lab/dice-a-million/) · [127 件职责与用量](12-symbol-lab/dice-a-million/items.csv) | [174 投](12-symbol-lab/playtest/data/throws.csv) · [得分复算](12-symbol-lab/dice-a-million/accounting.md) |

[**研究总目录**](12-symbol-lab/) · [12 局交互回放与核对方法](12-symbol-lab/playtest/) · [小丑牌与一掷百万录像研究](12-symbol-lab/balatro-dice-a-million/) · [幸运房东数据总览](12-symbol-lab/reference/)

## 11 · 点钞机 K-100

[![点钞机每数完一万元，就有一捆钱穿着球鞋在追光下做卷腹](11-cash-counter/preview/demo.gif)](https://coin-valley-payday.dorajackcui.chatgpt.site/)

按下橙色按钮。每数完一百张，一捆钱就会跳到旁边做卷腹。等两边都练起来了，按右下角的倒带键，看它们怎么回去。

[在线试玩](https://coin-valley-payday.dorajackcui.chatgpt.site/) · [有声演示](11-cash-counter/preview/demo.mp4) · [离线版与源码](11-cash-counter/) · [Blender 模型](11-cash-counter/model/K100-Studio.blend)

## 10 · Tunnel Theatre 隧道书

<a href="https://open-plan-tunnel-theatre.dorajackcui.chatgpt.site/#walk"><img src="10-tunnel-theatre/02-open-plan/open-plan.gif" width="49%" alt="Open Plan 的九张纸页收拢，办公室转到正面"></a> <a href="https://open-plan-tunnel-theatre.dorajackcui.chatgpt.site/inferno/#descend"><img src="10-tunnel-theatre/03-inferno/inferno.gif" width="49%" alt="Inferno 从井口转到整塔，再靠近第一层"></a>

[**Open Plan**](https://open-plan-tunnel-theatre.dorajackcui.chatgpt.site/#walk)　九张纸页合起来，红地毯一路铺到董事长办公室。点一下画面让镜头停住，看谁还在打字，谁已经睡着了。

[**Dante’s Inferno**](https://open-plan-tunnel-theatre.dorajackcui.chatgpt.site/inferno/#descend)　把隧道竖起来，纸页就成了楼板。从井口望下去，九个洞套在一起。镜头转到塔身，跟着但丁和维吉尔乘小电梯下到冰湖。

[三卷存档与制作笔记](10-tunnel-theatre/) · [第一卷 Overtime](10-tunnel-theatre/01-overtime/) · [办公室长卷](https://open-plan-tunnel-theatre.dorajackcui.chatgpt.site/#panorama) · [沿井道俯冲](https://open-plan-tunnel-theatre.dorajackcui.chatgpt.site/inferno/#dive)

## 08 · 请勿揭下

在槐树站下车，口袋里只有一张工作便条。用数字键或点击选项探索街区。人和 agent 可以用同一套选项试玩，手记和行动记录可以导出重放。

[图像试玩](08-paper-shift/index.html?view=scene) · [文字试玩](08-paper-shift/index.html) · [无剧透试玩说明](08-paper-shift/README.md)

## 07 · 溪畔邮局

[![猫邮差和红邮筒上的蓝鸟](07-creek-post/preview.webp)](07-creek-post/trail.html)

陪猫邮差往右过木桥，去废校找红纸鹤。可以踩木箱翻窗，也可以从侧门走进教室。下载后用支持 WebGL 2 的浏览器打开 `07-creek-post/trail.html`，方向键或 WASD 移动，空格跳跃。手机支持摇杆和跳跃键。

[邮局漫游](07-creek-post/index.html) · [黄墙后室](07-creek-post/studies.html?scene=backrooms&view=overhead) · [车间七版对照](07-creek-post/foundry-compare.html) · [废校五版对照](07-creek-post/school-compare.html) · [造型、配色与着色器手记](07-creek-post/README.md)

## 06 · 游线 Rill

<img src="06-rill/gallery/spider.gif" width="30%" alt="圣诞节蜘蛛把自己也挂上了树"> <img src="06-rill/gallery/dance.gif" width="30%" alt="单脚支撑的猫跟着节拍跳舞"> <img src="06-rill/gallery/doze.gif" width="30%" alt="台灯困得直点头">

让 AI 把一句话拆成部件和动作，再用同一套规则画成单线插画。打开造型实验，把线稿切成剪影，看看还能不能认出这三个角色在做什么。

[实验记录与 GitHub 调研](06-rill/RESEARCH.md) · [作品与源码](06-rill/) · [离线页面](06-rill/offline/) · [字体样张](06-rill/type.png)

## 05 · 倒带 REWIND

[![上排 V1 的机械随身听、鱼、伞和水母，下排 V7 的纸上夜航](05-rewind/preview/picks.jpg)](05-rewind/)

七块碎片拼回一台随身听。等鱼游过去，伞撑开，磁带从伞沿垂成水母的触须。下载后打开 `05-rewind/index.html`，可以把两版并排放在同一条时间线上。

**首选**　[V1 · 倒带](05-rewind/rewind/REWIND.mp4) · [V7 · 潮汐倒带](05-rewind/rewind-v7/REWIND-v7.mp4)　｜　[完整存档](05-rewind/) · [逐帧研究](05-rewind/RESEARCH.md)

## 第三期探索 · POP! 解压气泡膜

[![POP! 白手套轻轻压下窗边的一颗气泡](04-pop-office/preview.png)](https://pop-office.dorajackcui.chatgpt.site/)

[戳一张膜](https://pop-office.dorajackcui.chatgpt.site/) · [蜜桃夜景](https://pop-office.dorajackcui.chatgpt.site/?mode=overtime&time=night) · [玩 4×4 打地鼠](https://pop-office.dorajackcui.chatgpt.site/?mode=peek) · [V18 阶段存档](04-pop-office/RELEASE.md)

这一期做了一件没有分数和过关压力的数字玩具。可以慢慢戳，也可以一口气划过一整排。换到 4×4，等瘪下去的泡泡重新探头。没赶上，它会安静地蔫回去。

**V18 美术存档**　白手套停在泡顶，窗格倒影会沿着指腹微微下陷。划过一排，彩色水滴在相邻泡泡之间跳过去。六种膜和 4×4 冒泡都能切换昼夜。可以看[六版材质对照](04-pop-office/studies/Six.webp)，或下载后打开 `04-pop-office/studio.html`，回看 V7 的薄膜起伏和混音。

[制作手记](04-pop-office/MAKING.md) · [玩法和代码](04-pop-office/README.md) · [资产清单](04-pop-office/ASSETS.md) · [采样来源](04-pop-office/AUDIO.md) · [发行前检查](04-pop-office/RELEASE.md)

## 第二期探索 · 黑白等距寻物

![猫打盹、翻书、售票和赶路的四格动图](03-rain-market/motion.gif)

**街角住民**　[鱼骨巷](https://fishbone-lane.dorajackcui.chatgpt.site/)里，拨开树叶、推开井盖，就能发现躲起来的住民。到了[象鼻公园](https://fishbone-lane.dorajackcui.chatgpt.site/?level=2)，试着让乘客爬上象背，等它从象鼻滑下来，再去落点打招呼。两关各有 18 处互动。

**雨停旧货市**　每关找五位主角。在[旧货市](https://fishbone-lane.dorajackcui.chatgpt.site/market/)送乘客上末班电车，去[暗店街](https://fishbone-lane.dorajackcui.chatgpt.site/market/?level=2)找回跑出胶片的演员，再到[怪奇博物馆](https://fishbone-lane.dorajackcui.chatgpt.site/market/?level=3)把走失的标本送回展柜。

这次把等距构图、1 位黑白制版和动作分层串成了一套制作流程。博物馆从白模阶段就把空馆和展品分开，展品位置、动作和点击范围共用一份清单。在[分层制作台](https://fishbone-lane.dorajackcui.chatgpt.site/market/studio.html)选「浮空鸟笼」，拖动进度条，就能看到笼子提起时露出的钥匙鸟。

[制作笔记](03-rain-market/MUSEUM.md) · [24 张四宫格](03-rain-market/motion-set/四格/) · [96 张单图](03-rain-market/motion-set/单格/)

## 夜巡环线

![夜巡环线实际游戏画面：第六回合，押线前查看袋中余数](01-dead-circuit/preview.png)

《夜巡环线》A / B 两版均已接入「纸墨」：等距环线、剪影角色与静态纸纹取自共用视觉包，棋子、补给、伤害与可建造位置随对局变化。两版共用同一套画面和战斗系统，区别在步数和选路规则。

## 本地试玩

下载或克隆后，用浏览器打开根目录的 `index.html`，选择游戏或视觉样板。无需安装依赖，也无需构建。

如果更习惯通过 HTTP 访问，在仓库根目录运行：

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

然后访问 [jeux arcade 本地首页](http://127.0.0.1:8000/)。

## 仓库导航

| 目录 | 内容 |
| --- | --- |
| [13-lanting](13-lanting/) | **岚汀系列** · [五个场景与风格迁移手记](13-lanting/README.md) · [校样台](13-lanting/lab.html) · [参数与反馈](.agents/skills/lanting-art/references/calibration.md) |
| [10-tunnel-theatre](10-tunnel-theatre/) | **Tunnel Theatre** · [Overtime](10-tunnel-theatre/01-overtime/) · [Open Plan](10-tunnel-theatre/02-open-plan/) · [Dante’s Inferno](10-tunnel-theatre/03-inferno/) · 三本 3D 隧道书、配乐短片和建模源码 |
| [09-paper-shift-echo](09-paper-shift-echo/) | **请勿揭下 · 回声** · [新版图像试玩](09-paper-shift-echo/index.html?view=scene) · [文字试玩](09-paper-shift-echo/index.html) · [终端](09-paper-shift-echo/README.md) |
| [08-paper-shift](08-paper-shift/) | **请勿揭下** · [图像版](08-paper-shift/index.html?view=scene) · [文字版](08-paper-shift/index.html) · [终端试玩](08-paper-shift/README.md) |
| [07-creek-post](07-creek-post/) | **溪畔邮局** · [可玩路线](07-creek-post/trail.html) · [机位测试](07-creek-post/FRAMING.md) · [开源模型与着色器](07-creek-post/REUSE.md) |
| [06-rill](06-rill/) | **游线 Rill** · [造型实验](06-rill/figure.html) · [绘图与排字](06-rill/index.html) · [研究笔记](06-rill/RESEARCH.md) · [字体](06-rill/Rill-Regular.ttf) |
| [05-rewind](05-rewind/) | **倒带 REWIND** · [双屏放映页](05-rewind/index.html) · [逐帧研究](05-rewind/RESEARCH.md) · [纸纹与分色](05-rewind/look-tests/) |
| [04-pop-office](04-pop-office/) | **第三期 · POP! 解压气泡膜** · [玩法与测试](04-pop-office/README.md) · [美术与音效](04-pop-office/ASSETS.md) |
| [03-rain-market](03-rain-market/) | **雨停旧货市、暗店街与怪奇博物馆** · 三关共 95 处互动。[玩法与画稿](03-rain-market/README.md) · [分层制作](03-rain-market/MUSEUM.md) · [动图集](03-rain-market/motion-set/) |
| [02-alley-dwellers](02-alley-dwellers/) | **街角住民** · 在 1 位黑白鸟瞰图里拨动物件、寻找住民。[直接试玩](02-alley-dwellers/index.html) · [玩法与美术](02-alley-dwellers/README.md) |
| [01-dead-circuit](01-dead-circuit/) | **夜巡环线**：十格环线上的骰子生存构筑。[构筑试玩](01-dead-circuit/PLAYTEST.md) · [明袋与押线对照](01-dead-circuit/PLAYTEST-AB.md) |
| [visual/paper-ink](visual/paper-ink/) | **纸墨 0.1**：六色基础色、原创剪影、纸纹和可选 WebGL2 shader。[设计规范与接入](visual/paper-ink/README.md) |

新玩法放进独立的编号目录（如 `02-游戏名/`），在首页登记入口。共用配色与材质放在 `visual/`，不把游戏逻辑放进视觉包。
