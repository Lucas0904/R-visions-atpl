// 021 Cellule, systèmes, électricité et motorisation : questions, exercices, dessins et leçons.
ATPL.subject('021','Cellule et systèmes','Airframe, systems, electrics, power plant',120,80,{
'01':'Structure','02':'Hydraulique','03':'Train, roues et freins','04':'Commandes de vol','05':'Pneumatique et pressurisation','06':'Dégivrage','07':'Carburant','08':'Électricité','09':'Moteur à pistons et hélice','10':'Turbomachines','11':'Protection et oxygène'});
{
const{ri,pick,shuf,n,fr}=ATPL.h,{I,B,R,V,Y,M,T,L,S,A,badge,gal,tab,pa,ci,re}=ATPL.kit,G=(...a)=>ATPL.gen('021',...a),Gr='#8b8474';
const lettres=['A','B','C','D','E','F'],demande=(id,ch,nom,noms,dessin,q)=>G(id,ch,'img',nom,()=>{const i=ri(0,noms.length-1);return{fig:dessin(0),q:q||`Which letter shows the ${noms[i][0]}?`,letters:lettres.slice(0,noms.length),ok:lettres[i],ex:`${lettres[i]} : ${noms[i][1]}.`}});
// Circuit hydraulique
const HY=[['reservoir','le réservoir, qui garde le liquide, l\'alimente sous légère pression et absorbe les variations de volume'],['engine-driven pump','la pompe, qui fournit le débit. La pression naît de la résistance en aval'],['pressure relief valve','la soupape de surpression, qui renvoie au réservoir si la pression dépasse la limite'],['accumulator','l\'accumulateur : gaz et liquide séparés, il amortit les à-coups et garde une réserve'],['selector valve','le sélecteur, qui envoie la pression d\'un côté du vérin et relie l\'autre au retour'],['actuator','le vérin, qui change la pression en force']];
const hyd=m=>{const N=['Réserv.','Pompe','Soupape','Accu.','Sélecteur','Vérin'],et=(i,x,y)=>m?T(x,y,N[i],{b:1,s:11}):badge(lettres[i],x,y-4);
 return S(222,pa('M60 72V160H100M136 160H330V130M322 96V30H280V44M170 160V120M240 160V140',R,4)+pa('M340 96V20H212V44M354 113H380V8H60V26M170 86V70H86',B,3)+re(34,26,52,46,'#cfe3f7')+ci(118,160,18,'#fff')+pa('M110 168L128 160L110 152Z',I,2,I)+re(156,86,28,34)+pa('M170 92V114M163 107L170 114L177 107',I,2)+ci(240,122,18,'#fbe3bf')+pa('M222 122H258',I,2)+re(306,96,48,34)+pa('M314 122L346 104M314 104L346 122',I,2)+re(200,44,90,32)+pa('M232 44V76',I,6)+pa('M200 60H180',I,6)+et(0,60,53)+et(1,118,m?194:202)+et(2,m?170:204,m?82:107)+et(3,m?278:274,m?126:126)+et(4,m?352:330,m?144:150)+et(5,m?262:262,m?64:64)+T(14,214,'Red: pressure',{a:'start',s:11,f:R})+T(386,214,'Blue: return',{a:'end',s:11,f:B}),'Hydraulic system')};
demande('gsy1','02','Circuit hydraulique',HY,hyd);
// Turboréacteur double flux
const TF=[['fan','la soufflante, qui donne la plus grande partie de la poussée sur un moteur à fort taux de dilution'],['low-pressure compressor','le compresseur basse pression, sur le même arbre que la soufflante'],['high-pressure compressor','le compresseur haute pression, entraîné par la turbine haute pression'],['combustion chamber','la chambre de combustion, où l\'on brûle à pression presque constante'],['turbine section','les turbines, qui prennent l\'énergie nécessaire aux compresseurs et à la soufflante'],['exhaust nozzle','la tuyère, qui transforme la pression restante en vitesse']];
const tf=m=>{const N=['Fan','BP','HP','Chambre','Turbines','Tuyère'],X=[62,112,158,208,262,336],pal=(x,a,b,k,c)=>Array.from({length:k},(_,i)=>L([x+i*11,110-a+i*b],[x+i*11,110+a-i*b],c,4)).join('');
 return S(224,pa('M40 30Q30 40 36 46L250 40L290 52L250 24Z',I,2,'#cfd6da')+pa('M40 190Q30 180 36 174L250 180L290 168L250 196Z',I,2,'#cfd6da')+pa('M92 78L180 88H236L290 74L372 96V124L290 146L236 132H180L92 142Z',I,2,'#e7dfcd')+pa('M36 110Q44 92 60 92H300Q330 104 356 110Q330 116 300 128H60Q44 128 36 110Z',I,1.5,'#b9b2a0')+pal(62,62,0,1,B)+pal(100,28,1.5,3,B)+pal(144,22,1.5,4,'#3f7fcd')+re(192,90,34,10,'#f3a23b',I,3)+re(192,120,34,10,'#f3a23b',I,3)+pal(248,20,-2,2,R)+pal(274,26,-1.5,2,'#d9682a')+A([60,58],[170,54],B)+A([330,110],[388,110],R)+X.map((x,i)=>m?T(x,i===0?20:i%2?166:210,N[i],{b:1,s:11}):badge(lettres[i],x,i===0?18:i%2?160:208)+(i?L([x,i%2?150:197],[x,i%2?128:130],Gr,1.2):'')).join(''),'Turbofan engine section')};
demande('gsy2','10','Turboréacteur double flux',TF,tf);
// Quatre temps
const TM=['induction','compression','power','exhaust'],temps=k=>{const y=[96,78,92,80][k],up=k===1||k===3;return pa('M150 170V40H250V170',I,5)+re(153,y,94,30,'#b9b2a0')+L([200,y+30],[200+(k%2?-18:18),170],I,6)+L([172,14],[172,k===0?56:44],B,4)+L([162,k===0?58:44],[182,k===0?58:44],B,6)+L([228,14],[228,k===3?56:44],R,4)+L([218,k===3?58:44],[238,k===3?58:44],R,6)+(k===2?`<path d="M200 48l6 14 14-4-8 12 8 12-14-3-6 13-6-13-14 3 8-12-8-12 14 4z" fill="${Y}" stroke="${R}"/>`:'')+(up?A([284,136],[284,74],I,4):A([284,74],[284,136],I,4))+T(130,30,'Admission',{f:B,a:'end'})+T(270,30,'Échappement',{f:R,a:'start'})};
G('gsy3','09','img','Cycle à quatre temps',()=>{const k=ri(0,3),e=['soupape d\'admission ouverte, piston vers le bas : admission','deux soupapes fermées, piston vers le haut : compression','deux soupapes fermées, piston poussé vers le bas : détente, le seul temps moteur','soupape d\'échappement ouverte, piston vers le haut : échappement'];return{fig:S(180,temps(k),'Piston engine cylinder').replace('Admission','Inlet').replace('Échappement','Exhaust'),q:'Which stroke of the four-stroke cycle is shown?',o:[TM[k],...TM.filter((_,i)=>i!==k)],ex:`Ici, ${e[k]}.`}});
// Batteries
const bat=(ser,v,c)=>{const b=(x,y)=>re(x,y,70,40,'#cfe3f7')+T(x+35,y+18,`${v} V`)+T(x+35,y+33,`${c} Ah`)+T(x-10,y+16,'+',{b:1,f:R,s:18})+T(x+80,y+16,'−',{b:1,f:B,s:18});return S(170,ser?b(80,64)+b(240,64)+pa('M88 64V30H40M142 64V44H248V64M302 64V30H360',I,3):b(165,30)+b(165,112)+pa('M173 30V18H70V96H173V112M227 30V18H330V96H227V112M70 60H36M330 60H364',I,3),'Two batteries connected')};
G('gsy4','08','img','Batteries en série ou en parallèle',()=>{const s=pick([true,false]),v=12,c=pick([20,30,40,45]);return{fig:bat(s,v,c),q:'What do the two batteries deliver together?',o:(s?[[24,c],[12,2*c],[24,2*c],[12,c]]:[[12,2*c],[24,c],[24,2*c],[12,c]]).map(([a,b])=>`${a} V and ${b} Ah`),ex:s?`Série : le plus de l'une au moins de l'autre. Les tensions s'ajoutent, 24 V, la capacité reste ${c} Ah.`:`Parallèle : les plus ensemble, les moins ensemble. La tension reste 12 V, les capacités s'ajoutent, ${2*c} Ah.`}});
// Calculs
G('gsy5','05','calc','Pression différentielle cabine',()=>{const P={250:5.45,290:4.57,310:4.17,330:3.8,350:3.46,370:3.14,390:2.86,410:2.59},f=pick(Object.keys(P)),C={6000:11.78,7000:11.34,8000:10.92},c=pick(Object.keys(C)),v=C[c]-P[f];return{q:`FL${f}: outside pressure ${P[f]} psi. Cabin altitude ${n(c)} ft: cabin pressure ${C[c]} psi. What is the differential pressure?`,num:v,tol:.06,unit:'psi',ex:`Pression différentielle = pression cabine − pression extérieure.\n${fr(C[c],2)} − ${fr(P[f],2)} = ${fr(v,2)} psi. ${v>8.3?'C\'est proche de la limite courante d\'un avion de ligne, de 8 à 9 psi environ.':'C\'est une valeur normale en croisière.'}`}});
G('gsy6','02','calc','Force d\'un vérin',()=>{const p=pick([1500,3000,5000]),a=pick([2,3,4,5,6,8]);return{q:`System pressure ${n(p)} psi acts on an actuator piston of ${a} square inches. What force is produced?`,num:p*a,tol:20,unit:'lbf',ex:`Force = pression × surface.\n${n(p)} × ${a} = ${n(p*a)} lbf.\nLe même vérin sous une pression double donnerait une force double : d'où l'intérêt des circuits à 5 000 psi, plus petits et plus légers.`}});
G('gsy7','10','calc','Taux de dilution',()=>{const c=ri(40,120,10),k=pick([4,5,6,8,9,10,11]),f=c*k;return{q:`Mass flow: ${n(f)} kg/s through the bypass duct and ${c} kg/s through the core. What is the bypass ratio?`,num:k,tol:.1,unit:': 1',ex:`Taux de dilution = [[débit secondaire|débit primaire]] = [[${f}|${c}]] = ${k}.\nIl compare les deux flux entre eux, pas au débit total.`}});
G('gsy8','08','calc','Fréquence d\'un alternateur',()=>{const p=pick([4,6,8]),v=48000/p;return{q:`A generator has ${p} poles (${p/2} pole pairs) and must deliver 400 Hz. At what speed must it turn?`,num:v,tol:30,unit:'rpm',ex:`Fréquence = [[tours par minute × paires de pôles|60]].\nDonc tours par minute = [[400 × 60|${p/2}]] = ${n(v)} rpm.\nC'est l'IDG ou le CSD qui garde cette vitesse quand le régime moteur change.`}});
G('gsy9','08','calc','Courant consommé',()=>{const u=pick([28,115]),i=u===28?ri(5,50,5):ri(5,40,5),w=u*i;return{q:`A ${u===28?'28 V DC':'115 V AC resistive'} load uses ${n(w)} W. What current does it draw?`,num:i,tol:.3,unit:'A',ex:`Puissance P = U × I, donc I = [[P|U]].\nI = [[${n(w)}|${u}]] = ${i} A. ${u===28?'À puissance égale, le même appareil en 115 V demanderait quatre fois moins de courant, donc des fils plus fins.':'En alternatif avec bobines ou condensateurs, il faudrait aussi le facteur de puissance.'}`}});
G('gsy10','09','calc','Pression d\'admission et cylindrée',()=>{const b=pick([4,6]),c=pick([5.2,5.9,6.4,8.5]),v=b*c;return{q:`A ${b}-cylinder engine: total swept volume ${fr(v).replace(',','.')} litres, total clearance volume ${fr(v/7.5,2).replace(',','.')} litres. What is the compression ratio?`,num:8.5,tol:.15,unit:': 1',ex:`Volume au point mort bas : cylindrée + volume mort = ${fr(v)} + ${fr(v/7.5,2)} = ${fr(v+v/7.5,2)} L.\nRapport = [[volume total|volume mort]] = [[${fr(v+v/7.5,2)}|${fr(v/7.5,2)}]] = 8,5.\nCe rapport est fait de volumes, pas de pressions.`}});
Object.assign(ATPL.sch,{
hyd:()=>hyd(1),tfan:()=>tf(1),
temps:()=>gal(['1. Admission : le piston aspire','2. Compression : le mélange est serré','3. Détente : le seul temps moteur','4. Échappement : les gaz sortent'].map((t,k)=>[S(180,temps(k),t),t])),
bats:()=>gal([[bat(true,12,40),'Série : 24 V, 40 Ah'],[bat(false,12,40),'Parallèle : 12 V, 80 Ah']]),
structure:()=>S(180,`${ci(100,90,66,'#dbe3e8')}${[0,45,90,135,180,225,270,315].map(a=>`<rect x="96" y="22" width="8" height="12" fill="${B}" transform="rotate(${a} 100 90)"/>`).join('')}${ci(100,90,55,'#f6f1e4',R,4)}${T(210,46,'Peau : porte pression, cisaillement',{a:'start'})}${T(210,64,'et la torsion',{a:'start'})}${T(210,94,'Lisses : évitent le flambage',{a:'start',f:B})}${T(210,124,'Cadres : gardent la forme ronde',{a:'start',f:R})}${T(100,176,'Semi-monocoque')}`,'Fuselage semi-monocoque'),
aile:()=>S(180,`${pa('M20 110Q60 50 180 58Q300 70 384 112Q200 130 20 110Z',I,3,'#e7dfcd')}${L([110,64],[110,119],B,7)}${L([240,64],[240,119],B,7)}${A([175,54],[175,18],V,4)}${T(188,24,'Portance : l\'aile plie vers le haut',{a:'start'})}${T(175,82,'Extrados comprimé',{b:1,f:R})}${T(175,108,'Intrados tendu',{b:1,f:B})}${T(200,160,'Longerons en bleu. Le poids du carburant et des moteurs réduit la flexion à l\'emplanture',{s:10})}`,'Efforts dans l\'aile'),
oleo:()=>S(200,`${re(70,20,60,100,'#dbe3e8')}${re(80,80,40,90,'#b9b2a0')}<rect x="73" y="23" width="54" height="34" fill="#fff6d8"/><rect x="73" y="57" width="54" height="26" fill="#e9836f"/>${ci(100,178,18,'#333')}${T(150,42,'Azote : ressort',{a:'start',b:1})}${T(150,74,'Huile : amortit en passant par un orifice',{a:'start',b:1})}${T(150,110,'Trop sorti : trop de gaz, ou avion léger',{a:'start'})}${T(150,128,'Trop enfoncé : manque de gaz ou d\'huile',{a:'start'})}`,'Amortisseur oléopneumatique'),
press:()=>S(200,`${pa('M20 100Q20 60 80 60H320Q380 60 384 88Q360 140 320 140H80Q20 140 20 100Z',I,3,'#dbe8f8')}${A([80,30],[80,78],R,4)}${T(96,36,'Air prélevé, conditionné',{a:'start'})}${A([310,122],[350,164],B,4)}${T(262,176,'Vanne de régulation : règle la sortie',{b:1})}${T(200,96,'Le débit entrant est presque constant')}${T(200,114,'On règle ce qui sort')}`,'Pressurisation'),
bandesP:()=>S(200,`${L([40,180],[40,20],I,2)}${L([40,180],[384,180],I,2)}${pa('M40 180L120 40H290L370 180',B,4)}${pa('M40 180L120 140H290L370 176',R,4)}${T(206,34,'Avion : FL370',{f:B,b:1})}${T(206,132,'Cabine : 8 000 ft au plus',{f:R,b:1})}${T(206,86,'Écart = pression différentielle')}${T(54,196,'Temps',{a:'start'})}`,'Altitude avion et cabine'),
acm:()=>S(170,`${[['Air prélevé',12],['Échangeur 1',92],['Compresseur',172],['Échangeur 2',252],['Turbine',332]].map(([t,x],i)=>re(x,60,60,40,['#f2b8a8','#fbe3bf','#f2b8a8','#fbe3bf','#cfe3f7'][i])+T(x+30,84,t,{s:9})+(i<4?A([x+62,80],[x+80,80],I,2):'')).join('')}${T(200,34,'La détente dans la turbine refroidit l\'air et entraîne le compresseur')}${T(200,136,'Échangeurs refroidis par l\'air extérieur dynamique')}`,'Machine à cycle d\'air'),
elec:()=>S(200,`${[['GEN 1',60],['APU',200],['GEN 2',340]].map(([t,x])=>ci(x,40,24,'#fbe3bf')+T(x,44,t,{s:10,b:1})).join('')}${pa('M60 64V92M340 64V92M200 64V101',I,3)}${re(20,92,110,18,'#e9836f')}${re(270,92,110,18,'#e9836f')}${T(75,106,'Barre AC 1',{s:11})}${T(325,106,'Barre AC 2',{s:11})}${pa('M130 101H270',I,2)}${re(46,130,58,24)}${re(296,130,58,24)}${T(75,146,'TRU 1',{s:11})}${T(325,146,'TRU 2',{s:11})}${pa('M75 110V130M325 110V130M75 154V172M325 154V172',I,3)}${re(20,172,110,16,'#cfe3f7')}${re(270,172,110,16,'#cfe3f7')}${T(75,184,'Barre DC 1',{s:10})}${T(325,184,'Barre DC 2',{s:10})}${re(170,166,60,24,'#d9ecd6')}${T(200,182,'Batterie',{s:11})}${pa('M130 180H170M230 180H270',I,2)}`,'Architecture électrique'),
givre:()=>S(170,`${pa('M40 90Q70 40 200 56Q320 72 380 92Q200 116 40 90Z',I,3,'#e7dfcd')}${pa('M40 90Q50 66 90 54',R,9)}${pa('M40 90Q56 98 90 102',R,9)}${T(50,34,'Bord d\'attaque chauffé par air prélevé',{a:'start',f:R,b:1})}${T(50,140,'Boudins : casser une couche. Chaleur : empêcher ou fondre.',{a:'start'})}${T(50,158,'Hélices, sondes, pare-brise : électrique',{a:'start'})}`,'Protection contre le givre'),
carbu:()=>S(180,`${pa('M40 30V60Q90 86 120 86H280Q310 86 360 60V30M40 150V130Q90 104 120 104H280Q310 104 360 130V150',I,3)}${L([240,64],[276,126],R,5)}${T(200,24,'Le venturi accélère l\'air : il se refroidit',{b:1})}${A([60,95],[116,95],B)}${T(196,99,'Essence, évaporation',{s:11})}${T(284,146,'Papillon',{f:R,a:'start'})}<path d="M222 70l24 6-6 14z" fill="#bfe3f5" stroke="${B}"/>${T(200,172,'Givre possible jusqu\'à +25 °C ou plus si l\'air est humide')}`,'Givrage du carburateur'),
helice:()=>S(180,`${[['Petit pas','Beaucoup de tours, avion lent, décollage',24],['Grand pas','Avion rapide, moins de tours, croisière',52],['Drapeau','Pale dans le vent, traînée minimale',88]].map(([t,s,a],i)=>`<g transform="translate(${68+i*132} 62) rotate(${-a})"><path d="M-42 0Q-20-12 42 0Q-10 7-42 0Z" fill="${B}" stroke="${I}"/></g>`+T(68+i*132,126,t,{b:1})+T(68+i*132,146,s.split(', ')[0],{s:10})+T(68+i*132,160,s.split(', ').slice(1).join(', '),{s:10})).join('')}`,'Pas de l\'hélice'),
gaz:()=>S(210,`${L([40,180],[384,180])}${L([40,180],[40,20])}${pa('M40 160L110 150L200 50L240 52L300 120L380 162',R,4)}${pa('M40 150H110L150 120H210L250 142H320L380 90',B,4)}${T(56,34,'Température',{a:'start',f:R,b:1})}${T(384,80,'Vitesse',{a:'end',f:B,b:1})}${[['Entrée',70],['Comp.',136],['Chambre',214],['Turbine',284],['Tuyère',350]].map(([t,x])=>T(x,198,t,{s:11})).join('')}`,'Température et vitesse dans le moteur'),
pompage:()=>S(170,`${pa('M20 150Q120 20 380 20',R,3)}${pa('M20 158Q160 60 380 52',B,3,'none')}${T(96,34,'Zone de pompage',{f:R,b:1})}${T(290,92,'Ligne de fonctionnement',{f:B,b:1})}${T(290,120,'Ouvrir une vanne de décharge ou')}${T(290,136,'tourner les stators éloigne du rouge')}${T(380,164,'Débit d\'air',{a:'end'})}`,'Marge au pompage'),
apuext:()=>tab(['Feu','Détection','Extinction'],[['Moteur','Boucle double, sensible à la chaleur','Coupe carburant, hydraulique, air, puis percute'],['APU','Boucle, arrêt automatique au sol','Percuteur, souvent automatique au sol'],['Soute classe C','Fumée','Agent au poste, puis débit lent'],['Toilettes','Fumée','Extincteur automatique de poubelle'],['Train','Température, boucle','Aucun : sortir le train, se poser']]),
comm:()=>S(180,`${A([110,120],[110,30],B,4)}${T(122,40,'Lacet, axe vertical : direction',{a:'start',f:B})}${A([110,120],[216,150],R,4)}${T(226,156,'Roulis, axe longitudinal : ailerons',{a:'start',f:R,s:11})}${A([110,120],[36,156],V,4)}${T(20,176,'Tangage, axe latéral : profondeur',{a:'start',f:V})}`,'Axes et gouvernes')});
}
ATPL.bloc('021',String.raw`
# gsy1
? Un liquide ne se comprime presque pas : la pression créée à la pompe arrive entière au vérin. Une petite conduite peut donc porter une grande force loin de la pompe.
= Force = pression × surface. À 3 000 psi, un piston de 5 pouces carrés pousse 15 000 lbf.
- La pompe crée un débit. La pression monte seulement parce que le vérin ou une valve résiste.
- Fusible hydraulique : ferme une conduite si le débit devient anormal, donc limite une fuite.
! Réservoir, pompe, soupape, accumulateur, sélecteur, vérin, retour.
@ hyd
# gsy2
? Le flux primaire traverse le coeur et brûle. Le flux secondaire contourne le coeur, seulement poussé par la soufflante. Accélérer peu beaucoup d'air coûte moins de carburant que d'accélérer beaucoup un peu d'air.
- Corps basse pression, N1 : soufflante, compresseur BP et turbine BP. Corps haute pression, N2 : compresseur HP et turbine HP. Deux arbres l'un dans l'autre, sans liaison mécanique.
! Aspirer, comprimer, brûler, détendre, éjecter.
@ tfan
# gsy3
? Le cycle dure deux tours de vilebrequin pour un seul temps moteur. Les autres temps consomment l'énergie gardée par l'inertie.
- L'admission s'ouvre avant le point mort haut et se ferme après le point mort bas. L'échappement s'ouvre avant le bas et se ferme après le haut. Autour du point mort haut, les deux sont ouvertes un instant : croisement de soupapes.
- L'étincelle vient avant le point mort haut, car la combustion prend du temps.
! Deux soupapes fermées : compression si le piston monte, détente s'il descend.
@ temps
# gsy4
? En série, le même courant traverse les deux batteries, et chacune ajoute sa poussée. En parallèle, chacune fournit une part du courant sous la même tension.
- Ah : ampères multipliés par heures. 40 Ah donnent en théorie 40 A pendant 1 h, moins en vrai à fort courant ou à froid.
! Série : volts. Parallèle : ampères-heures.
@ bats
# gsy5
? La cabine est un ballon. Sa structure est dimensionnée par la différence entre dedans et dehors, pas par la pression elle-même. Monter plus haut avec la même altitude cabine augmente la différence.
- Pour rester sous la limite, on laisse l'altitude cabine monter à mesure que l'avion monte.
- Soupape de sécurité : ouvre juste au-dessus de la limite. Soupape de pression négative : laisse entrer l'air si l'extérieur dépasse la cabine, par exemple en descente rapide.
! Différentielle = cabine − extérieur. Limite de 8 à 9 psi environ sur un avion de ligne.
@ bandesP
# gsy6
= La pression est une force par unité de surface. Donc force = pression × surface. En psi et pouces carrés, on obtient des lbf.
? C'est aussi pourquoi un vérin a deux forces : du côté de la tige, la surface utile est plus petite, donc il tire moins fort qu'il ne pousse.
- 3 000 psi : pression classique des avions de ligne, soit environ 207 bar. 5 000 psi sur A380 et B787.
! F = P × S. Double la pression, double la force.
@ hyd
# gsy7
? Le taux de dilution dit quelle part de la poussée vient de la soufflante. Plus il est élevé, plus la vitesse d'éjection est proche de la vitesse de l'avion, et meilleur est le rendement de propulsion.
- Moteurs récents : de 9 à 12. Anciens double flux : de 1 à 5. Avantage de plus : moins de bruit, car le jet est plus lent.
- Limite : diamètre de la nacelle, garde au sol et traînée.
! Secondaire sur primaire. Jamais sur le total.
@ tfan
# gsy8
? Chaque paire de pôles qui passe devant le bobinage crée une période de courant. Plus il y a de paires, moins il faut tourner vite.
= Une période par paire et par tour. En un tour : p périodes. En une seconde : [[N × p|60]] périodes, avec N en tours par minute.
- IDG : alternateur et entraînement à vitesse constante dans un même boîtier. En fréquence variable, on s'en passe et chaque appareil s'adapte.
! f = [[N × p|60]], p en paires de pôles.
@ elec
# gsy9
= La puissance est le produit de la tension et du courant. À puissance donnée, multiplier la tension par quatre divise le courant par quatre.
? Le fil chauffe avec le carré du courant. Une tension haute permet donc des câbles plus fins et plus légers : c'est la raison du 115 V sur les avions de ligne.
- Disjoncteur : il protège le câble, pas l'appareil. On ne le réarme en vol qu'une fois au plus, et seulement si la procédure le demande.
! P = U × I.
@ elec
# gsy10
? Un rapport élevé tire plus de travail du même carburant, mais chauffe davantage le mélange avant l'étincelle : le risque est la détonation. C'est ce qui fixe l'indice d'octane nécessaire.
= Volume du cylindre au point mort bas, divisé par le volume restant au point mort haut. Le premier vaut cylindrée plus volume mort.
! Rapport de volumes, piston en bas sur piston en haut.
@ temps
# sy01 | 01 | In a semi-monocoque fuselage, the stringers mainly:
+ stiffen the skin and prevent it from buckling
~ carry the pressurisation hoop loads | C'est la peau qui porte la tension de pressurisation.
~ give the fuselage its circular cross-section | C'est le rôle des cadres.
~ replace the skin as the only load path | Ce serait une structure en treillis.
e La peau travaille, les lisses l'aident.
? Une peau mince supporte bien la traction mais flambe en compression. Les lisses la divisent en petits panneaux qui résistent mieux.
- Monocoque : la peau seule. Semi-monocoque : peau, lisses et cadres. Treillis : barres, la toile ne porte rien.
! Peau : pression et torsion. Lisses : flambage. Cadres : forme.
@ structure
v b | Which component keeps the cross-sectional shape of a semi-monocoque fuselage?
+ the frames
~ the stringers | Elles courent en longueur et évitent le flambage.
~ the skin | Elle porte les charges mais se déformerait seule.
~ the floor beams | Ils portent le plancher et la cargaison.
e Cadres, ou couples : anneaux perpendiculaires à l'axe.
v c | The pressurisation of the cabin loads the fuselage skin mainly in:
+ tension
~ compression | La pression pousse vers l'extérieur.
~ shear | Le cisaillement vient des charges de vol.
~ torsion | La torsion vient surtout de la dérive.
e La tension circonférentielle vaut le double de la tension longitudinale, d'où des joints longitudinaux renforcés.
# sy02 | 01 | The structure philosophy in which a crack may exist but must be found before it becomes critical is called:
+ damage tolerant
~ safe life | On retire la pièce après un nombre fixé d'heures ou de cycles, sans compter sur l'inspection.
~ fail safe | Une autre pièce prend la charge si la première casse.
~ on condition | C'est une méthode de maintenance.
e L'intervalle d'inspection est calculé d'après la vitesse de croissance d'une fissure.
? Toute pièce contient des défauts. Au lieu de le nier, on calcule combien de temps une fissure visible met à devenir dangereuse, et on inspecte plusieurs fois pendant ce temps.
- Fatigue : rupture sous charges répétées, bien plus faibles que la charge de rupture. Pour la cabine, un vol égale un cycle.
! Safe life : date limite. Fail safe : second chemin. Damage tolerant : inspecter à temps.
v b | A landing gear part is scrapped after a fixed number of landings, whatever its condition. This is:
+ safe life
~ damage tolerant | On inspecterait au lieu de jeter.
~ fail safe | Il n'y a pas de second chemin de charge sur une jambe de train.
~ on condition | L'état ne compte justement pas ici.
e Durée de vie sûre : utilisée quand on ne peut pas doubler la pièce.
# sy03 | 01 | In level flight, the wing's upper skin is mainly under:
+ compression
~ tension | C'est l'intrados.
~ torsion only | La torsion existe, mais la flexion domine.
~ no load | L'extrados est une pièce travaillante.
e La portance plie l'aile vers le haut : dessus comprimé, dessous tendu.
? Le poids du carburant dans l'aile et des moteurs agit vers le bas, à l'opposé de la portance. Il soulage la flexion à l'emplanture. C'est pourquoi on vide d'abord le réservoir central, et pourquoi il existe une masse maximale sans carburant.
- Au sol, les efforts s'inversent : l'aile pend, l'extrados est tendu.
! En vol : extrados comprimé, intrados tendu.
@ aile
v b | Why is fuel normally used from the centre tank before the wing tanks?
+ fuel in the wings relieves the wing root bending moment
~ the centre tank has no pumps | Il a ses propres pompes, souvent plus puissantes.
~ to keep the centre of gravity as far aft as possible | L'effet sur le centrage n'est pas la raison principale.
~ wing fuel freezes last | Au contraire, il refroidit plus vite.
e Le poids en bout de levier s'oppose à la portance.
# sy04 | 02 | The hydraulic fluid of most jet transport aeroplanes is:
+ phosphate ester based, fire resistant, usually purple
~ mineral based, red | Utilisé sur avions légers et amortisseurs. Il est inflammable.
~ vegetable based, blue | Ancien liquide, réservé aux vieux systèmes.
~ water glycol based, green | Utilisé dans certains dégivrants ou l'industrie.
e Skydrol est un nom de marque courant. Irritant pour la peau et les yeux.
? Près des freins chauds et des moteurs, un liquide minéral brûlerait. L'ester phosphate résiste au feu, mais il attaque peintures et joints non prévus : on ne mélange jamais les types.
! Violet : ester phosphate. Rouge : minéral. Jamais les deux.
@ hyd
v b | Mixing mineral hydraulic fluid into a system designed for phosphate ester fluid would first damage:
+ the seals
~ the pipes | Le métal des conduites résiste aux deux.
~ the accumulator gas | L'azote est séparé par une membrane, qui est justement un joint.
~ the pump drive shaft | Il n'est touché qu'après une fuite et un manque d'huile.
e Chaque liquide a sa famille de joints. Les joints gonflent, puis fuient.
# sy05 | 02 | The main purposes of a hydraulic accumulator are to:
+ store pressure and damp pressure fluctuations
~ cool the fluid and remove air | C'est le rôle de l'échangeur et du réservoir.
~ limit the maximum pressure | C'est la soupape de surpression.
~ increase the pump flow rate | Il peut aider un court instant, mais ne change pas la pompe.
e Un côté d'azote, un côté de liquide, une membrane entre les deux.
? Le liquide ne se comprime pas, donc ne stocke pas d'énergie. Le gaz, si. L'accumulateur de frein donne ainsi plusieurs freinages sans pompe.
- Précharge : pression du gaz quand le circuit est à zéro. Si le circuit est à zéro, le manomètre côté gaz affiche la précharge.
! Azote contre liquide : réserve et amortissement.
@ hyd
v b | With the hydraulic system depressurised, the accumulator gauge on the gas side reads 1 000 psi. This is:
+ the nitrogen pre-charge pressure
~ residual fluid pressure | Le circuit est à zéro : le liquide ne pousse plus.
~ a gauge error | Une précharge est normale et vérifiée au sol.
~ the maximum system pressure | Elle est nettement plus élevée, 3 000 psi en général.
e On recharge en azote sec, jamais en air ni en oxygène.
v c | All pumps have failed. The parking brake can still be applied because of:
+ the brake accumulator
~ the reservoir pressurisation | Quelques dizaines de psi, loin d'être suffisants.
~ the shuttle valve alone | Elle choisit une source, elle n'en crée pas.
~ the hydraulic fuse | Il coupe une fuite.
e Il fournit un nombre limité d'applications.
# sy06 | 02 | A Power Transfer Unit (PTU) transfers between two hydraulic systems:
+ mechanical power, without exchanging fluid
~ fluid, without pressure | Mélanger les liquides propagerait une fuite ou une pollution.
~ both fluid and pressure | Les circuits restent étanches entre eux.
~ electrical power | Il est tout hydraulique.
e Un moteur hydraulique sur un circuit entraîne une pompe sur l'autre.
? On veut secourir un circuit dont la pompe est perdue, sans risquer de vider les deux à cause d'une seule fuite. L'arbre commun transmet le mouvement, pas le liquide.
- RAT : éolienne sortie dans le vent, pour la perte totale des pompes ou de l'électricité.
! PTU : de la puissance, jamais du liquide.
v b | A ram air turbine (RAT) is designed to:
+ supply emergency hydraulic or electrical power from the airflow
~ start the engines in flight | Le démarrage utilise l'air de l'autre moteur, de l'APU ou le moulinet.
~ cool the brakes after landing | Des ventilateurs peuvent le faire sur certains avions.
~ pressurise the cabin after pack failure | Une entrée d'air dynamique ventile, sans pressuriser.
e Elle perd de son efficacité à basse vitesse.
# sy07 | 03 | In an oleo-pneumatic shock absorber, the energy of landing is mainly dissipated by:
+ oil forced through an orifice
~ compression of the nitrogen | Le gaz stocke l'énergie comme un ressort, puis la rend.
~ friction of the seals | Trop faible, et ils s'useraient.
~ flexing of the tyre | Il aide, mais ne dissipe presque rien.
e L'huile transforme l'énergie en chaleur. Le gaz porte l'avion au repos.
? Un ressort seul ferait rebondir l'avion. Il faut transformer l'énergie, pas seulement la stocker : c'est le passage de l'huile dans un petit trou qui le fait.
! Gaz : ressort. Huile : amortisseur.
@ oleo
v b | On the walk-around, one main gear oleo is extended much less than the other on level ground. The likely cause is:
+ loss of nitrogen pressure or oil in that strut
~ too much nitrogen in that strut | Il serait plus sorti, pas moins.
~ a tyre inflated above limits | Un pneu ne change pas la partie visible du chrome.
~ cold brakes | Sans lien avec l'amortisseur.
e Une fuite se voit aussi au chrome gras.
# sy08 | 03 | The anti-skid system works by:
+ releasing brake pressure on a wheel that decelerates too fast
~ increasing brake pressure on a wheel that turns too slowly | Elle se bloquerait encore plus.
~ applying equal pressure to all wheels | Il traite chaque roue, ou paire de roues, séparément.
~ limiting the pedal travel | Il agit sur la pression, pas sur la pédale.
e Le freinage est maximal avec un léger glissement, autour de 10 à 15 %.
? Une roue bloquée glisse : l'adhérence baisse et le guidage disparaît. Le système compare la vitesse de roue à une vitesse de référence, et relâche juste assez.
- Protection au toucher : pas de freinage avant que les roues tournent. Protection de roue bloquée : par comparaison avec les autres roues.
- Autobrake : il règle une décélération choisie. À l'accélération-arrêt, RTO donne la pression maximale.
! Il relâche, il n'ajoute jamais.
v b | With an autobrake setting that targets a fixed deceleration, selecting reverse thrust will:
+ reduce the brake pressure needed for the same deceleration
~ shorten the landing distance on a dry runway | La décélération totale reste celle choisie.
~ increase the brake pressure | Les freins ont moins à faire.
~ disconnect the autobrake | Ce sont les pédales, les spoilers ou la manette qui déconnectent.
e Les freins restent plus froids. La distance ne change que si la cible n'était pas atteinte.
# sy09 | 03 | Fusible plugs in a wheel rim are designed to:
+ melt and deflate the tyre if the wheel overheats
~ blow if the tyre is over-inflated | C'est la soupape de surpression.
~ cut the brake hydraulic pressure | C'est le fusible hydraulique, un autre composant.
~ warn the crew by a light | L'alarme vient du capteur de température de frein.
e Mieux vaut un pneu à plat qu'une jante qui éclate.
? Après un fort freinage, la chaleur des disques passe à la jante puis au gaz du pneu, avec plusieurs minutes de retard. La pression monte pendant que le métal faiblit.
- Conséquence : une limite d'énergie de freinage et un temps de refroidissement avant de repartir.
! Bouchon fusible : température. Soupape : pression.
v b | After a rejected take-off at high speed, peak brake temperature is reached:
+ several minutes after stopping
~ at the moment the brakes are applied | L'énergie arrive pendant tout le freinage.
~ exactly when the aircraft stops | La chaleur du coeur continue de se répandre.
~ only if the parking brake is set | Le frein de parc ralentit le refroidissement mais ne crée pas de chaleur.
e Attends avant de juger, et reste à l'écart des roues.
# sy10 | 04 | In a fully powered (irreversible) flight control system, artificial feel is needed because:
+ aerodynamic loads are not transmitted back to the pilot
~ the controls would be too heavy | Sans effort en retour, elles seraient au contraire trop légères.
~ the actuators are too slow | La vitesse n'est pas la question.
~ trimming would be impossible | Le trim existe, il déplace le point neutre de la sensation.
e Un ressort, et souvent un système lié à la pression dynamique, recrée l'effort.
? Le pilote dose avec la main. Sans effort croissant avec la vitesse, il pourrait dépasser le facteur de charge limite d'un petit geste.
- Système Q-feel : l'effort croît avec la pression dynamique q.
- Réversible : la gouverne pousse sur le manche. Irréversible : seul le vérin la tient. Pas besoin de verrou de gouvernes ni de masses d'équilibrage contre le flottement au sens habituel.
! Commande irréversible : sensation artificielle obligatoire.
@ comm
v b | The rudder limiter on a jet transport aeroplane reduces rudder deflection:
+ as airspeed increases
~ as airspeed decreases | À basse vitesse, on a besoin de tout le débattement en cas de panne moteur.
~ when flaps are extended | Les volets sortis vont avec la basse vitesse.
~ when the autopilot is engaged only | Il protège la structure dans tous les cas.
e Même force sur la dérive avec moins d'angle quand on vole vite.
v c | Roll spoilers deflect:
+ up on the down-going wing only
~ up on both wings | C'est l'usage en aérofreins.
~ down on the up-going wing | Un spoiler ne descend pas sous le profil.
~ up on the up-going wing only | Cela créerait un roulis inverse.
e Ils tuent la portance et ajoutent de la traînée du bon côté : ils réduisent le lacet inverse.
# sy11 | 05 | Cabin pressure is normally controlled by regulating:
+ the flow of air leaving through the outflow valve
~ the flow of bleed air entering | Le débit d'entrée est gardé presque constant pour la ventilation.
~ the speed of the engines | Il change la pression de prélèvement, compensée par les vannes.
~ the temperature in the packs | Il règle le confort thermique.
e Fermer la vanne fait descendre l'altitude cabine.
? On garde un débit d'air frais stable et on règle la fuite. Comme une baignoire dont le robinet coule toujours et dont on règle le bouchon.
- Montée : la cabine monte plus lentement que l'avion. Taux confortables : environ 500 ft par minute en montée, 300 en descente.
- À l'atterrissage : légère surpression, puis ouverture de la vanne au sol.
! On règle la sortie.
@ press
v b | In cruise the outflow valve closes completely by mistake. Cabin altitude will:
+ descend until the safety valve limits the differential pressure
~ climb rapidly | Il faudrait qu'elle s'ouvre.
~ stay constant | L'air continue d'entrer.
~ descend without limit to sea level | La soupape de sécurité s'ouvre avant.
e L'air entre toujours, il ne sort plus.
v c | The cabin of a certified transport aeroplane in normal operation must not exceed a cabin altitude of:
+ 8 000 ft
~ 10 000 ft | 10 000 ft déclenchent l'alarme d'altitude cabine.
~ 14 000 ft | Vers 14 000 ft, les masques passagers tombent.
~ 6 000 ft | Certains avions récents y restent par confort, ce n'est pas la limite.
e Un compromis entre oxygène, poids de structure et niveau de vol.
# sy12 | 05 | In an air cycle machine (pack), the air is finally cooled below ambient by:
+ expansion through a turbine
~ evaporation of a refrigerant | C'est un système à cycle de vapeur.
~ mixing with outside air | On n'irait pas sous la température extérieure.
~ passing through the first heat exchanger | L'échangeur approche la température extérieure, sans la dépasser.
e La turbine entraîne le compresseur : l'air donne son énergie et se refroidit.
? Pour refroidir, il faut prendre de l'énergie à l'air. On le comprime pour le chauffer, on évacue cette chaleur dans un échangeur, puis on le détend en lui faisant faire un travail. Il sort plus froid qu'au départ.
- Séparateur d'eau : placé après la détente ou avant, il évite brouillard et glace. Vanne de température : mélange un peu d'air chaud.
! Comprimer, refroidir, détendre.
@ acm
v b | Taking bleed air for the packs has the following effect on a jet engine at constant thrust:
+ EGT and fuel flow increase
~ EGT and fuel flow decrease | Le moteur doit refaire le travail perdu.
~ N1 and thrust increase for free | Prélever ne donne jamais d'énergie.
~ no effect at all | C'est pourquoi on décolle parfois packs coupés.
e De l'air déjà comprimé quitte le moteur sans produire de poussée.
# sy13 | 06 | On most jet transport aeroplanes, the wing leading edges are protected from ice by:
+ hot bleed air
~ pneumatic boots | Courants sur avions à hélices.
~ electric heating mats only | Utilisés sur hélices, sondes, et quelques avions récents.
~ a permanent flow of glycol | Système par bords suintants, sur avions légers.
e Chaleur abondante et disponible. Coût : poussée et carburant.
? Le jet a de l'air chaud à revendre, le turbopropulseur beaucoup moins : d'où les boudins, qui cassent la glace mécaniquement.
- Anti-icing : empêcher. De-icing : laisser se former, puis enlever.
- Nacelle : antigivrage dès que la température totale est de +10 °C ou moins avec humidité visible, car l'aspiration refroidit l'air.
! Moteur : prévenir. Aile : prévenir ou retirer selon le système.
@ givre
v b | Engine anti-ice must be selected on, on the ground and in flight, typically when TAT is:
+ +10 °C or below with visible moisture
~ 0 °C or below in clear air | Sans humidité visible, pas de givre. Et +10 °C est déjà à risque.
~ below −40 °C in cloud | À très basse température il n'y a presque plus d'eau liquide.
~ +20 °C or below in any condition | Trop large, et coûteux.
e La détente dans l'entrée d'air peut faire perdre plusieurs degrés.
v c | Heating of the windshield also has the benefit of:
+ making the glass less brittle against bird strikes
~ removing rain at low speed | Ce sont les essuie-glaces et les produits hydrofuges.
~ reducing cabin noise | Sans effet utile.
~ increasing pressurisation limits | La limite dépend de la structure.
e La couche plastique intérieure est plus souple à chaud.
# sy14 | 07 | The freezing point of Jet A-1 is:
+ −47 °C
~ −40 °C | C'est le Jet A, utilisé surtout aux États-Unis.
~ −60 °C | C'est l'ordre de grandeur du JP-4 et du Jet B.
~ −18 °C | Ce n'est la valeur d'aucun carburéacteur.
e Limite d'exploitation : souvent 3 °C au-dessus, donc −44 °C.
? À froid, des cristaux de cire apparaissent et bouchent les filtres avant que le liquide ne se fige. Un long vol polaire peut demander de descendre ou d'accélérer.
- Accélérer de Mach 0,01 augmente la température totale d'environ 0,5 à 0,7 °C.
- Eau dans le carburant : c'est un échangeur huile-carburant qui évite la glace au filtre.
! A-1 : −47. A : −40.
v b | Fuel temperature is approaching its lower limit on a long cold flight. An effective action is to:
+ increase Mach number or descend to warmer air
~ switch off the fuel pumps | Le brassage par les pompes aide plutôt.
~ climb to the highest level | L'air peut y être plus froid et la vitesse vraie plus faible.
~ transfer fuel to the outer tanks | Ce sont les réservoirs les plus froids.
e La peau de l'aile est proche de la température totale.
v c | Fuel tanks are kept slightly pressurised or vented through NACA scoops mainly to:
+ help fuel feed and avoid collapsing the tanks
~ cool the fuel | L'effet est faible et ce n'est pas le but.
~ measure the fuel quantity | La jauge est capacitive ou à ultrasons.
~ allow faster refuelling | Le remplissage sous pression a ses propres vannes.
e L'air remplace le carburant consommé, sinon une dépression se crée.
# sy15 | 07 | Capacitance-type fuel gauges measure mass rather than volume because:
+ the dielectric constant changes with density
~ they weigh the wing | Aucun capteur de poids dans l'aile.
~ they multiply by a fixed density | La température fausserait alors l'indication.
~ they use a float corrected by the crew | C'est l'ancienne jauge à flotteur, qui lit un volume.
e L'énergie dépend de la masse : c'est la masse qui compte.
? Carburant et air n'isolent pas de la même façon. La capacité électrique de la sonde dépend donc de la hauteur mouillée. Quand le carburant se dilate, la hauteur monte mais la constante diélectrique baisse : les deux effets se compensent en grande partie.
- De l'eau dans le réservoir fausse la mesure : elle conduit.
! Capacitive : masse. Flotteur : volume.
v b | Fuel warms up in the sun and expands. A capacitance gauge will show:
+ practically the same mass
~ a much greater mass | La densité plus faible corrige.
~ a much smaller mass | Même raison, en sens inverse.
~ zero | Seule une panne le donnerait.
e La masse n'a pas changé, l'indication non plus.
# sy16 | 08 | On a transport aeroplane, the main AC generators normally supply:
+ 115/200 V, three-phase, 400 Hz
~ 230 V, single-phase, 50 Hz | C'est le réseau domestique européen.
~ 28 V, three-phase, 60 Hz | 28 V est la tension continue de bord.
~ 12 V DC | Avions légers.
e 115 V entre phase et neutre, 200 V entre phases.
? Une fréquence élevée permet des transformateurs et moteurs plus petits et légers. C'est moins bon pour de longues lignes, mais l'avion est court.
- TRU : transforme et redresse, du 115 V alternatif au 28 V continu. Onduleur : l'inverse, de la batterie vers l'alternatif essentiel.
! 115 V, 400 Hz, trois phases. Continu : 28 V.
@ elec
v b | A transformer rectifier unit (TRU) converts:
+ 115 V AC into 28 V DC
~ 28 V DC into 115 V AC | C'est l'onduleur statique.
~ variable frequency into 400 Hz | C'est un convertisseur de fréquence, ou l'IDG en amont.
~ AC bus power into battery acid | Sans objet.
e Transformer baisse la tension, redresser donne du continu.
v c | All generators are lost. The essential AC instruments are powered by:
+ the battery through a static inverter
~ the TRUs | Ils ont besoin de l'alternatif, justement perdu.
~ the batteries directly | Une batterie donne du continu.
~ the CSD | Il entraîne un alternateur, il ne crée pas de courant.
e Durée limitée : souvent 30 minutes au moins d'après la certification.
# sy17 | 08 | Two AC generators may be connected in parallel only if they have the same:
+ voltage, frequency and phase sequence
~ current and power only | Le partage de charge vient après la connexion.
~ manufacturer and age | Aucun lien électrique.
~ temperature and oil pressure | Paramètres de santé de l'entraînement.
e Sinon, de forts courants circulent de l'un à l'autre.
? Les deux ondes doivent être superposées à l'instant de la connexion. Un écart revient à un court-circuit partiel.
- Charge réelle, kW : partagée par le couple d'entraînement. Charge réactive, kVAR : par l'excitation.
- Beaucoup de biréacteurs ne mettent jamais les alternateurs en parallèle : un défaut reste ainsi sur un côté.
! Tension, fréquence, phases.
@ elec
v b | The IDG warning light shows low oil pressure or high temperature in flight. The crew disconnects it. It can be reconnected:
+ on the ground only
~ in flight, after 5 minutes of cooling | Un crabot mécanique ne se réengage pas en marche.
~ in flight, below FL250 | L'altitude n'y change rien.
~ automatically at idle | Aucun automatisme de ce type.
e Déconnexion sans retour : démarrer l'APU pour remplacer l'alternateur.
# sy18 | 08 | Thermal runaway of a nickel-cadmium battery is a risk because:
+ as temperature rises its internal resistance falls, so charging current increases
~ its voltage rises without limit | La tension est fixée par le chargeur.
~ its electrolyte freezes | Le froid réduit la capacité sans emballement.
~ it has too high an internal resistance | Elle est justement très faible.
e Plus chaud, donc plus de courant, donc plus chaud.
? C'est une boucle qui s'alimente seule. D'où une surveillance de température et un chargeur dédié qui coupe.
- Batterie au plomb : tension à vide de 2 V par élément, densité de l'acide qui baisse quand elle se décharge. Nickel-cadmium : 1,2 V par élément, tension stable, densité constante.
! Température de batterie qui monte : isoler la batterie.
@ bats
v b | The state of charge of a lead-acid battery can be checked by:
+ the relative density of the electrolyte
~ its case temperature | Elle varie avec l'usage récent.
~ the voltage without any load | Une batterie vide peut encore montrer sa tension nominale à vide.
~ the colour of the terminals | Cela indique la corrosion.
e La densité baisse à la décharge, car l'acide passe dans les plaques. Pas utilisable sur une nickel-cadmium.
# sy19 | 09 | Carburettor icing is most likely with:
+ moist air, temperature between about −10 °C and +30 °C, low power
~ dry air at −30 °C, full power | Trop peu d'eau disponible.
~ moist air at +45 °C, full power | Le refroidissement ne suffit pas à geler.
~ any temperature, provided the engine is fuel injected | L'injection supprime le carburateur, donc ce givrage.
e Baisse de 20 à 30 °C dans le venturi et par évaporation.
? Deux causes de froid s'ajoutent : la détente dans le venturi et l'évaporation de l'essence. Papillon presque fermé, la détente est la plus forte : la descente au ralenti est le moment critique.
- Signe : baisse de tours avec hélice à calage fixe, baisse de pression d'admission avec hélice à vitesse constante.
- Réchauffage en grand, jamais à moitié. Le moteur peut tousser pendant que la glace fond.
! Humide, doux, moteur réduit : réchauffage.
@ carbu
v b | Carburettor heat is applied on an engine with a fixed-pitch propeller, with ice present. The rpm will first:
+ drop, then rise above the initial value as the ice melts
~ rise, then drop permanently | Ce serait contraire au signe du givre.
~ stay constant | L'air chaud est moins dense : la puissance change toujours.
~ drop and stay low | C'est la réaction sans glace.
e L'air chaud enrichit et affaiblit d'abord. Puis la glace part.
v c | The first sign of carburettor icing with a constant-speed propeller is:
+ a drop in manifold pressure
~ a drop in rpm | Le régulateur garde les tours en réduisant le pas.
~ a rise in oil temperature | Pas un signe direct.
~ a rise in manifold pressure | L'entrée d'air se bouche, donc la pression baisse.
e La glace étrangle l'admission.
# sy20 | 09 | Detonation in a piston engine is:
+ the explosive burning of the remaining mixture after normal ignition
~ ignition before the spark by a hot spot | C'est le préallumage.
~ the burning of fuel in the exhaust | C'est la post-combustion à l'échappement, ou un retour de flamme.
~ normal combustion at high altitude | La combustion normale est progressive.
e Causes : indice d'octane trop bas, mélange pauvre à forte puissance, culasses trop chaudes, pression d'admission trop forte.
? La flamme avance normalement comme un front. Si la partie non brûlée est trop chaude et comprimée, elle s'enflamme d'un coup. L'onde de choc attaque les pistons.
- Remède : enrichir, réduire la puissance, refroidir.
! Détonation : après l'étincelle. Préallumage : avant.
@ temps
v b | To cool an engine that is starting to detonate in the climb, the pilot should:
+ enrich the mixture and reduce power
~ lean the mixture and increase power | Les deux aggravent la température.
~ close the cowl flaps | Il faut les ouvrir.
~ select one magneto | On perd de la puissance sans traiter la cause.
e L'essence en trop refroidit en s'évaporant.
v c | At constant power setting, leaning the mixture slightly from best power towards peak EGT:
+ reduces fuel flow and increases EGT
~ increases fuel flow and reduces EGT | C'est l'effet d'enrichir.
~ reduces both fuel flow and EGT | L'EGT baisse seulement du côté pauvre après le pic.
~ has no effect on range | C'est le moyen principal de l'améliorer.
e Meilleure puissance : côté riche du pic. Meilleure économie : au pic ou légèrement côté pauvre.
# sy21 | 09 | On a constant-speed propeller, when airspeed increases at fixed power and rpm settings, the governor:
+ increases the blade angle
~ reduces the blade angle | C'est le cas quand la vitesse baisse.
~ keeps the blade angle fixed | Les tours augmenteraient.
~ feathers the propeller | Le drapeau est une action volontaire ou un automatisme de panne.
e La pale garde ainsi une incidence efficace.
? L'incidence de la pale dépend de la vitesse de rotation et de la vitesse de l'avion. Si l'avion accélère, l'incidence baisse, l'hélice s'allège et voudrait s'emballer. Le régulateur ouvre le pas pour charger l'hélice.
- Petit pas : décollage et remise de gaz. Grand pas : croisière.
- Changer la puissance : pour augmenter, tours d'abord puis admission. Pour réduire, admission d'abord puis tours.
! Vite : grand pas. Lent : petit pas.
@ helice
v b | To increase power on an engine with a constant-speed propeller, the correct order is:
+ increase rpm first, then manifold pressure
~ increase manifold pressure first, then rpm | Forte admission à bas régime : pression excessive dans les cylindres.
~ both together at once | On passe par des combinaisons mal maîtrisées.
~ manifold pressure only | Cela suffit parfois, mais pas pour une forte hausse.
e Éviter une admission forte avec peu de tours : risque de détonation.
v c | Following an engine failure on a twin, feathering the propeller:
+ minimises the drag of the stopped propeller
~ maximises the windmilling rpm | On veut au contraire l'arrêter.
~ increases the yawing moment | Le lacet diminue avec la traînée.
~ prevents fire | Le feu demande la coupure du carburant.
e Pale alignée au vent : moins de traînée et moins de lacet.
# sy22 | 10 | In a high-bypass turbofan, most of the thrust comes from:
+ the cold air accelerated by the fan
~ the hot gases leaving the core | Ils donnent environ un cinquième sur un moteur moderne.
~ the combustion chamber walls | La poussée nette vient de l'accélération totale de l'air.
~ the residual rotation of the gases | La rotation est une perte.
e De 75 à 85 % environ avec un fort taux de dilution.
? Poussée et énergie ne croissent pas de la même façon. Doubler la masse d'air double la poussée pour deux fois l'énergie. Doubler la vitesse donnée double la poussée pour quatre fois l'énergie.
= Poussée = débit massique × (vitesse d'éjection − vitesse de l'avion).
! Beaucoup d'air, accéléré doucement.
@ tfan
v b | Thrust of a jet engine at constant rpm and altitude, when airspeed rises from zero:
+ first decreases, then partly recovers because of ram effect
~ increases steadily from zero | La vitesse d'entrée réduit d'abord l'accélération donnée à l'air.
~ stays exactly constant | C'est une approximation utile, pas la réalité.
~ falls to zero at Mach 0.5 | Un avion de ligne vole bien au-delà.
e Avec un fort taux de dilution, la baisse est plus forte et la remontée faible.
v c | On a hot day above the flat-rated temperature, take-off thrust:
+ decreases because the turbine temperature limit is reached
~ increases because hot air has more energy | L'air chaud est moins dense.
~ stays constant up to any temperature | Seulement jusqu'à la température de détarage.
~ is limited by fan diameter only | Le diamètre est fixe : ce n'est pas lui qui change avec la chaleur.
e Sous cette température, la limite est la pression. Au-dessus, la température de turbine.
# sy23 | 10 | In a jet engine, the highest gas temperature occurs:
+ in the combustion chamber
~ at the turbine exit | Les turbines ont pris de l'énergie : c'est plus froid.
~ at the compressor exit | De 400 à 600 °C, bien moins qu'en chambre.
~ in the exhaust nozzle | Les gaz se détendent et refroidissent.
e Environ 2 000 °C au coeur de la flamme. L'air de dilution protège les parois.
? La pression, elle, est maximale à la sortie du compresseur. La combustion se fait à pression presque constante, avec une légère perte.
- Seuls 20 à 30 % de l'air du coeur brûlent. Le reste refroidit.
- EGT : mesurée derrière une turbine, car aucune sonde ne tient longtemps devant. Elle sert d'image de la température d'entrée turbine.
! Pression maximale : sortie compresseur. Température maximale : chambre.
@ gaz
v b | Where is the pressure highest inside a gas turbine engine?
+ at the compressor outlet
~ in the turbine | La pression y chute.
~ in the exhaust nozzle | Elle revient presque à la pression extérieure.
~ in the middle of the combustion chamber | Légère perte par rapport à l'entrée.
e À l'entrée du diffuseur, juste avant la chambre.
# sy24 | 10 | A compressor stall is caused by:
+ an excessive angle of attack of the compressor blades
~ too low an EGT | L'EGT monte après, elle n'est pas la cause.
~ too much air flowing through the engine | C'est plutôt un débit trop faible pour le régime.
~ icing of the fuel filter | Cela manquerait de carburant, sans décrochage direct.
e Vitesse axiale trop faible pour les tours : l'incidence augmente et la pale décroche.
? La pale est une petite aile. Son incidence dépend de la vitesse de l'air dans l'axe et de la rotation. Si l'air ralentit, vent de travers, entrée givrée, manette avancée trop vite, l'incidence dépasse la limite.
- Surge, le pompage : tout le compresseur décroche et l'air repart vers l'avant. Détonations, vibrations, EGT en hausse.
- Protections : stators à calage variable, vannes de décharge, double ou triple corps.
- Action : réduire la manette, vérifier l'EGT, puis réaccélérer doucement si les paramètres sont normaux.
! Bang, EGT qui monte, tours instables : réduire.
@ pompage
v b | Bleed valves and variable stator vanes in a compressor are mainly used to:
+ keep a stall margin at low rpm and during acceleration
~ supply air to the cabin | C'est un autre prélèvement.
~ increase thrust at cruise | Les vannes ouvertes font perdre de la poussée.
~ cool the oil | Rôle de l'échangeur.
e À bas régime, les premiers étages reçoivent trop peu d'air axial.
v c | During an engine start, EGT rises rapidly towards the limit while N2 is still low. This is a:
+ hot start, and the fuel must be cut
~ hung start, and the starter is left engaged | Une accélération bloquée laisse les tours stagner sous le ralenti.
~ wet start, and ignition is reselected at once | Le démarrage humide n'allume pas : l'EGT ne monte pas.
~ normal start | La pente normale reste loin de la limite.
e Couper le carburant et ventiler avec le démarreur.
# sy25 | 10 | FADEC stands for a system that:
+ has full authority over the engine control, with two channels
~ only advises the crew of limits | Un simple moniteur n'a pas l'autorité.
~ controls the flight surfaces | C'est la commande de vol électrique.
~ needs the aircraft battery to run at all times | Il a son propre alternateur au-dessus d'un certain régime.
e Full authority digital engine control. Pas de liaison mécanique avec la manette.
? L'ordinateur calcule le dosage de carburant pour donner la poussée voulue sans dépasser les limites, plusieurs dizaines de fois par seconde. Deux voies identiques : si l'une tombe, l'autre prend tout.
- EPR : rapport de la pression totale de sortie turbine à celle d'entrée. N1 : vitesse de la soufflante, utilisée comme image de la poussée.
! Deux voies, alimentation propre, protection des limites.
@ tfan
v b | Ice blocks the inlet pressure probe (Pt2) used for EPR on the ground. The indicated EPR will be:
+ too high, so actual thrust is lower than commanded
~ too low, so actual thrust is higher than commanded | C'est le cas inverse.
~ correct, because EPR uses temperature | EPR est un rapport de pressions.
~ zero | La pression de sortie est toujours mesurée.
e Pression d'entrée mesurée trop faible, au dénominateur : rapport trop grand. Vérifie toujours N1.
# sy26 | 10 | The APU of a jet transport aeroplane provides:
+ electrical power and pneumatic air
~ hydraulic pressure and thrust | Pas de poussée utile, et rarement d'hydraulique directe.
~ oxygen and heating | L'oxygène vient de bouteilles ou de générateurs.
~ fuel pressure only | Les pompes de réservoir s'en chargent.
e Au sol : autonomie. En vol : secours électrique, et air jusqu'à une altitude limitée.
? C'est une petite turbine à vitesse constante. L'alternateur n'a donc pas besoin d'entraînement à vitesse constante.
- Sa protection arrête l'APU seule en cas de feu, de survitesse ou de manque d'huile au sol.
! Courant et air. Refroidir avant l'arrêt.
@ elec
v b | The APU generator needs no constant speed drive because:
+ the APU itself runs at constant speed
~ it produces DC only | Il produit le même 115 V, 400 Hz que les autres.
~ its frequency is not important | Les barres exigent 400 Hz.
~ it is driven by the battery | La batterie ne sert qu'au démarrage.
e Régulée à régime fixe, quelle que soit la charge.
# sy27 | 11 | Pulling the engine fire handle normally:
+ closes fuel, hydraulic and bleed supplies and arms the extinguishers
~ discharges both bottles at once | La percussion est une action séparée.
~ only silences the bell | Il y a un bouton dédié.
~ shuts down both engines | Il n'agit que sur son moteur.
e Isoler, puis éteindre.
? Un feu a besoin de combustible, d'air et de chaleur. On coupe d'abord ce qui le nourrit. L'agent, enfermé dans une nacelle sans courant d'air, est alors bien plus efficace.
- Coupe aussi l'alternateur, et ferme les vannes au pare-feu.
- Première bouteille, attendre 30 secondes, puis la seconde si l'alarme reste.
! Tirer isole. Percuter éteint.
@ apuext
v b | In a double-loop engine fire detection system, a fire warning normally needs:
+ both loops to sense fire, or one if the other has failed
~ either loop at any time | Trop de fausses alarmes.
~ a visual check by the crew | L'équipage ne voit pas la nacelle.
~ a temperature drop | C'est une hausse de température.
e Logique ET, qui passe à une seule boucle si l'autre est en panne.
v c | A lavatory waste bin fire on a transport aeroplane is extinguished:
+ automatically by a bottle with a heat-sensitive plug
~ only by the cabin crew | Ils interviennent ensuite si nécessaire.
~ by a handle in the flight deck | Réservé aux moteurs, à l'APU et aux soutes.
~ by depressurising the cabin | Mesure sans rapport.
e Un détecteur de fumée prévient l'équipage de cabine.
# sy28 | 11 | Passenger oxygen in most narrow-body airliners comes from:
+ chemical generators above the seats
~ the same bottle as the flight crew | L'équipage a une bouteille à part, pour ne pas dépendre des passagers.
~ engine bleed air | L'air prélevé n'est pas enrichi en oxygène.
~ liquid oxygen converters | Usage militaire.
e Ils démarrent quand on tire le masque, et durent de 12 à 22 minutes sans arrêt possible.
? Le bloc de chlorate de sodium libère de l'oxygène en chauffant. Léger, sans entretien ni conduite, mais une fois lancé il ne s'arrête pas, et devient très chaud.
- Durée fixe : elle limite la route au-dessus des montagnes, car il faut pouvoir descendre à temps.
- Oxygène et graisse : contact interdit, inflammation possible.
! Tirer sur le masque lance la réaction.
v b | Oxygen bottles on board must never come into contact with:
+ oil or grease
~ dry nitrogen | Gaz inerte.
~ aluminium | Matériau courant d'installation.
~ cold air | Sans danger.
e L'oxygène pur enflamme spontanément les corps gras.
v c | Passenger masks drop automatically when the cabin altitude reaches approximately:
+ 14 000 ft
~ 8 000 ft | Altitude cabine normale maximale.
~ 10 000 ft | Alarme au poste, pas encore les masques.
~ 25 000 ft | Trop tard pour la conscience.
e L'équipage peut aussi les faire tomber à la main.
`);
