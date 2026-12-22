#!/bin/sh
# Kontaktbogen aus den Standbildern von schnitte.mjs, im Ordner system/ruediger aufrufen:
#   sh kontakt.sh ep_<datum> 0.1,0.5,0.9 /tmp/bogen.jpg 0 1 2 3      (höchstens vier Einstellungen pro Bogen, sonst wird es zu klein)
ep=$1; ks=$2; z=$3; shift 3; a=""; c=0
for i in "$@"; do for k in $(echo "$ks" | tr ',' ' '); do a="$a -i $ep/stills/s$(printf %02d "$i")_$k.jpg"; c=$((c+1)); done; done
f=""; h=""; for j in $(seq 0 $((c-1))); do f="$f[$j]scale=${B:-210}:-1[v$j];"; h="$h[v$j]"; done
ffmpeg -v error -y $a -filter_complex "$f${h}hstack=$c" -q:v 3 "$z"
