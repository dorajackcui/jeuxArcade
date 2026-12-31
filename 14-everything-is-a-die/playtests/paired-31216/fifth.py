"""Count face outcomes for one recorded choice, independent of the game's generator.
Only valid for 乙, stage 12, turn 4, after 加注. Does not change or simulate a run.
"""
import json
from itertools import product
from pathlib import Path
from statistics import median, mean

BASE = Path(__file__).resolve().parent
CAMERA, CUP = 10, 1


def score(values, fifth):
    """The only generated tokens in this hand are the pea pod's 1s."""
    scope, pod, first, bulb, last = values
    table = values + (1,) * pod
    # 小一号 adds 5 to each face from 1 to 3, including the beans.
    local = [v + 5 * (1 <= v <= 3) for v in table]
    # A charged camera repeats only the four *other* selected pieces.
    base = sum(local) + (sum(local[:4]) if fifth == CAMERA else 0)
    # 万花筒, 旧灯泡, 杯筊, 加注, 夕照戒, 过山车.
    cup_hits = (first == 3) + (fifth == CUP and last == 3)
    mult = 2 ** min(6, len(set(table))) * 3 * 3 ** cup_hits * 4 * 5
    if 1 in table and max(table) >= 8:
        mult *= 3
    return base, mult, base * mult


def enumerate_hand(fifth):
    cups = (0, 3, 3, 9)  # two equally weighted ways to roll a 3
    faces = [range(1, 7), range(1, 4), cups, (0, 6), (3,) if fifth == CAMERA else cups]
    return [score(v, fifth)[-1] for v in product(*faces)]


def verify():
    data = json.loads(next((BASE / 'beta/web').glob('export-*.json')).read_text('utf-8'))
    h = data['history'][-1]
    r = h['turns'][-1]
    assert (data['seed'], h['n'], r['turn']) == (31216, 12, 4)
    assert r['order'] == [2, 3, 8, 11, 1] and r['used'] == ['T08']
    assert set(h['gear']) == {'L21', 'L22', 'L32', 'L42'}
    assert all(t['paid'] == 5 for t in h['turns'])
    assert [(x['u'], x['v']) for x in r['table']] == [
        (2,3),(3,2),(8,9),(11,0),(1,3),(-1,1),(-2,1)]
    fixed = (3, 2, 9, 0, 3)
    assert score(fixed, CUP) == tuple(int(r[k]) for k in ['base','mult','score'])
    assert score(fixed, CAMERA) == (68, 5760, 391680)
    for key, label, n, hits in [(CAMERA, '满弦相机', 144, 5), (CUP, '第二只杯筊', 576, 130)]:
        outcomes = enumerate_hand(key)
        over = sum(y >= 500000 for y in outcomes)
        assert len(outcomes) == n and over == hits
        print(f'{label}  同点数重算 {score(fixed, key)}  均值 {mean(outcomes):,.2f}  '
              f'中位数 {median(outcomes):,.0f}  至少五十万 {over}/{n} ({over/n:.2%})')


if __name__ == '__main__':
    verify()
