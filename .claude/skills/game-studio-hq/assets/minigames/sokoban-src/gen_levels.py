#!/usr/bin/env python3
"""原創倉庫番關卡產生器（反向拉箱法，保證有解）。
用法：python3 gen_levels.py out.json      （約 15 秒，種子固定，結果可重現）
再跑：python3 shorten_levels.py out.json lib-levels.json   （用搜尋把示範解壓短；約 7 分鐘）
原理：箱子先放在目標上，工人隨機「走或拉」，結束後把紀錄反過來就是正向解；
      再用正向規則重播驗證（forward_check），不通過就丟掉。
"""
import json, random, sys

DIRS = {'u': (-1, 0), 'd': (1, 0), 'l': (0, -1), 'r': (0, 1)}
OPP = {'u': 'd', 'd': 'u', 'l': 'r', 'r': 'l'}


def make_room(rng, H, W, nwalls):
    g = [['#' if r in (0, H - 1) or c in (0, W - 1) else ' ' for c in range(W)] for r in range(H)]
    for _ in range(nwalls):
        r = rng.randint(2, H - 3)
        c = rng.randint(2, W - 3)
        g[r][c] = '#'
        if rng.random() < .55:
            dr, dc = rng.choice(list(DIRS.values()))
            rr, cc = r + dr, c + dc
            if 1 < rr < H - 2 and 1 < cc < W - 2:
                g[rr][cc] = '#'
    return g


def connected(g):
    H, W = len(g), len(g[0])
    floor = [(r, c) for r in range(H) for c in range(W) if g[r][c] == ' ']
    if not floor:
        return False
    seen = {floor[0]}
    st = [floor[0]]
    while st:
        r, c = st.pop()
        for dr, dc in DIRS.values():
            n = (r + dr, c + dc)
            if g[n[0]][n[1]] == ' ' and n not in seen:
                seen.add(n)
                st.append(n)
    return len(seen) == len(floor)


def forward_check(g, boxes, goals, player, sol):
    """用正向規則重播；全部合法且最後箱子 = 目標才回傳推動次數，否則 None。"""
    boxes = set(boxes)
    p = player
    pushes = 0
    for ch in sol:
        dr, dc = DIRS[ch]
        n = (p[0] + dr, p[1] + dc)
        if g[n[0]][n[1]] == '#':
            return None
        if n in boxes:
            m = (n[0] + dr, n[1] + dc)
            if g[m[0]][m[1]] == '#' or m in boxes:
                return None
            boxes.remove(n)
            boxes.add(m)
            pushes += 1
        p = n
    return pushes if boxes == set(goals) else None


def gen(rng, H, W, k, nwalls, steps):
    g = make_room(rng, H, W, nwalls)
    if not connected(g):
        return None
    floor = [(r, c) for r in range(H) for c in range(W) if g[r][c] == ' ']
    if len(floor) < k * 3 + 6:
        return None
    goals = rng.sample(floor, k)
    boxes = set(goals)
    player = rng.choice([f for f in floor if f not in boxes])
    log = []
    for _ in range(steps):
        pulls, moves = [], []
        for d, (dr, dc) in DIRS.items():
            nq = (player[0] + dr, player[1] + dc)
            if g[nq[0]][nq[1]] == '#' or nq in boxes:
                continue
            back = (player[0] - dr, player[1] - dc)
            if back in boxes:
                pulls.append(d)
            moves.append(d)
        if not moves:
            break
        if pulls and rng.random() < .55:          # 拉：身後的箱子跟著移到工人原位
            d = rng.choice(pulls)
            dr, dc = DIRS[d]
            back = (player[0] - dr, player[1] - dc)
            boxes.remove(back)
            boxes.add(player)
            player = (player[0] + dr, player[1] + dc)
        else:                                      # 走
            d = rng.choice(moves)
            dr, dc = DIRS[d]
            player = (player[0] + dr, player[1] + dc)
        log.append(d)
    if boxes & set(goals):                         # 有箱子還在目標上＝太簡單，丟掉
        return None
    sol = ''.join(OPP[d] for d in reversed(log))
    if forward_check(g, boxes, goals, player, sol) is None:
        return None
    # 去掉最後一次推動之後多餘的走路
    last, p, bset = 0, player, set(boxes)
    for i, ch in enumerate(sol):
        dr, dc = DIRS[ch]
        n = (p[0] + dr, p[1] + dc)
        if n in bset:
            bset.remove(n)
            bset.add((n[0] + dr, n[1] + dc))
            last = i
        p = n
    sol = sol[:last + 1]
    pushes = forward_check(g, boxes, goals, player, sol)
    if pushes is None:
        return None
    rows = []
    for r in range(H):
        line = ''
        for c in range(W):
            pos = (r, c)
            if g[r][c] == '#':
                line += '#'
            elif pos == player:
                line += '+' if pos in goals else '@'
            elif pos in boxes:
                line += '$'
            elif pos in goals:
                line += '.'
            else:
                line += ' '
        rows.append(line.rstrip())
    return {'xsb': '\n'.join(rows), 'sol': sol, 'pushes': pushes, 'boxes': k}


# (關數, 高, 寬, 箱子數, 內部牆數, 反向步數, 最少推動次數)
TIERS = [
    (3, 6, 7, 1, 1, 70, 6),
    (7, 7, 7, 2, 3, 130, 14),
    (10, 8, 8, 3, 4, 200, 22),
    (8, 8, 9, 4, 5, 280, 30),
    (6, 9, 9, 5, 6, 360, 38),
    (4, 9, 10, 6, 7, 440, 46),
]

if __name__ == '__main__':
    out, rng = [], random.Random(20261024)
    for count, H, W, k, nw, steps, minpush in TIERS:
        cands, tries, seen = [], 0, set()
        while len(cands) < count * 12 and tries < 200000:
            tries += 1
            lv = gen(rng, H, W, k, nw, steps)
            if lv and lv['pushes'] >= minpush and lv['xsb'] not in seen:
                seen.add(lv['xsb'])
                cands.append(lv)
        cands.sort(key=lambda x: x['pushes'])
        picks = [cands[int(i * (len(cands) - 1) / max(1, count - 1))] if count > 1 else cands[0] for i in range(count)]
        out.extend(picks)
        print('箱子', k, '候選', len(cands), '嘗試', tries, '推動', [p['pushes'] for p in picks], file=sys.stderr)
    json.dump(out, open(sys.argv[1], 'w'), ensure_ascii=False)
    print(len(out), '關', file=sys.stderr)
