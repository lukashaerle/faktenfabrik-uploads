# Themen-Schlagworte je Video (Regeln über den Hook-Text, danach von Hand geprüft)
import json, re
D=json.load(open('df.json'))
RULES=[
 ('auto',r'Führerschein|Motor|Brücke|Guckloch|Tempo 50|rutschst|Winterreifen|Tannenbaum|Tankrabatt|Autodach'),
 ('strafe',r'Bußgeld|kostet dich|Kann dich|illegal|verboten|Strafe'),
 ('geld',r'€|Euro|Cent|Prozent|%|Rabatt|Preis|Lohn|Gehalt|Steuer|Gutschein|Umtausch|Porto|Marke reicht|Paket|Widerruf|Deutschlandticket|PayPal|Prime|Großpackung|Black Friday|Handwerker|möblierte|Heizlüfter|Bargeld|Kleingeld'),
 ('frist_aenderung',r'ab Januar|Ab Januar|2027|bis Montag|bis Silvester|endet in|Ab 1\. Januar|nur noch|jetzt nach'),
 ('test',r'^Wetten|Mach den T|Merk dir|wie weit rutschst|Welches Plätzchen|rechnest|verschätzt|Schau in Feld'),
 ('winter_xmas',r'Schnee|Glühwein|Weihnacht|Plätzchen|Lichterkette|Kugeln|Zuckerstangen|Wichtel|Böller|Silvester|Glätte|friert|frieren|Frierst|Mütze|Gehweg|Stern |Sterne|21\. Dezember|Tannenbaum|Polarwirbel|Heizung|Heizlüfter|Kippfenster|Guckloch|Winterreifen|Supermond'),
 ('koerper_psyche',r'gähnst|Schrumpelfinger|Zwiebel|peinlich|Gänsehaut|frieren|Frierst|krank|Kaugummi|Mütze|Gedächtnis|Auge|siehst|merkst|Psychologie|nüchtern|Gehirn'),
 ('natur_weltall',r'Honig|Tier|Banane|Planeten|Venus|Wombat|Grönlandhai|Supernova|Polarwirbel|Schneeflocke|Goldfi|Sterne fallen|Supermond|Bärtierchen'),
 ('trend',r'GTA|Huss'),
 ('haushalt_technik',r'Heizung|Heizlüfter|Kippfenster|Akku|laden|Schokolade|Kaffee|Lichterkette|Handy'),
]
for d in D:
    h=d['hook']+' '+(d.get('thema') or '')
    d['tags']=[t for t,rx in RULES if re.search(rx,h)]
json.dump(D,open('df.json','w'),ensure_ascii=False,indent=0)
for d in D: print(d['datum'][5:],d['slot3'],'|',','.join(d['tags']) or '—','|',d['hook'][:64])
