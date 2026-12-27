#!/usr/bin/env python3
# Baut ton.json aus words.json (Zeiten auf den Wörtern)
import json,re
W=json.load(open('words.json'))['words']
n=lambda s:re.sub(r'[^\wäöüß]','',s.lower())
def t(w,ab=0,k=0):
    for q in W:
        if q['start']>=ab and n(q['text']).startswith(n(w)):
            if k==0:return q['start']
            k-=1
    raise SystemExit('fehlt '+w)
S=1.08; end=round((W[-1]['end']/S+2)*30)/30; X=[]
def f(name,p,g,wozu,rate=1,d=None):
    e=dict(name=name,t=round(max(0,p/S),3),g=g,rate=rate,wozu=wozu)
    if d:e['d']=d
    X.append(e)
mo=t('Montag');mi=t('Minus');gr=t('Grad');du=t('Du');ar=t('Arbeit');un=t('Und',du);r1=t('Rüdiger',un);sr=t('Scheiß');ru=t('Rüdiger',sr,1);da=t('Auf',ru);ha=t('halber');al=t('Also',ha);lo=t('Rüdiger',al);mk=t('Merkt')
sb=t('Aber',mk);kl=t('klatscht');hp=t('Also',kl);hu=t('hupst');vo=t('Aber',hu);lö=t('löst');fl=t('Und',lö);uf=t('Wie',fl);dr=t('Aber',uf);ro=t('Also',dr);ki=t('Kinder');ho=t('Aber',ki);li=t('Also',ho);sk=t('Skilift');hg=t('Aber',sk);hb=t('Also',hg);h2=t('Hütte');br=t('Aber',h2);b2=t('Brücke');sp=t('Also',b2);s2=t('Sprung')
ex=t('Das',s2);ge=t('Skigebiet');vn=t('von',ge);ud=t('Und',vn);zu=t('Kommst');ch=t('Aber',zu);st=t('steht',ch);u2=t('Und',st);rä=t('Räumt');te=t('Mit',rä);zt=t('Und',te);q=t('Also',zt);sn=t('Schnee',q)
A,B,C,D=[[w['start'] for w in W if w['text']==k+':'][0] for k in 'ABCD']
cl=t('Chaos');lk=t('Jeder',cl);like=t('Like',lk);ko=t('Kommentar',lk);ab=t('Abo',lk);cr=t('crazier')
f('reveal',0,.36,'Prüfungsfrage'); f('rutsch',.15,.26,'Kinder rodeln',1.1,1.1); f('schellen',.3,.14,'Schlitten',1,1); f('whoosh1',mo,.26,'Schnitt'); f('rutsch',mo+.4,.26,'Kinder rodeln auf dich zu',1.2,1); f('gasp',mo+1.0,.16,'Jubel',1.4); f('pop2',gr,.24,'Gesicht'); f('whoosh2',mi,.2,'Schnitt')
f('click',du,.35,'Du'); f('pop1',du+.1,.24,'Schild DU'); f('wind',du+.1,.16,'Fahrt',1.1,1.2); f('quietsch',un-.35,.2,'bremst',1.1,.5); f('pop3',r1,.28,'Rüdiger'); f('clownhorn',sr,.33,'Scheiß Rüdiger')
f('pop1',ru+.15,.24,'zu spät'); f('click',ru+.5,.22,'Uhr'); f('whoosh1',da,.2,'zum Dach'); f('pop2',ha-.35,.26,'Zollstock',.9); f('ding',ha+.2,.22,'50 cm'); f('beben',lo-.1,.3,'Motor',1.5,1.1); f('quietsch',lo,.16,'Reifen',1.3,.4); f('whoosh3',lo+.2,.26,'los'); f('pop3',mk,.28,'Merkt doch keiner')
f('rutsch',sb,.22,'Schneeball rutscht',1.3,.6); f('whoosh2',sb+.55,.28,'Schneeball fliegt'); f('patsch',kl-.02,.5,'Platsch'); f('patsch',kl+.12,.28,'Platsch',.7); f('gasp',kl+.35,.2,'Schreck')
f('hupe',hu,.24,'Tüüt',1,.8); f('hupe2',hu+.35,.18,'Tüüt',1,.5); f('beben',vo+.05,.24,'Eis zittert',1.6,.8); f('zaehne',lö,.34,'Knack',.8,.3); f('klonk',lö+.25,.3,'Knack',1.7); f('whoosh1',fl,.34,'Eisplatte hebt ab'); f('zap',uf-.05,.2,'Ufo',.9,.8); f('beeps',uf+.05,.16,'Ufo-Lichter',1.2,.8); f('pop1',uf+.85,.22,'Äh')
f('boom',dr+.4,.26,'noch mehr Schnee',1.5,.7); f('pop3',dr+.42,.3,'Plopp',.7); f('whoosh2',ro,.28,'Wisch'); f('rutsch',ro+.1,.3,'Piste',.9,.8); f('rutsch',ki,.28,'rodeln',1.2,1.1); f('airhorn',ki+.05,.1,'Juhu',1.3,.5); f('schellen',ki+.2,.16,'Schlitten',1,.8)
for i in range(4): f('schritt',ho+.1+i*.42,.3,'stapfen',.9)
f('gasp',ho+.75,.2,'Puuh',.7); f('whoosh3',li,.28,'Wisch'); f('rumms',li+.1,.36,'Lift steht',1,.6); f('klonk',li+.3,.24,'Lift',.8); f('schellen',sk,.16,'Lift läuft',1,.9)
f('beben',hg+.1,.3,'Magen knurrt',1.7,.6); f('whoosh1',hg+.65,.16,'Schnitt'); f('pop1',hg+.78,.26,'Oma Erna')
for i in range(6): f('klonk',hb+.05+i*.24,.24+.01*i,'Hammer',1.3+.06*(i%3))
f('whoosh2',h2-.4,.28,'Wisch'); f('boom',h2,.4,'Hütte landet',1,1); f('rumms',h2,.32,'Hütte landet',.8)
f('whoosh3',br,.26,'Wisch'); f('gasp',br+.3,.2,'Brücke'); f('quietsch',b2+.1,.26,'Bremse',1,.9); f('whoosh1',sp,.3,'Wisch'); f('rumms',sp+.4,.38,'Schanze',.8); f('boom',sp+.42,.26,'Schanze',1.2,.8); f('rutsch',s2+.1,.28,'Springer',1,.8); f('whoosh2',s2+.85,.3,'Absprung',.8)
f('whoosh3',ex,.3,'Wisch'); f('stinger',ex+.05,.26,'Skigebiet'); f('boom',ge-.1,.28,'Schild',1.1,1); f('airhorn',vn,.18,'Jubel',1,.7); f('schellen',vn+.3,.18,'Jubel',1,.8)
f('whoosh1',ud,.24,'Wisch'); f('pop2',ud+.2,.22,'Du'); f('ding',zu,.24,'09:48'); f('click',zu+.4,.24,'Uhr'); f('scratch',st-.05,.26,'Chef'); f('gasp',st+.05,.26,'Chef'); f('clownhorn',st+.65,.2,'Chef winkt',1.15)
f('scratch',u2-.05,.5,'Musik bricht ab'); f('pop3',u2+.35,.24,'Merkt … doch keiner?'); f('whoosh2',rä,.18,'Schnitt')
for i in range(3): f('schluerf',rä+.35+i*.55,.13,'schaufelt',1.6,.25)
f('ding',te+.15,.24,'Teelöffel',1.5); f('gavel',zt,.42,'Strafzettel')
f('whoosh1',q,.3,'Wisch'); f('reveal',q+.3,.3,'Prüfungsfrage'); f('whoosh2',sn,.2,'Schnitt'); f('pop1',A,.4,'A'); f('rutsch',A+.3,.16,'Schnee rutscht',1.4,.4); f('patsch',A+.77,.4,'Schnee auf dem Kopf',.8); f('pop2',B,.4,'B'); f('whoosh3',B+.7,.22,'Springer',.8); f('pop3',C,.4,'C'); f('chaching',C+.5,.2,'Skipass'); f('pop1',D,.4,'D'); f('schluerf',D+.55,.22,'Kakao',1.1,.6)
f('stinger',cl,.26,'Level 3'); f('schellen',cl+.6,.18,'Skigebiet',1,.9); f('whoosh2',lk,.2,'Schnitt'); f('pop2',like,.3,'Like'); f('pop3',ko,.28,'Kommentar'); f('pop1',ab,.28,'Abo'); f('zap',cr-.15,.2,'Ufo kommt zurück',.9,.6); f('whoosh1',cr,.32,'Ufo fällt',.7); f('rumms',cr+.6,.5,'Ufo landet auf der Hütte',.9); f('boom',cr+.6,.42,'Ufo landet',1,1.2); f('klonk',cr+1.0,.26,'wackelt nach',.8); f('clownhorn',cr+1.45,.2,'Schluss')
m=lambda d,a,v,b,p,fi,fo:dict(datei=d,ab=a,von=round(v/S,3),bis=round(b/S,3),pegel=p,fi=fi,fo=fo)
M=[m('Sneaky_Snitch.mp3',2,0,ro,.055,.02,.1),m('Volatile_Reaction.mp3',9,ro-.05,u2-.05,.07,.05,.03),m('Sneaky_Snitch.mp3',22,u2+.2,q,.045,.2,.15),m('Fluffing_a_Duck.mp3',1,q,end*S,.052,.05,1.5)]
json.dump(dict(dauer=round(end,3),speed=S,musik=M,sfx=X),open('ton.json','w'),ensure_ascii=False,indent=1); print(end,len(X))
