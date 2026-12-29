# 做下一个构筑 Demo 前，翻哪份资料？

以《幸运房东》Linux 1.2.24 为参照。**先写下希望玩家在哪一手改变主意，再看错过搭档、来不及兑现、盘面已满时会怎样。** 原作的数值可以作对照组，自己的项目要重新测。

| 要做的设计决定 | 先读 | 再拿数据验证 |
|---|---|---|
| 首局什么时候给三选一，刚拿的符号算不算这一转 | [首租实验说明](first-rent/README.md) | [100 局前五转明细](first-rent/opening-500.csv) · [逐手候选与选择](first-rent/openings.csv) |
| 租金涨多快，哪个阶段该给核心 | [租金与发牌概率](probability/README.md) | [12 期参数](probability/rent.csv) · [修改卡池复算](probability/supply.py) |
| 普通档让玩家先学什么 | [43 枚逐项手册](common43/guide.md) | [职责、收益和去向](common43/common43.csv) · [29 枚对应的历史改动](common43/changes.csv) |
| 生产、变形、诅咒和稀有度加成如何定价 | [触发概率与例外](probability/symbol-rates.md) | [29 种符号的 30 条参数](probability/symbol-rates.csv) · [牛奶持有期限](probability/milk_horizon.json) |
| 新符号会喂给谁，是否稀释旧搭配 | [145 种符号与 55 组身份](atlas/README.md) | [基础面值、档位与规则](atlas/symbols.csv) · [定向搭配 291 行](atlas/matches.csv) · [可填写的策划工作表](atlas/符号策划工作表.xlsx) |
| 哪些搭配能一起成长 | [五局具体选择](common43/trace/README.md) · [同局多条路线](atlas/trace/README.md) | [7,926 转明细](atlas/trace/spins.csv) · [24 组判据对照](atlas/trace/sensitivity.csv) |
| 应该调数值、调出现概率，还是加一种配件 | [作者改动理由](common43/history.md) · [设计方法](design/README.md) | [作者用语和出处](atlas/author.md) · [对照实验结果](design/numbers.json) |

## 一条从发牌到结算的检查流程

1. **先定期限。** 第一层开局 1 币，五枚各产 1，转一次花 1，五转后交 25。一路跳过只攒到 21。第一转结束后拿一个固定给 1 的符号，并让它连续上盘四次，才刚好交得出。
2. **把展示、拿取和生效分开记。** 常规开局先旋转结算，随后三选一或跳过。选中的符号即使立刻出现在空位，也不追补刚结束的收入。由符号在结算中生成的对象另走一套流程，有空位时可能当转连锁。[时点与例外](common43/verify.md)
3. **让早期选择有后续。** 初始珍珠可吃贵妇倍率、被地质学家摧毁或被潜水员移除。第 61 局先靠矿工拿钱，等地质学家成长后又移除矿工。检查一枚新符号的出现，会让玩家下次改拿哪一枚旧符号。
4. **分开衡量收益和达标。** 四只螃蟹和四张同色花色的期望收益都在 11.5 左右。若只差 12，达标率约为 25.18% 和 53.11%。若差 16，变成 25.18% 和 6.07%。[全部站位分布](probability/count_patterns.json)
5. **复盘失败。** 保留候选、选择前后余额、上盘次数、首次触发、退出方式、剩余位置和到期缺口。若符号总能拿齐却迟迟没有收益，先检查位置和触发时点。若强得人人都拿，分别试改首次收入、后续收益和出现频率。

### 下次做新符号时可以复制的实验记录

| 要记录的量 | 对照版本 | 改动版本 |
|---|---|---|
| 唯一改动，其他条件保持相同 | 43 种普通，猫能喝 1 种 | 加 1 种猫也能喝的饮品 |
| 交租前四手见过至少一种饮品 | 25.12% | 43.55% |
| 同期见过另一枚指定普通的概率 | 25.12% | 24.61% |
| 实测展示、可选、拿取和首触发局数 | 待测 | 待测 |
| 交租时仍未退出的数量、空位、达标率 | 待测 | 待测 |

前三行是假设模型。跑自己的 Demo 时，使用相同一组种子，记录楼层、版本以及选择策略。抽取次数发生分歧时，保留逐手日志核对。

## 哪些结论可以直接用

- **原作规则**按提供的 Linux 1.2.24 核对，原包与输入指纹见 [inputs.json](atlas/inputs.json)。[旧教学样本勘误](corrections.md)列出奶牛、非普通池、种子等差异。附录的文件行号对应同一版本的原始资源。
- **作者意图**以[访谈](https://blog.trampolinetales.com/questions-and-danswers/)与[补丁原文](common43/history.md)为据。没有证据表明 43 是作者预设的最优池容量。七组首要用途、九项可重叠的职责和旧课四种收益机制分别回答拿来做什么、能做哪些事、整套组合怎样赚钱。
- **样本观测**来自[社区项目的 100 局原作轨迹](https://github.com/ziybkyle/lbal-rl/blob/8f229dd71937f17f4f49ce1decbfac06386724a0/alignment/README.md)，由 AI 在第 20 层操作，未证明和本地构建完全同版。前五转的 500 条账目中，442 条能精确复算，58 条由快照只能确定上下界。范围内吻合不能确认每个触发者。7,926 转来自另一套过滤条件，样本不可相加。
- **模型估计**在各页列明独立性、档内抽取、同盘条件和计数范围。抽到、凑齐、触发、付得起租是四种不同的统计结果。

## 离线交互与复算

下载目录后，直接用浏览器打开 [逐枚手册](common43/index.html)、[首租实验](first-rent/index.html)、[全符号图谱](atlas/index.html) 或 [设计课](design/index.html)。GitHub 网页查看 Markdown 和 CSV 更方便。这个目录不含游戏包、原作代码、美术、音乐或完整轨迹。

在仓库根目录用 Python 3.9+ 运行。第一条只用标准库与仓库数据。第二条可选，用[固定版本轨迹](https://github.com/ziybkyle/lbal-rl/blob/8f229dd71937f17f4f49ce1decbfac06386724a0/alignment/trajectories_100.jsonl.gz)从头核算，若另有同版本自购 Linux 包，可追加 `--game /path/to/luck-be-a-landlord-linux.zip` 只读核对。文件放在仓库之外。

```sh
python3 12-symbol-lab/reference/check.py
python3 12-symbol-lab/reference/check.py --trace /path/to/trajectories_100.jsonl.gz
```
