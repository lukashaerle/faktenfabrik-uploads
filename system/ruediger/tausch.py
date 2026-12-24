# -*- coding: utf-8 -*-
"""Einzelne Einstellungen in einer fertigen Rüdiger-Folge verlustfrei austauschen: tausch.py <haupt.mp4> <segs-ordner> <ziel.mp4> <nr,nr,…> <startzeiten>
<startzeiten> = Textdatei mit den Schnittzeiten im fertigen Video in Sekunden, mit Komma getrennt, beginnend mit 0 (Ausgabe von schnitte.mjs oder Schlüsselbilder aus ffprobe -skip_frame nokey).
Klappt, weil jede Einstellung als eigene Datei gerendert und nur aneinandergehängt wurde (Schlüsselbild an jedem Schnitt)."""
import subprocess, sys, os, json, shutil
haupt, segs, ziel, nrs = sys.argv[1:5]; nrs=[int(n) for n in nrs.split(',')]; shots=[float(x) for x in open(sys.argv[5]).read().split(',')]
fps=30; starts=[0]+[round(s*fps) for s in shots[1:]]; arb='/tmp/pk/tausch'; shutil.rmtree(arb,ignore_errors=True); os.makedirs(arb)
run=lambda *a: subprocess.run(a,check=True)
zeiten=','.join(f'{(s-.5)/fps:.6f}' for s in starts[1:])
run('ffmpeg','-y','-v','error','-i',haupt,'-map','0:v','-c','copy','-an','-f','segment','-segment_times',zeiten,'-reset_timestamps','1',f'{arb}/t%02d.mp4')
n=lambda p: int(subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-count_packets','-show_entries','stream=nb_read_packets','-of','csv=p=0',p],capture_output=True,text=True).stdout.strip().strip(','))
teile=sorted(os.listdir(arb)); print(len(teile),'Teile,',len(starts),'Einstellungen'); assert len(teile)==len(starts)
for i in nrs:
    neu=f'{segs}/s{i:02d}.mp4'; alt=f'{arb}/t{i:02d}.mp4'; assert n(neu)==n(alt),(i,n(neu),n(alt)); shutil.copy(neu,alt); print('Einstellung',i,'getauscht,',n(alt),'Bilder')
open(f'{arb}/liste.txt','w').write(''.join(f"file '{arb}/{t}'\n" for t in teile))
run('ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',f'{arb}/liste.txt','-i',haupt,'-map','0:v','-map','1:a','-c','copy','-movflags','+faststart',ziel)
print('Bilder vorher/nachher',n(haupt),n(ziel))
