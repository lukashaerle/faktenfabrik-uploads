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
si=t('Silvester');ac=t('achtzehn');uh=t('Uhr');du=x('Du');om=t('Oma');ins=x('ins');u1=x('Und',ins);tu=t('Tür');r1=t('Rüdiger',tu);sr=t('Scheiß');ha=t('Rüdiger',sr,1);wg=t('Einkaufswagen');mi=x('Aber',wg);a1=x('Also',mi);bo=t('böllert');s2=t('Scheiß',bo);je=t('jetzt',bo);mk=t('Merkt')
gb=x('Aber',mk);hu=t('hüpfen');au=x('aus',hu);fe=x('Also',gb);al=x('alle',fe);oe=x('Aber',fe);wr=x('war',oe);fw=t('Feuerwehr');ke=x('Also',oe);lo=t('Löschkette');rg=x('Also',ke+.1);wb=t('Wasserbomben')
sc=x('Aber',wb);rs=t('Regenschirm');rl=x('Also',sc);sn=t('Senioren');mr=x('Mit',sn);fo=t('In',mr);gu=x('Aber',fo);g2=t('gut',gu);st=x('Also',gu);gz=t('ganze',st);ga=x('Aber',st);fh=t('fehlt');sb=x('Also',ga);pr=t('Prosit');ta=x('Mit',pr);da=x('Das',ta);vo=x('von',da)
ra=x('Und',vo);na=x('Alle',ra);u2=x('Und',na);sz=t('Sitzt');u3=x('Und',sz);po=t('Post');q=x('Also',po);b2=t('Böllern',q)
A,B,C,D=[x(k,q) for k in 'ABCD']
cl=t('Chaos');lk=t('Jeder',cl);like=t('Like',lk);ko=t('Kommentar',lk);ab=t('Abo',lk);mc=t('macht',lk);cr=t('crazier')
f('reveal',0,.32,'Prüfungsfrage'); f('patsch',.1,.32,'Wasserbombe'); f('gasp',.25,.18,'Jubel',1.25); f('patsch',.75,.26,'Wasserbombe',1.2); f('whoosh1',si,.24,'Schnitt'); f('schellen',si+.1,.16,'Lichter',1,.9); f('patsch',si+.5,.26,'Wasserbombe',.9); f('patsch',ac+.1,.26,'Wasserbombe',1.3); f('quietsch',uh+.05,.12,'Rollator',1.6,.4); f('patsch',uh+.35,.22,'Wasserbombe',1.1)
f('whoosh2',du,.28,'zur Straße'); f('beben',du+.05,.16,'Auto',1.7,1.0); f('pop1',du+.08,.22,'Schild DU'); f('ding',om,.18,'Oma Erna'); f('glocke',ins+.1,.12,'Uhr',1.3,1.0); f('pop2',u1+.1,.24,'Hä?'); f('hupe2',tu,.14,'Hupe',1.1,.35); f('pop3',r1+.12,.24,'Moin'); f('clownhorn',sr,.33,'Scheiß Rüdiger')
f('whoosh3',ha,.24,'Wisch')
for i in range(4): f('klonk',ha+.15+i*.17,.13,'Wagen klappert',1.6+.1*(i%2))
f('pop1',wg+.12,.24,'Nur ein paar'); f('click',mi+.1,.3,'Uhr tickt'); f('click',mi+.38,.3,'Uhr tickt',1.15); f('click',mi+.66,.3,'Uhr tickt'); f('pop2',mi+.88,.22,'Noch 6 Stunden')
f('whoosh1',a1,.24,'Wisch'); f('sizzle',bo-.25,.28,'Zischen',1.1,.5); f('whoosh2',bo+.1,.42,'Rakete steigt',.7); f('wind',bo+.2,.22,'Rakete',1.5,.9); f('boom',bo+1.15,.5,'Knall',1.0,1.6); f('sizzle',bo+1.4,.2,'Funken',.9,.8); f('boom',bo+1.45,.26,'Knall',1.5,.9); f('pop1',mk,.28,'Merkt doch keiner')
f('whoosh3',gb,.24,'Wisch'); f('beben',gb+.05,.26,'Nachttisch wackelt',1.6,.7); f('schellen',gb+.1,.22,'Gläser',1.5,.7); f('zaehne',hu,.42,'Gebisse klappern',1.0,.9); f('patsch',hu+.1,.2,'Wasser',1.5); f('zaehne',au,.42,'Gebisse klappern',1.15,.9)
f('whoosh1',fe,.24,'Wisch')
for i in range(8): f('klonk',fe+.12+i*.1,.2,'Fenster gehen auf',.7+.06*(i%4))
f('gasp',al+.05,.28,'Rufe',.9); f('hupe',al+.3,.07,'Rufe',1.6,.3); f('whoosh2',oe,.22,'Wisch'); f('pop3',oe+.2,.24,'Soso'); f('klonk',fw-.1,.36,'Helm sitzt',.8); f('siren',fw,.17,'Feuerwehr',1.0,.95)
f('whoosh3',ke,.24,'Wisch')
for i in range(5): f('klonk',ke+.15+i*.32,.2,'Eimer',1.25+.12*(i%3))
f('patsch',lo+.3,.18,'Wasser schwappt',1.4); f('whoosh1',rg,.28,'Bomben fliegen'); f('whoosh2',rg+.4,.2,'Bomben fliegen',1.4)
for i in range(6): f('patsch',rg+.42+i*.36,.36-.03*(i%2),'Platsch',.85+.15*(i%4))
f('pop2',sc+.1,.24,'Ha!'); f('pop1',rs,.42,'Schirm springt auf',.55); f('flap',rs+.03,.3,'Schirm',1.2,.4)
for i in range(3): f('patsch',rs+.3+i*.2,.2,'prallt ab',1.7+.1*i)
f('whoosh3',rl,.26,'Wisch')
for i in range(6): f('schritt',rl+.1+i*.27,.24,'Schritte')
f('quietsch',sn+.05,.2,'Rollator',1.5,.5); f('klonk',mr+.05,.26,'Räder',1.5); f('ding',mr+.5,.18,'Klingel',1.4); f('stinger',fo,.24,'Formation'); f('whoosh1',fo+.15,.26,'Drehung'); f('patsch',gu+.3,.2,'Platsch',1.2); f('pop3',g2+.05,.24,'Hübsch')
f('whoosh2',st,.24,'Wisch'); f('gasp',st+.05,.34,'Publikum jubelt',1.1); f('boom',gz,.36,'Stadt geht an',1.1)
for i in range(6): f('click',gz+.1+i*.1,.28,'Lichter an',1+.07*i)
f('whoosh3',ga,.24,'Wisch'); f('pop2',ga+.1,.24,'Moment'); f('coo',fh+.15,.2,'Stille',.9,.7); f('whoosh1',sb,.22,'Wisch'); f('click',sb+.08,.55,'Taschenlampe an',.8); f('reveal',sb+.35,.24,'Licht',1.2)
for i in range(6): f('ding',sb+.65+i*.31,.17,'Buchstabe',.8+.12*i)
f('schellen',pr+.2,.16,'glitzert',1,1.0); f('pop1',ta+.12,.24,'Ganz leise')
f('whoosh2',da,.28,'Wisch'); f('stinger',da+.03,.28,'Silvester-Gala'); f('gasp',da+.25,.28,'Jubel',1.2); f('patsch',da+.7,.22,'Platsch'); f('airhorn',vo,.2,'Gala',1,.6); f('pop3',vo+.05,.22,'Eintritt frei')
f('whoosh3',ra,.24,'Wisch'); f('patsch',ra+.3,.3,'tropft',.8); f('sizzle',na+.05,.3,'Pffft',.7,.7); f('klonk',na+.3,.2,'Rakete kippt',.7)
f('scratch',u2-.05,.5,'Musik bricht ab'); f('pop2',u2+.4,.24,'Merkt … doch keiner?'); f('patsch',sz,.36,'Planschbecken',.7); f('quietsch',sz+.4,.2,'Ente',2.0,.25); f('schluerf',sz+.75,.14,'Wasser',.8); f('whoosh1',u3+.1,.22,'Brief kommt'); f('gavel',po+.05,.42,'Ordnungsamt')
f('whoosh2',q,.3,'Wisch'); f('reveal',q+.3,.28,'Prüfungsfrage'); f('pop1',A,.4,'A'); f('quietsch',A+.5,.18,'Ente hüpft',2.0,.25); f('patsch',A+.95,.14,'Ente landet',1.6); f('pop2',B,.4,'B'); f('patsch',B+.77,.42,'Volltreffer',.9); f('patsch',B+1.72,.36,'Volltreffer',1.1); f('pop3',C,.4,'C'); f('klonk',C+.6,.26,'Astronautenhelm',1.5); f('beeps',C+.85,.2,'Funk',1.2,.7); f('pop1',D,.4,'D'); f('klonk',D+.57,.32,'Feuerwehrhelm',.8); f('clownhorn',D+.8,.16,'Oma Erna',1.2)
f('stinger',cl,.24,'Level 3'); f('gasp',cl+.5,.2,'Jubel',1.2); f('whoosh1',lk,.2,'Schnitt'); f('pop2',like,.3,'Like'); f('pop3',ko,.28,'Kommentar'); f('quietsch',ko+.15,.14,'Ente',2.1,.22); f('pop1',ab,.28,'Abo'); f('quietsch',ab+.15,.14,'Ente',1.9,.22); f('beben',mc+.1,.28,'brodelt',1.6,1.4); f('patsch',cr,.42,'Fontäne',.6); f('boom',cr+.05,.28,'Fontäne',1.2,1.0); f('gasp',cr+.4,.24,'Jubel',1.3); f('whoosh2',cr+.75,.28,'schießt hoch'); f('patsch',cr+1.3,.22,'Wasser',.8); f('schellen',cr+1.5,.16,'Konfetti',1,.9); f('quietsch',cr+1.9,.14,'Ente',2.0,.25); f('patsch',cr+2.3,.16,'Wasser',1.1)
m=lambda d,a,v,b,p,fi,fo:dict(datei=d,ab=a,von=round(v/S,3),bis=round(b/S,3),pegel=p,fi=fi,fo=fo)
M=[m('Investigations.mp3',1,0,rg,.055,.02,.1),m('Volatile_Reaction.mp3',9,rg-.05,u2-.05,.068,.05,.03),m('Investigations.mp3',20,u2+.2,q,.045,.2,.15),m('Monkeys_Spinning_Monkeys.mp3',1,q,end*S,.052,.05,1.5)]
json.dump(dict(dauer=round(end,3),speed=S,musik=M,sfx=X),open('ton.json','w'),ensure_ascii=False,indent=1); print(end,len(X))
