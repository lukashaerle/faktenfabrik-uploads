#!/usr/bin/env python3
"""Eigene Geräusche für Rüdiger (selbst erzeugt, keine fremden Aufnahmen): ring, coo, flap, sizzle -> assets/sfx/ruediger"""
import numpy as np, wave, os
SR=48000; OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets','sfx','ruediger')
def save(n,x):
    x=x/np.max(np.abs(x))*0.9
    with wave.open(os.path.join(OUT,n+'.wav'),'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype(np.int16).tobytes())
# Klingelton: kleine Glocken-Folge + Vibration
x=np.zeros(int(0.95*SR))
for i,f in enumerate([1319,1568,2093,1568,1319,1568]):
    a=int(i*0.1*SR); t=np.arange(len(x)-a)/SR; x[a:]+=np.exp(-t*11)*(np.sin(2*np.pi*f*t)+0.35*np.sin(2*np.pi*f*3.01*t)*np.exp(-t*25))
t=np.arange(len(x))/SR; x+=0.22*np.sign(np.sin(2*np.pi*155*t))*(t<0.55)*np.minimum(1,(0.55-t).clip(0)*30)*0.5
save('ring',x)
# Gurren: tiefer, rollender Ton
t=np.arange(int(1.05*SR))/SR; y=np.zeros(len(t))
for a,d,f0,f1 in [(0,.22,330,390),(.26,.5,400,330),(.8,.22,340,300)]:
    m=(t>=a)&(t<a+d); u=(t[m]-a)/d; f=f0+(f1-f0)*u; ph=2*np.pi*np.cumsum(f)/SR
    y[m]+=(np.sin(ph)+0.25*np.sin(2*ph))*np.sin(np.pi*u)**.6*(0.62+0.38*np.sin(2*np.pi*27*t[m]))
save('coo',y)
rs=np.random.RandomState(4)
def lp(n,k): return np.convolve(n,np.ones(k)/k,'same')
# Flügelschlag: weiche Rausch-Schübe
t=np.arange(int(1.3*SR))/SR; n=lp(rs.randn(len(t)),14)-lp(rs.randn(len(t)),200); e=np.maximum(0,np.sin(2*np.pi*10*t))**2.2*np.exp(-t*1.1)
save('flap',n*e)
# Zischen / Knistern des Funkmasts
t=np.arange(int(1.5*SR))/SR; n=rs.randn(len(t)); hiss=(n-lp(n,9))*np.minimum(1,t*1.2)*0.25; cr=np.zeros(len(t))
for p in rs.randint(0,len(t)-900,60): cr[p:p+900]+=rs.randn(900)*np.exp(-np.arange(900)/110)*rs.rand()
save('sizzle',(hiss+cr)*np.minimum(1,(1.5-t)*8))
# Folge 3: Martinshorn (zwei Töne), Metall-Schlag (Brückenteil), Rückfahrpiepen (Müllauto)
t=np.arange(int(1.7*SR))/SR; f=np.where((t%0.85)<0.42,440,587); ph=2*np.pi*np.cumsum(f)/SR; x=sum(np.sin(k*ph)/k for k in (1,2,3,4,5))
save('siren',x*np.minimum(1,t*25)*np.minimum(1,(1.7-t)*5))
t=np.arange(int(0.7*SR))/SR; x=sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*d) for f,a,d in [(92,1.2,16),(311,.7,9),(523,.5,11),(847,.45,13),(1370,.3,17),(2210,.18,24)])
x+=rs.randn(len(t))*np.exp(-t*90)*0.5; save('klonk',x*np.minimum(1,t*900))
t=np.arange(int(0.9*SR))/SR; x=np.sin(2*np.pi*1150*t)*((t%0.45)<0.22); x=np.convolve(x,np.ones(120)/120,'same'); save('piep',np.sin(2*np.pi*1150*t)*np.convolve(((t%0.45)<0.22).astype(float),np.ones(300)/300,'same'))
# Folge 4: Schlürfen (Kaffee), Rutschen-Pfeife, Schellen (Weihnachtsmarkt)
t=np.arange(int(0.8*SR))/SR; n=rs.randn(len(t)); a=n-lp(n,7); b=lp(n,6)-lp(n,40); e=np.minimum(1,t*7)*np.minimum(1,(0.8-t)*9); br=0.55+0.45*np.sin(2*np.pi*(23+16*t)*t)
save('schluerf',(0.35*a+b)*e*br*(0.5+0.8*t))
t=np.arange(int(0.75*SR))/SR; f=1500*np.exp(-t*1.7)+28*np.sin(2*np.pi*7*t); ph=2*np.pi*np.cumsum(f)/SR; save('rutsch',(np.sin(ph)+0.15*np.sin(2*ph))*np.minimum(1,t*30)*np.minimum(1,(0.75-t)*6))
x=np.zeros(int(1.9*SR))
for k in range(8):
    i0=int(k*0.2*SR); tt=np.arange(len(x)-i0)/SR
    for f in (4180,5230,6340,7410): x[i0:]+=(1 if k%2==0 else .55)*np.sin(2*np.pi*f*(1+.004*rs.randn())*tt)*np.exp(-tt*16)
save('schellen',x*np.minimum(1,(1.9-np.arange(len(x))/SR)*4))
