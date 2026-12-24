# -*- coding: utf-8 -*-
"""Chaos-Level von Rüdiger ehrlich ausrechnen: python3 system/t14/chaos.py [bisheriges Level, sonst aus themen_log.json]
Nimmt aus zahlen.json je Rüdiger-Folge und Plattform den letzten abgelesenen Wert. Punkte = Likes + 3 × Kommentare.
Neue Abos (je 10 Punkte) zählen nicht mit, solange sie nicht sicher messbar sind. Die Summe ist also eher zu klein, nie geschönt."""
import json, os, sys
H=os.path.dirname(os.path.abspath(__file__)); SCHWELLE={2:150,3:500,4:1500,5:4000,6:10000,7:25000,8:60000,9:150000,10:400000}
Z=json.load(open(os.path.join(H,'zahlen.json'),encoding='utf-8')); V={}; stand={}
for z in sorted(Z,key=lambda z:z['stand']):
    stand[z['plattform']]=z['stand']
    for v in z['videos']:
        if 'üdiger' in v.get('titel','') and v.get('datum','')>='2026-12-16': V[(z['plattform'],v['id'])]=v
if len(sys.argv)>1: alt=int(sys.argv[1])
else:
    L=json.load(open(os.path.join(H,'..','themen_log.json'),encoding='utf-8')); L=L if isinstance(L,list) else L.get('eintraege',[])
    alt=max([int(e.get('chaos_level') or 0) for e in L if e.get('serie')=='ruediger'] or [1])
likes=sum(v.get('likes') or 0 for v in V.values()); komm=sum(v.get('kommentare') or 0 for v in V.values()); punkte=likes+3*komm
for p in ('instagram','youtube','tiktok'):
    q=[v for (a,_),v in V.items() if a==p]; print(f"{p}: "+(f"{len(q)} Folgen, {sum(v.get('likes') or 0 for v in q)} Likes, {sum(v.get('kommentare') or 0 for v in q)} Kommentare (Stand {stand[p]})" if p in stand else 'noch nicht abgelesen'))
neu=alt+1 if punkte>=SCHWELLE.get(alt+1,10**9) else alt
print(json.dumps({'chaos_level':neu,'chaos_punkte':punkte,'chaos_zahlen':{'likes':likes,'kommentare':komm,'neue_abos':None,'stand':max(stand.values())}},ensure_ascii=False))
print(f"Level {alt} -> {neu}"+(' (Aufstieg)' if neu>alt else f", bis Level {alt+1} fehlen {SCHWELLE[alt+1]-punkte} Punkte"))
