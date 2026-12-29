# 作者提到过哪些构筑？

从原作者的公告和博客里能找到 **12 个点名的构筑方向，另有 1 个具体构筑例子**。作者在[设计问答](https://blog.trampolinetales.com/questions-and-danswers/)中说，游戏鼓励玩家在一局里采用多种策略，并用邪教徒说明为什么不希望每局都能强行凑成同一套。下表记录他用过的称呼，无法据此推定游戏总共有多少种流派。

| 出处 | 英文短语 | 本文译名与计数 |
| --- | --- | --- |
| [第 2 号补丁](https://steamcommunity.com/games/1404850/announcements/detail/3051721152650359038) | Suits builds、Seed/Plant builds | 花色、种子／植物。种子和植物在原文里合称一项。 |
| [第 3 号补丁](https://steamcommunity.com/games/1404850/announcements/detail/3049471889098458558) | Cat builds、Ninja and Mouse build | 猫、忍者和老鼠。后者按同名道具计一项。 |
| [第 4 号补丁](https://steamcommunity.com/games/1404850/announcements/detail/3041591859999248110) | Cultist build | 邪教徒。 |
| [第 7 号补丁](https://steamcommunity.com/games/1404850/announcements/detail/5652561542225446370)和[第 10 号补丁](https://steamcommunity.com/games/1404850/announcements/detail/4271087968787433636) | Bounty Hunter-heavy builds、Rabbit build | 重仓赏金猎人、兔子。第 7 号已经举过兔子的例子，第 10 号直接点名。 |
| [第 11 号补丁](https://steamcommunity.com/games/1404850/announcements/detail/2976304885455876914) | X-ray Machine and Fertilizer builds | X 光机、肥料。二者分列是本文的判断，前者影响矿石产出，后者影响种子生长。 |
| [第 14 号补丁](https://steamcommunity.com/games/1404850/announcements/detail/3210512992268460828) | Spirit builds | 灵魂。 |
| [2023 年 8 月平衡更新](https://blog.trampolinetales.com/the-big-buffs-update/) | Zaroff builds、Comedian build | 扎罗夫、喜剧演员。 |
| [第 14 号补丁](https://steamcommunity.com/games/1404850/announcements/detail/3210512992268460828) | a build with Maxwell the Bear and Beehives | 额外用例。蜂巢产蜜，熊吃蜜，Maxwell the Bear 道具增强熊。 |

只有花色在[更新预告](https://blog.trampolinetales.com/the-big-buffs-update-preview/)中被作者直接称为 *symbol archetype*。肥料是种植的一条分支，赏金猎人也可能使用扎罗夫的合同。用当前版本的赚钱方式来归类，可能会得到不同的数量。

## 如何复核

- 只统计原文直接把名称用于构筑的地方。十个独立表述，加上第 11 号补丁一句里并列的两件道具，得到十二项。熊与蜂巢另列。英文单复数、同方向的跨版本重提，以及官博和 Steam 上的同文只记一次。
- 快照含 344 条 Steam 新闻，其中 340 条署名 TrampolineTales，日期从 2020 年 10 月 7 日到 2025 年 11 月 7 日。纳入所有署名公告，包括热修。另查本地保存的 13 篇作者博客正文，覆盖其中三篇与 Steam 重合的文章。范围限于这批资料。
- 按英语完整单词检索 build、strategy、run、archetype 及其名词复数。Steam 正文 72 行、博客正文 26 行命中。12 行提供上表证据，19 行重提同一方向，67 行不计。博客正文按本地提取的段落、标题和列表计算，网页截图说明另查，发现一处 build 指旧版软件。
- [速通竞赛](https://steamcommunity.com/games/1404850/announcements/detail/4208126261065721907)只规定参赛类别。[联动挑战](https://steamcommunity.com/games/1404850/announcements/detail/3396296624397986396)只要求曾拿过老鼠并获胜。[第 12 号补丁](https://steamcommunity.com/games/1404850/announcements/detail/3023596067387848672)所说的切换冷冻披萨精华属于操作策略。同一篇中的幼儿加皮纳塔被称为 combo。以上均未并入名称计数。
- [13 条记录](authorbuilds.csv)列出原文用词和出处，[98 行核对表](authorcheck.csv)逐行给出取舍。[脚本](authorbuilds.py)可在原快照目录下运行。S326-62 表示 Steam 快照中从零开始编号为 326 的条目正文第 62 行。B43-40 表示博客 43.txt 第 40 行。
