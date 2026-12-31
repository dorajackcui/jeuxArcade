# Dice Everything

## 五个位置 · v7 实机试玩档案

[两人先玩 Dice A Million，再玩同一局号的《五个位置》](playtests/paired-31216/) · [决策与感受索引](playtests/paired-31216/decisions.csv) · [第五件换相机还是杯筊？](playtests/paired-31216/fifth.md)

四局共 240 投。可查当时的手牌、选项、原话和得分明细。这个目录保存试玩研究，下面的《补一杆》是另一套玩法。

## 补一杆 · Aftershot 7.1

[**游戏与设计台**](aftershot/) · [本地试玩](aftershot/index.html) · [本地设计台](aftershot/studio/index.html) · [设计手册](aftershot/design/guide.md) · [实验复现](aftershot/design/reproduce.md)

新版本独立保存在 `aftershot/`。下载后进入这个子目录运行 `node app/serve.mjs`，无需安装依赖即可试玩。当前目录下的 `dist/`、`src/` 和构建命令保留了八掷初版。

## 初版 · 万物皆可掷 · Everything is a Die

[线上试玩](https://everything-is-a-die.dorajackcui.chatgpt.site/) · [本地入口](dist/index.html) · [发牌与计分](src/cards.mjs) · [物理模拟](src/sim.mjs)

从一对杯筊开始。每掷结束后，在三件物品里选一件，或者跳过。选中的物品从下一掷开始加入，全局保留。八掷累计 86 分即达标，每局可以换两批候选。

## 试玩

下载本项目后，在支持 WebGL 2 的浏览器中打开 [dist/index.html](dist/index.html)。也可在项目目录运行 `python3 -m http.server 8080 --directory dist --bind 127.0.0.1`，访问 [本地试玩](http://127.0.0.1:8080/)。

- 第一批必有签筒。首签会在选择前亮出，签分有 1、4、9 三种。下一掷若任意一对杯筊一平一凸，收下全部签分。
- 在「自由配盘」里试试磁铁与螺母，或用斜块托起其他物件。被托起且不接触盘底的物件得 2 分叠放奖励，加入小盘子后增至 4 分。
- 拖动投盘旋转视角，切换俯视或慢放核对落姿。慢放不会重复计分。

## 开发与验证

已用 Node.js 24 验证。从项目目录运行以下命令。

```sh
npm ci
npm run build
npm test
```

构建用 esbuild 将 [src/main.mjs](src/main.mjs) 打包为 [dist/play.js](dist/play.js)。入口页、样式、图标和[第三方许可](dist/Notices.txt)直接保留在 dist 目录。渲染使用 Three.js，刚体模拟使用 Rapier 3D。

| 要研究什么 | 文件 |
| --- | --- |
| 24 个选项、复制上限、发牌与计分 | [cards.mjs](src/cards.mjs) |
| 杯筊、异形骰、奇物和道具 | [cups.mjs](src/cups.mjs) · [poly.mjs](src/poly.mjs) · [objects.mjs](src/objects.mjs) · [additions.mjs](src/additions.mjs) |
| 投掷、落姿和回放 | [sim.mjs](src/sim.mjs) · [view.mjs](src/view.mjs) |
| 7,000 次发牌与换牌、极端组合、完整流程 | [verify.mjs](verify.mjs) · [flow.cjs](flow.cjs) |
| 120 局抽样实验 | [test-run.mjs](test-run.mjs)，运行 `node test-run.mjs` |

## 存档范围

对应线上第 1 版，源提交 `d3628ed58e7328297258773907ba4155ed5fdfa0`。本次保留应用源码、锁定依赖的清单、测试及直接可玩的静态文件。没有复制托管身份配置、凭据或本地依赖目录。此版本仍然把盘中所有物件一起投出。
