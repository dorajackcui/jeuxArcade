# 复现与证据边界

## 三种版本别混用

引擎标记为 `aftershot-7.1`。发布参数 `47c41891` 见 [release.json](../research/release.json)。实测统计中保留的旧基准 `cedf12ea` 见 [defaults.json](../research/defaults.json)。二者只差停稳上限 1,600 和 1,200。旧局缺少 `solverLimit` 时按 1,200 解析。`model/rules.mjs` 中的 `baseline` 更早，对应双卡货架、第二轮 58 分的 T0。`model/current.mjs` 明确引用当前发布参数。生成新命令行样本时请指定发布文件。

程序版本表示规则语义，参数标记只用于识别设置。它不校验程序文件是否被改过。改操作语义、概率分配算法或物理模型，要提升版本、分开存档和重跑证据。修文案、UI 和追加非计分标记不改变演算规则。

## 快速启动

从完整源码包的根目录运行。测试环境 Node.js 24.22.3。浏览器端建议桌面 Chrome 或 Edge，使用现代 JavaScript、Blob Worker、WebAssembly。内嵌的开发用研究页面只在打开“原作实机”时加载。游戏和模拟都不依赖外部接口。外部研究链接由用户点击后才访问。无需编译即可用 `node app/serve.mjs` 启动内置页面。端口冲突可用 `node app/serve.mjs 4217`。

```bash
npm ci
npm test
npm run verify
npm run build
npm start
```

在本机打开 `http://127.0.0.1:4207/`。`#studio` 直接进入设计台。生成独立的试玩、设计入口、主要数据表和研究手册可执行 `node app/deliver.mjs local/desktop`。`npm ci` 需要正常 npm 缓存或软件源。项目没有把 node_modules 放进分发包。

- `npm test` 对 127 条效果逐件断言。稀少状态用可控的构造局面直接指定面、关系和进度，另有真实物理投掷。还检查状态转换、次数、金钱、循环、非法命令、重算无副作用、保护、临时件上限、40 刚体、6 份样局共 276 投、7 个定向案例、相同种子 64 对与 45 种回看提示。
- `npm run verify` 从压缩逐局摘要重算汇总、差值、发牌概率和资格。显式三重枚举核对三格的边际。对所有发布局复查账单加总及动作位置，另抽若干局作独立物理复算。它不是“所有策略从头重打一次”。发牌概率模型用归一化实数权重，不模拟浮点边缘的离散随机数舍入。
- `npm run study` 从包内压缩摘要恢复图表和 CSV，复算选中样局与默认的 64 对定向试投。不会重打完整试验。`runs-private/archive` 是该命令的生成目录。
- 构建时将 Three.js、Rapier 兼容版 WASM、图形、字体与 Worker 捆在单一 HTML 里。Rapier 的兼容包初始化可能打印一次弃用提示，不影响校验。

## 把一局玩过的记录还原

```bash
node experiments/records.mjs get mixed 930000
npm run inspect -- runs-private/mixed-930000.json
npm run inspect -- research/samples/830001.json
```

`records.mjs get` 从 [所有发布局记录](../research/release-records.json.gz) 取指定局。策略为 `mixed` 或 `cue`，种子 930000–930767。`inspect` 也接收玩家从网页导出的 JSON。先逐投复算，再将带标记的决策、当前手牌、账单、受益者、事件和下一步实际决定写入 `local/reviews`。备注作为玩家观察原文，仅用于回看。文件会包含备注，分享之前请自行核对。

操作数组按顺序记录 `card`、`roll`、`cue`、`pay`、`take`、`buy`、`cut`、`refresh`、`next`。出手和需要对象的卡记录选择的有序 uid。`ledger` 只作验证，不能指定下一次的姿势或收入。`ledger.move` 从 0 数起，指向当前 `pay` 在 `decisions` 的位置。标记 `notes.step` 为已经执行的操作数。回到标记时仅保留到那一刻的状态。标记不进入概率、估值、得分或种子。

整批动作逐一跑完整物理可执行 `node experiments/records.mjs replay`。也可先 `node experiments/records.mjs extract`，再重算下列分层统计。

```bash
node experiments/measure.mjs runs-private/full/release/logs research/measures-release.json release mixed
node experiments/measure.mjs runs-private/full/release/logs research/measures-cue.json release cue
```

浏览器按建议按钮重新瞄准时，系统的 atan2 与 Node 独立计算角度可能相差极小。跨引擎重新选方向的点击测试只对角度留 1e-12 容差，分数、物理读数、决策结果和其他账本字段必须相同。导入同一份操作文件时会直接沿用其中的角度，逐项严格复算。

## 修改一个数字后如何重跑

```bash
node experiments/batch.mjs mixed,cue 3 970000 local-three.json 1 research/release.json
node experiments/group.mjs runs-private/new-a mixed,cue 96 970000 research/release.json 3 log
node experiments/group.mjs runs-private/new-b mixed,cue 96 970000 design/variants/B1.json 3 log
```

`group` 依次接收目录、逗号分隔的脚本、每脚本的局数、首种子、参数 JSON、并行数及可选的 log。并行数需整除局数。B1 文件是旧基准的每轮两杆，示例用来学习命令。严格单变量请从发布文件复制，保留相同 solverLimit，只改 cues。命令行也接受设计台导出的带外层 config 的参数 JSON，可以把文件路径直接传给 batch 或 group。网页参数不自动覆盖正在试玩的局。

### 全部从头跑

请用单独的源码副本。命令会更新该副本的 `research`。总量超过五十万投，另有统计二次复算，需要较多 CPU 时间和本地空间。先看命令计划。

```bash
npm run reproduce -- 3 --plan
npm run reproduce -- 3
npm run verify
npm run build
```

`experiments/reproduce.mjs` 依次重建物理样本、调参组、旧基准、选择分叉、物品曝光、发布组、连碰决策拆分、奖励拆分、时点实验和 CSV。推荐 3 或 4 个并行进程，可用 1。报告随当前规则重新生成。修改规则后，旧版断言失败提示要复核差异，请勿为了通过测试静默替换预期。新研究开新文件夹，保留已发布快照与历史种子。

## 样本如何计数

[manifest.csv](../research/manifest.csv) 有 58 行实验条件，15,744 条程序对局，共 525,791 投。同一批种子跨策略复用，用于配对。连通关之前就失败的局也计入。不能把同一种子下的八个变体当成八个独立随机世界。下表排除原作、单投、分叉、UI 验证和为核对而重复跑过的局。

| 组 | 种子区间 | 局 | 投 | 用途 |
|---|---|---:|---:|---|
| T0–T3 | 730000–730095 | 384 | 13,840 | 货架、价格、第二轮校准 |
| 旧基准及控制 | 830000–830383，偏好脚本到 830191 | 8,256 | 264,975 | 25 组决策与发牌策略 |
| B0–B3 | 750000–750143 | 1,152 | 40,788 | 4 套参数 × 2 脚本 |
| 发布 | 930000–930767 | 1,536 | 53,288 | 综合、连碰偏好，保留全部动作 |
| levers | 951000–951255 | 2,048 | 72,056 | 免费选择、购物、选件 2³ 交叉 |
| split | 961000–961255 | 1,024 | 36,396 | 免费物和戒指 2² 交叉 |
| Y0–Y6 | 963000–963191 | 1,344 | 44,448 | 免费戒指时点及商店依赖 |

- `results.json.gz` 的 trials 内含 group、plan、config、rows。`iteration-runs.json.gz` 依次是 B0–B3 与发布。`levers-runs.json.gz` 的 mask 按低三位分别开关奖励、购物、选件。`split-runs.json.gz` 的低两位开关免费投掷物和免费戒指。`economy-runs.json.gz` 是 Y0 至 Y6。压缩文件为 gzip 后的 UTF-8 JSON。
- `catalogue-release.csv` 里的“首轮”指尚未取得其他物件、冻结当前持有的场景。样局 8 轮是 830005 第 8 轮领取前，按发布参数重算。出现率为 0–1 小数。同一回合两个同类商店格和三个免费格均无放回，同一件跨店可再出现。曝光、领到、购买和使用按各自计量，不用商店上架数直接除通关数。投掷物的正式出手数不含副本。署名事件包括成长、充能、蓄势等，手牌上限、折扣等被动不一定写事件。`catalogue.csv` 是旧基准。
- `rounds-release.csv` 的均分线以本轮目标除以出手上限。`release-runs.csv` 按种子汇总。`directions.csv` 的共现要求同投不同 ID 的条件端和使用端。不要求这一投实际有收益，初始件不计。`report.json` 的原始面值阶段是规则读取到的面，包括封顶贴，区别于物理 solver 的 raw。
- P10、P50、P90 用升序样本下标 `floor((n−1) × p)`。三列互相独立，偶数样本取较低次序值。个体比例区间用 Wilson。配对通关差取每对 1、0、−1 的均值加减 1.96 倍标准误，方向按表头。多开关主效应在每个种子内部先合并。极小样本和稀疏非一致对不要解读区间。多重探索未校正。
- 另有 192 个起点、190 个可分叉的第二轮选戒界面，各四支。固定手牌试验默认 64 对。32 种外形各单投、混投 256 次。基础球杆试验 1,024 个初掷状态，各走四种施力。这些专门试验不计入整局数。
- 统计的 timeout 仅计**最终采用的计分结果**触及上限，不能据此声称每次初掷、中间试杆或被安全网拒绝的模拟都停稳。十条最终记录触及上限，对应四个局面。旧基准 830354、830051 在 1,224 与 1,208 步停稳。750059 在四个 B 组复现同一手，1,472 步停稳。951085 在四个开关组复现，1,856 步停稳。逐件分数均未变。详见 `plate.json`、`moon.json`、`edge-pilot.json`、`edge.json`。

## 浏览器操作验证

可选依赖为 Python Playwright 和 Chromium。测试在短暂的回环地址加载一份 HTML，随后进入离线状态。用页面上实际按钮和导出文件校验，不向应用注入游戏状态。`gl` 用 Chromium 的软件 WebGL 模式。默认关闭 WebGL 验证平面后备渲染。可设 `CHROMIUM` 指向二进制，`DE_HTML` 指向某个交付入口，`SNAP` 指向已存在的截图目录。

```bash
python3 tests/browser.py 830005 1440x900 gl
python3 tests/browser.py 830001 1280x720
python3 tests/studio.py 1280x720
python3 tests/studio.py 1440x900
python3 tests/feedback.py
```

浏览器的默认模式、文件地址、同源存储和本机网络策略由设备决定。云端受管 Chromium 禁止直接使用 file 地址，因此完整界面验证是本机 HTTP 加载后断网。未验证手机端、Safari、Firefox 或真人平均游玩时长。

