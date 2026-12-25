#!/bin/sh
# Ganzes Video rechnen: immer drei Einstellungen je Browser, dann frisch starten (sonst läuft der Speicher voll).
# Fertige Stücke werden übersprungen, Abgebrochenes bis zu dreimal neu versucht. Aufruf aus system/ruediger:
#   nohup sh strahl/lauf.sh ep_2026-12-25_haus 38 > /tmp/lauf.log 2>&1 &
EP=$1; N=$2; [ -n "$EP" ] && [ -n "$N" ] || { echo "Aufruf: lauf.sh <Folgenordner> <Zahl der Einstellungen>"; exit 1; }
mkdir -p "$EP/segs"
for runde in 1 2 3; do i=0
 while [ $i -lt "$N" ]; do g=""; k=0
  while [ $k -lt 3 ] && [ $i -lt "$N" ]; do s=$(printf %02d $i); if [ ! -f "$EP/segs/s$s.mp4" ]; then [ -d "$EP/segs/s$s.lock" ] && rmdir "$EP/segs/s$s.lock"; g="$g${g:+,}$i"; k=$((k+1)); fi; i=$((i+1)); done
  [ -n "$g" ] && EP="$EP" PORT=${PORT:-8911} timeout 1800 node strahl/strahl.mjs segmente "$g" 2>&1 | grep -v PAGE
 done
done
[ "$(ls "$EP"/segs/s??.mp4 | wc -l)" = "$N" ] && echo ALLES FERTIG || echo "UNVOLLSTÄNDIG"
