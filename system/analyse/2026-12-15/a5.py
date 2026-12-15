import json, pandas as pd, numpy as np
from scipy import stats
pd.set_option('display.width',250); pd.set_option('display.max_columns',40); pd.set_option('display.max_rows',200)
df=pd.DataFrame(json.load(open('df.json')))
Y=df[df.yt_ok].copy(); K=Y[Y.dauer<45]
a=K[K.rahmen=='strafe']; b=K[K.rahmen.isin(['frist','zahl'])]
print('Kleingedruckt-Typen (kurze Videos): STRAFE/VERBOT n=%d gegen FRIST/TARIF/ZAHL n=%d'%(len(a),len(b)))
for c in('yt','yt_eng','yt_stay','yt_avgpct','yt_subs','yt_likes'):
    print(f'   {c:9s} {a[c].median():7.1f} | {b[c].median():7.1f} | p={stats.mannwhitneyu(a[c].fillna(0),b[c].fillna(0)).pvalue:.4f}')
ia=df[df.ig_ok&(df.dauer<45)&(df.rahmen=="strafe")]; ib=df[df.ig_ok&(df.dauer<45)&df.rahmen.isin(["frist","zahl"])]
t=[[int((ia.ig>=900).sum()),int((ia.ig<900).sum())],[int((ib.ig>=900).sum()),int((ib.ig<900).sum())]]; print('   IG Stufe 2:',t,'Fisher p=',round(stats.fisher_exact(t)[1],3))
print('   die Videos:'); print(pd.concat([a,b]).sort_values('yt_stay',ascending=False)[['datum','phase','rahmen','yt','yt_stay','ig','hook']].to_string(index=False,max_colwidth=62))
print()
A=df[df.yt_ok&df.ig_ok&df.tt_ok].copy().sort_values('gesamt',ascending=False)
n10=int(round(len(A)*0.1)); top=A.head(n10); rest=A.iloc[n10:]; bottom=A.tail(int(len(A)*0.3))
print(f'M) TOP 10 Prozent nach Summe aller Plattformen (Videos mit allen drei Plattformen: {len(A)}, Top = {n10})')
print(top[['datum','slot3','phase','serie','feld','rahmen','dauer','gesamt','yt','tt','ig','yt_stay','yt_avgpct','hook']].to_string(index=False,max_colwidth=50))
print(f'   Median Summe: Top {top.gesamt.median():.0f} | Rest {rest.gesamt.median():.0f} | unteres Drittel {bottom.gesamt.median():.0f}')
print(f'   stay: Top {top.yt_stay.median():.1f} | Rest {rest.yt_stay.median():.1f} | unteres Drittel {bottom.yt_stay.median():.1f}  (Top vs Rest p={stats.mannwhitneyu(top.yt_stay,rest.yt_stay).pvalue:.3f}; unteres Drittel vs übrige p={stats.mannwhitneyu(bottom.yt_stay,A.iloc[:-len(bottom)].yt_stay).pvalue:.4f})')
print(f'   Ø-Anteil: Top {top.yt_avgpct.median():.1f} | Rest {rest.yt_avgpct.median():.1f} | unteres Drittel {bottom.yt_avgpct.median():.1f}')
for col in('feld','rahmen','serie','slot3','phase'):
    print('  ',col,'| Top:',dict(top[col].value_counts()),'| unteres Drittel:',dict(bottom[col].value_counts()))
print('   unteres Drittel:'); print(bottom[['datum','phase','feld','rahmen','gesamt','yt','ig','yt_stay','hook']].to_string(index=False,max_colwidth=55))
print()
print('N) ABOS (YouTube, gewonnen): Summe',int(Y.yt_subs.sum()),'in',len(Y),'Videos |',int((Y.yt_subs.fillna(0)==0).sum()),'Videos ohne ein einziges Abo')
print(Y.sort_values('yt_subs',ascending=False).head(10)[['datum','phase','feld','rahmen','yt','yt_subs','yt_stay','hook']].to_string(index=False,max_colwidth=56))
g=Y.groupby('phase').agg(subs=('yt_subs','sum'),views=('yt','sum'),n=('yt','size')); g['je_video']=(g.subs/g.n).round(2); g['je1000']=(g.subs/g.views*1000).round(2); print(g.to_string())
print('   Spearman Abos ~ Aufrufe: %.2f | Abos ~ stay: %.2f'%(stats.spearmanr(Y.yt_subs.fillna(0),Y.yt).statistic,stats.spearmanr(Y.yt_subs.fillna(0),Y.yt_stay).statistic))
