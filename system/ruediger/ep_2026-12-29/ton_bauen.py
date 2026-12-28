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
S=1.06; end=round((W[-1]['end']/S+2)*30)/30; X=[]
def f(name,p,g,wozu,rate=1,d=None):
    e=dict(name=name,t=round(max(0,p/S),3),g=g,rate=rate,wozu=wozu)
    if d:e['d']=d
    X.append(e)
di=t('Dienstag');uh=t('Uhr');ro=t('Rote');du=t('Du',ro);re_=t('rechts');un=t('Und',du);ei=t('ein',t('sitzt'));mo=t('Moment');da=t('Das',mo);sr=t('Scheiß');pr=t('Rüdiger',sr,1);pa=t('Silvester');lo=t('Also',pa);ma=t('Pferdemaske');mk=t('Merkt')
po=t('Aber',mk);gr=t('grüßt');wi=t('Also',gr);ho=t('Aber',wi);st=t('Reitstall');ga=t('Also',st);hi=t('hinterher');hu=t('Aber',hi);ki=t('Also',hu);ka=t('Karotten');dv=t('Aber',ka);pl=t('platzt');hs=t('Also',pl);na=t('Und',hs);dr=t('dran');hf=t('Aber',dr);bn=t('auf',hf);rn=t('Also',bn)
ex=t('Das',rn);vo=t('von',ex);sc=t('Das',vo);zw=t('Wird',sc);dp=t('Und',zw);d2=t('Doping');u2=t('Und',d2);kr=t('Kriegt');zt=t('Dafür');q=t('Also',zt)
A,B,C,D=[[w['start'] for w in W if w['text']==k+':'][0] for k in 'ABCD']
cl=t('Chaos');lk=t('Jeder',cl);like=t('Like',lk);ko=t('Kommentar',lk);ab=t('Abo',lk);mc=t('macht',lk);cr=t('crazier')
f('reveal',0,.34,'Prüfungsfrage'); f('galopp',.05,.3,'Rennen'); f('whoosh1',di,.24,'Schnitt'); f('galopp',di+.1,.26,'Rennen'); f('gasp',uh,.18,'Jubel',1.3); f('galopp',uh+.1,.24,'Rennen',1,1.0); f('wiehern',ro+.05,.17,'Maske',1.15,.9)
f('whoosh2',du,.28,'zur Ampel'); f('pop1',du+.08,.24,'Schild DU'); f('click',re_,.25,'dreht den Kopf'); f('whoosh3',un-.05,.16,'Schwenk',.8); f('wiehern',ei,.2,'ein Pferd',1.05,1.1); f('kauen',ei+.2,.18,'kaut'); f('scratch',mo-.05,.3,'Moment'); f('click',mo+.2,.25,'blinzelt'); f('click',mo+.4,.2,'blinzelt'); f('pop3',da,.3,'Maske ab'); f('clownhorn',sr,.33,'Scheiß Rüdiger')
f('ding',pr+.1,.18,'Generalprobe'); f('schellen',pr+.3,.1,'Party',1,.7); f('pop2',pa+.25,.4,'Maske auf',.8); f('quietsch',pa+.6,.1,'Gummi',1.6,.3); f('ding',lo,.22,'grün',1.3); f('beben',lo+.1,.26,'Motor',1.5,1.1); f('quietsch',lo+.12,.14,'Reifen',1.3,.4); f('whoosh1',ma,.18,'Schnitt'); f('pop3',mk,.28,'Merkt doch keiner')
f('whoosh2',po,.26,'Wisch')
for i in range(5): f('schritt',po+.15+i*.35,.3,'Hufe',1.5)
f('wiehern',gr+.05,.14,'grüßt',.8,.6); f('ding',gr+.35,.2,'salutiert'); f('whoosh3',wi,.18,'Schnitt'); f('wiehern',wi+.28,.36,'Rüdiger wiehert',1.0); f('wiehern',wi+1.05,.2,'Echo',.92)
f('whoosh1',ho,.26,'Wisch')
for i in range(3): f('pop'+str(i+1),ho+.4+i*.13,.24,'Kopf hoch')
f('gasp',st+.05,.2,'Aufmerken'); f('whoosh2',ga,.3,'Wisch'); f('galopp',ga+.1,.42,'Herde'); f('beben',ga+.2,.22,'Herde',1.1,1.3); f('wiehern',ga+.75,.16,'Herde',1.1); f('galopp',hi,.34,'Herde',1.1); f('pop1',hi+.1,.2,'Äh')
f('beben',hu+.45,.28,'Magen knurrt',1.7,.7); f('kauen',hu+.9,.28,'kaut'); f('hupe2',ki-.15,.18,'Traktor',.6); f('whoosh3',ki,.24,'Wisch'); f('rumms',ki+.35,.3,'Ladung rutscht',1.1); f('beben',ki+.4,.34,'Karotten prasseln',1.9,1.4)
for i in range(7): f('klonk',ki+.7+i*.17,.12,'Karotte auf Blech',1.7+.1*(i%3))
f('quietsch',dv+.1,.24,'Federn ächzen',.6,.7); f('boom',pl,.5,'Reifen platzt',1.5,.8); f('patsch',pl+.03,.3,'Peng',1.2); f('quietsch',pl+.2,.28,'bremst',1,.9); f('clownhorn',pl+.85,.16,'platt',.8)
f('whoosh1',hs,.26,'Wisch'); f('schritt',hs+.2,.3,'Schritte'); f('schritt',hs+.55,.3,'Schritte')
for i in range(3): f('klonk',na+.12+i*.571,.42-.05*(i%2),'Hammer',1.35+.08*i)
f('ding',dr+.12,.24,'Passt')
for i in range(5): f('klonk',hf+.12+i*.26,.2,'Klipp Klapp',2.1 if i%2 else 1.75)
f('whoosh2',bn,.28,'Wisch'); f('glocke',bn+.3,.16,'Rennbahn',1.4,.8); f('airhorn',rn,.24,'Los',1.1,.5); f('klonk',rn+.03,.3,'Tore auf',1.2); f('galopp',rn+.15,.4,'Start')
f('whoosh3',ex,.28,'Wisch'); f('stinger',ex+.02,.24,'Großer Preis'); f('galopp',ex+.1,.36,'Rennen',1.08); f('gasp',vo-.1,.24,'Jubel',1.3); f('galopp',vo,.3,'Rennen',1.08,.8); f('boom',vo+.35,.3,'Ziel',1.2,.9); f('airhorn',vo+.4,.2,'Ziel',1,.7)
f('whoosh1',sc,.24,'Wisch'); f('galopp',sc+.1,.2,'Pferd'); f('wiehern',sc+.75,.2,'unfair',.85,.8); f('whoosh2',zw,.24,'Wisch'); f('chaching',zw+.15,.2,'Pokal'); f('gasp',zw+.4,.18,'Jubel',1.3); f('klonk',dp+.25,.24,'stampft',1.4); f('klonk',dp+.6,.24,'stampft',1.4); f('pop2',d2,.26,'Becher')
f('scratch',u2-.05,.5,'Musik bricht ab'); f('pop3',u2+.35,.24,'Merkt … doch keiner?'); f('quietsch',kr+.15,.26,'Maske dehnt sich',.7,1.0); f('quietsch',kr+.9,.2,'Maske dehnt sich',.85,.5); f('patsch',zt-.02,.24,'schnalzt zurück',1.4); f('gavel',zt+.2,.42,'Strafzettel')
f('whoosh1',q,.3,'Wisch'); f('reveal',q+.3,.28,'Prüfungsfrage'); f('whoosh2',q+1,.18,'Schnitt'); f('pop1',A,.4,'A'); f('quietsch',A+.4,.18,'zieht an der Maske',.75,.9); f('patsch',B-.3,.24,'schnalzt',1.4); f('pop2',B,.4,'B'); f('kauen',B+.6,.32,'frisst'); f('kauen',B+1.3,.26,'frisst'); f('pop3',C,.4,'C'); f('wiehern',C+.5,.13,'nickt',.85,.6); f('pop1',D,.4,'D'); f('clownhorn',D+.55,.18,'Erna mit Maske',1.2)
f('stinger',cl,.24,'Level 3'); f('galopp',cl+.3,.2,'hüpfen'); f('whoosh2',lk,.2,'Schnitt'); f('pop2',like,.3,'Like'); f('pop3',ko,.28,'Kommentar'); f('pop1',ab,.28,'Abo'); f('quietsch',mc+.1,.26,'zieht fester',.8,1.2); f('patsch',cr+.25,.4,'Maske ab',1.1); f('reveal',cr+.3,.32,'Einhorn',1.2); f('schellen',cr+.4,.26,'Regenbogen'); f('wiehern',cr+.95,.24,'Einhorn',1.35,1.0); f('clownhorn',cr+1.7,.18,'Schluss')
m=lambda d,a,v,b,p,fi,fo:dict(datei=d,ab=a,von=round(v/S,3),bis=round(b/S,3),pegel=p,fi=fi,fo=fo)
M=[m('Investigations.mp3',1,0,ga,.055,.02,.1),m('Volatile_Reaction.mp3',9,ga-.05,u2-.05,.068,.05,.03),m('Investigations.mp3',20,u2+.2,q,.045,.2,.15),m('Monkeys_Spinning_Monkeys.mp3',1,q,end*S,.052,.05,1.5)]
json.dump(dict(dauer=round(end,3),speed=S,musik=M,sfx=X),open('ton.json','w'),ensure_ascii=False,indent=1); print(end,len(X))
