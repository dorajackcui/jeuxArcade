# 《幸运房东》首租前的选牌实验

双击 index.html 离线查看。原作数据按用户提供的 Linux v1.2.24 核对。中文为简译。页面末尾列有场景行号和外部来源。新档第一层的规则与公开样本的楼层请分开看。

- [前五转的 500 行逐转账目](opening-500.csv)保留转前、选前、选后余额，候选与决定。498 次拿取、2 次跳过，选前和选后余额均相同。442 转可定出唯一毛收入，58 转只可确认区间，全部落在区间内。若同时持有同版游戏包和轨迹，[复核脚本](verify_mechanics.py)能重新生成明细，见[统一运行方法](../README.md)。
- symbols.csv 为四档基础 ID 与稀有度，共 145 种。
- pairs.csv 为前一版定向条件表中两端都是普通的 22 对，含效果摘要及 Slot Icon.tscn 参考行。它们可以提供一次配合，有些只是很小的配合。
- openings.csv 逐行列出 100 局的前四轮、租后候选和选取情况。实际第 20 层原版 AI 轨迹开局另有无效符号。种子和日志顺序来自社区项目 ziybkyle/lbal-rl，未认定与 Linux 包完全同版。
- 用 Python 3.9 以上运行 python3 audit.py 可以离线复算。参数 N 超过 43 时补入无关候选，采用相同的 22 对，未把实际稀有符号加入普通池。动态规划用每轮等概率三选一、轮间独立，最大化至少选过一对符号的概率，未模拟保留、触发或房租。已收集符号的搭档组成下一轮可直接成功的集合，集合相同的历史可合并。将候选按后续最优成功率升序排列，前方有 i 个选项的候选会在 C(i,2) 个三元组里排名最高。概率相同时随意打破平局，期望值相同。
- 运行 python3 audit.py /path/to/trajectories_100.jsonl.gz 可以复算实局核对。事后可配的判据允许利用全部四轮候选信息，两张须分轮选（起手已有的可直接用），逐对独立检查。实际选过只看起手与四次取舍，不证明结算时曾经同时在场。是否摧毁牛奶按第五转结算后的累计摧毁记录统计。
- [作者谈策略及早期复杂度](https://blog.trampolinetales.com/questions-and-danswers/)　[轨迹项目说明](https://github.com/ziybkyle/lbal-rl/blob/8f229dd71937f17f4f49ce1decbfac06386724a0/alignment/README.md)　[轨迹下载页](https://github.com/ziybkyle/lbal-rl/blob/8f229dd71937f17f4f49ce1decbfac06386724a0/alignment/trajectories_100.jsonl.gz)
