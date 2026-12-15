import json, statistics as st, collections
S=json.load(open('/tmp/fm3/system/stats_log.json',encoding='utf-8'))
pool=collections.defaultdict(list)
for t in S['tage']:
    for v in t['videos']:
        vd=v.get('datum') or t['datum']
        kind='d1' if (v.get('nachmessung') or vd!=t['datum']) else 'd0'
        g=lambda p:(v.get(p) or {}).get('aufrufe')
        pool[v.get('slot')].append((vd,t['datum'],kind,g('youtube'),g('tiktok'),g('instagram')))
def m(xs): 
    xs=[x for x in xs if x is not None]
    return (round(st.median(xs)),len(xs)) if xs else None
for win in (('2026-11-17','2026-12-13'),('2026-11-17','2026-12-14')):
    print('Fenster (Tagesdatum der Messung)',win)
    for slot in ('11:30','17:30','20:00'):
        R=[r for r in pool[slot] if win[0]<=r[1]<=win[1]]
        yt=[r[3] for r in R]; 
        summe=[sum(x for x in r[3:6] if x is not None) for r in R if any(x is not None for x in r[3:6])]
        allv=[x for r in R for x in r[3:6] if x is not None]
        print(' ',slot,'Zeilen',len(R),'davon d0',sum(1 for r in R if r[2]=='d0'),
              '| YT alle Zeilen',m(yt),'| YT >10',m([x for x in yt if x and x>10]),
              '| Summe alle Zeilen',m(summe),'| Einzelwerte gepoolt',m(allv),'| Einzelwerte >10',m([x for x in allv if x>10]))
