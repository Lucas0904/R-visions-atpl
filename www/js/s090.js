// 090 Communications : questions, exercices, dessins et leçons.
ATPL.subject('090','Communications','Communications',60,34,{
'01':'Transmission et nombres','02':'Indicatifs et mots standard','03':'Clairances et collationnement','04':'Détresse et urgence','05':'Panne radio et liaison de données','06':'Propagation VHF et météo'});
{
const{ri,pick,shuf,n,fr}=ATPL.h,{I,B,R,V,Y,M,T,L,S,A,av,badge,gal,tab,pa,ci,re}=ATPL.kit,G=(...a)=>ATPL.gen('090',...a);
const AB={A:'Alfa',B:'Bravo',C:'Charlie',D:'Delta',E:'Echo',F:'Foxtrot',G:'Golf',H:'Hotel',I:'India',J:'Juliett',K:'Kilo',L:'Lima',M:'Mike',N:'November',O:'Oscar',P:'Papa',Q:'Quebec',R:'Romeo',S:'Sierra',T:'Tango',U:'Uniform',V:'Victor',W:'Whiskey',X:'X-ray',Y:'Yankee',Z:'Zulu'},CH=['zero','one','two','three','four','five','six','seven','eight','niner'],ch=s=>[...String(s)].map(c=>c==='.'?'decimal':CH[+c]).join(' '),lab=(t,w=260)=>S(100,re(200-w/2,24,w,52,'#222',I,6)+T(200,60,t,{s:30,b:1,f:'#ffd84a'}),t);
G('gco1','02','img','Épeler un indicatif',()=>{const K=Object.keys(AB),l=[0,1,2].map(()=>pick(K)),i=ri(0,2),faux={A:'Able',B:'Baker',C:'Charly',D:'Dog',E:'Easy',F:'Fox',G:'George',I:'Item',J:'Jig',K:'King',L:'Love',M:'Mary',N:'Nan',O:'Oboe',P:'Peter',Q:'Queen',R:'Roger',S:'Sugar',T:'Tare',U:'Uncle',W:'William',Y:'Yoke',Z:'Zebra',H:'Henry',V:'Victory',X:'Xavier'},j=(i+1)%3,say=a=>a.join(' '),v=l.map(x=>AB[x]),b=[...v],c=[...v];b[i]=faux[l[i]];c[j]=faux[l[j]];const d=[...b];d[j]=faux[l[j]];return{fig:lab('F-G'+l.join('')),q:'How are the last three letters spelled on the radio?',o:[say(v),say(b),say(c),say(d)],ex:`${l.map(x=>`${x} : ${AB[x]}`).join(', ')}. L'alphabet OACI est choisi pour rester compris avec du bruit et des accents différents.`}});
G('gco2','01','img','Dire un nombre à la radio',()=>{const k=pick(['fl','fl00','hdg','qnh','sq','sq0','freq','freq2','alt']);let t,o,e;
 const d3=()=>String(ri(11,35)*10+pick([0,5])).padStart(3,'0');
 if(k==='fl'){const f=pick([80,90,110,130,150,170,190,210,240,290,350,370]),s=String(f).padStart(3,'0');t='FL'+s;o=['flight level '+ch(f),'flight level '+(f<100?CH[f/10]+'ty':f<200?'one hundred and '+f%100:CH[Math.floor(f/100)]+' hundred and '+f%100),'level '+CH[Math.floor(f/10)%10]+' thousand','flight level '+ch(f/10|0)];e='Un niveau se dit chiffre par chiffre, sauf les centaines entières.'}
 if(k==='fl00'){const f=pick([100,200,300,400]);t='FL'+f;o=['flight level '+CH[f/100]+' hundred','flight level '+ch(f),'level '+f/10+' thousand','flight level '+CH[f/100]+' thousand'];e='Centaine entière : on dit « hundred ». Cela évite de confondre FL100 et FL110.'}
 if(k==='hdg'){const h=d3();t='HDG '+h;o=['heading '+ch(h),'heading '+CH[+h[0]]+' hundred '+(h.slice(1)==='00'?'exactly':'and '+h.slice(1)),'heading '+ch(h.slice(0,2)),'course '+ch(h.split('').reverse().join('')===h?'0'+h.slice(1):h.split('').reverse().join(''))];e='Un cap se dit toujours avec trois chiffres séparés.'}
 if(k==='qnh'){const q=pick([987,993,1003,1009,1016,1021,1027]);t='QNH '+q;o=['QNH '+ch(q),'QNH '+(q>=1000?'ten '+String(q).slice(2):'nine hundred '+q%100),'QNH '+(q>=1000?'one thousand and '+q%1000:'nine eighty '+q%10),'QNH '+ch(String(q).slice(-2))];e='Calage : chaque chiffre. Seule exception, 1000 hPa se dit « one thousand » dans les règles européennes actuelles.'}
 if(k==='sq'){const s=[1,2,3,4].map(()=>ri(1,7)).join('');t='SQUAWK '+s;o=['squawk '+ch(s),'squawk '+s.slice(0,2)+' '+s.slice(2),'squawk '+CH[+s[0]]+' thousand '+s.slice(1),'squawk '+ch(s.slice(0,3))];e='Code transpondeur : quatre chiffres séparés, sauf les milliers entiers.'}
 if(k==='sq0'){const s=pick([1,2,7]);t=`SQUAWK ${s}000`;o=[`squawk ${CH[s]} thousand`,`squawk ${CH[s]} zero zero`,`squawk ${s}0 hundred`,`squawk ${CH[s]}`];e='Millier entier : « thousand ».'}
 if(k==='freq'){const f=pick(['118.100','121.700','124.300','119.500']);t=f;o=[ch(f.slice(0,5)),ch(f.replace('.','')),ch(f.slice(0,3)),ch(f.slice(0,5)).replace('decimal','point and')];e='Deux derniers chiffres à zéro : on dit seulement les quatre premiers.'}
 if(k==='freq2'){const f=pick(['118.005','132.055','127.105','133.980','125.065']);t=f;o=[ch(f),ch(f.slice(0,5)),ch(f.slice(0,6)),ch(f.replace('.',''))];e='Les deux derniers chiffres ne sont pas 00 : les six chiffres sont obligatoires.'}
 if(k==='alt'){const m=ri(2,9),c=ri(1,9);t=`${m} ${c}00 ft`;o=[`${CH[m]} thousand ${CH[c]} hundred feet`,`${ch(''+m+c)} zero zero feet`,`${CH[m]} decimal ${CH[c]} thousand feet`,`${m*10+c} hundred feet`];e='Altitude : milliers, puis centaines.'}
 o=[...new Set(o)];while(o.length<4)o.push(o[0]+' over');return{fig:lab(t),q:'How is this said on the radio, in English?',o,ex:e}});
// Priorité des messages
const PR=[['Distress: MAYDAY','détresse'],['Urgency: PAN PAN','urgence'],['Direction finding','radiogoniométrie'],['Flight safety','sécurité du vol'],['Meteorological','météorologie'],['Flight regularity','régularité du vol']];
G('gco3','04','img','Priorité des messages',()=>{const s=shuf([0,1,2,3,4,5]).slice(0,4),m=Math.min(...s),i=s.indexOf(m),l='ABCD';return{fig:S(190,s.map((k,j)=>re(70,12+j*42,290,34,'#fff')+badge(l[j],40,29+j*42)+T(86,34+j*42,PR[k][0],{a:'start',s:14})).join(''),'Four radio messages'),q:'These four messages are waiting on the same frequency. Which one has the highest priority?',letters:[...l],ok:l[i],ex:`${l[i]}. Ordre : détresse, urgence, radiogoniométrie, sécurité du vol, météorologie, régularité du vol.`}});
G('gco4','06','calc','Portée VHF',()=>{const f=pick([50,80,100,150,200,250,300,350,390]),h=pick([0,100,400,900]),v=1.23*(Math.sqrt(f*100)+Math.sqrt(h));return{q:`Aircraft at FL${String(f).padStart(3,'0')}, ground station antenna at ${h} ft. What is the theoretical VHF range?`,num:v,tol:v*.03,unit:'NM',ex:`Portée = 1,23 × (racine de h1 + racine de h2), hauteurs en pieds.\nRacine de ${n(f*100)} = ${fr(Math.sqrt(f*100))}. Racine de ${h} = ${n(Math.sqrt(h))}.\n1,23 × ${fr(Math.sqrt(f*100)+Math.sqrt(h))} = ${n(v)} NM.`}});
// Construire le message
const MS=[['MAYDAY MAYDAY MAYDAY','le signal, dit trois fois'],['Station addressed','la station appelée'],['Call sign','l\'indicatif de l\'avion'],['Nature of the distress','la nature de la détresse'],['Intentions','les intentions du commandant'],['Position, level, heading','position, niveau et cap']];
G('gco5','04','img','Ordre d\'un message de détresse',()=>{const i=ri(1,5),o=[2,3,4,5,1].filter(x=>x!==i);return{fig:S(210,MS.map(([t],k)=>re(60,8+k*33,300,27,k===i?'#ffe9a8':'#fff')+T(38,26+k*33,String(k+1),{b:1})+T(74,27+k*33,k<i?t:k===i?'?':'…',{a:'start',s:13})).join(''),'Order of a distress message'),q:'Which element comes next in the distress message?',o:[MS[i][0],...shuf(o).slice(0,3).map(x=>MS[x][0])],ex:`En position ${i+1} : ${MS[i][1]}. Ordre : signal, station, indicatif, nature, intentions, position avec niveau et cap.`}});
Object.assign(ATPL.sch,{
alpha:()=>{const e=Object.entries(AB);return tab(['','',''],Array.from({length:9},(_,i)=>[0,9,18].map(k=>e[i+k]?`<b>${e[i+k][0]}</b> ${e[i+k][1]}`:'')))},
nombres:()=>tab(['On lit','On dit'],[['FL180','flight level one eight zero'],['FL200','flight level two hundred'],['HDG 050','heading zero five zero'],['QNH 1013','one zero one three'],['Squawk 7000','squawk seven thousand'],['118.100','one one eight decimal one'],['132.055','one three two decimal zero five five'],['3 400 ft','three thousand four hundred feet']]),
prios:()=>S(210,PR.map(([a,b],i)=>`<rect x="${20+i*14}" y="${10+i*33}" width="${360-i*28}" height="27" rx="5" fill="${['#e9836f','#f2b8a8','#fbe3bf','#fff2cf','#dbe8f8','#e7eef6'][i]}" stroke="${I}"/>`+T(200,28+i*33,`${i+1}. ${a}`,{b:i<2})).join(''),'Ordre de priorité'),
detresse:()=>S(210,MS.map(([t,f],k)=>re(40,8+k*33,340,27,k?'#fff':'#f2b8a8')+T(22,26+k*33,String(k+1),{b:1})+T(52,26+k*33,t,{a:'start',b:1,s:12})+T(372,26+k*33,f,{a:'end',s:10})).join(''),'Message de détresse'),
relire:()=>S(190,`${ci(80,90,38,'#dbe8f8')}${ci(320,90,38,'#d9ecd6')}${T(80,95,'ATC',{b:1})}${T(320,95,'Pilote',{b:1})}${pa('M112 66Q200 18 286 64',B,3)}${A([274,56],[288,66],B)}${pa('M288 116Q200 164 114 118',V,3)}${A([126,126],[112,116],V)}${T(200,34,'1. Clairance',{f:B,b:1})}${T(200,160,'2. Collationnement',{f:V,b:1})}${T(200,90,'3. Le contrôleur',{s:11})}${T(200,106,'écoute et corrige',{s:11})}`,'Boucle de collationnement'),
mots:()=>tab(['Mot','Sens exact'],[['ROGER','J\'ai tout reçu. Ne veut pas dire oui'],['WILCO','Compris, je vais le faire'],['AFFIRM','Oui'],['NEGATIVE','Non, ou non autorisé'],['STANDBY','Attends, je te rappelle'],['UNABLE','Je ne peux pas, avec la raison'],['MONITOR','Écoute cette fréquence'],['CONTACT','Appelle sur cette fréquence']]),
lisib:()=>S(160,[1,2,3,4,5].map(i=>`<rect x="${10+i*62-40}" y="${120-i*18}" width="44" height="${i*18}" fill="${['#e9836f','#f2b8a8','#fbe3bf','#cfe3c8','#8fc79a'][i-1]}" stroke="${I}"/>`+T(-8+i*62,136,String(i),{b:1,s:15})).join('')+T(62,154,'Incompréhensible',{s:11})+T(300,154,'Parfaite',{s:11}),'Échelle de lisibilité'),
portee:()=>S(180,`<path d="M0 180V150Q200 90 400 150V180Z" fill="#8aa06a"/>${L([70,130],[70,92],I,4)}${av(330,36,90,B,.8)}${pa('M70 92L316 40',R,3)}${pa('M70 92L400 84',Y,2)}${T(190,52,'Ligne droite, presque optique',{f:R,b:1})}${T(210,150,'La Terre courbe cache l\'avion trop bas',{f:'#fff'})}`,'Portée VHF')});
}
ATPL.bloc('090',String.raw`
# gco1
? Beaucoup de lettres se ressemblent à l'oreille : B, D, P, T, V. Chaque mot de l'alphabet a un son unique, testé avec des locuteurs de plusieurs langues.
- Alfa et Juliett s'écrivent ainsi pour être bien lus par des non-anglophones.
! Alfa, Bravo, Charlie. Jamais un mot inventé.
@ alpha
# gco2
? Dire chaque chiffre évite de confondre fifteen et fifty. Les centaines et milliers ronds ont gardé leur mot, car « one zero zero » et « one one zero » se ressemblaient trop.
- Prononciation particulière : tree pour 3, fower pour 4, fife pour 5, niner pour 9.
- Les règles européennes en vigueur depuis mai 2025 disent aussi « one thousand » pour un calage de 1 000 hPa.
! Chiffre par chiffre, sauf cent et mille ronds.
@ nombres
# gco3
? Le classement va du danger immédiat pour des vies au simple confort d'exploitation. La goniométrie vient avant le reste, car un avion perdu est à deux doigts de l'urgence.
- Régularité : horaires, équipements, entretien. Sécurité du vol : clairances, comptes rendus de position.
! MAYDAY, PAN, relèvement, sécurité, météo, régularité.
@ prios
# gco4
? La VHF voyage presque en ligne droite. La courbure de la Terre cache donc l'antenne à partir d'une certaine distance.
= L'horizon géométrique est à 1,06 fois la racine de la hauteur en pieds. L'atmosphère courbe un peu l'onde vers le sol et allonge la portée : 1,23.
! 1,23 fois la somme des racines.
@ portee
# gco5
? Si l'émission est coupée après trois secondes, l'essentiel doit déjà être passé : qui et quoi. La position vient plus loin car le radar ou le dernier contact la donnent souvent.
- Dis autant d'éléments que possible, dans cet ordre, d'une voix lente. Puis 7700.
! Qui j'appelle, qui je suis, quoi, ce que je veux, où.
@ detresse
# co01 | 02 | The word "ROGER" means:
+ I have received all of your last transmission
~ yes | On dit AFFIRM.
~ I will comply | On dit WILCO.
~ that is correct | On dit CORRECT.
e Il ne confirme ni accord, ni exécution. Il ne remplace jamais un collationnement.
? Chaque mot standard a un seul sens. Répondre ROGER à une question ou à une clairance laisse l'autre dans le doute.
- AFFIRM et non affirmative : les fins de mots coupées faisaient confondre affirmative et negative.
! ROGER : reçu. WILCO : je le fais. AFFIRM : oui.
@ mots
v b | "WILCO" means:
+ I understand your message and will comply with it
~ I have received your message, but cannot comply | Ce serait UNABLE.
~ please wait | Ce serait STANDBY.
~ your message is unclear | Ce serait SAY AGAIN.
e Contraction de « will comply ».
v c | You are asked whether you have the traffic in sight. The correct way to say yes is:
+ AFFIRM
~ ROGER | ROGER ne répond pas à une question.
~ WILCO | Rien à exécuter ici.
~ CORRECT | Sert à confirmer un message exact, comme un collationnement.
e Encore mieux : « traffic in sight ».
# co02 | 02 | "STANDBY" from a controller means:
+ wait and I will call you
~ you are cleared as requested | Aucune autorisation n'est donnée.
~ change to the standby frequency | On dirait CONTACT ou MONITOR.
~ your request is refused | Ce serait NEGATIVE ou UNABLE.
e Ni approbation, ni refus. N'y réponds pas.
? Le contrôleur te dit qu'il est occupé. Agir comme si la demande était acceptée est une source réelle d'incidents.
! STANDBY n'est pas une clairance.
@ mots
v b | "MONITOR TOWER 118.7" requires you to:
+ listen on 118.7 without calling
~ call the tower on 118.7 | Ce serait CONTACT.
~ stay on the present frequency and listen to both | On change vraiment de fréquence.
~ report when 118.7 is free | Rien de tel.
e La tour t'appellera. CONTACT : tu appelles. MONITOR : tu écoutes.
v c | To cancel a message you have just sent by mistake, you say:
+ DISREGARD
~ CORRECTION | Sert à remplacer un mot faux dans un message qui reste valable.
~ NEGATIVE | Répond non.
~ BREAK | Sépare des parties de message.
e DISREGARD : considère que rien n'a été envoyé.
# co03 | 02 | The abbreviated form of the call sign F-GKXO is:
+ F-XO
~ F-GK | On garde la fin, pas le début.
~ XO alone | Le premier caractère reste obligatoire.
~ GKXO | Il manque la nationalité, et ce n'est pas une abréviation.
e Premier caractère, puis au moins les deux derniers.
? L'abréviation allège la fréquence. Mais elle réduit les différences entre deux avions : c'est donc le contrôleur qui l'utilise en premier, quand le contact est clair et sans risque de confusion.
- Indicatif de compagnie avec numéro de vol, comme Air France 1234 : pas de forme abrégée.
! La station au sol abrège d'abord.
v b | An aircraft may use its abbreviated call sign only:
+ after the ground station has used it, with satisfactory communication
~ from the first call | Au premier contact, l'indicatif est complet.
~ in uncontrolled airspace | L'espace ne compte pas.
~ if the pilot judges the frequency too busy | Ce n'est pas au pilote de commencer.
e En cas d'indicatifs proches, on revient à la forme complète.
v c | Which call sign has no abbreviated form?
+ Air France 1234, operator designator and flight number
~ F-GKXO, registration | Devient F-XO.
~ Cessna F-GKXO, type and registration | Devient Cessna XO.
~ Speedbird G-ABCD, operator and registration | Devient Speedbird CD.
e Troncature interdite : 1234 et 34 pourraient être deux vols.
# co04 | 02 | Heavy wake turbulence category aircraft must include in the initial call:
+ the word HEAVY immediately after the call sign
~ the take-off mass in tonnes | La catégorie suffit.
~ nothing, since the controller knows it from the flight plan | Le rappel est demandé au premier contact.
~ the word CAUTION before the call sign | C'est le contrôleur qui dit « caution wake turbulence ».
e SUPER pour un A380, HEAVY à partir de 136 000 kg.
? Celui qui suit doit savoir qui il suit. Le mot prévient aussi les autres avions sur la fréquence.
! Premier contact : indicatif plus HEAVY ou SUPER.
v b | The controller says "CAUTION WAKE TURBULENCE". This means that:
+ you are responsible for managing the spacing or being alert to wake
~ you must reduce speed at once | Aucune instruction de vitesse n'est donnée.
~ separation has been lost | C'est un avertissement, pas un compte rendu d'incident.
~ take-off is cancelled | On dirait « hold position, cancel take-off ».
e Courant en approche à vue ou quand la séparation est à ta charge.
# co05 | 03 | Which item must ALWAYS be read back in full?
+ a clearance to cross a runway
~ the reported wind | Information : pas de collationnement obligatoire.
~ the traffic information | On accuse réception, par exemple « looking » ou « in sight ».
~ the reported visibility | Information météo, sans collationnement obligatoire.
e Tout ce qui touche à la piste, à la route, au niveau, au cap, à la vitesse, au code, au calage et à la fréquence.
? Une erreur sur ces éléments peut mener droit à une collision. Le contrôleur doit écouter la répétition et corriger tout écart.
- Liste SERA.8015 : clairance de route ; entrer, atterrir, décoller, s'arrêter avant, traverser, rouler ou remonter une piste ; piste en service, calages, codes, nouvelles fréquences, niveaux, caps, vitesses ; niveaux de transition.
! Si l'erreur peut tuer, on répète.
@ relire
v b | ATC says: "Descend flight level 90, QNH 1009, wind 250 degrees 12 knots". Your read-back must include:
+ the level and the QNH, but not the wind
~ the wind only | C'est le seul élément non obligatoire.
~ everything, including the wind | Inutile : la répétition du vent charge la fréquence.
~ only the call sign | Jamais suffisant pour un niveau.
e « Descending flight level niner zero, QNH one zero zero niner », puis l'indicatif.
v c | You read back a wrong level and the controller says nothing. You should:
+ ask for confirmation if you have any doubt
~ assume the read-back was correct in every case | Un contrôleur occupé peut manquer l'erreur.
~ climb slowly to have time | Tu exécutes déjà peut-être une erreur.
~ switch frequency | Tu perdrais la seule aide.
e Erreur classique : on entend ce qu'on attend, des deux côtés.
# co06 | 03 | The word "TAKE-OFF" should be used by a controller only:
+ to clear an aircraft for take-off or to cancel that clearance
~ in any message about departure | On dit alors « departure » ou « airborne ».
~ when the runway is occupied | Au contraire.
~ during the first contact on the ground frequency | On y parle de roulage et de départ.
e Après l'accident de Tenerife en 1977, ce mot a été réservé.
? Un équipage pressé entend ce qu'il espère. Si le mot n'existe que dans l'autorisation, il ne peut plus être mal interprété.
- « Line up and wait » n'autorise pas à décoller. « Behind the landing A320, line up and wait behind » : clairance conditionnelle, avec condition au début et répétée à la fin.
! Pas de « take-off » entendu, pas de décollage.
v b | A conditional clearance, such as "behind the landing A320 on short final, line up runway 27 behind", requires that:
+ you see and correctly identify the aircraft concerned
~ the aircraft is visible to the controller only | Les deux doivent le voir.
~ you count 30 seconds after the landing | Aucun délai n'est fixé.
~ the read-back omits the condition | La condition fait partie du collationnement.
e Avion mal identifié : incursion de piste. En cas de doute, reste où tu es.
# co07 | 01 | Before transmitting, the correct technique is to:
+ listen first to avoid interfering with another transmission
~ call three times to be sure | On attend au moins une réponse avant de rappeler.
~ press the transmit switch after starting to speak | Le début serait coupé.
~ speak louder than in normal conversation | Crier déforme la modulation.
e Micro enclenché, un temps, puis voix normale et régulière, moins de 100 mots par minute environ.
? Sur une fréquence VHF, une seule personne peut parler. Deux émissions en même temps se brouillent, et ni l'un ni l'autre ne le sait.
- Micro bloqué : toute la fréquence est morte. Pense à vérifier si le silence dure.
! Écoute, pense, appuie, parle, relâche.
v b | After calling a station without answer, you should wait before a second call at least:
+ 10 seconds
~ 1 second | Le contrôleur est peut-être au téléphone ou sur une autre fréquence.
~ 2 minutes | Trop long en espace contrôlé.
~ 30 seconds | Prudent, mais au-delà du minimum usuel.
e Le silence ne veut pas dire que tu n'as pas été entendu.
# co08 | 01 | "READABILITY 3" means that the transmission is:
+ readable but with difficulty
~ perfectly readable | C'est 5.
~ unreadable | C'est 1.
~ readable now and then | C'est 2.
e 1 incompréhensible, 2 par moments, 3 avec difficulté, 4 lisible, 5 parfaite.
? L'échelle donne au contrôleur une décision à prendre : à 3, il parle plus lentement ou change de fréquence. À 5, rien.
- Demande : « radio check », avec la fréquence. Réponse : indicatif, puis « readability » et le chiffre.
! 5 parfait, 1 rien.
@ lisib
v b | A perfectly clear radio check should be answered with:
+ readability 5
~ readability 1 | Le pire de l'échelle.
~ readability 10 | L'échelle s'arrête à 5.
~ readability 3 | Difficile à comprendre.
e L'échelle va de 1 à 5.
# co09 | 01 | Times in aeronautical communications are expressed in:
+ UTC, normally only the minutes when no confusion is possible
~ local time of the departure aerodrome | Source de confusion en traversant les fuseaux.
~ local time of the station called | L'aviation a une seule heure commune.
~ hours and minutes in 12-hour format | On utilise les 24 heures.
e « Estimating Dijon at four five » : à la minute 45 de l'heure en cours ou suivante.
? Une heure commune à tous supprime les conversions. Les minutes suffisent souvent, car une estimée est à moins d'une heure.
! UTC, et l'heure complète si on peut se tromper.
v b | An estimate of 0920 UTC, given at 0905 UTC with no risk of confusion, is spoken as:
+ two zero
~ twenty past nine | Langage courant, à éviter.
~ zero nine | On donnerait l'heure sans les minutes.
~ nine twenty zulu time local | Contradictoire.
e Deux chiffres pour les minutes. Au moindre doute : « zero niner two zero ».
# co10 | 04 | The radiotelephony distress signal and its meaning are:
+ MAYDAY, grave and imminent danger requiring immediate assistance
~ PAN PAN, grave and imminent danger requiring immediate assistance | PAN PAN est l'urgence, un degré en dessous.
~ MAYDAY, concern for safety without need for immediate assistance | C'est la définition de l'urgence.
~ SECURITE, a navigation warning | Signal maritime, pas aéronautique.
e De préférence trois fois, sur la fréquence en cours.
? Deux degrés pour doser les moyens. MAYDAY arrête tout le reste. PAN PAN donne la priorité sur tout sauf un MAYDAY.
- 121,5 MHz : seulement si le contact en cours échoue. Changer de fréquence en pleine urgence coûte du temps.
- Message : station, indicatif, nature, intentions, position, niveau et cap.
! Danger immédiat : MAYDAY. Souci sérieux : PAN PAN. Hésitation : MAYDAY, on peut toujours annuler.
@ detresse
v b | A passenger is seriously ill, the aircraft is fully serviceable. The appropriate prefix is:
+ PAN PAN, spoken three times
~ MAYDAY, spoken three times | Réservé au danger grave et immédiat. Il serait accepté si la vie est menacée à très court terme.
~ no prefix, only a request | Tu n'aurais aucune priorité.
~ PAN PAN MEDICAL in every case | Ce signal protège les transports sanitaires.
e L'avion va bien, une personne non : urgence.
v c | The first distress call should normally be made on:
+ the frequency in use at the time
~ 121.5 MHz in all cases | Si on t'entend déjà, reste.
~ the company frequency | Elle n'a pas de moyens de secours.
~ any HF frequency | Seulement si c'est la fréquence utilisée.
e Le contrôleur te connaît déjà et te voit peut-être au radar.
# co11 | 04 | The aircraft in distress, or the station controlling the traffic, imposes silence by saying:
+ STOP TRANSMITTING, MAYDAY
~ BREAK BREAK | Sépare des messages à des avions différents sur une fréquence chargée.
~ SILENCE PLEASE | Pas une expression standard.
~ DISREGARD ALL | N'existe pas.
e Adressé à tous ou à une seule station gênante.
? Une fréquence encombrée peut empêcher de secourir l'avion. Le silence est donc une obligation pour les autres, sauf s'ils peuvent aider.
- Fin : la station annonce « distress traffic ended ».
- L'avion annule lui-même : « cancel distress ».
! STOP TRANSMITTING au début, DISTRESS TRAFFIC ENDED à la fin.
v b | You hear a MAYDAY that the ground station does not acknowledge. You should:
+ acknowledge it if appropriate and relay the message
~ continue normal communications | Interdit pendant un trafic de détresse.
~ change frequency and inform nobody | L'avion resterait seul.
~ switch on your own ELT | Cela brouillerait la recherche.
e Relais : dis clairement que tu n'es pas toi-même en détresse. Exemple : « MAYDAY relay ».
# co12 | 05 | Your receiver has failed but the transmitter may work. You should transmit messages preceded by:
+ TRANSMITTING BLIND DUE TO RECEIVER FAILURE
~ MAYDAY RELAY | Il sert à relayer la détresse d'un autre.
~ TRANSMITTING BLIND, once only | Il faut répéter le message en entier.
~ UNABLE RECEIVER | Pas une expression standard.
e Répète tout le message, et annonce l'heure de la prochaine émission.
? Tu ne sais pas si on t'entend. Tes comptes rendus aident donc le contrôleur sans que tu en aies la preuve.
- Avant de conclure à une panne : volume, squelch, bonne fréquence, casque, autre poste, fréquence précédente, 121,5 MHz, autres avions.
- Code 7600 en IFR. En IFR avec poursuite en VMC : 7601, selon les règles européennes de 2025.
! Émettre deux fois, annoncer l'heure de la suivante.
v b | Before setting code 7600, the crew should first:
+ check volume, frequency, headset and try the previous frequency
~ descend to the minimum altitude | Aucune descente immédiate n'est demandée.
~ leave controlled airspace | Impossible sans clairance en IFR.
~ declare MAYDAY blind | Une panne radio seule n'est pas une détresse.
e La cause la plus banale est un bouton ou une fréquence mal réglée.
v c | An IFR aircraft in VMC with a radio failure, before May 2025, squawked 7600. If it now decides to continue in VMC and land at the nearest suitable aerodrome, SERA prescribes:
+ 7601
~ 7600 | Il indique désormais une poursuite selon le profil IFR.
~ 7700 | Pas une urgence en soi.
~ 2000 | Code sans rapport avec la panne.
e L'application varie selon les pays : regarde l'AIP.
# co13 | 05 | CPDLC messages differ from voice because:
+ they are exchanged as text, and voice read-back is normally not required
~ they are used only on the ground | Usage surtout en route et océanique.
~ they always need a voice read-back | Pas sauf demande de l'organisme.
~ they are faster in an emergency | La voix reste préférée dans l'urgence et près du sol.
e Réponse par WILCO, UNABLE, STANDBY, ROGER, AFFIRM, NEGATIVE.
? Le texte supprime les erreurs d'écoute et libère la fréquence. En échange, les autres n'entendent plus tes clairances, et la réponse prend plus de temps.
- Connexion : code à quatre lettres du centre, par exemple EGGX. CURRENT DATA AUTHORITY : le centre qui a la main.
- En cas de désaccord entre voix et liaison : clarifier par la voix.
! Lis le message à deux avant de répondre WILCO.
v b | An urgent instruction in high workload close to the ground should be passed by:
+ voice
~ CPDLC | Délai de lecture et de réponse.
~ ACARS company message | Pas un canal de contrôle.
~ light signals | Seulement en cas de panne radio à vue.
e La voix pour le temps, le texte pour la précision.
# co14 | 05 | SELCAL is useful in oceanic HF operations because it:
+ alerts the crew by a chime so that they need not listen continuously
~ improves the readability of HF | Le bruit reste le même.
~ encrypts the conversation | Aucun chiffrement.
~ replaces position reports | Il appelle, il ne transmet rien d'autre.
e Code de quatre lettres, soit deux paires de tonalités. Il se vérifie au premier contact.
? La HF est fatigante à écouter pendant des heures. Le système reconnaît les tonalités de ton avion et sonne au poste.
- Vérifier le SELCAL à l'entrée de chaque centre HF. S'il échoue, il faut veiller à l'oreille.
! SELCAL : quelqu'un t'appelle.
v b | If the SELCAL check fails on first contact with the HF station, the crew must:
+ maintain a continuous listening watch
~ return to the departure aerodrome | Le SELCAL n'est pas indispensable au vol.
~ squawk 7600 | La radio fonctionne.
~ use only VHF | Pas de couverture VHF au milieu de l'océan.
e Un pilote écoute en permanence.
# co15 | 06 | VHF communication range is limited mainly by:
+ line of sight, hence aircraft height
~ the time of day | C'est le cas de la HF.
~ sunspot activity | Elle touche la HF par l'ionosphère.
~ ground conductivity | Elle compte pour les ondes de surface, en basse fréquence.
e À FL350, environ 230 NM. À 1 000 ft, environ 39 NM.
? Les ondes au-dessus de 30 MHz traversent l'ionosphère sans revenir. Elles ne suivent pas la surface non plus. Reste la ligne droite.
- Bande aéronautique VHF voix : 118 à 137 MHz, modulation d'amplitude. Deux émissions en même temps donnent un sifflement, ce qui alerte.
! Monter pour mieux entendre.
@ portee
v b | You lose contact with a distant VHF station at low altitude. The most effective action is to:
+ climb, if possible
~ increase the volume | Il n'y a pas de signal à amplifier.
~ turn away from the station | Tu t'en éloignes encore.
~ wait for the night | Aucun effet sur la VHF.
e La portée croît avec la racine de la hauteur : quatre fois plus haut, deux fois plus loin.
# co16 | 06 | VOLMET broadcasts provide:
+ meteorological information for several aerodromes, for aircraft in flight
~ take-off clearances for one aerodrome | Une diffusion ne donne pas de clairance.
~ arrival and departure information for one aerodrome | C'est l'ATIS.
~ NOTAM for a whole region | Ce n'est pas sa fonction.
e ATIS : un aérodrome. VOLMET : plusieurs, surtout des METAR et des TAF.
? Diffuser en boucle évite que chaque équipage demande la même chose au contrôleur.
- ATIS : mis à jour à chaque changement notable, désigné par une lettre. Au premier contact, annonce la lettre reçue et le QNH si demandé.
! ATIS avec une lettre, VOLMET pour choisir où aller.
v b | On first contact with approach, you should state regarding the ATIS:
+ the identification letter of the information received
~ the time at which you listened | La lettre suffit et évite toute erreur.
~ the entire content | Inutile, le contrôleur l'a.
~ nothing | Il devrait alors te relire les informations.
e Si la lettre est ancienne, il te donne la nouvelle.
# co17 | 03 | An IFR departure clearance includes the clearance limit, route, level and:
+ SSR code, and any other necessary instructions
~ the wind at destination | Donnée météo, pas une clairance.
~ the authorisation to take off | Une clairance de route n'autorise jamais le décollage.
~ the names of the crew | Sans objet.
e Mémo CRAFT : limite, route, altitude, fréquence, transpondeur.
? L'ordre est toujours le même pour que tu puisses préparer ta feuille avant d'écouter. Écris des abréviations, puis collationne en entier.
- « Cleared to… » : limite de clairance. Pas de clairance au-delà sans nouvelle autorisation.
! CRAFT : clearance limit, route, altitude, frequency, transponder.
v b | Your readback of an en-route clearance is acknowledged by "READBACK CORRECT". You are now authorised to:
+ nothing more than before on the ground: await start-up, taxi and take-off clearances
~ taxi to the runway | Il faut une clairance de roulage.
~ line up | Il faut une instruction de la tour.
~ take off within 5 minutes | Il faut une autorisation de décollage.
e La clairance décrit le vol après le décollage. Chaque mouvement au sol demande la sienne.
# co18 | 03 | "GO AROUND" from the tower on short final requires you to:
+ start the missed approach at once and then report going around
~ ask for the reason first | On agit, on demandera après.
~ continue if the runway looks clear | L'instruction prime, sauf danger à l'exécuter.
~ make one more orbit on final | Un tour à basse hauteur est dangereux.
e Réponse brève : « going around », plus l'indicatif, quand l'avion est stabilisé en montée.
? Le contrôleur voit peut-être un véhicule que tu ne vois pas. L'ordre des tâches reste : piloter, naviguer, communiquer.
! Gaz, assiette, configuration, puis radio.
v b | When the pilot decides alone to discontinue an approach, the standard phrase is:
+ GOING AROUND
~ MISSED IT | Langage courant.
~ OVERSHOOTING | Ancien terme, qui n'est plus standard.
~ CLIMBING OUT | Ne dit pas que l'approche est interrompue.
e Le contrôleur protège alors la trajectoire d'approche interrompue.
`);
