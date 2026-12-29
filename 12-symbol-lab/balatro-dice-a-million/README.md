# 先逛两家店，再看一局怎么长出来

[打开交互手册](index.html) 即可离线阅读。原文、录像和截图链接需要联网。

## 最值得回看的三个瞬间

1. [蓝色牌组首店](https://www.bilibili.com/video/BV1HgqQYUEbH/?t=80)。手里 $10，滑稽小丑花 $4 让同花加 10 倍率。又花 $4 开包拿闪示卡，初始 +0。到 [08:00](https://www.bilibili.com/video/BV1HgqQYUEbH/?t=480)，混沌小丑送的免费刷新与正常付费刷新都在养闪示卡。到 [17:35](https://www.bilibili.com/video/BV1HgqQYUEbH/?t=1055)，混沌与滑稽都已卖掉，成长留下。四手累计 392,403 分。把闪示卡成长归零，保持牌面和其他效果，四手合计 157,491。两者差 234,912 分，包含其他乘数的放大。该对照不模拟玩家失去这张牌后的重新决策。
2. [红色牌组金注 A](evidence/2537409124_1.csv) 的第 6 至 21 步。两次带 $7 进店。火箭、奸诈小丑、抽象小丑来自三个入口。纯经济牌也能被抽象小丑计入数量。一手两对有两张失效时，按规则复算 968 分。关掉火箭，剩 704 分。关掉奸诈，剩 304 分。
3. [红色牌组金注 B](evidence/2459594873_19.csv) 的第 37 至 41 步。先看见能随机复制一张小丑的幻灵，再卖两张，保留永恒模具作为唯一目标。得两张模具后，空位价值由一次乘法变成平方。第 150 步和 195 步又为同名牌放宽限制，并拿到第三张模具。通关见第 258 步。

## 用于我们自己的五件投掷实验

保持同一套落地得分与关卡，先跑一组直接发五件、一组看八件选五件。若袋中 14 件只有一件目标，单次看见它的概率分别是 35.71% 和 57.14%。记录玩家看见什么、选了什么、为什么放弃、用了哪种额外动作、落地后哪些效果真的触发。再单独试一件常驻物，让一个本来就想做的动作产生可见的持久收益。把道具替换和分数变化一起记下来。

用三个问题判断测试结果。第一件常驻物能否在下投立刻改变选法？即使没凑齐关键组合，过渡物能撑过几关？固定槽位都满了以后，新出现的东西还值得换掉谁？不要直接把高手金注的节奏当作我们游戏的平衡目标。

## 证据文件

| 文件 | 包含什么 |
|---|---|
| [首店](evidence/first800.csv) 与 [紧邻的开包动作](evidence/pack498.csv) | 800 个可对账首店，498 次第一动作开普通小丑包。ok 为真的 458 次可核对双候选、$4 差额及选择或跳过 |
| [前 9 轮](evidence/tempo.csv) 和 [前 18 轮](evidence/tempo18.csv) | 两份各自固定样本的出牌时持有物快照，分别覆盖第 2 至 9 轮、2 至 18 轮 |
| [逐张标记](evidence/handcheck.json)、[ID 对照](evidence/idmap.json) | 八个步骤的 expert_decisions 补证，含失效标记和牌型等级。400 个物件 ID 与可读名称的映射 |
| [小丑牌](evidence/Balatro.md) 与 [一掷百万](evidence/Dice.md) | 公开进度条预览图的时间点与逐段观察，保留原始链接。缺帧时以余额、卡面和分数复核 |
| [一掷百万图文笔记](evidence/DiceAMillion.md)、[逐图记录](evidence/DiceAMillion-runs.csv)、[补丁与开发日志](evidence/DiceAMillion-changes.csv) | 两局图文实录共 37 张图，32 条公告摘记。同一公告可能涉及多个系统 |
| [Balatro 效果表](evidence/Balatro-catalog.csv)、[Dice A Million 效果表](evidence/DiceAMillion-catalog.csv) | 分别 326 条与 316 条。后者有 15 颗骰子效果未核实，保留空值。未见统一价格的列也留空 |
| [阅读札记](evidence/articles.json) | 开发时间线、作者访谈、攻略、挑战与金注通关图集共 16 篇，含原文链接 |

## 复核方法

运行下面的命令可从保存的 JSON 重新生成离线网页。只需要 Python 3。

```sh
python3 assemble.py
python3 tools/verify.py
```

要从 Marco Costa 的事件分片重建四份统计与两局明细，可另安装 DuckDB，运行 `python3 tools/replicate.py`。程序按指定数据版本下载 run_events 的 10 个 Parquet 分片。也可使用 `python3 tools/replicate.py /path/to/data/run_events` 直接读取已有目录。筛选规则在 [first.sql](tools/first.sql)。其他网页、录像、简中翻译与单独的 expert_decisions 补证已在包内保存为整理记录，脚本不会重新抓取。环境有 Playwright 和 Chromium 时，`node tools/check.cjs` 会测试页面、筛选、数值复算和移动端宽度。

用 video_id 与 run_index 确认对局，用 step_index 和 frame_idx 核对事件。hand 为手牌，sel 是检测到的选中物件，cards 是商店单牌，packs 是封包，packchoices 是包内候选，jokers 是持有的小丑。选中标记有时残留，余额常在下一步更新。空数组可能代表未识别。金注 A 第 22 至 23 步有缺失购买，金注 B 未看到超大秘术包的第二次选择。来源没有提供可靠原始种子或这些局的准确版本。

## 来源和使用范围

- Marco Costa，2026，[Balatro Imitation Learning Dataset v2](https://huggingface.co/datasets/marco-costa-ml/balatro-imitation-learning/tree/8f858b01a35c2099d18f9f8ff4d00788e965de45)。对局记录的筛选、统计及中文整理按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 提供。数据来自公开视频自动识别，含同一视频里的多局，不能视为玩家总体的随机样本。
- [Balatro Wiki 贡献者](https://balatrowiki.org/w/Jokers)的卡表、译名和规则整理按 [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/) 单独提供。[Dice A Million Wiki 贡献者](https://diceamillion.miraheze.org/wiki/Dice)的效果表中文整理按 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 单独提供。各条有可追溯来源。商业项目使用时请区分研究笔记与可再分发资产。
- [TheSoul 商店生成逻辑](https://github.com/SpectralPack/TheSoul/blob/780c1c21d9c5c283f2229548ee715b5fc2578342/include/functions.hpp#L283-L353) 用于独立交叉检查。没有取得两款游戏的原作源码。未附游戏程序、图像或录像文件。
