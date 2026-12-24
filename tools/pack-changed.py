#!/usr/bin/env python3
"""把「這次改過的檔案」打包成一個英文檔名 zip（Eric 的交付格式）。

用法（在 elearning 根目錄）：
  python3 tools/pack-changed.py                 # 跟 origin/main 比，含未 commit 的變更
  python3 tools/pack-changed.py --base HEAD~3   # 指定比較基準
  python3 tools/pack-changed.py --name jb2_fix  # 指定 zip 名稱（只能英數、-、_）

規則：一個 zip、單一頂層資料夾、全部英文檔名、只放改過的檔、附 README_PLACE_FILES.txt。
中文路徑的檔案會改存成 files_cn/NNN.副檔名，README 寫清楚要放回哪裡。
"""
import argparse, datetime, os, re, subprocess, sys, zipfile

def git(*a):
    return subprocess.run(['git', '-c', 'core.quotepath=off', *a], capture_output=True, text=True).stdout

ap = argparse.ArgumentParser()
ap.add_argument('--base', default='origin/main')
ap.add_argument('--name', default='')
ap.add_argument('--out', default='output')
a = ap.parse_args()

base = git('merge-base', a.base, 'HEAD').strip() or a.base
names = set()
for out in (git('diff', '--name-only', '--diff-filter=AMR', base), git('ls-files', '--others', '--exclude-standard')):
    names.update(n for n in out.splitlines() if n)
deleted = sorted(n for n in git('diff', '--name-only', '--diff-filter=D', base).splitlines() if n)
names = sorted(n for n in names if os.path.isfile(n) and not n.startswith(a.out + '/'))
if not names:
    print('沒有改過的檔案，不用打包。'); sys.exit(0)

name = a.name or 'update_' + datetime.date.today().strftime('%m%d')
if not re.fullmatch(r'[A-Za-z0-9_-]+', name):
    sys.exit('zip 名稱只能用英文字母、數字、- 和 _')
os.makedirs(a.out, exist_ok=True)
zpath = os.path.join(a.out, name + '.zip')
readme = [f'{name}  ({datetime.date.today()})', '',
          'How to use: unzip, then copy each file below into your elearning folder at the path shown.',
          '用法：解壓縮後，把下面每個檔案放到 elearning 資料夾裡對應的位置（覆蓋舊檔）。', '']
n_cn = 0
with zipfile.ZipFile(zpath, 'w', zipfile.ZIP_DEFLATED) as z:
    for n in names:
        if n.isascii():
            arc = n
        else:
            n_cn += 1
            arc = f'files_cn/{n_cn:03d}{os.path.splitext(n)[1] if os.path.splitext(n)[1].isascii() else ""}'
        z.write(n, f'{name}/{arc}')
        readme.append(f'{arc}  ->  {n}' if arc != n else f'{n}')
    if deleted:
        readme += ['', 'Delete these files / 請刪除這些舊檔：'] + deleted
    z.writestr(f'{name}/README_PLACE_FILES.txt', '\n'.join(readme) + '\n')
print(f'已打包 {len(names)} 個檔案 → {zpath}' + (f'（其中 {n_cn} 個中文檔名改存在 files_cn/，README 有對照）' if n_cn else ''))
