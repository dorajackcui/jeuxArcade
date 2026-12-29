"""运行 python3 check.py。可选 --trace trajectories_100.jsonl.gz 和 --game 原版Linux包路径。"""
import argparse
import csv
import json
import subprocess
import sys
from collections import Counter
from fractions import Fraction
from pathlib import Path
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parent


def run(script, *args):
    return subprocess.check_output([sys.executable, "-B", str(ROOT / script), *map(str, args)],
                                   cwd=ROOT, encoding="utf-8")


def table(path):
    with path.open(encoding="utf-8-sig", newline="") as f:
        return list(csv.reader(f))[1:]


def same(path, generated):
    # Git may normalize CRLF between platforms. Compare logical lines.
    if (ROOT / path).read_text(encoding="utf-8-sig") != generated.lstrip("\ufeff").replace("\r\n", "\n"):
        raise ValueError(f"复算结果不一致，检查 {path}")


def audit():
    db = {r[0]: r for r in table(ROOT / "atlas/symbols.csv")}
    rates = table(ROOT / "probability/symbol-rates.csv")
    assert len(rates) == 30 and len({row[0] for row in rates}) == 29
    for row in rates:
        assert db[row[0]][1:3] == row[1:3] and db[row[0]][-1] == row[10]
        if row[7] in ("%", "分数"):
            p = Fraction(row[6]) / (100 if row[7] == "%" else 1)
            assert round(100 * float(p), 6) == float(row[8]), row[0]
            assert round(100 * float(1 - (1 - p)**5), 4) == float(row[9]), row[0]
        else:
            assert row[8:10] == ["", ""]
    for r in table(ROOT / "common43/roster.csv"):
        assert r[:4] == db[r[0]][:4]
    for r in table(ROOT / "../symbols.csv"):
        assert [r[1], r[3], r[4], r[5].replace(" | ", " ")] == db[r[0]][1:5]
    same("probability/rent.csv", run("probability/supply.py", "--schedule"))
    for name in ("design/audit", "probability/count_patterns", "probability/milk_horizon"):
        path = "design/numbers" if name == "design/audit" else name
        assert json.loads(run(name + ".py")) == json.loads((ROOT / (path + ".json")).read_text(encoding="utf-8"))
    print("通过　各档符号、触发率、12 期租金与发牌、站位枚举和持有期限")
    ledger = table(ROOT / "first-rent/opening-500.csv")
    offers = table(ROOT / "first-rent/openings.csv")
    assert offers == table(ROOT / "common43/openings.csv")
    assert len(ledger) == 500 and len(offers) == 100
    assert Counter(r[6] == r[7] for r in ledger) == {True:442, False:58}
    for i, row in enumerate(ledger):
        g, t = divmod(i, 5)
        assert row[0:3] == [str(g+1), offers[g][1], str(t+1)] and row[12] == offers[g][2+t]
        assert row[11] == row[14] and int(row[6]) <= int(row[8]) <= int(row[7])
        assert int(row[3])-1+int(row[8])-int(row[10]) == int(row[11])
        if t < 4:
            assert row[13] == offers[g][7].split()[t]
    run("common43/audit.py")
    print("通过　100 局前 500 转账目与候选，43 枚普通符号和 133 对定向关系")


def main():
    if not __debug__:
        sys.exit("请关闭 Python 的 -O 模式，以便执行断言。")
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--trace", type=Path)
    parser.add_argument("--game", type=Path)
    args = parser.parse_args()
    game = [args.game.resolve()] if args.game else []
    trace = [args.trace.resolve()] if args.trace else []
    audit()
    print(run("atlas/verify.py", *game).strip())
    run("first-rent/audit.py", *trace)
    print("通过　单一目标、起手搭档和 22 对组合的最优取舍模型")
    if trace:
        with TemporaryDirectory() as td:
            same("common43/trace/cases.csv", run("common43/trace/check_cases.py", *trace))
            same("design/trace/results.md", run("design/trace/trace.py", *trace))
            tmp = Path(td) / "recount"
            run("atlas/trace/trace_builds.py", *trace, tmp)
            for filename in ("counts", "runs", "pairs", "sensitivity", "spins"):
                same(f"atlas/trace/{filename}.csv", (tmp / (filename+".csv")).read_text(encoding="utf-8-sig"))
            print("通过　独立重算 100 局开局、五局案例、跳过行为和 7,926 转流派统计")
            if game:
                path = Path(td) / "ledger.csv"
                run("first-rent/verify_mechanics.py", *game, *trace, "--csv", path, "--old", ROOT.parent/"symbols.csv")
                same("first-rent/opening-500.csv", path.read_text(encoding="utf-8-sig"))
                print("通过　由同版原包与轨迹重新生成首租前后 500 行明细")


if __name__ == "__main__":
    main()
