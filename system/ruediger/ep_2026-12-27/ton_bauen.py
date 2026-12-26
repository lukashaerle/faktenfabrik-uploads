#!/usr/bin/env python3
# Baut ton.json aus words.json (Zeiten auf den Wörtern)
import json,re
W=[w for w in json.load(open('words.json'))['words'] if not re.search(r'[\[\]]',w['text'])]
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
so=t('Sonntag');se=t('sechzehn');aut=t('Autobahn');du=t('Du');und=t('Und',du);r1=t('Rüdiger',und);sr=t('Scheiß');ruh=t('Rüdiger',sr,1);hu=t('Hunger');ra=t('Aber',hu)
pa=t('Also',ra);st=t('Standstreifen',pa);gr=t('Und',st);mk=t('Merkt');rau=t('Aber',mk);dein=t('dein',rau);be=t('Also',dein);wu=t('Wurst');al=t('Also',wu);stau=t('Stau',al)
wo=t('Aber',stau);ho=t('Also',wo);bb=t('Bierbänke',ho);mu=t('Aber',bb);ka=t('Also',mu);bk=t('Blaskapelle');ki=t('Aber',bk);rd=t('Also',ki);rr=t('Riesenrad');po=t('Aber',rr);po2=t('Polizei');sn=t('Und',po2);bd=t('Band',sn)
ex=t('Das',bd);fe=t('Standstreifen',ex);von=t('von',fe);s2=t('Und',von);we=t('Ist',s2);ke=t('Aber',we);u2=t('Und',ke);hg=t('Hängt',u2);zt=t('Mit',hg);oh=t('Ohne',zt);q=t('Also',oh);pk=t('Parken',q)
A,B,C,D=[[w['start'] for w in W if w['text']==k+':'][0] for k in 'ABCD']
ch=t('Chaos');li=t('Jeder',ch);like=t('Like',li);kom=t('Kommentar',li);abo=t('Abo',li);cr=t('crazier')
f('reveal',0,.36,'Prüfungsfrage'); f('sizzle',0,.2,'Grill lodert',1,2.2); f('airhorn',.3,.1,'Fest',1.2,.5); f('whoosh1',so,.26,'Schnitt'); f('schellen',so+.2,.18,'Riesenrad',1,.7); f('sizzle',se,.24,'Flammen',.9,1.3); f('pop2',aut,.24,'Gesicht')
f('click',du,.35,'Du'); f('pop1',du+.2,.24,'Schild DU'); t5=t('Stau',du); f('hupe2',t5+.05,.18,'Stau',1,.5); f('hupe3',t5+.4,.16,'Stau',1.1,.5); f('whoosh3',und+.3,.24,'Kombi rollt neben dich'); f('pop3',r1,.28,'Rüdiger'); f('clownhorn',sr,.33,'Scheiß Rüdiger')
f('pop1',ruh+.1,.24,'Chaos-Level'); f('beben',hu+.05,.3,'Magen knurrt',1.7,.6); f('whoosh1',ra,.24,'Wisch'); f('pop2',ra+.35,.24,'Schild 40 km',.8); f('wind',pa,.2,'Kombi zieht rüber',1.2,1.2); f('quietsch',st-.25,.26,'bremst',1,.7); f('pop3',st+.05,.24,'Standstreifen'); f('whoosh2',gr,.26,'Wisch'); f('sizzle',gr+.05,.42,'Grill an',1,1.1); f('pop3',mk,.28,'Merkt doch keiner')
f('wind',rau+.1,.16,'Rauch zieht',.8,1.2); f('schluerf',dein+.15,.24,'schnuppert',1.2,.6); f('pop1',be+.15,.26,'Bestellung'); f('whoosh3',wu-.1,.24,'Wurst fliegt'); f('patsch',wu+.5,.26,'Wurst landet'); f('whoosh1',al,.26,'Wisch')
for i in range(9): f(['pop1','pop2','pop3'][i%3],al+.12+i*.115,.2+.01*i,'1 WURST %d'%(i+1),.9+i*.06)
f('hupe',stau+.05,.14,'Stau',.9,.5); f('chaching',stau+.35,.24,'312 Bestellungen'); f('gasp',wo+.15,.24,'Wohin?'); f('whoosh2',ho,.28,'Wisch'); f('klonk',ho+.35,.22,'Bänke',.8)
for i in range(6): f('rumms' if i%2==0 else 'klonk',bb+.1+i*.15,.26,'Bierbank %d'%(i+1),1+i*.06,.4)
f('heulen',mu+.3,.07,'Stille',.7,.8); f('whoosh1',ka,.26,'Wisch')
for i in range(5): f(['pop1','pop3','pop2'][i%3],ka+.02+i*.07,.22,'Musiker %d'%(i+1),.9+i*.08)
for i in range(3): f('schiffshorn',bk+i*.5,.2,'Tuba',2.2 if i%2==0 else 2.9,.2); f('patsch',bk+.25+i*.5,.22,'Trommel',.8)
f('whoosh3',ki,.22,'Wisch'); f('gasp',ki+.5,.2,'gelangweilt',.7); f('whoosh2',rd,.28,'Wisch'); f('boom',rd+.5,.42,'Riesenrad landet',1,1.2); f('rumms',rd+.5,.34,'Riesenrad landet',.8); f('schellen',rr,.24,'Riesenrad',1,.9)
f('siren',po,.22,'Tatütata',1,1.7); f('scratch',po2-.04,.3,'Schreck'); f('gasp',po2+.1,.28,'Schreck'); f('klonk',sn+.1,.24,'Schere',1.5); f('zaehne',bd-.12,.34,'Schnipp',1.4,.15); f('stinger',bd+.05,.3,'Band durch'); f('airhorn',bd+.25,.16,'Jubel',1,.6)
f('whoosh1',ex,.3,'Wisch'); f('boom',fe-.1,.3,'Festschild',1,1.2); f('airhorn',von,.18,'Jubel',1,.7)
f('whoosh3',s2,.26,'Wisch'); f('wind',s2+.1,.22,'leere Autobahn',.8,2.2); f('rutsch',we+.2,.14,'Steppenhexe',1.4,.5); f('gasp',ke+.1,.18,'Noch eine Wurst')
f('scratch',u2-.05,.5,'Musik bricht ab'); f('pop3',u2+.35,.24,'Merkt … doch keiner?'); f('klonk',hg,.3,'Rad klemmt',.7); f('quietsch',hg+.4,.18,'Rad klemmt',.7,.6); f('gavel',zt,.42,'Strafzettel'); f('beben',oh+.05,.3,'Magen knurrt',1.7,.6)
f('whoosh1',q,.3,'Wisch'); f('reveal',q+.3,.3,'Prüfungsfrage'); f('whoosh2',pk,.2,'Schnitt'); f('pop1',A,.4,'A'); f('whoosh3',A+.6,.2,'Wurst schwebt vorbei'); f('gasp',A+1.0,.18,'greift daneben'); f('pop2',B,.4,'B'); f('boom',B+.45,.2,'Feuerwerk',1.4,.8); f('pop3',C,.4,'C'); f('rutsch',C+.6,.2,'Nudelsalat schwebt',1.4,.5); f('pop1',D,.4,'D'); f('schellen',D+.45,.2,'Oma Erna schwebt vorbei',1,.8)
f('stinger',ch,.26,'Level 3'); f('boom',ch+.6,.2,'Feuerwerk',1.3,.8); f('whoosh2',li,.2,'Schnitt'); f('pop2',like,.3,'Like'); f('pop3',kom,.28,'Kommentar'); f('pop1',abo,.28,'Abo'); f('clownhorn',cr+.3,.2,'crazier'); f('klonk',cr-.15,.3,'Rad löst sich',.7); f('rutsch',cr+.7,.26,'Rad rollt davon',.7,.9)
m=lambda d,a,v,b,p,fi,fo:dict(datei=d,ab=a,von=round(v/S,3),bis=round(b/S,3),pegel=p,fi=fi,fo=fo)
M=[m('Investigations.mp3',2,0,ka,.055,.02,.1),m('Volatile_Reaction.mp3',9,ka-.05,u2-.05,.07,.05,.03),m('Investigations.mp3',20,u2+.2,q,.045,.2,.15),m('Monkeys_Spinning_Monkeys.mp3',1,q,end*S,.052,.05,1.5)]
json.dump(dict(dauer=round(end,3),speed=S,musik=M,sfx=X),open('ton.json','w'),ensure_ascii=False,indent=1); print(end,len(X))
