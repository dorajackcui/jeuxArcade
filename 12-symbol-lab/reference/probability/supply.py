"""Python 3.9+。计算给定租期与档位中，至少见一次指定集合的概率。"""
import argparse
import csv
import json
from fractions import Fraction as F
from math import comb, prod
from pathlib import Path

HERE = Path(__file__).resolve().parent
TIERS = ("C", "U", "R", "V")
POOLS = (43, 55, 38, 9)
RENT = [25, 50, 100, 150, 225, 300, 350, 425, 575, 625, 675, 777]
SPINS = [5 + i // 2 for i in range(12)]
# 普通 / 非普通 / 稀有 / 非常稀有，单位为万分之一。按已经交过的租金次数索引。
BPS = [(10000, 0, 0, 0), (9000, 1000, 0, 0), (7900, 2000, 100, 0),
       (7400, 2500, 100, 0), (6900, 2900, 150, 50), (6800, 3000, 150, 50)]
# 第一笔至第十一笔租后，保底稀有及以上的位置数。其余位置至少非普通。
RARE_FLOORS = [0, 0, 0, 0, 0, 1, 1, 1, 2, 3, 3]


def hand(paid, bonus=False):
    """交过 paid 次租。返回三个位置各自落入四档的概率。"""
    row = BPS[min(paid, len(BPS)-1)]
    floors = [0, 0, 0]
    if bonus:
        assert 1 <= paid <= 11
        k = RARE_FLOORS[paid-1]
        floors = [2]*k + [1]*(3-k)
    slots = []
    for floor in floors:
        probs = [F(0)]*4
        for t, p in enumerate(row):
            probs[max(t, floor)] += F(p, 10000)
        assert sum(probs) == 1
        slots.append(probs)
    return slots


def miss(slots, tier, pool, targets):
    """先按每个位置的档位概率卷积，再按该档出现次数做不放回抽样。"""
    weights = [F(1)]
    for slot in slots:
        p = slot[tier]
        updated = [F(0)]*(len(weights) + 1)
        for j, weight in enumerate(weights):
            updated[j] += weight*(1-p)
            updated[j+1] += weight*p
        weights = updated
    return sum(w * F(comb(pool-targets, j), comb(pool, j)) for j, w in enumerate(weights))


def expected_rare(slots):
    return sum(p[2] + p[3] for p in slots)


def schedule():
    yield ['期数','本期转数','到期转号','租金','常规手数','常规普通%','常规非普通%','常规稀有%','常规非常稀有%',
           '当期常规稀有以上期望个数','交租后保底档位','租后稀有以上期望个数','零结余起算每转所需毛收入']
    for i, (spins, rent) in enumerate(zip(SPINS, RENT)):
        regular = hand(i)
        bonus = hand(i+1, True) if i < 11 else []
        k = RARE_FLOORS[i] if bonus else 0
        yield [i+1, spins, sum(SPINS[:i+1]), rent, spins-1, *[float(p*100) for p in regular[0]],
               float(expected_rare(regular)*(spins-1)), 'R'*k+'U'*(3-k) if bonus else '无',
               float(expected_rare(bonus)), round(1+rent/spins, 4)]


def check():
    data = json.loads((HERE.parent/'design/numbers.json').read_text(encoding='utf-8'))
    rows = list(schedule())[1:]
    assert data['各期租金'] == RENT and data['各期转数'] == SPINS
    assert [r[9] for r in rows] == data['各期普通选择期望Rare以上']
    assert [r[11] for r in rows[:-1]] == data['各次租后选择期望Rare以上']
    assert 1-miss(hand(1, True),1,54,1) == F(3,54)
    assert 1-miss(hand(0),0,43,1)**4 == 1-F(40,43)**4
    assert 1-miss(hand(0),0,44,2)**4 == 1-F(comb(42,3),comb(44,3))**4
    assert miss(hand(5),0,43,43) == F(32,100)**3
    assert 1-miss(hand(10, True),2,38,38) == 1-F(5,1000)**3


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--tier', choices=TIERS, default='C', help='从普通到非常稀有依次为 C U R V')
    parser.add_argument('--pool', type=int, help='所选档的可抽种数，未解锁精华的非普通填 54')
    parser.add_argument('--targets', type=int, default=1, help='该档内可接受的不同种数')
    parser.add_argument('--period', type=int, choices=range(1,13), default=1, help='从第几期开始')
    parser.add_argument('--through', type=int, help='截至第几期，默认只看选定的一期')
    parser.add_argument('--include-bonus', action='store_true', help='计入选中各期结束后的交租奖励')
    parser.add_argument('--schedule', action='store_true', help='打印十二期数据表')
    args=parser.parse_args()
    check()
    if args.schedule:
        import sys
        csv.writer(sys.stdout, lineterminator='\n').writerows(schedule())
        return
    tier=TIERS.index(args.tier)
    size=POOLS[tier] if args.pool is None else args.pool
    end=args.period if args.through is None else args.through
    if size<3 or not 0<=args.targets<=size or not args.period<=end<=12:
        parser.error('需要池大小 ≥ 3，目标数在 0 和池大小之间，截止期在起始期和 12 之间')
    print(f'档位 {args.tier}，共 {size} 种，可接受 {args.targets} 种。各期独立，候选池固定。')
    misses=[]
    for i in range(args.period-1,end):
        single=miss(hand(i),tier,size,args.targets)
        regular=single**(SPINS[i]-1)
        bonus=miss(hand(i+1,True),tier,size,args.targets) if i<11 else F(1)
        misses.append(regular*(bonus if args.include_bonus else 1))
        print(f'第 {i+1} 期　常规单手 {1-float(single):.4%}　该期全部常规手 {1-float(regular):.4%}　期末奖励 '+(f'{1-float(bonus):.4%}' if i<11 else '无'))
    print(('包含' if args.include_bonus else '排除')+f'期末奖励，所选时段至少见一次 {float(1-prod(misses)):.4%}')


if __name__ == '__main__':
    main()
