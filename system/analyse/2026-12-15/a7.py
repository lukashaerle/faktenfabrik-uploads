import json, math, statistics as st, collections, os
from scipy.stats import mannwhitneyu, spearmanr, fisher_exact
ALL=json.load(open('df.json',encoding='utf-8'))
D=[v for v in ALL if v.get('yt_ok')]
ph=collections.defaultdict(list)
for v in D: ph[v['phase']].append(v)
for k in ('yt_stay','yt_avgpct','yt_avgdur'):
    pm={p:st.median([v[k] for v in vs]) for p,vs in ph.items()}
    for v in D: v['r_'+k]=v[k]-pm[v['phase']]
pml={p:st.median([math.log(v['yt']) for v in vs]) for p,vs in ph.items()}
for v in D: v['r_lyt']=math.log(v['yt'])-pml[v['phase']]
print('=== Ø-Anteil angesehen ~ Aufrufe')
for name,sub in (('flach',ph['5_flach']),('FINN+Stil A',ph['2_finn']+ph['3_stil_a']),('lang',ph['1_lang'])):
    for k in ('yt_avgpct','yt_stay','yt_avgdur'):
        r,p=spearmanr([v[k] for v in sub],[v['yt'] for v in sub]); print(f"  {name:12s} n={len(sub):2d} {k:10s} rho {r:+.2f} p {p:.3f}")
for k in ('r_yt_avgpct','r_yt_stay','r_yt_avgdur'):
    r,p=spearmanr([v[k] for v in D],[v['r_lyt'] for v in D]); print(f"  alle bereinigt n={len(D)} {k:12s} rho {r:+.2f} p {p:.4f}")
fl=sorted(ph['5_flach'],key=lambda v:-v['yt'])
print('=== flach, nach Aufrufen')
for v in fl: print(f"  {int(v['yt']):5d} eng {int(v['yt_eng']):5d} stay {v['yt_stay']:5.1f} Ø% {v['yt_avgpct']:6.1f} Øs {int(v['yt_avgdur']):3d} Dauer {int(v['dauer']):3d} IG {int(v['ig']) if v.get('ig') else 0:5d} | {v['serie'][:6]:6s} {v['rahmen']:7s} | {v['thema'][:50]}")
# without Boeller
fl2=[v for v in fl if v['yt_id']!='65tezqYLhHw']
r,p=spearmanr([v['yt_avgpct'] for v in fl2],[v['yt'] for v in fl2]); print(f'  ohne Böller: Ø-Anteil ~ Aufrufe rho {r:.2f} p {p:.3f} (n={len(fl2)})')
r,p=spearmanr([v['yt_stay'] for v in fl2],[v['yt'] for v in fl2]); print(f'  ohne Böller: stay ~ Aufrufe rho {r:.2f} p {p:.3f}')
# aufloesung am Ende (mythos ab 08.12.) -> avg%
my=[v for v in fl if v['serie']=='mythos']; an=[v for v in fl if v['serie']!='mythos']
a_=st.median([v['yt_avgpct'] for v in my]); b_=st.median([v['yt_avgpct'] for v in an]); p_=mannwhitneyu([v['yt_avgpct'] for v in my],[v['yt_avgpct'] for v in an]).pvalue; print(f'  Mythos (Aufloesung am Ende) Anteil {a_:.1f} vs andere flach {b_:.1f}, MWU p {p_:.3f}')
oldm=[v for v in D if v['serie']=='mythos' and v['phase'] in('2_finn','3_stil_a')]; oldo=[v for v in D if v['serie']!='mythos' and v['phase'] in('2_finn','3_stil_a')]
print(f"  vorher (FINN+Stil A): Mythos Anteil {st.median([v['yt_avgpct'] for v in oldm]):.1f} (n={len(oldm)}) vs andere {st.median([v['yt_avgpct'] for v in oldo]):.1f} (n={len(oldo)})")
# IG stage 2 by series in flat
print('=== Instagram Stufe 2 (>=900) je Reihe')
for name,sub in (('flach',[v for v in ALL if v['phase']=='5_flach' and v.get('ig_ok')]),('alle seit 24.11.',[v for v in ALL if v['datum']>='2026-11-24' and v.get('ig_ok')])):
    c={s:(sum(1 for v in sub if v['serie']==s and v['ig']>=900),sum(1 for v in sub if v['serie']==s)) for s in ('kleingedruckt','mythos','test')}
    a=c['kleingedruckt'][0]+c['test'][0]; an_=c['kleingedruckt'][1]+c['test'][1]; b,bn=c['mythos']
    print(' ',name,c,'| Fisher (Kleingedruckt+Test vs Mythos) p =',round(fisher_exact([[a,an_-a],[b,bn-b]])[1],3))
# IG skip rate coverage
ig=[v for v in ALL if v.get('ig_wegwisch_quote') is not None]
print('=== IG-Wegwischquote vorhanden:',len(ig),'| flach:',sum(1 for v in ig if v['phase']=='5_flach'))
if len(ig)>5:
    for p_ in sorted(set(v['phase'] for v in ig)):
        xs=[v['ig_wegwisch_quote'] for v in ig if v['phase']==p_]; print('  ',p_,len(xs),round(st.median(xs),1))
    both=[v for v in ig if v.get('yt_ok')]
    r,p=spearmanr([v['ig_wegwisch_quote'] for v in both],[v['yt_stay'] for v in both]); print(f'  IG-Wegwischquote ~ YT stay rho {r:.2f} p {p:.3f} n={len(both)}')
# bottom + top lists
print('=== schwächste 12 (YouTube)')
for v in sorted(D,key=lambda v:v['yt'])[:12]: print(f"  {int(v['yt']):5d} stay {v['yt_stay']:5.1f} Ø% {v['yt_avgpct']:5.1f} {v['datum'][5:]} {v['slot3']} {v['phase'][:6]:6s} {v['serie'][:6]:6s} {v['rahmen']:7s} {v['feld'][:10]:10s} | {v['thema'][:52]}")
print('=== Top 12 (YouTube)')
for v in sorted(D,key=lambda v:-v['yt'])[:12]: print(f"  {int(v['yt']):5d} stay {v['yt_stay']:5.1f} Ø% {v['yt_avgpct']:5.1f} {v['datum'][5:]} {v['slot3']} {v['phase'][:6]:6s} {v['serie'][:6]:6s} {v['rahmen']:7s} {v['feld'][:10]:10s} | {v['thema'][:52]}")
