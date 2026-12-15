import json, statistics as st, collections
S=json.load(open('/tmp/fm3/system/stats_log.json',encoding='utf-8'))
D=json.load(open('df.json',encoding='utf-8'))
life={ (v['datum'],v['slot']):v for v in D}
rows=collections.defaultdict(dict)   # (datum,slot) -> {'d0':{yt,tt,ig}, 'd1':{...}}
for t in S['tage']:
    for v in t['videos']:
        vd=v.get('datum') or t['datum']
        key=(vd,v.get('slot'))
        kind='d1' if (v.get('nachmessung') or vd!=t['datum']) else 'd0'
        g=lambda p:(v.get(p) or {}).get('aufrufe')
        rows[key][kind]={'yt':g('youtube'),'tt':g('tiktok'),'ig':g('instagram')}
def med(xs):
    xs=[x for x in xs if x is not None]
    return (round(st.median(xs)),len(xs)) if xs else (None,0)
def summe(r):
    vals=[r.get(p) for p in ('yt','tt','ig')]
    vals=[x for x in vals if x is not None]
    return sum(vals) if vals else None
for lo,hi,lab in (('2026-11-17','2026-12-13','17.11.-13.12.'),('2026-11-26','2026-12-13','26.11.-13.12.')):
    print('==',lab)
    for slot in ('11:30','17:30','20:00'):
        ks=[k for k in rows if k[1]==slot and lo<=k[0]<=hi]
        d0=[rows[k].get('d0') for k in ks]; d1=[rows[k].get('d1') for k in ks]
        last=[rows[k].get('d1') or rows[k].get('d0') for k in ks]
        first=[rows[k].get('d0') or rows[k].get('d1') for k in ks]
        print(slot,'n',len(ks),
          '| YT d0',med([r and r['yt'] for r in d0]),'d1',med([r and r['yt'] for r in d1]),'first',med([r and r['yt'] for r in first]),'last',med([r and r['yt'] for r in last]),
          '| SUM d0',med([r and summe(r) for r in d0]),'d1',med([r and summe(r) for r in d1]),'first',med([r and summe(r) for r in first]),'last',med([r and summe(r) for r in last]))
# share of lifetime reached at snapshot, per slot (YouTube), videos >= 7 days old
print('== Anteil der Lebenszeit-Aufrufe (YouTube) zum Messzeitpunkt, Videos aelter als 7 Tage')
for slot in ('11:30','17:30','20:00'):
    r0=[];r1=[]
    for k,r in rows.items():
        if k[1]!=slot or k not in life: continue
        L=life[k]
        if not L.get('yt') or L['yt']<100 or L['alter_h']<168: continue
        if r.get('d0') and r['d0']['yt'] is not None: r0.append(r['d0']['yt']/L['yt'])
        if r.get('d1') and r['d1']['yt'] is not None: r1.append(r['d1']['yt']/L['yt'])
    f=lambda xs:(round(100*st.median(xs)),len(xs)) if xs else None
    print(slot,'d0 (gleicher Abend 21:05):',f(r0),'% | d1 (Folgeabend):',f(r1),'%')
# lifetime medians per slot same window for comparison
for lo,lab in (('2026-11-17','ab 17.11.'),('2026-11-26','ab 26.11.')):
    print('== Lebenszeit',lab)
    for slot in ('11:30','17:30','20:00'):
        xs=[v for v in D if v['slot']==slot and lo<=v['datum']<='2026-12-13']
        print(slot,'YT',med([v['yt'] for v in xs if v.get('yt_ok')]),'TT',med([v.get('tt') for v in xs if v.get('tt_ok')]),'IG',med([v.get('ig') for v in xs if v.get('ig_ok')]),'gesamt',med([v.get('gesamt') for v in xs if v.get('yt_ok')]))
