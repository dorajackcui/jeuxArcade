"""复核第 20 层 AI 样本中的构筑共存迹象，Python 3.9+ 标准库。

python3 trace_builds.py trajectories_100.jsonl.gz new-output
只读社区原版实机记录。复算的是筛选条件，未运行游戏或替样本作选择。
"""
import argparse
import csv
import gzip
import hashlib
import json
from collections import Counter
from itertools import combinations, product
from pathlib import Path
from typing import NamedTuple


SHA256 = "79c9d79dffa68f14dc29150de811eb25565af13942d0245b477314abd3452388"
GROW = {
    "archaeologist": "地质学家", "diver": "潜水员", "mrs_fruit": "水果夫人",
    "pirate": "海盗", "pear": "梨", "amethyst": "紫水晶", "dove": "鸽子",
}
COUNT = {"diamond": "钻石", "crab": "螃蟹", "cultist": "邪教徒", "suit": "四花色合计"}
ALL = {**GROW, **COUNT}
SUITS = ("clubs", "spades", "hearts", "diamonds")
BASE = (3, 3, 2)  # 永久值、同屏数、已观察到上涨的转数


class Spin(NamedTuple):
    turn: int
    raw: Counter        # 结算后同屏数，未检查结算计数
    bonus: dict         # 只收录前后唯一、上盘且给钱的符号
    raised: Counter     # 本局至此，观察到上升的转数
    paid: dict          # 核对过上盘及给钱次数的群体
    crabs: list         # 盘面第几格，从 1 起

    def hits(self, minimum=BASE):
        bonus_min, count_min, turns_min = minimum
        hits = {k for k, (_, v) in self.bonus.items()
                if v >= bonus_min and self.raised[k] >= turns_min}
        hits.update(k for k, v in self.paid.items() if v >= count_min)
        return hits

    def rises(self):
        return {k for k, (a, b) in self.bonus.items() if b > a}


def paid_group(a, b, name, n):
    """前后数量不变，排除待入、销毁、移除，合计计数恰增 n。"""
    if n == 0:
        return None
    x, y = ([i for i in t["deck"] if i["name"] == name] for t in (a, b))
    if len(x) != len(y) or len(y) < n or any(i.get("pending") for i in x + y):
        return None
    if any(a[f].count(name) != b[f].count(name) for f in ("destroyed", "removed")):
        return None
    for f in ("times_displayed", "times_coins_given"):
        if sum(i[f] for i in y) - sum(i[f] for i in x) != n:
            return None
    return x, y


def scan(game):
    a = game["init"]
    raised = Counter()
    last = {}
    for event in game["events"]:
        b = event["after"]
        if (event["op"]["op"] == "spin" and a.get("cphase") == "spin"
                and b.get("cphase") == "add_tile" and not a["boss"] and not b["boss"]
                and b["spins"] == a["spins"] + 1):
            board = b["board"]
            assert len(board) == 20
            raw = Counter(board)
            raw["suit"] = sum(raw[k] for k in SUITS)
            bonus, paid = {}, {}
            for k in GROW:
                group = paid_group(a, b, k, raw[k])
                if not group or len(group[0]) != 1:
                    continue
                x, y = group[0][0], group[1][0]
                # 样本中相邻两次合格观测之间，没有这三项的回退。
                assert k not in last or all(x[f] >= last[k][f] for f in
                                             ("bonus", "times_displayed", "times_coins_given"))
                last[k] = y
                assert int(x["bonus"]) == x["bonus"] <= y["bonus"] == int(y["bonus"])
                bonus[k] = (int(x["bonus"]), int(y["bonus"]))
                raised[k] += y["bonus"] > x["bonus"]
            crabs = [i + 1 for i, k in enumerate(board) if k == "crab"]
            for k in COUNT:
                if not raw[k]:
                    continue
                if k == "crab" and len({(p - 1) // 5 for p in crabs}) == len(crabs):
                    continue
                names = SUITS if k == "suit" else (k,)
                if all(paid_group(a, b, s, raw[s]) for s in names if raw[s]):
                    paid[k] = raw[k]
            yield Spin(b["spins"], raw, bonus, raised.copy(), paid, crabs)
        a = b


def read(trace):
    if hashlib.sha256(trace.read_bytes()).hexdigest() != SHA256:
        raise ValueError("轨迹文件与本报告采用的批次不同")
    data = {}
    with gzip.open(trace, "rt", encoding="utf8") as f:
        for j, line in enumerate(f, 1):
            game = json.loads(line)
            spins = list(scan(game))
            assert spins and all(s.turn < t.turn for s, t in zip(spins, spins[1:]))
            data[j] = (game["seed_text"], spins)
    assert len(data) == len({seed for seed, _ in data.values()}) == 100
    assert sum(len(spins) for _, spins in data.values()) == 7926
    return data


def join(it):
    return " ".join(map(str, it))


def labels(keys):
    return join(ALL[k] for k in ALL if k in keys)


def tables(data):
    counts, runs, pairs, details, sensitivity = [], [], [], [], []
    union, hit, rises = {}, {}, {}
    for j, (seed, spins) in data.items():
        hit[j] = [s.hits() for s in spins]
        rises[j] = [s.rises() for s in spins]
        union[j] = set().union(*hit[j])
        i = max(range(len(spins)), key=lambda i: len(hit[j][i]))
        pair_n = Counter(pair for h in hit[j] for pair in combinations(sorted(h), 2))
        runs.append([j, seed, len(spins), len(union[j]), labels(union[j]), len(hit[j][i]),
                     spins[i].turn if hit[j][i] else "", labels(hit[j][i]),
                     sum(len(h) >= 2 for h in hit[j]), max(map(len, rises[j])),
                     max(pair_n.values(), default=0),
                     sum(len(h & r) >= 2 for h, r in zip(hit[j], rises[j]))])
        for s in spins:
            changes = ["%d→%d" % s.bonus[k] if k in s.bonus else "" for k in GROW]
            details.append([j, s.turn, len(s.hits()), labels(s.hits()), labels(s.rises()),
                            *changes, *(s.paid.get(k, "") for k in COUNT), join(s.crabs)])
    for k in ALL:
        seen = [j for j, (_, spins) in data.items() if any(s.raw[k] for s in spins)]
        games = [j for j in data if k in union[j]]
        n = [sum(k in h for h in hit[j]) for j in games]
        counts.append([ALL[k], k, len(seen), len(games), sum(i >= 2 for i in n), sum(n), join(games)])
    for x, y in combinations(ALL, 2):
        both = {x, y}
        same_run = [j for j in data if both <= union[j]]
        same_turn = [j for j in same_run if any(both <= h for h in hit[j])]
        same_rise = [j for j in same_turn if any(both <= h & r for h, r in zip(hit[j], rises[j]))]
        pairs.append([ALL[x], ALL[y], len(same_run), len(same_turn), join(same_turn),
                      len(same_rise) if both <= GROW.keys() else ""])
    for params in product((2, 3, 4, 5), (2, 3, 4), (1, 2)):
        total = Counter()
        sizes, peaks, repeat = [], [], 0
        for _, spins in data.values():
            h = [s.hits(params) for s in spins]
            kinds = set().union(*h)
            total.update(kinds)
            sizes.append(len(kinds))
            peaks.append(max(map(len, h)))
            repeat += sum(len(v) >= 2 for v in h) >= 2
        sensitivity.append([*params, len(total), sum(v > 0 for v in sizes), sum(v >= 2 for v in sizes),
                            sum(v >= 2 for v in peaks), sum(v >= 3 for v in peaks), repeat,
                            *(total[k] for k in ALL)])
    yield "counts", "项目 ID 同屏出现局数 达标局数 至少两转达标局数 达标转数 达标局号".split(), counts
    yield "runs", "局号 种子 合格转数 本局达标种数 本局达标项目 同转最多种数 首次达到最多的转号 该转项目 同转至少两项的转数 同转最多上涨种数 同一对共存最多转数 至少两项达标且上涨的转数".split(), runs
    yield "pairs", "甲 乙 同局达标局数 同转达标局数 同转达标局号 同转达标且同时上涨局数".split(), pairs
    yield "spins", ["局号", "第几转", "达标种数", "达标项目", "当转上涨", *GROW.values(),
                    *COUNT.values(), "螃蟹格号"], details
    yield "sensitivity", ["永久值下限", "同屏数下限", "上涨转数下限", "达标种数", "有达标局数",
                          "同局至少两项", "同转至少两项", "同转至少三项", "至少两转有两项以上",
                          *ALL.values()], sensitivity


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("trace", type=Path)
    parser.add_argument("out", type=Path, help="新建输出目录")
    args = parser.parse_args()
    data = read(args.trace)
    args.out.mkdir(parents=True)
    for name, header, rows in tables(data):
        with (args.out / (name + ".csv")).open("x", newline="", encoding="utf-8-sig") as f:
            w = csv.writer(f)
            w.writerow(header)
            w.writerows(rows)
        print(name, len(rows))
        if name == "sensitivity":
            print(*header)
            print(*next(row for row in rows if tuple(row[:3]) == BASE))


if __name__ == "__main__":
    main()
