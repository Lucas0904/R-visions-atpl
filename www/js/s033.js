// 033 Préparation et suivi du vol : questions, exercices et leçons.
ATPL.subject('033','Préparation du vol','Flight planning and monitoring',120,42,{
'01':'Préparation VFR','02':'Préparation IFR','03':'Carburant','04':'Préparation avant le vol','05':'Plan de vol OACI','06':'Suivi et replanification'});
{
const{ri,pick,n,fr}=ATPL.h,{T:t0,L:l0,badge}=ATPL.fig,I='#1d1a16',B='#1c5fc4',R='#c0251b',V='#2a7a3b',M='#8a5526',G=(...a)=>ATPL.gen('033',...a);
const T=(x,y,s,o={})=>t0(x,y,s,{f:I,s:12,...o}),L=(a,b,c=I,w=2,x='')=>l0(a,b,c,w,x);
const S=(w,h,b,l)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${l}" style="max-width:560px"><rect width="${w}" height="${h}" rx="12" fill="#f6f1e4"/>${b}</svg>`;
G('gfp1','03','img','Où se place chaque carburant',()=>{const N={A:['trip fuel','du décollage à l\'atterrissage à destination'],B:['alternate fuel','de la remise de gaz à destination jusqu\'à l\'atterrissage au dégagement'],C:['final reserve fuel','30 minutes d\'attente à 1 500 ft pour un avion à turbine, encore à bord à l\'atterrissage']},k=pick(['A','B','C']);
 return{fig:S(400,210,`<rect y="180" width="400" height="30" fill="${M}"/><path d="M20 180L80 60H190L240 172" fill="none" stroke="${B}" stroke-width="3.5"/><path d="M240 172L270 104H310L340 140" fill="none" stroke="${V}" stroke-width="3.5"/><path d="M340 140h28a10 10 0 0 1 0 20h-28a10 10 0 0 1 0-20" fill="none" stroke="${R}" stroke-width="3.5"/>${T(240,200,'Destination',{f:'#fff'})}${T(352,200,'Alternate',{f:'#fff'})}${T(24,200,'Departure',{f:'#fff',a:'start'})}${badge('A',134,60)}${badge('B',290,104)}${badge('C',354,126)}`,'Vertical profile of a flight with an alternate'),q:`Which part of the profile is covered by the ${N[k][0]}?`,letters:['A','B','C'],ok:k,ex:`${k} : ${N[k][0]}, ${N[k][1]}.`}});
G('gfp2','06','img','PET et PSR sur la route',()=>{const D=1200,H=pick([360,380,400]),O=pick([440,460,480]),E=pick([4,4.5]),e=D*H/(O+H),p=E*O*H/(O+H),k=pick([0,1]),x=d=>30+d/D*340,far=Math.abs(x(p)-x(e))<34;const pp=Math.min(p,D-60),pts=[x(e),far?x(e)+60:x(pp),x(300)];
 return{fig:S(400,130,`${L([30,70],[370,70],B,4)}${T(30,98,'A')}${T(370,98,'B')}${T(200,24,`A to B ${n(D)} NM. GS out ${O} kt, GS home ${H} kt`)}${T(200,118,'Endurance is known')}${L([x(600),60],[x(600),80],I,2)}${T(x(600),52,'midpoint')}`,'Route line from A to B'),q:k?`Where does the point of equal time lie, relative to the midpoint?`:'If the ground speed home falls, the point of equal time moves:',o:k?['before the midpoint, closer to A','beyond the midpoint, closer to B','exactly at the midpoint','it depends on the endurance']:['closer to A','closer to B','nowhere, it depends only on distance','to the destination'],
 ex:`PET = [[D × H|O + H]] = [[${n(D)} × ${H}|${O+H}]] = ${n(e)} NM de A. ${k?`La moitié est à ${D/2} NM. Le PET se déplace face au vent : ici le retour est freiné par le vent, donc il est plus près de A.`:'Avec un retour plus lent, il faut faire demi-tour plus tôt pour garder des temps égaux.'}`}});
G('gfp3','06','calc','Point d\'égal temps',()=>{const D=ri(800,2400,100),t=ri(420,480,10),w=ri(-60,60,20)||20,O=t+w,H=t-w,v=D*H/(O+H);return{q:`Distance A to B ${n(D)} NM, TAS ${t} kt, ${Math.abs(w)} kt ${w>0?'tailwind':'headwind'} outbound. How far from A is the point of equal time?`,num:v,tol:4,unit:'NM',ex:`Vitesse sol aller O : ${t} ${w>0?'+':'−'} ${Math.abs(w)} = ${O} kt. Retour H : ${H} kt.\nPET = [[D × H|O + H]] = [[${n(D)} × ${H}|${O+H}]] = ${n(v)} NM.\nContrôle : ${fr(v/H,2)} h pour revenir, ${fr((D-v)/O,2)} h pour continuer.`}});
G('gfp4','06','calc','Point de retour sûr',()=>{const E=pick([4,5,6,7]),t=ri(400,480,20),w=ri(20,60,20),O=t+w,H=t-w,v=E*O*H/(O+H);return{q:`Safe endurance ${E} h, TAS ${t} kt, ${w} kt tailwind outbound. How far from departure is the point of safe return?`,num:v,tol:5,unit:'NM',ex:`Vitesses sol : aller ${O} kt, retour ${H} kt.\nTemps jusqu'au PSR = [[E × H|O + H]] = [[${E} × ${H}|${O+H}]] = ${fr(E*H/(O+H),3)} h.\nDistance = temps × ${O} = ${n(v)} NM.`}});
G('gfp5','03','calc','Carburant minimal au départ',()=>{const f=ri(2400,3000,200),h=pick([1.5,2,2.5,3]),tr=f*h,c=Math.max(tr*.05,f*.8/12),al=ri(900,1500,100),hold=f*.8,fr0=hold/2,tx=200,v=tx+tr+c+al+fr0;return{q:`Jet. Taxi 200 kg, trip ${n(tr)} kg, alternate ${n(al)} kg, holding fuel flow at 1 500 ft ${n(hold)} kg/h. Basic fuel scheme, no additional or extra fuel. Calculate the minimum block fuel.`,num:v,tol:15,unit:'kg',ex:`Contingence : 5 % du délestage = ${n(tr*.05)} kg, ou 5 min d'attente = ${n(hold/12)} kg. On garde la plus grande : ${n(c)} kg.\nRéserve finale, 30 min : [[${n(hold)}|2]] = ${n(fr0)} kg.\nTotal : 200 + ${n(tr)} + ${n(c)} + ${n(al)} + ${n(fr0)} = ${n(v)} kg.`}});
G('gfp6','06','calc','Contrôle du carburant en vol',()=>{const d=ri(400,900,50),g=ri(420,480,10),r=ri(7400,9800,200),f=ri(2200,2800,100),v=r-d/g*f;return{q:`Overhead a waypoint you have ${n(r)} kg. Distance to destination ${d} NM, ground speed ${g} kt, fuel flow ${n(f)} kg/h. What fuel is expected on arrival?`,num:v,tol:25,unit:'kg',ex:`Temps restant : [[${d}|${g}]] = ${fr(d/g,2)} h.\nCarburant à brûler : ${fr(d/g,3)} × ${n(f)} = ${n(d/g*f)} kg.\nÀ l'arrivée : ${n(r)} − ${n(d/g*f)} = ${n(v)} kg. Compare avec dégagement plus réserve finale.`}});
G('gfp7','01','calc','Descente : début et taux',()=>{const h=ri(200,360,10),l=ri(20,60,10)*1,dh=(h-l)*100,v=dh/1000*3;return{q:`You cruise at FL${h} and must be at FL${String(l).padStart(3,'0')} at a fix. Using a 3° path (3 NM per 1 000 ft), how far before the fix must you start down?`,num:v,tol:1.5,unit:'NM',ex:`Hauteur à perdre : ${h} − ${l} = ${h-l}, soit ${n(dh)} ft.\nDistance : [[${n(dh)}|1 000]] × 3 = ${n(v)} NM.\nAjoute environ 1 NM par 10 kt à perdre et corrige du vent arrière.`}});
G('gfp8','01','calc','Conversion de carburant',()=>{const g=ri(40,120,10),r=.72,v=g*3.785*r;return{q:`${g} US gallons of AVGAS, density 0.72 kg/L. What is the mass?`,num:v,tol:2,unit:'kg',ex:`Volume : ${g} × 3,785 = ${fr(g*3.785)} L.\nMasse : ${fr(g*3.785)} × 0,72 = ${n(v)} kg.`}});
}
ATPL.bloc('033',String.raw`
# fp01 | 03 | Under the basic fuel scheme, contingency fuel is the higher of:
+ 5% of the planned trip fuel, or 5 minutes holding at 1 500 ft above the destination
~ 3% of the trip fuel, or 15 minutes holding at the destination | 3 % est possible avec un aérodrome de dégagement en route bien placé. Les 15 minutes relèvent du carburant additionnel sans dégagement.
~ 10% of the trip fuel, or 30 minutes holding at 1 500 ft | 30 minutes à 1 500 ft, c'est la réserve finale d'un avion à turbine.
~ 5% of the block fuel, or 5 minutes at cruise altitude | Le pourcentage porte sur le délestage, et l'attente se calcule à 1 500 ft en atmosphère standard.
e Vol court : les 5 minutes dominent. Vol long : les 5 % dominent.
? La contingence couvre les écarts qu'on ne peut pas prévoir : vent, niveau, routage, consommation. Ces écarts grandissent avec la longueur du vol, d'où un pourcentage. Sur un vol court, ce pourcentage serait minuscule, d'où le plancher de 5 minutes.
- Délestage, trip fuel : du décollage à l'atterrissage. Block fuel : tout le carburant à bord au départ du parking.
! 5 % ou 5 minutes, la plus grande. On peut l'utiliser dès le départ du vol.
# fp02 | 03 | The final reserve fuel for a turbine aeroplane is the fuel to fly for:
+ 30 minutes at holding speed at 1 500 ft above the aerodrome
~ 45 minutes at holding speed at 1 500 ft above the aerodrome | 45 minutes concernent les moteurs à pistons.
~ 30 minutes at cruise speed at the optimum altitude | La consommation y serait différente. La règle fixe l'attente à 1 500 ft en conditions standard.
~ 15 minutes at 1 500 ft above the aerodrome | 15 minutes s'ajoutent quand aucun dégagement à destination n'est emporté.
e Calculée avec la masse estimée à l'arrivée au dégagement, ou à destination sans dégagement.
? C'est la dernière protection. Le plan est construit pour que l'avion se pose avec cette quantité intacte. L'entamer signifie que toutes les marges sont épuisées : c'est une situation de détresse.
! Turbine 30 minutes, pistons 45 minutes. Se poser avec moins : MAYDAY FUEL.
# fp03 | 06 | The crew declares "MINIMUM FUEL". This means that:
+ they are committed to land at a specific aerodrome, and any further delay may lead to landing with less than final reserve
~ they need priority and immediate landing | Ce message n'est pas une urgence et ne donne pas de priorité. Il informe l'ATC.
~ they are already below final reserve fuel | Dans ce cas, le message est MAYDAY MAYDAY MAYDAY FUEL.
~ they have decided to divert to the alternate | Au contraire, il ne reste plus qu'un aérodrome possible.
e Information à l'ATC. L'étape suivante est MAYDAY FUEL.
? L'ATC ne connaît pas ton carburant. Ce message permet au contrôleur de te dire le délai réel et d'éviter d'en ajouter. Si le calcul montre un atterrissage sous la réserve finale, la détresse est obligatoire et donne la priorité.
! MINIMUM FUEL : plus de marge pour un retard. MAYDAY FUEL : je me poserai sous la réserve finale.
# fp04 | 03 | A flight may be planned without a destination alternate, under the basic scheme, when flight time is 6 hours or less and:
+ two separate runways are usable and the weather meets the required ceiling and visibility from 1 hour before to 1 hour after ETA
~ the destination has a single runway with a category III ILS | La précision de l'approche ne protège pas contre une piste bloquée.
~ the TAF gives CAVOK for ETA only | La fenêtre d'une heure avant et après est exigée, et la seconde piste aussi.
~ 45 minutes of extra fuel are carried | Le carburant seul ne remplace pas les deux conditions. Sans dégagement, il faut 15 minutes additionnelles à 1 500 ft.
e Plafond d'au moins 2 000 ft ou 500 ft au-dessus de la hauteur de manœuvre à vue, visibilité d'au moins 5 km.
? Le dégagement protège de deux risques : la météo et la perte de la piste. On ne peut s'en passer que si les deux sont couverts autrement.
- Pistes séparées : deux surfaces telles qu'une piste bloquée n'empêche pas d'utiliser l'autre, chacune avec sa propre approche.
! 6 heures, deux pistes, une heure avant et après, 2 000 ft et 5 km, plus 15 minutes de carburant.
# fp05 | 03 | Additional fuel is planned when the other fuel would not cover:
+ an engine failure or a pressurisation failure at the most critical point of the route
~ longer taxi times at a busy airport | C'est à prévoir dans le carburant de roulage.
~ a request by the commander for more fuel | C'est le carburant discrétionnaire, décidé par le seul commandant.
~ unexpected winds in cruise | La contingence couvre ces écarts.
e Il doit permettre de descendre, rejoindre un aérodrome, attendre 15 minutes à 1 500 ft et se poser.
? Une dépressurisation oblige à descendre vers 10 000 ft, où un réacteur consomme bien plus par NM. Au milieu d'une zone sans aérodrome, le carburant normal peut ne plus suffire. On vérifie donc le cas le plus défavorable au point le plus éloigné.
! Contingence : imprévu ordinaire. Additionnel : panne au pire endroit. Extra : retard prévu. Discrétionnaire : choix du commandant.
# fp06 | 03 | With a destination alternate that has a type B approach (for example ILS category I), the basic scheme planning minima are:
+ DA/H + 200 ft and RVR/VIS + 800 m
~ the published landing minima | Ces minimums servent en vol, au moment d'approcher. À la préparation, on prend une marge.
~ DA/H + 400 ft and RVR/VIS + 1 500 m | C'est la ligne des approches de type A et des manœuvres à vue.
~ a ceiling of 1 000 ft and 3 km for every approach | Les minimums dépendent de l'approche disponible, pas d'une valeur unique.
e Type A ou manœuvre à vue : + 400 ft et + 1 500 m.
? La prévision peut se tromper, et le dégagement est ton dernier choix. Les minimums de préparation ajoutent donc une marge aux minimums d'atterrissage, plus grande quand l'approche est moins précise.
- Type B : approche avec une hauteur de décision sous 250 ft. Type A : minimum à 250 ft ou au-dessus.
! Type B : 200 et 800. Type A : 400 et 1 500. Vérifie la fenêtre d'une heure avant et après l'arrivée prévue.
# fp07 | 03 | A company plans "decision point" reduced contingency fuel (RCF). The purpose is to:
+ carry contingency only for the leg after the decision point, and land short if the fuel is insufficient there
~ remove the final reserve fuel | La réserve finale n'est jamais supprimée.
~ fly without any alternate aerodrome | Un aérodrome accessible depuis le point de décision reste nécessaire.
~ fly a shorter route above cost index 0 | Le cost index ne modifie pas la règle de contingence.
e Destination 1 est l'objectif commercial, destination 2 l'escale si le compte n'y est pas.
? Si le début du vol se passe comme prévu, la contingence non utilisée suffit pour la fin. Au point de décision, on compare le carburant réel au besoin réel. On transporte ainsi moins de carburant, donc on en brûle moins.
! Au point de décision, c'est un calcul, pas une impression : carburant suffisant pour destination 1, sinon destination 2.
# fp08 | 02 | Flying IFR in a semicircular level system with RVSM, a flight on a magnetic track of 090° may use:
+ FL350
~ FL340 | Niveau pair : il correspond aux routes de 180° à 359°.
~ FL360 | Niveau pair aussi, réservé à l'autre sens.
~ FL355 | Les niveaux VFR en +500 ft n'existent pas à cette altitude, le VFR y est exclu sauf autorisation.
e 000° à 179° : impairs. 180° à 359° : pairs.
? Séparer les sens par niveau évite les croisements face à face, les plus rapides. En RVSM, de FL290 à FL410, l'écart est de 1 000 ft. Au-dessus de FL410, il repasse à 2 000 ft, donc les niveaux est sont 450, 490.
- RVSM : exige deux altimètres principaux, un pilote automatique avec tenue d'altitude, une alarme d'écart et un transpondeur à report d'altitude.
! Est impair, Ouest pair. Certains pays, dont la France, l'Italie et l'Espagne, utilisent un partage nord et sud : vérifie l'AIP.
# fp09 | 02 | The minimum sector altitude (MSA) published on an approach chart gives:
+ 1 000 ft obstacle clearance within 25 NM of the reference facility
~ 2 000 ft clearance along the airway | C'est la logique d'une altitude minimale en route en zone montagneuse.
~ guaranteed reception of navigation aids within 25 NM | L'altitude protège des obstacles. La réception n'est pas garantie.
~ 300 ft clearance in the visual manoeuvring area | Cette marge, propre à chaque catégorie, concerne la manœuvre à vue.
e Altitude d'urgence par secteurs, autour d'un VOR, d'un NDB ou d'un point RNAV.
? L'air froid rend l'altitude vraie plus basse que l'altitude indiquée : la marge de 1 000 ft peut fondre. Une correction de température est nécessaire par grand froid.
! MSA : 25 NM, 1 000 ft, aucune garantie de réception ni d'approche.
# fp10 | 02 | A grid MORA of 87 on an en-route chart means:
+ 8 700 ft, giving clearance over terrain and structures inside the grid square
~ FL87 with 1013 hPa set | Les MORA sont des altitudes par rapport au niveau moyen de la mer, pas des niveaux de vol.
~ 870 ft above the highest obstacle | La valeur s'exprime en centaines de pieds et n'est pas une hauteur.
~ the lowest level with VOR reception | Ce serait une MEA, qui garantit signal et marge sur une route donnée.
e Marge usuelle : 1 000 ft jusqu'à un relief de 5 000 ft ou 6 000 ft selon l'éditeur, 2 000 ft au-dessus.
? La MORA de grille répond à une seule question : à quelle altitude puis-je descendre ici sans toucher le sol, même hors route ? C'est la valeur à regarder avant une descente d'urgence.
- MEA : signal et marge sur la route. MOCA : marge sur la route, sans signal garanti partout. MORA : marge élargie autour de la route ou dans la case.
! En dépressurisation sur le relief : grille MORA avant 10 000 ft.
# fp11 | 05 | In item 8 of the ICAO flight plan, the letter Y means that the flight:
+ starts under IFR and then changes to VFR
~ starts under VFR and then changes to IFR | C'est la lettre Z.
~ is IFR for the whole flight | C'est la lettre I.
~ is VFR for the whole flight | C'est la lettre V.
e Avec Y ou Z, le point de changement de règles s'écrit dans la route, à l'item 15.
? L'ATC et le système de gestion des flux doivent savoir où commence et finit la partie IFR, car seule cette partie est soumise aux séparations IFR et aux créneaux.
- Le second caractère donne le type de vol : S régulier, N non régulier, G aviation générale, M militaire, X autre.
! Y : IFR d'abord. Z : VFR d'abord.
# fp12 | 05 | In item 15, "N0450F350" means:
+ TAS 450 kt at flight level 350
~ ground speed 450 kt at flight level 350 | L'item 15 demande la vitesse vraie. La vitesse sol dépend du vent du jour.
~ indicated airspeed 450 kt at flight level 350 | Une telle vitesse indiquée dépasserait VMO à cette altitude.
~ TAS 450 km/h at 35 000 metres | K précède une vitesse en km/h, et S ou M un niveau en mètres.
e N suivi de quatre chiffres pour les nœuds, M suivi de trois chiffres pour le Mach, par exemple M078.
? L'ATC calcule les heures estimées avec cette vitesse vraie et son propre vent. Une vitesse fausse décale toutes les estimées et l'occupation des secteurs.
! N = nœuds, K = km/h, M = Mach. F = niveau de vol, A = altitude en centaines de pieds, VFR = sans niveau précis.
# fp13 | 05 | In item 16, the total estimated elapsed time (EET) for an IFR flight is the time from:
+ take-off to overhead the designated point from which the approach procedure starts
~ off-block to on-block | Le roulage n'est pas compris. L'heure de départ du parking figure à l'item 13.
~ take-off to engine shutdown | Le calcul s'arrête au début de la procédure d'approche en IFR.
~ off-block to touchdown | L'item 13 donne l'heure bloc. L'EET commence au décollage.
e En VFR : jusqu'à la verticale de l'aérodrome de destination.
? Cette durée sert à déclencher l'alerte : si l'avion n'arrive pas, les services savent à partir de quand s'inquiéter. Elle sert aussi en cas de panne radio.
! Item 13 : heure estimée de départ du parking. Item 16 : durée depuis le décollage.
# fp14 | 05 | A flight that may be subject to air traffic flow management shall have its flight plan filed at least:
+ 3 hours before EOBT
~ 60 minutes before EOBT | C'est le délai général, sans mesure de régulation du trafic.
~ 30 minutes before EOBT | 30 minutes est le retard à partir duquel un vol contrôlé doit modifier son plan de vol.
~ 24 hours before EOBT | On peut déposer plusieurs jours avant, au plus 120 heures, mais ce n'est pas un minimum.
e Dépôt en vol : au moins 10 minutes avant le point d'entrée en espace contrôlé.
? Le gestionnaire du réseau compare la demande et la capacité de chaque secteur. Il lui faut les plans tôt pour répartir les créneaux sans bloquer les avions en l'air.
- CTOT : heure de décollage calculée. La tolérance usuelle va de 5 minutes avant à 10 minutes après.
! 3 h avec régulation, 60 min sinon. Retard de plus de 30 min en vol contrôlé : message de retard. Pour l'IFR en Europe, dès 15 min au Network Manager.
# fp15 | 05 | The fuel endurance and the number of persons on board appear in:
+ item 19, supplementary information
~ item 18, other information | L'item 18 contient les codes PBN, RMK, DOF, EET, etc.
~ item 10, equipment and capabilities | L'item 10 décrit l'équipement radio, de navigation et de surveillance.
~ item 16, destination and alternates | L'item 16 contient destination, durée estimée et dégagements.
e L'item 19 n'est pas transmis avec le plan : il est gardé et demandé en cas de recherche.
? Ces données ne servent qu'aux secours : combien de personnes, quelle durée de vol possible, quels équipements de survie et quelles couleurs chercher.
! Item 18 : pour le contrôle et la navigation. Item 19 : pour les secours.
# fp16 | 04 | A NOTAM valid from an AIRAC date concerns information that:
+ was published in advance on a fixed 28-day cycle
~ was published without notice because of an emergency | Un changement urgent paraît en NOTAM ordinaire, sans attendre le cycle.
~ is permanent and will never appear in the AIP | L'information permanente rejoint justement l'AIP par amendement.
~ only concerns meteorology | L'AIRAC concerne l'information aéronautique, comme les routes et procédures.
e AIRAC : dates communes au monde entier, tous les 28 jours.
? Les bases de données des FMS et les cartes doivent changer en même temps partout. Sinon, deux avions suivraient deux versions de la même procédure. D'où une date commune et un préavis de plusieurs semaines.
- NOTAM : information urgente ou temporaire. Supplément d'AIP : changement temporaire de longue durée, ou texte et graphiques longs.
! Vérifie la validité de la base du FMS et relis les NOTAM des aérodromes de dégagement aussi.
# fp17 | 04 | When reading a TAF for alternate planning, a TEMPO group giving visibility below the planning minima because of showers:
+ may be treated as transient and disregarded under the operator's criteria
~ must always be treated as prevailing | La règle distingue les phénomènes passagers, comme les averses, et les phénomènes persistants, comme le brouillard.
~ is never relevant to the crew | L'équipage doit au moins prévoir l'attente ou le retard que cela peut causer.
~ means that the alternate is closed | Un TAF prévoit la météo, pas l'ouverture de l'aérodrome.
e Un phénomène persistant en TEMPO, comme brume ou brouillard, se prend en compte.
? Une averse passe en quelques minutes : on peut attendre qu'elle s'éloigne. Un brouillard temporaire peut s'installer. L'application des groupes d'évolution suit un tableau du manuel d'exploitation.
! BECMG vers mieux : compte à la fin de la période. BECMG vers pire : compte dès le début. TEMPO : selon que le phénomène est bref ou durable.
# fp18 | 04 | The en-route wind forecast shows a jet core at FL390 on a westbound flight. The best action is usually to:
+ compare several levels and routes, as a lower level with less headwind can burn less fuel
~ always fly the optimum altitude | Elle est optimale sans vent. Un gradient de vent peut effacer l'avantage.
~ always climb above the jet, whatever the mass | L'altitude maximale et la marge au tremblement peuvent l'interdire, et la traînée augmente au-dessus de l'optimum.
~ fly faster than MMO to reduce the time in the wind | MMO est une limite certifiée.
e On compare le rayon d'action spécifique au sol pour chaque niveau.
= Distance sol par kg = [[TAS ± vent|débit]]. Un écart de 4 000 ft sous l'optimum coûte environ 5 % de carburant. Vers 450 kt de vitesse sol, 25 kt de vent en moins suffisent à le compenser.
! Vent de face : descends s'il diminue franchement. Vent arrière : cherche le cœur du jet, en évitant sa zone de cisaillement.
# fp19 | 01 | On a VFR leg you plan 12 minutes for 24 NM, and take 15 minutes. If conditions stay the same, the next 32 NM will take:
+ 20 minutes
~ 16 minutes | C'est le temps prévu à 120 kt. Le vent réel t'en donne moins.
~ 18 minutes | Tu as ajouté 3 minutes de retard fixe, mais le retard dépend de la distance.
~ 24 minutes | Ce serait une vitesse sol de 80 kt.
e Vitesse sol réelle : 24 NM en 15 minutes, soit 96 kt.
= Vitesse sol = [[24 × 60|15]] = 96 kt. Temps suivant = [[32 × 60|96]] = 20 min.
? Le retard vient d'un vent différent de la prévision. Il agit sur chaque mille parcouru, donc le rapport des temps est constant : × [[15|12]].
! Méthode rapide : temps prévu × [[temps réel|temps prévu]] du tronçon précédent. 16 × 1,25 = 20.
# fp20 | 06 | At a waypoint the fuel remaining is below the operational flight plan value. The first correct step is to:
+ check the fuel used plus fuel remaining against the block fuel, to detect a leak
~ reduce speed immediately to the holding speed | Ralentir peut être utile, mais seulement après avoir compris la cause.
~ open the crossfeed to balance the tanks | En cas de fuite, ouvrir l'intercommunication viderait aussi le côté sain.
~ declare MAYDAY FUEL | Il faut d'abord calculer le carburant à l'arrivée et le comparer à la réserve finale.
e Carburant utilisé + restant = carburant au départ. Si la somme baisse, le carburant s'échappe.
? Le débitmètre mesure ce que le moteur brûle, la jauge ce qui reste. Une surconsommation augmente le premier et baisse le second : la somme reste juste. Une fuite baisse seulement la jauge. L'accident évité de l'A330 aux Açores, en 2001, vient d'un transfert vers un côté qui fuyait.
! Contrôle du carburant à intervalles réguliers. Déséquilibre inexpliqué : cherche la fuite avant de transférer.
# fp21 | 06 | The point of equal time (PET) between A and B depends on:
+ the distance and the ground speeds towards each aerodrome
~ the fuel on board | Le carburant intervient dans le point de retour sûr, pas dans le PET.
~ the TAS only, whatever the wind | Sans vent, il est toujours au milieu, quelle que soit la TAS. C'est le vent qui le déplace.
~ the length of the runways | Elle intervient dans le choix de l'aérodrome, pas dans le calcul.
e PET = [[D × H|O + H]] depuis le départ.
= Au PET, le temps de retour égale le temps pour continuer : [[x|H]] = [[D − x|O]]. En isolant x, on obtient x = [[D × H|O + H]]. H est la vitesse sol au retour, O la vitesse sol vers l'avant.
? En panne moteur, il faut prendre les vitesses sur un moteur, au niveau de vol correspondant. Pour un malade à bord, les vitesses normales.
! Le PET se déplace toujours face au vent, et le carburant ne le change pas.
# fp22 | 06 | Compared with still air, any constant wind along the route makes the distance to the point of safe return:
+ shorter
~ longer with a tailwind outbound | Le gain à l'aller est plus que perdu au retour, plus lent et donc plus long.
~ longer with a headwind outbound | Le raisonnement est le même dans l'autre sens.
~ unchanged | Les deux vitesses sol ne se compensent pas, car on passe plus de temps dans la plus lente.
e PSR = [[E × O × H|O + H]], maximal quand O = H.
= Avec O = V + w et H = V − w, le produit O × H vaut V² − w², tandis que O + H vaut toujours 2V. La distance vaut donc [[E × (V² − w²)|2V]] : le vent la réduit dans les deux cas.
- E : autonomie utilisable, réserves déduites.
! Tout vent réduit le rayon d'action aller et retour.
# fc01 | 03 | Which fuel is loaded at the sole discretion of the commander?
+ Discretionary fuel
~ Extra fuel | Il couvre des retards prévus ou une contrainte d'exploitation, et il est planifié par l'exploitant.
~ Additional fuel | Il est obligatoire quand le scénario de panne au point critique l'exige.
~ Contingency fuel | Elle est imposée par le schéma carburant.
e Les quantités obligatoires viennent d'abord, les choix à la fin.
? Chaque quantité couvre un risque différent. On ne compense pas l'une par l'autre à la préparation, mais en vol tout le carburant au-dessus de la réserve finale est utilisable selon la politique de l'exploitant.
! Roulage, délestage, contingence, dégagement, réserve finale, additionnel, extra, discrétionnaire.
# fc02 | 03 | With a suitably located fuel en-route alternate (fuel ERA), contingency fuel may be reduced to:
+ 3% of the trip fuel, but not less than 5 minutes holding at 1 500 ft
~ 0%, as the ERA replaces it | L'ERA réduit la contingence, elle ne la supprime pas.
~ 3% of the block fuel, with no lower limit | Le pourcentage porte sur le délestage, et le plancher de 5 minutes reste.
~ 10% of the trip fuel | Ce serait une augmentation, pas une réduction.
e L'aérodrome doit se trouver dans un cercle de rayon égal à 20 % de la distance totale.
? Le centre du cercle est sur la route, à 25 % de la distance totale avant la destination, ou à 20 % plus 50 NM si c'est plus loin. Un aérodrome placé là permet de se poser si la contingence a disparu.
! 3 % + aérodrome dans le cercle. Cette variante doit être prévue par l'exploitant.
# fc03 | 05 | On a controlled flight, ATC must be informed when the average TAS or Mach number differs from the flight plan by at least:
+ 10 kt TAS or Mach 0.02
~ 50 kt TAS or Mach 0.05 | À 480 kt, 50 kt d'écart font glisser l'estimée de 6 minutes par heure.
~ 2 kt TAS or Mach 0.005 | Un tel seuil serait franchi en permanence par de simples variations de température.
~ 30 kt TAS or Mach 0.10 | Mach 0,10 est un écart énorme pour un avion de ligne.
e La clairance fixe la trajectoire. Vitesse et estimées servent à la séparation.
? Sans radar, le contrôleur sépare des avions sur des estimées. Une erreur de quelques minutes peut supprimer toute la séparation longitudinale.
- L'ancienne règle parlait de 5 % de la vitesse vraie et de 3 minutes. Certaines banques de questions la citent encore.
! Depuis le 1er mai 2025 dans SERA : 10 kt ou Mach 0,02. Estimée : plus de 2 minutes d'écart.
# fc04 | 02 | Which altitude gives obstacle clearance and guarantees navigation signal coverage along a route?
+ MEA
~ MOCA | Elle garantit la marge d'obstacles, mais le signal seulement près de l'aide.
~ Grid MORA | Elle protège des obstacles dans une case, sans promesse de signal.
~ MSA | Elle vaut dans 25 NM autour d'un repère d'approche, sans garantie de réception.
e La MOCA ne garantit le signal que près de l'aide, 22 NM d'un VOR dans le système américain.
? Trois besoins différents : suivre la route, survoler les obstacles, sortir de la route sans risque.
! Dérive ou descente d'urgence hors route : c'est la MORA de grille qui protège.
# fc05 | 06 | What moves the point of equal time and the point of safe return?
+ PET: wind and distance. PSR: wind and safe endurance
~ PET: wind and safe endurance. PSR: wind and distance | Les deux sont inversés.
~ Both: safe endurance only | Le PET ne dépend pas du carburant.
~ Both: distance only | Le vent agit sur les deux, et le PSR ne dépend pas de la distance entre A et B.
e Le PET oublie le carburant, le PSR oublie la distance totale.
? Le PET répond à : où est le plus vite atteint ? Le PSR répond à : jusqu'où puis-je aller et encore revenir avec mes réserves ?
! Avant un long tronçon sans dégagement, calcule les deux : le PSR doit être au-delà du PET.
# gfp1
? Le délestage va du décollage à l'atterrissage à destination. Le dégagement commence à la remise de gaz. La réserve finale est l'attente au-dessus de l'aérodrome de dégagement, et elle doit rester à bord.
? La contingence n'apparaît pas : elle se répartit sur tout le vol selon les imprévus.
! Si tout se passe comme prévu, tu te poses à destination avec contingence, dégagement et réserve finale.
# gfp2
= [[x|H]] = [[D − x|O]] donne x = [[D × H|O + H]]. Sans vent, O = H et le point est au milieu.
? Avec un retour lent, il faut un trajet de retour plus court pour garder l'égalité des temps. Le point se rapproche donc du départ.
! Le PET se déplace face au vent.
# gfp3
= Au point cherché, temps de retour = temps restant : [[x|H]] = [[D − x|O]], donc x = [[D × H|O + H]].
- O : vitesse sol vers l'avant. H : vitesse sol vers l'arrière. Leur somme vaut deux fois la TAS quand le vent est le même.
? Contrôle rapide : avec un vent de face à l'aller, le résultat doit dépasser la moitié de la distance.
! C'est H, la vitesse de retour, qui est au numérateur. L'erreur classique est d'y mettre O.
# gfp4
= Aller et retour égalent l'autonomie : [[x|O]] + [[x|H]] = E. On met au même dénominateur : x = [[E × O × H|O + H]].
? Le temps jusqu'au point est [[E × H|O + H]]. Le retour est lent, donc on doit faire demi-tour avant la moitié du temps si l'aller est rapide.
! E est l'autonomie sans les réserves. La distance entre A et B n'intervient pas.
# gfp5
? Chaque ligne couvre un risque. La contingence se choisit entre 5 % du délestage et 5 minutes d'attente. La réserve finale est de 30 minutes pour un avion à turbine.
= Carburant pour 5 minutes = [[débit horaire|12]]. Pour 30 minutes = [[débit horaire|2]].
! Compare toujours les deux valeurs de contingence avant d'additionner.
# gfp6
= Temps = [[distance|vitesse sol]]. Carburant brûlé = temps × débit. Ce qui reste à l'arrivée est la différence.
? Le résultat se compare à deux seuils. Au-dessus de dégagement + réserve finale : tu continues normalement. En dessous : il faut agir, et décider avant d'avoir perdu une option.
! Fais ce calcul à chaque point important, et note la tendance plutôt qu'une seule valeur.
# gfp7
@ pente
= Une pente de 3° descend d'environ 318 ft par NM, donc 1 000 ft demandent environ 3,1 NM. On retient 3.
? Un vent arrière augmente la vitesse sol : à taux égal, tu descends sur une plus longue distance, donc il faut commencer plus tôt.
! Hauteur en milliers de pieds × 3, plus 1 NM par 10 kt à perdre. Taux pour 3° : vitesse sol × 5.
# gfp8
= Masse = volume × densité. 1 gallon US = 3,785 L.
? L'avion a besoin d'énergie, et l'énergie dépend de la masse de carburant. Le volume varie avec la température, pas la masse. C'est pourquoi le centrage et la consommation des avions de ligne se calculent en kg.
! AVGAS environ 0,72 kg/L. JET A-1 environ 0,80 kg/L. Une erreur d'unité a provoqué le vol plané du Boeing 767 de Gimli, en 1983.
`);
