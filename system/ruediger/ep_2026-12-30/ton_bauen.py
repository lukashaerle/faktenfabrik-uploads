#!/usr/bin/env python3
# Baut ton.json aus words.json (Zeiten auf den Wörtern)
import json,re
W=[w for w in json.load(open('words.json'))['words'] if '[' not in w['text'] and ']' not in w['text']]
n=lambda s:re.sub(r'[^\wäöüß]','',s.lower())
def t(w,ab=0,k=0):
    for q in W:
        if q['start']>=ab and n(q['text']).startswith(n(w)):
            if k==0:return q['start']
            k-=1
    raise SystemExit('fehlt '+w)
def x(w,ab=0):
    for q in W:
        if q['start']>=ab and n(q['text'])==n(w):return q['start']
    raise SystemExit('fehlt '+w)
S=1.08; end=round((W[-1]['end']/S+2)*30)/30; X=[]
def f(name,p,g,wozu,rate=1,d=None):
    e=dict(name=name,t=round(max(0,p/S),3),g=g,rate=rate,wozu=wozu)
    if d:e['d']=d
    X.append(e)
mi=t('Mittwoch');ac=t('achtzehn');uh=t('Uhr');de=x('Dein');zw=t('zwei');ei=x('Eine');fr=t('frei');wa=x('War');da=x('Da',wa);r1=t('Rüdiger',da);sr=t('Scheiß');fa=t('Rüdiger',sr,1);br=x('Er',fa);a1=x('Also',br);ep=t('E-Platz');mk=t('Merkt')
pi=x('Aber',mk);kf=t('Kabel');st=x('Also',kf);au=t('Auspuff');la=x('Aber',au);wi=t('wirklich');le=x('Also',la);ma=x('Aber',le);mg=t('magnetisch');kl=x('Also',ma);ek=t('Einkaufswagen');dr=t('dran');we=x('Aber',ek);wt_=t('weiter');he=x('Also',we);ab_=x('ab',he)
sm=x('Aber',he);ir=t('irgendwohin');sd=x('Also',sm);gz=t('ganze');ra=x('Also',sd+.1);rc=t('Raclette',ra);vi=x('Aber',ra);zv=t('viel',vi);ro=x('Also',vi);kw=t('Käsewelle')
ex=x('Das',ro);vo=x('von',ex);d2=x('Und',vo);su=t('Surft');nh=t('dem',su);u2=x('Und',su);sc=t('Schwebt');zt=x('Aber',sc);km=t('kommt',zt);q=x('Also',km)
A,B,C,D=[x(k,q) for k in 'ABCD']
cl=t('Chaos');lk=t('Jeder',cl);like=t('Like',lk);ko=t('Kommentar',lk);ab=t('Abo',lk);mc=t('macht',lk);cr=t('crazier')
f('reveal',0,.32,'Prüfungsfrage'); f('zap',.12,.3,'Blitze'); f('beben',.1,.3,'hebt ab',1.4,1.2); f('klonk',.6,.2,'Wagen',1.6); f('whoosh1',mi,.24,'Schnitt'); f('zap',mi+.15,.22,'Blitze',1.15); f('klonk',ac+.05,.18,'Wagen klappern',1.8); f('zap',uh+.05,.2,'Blitze',.9)
f('whoosh2',de,.28,'zum Parkplatz'); f('pop1',de+.08,.22,'Schild DU'); f('beeps',zw,.2,'Akku leer',.8,.7); f('ding',fr,.26,'frei'); f('quietsch',wa+.1,.36,'Reifen',1.0,.9); f('hupe2',da+.1,.18,'Hupe',1.1,.4); f('pop2',r1+.12,.24,'Moin'); f('clownhorn',sr,.33,'Scheiß Rüdiger')
f('whoosh3',fa,.24,'Wisch'); f('beben',fa+.2,.34,'Diesel brummt',1.0,1.0)
for i in range(4): f('schritt',br+i*.33,.28,'Schritte')
f('pop3',br+.75,.24,'Bin gleich weg'); f('whoosh1',a1,.24,'Wisch'); f('ding',ep,.18,'nur für E-Autos',.8); f('pop1',mk,.28,'Merkt doch keiner')
f('whoosh2',pi,.22,'Wisch')
for i in range(3): f('piep',pi+.4+i*.3,.24,'Säule piept',1.3)
for i in range(2): f('piep',kf+.1+i*.42,.26,'Säule piept',1.6)
f('whoosh3',st,.24,'Wisch'); f('rutsch',st+.2,.16,'Kabel schleift',1.2,.7); f('pop2',au+.15,.46,'Plopp',.7); f('zap',la+.05,.36,'Strom'); f('sizzle',la+.3,.24,'knistert',1,.9); f('beeps',wi,.22,'lädt'); f('whoosh1',le,.24,'Wisch'); f('reveal',le+.05,.28,'leuchtet',1.2); f('schellen',le+.2,.16,'Lichter',1,.9); f('pop3',le+.8,.22,'Oh')
f('beben',ma+.1,.24,'Magnet summt',1.6,1.2)
for i in range(6): f('klonk',mg+i*.14,.13,'Wagen klappern',1.7+.12*(i%3))
f('whoosh2',kl,.3,'Wagen fliegen')
for i in range(3): f('whoosh'+str(1+i%3),kl+.3+i*.24,.18,'Wagen fliegt',1.2)
for i in range(4): f('klonk',ek+.02+i*.2,.34-.04*(i%2),'Wagen klebt',1.1+.15*(i%3))
f('klonk',dr+.1,.24,'Wagen klebt',.9); f('beeps',we+.1,.24,'100 Prozent',1.3); f('piep',we+.45,.22,'Überladung',1.9); f('beben',wt_,.32,'Kombi bebt',1.3,.8)
f('whoosh3',he,.3,'Wisch'); f('stinger',he+.1,.2,'hebt ab'); f('zap',he+.35,.28,'Blitze'); f('wind',ab_,.24,'fliegt',1.2,.9); f('gasp',ab_+.15,.2,'Raunen')
f('whoosh1',sm,.24,'Wisch'); f('zap',sm+.3,.24,'Blitze',.85); f('sizzle',ir,.22,'knistert',1.2,.9); f('boom',sd,.42,'Stadt geht an'); 
for i in range(9): f('click',sd+.25+i*.13,.3,'Lichter an',1+.06*i)
f('reveal',gz,.22,'Stadt leuchtet',.9); f('whoosh2',ra,.26,'Wisch'); f('sizzle',ra+.25,.3,'Raclette',1,1.0); f('sizzle',rc,.36,'brutzelt',.85,.9)
for i in range(6): f('pop'+str(1+i%3),vi+.15+i*.24,.18+.02*i,'Käse blubbert',.6+.05*i)
f('patsch',zv+.35,.26,'Käse läuft über',.7); f('whoosh3',ro,.28,'Wisch'); f('rumms',ro+.05,.42,'Welle',.8); f('beben',ro+.2,.4,'Welle rollt',.8,1.8); f('patsch',kw+.1,.36,'schwappt',.6); f('gasp',kw+.4,.22,'Rufe',1.2)
f('whoosh1',ex,.28,'Wisch'); f('stinger',ex+.03,.26,'Käse-Kraftwerk'); f('boom',ex+.3,.26,'Feuerwerk',1.4,.8); f('airhorn',vo,.2,'Kraftwerk',1,.6); f('zap',vo+.4,.2,'Blitze')
f('whoosh2',d2,.24,'Wisch'); f('beben',d2+.1,.22,'Welle',.8,1.4); f('schluerf',su+.05,.24,'Käse',.8); f('gasp',su+.2,.22,'Juhu',1.35); f('patsch',nh,.24,'Käse spritzt',.8); f('ding',t('Hause'),.24,'zu Hause')
f('scratch',u2-.05,.5,'Musik bricht ab'); f('pop3',u2+.4,.24,'Merkt … doch keiner?'); f('wind',sc,.22,'schwebt',.9,1.0); f('zap',sc+.45,.13,'Blitz',1.2); f('whoosh1',zt,.2,'Wisch'); f('beben',zt+.2,.18,'Drohne surrt',2.6,1.4); f('gavel',km+.1,.42,'Strafzettel')
f('whoosh2',q,.3,'Wisch'); f('reveal',q+.3,.28,'Prüfungsfrage'); f('boom',q+1.1,.16,'Feuerwerk',1.6,.7); f('pop1',A,.4,'A'); f('click',A+.4,.25,'kratzt sich'); f('pop2',B,.4,'B'); f('zap',B+.35,.28,'Kugel Strom',1.2); f('sizzle',B+.9,.2,'knistert',1.3,.8); f('pop3',C,.4,'C'); f('beben',C+.4,.14,'Drohne',2.6,1.2); f('pop1',D,.4,'D'); f('whoosh3',D+.1,.18,'Erna fliegt ein'); f('klonk',D+.6,.22,'Erna landet',1.5); f('clownhorn',D+.75,.16,'Erna',1.2)
f('stinger',cl,.24,'Level 3'); f('boom',cl+.6,.18,'Feuerwerk',1.5,.8); f('whoosh1',lk,.2,'Schnitt'); f('pop2',like,.3,'Like'); f('pop3',ko,.28,'Kommentar'); f('pop1',ab,.28,'Abo'); f('beben',mc+.1,.28,'lädt auf',1.6,1.2); f('zap',cr-.05,.32,'Blitz'); f('boom',cr+.15,.34,'Start',1.2,1.0); f('gasp',cr+.4,.22,'Jubel',1.3); f('whoosh2',cr+.85,.28,'schießt hoch'); f('boom',cr+1.3,.24,'Feuerwerk',1.6,.8); f('schellen',cr+1.5,.16,'Funken',1,.9); f('boom',cr+2.1,.2,'Feuerwerk',1.8,.8)
m=lambda d,a,v,b,p,fi,fo:dict(datei=d,ab=a,von=round(v/S,3),bis=round(b/S,3),pegel=p,fi=fi,fo=fo)
M=[m('Sneaky_Snitch.mp3',1,0,he,.055,.02,.1),m('Volatile_Reaction.mp3',9,he-.05,u2-.05,.068,.05,.03),m('Sneaky_Snitch.mp3',20,u2+.2,q,.045,.2,.15),m('Fluffing_a_Duck.mp3',1,q,end*S,.052,.05,1.5)]
json.dump(dict(dauer=round(end,3),speed=S,musik=M,sfx=X),open('ton.json','w'),ensure_ascii=False,indent=1); print(end,len(X))
