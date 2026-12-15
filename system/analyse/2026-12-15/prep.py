# Bereinigt videos.json und ergänzt abgeleitete Merkmale -> df.json
import json, re, datetime as dt, statistics as st
R=json.load(open('videos.json'))
STAND=dt.datetime(2026,12,15,14,30)   # Auslesung der Plattformen
out=[]
for r in R:
    if r.get('yt') is None and r.get('tt') is None and r.get('ig') is None: continue
    d=dict(r)
    t=(r.get('titel') or r.get('thema') or '')
    # Zeitpunkt: TikTok-Zeit, sonst Slot
    m=re.search(r'(\d{1,2}):(\d\d)',r['slot'])
    hh,mm=(int(m.group(1)),int(m.group(2))) if m else (12,0)
    pub=dt.datetime.fromisoformat(r['datum']+f' {hh:02d}:{mm:02d}')
    if r.get('tt_zeit'): pub=dt.datetime.fromisoformat(r['tt_zeit'])
    d['pub']=pub.isoformat(timespec='minutes'); d['alter_h']=round((STAND-pub).total_seconds()/3600,1)
    mins=pub.hour*60+pub.minute
    d['slot3']=min((('11:30',690),('17:30',1050),('20:00',1200)),key=lambda x:abs(x[1]-mins))[0]
    d['slot_abw']=min(abs(mins-690),abs(mins-1050),abs(mins-1200))
    d['wtag']=['Mo','Di','Mi','Do','Fr','Sa','So'][pub.weekday()]
    # Reihe
    s=r.get('serie')
    if not s:
        s='kleingedruckt' if t.startswith('Kleingedruckt') else 'mythos' if t.startswith('Mythos') else 'test' if t.startswith('Mach den Test') else None
    d['serie']=s or 'ohne'
    # Phase / Look
    dd=r['datum']
    d['phase']=('1_lang' if dd<='2026-11-23' else '2_finn' if dd<='2026-11-30' else '3_stil_a' if dd<='2026-12-04' else '4_3d' if dd<='2026-12-07' else '5_flach')
    d['dauer']=r.get('laenge') or r.get('yt_dauer') or r.get('tt_dauer')
    # Hook-Text = Titel ohne Reihen-Präfix und ohne #shorts
    h=re.sub(r'\s*#shorts','',t); h=re.sub(r'^(Kleingedruckt|Mythos oder Fakt\?|Mach den Test)\s*#\d+:\s*','',h).strip()
    d['hook']=h
    d['f_zahl']=bool(re.search(r'\d',h)); d['f_euro']=bool(re.search(r'€|Euro|Cent|Prozent|%',h))
    d['f_du']=bool(re.search(r'\b(du|dein|deine|deinen|deinem|deiner|dich|dir)\b',h,re.I))
    d['f_frage']='?' in h; d['f_wetten']=h.lower().startswith('wetten')
    d['f_warum']=bool(re.match(r'(Warum|Wie|Was)\b',h))
    d['hook_w']=len(h.split())
    d['gesamt']=sum(x for x in (r.get('yt'),r.get('tt'),r.get('ig')) if x is not None)
    d['n_pf']=sum(1 for x in (r.get('yt'),r.get('tt'),r.get('ig')) if x is not None)
    out.append(d)
json.dump(out,open('df.json','w'),ensure_ascii=False,indent=0)
print(len(out),'Videos mit Daten')
import collections
print(collections.Counter(d['phase'] for d in out)); print(collections.Counter(d['serie'] for d in out)); print(collections.Counter(d['slot3'] for d in out))
print('abweichende Slots (>45 min):',[(d['datum'],d['slot'],d['pub'][11:]) for d in out if d['slot_abw']>45])
