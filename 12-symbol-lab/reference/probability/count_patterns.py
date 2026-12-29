"""核算《幸运房东》Linux v1.2.24 的数量效应，运行 python3 count_patterns.py
只需要 Python 3 标准库。按已知的规则重算组合的数学分布，不运行游戏或读取原作文件。
给定四枚都已上场，5×4 等可能站位，其余格无干预，无道具（特别标明者除外）。
输出四枚符号的当转毛收入，未计全盘旋转费、获得成本、额外符号或跨转变化。

数值来源（行号针对 PCK 中的原始文件）
JSON/Symbols - JSON.json 428、530、558、638、651、989、1196、1506、1940
JSON/Items - JSON.json 203、265
Main.tscn 4285–4326 统计盘面，eachother 组少计一枚，即每枚看其他同类数。
Slot Icon.tscn 1255–1278 先加后乘，1280–1334 默认八邻，4754–4756 小丑，
4806–4807 钻石，4836–4848 忍者，4920–4922 邪教徒，5345–5349 螃蟹，5360–5385 花色。
"""
import itertools as it
from collections import Counter
import json


def near(a, b):
    # 行优先编号，同格不算，不能跨边。
    return a != b and max(abs(a // 5 - b // 5), abs(a % 5 - b % 5)) == 1


def crabs(cells):
    # 一对同行螃蟹双向给 3，因此一对贡献 6。
    return len(cells) + 6 * sum(i // 5 == j // 5 for i, j in it.combinations(cells, 2))


def suits(reds, blacks=(), jokers=(), ace=False):
    # 红桃和方块都算红，梅花和黑桃都算黑。四种都计入全盘三张门槛。
    both = reds + blacks
    base = 1 + int(len(both) >= 3)
    total = 3 * len(jokers)
    for color in (reds, blacks):
        for i in color:
            # 持有一件 fifth_ace 时，另一色也能提供相邻加值。
            support = sum(near(i, j) for j in (both if ace else color))
            total += (base + support) * 2**sum(near(i, j) for j in jokers)
    return total


def summarize(hist):
    count = sum(hist.values())
    average = sum(k * v for k, v in hist.items()) / count
    return {
        '站位数': count,
        '平均毛收入': round(average, 6),
        '至少12的百分比': round(100 * sum(v for k, v in hist.items() if k >= 12) / count, 6),
        '至少16的百分比': round(100 * sum(v for k, v in hist.items() if k >= 16) / count, 6),
        '毛收入对应站位数': dict(sorted(hist.items())),
    }


def run():
    points = range(20)
    a, b, c, d, e = (Counter() for _ in range(5))
    for cells in it.combinations(points, 4):
        a[crabs(cells)] += 1
        b[suits(cells)] += 1
        for red in it.combinations(cells, 2):
            black = tuple(i for i in cells if i not in red)
            c[suits(red, black)] += 1
            d[suits(red, black, ace=True)] += 1
        for joker in cells:
            red = tuple(i for i in cells if i != joker)
            e[suits(red, jokers=(joker,))] += 1

    assert sum(a.values()) == sum(b.values()) == 4845
    assert sum(c.values()) == sum(d.values()) == 6 * 4845
    assert sum(e.values()) == 4 * 4845
    assert d == Counter({s: 6 * f for s, f in b.items()})
    assert sum(s * f for s, f in b.items()) == 4845 * 8 + 2 * 55 * 153
    assert sum(s * f for s, f in a.items()) == 4845 * 4 + 6 * 40 * 153
    results = {name: summarize(hist) for name, hist in zip(
        ['四只螃蟹', '四张同色花色', '两红两黑', '两红两黑加一件 fifth_ace', '三张同色花色与一个小丑'], [a, b, c, d, e])}
    # 数量从 1 变化到 4，单纯全盘计数的对照。负值指四枚自身对全盘收入的贡献。
    results['上场1至4枚的合计毛收入'] = {
        '邪教徒': [n * (n - 1 + int(n >= 3)) for n in range(1, 5)],
        '钻石': [n * (5 + n - 1) for n in range(1, 5)],
        '忍者': [n * (2 - (n - 1)) for n in range(1, 5)],
        '忍者加一件 cursed_katana': [n * (2 + n - 1) for n in range(1, 5)],
    }
    return results


if __name__ == '__main__':
    print(json.dumps(run(), ensure_ascii=False, indent=2))
