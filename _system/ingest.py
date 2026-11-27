"""수집 결과(tool-results 파일)를 읽어 raw/<날짜>_<채널>.json 으로 저장."""
import json, sys, re, datetime, os
for path in sys.argv[1:]:
    txt = open(path, encoding='utf-8').read()
    try:
        arr = json.loads(txt)
        s = arr[0]['text'] if isinstance(arr, list) else txt
    except Exception:
        s = txt
    # 결과 앞뒤의 안내 문구 제거: 첫 '"{' 또는 '{' 부터
    m = re.search(r'"(\{\\"channel.*)"', s, re.S)
    if m:
        data = json.loads(json.loads('"' + m.group(1) + '"'))
    else:
        i = s.find('{"channel'); data = json.loads(s[i:s.rfind('}')+1])
    ts = datetime.datetime.fromisoformat(data['collectedAt'].replace('Z','+00:00')).astimezone(datetime.timezone(datetime.timedelta(hours=9)))
    day = ts.strftime('%Y-%m-%d')
    fn = f"raw/{day}_{data['channel']}.json"
    json.dump(data, open(fn,'w',encoding='utf-8'), ensure_ascii=False)
    print(fn, data['channel'], [(c['name'], len(c['items'])) for c in data['cats']])
