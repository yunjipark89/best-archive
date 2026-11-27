"""raw/<날짜>_<채널>.json → out/data/<연도>/<날짜>.json.gz, out/data/dates.js
사용: python3 build.py <날짜> [기존날짜들(쉼표구분)]"""
import json, sys, glob, os, gzip
day = sys.argv[1]
existing = [d for d in (sys.argv[2].split(',') if len(sys.argv) > 2 else []) if d]
os.makedirs(f'out/data/{day[:4]}', exist_ok=True)
data = {}
for f in sorted(glob.glob(f'raw/{day}_*.json')):
    d = json.load(open(f, encoding='utf-8'))
    if 'cats' not in d: continue
    for c in d['cats']:
        c['items'] = [{k: v for k, v in it.items() if v not in (None, '')} | {'r': it['r']} for it in c['items'] if it.get('u')]
    data[d['channel']] = d
path = f'out/data/{day[:4]}/{day}.json.gz'
with gzip.open(path, 'wt', encoding='utf-8') as g:
    json.dump(data, g, ensure_ascii=False, separators=(',', ':'))
dates = sorted(set(existing + [day]))
open('out/data/dates.js', 'w', encoding='utf-8').write('window.BEST_DATES=' + json.dumps(dates) + ';\n')
print(day, {k: sum(len(c['items']) for c in v['cats']) for k, v in data.items()}, 'dates:', len(dates), 'gz bytes', os.path.getsize(path))
