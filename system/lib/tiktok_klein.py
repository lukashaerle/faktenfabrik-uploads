#!/usr/bin/env python3
"""TikTok-Fassung für den Chrome-Upload (höchstens 3,7 MB) aus dem fertigen Hauptvideo.

  python3 system/lib/tiktok_klein.py <video.mp4> [<ziel_TT.mp4>]

Rechnet die Bitrate aus der Länge aus (der feste Befehl in der Sammel-Freigabe reicht nur bis rund 45 Sekunden) und
kodiert in zwei Durchgängen mit x265, 30 Bilder/s; die ersten 4 Sekunden bekommen die 1,5-fache Datenmenge (dort entscheidet sich, wer bleibt). Ist wenig Platz pro Sekunde, wird in 720x1280 statt 1080x1920 kodiert
(sieht bei dieser Größe sauberer aus). Ergebnis: <video>_TT.mp4 daneben. Rückgabewert 1, wenn die Datei zu groß bleibt.
"""
import os, subprocess, sys, tempfile

MAX = 3_700_000


def dauer(p):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]))


def main():
    src = os.path.abspath(sys.argv[1]); ziel = os.path.abspath(sys.argv[2]) if len(sys.argv) > 2 else os.path.splitext(src)[0] + '_TT.mp4'
    d = dauer(src); ton = 64 if d > 45 else 96
    gesamt = MAX * 8 / d / 1000; bild = int((gesamt - ton) * 0.955)
    b, h = (1080, 1920) if bild >= 480 else (720, 1280)
    for versuch in range(3):
        with tempfile.TemporaryDirectory() as tmp:
            log = os.path.join(tmp, 'x265.log')
            vf = f'fps=30,scale={b}:{h}:flags=lanczos,format=yuv420p'
            gem = ['-c:v', 'libx265', '-preset', 'medium', '-b:v', f'{bild}k', '-tag:v', 'hvc1']
            par = f'log-level=error:stats={log}:vbv-maxrate={bild * 4}:vbv-bufsize={bild * 8}:zones=0,{min(119, int(d * 30) - 1)},b=1.5'
            subprocess.check_call(['ffmpeg', '-y', '-v', 'error', '-i', src, '-vf', vf, *gem, '-x265-params', 'pass=1:' + par, '-an', '-f', 'null', os.devnull])
            subprocess.check_call(['ffmpeg', '-y', '-v', 'error', '-i', src, '-vf', vf, *gem, '-x265-params', 'pass=2:' + par,
                                   '-c:a', 'aac', '-b:a', f'{ton}k', '-ar', '44100', '-movflags', '+faststart', ziel])
        g = os.path.getsize(ziel)
        print(f'{os.path.basename(ziel)}: {g / 1e6:.2f} MB · {d:.1f} s · {b}x{h} · Bild {bild} kbit/s · Ton {ton} kbit/s')
        if g <= MAX: return
        bild = int(bild * MAX / g * 0.97)
    sys.exit('Datei bleibt zu groß')


if __name__ == '__main__':
    main()
