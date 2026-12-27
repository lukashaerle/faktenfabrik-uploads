#!/usr/bin/env python3
"""Aus der Bildfolge das fertige Video machen.

  python3 system/stil3d/tools/fertig.py <ep_dir> <Kurzname> [--ton mix.wav]

1. Prüft die Bildfolge: alle Bilder da, keine schwarzen Einzelbilder (ein ungültiger Bildpunkt macht über das Leuchten
   ein ganzes Bild schwarz) – solche Bilder werden automatisch neu gerendert.
2. Ton: Stimme (voice.mp3) + „Chill Wave“ leise darunter + Töne aus sfx.json -> mix.wav (ca. −15 LUFS), wie in Stil A.
   Mit --ton <datei> wird eine fertige Tonspur benutzt.
3. Schreibt FAKTENFABRIK_<Kurzname>.mp4 (TikTok/YouTube), FAKTENFABRIK_<Kurzname>_IG.mp4 (Instagram),
   thumb.png (Bild 0 = Startbild), vorschau.png (10 Bilder) und music_credit.txt.
"""
import argparse, glob, json, os, re, subprocess, sys, wave
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemeinsam import ffmpeg, SYS, LIB, S3D

TAIL_LEISE = 0.12


def lum_drops(fr, fps):
    out = os.path.join(fr, '..', 'lum.txt')
    subprocess.run(['ffmpeg', '-v', 'error', '-framerate', str(fps), '-i', os.path.join(fr, 'f_%05d.jpg'), '-vf',
                    f'crop=900:700:90:600,scale=180:140,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file={out}', '-f', 'null', '-'], check=True)
    v = [float(x) for x in re.findall(r'YAVG=([0-9.]+)', open(out).read())]
    bad = [i for i in range(1, len(v) - 1) if v[i] < 0.45 * min(v[i - 1], v[i + 1]) and min(v[i - 1], v[i + 1]) > 6]
    return bad


def extra_toene(SR):
    """Selbst erzeugte Zusatz-Töne (seit 27.12.2026): hupe (kurz), hupelang (0,9 s), hupe2 (andere Tonhöhe), tuba, tatue (Martinshorn-artig), klick (Blitz).
    Sie liegen unter der Stimme und dürfen sich mit anderen Tönen überlappen."""
    import numpy as np
    def ton(fs, d, ob=5, ab=1.7, a=0.045, r=0.07, vib=0.0):      # weicher Ein-/Ausschwung, sonst meldet der Rausch-Check die Kanten
        t = np.arange(int(d * SR)) / SR; y = np.zeros_like(t)
        for f in fs:
            ph = 2 * np.pi * f * (t + vib * np.sin(2 * np.pi * 5.5 * t))
            for k in range(1, ob + 1): y += np.sin(k * ph) / k ** ab
        h = np.sin(np.pi / 2 * np.clip(t / a, 0, 1)) ** 2 * np.sin(np.pi / 2 * np.clip((d - t) / r, 0, 1)) ** 2; y = y * h
        return (y / np.max(np.abs(y)) * 0.42).astype(np.float32)
    ta = np.concatenate([ton([435], .3), ton([580], .3), ton([435], .3)])
    tu = np.concatenate([ton([87.3], .24, 9, 1.0, .03, .06), ton([87.3], .2, 9, 1.0, .03, .06), ton([65.4], .24, 9, 1.0, .03, .07, .0006)])
    kl = np.concatenate([ton([1500], .03, 3, a=.012, r=.012), np.zeros(int(.03 * SR), np.float32), ton([900], .05, 3, a=.012, r=.02)])
    return {'hupe': ton([392, 494], .26), 'hupelang': ton([392, 494], .9), 'hupe2': ton([330, 415], .32), 'hupe3': ton([466, 587], .22), 'tuba': tu, 'tatue': ta, 'klick': kl, 'piep': ton([1318], .17, 2, a=.02, r=.04), 'kasse': np.concatenate([ton([1568], .09, 2, a=.015, r=.03), ton([2093], .34, 2, a=.015, r=.25)])}


def mix(ep, dur):
    import numpy as np
    sys.path.insert(0, LIB); import pipeline as PL
    SR = 44100; N = int(dur * SR)
    dec = lambda p: np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-ar', str(SR), '-ac', '1', '-f', 'f32le', '-']), np.float32).copy()
    v = dec(os.path.join(ep, 'voice.mp3')); voice = np.zeros(N, np.float32); voice[:min(N, len(v))] = v[:N]
    tdir = os.path.join(SYS, 'assets', 'musik'); tname = 'chill_wave.mp3'
    m = dec(os.path.join(tdir, tname))
    while len(m) < N: m = np.concatenate([m, m])
    m = m[:N]; m = m / max(1e-6, np.sqrt(np.mean(m ** 2))) * 0.055; fi = int(0.4 * SR); m[:fi] *= np.linspace(0, 1, fi)
    S = PL.sfx_sounds(SR); sfx = np.zeros(N + SR, np.float32)
    BUSY = {'ink': 0.27, 'hit': 0.17, 'thud': 0.20, 'whoosh': 0.19, 'ding': 0.25, 'cut': 0.09, 'swipe': 0.15, 'type': 0.15, 'tick': 0.03, 'pop': 0.085}
    RANK = {'ink': 0, 'hit': 1, 'thud': 2, 'whoosh': 3, 'ding': 4, 'cut': 5, 'swipe': 6, 'type': 6, 'tick': 6, 'pop': 7}
    EXTRA = extra_toene(SR)
    ev = json.load(open(os.path.join(ep, 'sfx.json')))['sounds']; extra = [e for e in ev if e[1] in EXTRA and e[0] < dur - 0.3]
    taken, keep = [], []
    for te, kind, g in sorted(ev, key=lambda e: (RANK.get(e[1], 9), e[0])):
        if kind not in S or te < 0.15 or te > dur - 0.3: continue
        a0, a1 = te - 0.012, te + BUSY[kind]
        if any(a0 < b1 and b0 < a1 for b0, b1 in taken): continue
        taken.append((a0, a1)); keep.append((te, kind, g))
    for te, kind, g in sorted(keep):
        sg = np.array(S[kind], np.float32) * g * (PL.TRANS_GAIN if kind in ('whoosh', 'ink', 'cut') else 1.0)
        r = min(len(sg) // 4, int(0.006 * SR)); ramp = np.sin(np.linspace(0, np.pi / 2, r)) ** 2; sg[:r] *= ramp; sg[len(sg) - r:] *= ramp[::-1]
        i0 = int(te * SR); sfx[i0:i0 + len(sg)] += sg[:len(sfx) - i0]
    # Zusatz-Töne nie lauter als die Stimme: wo gesprochen wird, auf 16 % zurücknehmen (weich, damit nichts pumpt)
    va = np.convolve(np.abs(np.concatenate([voice, np.zeros(SR, np.float32)])), np.ones(6615) / 6615, 'same'); leise = np.convolve(np.where(va > 0.006, 0.16, 1.0), np.ones(6615) / 6615, 'same')
    for te, kind, g in extra:
        i0 = int(te * SR); sg = (EXTRA[kind] * g)[:len(sfx) - i0]; sfx[i0:i0 + len(sg)] += sg * leise[i0:i0 + len(sg)]
    print('Töne:', len(keep) + len(extra), '·', ' '.join(f'{te:.2f}:{k}' for te, k, _ in sorted(keep)))
    PL.noise_check(sfx, SR, [])
    venv = np.convolve(np.abs(voice), np.ones(4410) / 4410, 'same'); duck = np.convolve(np.where(venv > 0.01, 0.45, 1.0), np.ones(8820) / 8820, 'same')
    mx = voice + m * duck * 0.9 + sfx[:N] * 0.6
    fo = int(TAIL_LEISE * SR); mx[-fo:] *= np.linspace(1, 0, fo); mx = mx / np.max(np.abs(mx)) * 0.95
    cwd = os.getcwd(); os.chdir(ep)
    try:
        with wave.open('mix.wav', 'wb') as wv:
            wv.setnchannels(1); wv.setsampwidth(2); wv.setframerate(SR); wv.writeframes((mx * 32767).astype(np.int16).tobytes())
        PL.master('mix.wav')
    finally:
        os.chdir(cwd)
    credit = json.load(open(os.path.join(tdir, 'credits.json'), encoding='utf-8')).get(tname)
    open(os.path.join(ep, 'music_credit.txt'), 'w', encoding='utf-8').write(credit + '\n')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('ep'); ap.add_argument('name'); ap.add_argument('--ton', default=None); ap.add_argument('--fps', type=int, default=None); ap.add_argument('--blender', action='store_true')
    a = ap.parse_args()
    ep = os.path.abspath(a.ep); fr = os.path.join(ep, 'frames')
    info = json.load(open(os.path.join(ep, 'sfx.json'))); fps = a.fps or info['fps']; N = info['frames']; dur = info['dur']
    have = len(glob.glob(os.path.join(fr, 'f_*.jpg')))
    if have < N:
        sys.exit(f'Bildfolge unvollständig: {have}/{N} – erst render.py fertig laufen lassen')
    for runde in range(0 if a.blender else 3):
        bad = lum_drops(fr, fps)
        if not bad: break
        print('Schwarze Einzelbilder, rendere neu:', bad)
        subprocess.check_call([sys.executable, os.path.join(S3D, 'tools', 'render.py'), ep, '--fps', str(fps), '--nur', ','.join(map(str, bad))])
    else:
      if not a.blender:
        sys.exit('Schwarze Einzelbilder bleiben – Ursache im Shader suchen (NaN, Division durch 0)')
    print('Bildfolge geprüft: keine schwarzen Einzelbilder')
    ton = os.path.abspath(a.ton) if a.ton else os.path.join(ep, 'mix.wav')
    if not a.ton:
        mix(ep, dur)
    master = os.path.join(ep, f'FAKTENFABRIK_{a.name}.mp4'); ig = os.path.join(ep, f'FAKTENFABRIK_{a.name}_IG.mp4')
    vf = 'hqdn3d=1.2:1.2:3:3,scale=in_color_matrix=bt601:in_range=full:out_color_matrix=bt709:out_range=tv,format=yuv420p'
    common = ['-framerate', str(fps), '-i', os.path.join(fr, 'f_%05d.jpg'), '-i', ton, '-vf', vf, '-c:v', 'libx264', '-preset', 'medium', '-profile:v', 'high',
              '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
              '-movflags', '+faststart', '-shortest']
    ffmpeg(*common, '-crf', '18', master + '.part.mp4'); os.replace(master + '.part.mp4', master)
    ffmpeg(*common, '-crf', '21', ig + '.part.mp4'); os.replace(ig + '.part.mp4', ig)
    ffmpeg('-i', os.path.join(fr, 'f_00000.jpg'), os.path.join(ep, 'thumb.png'))
    sel = '+'.join(f'eq(n\\,{int(N * k / 10) + 2})' for k in range(10))
    ffmpeg('-framerate', str(fps), '-i', os.path.join(fr, 'f_%05d.jpg'), '-vf', f"select='{sel}',scale=270:-1,tile=5x2:padding=4:color=0x101214", '-frames:v', '1', '-vsync', '0', os.path.join(ep, 'vorschau.png'))
    lufs = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', master, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    li = re.findall(r'I:\s+(-?\d+\.\d) LUFS', lufs); pk = re.findall(r'Peak:\s+(-?\d+\.\d) dBFS', lufs)
    for f in (master, ig):
        print(os.path.basename(f), f'{os.path.getsize(f) / 1e6:.1f} MB')
    print(f'Ton: {li[-1] if li else "?"} LUFS, Spitze {pk[-1] if pk else "?"} dBFS · Länge {dur:.2f} s · {N} Bilder bei {fps} fps')
    print('FERTIG')


if __name__ == '__main__':
    main()
