import json, pandas as pd, numpy as np
from scipy import stats
pd.set_option('display.width',250); pd.set_option('display.max_columns',40); pd.set_option('display.max_rows',200)
df=pd.DataFrame(json.load(open('df.json')))
Y=df[df.yt_ok].copy(); I=df[df.ig_ok].copy()
print('H) STAY% (YouTube „geblieben statt weggewischt“) nach Merkmal')
def grp(d,col,val='yt_stay'):
    g=d.groupby(col).agg(n=(val,'size'),med=(val,'median'),mean=(val,'mean')).round(1); return g
print(grp(Y,'phase').T.to_string())
K=Y[Y.dauer<45]   # nur kurze Videos (seit 24.11.) für Hook-Merkmale, sonst verzerrt die Anfangsphase
print(' kurze Videos seit 24.11. (n=%d):'%len(K))
for f in('f_zahl','f_euro','f_du','f_frage','f_wetten'):
    a=K[K[f]].yt_stay; b=K[~K[f]].yt_stay
    p=stats.mannwhitneyu(a,b).pvalue if len(a)>2 and len(b)>2 else float('nan')
    av=K[K[f]].yt; bv=K[~K[f]].yt
    print(f'   {f:9s} ja: stay {a.median():.1f}% Aufrufe {av.median():.0f} (n={len(a)}) | nein: stay {b.median():.1f}% Aufrufe {bv.median():.0f} (n={len(b)}) | p(stay)={p:.3f}')
print(grp(K,'serie').T.to_string())
print(grp(K[K.hook_formel.notna()],'hook_formel').T.to_string())
F=Y[Y.phase=='5_flach']
print(' nur flach (n=%d) nach Reihe:'%len(F)); print(F.groupby('serie').agg(n=('yt','size'),yt_med=('yt','median'),stay=('yt_stay','median'),avgpct=('yt_avgpct','median'),subs=('yt_subs','sum'),likes=('yt_likes','mean')).round(1).to_string())
print()
print('I) FLACH gegen FINN+STIL A (beide kurz)')
a=Y[Y.phase=='5_flach']; b=Y[Y.phase.isin(['2_finn','3_stil_a'])]
for c in('yt','yt_eng','yt_stay','yt_avgpct','yt_likes'):
    print(f'   {c:9s} flach med {a[c].median():.1f} (n={len(a)}) | vorher med {b[c].median():.1f} (n={len(b)}) | p={stats.mannwhitneyu(a[c],b[c]).pvalue:.4f}')
ia=I[I.phase=='5_flach']; ib=I[I.phase.isin(['2_finn','3_stil_a'])]
t=[[int((ia.ig>=900).sum()),int((ia.ig<900).sum())],[int((ib.ig>=900).sum()),int((ib.ig<900).sum())]]
print('   IG Stufe 2 (>=900):',t,'Fisher p=',round(stats.fisher_exact(t)[1],4))
print('   Abos je Video: flach',round(a.yt_subs.mean(),2),'| vorher',round(b.yt_subs.mean(),2),'| p=',round(stats.mannwhitneyu(a.yt_subs.fillna(0),b.yt_subs.fillna(0)).pvalue,4))
print()
print('J) INSTAGRAM: Stufe 2 (>=900 Aufrufe) – wer schafft es?')
I['t2']=I.ig>=900
print('   gesamt',int(I.t2.sum()),'von',len(I))
for col in('phase','serie','slot3'):
    print(I.groupby(col).agg(n=('t2','size'),t2=('t2','sum')).T.to_string())
print('   Zusammenhang IG-Stufe 2 mit YouTube-Werten (gleiche Videos):')
B=df[df.yt_ok&df.ig_ok].copy(); B['t2']=B.ig>=900
for c in('yt','yt_stay','yt_avgpct'):
    print(f'     {c}: Stufe2 med {B[B.t2][c].median():.1f} | Rest med {B[~B.t2][c].median():.1f} | p={stats.mannwhitneyu(B[B.t2][c],B[~B.t2][c]).pvalue:.3f}')
print('   IG-Insights (nur 24.–30.11. vorhanden): n mit Wegwisch-Quote =',int(df.ig_wegwisch_quote.notna().sum()),'| Median',df.ig_wegwisch_quote.median(),'% | gesehen',df.ig_gesehen_anteil.median())
print(I[I.t2][['datum','slot3','phase','serie','ig','yt','yt_stay','hook']].to_string(index=False,max_colwidth=60))
