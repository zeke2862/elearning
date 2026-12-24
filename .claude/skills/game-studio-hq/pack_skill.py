#!/usr/bin/env python3
"""檢查總監技能有沒有缺檔，然後打包成完整的 game-studio-hq.zip（給 claude.ai 上傳覆蓋）。
用法：python3 pack_skill.py [輸出資料夾，預設 output]"""
import os, re, sys, zipfile
here = os.path.dirname(os.path.abspath(__file__))
out = sys.argv[1] if len(sys.argv) > 1 else 'output'
miss = []
for root, _, files in os.walk(here):
    for f in files:
        if f.endswith('.md'):
            t = open(os.path.join(root, f), encoding='utf8').read()
            for p in set(re.findall(r'((?:references|assets)/[A-Za-z0-9_\-./]+\.(?:md|js|html|py|json|txt|png))', t)):
                if not os.path.exists(os.path.join(here, p)):
                    miss.append(f'{f} -> {p}')
if miss:
    print('找不到這些檔案，先補好再打包：'); print('\n'.join(sorted(set(miss)))); sys.exit(1)
os.makedirs(out, exist_ok=True)
zp = os.path.join(out, 'game-studio-hq.zip'); n = 0
with zipfile.ZipFile(zp, 'w', zipfile.ZIP_DEFLATED) as z:
    for root, dirs, files in os.walk(here):
        dirs[:] = [d for d in dirs if d not in ('__pycache__', '.git')]
        for f in files:
            p = os.path.join(root, f); a = os.path.relpath(p, os.path.dirname(here))
            if not a.isascii(): sys.exit(f'檔名要用英文：{a}')
            z.write(p, a); n += 1
print(f'沒有缺檔；已打包 {n} 個檔案 → {zp}')
