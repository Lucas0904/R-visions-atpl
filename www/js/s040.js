// 040 Performance humaine : questions, exercices, dessins et leçons.
ATPL.subject('040','Facteurs humains','Human performance and limitations',90,48,{
'01':'Altitude et respiration','02':'Vision','03':'Oreille et illusions','04':'Sommeil et fatigue','05':'Santé et hygiène de vie','06':'Attention, mémoire et erreur','07':'Équipage et décision','08':'Stress et automatisation'});
{
const{ri,pick,shuf,n,fr}=ATPL.h,{I,B,R,V,Y,M,T,L,S,A,av,badge,gal,tab,pa,ci,re}=ATPL.kit,G=(...a)=>ATPL.gen('040',...a),Gr='#8b8474';
// Illusions d'approche
const PI={etroite:['narrower than usual','you feel too high and fly a low approach','Piste étroite : tu te crois trop haut, tu descends trop bas'],large:['wider than usual','you feel too low and fly a high approach','Piste large : tu te crois trop bas, tu restes haut'],monte:['sloping upwards','you feel too high and fly a low approach','Piste montante : tu te crois trop haut, tu descends trop bas'],descend:['sloping downwards','you feel too low and fly a high approach','Piste descendante : tu te crois trop bas, tu restes haut']};
const pis=k=>{const w={etroite:.55,large:1.7,monte:1,descend:1}[k],h={etroite:1,large:1,monte:1.45,descend:.6}[k],b=62*w,t=16*w,y=150-84*h,tr=(b,t,y,c,x='')=>`<path d="M${200-b} 150L${200-t} ${y}H${200+t}L${200+b} 150Z" fill="${c}" ${x}/>`;return S(170,`<rect y="46" width="400" height="124" fill="#9ab07a"/><rect width="400" height="46" rx="12" fill="#cfe3f7"/>${tr(b,t,y,'#4a4a4a')}${pa(`M200 146V${y+6}`,'#fff',2).replace('/>',' stroke-dasharray="10 8"/>')}<path d="M138 150L184 66H216L262 150" fill="none" stroke="${R}" stroke-width="2" stroke-dasharray="5 5"/>${T(390,164,'Red dashes: usual picture',{a:'end',s:11})}`,'Runway seen on approach')};
G('ghp1','03','img','Illusion de forme de piste',()=>{const k=pick(Object.keys(PI)),z=PI[k],hi=z[1].includes('low approach');return{fig:pis(k),q:`The runway is ${z[0]}, and you fly by the picture you are used to. What is the likely result?`,o:[z[1],hi?'you feel too low and fly a high approach':'you feel too high and fly a low approach','you fly a normal path but land fast','you drift to the upwind side of the runway'],ex:`${z[2]}. Contrôle avec le PAPI, le glide ou 300 ft par NM.`}});
// Somatogravique
const som=(k,m)=>S(190,`${L([20,150],[380,150],Gr,2)}${pa('M70 116L210 104Q236 106 240 114Q236 122 210 122L70 124L52 92H66L84 112Z',B,2,'#a9c8ee')}${k?A([150,84],[262,84],V,4)+T(206,74,'Acceleration',{f:V}):A([262,84],[150,84],V,4)+T(206,74,'Deceleration',{f:V})}${A([330,60],[330,128],I,3)}${T(344,132,'Weight',{a:'start',s:11})}${m?A([330,60],[k?284:376,128],R,3)+T(k?282:396,146,'Résultante',{f:R,s:11,a:'end'})+T(200,178,k?'L\'oreille lit cette direction comme le bas : tu crois cabrer':'L\'oreille lit cette direction comme le bas : tu crois piquer',{b:1}):''}`,'Aircraft accelerating or decelerating');
G('ghp2','03','img','Illusion somatogravique',()=>{const k=pick([true,false]);return{fig:som(k,0),q:`In cloud, the aeroplane ${k?'accelerates strongly, as in a go-around':'decelerates strongly, as with speed brakes'}. The pilot may feel:`,o:k?['a pitch-up, and wrongly push the nose down','a pitch-down, and wrongly pull the nose up','a roll to the left','no false sensation at all']:['a pitch-down, and wrongly pull the nose up','a pitch-up, and wrongly push the nose down','a roll to the right','no false sensation at all'],ex:k?'Accélération : fausse sensation de cabré. Danger au décollage ou en remise de gaz de nuit.':'Décélération : fausse sensation de piqué. Danger : tirer à basse vitesse, donc décrocher.'}});
// Courbe stress et performance
const yer=m=>S(200,`${L([40,170],[384,170])}${L([40,170],[40,20])}${pa('M50 160Q120 150 160 80Q210 6 260 80Q300 150 380 160',B,4)}${T(384,190,'Arousal, stress',{a:'end'})}${T(50,18,'Performance',{a:'start'})}${m?T(76,136,'Ennui',{b:1,a:'middle'})+T(210,32,'Optimum',{b:1})+T(340,134,'Surcharge',{b:1}):badge('A',86,134)+badge('B',210,30)+badge('C',334,134)}`,'Performance against arousal');
G('ghp3','08','img','Courbe de Yerkes et Dodson',()=>{const k=pick(['A','B','C']),t={A:['underload, with boredom and poor vigilance','sous-charge : peu de stimulation, vigilance faible'],B:['optimum performance','l\'optimum : assez éveillé, pas débordé'],C:['overload, with narrowed attention','surcharge : l\'attention se resserre et des informations se perdent']};return{fig:yer(0),q:`Which point corresponds to ${t[k][0]}?`,letters:['A','B','C'],ok:k,ex:`${k} : ${t[k][1]}.`}});
// Oeil
const oeil=m=>{const N=['Cornée','Cristallin','Fovéa','Tache aveugle'];return S(200,`${ci(200,100,78,'#fff')}${pa('M136 56Q100 100 136 144',B,6)}<ellipse cx="150" cy="100" rx="12" ry="30" fill="#cfe3f7" stroke="${I}" stroke-width="2"/>${pa('M246 38A78 78 0 0 1 246 162',R,7)}${ci(277,100,6,Y)}<path d="M264 142L320 176L334 158L274 126Z" fill="#fbe3bf" stroke="${I}" stroke-width="2"/>${[[104,70],[150,44],[306,92],[300,190]].map(([x,y],i)=>m?T([88,96,296,330][i],[60,30,96,194][i],N[i],{b:1,s:11,a:i===2?'start':'middle'}):badge('ABCD'[i],[96,150,304,346][i],[72,50,100,174][i])).join('')}${m?T(306,60,'Rétine',{a:'start',f:R,b:1,s:11}):''}`,'Section of the eye')};
G('ghp4','02','img','Anatomie de l\'oeil',()=>{const D=[['cornea, where most of the focusing takes place','la cornée, qui fait environ les deux tiers de la mise au point'],['lens, which adjusts the focus','le cristallin, qui change de forme pour accommoder'],['fovea, where visual acuity is best','la fovéa, remplie de cônes : détail et couleur'],['optic nerve, which creates the blind spot','le nerf optique : aucun récepteur à sa sortie, d\'où la tache aveugle']],i=ri(0,3);return{fig:oeil(0),q:`Which letter shows the ${D[i][0]}?`,letters:['A','B','C','D'],ok:'ABCD'[i],ex:`${'ABCD'[i]} : ${D[i][1]}.`}});
// Calculs
G('ghp5','01','calc','Pression partielle d\'oxygène',()=>{const P={'0':1013,'8 000':753,'10 000':697,'18 000':506,'25 000':376,'34 000':250},k=pick(Object.keys(P)),v=P[k]*.21;return{q:`The ambient pressure at ${k==='0'?'sea level':k+' ft'} is ${n(P[k])} hPa. What is the partial pressure of oxygen in the dry ambient air?`,num:v,tol:3,unit:'hPa',ex:`Loi de Dalton : pression partielle = fraction du gaz × pression totale.\nL'oxygène fait 21 % de l'air à toutes les altitudes de vol.\n0,21 × ${n(P[k])} = ${n(v)} hPa.`}});
G('ghp6','05','calc','Élimination de l\'alcool',()=>{const a=pick([.6,.75,.9,1.05,1.2]);return{q:`Blood alcohol is ${a.toFixed(2)} g/L. Assume a constant elimination of 0.15 g/L per hour. How long until it is zero?`,num:a/.15,tol:.15,unit:'h',ex:`Durée = [[taux de départ|élimination par heure]] = [[${fr(a,2)}|0,15]] = ${fr(a/.15)} h.\nRien ne l'accélère : ni café, ni douche, ni sommeil. L'élimination varie de 0,10 à 0,20 selon les personnes.`}});
G('ghp7','04','calc','Crédit de sommeil',()=>{const s=pick([6,7,8]),w=ri(6,14);return{q:`Using the classic model (1 hour of sleep gives 2 points, 1 hour awake costs 1 point, maximum 16), you sleep ${s} h starting from zero credit, then stay awake ${w} h. What credit remains?`,num:Math.min(16,2*s)-w,tol:.1,unit:'points',neg:true,ex:`Gain : ${s} × 2 = ${2*s} points${s===8?', le maximum':''}.\nDépense : ${w} points.\nReste : ${2*s} − ${w} = ${(2*s-w)<0?'−'+(w-2*s):2*s-w}. ${2*s-w<=0?'Crédit épuisé : l\'envie de dormir est forte.':'Positif, mais le creux circadien peut quand même te rendre somnolent.'}`}});
Object.assign(ATPL.sch,{
pistesill:()=>gal(Object.keys(PI).map(k=>[pis(k),PI[k][2]])),
somato:()=>gal([[som(true,1),'Accélération : fausse montée'],[som(false,1),'Décélération : fausse descente']]),
yerkes:()=>yer(1),oeil:()=>oeil(1),
tuc:()=>tab(['Altitude','Temps utile, environ'],[['20 000 ft','30 min sans effort'],['25 000 ft','3 à 5 min'],['30 000 ft','1 à 2 min'],['35 000 ft','30 à 60 s'],['40 000 ft','15 à 20 s']])+'<p class="lg">Décompression rapide : compte environ la moitié.</p>',
hypo:()=>tab(['Type','Ce qui manque','Cause'],[['Hypoxique','Pression d\'oxygène','Altitude'],['Anémique','Transport par le sang','CO, tabac, don de sang'],['Stagnante','Circulation','Facteur de charge, froid'],['Histotoxique','Utilisation par les cellules','Alcool, certains poisons']]),
oreille:()=>S(190,`${pa('M20 70Q60 86 116 84V116Q60 116 20 130',I,3,'#fbe3bf')}${L([118,78],[118,122],R,5)}${pa('M124 80H190V120H124Z',I,2,'#dbe8f8')}${pa('M176 120Q190 160 230 178',B,5)}${ci(240,84,18,'none',V,5)}${ci(262,66,18,'none',V,5)}${ci(262,102,18,'none',V,5)}${pa('M300 108a16 16 0 1 1 16-16a10 10 0 1 1-10-10',M,5)}${T(118,66,'Tympan',{f:R,b:1})}${T(157,104,'Moyenne',{s:11})}${T(240,184,'Trompe d\'Eustache',{f:B,a:'start'})}${T(252,36,'Canaux : rotation',{f:V,b:1})}${T(330,130,'Cochlée : son',{f:M,b:1})}${T(330,152,'Otolithes : accélération',{s:11})}`,'Oreille'),
suisse:()=>S(180,`${[0,1,2,3].map(i=>{const x=70+i*70;return `<path d="M${x} 40l30-16v116l-30 16z" fill="${Y}" stroke="${I}" stroke-width="2"/>`+[[8,34],[20,64],[10,92]].map(([a,b],j)=>`<ellipse cx="${x+a+4}" cy="${j===1?86:36+b*((i+j)%2?.9:1.1)}" rx="5" ry="8" fill="#f6f1e4" stroke="${I}"/>`).join('')}).join('')}${A([20,86],[372,86],R,3)}${T(376,72,'Accident',{f:R,a:'end',b:1})}${T(200,172,'Organisation, encadrement, conditions, actes : les trous s\'alignent')}`,'Modèle de Reason'),
shell:()=>S(200,`${[['S','Procédures',200,34],['H','Matériel',96,94],['L','Toi',200,94],['E','Milieu',304,94],['L','Les autres',200,154]].map(([a,b,x,y],i)=>re(x-46,y-26,92,52,i===2?'#fbe3bf':'#dbe8f8')+T(x,y,a,{b:1,s:18})+T(x,y+17,b,{s:11})).join('')}`,'Modèle SHELL'),
memoire:()=>S(150,`${[['Sensorielle','moins d\'1 s à quelques s',16],['De travail','7 ± 2 éléments, 10 à 20 s',144],['À long terme','sans limite connue',272]].map(([a,b,x],i)=>re(x,40,112,56,['#dbe8f8','#fbe3bf','#d9ecd6'][i])+T(x+56,64,a,{b:1})+T(x+56,82,b,{s:9})).join('')}${A([128,68],[143,68])}${A([256,68],[271,68])}${T(136,28,'attention',{s:11})}${T(264,28,'répétition',{s:11})}${pa('M328 98Q264 138 206 102',B,3)}${T(266,140,'rappel',{f:B,s:11})}`,'Mémoires'),
srk:()=>tab(['Niveau','Exemple','Erreur typique'],[['Skill, automatisme','Sortir le train','Lapsus, raté : bon plan, mauvais geste'],['Rule, règle','Suivre une check-list','Mauvaise règle, bien appliquée'],['Knowledge, réflexion','Panne jamais vue','Mauvais raisonnement']]),
circa:()=>S(190,`${L([40,150],[384,150])}${L([40,150],[40,24])}${pa('M40 118Q84 146 110 142Q180 120 240 64Q290 34 330 60Q360 90 384 114',R,4)}<rect x="68" y="24" width="68" height="126" fill="#1c5fc4" opacity=".14"/>${T(102,42,'WOCL',{b:1,f:B})}${T(102,58,'0200 à 0559',{f:B,s:11})}${T(300,30,'Température maximale vers 17 à 19 h',{s:11})}${[['0',40],['6',126],['12',212],['18',298],['24',384]].map(([t,x])=>T(x,168,t)).join('')}${T(212,184,'Heure locale du corps')}`,'Rythme circadien'),
sommeil:()=>S(180,`${['Éveil','Paradoxal','Léger','Profond'].map((t,i)=>T(8,34+i*36,t,{a:'start',s:11})).join('')}${pa('M80 30H92V102H104V138H140V102H150V66H160V102H172V138H200V102H214V66H236V102H252V138H262V102H280V66H310V102H330V66H366V30H384',B,3)}${T(232,172,'Cycles d\'environ 90 min : profond d\'abord, paradoxal ensuite')}`,'Cycles du sommeil'),
collision:()=>S(170,`${av(200,140,0,B)}${av(90,50,60,R,.7)}${L([90,50],[200,120],R,2,'stroke-dasharray="6 5"')}${L([90,50],[200,16],Gr,2,'stroke-dasharray="6 5"')}${L([200,120],[200,16],Gr,2,'stroke-dasharray="6 5"')}${T(240,60,'Gisement constant,',{a:'start',b:1})}${T(240,78,'il grossit sur place :',{a:'start'})}${T(240,96,'collision',{a:'start',f:R,b:1})}`,'Gisement constant'),
prise:()=>S(150,`${['Faits','Options','Risques, gains','Décision','Exécution','Contrôle'].map((t,i)=>{const x=36+i*66,w=t.split(', ');return ci(x,60,23,['#dbe8f8','#d9ecd6','#fbe3bf','#f2b8a8','#cfe3f7','#e7dfcd'][i])+T(x,66,'FORDEC'[i],{b:1,s:18})+T(x,106,w[0],{s:11})+(w[1]?T(x,120,w[1],{s:11}):'')+(i<5?A([x+26,60],[x+41,60],I,2):'')}).join('')}`,'FORDEC')});
}
ATPL.bloc('040',String.raw`
# ghp1
? Ton cerveau a appris une seule image de piste : longueur, largeur et angle de l'habitude. Si la piste réelle n'a pas ces proportions, il corrige la hauteur au lieu de corriger l'image.
- Même effet qu'une piste montante : terrain qui monte avant la piste. Même effet qu'une piste descendante : terrain qui descend.
- Trou noir, black hole : nuit, aucun repère avant la piste. On se croit trop haut et on plonge.
! Étroite ou montante : tu te crois haut, danger d'être bas.
@ pistesill
# ghp2
? Les otolithes de l'oreille sentent une force, sans distinguer pesanteur et accélération. Accélérer pousse la résultante vers l'arrière, exactement comme si tu levais le nez.
- Antidote : l'horizon artificiel, cru contre la sensation. En remise de gaz, afficher l'assiette prévue et ne pas la lâcher.
! Accélérer donne une fausse montée. Ralentir, une fausse descente.
@ somato
# ghp3
? Trop peu d'activation : on manque les signaux. Trop : on n'en voit plus que quelques-uns. L'optimum se déplace. Une tâche difficile ou nouvelle demande moins d'activation qu'une tâche simple.
- En croisière longue, tu es à gauche de la courbe. En finale dégradée, tu peux passer à droite d'un coup.
! Ni l'ennui ni la panique : garde de la charge en réserve.
@ yerkes
# ghp4
? La lumière traverse cornée puis cristallin et forme l'image sur la rétine. Les cônes, groupés dans la fovéa, voient le détail et la couleur de jour. Les bâtonnets, autour, voient le mouvement et la faible lumière.
- Tache aveugle : comblée par l'autre oeil. Un montant de pare-brise qui cache un oeil peut faire disparaître un avion.
- Presbytie : cristallin moins souple avec l'âge, vers 45 ans. Myopie : l'image se forme avant la rétine. Hypermétropie : derrière.
! Cônes : centre, jour, couleur. Bâtonnets : bord, nuit, mouvement.
@ oeil
# ghp5
? Monter ne change pas la composition de l'air, mais il y a moins de molécules à chaque inspiration. La pression qui pousse l'oxygène à travers la paroi des alvéoles baisse.
= Dalton : chaque gaz se comporte comme s'il était seul. Dans les alvéoles, la vapeur d'eau et le CO2 prennent aussi leur place, donc la valeur réelle y est plus faible.
- Oxygène pur : 100 % à 33 700 ft donne la même pression alvéolaire que l'air au niveau de la mer. À 40 000 ft, l'équivalent de l'air à 10 000 ft. Au-delà, il faut une pression positive.
! 21 % partout. C'est la pression qui manque, pas le pourcentage.
@ hypo
# ghp6
? Le foie élimine à un rythme constant, quelle que soit la quantité. Donc un taux deux fois plus haut demande deux fois plus de temps.
- Règles : 8 heures sans alcool avant de voler au minimum. Le taux légal pour voler dans l'Union est de 0,2 g/L ou la limite nationale, la plus basse des deux. Prudence : beaucoup de compagnies demandent plus.
- Le sommeil après alcool est de mauvaise qualité, et la gueule de bois dégrade les performances même à taux nul.
! Le temps seul efface l'alcool.
# ghp7
? Ce vieux modèle d'examen résume deux idées : une nuit de 8 heures suffit pour 16 heures d'éveil, et on ne peut pas stocker plus.
- Il ne suffit pas : le rythme circadien ajoute un creux entre 0200 et 0559, même avec du crédit.
! 1 heure dormie, 2 points. Maximum 16.
@ sommeil
# hp01 | 01 | The hypoxia caused by carbon monoxide or heavy smoking is of the type:
+ anaemic (hypaemic)
~ hypoxic | La pression d'oxygène dans l'air est normale. C'est le transport qui échoue.
~ stagnant | La circulation fonctionne, le sang ne porte pas assez.
~ histotoxic | Les cellules sauraient utiliser l'oxygène s'il arrivait.
e Le CO occupe la place de l'oxygène sur l'hémoglobine.
? Le CO se lie à l'hémoglobine environ 200 fois mieux que l'oxygène. Une petite quantité suffit, et il faut des heures pour l'éliminer.
- Un fumeur au sol a déjà une altitude physiologique de plusieurs milliers de pieds.
- Signe : odeur d'échappement, mal de tête, étourdissement. Action : couper le chauffage, ouvrir, oxygène, se poser.
! CO : le sang est occupé.
@ hypo
v b | A pilot pulls high G in a turn and greys out. This lack of oxygen in the brain is:
+ stagnant hypoxia
~ hypoxic hypoxia | L'air respiré n'a pas changé.
~ anaemic hypoxia | Le sang est normal, il n'arrive pas en haut.
~ histotoxic hypoxia | C'est l'effet de l'alcool ou de poisons.
e Le sang descend vers les jambes, la circulation vers la tête ralentit.
v c | Alcohol prevents cells from using oxygen properly. This hypoxia is called:
+ histotoxic
~ stagnant | La circulation est normale.
~ anaemic | L'hémoglobine transporte normalement.
~ hypoxic | L'air contient assez d'oxygène.
e Alcool plus altitude : les effets s'additionnent.
# hp02 | 01 | The most dangerous characteristic of hypoxia is that:
+ it impairs judgement and creates a false sense of well-being
~ it causes sharp pain | S'il y avait une douleur, on le remarquerait.
~ it starts only above 25 000 ft | La vision de nuit baisse dès 5 000 ft environ.
~ it makes the pilot stop breathing | La respiration s'accélère au contraire.
e La victime est la moins capable de s'en rendre compte.
? Le jugement est touché en premier. D'où l'intérêt d'automatismes : alarme, masque, descente, sans réfléchir.
- Signes : euphorie, lèvres bleues, vue en tunnel, gestes lents, calculs faux.
- Facteurs : altitude, durée, vitesse de montée, froid, effort, fatigue, alcool, tabac.
! Doute sur l'oxygène : masque à 100 %, puis on analyse.
@ tuc
v b | The first of the senses to be affected by mild hypoxia is:
+ vision, especially at night
~ hearing | Elle est la plus résistante.
~ touch | Affectée tard.
~ smell | Pas un indicateur utilisable.
e La rétine consomme beaucoup d'oxygène. D'où l'oxygène conseillé de nuit dès 5 000 ft.
# hp03 | 01 | At 35 000 ft after a slow loss of pressurisation, the time of useful consciousness is about:
+ 30 to 60 seconds
~ 3 to 5 minutes | C'est vers 25 000 ft.
~ 10 to 15 minutes | C'est entre 20 000 et 22 000 ft.
~ less than 5 seconds | Trop court, sauf à très haute altitude.
e Encore moins après une décompression rapide ou un effort.
? C'est le temps pendant lequel tu peux encore agir utilement, pas le temps avant l'évanouissement. Lors d'une décompression rapide, l'air est aspiré des poumons et l'oxygène quitte même le sang.
! 25 000 : minutes. 35 000 : une demi-minute à une minute.
@ tuc
v b | Why does a rapid decompression shorten the time of useful consciousness?
+ oxygen flows out of the blood back into the lungs
~ the heart stops for a few seconds | Le coeur accélère.
~ the ears block the airflow | L'oreille n'a pas de rôle dans la respiration.
~ the cold freezes the lungs | Le froid est réel, pas sa conséquence.
e Le gradient s'inverse : la pression alvéolaire est plus basse que celle du sang.
# hp04 | 01 | A nervous pilot has tingling fingers and dizziness, breathing fast at 6 000 ft cabin altitude. The most probable cause is:
+ hyperventilation
~ hypoxia | Peu probable à 6 000 ft chez une personne en bonne santé.
~ decompression sickness | Elle demande une altitude bien plus élevée ou une plongée récente.
~ hypoglycaemia | Tremblement et sueur plutôt que respiration rapide.
e Respirer plus que nécessaire chasse trop de CO2.
? Le CO2 règle la respiration. Quand il baisse, le sang devient plus alcalin et les vaisseaux du cerveau se resserrent : vertiges, fourmillements, spasmes.
- Les signes ressemblent à l'hypoxie. Au-dessus de 10 000 ft de cabine : traite d'abord comme une hypoxie, oxygène.
- Remède : ralentir la respiration, parler à voix haute.
! Bas et anxieux : ralentir. Haut et incertain : oxygène.
v b | Breathing rate is controlled in the body mainly by the level of:
+ carbon dioxide in the blood
~ oxygen in the blood | Un effet réel mais secondaire, à forte altitude surtout.
~ nitrogen in the blood | L'azote est inerte.
~ sugar in the blood | Pas de lien direct.
e C'est pourquoi on ne sent pas l'hypoxie venir.
# hp05 | 01 | After scuba diving with a compressed gas requiring decompression stops, the recommended wait before flying is:
+ 24 hours
~ 12 hours | C'est le minimum après une plongée sans palier.
~ 6 hours | Trop court.
~ 48 hours | Prudent, mais au-delà de la recommandation usuelle d'examen.
e L'azote dissous doit avoir le temps de repartir.
? Sous pression, l'azote se dissout dans les tissus. Monter réduit la pression : il forme des bulles, comme une bouteille que l'on ouvre.
= Loi de Henry : la quantité de gaz dissous est proportionnelle à sa pression.
- Signes : douleurs articulaires, bends ; toux et douleur dans la poitrine, chokes ; peau, creeps ; nerfs, staggers.
- Rare sous 18 000 ft de cabine sans plongée.
! Sans palier 12 heures, avec palier 24 heures.
v b | Pain in the joints after a decompression to 30 000 ft is most likely:
+ decompression sickness, known as the bends
~ barotrauma of the ears | Douleur dans l'oreille, pas dans les articulations.
~ hyperventilation | Fourmillements, sans douleur articulaire.
~ dehydration | Ne donne pas cette douleur soudaine.
e Descendre, oxygène, ne pas masser, consulter même si la douleur cesse.
# hp06 | 03 | Ear barotrauma is most likely during:
+ descent, with a cold
~ climb, in good health | À la montée, l'air sort facilement par la trompe.
~ cruise, with a cold | La pression y est stable.
~ climb, when chewing | Mâcher aide à ouvrir la trompe.
e La trompe d'Eustache laisse sortir l'air mais le laisse mal rentrer.
? À la descente, la pression de la cabine monte. Si la trompe est gonflée par un rhume, l'air ne rejoint pas l'oreille moyenne : le tympan est poussé vers l'intérieur.
- Remèdes : avaler, bâiller, souffler nez pincé, doucement. Si cela bloque : remonter un peu puis redescendre plus lentement.
! Rhume : ne vole pas. Les gouttes cachent le problème et peuvent cesser d'agir en descente.
@ oreille
v b | Gas trapped in a tooth, the sinuses or the gut expands mainly:
+ during climb, according to Boyle's law
~ during descent, according to Boyle's law | En descente, il se contracte.
~ in level cruise | La pression ne change pas.
~ only above 40 000 ft | L'effet commence dès les premiers milliers de pieds.
e Volume et pression sont inversement proportionnels à température constante.
# hp07 | 03 | The "leans" illusion occurs when:
+ a slow roll goes unnoticed, and the correction is felt as a roll the other way
~ the aircraft accelerates in level flight | C'est l'illusion somatogravique.
~ the pilot moves the head during a turn | C'est l'illusion de Coriolis.
~ a single light seems to move | C'est l'autocinétisme.
e Sous environ 2° par seconde, les canaux ne sentent pas la rotation.
? Le liquide des canaux met un certain temps à bouger et 10 à 20 secondes à rattraper la paroi. Une rotation lente ou longue n'est donc plus sentie. Quand elle cesse, on croit tourner dans l'autre sens.
- Spirale : après un virage prolongé, tu te crois à plat mais tu perds de l'altitude. Tirer serre le virage. Il faut d'abord remettre les ailes à plat.
! L'oreille sent les changements, pas la position. Crois l'horizon.
@ oreille
v b | Moving the head sharply while in a steady turn in cloud can cause:
+ a strong tumbling sensation called the Coriolis illusion
~ the leans | Elle vient d'une inclinaison non perçue, sans mouvement de tête.
~ autokinesis | Elle concerne un point lumineux fixe la nuit.
~ a graveyard spiral immediately | La spirale suit un virage non perçu qui dure.
e Deux canaux sont stimulés en même temps. En IMC, bouge les yeux avant la tête.
v c | The semicircular canals detect:
+ angular acceleration
~ linear acceleration | Rôle des otolithes.
~ constant rate of turn | Après 10 à 20 secondes, plus rien n'est senti.
~ sound pressure | Rôle de la cochlée.
e Trois canaux, trois axes. Les otolithes sentent pesanteur et accélération rectiligne.
# hp08 | 02 | Full dark adaptation of the eyes takes about:
+ 30 minutes
~ 7 minutes | C'est la durée des cônes. Les bâtonnets sont plus longs.
~ 2 minutes | Insuffisant.
~ 2 hours | Trop long.
e Une lumière vive détruit l'adaptation en quelques secondes.
? Les bâtonnets utilisent un pigment, la rhodopsine, qui se reconstitue lentement dans le noir. L'oxygène, la vitamine A et l'absence de tabac l'aident.
- La nuit, regarde à côté de l'objet, de 10° environ : l'image tombe alors sur les bâtonnets.
- Près d'un orage la nuit : lumière de poste à fond pour limiter l'éblouissement par les éclairs.
! Cônes 7 minutes, bâtonnets 30.
@ oeil
v b | To see a faint light at night, you should:
+ look slightly to one side of it
~ stare directly at it | La fovéa n'a pas de bâtonnets : il disparaît.
~ close one eye | On perd de la sensibilité.
~ blink rapidly | Cela n'agit pas sur les récepteurs.
e Vision excentrée, de 10° environ.
v c | A pilot stares at a single star in a dark sky and it seems to move. This is:
+ autokinesis
~ the Coriolis illusion | Elle vient de l'oreille interne.
~ flicker vertigo | Elle vient d'une lumière clignotante.
~ empty field myopia | L'oeil accommode trop près, sans mouvement apparent.
e Bouge le regard et trouve d'autres repères.
# hp09 | 02 | An aircraft on a collision course, both flying straight at constant speed, appears in the windscreen as:
+ stationary, growing slowly then very fast
~ moving steadily from side to side | S'il se déplace, il passera devant ou derrière.
~ moving quickly upwards | Il ne serait pas sur ta trajectoire.
~ a flickering dot | Aucun lien avec une collision.
e Gisement constant, distance qui diminue.
? L'oeil périphérique détecte le mouvement. Un objet immobile n'attire donc pas l'attention, et c'est justement le dangereux.
- Balayage : par secteurs de 10° environ, avec un arrêt d'au moins 1 seconde. En mouvement, l'oeil est presque aveugle.
- Ciel vide : l'oeil se règle à un mètre ou deux, myopie de champ vide. Regarde un objet lointain de temps en temps.
! Il ne bouge pas et il grossit : évite.
@ collision
v b | The recommended technique for scanning the sky for traffic is:
+ short pauses on successive sectors of about 10°
~ one continuous sweep from side to side | L'oeil ne voit presque rien pendant un mouvement continu.
~ staring straight ahead | On ne couvre qu'un petit angle.
~ looking only when TCAS warns | Tout le trafic n'a pas de transpondeur.
e Pause d'une seconde au moins, puis retour aux instruments.
# hp10 | 04 | The window of circadian low (WOCL), as defined in flight time rules, is:
+ 02:00 to 05:59 in the time zone to which the crew member is acclimatised
~ 00:00 to 03:59 local time | Trop tôt.
~ 05:00 to 07:59 local time | Trop tard.
~ 13:00 to 15:00 local time | C'est le petit creux d'après déjeuner, pas le WOCL.
e La température du corps est minimale vers 5 h.
? L'horloge interne commande température, vigilance et sommeil. Au minimum de température, performance et envie de lutter sont au plus bas.
- Sans repères extérieurs, l'horloge vit sur environ 24 à 25 heures. La lumière est le principal signal qui la recale.
! Dormir quand la température baisse, travailler quand elle monte.
@ circa
v b | Jet lag is usually harder after a flight:
+ eastbound, because the day is shortened
~ westbound, because the day is lengthened | L'horloge interne, plus longue que 24 heures, s'allonge facilement.
~ north to south, because of climate | Pas de changement de fuseau, donc pas de décalage.
~ of any direction, equally | La direction compte.
e Il faut avancer son horloge, ce qui est contre nature. Compte environ un jour par fuseau et demi vers l'ouest, et par fuseau vers l'est.
# hp11 | 04 | During a normal night, deep slow-wave sleep occurs mainly:
+ in the first cycles of the night
~ in the last cycles of the night | C'est le sommeil paradoxal qui domine alors.
~ equally in every cycle | La répartition change au cours de la nuit.
~ only in naps | On cherche justement à l'éviter dans une sieste courte.
e Le profond répare le corps, le paradoxal aide mémoire et humeur.
? Cycles d'environ 90 minutes. Le corps prend d'abord ce qui manque le plus : le profond. Une nuit écourtée au matin prive de paradoxal.
- Sieste au poste : 20 à 30 minutes, pour éviter le sommeil profond et l'inertie au réveil.
- Inertie du sommeil : 15 à 30 minutes de réveil difficile. Ne prends pas les commandes tout de suite.
! Sieste courte, puis délai avant d'agir.
@ sommeil
v b | A controlled rest on the flight deck should be short mainly to avoid:
+ deep sleep and the sleep inertia that follows
~ dreaming | Le paradoxal arrive bien plus tard.
~ dehydration | Sans rapport direct.
~ losing currency | Aucun lien réglementaire.
e Procédure définie par l'exploitant : un seul pilote à la fois, l'autre est prévenu et éveillé.
v c | Which form of fatigue is removed by one good night of sleep?
+ acute, short-term fatigue
~ chronic, long-term fatigue | Elle demande de changer le rythme et parfois un suivi médical.
~ both at once | La chronique ne se répare pas en une nuit.
~ neither | L'aiguë, si.
e La chronique vient de déficits répétés. La personne ne se rend plus compte de son état.
# hp12 | 05 | The body mass index of a pilot of 1.80 m and 81 kg is:
+ 25 kg per m²
~ 45 kg per m² | On a oublié de mettre la taille au carré.
~ 22 kg per m² | Ce serait pour 71 kg.
~ 30 kg per m² | Ce serait pour 97 kg.
e 1,80 × 1,80 = 3,24, puis 81 divisé par 3,24 = 25.
? L'IMC repère un risque de santé dans une population. Il ne distingue pas muscle et graisse.
= IMC = [[masse en kg|taille en m × taille en m]].
- De 18,5 à 25 : normal. De 25 à 30 : surpoids. Au-dessus de 30 : obésité.
! Masse sur taille au carré.
v b | The main risk factors for coronary heart disease that you can change include:
+ smoking, high blood pressure and lack of exercise
~ age and family history | Réels, mais on ne peut pas les changer.
~ gender and height | On ne peut pas les changer.
~ eyesight and hearing | Aucun lien causal.
e Cause fréquente de perte de licence et d'incapacité.
# hp13 | 05 | The most common cause of pilot incapacitation in flight is:
+ gastro-intestinal upset
~ heart attack | Plus grave mais beaucoup plus rare.
~ epileptic seizure | Rare, et écartée par la sélection médicale.
~ hypoxia | Rare en avion pressurisé.
e D'où des repas différents pour les deux pilotes.
? L'incapacité brutale est facile à voir. L'incapacité subtile est plus dangereuse : la personne est assise, yeux ouverts, mais ne traite plus rien.
- Règle des deux appels : pas de réponse à deux annonces, ou à une annonce avec écart important, donc incapacité supposée. Tu prends les commandes.
! Deux silences : « I have control ».
v b | The other pilot does not respond to a second standard call during approach. You should:
+ assume incapacitation and take control
~ repeat the call until an answer comes | Le temps est compté près du sol.
~ ask the cabin crew before acting | D'abord voler, ensuite appeler la cabine.
~ wait for the landing to investigate | L'avion peut dévier d'ici là.
e Prendre les commandes, sécuriser la trajectoire, appeler la cabine, urgence.
# hp14 | 05 | A pilot takes an over-the-counter antihistamine for hay fever. The main concern is:
+ drowsiness and slower reactions
~ loss of licence for life | La prise ne supprime pas la licence, mais elle peut interdire de voler.
~ improved night vision | Aucun effet de ce genre.
~ increased appetite | Sans portée opérationnelle.
e Demander l'avis d'un médecin aéronautique avant de voler.
? Deux questions à se poser : la maladie me permet-elle de voler ? Le médicament me le permet-il ? Souvent la première suffit à dire non.
- Liste mémo : IM SAFE, maladie, médicament, stress, alcool, fatigue, alimentation.
- Don de sang : attendre au moins 24 heures. Anesthésie locale ou dentaire : 24 heures. Anesthésie générale : 48 heures, ou selon l'avis du médecin.
! Malade ou sous médicament : au sol jusqu'à avis contraire.
v b | In the memory aid IM SAFE, the letter S stands for:
+ stress
~ sleep | Le sommeil est dans F, fatigue.
~ speed | Sans rapport avec l'état du pilote.
~ smoking | Mauvais pour la santé, mais pas cette lettre.
e Illness, medication, stress, alcohol, fatigue, eating.
# hp15 | 06 | The capacity of working (short-term) memory is about:
+ 7 items, plus or minus 2, for 10 to 20 seconds
~ 20 items for several minutes | Très au-dessus de la capacité réelle.
~ unlimited, for a lifetime | C'est la mémoire à long terme.
~ 3 items for a few hours | La durée est bien plus courte.
e Une longue clairance dépasse cette capacité : écris-la.
? Sans répétition, l'information disparaît. Une interruption suffit donc à effacer une fréquence ou une altitude.
- Regrouper, chunking : 1 2 1 5 devient 121,5, un seul élément.
- Long terme : sémantique, le sens des choses ; épisodique, les événements ; procédurale, les gestes.
! 7 ± 2 et 20 secondes : note.
@ memoire
v b | Knowing how to ride a bicycle or flare an aeroplane is stored in:
+ procedural memory
~ semantic memory | Elle garde les faits, comme la définition de V1.
~ episodic memory | Elle garde les événements vécus.
~ working memory | Elle est temporaire.
e Difficile à expliquer avec des mots, très résistante à l'oubli.
# hp16 | 06 | Selecting flaps up when you intended gear up, although you knew the right action, is a:
+ slip, at skill-based level
~ mistake, at knowledge-based level | L'intention serait fausse. Ici elle était bonne.
~ violation | Une violation est volontaire.
~ latent failure | Elle est cachée dans l'organisation, bien avant le vol.
e Bon plan, geste raté. Les experts y sont exposés, car ils agissent sans contrôle conscient.
? Rasmussen distingue trois niveaux. Plus on est expert, plus on agit en automatique : vite et sans effort, mais sans vérifier.
- Parade : forme différente des leviers, regarder ce qu'on touche, annoncer et confirmer.
! Slip : geste. Lapse : oubli. Mistake : mauvais plan. Violation : exprès.
@ srk
v b | A crew applies the correct checklist to the wrong failure. This error is:
+ rule-based
~ skill-based | Le geste est bien exécuté.
~ knowledge-based | Il n'y avait pas de raisonnement nouveau, une règle a été choisie.
~ a violation | Personne n'a voulu enfreindre une règle.
e Bonne règle au mauvais moment. Confirmer la panne à deux avant de lire.
v c | An unfamiliar combination of failures not covered by any procedure requires behaviour that is:
+ knowledge-based
~ skill-based | L'automatisme n'existe pas pour du nouveau.
~ rule-based | Aucune règle ne couvre le cas.
~ reflex-based | Les réflexes ne résolvent pas un problème.
e Lent, fatigant, sujet à l'erreur. D'où le besoin de temps et de partage à deux.
# hp17 | 06 | In Reason's "Swiss cheese" model, an accident occurs when:
+ holes in several layers of defence line up
~ one person makes a single error | Une seule erreur est normalement arrêtée par une autre barrière.
~ all defences are removed | Elles existent mais ont chacune des trous.
~ the aircraft is badly designed | C'est au plus un trou parmi d'autres.
e Défaillances actives au poste, latentes dans l'organisation.
? Le modèle déplace la question : au lieu de « qui a fauté ? », on demande « pourquoi les défenses n'ont-elles pas arrêté l'erreur ? ».
- Latente : décision, planning, conception, formation. Peut dormir des années.
- Active : geste au poste, effet immédiat.
! Boucher un seul trou suffit à casser la chaîne.
@ suisse
v b | A poorly designed roster that produces tired crews is an example of:
+ a latent failure
~ an active failure | Son effet n'est pas immédiat et l'auteur n'est pas au poste.
~ a slip | Un raté est un geste individuel.
~ a violation | Le planning peut être parfaitement légal.
e La cause est loin de l'accident, dans le temps et dans l'espace.
# hp18 | 06 | In the SHELL model, a cockpit switch that is hard to reach is a mismatch between:
+ liveware and hardware
~ liveware and software | Software : procédures, cartes, check-lists.
~ liveware and environment | Environment : météo, bruit, température, organisation.
~ liveware and liveware | C'est la relation entre personnes.
e L'être humain est au centre, chaque bord doit s'ajuster à lui.
? Les blocs ont des bords irréguliers : une personne n'est pas standard. L'erreur naît à la jonction, pas dans le bloc.
! S procédures, H matériel, E milieu, L l'humain et les autres.
@ shell
v b | A confusing checklist layout is, in the SHELL model, a problem at the interface:
+ liveware and software
~ liveware and hardware | Le support papier est du software, car on parle de l'information.
~ hardware and environment | Le modèle est centré sur l'humain.
~ liveware and liveware | Ce serait un problème de communication entre membres.
e Software veut dire ici règles et documents, pas programmes.
# hp19 | 07 | The most effective leadership style on a flight deck is generally:
+ a commander who keeps authority and encourages input from the other pilot
~ a commander who decides alone without consultation | Autocratique : le copilote cesse de parler.
~ a commander who lets everybody decide | Laissez-faire : personne ne commande.
~ two pilots with exactly equal authority | Il faut une décision finale claire.
e Gradient d'autorité ni trop fort, ni trop plat.
? Un gradient trop raide fait taire celui qui a vu l'erreur. Trop plat, il crée un flou au moment de décider. En urgence avec peu de temps, le commandant peut devenir directif.
- Synergie : à deux, on fait mieux que la somme des deux.
- S'affirmer : fait, inquiétude, proposition, demande d'accord. Exemple : « we are 500 ft low, I suggest go around ».
! Autorité avec participation.
v b | A very steep authority gradient between commander and co-pilot mainly increases the risk that:
+ the co-pilot does not report an error made by the commander
~ the commander is never obeyed | Il est obéi, trop.
~ workload is shared too evenly | Le travail est au contraire mal partagé.
~ the co-pilot takes control too often | Il n'ose pas.
e Cause classique d'accidents avec un équipage en bon état et un avion sain.
# hp20 | 07 | Non-verbal signals, such as posture and tone, in face-to-face communication:
+ carry a large part of the message, and are lost over the radio
~ have no influence on the message | On les lit sans y penser.
~ replace the need for words in the cockpit | Ils sont ambigus. Les annonces standard restent nécessaires.
~ are identical in all cultures | Beaucoup varient selon la culture.
e La radio et l'interphone en perdent la plus grande partie : phrases standard et collationnement.
? Communiquer, c'est vérifier que l'autre a reconstruit la même idée. Le retour, feedback, ferme la boucle.
- Émetteur, codage, canal, décodage, récepteur, retour. Une erreur est possible à chaque étape.
! Message envoyé ne veut pas dire message compris.
v b | The purpose of a read-back is to:
+ let the sender check that the message was understood correctly
~ confirm that the radio works | Un essai radio suffit pour cela.
~ show politeness | Le but est opérationnel.
~ gain time to think | Conséquence possible, pas le but.
e C'est la boucle de retour. Si le contrôleur ne corrige pas, l'erreur passe.
# hp21 | 07 | A crew continues an approach below minima because the destination is close and a landing was planned. This bias is called:
+ plan continuation bias
~ confirmation of hypoxia | Sans rapport.
~ risky shift | Un groupe prend parfois plus de risques que chacun seul. Ici, c'est l'attachement au plan.
~ habituation | C'est s'habituer à un signal répété.
e Aussi appelé « get-home-itis » ou objectif destination.
? Plus on est proche du but, plus on a investi et plus changer coûte à l'esprit. En parallèle, on cherche les indices qui vont dans notre sens : biais de confirmation.
- Parade : fixer les limites avant, à froid. « Sous tel carburant ou telle visibilité, on part. »
- Méthode FORDEC : faits, options, risques et bénéfices, décision, exécution, contrôle.
! Décide des portes de sortie avant d'en avoir besoin.
@ prise
v b | Looking only for information that supports your first idea is called:
+ confirmation bias
~ halo effect | On juge toute la personne d'après une seule qualité.
~ risky shift | Effet de groupe sur la prise de risque.
~ regression | Retour à une ancienne habitude sous stress.
e Antidote : demander « qu'est-ce qui prouverait que j'ai tort ? »
v c | In the decision tool FORDEC, the letter C stands for:
+ check, meaning review the result of the decision
~ climb | L'outil n'est pas une manoeuvre.
~ cooperation | Souhaitable, mais ce n'est pas la lettre.
~ commander | La décision est bien la sienne, mais la lettre est autre.
e Facts, options, risks and benefits, decision, execution, check.
# hp22 | 08 | Under high stress, attention typically:
+ narrows on one element, with loss of the overall picture
~ widens to cover all instruments | C'est l'inverse.
~ is not affected if the pilot is experienced | L'expérience aide, sans rendre immunisé.
~ moves only to the radio | Le son est même souvent le premier perdu.
e Vision et écoute en tunnel : on n'entend plus une alarme.
? Le corps se prépare à fuir ou combattre : adrénaline, coeur, muscles. Bien pour courir, mauvais pour réfléchir.
- Étapes de réaction, selon Selye : alarme, résistance, épuisement.
- Le stress dépend de l'écart entre ce que tu crois devoir faire et ce que tu crois pouvoir faire.
- Parade : ralentir, répartir les tâches, revenir à « aviate, navigate, communicate ».
! Piloter, puis naviguer, puis communiquer.
@ yerkes
v b | Stress in a given situation depends mainly on:
+ the gap between perceived demand and perceived ability
~ the objective difficulty only | Deux pilotes vivent le même vol différemment.
~ the number of flight hours only | L'expérience n'est qu'un facteur.
~ the weather only | C'est un facteur parmi d'autres.
e L'entraînement réduit le stress en augmentant la capacité perçue.
v c | The three phases of the general adaptation syndrome are, in order:
+ alarm, resistance, exhaustion
~ resistance, alarm, exhaustion | L'alarme vient en premier.
~ alarm, exhaustion, resistance | L'épuisement est la fin.
~ perception, decision, action | C'est le traitement de l'information.
e Selye. Un stress sans fin conduit à l'épuisement.
# hp23 | 08 | A typical risk of highly automated flight decks is:
+ loss of mode awareness and decay of manual skills
~ increased physical workload | Elle diminue.
~ a permanent increase in vigilance | L'homme surveille mal un système fiable.
~ less need for monitoring | La surveillance devient la tâche principale.
e Surveiller longtemps sans agir est une tâche où l'humain est faible.
? L'automatisme retire du travail quand il y en a peu et en ajoute quand il y en a beaucoup, comme lors d'un changement de piste en approche.
- Complaisance : on fait confiance sans vérifier, car il a toujours marché.
- Règle : lire les modes actifs au FMA, l'annoncer, et baisser le niveau d'automatisme dès qu'il surprend.
! « Que fait-il ? » sans réponse : débraye et pilote.
v b | You do not understand why the autopilot is levelling off. The best response is to:
+ use a lower level of automation, or fly manually
~ reprogram the FMS until it behaves | Tête basse pendant que l'avion dévie.
~ wait to see what happens | La surprise peut coûter très vite de l'altitude ou de la vitesse.
~ switch off the flight displays | On perdrait l'information nécessaire.
e D'abord la trajectoire, ensuite la compréhension.
# hp24 | 08 | A pilot under pressure uses the procedure of a previous aircraft type. This is called:
+ negative transfer, or regression to an old habit
~ positive transfer | Il aiderait. Ici, l'ancienne habitude gêne.
~ habituation | C'est ne plus réagir à un signal répété.
~ shaping | C'est l'apprentissage par étapes.
e Fréquent dans les premiers mois sur un nouveau type.
? Un apprentissage ancien et répété reste plus fort que le nouveau. Sous stress, le plus fort ressort.
- Surapprentissage : continuer à s'entraîner après avoir réussi, pour que le bon geste soit le plus fort.
- Phases d'acquisition : cognitive, associative, automatique.
! Nouveau type : répète les gestes qui changent, pas ceux qui restent pareils.
v b | The three stages in learning a motor skill are, in order:
+ cognitive, associative, autonomous
~ autonomous, cognitive, associative | L'automatisme arrive en dernier.
~ associative, autonomous, cognitive | La compréhension vient en premier.
~ alarm, resistance, exhaustion | C'est la réaction au stress.
e Comprendre, relier, automatiser.
`);
