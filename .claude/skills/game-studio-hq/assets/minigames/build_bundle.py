#!/usr/bin/env python3
"""把 games/*.html 全部內嵌，連同 relax-break.js 打成一個檔：relax-break.bundle.js
用法（在本資料夾執行）：  python3 build_bundle.py
新增小遊戲：1) 把改好嵌入模式的 html 放進 games/  2) 在 relax-break.js 的 REGISTRY 加一筆  3) 重新執行本程式
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
games = {}
src = open(os.path.join(HERE, 'relax-break.js'), encoding='utf-8').read()
# 以 REGISTRY 的 id→file 為準，確保每一筆都有對應檔案
for m in re.finditer(r"id:\s*'([a-z0-9]+)',\s*file:\s*'([^']+)'", src):
    gid, fname = m.group(1), m.group(2)
    path = os.path.join(HERE, 'games', fname)
    if not os.path.exists(path):
        sys.exit('找不到 games/%s（REGISTRY 有登記但檔案不存在）' % fname)
    games[gid] = open(path, encoding='utf-8').read()
    if 'RB.embed' not in games[gid]:
        sys.exit('games/%s 沒有嵌入模式（缺 relax-break 協定）' % fname)

blob = json.dumps(games, ensure_ascii=False).replace('</', '<\\/').replace('\u2028', '\\u2028').replace('\u2029', '\\u2029')
out = '/* relax-break.bundle.js（自動產生，請改 games/ 或 relax-break.js 後重跑 build_bundle.py）*/\nwindow.RELAX_GAMES=' + blob + ';\n' + src
open(os.path.join(HERE, 'relax-break.bundle.js'), 'w', encoding='utf-8').write(out)
print('OK：%d 款遊戲，%.0f KB → relax-break.bundle.js' % (len(games), len(out.encode('utf-8')) / 1024))
