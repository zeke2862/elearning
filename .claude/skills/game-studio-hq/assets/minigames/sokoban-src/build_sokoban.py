#!/usr/bin/env python3
"""把「關卡 txt＋樣式圖＋原創關卡」組成單一檔 sokoban.html（離線可玩）。
用法（在本資料夾執行）：
    python3 build_sokoban.py                       # 輸出 ../standalone/sokoban.html
    python3 build_sokoban.py --out /path/x.html

新增關卡集：把 .txt 丟進 levels-txt/ 重跑即可（沒登記的檔會自動用檔頭 Collection: 當名稱）。
新增樣式：把截圖放進 skins/，在下面 SKIN_TILES 加一筆（9 欄 x 6 列的格子座標），
          再到 sokoban-template.html 的 SKINS 陣列加一行。
"""
import argparse, base64, glob, io, json, os, re
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))

# 樣式截圖都是 9 欄 x 6 列；(欄, 列) 從 0 算起。
# 「箱子到位」是依畫面推測（淡色／帶紅點的箱子、綠寶石），顏色對反了就對調 box 與 boxgoal。
SKIN_TILES = {
    'blager': ('b-lager-300x199.png',  dict(wall=(0, 0), floor=(1, 1), goal=(4, 1), box=(2, 2), boxgoal=(4, 2), player=(2, 4))),
    'poco':   ('Pocoman-300x200.png',  dict(wall=(0, 0), floor=(3, 1), goal=(1, 1), box=(4, 2), boxgoal=(2, 3), player=(7, 4))),
    'java':   ('JapanJava-300x201.png', dict(wall=(0, 0), floor=(1, 1), goal=(4, 1), box=(3, 2), boxgoal=(4, 2), player=(7, 4))),
}

# 已知關卡集：檔名 -> (id, 顯示名稱, 作者)；順序＝選單順序
KNOWN = [
    ('Thinking-Rabbit-Original-Plus-Extra.txt', 'tr', '經典 Original Plus Extra', 'Thinking Rabbit'),
    ('DrFogh-Original01.txt', 'o1', 'DrFogh 原創 1', 'DrFogh'),
    ('DrFogh-Original-02.txt', 'o2', 'DrFogh 原創 2', 'DrFogh'),
    ('DrFogh-Original-3.txt', 'o3', 'DrFogh 原創 3', 'DrFogh'),
    ('DrFogh-Numbers.txt', 'num', 'DrFogh 數字關', 'DrFogh'),
    ('DrFogh-It-Is-All-Greek-Publish.txt', 'greek', 'DrFogh 希臘字母關', 'DrFogh'),
    ('DrFogh-Sokobet-1.txt', 'sob', 'DrFogh 字母關', 'DrFogh'),
    ('DrFogh-Archanfel-and-Joseph-L-Traub-Original-Extra-Sharpen.txt', 'sharp', '精華版 Original Extra Sharpen', 'DrFogh, Archanfel, Joseph L Traub'),
    ('Howard-Abed-Set-4.txt', 'abed', 'Howard Abed 第 4 組', 'Howard Abed'),
]

GRID = re.compile(r'^[ #@$.*+_-]*$')


def skins(skin_dir):
    out = {}
    for sid, (fn, m) in SKIN_TILES.items():
        im = Image.open(os.path.join(skin_dir, fn)).convert('RGBA')
        w, h = im.size
        tiles = {}
        for k, (c, r) in m.items():
            box = (round(c * w / 9), round(r * h / 6), int((c + 1) * w / 9), round((r + 1) * h / 6))   # 右緣用 int，避免帶進隔壁格的一條線
            t = im.crop(box).resize((96, 96), Image.NEAREST)
            bio = io.BytesIO()
            t.save(bio, 'PNG', optimize=True)
            tiles[k] = 'data:image/png;base64,' + base64.b64encode(bio.getvalue()).decode()
        out[sid] = tiles
    return out


def parse_file(path):
    """回傳 (header_info, [{'x': 'row|row|...', 't': title}])；無效關卡（工人≠1、箱子≠目標）略過。"""
    txt = open(path, 'rb').read().decode('latin-1').replace('\r', '')
    info = {}
    for line in txt.split('\n')[:12]:
        m = re.match(r'\s*(Collection|Author)\s*:\s*(.*)', line)
        if m:
            info[m.group(1)] = m.group(2).strip()
    levels, block, last = [], [], None

    def flush():
        nonlocal block, last
        if block:
            last = {'x': '|'.join(r.rstrip() for r in block), 't': ''}
            levels.append(last)
            block = []

    for line in txt.split('\n'):
        if GRID.match(line) and '#' in line:
            block.append(line.replace('-', ' ').replace('_', ' '))   # 這批檔用 - 代表地板
        else:
            flush()
            m = re.match(r'\s*Title:\s*(.*)', line)                  # Title 在格線「後面」
            if m and last is not None and not last['t']:
                last['t'] = m.group(1).strip()
    flush()
    ok = []
    for lv in levels:
        s = lv['x'].replace('|', '\n')
        pl = sum(s.count(c) for c in '@+')
        bx = sum(s.count(c) for c in '$*')
        gl = sum(s.count(c) for c in '.*+')
        if pl == 1 and bx >= 1 and bx == gl:
            ok.append(lv)
        else:
            print('  略過無效關卡：', os.path.basename(path), repr(lv['t']))
    return info, ok


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', default=os.path.join(HERE, '..', 'standalone', 'sokoban.html'))
    ap.add_argument('--levels-dir', default=os.path.join(HERE, 'levels-txt'))
    ap.add_argument('--skins-dir', default=os.path.join(HERE, 'skins'))
    ap.add_argument('--lib', default=os.path.join(HERE, 'lib-levels.json'))
    ap.add_argument('--template', default=os.path.join(HERE, 'sokoban-template.html'))
    a = ap.parse_args()

    packs = []
    lib = json.load(open(a.lib, encoding='utf-8'))
    lib.sort(key=lambda x: (x['boxes'], len(x['sol'])))   # 難度：箱子數 -> 最短解長度
    packs.append({'id': 'lib', 'name': '圖書室入門（原創）', 'author': '華雲學校',
                  'levels': [{'x': '|'.join(g['xsb'].split('\n')), 't': ''} for g in lib]})

    seen = set()
    for fn, pid, name, author in KNOWN:
        p = os.path.join(a.levels_dir, fn)
        if not os.path.exists(p):
            continue
        seen.add(fn)
        _, lv = parse_file(p)
        print(pid, name, len(lv))
        packs.append({'id': pid, 'name': name, 'author': author, 'levels': lv})
    for p in sorted(glob.glob(os.path.join(a.levels_dir, '*.txt'))):   # 新增的關卡集
        fn = os.path.basename(p)
        if fn in seen:
            continue
        info, lv = parse_file(p)
        pid = 'x' + re.sub(r'[^a-z0-9]', '', fn.lower())[:10]
        print('新增', pid, info.get('Collection', fn), len(lv))
        packs.append({'id': pid, 'name': info.get('Collection', fn), 'author': info.get('Author', ''), 'levels': lv})

    data = json.dumps({'packs': packs, 'skins': skins(a.skins_dir)}, ensure_ascii=False, separators=(',', ':'))
    tpl = open(a.template, encoding='utf-8').read()
    assert tpl.count('__DATA__') == 1
    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    open(a.out, 'w', encoding='utf-8').write(tpl.replace('__DATA__', data))
    print('共', sum(len(p['levels']) for p in packs), '關 ->', os.path.abspath(a.out))


if __name__ == '__main__':
    main()
