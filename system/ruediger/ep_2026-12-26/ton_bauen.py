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
zw=t('Zweiter');se=t('sechzehn');aut=t('Autobahn');du=t('Du');und=t('Und',du);r1=t('Rüdiger',und);sr=t('Scheiß')
ruh=t('Rüdiger',sr,1);kl=t('fünfhundert');anh=t('Anhänger');ab=t('Aber',anh);al=t('Also',ab);voll=t('Vollgas');mk=t('Merkt')
a2=t('Aber',mk);es=t('merkt',a2);ue=t('Also',a2);ue2=t('überholt');no=t('Aber',ue);hg=t('hängt');he=t('Also',no);mr=t('Mit',he);un=t('Unten');st=t('Stau');mi=t('Also',st);alle=t('alle',mi)
wo=t('Also',mi+.1);zg=t('Also',wo+.1);z2=t('Zug',zg);fa=t('Aber',zg);sc=t('Also',fa);sf=t('Schaffner');sd=t('Also',sf);ba=t('Bahnhof');ex=t('Das',ba);kx=t('Kloß',ex);ko=t('Und',kx);la=t('Landen');wa=t('Noch',la)
u2=t('Und',wa);si=t('Sitzt');oh=t('Ohne',si);s16=t('Sechzehn',oh);q=t('Also',s16);A=t('A',q+3);B=t('B',A+.1);C=[w['start'] for w in W if w['text']=='C:'][0];D=[w['start'] for w in W if w['text']=='D:'][0];A=[w['start'] for w in W if w['text']=='A:'][0];B=[w['start'] for w in W if w['text']=='B:'][0]
ch=t('Chaos');li=t('Jeder',ch);like=t('Like',li);kom=t('Kommentar',li);abo=t('Abo',li);cr=t('crazier')
f('reveal',0,.36,'Prüfungsfrage'); f('wind',0,.16,'fliegt',1,1.6); f('pop2',.75,.26,'Fahrkarte?'); f('whoosh1',zw,.26,'Schnitt'); f('schiffshorn',zw+.35,.13,'Zug',1.9,.9); f('klonk',se,.24,'Kette',.8); f('ding',aut,.28,'Schaffner',1.2)
f('click',du,.35,'Du'); f('pop1',du+.2,.24,'Schild DU'); f('whoosh3',und,.22,'Rückspiegel'); f('reveal',und+.35,.2,'Rückspiegel',1.3); f('pop3',r1,.28,'Rüdiger'); f('clownhorn',sr,.33,'Scheiß Rüdiger')
f('pop1',ruh+.1,.24,'Chaos-Level'); f('patsch',kl+.1,.28,'Klöße'); f('pop2',kl+.4,.24,'Klöße',.8); f('klonk',anh,.24,'Anhänger'); f('beeps',ab+.15,.1,'Temperatur',.8,.8); f('zaehne',ab+.5,.22,'kalt',1,.7); f('whoosh2',al+.2,.26,'zieht vorbei'); f('wind',voll-.1,.24,'Vollgas',1.2,1.0); f('hupe',voll+.1,.14,'Vollgas',1.1,.5); f('pop3',mk,.28,'Merkt doch keiner')
f('klonk',a2+.1,.22,'Anhänger wackelt',1.2); f('klonk',a2+.45,.24,'Anhänger wackelt',1.35); f('pop1',es,.34,'merkt es',1.3); f('quietsch',ue,.26,'schert aus',1,.7); f('whoosh1',ue2,.32,'überholt'); f('gasp',ue2+.45,.26,'Schreck'); f('klonk',no+.15,.26,'Kette',.8); f('rumms',hg,.36,'Kette straff',1.2); f('whoosh3',he,.3,'hebt ab'); f('stinger',he+.15,.3,'hebt ab'); f('wind',he+.3,.28,'Flug',1,2.4); f('gasp',mr,.24,'Rüdiger')
f('whoosh2',un,.28,'Wisch'); f('hupe2',st,.2,'Stau',1,.5); f('hupe3',st+.3,.18,'Stau',1.1,.5); f('hupe',mi+.1,.12,'Stau',.9,.5); f('airhorn',alle,.15,'Nehmt uns mit',1.2,.6)
f('whoosh1',wo,.26,'Wisch')
for i in range(5): f(['klonk','pop2','klonk','pop3','klonk'][i],wo+.5+i*.24,.26,'Wohnwagen %d'%(i+1),.9+i*.1)
f('patsch',zg+.1,.26,'Schornstein'); f('schiffshorn',z2,.3,'Tuuut',1.7,1.0); f('whoosh3',z2,.2,'Schnitt'); f('pop2',fa+.1,.22,'Fahrkarten',.8); f('rutsch',sc,.24,'Schaffner kommt',1.3,.5); f('ding',sf,.34,'Fahrkarten bitte'); f('click',sf+.35,.3,'Zange')
f('whoosh2',sd,.28,'Wisch')
for i in range(8): f('klonk' if i%2 else 'rumms',sd+.45+i*.14,.22,'Bahnsteig %d'%(i+1),1+i*.05,.4)
f('gasp',ba+.3,.24,'Staunen'); f('whoosh1',ex,.3,'Wisch'); f('boom',kx-.1,.3,'Schild Kloß-Express',1,1.2); f('schiffshorn',kx+.5,.2,'Tuuut',1.7,.8); f('airhorn',kx+1,.2,'Jubel',1,.7)
f('rutsch',ko+.1,.26,'Klöße rutschen',1.2,.7)
for i in range(9): f(['patsch','pop1','pop3'][i%3],la+.12+i*.13,.22 if i%3 else .26,'Kloß landet',.85+(i*37%10)/22)
f('ding',wa,.36,'noch warm'); f('scratch',u2-.05,.5,'Musik bricht ab'); f('pop3',u2+.35,.24,'Merkt … doch keiner?'); f('click',si+.1,.26,'Standbild'); f('ding',oh,.24,'Fahrkarte?',.8); f('gavel',s16,.42,'Strafzettel'); f('chaching',s16+1.2,.3,'140 Euro')
f('whoosh1',q,.3,'Wisch'); f('reveal',q+.3,.3,'Prüfungsfrage'); f('schiffshorn',q+1.2,.13,'Abfahrt',1.7,.8)
f('pop1',A,.4,'A'); f('patsch',A+.7,.3,'Kloß aufs Dach'); f('pop2',B,.4,'B'); f('click',B+.45,.3,'Schaffner tippt'); f('pop3',C,.4,'C'); f('whoosh2',C+.6,.22,'Anhänger überholt'); f('pop1',D,.4,'D'); f('schellen',D+.4,.2,'Oma Erna fliegt vorbei',1,.8)
f('stinger',ch,.26,'Level 3'); f('airhorn',ch+.7,.16,'Level 3',1,.6); f('whoosh2',li,.2,'Schnitt'); f('pop2',like,.3,'Like'); f('pop3',kom,.28,'Kommentar'); f('pop1',abo,.28,'Abo'); f('clownhorn',cr+.3,.2,'crazier')
m=lambda d,a,v,b,p,fi,fo:dict(datei=d,ab=a,von=round(v/S,3),bis=round(b/S,3),pegel=p,fi=fi,fo=fo)
M=[m('Sneaky_Snitch.mp3',5,0,he,.055,.02,.15),m('Volatile_Reaction.mp3',9,he-.05,u2-.05,.07,.05,.03),m('Sneaky_Snitch.mp3',21,u2+.2,q,.045,.2,.15),m('Fluffing_a_Duck.mp3',1,q,end*S,.052,.05,1.5)]
json.dump(dict(dauer=round(end,3),speed=S,musik=M,sfx=X),open('ton.json','w'),ensure_ascii=False,indent=1); print(end,len(X))
