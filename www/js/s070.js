// 070 Procédures opérationnelles : questions, exercices, dessins et leçons.
ATPL.subject('070','Procédures opérationnelles','Operational procedures',75,42,{
'01':'Exploitation et documents','02':'Équipements de sécurité','03':'Atlantique Nord et ETOPS','04':'Turbulence de sillage et cisaillement','05':'Givre, foudre et pistes contaminées','06':'Feu, fumée et urgences','07':'Bruit et environnement','08':'Marchandises dangereuses et sûreté','09':'Faible visibilité','10':'Temps de vol'});
{
const{ri,pick,shuf,n,fr}=ATPL.h,{T:t0,L:l0,badge}=ATPL.fig,I='#1d1a16',B='#1c5fc4',R='#c0251b',V='#2a7a3b',Y='#e8b90c',M='#8a5526',G=(...a)=>ATPL.gen('070',...a);
const T=(x,y,s,o={})=>t0(x,y,s,{f:I,s:12,...o}),L=(a,b,c=I,w=2,x='')=>l0(a,b,c,w,x);
const S=(h,b,l,w=400)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${l}" style="max-width:560px"><rect width="${w}" height="${h}" rx="12" fill="#f6f1e4"/>${b}</svg>`;
const A=(a,b,c=I,w=3)=>{const g=Math.atan2(b[1]-a[1],b[0]-a[0]),h=d=>[(b[0]-10*Math.cos(g+d)).toFixed(1),(b[1]-10*Math.sin(g+d)).toFixed(1)];return L(a,b,c,w)+`<path d="M${b}L${h(.45)}L${h(-.45)}Z" fill="${c}"/>`};
const av=(x,y,h,c=B,s=1)=>`<g transform="translate(${x} ${y}) rotate(${h}) scale(${s})"><path d="M0-20C3-20 4-14 4-8L22 6V11L4 5L3 16L9 21V24L0 21L-9 24V21L-3 16L-4 5L-22 11V6L-4-8C-4-14-3-20 0-20Z" fill="${c}"/></g>`;
const gal=(l,ok)=>`<div class="gal">${l.map(([s,n])=>`<figure class="${ok&&n.startsWith(ok)?'on':''}">${s}<figcaption>${n}</figcaption></figure>`).join('')}</div>`;
// Sillage
const TA={J:1.35,H:1.1,M:.8,L:.5},NM={J:'SUPER',H:'HEAVY',M:'MEDIUM',L:'LIGHT'},DEP={JH:2,JM:3,JL:3,HM:2,HL:2,ML:2},RAD={JH:5,JM:7,JL:8,HH:4,HM:5,HL:6,ML:5};
const suite=(a,b)=>S(130,`<path d="M250 58q-20-14-40 0t-40 0t-40 0M250 72q-20-14-40 0t-40 0t-40 0" fill="none" stroke="#7a8b94" stroke-width="2"/>${av(300,64,90,B,TA[a])}${av(80,64,90,V,TA[b])}${T(300,116,NM[a],{b:1})}${T(80,116,NM[b],{b:1})}`,'Leading and following aircraft');
G('gop1','04','img','Séparation de sillage au décollage',()=>{const k=pick(Object.keys(DEP)),m=pick([0,0,1]),v=DEP[k]+m;return{fig:suite(k[0],k[1]),q:`Both take off from the same runway, the second one ${m?'from an intermediate position':'from the same position'}. Minimum wake turbulence separation?`,o:[`${v} minutes`,...[1,2,3,4,5].filter(x=>x!==v).slice(v>3?1:0).slice(0,3).map(x=>x===1?'1 minute':`${x} minutes`)],ex:`${NM[k[1]]} derrière ${NM[k[0]]} : ${DEP[k]} minutes${m?', plus 1 minute car le second part d\'une position intermédiaire, donc '+v+' minutes':''}.`}});
G('gop2','04','img','Séparation de sillage en approche',()=>{const k=pick(Object.keys(RAD)),v=RAD[k];return{fig:suite(k[0],k[1]),q:'Radar-separated approaches to the same runway. What is the minimum wake turbulence distance?',o:[`${v} NM`,...shuf([3,4,5,6,7,8].filter(x=>x!==v)).slice(0,3).map(x=>x+' NM')],ex:`${NM[k[1]]} derrière ${NM[k[0]]} : ${v} NM, selon les catégories OACI classiques.`}});
// Atlantique
const dev=(est,g,sol)=>S(180,`${L([20,90],[380,90],B,2.5,'stroke-dasharray="8 6"')}${av(est?70:330,90,est?90:-90,B)}${(()=>{const up=est===g,y=up?40:140,x=est?1:-1,c=est?120:280;return `<path d="M${c} 90L${c+60*x} ${y}H${c+140*x}" fill="none" stroke="${R}" stroke-width="3.5"/>`+(sol?T(c+100*x,y+(up?-12:24),est===g?'Descends de 300 ft':'Monte de 300 ft',{b:1,f:R}):'')})()}${T(est?376:24,112,est?'Eastbound →':'← Westbound',{a:est?'end':'start'})}${T(20,22,'N ↑',{a:'start',b:1})}`,'Oceanic track and weather deviation');
G('gop3','03','img','Déviation météo sans clairance',()=>{const e=pick([true,false]),g=pick([true,false]),d=e===g;return{fig:dev(e,g,0),q:`Oceanic airspace, no revised clearance available. You deviate more than 5 NM ${g?'left':'right'} of an ${e?'eastbound':'westbound'} track because of weather. At 5 NM off track, you:`,o:[d?'descend 300 ft':'climb 300 ft',d?'climb 300 ft':'descend 300 ft','maintain the cleared level','climb or descend 1 000 ft'],ex:`${e?'Vers l\'est':'Vers l\'ouest'}, à ${g?'gauche':'droite'} : tu vas vers le ${d?'nord':'sud'}. ${d?'Au nord, on descend de 300 ft':'Au sud, on monte de 300 ft'}.`}});
G('gop4','03','calc','Distance seuil ETOPS',()=>{const t=pick([60,90,120,180]),g=ri(380,440,10);return{q:`One-engine-inoperative cruise speed ${g} kt TAS, still air. What distance corresponds to ${t} minutes?`,num:g*t/60,tol:5,unit:'NM',ex:`Temps en heures : [[${t}|60]] = ${fr(t/60)} h.\nDistance = ${g} × ${fr(t/60)} = ${n(g*t/60)} NM, rayon autour de chaque aérodrome adéquat.`}});
G('gop5','05','calc','Hydroplanage dynamique',()=>{const p=pick([100,121,144,169,180,196,200,210]),r=pick([0,1]),k=r?7.7:9,v=k*Math.sqrt(p);return{q:`Tyre pressure ${p} psi. Standing water. Calculate the dynamic aquaplaning speed for a ${r?'NON-rotating tyre (touchdown)':'ROTATING tyre (take-off run)'}.`,num:v,tol:2.5,unit:'kt',ex:`Racine de ${p} = ${fr(Math.sqrt(p))}.\n${r?'Roue qui ne tourne pas encore : coefficient 7,7':'Roue qui tourne : coefficient 9'}.\nV = ${fr(k)} × ${fr(Math.sqrt(p))} = ${n(v)} kt.`}});
G('gop6','10','calc','Repos minimal avant un service',()=>{const d=pick([8,9,10.5,11,12.5,13,14]),h=pick([0,1]),b=h?12:10;return{q:`Your last duty period lasted ${fr(d).replace(',0','').replace(',','.')} h. Minimum rest before the next flight duty period starting ${h?'at home base':'away from home base'}?`,num:Math.max(d,b),tol:.05,unit:'h',ex:`Règle : au moins la durée du service précédent, ou ${b} h ${h?'à la base':'hors base'}, la plus grande des deux.\nMax(${fr(d)} ; ${b}) = ${fr(Math.max(d,b))} h${h?'':', avec 8 h de possibilité de sommeil'}.`}});
G('gop7','02','calc','Extincteurs en cabine',()=>{const s=ri(35,420,1),l=[[30,1],[60,2],[200,3],[300,4],[400,5],[500,6]],v=l.find(x=>s<=x[0])[1];return{q:`Aeroplane with ${s} passenger seats (MOPSC). How many hand fire extinguishers are required in the passenger compartments?`,num:v,tol:.1,unit:"extinguishers",ex:`Tranches de sièges : 7 à 30, un ; 31 à 60, deux ; 61 à 200, trois ; 201 à 300, quatre ; 301 à 400, cinq ; 401 à 500, six.\n${s} sièges : ${v}, plus un au poste de pilotage.`}});
// Classes de feu
const FX={A:['Solides','bois, papier, tissu'],B:['Liquides','kérosène, huile'],C:['Gaz','propane, butane'],D:['Métaux','magnésium, titane'],F:['Huiles de cuisson','friteuse']},fl=k=>S(120,`<rect x="60" y="14" width="80" height="92" rx="10" fill="${R}"/><path d="M100 30C122 52 124 66 116 82A20 20 0 0 1 84 82C78 66 90 58 92 46C96 50 98 54 98 58C102 50 102 40 100 30Z" fill="${Y}"/>${T(160,70,k,{s:32,b:1})}`,'Fire class '+k,200);
G('gop8','06','img','Classe de feu',()=>{const k=pick(['A','B','C','D']),E={A:['burning seat fabric and paper','solid materials that form embers'],B:['burning fuel under the wing','flammable liquids'],C:['a burning gas leak','flammable gases'],D:['burning magnesium in a wheel','combustible metals']};return{fig:S(110,`<path d="M200 12C250 50 246 74 232 92H168C150 74 178 56 182 36C192 42 196 50 196 58C204 44 204 28 200 12Z" fill="${Y}" stroke="${R}" stroke-width="4"/>`,'Fire'),q:`In the European classification, ${E[k][0]} is a fire of class:`,o:[k,...['A','B','C','D'].filter(x=>x!==k)],ex:`Classe ${k} : ${FX[k][0].toLowerCase()}, par exemple ${FX[k][1]}.`}});
// Microrafale
const mb=(m)=>S(210,`<rect y="178" width="400" height="32" fill="#8aa06a"/><path d="M162 36a16 16 0 0 1 4-30h68a16 16 0 0 1 4 30z" fill="#8f9aa2"/>${[180,200,220].map(x=>A([x,40],[x,120],R)).join('')}<path d="M180 124Q170 162 110 164M220 124Q230 162 290 164" fill="none" stroke="${R}" stroke-width="3"/>${A([120,164],[96,164],R)}${A([280,164],[304,164],R)}<path d="M20 60Q90 60 130 84T300 150" fill="none" stroke="${B}" stroke-width="3" stroke-dasharray="7 5"/>${av(34,60,96,B,.7)}${m?T(84,196,'1. Vent de face : vitesse monte',{s:11,f:'#fff'})+T(256,72,'2. Descente',{s:11,b:1,a:'start'})+T(320,196,'3. Vent arrière : vitesse chute',{s:11,f:'#fff'}):badge('A',88,86)+badge('B',200,140)+badge('C',318,134)}`,'Approach through a microburst');
G('gop9','04','img','Traversée d\'une microrafale',()=>{const k=pick(['A','B','C']),t={A:['increasing headwind, airspeed and lift rise','vent de face croissant, la vitesse et la portance montent'],B:['downdraft, the aircraft is pushed below its path','courant descendant, l\'avion passe sous sa trajectoire'],C:['increasing tailwind, airspeed and lift drop','vent arrière croissant, la vitesse et la portance chutent']};return{fig:mb(0),q:`The aeroplane flies from left to right. Where does it meet: ${t[k][0]}?`,letters:['A','B','C'],ok:k,ex:`${k} : ${t[k][1]}.`}});
// Moindre bruit
const na=(m)=>S(210,`<rect y="184" width="400" height="26" fill="#8aa06a"/><path d="M20 184L130 124L250 40L390 20" fill="none" stroke="${B}" stroke-width="4"/><path d="M20 184L130 124L270 88L390 20" fill="none" stroke="${R}" stroke-width="4"/>${L([0,124],[400,124],'#8b8474',1.5,'stroke-dasharray="5 5"')}${T(394,140,'800 ft',{a:'end'})}${L([0,24],[400,24],'#8b8474',1.5,'stroke-dasharray="5 5"')}${T(8,20,'3 000 ft',{a:'start'})}${m?T(176,60,'NADP 1',{f:B,b:1})+T(296,112,'NADP 2',{f:R,b:1}):badge('A',190,64)+badge('B',262,108)}`,'Two noise abatement departure climb profiles');
G('gop10','07','img','Départ à moindre bruit',()=>{const k=pick([0,1]);return{fig:na(0),q:`Which climb profile protects the areas ${k?'CLOSE TO':'DISTANT FROM'} the aerodrome?`,letters:['A','B'],ok:k?'A':'B',ex:k?'A, NADP 1 : on monte d\'abord à V2 + 10 à 20 kt sans accélérer, on est donc plus haut au-dessus des riverains proches.':'B, NADP 2 : on accélère et on rentre les volets tôt. L\'avion lisse fait moins de bruit plus loin.'}});
Object.assign(ATPL.sch,{
sill:()=>S(200,`${av(90,60,0,B,1.5)}<path d="M57 72C40 90 72 104 58 122S76 150 60 172M123 72C140 90 108 104 122 122S104 150 120 172" fill="none" stroke="#7a8b94" stroke-width="3"/>${T(10,190,'Il descend : 300 à 500 ft par minute',{a:'start'})}${T(292,40,'Fort si lourd, lent, lisse',{b:1})}${T(292,70,'Décollage : quitte le sol avant')}${T(292,86,'son point de rotation')}${T(292,116,'Atterrissage : touche après')}${T(292,132,'son point de toucher')}`,'Sillage tourbillonnaire'),
tsill:()=>`<table class="tb"><tr><th>Devant, puis derrière</th><th>Radar</th><th>Décollage</th></tr>${[['Super, Heavy','5 NM','2 min'],['Super, Medium','7 NM','3 min'],['Super, Light','8 NM','3 min'],['Heavy, Heavy','4 NM','aucun'],['Heavy, Medium','5 NM','2 min'],['Heavy, Light','6 NM','2 min'],['Medium, Light','5 NM','2 min']].map(r=>'<tr>'+r.map(x=>`<td>${x}</td>`).join('')+'</tr>').join('')}</table><p class="lg">Décollage depuis une position intermédiaire : ajoute 1 minute.</p>`,
cont:()=>S(200,`${L([20,150],[380,150],B,2.5,'stroke-dasharray="8 6"')}${av(60,150,90,B)}<path d="M96 150L170 70H370" fill="none" stroke="${R}" stroke-width="4"/>${A([330,70],[372,70],R,4)}${T(122,104,'30° mini',{a:'end'})}${A([260,146],[260,74],I,1.5)}${T(268,114,'5 NM',{a:'start',b:1})}${T(270,34,'Puis écart vertical de 500 ft',{b:1})}${T(270,52,'(1 000 ft au-dessus du FL410)')}${T(200,186,'ou descente sous le FL290, avec 500 ft d\'écart')}`,'Procédure d\'urgence océanique'),
devia:()=>gal([[dev(true,true,1),'Vers l\'est, à gauche : descendre'],[dev(true,false,1),'Vers l\'est, à droite : monter'],[dev(false,true,1),'Vers l\'ouest, à gauche : monter'],[dev(false,false,1),'Vers l\'ouest, à droite : descendre']]),
slop:()=>S(190,`${[100,170,240].map((x,i)=>L([x,20],[x,150],i?B:I,i?2:3,i?'stroke-dasharray="7 5"':'')+T(x,168,['Axe','1 NM','2 NM'][i])).join('')}${av(170,90,0,B)}${T(330,60,'À droite seulement',{b:1})}${T(330,84,'De 0 à 2 NM,')}${T(330,100,'par dixième de NM')}${T(200,184,'')}`,'Décalage latéral stratégique'),
etops:()=>S(200,`<circle cx="110" cy="100" r="78" fill="#dbe8f8" stroke="${B}" stroke-width="2"/><circle cx="290" cy="100" r="78" fill="#dbe8f8" stroke="${B}" stroke-width="2"/>${L([20,60],[380,60],R,3)}<path d="M177 60H223" stroke="${Y}" stroke-width="7"/><circle cx="110" cy="100" r="5" fill="${I}"/><circle cx="290" cy="100" r="5" fill="${I}"/>${T(118,96,'Adéquat 1',{a:'start'})}${T(290,122,'Adéquat 2')}${T(200,20,'Partie ETOPS',{b:1})}${A([110,100],[56,156],I,1.5)}${T(120,140,'60 min sur')}${T(120,154,'un moteur')}`,'Cercles de 60 minutes autour des aérodromes'),
micro:()=>mb(1),nadp:()=>na(1),
feux:c=>gal(Object.keys(FX).map(k=>[fl(k),`${k} : ${FX[k][0]}, ${FX[k][1]}`])),
agents:()=>`<table class="tb"><tr><th>Agent</th><th>Efficace sur</th><th>À éviter sur</th></tr>${[['Eau','A','liquides, électricité'],['Halon, ou remplaçant','A, B, C, électrique','D'],['CO2','B, électrique','peau, espace fermé'],['Poudre','B, C, selon le type A','poste : visibilité'],['Poudre spéciale, sable','D','sans objet']].map(r=>'<tr>'+r.map(x=>`<td>${x}</td>`).join('')+'</tr>').join('')}</table>`,
hydro:()=>gal([[S(150,`<rect y="110" width="200" height="40" fill="#555"/><rect y="100" width="200" height="10" fill="#7db4e6"/><circle cx="100" cy="54" r="44" fill="${I}"/><circle cx="100" cy="54" r="20" fill="#bbb"/>`,'Hydroplanage dynamique',200),'Dynamique : le pneu flotte sur l\'eau profonde'],[S(150,`<rect y="110" width="200" height="40" fill="#555"/><rect y="106" width="200" height="4" fill="#7db4e6"/><path d="M60 108h80" stroke="#1d1a16" stroke-width="5"/><circle cx="100" cy="62" r="44" fill="${I}"/><circle cx="100" cy="62" r="20" fill="#bbb"/>`,'Hydroplanage visqueux',200),'Visqueux : film fin sur surface lisse, gomme ou peinture'],[S(150,`<rect y="110" width="200" height="40" fill="#555"/><circle cx="100" cy="66" r="44" fill="${I}"/><circle cx="100" cy="66" r="20" fill="#bbb"/><path d="M40 106q8-14 0-26M160 106q-8-14 0-26M56 100q8-14 0-26" stroke="#8b8474" stroke-width="3" fill="none"/>`,'Hydroplanage par dévulcanisation',200),'Gomme fondue : roue bloquée, vapeur sous le pneu']]),
cat:()=>S(190,[['CAT I','DH 200 ft','RVR 550 m',290],['CAT II','DH 100 ft','RVR 300 m',200],['CAT III','sous 100 ft, ou sans DH','RVR 75 à 175 m',120]].map(([a,b,c,w],i)=>`<rect x="14" y="${16+i*56}" width="${w}" height="44" rx="6" fill="${['#dbe8f8','#a9c8ee','#5f95d8'][i]}"/>`+T(26,43+i*56,a,{a:'start',b:1,s:14})+T(386,34+i*56,b,{a:'end'})+T(386,52+i*56,c,{a:'end'})).join(''),'Catégories d\'approche de précision'),
oxy:()=>S(200,`${[['25 000 ft','Masque à pose rapide au poste',30],['13 000 ft','Oxygène pour tous les passagers',84],['10 000 ft','Équipage en permanence, 10 % des passagers après 30 min',138]].map(([a,b,y])=>L([14,y],[386,y],R,1.5,'stroke-dasharray="6 5"')+T(16,y-6,a,{a:'start',b:1,f:R})+T(16,y+18,b,{a:'start'})).join('')}<rect y="176" width="400" height="24" fill="#8aa06a"/>${T(200,192,'Altitude pression de la cabine',{f:'#fff'})}`,'Seuils d\'oxygène'),
mer:()=>S(180,`<rect y="120" width="400" height="60" fill="#7db4e6"/><path d="M0 120V84H50L70 120Z" fill="${M}"/>${L([70,110],[70,30],I,1.5)}${L([170,118],[170,30],I,1.5,'stroke-dasharray="5 5"')}${L([330,118],[330,30],I,1.5,'stroke-dasharray="5 5"')}${T(170,24,'50 NM')}${T(320,24,'120 min ou 400 NM')}${T(120,60,'Rien')}${T(250,60,'Gilets')}${T(250,150,'Gilets de sauvetage dès 50 NM',{f:'#fff'})}${T(370,60,'Canots')}${T(250,168,'Canots au-delà de la plus courte distance',{f:'#fff',s:11})}`,'Équipement de survol maritime')});
}
ATPL.bloc('070',String.raw`
# gop1
? Les tourbillons naissent à la rotation et descendent. Le temps laisse le vent les emporter et l'air les dissiper. Plus l'écart de masse est grand, plus le roulis imposé au suivant dépasse l'autorité de ses ailerons.
= Départ au même endroit, délais actuels de l'OACI : 2 minutes, sauf derrière un Super, 3 minutes pour Medium et Light. Position intermédiaire : une minute de plus, car le suivant décolle plus loin, donc plus bas que le sillage au même point.
- Catégories, masse maximale au décollage certifiée : Light jusqu'à 7 000 kg, Medium jusqu'à moins de 136 000 kg, Heavy à partir de 136 000 kg, Super pour les types désignés, comme l'A380.
! Deux minutes de base. Plus une si position intermédiaire. Plus une derrière un Super, sauf pour un Heavy.
@ tsill
# gop2
? En approche, le suivant descend vers l'endroit où le sillage du premier est descendu aussi. La distance remplace le temps, car le contrôleur mesure des milles à l'écran.
- RECAT-EU remplace ces quatre catégories par six groupes, de A à F, selon masse et envergure, sur certains aéroports. Les distances peuvent alors être plus courtes.
! Derrière un Heavy : 4, 5, 6 NM. Derrière un Super : 5, 7, 8 NM. Light derrière Medium : 5 NM.
@ tsill
# gop3
? Les avions croisent à 1 000 ft d'écart sur des routes voisines. En changeant de 300 ft, tu quittes le niveau de tous ceux que tu risques de croiser, sans atteindre celui du dessus.
= Règle mémo en anglais : « SAND », South of track Ascend, North of track Descend.
- À moins de 5 NM de la route, on garde son niveau. Au retour, on retrouve son niveau à 5 NM de l'axe.
- En parallèle : demander une clairance, sinon diffuser sur 121,5 et 123,45 MHz, allumer tous les feux, surveiller l'ACAS.
! Au nord je descends, au sud je monte. 300 ft.
@ devia
# gop4
? Sur bimoteur, une panne en laisse un seul. On borne donc le temps à voler dessus jusqu'à une piste. La réglementation parle en minutes, mais trace des cercles en milles, à vitesse fixe et sans vent.
= Distance = vitesse × temps. La vitesse est celle choisie par l'exploitant sur un moteur, dans les limites certifiées, pas celle du jour.
- Aérodrome adéquat : bon pour l'avion en longueur, services et secours. Accessible météo : c'est une condition de plus pour le choisir en dégagement.
! 60 minutes à 420 kt : 420 NM.
@ etops
# gop5
? À une certaine vitesse, l'eau n'a plus le temps de s'échapper sous le pneu. Sa pression soulève la roue : plus de freinage ni de contrôle latéral.
= La pression dynamique de l'eau croît comme V au carré. Quand elle égale la pression du pneu P, le pneu flotte. Donc V croît comme la racine de P. Avec P en psi et V en noeuds, les essais ont donné le coefficient 9 pour une roue qui tourne.
- Roue immobile au toucher : 7,7. Elle démarre dans l'eau, donc elle flotte plus tôt.
- Pression en bar : V = 34 × racine de P.
! 9 racine de P au décollage, 7,7 racine de P au toucher.
@ hydro
# gop6
? Le repos doit rembourser la fatigue du service : plus il fut long, plus le repos est long. Le plancher couvre trajet, repas et 8 heures de sommeil.
- À la base : 12 h minimum, car le trajet domicile compte. Hors base : 10 h, dont 8 h de possibilité de sommeil.
- Repos de récupération : au moins 36 h avec 2 nuits locales, jamais plus de 168 h entre deux.
! Base 12, ailleurs 10, ou la durée du service précédent si elle est plus longue.
# gop7
? Les seuils sont ceux du nombre de sièges autorisés, pas des passagers du jour : l'équipement appartient à l'avion.
- MOPSC : configuration maximale approuvée en sièges passagers.
- S'y ajoute au moins un extincteur au poste, et un près des offices hors du pont principal.
! 30, 60, 200, puis un de plus par centaine.
# gop8
? L'agent se choisit d'après le combustible. L'eau refroidit les braises d'un solide, mais étale un liquide et conduit le courant. Un métal en feu décompose l'eau et le CO2, et brûle encore plus.
- La classe F, huiles de cuisson, a son propre agent.
- L'électricité n'est pas une classe en Europe : on coupe l'alimentation et on traite ce qui brûle. Les États-Unis l'appellent classe C.
! A solides, B liquides, C gaz, D métaux.
@ feux
# gop9
? Le piège est la première phase : l'avion passe au-dessus du plan et la vitesse monte. L'équipage réduit la puissance. Quelques secondes après, le vent s'inverse alors que les moteurs sont au ralenti.
- Une microrafale : moins de 4 km de diamètre, 1 à 5 minutes, vitesse verticale jusqu'à 6 000 ft par minute.
- Évitement : poussée maximale, cabrer selon la manoeuvre du constructeur, ne pas changer la configuration, jusqu'à être sorti.
! Gain soudain de vitesse en finale près d'un Cb : attends-toi à la perte. Remets les gaz.
@ micro
# gop10
? Le bruit reçu dépend de deux choses : la distance à l'avion et le bruit émis. Près de la piste, on gagne en montant haut. Loin, on gagne en étant lisse et rapide, avec moins de poussée.
- Les deux procédures : réduction de poussée pas en dessous de 800 ft sol. Fin à 3 000 ft, avec accélération vers la vitesse en route.
- La sécurité prime toujours : pas de procédure antibruit avec panne moteur, cisaillement ou piste défavorable.
! NADP 1 proche : monter d'abord. NADP 2 lointain : accélérer d'abord.
@ nadp
# op01 | 01 | Commercial air transport requires the operator to hold:
+ an air operator certificate, AOC
~ a certificate of airworthiness review only | Il concerne l'avion, pas l'organisation.
~ a declaration sent to the authority | La déclaration suffit pour certaines opérations non commerciales ou spécialisées.
~ an approved training organisation certificate | L'ATO autorise à former, pas à transporter.
e L'AOC prouve que l'organisation sait exploiter, entretenir et former.
? Le passager payant ne peut pas juger du niveau de sécurité. L'État le vérifie pour lui, avant et pendant l'exploitation.
- Règlement air operations, 965 de 2012 : parties ORO, CAT, SPA, NCC, NCO, SPO.
- SPA : approbations spécifiques, comme faible visibilité, ETOPS, RVSM, marchandises dangereuses, NAT HLA.
! CAT : transport commercial. NCC et NCO : non commercial complexe et non complexe. SPA : autorisation spéciale.
v b | Which part of the European air operations rules contains specific approvals such as low visibility operations and ETOPS?
+ Part-SPA
~ Part-CAT | Elle fixe les règles du transport commercial en général.
~ Part-ORO | Elle fixe les exigences d'organisation.
~ Part-NCO | Elle vise l'exploitation non commerciale d'avions simples.
e SPA : specific approvals.
# op02 | 01 | In the operations manual, the part describing type-related procedures and performance is part:
+ B
~ A | A : généralités et politique d'exploitation.
~ C | C : routes, aérodromes et instructions associées.
~ D | D : formation.
e A général, B type d'avion, C routes et aérodromes, D formation.
? Le manuel sépare ce qui change selon l'avion, la route ou la personne. Une mise à jour ne touche ainsi qu'une partie.
! A comme administration, B comme Boeing, C comme cartes, D comme didactique.
v b | Crew training syllabi and checks are found in which part of the operations manual?
+ part D
~ part A | Les règles générales, y compris les temps de vol.
~ part B | Les procédures propres au type.
~ part C | Les routes et aérodromes.
e Partie D : formation et contrôles, training.
# op03 | 01 | The commander may deviate from operational rules in an emergency:
+ to the extent needed for safety, and must report it to the authority
~ only with prior ATC permission | La clairance se demande si possible, mais l'urgence prime.
~ never, rules have no exception | Le texte prévoit l'exception.
~ only if the operator agrees by radio | L'autorité finale est celle du commandant.
e Il décide, puis il rend compte sans délai.
? Une règle ne peut pas prévoir tous les cas. On donne donc le pouvoir à celui qui voit la situation, en échange d'un compte rendu.
- Le commandant a l'autorité finale sur l'avion et la responsabilité de tous à bord, de la prise en charge à la fin du vol.
! Agir d'abord, rapporter ensuite.
v b | Who has final authority as to the operation of the aircraft during flight?
+ the commander, whether manipulating the controls or not
~ the pilot flying | Il peut être copilote.
~ the air traffic controller | Il sépare le trafic, il ne commande pas l'avion.
~ the operator's dispatcher | Il assiste, il ne décide pas à la place du commandant.
e La fonction, pas le siège ni les commandes.
# op04 | 01 | The MEL differs from the MMEL because the MEL:
+ is written by the operator and may be more restrictive, never less
~ is written by the manufacturer for all operators | C'est la MMEL, le document de base.
~ may be less restrictive with the commander's agreement | Jamais moins restrictive que la MMEL.
~ lists only missing external panels | C'est la CDL, la liste d'écarts de configuration.
e MMEL : constructeur. MEL : exploitant, adaptée à ses routes et équipements.
? On peut voler avec certains équipements en panne si un autre garde le niveau de sécurité. La liste fixe d'avance lesquels, pour combien de temps et sous quelles conditions.
- La MEL s'applique jusqu'au début du vol, au moment où l'avion se déplace par ses propres moyens pour décoller. Après, on suit les check-lists, en gardant la MEL comme aide.
- Intervalles de réparation : A selon le texte, B 3 jours, C 10 jours, D 120 jours, jour de découverte exclu.
! MEL au moins aussi sévère que la MMEL. CDL : morceaux manquants.
v b | An item in MEL rectification category C must be repaired within:
+ 10 consecutive calendar days, excluding the day of discovery
~ 3 consecutive calendar days, excluding the day of discovery | C'est la catégorie B.
~ 120 consecutive calendar days, excluding the day of discovery | C'est la catégorie D.
~ 24 hours | Aucune des catégories B, C, D ne donne 24 heures.
e Catégorie B 3 jours, C 10 jours, D 120 jours.
v c | Before departure you find a small aerodynamic seal missing. Which document tells you whether you may dispatch?
+ the CDL
~ the MEL | La MEL traite des équipements en panne, pas des éléments extérieurs manquants.
~ the AFM noise supplement | Sans rapport.
~ the QRH | Le QRH est pour l'équipage en vol.
e Configuration deviation list : pièces extérieures absentes, avec pénalités de performance.
# op05 | 02 | In a pressurised aeroplane, a quick-donning oxygen mask is required for flight crew when operating above:
+ 25 000 ft
~ 10 000 ft | À 10 000 ft d'altitude cabine, l'oxygène devient obligatoire, sans masque à pose rapide.
~ 13 000 ft | C'est le seuil pour l'ensemble des passagers.
~ 41 000 ft | Trop haut : le temps utile y est déjà de quelques secondes.
e Pose d'une seule main, en 5 secondes environ.
? À 25 000 ft, le temps de conscience utile est de 3 à 5 minutes. Il tombe à 30 à 60 secondes vers 35 000 ft. Après une décompression rapide, il est encore réduit de moitié.
- Équipage : oxygène dès que l'altitude cabine dépasse 13 000 ft, et au-delà de 30 minutes entre 10 000 et 13 000 ft.
! 10 000 : attention. 13 000 : tous. 25 000 : masque à pose rapide.
@ oxy
v b | In a non-pressurised aeroplane, supplemental oxygen must be available for ALL passengers when the pressure altitude is above:
+ 13 000 ft
~ 10 000 ft | Entre 10 000 et 13 000 ft, il en faut pour 10 % des passagers après 30 minutes.
~ 15 000 ft | La règle est plus prudente.
~ 25 000 ft | Ce seuil vise les masques à pose rapide.
e Au-dessus de 13 000 ft : 100 % des occupants.
v c | After a rapid decompression at FL350, the time of useful consciousness is about:
+ 30 seconds or less
~ 3 minutes | C'est l'ordre de grandeur vers 25 000 ft.
~ 10 minutes | C'est l'ordre de grandeur vers 20 000 ft.
~ 5 seconds | Trop court : c'est le temps de pose du masque.
e D'où le réflexe : masque d'abord, puis communication, puis descente.
# op06 | 02 | Life jackets must be carried for each occupant of a landplane flying over water at a distance from the shore greater than:
+ 50 NM
~ 100 NM | 100 NM concerne les canots pour un avion qui ne peut pas continuer sur un moteur.
~ 120 minutes at cruising speed | Ce seuil concerne les canots.
~ 400 NM | Ce seuil concerne aussi les canots.
e Aussi si la trajectoire de décollage ou d'approche survole l'eau de façon à rendre un amerrissage probable.
? Le gilet sert dès qu'un amerrissage est possible. Le canot sert quand les secours mettront des heures à venir.
- Canots, avion capable de continuer avec un moteur en panne : 120 minutes à la vitesse de croisière ou 400 NM, la plus petite distance.
! 50 NM : gilets. 120 minutes ou 400 NM : canots.
@ mer
v b | A twin-engine jet able to continue after an engine failure must carry life rafts when flying further from a suitable emergency landing site than:
+ 120 minutes at cruising speed or 400 NM, whichever is less
~ 30 minutes at cruising speed or 100 NM, whichever is less | C'est la règle des avions qui ne peuvent pas continuer.
~ 50 NM | C'est la règle des gilets.
~ 60 minutes at one-engine speed | C'est la règle du seuil ETOPS.
e Pour un jet à 450 kt, 400 NM sont atteints avant 120 minutes.
# op07 | 02 | A crash axe or crowbar must be carried in the flight crew compartment if the maximum take-off mass exceeds:
+ 5 700 kg, or if there are more than 9 passenger seats
~ 27 000 kg | Ce seuil apparaît pour des enregistreurs, pas ici.
~ 15 000 kg | Ce seuil n'est pas dans la règle.
~ 2 000 kg | Trop bas.
e Un second outil près de l'office arrière au-delà de 200 sièges.
? L'outil sert à atteindre un feu derrière un panneau ou à dégager une issue. Il est au poste, hors de portée du public. Il ne doit pas être visible des passagers en cabine.
- Mégaphones, plus de 60 sièges : 1 par pont de 61 à 99 sièges, 2 à partir de 100.
- Trousses de premiers secours : 1 par centaine de sièges entamée, 6 au plus.
! 5 700 kg ou 9 sièges : hache. Plus de 200 : une deuxième.
v b | How many megaphones are required on a single-deck aeroplane with 180 passenger seats occupied?
+ 2
~ 1 | Un seul suffit de 61 à 99 sièges.
~ 3 | 3 est le nombre d'extincteurs de 61 à 200 sièges.
~ 0 | Obligatoires au-delà de 60 sièges.
e 100 sièges ou plus : 2.
# op08 | 03 | The NAT High Level Airspace extends vertically from:
+ FL285 to FL420 inclusive
~ FL290 to FL410 inclusive | C'est l'espace RVSM. La marge de 500 ft et plus autour le protège.
~ FL245 to FL600 | Ces limites ne sont pas celles de la NAT HLA.
~ FL195 to FL460 | Ces limites ne sont pas celles de la NAT HLA.
e Un peu plus large que l'espace RVSM, qui y est inclus.
? Loin des radars, la séparation repose sur la précision de chaque avion. On exige donc une approbation : navigation, tenue d'altitude, formation.
- Navigation : RNP 10, appelée RNAV 10, ou RNP 4. Deux systèmes longue distance indépendants en service.
- PBCS et liaison de données : CPDLC et ADS-C pour les niveaux FL290 à FL410 dans l'espace concerné.
! FL285 à FL420. Deux systèmes de navigation longue distance.
v b | How many independent long-range navigation systems are needed for unrestricted flight in NAT HLA?
+ two
~ one | Un seul n'autorise que quelques routes spéciales.
~ three | Trois sont courants sur les gros porteurs, mais pas exigés.
~ none if a DME is on board | Le DME ne porte pas au-dessus de l'océan.
e Deux, en état de marche à l'entrée. Si l'un tombe avant l'entrée : retourner, attendre, ou demander une nouvelle clairance.
# op09 | 03 | The day-time (westbound) North Atlantic organised track system is normally valid, at 30°W, from:
+ 1130 to 1900 UTC
~ 0100 to 0800 UTC | C'est le système de nuit, vers l'est.
~ 0000 to 1200 UTC | Trop long et décalé.
~ 1900 to 0100 UTC | C'est la période entre les deux systèmes.
e De jour vers l'ouest, de nuit vers l'est.
? Les passagers partent d'Europe le jour et d'Amérique le soir. Le trafic va presque tout dans un sens, donc on organise des routes parallèles, tracées chaque jour selon les vents.
- Routes de jour : lettres A, B, C, D, à partir du nord. De nuit : lettres Z, Y, X, W, à partir du sud.
- Le message de routes porte un numéro, TMI, égal au jour de l'année. On le relit au contrôleur pour prouver qu'on a la bonne version.
! Jour ouest 1130 à 1900. Nuit est 0100 à 0800.
v b | The most northerly track of the DAY-TIME organised track system is identified by the letter:
+ A
~ Z | Z est la plus au sud du système de nuit.
~ N | Sans rapport avec « north ».
~ W | W est une des routes de nuit.
e Jour : on part de A au nord. Nuit : on part de Z au sud.
# op10 | 03 | The strategic lateral offset procedure (SLOP) allows an aircraft in oceanic airspace to fly:
+ up to 2 NM to the right of the centre line
~ up to 2 NM to the left of the centre line | Jamais à gauche.
~ up to 5 NM to the right of the centre line | 5 NM est le décalage de contingence.
~ any offset agreed with nearby aircraft | On peut se coordonner sur 123,45 MHz, mais dans la limite de 2 NM à droite.
e Aucune clairance requise. On revient sur l'axe à la sortie de l'espace.
? Le GPS est si précis que deux avions sur la même route sont exactement l'un au-dessus de l'autre. En cas d'erreur de niveau, le choc serait certain. Un décalage au hasard rend ce choc improbable, et éloigne aussi du sillage.
- Les avions qui le permettent se décalent par dixième de mille.
! À droite, de 0 à 2 NM.
@ slop
v b | Why is SLOP always flown to the right?
+ opposite-direction traffic then diverges instead of converging
~ the wake drifts to the left | La dérive du sillage dépend du vent.
~ the commander sits on the left | Ce n'est pas la raison.
~ GPS errors are larger on the left | Les erreurs n'ont pas de côté préféré.
e Chacun à sa droite : deux avions face à face s'éloignent l'un de l'autre.
# op11 | 03 | Oceanic airspace, engine failure, and no revised clearance can be obtained. The first action is to:
+ turn at least 30° and acquire a parallel track offset by 5 NM
~ turn 90° and descend at once | L'ancienne procédure de 15 NM demandait un virage plus grand. La règle actuelle est plus simple.
~ descend 1 000 ft on the cleared track | On descendrait à travers les niveaux occupés de la route.
~ continue on track until contact is made | Un avion qui ne tient pas son niveau doit quitter la route.
e 30°, 5 NM, puis écart vertical de 500 ft, ou descente sous le FL290.
? Sous ton avion, d'autres volent sur la même route tous les 1 000 ft. On s'écarte donc latéralement avant de descendre.
- Au-dessus du FL410, l'écart vertical est de 1 000 ft, car les niveaux y sont espacés de 2 000 ft.
- Si tu ne peux pas tenir le niveau, limite d'abord le taux de descente jusqu'à être établi à 5 NM.
- Côté du virage : dégagement, relief, niveaux et routes voisines.
! 30 degrés, 5 milles, 500 pieds.
@ cont
v b | Established on the 5 NM offset at FL370 after a contingency, you can maintain altitude. You should then fly:
+ a level 500 ft away from those normally used
~ a level 1 000 ft away from those normally used | 1 000 ft tomberaient sur un autre niveau utilisé. Cette valeur vaut au-dessus du FL410.
~ exactly your last cleared level | Tu risquerais de croiser un avion de la route voisine.
~ a level 300 ft away from those normally used | 300 ft est la règle des déviations météo.
e 500 ft place l'avion au milieu de deux niveaux.
# op12 | 03 | A twin with 180 seats, performance class A, without ETOPS approval, must stay within a distance of an adequate aerodrome equal to:
+ 60 minutes at the one-engine-inoperative cruise speed
~ 60 minutes at the normal cruise speed | On calcule sur un moteur, plus lent.
~ 120 minutes at the one-engine-inoperative cruise speed | 120 minutes valent pour 19 sièges au plus et moins de 45 360 kg.
~ 400 NM | 400 NM est un seuil de canots.
e En air calme, atmosphère standard.
? Plus on reste longtemps sur un seul moteur, plus la probabilité de perdre l'autre augmente. Au-delà de 60 minutes, l'exploitant doit prouver la fiabilité des moteurs, des systèmes et de l'entretien.
- L'approbation donne un temps de déroutement maximal : 90, 120, 138, 180 minutes ou plus.
- Le temps limite tient aussi compte de l'extinction des feux de soute, avec 15 minutes de marge.
! 60 minutes, un moteur, sans vent. Au-delà : ETOPS.
@ etops
v b | For ETOPS, the maximum diversion time must not exceed the certified time of the most limiting system, reduced by:
+ 15 minutes
~ 5 minutes | Trop faible pour une approche et un atterrissage.
~ 30 minutes | 30 minutes sont une réserve de carburant.
~ 60 minutes | 60 minutes sont le seuil, pas la marge.
e Exemple : extinction de soute de 195 minutes pour un déroutement de 180 minutes.
# op13 | 04 | Wake vortices are strongest behind an aeroplane that is:
+ heavy, slow and clean
~ light, fast and clean | Peu de portance par mètre d'aile et beaucoup d'air traité : sillage faible.
~ heavy, fast, with flaps down | La vitesse réduit l'intensité, et les volets la brisent en partie.
~ light, slow, with gear down | La masse est le facteur principal.
e Portance forte, vitesse faible, aile lisse.
? Le tourbillon est le prix de la portance. Pour porter une grande masse à faible vitesse, il faut dévier fortement un petit volume d'air.
= Circulation proportionnelle à [[masse|vitesse × envergure]].
- Les tourbillons descendent de 300 à 500 ft par minute, puis se stabilisent 500 à 1 000 ft plus bas. Près du sol, ils s'écartent à environ 5 kt.
- Vent de travers léger, 3 à 7 kt : il peut maintenir un tourbillon sur la piste.
! Lourd, lent, lisse. Reste au-dessus et au vent.
@ sill
v b | You land behind a HEAVY on the same runway. Regarding its wake, you should:
+ stay at or above its flight path and touch down beyond its touchdown point
~ stay below its path and touch down before its touchdown point | Tu volerais dans le sillage qui descend.
~ stay below its path and touch down beyond its touchdown point | Le dessous de sa trajectoire est la zone dangereuse.
~ fly faster and land at the same point | La vitesse ne protège pas.
e Le sillage cesse au toucher : se poser après.
v c | You take off behind a HEAVY that has just departed. You should plan to:
+ rotate before its rotation point and climb above its path
~ rotate after its rotation point and stay below its path | Le sillage commence à sa rotation, puis descend.
~ rotate at the same point and turn downwind | Le vent emporte le sillage du même côté.
~ rotate after its rotation point and climb steeply | Tu traverserais le sillage.
e S'il montait plus fort que toi, patienter reste la vraie solution.
v d | The wind condition that keeps the upwind vortex over the runway longest is:
+ a light crosswind of about 5 kt
~ a strong crosswind of 25 kt | Il emporte les deux tourbillons.
~ calm wind | Sans vent, ils s'écartent chacun d'un côté.
~ a strong headwind of 30 kt | La turbulence les détruit plus vite.
e Le vent annule la vitesse d'écartement du tourbillon côté vent.
# op14 | 04 | Windshear with a loss of airspeed is announced on final at 400 ft. The correct action is:
+ go around with maximum thrust, without changing flaps or gear until clear
~ lower the nose to regain speed | On perdrait la hauteur, seule réserve disponible.
~ retract the gear and flaps immediately | Rentrer les volets fait perdre de la portance. Les trappes du train augmentent la traînée.
~ continue and add 5 kt to the approach speed | Une majoration ne suffit pas face à une microrafale.
e Suis la manoeuvre du constructeur : poussée maximale et assiette commandée.
? L'énergie disponible vient de la poussée. L'assiette transforme la vitesse restante en hauteur. Accepter une vitesse basse, près de l'avertisseur de décrochage, est normal pendant la manoeuvre.
- Alerte prédictive : le radar voit le cisaillement devant. Alerte réactive : l'avion est dedans.
! Poussée, assiette, configuration inchangée, puis rendre compte à l'ATC.
@ micro
v b | A sudden increase of airspeed on short final, near a thunderstorm, is most likely followed by:
+ a downdraft and a loss of airspeed
~ a further steady headwind | Le vent de face initial est le bord de la rafale.
~ calm air | Le centre de la microrafale est la zone la plus violente.
~ a balloon effect without danger | C'est au contraire le premier signe d'alerte.
e Vent de face, courant descendant, vent arrière : toujours dans cet ordre en traversant.
# op15 | 05 | The "clean aircraft concept" means that take-off is not attempted unless:
+ critical surfaces are clear of ice, snow and frost, except as permitted by the flight manual
~ all frozen deposits are thinner than 3 mm | 3 mm est la limite souvent admise pour la gelée sous l'aile au droit des réservoirs, pas partout.
~ the wing anti-ice has been switched on | L'antigivrage en vol n'enlève pas une couche au sol.
~ the aircraft has been de-iced within the last 2 hours | Ce qui compte est l'état au décollage, pas l'heure du traitement.
e Le commandant en est responsable, sans exception.
? Une rugosité de papier de verre sur l'extrados suffit à réduire fortement la portance maximale, et à faire décrocher avant l'avertisseur.
- Dégivrage : enlever. Antigivrage : protéger pendant un temps donné. En une étape ou en deux.
- Type I : fluide, orange, peu de durée. Types II et IV : épaissis, durée longue, il faut une vitesse de rotation assez élevée pour les évacuer.
- Temps de protection, holdover time : commence au début de la dernière application.
! Le doute vaut un non : on retourne dégivrer.
v b | The holdover time of an anti-icing treatment begins at:
+ the start of the final application
~ the end of the final application | La partie traitée en premier est déjà exposée.
~ the moment of engine start | Sans lien avec le fluide.
~ the moment of take-off clearance | À ce moment il est déjà largement entamé.
e Au début de la dernière étape, sur la première surface traitée.
v c | Compared with type I, a type IV fluid:
+ is thickened and gives a longer holdover time
~ is thinner and used for de-icing only | C'est la description du type I.
~ is not suitable for jet transport aeroplanes | Il est fait pour eux, avec une rotation à vitesse élevée.
~ needs no colour or concentration check | Couleur verte et concentration se vérifient.
e Il reste en couche sur l'aile, puis s'évacue au décollage.
# op16 | 05 | Aquaplaning on a very thin film of water, on a smooth or rubber-coated runway, at rather low speed, is called:
+ viscous aquaplaning
~ dynamic aquaplaning | Il demande une épaisseur d'eau de l'ordre de 3 mm et une vitesse élevée.
~ reverted rubber aquaplaning | Il demande une roue bloquée qui chauffe.
~ static aquaplaning | Ce terme n'existe pas.
e Visqueux : film fin, surface lisse.
? Le film ne s'évacue pas car la surface n'a pas de texture. Les bandes peintes et les zones de toucher gommées sont les plus glissantes.
- Pour l'éviter : toucher ferme, spoilers sortis vite, inverseurs tôt, freinage avec antipatinage, sans attendre la fin de piste.
! Dynamique : eau et vitesse. Visqueux : film et surface lisse. Gomme fondue : roue bloquée.
@ hydro
v b | Reverted rubber aquaplaning is caused by:
+ a locked wheel whose heat turns the water into steam
~ a tyre pressure that is too high | Une pression élevée augmente la vitesse critique, donc protège.
~ a very deep layer of slush | Cela donne l'hydroplanage dynamique.
~ a landing without reverse thrust | Le lien n'est qu'indirect.
e Il peut durer jusqu'à très basse vitesse. L'antipatinage l'évite.
# op17 | 05 | A runway condition code (RWYCC) of 3 for a runway third means a braking action of:
+ medium
~ good | Bon : code 5.
~ poor | Mauvais : code 1.
~ good to medium | Bon à moyen : code 4.
e 6 sec, 5 bon, 4 bon à moyen, 3 moyen, 2 moyen à mauvais, 1 mauvais, 0 moins que mauvais.
? Le format mondial GRF relie directement l'état de surface aux performances de l'avion. On donne un code par tiers de piste, dans le sens de la plus petite désignation.
- Le code vient du type et de l'épaisseur du contaminant, puis d'ajustements selon les comptes rendus des pilotes.
- En transport commercial, l'atterrissage n'est pas permis avec un freinage moins que mauvais.
! 5 mouillée normale, 3 moyenne, 1 mauvaise, 0 on n'y va pas.
v b | A runway reported with codes 5, 5 and 3 has its worst braking on:
+ the last third, seen from the lower runway designator
~ the first third, seen from the lower runway designator | Le premier chiffre correspond au premier tiers.
~ the middle third | Le deuxième chiffre vaut 5.
~ the whole runway equally | Un code par tiers existe justement pour les distinguer.
e Si tu te poses dans l'autre sens, ce 3 est ton premier tiers.
# op18 | 06 | A fire breaks out in the brake area of a wheel. The most suitable approach to the fire is:
+ from the front or the rear of the wheel, never in line with the axle
~ from the side, in line with the axle | La jante peut éclater et projeter des morceaux dans cet axe.
~ from any side, with a CO2 jet on the hot metal | Un refroidissement brutal d'un point peut faire éclater la jante.
~ from above, from the wing | Le réservoir est juste au-dessus.
e Agent conseillé : poudre sèche. L'eau, si besoin, en brouillard et à distance.
? Le danger est mécanique : pression du pneu et métal affaibli par la chaleur. Une jante se casse sur les côtés.
- Les bouchons fusibles dégonflent le pneu avant l'éclatement. La température des freins culmine plusieurs minutes après l'arrêt.
! Devant ou derrière, jamais sur le côté.
@ agents
v b | For a fire in an electrical panel on board, the agent to AVOID is:
+ water
~ halon or its replacement | C'est l'agent prévu à bord.
~ carbon dioxide | Il n'est pas conducteur.
~ dry powder | Non conducteur, mais il salit et aveugle.
e L'eau conduit le courant. Coupe d'abord l'alimentation.
v c | A lithium battery device burns in the cabin. After knocking down the flames, the crew should:
+ cool it with plenty of water or other non-alcoholic liquid
~ cover it with ice | La glace isole et laisse la réaction continuer.
~ move it at once to the flight deck | On ne la déplace pas tant qu'elle est chaude, et jamais vers le poste.
~ leave it alone once the flames are out | L'emballement gagne les cellules voisines et le feu repart.
e Halon pour les flammes, puis de l'eau pour refroidir : c'est la chaleur qui entretient la réaction.
# op19 | 06 | Dense smoke of unknown origin appears in the flight deck. The first action of the pilots is to:
+ put on oxygen masks set to 100%, and goggles
~ open a side window | Seulement en dernier recours, à basse vitesse, sur procédure.
~ start the checklist to find the source | Un pilote intoxiqué ne finit pas la check-list.
~ depressurise the cabin | Mesure tardive, prévue par la procédure d'évacuation des fumées.
e Se protéger, établir la communication, puis traiter et se dérouter.
? La fumée tue d'abord par le monoxyde de carbone et d'autres gaz, et trouble le jugement en premier. Le 100 % empêche de respirer un mélange d'air du poste.
- Un feu non maîtrisé peut rendre l'avion incontrôlable en 15 à 20 minutes. Décider tôt du déroutement.
! Masque, 100 %, communication, déroutement.
v b | Why must the crew oxygen regulator be set to 100% in smoke?
+ to avoid mixing cabin air with the oxygen
~ to make the bottle last longer | Au contraire, elle se vide plus vite.
~ to cool the breathing gas | Sans effet notable.
~ to raise the cabin pressure | Le masque n'agit pas sur la cabine.
e En position normale, le régulateur dilue avec l'air du poste, donc avec la fumée.
# op20 | 06 | You decide on an emergency descent after losing cabin pressure. Regarding ATC, you transmit:
+ MAYDAY, with your intentions, and set 7700 unless instructed otherwise
~ PAN PAN and set 7600 | 7600 est la panne radio. La situation est une détresse.
~ nothing until level at 10 000 ft | Les avions en dessous doivent être prévenus au plus tôt.
~ a request for a lower level and wait for clearance | L'urgence n'attend pas la clairance.
e Voler, naviguer, communiquer, dans cet ordre, mais sans tarder.
? Tu vas traverser des niveaux occupés. Le contrôleur diffuse un message pour écarter les autres.
- On descend vers 10 000 ft ou l'altitude minimale de sécurité, la plus haute des deux.
- MAYDAY : danger grave et immédiat. PAN PAN : urgence sans besoin d'aide immédiate.
! Masques, descente, MAYDAY, 7700.
v b | The target altitude of an emergency descent is normally:
+ 10 000 ft or the minimum safe altitude, whichever is higher
~ 14 000 ft | Les masques des passagers tombent vers 14 000 ft de cabine, ce n'est pas la cible.
~ 10 000 ft in all cases | En montagne, le relief peut imposer plus haut.
~ the minimum safe altitude in all cases | En plaine, elle serait inutilement basse.
e Au-dessus d'un relief élevé, on prépare des routes de sortie avant le départ.
# op21 | 07 | A noise preferential runway should NOT be chosen for landing when:
+ the crosswind component including gusts is more than 15 kt
~ the crosswind component including gusts is more than 5 kt | 5 kt est la limite retenue pour le vent arrière.
~ the runway is dry | La piste sèche est favorable.
~ another runway is longer | La longueur seule ne l'exclut pas si elle suffit.
e Limites OACI pour le bruit : 15 kt de travers et 5 kt arrière, rafales comprises.
? Le bruit n'est jamais prioritaire sur la sécurité. Au-delà de ces valeurs, le choix d'une piste antibruit réduirait trop les marges.
- Autres exclusions : piste contaminée, plafond sous 500 ft, visibilité sous 1 900 m, cisaillement annoncé.
! 15 de travers, 5 arrière.
v b | In a noise abatement departure procedure, thrust must not be reduced below a height of:
+ 800 ft above aerodrome elevation
~ 400 ft above aerodrome elevation | 400 ft est la hauteur minimale usuelle pour accélérer après panne.
~ 1 500 ft above aerodrome elevation | 1 500 ft était utilisé par d'anciennes procédures.
~ 3 000 ft above aerodrome elevation | 3 000 ft marquent la fin de la procédure.
e Hauteur de 240 m, soit 800 ft, au-dessus de l'aérodrome.
@ nadp
# op22 | 08 | The acceptance, packing and labelling of dangerous goods by air follow:
+ the ICAO Technical Instructions, Doc 9284
~ ICAO Doc 4444 | PANS-ATM : gestion du trafic aérien.
~ ICAO Doc 8168 | PANS-OPS : procédures de vol.
~ ICAO Annex 6 alone | Annexe 18 et ses instructions techniques couvrent le sujet.
e L'Annexe 18 pose le principe, le Doc 9284 donne le détail. L'IATA en publie une version pour les compagnies.
? Neuf classes selon le danger principal. Le commandant doit savoir ce qu'il porte, où, et le dire à l'ATC en cas d'urgence.
- 1 explosifs, 2 gaz, 3 liquides inflammables, 4 solides inflammables, 5 comburants, 6 toxiques et infectieux, 7 radioactifs, 8 corrosifs, 9 divers dont lithium.
- NOTOC : information écrite remise au commandant avant le départ.
! NOTOC : quoi, combien, où. À transmettre au contrôle en cas d'urgence.
v b | Lithium batteries belong to dangerous goods class:
+ 9, miscellaneous
~ 4, flammable solids | Elles brûlent, mais leur danger est plus large que cette classe.
~ 8, corrosives | C'est la classe des batteries à acide.
~ 1, explosives | Une batterie n'est pas conçue pour exploser.
e Classe 9 : dangers divers.
v c | The written information about dangerous goods on board (NOTOC) must be given to:
+ the commander, before departure
~ the passengers, during boarding | Ils reçoivent seulement l'information sur ce qui est interdit.
~ the airport fire service only | Le service incendie sera informé par l'équipage et l'exploitant.
~ the controller, with the flight plan | L'ATC est informé en cas d'urgence.
e Il doit pouvoir en parler vite si un incident survient.
# op23 | 09 | A category II approach is flown with a decision height of:
+ below 200 ft but not lower than 100 ft
~ below 100 ft, or no decision height | C'est la catégorie III.
~ 200 ft or more | C'est la catégorie I.
~ below 250 ft but not lower than 200 ft | Catégorie I.
e RVR d'au moins 300 m.
? Plus la hauteur de décision est basse, plus le temps à vue est court. On exige alors plus de l'avion, de l'équipage, du sol et de l'ILS.
- CAT III : RVR de 175 m avec DH de 50 à 99 ft, 125 m ou 75 m selon le guidage au roulage.
- Fail-passive : en panne, l'avion reste compensé et on reprend en main. Fail-operational : une panne n'empêche pas l'atterrissage automatique.
! 200 et 550, 100 et 300, puis moins.
@ cat
v b | In European operations, a low visibility take-off is a take-off with an RVR below:
+ 550 m
~ 800 m | Sans rapport avec la définition.
~ 300 m | Il faut des conditions plus strictes, mais la définition commence plus haut.
~ 1 500 m | Beaucoup trop élevé.
e Sous 550 m. Sous 400 m, il faut une approbation spécifique.
v c | On an ILS approach the reported RVR falls below minima when you are at 700 ft above the aerodrome. You:
+ may continue to the DH
~ must go around immediately | L'interdiction s'applique avant 1 000 ft.
~ must ask the controller for permission | La décision est à l'équipage.
~ may continue below the DH without visual reference | Jamais sans références visuelles, sauf CAT III sans DH.
e Interdiction d'approche : au-dessus de 1 000 ft, on ne poursuit pas sous 1 000 ft si la RVR est insuffisante. En dessous, on peut aller à la DH.
# op24 | 10 | The maximum flight time of a crew member in any 28 consecutive days is:
+ 100 hours
~ 190 hours | 190 heures est la limite de service en 28 jours.
~ 110 hours | 110 heures est la limite de service en 14 jours.
~ 60 hours | 60 heures est la limite de service en 7 jours.
e Et 900 h par année civile, 1 000 h sur 12 mois consécutifs.
? Trois durées, trois fatigues : la semaine, le mois, l'année. Deux compteurs, vol et service, car on se fatigue aussi au sol.
- Service : 60 h en 7 jours, 110 h en 14, 190 h en 28.
! Vol 100, 900, 1 000. Service 60, 110, 190.
v b | The maximum duty time in any 7 consecutive days is:
+ 60 hours
~ 40 hours | Plus bas que la règle.
~ 100 hours | C'est la limite de vol en 28 jours.
~ 110 hours | C'est la limite de service en 14 jours.
e Service total : vol, préparation, formation, mise en place, certaines réserves.
v c | The basic maximum daily flight duty period of an acclimatised crew, best start time and 1 or 2 sectors, is:
+ 13 hours
~ 9 hours | 9 heures est le plancher avec beaucoup d'étapes.
~ 11 hours | C'est la valeur pour un équipage dont l'état d'acclimatation est inconnu.
~ 16 hours | Hors de portée sans renfort et repos en vol.
e Début entre 0600 et 1329, heure de référence. Moins si on commence la nuit ou si on ajoute des étapes.
v d | On the day, with an unaugmented crew, the commander may extend the flight duty period at own discretion by up to:
+ 2 hours
~ 1 hour | 1 heure est l'extension planifiée, possible deux fois en 7 jours.
~ 3 hours | 3 heures valent pour un équipage renforcé.
~ 4 hours | Au-delà de toute limite.
e 2 h, ou 3 h si équipage renforcé, avec compte rendu. Le repos suivant peut être réduit, jamais sous 10 h.
`);
