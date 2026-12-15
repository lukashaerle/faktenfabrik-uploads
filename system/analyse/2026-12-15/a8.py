import json, math, statistics as st, collections
from scipy.stats import kruskal, mannwhitneyu, spearmanr
ALL=json.load(open('df.json',encoding='utf-8'))
D=[v for v in ALL if v.get('yt_ok')]
ph=collections.defaultdict(list)
for v in D: ph[v['phase']].append(v)
pm={p:(st.median([v['yt_stay'] for v in vs]),st.median([math.log(v['yt']) for v in vs])) for p,vs in ph.items()}
for v in D: v['r_stay']=v['yt_stay']-pm[v['phase']][0]; v['r_lyt']=math.log(v['yt'])-pm[v['phase']][1]
def tab(key,minn=3):
    g=collections.defaultdict(list)
    for v in D: g[str(v.get(key))].append(v)
    print(f'--- {key}: Abdeckung {sum(1 for v in D if v.get(key) not in (None,"")) }/{len(D)}')
    for k,vs in sorted(g.items(),key=lambda x:-len(x[1])):
        if len(vs)<minn: continue
        subs=sum(v['yt_subs'] for v in vs); views=sum(v['yt'] for v in vs)
        print(f"  {k:14s} n={len(vs):2d} | YT-Median {st.median([v['yt'] for v in vs]):6.0f} ({100*(math.exp(st.median([v['r_lyt'] for v in vs]))-1):+4.0f}% ber.) | stay {st.median([v['yt_stay'] for v in vs]):5.1f} ({st.median([v['r_stay'] for v in vs]):+4.1f} ber.) | Abos {int(subs):3d} = {subs/len(vs):.2f}/Video, {1000*subs/views:.2f}/1.000 | Phasen {dict(collections.Counter(v['phase'][0] for v in vs))}")
    big=[[v['r_lyt'] for v in vs] for k,vs in g.items() if len(vs)>=minn and k!='None']
    if len(big)>1: print('   Kruskal (bereinigt) Aufrufe p=%.3f, stay p=%.3f'%(kruskal(*big).pvalue,kruskal(*[[v['r_stay'] for v in vs] for k,vs in g.items() if len(vs)>=minn and k!='None']).pvalue))
for k in ('saeule','hook_formel','feld','rahmen','serie','phase'): tab(k)
print('--- Abos: Top 12 Videos')
for v in sorted(D,key=lambda v:-v['yt_subs'])[:12]: print(f"  {int(v['yt_subs']):2d} Abos | {int(v['yt']):5d} Aufrufe | {v['datum'][5:]} {v['phase'][:6]:6s} {v['feld'][:12]:12s} {v['rahmen']:7s} | {v['thema'][:55]}")
print('Videos ohne Abo:',sum(1 for v in D if v['yt_subs']==0),'von',len(D))
for k in ('yt','yt_stay','yt_avgpct','yt_likes','dauer'):
    r,p=spearmanr([v[k] for v in D],[v['yt_subs'] for v in D]); print(f"  Abos ~ {k}: rho {r:+.2f} p {p:.3f}")
# Abo-Rate wissen vs rest (pro Video), und lang vs kurz innerhalb gleicher Aufrufe
w=[v['yt_subs'] for v in D if v['feld']=='wissen']; o=[v['yt_subs'] for v in D if v['feld']!='wissen']
print('wissen Abos/Video Median',st.median(w),'Mittel',round(st.mean(w),2),'| Rest',st.median(o),round(st.mean(o),2),'MWU p',round(mannwhitneyu(w,o).pvalue,3))
fl=[v for v in D if v['phase']=='5_flach']
print('flach: Abos gesamt',sum(v['yt_subs'] for v in fl),'in',len(fl),'Videos; pro Tag (6 Tage):',round(sum(v['yt_subs'] for v in fl)/6,1))
for s in ('kleingedruckt','mythos','test'):
    vs=[v for v in fl if v['serie']==s]; print('  flach',s,'Abos',sum(v['yt_subs'] for v in vs),'Aufrufe',int(sum(v['yt'] for v in vs)),[int(v['yt_subs']) for v in vs])
