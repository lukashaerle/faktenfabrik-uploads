# Baut die Tabelle "ein Video = eine Zeile" aus themen_log, stats_log und den Plattform-Auslesungen vom 15.12.2026.
import json, re, csv, datetime as dt
SYS='/tmp/fm3/system/'
def num(s):
    s=s.strip()
    if s in('—','?',''): return None
    if s.endswith('K'): return float(s[:-1].replace(',','.'))*1000
    return float(s.replace('.','').replace(',','.'))
def sec(s):
    m,x=s.split(':'); return int(m)*60+int(x)
YT={}
for f in('yt_top.txt','yt_bottom.txt'):
    for l in open(f):
        p=l.strip().split('|')
        if len(p)<11: continue
        YT[p[0]]=dict(yt_dauer=sec(p[1]),yt=num(p[2]),yt_eng=num(p[3]),yt_stay=num(p[4]),yt_avgdur=sec(p[5]),yt_avgpct=num(p[6]),yt_subs=num(p[7]),yt_likes=num(p[8]),yt_shares=num(p[9]),yt_comm=num(p[10]))
MON={'Nov':11,'Dez':12}
TT={}
for l in open('tt.txt'):
    p=l.strip().split('|'); d,mo,hm=p[2].split(' ')
    TT[p[0]]=dict(tt_dauer=sec(p[1]),tt_zeit=f"2026-{MON[mo]:02d}-{int(d):02d} {hm}",tt=num(p[3]),tt_likes=num(p[4]),tt_comm=num(p[5]))
IG={}
for l in open('ig.txt'):
    k,v=l.strip().split('|'); IG[k]=num(v)
L=json.load(open(SYS+'themen_log.json',encoding='utf-8')); L=L if isinstance(L,list) else L['eintraege']
S=json.load(open(SYS+'stats_log.json',encoding='utf-8'))['tage']
# stats_log: Metadaten + frühe Messwerte + IG-Insights je (datum, slot)
SM={}
for day in S:
    for v in day.get('videos',[]):
        key=(v.get('datum',day['datum']),v['slot'])
        e=SM.setdefault(key,{})
        for k in('look','serie','folge','saeule','hook_formel','laenge','format','stil','vorspann','thema','experiment_format'):
            if v.get(k) is not None: e.setdefault(k,v[k])
        for pf in('youtube','tiktok','instagram'):
            if isinstance(v.get(pf),dict):
                d=v[pf]
                if d.get('id'): e[pf+'_id']=d['id']
                if d.get('shortcode'): e['ig_code']=d['shortcode']
                for k in('wegwisch_quote','gesehen_anteil','avg_wiedergabe_s','shares','speicherungen'):
                    if d.get(k) is not None: e['ig_'+k]=d[k]
def yid(u):
    m=re.search(r'(?:shorts/|v=|youtu\.be/)([\w-]{11})',u or ''); return m.group(1) if m else None
def tid(u):
    m=re.search(r'video/(\d+)',u or ''); return m.group(1) if m else None
def icode(u):
    m=re.search(r'reel/([\w-]+)',u or ''); return m.group(1) if m else None
rows=[]; used_yt=set(); used_tt=set(); used_ig=set()
for e in L:
    key=(e['datum'],e['slot']); sm=SM.get(key,{})
    r=dict(datum=e['datum'],slot=e['slot'],titel=e.get('titel') or e.get('thema'),thema=e.get('thema'))
    for k in('look','serie','folge','saeule','hook_formel','laenge','format','stil','vorspann'):
        r[k]=e.get(k, sm.get(k))
    r['experiment']=e.get('experiment_id') or ('E1' if sm.get('experiment_format') else None)
    y=yid(e.get('youtube_url')) or (yid(e['youtube']) if isinstance(e.get('youtube'),str) else None) or sm.get('youtube_id')
    t=tid(e.get('tiktok_url')) or (tid(e['tiktok']) if isinstance(e.get('tiktok'),str) else None) or sm.get('tiktok_id')
    i=icode(e.get('instagram_url')) or (icode(e['instagram']) if isinstance(e.get('instagram'),str) else None) or sm.get('ig_code')
    r.update(yt_id=y,tt_id=t,ig_code=i)
    if y in YT: r.update(YT[y]); used_yt.add(y)
    if t in TT: r.update(TT[t]); used_tt.add(t)
    if i in IG: r['ig']=IG[i]; used_ig.add(i)
    for k in('ig_wegwisch_quote','ig_gesehen_anteil','ig_avg_wiedergabe_s'):
        r[k]=sm.get(k)
    rows.append(r)

have={(r['datum'],r['slot']) for r in rows}
for key,sm in SM.items():
    if key not in have and key[0]>='2026-11-24':
        r=dict(datum=key[0],slot=key[1],titel=sm.get('thema'),thema=sm.get('thema'),experiment=('E1' if sm.get('experiment_format') else None))
        for k in('look','serie','folge','saeule','hook_formel','laenge','format','stil','vorspann'): r[k]=sm.get(k)
        r.update(yt_id=sm.get('youtube_id'),tt_id=sm.get('tiktok_id'),ig_code=sm.get('ig_code'))
        if r['yt_id'] in YT: r.update(YT[r['yt_id']]); used_yt.add(r['yt_id'])
        if r['tt_id'] in TT: r.update(TT[r['tt_id']]); used_tt.add(r['tt_id'])
        if r['ig_code'] in IG: r['ig']=IG[r['ig_code']]; used_ig.add(r['ig_code'])
        for k in('ig_wegwisch_quote','ig_gesehen_anteil','ig_avg_wiedergabe_s'): r[k]=sm.get(k)
        rows.append(r)
def hm(s):
    m=re.search(r'(\d{1,2}):(\d\d)',s or ''); return int(m.group(1))*60+int(m.group(2)) if m else None
for r in rows:
    if r.get('tt') is None and r.get('yt') is not None:
        ms=re.findall(r'(\d{1,2}):(\d\d)',r['slot']); want=[int(a)*60+int(b) for a,b in ms]
        best=None
        for k,v in TT.items():
            if k in used_tt: continue
            d,t=v['tt_zeit'].split(' ')
            if d!=r['datum']: continue
            for w in want:
                diff=abs(hm(t)-w)
                if diff<=45 and (best is None or diff<best[0]): best=(diff,k)
        if best: r.update(TT[best[1]]); r['tt_id']=best[1]; used_tt.add(best[1])
rows.sort(key=lambda r:(r['datum'],hm(r['slot']) or 0))
json.dump(rows,open('videos.json','w'),ensure_ascii=False,indent=0)
print('log',len(rows),'| YT gematcht',len(used_yt),'von',len(YT),'| TT',len(used_tt),'von',len(TT),'| IG',len(used_ig),'von',len(IG))
print('YT ohne Log:',[k for k in YT if k not in used_yt])
print('TT ohne Log:',[(k,TT[k]['tt_zeit'],TT[k]['tt']) for k in TT if k not in used_tt])
print('IG ohne Log:',[(k,IG[k]) for k in IG if k not in used_ig])
print('Log ohne YT:',[(r['datum'],r['slot'],r['yt_id']) for r in rows if r.get('yt') is None])
print('Log ohne TT:',[(r['datum'],r['slot'],r['tt_id']) for r in rows if r.get('tt') is None])
print('Log ohne IG:',[(r['datum'],r['slot'],r['ig_code']) for r in rows if r.get('ig') is None])
