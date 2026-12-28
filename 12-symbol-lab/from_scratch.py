"""从一朵花到一条邮路。Python 3.9+，只用标准库。

直接运行 python3 from_scratch.py 复算四章。
可选参数是网页中导出的「新符号设计单」或单壶「薄荷茶对照实验」JSON。
所有公式仅用于教程的简化模型。脚本不会读取游戏文件。
"""

import json
import sys
from collections import Counter
from itertools import permutations
from math import comb
from pathlib import Path

# 01. 画出每格的八邻域，不跨边。divmod 将一维编号换成行列号。
CELLS = range(20)


def adjacent(a, b):
    row_a, col_a = divmod(a, 5)
    row_b, col_b = divmod(b, 5)
    return max(abs(row_a - row_b), abs(col_a - col_b)) == 1


DEGREES = [sum(adjacent(a, b) for b in CELLS) for a in CELLS]
assert Counter(DEGREES) == {3: 4, 5: 10, 8: 6}


def neighbor_distribution(copies):
    """中心占去一格。将 copies 个同类目标放在剩下的 19 格。

    若中心有 d 个邻格，恰好 k 个目标相邻的摆法是
    C(d,k) × C(19−d,copies−k)。再平均中心可能落在的 20 格。
    """
    ways = comb(19, copies)
    return [
        sum(comb(d, k) * comb(19 - d, copies - k) for d in DEGREES)
        / (20 * ways)
        for k in range(copies + 1)
    ]


def expected(copies, payoff):
    return sum(p * payoff(k) for k, p in enumerate(neighbor_distribution(copies)))


# 02. 用同一份分布比较两种计次方式。
def price_symbol(base, bonus, copies, once):
    def payoff(k):
        triggers = min(1, k) if once else k
        return base + triggers * bonus

    return expected(copies, payoff)


def see_target(pool, acceptable, drafts):
    """每次三选一中不重复，跨次独立。这里只抽同一稀有度。"""
    miss = comb(pool - acceptable, 3) / comb(pool, 3)
    return 1 - miss ** drafts


# 03. 比较 1 个茶壶和 1 个固定给 2 的替代符号。
# 与网页的抽样模拟互相核对。这里直接计算精确期望，不使用随机种子。
DEFAULT = dict(turns=6, count=3, pots=1, reward=6, life=2,
               beeLink=True, food=True, cap=False)


def tea_value(settings, bees, chefs):
    if settings["pots"] != 1:
        raise ValueError("本递推只支持一把壶。多壶争抢请用网页中的模拟。")
    turns, count = settings["turns"], settings["count"]
    if not settings["beeLink"]:
        bees = 0
    if not settings["food"]:
        chefs = 0

    # 失去一株薄荷，也会让每只相邻的蜜蜂少拿 1。
    mint = expected(bees, lambda k: 2 ** k + k)
    cup = expected(chefs, lambda k: 2 * 2 ** (min(1, k) if settings["cap"] else k))

    # 状态只有“还有几株薄荷”。每次至多冲泡一杯，绝无补货。
    trigger = [1 - neighbor_distribution(m)[0] for m in range(count + 1)]
    mass = {count: 1.0}
    gain = -turns  # 茶壶每转的基础值比对照少 1。
    brews = 0
    for turn in range(1, turns + 1):
        next_mass = Counter()
        for m, prob in mass.items():
            hit = prob * trigger[m]
            next_mass[m] += prob - hit
            if m > 0:
                next_mass[m - 1] += hit
            future = turns - turn
            # 当转薄荷照常给钱。茶从下一转才开始产出。
            gain += hit * (settings["reward"] + min(future, settings["life"]) * cup
                           - future * mint)
            brews += hit
        mass = next_mass
        assert abs(sum(mass.values()) - 1) < 1e-10
    return brews, gain


# 04. 原创原型「夜航邮局」。用四个汉字直接读队列。
def mail_score(row, distance, prize):
    points = len(row) + row.count("灯")
    used = set()
    for i, tile in enumerate(row):
        if tile != "船":
            continue
        # 由近到远向左找，已送的信不能再次送出。
        for j in range(i - 1, max(-1, i - distance - 1), -1):
            if row[j] == "信" and j not in used:
                used.add(j)
                points += prize + (4 if "戳" in row[j + 1:i] else 0)
                break
    return points


def best_score(row, distance, prize, allow):
    scores = [mail_score(row, distance, prize)]
    if allow:
        for i in range(3):
            other = list(row)
            other[i], other[i + 1] = other[i + 1], other[i]
            scores.append(mail_score(other, distance, prize))
    return max(scores)


def mail_distribution(last="灯", distance=2, prize=4, allow=True):
    # permutations 按实例区分同类牌，不可用 set 去重。
    rows = permutations("信信信船船戳灯" + last, 4)
    day = Counter(best_score(row, distance, prize, allow) for row in rows)
    assert sum(day.values()) == 1680

    # 逐日卷积频数，不必把 1680³ 个三日组合逐个保存。
    total = {0: 1}
    for _ in range(3):
        new = Counter()
        for a, n in total.items():
            for b, m in day.items():
                new[a + b] += n * m
        total = new
    assert sum(total.values()) == 1680 ** 3
    return total


def success(distribution, quota):
    return sum(n for score, n in distribution.items() if score >= quota) / sum(distribution.values())


def lesson():
    print("01　蜂与花都在场的相邻率", f"{sum(DEGREES) / (20 * 19):.2%}")
    print("02　池中 43 种普通，四次三选一见到花", f"{see_target(43, 1, 4):.2%}")
    print("　　花粉瓶按目标计次 / 每转限一次",
          *(f"{price_symbol(1, 2, 3, once):.3f}" for once in [False, True]))
    for cap in [False, True]:
        settings = dict(DEFAULT, cap=cap)
        print("03　茶只翻倍一次" if cap else "03　茶允许多次翻倍")
        for bees, chefs in [(0, 0), (2, 0), (0, 2), (2, 2), (0, 5)]:
            brews, gain = tea_value(settings, bees, chefs)
            print(f"　　{bees} 蜂 {chefs} 厨　平均泡 {brews:.4f} 杯　净差 {gain:+.3f} 枚")
    for last in "灯信船戳":
        dist = mail_distribution(last)
        quota = max(q for q in dist if success(dist, q) >= .60)
        print(f"04　第八枚选{last}　达成 23 分的概率 {success(dist, 23):.2%}　60% 门槛 {quota} 分")
    assert round(success(mail_distribution(), 23), 4) == .6603
    assert round(success(mail_distribution(allow=False), 23), 4) == .3097


def check_export(filename):
    data = json.loads(Path(filename).read_text(encoding="utf-8-sig"))
    if "settings" in data:
        for bees, chefs in [(0, 0), (2, 0), (0, 2), (2, 2), (0, 5)]:
            _, gain = tea_value(data["settings"], bees, chefs)
            print(f"{bees} 蜂 {chefs} 厨的精确平均差额 {gain:+.4f}")
    elif "isolatedTest" in data:
        effect = data["effect"]
        value = price_symbol(data["base"], effect["bonus"], data["isolatedTest"]["targets"],
                             effect["oncePerTurn"])
        print(f"{data['name']}每转的孤立期望 {value:.4f} 枚")
        assert abs(value - data["isolatedTest"]["expected"]) < 1e-8
    else:
        raise ValueError("请使用网页导出的实验或符号 JSON。")


if __name__ == "__main__":
    if len(sys.argv) > 1:
        check_export(sys.argv[1])
    else:
        lesson()
