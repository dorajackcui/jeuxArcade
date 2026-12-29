"""运行 python3 milk_horizon.py。只使用标准库，计算两个互相独立的条件模型。
来源为 Linux v1.2.24，Main.tscn 3795–3853、4113–4148，Reel.tscn 676–704，
Slot Icon.tscn 662–671、1255–1334、3174–3176、5006–5011、5530–5532。
数学推导，未运行原作。默认无其他干预，所有可见实例等可能地分布在 5×4 盘上。
"""
from fractions import Fraction as F
from itertools import product
from math import comb, prod
import json


def held(turns):
    # 已有一只猫，拿一瓶奶或一颗樱桃，从下一转起计算。
    # 保持总数不超过20，奶一旦消失不再补货，不考虑空位本身的价值。
    p = F(110, 20*19)
    first = [p * (1-p)**t for t in range(turns)]
    survive = (1-p)**turns
    # 奶在消失当转依然给1，此后不再给。单猫额外给9。
    pay = sum((t+1+9)*q for t, q in enumerate(first)) + turns*survive
    assert pay == (1+9*p)*(1-survive)/p
    return {'牛奶连同猫奖励':round(float(pay),6), '樱桃':turns,
            '截止时已经喝掉的百分比':round(float(1-survive)*100,6)}


def spawned(n):
    # 另一模型。盘面仅一只猫，一头奶牛和 n−2 枚无影响的其他符号，没有库存中的奶。
    # 枚举每列已有符号数量。先在未满的列中均匀抽一列，再抽列内空位。
    if n == 20:
        return {'当转可见空位':0,'产奶且落到猫旁的百分比':0}
    same = F(0)
    total = F(0)
    for counts in product(range(5),repeat=5):
        if sum(counts) != n:
            continue
        weight = F(prod(comb(4,k) for k in counts),comb(20,n))
        total += weight
        free_columns = [k for k in counts if k < 4]
        # 所选列与猫同列的条件概率，猫在 n 个已有实例中均匀分布。
        same += weight * F(sum(free_columns),n*len(free_columns))
    assert total == 1
    # 同列时两格不重合，12 个有序行对中 6 个相邻。
    # 异列时，20 个有序列对中 8 个相邻。16 个有序行对中 10 个行差至多1。
    near = same * F(6,12) + (1-same) * F(8,20)*F(10,16)
    return {'产奶后落到猫旁的百分比':round(float(near)*100,6),
            '产奶且落到猫旁的百分比':round(float(near)*15,6)}


if __name__=='__main__':
    print(json.dumps({'拿牌后经过的转数':{n:held(n) for n in [1,3,4,8,12,13,20]},
                      '产奶前的可见非空格数':{n:spawned(n) for n in [2,6,10,16,19,20]}},
                     ensure_ascii=False,indent=2))
