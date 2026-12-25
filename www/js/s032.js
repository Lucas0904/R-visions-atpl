// 032 Performances : questions, exercices et leçons.
ATPL.subject('032','Performances','Performance (aeroplanes)',120,45,{
'01':'Distances et piste','02':'Vitesses de décollage','03':'Montée et obstacles','04':'Croisière et panne en route','05':'Atterrissage','06':'Avions de classe B'});
{
const{ri,pick,n,fr,shuf}=ATPL.h,{T:t0,L:l0,badge}=ATPL.fig,I='#1d1a16',B='#1c5fc4',R='#c0251b',V='#2a7a3b',M='#8a5526',G=(...a)=>ATPL.gen('032',...a);
const T=(x,y,s,o={})=>t0(x,y,s,{f:I,s:12,...o}),L=(a,b,c=I,w=2,x='')=>l0(a,b,c,w,x);
const S=(w,h,b,l)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${l}" style="max-width:560px"><rect width="${w}" height="${h}" rx="12" fill="#f6f1e4"/>${b}</svg>`;
const dim=(x1,x2,y)=>L([x1,y],[x2,y],I,1.5)+L([x1,y-6],[x1,y+6],I,1.5)+L([x2,y-6],[x2,y+6],I,1.5);
const rwy=`<rect x="20" y="40" width="240" height="26" fill="#555"/>${L([32,53],[250,53],'#fff',2,'stroke-dasharray="14 10"')}<rect x="260" y="40" width="50" height="26" fill="#b9a36a"/><rect x="260" y="26" width="110" height="54" fill="none" stroke="${V}" stroke-width="2" stroke-dasharray="6 4"/>${L([60,40],[60,66],'#fff',4)}${T(285,57,'SWY')}${T(344,57,'CWY',{f:V})}${T(60,32,'displaced threshold',{a:'start',s:11})}`;
G('gpf1','01','img','Distances déclarées',()=>{const D={A:['LDA',60,260,100],B:['TORA',20,260,128],C:['ASDA',20,310,156],D:['TODA',20,370,184]},k=pick('ABCD'.split(''));
 return{fig:S(390,204,rwy+Object.entries(D).map(([l,d])=>dim(d[1],d[2],d[3])+badge(l,140,d[3])).join(''),'Runway with stopway and clearway'),q:`Which arrow shows the ${D[k][0]}? Take-off is from left to right.`,letters:[...'ABCD'],ok:k,ex:`${D[k][0]} : flèche ${k}. TORA : piste utilisable. ASDA : piste et prolongement d'arrêt. TODA : piste et prolongement dégagé. LDA : à partir du seuil décalé.`}});
G('gpf2','03','img','Segments de montée',()=>{const N={A:['first segment','de la fin de la distance de décollage à la rentrée complète du train'],B:['second segment','train rentré, volets de décollage, V2, jusqu\'à l\'accélération'],C:['third segment','palier d\'accélération et rentrée des volets'],D:['final segment','montée en lisse, poussée maximale continue, jusqu\'à 1 500 ft']},k=pick('ABCD'.split(''));
 return{fig:S(400,220,`<rect y="190" width="400" height="30" fill="${M}"/>${L([10,188],[70,188],'#555',6)}<path d="M50 186L70 178L110 166L200 96H290L380 44" fill="none" stroke="${B}" stroke-width="3.5"/>${[70,110,200,290].map(x=>L([x,40],[x,190],'#9c927e',1,'stroke-dasharray="4 4"')).join('')}${T(74,206,'35 ft',{f:'#fff',a:'start'})}${T(380,34,'1 500 ft',{a:'end'})}${T(206,114,'400 ft minimum',{a:'start'})}${badge('A',90,150)}${badge('B',150,112)}${badge('C',245,78)}${badge('D',330,56)}`,'Take-off flight path'),q:`Which part is the ${N[k][0]}?`,letters:[...'ABCD'],ok:k,ex:`${k} : ${N[k][1]}.`}});
G('gpf3','04','img','Courbe de poussée requise',()=>{const N={A:['minimum drag speed VMD',"point le plus bas de la courbe : finesse maximale, meilleure autonomie en temps d'un avion à réaction"],B:['maximum range speed of a jet, nil wind','tangente menée depuis l\'origine, à 1,32 VMD en théorie']},k=pick(['A','B']);const y=v=>230-(26*(v/160)**2+26*(160/v)**2)*1.9,X=v=>40+v*.95;
 const pts=Array.from({length:52},(_,i)=>100+i*5).map(v=>`${X(v).toFixed(1)} ${y(v).toFixed(1)}`).join('L');const g=v=>[X(v),y(v)];
 return{fig:S(400,260,`${L([40,20],[40,230],I,2.5)}${L([40,230],[390,230],I,2.5)}${T(48,30,'Drag',{a:'start'})}${T(386,250,'TAS',{a:'end'})}<path d="M${pts}" fill="none" stroke="${B}" stroke-width="3.5"/>${L([40,230],[X(290),230-(230-y(211))/211*290],R,2,'stroke-dasharray="6 5"')}<circle cx="${g(160)[0]}" cy="${g(160)[1]}" r="4" fill="${I}"/><circle cx="${g(211)[0]}" cy="${g(211)[1]}" r="4" fill="${I}"/>${badge('A',g(160)[0],g(160)[1]+26)}${badge('B',g(211)[0]+4,g(211)[1]+28)}${badge('C',X(115),y(115)-6)}${badge('D',X(300),y(300)-22)}`,'Drag curve against speed'),q:`Which point is the ${N[k][0]}?`,letters:[...'ABCD'],ok:k,ex:`${k} : ${N[k][1]}.`}});
G('gpf4','05','calc','Distance d\'atterrissage requise',()=>{const jet=pick([true,false]),wet=pick([true,false]),a=ri(900,1400,50),f=(jet?1/.6:1/.7)*(wet?1.15:1),v=a*f;return{q:`The demonstrated landing distance of a class A ${jet?'turbojet':'turbo-propeller'} aeroplane is ${n(a)} m. Calculate the minimum LDA at dispatch for a ${wet?'wet':'dry'} runway, without any reduced factor approval.`,num:v,tol:12,unit:'m',ex:`${jet?'Réaction : arrêt en 60 %':'Turbopropulseur : arrêt en 70 %'} de la LDA.\nPiste sèche : [[${n(a)}|${jet?'0,60':'0,70'}]] = ${n(a/(jet?.6:.7))} m.${wet?`\nPiste mouillée : ${n(a/(jet?.6:.7))} × 1,15 = ${n(v)} m.`:`\nPiste sèche, pas d'autre facteur : ${n(v)} m.`}`}});
G('gpf5','03','calc','Pente et obstacle',()=>{const g=pick([2.4,2.8,3,3.4,4]),d=ri(2000,6000,500),net=g-.8,h=35+d*net/100*3.281,o=Math.round((h-ri(-60,120,10))/5)*5;return{q:`Twin jet, gross gradient ${g}%. An obstacle lies ${n(d)} m beyond the 35 ft point. What is the net height of the aircraft above the runway at the obstacle?`,num:h,tol:12,unit:'ft',ex:`Pente nette d'un bimoteur : ${fr(g)} − 0,8 = ${fr(net)} %.\nGain de hauteur : ${n(d)} × [[${fr(net)}|100]] = ${fr(d*net/100,0)} m, soit ${n(d*net/100*3.281)} ft.\nHauteur : 35 + ${n(d*net/100*3.281)} = ${n(h)} ft.\nIl faut au moins 35 ft au-dessus de l'obstacle : hauteur maximale de l'obstacle ${n(h-35)} ft.`}});
G('gpf6','06','calc','Décollage classe B avec facteurs',()=>{const a=ri(400,600,20),s=pick([0,1,2]),g=pick([true,false]),v=a*1.25*(1+.05*s)*(g?1.2:1);return{q:`Single-engine class B aeroplane. Take-off distance to 50 ft from the manual: ${a} m. Runway without stopway or clearway, ${g?'dry grass (factor 1.2)':'dry paved'}, ${s?s+'% upslope':'level'}. What TORA is required?`,num:v,tol:8,unit:'m',ex:`Surface : ${a} × ${g?'1,2':'1'} = ${n(a*(g?1.2:1))} m.\nPente montante, 5 % par 1 % : × ${fr(1+.05*s,2)} = ${n(a*(g?1.2:1)*(1+.05*s))} m.\nFacteur réglementaire sans prolongement : × 1,25 = ${n(v)} m.`}});
G('gpf7','03','calc','Pente vers taux de montée',()=>{const v=ri(120,180,5),g=pick([2.4,3,3.3,4,5]),r=v*g/100*101.27;return{q:`Ground speed ${v} kt, required gradient ${g}%. What rate of climb is needed?`,num:r,tol:12,unit:'ft/min',ex:`Vitesse sol en ft/min : ${v} × 101,3 = ${n(v*101.27)} ft/min.\nPente : × [[${fr(g)}|100]] = ${n(r)} ft/min.\nRègle rapide : vitesse sol × pente = ${v} × ${fr(g)} = ${n(v*g)} ft/min, à 1 % près.`}});
G('gpf8','04','calc','Rayon d\'action spécifique',()=>{const t=ri(430,480,10),w=ri(-60,60,20),f=ri(2200,2800,100),v=(t+w)/f*1000;return{q:`TAS ${t} kt, ${w===0?'nil wind':Math.abs(w)+' kt '+(w>0?'tailwind':'headwind')}, fuel flow ${n(f)} kg/h. What ground distance is flown per 1 000 kg of fuel?`,num:v,tol:2,unit:'NM',ex:`Vitesse sol : ${t} ${w<0?'−':'+'} ${Math.abs(w)} = ${t+w} kt.\nDistance par kg = [[${t+w}|${n(f)}]] = ${fr((t+w)/f,4)} NM par kg.\nPour 1 000 kg : ${fr(v,0)} NM.`}});
}
ATPL.bloc('032',String.raw`
# pf01 | 01 | The accelerate-stop distance available (ASDA) is:
+ the TORA plus the length of the stopway, if provided
~ the TORA plus the length of the clearway | C'est la définition de la TODA. Un prolongement dégagé peut être de l'eau : on le survole, on ne s'y arrête pas.
~ the TODA plus the length of the stopway | La TODA contient le prolongement dégagé, où l'avion ne peut pas rouler.
~ the LDA plus the length of the clearway | La LDA part du seuil d'atterrissage et ne sert pas au décollage.
e Prolongement d'arrêt : porte l'avion en cas d'arrêt. Prolongement dégagé : libre d'obstacles pour la montée initiale.
? Chaque distance répond à une question. TORA : où puis-je rouler ? TODA : où puis-je atteindre 35 ft ? ASDA : où puis-je m'arrêter ? LDA : où puis-je me poser et rouler ?
- Stopway : surface préparée pour l'arrêt, au moins aussi large que la piste. Clearway : zone sous contrôle de l'aérodrome, au moins 150 m de large, sans obstacle gênant.
! Arrêt avec stopway, montée avec clearway. En classe A, la part du clearway est limitée à la moitié de la TORA.
# pf02 | 01 | On a field-limited, balanced take-off:
+ the accelerate-stop distance equals the take-off distance
~ the take-off run equals the landing distance | Ces deux distances n'ont aucun lien direct.
~ V1 equals V2 | V1 est au plus égale à VR, donc inférieure à V2.
~ the TORA equals the LDA | Cela décrit la piste, pas l'équilibre entre arrêt et poursuite.
e Le V1 équilibré est celui où s'arrêter ou continuer demande la même distance.
? Si V1 augmente, l'arrêt part d'une vitesse plus forte : l'ASD s'allonge. La poursuite accélère moins longtemps sur un moteur : la TOD se raccourcit. Les deux courbes se croisent, et ce croisement donne la plus courte piste possible pour cette masse.
! V1 plus basse : utile avec un clearway ou sur piste mouillée. V1 plus haute : utile avec un stopway ou un obstacle.
# pf03 | 01 | For a class A aeroplane on a dry runway, the take-off distance is the greater of the engine-out distance to 35 ft and:
+ 115% of the all-engines distance to 35 ft
~ 125% of the all-engines distance to 50 ft | 1,25 appartient à la classe B, face à la TORA, avec un écran à 50 ft.
~ 115% of the all-engines distance to 15 ft | L'écran de 15 ft ne vaut que pour la panne moteur sur piste mouillée.
~ 167% of the all-engines distance | C'est l'inverse de 60 %, donc un facteur d'atterrissage.
e Deux cas couverts : panne à VEF sans marge, ou tous moteurs avec 15 % de marge.
? La panne est rare, on prend donc la distance réelle. Le décollage normal arrive à chaque vol, on y ajoute une marge pour la dispersion : technique, vent, poussée. Sur un quadrimoteur, la panne pèse moins, et c'est souvent le cas tous moteurs qui limite.
! 35 ft sec, 15 ft mouillé en panne moteur, 115 % tous moteurs.
# pf04 | 01 | On a wet runway, compared with dry, the V1 used is usually lower because:
+ more distance is needed to stop, so the decision must be made earlier
~ the aircraft lifts off at a lower speed | La vitesse d'envol dépend de la masse et de la configuration, pas de l'eau.
~ the engines produce less thrust in rain | L'effet sur la poussée est négligeable pour la réglementation.
~ VMCG increases on a wet runway | VMCG est déterminée avec la dérive seule, sans la roulette de nez. La certification ne la fait pas dépendre de l'eau.
e L'écran passe de 35 à 15 ft en panne moteur : on échange de la hauteur contre de la distance d'arrêt.
? Le freinage est moins bon, donc l'ASD s'allonge. Baisser V1 la raccourcit, mais allonge la poursuite sur un moteur. L'écran à 15 ft rend cette poursuite acceptable.
! Mouillé : V1 plus basse, écran 15 ft. L'inversion de poussée peut être comptée pour l'arrêt sur piste mouillée, jamais sur piste sèche.
# pf05 | 01 | An increase in pressure altitude and temperature at the aerodrome will:
+ increase the take-off distance and decrease the climb gradient
~ decrease the take-off distance, as drag is lower | La traînée est la même à même CAS. L'avion doit surtout atteindre une TAS plus élevée avec moins de poussée.
~ increase both the take-off distance and the climb gradient | La poussée baisse avec la densité, donc la pente diminue.
~ have no effect if the indicated speeds are unchanged | Les vitesses indiquées restent identiques, mais la vitesse sol au décollage augmente.
e Moins de densité : TAS plus grande pour la même CAS, et poussée plus faible.
= Distance ≈ [[TAS²|2a]]. La TAS² augmente comme [[1|densité relative]], et l'accélération a diminue avec la poussée. Les deux effets se multiplient.
? Au-dessus de la température de plafonnement du moteur, la régulation réduit la poussée pour protéger la turbine : la pénalité devient plus forte.
! Chaud, haut, lourd : les trois allongent la piste et réduisent la pente.
# pf06 | 02 | V1 must not be:
+ less than VMCG or greater than VR
~ less than VMCA or greater than V2 | VMCA concerne le vol, et V1 doit de toute façon rester sous VR, elle-même sous V2.
~ less than VR or greater than VLOF | Après VR, l'avion est engagé dans la rotation : décider de s'arrêter n'aurait plus de sens.
~ less than V2 or greater than VMBE | V2 est toujours au-dessus de V1. La borne haute VMBE, elle, est réelle.
e V1 est aussi limitée par VMBE, la vitesse maximale d'énergie des freins.
? À V1, le pilote a déjà reconnu la panne et commence la première action d'arrêt. S'il continue, il doit tenir l'axe avec la seule gouverne de direction : V1 ne peut donc pas être sous VMCG.
- VMCG : vitesse minimale de contrôle au sol, avec la dérive seule et un écart latéral maximal de 30 ft. VMBE : au-delà, les freins ne peuvent plus absorber l'énergie.
! VMCG ≤ V1 ≤ VR, et V1 ≤ VMBE.
# pf07 | 02 | For a twin-engine jet, V2MIN may not be less than:
+ 1.13 VSR and 1.10 VMCA
~ 1.23 VSR and 1.05 VMCA | 1,23 VSR0 est la borne de VREF. 1,05 VMCA est la borne de VR.
~ 1.30 VSR and 1.20 VMCA | Ces facteurs sont trop grands, l'avion consommerait trop de piste.
~ 1.05 VSR and 1.00 VMCA | La marge au décrochage serait trop faible pour virer ou subir une rafale.
e V2 doit garantir la marge au décrochage, le contrôle latéral et la pente réglementaire.
? V2 est la vitesse de sécurité au décollage : atteinte avant 35 ft avec un moteur en panne, puis tenue jusqu'à 400 ft au moins.
- VSR : vitesse de décrochage de référence à 1 g. Elle est environ 6 % plus élevée que l'ancienne vitesse minimale VS, d'où 1,13 VSR à la place de 1,2 VS.
! VR ≥ 1,05 VMCA. V2 ≥ 1,10 VMCA. V2 ≥ 1,13 VSR.
# pf08 | 02 | Taking off with a V2 higher than V2MIN on a long runway (improved climb) allows:
+ a better climb gradient, by using the excess runway to gain speed
~ a shorter take-off distance | La distance augmente, car il faut atteindre une vitesse plus forte.
~ a lower tyre speed | La vitesse sol à l'envol augmente. La limite des pneus peut même devenir contraignante.
~ a lower brake energy | V1 monte en général aussi, donc l'énergie d'un arrêt augmente.
e V2MIN est du côté lent de la courbe de traînée. Accélérer vers VMD réduit la traînée et augmente la pente.
= Pente ≈ [[poussée − traînée|poids]]. À V2MIN, la traînée induite domine. En accélérant, elle diminue plus vite que la traînée parasite n'augmente.
! Cette méthode sert quand la montée limite la masse et que la piste a de la marge.
# pf09 | 02 | With the assumed temperature method, the take-off thrust is reduced. The method is not allowed when:
+ the runway is contaminated
~ the actual temperature is below ISA | Au contraire, plus il fait froid, plus il existe de marge entre la température réelle et la température supposée.
~ the runway is longer than required | C'est la situation idéale : la réduction utilise cette marge.
~ the aircraft is a twin | Le nombre de moteurs ne l'interdit pas.
e Réduction limitée à 25 % de la poussée maximale au décollage.
? On cherche la température la plus élevée pour laquelle la masse du jour resterait autorisée, et on règle la poussée de cette température. L'air réel est plus froid et plus dense : la TAS est plus faible et la performance réelle meilleure que celle calculée. La marge vient de là.
? Sur piste contaminée, l'accélération et le freinage sont trop incertains pour renoncer à de la poussée.
! La poussée maximale reste disponible à tout moment. But : durée de vie et fiabilité du moteur.
# pf10 | 03 | For a twin jet, the minimum gross climb gradient in the second segment is:
+ 2.4%
~ 1.2% | C'est la pente exigée dans le segment final.
~ 3.2% | C'est la pente de remise de gaz tous moteurs en configuration d'atterrissage.
~ 0% | Une pente simplement positive suffit au premier segment, train sorti.
e Second segment : 2,4 % pour deux moteurs, 2,7 % pour trois, 3,0 % pour quatre.
? Le second segment est souvent le plus contraignant : poussée d'un moteur en moins, volets de décollage encore sortis, V2 faible. Un quadrimoteur ne perd que 25 % de sa poussée, on lui en demande donc plus.
- Pente brute : performance moyenne démontrée. Pente nette : brute moins 0,8 % pour deux moteurs, 0,9 % pour trois, 1,0 % pour quatre.
! Second segment : 2,4, 2,7, 3,0. Net : retire 0,8, 0,9, 1,0.
# pf11 | 03 | The net take-off flight path of a class A aeroplane must clear all obstacles by at least:
+ 35 ft vertically
~ 50 ft vertically in all cases | 50 ft est la règle de la classe B, ou celle de la classe A quand l'inclinaison dépasse 15°.
~ 400 ft vertically | 400 ft est la hauteur minimale d'accélération.
~ 1 000 ft vertically | C'est une marge de phase en route ou d'altitude minimale IFR.
e La trajectoire nette passe à 35 ft. La trajectoire brute, meilleure, passe donc plus haut, et de plus en plus avec la distance.
? La marge est double : on retire d'abord une pente fixe à la performance démontrée, puis on exige 35 ft au-dessus. L'écart entre net et brut augmente avec l'éloignement, là où l'incertitude augmente aussi.
! 35 ft net. Inclinaison de plus de 15° : 50 ft. Un obstacle hors du couloir latéral n'est pas pris en compte.
# pf12 | 03 | Under the standard rules, a turn in the take-off flight path of a class A aeroplane may not be planned below:
+ half the wingspan, and not less than 50 ft, above the elevation of the end of the TORA
~ 400 ft in all cases | À 400 ft, on peut passer de 15° à 25° d'inclinaison, mais le virage est permis avant.
~ 1 500 ft | C'est la fin de la trajectoire de décollage.
~ 35 ft | L'aile basse n'aurait pas la marge nécessaire.
e Ensuite, au plus 15° d'inclinaison jusqu'à 400 ft, puis 25°.
? En virage, une aile s'abaisse et une partie de la portance sert à tourner. La hauteur minimale protège l'aile basse, et la limite d'inclinaison protège la pente.
= À 15°, le facteur de charge vaut [[1|cos 15°]] = 1,035. À 25°, il vaut 1,10 : la traînée induite augmente de 22 %.
! 50 ft ou demi-envergure, 15° jusqu'à 400 ft, 25° au-dessus.
# pf13 | 03 | A steady headwind in the climb, compared with still air, gives:
+ an unchanged rate of climb and a steeper gradient over the ground
~ a higher rate of climb and an unchanged gradient over the ground | Le taux dépend de l'excédent de puissance dans la masse d'air, que le vent ne change pas.
~ a lower rate of climb and a steeper gradient over the ground | Un vent constant n'enlève aucune puissance.
~ no change in either | La vitesse sol diminue, donc la pente par rapport au sol change.
e Même taux, moins de distance parcourue au sol.
= Taux ≈ [[(poussée − traînée) × TAS|poids]]. Pente sol = [[vitesse verticale|vitesse sol]]. Le vent n'agit que sur le dénominateur de la seconde.
? Pour franchir un obstacle, c'est la pente sol qui compte. Pour la pente réglementaire en pourcentage dans l'air, le vent ne compte pas.
! Taux et pente air : sans vent. Pente sol : avec vent, 50 % du vent de face et 150 % du vent arrière.
# pf14 | 03 | For a jet, compared with the best angle of climb speed VX, the best rate of climb speed VY is:
+ higher
~ lower | Pour un réacteur, l'excédent de puissance est maximal à une vitesse plus forte que l'excédent de poussée.
~ equal at all altitudes | Elles se rejoignent seulement au plafond absolu.
~ lower at sea level and higher at altitude | Leur ordre ne s'inverse pas. L'écart se réduit avec l'altitude.
e VX : excédent de poussée maximal, près de VMD. VY : excédent de puissance maximal, plus rapide.
= Pente = [[T − D|W]], maximale quand la poussée T moins la traînée D est la plus grande. Taux = pente × TAS : le produit par la vitesse déplace l'optimum vers une vitesse plus élevée.
! VX pour l'obstacle, VY pour l'altitude au plus vite. Au plafond absolu, VX = VY et le taux est nul.
# pf15 | 04 | For a jet in nil wind, the speed for maximum range is approximately:
+ 1.32 VMD
~ VMD | VMD minimise la traînée, donc la consommation horaire : c'est l'autonomie en temps maximale.
~ 0.76 VMD | C'est VMP, la vitesse de puissance minimale, qui intéresse l'autonomie d'un avion à hélice.
~ 1.76 VMD | Trop rapide : la traînée parasite l'emporte.
e Tangente à la courbe de traînée menée depuis l'origine.
= Distance par kg = [[TAS|débit de carburant]]. Pour un réacteur, le débit suit la poussée, donc la traînée. Il faut maximiser [[V|D]], ce que donne la tangente à la courbe D depuis l'origine. Avec une polaire parabolique, le calcul donne V = 3^¼ × VMD = 1,32 VMD.
? Vent de face : on accélère un peu pour passer moins de temps dans le vent. Vent arrière : on ralentit vers VMD.
! Réacteur : autonomie à VMD, distance à 1,32 VMD. Hélice : autonomie à VMP, distance à VMD.
# pf16 | 04 | Long range cruise (LRC) is flown at a speed giving:
+ 99% of the maximum specific range, at a higher speed
~ 100% of the maximum specific range | C'est la croisière de distance maximale, MRC.
~ 99% of the maximum specific range, at a lower speed | Le même rendement existe du côté lent, mais il fait perdre du temps et l'avion y est instable en vitesse.
~ the lowest fuel flow | C'est la vitesse d'attente, proche de VMD.
e On perd 1 % de distance pour gagner environ 3 à 5 % de vitesse.
? La courbe du rayon d'action spécifique est très plate près de son maximum. S'en écarter un peu coûte presque rien, et on gagne du temps et de la stabilité en vitesse.
- Cost index : rapport entre le coût du temps et celui du carburant. CI = 0 donne la MRC. Plus il est grand, plus on vole vite.
! CI 0 = MRC. LRC = 99 %, côté rapide.
# pf17 | 04 | As fuel is burned in cruise at constant Mach, the optimum altitude:
+ increases
~ decreases | Il faudrait que l'avion s'alourdisse.
~ remains constant | Elle dépend de la masse, qui diminue en permanence.
~ increases only if the temperature falls | La température déplace surtout l'altitude maximale liée à la poussée.
e Plus léger, l'avion garde son meilleur coefficient de portance dans un air moins dense.
= Portance = poids : W = 0,7 × p × M² × S × CL. À Mach et CL constants, le rapport [[W|p]] reste constant : si W baisse, la pression p doit baisser, donc l'avion doit monter.
? En pratique, on monte par paliers de 2 000 ft en espace RVSM. On vise un niveau un peu au-dessus de l'optimum, pour que l'optimum le rattrape.
! 10 % de masse en moins donnent environ 10 % de pression en moins, soit à peu près 2 000 ft de plus.
# pf18 | 04 | After an engine failure in cruise, the drift-down is flown at a speed close to:
+ VMD, to give the smallest descent angle
~ VMO, to reach the alternate sooner | La traînée parasite augmenterait la pente de descente, donc la perte d'altitude.
~ VMCA, to stay high | La traînée induite serait très forte, sans marge de contrôle.
~ VREF, to prepare for landing | VREF se calcule pour l'approche, volets sortis.
e Finesse maximale : la meilleure trajectoire au-dessus du relief.
= Pente de descente = [[traînée − poussée restante|poids]]. Elle est minimale quand la traînée est minimale, donc à VMD.
? L'avion descend jusqu'à l'altitude où la poussée d'un moteur égale la traînée minimale : c'est le plafond de stabilisation. Il est plus élevé si l'avion est léger ou l'air froid.
! Poussée maximale continue, vitesse de meilleure finesse, puis montée lente quand l'avion s'allège. Sans relief, la stratégie peut être plus rapide, comme en ETOPS.
# pf19 | 04 | En route with one engine inoperative, a class A aeroplane drifting down must clear the terrain, within 5 NM of track, by a net margin of at least:
+ 2 000 ft
~ 1 000 ft, during the descent | 1 000 ft avec une pente positive est l'autre méthode : l'avion est déjà au-dessus de l'altitude où il peut tenir.
~ 35 ft | Cette marge concerne la trajectoire de décollage.
~ 1 500 ft | 1 500 ft est la hauteur au-dessus de l'aérodrome d'atterrissage où la pente doit être positive.
e Deux méthodes : pente positive à 1 000 ft au-dessus du relief, ou descente à 2 000 ft au moins.
? En descente, l'erreur sur la position, la masse ou le vent change la hauteur au-dessus du relief : on double la marge. En palier possible, 1 000 ft suffisent.
- Pente nette en route : brute moins 1,1 % pour un bimoteur, 1,4 % pour trois moteurs, 1,6 % pour quatre.
! 1 000 ft si ça monte, 2 000 ft si ça descend, et pente positive à 1 500 ft au-dessus du terrain d'arrivée.
# pf20 | 05 | At dispatch, on a dry runway, a turbojet must be able to land from 50 ft and stop within:
+ 60% of the LDA
~ 70% of the LDA | C'est la règle des turbopropulseurs de classe A et de la classe B.
~ 80% of the LDA | Possible seulement avec une approbation pour distance réduite.
~ 85% of the LDA | Aucune règle européenne ne donne cette valeur.
e LDA minimale = [[distance démontrée|0,60]], soit × 1,67.
? La distance démontrée vient d'essais avec freinage maximal et toucher ferme, sans inversion de poussée. Aucun équipage ne pose ainsi tous les jours. Le facteur couvre l'arrondi, la vitesse et le retard au freinage.
! Sec : 1,67 réacteur, 1,43 turbopropulseur. Mouillé : encore × 1,15. En vol, on refait le calcul avec l'état réel de la piste et 15 % de marge.
# pf21 | 05 | VREF is 10% higher than required, with the same landing technique. The landing distance increases by about:
+ 20%
~ 10% | Il faudrait que la distance suive la vitesse, alors qu'elle suit son carré.
~ 5% | Trop faible : l'énergie augmente déjà de 21 %.
~ 40% | Ce serait l'effet d'une vitesse supérieure d'environ 18 %.
e L'énergie à dissiper est [[mV²|2]] : 1,10² = 1,21.
= Distance de roulage = [[V²|2a]]. La décélération a est fixée par les freins et la piste. Une vitesse multipliée par 1,1 multiplie la distance par 1,21.
? Une vitesse trop forte ajoute en plus un flottement à l'arrondi, qui coûte souvent plus que le roulage supplémentaire.
! +10 % en vitesse, +20 % en distance. +10 % en masse, +10 % environ.
# pf22 | 05 | The approach climb requirement for a twin jet, one engine inoperative, go-around thrust, gear up, is a gradient of at least:
+ 2.1%
~ 3.2% | C'est la remise de gaz tous moteurs, train sorti, configuration d'atterrissage.
~ 2.4% | C'est le second segment au décollage pour un bimoteur.
~ 1.2% | C'est le segment final du décollage.
e 2,1 % pour deux moteurs, 2,4 % pour trois, 2,7 % pour quatre.
? Cette exigence limite la masse à l'atterrissage par temps chaud ou en altitude. Elle vérifie que l'avion peut repartir avec un moteur en panne depuis la configuration d'approche.
? Pour certaines approches à minimums bas, l'exploitant doit prouver une pente d'au moins 2,5 % en panne moteur, ou celle publiée si elle est plus forte.
! Panne moteur : 2,1. Tous moteurs, tout sorti : 3,2.
# pf23 | 06 | For a class B aeroplane on a runway without stopway or clearway, the unfactored take-off distance multiplied by which factor must not exceed the TORA?
+ 1.25
~ 1.15 | Ce facteur se compare à la TODA, quand un prolongement existe.
~ 1.30 | Ce facteur se compare à l'ASDA, quand un prolongement existe.
~ 1.43 | C'est le facteur d'atterrissage, inverse de 70 %.
e Avec stopway ou clearway : TORA × 1,0, TODA × 1,15 et ASDA × 1,3.
? La classe B n'a pas de calcul de distance accélération-arrêt ni de poursuite en panne. Un facteur global sur la distance tous moteurs couvre ces cas de façon simple.
! Sans prolongement : 1,25. Avec : 1,0, 1,15, 1,3. Ajoute 5 % par 1 % de pente montante.
# pf24 | 06 | In commercial air transport, a single-engine aeroplane of class B is planned en route so that, after an engine failure, it can:
+ reach a place from which a safe forced landing can be made
~ continue to the destination at 1 000 ft above obstacles | Un monomoteur en panne ne peut pas tenir l'altitude.
~ drift down to a stabilising altitude | Sans moteur, il n'existe aucune altitude de stabilisation.
~ climb at 0.5% net gradient | 0,5 % sert à dégrader les pentes de calcul, pas à monter.
e La pente de plané utilisée est la pente brute augmentée de 0,5 %.
? Toute la gestion du risque repose sur la trajectoire planée : altitude, distance au terrain possible et vent. La pente dégradée tient compte d'un pilotage moyen.
! Altitude = distance de plané. Plus haut, plus de choix.
# pc01 | 02 | VMCA is the minimum speed at which:
+ control can be kept in the air with the critical engine failed, take-off thrust, and up to 5° bank towards the live engine
~ control can be kept on the ground using the rudder only | C'est VMCG, déterminée sans la roulette de nez.
~ the aircraft can climb at 2.4% with one engine inoperative | VMCA ne garantit aucune montée, seulement le contrôle.
~ control can be kept with both engines failed | Sans poussée, il n'y a pas de dissymétrie à compenser.
e Elle détermine les bornes basses de VR et de V2.
? Sous VMCA, la gouverne de direction n'a plus assez d'effet pour compenser le lacet de la poussée dissymétrique.
! VR ≥ 1,05 VMCA. V2 ≥ 1,10 VMCA. VMCA diminue en altitude, car la poussée baisse.
# pc02 | 01 | Which conditions make tyre speed and brake energy limits most restrictive?
+ High elevation, high temperature and tailwind
~ Low elevation, low temperature and headwind | C'est le cas le plus favorable : la vitesse sol au décollage y est la plus faible.
~ High elevation, low temperature and headwind | Le froid et le vent de face réduisent tous deux la vitesse sol.
~ A long level runway at sea level in ISA conditions | La vitesse sol reste proche de la vitesse indiquée, donc loin de ces limites.
e Terrain haut, chaud, vent arrière : les deux deviennent contraignantes.
? Les deux dépendent de la vitesse sol, alors que V1 et VR se lisent en vitesse indiquée. En altitude, la même CAS donne une vitesse sol plus forte.
! Après un arrêt à haute énergie, respecte le temps de refroidissement : la température des freins atteint son maximum plusieurs minutes après l'arrêt.
# pc03 | 04 | Specific range relative to the air increases when:
+ the mass decreases and the aircraft flies near its optimum altitude
~ the mass increases at constant altitude | Plus de portance, donc plus de traînée et de carburant par mille.
~ the headwind decreases | Le vent change la distance sol par kg. La distance air par kg reste la même.
~ the aircraft flies well below its optimum altitude | La TAS baisse et la traînée parasite augmente.
e Rayon d'action spécifique = [[TAS|débit]], ou [[vitesse sol|débit]] par rapport au sol.
= Dans l'air : [[Mach × vitesse du son × finesse|consommation spécifique × poids]]. Les trois leviers sont l'aérodynamique, le moteur et la masse.
! Un niveau plus bas avec un vent plus favorable peut être meilleur que l'optimum : compare les distances sol.
# pc04 | 05 | Which wind may be used in take-off and landing performance calculations?
+ Not more than 50% of the headwind and not less than 150% of the tailwind
~ 100% of the headwind and 100% of the tailwind | Aucune marge si le vent change pendant le roulage.
~ Not more than 150% of the headwind and not less than 50% of the tailwind | Les facteurs sont inversés : on compterait un avantage qui n'existe pas.
~ Not more than 50% of the headwind and none of the tailwind | Ignorer le vent arrière serait dangereux : il allonge fortement la distance.
e Le vent réel est souvent plus variable que la valeur donnée.
? On se protège dans les deux sens : un vent de face qui tombe et un vent arrière qui forcit. Beaucoup de manuels et de tableaux intègrent déjà ces facteurs : ne les applique pas deux fois.
! 50 % face, 150 % arrière.
# pc05 | 05 | In the runway condition report, a runway condition code (RWYCC) of 6 means:
+ a dry runway
~ a wet runway with good braking | Une piste simplement mouillée reçoit normalement le code 5.
~ less than poor braking, operations suspended | C'est le code 0, à l'autre bout de l'échelle.
~ 6 mm of contaminant | La profondeur est donnée à part, en millimètres. Le code décrit le freinage.
e Le RCR donne un code par tiers de piste, avec le type et la profondeur du contaminant.
? Le code relie directement l'état observé à une performance de freinage du manuel. Avant ce format mondial, chaque pays utilisait ses mesures de frottement, qui n'étaient pas comparables d'un appareil à l'autre.
! Compare le code et la distance à l'atterrissage calculée en vol. Code 0 : opérations arrêtées jusqu'au traitement.
# gpf1
? La TORA est la base. Le prolongement d'arrêt s'ajoute pour l'ASDA, le prolongement dégagé pour la TODA. Le seuil décalé raccourcit la LDA, mais le décollage peut utiliser la partie située avant lui.
- SWY, stopway : porte l'avion en cas d'arrêt. CWY, clearway : zone dégagée pour atteindre 35 ft.
! ASDA = TORA + stopway. TODA = TORA + clearway. LDA = piste après le seuil décalé.
# gpf2
? Chaque segment correspond à une configuration. Le premier finit train rentré, le second finit à l'altitude d'accélération, le troisième sert à accélérer et rentrer les volets, le dernier monte en lisse.
? La poussée de décollage est limitée en durée, 5 minutes ou 10 minutes en panne moteur selon la certification. L'accélération doit finir avant.
! Pentes brutes pour un bimoteur : positive, 2,4 %, accélération, 1,2 %.
# gpf3
= Traînée totale = parasite, en V², + induite, en [[1|V²]]. Leur somme est minimale quand elles sont égales : c'est VMD.
? Pour un réacteur, le débit suit la traînée. Le minimum de la courbe donne donc l'autonomie en temps. La tangente depuis l'origine donne le meilleur rapport entre vitesse et débit, donc la distance.
? À gauche de VMD, on est au second régime : ralentir augmente la traînée, et la vitesse devient instable.
! Creux : attente. Tangente : distance maximale.
# gpf4
= L'avion doit s'arrêter dans 60 % de la LDA. Donc LDA = [[distance démontrée|0,60]]. Même calcul avec 0,70 pour un turbopropulseur. Piste mouillée : 15 % de plus sur le résultat.
? La réglementation applique ce calcul au départ. En vol, l'équipage vérifie de nouveau avec l'état annoncé de la piste.
! Diviser par 0,60 revient à multiplier par 1,67. Mouillé réacteur : 1,92 au total.
# gpf5
@ pente
= Hauteur nette = 35 + distance × [[pente nette|100]], avec la distance convertie en pieds. 1 m = 3,281 ft.
? On part de 35 ft car la trajectoire de décollage commence à la fin de la distance de décollage, à cette hauteur. La pente nette retire 0,8 % à la performance démontrée d'un bimoteur.
! Marge demandée : la trajectoire nette doit passer 35 ft au-dessus de l'obstacle.
# gpf6
= Les facteurs se multiplient : surface, pente, puis marge réglementaire 1,25 quand il n'y a ni stopway ni clearway.
? Une herbe sèche ralentit l'accélération par frottement. Une pente montante oppose une partie du poids au mouvement : 1 % de pente retire 1 % de g à l'accélération.
! Ordre : données du manuel, correction des conditions, facteur 1,25. Compare enfin avec la TORA.
# gpf7
@ pente
= Taux = vitesse sol × [[pente|100]]. 1 kt = 6 076 ft par heure, soit [[6 076|60]] = 101,3 ft/min.
? Pour une pente en %, multiplier directement la vitesse sol par la pente donne le taux, car 101,3 est presque 100.
! Utilise la vitesse sol. Avec un vent arrière, il faut plus de taux pour la même pente.
# gpf8
= Distance par unité de carburant = [[vitesse sol|débit]]. Les heures s'éliminent : NM par heure divisé par kg par heure donne NM par kg.
? Le vent change la vitesse sol mais pas le débit. C'est pourquoi un niveau avec un vent plus favorable peut battre l'altitude optimale.
! Compare toujours deux niveaux avec leur vitesse sol, pas leur TAS.
`);
