# Dice Everything · 补一杆

可直接玩的桌面 Web 原型，以及和试玩共用抽牌、物理、结算代码的设计台。当前发布参数 `47c41891`，引擎 `aftershot-7.1`。目标环境为桌面版 Chrome / Edge，建议 1440 × 900，另测了 1280 × 720。未适配手机。

[在线试玩](https://dice-everything-aftershot.dorajackcui.chatgpt.site/) · [在线设计台](https://dice-everything-aftershot.dorajackcui.chatgpt.site/studio/)（需访问权限）

[本地游戏](index.html) · [本地设计台](studio/index.html) · [设计手册](design/guide.md) · [实验索引](research/manifest.csv)

[![第 11 轮的球台和本次结算](docs/preview.png)](index.html)

## 先玩一局

打开 [index.html](index.html)。文件已内嵌资源、字体、程序、三维物理和研究样本。若浏览器不允许从本地文件启动，可在解压目录运行 `node app/serve.mjs`，打开 [本机试玩](http://127.0.0.1:4207/) 或 [本机设计台](http://127.0.0.1:4207/#studio)。启动脚本只向本机提供这一份 HTML，试玩无需安装依赖。按 Ctrl+C 结束。

1. 第一手已选好五件。点手牌调整顺序或直接按空格投掷。没投的会留手，缺几补几。按 S 可参考建议，程序没有偷看落点。
2. 看过初掷，点桌上一件作首击再点目标，或按 A 取建议方向。Shift 点选改首击，方向键微调。按空格出杆。每轮默认一杆，可以不用。收分前可以看逐件算式。
3. 达标后选择继续冲分或提前收台换筹码。投掷物下轮进袋，戒指常驻，消耗卡可跨轮保留。悬停读效果，按住 Shift 看术语。
4. 觉得疑惑、很有趣或不平衡时按 N。标记记录当前选择、决策位置和你的备注。打开“记录”可以导出 JSON、重看任一投或接手某个标记。回到过去会代替当前分支，想保留两种结果先导出。
5. 顶栏切换回放速度、音效和设计台。瞬时模式只略过播放。关掉 WebGL 会使用二维落点显示，物理模拟不变。默认不联网、不上传记录。浏览器本机存储可能被清理，不同文件地址也未必共享进度，跨机器或切入口请导出再导入。

## 想判断设计有没有用

[![在设计台中保持手牌和落点种子相同，比较有无重锤杆的差异](docs/studio.png)](studio/index.html)

- 读 [研究手册](design/guide.md) 或在设计台打开“研究手册”。优先看 830001 那一杆。13 点变成 3,654 分，倒推是哪几层在放大。
- “物件库”逐件改主数值，“定向试投”固定一手只换一个条件。默认种子 4825 可以把重锤杆从组合中拿掉，64 对结果为 33 正、23 平、8 负。可保存配方和每投结果。
- “发牌概率”有逐格精算、商店冻结快照、手牌稀释和假设持有。第三格加权会影响获得机会，标签本身不会给分。
- “参数编辑”改目标、投数、供给、物价、筹码和物理参数。你的草案与正在进行的对局分开。“同种子对照”在浏览器后台跑真实程序，能导出两组结果与第一局 B 的完整记录。
- “实验结果”里的 B0–B3 与 Y0–Y6 都能载入。Y4 在同局参数下增加免费选戒次数，并给 B 组脚本设置为不买戒指。自己试玩时仍可看到商品，复现该条件需要主动不买付费戒指。
- “原作实机”内嵌《幸运房东》10 局与《Dice A Million》Demo 两局的研究记录。原作判断、引擎观测、我方实验和设计意图分开呈现。两局原骰子门后均未到一百万。当前包不含原作程序、商业美术、音频或反编译代码。

## 文件索引

| 用途 | 文件 |
|---|---|
| 机制、节奏、经济、13 个搭配方向、加入第 128 件 | [guide.md](design/guide.md) |
| 复现、数值定义、实验条件、复核边界 | [reproduce.md](design/reproduce.md) |
| 填一次实验假设和人类试玩观察 | [worksheet.md](design/worksheet.md) |
| 预先写下的目标与阶段选择 | [初版](design/protocol.md) · [第一次改动](design/iteration.md) · [决策拆分](design/levers.md) · [供给时点](design/economy.md) |
| 69 + 45 + 13 项逐件表 | [catalogue-release.csv](research/catalogue-release.csv) · [规则 JSON](research/library.json) |
| 12 轮、13 个方向、7 个时间方案 | [rounds-release.csv](research/rounds-release.csv) · [directions.csv](research/directions.csv) · [economy.csv](research/economy.csv) |
| 实验索引、发布局、实际操作、32 种物理外形 | [manifest.csv](research/manifest.csv) · [release-runs.csv](research/release-runs.csv) · [release-records.json.gz](research/release-records.json.gz) · [shapes.csv](research/shapes.csv) |
| 程序与数据入口 | [参数](research/release.json) · [物件](model/catalogue.mjs) · [抽取](engine/supply.mjs) · [计分](engine/score.mjs) · [回合](engine/game.mjs) · [物理](geometry/sim.mjs) · [决策](model/policy.mjs) |

## 开发与复核

在 Node.js 24 下测试。请在本目录运行命令。构建会同时生成游戏 `index.html` 和设计台 `studio/index.html`。`npm ci` 后执行 `npm test`、`npm run verify` 和 `npm run build`。打印实验计划使用 `npm run reproduce -- 3 --plan`。批量研究和浏览器回归步骤见 [复现说明](design/reproduce.md)。审核玩家导出的 JSON 可用 `npm run inspect -- 文件路径`，报告只写入本地。备注可能含个人信息，转交前应主动检查。

三维渲染为 Three.js，物理为 Rapier，标题字使用 Bungee。保留了 [依赖声明](art/Notices.txt) 和 [字体许可](art/Bungee-OFL.txt)。原作资料依据可定位到[固定的研究版本](https://github.com/dorajackcui/jeuxArcade/tree/8149bb4802089496e21dbc2f66eabd5fb6d74cb3/12-symbol-lab)。

