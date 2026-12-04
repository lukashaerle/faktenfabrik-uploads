# -*- coding: utf-8 -*-
"""Prüft die 21 Skripte mit den Regeln von lib/hookcheck.py und schreibt videos.json, plan.json, messwerte.csv, brief.md.

    python3 bauen.py                 prüfen + schreiben (Tage als Tag 1..7)
    python3 bauen.py 2026-12-05      zusätzlich mit Kalenderdaten ab diesem Starttag
"""
import contextlib
import datetime
import io
import json
import os
import sys
import tempfile

HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HIER, '..', '..', 'lib'))
sys.path.insert(0, HIER)
import hookcheck as HC  # noqa: E402
import daten as D       # noqa: E402

WPS = 2.6          # gemessen an den Stil-A-Aufnahmen Goldfisch (2,62) und Gutschein (2,58)
FORMAT = {'A': 'Mitmach-Challenge', 'B': 'Beweis', 'C': 'Alltagsentscheidung'}
BITTE = {'A': 'kommentar', 'B': 'teilen', 'C': 'speichern'}
VORLAGE = {'A': 'beispiele/episode_a_stroop.py', 'B': 'beispiele/episode_a_goldfisch.py', 'C': 'beispiele/episode_a_gutschein.py'}
WT = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']


def pruefe(v):
    lines = [t for t, _ in v['z']]
    with tempfile.NamedTemporaryFile('w', suffix='.txt', delete=False, encoding='utf-8') as fh:
        fh.write('\n'.join(lines) + '\n'); p = fh.name
    with contextlib.redirect_stdout(io.StringIO()):
        probs, warns, _ = HC.check_script(p)
    os.unlink(p)
    sc, _ = HC.hook_score(lines[0])
    nw = sum(len(HC.words(l)) for l in lines); ch = sum(len(l) for l in lines)
    arten = {a for l in lines for a, keys in HC.BITTE.items() if any(k in HC.clean(l).lower() for k in keys)}
    pause = v['pause'][1] if v['pause'] else 0.0
    if arten != {BITTE[v['f']]}:
        probs.append(f'Bitte {sorted(arten)} passt nicht zum Format ({BITTE[v["f"]]})')
    if v['f'] == 'A' and not v['pause']:
        probs.append('Format A ohne Testfenster')
    if v['pause'] and not (1.5 <= pause <= 4.5):
        probs.append('Testfenster außerhalb 1,5–4,5 s')
    import re as _re
    silben = len(_re.findall(r'[aeiouäöüyAEIOUÄÖÜY]+', HC.clean(lines[0])))
    hook_s = silben / 4.4   # Jesco: 4,0–4,8 Silben/s in den drei Stil-A-Hooks
    if silben > 16:
        warns.append(f'Hook {silben} Silben – Ziel höchstens 16 (sonst über 3,8 s)')
    return dict(hook=sc, woerter=nw, zeichen=ch, zeilen=len(lines), dauer=round(nw / WPS + pause + 0.3, 1), hook_s=round(hook_s, 1),
                probs=probs, warns=warns)


def main():
    start = datetime.date.fromisoformat(sys.argv[1]) if len(sys.argv) > 1 else None
    rot = D.rotation(); byid = {v['id']: v for v in D.V}
    # Verschiebungen (z. B. Start am 04.12. erst ab 17:30): {video_id: (tag, slot)} – Prüfungen laufen auf der Original-Rotation
    rot_plan = [dict(r, **dict(zip(('tag', 'slot'), D.VERSCHIEBUNG[r['id']]))) if r['id'] in getattr(D, 'VERSCHIEBUNG', {}) else r for r in rot]
    assert len(D.V) == 21 and len(byid) == 21 and {r['id'] for r in rot} == set(byid), 'IDs/Rotation unvollständig'
    # Rotation prüfen
    for f in 'ABC':
        assert sorted(r['thema'] for r in rot if r['format'] == f) == [f'T{i}' for i in range(1, 8)]
        print('Format', f, 'Slots:', {s: sum(1 for r in rot if r['format'] == f and r['slot'] == s) for s in D.SLOTS})
    for d in range(1, 8):
        t = [r for r in rot if r['tag'] == d]
        assert len({r['thema'] for r in t}) == 3 and {r['format'] for r in t} == set('ABC')
    for t in D.THEMEN:
        tage = sorted((r['tag'], r['format']) for r in rot if r['thema'] == t)
        assert min(b[0] - a[0] for a, b in zip(tage, tage[1:])) >= 2, t
    print('Rotation OK: je Tag A/B/C mit drei verschiedenen Themen; gleiche Themen mindestens 2 Tage auseinander')
    res = {}; fehler = 0
    print(f'\n{"Video":10} {"Hook":>4} {"Wört":>4} {"Zeich":>5} {"Zl":>2} {"~s":>5} {"Hook~s":>6}  Hinweise')
    for v in D.V:
        r = res[v['id']] = pruefe(v)
        fehler += len(r['probs'])
        print(f'{v["id"]:10} {r["hook"]:4d} {r["woerter"]:4d} {r["zeichen"]:5d} {r["zeilen"]:2d} {r["dauer"]:5.1f} {r["hook_s"]:6.1f}  '
              + ' | '.join(['PROBLEM: ' + p for p in r['probs']] + r['warns']))
    for f in 'ABC':
        rs = [res[v['id']] for v in D.V if v['f'] == f]
        print(f'Format {f}: Ø {sum(r["woerter"] for r in rs) / 7:.0f} Wörter, Ø {sum(r["dauer"] for r in rs) / 7:.1f} s '
              f'({min(r["dauer"] for r in rs):.1f}–{max(r["dauer"] for r in rs):.1f}), Ø Hook {sum(r["hook"] for r in rs) / 7:.0f}')
    print('Zeichen gesamt (≈ ElevenLabs-Credits):', sum(r['zeichen'] for r in res.values()))
    hooks = [v['z'][0][0] for v in D.V]
    assert len(set(hooks)) == 21 and len({v['z'][-1][0] for v in D.V}) >= 18, 'Hooks/Loop-Zeilen nicht verschieden genug'
    if fehler:
        print('\nNICHT OK:', fehler, 'Probleme'); sys.exit(1)

    # ---- videos.json (Datenmodell)
    out = []
    for r in sorted(rot_plan, key=lambda r: (r['tag'], r['slot'])):
        v = byid[r['id']]; t = D.THEMEN[v['t']]; m = res[v['id']]
        tag = start + datetime.timedelta(days=r['tag'] - 1) if start else None
        out.append({
            'experiment_id': 'E1', 'video_id': v['id'], 'topic_block_id': v['t'], 'format': v['f'], 'format_name': FORMAT[v['f']],
            'platforms': ['tiktok', 'instagram', 'youtube'],
            'scheduled_at_local': f'{tag.isoformat()}T{r["slot"]}:00+01:00' if tag else f'Tag {r["tag"]} {r["slot"]}',
            'claim': t['fakt'], 'scope': t['grenze'], 'valid_from': t['gilt'],
            'sources': [dict(D.QUELLEN[s], id=s, checked_at=D.GEPRUEFT) for s in t['quellen']],
            'hook': {'spoken': v['z'][0][0], 'on_screen': v['hooktext'], 'score': m['hook']},
            'title': v['titel'], 'caption_core': v['caption'], 'hashtags': '#faktenfabrik ' + t['hashtag'],
            'script_de': [z[0] for z in v['z']], 'word_count': m['woerter'], 'char_count': m['zeichen'], 'est_duration_s': m['dauer'],
            'test_window': {'after_line': v['pause'][0], 'seconds': v['pause'][1]} if v['pause'] else None,
            'visual_beats': [{'line': i + 1, 'anchor': z[0].split()[0], 'action': z[1]} for i, z in enumerate(v['z'])],
            'cta': BITTE[v['f']], 'template': VORLAGE[v['f']],
            'disclosure': {'tiktok': 'KI-generiert-Schalter an', 'youtube': 'veränderte oder synthetische Inhalte: ja', 'instagram': 'KI-Label an',
                           'caption_line': 'Dieses Video wurde mit KI-Unterstützung erstellt (KI-Stimme, Grafiken per Code).'},
            'rights': {'music_track': 'Chill Wave', 'music_creator': 'Kevin MacLeod (incompetech.com)', 'music_license': 'CC BY 4.0',
                       'music_attribution': 'Musik: Chill Wave – Kevin MacLeod (incompetech.com), CC BY 4.0', 'mix_version': 'stil_a_v1 (studio.audio)',
                       'platform_scope': 'TikTok, Instagram, YouTube (eigene Masterdatei)', 'sfx': 'selbst erzeugt (pipeline.sfx_sounds)',
                       'third_party_assets': 'keine'},
            'approval': {'script': 'offen', 'video': 'offen'}, 'qa_flags': [],
        })
    json.dump({'experiment_id': 'E1', 'start': start.isoformat() if start else None, 'videos': out},
              open(os.path.join(HIER, 'videos.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    json.dump({'experiment_id': 'E1', 'start': start.isoformat() if start else None, 'slots': D.SLOTS,
               'verschiebung': getattr(D, 'VERSCHIEBUNG', {}), 'rotation': [dict(r, datum=(start + datetime.timedelta(days=r['tag'] - 1)).isoformat() if start else None) for r in sorted(rot_plan, key=lambda r: (r['tag'], r['slot']))]},
              open(os.path.join(HIER, 'plan.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    kopf = ('experiment_id,video_id,topic_block_id,format,platform,published_at_local,observed_at_local,age_hours,duration_s,views,reach,'
            'feed_impressions,avg_watch_s,avg_watch_pct,retention_3s_pct,viewed_vs_swiped_pct,completions,likes,comments,shares,saves,'
            'new_follows,source_url,ai_label_present,rights_ok,qa_issue,music_track,music_license,mix_version,data_source')
    p = os.path.join(HIER, 'messwerte.csv')
    if not os.path.exists(p):
        open(p, 'w', encoding='utf-8').write(kopf + '\n')

    # ---- brief.md (für das Dokument)
    md = ['| Tag | Slot | Video | Format | Thema | Titel | Wörter | ca. Länge | Quellen |', '| --- | --- | --- | --- | --- | --- | --- | --- | --- |']
    for r in rot:
        v = byid[r['id']]; t = D.THEMEN[v['t']]; m = res[v['id']]
        tag = (start + datetime.timedelta(days=r['tag'] - 1)) if start else None
        tg = f'{WT[tag.weekday()]} {tag.day:02d}.{tag.month:02d}.' if tag else f'Tag {r["tag"]}'
        q = ', '.join(f'[{s}]({D.QUELLEN[s]["url"]})' for s in t['quellen'])
        md.append(f'| {tg} | {r["slot"]} | {v["id"]} | {v["f"]} | {t["kurz"]} | {v["titel"]} | {m["woerter"]} | {m["dauer"]:.0f} s | {q} |')
    md.append('')
    for tid, t in D.THEMEN.items():
        md.append(f'### {tid} · {t["kurz"]}')
        md.append('')
        md.append(f'**Belegter Fakt:** {t["fakt"]} **Gültigkeit:** {t["gilt"]}. **Einschränkung:** {t["grenze"]} **Anlass zum Teilen:** {t["teilen"]}.')
        md.append('')
        for f in 'ABC':
            v = byid[f'E1-{tid}-{f}']; m = res[v['id']]; r = [x for x in rot if x['id'] == v['id']][0]
            tag = (start + datetime.timedelta(days=r['tag'] - 1)) if start else None
            tg = f'{WT[tag.weekday()]} {tag.day:02d}.{tag.month:02d}.' if tag else f'Tag {r["tag"]}'
            md.append(f'**{v["id"]} · {FORMAT[f]} · {tg} {r["slot"]}**')
            md.append('')
            pz = f' · Testfenster {v["pause"][1]:.1f} s nach Zeile {v["pause"][0]}' if v['pause'] else ''
            md.append(f'Titel: {v["titel"]} · Erstes Bild: „{v["hooktext"]}“ · {m["woerter"]} Wörter, ca. {m["dauer"]:.0f} s · Hook-Wert {m["hook"]}/100 · Bitte: {BITTE[f]}{pz}')
            md.append('')
            md.append('| Nr. | Gesprochen | Bild und Aktion |')
            md.append('| --- | --- | --- |')
            for i, (txt, bild) in enumerate(v['z'], 1):
                md.append(f'| {i} | {txt} | {bild} |')
            md.append('')
            md.append(f'Caption: {v["z"][0][0]} {v["caption"]} #faktenfabrik {t["hashtag"]}')
            md.append('')
    open(os.path.join(HIER, 'brief.md'), 'w', encoding='utf-8').write('\n'.join(md))
    print('\ngeschrieben: videos.json, plan.json, messwerte.csv, brief.md')


if __name__ == '__main__':
    main()
