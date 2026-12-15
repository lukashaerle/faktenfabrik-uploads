import json, pandas as pd, numpy as np
from scipy import stats
pd.set_option('display.width',250); pd.set_option('display.max_columns',40); pd.set_option('display.max_rows',200)
df=pd.DataFrame(json.load(open('df.json')))
Y=df[df.yt_ok].copy(); I=df[df.ig_ok].copy()
print('D) PHASE / LOOK (YouTube Lebenszeit)')
g=Y.groupby('phase').agg(n=('yt','size'),yt_med=('yt','median'),yt_mean=('yt','mean'),eng_med=('yt_eng','median'),stay=('yt_stay','median'),avgpct=('yt_avgpct','median'),avgdur=('yt_avgdur','median'),dauer=('dauer','median'),subs=('yt_subs','sum'),likes=('yt_likes','sum'),shares=('yt_shares','sum'))
g['subs_je_1000']=(g.subs/Y.groupby('phase').yt.sum()*1000).round(2)
print(g.round(1))
gi=I.groupby('phase').agg(n=('ig','size'),ig_med=('ig','median'),tier2=('ig',lambda s:(s>=900).sum())); print(gi)
gt=df[df.tt_ok].groupby('phase').agg(n=('tt','size'),tt_med=('tt','median'),tt_max=('tt','max')); print(gt)
print()
print('E) ZUSAMMENHANG auf YouTube (Spearman, n=%d)'%len(Y))
for a in('yt_stay','yt_avgpct','yt_avgdur','dauer','yt_likes','yt_shares','yt_comm','hook_w'):
    s=Y[['yt',a]].dropna(); r=stats.spearmanr(s.yt,s[a]); print(f'   Aufrufe ~ {a:10s} rho={r.statistic:+.2f} p={r.pvalue:.3f}')
r=stats.spearmanr(Y.yt_stay,Y.yt_avgpct); print(f'   stay ~ avgpct rho={r.statistic:+.2f} p={r.pvalue:.3f}')
Y['eng_quote']=Y.yt_eng/Y.yt
r=stats.spearmanr(Y.eng_quote,Y.yt_stay); print(f'   engaged/views ~ stay rho={r.statistic:+.2f}')
print('   nur kurze Videos (<45 s), n=%d:'%len(Y[Y.dauer<45]))
K=Y[Y.dauer<45]
for a in('yt_stay','yt_avgpct','dauer'):
    r=stats.spearmanr(K.yt,K[a]); print(f'     Aufrufe ~ {a:10s} rho={r.statistic:+.2f} p={r.pvalue:.3f}')
print()
print('F) LÄNGE: lang (>=60 s) gegen kurz (<45 s) auf YouTube')
for nm,a in (('lang',Y[Y.dauer>=60]),('kurz',Y[Y.dauer<45])):
    print(f'   {nm}: n={len(a)} Aufrufe med {a.yt.median():.0f} | engaged med {a.yt_eng.median():.0f} | stay {a.yt_stay.median():.1f}% | Ø-Anteil {a.yt_avgpct.median():.1f}% | Ø-Dauer {a.yt_avgdur.median():.0f}s | Abos/Video {a.yt_subs.mean():.2f} | Likes/Video {a.yt_likes.mean():.1f}')
print('   Mann-Whitney stay lang vs kurz p=',round(stats.mannwhitneyu(Y[Y.dauer>=60].yt_stay,Y[Y.dauer<45].yt_stay).pvalue,4),'| engaged p=',round(stats.mannwhitneyu(Y[Y.dauer>=60].yt_eng,Y[Y.dauer<45].yt_eng).pvalue,4),'| Abos p=',round(stats.mannwhitneyu(Y[Y.dauer>=60].yt_subs.fillna(0),Y[Y.dauer<45].yt_subs.fillna(0)).pvalue,4))
print()
print('G) TOP nach YouTube-Aufrufen (Top 10 % = 8 von 74)')
top=Y.sort_values('yt',ascending=False)
print(top.head(12)[['datum','slot3','phase','serie','dauer','yt','yt_eng','yt_stay','yt_avgpct','yt_subs','yt_likes','yt_shares','tt','ig','hook']].to_string(index=False,max_colwidth=58))
print('   SCHWÄCHSTE')
print(top.tail(10)[['datum','slot3','phase','serie','dauer','yt','yt_eng','yt_stay','yt_avgpct','yt_subs','tt','ig','hook']].to_string(index=False,max_colwidth=58))
