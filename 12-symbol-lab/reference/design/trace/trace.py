"""读社区 JSONL.GZ 轨迹，将 Markdown 格式的核对结果写到标准输出。仅用 Python 3 标准库。"""
import gzip
import hashlib
import json
import sys
from collections import Counter, namedtuple
from pathlib import Path
from statistics import median

source = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("trajectories_100.jsonl.gz")
case = "XMPGUZ8Z46"
hexes = {"hex_of_hoarding", "hex_of_emptiness"}
Offer = namedtuple("Offer", "seed spin size skip")
cohort, trace, dogs, seeds = [], [], [], set()
total = excluded = 0


def deck(state):
    return state.get("deck_names") or [x["name"] for x in state.get("deck", [])]


def owns_hex(state):
    return any(hexes.intersection(names) for names in
               [deck(state), *(state.get(k, []) for k in ("board", "removed", "destroyed"))])


with gzip.open(source, "rt", encoding="utf-8") as stream:
    for line, raw in enumerate(stream, 1):
        game = json.loads(raw)
        seed, before = game["seed_text"], game["init"]
        assert seed not in seeds
        seeds.add(seed)
        ineligible, offers = owns_hex(before), []
        for i, event in enumerate(game["events"], 1):
            op, after = event["op"], event["after"]
            action, pick = op["op"], op.get("name", "")
            s = before["spins"]
            ineligible |= owns_hex(after) or (action == "take" and pick in hexes)
            if op.get("phase") == "add_tile" and action in ("take", "skip"):
                total += 1
                assert before["offer"] == op["offer"] and before["cphase"] == "add_tile"
                if len(op["offer"]) == 3 and 1 <= s <= 80 and not before["boss"]:
                    offers.append(Offer(seed, s, len(deck(before)), action == "skip"))
                if seed == case and "dog" in op["offer"]:
                    active = any(x["name"] == "quigley_the_wolf" and not x["disabled"]
                                 for x in before["items"])
                    dogs.append((s, active, pick == "dog"))
            if seed == case and 15 <= after["spins"] <= 27:
                case_line = line
                names, board = deck(after), after["board"]
                if i == 32:
                    assert "ninja" in names and board.count("empty") == 2
                if i == 35:
                    assert "dog" not in names and "wolf" not in names
                if i == 39:
                    assert "dog" in names and set(x["name"] for x in after["items"]) == {
                        "lockpick", "pizza_the_cat", "quigley_the_wolf"}
                off = "、".join(sorted((Counter(names) - Counter(board)).elements())) or "—"
                label = {"skip": "跳过", "spin": "结算", "take": "取", "remove": "移除"}[action]
                trace.append((i, after["spins"], "、".join(op.get("offer", [])) or "—",
                              (label + " " + pick).strip(), f"{len(deck(before))}→{len(names)}",
                              f"{after['coins']}/{after['rent_due']}", after["spins_left"],
                              f"{board.count('wolf')}/{names.count('wolf')}", off))
            before = after
        if ineligible:
            excluded += 1
        elif len({(o.spin - 1) // 10 for o in offers}) == 8:
            cohort.extend(offers)

print("# 普通符号选择与单局复核\n")
print(f"输入文件的 SHA-256 为 `{hashlib.sha256(source.read_bytes()).hexdigest()}`。\n")
print(f"{len(seeds)} 局中共有 {total:,} 次普通符号取舍（含二选一及房东战）。"
      f"排除 {excluded} 局涉及强制选择或跳过的符号，保留每十转都有合格记录的"
      f" {len({o.seed for o in cohort})} 局。筛选方法和限制见 [复算说明](README.md)。\n")
print("| 范围 | 局数 | 取 | 跳过 | 总次数 | 跳过比例 | 选择前符号数中位数 |")
print("|---|---:|---:|---:|---:|---:|---:|")


def summarize(label, rows):
    n, k = len(rows), sum(o.skip for o in rows)
    print(f"| {label} | {len({o.seed for o in rows})} | {n-k} | {k} | {n} | {k/n:.1%} | "
          f"{median(o.size for o in rows):g} |")


summarize("1–80 转", cohort)
for start in range(1, 81, 10):
    summarize(f"{start}–{start+9} 转", [o for o in cohort if start <= o.spin < start+10])
for sign, test in [("少于", lambda n: n < 20), ("等于", lambda n: n == 20), ("超过", lambda n: n > 20)]:
    summarize(f"11–30 转，{sign} 20 枚", [o for o in cohort if 11 <= o.spin <= 30 and test(o.size)])

print(f"\n## 第 {case_line} 行的种子 `{case}`\n")
for flag in [False, True]:
    rows = [(s, took) for s, active, took in dogs if active == flag]
    print(f"- {'有' if flag else '无'} `quigley_the_wolf` 时，含狗的最终候选出现在第"
          f" {'、'.join(str(s) for s, _ in rows)} 转后，选狗 {sum(t for _, t in rows)}/{len(rows)} 次。")
print("\n事件号从 1 起算。结算行以完成后的转数标记，含自动交租等变化。"
      "余额、剩余转数、狼与盘外符号都取操作后状态。盘外为池减去可见盘面的多重集差。\n")
print("| 事件 | 转 | 候选 | 操作 | 池量 | 余额/租金 | 余转 | 狼上盘/在池 | 盘外 |")
print("|---:|---:|---|---|---:|---:|---:|---:|---|")
for row in trace:
    print("| " + " | ".join(map(str, row)) + " |")
