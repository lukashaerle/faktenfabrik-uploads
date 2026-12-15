import json, math, statistics as st, collections
from scipy.stats import mannwhitneyu, kruskal, spearmanr, fisher_exact
D=[v for v in json.load(open('df.json',encoding='utf-8')) if v.get('yt_ok')]
print('n =',len(D))
ph=collections.defaultdict(list)
for v in D: ph[v['phase']].append(v)
pm={p:{'stay':st.median([v['yt_stay'] for v in vs]),'lyt':st.median([math.log(v['yt']) for v in vs]),'eng':st.median([v['yt_eng'] for v in vs])} for p,vs in ph.items()}
for v in D:
    v['r_stay']=v['yt_stay']-pm[v['phase']]['stay']; v['r_lyt']=math.log(v['yt'])-pm[v['phase']]['lyt']; v['r_eng']=v['yt_eng']-pm[v['phase']]['eng']
def grp(key,vals=None,sub=None,minn=4):
    g=collections.defaultdict(list)
    for v in (sub or D): g[v[key]].append(v)
    print(f'--- {key} (bereinigt um Phase: Abweichung vom Phasen-Median)')
    for k,vs in sorted(g.items(),key=lambda x:-st.median([v['r_stay'] for v in x[1]])):
        if len(vs)<minn: continue
        print(f"  {str(k):18s} n={len(vs):2d} | stay roh {st.median([v['yt_stay'] for v in vs]):5.1f}  bereinigt {st.median([v['r_stay'] for v in vs]):+5.1f} | Aufrufe roh {st.median([v['yt'] for v in vs]):6.0f} bereinigt {100*(math.exp(st.median([v['r_lyt'] for v in vs]))-1):+5.0f}% | Phasen: {dict(collections.Counter(v['phase'][0] for v in vs))}")
    big=[ [v['r_stay'] for v in vs] for vs in g.values() if len(vs)>=minn]
    if len(big)>2: print('  Kruskal bereinigt stay p =',round(kruskal(*big).pvalue,3),'| Aufrufe p =',round(kruskal(*[[v['r_lyt'] for v in vs] for vs in g.values() if len(vs)>=minn]).pvalue,3))
grp('rahmen'); grp('feld'); grp('serie'); grp('slot3')
def two(name,fa,fb,sub=None):
    A=[v for v in (sub or D) if fa(v)]; B=[v for v in (sub or D) if fb(v)]
    if len(A)<3 or len(B)<3: print(name,'zu wenig',len(A),len(B)); return
    f=lambda k:(round(st.median([v[k] for v in A]),2),round(st.median([v[k] for v in B]),2),round(mannwhitneyu([v[k] for v in A],[v[k] for v in B]).pvalue,3))
    print(f"{name}: n {len(A)}/{len(B)} | stay roh {f('yt_stay')} | stay bereinigt {f('r_stay')} | Aufrufe roh {f('yt')} | log-Aufrufe bereinigt {f('r_lyt')} | engaged bereinigt {f('r_eng')}")
print('=== Zweier-Vergleiche (A/B/p)')
two('STRAFE vs FRIST+ZAHL', lambda v:v['rahmen']=='strafe', lambda v:v['rahmen'] in('frist','zahl'))
two('STRAFE vs alle anderen', lambda v:v['rahmen']=='strafe', lambda v:v['rahmen']!='strafe')
two('FRIST+ZAHL vs alle anderen', lambda v:v['rahmen'] in('frist','zahl'), lambda v:v['rahmen'] not in('frist','zahl'))
two('geld_verbraucher vs Rest', lambda v:v['feld']=='geld_verbraucher', lambda v:v['feld']!='geld_verbraucher')
two('Frage im Hook ja/nein (alle)', lambda v:v['f_frage'], lambda v:not v['f_frage'])
kurz=[v for v in D if v['phase'] in('2_finn','3_stil_a')]
two('Frage im Hook ja/nein (nur FINN+Stil A)', lambda v:v['f_frage'], lambda v:not v['f_frage'],kurz)
fl=[v for v in D if v['phase']=='5_flach']
two('Frage im Hook ja/nein (nur flach)', lambda v:v['f_frage'], lambda v:not v['f_frage'],fl)
two('Euro/Prozent im Hook ja/nein', lambda v:v['f_euro'], lambda v:not v['f_euro'])
two('Zahl im Hook ja/nein', lambda v:v['f_zahl'], lambda v:not v['f_zahl'])
two('Wetten im Hook ja/nein', lambda v:v['f_wetten'], lambda v:not v['f_wetten'])
print('Frage-Anteil je Phase:',{p:f"{sum(1 for v in vs if v['f_frage'])}/{len(vs)}" for p,vs in sorted(ph.items())})
print('Rahmen je Phase:'); 
for p,vs in sorted(ph.items()): print('  ',p,dict(collections.Counter(v['rahmen'] for v in vs)))
# within flat phase only
print('=== nur flach (n=%d)'%len(fl))
g=collections.defaultdict(list)
for v in fl: g[v['rahmen']].append(v)
for k,vs in sorted(g.items(),key=lambda x:-st.median([v['yt_stay'] for v in x[1]])):
    print(f"  {k:8s} n={len(vs)} stay {st.median([v['yt_stay'] for v in vs]):5.1f} Aufrufe {st.median([v['yt'] for v in vs]):6.0f} IG {[int(v['ig']) if v.get('ig') else None for v in vs]}")
for k in ('hook_w','dauer','yt_avgpct'):
    r,p=spearmanr([v[k] for v in fl],[v['yt_stay'] for v in fl]); r2,p2=spearmanr([v[k] for v in fl],[v['yt'] for v in fl])
    print(f"  flach: {k} ~ stay rho {r:+.2f} p {p:.2f} | ~ Aufrufe rho {r2:+.2f} p {p2:.2f}")
r,p=spearmanr([v['yt_stay'] for v in fl],[v['yt'] for v in fl]); print('  flach: stay ~ Aufrufe rho %.2f p %.3f'%(r,p))
r,p=spearmanr([v['r_stay'] for v in D],[v['r_lyt'] for v in D]); print('alle, bereinigt: stay ~ Aufrufe rho %.2f p %.4f'%(r,p))
