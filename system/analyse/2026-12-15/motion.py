import json, glob, os, numpy as np, cv2
from scipy.stats import spearmanr, mannwhitneyu
D=json.load(open('df.json',encoding='utf-8'))
base='/tmp/fm3/system/'
def epdir(d,slot):
    s=slot.replace(':','')
    for n in (f"ep_{d}_{s}", f"ep_{d.replace('-','')}_{s}"):
        if os.path.isdir(base+n+'/pruef') and len(os.listdir(base+n+'/pruef'))>=7: return base+n
    if d=='2026-12-08' and s=='2000': return base+'ep_flach_bremsweg'
    return None
T=['000.00','000.25','000.50','000.75','001.00','001.50','002.00']
rows=[]
for v in D:
    if not ('2026-12-08'<=v['datum']<='2026-12-14'): continue
    e=epdir(v['datum'],v['slot3'])
    if not e: print('fehlt',v['datum'],v['slot3']); continue
    F=[cv2.imread(f"{e}/pruef/f_{t}.png") for t in T]
    if any(f is None for f in F): print('bild fehlt',e); continue
    H,W=F[0].shape[:2]; sy=H/1920
    y0,y1=int(700*sy),int(1285*sy); yt0=int(320*sy)
    G=[cv2.cvtColor(f,cv2.COLOR_BGR2GRAY).astype(np.int16) for f in F]
    def chg(a,b,ya,yb): return float((np.abs(a[ya:yb]-b[ya:yb])>25).mean())
    # share of stage pixels that changed between t=0 and t=1.0 / t=2.0, and summed step changes up to 1.0 s
    m01=chg(G[0],G[4],y0,y1); m02=chg(G[0],G[6],y0,y1)
    steps1=sum(chg(G[i],G[i+1],y0,y1) for i in range(0,4))      # 0..1.0 s in 0.25 steps
    first=chg(G[0],G[2],y0,y1)                                  # 0 -> 0.5 s
    # object coverage at t=0: pixels differing from the row's edge colour (outer 12 % left+right)
    f0=F[0][yt0:y1].astype(np.int16); k=int(W*0.12)
    edge=np.concatenate([f0[:,:k],f0[:,-k:]],axis=1); bg=np.median(edge,axis=1)[:,None,:]
    dist=np.sqrt(((f0-bg)**2).sum(axis=2)); fg=dist>45
    cover=float(fg[int((700-320)*sy):].mean())                  # stage only
    ys,xs=np.where(fg[int((700-320)*sy):])
    bw=float((xs.max()-xs.min())/W) if len(xs)>500 else 0.0
    rows.append(dict(datum=v['datum'],slot=v['slot3'],serie=v['serie'],thema=v['thema'][:38],stay=v.get('yt_stay'),yt=v.get('yt'),eng=v.get('yt_eng'),ok=v.get('yt_ok'),ig=v.get('ig'),
                     m05=first,m01=m01,m02=m02,steps1=steps1,cover=cover,frage=v.get('f_frage')))
rows.sort(key=lambda r:-(r['stay'] or 0))
print(f"{'Tag':5s} {'Slot':5s} {'stay':>5s} {'YT':>5s} | {'0-0.5s':>6s} {'0-1s':>6s} {'0-2s':>6s} {'Flaeche':>7s} | Thema")
for r in rows: print(f"{r['datum'][8:]}.12 {r['slot']} {r['stay'] or 0:5.1f} {int(r['yt'] or 0):5d} | {100*r['m05']:6.1f} {100*r['m01']:6.1f} {100*r['m02']:6.1f} {100*r['cover']:7.1f} | {r['thema']} {'(?)' if r['frage'] else ''}")
ok=[r for r in rows if r['ok'] and r['stay']]
print('n =',len(ok))
for k in ('m05','m01','m02','steps1','cover'):
    rho,p=spearmanr([r[k] for r in ok],[r['stay'] for r in ok]); rho2,p2=spearmanr([r[k] for r in ok],[r['yt'] for r in ok])
    print(f"{k:7s} ~ stay: rho {rho:+.2f} p {p:.3f} | ~ Aufrufe: rho {rho2:+.2f} p {p2:.3f}")
import statistics as st
for k in ('m05','m01','cover'):
    med=st.median([r[k] for r in ok]); hi=[r['stay'] for r in ok if r[k]>med]; lo=[r['stay'] for r in ok if r[k]<=med]
    print(k,'obere Haelfte stay',round(st.median(hi),1),'n',len(hi),'| untere',round(st.median(lo),1),'n',len(lo),'| MWU p',round(mannwhitneyu(hi,lo).pvalue,3))
json.dump(rows,open('motion.json','w'),ensure_ascii=False,indent=1)
