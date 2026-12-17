#!/usr/bin/env python3
"""用「推動層級 BFS」把 gen_levels.py 的繞路解壓短（保證仍是合法解）。
用法：python3 shorten_levels.py in.json out.json [前N關]
狀態 = 箱子集合 + 工人可達區域的最小座標；只展開「推一下」；先算死格剪枝。
超過 25 萬狀態就放棄、保留原解（大關卡常如此）。解答只用來算標準步數、檢查可解，
遊戲本身沒有「看示範」也沒有星等（匯入關卡算不出標準步數，Eric 決定全部不用星等）。
"""
import json, sys
from collections import deque

DIRS = {'u': (-1, 0), 'd': (1, 0), 'l': (0, -1), 'r': (0, 1)}


def parse(xsb):
    rows = xsb.split('\n')
    W = max(len(r) for r in rows)
    walls, goals, boxes, player = set(), set(), set(), None
    for r, row in enumerate(rows):
        for c in range(W):
            ch = row[c] if c < len(row) else ' '
            if ch == '#':
                walls.add((r, c))
            if ch in '.*+':
                goals.add((r, c))
            if ch in '$*':
                boxes.add((r, c))
            if ch in '@+':
                player = (r, c)
    return walls, goals, frozenset(boxes), player


def reach(walls, boxes, start):
    prev = {start: None}
    dq = deque([start])
    while dq:
        p = dq.popleft()
        for ch, (dr, dc) in DIRS.items():
            n = (p[0] + dr, p[1] + dc)
            if n in walls or n in boxes or n in prev:
                continue
            prev[n] = (p, ch)
            dq.append(n)
    return prev


def walk(prev, target):
    out, cur = [], target
    while prev[cur] is not None:
        p, ch = prev[cur]
        out.append(ch)
        cur = p
    return ''.join(reversed(out))


def solve(xsb, cap=250000):
    walls, goals, boxes, player = parse(xsb)
    live = set(goals)                      # 箱子能被「拉」回目標的格子 = 非死格
    dq = deque(goals)
    while dq:
        b = dq.popleft()
        for ch, (dr, dc) in DIRS.items():
            f = (b[0] - dr, b[1] - dc)
            pl = (f[0] - dr, f[1] - dc)
            if f in walls or pl in walls or f in live:
                continue
            live.add(f)
            dq.append(f)
    pr0 = reach(walls, boxes, player)
    start_key = (boxes, min(pr0))
    parent = {start_key: None}
    dq = deque([(boxes, pr0)])
    states = 0
    while dq:
        bx, pr = dq.popleft()
        cur_key = (bx, min(pr))
        if bx == goals:
            seq, k = [], cur_key
            while parent[k] is not None:
                k, s = parent[k]
                seq.append(s)
            return ''.join(reversed(seq))
        for b in bx:
            for ch, (dr, dc) in DIRS.items():
                behind = (b[0] - dr, b[1] - dc)
                dest = (b[0] + dr, b[1] + dc)
                if behind not in pr or dest in walls or dest in bx or dest not in live:
                    continue
                nb = frozenset((bx - {b}) | {dest})
                npr = reach(walls, nb, b)
                key = (nb, min(npr))
                if key in parent:
                    continue
                parent[key] = (cur_key, walk(pr, behind) + ch)
                states += 1
                if states > cap:
                    return None
                dq.append((nb, npr))
    return None


def check(xsb, sol):
    walls, goals, boxes, p = parse(xsb)
    boxes = set(boxes)
    for ch in sol:
        dr, dc = DIRS[ch]
        n = (p[0] + dr, p[1] + dc)
        if n in walls:
            return False
        if n in boxes:
            m = (n[0] + dr, n[1] + dc)
            if m in walls or m in boxes:
                return False
            boxes.remove(n)
            boxes.add(m)
        p = n
    return boxes == goals


if __name__ == '__main__':
    L = json.load(open(sys.argv[1]))
    if len(sys.argv) > 3:
        L = L[:int(sys.argv[3])]
    better = 0
    for i, lv in enumerate(L):
        s = solve(lv['xsb'])
        if s and check(lv['xsb'], s) and len(s) <= len(lv['sol']):
            print(i + 1, '箱子', lv['boxes'], '步', len(lv['sol']), '->', len(s), file=sys.stderr)
            lv['sol'] = s
            better += 1
        else:
            print(i + 1, '保留原解（超過上限或沒變短）', len(lv['sol']), file=sys.stderr)
        assert check(lv['xsb'], lv['sol'])
    json.dump(L, open(sys.argv[2], 'w'), ensure_ascii=False)
    print('壓短', better, '/', len(L), file=sys.stderr)
