import json, pandas as pd, numpy as np
from scipy import stats
pd.set_option('display.width',250); pd.set_option('display.max_columns',40); pd.set_option('display.max_rows',200)
df=pd.DataFrame(json.load(open('df.json')))
Y=df[df.yt_ok].copy(); I=df[df.ig_ok].copy(); T=df[df.tt_ok].copy()
def q(s): return dict(n=len(s),med=int(s.median()),p10=int(s.quantile(.1)),p90=int(s.quantile(.9)),max=int(s.max()),mean=int(s.mean()))
print('A) VERTEILUNG (Lebenszeit, Stand 15.12.)')
print(' YouTube ',q(Y.yt),'| Anteil 800–1.300:',round(((Y.yt>=800)&(Y.yt<=1300)).mean()*100),'%')
print(' TikTok  ',q(T.tt),'| Anteil 150–300:',round(((T.tt>=150)&(T.tt<=300)).mean()*100),'%')
print(' Instagram',q(I.ig),'| Anteil <450:',round((I.ig<450).mean()*100),'% | Anteil >=900:',round((I.ig>=900).mean()*100),'%')
print(' YT Summe aller',int(df.yt.sum()),'| TT',int(df.tt.sum()),'| IG',int(df.ig.sum()))
print()
print('B) SLOT (Median Lebenszeit-Aufrufe)')
for nm,sub in (('alle Phasen',df),('seit 26.11. (Reihen)',df[df.datum>='2026-11-26']),('flach ab 08.12.',df[df.phase=='5_flach'])):
    print(' --',nm)
    for sl in('11:30','17:30','20:00'):
        a=sub[(sub.slot3==sl)]
        y=a[a.yt_ok].yt; i=a[a.ig_ok].ig; t=a[a.tt_ok].tt
        full=a[a.yt_ok&a.ig_ok&a.tt_ok]
        print(f'   {sl}: YT med {y.median():.0f} (n={len(y)}, Ø {y.mean():.0f}) | IG med {i.median():.0f} (n={len(i)}, Anteil>=900: {(i>=900).mean()*100:.0f}%) | TT med {t.median():.0f} | Summe med {full.gesamt.median():.0f} (n={len(full)})')
print()
print('C) REIHE seit 26.11. (ohne E1-Sonderformate)')
S=df[(df.datum>='2026-11-26')&df.serie.isin(['kleingedruckt','mythos','test'])]
for se in('kleingedruckt','mythos','test'):
    a=S[S.serie==se]; y=a[a.yt_ok]; i=a[a.ig_ok]
    print(f'   {se:14s} YT med {y.yt.median():.0f} Ø {y.yt.mean():.0f} n={len(y)} | stay {y.yt_stay.median():.1f}% | Ø-Anteil {y.yt_avgpct.median():.1f}% | Abos {y.yt_subs.sum():.0f} | IG med {i.ig.median():.0f}, >=900: {(i.ig>=900).sum()}/{len(i)}')
k=stats.kruskal(*[S[(S.serie==se)&S.yt_ok].yt for se in('kleingedruckt','mythos','test')]); print('   Kruskal-Wallis YT-Aufrufe nach Reihe: p =',round(k.pvalue,3))
k=stats.kruskal(*[df[(df.slot3==sl)&df.yt_ok&(df.datum>='2026-11-26')].yt for sl in('11:30','17:30','20:00')]); print('   Kruskal-Wallis YT-Aufrufe nach Slot (seit 26.11.): p =',round(k.pvalue,3))
